import { useCallback, useEffect, useRef, useState } from "react";
import type { SearchMessage } from "../search.worker";
import type { SearchOutcome } from "../utils/kmer-search";

export type SearchState =
	| { status: "idle" }
	| { status: "downloading"; loadedBytes: number }
	| { status: "searching" }
	| { status: "done"; outcome: SearchOutcome; bases: number }
	| { status: "error"; message: string };

/**
 * Searches the genome database for a sequence in a background worker. The
 * database is downloaded on the first search and reused afterwards.
 */
export const useSequenceSearch = () => {
	const [state, setState] = useState<SearchState>({ status: "idle" });
	const worker = useRef<Worker | null>(null);
	const bases = useRef(0);
	const databaseLoaded = useRef(false);

	useEffect(
		() => () => {
			worker.current?.terminate();
			worker.current = null;
		},
		[],
	);

	const search = useCallback((sequence: string) => {
		if (!worker.current) {
			const created = new Worker(
				new URL("../search.worker.ts", import.meta.url),
				{ type: "module" },
			);
			created.onmessage = (event: MessageEvent<SearchMessage>) => {
				const message = event.data;
				if (message.type === "downloading") {
					setState({ status: "downloading", loadedBytes: message.loadedBytes });
				} else if (message.type === "searching") {
					databaseLoaded.current = true;
					setState({ status: "searching" });
				} else if (message.type === "result") {
					setState({
						status: "done",
						outcome: {
							queryWords: message.queryWords,
							hits: message.hits,
							matches: message.matches,
							tied: message.tied,
						},
						bases: bases.current,
					});
				} else {
					setState({ status: "error", message: message.message });
				}
			};
			created.onerror = () =>
				setState({
					status: "error",
					message: "The search could not be started in this browser.",
				});
			worker.current = created;
		}
		bases.current = sequence.length;
		setState(
			databaseLoaded.current
				? { status: "searching" }
				: { status: "downloading", loadedBytes: 0 },
		);
		worker.current.postMessage({ type: "search", sequence });
	}, []);

	return { state, search };
};
