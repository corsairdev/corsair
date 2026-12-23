// corsair.dev/llms-full.txt: the homepage and every blog post as one markdown
// file, so an agent can read the whole site in a single fetch. llms.txt links
// here. AI crawlers stop reading near 2 MB, so posts past MAX_BYTES are listed
// as links instead of inlined.

import { postLastModified } from '@/lib/blog-seo';

const SITE = 'https://corsair.dev';
export const MAX_BYTES = 1_500_000;

type Span = { _type?: string; text?: string; marks?: string[] };
type MarkDef = { _key?: string; _type?: string; href?: string };

/** The Portable Text shapes a post's body holds (blog-blocks.ts). */
export type PortableBlock = {
	_type?: string;
	style?: string;
	listItem?: 'bullet' | 'number' | string;
	level?: number;
	children?: Span[];
	markDefs?: MarkDef[];
	// codeBlock
	code?: string;
	language?: string;
	filename?: string;
	// image
	src?: string;
	alt?: string;
	caption?: string;
	// table
	rows?: PortableBlock[][];
};

export type LlmsFullPost = {
	slug: string;
	title: string;
	description: string;
	publishedAt: string;
	updatedAt?: string;
	body: PortableBlock[];
};

/** Wraps text in a mark, keeping spaces at its edges outside: `**a **b` isn't bold. */
function wrap(text: string, mark: (inner: string) => string): string {
	const inner = text.trim();
	if (!inner) return text;
	const start = text.indexOf(inner);
	return text.slice(0, start) + mark(inner) + text.slice(start + inner.length);
}

function codeSpan(code: string): string {
	// Markdown reads a line break in a code span as a space, and a blank line or
	// a list marker at a line start would end the span.
	const text = code.replace(/\r?\n/g, ' ');
	if (!text.includes('`')) return `\`${text}\``;
	const fence = '`'.repeat(longestBacktickRun(text) + 1);
	return `${fence} ${text} ${fence}`;
}

function longestBacktickRun(text: string): number {
	return Math.max(0, ...(text.match(/`+/g) ?? []).map((run) => run.length));
}

/**
 * Escapes what markdown would read as syntax in ordinary text: `<tenantId>` as
 * a tag, `&lt;` as `<`, `*` and edge `_` as emphasis, a backtick as code. Underscores inside a
 * word (`channel_id`) and lone brackets are literal already and stay readable.
 * A backslash at the end counts too: a line break or a closing mark follows it.
 */
function escapeText(text: string): string {
	return text
		.replace(
			/\\(?=[!-/:-@[-`{-~\n]|$)|[*`]|<(?=[A-Za-z/!?])|&(?=#?\w+;)/g,
			'\\$&',
		)
		.replace(/(?<![\p{L}\p{N}_])_|_(?![\p{L}\p{N}_])/gu, '\\_')
		.replace(/\](?=[([:])/g, '\\]');
}

/** Escapes a line start that would turn a paragraph into a heading, list or quote. */
function escapeLineStarts(text: string): string {
	return text
		.replace(
			/^(\s*)(#{1,6}(?=\s|$)|[-+](?=\s|$)|>|=+$|-{3,}$|~{3,})/gm,
			'$1\\$2',
		)
		.replace(/^(\s*\d{1,9})([.)])(?=\s|$)/gm, '$1\\$2');
}

// A fence one backtick longer than any run inside the code, so a code sample
// that itself shows a fence can't close this one.
function codeFence(code: string, language = ''): string {
	const fence = '`'.repeat(Math.max(3, longestBacktickRun(code) + 1));
	return `${fence}${language}\n${code}\n${fence}`;
}

// Outermost first. A link goes outside code (a link inside code shows as raw
// markdown), and neighbouring spans that share a mark are wrapped once.
const MARK_LAYERS = ['link', 'strong', 'em', 'code'] as const;

function spansToMarkdown(
	spans: Span[],
	markDefs: MarkDef[],
	layers: readonly (typeof MARK_LAYERS)[number][] = MARK_LAYERS,
): string {
	const [layer, ...inner] = layers;
	if (!layer) {
		const text = spans.map((span) => span.text ?? '').join('');
		// Every span here shares its marks; text in a code span is literal.
		return spans[0]?.marks?.includes('code') ? text : escapeText(text);
	}

	const valueOf = (span: Span): string | undefined => {
		const marks = span.marks ?? [];
		if (layer !== 'link') return marks.includes(layer) ? layer : undefined;
		return markDefs.find(
			(def) =>
				def._type === 'link' &&
				def._key !== undefined &&
				marks.includes(def._key),
		)?.href;
	};

	const groups: { value: string | undefined; spans: Span[] }[] = [];
	for (const span of spans) {
		const value = valueOf(span);
		const last = groups.at(-1);
		if (last && last.value === value) last.spans.push(span);
		else groups.push({ value, spans: [span] });
	}

	return groups
		.map((group) => {
			const text = spansToMarkdown(group.spans, markDefs, inner);
			const { value } = group;
			if (value === undefined) return text;
			return wrap(text, (t) => {
				if (layer === 'link') return `[${t}](${value})`;
				if (layer === 'strong') return `**${t}**`;
				if (layer === 'em') return `*${t}*`;
				return codeSpan(t);
			});
		})
		.join('');
}

function tableToMarkdown([header = [], ...rows]: PortableBlock[][]): string {
	const line = (cells: string[]) => `| ${cells.join(' | ')} |`;
	const text = (cell: PortableBlock) =>
		spansToMarkdown(cell.children ?? [], cell.markDefs ?? []).replace(
			/\|/g,
			'\\|',
		);
	return [
		line(header.map(text)),
		line(header.map(() => '---')),
		...rows.map((row) => line(row.map(text))),
	].join('\n');
}

const HEADINGS: Record<string, string> = {
	h1: '#',
	h2: '##',
	h3: '###',
	h4: '####',
};

/**
 * Portable Text to markdown, for the block types a post holds.
 * `forEditing` keeps what a reader doesn't need and an editor does: image
 * addresses, a code block's file name and line breaks. blocksFromMarkdown reads
 * that back.
 */
export function portableTextToMarkdown(
	blocks: PortableBlock[],
	{ forEditing = false } = {},
): string {
	const out: string[] = [];
	let numbers: number[] = [];
	// markerWidths[i]: columns a list marker at depth i + 1 takes. A nested item
	// has to start under its parent's text to belong to it.
	let markerWidths: number[] = [];
	let inList = false;

	for (const block of blocks) {
		if (!block.listItem) {
			numbers = [];
			markerWidths = [];
			inList = false;
		}

		if (block._type === 'codeBlock') {
			if (!block.code) continue;
			if (forEditing) {
				const title = block.filename ? ` title="${block.filename}"` : '';
				out.push(codeFence(block.code, `${block.language ?? ''}${title}`));
				continue;
			}
			const title = block.filename ? `${block.filename}:\n\n` : '';
			out.push(title + codeFence(block.code, block.language ?? ''));
			continue;
		}
		if (block._type === 'image') {
			if (forEditing) {
				const quoted = block.caption?.replace(/["\\]/g, '\\$&');
				const caption = quoted ? ` "${quoted}"` : '';
				const alt =
					block.alt?.replace(/[[\]\\*_`<]|&(?=#?\w+;)/g, '\\$&') ?? '';
				out.push(`![${alt}](${block.src}${caption})`);
				continue;
			}
			const text = block.caption || block.alt;
			if (text) out.push(`[Image: ${text}]`);
			continue;
		}
		if (block._type === 'table') {
			if (block.rows?.length) out.push(tableToMarkdown(block.rows));
			continue;
		}
		if (block._type !== 'block') continue;

		// A block that is all inline code over several lines is a code sample; a
		// blank line would end the code span.
		const spans = (block.children ?? []).filter((span) => span.text?.trim());
		const literal = (block.children ?? [])
			.map((span) => span.text ?? '')
			.join('')
			.trim();
		if (
			!block.listItem &&
			literal.includes('\n') &&
			spans.every((span) => span.marks?.join() === 'code')
		) {
			out.push(codeFence(literal));
			continue;
		}

		const line = spansToMarkdown(
			block.children ?? [],
			block.markDefs ?? [],
		).trim();
		if (!line) continue;
		// A backslash at the end of a line keeps the break; a plain one is a space.
		// "[ ]" at the start of a list item would read as a checkbox.
		const text = forEditing
			? line
					.split('\n')
					.join('\\\n')
					.replace(/^\[(?=[ xX]\](?!\())/, '\\[')
			: line;

		if (block.listItem) {
			const depth = Math.max(1, block.level ?? 1);
			numbers = numbers.slice(0, depth);
			markerWidths = markerWidths.slice(0, depth - 1);
			const indent = ' '.repeat(
				markerWidths.reduce((sum, width) => sum + (width ?? 0), 0),
			);
			let bullet = '-';
			if (block.listItem === 'number') {
				numbers[depth - 1] = (numbers[depth - 1] ?? 0) + 1;
				bullet = `${numbers[depth - 1]}.`;
			}
			markerWidths[depth - 1] = bullet.length + 1;
			// Consecutive list items stay in one list: no blank line between them.
			const item = `${indent}${bullet} ${forEditing ? escapeLineStarts(text) : text}`;
			if (inList) out[out.length - 1] += `\n${item}`;
			else out.push(item);
			inList = true;
			continue;
		}

		const heading = HEADINGS[block.style ?? ''];
		// A soft line break would end a heading early or drop out of a quote.
		if (heading) out.push(`${heading} ${line.replace(/\s*\n\s*/g, ' ')}`);
		else if (block.style === 'blockquote')
			out.push(`> ${escapeLineStarts(text).replace(/\n/g, '\n> ')}`);
		else out.push(escapeLineStarts(text));
	}

	return out.join('\n\n');
}

function day(iso: string): string {
	return iso.slice(0, 10);
}

export function postToMarkdown(post: LlmsFullPost): string {
	const url = `${SITE}/blog/${post.slug}`;
	const published = day(post.publishedAt);
	const updated = day(postLastModified(post));
	const dates =
		updated !== published
			? `Published ${published}, updated ${updated}.`
			: `Published ${published}.`;

	const parts = [
		`# ${post.title}`,
		`Source: ${url}\n${dates}`,
		post.description,
		portableTextToMarkdown(post.body),
	];
	return parts.filter((part) => part.trim()).join('\n\n');
}

/** Drop the YAML front matter the /index.md copy of the homepage starts with. */
function stripFrontMatter(markdown: string): string {
	return markdown.replace(/^---\n[\s\S]*?\n---\n+/, '');
}

export function buildLlmsFull(
	homeMarkdown: string,
	posts: LlmsFullPost[],
	maxBytes = MAX_BYTES,
): string {
	const header = [
		'# Corsair: full text of corsair.dev',
		'',
		'> The corsair.dev homepage and the blog as markdown, newest post first; past 1.5 MB, older posts are listed as links. The short index is https://corsair.dev/llms.txt; the documentation has its own full text at https://docs.corsair.dev/llms-full.txt.',
		'',
	].join('\n');

	const sections = [
		`Source: ${SITE}/\n\n${stripFrontMatter(homeMarkdown).trim()}`,
	];
	const encoder = new TextEncoder();
	const bytesOf = (text: string) => encoder.encode(text).length;
	const SEPARATOR = '\n\n---\n\n';
	const linkLine = (post: LlmsFullPost) =>
		`- [${post.title}](${SITE}/blog/${post.slug}): ${post.description}`;
	const MORE_HEADING = '# More posts\n';

	// laterLinks[i]: bytes of the link list if posts i.. end up as links.
	const laterLinks = new Array<number>(posts.length + 1).fill(0);
	for (let i = posts.length - 1; i >= 0; i--) {
		laterLinks[i] = laterLinks[i + 1] + bytesOf(linkLine(posts[i])) + 1;
	}
	const linkListBytes = (from: number) =>
		from < posts.length
			? bytesOf(SEPARATOR + MORE_HEADING) + laterLinks[from]
			: 0;

	let size = bytesOf(`${header}\n${sections[0]}\n`);
	// The homepage and one link per post are never cut.
	const minimum = size + linkListBytes(0);
	if (minimum > maxBytes) {
		throw new Error(
			`llms-full.txt: the homepage and post links need ${minimum} bytes, over the ${maxBytes} limit`,
		);
	}
	let inlined = 0;
	for (const post of posts) {
		const section = SEPARATOR + postToMarkdown(post);
		// Inline this post only if it and the links for every later post still fit.
		if (size + bytesOf(section) + linkListBytes(inlined + 1) > maxBytes) break;
		sections.push(section.slice(SEPARATOR.length));
		size += bytesOf(section);
		inlined++;
	}

	const linkedOnly = posts.slice(inlined);
	if (linkedOnly.length > 0) {
		sections.push([MORE_HEADING, ...linkedOnly.map(linkLine)].join('\n'));
	}

	return `${header}\n${sections.join('\n\n---\n\n')}\n`;
}
