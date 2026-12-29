import type { Document, Element, Node } from '@xmldom/xmldom';
import { DOMParser, XMLSerializer } from '@xmldom/xmldom';

/** WordprocessingML, the namespace of every element a document's text lives in. */
export const W_NS =
	'http://schemas.openxmlformats.org/wordprocessingml/2006/main';
/** Relationship ids (r:id, r:embed) point from a part to another part or a link. */
export const R_NS =
	'http://schemas.openxmlformats.org/officeDocument/2006/relationships';
export const W14_NS = 'http://schemas.microsoft.com/office/word/2010/wordml';
export const W15_NS = 'http://schemas.microsoft.com/office/word/2012/wordml';
export const XML_NS = 'http://www.w3.org/XML/1998/namespace';
export const PKG_REL_NS =
	'http://schemas.openxmlformats.org/package/2006/relationships';
export const CT_NS =
	'http://schemas.openxmlformats.org/package/2006/content-types';

export const ELEMENT_NODE = 1;

export class DocxFormatError extends Error {
	constructor(message: string) {
		super(message);
		this.name = 'DocxFormatError';
	}
}

/**
 * Parses one XML part. A part that is not well-formed is refused: saving a
 * document rebuilt from a half-read part would lose whatever came after the
 * error.
 */
export function parseXml(xml: string, part: string): Document {
	const doc = parse(xml, part);
	checkDepth(doc);
	return doc;
}

/** Word itself stays far under this, tables inside tables included. */
const MAX_DEPTH = 512;

/** Refuses nesting deep enough to exhaust the stack of the code that walks a part. */
function checkDepth(doc: Document): void {
	let node: Node | null = doc.documentElement;
	let depth = 0;
	while (node) {
		if (node.firstChild) {
			node = node.firstChild;
			depth += 1;
			if (depth > MAX_DEPTH) {
				throw new DocxFormatError(
					'A part of the document is nested deeper than Word makes it, so it is damaged.',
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

/** Says which part is broken, and not how: the parser's words can quote the document. */
const notXml = (part: string) =>
	new DocxFormatError(`${part} is not valid XML, so the document is damaged.`);

function parse(xml: string, part: string): Document {
	try {
		return new DOMParser({
			// Warnings too: xmldom "recovers" from things like an unquoted attribute
			// with only a warning, and Word-written parts raise none.
			onError: (level, message) => {
				// A literal U+FFFD is well-formed text that xmldom flags as a possible
				// encoding problem; every other warning is a syntax recovery.
				if (level === 'warning' && /replacement character/i.test(message))
					return;
				throw notXml(part);
			},
		}).parseFromString(xml, 'application/xml');
	} catch (error) {
		if (error instanceof DocxFormatError) throw error;
		throw notXml(part);
	}
}

export function serializeXml(doc: Document): string {
	const xml = new XMLSerializer().serializeToString(doc);
	// Parts are written back as UTF-8, whatever encoding they were read in.
	return xml.startsWith('<?xml')
		? xml.replace(/^(<\?xml[^>]*?encoding\s*=\s*)(["'])[^"']*\2/, '$1$2UTF-8$2')
		: `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n${xml}`;
}

export function isElement(node: Node | null | undefined): node is Element {
	return !!node && node.nodeType === ELEMENT_NODE;
}

/** Whether `node` is the WordprocessingML element `name` (w:p, w:t, ...). */
export function isW(node: Node | null | undefined, name: string): boolean {
	return (
		isElement(node) && node.namespaceURI === W_NS && node.localName === name
	);
}

/** Element children, optionally only the w: ones called `name`. */
export function childElements(parent: Node, name?: string): Element[] {
	const out: Element[] = [];
	for (let n = parent.firstChild; n; n = n.nextSibling) {
		if (!isElement(n)) continue;
		if (name === undefined || isW(n, name)) out.push(n);
	}
	return out;
}

export function firstW(parent: Node, name: string): Element | null {
	for (let n = parent.firstChild; n; n = n.nextSibling) {
		if (isElement(n) && isW(n, name)) return n;
	}
	return null;
}

/** Every w:`name` below `root`, in document order. */
export function descendantsW(root: Node, name: string): Element[] {
	const out: Element[] = [];
	const walk = (node: Node) => {
		for (let n = node.firstChild; n; n = n.nextSibling) {
			if (!isElement(n)) continue;
			if (isW(n, name)) out.push(n);
			walk(n);
		}
	};
	walk(root);
	return out;
}

/** The w:val (or another w: attribute) of an element. */
export function wAttr(el: Element | null, name = 'val'): string | null {
	if (!el) return null;
	return el.getAttributeNS(W_NS, name) ?? el.getAttribute(`w:${name}`);
}

/** Creates a w: element, with w: attributes and children. */
export function wEl(
	doc: Document,
	name: string,
	attrs: Record<string, string> = {},
	children: Node[] = [],
): Element {
	const el = doc.createElementNS(W_NS, `w:${name}`);
	for (const [key, value] of Object.entries(attrs)) {
		el.setAttributeNS(W_NS, `w:${key}`, cleanText(value));
	}
	for (const child of children) el.appendChild(child);
	return el;
}

/** A w:t holding `text`, keeping its spaces: Word drops leading and trailing ones otherwise. */
export function wText(doc: Document, text: string): Element {
	const t = wEl(doc, 't');
	setText(t, text);
	return t;
}

/**
 * Text as XML 1.0 can hold it. Control characters other than tab, line feed
 * and carriage return, and lone surrogates, make a file Word refuses to open.
 * A vertical tab (Word's manual line break) and a carriage return become a line feed.
 */
export function cleanText(text: string): string {
	return text
		.replace(/\r\n?|\u000b/g, '\n')
		.replace(
			/[\u0000-\u0008\u000c\u000e-\u001f\ufffe\uffff]|[\ud800-\udbff](?![\udc00-\udfff])|(?<![\ud800-\udbff])[\udc00-\udfff]/g,
			'',
		);
}

export function setText(t: Element, text: string): void {
	while (t.firstChild) t.removeChild(t.firstChild);
	t.appendChild(ownerDoc(t).createTextNode(cleanText(text)));
	if (/^\s|\s$|\s\s/.test(text)) {
		t.setAttributeNS(XML_NS, 'xml:space', 'preserve');
	}
}

/** The document a node belongs to. */
export function ownerDoc(node: Node): Document {
	const doc = node.ownerDocument;
	if (!doc) throw new DocxFormatError('The node belongs to no document.');
	return doc;
}

export function textOf(node: Node): string {
	return node.textContent ?? '';
}

export function insertAfter(newNode: Node, ref: Node): void {
	const parent = ref.parentNode;
	if (!parent)
		throw new DocxFormatError('Cannot insert next to a detached node.');
	if (ref.nextSibling) parent.insertBefore(newNode, ref.nextSibling);
	else parent.appendChild(newNode);
}

export function removeNode(node: Node): void {
	node.parentNode?.removeChild(node);
}
