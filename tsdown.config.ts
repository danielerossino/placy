import { defineConfig } from "tsdown";

export default defineConfig({
	entry: {
		react: "src/session-token/react/index.ts",
		solid: "src/session-token/solid/index.ts",
		vue: "src/session-token/vue/index.ts",
		svelte: "src/session-token/svelte/index.ts",
		angular: "src/session-token/angular/index.ts",
		autocomplete: "src/core/autocomplete/index.ts",
		"autocomplete/client": "src/core/autocomplete/client/index.ts",
		"autocomplete/server": "src/core/autocomplete/server/index.ts",
		"place-details": "src/core/place-details/index.ts",
		"nearby-search": "src/core/nearby-search/index.ts",
		"nearby-search/client": "src/core/nearby-search/client/index.ts",
		"nearby-search/server": "src/core/nearby-search/server/index.ts",
		"text-search": "src/core/text-search/index.ts",
		"text-search/client": "src/core/text-search/client/index.ts",
		"text-search/server": "src/core/text-search/server/index.ts",
		formatters: "src/shared/formatters/index.ts",
		types: "src/types/index.ts",
	},
	dts: true,
	format: ["esm"],
	outputOptions: (options, _format, { cjsDts }) => {
		if (cjsDts) {
			return options;
		}

		// Svelte compiles runes only in `.svelte.js` / `.svelte.ts` modules.
		options.entryFileNames = (chunk) =>
			chunk.name === "svelte" ? "svelte.svelte.js" : `${chunk.name}.mjs`;
		return options;
	},
	publint: true,
});
