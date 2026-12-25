import type { Document, Element } from '@xmldom/xmldom';
import type { Zippable } from 'fflate';
import { strToU8, unzipSync, zipSync } from 'fflate';
import {
	CT_NS,
	childElements,
	DocxFormatError,
	PKG_REL_NS,
	parseXml,
	serializeXml,
} from './xml';

/** The largest .docx the plugin opens. Rebuilding a file holds it unpacked in memory several times over. */
export const MAX_DOCX_BYTES = 10 * 1024 * 1024;
/** Unpacked size refused outright: a small zip can expand to gigabytes. */
const MAX_UNPACKED_BYTES = 60 * 1024 * 1024;
/**
 * Largest XML part the plugin parses. A parsed part takes far more memory
 * than its text (about 100 times for one of many short paragraphs), and a
 * 300-page document's text is well under this.
 */
export const MAX_XML_PART_BYTES = 6 * 1024 * 1024;
const MAX_PARTS = 2000;

export const MAIN_DOCUMENT_TYPE =
	'application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml';
export const DOCX_MIME =
	'application/vnd.openxmlformats-officedocument.wordprocessingml.document';

export const REL_TYPE = {
	officeDocument:
		'http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument',
	styles:
		'http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles',
	numbering:
		'http://schemas.openxmlformats.org/officeDocument/2006/relationships/numbering',
	comments:
		'http://schemas.openxmlformats.org/officeDocument/2006/relationships/comments',
	commentsExtended:
		'http://schemas.microsoft.com/office/2011/relationships/commentsExtended',
	hyperlink:
		'http://schemas.openxmlformats.org/officeDocument/2006/relationships/hyperlink',
	header:
		'http://schemas.openxmlformats.org/officeDocument/2006/relationships/header',
	footer:
		'http://schemas.openxmlformats.org/officeDocument/2006/relationships/footer',
	settings:
		'http://schemas.openxmlformats.org/officeDocument/2006/relationships/settings',
	footnotes:
		'http://schemas.openxmlformats.org/officeDocument/2006/relationships/footnotes',
	endnotes:
		'http://schemas.openxmlformats.org/officeDocument/2006/relationships/endnotes',
} as const;

// Parts that are already compressed gain nothing from deflate a second time.
const STORED =
	/\.(png|jpe?g|gif|emf|wmf|tiff?|bmp|webp|mp4|mov|wav|mp3|zip|bin)$/i;

export type Relationship = {
	id: string;
	type: string;
	target: string;
	external: boolean;
};

/**
 * A .docx opened for editing: its parts by name, with XML parts parsed on
 * first use and written back only when changed, so every part the edit did
 * not touch keeps its exact bytes.
 */
export class DocxPackage {
	private readonly raw: Map<string, Uint8Array>;
	private readonly parsed = new Map<string, Document>();
	private readonly dirty = new Set<string>();
	/** The main document part, usually word/document.xml. */
	readonly mainPart: string;

	private constructor(raw: Map<string, Uint8Array>, mainPart: string) {
		this.raw = raw;
		this.mainPart = mainPart;
	}

	static open(bytes: Uint8Array): DocxPackage {
		if (bytes.byteLength > MAX_DOCX_BYTES) {
			throw new DocxFormatError(
				`The document is ${bytes.byteLength} bytes; this plugin edits documents up to ${MAX_DOCX_BYTES} bytes.`,
			);
		}
		// A password-protected .docx, like an old .doc, is a Compound File, not a zip.
		if (
			bytes[0] === 0xd0 &&
			bytes[1] === 0xcf &&
			bytes[2] === 0x11 &&
			bytes[3] === 0xe0
		) {
			throw new DocxFormatError(
				'The document is password-protected or in the old .doc format. Remove the password or save it as a Word Document (.docx) in Word first.',
			);
		}
		let unpacked = 0;
		let count = 0;
		let files: Record<string, Uint8Array>;
		try {
			files = unzipSync(bytes, {
				filter: (file) => {
					count += 1;
					// Both sizes come from the file itself: a stored entry is copied by its
					// compressed size whatever it declares, so count the larger.
					unpacked += Math.max(file.size, file.originalSize);
					if (count > MAX_PARTS || unpacked > MAX_UNPACKED_BYTES) {
						throw new DocxFormatError(
							'The document unpacks to more than this plugin handles.',
						);
					}
					return true;
				},
			});
		} catch (error) {
			if (error instanceof DocxFormatError) throw error;
			throw new DocxFormatError(
				'The file is not a Word document (.docx): it is not a valid zip package.',
			);
		}
		const actual = Object.values(files).reduce(
			(sum, f) => sum + f.byteLength,
			0,
		);
		if (actual > MAX_UNPACKED_BYTES) {
			throw new DocxFormatError(
				'The document unpacks to more than this plugin handles.',
			);
		}
		const raw = new Map(Object.entries(files));
		if (!raw.has('[Content_Types].xml')) {
			throw new DocxFormatError(
				'The file is not a Word document (.docx): it has no [Content_Types].xml.',
			);
		}
		const pkg = new DocxPackage(raw, 'word/document.xml');
		const main = pkg.findMainPart();
		return main === pkg.mainPart ? pkg : new DocxPackage(raw, main);
	}

	/** A package built from scratch (create from Markdown). */
	static fromParts(parts: Record<string, string>): DocxPackage {
		const raw = new Map<string, Uint8Array>();
		for (const [name, xml] of Object.entries(parts))
			raw.set(name, strToU8(xml));
		return new DocxPackage(raw, 'word/document.xml');
	}

	private findMainPart(): string {
		const rels = this.relationshipsOf('');
		const office = rels.find((r) => r.type === REL_TYPE.officeDocument);
		if (
			!office &&
			rels.some((r) => r.type.startsWith('http://purl.oclc.org/ooxml/'))
		) {
			throw new DocxFormatError(
				'The document is saved as Strict Open XML, which this plugin does not edit. Save it in Word as a regular Word Document (.docx) and try again.',
			);
		}
		if (!office) {
			throw new DocxFormatError(
				'The file is not a Word document (.docx): it names no main document.',
			);
		}
		const part = resolveTarget('', office.target);
		const type = this.contentTypeOf(part);
		if (type && !type.startsWith(MAIN_DOCUMENT_TYPE.replace('.main+xml', ''))) {
			throw new DocxFormatError(
				`The file is not a Word document (.docx): its main part is ${type}. If Word opens it, save it there as a Word Document (.docx) first.`,
			);
		}
		if (!this.raw.has(part)) {
			throw new DocxFormatError(`The document's main part ${part} is missing.`);
		}
		return part;
	}

	/**
	 * A free name for a new part in the main part's folder, as the part name
	 * and the relationship target from the main part: comments.xml, or
	 * comments1.xml if that name is taken by another part.
	 */
	newPartBesideMain(
		base: string,
		ext: string,
	): { part: string; target: string } {
		const slash = this.mainPart.lastIndexOf('/');
		const dir = slash >= 0 ? this.mainPart.slice(0, slash + 1) : '';
		for (let n = 0; ; n += 1) {
			const target = `${base}${n === 0 ? '' : n}.${ext}`;
			if (!this.has(`${dir}${target}`))
				return { part: `${dir}${target}`, target };
		}
	}

	has(part: string): boolean {
		return this.raw.has(part) || this.parsed.has(part);
	}

	partNames(): string[] {
		return [...new Set([...this.raw.keys(), ...this.parsed.keys()])];
	}

	xml(part: string): Document {
		const cached = this.parsed.get(part);
		if (cached) return cached;
		const bytes = this.raw.get(part);
		if (!bytes) throw new DocxFormatError(`The document has no part ${part}.`);
		if (bytes.byteLength > MAX_XML_PART_BYTES) {
			throw new DocxFormatError(
				`The document's ${part} is ${bytes.byteLength} bytes of XML; this plugin edits parts up to ${MAX_XML_PART_BYTES}. documents.download still gets the file.`,
			);
		}
		const doc = parseXml(decodeXml(bytes), part);
		this.parsed.set(part, doc);
		return doc;
	}

	/** Marks a part as changed, so save() writes it back. */
	touch(part: string): void {
		if (!this.parsed.has(part)) this.xml(part);
		this.dirty.add(part);
	}

	/** Adds a new XML part with its content type. */
	addXmlPart(part: string, xml: string, contentType: string): Document {
		if (this.has(part)) {
			throw new DocxFormatError(
				'A new part would overwrite one the document already has.',
			);
		}
		const doc = parseXml(xml, part);
		this.parsed.set(part, doc);
		this.dirty.add(part);
		const types = this.xml('[Content_Types].xml');
		const root = types.documentElement;
		if (!root) throw new DocxFormatError('[Content_Types].xml is empty.');
		const exists = childElements(root).some(
			(el) =>
				el.localName === 'Override' &&
				el.getAttribute('PartName') === `/${part}`,
		);
		if (!exists) {
			const override = types.createElementNS(CT_NS, 'Override');
			override.setAttribute('PartName', `/${part}`);
			override.setAttribute('ContentType', contentType);
			root.appendChild(override);
			this.touch('[Content_Types].xml');
		}
		return doc;
	}

	contentTypeOf(part: string): string | null {
		const root = this.xml('[Content_Types].xml').documentElement;
		if (!root) return null;
		for (const el of childElements(root)) {
			if (
				el.localName === 'Override' &&
				el.getAttribute('PartName') === `/${part}`
			) {
				return el.getAttribute('ContentType');
			}
		}
		const ext = part.split('.').pop()?.toLowerCase();
		for (const el of childElements(root)) {
			if (
				el.localName === 'Default' &&
				el.getAttribute('Extension')?.toLowerCase() === ext
			) {
				return el.getAttribute('ContentType');
			}
		}
		return null;
	}

	private relsPartOf(part: string): string {
		if (part === '') return '_rels/.rels';
		const slash = part.lastIndexOf('/');
		const dir = slash >= 0 ? part.slice(0, slash + 1) : '';
		return `${dir}_rels/${part.slice(slash + 1)}.rels`;
	}

	relationshipsOf(part: string): Relationship[] {
		const relsPart = this.relsPartOf(part);
		if (!this.has(relsPart)) return [];
		const root = this.xml(relsPart).documentElement;
		if (!root) return [];
		return childElements(root)
			.filter((el) => el.localName === 'Relationship')
			.map((el) => ({
				id: el.getAttribute('Id') ?? '',
				type: el.getAttribute('Type') ?? '',
				target: el.getAttribute('Target') ?? '',
				external: el.getAttribute('TargetMode') === 'External',
			}));
	}

	/** The part a relationship of `part` points to, or null. */
	relatedPart(part: string, type: string): string | null {
		const rel = this.relationshipsOf(part).find(
			(r) => r.type === type && !r.external,
		);
		return rel ? resolveTarget(part, rel.target) : null;
	}

	/** Adds a relationship from `part` and returns its new id. */
	addRelationship(
		part: string,
		type: string,
		target: string,
		external = false,
	): string {
		const relsPart = this.relsPartOf(part);
		if (!this.has(relsPart)) {
			this.parsed.set(
				relsPart,
				parseXml(
					`<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n<Relationships xmlns="${PKG_REL_NS}"/>`,
					relsPart,
				),
			);
		}
		const doc = this.xml(relsPart);
		const root = doc.documentElement;
		if (!root) throw new DocxFormatError(`${relsPart} is empty.`);
		const used = new Set(
			childElements(root).map((el) => el.getAttribute('Id') ?? ''),
		);
		let n = used.size + 1;
		while (used.has(`rId${n}`)) n += 1;
		const id = `rId${n}`;
		const rel = doc.createElementNS(PKG_REL_NS, 'Relationship');
		rel.setAttribute('Id', id);
		rel.setAttribute('Type', type);
		rel.setAttribute('Target', target);
		if (external) rel.setAttribute('TargetMode', 'External');
		root.appendChild(rel);
		this.dirty.add(relsPart);
		return id;
	}

	/** The package as .docx bytes. Untouched parts keep their exact content. */
	save(): Uint8Array {
		const out: Zippable = {};
		// [Content_Types].xml first, as Word itself writes it.
		const names = this.partNames().sort((a, b) =>
			a === '[Content_Types].xml' ? -1 : b === '[Content_Types].xml' ? 1 : 0,
		);
		let unpacked = 0;
		for (const name of names) {
			const bytes =
				this.dirty.has(name) || !this.raw.has(name)
					? strToU8(serializeXml(this.xml(name)))
					: (this.raw.get(name) as Uint8Array);
			// An edit never saves a document this plugin could not open again.
			if (this.dirty.has(name) && bytes.byteLength > MAX_XML_PART_BYTES) {
				throw new DocxFormatError(
					`The edit would make a part of the document ${bytes.byteLength} bytes, more than the ${MAX_XML_PART_BYTES} this plugin edits, so nothing was saved.`,
				);
			}
			unpacked += bytes.byteLength;
			out[name] = [bytes, { level: STORED.test(name) ? 0 : 6 }];
		}
		// The same limits open() applies, so the next read of this file works.
		if (names.length > MAX_PARTS) {
			throw new DocxFormatError(
				`The edit would give the document ${names.length} parts, more than the ${MAX_PARTS} this plugin opens, so nothing was saved.`,
			);
		}
		if (unpacked > MAX_UNPACKED_BYTES) {
			throw new DocxFormatError(
				`The edit would make the document unpack to ${unpacked} bytes, more than the ${MAX_UNPACKED_BYTES} this plugin opens, so nothing was saved.`,
			);
		}
		const zipped = zipSync(out);
		if (zipped.byteLength > MAX_DOCX_BYTES) {
			throw new DocxFormatError(
				`The edit would make the document ${zipped.byteLength} bytes, more than the ${MAX_DOCX_BYTES} this plugin edits, so nothing was saved.`,
			);
		}
		return zipped;
	}
}

/**
 * An XML part's text. XML allows UTF-16 as well as UTF-8; a UTF-16 part
 * starts with a byte-order mark or has a zero byte in its first two.
 */
function decodeXml(bytes: Uint8Array): string {
	const [a, b] = [bytes[0], bytes[1]];
	const encoding =
		(a === 0xff && b === 0xfe) || (a === 0x3c && b === 0x00)
			? 'utf-16le'
			: (a === 0xfe && b === 0xff) || (a === 0x00 && b === 0x3c)
				? 'utf-16be'
				: 'utf-8';
	try {
		// Fatal: a malformed byte sequence is refused, not turned into U+FFFD
		// and then written back over the original on the next save.
		return new TextDecoder(encoding, { fatal: true })
			.decode(bytes)
			.replace(/^\ufeff/, '');
	} catch {
		throw new DocxFormatError(
			`A part of the document is not valid ${encoding.toUpperCase()} text.`,
		);
	}
}

/** A relationship target, relative to its source part's folder, as a part name. */
export function resolveTarget(source: string, target: string): string {
	if (target.startsWith('/')) return target.slice(1);
	const slash = source.lastIndexOf('/');
	const base = slash >= 0 ? source.slice(0, slash).split('/') : [];
	for (const seg of target.split('/')) {
		if (seg === '..') base.pop();
		else if (seg !== '.' && seg !== '') base.push(seg);
	}
	return base.join('/');
}

export type { Element };
