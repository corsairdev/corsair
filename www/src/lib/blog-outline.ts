import type { PortableTextBlock } from '@portabletext/types';

/** The plain text of a Portable Text block (its spans joined). */
export function blockText(block: PortableTextBlock): string {
	// `unknown`: Portable Text children are spans or inline objects, and only
	// spans carry string text, so each child's text is checked before use.
	const children = (block as { children?: { text?: unknown }[] }).children;
	if (!Array.isArray(children)) return '';
	return children
		.map((child) => (typeof child.text === 'string' ? child.text : ''))
		.join('');
}

/** A stable anchor for a heading: "Why tokens expire" -> "why-tokens-expire". */
export function headingId(text: string): string {
	return (
		text
			.toLowerCase()
			.normalize('NFKD')
			.replace(/[̀-ͯ]/g, '')
			.replace(/[^a-z0-9]+/g, '-')
			.replace(/^-+|-+$/g, '')
			.slice(0, 80) || 'section'
	);
}

// Ids the page around the post already uses.
const RESERVED_IDS = new Set(['more', 'article-outline']);

/**
 * The post's H2s, in order, for "On this page", each with an id no other
 * element on the page has: repeats get -2, -3.
 */
export function blogOutline(
	body: PortableTextBlock[],
): { id: string; label: string; key: string }[] {
	const used = new Set(RESERVED_IDS);
	return body
		.filter((block) => block._type === 'block' && block.style === 'h2')
		.map((block) => ({ key: block._key ?? '', label: blockText(block) }))
		.filter((item) => item.label)
		.map((item) => {
			const base = headingId(item.label);
			let id = base;
			for (let n = 2; used.has(id); n++) id = `${base}-${n}`;
			used.add(id);
			return { ...item, id };
		});
}

/** Minutes to read the post at about 230 words a minute, at least 1. */
export function readingMinutes(body: PortableTextBlock[]): number {
	const words = body
		.filter((block) => block._type === 'block')
		.map((block) => blockText(block).split(/\s+/).filter(Boolean).length)
		.reduce((sum, n) => sum + n, 0);
	return Math.max(1, Math.round(words / 230));
}
