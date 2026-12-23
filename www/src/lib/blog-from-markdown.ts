import type { PortableTextBlock } from '@portabletext/types';
import type { Token, Tokens } from 'marked';
import { marked } from 'marked';

import type { BlogBlock, ImageBlock, TableBlock } from '@/lib/blog-blocks';

type Span = { _type: 'span'; _key: string; text: string; marks: string[] };
type Link = { _type: 'link'; _key: string; href: string };

/** Something in the Markdown that a post page has no design for. */
export class BlogMarkdownError extends Error {}

function unsupported(token: Token): BlogMarkdownError {
	const hint =
		token.type === 'html'
			? ' Put a tag or placeholder like <this> in backticks.'
			: '';
	return new BlogMarkdownError(
		`Posts can't show ${token.type}: "${token.raw.trim().replace(/\s+/g, ' ').slice(0, 80)}".${hint}`,
	);
}

/** Pages show text as it is stored, so `&amp;` would read as those five letters. */
function plain(text: string): string {
	const entity = /&(#\d+|#x[\da-f]+|[a-z][a-z\d]*);/i.exec(text)?.[0];
	if (entity) {
		throw new BlogMarkdownError(
			`Write the character itself instead of "${entity}".`,
		);
	}
	return text;
}

function inline(tokens: Token[], key: string) {
	const spans: Span[] = [];
	const links: Link[] = [];

	const add = (text: string, marks: string[]) => {
		const last = spans.at(-1);
		if (last && last.marks.join() === marks.join()) last.text += text;
		else
			spans.push({
				_type: 'span',
				_key: `${key}s${spans.length}`,
				text,
				marks,
			});
	};

	const walk = (list: Token[], marks: string[]) => {
		for (const token of list) {
			if (token.type === 'text' && 'tokens' in token && token.tokens) {
				walk(token.tokens, marks);
			} else if (token.type === 'text' || token.type === 'escape') {
				// A line that only wraps in the file is one line on the page.
				add(plain((token as Tokens.Text).text).replace(/ *\n */g, ' '), marks);
			} else if (token.type === 'br') {
				add('\n', marks);
			} else if (token.type === 'codespan') {
				add((token as Tokens.Codespan).text, [...marks, 'code']);
			} else if (token.type === 'strong' || token.type === 'em') {
				walk((token as Tokens.Strong).tokens, [...marks, token.type]);
			} else if (token.type === 'link') {
				const { href, raw, text, title, tokens: inner } = token as Tokens.Link;
				// A bare address in a sentence stays text. <https://...> links it.
				if (raw === text) {
					add(plain(text), marks);
					continue;
				}
				if (!/^(https?:|mailto:|\/(?!\/)|#)/.test(href)) {
					throw new BlogMarkdownError(
						`Link "${href}" must start with https://, /, # or mailto:.`,
					);
				}
				if (title) {
					throw new BlogMarkdownError(
						`Link "${href}" has a title ("${title}"), which pages don't show.`,
					);
				}
				const link: Link = {
					_type: 'link',
					_key: `${key}l${links.length}`,
					href: plain(href),
				};
				links.push(link);
				walk(inner, [...marks, link._key]);
			} else {
				throw unsupported(token);
			}
		}
	};
	walk(tokens, []);

	return { children: spans, markDefs: links };
}

/** ```toml title="~/.codex/config.toml" -> toml, ~/.codex/config.toml */
function codeInfo(info = '') {
	const parts = /^([^\s=]*)\s*(?:title="([^"`]+)")?$/.exec(info);
	if (!parts) {
		throw new BlogMarkdownError(
			`Code block "${info}" can only name a language and a title="file name".`,
		);
	}
	const [, language, filename] = parts;
	return { ...(language && { language }), ...(filename && { filename }) };
}

export function imageBlock(image: Tokens.Image, _key: string): ImageBlock {
	const { href, title, tokens } = image;
	const alt = inline(tokens, _key)
		.children.map((span) => span.text)
		.join('');
	if (!alt) throw new BlogMarkdownError(`Image ${href} needs alt text.`);
	return {
		_type: 'image',
		_key,
		src: href,
		alt,
		...(title && { caption: plain(title) }),
	};
}

// A "|" between cells: one that no "\" escapes, though "\\" may stand before it.
const CELL_BORDER = /(?<=(?<!\\)(?:\\\\)*)\|/;

function tableBlock(table: Tokens.Table, _key: string): TableBlock {
	// The reader drops cells past the last heading, so they are looked for here.
	for (const line of table.raw.trim().split('\n').slice(2)) {
		const cells = line.trim().replace(/^\|/, '').split(CELL_BORDER);
		if (cells.at(-1) === '') cells.pop();
		if (cells.length > table.header.length) {
			throw new BlogMarkdownError(
				`This table row has more cells than there are headings: "${line.trim()}". Write a "|" inside a cell as "\\|".`,
			);
		}
	}
	return {
		_type: 'table',
		_key,
		rows: [table.header, ...table.rows].map((row, r) =>
			row.map(({ tokens }, c) => {
				const key = `${_key}r${r}c${c}`;
				return {
					_type: 'block',
					_key: key,
					style: 'normal',
					...inline(tokens, key),
				};
			}),
		),
	};
}

/** Blank lines, and link definitions, which the links already carry. */
const showsNothing = (token: Token) =>
	token.type === 'space' || token.type === 'def';

/**
 * A post written in Markdown, as blocks. Takes what a post page can show: H2,
 * H3, paragraphs, lists, quotes, code, tables, images and links. Anything else
 * (raw HTML, a checklist) throws, so it can't be dropped without a word.
 */
export function blocksFromMarkdown(markdown: string): BlogBlock[] {
	const blocks: BlogBlock[] = [];
	const nextKey = () => `b${blocks.length}`;

	const addText = (
		tokens: Token[],
		style: string,
		list?: { listItem: 'bullet' | 'number'; level: number },
	) => {
		const _key = nextKey();
		const block: PortableTextBlock = {
			_type: 'block',
			_key,
			style,
			...inline(tokens, _key),
			...list,
		};
		blocks.push(block);
	};

	const addList = (list: Tokens.List, level: number) => {
		// Code or an image between two steps ends the list, and pages count each
		// list from 1.
		if (list.ordered && list.start !== 1) {
			throw new BlogMarkdownError(
				`A numbered list starts at ${list.start}, but pages start every list at 1: "${list.raw.trim().slice(0, 80)}".`,
			);
		}
		const listItem = list.ordered ? 'number' : 'bullet';
		for (const item of list.items) {
			if (item.task) throw unsupported(item);
			let texts = 0;
			for (const token of item.tokens) {
				if (showsNothing(token)) continue;
				if (token.type === 'list') {
					addList(token as Tokens.List, level + 1);
				} else if (
					(token.type === 'text' || token.type === 'paragraph') &&
					// A second paragraph would show as an item of its own.
					texts++ === 0
				) {
					addText(
						[token.type === 'text' ? token : { ...token, type: 'text' }],
						'normal',
						{
							listItem,
							level,
						},
					);
				} else {
					throw unsupported(token);
				}
			}
		}
	};

	for (const token of marked.lexer(markdown)) {
		if (showsNothing(token)) continue;
		if (token.type === 'heading' && (token.depth === 2 || token.depth === 3)) {
			const { children } = inline(token.tokens ?? [], '');
			if (children.some((span) => span.text.includes('\n'))) {
				throw new BlogMarkdownError(
					`Heading "${token.text}" has a line break. Write it on one line.`,
				);
			}
			addText(token.tokens ?? [], `h${token.depth}`);
		} else if (token.type === 'paragraph') {
			const [first, ...rest] = token.tokens ?? [];
			if (first?.type === 'image' && rest.length === 0) {
				blocks.push(imageBlock(first as Tokens.Image, nextKey()));
			} else {
				addText(token.tokens ?? [], 'normal');
			}
		} else if (token.type === 'list') {
			addList(token as Tokens.List, 1);
		} else if (token.type === 'code') {
			blocks.push({
				_type: 'codeBlock',
				_key: nextKey(),
				code: token.text,
				...codeInfo(token.lang),
			});
		} else if (token.type === 'table') {
			blocks.push(tableBlock(token as Tokens.Table, nextKey()));
		} else if (token.type === 'blockquote') {
			for (const inner of token.tokens ?? []) {
				if (showsNothing(inner)) continue;
				if (inner.type !== 'paragraph') throw unsupported(inner);
				addText((inner as Tokens.Paragraph).tokens, 'blockquote');
			}
		} else {
			throw unsupported(token);
		}
	}

	return blocks;
}
