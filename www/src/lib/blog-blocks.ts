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

export type BlogBlock = PortableTextBlock | CodeBlock | ImageBlock;
