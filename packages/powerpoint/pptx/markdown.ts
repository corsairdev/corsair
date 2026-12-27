import type { Token, Tokens } from 'marked';
import { Lexer } from 'marked';
import { cleanText, PptxFormatError } from './xml';

// Markdown read into plain records, before any slide is touched: text.ts and
// slides.ts turn them into paragraphs that match the shape they go in.

export type Run = {
	text: string;
	bold?: boolean;
	italic?: boolean;
	strike?: boolean;
	code?: boolean;
	link?: string;
};

export type Paragraph = {
	runs: Run[];
	/** Set for a list item: its marker, and how deep it is. */
	list?: { ordered: boolean; start?: number };
	level: number;
};

export type Block =
	| { type: 'text'; paragraphs: Paragraph[] }
	| { type: 'table'; rows: string[][] };

/** PowerPoint's own limit for a table, each way. */
export const MAX_TABLE_SIDE = 75;

/** Refuses a table PowerPoint would not make, before its cells are. */
export function checkTableSize(rows: { length: number }[]): void {
	const columns = rows.reduce((max, row) => Math.max(max, row.length), 0);
	if (rows.length > MAX_TABLE_SIDE || columns > MAX_TABLE_SIDE) {
		throw new PptxFormatError(
			`A table takes up to ${MAX_TABLE_SIDE} rows and ${MAX_TABLE_SIDE} columns; that one has ${rows.length} and ${columns}.`,
		);
	}
}

/** The highest number DrawingML can start a list at. */
const MAX_START = 32_767;

/** DrawingML has nine indent levels, 0 to 8. */
const MAX_LEVEL = 8;

/** Markdown as text and tables, in order. A line break starts a new paragraph, as it does on a slide. */
export function readMarkdown(markdown: string): Block[] {
	const text = cleanText(markdown);
	try {
		return blocks(text);
	} catch (error) {
		if (!(error instanceof RangeError)) throw error;
		throw new PptxFormatError('That Markdown is nested too deep to read.');
	}
}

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
			throw new PptxFormatError(
				`One paragraph has more than ${MAX_MARKS} Markdown marks (such as * _ \` [ or !). Split it up.`,
			);
		}
		return super.inlineTokens(src, tokens);
	}
}

function blocks(text: string): Block[] {
	const out: Block[] = [];
	for (const token of new MarkdownLexer({ gfm: true }).lex(text)) {
		if (token.type === 'table') {
			const t = token as Tokens.Table;
			checkTableSize([t.header, ...t.rows]);
			out.push({
				type: 'table',
				rows: [t.header, ...t.rows].map((row) =>
					row.map((cell) =>
						inline(cell.tokens, {})
							.map((r) => r.text)
							.join(''),
					),
				),
			});
			continue;
		}
		const paragraphs = block(token, 0);
		const last = out[out.length - 1];
		if (paragraphs.length === 0) continue;
		if (last?.type === 'text') last.paragraphs.push(...paragraphs);
		else out.push({ type: 'text', paragraphs });
	}
	return out;
}

function block(token: Token, level: number): Paragraph[] {
	switch (token.type) {
		case 'heading':
			return lines(inline((token as Tokens.Heading).tokens, { bold: true }), {
				level,
			});
		case 'paragraph':
		case 'text': {
			const t = token as Tokens.Text;
			return lines(t.tokens ? inline(t.tokens, {}) : [{ text: t.text }], {
				level,
			});
		}
		case 'list':
			return list(token as Tokens.List, level);
		case 'code':
			return (token as Tokens.Code).text
				.split('\n')
				.map((text) => ({ level, runs: [{ text, code: true }] }));
		case 'blockquote':
			return (token as Tokens.Blockquote).tokens
				.flatMap((inner) => block(inner, level))
				.map((p) => ({
					...p,
					runs: p.runs.map((r) => ({ ...r, italic: true })),
				}));
		case 'space':
		case 'def':
		case 'hr':
			return [];
		default: {
			// HTML is kept as written: "<Client name>" on a slide is text, not markup.
			const raw = token.raw.replace(/<br\s*\/?>/gi, '\n').trim();
			return raw ? lines([{ text: raw }], { level }) : [];
		}
	}
}

function list(token: Tokens.List, level: number): Paragraph[] {
	const given = Number(token.start);
	const from = token.start !== '' && Number.isInteger(given) ? given : 1;
	/** The number the current run of items starts at. A plain paragraph between two items ends a run. */
	let start = from;
	let interrupted = false;
	return token.items.flatMap((item, i) => {
		const number = from + i;
		if (interrupted) start = number;
		const marker = {
			ordered: token.ordered,
			...(token.ordered && start !== 1 ? { start: Math.max(start, 1) } : {}),
		};
		const out: Paragraph[] = [];
		for (const inner of item.tokens) {
			if (inner.type === 'checkbox') continue;
			if (inner.type === 'list') {
				out.push(...list(inner as Tokens.List, Math.min(level + 1, MAX_LEVEL)));
				continue;
			}
			out.push(...block(inner, level));
		}
		// "-" on its own is an empty bullet.
		if (out.length === 0) out.push({ level, runs: [{ text: '' }] });
		const first = out[0] as Paragraph;
		if (item.task) first.runs.unshift({ text: item.checked ? '☒ ' : '☐ ' });
		if (token.ordered && from > MAX_START) {
			// "94107. San Francisco" is an address, not a list.
			first.runs.unshift({ text: `${number}. ` });
		} else if (!first.list) first.list = marker;
		interrupted = out.slice(1).some((p) => p.level === level && !p.list);
		return out;
	});
}

/** Runs split into one paragraph for each line. */
function lines(runs: Run[], rest: Omit<Paragraph, 'runs'>): Paragraph[] {
	const out: Paragraph[] = [{ ...rest, runs: [] }];
	for (const run of runs) {
		run.text.split('\n').forEach((text, i) => {
			if (i > 0) out.push({ ...rest, runs: [] });
			if (text) out[out.length - 1]?.runs.push({ ...run, text });
		});
	}
	return out.filter((p) => p.runs.length > 0);
}

function inline(tokens: Token[], format: Omit<Run, 'text'>): Run[] {
	return tokens.flatMap((token): Run[] => {
		switch (token.type) {
			case 'strong':
				return inline((token as Tokens.Strong).tokens, {
					...format,
					bold: true,
				});
			case 'em':
				return inline((token as Tokens.Em).tokens, { ...format, italic: true });
			case 'del':
				return inline((token as Tokens.Del).tokens, {
					...format,
					strike: true,
				});
			case 'codespan':
				return [
					{ ...format, code: true, text: (token as Tokens.Codespan).text },
				];
			case 'br':
				return [{ ...format, text: '\n' }];
			case 'link': {
				const t = token as Tokens.Link;
				// PowerPoint only follows a link with a scheme; anything else stays text.
				const link = /^(https?:|mailto:)/i.test(t.href) ? t.href : undefined;
				return inline(t.tokens, { ...format, ...(link ? { link } : {}) });
			}
			case 'image':
				return [{ ...format, text: `[${(token as Tokens.Image).text}]` }];
			case 'escape':
				return [{ ...format, text: (token as Tokens.Escape).text }];
			case 'checkbox':
				return [];
			case 'text': {
				const t = token as Tokens.Text;
				return t.tokens && t.tokens.length > 0
					? inline(t.tokens, format)
					: [{ ...format, text: decode(t.text) }];
			}
			default:
				return [
					{
						...format,
						text: /^<br\s*\/?>$/i.test(token.raw) ? '\n' : token.raw,
					},
				];
		}
	});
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
	bull: '•',
	middot: '·',
	times: '×',
	deg: '°',
	euro: '€',
	pound: '£',
	rarr: '→',
	larr: '←',
	uarr: '↑',
	darr: '↓',
};

/** Character references, as Markdown reads them. An unknown name stays as written. */
function decode(text: string): string {
	return text.replace(
		/&(#\d{1,7}|#[xX][0-9a-fA-F]{1,6}|[A-Za-z][A-Za-z0-9]{1,31});/g,
		(whole, ref: string) => {
			if (!ref.startsWith('#'))
				return Object.hasOwn(NAMED, ref) ? (NAMED[ref] as string) : whole;
			const code = /^#x/i.test(ref)
				? Number.parseInt(ref.slice(2), 16)
				: Number(ref.slice(1));
			return code > 0 && code <= 0x10ffff && (code < 0xd800 || code > 0xdfff)
				? String.fromCodePoint(code)
				: '\ufffd';
		},
	);
}
