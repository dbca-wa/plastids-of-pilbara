import { useId, useMemo, useState, type ReactNode } from "react";
import { cn } from "@/shared/utils/cn";
import { matchesQuery, sortIndexes, type SortState } from "./table-logic";

export interface DataTableColumn<T> {
	header: string;
	/** Visible cell content. */
	cell: (row: T) => ReactNode;
	/** Plain text used for sorting and searching. */
	text: (row: T) => string;
	/** Aligns the column to the right, for numbers. */
	numeric?: boolean;
}

interface DataTableProps<T> {
	columns: DataTableColumn<T>[];
	rows: T[];
	getRowKey: (row: T) => string;
	/** Initial order, as a column index and direction. Rows keep their given order when null. */
	initialSort?: SortState | null;
	/** Height at which the rows start to scroll, as a CSS length. The header stays in view. */
	maxHeight?: string;
	caption: string;
	className?: string;
	/** Text the search box starts with. */
	initialQuery?: string;
}

const SortArrows = ({
	direction,
}: {
	direction: SortState["direction"] | null;
}) => (
	<span
		aria-hidden
		className="ml-[0.4em] inline-flex flex-col text-[0.5em] leading-[0.8] align-middle"
	>
		<span className={direction === "asc" ? "opacity-100" : "opacity-25"}>
			▲
		</span>
		<span className={direction === "desc" ? "opacity-100" : "opacity-25"}>
			▼
		</span>
	</span>
);

/** Sortable, searchable table that scrolls within a fixed height. */
export const DataTable = <T,>({
	columns,
	rows,
	getRowKey,
	initialSort = null,
	maxHeight,
	caption,
	className,
	initialQuery = "",
}: DataTableProps<T>) => {
	const searchId = useId();
	const [query, setQuery] = useState(initialQuery);
	const [sort, setSort] = useState<SortState | null>(initialSort);

	const texts = useMemo(
		() => rows.map((row) => columns.map((column) => column.text(row))),
		[rows, columns],
	);

	const visible = useMemo(() => {
		let indexes = texts
			.map((_, index) => index)
			.filter((index) => matchesQuery(texts[index], query));
		if (sort) {
			const order = sortIndexes(
				indexes.map((index) => texts[index][sort.column]),
				sort.direction,
			);
			indexes = order.map((position) => indexes[position]);
		}
		return indexes;
	}, [texts, query, sort]);

	const toggleSort = (column: number) =>
		setSort((previous) =>
			previous?.column === column
				? { column, direction: previous.direction === "asc" ? "desc" : "asc" }
				: { column, direction: "asc" },
		);

	return (
		<div className={className}>
			<div className="mx-auto mb-[1em] w-fit text-center medium:mr-0 medium:ml-auto medium:text-left">
				<label htmlFor={searchId} className="mb-[0.5em]">
					Search:
				</label>
				<input
					id={searchId}
					type="search"
					value={query}
					onChange={(event) => setQuery(event.target.value)}
					className="inline-block w-[11em]"
				/>
			</div>
			<div
				className="overflow-auto"
				style={{ maxHeight }}
				tabIndex={0}
				role="region"
				aria-label={caption}
			>
				<table className="m-0 w-full text-left">
					<caption className="sr-only">{caption}</caption>
					<thead>
						<tr>
							{columns.map((column, index) => {
								const direction =
									sort?.column === index ? sort.direction : null;
								return (
									<th
										key={column.header}
										scope="col"
										aria-sort={
											direction === "asc"
												? "ascending"
												: direction === "desc"
													? "descending"
													: undefined
										}
										className={cn(
											"sticky top-0 z-[1] border-b-2 border-line bg-white px-[10px] py-[4px] text-[0.9em] font-medium text-heading",
											column.numeric && "text-right",
										)}
									>
										<button
											type="button"
											onClick={() => toggleSort(index)}
											className="cursor-pointer font-medium whitespace-nowrap"
										>
											{column.header}
											<SortArrows direction={direction} />
										</button>
									</th>
								);
							})}
						</tr>
					</thead>
					<tbody>
						{visible.length === 0 ? (
							<tr>
								<td
									colSpan={columns.length}
									className="px-[10px] py-[4px] text-center"
								>
									No matching records found
								</td>
							</tr>
						) : (
							visible.map((rowIndex) => (
								<tr
									key={getRowKey(rows[rowIndex])}
									className="border-t border-line hover:bg-tint"
								>
									{columns.map((column) => (
										<td
											key={column.header}
											className={cn(
												"px-[10px] py-[4px]",
												column.numeric && "text-right",
											)}
										>
											{column.cell(rows[rowIndex])}
										</td>
									))}
								</tr>
							))
						)}
					</tbody>
				</table>
			</div>
			<p
				role="status"
				className="mt-[1em] mb-[1em] text-[0.9em] leading-[1.5em]"
			>
				{visible.length === 0
					? "Showing 0 to 0 of 0 entries"
					: `Showing 1 to ${visible.length} of ${visible.length} entries`}
				{visible.length < rows.length &&
					` (filtered from ${rows.length} total entries)`}
			</p>
		</div>
	);
};
