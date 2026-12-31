import { describe, expect, it } from "vitest";
import { decodeDatabase, encodeDatabase } from "./database-format";
import { MIN_QUERY_LENGTH, searchDatabase } from "./kmer-search";

/** Small deterministic generator so the tests use the same genomes every run. */
const makeRandom = (seed: number) => {
	let state = seed;
	return () => {
		state = (Math.imul(state, 1664525) + 1013904223) >>> 0;
		return state / 2 ** 32;
	};
};

const randomGenome = (length: number, seed: number): string => {
	const random = makeRandom(seed);
	let sequence = "";
	for (let i = 0; i < length; i++) sequence += "ACGT"[Math.floor(random() * 4)];
	return sequence;
};

const reverseComplement = (sequence: string): string =>
	[...sequence]
		.reverse()
		.map((base) => ({ A: "T", C: "G", G: "C", T: "A" })[base] ?? "N")
		.join("");

/** Changes every nth base so the copy is a known amount different. */
const mutate = (sequence: string, every: number): string =>
	[...sequence]
		.map((base, i) => (i % every === 0 ? (base === "A" ? "C" : "A") : base))
		.join("");

const GENOMES = {
	"1_alpha.fas": randomGenome(20_000, 1),
	"2_beta.fas": randomGenome(20_000, 2),
	"3_gamma.fas": randomGenome(20_000, 3),
};

const database = decodeDatabase(
	encodeDatabase(
		Object.entries(GENOMES).map(([file, sequence]) => ({ file, sequence })),
	).buffer as ArrayBuffer,
);

describe("database format", () => {
	it("keeps the files and their lengths", () => {
		expect(database.files.map((file) => file.file)).toEqual(
			Object.keys(GENOMES),
		);
		expect(database.totalBases).toBe(60_000);
	});

	it("splits sequences at unknown bases", () => {
		const encoded = decodeDatabase(
			encodeDatabase([{ file: "x.fas", sequence: "ACGTNNACGTAC" }])
				.buffer as ArrayBuffer,
		);
		expect(encoded.files[0].contigs).toEqual([4, 6]);
	});

	it("rejects data that is not a database", () => {
		expect(() => decodeDatabase(new ArrayBuffer(32))).toThrow();
	});
});

describe("searchDatabase", () => {
	it("finds the file a slice came from", () => {
		const query = GENOMES["2_beta.fas"].slice(5_000, 5_700);
		const outcome = searchDatabase(database, query);
		expect(outcome.hits[0].file).toBe("2_beta.fas");
		expect(outcome.hits[0].coverage).toBeCloseTo(1, 5);
		expect(outcome.hits).toHaveLength(1);
	});

	it("finds a match on the opposite strand", () => {
		const query = reverseComplement(GENOMES["3_gamma.fas"].slice(100, 900));
		expect(searchDatabase(database, query).hits[0].file).toBe("3_gamma.fas");
	});

	it("ranks a close relative first and estimates identity", () => {
		const query = mutate(GENOMES["1_alpha.fas"].slice(2_000, 4_000), 50);
		const [best] = searchDatabase(database, query).hits;
		expect(best.file).toBe("1_alpha.fas");
		expect(best.identity).toBeGreaterThan(95);
		expect(best.identity).toBeLessThan(100);
	});

	it("matches a sequence with unknown bases in it", () => {
		const slice = GENOMES["1_alpha.fas"].slice(10_000, 10_600);
		const query = `${slice.slice(0, 300)}NNNNN${slice.slice(305)}`;
		expect(searchDatabase(database, query).hits[0].file).toBe("1_alpha.fas");
	});

	it("counts files that match equally well", () => {
		const shared = randomGenome(3_000, 7);
		const twins = decodeDatabase(
			encodeDatabase([
				{ file: "a.fas", sequence: `${randomGenome(500, 8)}${shared}` },
				{ file: "b.fas", sequence: `${shared}${randomGenome(500, 9)}` },
				{ file: "c.fas", sequence: randomGenome(3_500, 10) },
			]).buffer as ArrayBuffer,
		);
		const outcome = searchDatabase(twins, shared.slice(100, 900));
		expect(outcome.tied).toBe(2);
		expect(outcome.matches).toBe(2);
		expect(outcome.hits.map((hit) => hit.file)).toEqual(["a.fas", "b.fas"]);
	});

	it("reports nothing for an unrelated sequence", () => {
		const outcome = searchDatabase(database, randomGenome(800, 99));
		expect(outcome.hits).toEqual([]);
	});

	it("counts each word once however often it repeats", () => {
		const unit = GENOMES["2_beta.fas"].slice(0, 100);
		const outcome = searchDatabase(database, unit.repeat(5));
		expect(outcome.hits[0].file).toBe("2_beta.fas");
		expect(outcome.hits[0].shared).toBeLessThanOrEqual(outcome.queryWords);
	});

	it("has no words to search for in a sequence of unknown bases", () => {
		const outcome = searchDatabase(database, "N".repeat(MIN_QUERY_LENGTH));
		expect(outcome.queryWords).toBe(0);
		expect(outcome.hits).toEqual([]);
	});
});
