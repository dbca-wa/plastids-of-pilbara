import { Link } from "react-router";
import { ROUTES } from "@/shared/constants/routes";
import { sequenceUrl } from "@/shared/constants/assets";
import type { Sample } from "@/shared/types/sample.types";
import { K, type SearchOutcome } from "../utils/kmer-search";

interface SearchResultsProps {
	outcome: SearchOutcome;
	/** Length of the sequence searched for, in bases. */
	bases: number;
	samples: Sample[];
}

const percent = (value: number, digits = 1): string =>
	`${value.toLocaleString("en-AU", {
		minimumFractionDigits: digits,
		maximumFractionDigits: digits,
	})}%`;

const cellClass = "px-[10px] py-[4px]";

/** The sequences most similar to the one searched for, best first. */
export const SearchResults = ({
	outcome,
	bases,
	samples,
}: SearchResultsProps) => {
	const byFile = new Map(samples.map((sample) => [sample.filename, sample]));
	if (outcome.queryWords === 0) {
		return (
			<p role="status" className="text-center">
				Your sequence has no unbroken run of {K} or more A, T, C or G bases, so
				there is nothing to compare.
			</p>
		);
	}
	if (outcome.hits.length === 0) {
		return (
			<p role="status" className="text-center">
				No sequence in the database is similar to your sequence (
				{bases.toLocaleString("en-AU")} bases).
			</p>
		);
	}
	return (
		<section aria-labelledby="results-heading" className="mb-[2em]">
			<h3 id="results-heading">Most similar sequences</h3>
			<p className="text-[0.9em]">
				Compared with your {bases.toLocaleString("en-AU")} base sequence, on
				either strand. Coverage is the share of its {K}-base words found in the
				database sequence. Identity is estimated from coverage.
			</p>
			{outcome.tied > outcome.hits.length && (
				<p role="status" className="text-[0.9em]">
					{outcome.tied} sequences match equally well, which happens when the
					sequence comes from a region shared by many species. Only the first{" "}
					{outcome.hits.length} are listed.
				</p>
			)}
			<div
				className="overflow-x-auto"
				tabIndex={0}
				role="region"
				aria-label="Search results"
			>
				<table className="m-0 w-full text-left">
					<caption className="sr-only">
						Database sequences most similar to the submitted sequence
					</caption>
					<thead>
						<tr className="border-b-2 border-line text-[0.9em] text-heading">
							<th scope="col" className={cellClass}>
								Rank
							</th>
							<th scope="col" className={cellClass}>
								ID
							</th>
							<th scope="col" className={cellClass}>
								Species
							</th>
							<th scope="col" className={cellClass}>
								Family
							</th>
							<th scope="col" className={`${cellClass} text-right`}>
								Coverage
							</th>
							<th scope="col" className={`${cellClass} text-right`}>
								Identity
							</th>
							<th scope="col" className={cellClass}>
								Data
							</th>
						</tr>
					</thead>
					<tbody>
						{outcome.hits.map((hit, index) => {
							const sample = byFile.get(hit.file);
							const id = sample?.id ?? hit.file.split("_")[0];
							return (
								<tr key={hit.file} className="border-t border-line">
									<td className={cellClass}>{index + 1}</td>
									<td className={cellClass}>{id}</td>
									<td className={cellClass}>
										<em>{sample ? sample.name.split("_").join(" ") : ""}</em>
									</td>
									<td className={cellClass}>{sample?.family}</td>
									<td className={`${cellClass} text-right`}>
										{percent(hit.coverage * 100)}
									</td>
									<td className={`${cellClass} text-right`}>
										{percent(hit.identity)}
									</td>
									<td className={`${cellClass} whitespace-nowrap`}>
										<Link to={`${ROUTES.EXPLORER}?q=${encodeURIComponent(id)}`}>
											Details
										</Link>
										{" · "}
										<a
											href={sequenceUrl(hit.file)}
											target="_blank"
											rel="noreferrer"
										>
											FastA
										</a>
									</td>
								</tr>
							);
						})}
					</tbody>
				</table>
			</div>
		</section>
	);
};
