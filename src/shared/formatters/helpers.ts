import type { AddressComponent } from "../../types";

type ComponentLength = "long" | "short";

/**
 * Finds the first non-empty address component matching one of the given types,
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
		for (const component of components) {
			if (!component.types?.includes(type)) {
				continue;
			}
			const text = length === "long" ? component.longText : component.shortText;
			if (text) {
				return text;
			}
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

const DAYS_IN_WEEK = 7;

/** 2023-01-01 was a Sunday, so `day` 0 = Sunday ... 6 = Saturday. */
const SUNDAY_UTC = Date.UTC(2023, 0, 1);
const DAY_MS = 86_400_000;

/**
 * Maps each localized weekday description (e.g. `lunedì: 08:00–20:00`) to its
 * day of the week (0 = Sunday ... 6 = Saturday) by matching the leading day
 * name, since Google orders `weekdayDescriptions` according to the locale.
 *
 * Returns `undefined` unless every description matches a distinct day, so a
 * description is never attached to the wrong day.
 */
const matchWeekdayDescriptions = (
	descriptions: readonly string[],
	locale: string | undefined
): number[] | undefined => {
	if (descriptions.length !== DAYS_IN_WEEK) {
		return undefined;
	}

	let names: string[];
	let normalized: string[];
	try {
		const fmt = new Intl.DateTimeFormat(locale, { weekday: "long", timeZone: "UTC" });
		names = Array.from({ length: DAYS_IN_WEEK }, (_, day) =>
			fmt.format(SUNDAY_UTC + day * DAY_MS).toLocaleLowerCase(locale)
		);
		normalized = descriptions.map((d) => d.trimStart().toLocaleLowerCase(locale));
	} catch {
		// Invalid locale tag
		return undefined;
	}

	const matched = normalized.map((description) => {
		// Longest match wins, in case a day name is a prefix of another
		let best = -1;
		for (const [day, name] of names.entries()) {
			if (description.startsWith(name) && name.length > (names[best]?.length ?? 0)) {
				best = day;
			}
		}
		return best;
	});

	if (matched.includes(-1) || new Set(matched).size !== DAYS_IN_WEEK) {
		return undefined;
	}
	return matched;
};

export {
	DAYS_IN_WEEK,
	flagsToList,
	formatTime,
	getComponent,
	matchWeekdayDescriptions,
	moneyToNumber,
	pad2,
};
