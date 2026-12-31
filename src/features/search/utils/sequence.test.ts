import { MAX_SEQUENCE_LENGTH, parseSequenceInput } from "./sequence";

describe("parseSequenceInput", () => {
	it("asks for input when the text is blank", () => {
		expect(parseSequenceInput("  \n ")).toMatchObject({ ok: false });
	});

	it("reads a FastA sequence over several lines", () => {
		expect(parseSequenceInput(">sample 1\nACGT\nacgt\n")).toEqual({
			ok: true,
			value: { header: "sample 1", sequence: "ACGTACGT" },
		});
	});

	it("joins plain lines after trimming them", () => {
		expect(parseSequenceInput("  ATC \n G ")).toEqual({
			ok: true,
			value: { header: null, sequence: "ATCG" },
		});
	});

	it("treats other letters as N", () => {
		const result = parseSequenceInput("ACRYTG-U");
		expect(result).toMatchObject({ ok: true });
		if (result.ok) expect(result.value.sequence).toBe("ACNNTGNN");
	});

	it("rejects more than one FastA sequence", () => {
		expect(parseSequenceInput(">a\nACGT\n>b\nACGT")).toEqual({
			ok: false,
			error: "Only one sequence may be submitted at a time.",
		});
	});

	it("rejects a header with no bases", () => {
		expect(parseSequenceInput(">only a header")).toMatchObject({
			ok: false,
		});
	});

	it("rejects sequences over the limit", () => {
		const long = "A".repeat(MAX_SEQUENCE_LENGTH + 1);
		expect(parseSequenceInput(long)).toMatchObject({ ok: false });
		expect(parseSequenceInput("A".repeat(MAX_SEQUENCE_LENGTH))).toMatchObject({
			ok: true,
		});
	});
});
