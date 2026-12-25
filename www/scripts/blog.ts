// Writes the blog from Markdown files:
//
//   pnpm blog:publish path/to/post.md   puts a new post live
//   pnpm blog:pull <slug>               saves a post as <slug>.md, to edit
//   pnpm blog:update path/to/post.md    puts the edited post live
//
// All need BLOG_PUBLISH_TOKEN. The file starts with the post's fields (slug,
// title, description, ...; the list is `postInput` in src/lib/blog-publish.ts).
// Images are paths next to the file; publishing uploads them first. Name an
// image file in words: its web address keeps them, and image search reads them.

import fs from 'node:fs';
import path from 'node:path';

import matter from 'gray-matter';
import type { Tokens } from 'marked';
import { marked } from 'marked';

import { imageBlock } from '../src/lib/blog-from-markdown';
import { portableTextToMarkdown } from '../src/lib/llms-full';

const SITE = process.env.BLOG_SITE_URL ?? 'https://corsair.dev';
const secret = process.env.BLOG_PUBLISH_TOKEN;
const [command, target] = process.argv.slice(2);
// pnpm runs this from www/. Paths are from where the command was typed.
const here = process.env.INIT_CWD ?? process.cwd();

const TYPES: Record<string, string> = {
	'.png': 'image/png',
	'.jpg': 'image/jpeg',
	'.jpeg': 'image/jpeg',
	'.webp': 'image/webp',
	'.gif': 'image/gif',
};

async function call(
	route: string,
	send?: {
		method?: string;
		type: string;
		body: string | Uint8Array<ArrayBuffer>;
	},
) {
	const response = await fetch(new URL(route, SITE), {
		method: send ? (send.method ?? 'POST') : 'GET',
		headers: {
			Authorization: `Bearer ${secret}`,
			...(send && { 'Content-Type': send.type }),
		},
		body: send?.body,
	});
	const text = await response.text();
	if (!response.ok) {
		let message = text;
		try {
			message = JSON.parse(text).message;
		} catch {
			// Not our JSON: an error page from the host. Show it as it came.
		}
		throw new Error(`${response.status}: ${message}`);
	}
	return JSON.parse(text);
}

async function upload(image: string, folder: string): Promise<string> {
	if (image.startsWith('/blog-images/')) return image;
	const file = path.resolve(folder, image);
	const type = TYPES[path.extname(file).toLowerCase()];
	if (!type) throw new Error(`${image}: use a PNG, JPEG, WebP or GIF file`);
	const body = new Uint8Array(fs.readFileSync(file));
	// Vercel takes 4.5 MB in one request.
	if (body.length > 4_000_000) {
		throw new Error(`${image} is over 4 MB. Make it smaller first.`);
	}
	const name = encodeURIComponent(path.parse(file).name);
	return (await call(`/api/blog/images?name=${name}`, { type, body })).src;
}

// A file that starts with `---js` would otherwise run as code on this machine.
const engines = {
	javascript: () => {
		throw new Error('The fields at the top of the file must be YAML');
	},
};

async function save(target: string, method: 'POST' | 'PUT') {
	const file = path.resolve(here, target);
	const { data, content } = matter.read(file, { engines });
	const folder = path.dirname(file);

	for (const field of ['shareImage', 'coverImage']) {
		if (data[field]) data[field] = await upload(data[field], folder);
	}

	let markdown = '';
	for (const token of marked.lexer(content)) {
		const image = token.type === 'paragraph' ? token.tokens?.[0] : undefined;
		if (image?.type !== 'image') {
			markdown += token.raw;
			continue;
		}
		const block = imageBlock(image as Tokens.Image, '');
		block.src = await upload(block.src, folder);
		const uploaded = portableTextToMarkdown([block], { forEditing: true });
		// A function, so a "$" in the text isn't read as a replacement pattern.
		markdown += token.raw.replace(image.raw, () => uploaded);
	}

	const saved = await call('/api/blog/posts', {
		method,
		type: 'application/json',
		body: JSON.stringify({ ...data, markdown }),
	});
	console.log(
		saved.status === 'published'
			? `Live: ${new URL(`/blog/${saved.slug}`, SITE)}`
			: `Saved as a draft: ${saved.slug}`,
	);
	// The file now holds this version, so it can be edited and updated again.
	// Read again: it may have been edited while the post was sent.
	const { version, updatedAt } = saved;
	const now = matter.read(file, { engines });
	const sameDate =
		JSON.stringify(now.data.updatedAt) === JSON.stringify(data.updatedAt);
	fs.writeFileSync(
		file,
		matter.stringify(now, { version, ...(sameDate && { updatedAt }) }),
	);
}

async function pull(slug: string) {
	const { markdown, ...fields } = await call(
		`/api/blog/posts?slug=${encodeURIComponent(slug)}`,
	);
	const file = path.resolve(here, `${slug}.md`);
	// wx: never overwrite a file, which may hold edits.
	fs.writeFileSync(file, matter.stringify(`\n${markdown}\n`, fields), {
		flag: 'wx',
	});
	console.log(`Saved ${file}`);
}

async function main() {
	const run = {
		publish: (file: string) => save(file, 'POST'),
		update: (file: string) => save(file, 'PUT'),
		pull,
	}[command];
	if (!run || !target || !secret) {
		throw new Error(
			'Usage: BLOG_PUBLISH_TOKEN=... pnpm blog:publish <post.md> | blog:pull <slug> | blog:update <post.md>',
		);
	}
	const { protocol, hostname } = new URL(SITE);
	if (protocol !== 'https:' && hostname !== 'localhost') {
		throw new Error(`${SITE} must start with https://: it is sent the token`);
	}
	await run(target);
}

main().catch((error) => {
	console.error(error instanceof Error ? error.message : error);
	process.exit(1);
});
