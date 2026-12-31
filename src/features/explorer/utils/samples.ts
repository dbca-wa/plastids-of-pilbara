import type { Sample } from "@/shared/types/sample.types";

/** Species name as displayed: underscores become spaces. */
export const speciesName = (sample: Sample): string =>
	sample.name.split("_").join(" ");

export const isQuery = (sample: Sample): boolean =>
	sample.exclude_cpt === "true";

export const statusOf = (sample: Sample): "ok" | "query" =>
	isQuery(sample) ? "query" : "ok";

/** Orders samples by family, then species, ignoring case. */
export const sortByFamilyAndSpecies = (samples: Sample[]): Sample[] =>
	[...samples].sort((a, b) => {
		const family = a.family.toLowerCase();
		const otherFamily = b.family.toLowerCase();
		if (family !== otherFamily) return family < otherFamily ? -1 : 1;
		const species = speciesName(a).toLowerCase();
		const otherSpecies = speciesName(b).toLowerCase();
		if (species === otherSpecies) return 0;
		return species < otherSpecies ? -1 : 1;
	});

export const florabaseUrl = (taxonId: string): string =>
	`https://florabase.dbca.wa.gov.au/browse/profile/${taxonId}`;

/** Labels for the details shown when a sample is opened. */
export const SAMPLE_FIELDS: { key: keyof Sample; label: string }[] = [
	{ key: "id", label: "ID" },
	{ key: "family", label: "Family" },
	{ key: "name", label: "Species" },
	{ key: "sheet_id", label: "Herbarium or AusPlots ID" },
	{ key: "florabase", label: "FloraBase taxon" },
	{ key: "exclude_cpt", label: "Query flag" },
	{ key: "plate", label: "Plate" },
	{ key: "well", label: "Well" },
	{ key: "sample", label: "Sample" },
	{ key: "index", label: "Index" },
	{ key: "filename", label: "Genome file" },
	{ key: "url_fastq", label: "Reads location" },
];
