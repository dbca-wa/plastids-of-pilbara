/** One sequenced sample, as listed in the metadata table. */
export interface Sample {
	index: string;
	id: string;
	plate: string;
	well: string;
	sample: string;
	/** FloraBase taxon number, or blank. */
	florabase: string;
	/** Herbarium or AusPlots identifier. */
	sheet_id: string;
	/** "true" when the sample is flagged for a query. */
	exclude_cpt: string;
	family: string;
	/** Species name with underscores for spaces. */
	name: string;
	/** Name of the genome FastA file, or blank. */
	filename: string;
	/** Location of the raw sequencing reads. */
	url_fastq: string;
}
