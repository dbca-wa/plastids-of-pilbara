import { parseTsv } from "./tsv";

describe("parseTsv", () => {
	it("reads a header row and one object per line", () => {
		const rows = parseTsv<{ id: string; name: string }>(
			"id\tname\n1\tAcacia sp.\n2\tPtilotus\n",
		);
		expect(rows).toEqual([
			{ id: "1", name: "Acacia sp." },
			{ id: "2", name: "Ptilotus" },
		]);
	});

	it("keeps quote characters and empty cells as they are", () => {
		const [row] = parseTsv<{ a: string; b: string }>('a\tb\n5" pot\t\n');
		expect(row).toEqual({ a: '5" pot', b: "" });
	});
});
