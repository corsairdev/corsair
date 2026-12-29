import { deflateSync, Inflate } from 'fflate';
import { PptxFormatError } from './xml';

/**
 * One file in a .pptx, as it is packed. Pictures and video are most of a
 * deck, so an entry stays compressed: it is unpacked only when its content
 * is needed, and an entry nothing changed is written back byte for byte.
 */
export type ZipEntry = {
	/** 0 is stored, 8 is deflated. */
	method: 0 | 8;
	crc: number;
	/** Unpacked size, as the file declares it. */
	size: number;
	data: Uint8Array;
};

const NOT_A_ZIP =
	'The file is not a PowerPoint presentation (.pptx): it is not a valid zip package.';
const END_OF_DIRECTORY = 0x06054b50;
const DIRECTORY_RECORD = 0x02014b50;
const LOCAL_RECORD = 0x04034b50;
/** The end record and the longest comment that can follow it. */
const END_SEARCH_BYTES = 22 + 0xffff;

/** Reads a zip's directory. No entry is unpacked here. */
export function readZip(
	bytes: Uint8Array,
	maxEntries: number,
): Map<string, ZipEntry> {
	const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
	let end = bytes.byteLength - 22;
	const stop = Math.max(0, bytes.byteLength - END_SEARCH_BYTES);
	while (end >= stop && view.getUint32(end, true) !== END_OF_DIRECTORY)
		end -= 1;
	if (end < stop || end < 0) throw new PptxFormatError(NOT_A_ZIP);
	const count = view.getUint16(end + 10, true);
	let at = view.getUint32(end + 16, true);
	if (count === 0xffff || at === 0xffffffff) {
		throw new PptxFormatError(
			'The file is a 64-bit zip, which this plugin does not read. Save it again in PowerPoint and try once more.',
		);
	}
	if (count > maxEntries) {
		throw new PptxFormatError(
			`The presentation has ${count} parts; this plugin opens up to ${maxEntries}.`,
		);
	}
	const names = new TextDecoder();
	const out = new Map<string, ZipEntry>();
	try {
		for (let i = 0; i < count; i += 1) {
			if (view.getUint32(at, true) !== DIRECTORY_RECORD)
				throw new PptxFormatError(NOT_A_ZIP);
			const flags = view.getUint16(at + 8, true);
			const method = view.getUint16(at + 10, true);
			const packed = view.getUint32(at + 20, true);
			const nameLength = view.getUint16(at + 28, true);
			const local = view.getUint32(at + 42, true);
			const name = names.decode(bytes.subarray(at + 46, at + 46 + nameLength));
			if (!name.endsWith('/')) {
				if (flags & 1) {
					throw new PptxFormatError(
						'The presentation is encrypted. Remove its password in PowerPoint first.',
					);
				}
				if (method !== 0 && method !== 8) {
					throw new PptxFormatError(
						'The file is packed in a way PowerPoint does not use. Save it again in PowerPoint and try once more.',
					);
				}
				if (out.has(name)) {
					throw new PptxFormatError(
						'The file holds two parts with the same name, so it is damaged.',
					);
				}
				if (view.getUint32(local, true) !== LOCAL_RECORD)
					throw new PptxFormatError(NOT_A_ZIP);
				const start =
					local +
					30 +
					view.getUint16(local + 26, true) +
					view.getUint16(local + 28, true);
				if (start + packed > bytes.byteLength)
					throw new PptxFormatError(NOT_A_ZIP);
				out.set(name, {
					method,
					crc: view.getUint32(at + 16, true),
					size: view.getUint32(at + 24, true),
					data: bytes.subarray(start, start + packed),
				});
			}
			at +=
				46 +
				nameLength +
				view.getUint16(at + 30, true) +
				view.getUint16(at + 32, true);
		}
	} catch (error) {
		// A read past the end: the directory points outside the file.
		if (error instanceof RangeError) throw new PptxFormatError(NOT_A_ZIP);
		throw error;
	}
	return out;
}

/** How much packed data is unpacked between two checks of the size so far. */
const INFLATE_STEP = 16 * 1024;

/**
 * An entry's content. The declared size comes from the file itself, so the
 * real one is counted while unpacking: a part that is larger than it says is
 * refused before it fills the memory, and the limits on declared sizes hold.
 */
export function unpack(entry: ZipEntry, maxBytes: number): Uint8Array {
	const tooLarge = () =>
		new PptxFormatError(
			`A part of the presentation unpacks to more than the ${maxBytes} bytes this plugin reads.`,
		);
	const lies = () =>
		new PptxFormatError(
			'A part of the presentation is larger than the file says, so the file is damaged.',
		);
	if (entry.size > maxBytes) throw tooLarge();
	if (entry.method === 0) {
		if (entry.data.byteLength > entry.size) throw lies();
		return entry.data;
	}
	const chunks: Uint8Array[] = [];
	let total = 0;
	const inflate = new Inflate((chunk) => {
		total += chunk.byteLength;
		if (total <= entry.size) chunks.push(chunk);
	});
	try {
		for (let at = 0; at < entry.data.byteLength; at += INFLATE_STEP) {
			const next = at + INFLATE_STEP;
			inflate.push(
				entry.data.subarray(at, next),
				next >= entry.data.byteLength,
			);
			if (total > entry.size) throw lies();
		}
	} catch (error) {
		if (error instanceof PptxFormatError) throw error;
		throw new PptxFormatError(
			'A part of the presentation is damaged and cannot be unpacked.',
		);
	}
	const out = new Uint8Array(total);
	let at = 0;
	for (const chunk of chunks) {
		out.set(chunk, at);
		at += chunk.byteLength;
	}
	return out;
}

/** Packs content as a new entry. Pictures are stored: they are compressed already. */
export function pack(content: Uint8Array, compress: boolean): ZipEntry {
	return {
		method: compress ? 8 : 0,
		crc: crc32(content),
		size: content.byteLength,
		data: compress ? deflateSync(content, { level: 6 }) : content,
	};
}

/** The size writeZip's result will have. */
export function zipSize(entries: Map<string, ZipEntry>): number {
	let size = 22;
	const names = new TextEncoder();
	for (const [name, entry] of entries)
		size += 76 + 2 * names.encode(name).byteLength + entry.data.byteLength;
	return size;
}

/** Writes entries as a zip, each one's packed bytes as they are. */
export function writeZip(entries: Map<string, ZipEntry>): Uint8Array {
	const out = new Uint8Array(zipSize(entries));
	const view = new DataView(out.buffer);
	const encoder = new TextEncoder();
	const directory: { name: Uint8Array; entry: ZipEntry; offset: number }[] = [];
	let at = 0;
	/** The fields the local and directory records share, from "version needed" to "extra length". */
	const fields = (from: number, name: Uint8Array, entry: ZipEntry) => {
		view.setUint16(from, 20, true);
		// Bit 11: the name is UTF-8.
		view.setUint16(from + 2, 0x800, true);
		view.setUint16(from + 4, entry.method, true);
		// 1 January 1980, the date Office itself writes.
		view.setUint16(from + 8, 0x21, true);
		view.setUint32(from + 10, entry.crc, true);
		view.setUint32(from + 14, entry.data.byteLength, true);
		view.setUint32(from + 18, entry.size, true);
		view.setUint16(from + 22, name.byteLength, true);
	};
	for (const [path, entry] of entries) {
		const name = encoder.encode(path);
		directory.push({ name, entry, offset: at });
		view.setUint32(at, LOCAL_RECORD, true);
		fields(at + 4, name, entry);
		out.set(name, at + 30);
		out.set(entry.data, at + 30 + name.byteLength);
		at += 30 + name.byteLength + entry.data.byteLength;
	}
	const start = at;
	for (const { name, entry, offset } of directory) {
		view.setUint32(at, DIRECTORY_RECORD, true);
		view.setUint16(at + 4, 20, true);
		fields(at + 6, name, entry);
		view.setUint32(at + 42, offset, true);
		out.set(name, at + 46);
		at += 46 + name.byteLength;
	}
	view.setUint32(at, END_OF_DIRECTORY, true);
	view.setUint16(at + 8, directory.length, true);
	view.setUint16(at + 10, directory.length, true);
	view.setUint32(at + 12, at - start, true);
	view.setUint32(at + 16, start, true);
	return out;
}

const CRC_TABLE = Uint32Array.from({ length: 256 }, (_, n) => {
	let c = n;
	for (let k = 0; k < 8; k += 1) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
	return c;
});

function crc32(bytes: Uint8Array): number {
	let c = 0xffffffff;
	for (const byte of bytes)
		c = (CRC_TABLE[(c ^ byte) & 0xff] as number) ^ (c >>> 8);
	return (c ^ 0xffffffff) >>> 0;
}
