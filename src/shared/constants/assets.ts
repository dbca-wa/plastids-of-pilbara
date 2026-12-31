/** Images and data files served from public/. */
export const IMAGES = {
	banner: "/images/img_svl_jul_2014_karijini_escarpment_at_wittenoom.jpg",
	hamersley: "/images/img_Hamersley_Range_6_Nov_2003_SvL.jpg",
	train: "/images/pilbara_brockman_train.jpg",
	assemblyFigure: "/images/fig_assembly.png",
} as const;

export const DATA_URLS = {
	table: "/data/table.tsv",
	tree: "/data/tree.tsv",
	sequenceDatabase: "/data/sequence-db.bin",
} as const;

export const sequenceUrl = (filename: string): string =>
	`/data/sequences/${filename}`;
