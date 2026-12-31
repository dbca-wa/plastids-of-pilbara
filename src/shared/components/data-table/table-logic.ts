export type SortDirection = "asc" | "desc";

export interface SortState {
	column: number;
	direction: SortDirection;
}

const NUMERIC = /^[-+]?\d+(\.\d+)?$/;

/** Splits a search box value into lower-cased words. */
const searchWords = (query: string): string[] =>
	query.toLowerCase().split(/\s+/).filter(Boolean);

/**
 * Smart search: a row matches when every word of the query appears somewhere
 * in the row's text (case-insensitive), regardless of order.
 */
export const matchesQuery = (rowTexts: string[], query: string): boolean => {
	const words = searchWords(query);
	if (words.length === 0) return true;
	const haystack = rowTexts.join(" ").toLowerCase();
	return words.every((word) => haystack.includes(word));
};

/**
 * Returns the row indexes in sorted order. A column whose values are all
 * numbers sorts numerically, otherwise values compare as lower-case strings.
 * Equal values keep their original order when ascending and reverse it when
 * descending.
 */
export const sortIndexes = (
	values: string[],
	direction: SortDirection,
): number[] => {
	const numeric = values.every((value) => value === "" || NUMERIC.test(value));
	const keys = values.map((value) =>
		numeric ? (value === "" ? -Infinity : Number(value)) : value.toLowerCase(),
	);
	const factor = direction === "asc" ? 1 : -1;
	return values
		.map((_, index) => index)
		.sort((a, b) => {
			if (keys[a] < keys[b]) return -factor;
			if (keys[a] > keys[b]) return factor;
			return direction === "asc" ? a - b : b - a;
		});
};
