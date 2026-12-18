import type { AddressComponent } from "../types";

type ComponentLength = "long" | "short";

/**
 * Finds the first address component matching one of the given types,
 * trying the types in order (earlier types win).
 */
const getComponent = (
	components: readonly AddressComponent[] | undefined,
	types: string | readonly string[],
	length: ComponentLength = "long"
): string | undefined => {
	if (!components) {
		return undefined;
	}

	for (const type of Array.isArray(types) ? types : [types]) {
		const component = components.find((c) => c.types?.includes(type));
		if (component) {
			return (length === "long" ? component.longText : component.shortText) || undefined;
		}
	}
	return undefined;
};

const pad2 = (n: number): string => String(n).padStart(2, "0");

const formatTime = (hour: number, minute: number): string => `${pad2(hour)}:${pad2(minute)}`;

/** Converts a Google `Money` (`units` string + `nanos`) to a plain number. */
const moneyToNumber = (
	money: { units?: string; nanos?: number } | undefined
): number | undefined => {
	if (!money || (money.units === undefined && money.nanos === undefined)) {
		return undefined;
	}
	return Number(money.units ?? 0) + (money.nanos ?? 0) / 1e9;
};

/**
 * Returns the labels of the flags set to `true`.
 * Flags missing or `false` are skipped.
 */
const flagsToList = <K extends string>(
	flags: Partial<Record<K, boolean | undefined>> | undefined,
	labels: Record<K, string>
): string[] => {
	if (!flags) {
		return [];
	}
	return (Object.keys(labels) as K[])
		.filter((key) => flags[key] === true)
		.map((key) => labels[key]);
};

export { flagsToList, formatTime, getComponent, moneyToNumber, pad2 };
