type PendingRequest = {
	resolve: (value: unknown) => void;
	reject: (reason: unknown) => void;
};

type DebounceState = {
	timer?: ReturnType<typeof setTimeout>;
	controller: AbortController | null;
	pending: PendingRequest[];
};

const createDebouncer = () => {
	const states = new Map<string | null, DebounceState>();

	return <R>(
		id: string | null,
		debounceMs: number,
		run: (signal: AbortSignal) => Promise<R>
	): Promise<R> => {
		let state = states.get(id);
		if (!state) {
			state = { controller: null, pending: [] };
			states.set(id, state);
		}
		const currentState = state;

		clearTimeout(currentState.timer);
		currentState.controller?.abort();

		return new Promise<R>((resolve, reject) => {
			currentState.pending.push({ resolve: resolve as (value: unknown) => void, reject });

			currentState.timer = setTimeout(() => {
				const controller = new AbortController();
				currentState.controller = controller;

				const settle = (callback: (entry: PendingRequest) => void) => {
					if (controller.signal.aborted) {
						return;
					}
					const entries = currentState.pending;
					states.delete(id);
					for (const entry of entries) {
						callback(entry);
					}
				};

				run(controller.signal).then(
					(result) => settle((entry) => entry.resolve(result)),
					(error: unknown) => settle((entry) => entry.reject(error))
				);
			}, debounceMs);
		});
	};
};

export { createDebouncer };
