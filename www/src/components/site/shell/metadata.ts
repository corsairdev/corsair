import type { Metadata } from 'next';
import { clampMetaDescription } from '@/lib/page-seo';
import { searchText } from './search-text';

export const origin = 'https://corsair.dev';

/** What a page lists, for search engines. */
export const itemList = (items: { name: string; path: string }[]) => ({
	'@type': 'ItemList',
	numberOfItems: items.length,
	itemListElement: items.map(({ name, path }, i) => ({
		'@type': 'ListItem',
		position: i + 1,
		name,
		url: origin + path,
	})),
});
export function meta(
	path: string,
	name: string,
	body: string,
	// The same page as plain text, for agents.
	markdown?: string,
): Metadata {
	const [title, text] = searchText[path] ?? [name, body];
	const description = clampMetaDescription(text);
	const image = {
		url: origin + '/share' + (path === '/' ? '/home' : path),
		width: 1200,
		height: 630,
		alt: title,
	};
	return {
		// The homepage title already says Corsair.
		title: path === '/' ? { absolute: title } : title,
		description,
		alternates: {
			canonical: path,
			types: markdown ? { 'text/markdown': markdown } : undefined,
		},
		openGraph: { title, description, url: origin + path, images: [image] },
		twitter: {
			card: 'summary_large_image',
			title,
			description,
			images: [image],
		},
	};
}
