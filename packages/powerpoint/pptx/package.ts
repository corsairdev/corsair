import { strToU8 } from 'fflate';
import type { Document } from './xml';
import {
	cleanText,
	countTags,
	kids,
	MAX_TAGS,
	NS,
	PptxFormatError,
	parseXml,
	removeNode,
	rootOf,
	serializeXml,
	XML_HEAD,
} from './xml';
import type { ZipEntry } from './zip';
import { pack, readZip, unpack, writeZip, zipSize } from './zip';

/** The largest .pptx the plugin opens and saves. */
export const MAX_PPTX_BYTES = 25 * 1024 * 1024;
/**
 * Largest XML part the plugin parses: a parsed part takes many times the
 * memory of its text. A slide is rarely more than a few hundred kilobytes.
 */
export const MAX_XML_PART_BYTES = 6 * 1024 * 1024;
/** Most XML in all of a deck's parts, which a search through the deck reads one part at a time. */
export const MAX_XML_BYTES = 30 * 1024 * 1024;
/** A relationships part is a short list. */
const MAX_RELS_BYTES = 1024 * 1024;
const MAX_PARTS = 5000;

export const PPTX_MIME =
	'application/vnd.openxmlformats-officedocument.presentationml.presentation';
const PML = 'application/vnd.openxmlformats-officedocument.presentationml';
export const CONTENT_TYPE = {
	presentation: `${PML}.presentation.main+xml`,
	slide: `${PML}.slide+xml`,
	notesSlide: `${PML}.notesSlide+xml`,
	notesMaster: `${PML}.notesMaster+xml`,
	comments: `${PML}.comments+xml`,
	commentAuthors: `${PML}.commentAuthors+xml`,
	threadedComments: 'application/vnd.ms-powerpoint.comments+xml',
	theme: 'application/vnd.openxmlformats-officedocument.theme+xml',
	relationships: 'application/vnd.openxmlformats-package.relationships+xml',
} as const;

const OFFICE =
	'http://schemas.openxmlformats.org/officeDocument/2006/relationships';
export const REL = {
	officeDocument: `${OFFICE}/officeDocument`,
	slide: `${OFFICE}/slide`,
	slideLayout: `${OFFICE}/slideLayout`,
	slideMaster: `${OFFICE}/slideMaster`,
	notesSlide: `${OFFICE}/notesSlide`,
	notesMaster: `${OFFICE}/notesMaster`,
	theme: `${OFFICE}/theme`,
	image: `${OFFICE}/image`,
	audio: `${OFFICE}/audio`,
	video: `${OFFICE}/video`,
	media: 'http://schemas.microsoft.com/office/2007/relationships/media',
	hyperlink: `${OFFICE}/hyperlink`,
	chart: `${OFFICE}/chart`,
	diagramData: `${OFFICE}/diagramData`,
	diagramDrawing:
		'http://schemas.microsoft.com/office/2007/relationships/diagramDrawing',
	comments: `${OFFICE}/comments`,
	commentAuthors: `${OFFICE}/commentAuthors`,
	threadedComments:
		'http://schemas.microsoft.com/office/2018/10/relationships/comments',
	threadedAuthors:
		'http://schemas.microsoft.com/office/2018/10/relationships/authors',
} as const;

const TYPES = '[Content_Types].xml';

export type Relationship = {
	id: string;
	type: string;
	/** The part it points to, or the address of an external one. */
	target: string;
	external: boolean;
};

/**
 * A .pptx opened for editing: its parts by name. Parts stay packed until
 * they are read, and settle() packs changed ones again and forgets the rest,
 * so a deck of any length is held one slide at a time.
 */
export class PptxPackage {
	private readonly entries: Map<string, ZipEntry>;
	private readonly parsed = new Map<string, Document>();
	private readonly dirty = new Set<string>();
	/** Relationships already read, by the part they belong to. */
	private readonly links = new Map<string, Relationship[]>();
	/** Names of parts removed since the file was opened. None is given to a new part, so a name always means one part. */
	private readonly retired = new Set<string>();
	/** The main part, usually ppt/presentation.xml. */
	readonly mainPart: string;

	private constructor(entries: Map<string, ZipEntry>, mainPart?: string) {
		this.entries = entries;
		this.mainPart = mainPart ?? this.findMainPart();
	}

	static open(bytes: Uint8Array): PptxPackage {
		if (bytes.byteLength > MAX_PPTX_BYTES) {
			throw new PptxFormatError(
				`The presentation is ${bytes.byteLength} bytes; this plugin edits presentations up to ${MAX_PPTX_BYTES} bytes.`,
			);
		}
		// A password-protected .pptx, like an old .ppt, is a Compound File, not a zip.
		if (
			bytes[0] === 0xd0 &&
			bytes[1] === 0xcf &&
			bytes[2] === 0x11 &&
			bytes[3] === 0xe0
		) {
			throw new PptxFormatError(
				'The presentation is password-protected or in the old .ppt format. Remove the password or save it as a PowerPoint Presentation (.pptx) in PowerPoint first.',
			);
		}
		const entries = readZip(bytes, MAX_PARTS);
		if (!entries.has(TYPES)) {
			throw new PptxFormatError(
				'The file is not a PowerPoint presentation (.pptx): it has no [Content_Types].xml.',
			);
		}
		const xml = xmlSize(entries);
		if (xml > MAX_XML_BYTES) {
			throw new PptxFormatError(
				`The presentation holds ${xml} bytes of slide content, pictures not counted; this plugin edits up to ${MAX_XML_BYTES}.`,
			);
		}
		return new PptxPackage(entries);
	}

	/** A package built from scratch, for a new deck. */
	static fromParts(parts: Record<string, string>): PptxPackage {
		return new PptxPackage(
			new Map(
				Object.entries(parts).map(([name, xml]) => [
					name,
					pack(strToU8(xml), true),
				]),
			),
		);
	}

	private findMainPart(): string {
		const rels = this.relationshipsOf('');
		const office = rels.find((r) => r.type === REL.officeDocument);
		if (
			!office &&
			rels.some((r) => r.type.startsWith('http://purl.oclc.org/ooxml/'))
		) {
			throw new PptxFormatError(
				'The presentation is saved as Strict Open XML, which this plugin does not edit. Save it in PowerPoint as a regular PowerPoint Presentation (.pptx) and try again.',
			);
		}
		const type = office ? this.contentTypeOf(office.target) : null;
		if (!office || !this.has(office.target) || !type) {
			throw new PptxFormatError(
				'The file is not a PowerPoint presentation (.pptx): it names no main part.',
			);
		}
		if (type !== CONTENT_TYPE.presentation) {
			throw new PptxFormatError(
				`The file is not a PowerPoint presentation (.pptx): its main part is ${type}. If PowerPoint opens it, save it there as a PowerPoint Presentation (.pptx) first.`,
			);
		}
		return office.target;
	}

	has(part: string): boolean {
		return this.entries.has(part) || this.parsed.has(part);
	}

	/**
	 * A free part name like `like`, with the next number: ppt/slides/slide8.xml.
	 * Names differ by more than case, and a leftover of a part that is gone
	 * (its relationships, its content type) keeps the name taken.
	 */
	newName(like: string): string {
		const taken = new Set(
			[...this.entries.keys(), ...this.parsed.keys(), ...this.retired].map(
				(name) => name.toLowerCase(),
			),
		);
		for (const el of kids(rootOf(this.xml(TYPES))))
			taken.add((el.getAttribute('PartName') ?? '').slice(1).toLowerCase());
		const at = like.lastIndexOf('.');
		const stem = like.slice(0, at).replace(/\d+$/, '');
		for (let n = 1; ; n += 1) {
			const name = `${stem}${n}${like.slice(at)}`;
			if (
				!taken.has(name.toLowerCase()) &&
				!taken.has(relsPartOf(name).toLowerCase())
			)
				return name;
		}
	}

	xml(part: string): Document {
		const cached = this.parsed.get(part);
		if (cached) return cached;
		const doc = parseXml(decodeXml(this.bytes(part, MAX_XML_PART_BYTES)), part);
		this.parsed.set(part, doc);
		return doc;
	}

	/** A part's content, unpacked. */
	bytes(part: string, maxBytes: number): Uint8Array {
		const entry = this.entries.get(part);
		if (!entry)
			throw new PptxFormatError(`The presentation has no part ${part}.`);
		return unpack(entry, maxBytes);
	}

	/** Marks a part as changed, so it is written back. */
	touch(part: string): void {
		this.xml(part);
		this.dirty.add(part);
	}

	/** Packs every changed part and drops all parsed ones. Elements read before this are no longer part of the deck. */
	settle(): void {
		for (const part of this.dirty) {
			const xml = serializeXml(this.xml(part));
			const bytes = strToU8(xml);
			// An edit never saves a deck this plugin could not open again.
			const most = part.endsWith('.rels') ? MAX_RELS_BYTES : MAX_XML_PART_BYTES;
			if (bytes.byteLength > most || countTags(xml) > MAX_TAGS) {
				throw new PptxFormatError(
					'The edit would put more on one slide than this plugin can open again, so nothing was saved. Split it over several slides.',
				);
			}
			this.entries.set(part, pack(bytes, true));
		}
		this.dirty.clear();
		this.parsed.clear();
	}

	/** Adds an XML part. */
	addXml(part: string, xml: string, contentType: string): Document {
		if (this.has(part))
			throw new PptxFormatError(`The presentation already has a ${part}.`);
		const doc = parseXml(xml, part);
		this.parsed.set(part, doc);
		this.dirty.add(part);
		this.setContentType(part, contentType);
		return doc;
	}

	/** Adds a picture, declaring its file type once for the whole deck. */
	addMedia(part: string, bytes: Uint8Array, contentType: string): void {
		this.entries.set(part, pack(bytes, false));
		if (this.contentTypeOf(part) !== contentType)
			this.setContentType(part, contentType);
	}

	/**
	 * Copies a part, with its content type and relationships, to a new name in
	 * the same folder. Settles the package first.
	 */
	copyPart(from: string, to: string): void {
		this.settle();
		const entry = this.entries.get(from);
		if (!entry)
			throw new PptxFormatError(`The presentation has no part ${from}.`);
		this.entries.set(to, entry);
		const rels = this.entries.get(relsPartOf(from));
		this.links.delete(to);
		if (rels) {
			this.entries.set(relsPartOf(to), rels);
			this.declareRelationships(relsPartOf(to));
		}
		const type = this.contentTypeOf(from);
		if (type && this.contentTypeOf(to) !== type) this.setContentType(to, type);
	}

	private setContentType(part: string, contentType: string): void {
		const types = this.xml(TYPES);
		const name = `/${part}`.toLowerCase();
		for (const old of kids(rootOf(types)))
			if (old.getAttribute('PartName')?.toLowerCase() === name) removeNode(old);
		const el = types.createElementNS(NS.ct, 'Override');
		el.setAttribute('PartName', `/${part}`);
		el.setAttribute('ContentType', contentType);
		rootOf(types).appendChild(el);
		this.dirty.add(TYPES);
	}

	/**
	 * Gives a new relationships part its type. Nearly every deck declares one
	 * for all of them; LibreOffice lists each, and Microsoft refuses a deck with
	 * one that is not listed.
	 */
	private declareRelationships(rels: string): void {
		if (this.contentTypeOf(rels) !== CONTENT_TYPE.relationships)
			this.setContentType(rels, CONTENT_TYPE.relationships);
	}

	contentTypeOf(part: string): string | null {
		const all = kids(rootOf(this.xml(TYPES)));
		const own = all.find(
			(el) =>
				el.localName === 'Override' &&
				el.getAttribute('PartName') === `/${part}`,
		);
		const ext = part.split('.').pop()?.toLowerCase();
		const byExtension = all.find(
			(el) =>
				el.localName === 'Default' &&
				el.getAttribute('Extension')?.toLowerCase() === ext,
		);
		return (own ?? byExtension)?.getAttribute('ContentType') ?? null;
	}

	relationshipsOf(part: string): Relationship[] {
		const known = this.links.get(part);
		if (known) return known;
		const rels = relsPartOf(part);
		// Not kept as XML: a walk through the whole deck reads every one of these.
		const doc =
			this.parsed.get(rels) ??
			(this.entries.has(rels)
				? parseXml(decodeXml(this.bytes(rels, MAX_RELS_BYTES)), rels)
				: null);
		const list = (doc ? kids(rootOf(doc), 'rel:Relationship') : []).map(
			(el) => {
				const external = el.getAttribute('TargetMode') === 'External';
				const target = el.getAttribute('Target') ?? '';
				return {
					id: el.getAttribute('Id') ?? '',
					type: el.getAttribute('Type') ?? '',
					target: external ? target : resolveTarget(part, target),
					external,
				};
			},
		);
		this.links.set(part, list);
		return list;
	}

	/** The part a relationship of `part` points to, when the deck has it. */
	related(part: string, type: string): string | null {
		const rel = this.relationshipsOf(part).find(
			(r) => r.type === type && !r.external && this.has(r.target),
		);
		return rel?.target ?? null;
	}

	/** The part relationship `id` of `part` points to, when the deck has it. */
	target(part: string, id: string | null): string | null {
		const rel = id
			? this.relationshipsOf(part).find((r) => r.id === id && !r.external)
			: undefined;
		return rel && this.has(rel.target) ? rel.target : null;
	}

	/** Adds a relationship from `part` and returns its id. One that is there already is used again. */
	relate(part: string, type: string, target: string, external = false): string {
		const existing = this.relationshipsOf(part);
		const same = existing.find(
			(r) => r.type === type && r.target === target && r.external === external,
		);
		if (same) return same.id;
		const rels = relsPartOf(part);
		if (!this.has(rels)) {
			this.parsed.set(
				rels,
				parseXml(`${XML_HEAD}<Relationships xmlns="${NS.rel}"/>`, rels),
			);
			this.declareRelationships(rels);
		}
		const used = new Set(existing.map((r) => r.id));
		let n = used.size + 1;
		while (used.has(`rId${n}`)) n += 1;
		const doc = this.xml(rels);
		const el = doc.createElementNS(NS.rel, 'Relationship');
		el.setAttribute('Id', `rId${n}`);
		el.setAttribute('Type', type);
		el.setAttribute(
			'Target',
			external ? cleanText(target) : relativeTarget(part, target),
		);
		if (external) el.setAttribute('TargetMode', 'External');
		rootOf(doc).appendChild(el);
		this.dirty.add(rels);
		this.links.delete(part);
		return `rId${n}`;
	}

	/** Points relationship `id` of `part` to another part. */
	retarget(part: string, id: string, target: string): void {
		const rels = relsPartOf(part);
		for (const el of kids(rootOf(this.xml(rels)), 'rel:Relationship'))
			if (el.getAttribute('Id') === id)
				el.setAttribute('Target', relativeTarget(part, target));
		this.dirty.add(rels);
		this.links.delete(part);
	}

	unrelate(part: string, id: string): void {
		const rels = relsPartOf(part);
		if (!this.has(rels)) return;
		for (const el of kids(rootOf(this.xml(rels)), 'rel:Relationship'))
			if (el.getAttribute('Id') === id) removeNode(el);
		this.dirty.add(rels);
		this.links.delete(part);
	}

	/** Every part that can be reached from the package's root, through relationships. */
	reachable(): Set<string> {
		const seen = new Set<string>();
		const queue = [''];
		for (let part = queue.pop(); part !== undefined; part = queue.pop()) {
			for (const r of this.relationshipsOf(part)) {
				if (r.external || seen.has(r.target) || !this.has(r.target)) continue;
				seen.add(r.target);
				queue.push(r.target);
			}
		}
		return seen;
	}

	/** Removes a part with its relationships and content type. */
	remove(part: string): void {
		for (const name of [part, relsPartOf(part)]) {
			this.entries.delete(name);
			this.parsed.delete(name);
			this.dirty.delete(name);
			this.retired.add(name);
		}
		this.links.delete(part);
		const names = [`/${part}`, `/${relsPartOf(part)}`];
		for (const el of kids(rootOf(this.xml(TYPES)))) {
			if (
				el.localName === 'Override' &&
				names.includes(el.getAttribute('PartName') ?? '')
			) {
				removeNode(el);
				this.dirty.add(TYPES);
			}
		}
	}

	/** A digital signature covers the file as it was signed. PowerPoint drops it on an edit too. */
	private dropSignature(): void {
		const signed = this.relationshipsOf('').find((r) =>
			r.type.endsWith('/digital-signature/origin'),
		);
		if (!signed) return;
		const before = this.reachable();
		this.unrelate('', signed.id);
		const now = this.reachable();
		for (const part of before) if (!now.has(part)) this.remove(part);
	}

	/** The deck as .pptx bytes. Parts nothing changed keep their exact bytes. */
	save(): Uint8Array {
		this.dropSignature();
		this.settle();
		if (this.entries.size > MAX_PARTS) {
			throw new PptxFormatError(
				`The edit would give the presentation ${this.entries.size} parts, more than the ${MAX_PARTS} this plugin opens, so nothing was saved.`,
			);
		}
		// The same limits open() applies, so the next read of this file works.
		const xml = xmlSize(this.entries);
		if (xml > MAX_XML_BYTES) {
			throw new PptxFormatError(
				`The edit would give the presentation ${xml} bytes of slide content, more than the ${MAX_XML_BYTES} this plugin edits, so nothing was saved.`,
			);
		}
		const size = zipSize(this.entries);
		if (size > MAX_PPTX_BYTES) {
			throw new PptxFormatError(
				`The edit would make the presentation ${size} bytes, more than the ${MAX_PPTX_BYTES} this plugin edits, so nothing was saved.`,
			);
		}
		// [Content_Types].xml first, as PowerPoint itself writes it.
		return writeZip(
			new Map(
				[...this.entries].sort(
					([a], [b]) => Number(b === TYPES) - Number(a === TYPES),
				),
			),
		);
	}
}

/** The unpacked size of everything but pictures and other media. */
function xmlSize(entries: Map<string, ZipEntry>): number {
	let size = 0;
	for (const [name, entry] of entries)
		if (/\.(xml|rels)$/i.test(name)) size += entry.size;
	return size;
}

function relsPartOf(part: string): string {
	const slash = part.lastIndexOf('/') + 1;
	return `${part.slice(0, slash)}_rels/${part.slice(slash)}.rels`;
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
		throw new PptxFormatError(
			`A part of the presentation is not valid ${encoding.toUpperCase()} text.`,
		);
	}
}

/** `target` as a relationship of `source` names it: ../media/image1.png. */
function relativeTarget(source: string, target: string): string {
	const from = source.split('/').slice(0, -1);
	const to = target.split('/');
	let shared = 0;
	while (shared < from.length && from[shared] === to[shared]) shared += 1;
	return [...from.slice(shared).map(() => '..'), ...to.slice(shared)].join('/');
}

/** A relationship target, relative to its source part's folder, as a part name. */
export function resolveTarget(source: string, target: string): string {
	if (target.startsWith('/')) return target.slice(1);
	const out = source.split('/').slice(0, -1);
	for (const seg of target.split('/')) {
		if (seg === '..') out.pop();
		else if (seg !== '.' && seg !== '') out.push(seg);
	}
	return out.join('/');
}
