import type { PortableTextBlock } from '@portabletext/types';

/** The plain text of a Portable Text block (its spans joined). */
export function blockText(block: PortableTextBlock): string {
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

/** The post's H2s, in order, for "On this page". */
export function blogOutline(
	body: PortableTextBlock[],
): { id: string; label: string }[] {
	return body
		.filter((block) => block._type === 'block' && block.style === 'h2')
		.map((block) => blockText(block))
		.filter(Boolean)
		.map((label) => ({ id: headingId(label), label }));
}

/** Minutes to read the post at about 230 words a minute, at least 1. */
export function readingMinutes(body: PortableTextBlock[]): number {
	const words = body
		.filter((block) => block._type === 'block')
		.map((block) => blockText(block).split(/\s+/).filter(Boolean).length)
		.reduce((sum, n) => sum + n, 0);
	return Math.max(1, Math.round(words / 230));
}
