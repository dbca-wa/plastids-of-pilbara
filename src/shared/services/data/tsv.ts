import Papa from "papaparse";

/** Parses tab separated text with a header row into one object per line. */
export const parseTsv = <T extends object>(text: string): T[] => {
	const result = Papa.parse<Record<string, string>>(text, {
		header: true,
		delimiter: "\t",
		skipEmptyLines: "greedy",
		// A quote inside a value is data, not a field delimiter.
		quoteChar: "\u0000",
	});
	return result.data as unknown as T[];
};

export const fetchTsv = async <T extends object>(url: string): Promise<T[]> => {
	const response = await fetch(url);
	if (!response.ok) {
		throw new Error(`Failed to load ${url}: ${response.status}`);
	}
	return parseTsv<T>(await response.text());
};
