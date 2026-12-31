import type { Sample } from "@/shared/types/sample.types";
import {
	florabaseUrl,
	sortByFamilyAndSpecies,
	speciesName,
	statusOf,
} from "./samples";

const sample = (overrides: Partial<Sample>): Sample => ({
	index: "1",
	id: "1",
	plate: "1",
	well: "A01",
	sample: "1",
	florabase: "",
	sheet_id: "",
	exclude_cpt: "false",
	family: "Poaceae",
	name: "Cymbopogon_obtectus",
	filename: "",
	url_fastq: "",
	...overrides,
});

describe("sample helpers", () => {
	it("shows species names with spaces", () => {
		expect(speciesName(sample({ name: "Acacia_sp._Hamersley" }))).toBe(
			"Acacia sp. Hamersley",
		);
	});

	it("reports a query when the flag is set", () => {
		expect(statusOf(sample({ exclude_cpt: "true" }))).toBe("query");
		expect(statusOf(sample({}))).toBe("ok");
	});

	it("orders by family and then species, ignoring case", () => {
		const ordered = sortByFamilyAndSpecies([
			sample({ id: "a", family: "Poaceae", name: "Zea_mays" }),
			sample({ id: "b", family: "asteraceae", name: "Bidens" }),
			sample({ id: "c", family: "Poaceae", name: "avena" }),
		]);
		expect(ordered.map((s) => s.id)).toEqual(["b", "c", "a"]);
	});

	it("links to the FloraBase profile", () => {
		expect(florabaseUrl("281")).toBe(
			"https://florabase.dbca.wa.gov.au/browse/profile/281",
		);
	});
});
