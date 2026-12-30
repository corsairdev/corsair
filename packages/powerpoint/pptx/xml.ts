import type { Document, Element, Node } from '@xmldom/xmldom';
import { DOMParser, XMLSerializer } from '@xmldom/xmldom';

/** The namespaces this plugin reads and writes, by the prefix it calls them. */
export const NS = {
	/** DrawingML: text, tables, pictures, colours. */
	a: 'http://schemas.openxmlformats.org/drawingml/2006/main',
	/** PresentationML: slides, layouts, masters. */
	p: 'http://schemas.openxmlformats.org/presentationml/2006/main',
	/** Relationship ids (r:id, r:embed) point from a part to another part or a link. */
	r: 'http://schemas.openxmlformats.org/officeDocument/2006/relationships',
	/** Charts. */
	c: 'http://schemas.openxmlformats.org/drawingml/2006/chart',
	mc: 'http://schemas.openxmlformats.org/markup-compatibility/2006',
	p14: 'http://schemas.microsoft.com/office/powerpoint/2010/main',
	/** Threaded comments. */
	p188: 'http://schemas.microsoft.com/office/powerpoint/2018/8/main',
	pc: 'http://schemas.microsoft.com/office/powerpoint/2013/main/command',
	/** The document part of a SmartArt diagram. */
	dgm: 'http://schemas.openxmlformats.org/drawingml/2006/diagram',
	rel: 'http://schemas.openxmlformats.org/package/2006/relationships',
	ct: 'http://schemas.openxmlformats.org/package/2006/content-types',
} as const;
type Prefix = keyof typeof NS;
/** An element name with its prefix, like `a:p`. */
export type QName = `${Prefix}:${string}`;

export const XML_HEAD =
	'<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n';

export class PptxFormatError extends Error {
	constructor(message: string) {
		super(message);
		this.name = 'PptxFormatError';
	}
}

/** Most tags in a part: an element in memory takes about 700 bytes, however short it is in the file. */
export const MAX_TAGS = 250_000;
const MAX_DEPTH = 256;

export function countTags(xml: string): number {
	let tags = 0;
	for (let at = xml.indexOf('<'); at >= 0; at = xml.indexOf('<', at + 1))
		tags += 1;
	return tags;
}

/**
 * Parses one XML part. A part that is not well-formed is refused: saving a
 * deck rebuilt from a half-read part would lose whatever came after the
 * error.
 */
export function parseXml(xml: string, part: string): Document {
	const tags = countTags(xml);
	if (tags > MAX_TAGS) {
		throw new PptxFormatError(
			`A part of the presentation holds ${tags} pieces, more than the ${MAX_TAGS} this plugin reads.`,
		);
	}
	const doc = parse(xml, part);
	checkDepth(doc);
	return doc;
}

/** Refuses nesting deep enough to exhaust the stack of the code that walks a part. */
function checkDepth(doc: Document): void {
	let node: Node | null = doc.documentElement;
	let depth = 0;
	while (node) {
		if (node.firstChild) {
			node = node.firstChild;
			depth += 1;
			if (depth > MAX_DEPTH) {
				throw new PptxFormatError(
					'A part of the presentation is nested deeper than PowerPoint makes it, so it is damaged.',
				);
			}
			continue;
		}
		while (node && !node.nextSibling) {
			node = node.parentNode;
			depth -= 1;
		}
		node = node?.nextSibling ?? null;
	}
}

/** Says which part is broken, and not how: the parser's words can quote the presentation. */
const notXml = (part: string) =>
	new PptxFormatError(
		`${part} is not valid XML, so the presentation is damaged.`,
	);

function parse(xml: string, part: string): Document {
	try {
		return new DOMParser({
			// Warnings too: xmldom "recovers" from things like an unquoted attribute
			// with only a warning, and PowerPoint-written parts raise none.
			onError: (level, message) => {
				// A literal U+FFFD is well-formed text that xmldom flags as a possible
				// encoding problem; every other warning is a syntax recovery.
				if (level === 'warning' && /replacement character/i.test(message))
					return;
				throw notXml(part);
			},
		}).parseFromString(xml, 'application/xml');
	} catch (error) {
		if (error instanceof PptxFormatError) throw error;
		throw notXml(part);
	}
}

export function serializeXml(doc: Document): string {
	const xml = new XMLSerializer().serializeToString(doc);
	// Parts are written back as UTF-8, whatever encoding they were read in.
	return xml.startsWith('<?xml')
		? xml.replace(/^(<\?xml[^>]*?encoding\s*=\s*)(["'])[^"']*\2/, '$1$2UTF-8$2')
		: `${XML_HEAD}${xml}`;
}

/** The root element of a part. */
export function rootOf(doc: Document): Element {
	const root = doc.documentElement;
	if (!root) throw new PptxFormatError('A part of the presentation is empty.');
	return root;
}

export function isElement(node: Node | null | undefined): node is Element {
	return !!node && node.nodeType === 1;
}

function split(name: QName): [string, string] {
	const at = name.indexOf(':');
	return [NS[name.slice(0, at) as Prefix], name.slice(at + 1)];
}

/** Whether `node` is the element `name`, whatever prefix the file uses for it. */
export function is(node: Node | null | undefined, name: QName): boolean {
	const [ns, local] = split(name);
	return (
		isElement(node) && node.localName === local && node.namespaceURI === ns
	);
}

/** Element children, optionally only the ones called `name`. */
export function kids(parent: Node, name?: QName): Element[] {
	const out: Element[] = [];
	for (let n = parent.firstChild; n; n = n.nextSibling) {
		if (isElement(n) && (name === undefined || is(n, name))) out.push(n);
	}
	return out;
}

/** The first child called `name`, or, with more names, the child at the end of that path. */
export function kid(
	parent: Node | null | undefined,
	...path: QName[]
): Element | null {
	let at: Node | null | undefined = parent;
	for (const name of path) {
		let found: Element | null = null;
		for (let n = at?.firstChild; n && !found; n = n.nextSibling) {
			if (isElement(n) && is(n, name)) found = n;
		}
		if (!found) return null;
		at = found;
	}
	return isElement(at) ? at : null;
}

/** Every `name` below `root`, in document order. `skip` leaves out whole subtrees. */
export function below(
	root: Node,
	name: QName,
	skip?: (el: Element) => boolean,
): Element[] {
	const out: Element[] = [];
	const walk = (node: Node) => {
		for (let n = node.firstChild; n; n = n.nextSibling) {
			if (!isElement(n) || skip?.(n)) continue;
			if (is(n, name)) out.push(n);
			walk(n);
		}
	};
	walk(root);
	return out;
}

/** A whole-number attribute, or null when it is absent or something else. */
export function int(el: Element | null, name: string): number | null {
	const value = el?.getAttribute(name);
	return value && /^-?\d{1,15}$/.test(value) ? Number(value) : null;
}

/** An r: attribute: the id of a relationship. */
export function rAttr(el: Element | null, name = 'id'): string | null {
	return el?.getAttributeNS(NS.r, name) || null;
}

/** Every relationship id used at or below an element. */
export function relationshipIds(el: Element): Set<string> {
	const out = new Set<string>();
	const walk = (node: Element) => {
		for (let i = 0; i < node.attributes.length; i += 1) {
			const attr = node.attributes.item(i);
			if (attr?.namespaceURI === NS.r) out.add(attr.value);
		}
		for (const child of kids(node)) walk(child);
	};
	walk(el);
	return out;
}

/** Creates an element, with attributes (r: ones by their prefix) and children. */
export function make(
	doc: Document,
	name: QName,
	attrs: Record<string, string | number | undefined> = {},
	children: (Node | null)[] = [],
): Element {
	const el = doc.createElementNS(split(name)[0], name);
	for (const [key, value] of Object.entries(attrs)) {
		if (value === undefined) continue;
		if (key.startsWith('r:'))
			el.setAttributeNS(NS.r, key, cleanText(String(value)));
		else el.setAttribute(key, cleanText(String(value)));
	}
	for (const child of children) if (child) el.appendChild(child);
	return el;
}

/**
 * Text as XML 1.0 can hold it. Control characters other than tab, line feed
 * and carriage return, and lone surrogates, make a file PowerPoint refuses
 * to open. A vertical tab (PowerPoint's line break) and a carriage return
 * become a line feed.
 */
export function cleanText(text: string): string {
	return text
		.replace(/\r\n?|\u000b/g, '\n')
		.replace(
			/[\u0000-\u0008\u000c\u000e-\u001f\ufffe\uffff]|[\ud800-\udbff](?![\udc00-\udfff])|(?<![\ud800-\udbff])[\udc00-\udfff]/g,
			'',
		);
}

/** Text for an XML template: cleaned and escaped. */
export function escapeXml(text: string): string {
	return cleanText(text)
		.replace(/&/g, '&amp;')
		.replace(/</g, '&lt;')
		.replace(/>/g, '&gt;')
		.replace(/"/g, '&quot;');
}

export function setText(el: Element, text: string): void {
	while (el.firstChild) el.removeChild(el.firstChild);
	el.appendChild(ownerDoc(el).createTextNode(cleanText(text)));
}

/** The document a node belongs to. */
export function ownerDoc(node: Node): Document {
	const doc = node.ownerDocument;
	if (!doc) throw new PptxFormatError('The node belongs to no document.');
	return doc;
}

export function insertAfter(newNode: Node, ref: Node): void {
	ref.parentNode?.insertBefore(newNode, ref.nextSibling);
}

export function removeNode(node: Node): void {
	node.parentNode?.removeChild(node);
}

/** Puts `el` in front of the first child whose name is in `later`, or last: schemas fix the order of children. */
export function insertBeforeAny(
	parent: Element,
	el: Element,
	later: readonly QName[],
): void {
	const next = kids(parent).find((c) => later.some((name) => is(c, name)));
	parent.insertBefore(el, next ?? null);
}

export type { Document, Element, Node };
