import { matchesQuery, sortIndexes } from "./table-logic";

describe("matchesQuery", () => {
	it("matches everything for an empty query", () => {
		expect(matchesQuery(["a"], "  ")).toBe(true);
	});

	it("requires every word in any order, ignoring case", () => {
		expect(matchesQuery(["Red Knot", "coastal wetlands"], "wetlands red")).toBe(
			true,
		);
		expect(matchesQuery(["Red Knot"], "red owl")).toBe(false);
	});
});

describe("sortIndexes", () => {
	it("sorts strings case-insensitively with ties in index order", () => {
		expect(sortIndexes(["b", "A", "a"], "asc")).toEqual([1, 2, 0]);
		expect(sortIndexes(["b", "A", "a"], "desc")).toEqual([0, 2, 1]);
	});

	it("sorts numeric columns numerically", () => {
		expect(sortIndexes(["10", "9", "100"], "asc")).toEqual([1, 0, 2]);
	});

	it("puts blanks first in a numeric column", () => {
		expect(sortIndexes(["3", "", "1"], "asc")).toEqual([1, 2, 0]);
	});
});
