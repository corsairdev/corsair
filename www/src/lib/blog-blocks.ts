import type { PortableTextBlock } from '@portabletext/types';

// What a post's body is made of: a list of blocks, in the open Portable Text
// format that the page renderer (@portabletext/react) reads.

export type CodeBlock = {
	_type: 'codeBlock';
	_key: string;
	code: string;
	language?: string;
	filename?: string;
};

export type ImageBlock = {
	_type: 'image';
	_key: string;
	/** A site path, /blog-images/<name>. */
	src: string;
	alt: string;
	caption?: string;
};

export type TableBlock = {
	_type: 'table';
	_key: string;
	/** Each cell is a paragraph. The first row holds the column headings. */
	rows: PortableTextBlock[][];
};

export type BlogBlock = PortableTextBlock | CodeBlock | ImageBlock | TableBlock;

/** Every image of a post, once each: the share picture first, then the body's. */
export function postImages(post: {
	shareImage?: string | null;
	coverImage?: string | null;
	body: PortableTextBlock[];
}): string[] {
	const inBody = (post.body as BlogBlock[]).map((block) =>
		block._type === 'image' ? (block as ImageBlock).src : undefined,
	);
	return [
		...new Set(
			[post.shareImage, post.coverImage, ...inBody].flatMap((src) => src || []),
		),
	];
}
