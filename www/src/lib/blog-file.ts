import matter from 'gray-matter';
import { z } from 'zod';

import { BlogMarkdownError } from '@/lib/blog-from-markdown';
import type { toPostInput } from '@/lib/blog-publish';
import { parsePostInput } from '@/lib/blog-publish';

/** A post sent as the Markdown file it is written in. */
const fileInput = z
	.object({
		file: z.string(),
		// The file's name without ".md", the address of a post that names none.
		name: z.string(),
		// Where the pictures next to the file were stored: { "./a.png": "/blog-images/..." }
		images: z.record(z.string(), z.string()).default({}),
		status: z.enum(['draft', 'published']),
		// Readers see today as the "Updated" date, not the date in the file.
		newDate: z.boolean().default(false),
	})
	.strict();

// gray-matter runs the fields as code when a file starts with `---js`. readFile
// takes only a bare `---`, and this makes sure of it.
const engines = {
	javascript: () => {
		throw new Error('The fields must be YAML.');
	},
};

/** The fields between the two `---` lines at the top of a file, and the text below them. */
function readFile(file: string) {
	if (!/^---\r?\n[\s\S]*?\r?\n---[ \t]*(\r?\n|$)/.test(file)) {
		throw new BlogMarkdownError(
			"Start the file with the post's fields, such as description, between two --- lines.",
		);
	}
	let read: { data: unknown; content: string };
	try {
		read = matter(file, { engines });
	} catch (error) {
		throw new BlogMarkdownError(
			`The fields at the top can't be read. ${(error as Error).message}`,
		);
	}
	// Anything else than a list of fields is refused by postInput.
	const post = Object(read.data) as Record<string, unknown>;
	const text = read.content;
	const title = post.title ? null : /^\s*# (.+)\n?/.exec(text);
	return title
		? { ...post, title: title[1], markdown: text.slice(title[0].length) }
		: { ...post, markdown: text };
}

/** The checked post from a request's JSON: its fields, or the file it is in. */
export function readPost(input: unknown) {
	if (!Object.hasOwn(Object(input), 'file')) return parsePostInput(input);
	const { file, name, images, status, newDate } = fileInput.parse(input);
	return parsePostInput(
		{
			slug: name,
			...readFile(file),
			status,
			...(newDate && { updatedAt: null }),
		},
		images,
	);
}

/** A post as a file to edit. Without its status: how the file is sent back says that. */
export function toFile(post: ReturnType<typeof toPostInput>): string {
	const { markdown, status: _, ...fields } = post;
	// The type doesn't know that options go on to the YAML writer. -1: no folded lines.
	const options = { lineWidth: -1 } as Parameters<typeof matter.stringify>[2];
	return matter.stringify(`\n${markdown}\n`, fields, options);
}
