import { useSearchParams } from "react-router";
import { PageHeader, Section } from "@/shared/components/layout/Section";
import { useSamples } from "@/shared/services/data/useSamples";
import { TreeView } from "../tree/TreeView";
import { SampleTable } from "./SampleTable";

/** Metadata table for every sample, followed by the similarity tree. */
export const ExplorerView = () => {
	const { data: samples, isPending, isError } = useSamples();
	const [params] = useSearchParams();

	return (
		<Section
			id="main"
			header={
				<PageHeader
					title="Data Explorer"
					subtitle="Examine sequence similarity and access raw data & metadata"
				/>
			}
		>
			<section>
				{isPending && <p>Loading samples…</p>}
				{isError && <p role="alert">The sample data could not be loaded.</p>}
				{samples && (
					<SampleTable samples={samples} initialQuery={params.get("q") ?? ""} />
				)}
				<div className="mb-[1em]">
					<a href="/data/table.tsv" download>
						<span className="inline-block rounded-md bg-dark px-[1em] py-[0.25em] text-[0.9em] text-white no-underline">
							Download metadata (tab-delimited)
						</span>
					</a>
				</div>
				<TreeView />
			</section>
		</Section>
	);
};
