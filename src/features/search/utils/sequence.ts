/** Longest sequence accepted, in characters. */
export const MAX_SEQUENCE_LENGTH = 1_000_000;

export interface ParsedSequence {
	/** The FastA header without the leading ">", when there was one. */
	header: string | null;
	/** Upper case bases, with anything other than A, T, C or G as N. */
	sequence: string;
}

export type ParseResult =
	{ ok: true; value: ParsedSequence } | { ok: false; error: string };

/**
 * Reads a pasted or uploaded sequence following the search guidelines:
 * one sequence only; FastA when the first non-blank character is ">";
 * otherwise all lines are trimmed and joined; case is ignored; other
 * characters become N; at most one million characters.
 */
export const parseSequenceInput = (text: string): ParseResult => {
	const trimmed = text.trim();
	if (trimmed.length === 0) {
		return { ok: false, error: "Enter or upload a sequence to search for." };
	}

	const lines = trimmed.split(/\r?\n/);
	let header: string | null = null;
	let sequenceLines = lines;

	if (trimmed.startsWith(">")) {
		header = lines[0].slice(1).trim();
		sequenceLines = lines.slice(1);
		if (sequenceLines.some((line) => line.trimStart().startsWith(">"))) {
			return {
				ok: false,
				error: "Only one sequence may be submitted at a time.",
			};
		}
	}

	const joined = sequenceLines.map((line) => line.trim()).join("");
	const sequence = joined.replace(/\s+/g, "").toUpperCase();
	if (sequence.length === 0) {
		return { ok: false, error: "The sequence is empty." };
	}
	if (sequence.length > MAX_SEQUENCE_LENGTH) {
		return {
			ok: false,
			error: `The sequence is longer than ${MAX_SEQUENCE_LENGTH.toLocaleString("en-AU")} characters.`,
		};
	}

	return {
		ok: true,
		value: { header, sequence: sequence.replace(/[^ATCG]/g, "N") },
	};
};
