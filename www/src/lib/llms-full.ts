// corsair.dev/llms-full.txt: the homepage and every blog post as one markdown
// file, so an agent can read the whole site in a single fetch. llms.txt links
// here. AI crawlers stop reading near 2 MB, so posts past MAX_BYTES are listed
// as links instead of inlined.

import type { BlogFaq } from '@/lib/blog-seo';

const SITE = 'https://corsair.dev';
export const MAX_BYTES = 1_500_000;

type Span = { _type?: string; text?: string; marks?: string[] };
type MarkDef = { _key?: string; _type?: string; href?: string };

/** The Portable Text shapes the post schema allows (www/sanity/schemaTypes/post.ts). */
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
	alt?: string;
	caption?: string;
};

export type LlmsFullPost = {
	slug: string;
	title: string;
	description: string;
	publishedAt: string;
	updatedAt?: string;
	body: PortableBlock[];
	faqs: BlogFaq[];
};

function spanText(span: Span, markDefs: MarkDef[]): string {
	let text = span.text ?? '';
	if (!text.trim()) return text;
	for (const mark of span.marks ?? []) {
		if (mark === 'code') text = `\`${text}\``;
		else if (mark === 'strong') text = `**${text}**`;
		else if (mark === 'em') text = `_${text}_`;
		else {
			const def = markDefs.find((d) => d._key === mark);
			if (def?._type === 'link' && def.href) text = `[${text}](${def.href})`;
		}
	}
	return text;
}

const HEADINGS: Record<string, string> = {
	h1: '#',
	h2: '##',
	h3: '###',
	h4: '####',
};

/** Portable Text to markdown, for the block types the post schema allows. */
export function portableTextToMarkdown(blocks: PortableBlock[]): string {
	const out: string[] = [];
	let numbers: number[] = [];
	let inList = false;

	for (const block of blocks) {
		if (!block.listItem) {
			numbers = [];
			inList = false;
		}

		if (block._type === 'codeBlock') {
			if (!block.code) continue;
			const title = block.filename ? `${block.filename}:\n\n` : '';
			// A fence one backtick longer than any run inside the code, so a code
			// sample that itself shows a fence can't close this one.
			const longestRun = Math.max(
				0,
				...(block.code.match(/`+/g) ?? []).map((run) => run.length),
			);
			const fence = '`'.repeat(Math.max(3, longestRun + 1));
			out.push(
				`${title}${fence}${block.language ?? ''}\n${block.code}\n${fence}`,
			);
			continue;
		}
		if (block._type === 'image') {
			const text = block.caption || block.alt;
			if (text) out.push(`[Image: ${text}]`);
			continue;
		}
		if (block._type !== 'block') continue;

		const text = (block.children ?? [])
			.map((span) => spanText(span, block.markDefs ?? []))
			.join('')
			.trim();
		if (!text) continue;

		if (block.listItem) {
			const depth = Math.max(1, block.level ?? 1);
			const indent = '  '.repeat(depth - 1);
			numbers = numbers.slice(0, depth);
			let bullet = '-';
			if (block.listItem === 'number') {
				numbers[depth - 1] = (numbers[depth - 1] ?? 0) + 1;
				bullet = `${numbers[depth - 1]}.`;
			}
			// Consecutive list items stay in one list: no blank line between them.
			const line = `${indent}${bullet} ${text}`;
			if (inList) out[out.length - 1] += `\n${line}`;
			else out.push(line);
			inList = true;
			continue;
		}

		const heading = HEADINGS[block.style ?? ''];
		if (heading) out.push(`${heading} ${text}`);
		else if (block.style === 'blockquote') out.push(`> ${text}`);
		else out.push(text);
	}

	return out.join('\n\n');
}

function day(iso: string | undefined): string | undefined {
	return iso ? iso.slice(0, 10) : undefined;
}

export function postToMarkdown(post: LlmsFullPost): string {
	const url = `${SITE}/blog/${post.slug}`;
	const published = day(post.publishedAt);
	const updated = day(post.updatedAt);
	const dates =
		updated && updated !== published
			? `Published ${published}, updated ${updated}.`
			: `Published ${published}.`;

	const parts = [
		`# ${post.title}`,
		`Source: ${url}\n${dates}`,
		post.description,
		portableTextToMarkdown(post.body),
	];
	if (post.faqs.length > 0) {
		parts.push(
			'## FAQ',
			...post.faqs.map((faq) => `### ${faq.question}\n\n${faq.answer}`),
		);
	}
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
