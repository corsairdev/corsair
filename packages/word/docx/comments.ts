import type { Element, Node } from '@xmldom/xmldom';
import type { WordDocument } from './document';
import { appendText } from './document';
import { REL_TYPE } from './package';
import { paragraphText } from './text';
import {
	childElements,
	DocxFormatError,
	descendantsW,
	firstW,
	isElement,
	isW,
	ownerDoc,
	W_NS,
	W14_NS,
	W15_NS,
	wAttr,
	wEl,
} from './xml';

const COMMENTS_TYPE =
	'application/vnd.openxmlformats-officedocument.wordprocessingml.comments+xml';

export type CommentView = {
	id: string;
	author: string;
	initials?: string;
	date?: string;
	text: string;
	/** The document text the comment is attached to. */
	anchorText?: string;
	/** The comment this one replies to. */
	parentId?: string;
	resolved?: boolean;
};

function commentsPart(doc: WordDocument): string | null {
	const part = doc.pkg.relatedPart(doc.pkg.mainPart, REL_TYPE.comments);
	return part && doc.pkg.has(part) ? part : null;
}

/** Every comment with its text, the text it is attached to, replies and resolved state. */
export function listComments(doc: WordDocument): CommentView[] {
	const part = commentsPart(doc);
	if (!part) return [];
	const root = doc.pkg.xml(part).documentElement;
	if (!root) return [];

	// Replies and "resolved" live in commentsExtended.xml, keyed by each comment's last paragraph id.
	const extended = new Map<string, { parent?: string; done: boolean }>();
	const extPart = doc.pkg.relatedPart(
		doc.pkg.mainPart,
		REL_TYPE.commentsExtended,
	);
	if (extPart && doc.pkg.has(extPart)) {
		const extRoot = doc.pkg.xml(extPart).documentElement;
		for (const el of extRoot ? childElements(extRoot) : []) {
			if (el.localName !== 'commentEx') continue;
			const paraId =
				el.getAttributeNS(W15_NS, 'paraId') ?? el.getAttribute('w15:paraId');
			if (!paraId) continue;
			extended.set(paraId, {
				parent:
					el.getAttributeNS(W15_NS, 'paraIdParent') ??
					el.getAttribute('w15:paraIdParent') ??
					undefined,
				done:
					(el.getAttributeNS(W15_NS, 'done') ?? el.getAttribute('w15:done')) ===
					'1',
			});
		}
	}

	const anchors = anchorTexts(doc);
	const paraToComment = new Map<string, string>();
	const comments = childElements(root, 'comment');
	for (const c of comments) {
		const last = childElements(c, 'p').pop();
		const paraId = last
			? (last.getAttributeNS(W14_NS, 'paraId') ??
				last.getAttribute('w14:paraId'))
			: null;
		if (paraId) paraToComment.set(paraId, wAttr(c, 'id') ?? '');
	}

	return comments.map((c) => {
		const id = wAttr(c, 'id') ?? '';
		const last = childElements(c, 'p').pop();
		const paraId = last
			? (last.getAttributeNS(W14_NS, 'paraId') ??
				last.getAttribute('w14:paraId'))
			: null;
		const ext = paraId ? extended.get(paraId) : undefined;
		const parentId = ext?.parent ? paraToComment.get(ext.parent) : undefined;
		const initials = wAttr(c, 'initials');
		const date = wAttr(c, 'date');
		const anchor = anchors.get(id);
		return {
			id,
			author: wAttr(c, 'author') ?? '',
			...(initials ? { initials } : {}),
			...(date ? { date } : {}),
			text: childElements(c, 'p').map(paragraphText).join('\n'),
			...(anchor !== undefined ? { anchorText: anchor } : {}),
			...(parentId ? { parentId } : {}),
			...(ext ? { resolved: ext.done } : {}),
		};
	});
}

/** The text between each comment's range start and end, in the main document. */
function anchorTexts(doc: WordDocument): Map<string, string> {
	const open = new Map<string, string[]>();
	const done = new Map<string, string>();
	const root = doc.xml.documentElement;
	if (!root) return done;
	const walk = (node: Node) => {
		for (let n = node.firstChild; n; n = n.nextSibling) {
			if (!isElement(n)) continue;
			if (isW(n, 'commentRangeStart')) open.set(wAttr(n, 'id') ?? '', []);
			else if (isW(n, 'commentRangeEnd')) {
				const id = wAttr(n, 'id') ?? '';
				const parts = open.get(id);
				if (parts) done.set(id, parts.join('').trim());
				open.delete(id);
			} else if (isW(n, 't')) {
				for (const parts of open.values()) parts.push(n.textContent ?? '');
			} else if (isW(n, 'p')) {
				walk(n);
				for (const parts of open.values()) parts.push('\n');
			} else if (!isW(n, 'del') && !isW(n, 'instrText')) walk(n);
		}
	};
	walk(root);
	return done;
}

/**
 * Adds a comment on a paragraph. With `text`, the comment covers the first
 * place that text appears in it; otherwise it covers the whole paragraph.
 */
export function addComment(
	doc: WordDocument,
	options: {
		paragraph: Element;
		comment: string;
		author: string;
		initials?: string;
		anchorText?: string;
		date?: string;
	},
): string {
	const pkg = doc.pkg;
	let part = commentsPart(doc);
	if (!part) {
		// A free name beside the main part, so no other part is overwritten.
		const created = pkg.newPartBesideMain('comments', 'xml');
		part = created.part;
		pkg.addXmlPart(
			part,
			`<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n<w:comments xmlns:w="${W_NS}"/>`,
			COMMENTS_TYPE,
		);
		pkg.addRelationship(pkg.mainPart, REL_TYPE.comments, created.target);
	}
	const commentsXml = pkg.xml(part);
	const root = commentsXml.documentElement;
	if (!root) throw new DocxFormatError('comments.xml is empty.');

	// Ids are shared with the range markers in the document, so take one free in both.
	const used = new Set<string>(
		childElements(root, 'comment').map((c) => wAttr(c, 'id') ?? ''),
	);
	for (const el of descendantsW(doc.xml, 'commentRangeStart'))
		used.add(wAttr(el, 'id') ?? '');
	let next = 0;
	while (used.has(String(next))) next += 1;
	const id = String(next);

	const commentParagraphs = options.comment.split('\n').map((line, i) => {
		const p = wEl(commentsXml, 'p');
		if (i === 0) {
			// Word starts a comment with its reference mark.
			p.appendChild(
				wEl(commentsXml, 'r', {}, [
					wEl(commentsXml, 'rPr', {}, [
						wEl(commentsXml, 'rStyle', { val: 'CommentReference' }),
					]),
					wEl(commentsXml, 'annotationRef'),
				]),
			);
		}
		const r = wEl(commentsXml, 'r');
		appendText(commentsXml, r, line);
		p.appendChild(r);
		return p;
	});
	root.appendChild(
		wEl(
			commentsXml,
			'comment',
			{
				id,
				author: options.author,
				date:
					options.date ?? new Date().toISOString().replace(/\.\d{3}Z$/, 'Z'),
				initials: options.initials ?? initialsOf(options.author),
			},
			commentParagraphs,
		),
	);
	pkg.touch(part);

	const xml = doc.xml;
	const start = wEl(xml, 'commentRangeStart', { id });
	const end = wEl(xml, 'commentRangeEnd', { id });
	const reference = wEl(xml, 'r', {}, [
		wEl(xml, 'rPr', {}, [wEl(xml, 'rStyle', { val: 'CommentReference' })]),
		wEl(xml, 'commentReference', { id }),
	]);
	const p = options.paragraph;
	const anchored = options.anchorText
		? wrapText(p, options.anchorText, start, end)
		: false;
	if (options.anchorText && !anchored) {
		throw new DocxFormatError(
			'The anchor text is not in that paragraph as one piece of plain text (it may be missing or split by formatting), so the comment has nowhere to attach. Leave anchorText out to comment on the whole paragraph.',
		);
	}
	if (!anchored) {
		const pPr = firstW(p, 'pPr');
		if (pPr && pPr.nextSibling) p.insertBefore(start, pPr.nextSibling);
		else if (pPr) p.appendChild(start);
		else p.insertBefore(start, p.firstChild);
		p.appendChild(end);
	} else {
		end.parentNode?.insertBefore(reference, end.nextSibling);
		doc.touch();
		return id;
	}
	p.appendChild(reference);
	doc.touch();
	return id;
}

/**
 * Puts range markers around `text` inside one run of the paragraph,
 * splitting the run so the comment covers exactly that text.
 */
function wrapText(
	p: Element,
	text: string,
	start: Element,
	end: Element,
): boolean {
	for (const r of descendantsW(p, 'r')) {
		if (
			r.parentNode &&
			!isW(r.parentNode, 'p') &&
			!isW(r.parentNode, 'hyperlink')
		)
			continue;
		const ts = childElements(r, 't');
		// Only a plain run (formatting and one piece of text) can be split cleanly.
		if (
			ts.length !== 1 ||
			childElements(r).some((c) => !isW(c, 't') && !isW(c, 'rPr'))
		) {
			continue;
		}
		const t = ts[0] as Element;
		const value = t.textContent ?? '';
		const at = value.indexOf(text);
		if (at < 0) continue;
		const before = value.slice(0, at);
		const after = value.slice(at + text.length);
		const parent = r.parentNode as Node;
		const clone = (content: string) => {
			const copy = r.cloneNode(true) as Element;
			const copyT = childElements(copy, 't')[0] as Element;
			while (copyT.firstChild) copyT.removeChild(copyT.firstChild);
			copyT.appendChild(ownerDoc(copy).createTextNode(content));
			copyT.setAttributeNS(
				'http://www.w3.org/XML/1998/namespace',
				'xml:space',
				'preserve',
			);
			return copy;
		};
		if (before) parent.insertBefore(clone(before), r);
		parent.insertBefore(start, r);
		const middle = clone(text);
		parent.insertBefore(middle, r);
		parent.insertBefore(end, r);
		if (after) parent.insertBefore(clone(after), r);
		parent.removeChild(r);
		return true;
	}
	return false;
}

function initialsOf(name: string): string {
	return (
		name
			.split(/\s+/)
			.filter(Boolean)
			.map((part) => part[0]?.toUpperCase() ?? '')
			.join('')
			.slice(0, 3) || 'C'
	);
}
