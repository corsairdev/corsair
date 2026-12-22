// Publishes a blog post from a Markdown file:
//
//   BLOG_PUBLISH_TOKEN=... pnpm blog:publish path/to/post.md
//
// The file starts with the post's fields (slug, title, description, ...; the
// list is `postInput` in src/lib/blog-publish.ts). Images are paths next to the
// file; they are uploaded first. Publishing the same slug again replaces the post.

import fs from 'node:fs';
import path from 'node:path';

import matter from 'gray-matter';
import { marked } from 'marked';

const SITE = process.env.BLOG_SITE_URL ?? 'https://corsair.dev';
const token = process.env.BLOG_PUBLISH_TOKEN;
const file = process.argv[2];

if (!token || !file) {
	console.error('Usage: BLOG_PUBLISH_TOKEN=... pnpm blog:publish <post.md>');
	process.exit(1);
}

const TYPES: Record<string, string> = {
	'.png': 'image/png',
	'.jpg': 'image/jpeg',
	'.jpeg': 'image/jpeg',
	'.webp': 'image/webp',
	'.gif': 'image/gif',
};

async function post(route: string, contentType: string, body: BodyInit) {
	const response = await fetch(new URL(route, SITE), {
		method: 'POST',
		headers: {
			Authorization: `Bearer ${token}`,
			'Content-Type': contentType,
		},
		body,
	});
	const text = await response.text();
	if (!response.ok) throw new Error(`${route}: ${response.status} ${text}`);
	return JSON.parse(text);
}

async function upload(image: string): Promise<string> {
	if (image.startsWith('/blog-images/')) return image;
	const from = path.resolve(path.dirname(file), image);
	const type = TYPES[path.extname(from).toLowerCase()] ?? '';
	const { src } = await post(
		'/api/blog/images',
		type,
		new Uint8Array(fs.readFileSync(from)),
	);
	return src;
}

async function main() {
	const { data, content } = matter(fs.readFileSync(file, 'utf8'));

	for (const field of ['shareImage', 'coverImage']) {
		if (data[field]) data[field] = await upload(data[field]);
	}

	let markdown = content;
	for (const token of marked.lexer(content)) {
		const image = token.type === 'paragraph' ? token.tokens?.[0] : undefined;
		if (image?.type !== 'image') continue;
		const src = await upload(image.href);
		// `](path` and not the bare path, which the text may also mention.
		markdown = markdown.replace(
			image.raw,
			image.raw.replace(`](${image.href}`, `](${src}`),
		);
	}

	const saved = await post(
		'/api/blog/posts',
		'application/json',
		JSON.stringify({ ...data, markdown }),
	);
	console.log(
		saved.status === 'published'
			? `Published: ${new URL(`/blog/${saved.slug}`, SITE)}`
			: `Saved as a draft: ${saved.slug}`,
	);
}

main().catch((error) => {
	console.error(error instanceof Error ? error.message : error);
	process.exit(1);
});
