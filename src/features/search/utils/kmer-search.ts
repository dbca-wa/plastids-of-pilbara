import { baseCode, type SequenceDatabase } from "./database-format";

/** Length of the words compared. 16 bases fit exactly in 32 bits. */
export const K = 16;
/** Shortest sequence that can be searched, in bases. */
export const MIN_QUERY_LENGTH = 32;

const HASH_MULTIPLIER = 0x9e3779b1;

/**
 * The distinct words of the query, held in an open addressing hash table.
 * Each word is stored as the smaller of itself and its reverse complement, so
 * a match is found whichever strand the database sequence is on.
 */
export interface QueryWords {
	keys: Uint32Array;
	used: Uint8Array;
	shift: number;
	mask: number;
	/** Number of distinct words in the query. */
	distinct: number;
}

export const buildQueryWords = (sequence: string): QueryWords => {
	const bits = Math.max(
		4,
		Math.ceil(Math.log2(Math.max(sequence.length, 1) * 2)),
	);
	const size = 1 << bits;
	const keys = new Uint32Array(size);
	const used = new Uint8Array(size);
	const shift = 32 - bits;
	const mask = size - 1;
	let distinct = 0;
	let forward = 0;
	let reverse = 0;
	let filled = 0;
	for (let i = 0; i < sequence.length; i++) {
		const code = baseCode(sequence.charCodeAt(i));
		if (code < 0) {
			filled = 0;
			continue;
		}
		forward = ((forward << 2) | code) >>> 0;
		reverse = ((reverse >>> 2) | ((3 - code) << 30)) >>> 0;
		if (++filled < K) continue;
		const word = forward < reverse ? forward : reverse;
		let slot = Math.imul(word, HASH_MULTIPLIER) >>> shift;
		while (used[slot] === 1 && keys[slot] !== word) slot = (slot + 1) & mask;
		if (used[slot] === 0) {
			used[slot] = 1;
			keys[slot] = word;
			distinct++;
		}
	}
	return { keys, used, shift, mask, distinct };
};

/**
 * Counts, for every file in the database, how many distinct words of the query
 * it contains. Both strands are considered. `onProgress` receives the number of
 * files done so far.
 */
export const countSharedWords = (
	database: SequenceDatabase,
	query: QueryWords,
	onProgress?: (done: number, total: number) => void,
): Uint32Array => {
	const { keys, used, shift, mask } = query;
	const { packed, files } = database;
	const stamps = new Uint16Array(keys.length);
	const counts = new Uint32Array(files.length);
	let position = 0;
	for (let fileIndex = 0; fileIndex < files.length; fileIndex++) {
		const stamp = fileIndex + 1;
		let shared = 0;
		for (const length of files[fileIndex].contigs) {
			let forward = 0;
			let reverse = 0;
			for (let i = 0; i < length; i++, position++) {
				const code = (packed[position >>> 4] >>> ((position & 15) << 1)) & 3;
				forward = ((forward << 2) | code) >>> 0;
				reverse = ((reverse >>> 2) | ((3 - code) << 30)) >>> 0;
				if (i < K - 1) continue;
				const word = forward < reverse ? forward : reverse;
				let slot = Math.imul(word, HASH_MULTIPLIER) >>> shift;
				while (used[slot] === 1) {
					if (keys[slot] === word) {
						if (stamps[slot] !== stamp) {
							stamps[slot] = stamp;
							shared++;
						}
						break;
					}
					slot = (slot + 1) & mask;
				}
			}
		}
		counts[fileIndex] = shared;
		if (onProgress && fileIndex % 25 === 24)
			onProgress(fileIndex + 1, files.length);
	}
	return counts;
};

export interface SearchHit {
	file: string;
	/** Distinct query words found in this file. */
	shared: number;
	/** Fraction of the query's words found in this file, 0 to 1. */
	coverage: number;
	/** Estimated percentage identity over the matching region. */
	identity: number;
}

export interface RankedHits {
	/** The best matches, best first. */
	hits: SearchHit[];
	/** All files that matched, not only those listed. */
	matches: number;
	/** How many files share the best score. Conserved regions give many ties. */
	tied: number;
}

/** Most hits listed. */
export const MAX_HITS = 10;

/**
 * Orders files by how much of the query they contain and drops chance
 * matches. A match needs at least 3 shared words and 2% of the query's words.
 * The identity estimate converts the shared fraction back to a per-base
 * identity, since a word survives only when all 16 of its bases match.
 */
export const rankHits = (
	files: string[],
	counts: Uint32Array,
	queryWords: number,
	limit = MAX_HITS,
): RankedHits => {
	if (queryWords === 0) return { hits: [], matches: 0, tied: 0 };
	const minimum = Math.max(3, Math.ceil(queryWords * 0.02));
	const hits: SearchHit[] = [];
	for (let i = 0; i < files.length; i++) {
		if (counts[i] < minimum) continue;
		const coverage = Math.min(counts[i] / queryWords, 1);
		hits.push({
			file: files[i],
			shared: counts[i],
			coverage,
			identity: coverage ** (1 / K) * 100,
		});
	}
	hits.sort((a, b) => b.shared - a.shared || a.file.localeCompare(b.file));
	const tied = hits.filter((hit) => hit.shared === hits[0]?.shared).length;
	return { hits: hits.slice(0, limit), matches: hits.length, tied };
};

export interface SearchOutcome extends RankedHits {
	queryWords: number;
}

/** Searches the database for the sequences most similar to the query. */
export const searchDatabase = (
	database: SequenceDatabase,
	sequence: string,
	onProgress?: (done: number, total: number) => void,
): SearchOutcome => {
	const query = buildQueryWords(sequence);
	const counts = countSharedWords(database, query, onProgress);
	return {
		queryWords: query.distinct,
		...rankHits(
			database.files.map((file) => file.file),
			counts,
			query.distinct,
		),
	};
};
