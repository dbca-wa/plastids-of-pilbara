/**
 * Compact binary form of the genome sequences, read by the sequence search.
 *
 * Layout (little endian):
 *   uint32  magic "PSDB"
 *   uint32  format version
 *   uint32  byte length of the JSON header
 *   JSON    { files: [{ file, contigs: number[] }] }, padded with spaces to a multiple of 4 bytes
 *   uint32  words holding the bases, 16 per word, two bits each
 *           (A=0, C=1, G=2, T=3), first base in the lowest bits
 *
 * A contig is an unbroken run of A, C, G and T. Any other character (such as N)
 * ends a contig, so no word of the search ever spans an unknown base. The
 * contigs of every file are stored one after another in a single stream.
 *
 * This file has no imports so the build can use it as well as the browser.
 */
const MAGIC = 0x42445350;
const FORMAT_VERSION = 1;
const PREAMBLE_BYTES = 12;

export interface DatabaseFile {
	file: string;
	/** Lengths of the unbroken A, C, G, T runs, in order. */
	contigs: number[];
}

export interface SequenceDatabase {
	files: DatabaseFile[];
	/** Two bits per base, 16 bases per word. */
	packed: Uint32Array;
	totalBases: number;
}

export interface SequenceEntry {
	file: string;
	/** Bases only, with no header or line breaks. */
	sequence: string;
}

/** Two-bit code for a base character code, or -1 for anything else. */
const BASE_CODES = (() => {
	const codes = new Int8Array(256).fill(-1);
	for (const [letter, code] of [
		["A", 0],
		["C", 1],
		["G", 2],
		["T", 3],
	] as const) {
		codes[letter.charCodeAt(0)] = code;
		codes[letter.toLowerCase().charCodeAt(0)] = code;
	}
	return codes;
})();

/** Code (0 to 3) for the character at a position, or -1 for N and the like. */
export const baseCode = (charCode: number): number =>
	charCode < 256 ? BASE_CODES[charCode] : -1;

const align4 = (value: number): number => (value + 3) & ~3;

/** Splits a sequence into its unbroken runs of A, C, G and T as base codes. */
const toContigs = (sequence: string): Uint8Array[] => {
	const contigs: Uint8Array[] = [];
	const run = new Uint8Array(sequence.length);
	let length = 0;
	for (let i = 0; i < sequence.length; i++) {
		const code = baseCode(sequence.charCodeAt(i));
		if (code < 0) {
			if (length > 0) contigs.push(run.slice(0, length));
			length = 0;
		} else {
			run[length++] = code;
		}
	}
	if (length > 0) contigs.push(run.slice(0, length));
	return contigs;
};

export const encodeDatabase = (entries: SequenceEntry[]): Uint8Array => {
	const files: DatabaseFile[] = [];
	const contigRuns: Uint8Array[] = [];
	let totalBases = 0;
	for (const entry of entries) {
		const contigs = toContigs(entry.sequence);
		files.push({ file: entry.file, contigs: contigs.map((c) => c.length) });
		for (const contig of contigs) {
			contigRuns.push(contig);
			totalBases += contig.length;
		}
	}
	const header = new TextEncoder().encode(JSON.stringify({ files }));
	const headerBytes = align4(header.length);
	const wordCount = Math.ceil(totalBases / 16);
	const output = new Uint8Array(PREAMBLE_BYTES + headerBytes + wordCount * 4);
	const view = new DataView(output.buffer);
	view.setUint32(0, MAGIC, true);
	view.setUint32(4, FORMAT_VERSION, true);
	view.setUint32(8, headerBytes, true);
	output.fill(0x20, PREAMBLE_BYTES, PREAMBLE_BYTES + headerBytes);
	output.set(header, PREAMBLE_BYTES);
	const packed = new Uint32Array(wordCount);
	let position = 0;
	for (const run of contigRuns) {
		for (let i = 0; i < run.length; i++, position++) {
			packed[position >>> 4] |= run[i] << ((position & 15) << 1);
		}
	}
	const words = new Uint8Array(packed.buffer);
	if (new Uint8Array(new Uint16Array([1]).buffer)[0] === 1) {
		output.set(words, PREAMBLE_BYTES + headerBytes);
	} else {
		const target = new DataView(output.buffer, PREAMBLE_BYTES + headerBytes);
		packed.forEach((word, i) => target.setUint32(i * 4, word, true));
	}
	return output;
};

export const decodeDatabase = (buffer: ArrayBuffer): SequenceDatabase => {
	const view = new DataView(buffer);
	if (buffer.byteLength < PREAMBLE_BYTES || view.getUint32(0, true) !== MAGIC) {
		throw new Error("The sequence database is not in the expected format.");
	}
	if (view.getUint32(4, true) !== FORMAT_VERSION) {
		throw new Error("The sequence database has an unsupported version.");
	}
	const headerBytes = view.getUint32(8, true);
	const header = JSON.parse(
		new TextDecoder().decode(
			new Uint8Array(buffer, PREAMBLE_BYTES, headerBytes),
		),
	) as { files: DatabaseFile[] };
	const dataOffset = PREAMBLE_BYTES + headerBytes;
	const wordCount = (buffer.byteLength - dataOffset) / 4;
	const packed = new Uint32Array(wordCount);
	for (let i = 0; i < wordCount; i++) {
		packed[i] = view.getUint32(dataOffset + i * 4, true);
	}
	const totalBases = header.files.reduce(
		(sum, file) => sum + file.contigs.reduce((a, b) => a + b, 0),
		0,
	);
	return { files: header.files, packed, totalBases };
};
