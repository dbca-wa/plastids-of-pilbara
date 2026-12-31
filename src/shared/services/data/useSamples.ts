import { useQuery } from "@tanstack/react-query";
import { DATA_URLS } from "@/shared/constants/assets";
import type { Sample } from "@/shared/types/sample.types";
import { fetchTsv } from "./tsv";

/** All sequenced samples. The data is a static file, so it is fetched once. */
export const useSamples = () =>
	useQuery({
		queryKey: ["samples"],
		queryFn: () => fetchTsv<Sample>(DATA_URLS.table),
	});

/** Totals derived from the sample table; undefined until it has loaded. */
export const useSampleStats = () => {
	const { data } = useSamples();
	if (!data) return undefined;
	return {
		sampleCount: data.length,
		speciesCount: new Set(data.map((sample) => sample.name)).size,
	};
};
