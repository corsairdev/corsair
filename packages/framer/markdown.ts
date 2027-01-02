import type { Token, Tokens } from 'marked';
import { Lexer, lexer } from 'marked';

// Framer takes a plain string for formatted text as one paragraph of plain text.
// So Markdown is turned into the blocks Framer's own editor makes, and back.

export type Span =
	| {
			text: string;
			bold?: true;
			italic?: true;
			inlineCode?: true;
			href?: string;
	  }
	| { lineBreak: true };
export type Block =
	| { kind: 'text'; tag: string; spans: Span[] }
	| { kind: 'list'; ordered: boolean; items: Block[][] }
	| { kind: 'quote'; blocks: Block[] }
	| { kind: 'table'; rows: { header: boolean; cells: Span[][] }[] }
	| { kind: 'image'; src: string; alt: string }
	| { kind: 'code'; code: string; language: string };

type Style = { bold?: true; italic?: true; href?: string };

const NAMED: Record<string, string> = {
	amp: '&',
	lt: '<',
	gt: '>',
	quot: '"',
	apos: "'",
	nbsp: '\u00a0',
};
/** Character references as Markdown reads them. An unknown name stays as written. */
const plain = (text: string) =>
	text.replace(
		/&(?:#(\d{1,6})|#x([\da-f]{1,5})|([a-z]+));/gi,
		(whole, ten, hex, name) =>
			name
				? (NAMED[name] ?? whole)
				: String.fromCodePoint(Number(ten ?? `0x${hex}`) || 0xfffd),
	);

/** The languages of Framer's Code Block, by the names used after a fence. */
const LANGUAGES: Record<string, string> = {
	c: 'C',
	'c#': 'C#',
	cs: 'C#',
	csharp: 'C#',
	'c++': 'C++',
	cpp: 'C++',
	css: 'CSS',
	go: 'Go',
	haskell: 'Haskell',
	html: 'HTML',
	xml: 'HTML',
	java: 'Java',
	js: 'JavaScript',
	javascript: 'JavaScript',
	json: 'JavaScript',
	jsx: 'JSX',
	julia: 'Julia',
	kotlin: 'Kotlin',
	less: 'Less',
	lua: 'Lua',
	matlab: 'MATLAB',
	nginx: 'Nginx',
	'objective-c': 'Objective-C',
	objc: 'Objective-C',
	perl: 'Perl',
	php: 'PHP',
	py: 'Python',
	python: 'Python',
	rb: 'Ruby',
	ruby: 'Ruby',
	rs: 'Rust',
	rust: 'Rust',
	scala: 'Scala',
	scss: 'SCSS',
	sh: 'Shell',
	bash: 'Shell',
	zsh: 'Shell',
	shell: 'Shell',
	sql: 'SQL',
	swift: 'Swift',
	tsx: 'TSX',
	ts: 'TypeScript',
	typescript: 'TypeScript',
	vue: 'Vue',
	yml: 'YAML',
	yaml: 'YAML',
};

/** The text alone, as in the description of a picture. */
const words = (tokens: Token[]): string =>
	inline(tokens)
		.flatMap(({ spans, image }) =>
			image
				? [image.alt]
				: spans.map((span) => ('text' in span ? span.text : ' ')),
		)
		.join('');

/** The tags of HTML that are marks. */
const TAG = /^<(\/?)(b|strong|i|em)>$/i;

type Inline = { spans: Span[]; image?: { src: string; alt: string } };

/** Text in pieces, cut where an image stands: Framer has images between paragraphs only. */
function inline(tokens: Token[], style: Style = {}): Inline[] {
	const parts: Inline[] = [{ spans: [] }];
	const add = (span: Span) => parts[parts.length - 1]!.spans.push(span);
	const outside = style;
	const open = { bold: 0, italic: 0 };
	for (const token of tokens) {
		const nested = 'tokens' in token && token.tokens ? token.tokens : undefined;
		const inside = (more: Style) => {
			const [first, ...rest] = inline(nested ?? [], { ...style, ...more });
			for (const span of first!.spans) add(span);
			parts.push(...rest);
		};
		switch (token.type) {
			case 'strong':
				inside({ bold: true });
				break;
			case 'em':
				inside({ italic: true });
				break;
			case 'link':
				inside({ href: token.href });
				break;
			case 'image':
				parts.push(
					{
						spans: [],
						image: {
							src: token.href,
							alt: nested ? words(nested) : token.text,
						},
					},
					{ spans: [] },
				);
				break;
			case 'br':
				add({ lineBreak: true });
				break;
			case 'checkbox':
				add({ text: box(token.checked), ...style });
				break;
			case 'codespan':
				add({ text: token.text, ...style, inlineCode: true });
				break;
			case 'html':
				if (/^<br\s*\/?>$/i.test(token.raw.trim())) add({ lineBreak: true });
				else if (TAG.test(token.raw)) {
					const [, close, name] = TAG.exec(token.raw)!;
					const mark = /^(?:b|strong)$/i.test(name!) ? 'bold' : 'italic';
					open[mark] = Math.max(0, open[mark] + (close ? -1 : 1));
					style = {
						...style,
						[mark]: open[mark] > 0 ? true : outside[mark],
					};
				} else add({ text: token.raw, ...style });
				break;
			default:
				if (nested) inside({});
				// A line that only wraps in the source goes on in the same line.
				else
					add({
						text: plain((token as Tokens.Text).text ?? token.raw).replace(
							/\n/g,
							' ',
						),
						...style,
					});
		}
	}
	return parts;
}

const isText = (span: Span) => 'lineBreak' in span || span.text !== '';

function paragraph(tokens: Token[], tag = 'p'): Block[] {
	return inline(tokens).flatMap(({ spans, image }): Block[] => {
		if (image) return [{ kind: 'image', ...image }];
		const kept = spans.filter(isText);
		return kept.some((span) => 'text' in span && span.text.trim() !== '')
			? [{ kind: 'text', tag, spans: kept }]
			: [];
	});
}

const cell = ({ tokens }: Tokens.TableCell) =>
	inline(tokens).flatMap(({ spans, image }) =>
		image ? [{ text: image.alt, href: image.src }] : spans.filter(isText),
	);

const box = (checked: boolean) => (checked ? '☑ ' : '☐ ');

/** An entry of a list. Framer has no boxes to tick, so a box goes in front of the text. */
function entry([first, ...rest]: Token[]): Block[] {
	if (first?.type !== 'checkbox') return first ? blocks([first, ...rest]) : [];
	const [line, ...more] = blocks(rest);
	const mark = { text: box(first.checked) };
	return line?.kind === 'text'
		? [{ ...line, spans: [mark, ...line.spans] }, ...more]
		: blocks(rest);
}

function blocks(tokens: Token[]): Block[] {
	return tokens.flatMap((token): Block[] => {
		switch (token.type) {
			case 'heading':
				return paragraph(token.tokens ?? [], `h${token.depth}`);
			case 'list':
				return [
					{
						kind: 'list',
						ordered: token.ordered,
						items: (token as Tokens.List).items.map(({ tokens }) =>
							entry(tokens),
						),
					},
				];
			case 'blockquote':
				return [{ kind: 'quote', blocks: blocks(token.tokens ?? []) }];
			case 'table': {
				const { header, rows } = token as Tokens.Table;
				return [
					{
						kind: 'table',
						rows: [
							{ header: true, cells: header.map(cell) },
							...rows.map((row) => ({ header: false, cells: row.map(cell) })),
						],
					},
				];
			}
			case 'code':
				return [
					{
						kind: 'code',
						code: token.text,
						language:
							LANGUAGES[
								String(token.lang ?? '')
									.trim()
									.split(/\s/)[0]!
									.toLowerCase()
							] ?? 'Markdown',
					},
				];
			case 'space':
			case 'def':
			// Framer's formatted text has no line of its own between paragraphs.
			case 'hr':
				return [];
			case 'html':
				return [
					{ kind: 'text', tag: 'p', spans: [{ text: token.raw.trim() }] },
				];
			default:
				return paragraph(
					'tokens' in token && token.tokens ? token.tokens : [token],
				);
		}
	});
}

export const toBlocks = (markdown: string): Block[] => blocks(lexer(markdown));

// ── Back to Markdown ────────────────────────────────────────────────────────

// unknown values: nodes as Framer serializes them.
type Node = Record<string, unknown>;
const isNode = (value: unknown): value is Node =>
	typeof value === 'object' && value !== null;
const childrenOf = (node: Node): Node[] =>
	Array.isArray(node.children) ? (node.children as Node[]) : [];

const IMAGE = /\.(?:png|jpe?g|gif|webp|avif|svg|bmp|ico)$/i;
const ASSET = /^data:framer\/asset-reference,([^?]+)/;

/** The public address of a file in a project, out of Framer's own reference to it. */
export function addressOf(value: unknown): string | undefined {
	if (typeof value !== 'string' || value === '') return undefined;
	const file = ASSET.exec(value)?.[1];
	if (!file) return value;
	const folder = IMAGE.test(file) ? 'images' : 'assets';
	return `https://framerusercontent.com/${folder}/${file}`;
}

/** What a whole paragraph has, and what its parts then have to escape. */
type Signs = { tildes: boolean; tags: boolean };
const ALL_SIGNS: Signs = { tildes: true, tags: true };
const signsIn = (text: string): Signs => ({
	// One "~" means about. Two of them strike out what stands between.
	tildes: text.split('~').length > 2,
	tags: /<(?:[a-z/!?]|[^>]*>)/i.test(text),
});

/** Text as Markdown reads it back. In a table, a bar ends the cell. */
const escaped = (text: string, inTable = false, signs = ALL_SIGNS) =>
	text
		.replace(inTable ? /[\\`*[\]|]/g : /[\\`*[\]]/g, '\\$&')
		.replace(/&(?=#?\w+;)/g, '\\$&')
		// marked takes an escaped tag for a tag when it looks for stars.
		.replace(/</g, signs.tags ? '&lt;' : '$&')
		// An address or an email would become a link.
		.replace(/(?<=https?|ftp):(?=\/\/)|(?<=www)\.|(?<=\S)@(?=\S)/gi, '\\$&')
		// A "_" inside of a word is only a sign.
		.replace(/(?<![\p{L}\p{N}])_+|_{2,}|_(?![\p{L}\p{N}])/gu, (run) =>
			'\\_'.repeat(run.length),
		)
		.replace(signs.tildes ? /~/g : /~(?![\p{L}\p{N}\s])/gu, '\\$&');

/** What is in a text, and the spaces around it. */
const EDGES = /^(\s*)([\s\S]*?)(\s*)$/;

/** Backticks for around a code: more of them than stand together in it. */
const ticks = (code: string, least: number) =>
	'`'.repeat(
		Math.max(least, ...(code.match(/`+/g) ?? []).map((run) => run.length + 1)),
	);

function codeText(text: string, inTable: boolean): string {
	// Code in a table has no way to write a backslash with a bar after it.
	if (inTable && text.includes('\\|')) return escaped(text, inTable);
	const [, before, code, after] = EDGES.exec(text)!;
	const around = ticks(code!, 1);
	const space = /^`|`$/.test(code!) ? ' ' : '';
	const shown = inTable ? code!.split('|').join('\\|') : code;
	return `${before}${around}${space}${shown}${space}${around}${after}`;
}

/** Whether every "(" has its ")" after it, as Markdown wants in an address. */
function even(address: string): boolean {
	let open = 0;
	for (const sign of address) {
		if (sign === '(') open++;
		if (sign === ')' && --open < 0) return false;
	}
	return open === 0;
}

/** An address that can't end the link it stands in. */
function target(address: string): string {
	const whole = address.replace(/[\s\\|<>]/g, encodeURIComponent);
	return even(whole)
		? whole
		: whole.replace(/\(/g, '%28').replace(/\)/g, '%29');
}

type Run = { text: string; code: boolean } & Record<Mark, string>;
/** From the outside to the inside. */
const MARKS = ['href', 'bold', 'italic'] as const;
type Mark = (typeof MARKS)[number];
type Line = (Run | 'break')[];

/** The texts of a paragraph in order. Neighbors that look the same are one. */
function runsOf(nodes: Node[]): Line {
	const runs: Line = [];
	for (const node of nodes) {
		if (node.type === 'TextLineBreak') {
			runs.push('break');
			continue;
		}
		const { link } = node;
		const text = String(node.text ?? '');
		const href = isNode(link) ? link.href : link;
		if (!text) continue;
		// A space alone looks the same with and without marks.
		const marked = text.trim() !== '';
		const run: Run = {
			text,
			code: marked && node.inlineCode === true,
			href: marked && typeof href === 'string' ? target(href) : '',
			bold: marked && node.bold === true ? 'strong' : '',
			italic: marked && node.italic === true ? 'em' : '',
		};
		const last = runs.at(-1);
		if (
			last &&
			last !== 'break' &&
			last.code === run.code &&
			MARKS.every((mark) => last[mark] === run[mark])
		)
			last.text += run.text;
		else runs.push(run);
	}
	return runs;
}

/** Every sign with its marks, to see whether two paragraphs look the same. */
const looks = (runs: Line, withCode: boolean) =>
	runs
		.flatMap((run) =>
			run === 'break'
				? [run]
				: [...run.text.replace(/\s/g, '')].map((sign) =>
						[sign, withCode && run.code, run.href, run.bold, run.italic].join(),
					),
		)
		.join(' ');

const STARS: Record<string, string> = { strong: '**', em: '*' };

/** Runs that share a mark stand in it together. */
function write(
	runs: Run[],
	how: {
		inTable: boolean;
		signs: Signs;
		/** Tags instead of stars. */
		tags: boolean;
		/** Code in a link as plain text. */
		plain: boolean;
	},
	[mark, ...inner]: readonly Mark[] = MARKS,
): string {
	if (!mark)
		return runs
			.map(({ text, code, href }) =>
				code && !(how.plain && href)
					? codeText(text, how.inTable)
					: escaped(text, how.inTable, how.signs),
			)
			.join('');
	let all = '';
	for (let from = 0, to = 0; from < runs.length; from = to) {
		const value = runs[from]![mark];
		while (to < runs.length && runs[to]![mark] === value) to++;
		const inside = write(runs.slice(from, to), how, inner);
		if (!value) {
			all += inside;
			continue;
		}
		// Marks may not touch a space, so spaces at the ends stand outside of them.
		const [, before, core, after] = EDGES.exec(inside)!;
		all += before;
		if (mark === 'href')
			// With a "!" in front, a link would be a picture.
			all = `${all.replace(/!$/, '\\!')}[${core}](${value})`;
		else if (how.tags) all += `<${value}>${core}</${value}>`;
		else all += `${STARS[value]}${core}${STARS[value]}`;
		all += after;
	}
	return all;
}

function textOf(node: Node, inTable = false): string {
	const runs = runsOf(childrenOf(node));
	// Empty lines around the text are not kept.
	const isEmpty = (run: Line[number] | undefined) =>
		run === 'break' || run?.text.trim() === '';
	while (isEmpty(runs.at(-1))) runs.pop();
	while (isEmpty(runs[0])) runs.shift();
	const lines: Run[][] = [[]];
	for (const run of runs)
		if (run === 'break') lines.push([]);
		else lines.at(-1)!.push(run);
	const signs = signsIn(
		lines.flatMap((line) => line.map(({ text }) => text)).join(''),
	);
	// An empty line would end the paragraph.
	const between = lines.some((line) =>
		line.every(({ text }) => text.trim() === ''),
	)
		? '<br>'
		: '  \n';
	const shown = (tags: boolean, plain: boolean) =>
		lines
			.map((line) => write(line, { inTable, signs, tags, plain }))
			.join(between);
	// Stars mark nothing in `**Note:**text` and when two marks touch, and marked
	// misreads some code in a link. So each way to write it is read back.
	for (const plain of [false, true])
		for (const tags of [false, true]) {
			const text = shown(tags, plain);
			if (!runs.some(isMarked)) return text;
			const [back] = inline(
				Lexer.lexInline(inTable ? text.replace(/\\\|/g, '|') : text),
			);
			const read = runsOf(back!.spans.map(nodeOf));
			if (looks(read, !plain) === looks(runs, !plain)) return text;
		}
	return shown(true, true);
}

const isMarked = (run: Line[number]) =>
	run !== 'break' && Boolean(run.bold || run.italic || (run.code && run.href));

/** A span as Framer would have it. */
const nodeOf = (span: Span): Node =>
	'lineBreak' in span
		? { type: 'TextLineBreak' }
		: { ...span, link: span.href };

const startsLikeMarkup =
	/^( {0,3})(?:(#{1,6}(?=\s|$)|>|[+-](?=\s|$)|(?:[-:|](?=[-:| \t]*$)|=)(?![^\n]*[^-:|=\s]))|(\d+)([.)](?=\s|$)))/gm;
/** Text as the lines of a paragraph, none of which starts anything else. */
const lines = (text: string) =>
	text
		.replace(
			startsLikeMarkup,
			(_all, space: string, mark?: string, number?: string, dot?: string) =>
				mark ? `${space}\\${mark}` : `${space}${number}\\${dot}`,
		)
		// Four spaces in front would make it code.
		.replace(/^(?:\t| (?= {3}| *\t))/gm, (space) =>
			space === ' ' ? '&#32;' : '&#9;',
		);
/** Text that has to stay in one line. */
const oneLine = (text: string) => text.replace(/(?: {2})?\n/g, '<br>');

const indented = (text: string, by: string) =>
	text.replace(/\n(?=[^\n])/g, `\n${by}`);

function blockText(node: Node): string {
	switch (node.type) {
		case 'TextBlock': {
			const level = /^h([1-6])$/.exec(String(node.tag))?.[1];
			const text = textOf(node);
			return level
				? `${'#'.repeat(Number(level))} ${oneLine(text)
						.trimEnd()
						.replace(/(^|\s)(#+)$/, '$1\\$2')}`
				: lines(text);
		}
		case 'TextBulletList':
		case 'TextNumberedList':
			return childrenOf(node)
				.map((item, index) => {
					const mark =
						node.type === 'TextNumberedList' ? `${index + 1}. ` : '- ';
					const text = childrenOf(item)
						.map(blockText)
						.filter(Boolean)
						// A list inside an item follows its text without an empty line.
						.reduce(
							(all, part) =>
								all === ''
									? part
									: `${all}${/^(?:- |\d+\. )/.test(part) ? '\n' : '\n\n'}${part}`,
							'',
						);
					return mark + indented(text, ' '.repeat(mark.length));
				})
				.join('\n');
		case 'TextBlockquote':
			return toMarkdown(childrenOf(node)).replace(/^/gm, '> ').trimEnd();
		case 'TextTable': {
			const rows = childrenOf(node).map((row) =>
				childrenOf(row).map((part) =>
					oneLine(
						childrenOf(part)
							.map((block) => textOf(block, true))
							.join(' '),
					),
				),
			);
			const [head = [], ...rest] = rows;
			const line = (cells: string[]) => `| ${cells.join(' | ')} |`;
			return [line(head), line(head.map(() => '---')), ...rest.map(line)].join(
				'\n',
			);
		}
		case 'TextMediaBlock': {
			const media = (node.media ?? {}) as Node;
			return `![${escaped(String(media.alt ?? ''))}](${target(addressOf(media.src) ?? '')})`;
		}
		case 'TextComponentInstance': {
			const { $control__code: code, $control__language: language } = node;
			if (typeof code !== 'string') return '[a component]';
			const around = ticks(code, 3);
			return `${around}${String(language ?? '').toLowerCase()}\n${code}\n${around}`;
		}
		default:
			return '[something Markdown has no form for]';
	}
}

export const toMarkdown = (nodes: Node[]): string =>
	nodes
		.map(blockText)
		.filter((text) => text.trim() !== '')
		.join('\n\n');
