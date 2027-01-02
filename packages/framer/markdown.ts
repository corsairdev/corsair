import type { Token, Tokens } from 'marked';
import { lexer } from 'marked';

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

type Inline = { spans: Span[]; image?: { src: string; alt: string } };

/** Text in pieces, cut where an image stands: Framer has images between paragraphs only. */
function inline(tokens: Token[], style: Style = {}): Inline[] {
	const parts: Inline[] = [{ spans: [] }];
	const add = (span: Span) => parts[parts.length - 1]!.spans.push(span);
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
				else add({ text: token.raw, ...style });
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

/** Text as Markdown reads it back. In a table, a bar ends the cell. */
const escaped = (text: string, inTable = false) => {
	const signs = text
		.replace(inTable ? /[\\`*[\]|]/g : /[\\`*[\]]/g, '\\$&')
		.replace(/&(?=#?\w+;)/g, '\\&')
		// The only tag that is read as something, a new line.
		.replace(/<(?=br\s*\/?>)/gi, '\\<')
		// A "_" inside of a word is only a sign.
		.replace(/(?<![\p{L}\p{N}])_+|_{2,}|_(?![\p{L}\p{N}])/gu, (run) =>
			'\\_'.repeat(run.length),
		);
	// One "~" means about. Two of them strike out what stands between.
	return signs.split('~').length > 2 ? signs.replace(/~/g, '\\$&') : signs;
};

/** Backticks for around a code: more of them than stand together in it. */
const ticks = (code: string, least: number) =>
	'`'.repeat(
		Math.max(least, ...(code.match(/`+/g) ?? []).map((run) => run.length + 1)),
	);

function codeText(code: string, inTable: boolean): string {
	// Code in a table has no way to write a backslash with a bar after it.
	if (inTable && code.includes('\\|')) return escaped(code, true);
	const around = ticks(code, 1);
	const space = /^`|`$/.test(code) ? ' ' : '';
	const shown = inTable ? code.split('|').join('\\|') : code;
	return `${around}${space}${shown}${space}${around}`;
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

function spanText(node: Node, inTable = false): string {
	if (node.type === 'TextLineBreak') return '  \n';
	const text = String(node.text ?? '');
	if (!text) return '';
	// Marks may not touch a space, so spaces stand outside of them.
	const [, before, core, after] = /^(\s*)([\s\S]*?)(\s*)$/.exec(text)!;
	if (!core) return text;
	let shown =
		node.inlineCode === true ? codeText(core, inTable) : escaped(core, inTable);
	if (node.italic === true) shown = `*${shown}*`;
	if (node.bold === true) shown = `**${shown}**`;
	const { link } = node;
	const href =
		typeof link === 'string' ? link : (link as Node | undefined)?.href;
	if (typeof href === 'string' && href) shown = `[${shown}](${target(href)})`;
	return `${before}${shown}${after}`;
}

const textOf = (node: Node, inTable = false) =>
	childrenOf(node)
		.map((span) => spanText(span, inTable))
		.join('')
		.replace(/(?: {2}\n)+$/, '');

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
