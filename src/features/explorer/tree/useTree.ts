import { useMemo } from "react";
import { useQuery } from "@tanstack/react-query";
import { DATA_URLS } from "@/shared/constants/assets";
import { fetchTsv } from "@/shared/services/data/tsv";
import { buildTree, type Tree, type TreeRow } from "./tree-model";

/** The similarity tree, loaded once from the published data file. */
export const useTree = (): {
	tree: Tree | null;
	isPending: boolean;
	isError: boolean;
} => {
	const { data, isPending, isError } = useQuery({
		queryKey: ["tree"],
		queryFn: () => fetchTsv<TreeRow>(DATA_URLS.tree),
	});
	const tree = useMemo(() => (data ? buildTree(data) : null), [data]);
	return { tree, isPending, isError };
};
