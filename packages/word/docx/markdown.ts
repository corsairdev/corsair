import type { Document, Element, Node } from '@xmldom/xmldom';
import type { Token, Tokens } from 'marked';
import { Lexer } from 'marked';
import type { WordDocument } from './document';
import { appendText } from './document';
import { REL_TYPE } from './package';
import {
	childElements,
	DocxFormatError,
	firstW,
	R_NS,
	W_NS,
	wAttr,
	wEl,
} from './xml';

const NUMBERING_TYPE =
	'application/vnd.openxmlformats-officedocument.wordprocessingml.numbering+xml';

type Format = {
	bold?: boolean;
	italic?: boolean;
	strike?: boolean;
	code?: boolean;
	link?: string;
};

/**
 * Most Markdown marks in one paragraph, list item or cell: the reader's time
 * grows with the square of them. Marks in inline code count too. Telling them
 * apart takes the reader itself, and no real paragraph has this many.
 */
const MAX_MARKS = 4000;
/** Every character the reader stops at. */
const MARK = /[*_~`[!<\\]/g;

/** The Markdown reader, refusing text it would take forever over. Code blocks never get to inlineTokens. */
class MarkdownLexer extends Lexer {
	override inlineTokens(src: string, tokens?: Token[]): Token[] {
		if ((src.match(MARK)?.length ?? 0) > MAX_MARKS) {
			throw new DocxFormatError(
				`One paragraph has more than ${MAX_MARKS} Markdown marks (such as * _ \` [ or !). Split it up.`,
			);
		}
		return super.inlineTokens(src, tokens);
	}
}

/** Runs the Markdown reader, and says so when the text exhausts its stack. */
function read<T>(lex: (lexer: Lexer) => T): T {
	try {
		return lex(new MarkdownLexer({ gfm: true }));
	} catch (error) {
		if (!(error instanceof RangeError)) throw error;
		throw new DocxFormatError('That Markdown is nested too deep to read.');
	}
}

/**
 * Turns Markdown into WordprocessingML paragraphs and tables for one
 * document: headings use its own heading styles, lists get real Word
 * numbering, links become hyperlinks, and tables are Word tables.
 */
export class MarkdownWriter {
	private readonly doc: WordDocument;
	private readonly xml: Document;
	/** Formatting copied from the text the Markdown replaces, so it matches its surroundings. */
	private readonly baseRun: Element | null;

	constructor(doc: WordDocument, baseRun: Element | null = null) {
		this.doc = doc;
		this.xml = doc.xml;
		this.baseRun = baseRun;
	}

	/** Block-level Markdown as paragraphs and tables. */
	blocks(markdown: string): Element[] {
		const tokens = read((lexer) => lexer.lex(markdown));
		const out: Element[] = [];
		for (const token of tokens) out.push(...this.block(token));
		return out;
	}

	/** Inline Markdown (bold, italic, code, links) as runs, for one paragraph's text. */
	inline(markdown: string): Node[] {
		const tokens = read((lexer) => lexer.inlineTokens(markdown));
		return this.runs(tokens, {});
	}

	private block(token: Token): Element[] {
		switch (token.type) {
			case 'heading': {
				const t = token as Tokens.Heading;
				return [this.paragraph(this.runs(t.tokens, {}), { heading: t.depth })];
			}
			case 'paragraph': {
				const t = token as Tokens.Paragraph;
				return [this.paragraph(this.runs(t.tokens, {}))];
			}
			case 'text': {
				const t = token as Tokens.Text;
				return [this.paragraph(this.runs(t.tokens ?? [textToken(t.text)], {}))];
			}
			case 'list':
				return this.list(token as Tokens.List, 0);
			case 'table':
				return [this.table(token as Tokens.Table)];
			case 'code': {
				const t = token as Tokens.Code;
				return t.text
					.split('\n')
					.map((line) =>
						this.paragraph([this.run(line, { code: true })], { code: true }),
					);
			}
			case 'blockquote': {
				const t = token as Tokens.Blockquote;
				return t.tokens.flatMap((inner) =>
					this.block(inner).map((el) => this.quote(el)),
				);
			}
			case 'hr':
				return [this.rule()];
			case 'html': {
				// Kept as written: "<Client Name>" in a contract is text, not markup.
				const text = (token as Tokens.HTML).text
					.replace(/<br\s*\/?>/gi, '\n')
					.trim();
				return text ? [this.paragraph([this.run(text, {})])] : [];
			}
			case 'space':
			case 'def':
				return [];
			default: {
				const raw = (token as { raw?: string }).raw?.trim();
				return raw ? [this.paragraph([this.run(raw, {})])] : [];
			}
		}
	}

	private paragraph(
		runs: Node[],
		options: {
			heading?: number;
			code?: boolean;
			list?: { numId: string; level: number };
		} = {},
	): Element {
		const p = wEl(this.xml, 'p');
		const pPr = wEl(this.xml, 'pPr');
		if (options.heading) {
			const level = Math.min(Math.max(options.heading, 1), 6);
			const styleId = this.doc.styleIdByName(`heading ${level}`);
			if (styleId) pPr.appendChild(wEl(this.xml, 'pStyle', { val: styleId }));
			else {
				// No heading style in this document: bold and larger, so it still reads as one.
				for (const r of runs) addRunProperty(this.xml, r, 'b');
				const size = String(Math.max(24, 40 - level * 4));
				for (const r of runs) addRunProperty(this.xml, r, 'sz', { val: size });
			}
		}
		if (options.list) {
			const styleId = this.doc.styleIdByName('list paragraph');
			if (styleId) pPr.appendChild(wEl(this.xml, 'pStyle', { val: styleId }));
			pPr.appendChild(
				wEl(this.xml, 'numPr', {}, [
					wEl(this.xml, 'ilvl', { val: String(options.list.level) }),
					wEl(this.xml, 'numId', { val: options.list.numId }),
				]),
			);
		}
		if (options.code) {
			// pPr children keep the schema's order: shd before spacing.
			pPr.appendChild(
				wEl(this.xml, 'shd', { val: 'clear', color: 'auto', fill: 'F2F2F2' }),
			);
			pPr.appendChild(wEl(this.xml, 'spacing', { before: '0', after: '0' }));
		}
		if (pPr.firstChild) p.appendChild(pPr);
		for (const r of runs) p.appendChild(r);
		return p;
	}

	private quote(el: Element): Element {
		if (el.localName !== 'p') return el;
		let pPr = firstW(el, 'pPr');
		if (!pPr) {
			pPr = wEl(this.xml, 'pPr');
			el.insertBefore(pPr, el.firstChild);
		}
		const styleId = this.doc.styleIdByName('quote');
		if (styleId && !firstW(pPr, 'pStyle')) {
			pPr.insertBefore(
				wEl(this.xml, 'pStyle', { val: styleId }),
				pPr.firstChild,
			);
		} else if (!firstW(pPr, 'ind') && !firstW(pPr, 'pStyle')) {
			// A quote inside a quote keeps the one indent: pPr takes ind once.
			const jc = firstW(pPr, 'jc');
			const ind = wEl(this.xml, 'ind', { left: '720' });
			if (jc) pPr.insertBefore(ind, jc);
			else pPr.appendChild(ind);
			for (const r of childElements(el, 'r')) addRunProperty(this.xml, r, 'i');
		}
		return el;
	}

	private rule(): Element {
		return wEl(this.xml, 'p', {}, [
			wEl(this.xml, 'pPr', {}, [
				wEl(this.xml, 'pBdr', {}, [
					wEl(this.xml, 'bottom', {
						val: 'single',
						sz: '6',
						space: '1',
						color: 'auto',
					}),
				]),
			]),
		]);
	}

	private list(token: Tokens.List, level: number, numId?: string): Element[] {
		const id =
			numId ?? this.newNumbering(token.ordered, listStart(token), level);
		const out: Element[] = [];
		for (const item of token.items) {
			let first = true;
			for (const inner of item.tokens) {
				// The task box is drawn below as a character.
				if (inner.type === 'checkbox') continue;
				if (inner.type === 'list') {
					const nested = inner as Tokens.List;
					// A nested list of the same kind continues the parent's numbering one level down.
					out.push(
						...this.list(
							nested,
							Math.min(level + 1, 8),
							// A same-kind list continues the parent's numbering, unless it
							// asks for its own start number.
							nested.ordered === token.ordered &&
								(!nested.ordered || listStart(nested) === 1)
								? id
								: undefined,
						),
					);
					continue;
				}
				const inlineTokens =
					inner.type === 'text' || inner.type === 'paragraph'
						? ((inner as Tokens.Text).tokens ?? [
								textToken((inner as Tokens.Text).text),
							])
						: null;
				if (!inlineTokens) {
					out.push(...this.block(inner));
					continue;
				}
				const runs = this.runs(inlineTokens, {});
				if (first && item.task)
					runs.unshift(this.run(item.checked ? '☒ ' : '☐ ', {}));
				out.push(
					this.paragraph(runs, first ? { list: { numId: id, level } } : {}),
				);
				first = false;
			}
		}
		return out;
	}

	private table(token: Tokens.Table): Element {
		const columns = token.header.length;
		const width = Math.floor(9000 / Math.max(columns, 1));
		const styleId = this.doc.styleIdByName('table grid');
		const border = (side: string) =>
			wEl(this.xml, side, {
				val: 'single',
				sz: '4',
				space: '0',
				color: 'auto',
			});
		const tblPr = wEl(this.xml, 'tblPr', {}, [
			...(styleId ? [wEl(this.xml, 'tblStyle', { val: styleId })] : []),
			wEl(this.xml, 'tblW', { w: '5000', type: 'pct' }),
			...(styleId
				? []
				: [
						wEl(this.xml, 'tblBorders', {}, [
							border('top'),
							border('left'),
							border('bottom'),
							border('right'),
							border('insideH'),
							border('insideV'),
						]),
					]),
			wEl(this.xml, 'tblLook', {
				val: '04A0',
				firstRow: '1',
				lastRow: '0',
				firstColumn: '1',
				lastColumn: '0',
				noHBand: '0',
				noVBand: '1',
			}),
		]);
		const grid = wEl(
			this.xml,
			'tblGrid',
			{},
			token.header.map(() => wEl(this.xml, 'gridCol', { w: String(width) })),
		);
		const row = (cells: Tokens.TableCell[], header: boolean) => {
			const tr = wEl(this.xml, 'tr');
			if (header) {
				tr.appendChild(wEl(this.xml, 'trPr', {}, [wEl(this.xml, 'tblHeader')]));
			}
			for (let i = 0; i < columns; i += 1) {
				const cell = cells[i];
				const align = token.align[i];
				const runs = cell
					? this.runs(cell.tokens, header ? { bold: true } : {})
					: [];
				const p = this.paragraph(runs);
				if (align && align !== null) {
					const jc =
						align === 'center'
							? 'center'
							: align === 'right'
								? 'right'
								: 'left';
					const pPr =
						firstW(p, 'pPr') ??
						p.insertBefore(wEl(this.xml, 'pPr'), p.firstChild);
					pPr.appendChild(wEl(this.xml, 'jc', { val: jc }));
				}
				tr.appendChild(
					wEl(this.xml, 'tc', {}, [
						wEl(this.xml, 'tcPr', {}, [
							wEl(this.xml, 'tcW', { w: String(width), type: 'dxa' }),
						]),
						p,
					]),
				);
			}
			return tr;
		};
		return wEl(this.xml, 'tbl', {}, [
			tblPr,
			grid,
			row(token.header, true),
			...token.rows.map((cells) => row(cells, false)),
		]);
	}

	private runs(tokens: Token[], format: Format): Node[] {
		const out: Node[] = [];
		for (const token of tokens) {
			switch (token.type) {
				case 'strong':
					out.push(
						...this.runs((token as Tokens.Strong).tokens, {
							...format,
							bold: true,
						}),
					);
					break;
				case 'em':
					out.push(
						...this.runs((token as Tokens.Em).tokens, {
							...format,
							italic: true,
						}),
					);
					break;
				case 'del':
					out.push(
						...this.runs((token as Tokens.Del).tokens, {
							...format,
							strike: true,
						}),
					);
					break;
				case 'codespan':
					out.push(
						this.run((token as Tokens.Codespan).text, {
							...format,
							code: true,
						}),
					);
					break;
				case 'br':
					out.push(this.run('\n', format));
					break;
				case 'link': {
					const t = token as Tokens.Link;
					out.push(
						this.hyperlink(
							t.href,
							this.runs(t.tokens, { ...format, link: t.href }),
						),
					);
					break;
				}
				case 'image': {
					const t = token as Tokens.Image;
					if (t.text) out.push(this.run(`[${t.text}]`, format));
					break;
				}
				case 'escape':
					out.push(this.run((token as Tokens.Escape).text, format));
					break;
				case 'html': {
					const raw = (token as Tokens.Tag).text;
					out.push(this.run(/^<br\s*\/?>$/i.test(raw) ? '\n' : raw, format));
					break;
				}
				case 'checkbox':
					break;
				case 'text': {
					const t = token as Tokens.Text;
					if (t.tokens && t.tokens.length > 0)
						out.push(...this.runs(t.tokens, format));
					else out.push(this.run(decode(t.text), format));
					break;
				}
				default: {
					const raw = (token as { raw?: string }).raw;
					if (raw) out.push(this.run(raw, format));
				}
			}
		}
		return out;
	}

	private run(text: string, format: Format): Element {
		const r = wEl(this.xml, 'r');
		const rPr = this.baseRun
			? (this.baseRun.cloneNode(true) as Element)
			: wEl(this.xml, 'rPr');
		if (format.link) {
			const styleId = this.doc.styleIdByName('hyperlink');
			if (styleId) setProperty(this.xml, rPr, 'rStyle', { val: styleId });
			else {
				setProperty(this.xml, rPr, 'color', { val: '0563C1' });
				setProperty(this.xml, rPr, 'u', { val: 'single' });
			}
		}
		if (format.code) {
			setProperty(this.xml, rPr, 'rFonts', {
				ascii: 'Consolas',
				hAnsi: 'Consolas',
				cs: 'Consolas',
			});
		}
		if (format.bold) setProperty(this.xml, rPr, 'b');
		if (format.italic) setProperty(this.xml, rPr, 'i');
		if (format.strike) setProperty(this.xml, rPr, 'strike');
		if (rPr.firstChild) r.appendChild(rPr);
		appendText(this.xml, r, text);
		return r;
	}

	private hyperlink(href: string, runs: Node[]): Node {
		if (!/^(https?:|mailto:)/i.test(href)) {
			// Word only follows a link with a scheme; anything else stays as text.
			const span = this.xml.createDocumentFragment();
			for (const r of runs) span.appendChild(r);
			return span;
		}
		const id = this.doc.pkg.addRelationship(
			this.doc.pkg.mainPart,
			REL_TYPE.hyperlink,
			href,
			true,
		);
		const link = wEl(this.xml, 'hyperlink');
		link.setAttributeNS(R_NS, 'r:id', id);
		link.setAttributeNS(W_NS, 'w:history', '1');
		for (const r of runs) link.appendChild(r);
		return link;
	}

	/** A numbering definition for one list: bullets, or numbers starting at `start`. */
	private newNumbering(
		ordered: boolean,
		start: number,
		startLevel = 0,
	): string {
		const pkg = this.doc.pkg;
		let part = pkg.relatedPart(pkg.mainPart, REL_TYPE.numbering);
		if (!part || !pkg.has(part)) {
			const created = pkg.newPartBesideMain('numbering', 'xml');
			part = created.part;
			pkg.addXmlPart(
				part,
				`<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n<w:numbering xmlns:w="${W_NS}"/>`,
				NUMBERING_TYPE,
			);
			pkg.addRelationship(pkg.mainPart, REL_TYPE.numbering, created.target);
		}
		const numbering = pkg.xml(part);
		const root = numbering.documentElement;
		if (!root) throw new DocxFormatError('numbering.xml is empty.');
		const maxOf = (name: string, attr: string) =>
			childElements(root, name).reduce(
				(max, el) => Math.max(max, Number(wAttr(el, attr)) || 0),
				0,
			);
		const abstractId = String(maxOf('abstractNum', 'abstractNumId') + 1);
		const numId = String(maxOf('num', 'numId') + 1);
		const bullets = ['•', 'o', '▪'];
		const formats = ['decimal', 'lowerLetter', 'lowerRoman'];
		const levels: Element[] = [];
		for (let level = 0; level < 9; level += 1) {
			const fmt = ordered ? (formats[level % 3] as string) : 'bullet';
			const text = ordered ? `%${level + 1}.` : (bullets[level % 3] as string);
			levels.push(
				wEl(numbering, 'lvl', { ilvl: String(level) }, [
					wEl(numbering, 'start', {
						val: String(level === startLevel ? start : 1),
					}),
					wEl(numbering, 'numFmt', { val: fmt }),
					wEl(numbering, 'lvlText', { val: text }),
					wEl(numbering, 'lvlJc', { val: 'left' }),
					wEl(numbering, 'pPr', {}, [
						wEl(numbering, 'ind', {
							left: String(720 * (level + 1)),
							hanging: '360',
						}),
					]),
					...(!ordered && level % 3 === 1
						? [
								wEl(numbering, 'rPr', {}, [
									wEl(numbering, 'rFonts', {
										ascii: 'Courier New',
										hAnsi: 'Courier New',
										cs: 'Courier New',
										hint: 'default',
									}),
								]),
							]
						: []),
				]),
			);
		}
		const abstract = wEl(
			numbering,
			'abstractNum',
			{ abstractNumId: abstractId },
			[
				wEl(numbering, 'multiLevelType', { val: 'hybridMultilevel' }),
				...levels,
			],
		);
		// The schema puts every abstractNum before the first num.
		// Schema order: abstractNum, then num, then Word for Mac's numIdMacAtCleanup last.
		const cleanup = firstW(root, 'numIdMacAtCleanup');
		const firstNum = firstW(root, 'num');
		root.insertBefore(abstract, firstNum ?? cleanup);
		root.insertBefore(
			wEl(numbering, 'num', { numId }, [
				wEl(numbering, 'abstractNumId', { val: abstractId }),
			]),
			cleanup,
		);
		pkg.touch(part);
		return numId;
	}
}

// rPr children must follow the schema's order or Word reports the file as damaged.
const RPR_ORDER = [
	'rStyle',
	'rFonts',
	'b',
	'bCs',
	'i',
	'iCs',
	'caps',
	'smallCaps',
	'strike',
	'dstrike',
	'outline',
	'shadow',
	'emboss',
	'imprint',
	'noProof',
	'snapToGrid',
	'vanish',
	'webHidden',
	'color',
	'spacing',
	'w',
	'kern',
	'position',
	'sz',
	'szCs',
	'highlight',
	'u',
	'effect',
	'bdr',
	'shd',
	'fitText',
	'vertAlign',
	'rtl',
	'cs',
	'em',
	'lang',
	'eastAsianLayout',
	'specVanish',
	'oMath',
];

/** Sets a run property in its schema position, replacing one already there. */
export function setProperty(
	doc: Document,
	rPr: Element,
	name: string,
	attrs: Record<string, string> = {},
): void {
	const existing = firstW(rPr, name);
	if (existing) rPr.removeChild(existing);
	const el = wEl(doc, name, attrs);
	const rank = RPR_ORDER.indexOf(name);
	for (const child of childElements(rPr)) {
		const childRank = RPR_ORDER.indexOf(child.localName ?? '');
		// rPrChange (a tracked formatting change) always stays last.
		if (childRank > rank || child.localName === 'rPrChange') {
			rPr.insertBefore(el, child);
			return;
		}
	}
	rPr.appendChild(el);
}

function addRunProperty(
	doc: Document,
	run: Node,
	name: string,
	attrs: Record<string, string> = {},
): void {
	const r = run as Element;
	if (r.localName !== 'r') return;
	let rPr = firstW(r, 'rPr');
	if (!rPr) {
		rPr = wEl(doc, 'rPr');
		r.insertBefore(rPr, r.firstChild);
	}
	setProperty(doc, rPr, name, attrs);
}

/** A list's first number as written: marked gives '' for a bullet list, and 0 is a valid start. */
function listStart(token: Tokens.List): number {
	const start = Number(token.start);
	return token.start === '' || !Number.isInteger(start) || start < 0
		? 1
		: start;
}

function textToken(text: string): Tokens.Text {
	return { type: 'text', raw: text, text };
}

const NAMED: Record<string, string> = {
	amp: '&',
	lt: '<',
	gt: '>',
	quot: '"',
	apos: "'",
	nbsp: '\u00a0',
	copy: '©',
	reg: '®',
	trade: '™',
	mdash: '—',
	ndash: '–',
	hellip: '…',
	lsquo: '‘',
	rsquo: '’',
	ldquo: '“',
	rdquo: '”',
	laquo: '«',
	raquo: '»',
	euro: '€',
	pound: '£',
	yen: '¥',
	cent: '¢',
	sect: '§',
	para: '¶',
	deg: '°',
	plusmn: '±',
	times: '×',
	divide: '÷',
	middot: '·',
	bull: '•',
	larr: '←',
	rarr: '→',
	uarr: '↑',
	darr: '↓',
	harr: '↔',
	check: '✓',
	ne: '≠',
	le: '≤',
	ge: '≥',
};

/**
 * Character references in Markdown text, as Markdown reads them: decimal
 * and hex numbers, and the common names. An unknown name stays as written.
 */
function decode(text: string): string {
	return text.replace(
		/&(#\d{1,7}|#[xX][0-9a-fA-F]{1,6}|[A-Za-z][A-Za-z0-9]{1,31});/g,
		(whole, ref: string) => {
			if (ref.startsWith('#')) {
				const code =
					ref[1] === 'x' || ref[1] === 'X'
						? Number.parseInt(ref.slice(2), 16)
						: Number(ref.slice(1));
				return code > 0 && code <= 0x10ffff && (code < 0xd800 || code > 0xdfff)
					? String.fromCodePoint(code)
					: '\ufffd';
			}
			return Object.hasOwn(NAMED, ref) ? (NAMED[ref] as string) : whole;
		},
	);
}
