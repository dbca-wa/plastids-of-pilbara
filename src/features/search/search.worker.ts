import { DATA_URLS } from "@/shared/constants/assets";
import { decodeDatabase, type SequenceDatabase } from "./utils/database-format";
import { searchDatabase, type SearchOutcome } from "./utils/kmer-search";

/**
 * Runs the sequence search away from the page, so scanning the database never
 * freezes it. The database is fetched on the first search and kept for the
 * next ones.
 */
export type SearchRequest = { type: "search"; sequence: string };

export type SearchMessage =
	| { type: "downloading"; loadedBytes: number }
	| { type: "searching" }
	| ({ type: "result" } & SearchOutcome)
	| { type: "error"; message: string };

let database: Promise<SequenceDatabase> | undefined;

const send = (message: SearchMessage) => self.postMessage(message);

const download = async (): Promise<SequenceDatabase> => {
	const response = await fetch(DATA_URLS.sequenceDatabase);
	if (!response.ok || !response.body) {
		throw new Error("The sequence database could not be loaded.");
	}
	const chunks: Uint8Array[] = [];
	let loadedBytes = 0;
	const reader = response.body.getReader();
	for (;;) {
		const { done, value } = await reader.read();
		if (done) break;
		chunks.push(value);
		loadedBytes += value.length;
		send({ type: "downloading", loadedBytes });
	}
	const bytes = new Uint8Array(loadedBytes);
	let offset = 0;
	for (const chunk of chunks) {
		bytes.set(chunk, offset);
		offset += chunk.length;
	}
	return decodeDatabase(bytes.buffer);
};

self.onmessage = async (event: MessageEvent<SearchRequest>) => {
	try {
		if (!database) {
			send({ type: "downloading", loadedBytes: 0 });
			database = download();
			database.catch(() => {
				database = undefined;
			});
		}
		const loaded = await database;
		send({ type: "searching" });
		send({ type: "result", ...searchDatabase(loaded, event.data.sequence) });
	} catch (error) {
		send({
			type: "error",
			message:
				error instanceof Error
					? error.message
					: "The search could not be completed.",
		});
	}
};
