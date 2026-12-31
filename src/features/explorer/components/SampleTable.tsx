import { useMemo, useState } from "react";
import sequenceFiles from "virtual:sequence-files";
import {
	DataTable,
	type DataTableColumn,
} from "@/shared/components/data-table/DataTable";
import { sequenceUrl } from "@/shared/constants/assets";
import type { Sample } from "@/shared/types/sample.types";
import {
	florabaseUrl,
	sortByFamilyAndSpecies,
	speciesName,
	statusOf,
} from "../utils/samples";
import { SampleDialog } from "./SampleDialog";

const AVAILABLE_SEQUENCES = new Set(sequenceFiles);

interface SampleTableProps {
	samples: Sample[];
	/** Text the search box starts with. */
	initialQuery?: string;
}

/** Metadata for every sequenced sample, with links to the genome and read data. */
export const SampleTable = ({ samples, initialQuery }: SampleTableProps) => {
	const [selected, setSelected] = useState<Sample | null>(null);
	const rows = useMemo(() => sortByFamilyAndSpecies(samples), [samples]);

	const columns = useMemo<DataTableColumn<Sample>[]>(
		() => [
			{
				header: "ID",
				numeric: true,
				text: (row) => row.id,
				cell: (row) => (
					<button
						type="button"
						onClick={() => setSelected(row)}
						className="cursor-pointer text-accent underline hover:no-underline"
						aria-label={`Details for sample ${row.id}`}
					>
						{row.id}
					</button>
				),
			},
			{
				header: "Herbarium",
				text: (row) => row.sheet_id,
				cell: (row) => row.sheet_id,
			},
			{
				header: "FloraBase",
				numeric: true,
				text: (row) => row.florabase,
				cell: (row) =>
					row.florabase ? (
						<a
							href={florabaseUrl(row.florabase)}
							target="_blank"
							rel="noreferrer"
						>
							{row.florabase}
						</a>
					) : null,
			},
			{
				header: "Status",
				text: statusOf,
				cell: statusOf,
			},
			{
				header: "Family",
				text: (row) => row.family,
				cell: (row) => row.family,
			},
			{
				header: "Species",
				text: speciesName,
				cell: (row) => <em>{speciesName(row)}</em>,
			},
			{
				header: "Genome",
				text: (row) => (AVAILABLE_SEQUENCES.has(row.filename) ? "FastA" : ""),
				cell: (row) =>
					AVAILABLE_SEQUENCES.has(row.filename) ? (
						<a
							href={sequenceUrl(row.filename)}
							target="_blank"
							rel="noreferrer"
						>
							FastA
						</a>
					) : null,
			},
			{
				header: "Reads",
				text: () => "FastQ",
				cell: (row) => (
					<a href={row.url_fastq} target="_blank" rel="noreferrer">
						FastQ
					</a>
				),
			},
		],
		[],
	);

	return (
		<>
			<DataTable
				columns={columns}
				rows={rows}
				getRowKey={(row) => row.id}
				maxHeight="600px"
				caption="Sequenced samples"
				initialQuery={initialQuery}
			/>
			<SampleDialog sample={selected} onClose={() => setSelected(null)} />
		</>
	);
};
