import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { describe, it } from 'node:test';
import { blogMarkdownPath, blogPostMarkdown } from './blog-markdown';
import type { LlmsFullPost } from './llms-full';

const post: LlmsFullPost = {
	slug: 'mcp-vs-api',
	title: 'MCP vs API',
	description: 'How they differ.',
	publishedAt: '2026-11-01T10:00:00Z',
	body: [
		{
			_type: 'block',
			style: 'normal',
			children: [{ _type: 'span', text: 'Body text.', marks: [] }],
			markDefs: [],
		},
	],
};

describe('blogMarkdownPath', () => {
	it('puts .md after the post URL', () => {
		assert.equal(blogMarkdownPath('mcp-vs-api'), '/blog/mcp-vs-api.md');
	});
});

describe('blogPostMarkdown', () => {
	it('gives the post as in llms-full.txt, ending in a newline', () => {
		assert.equal(
			blogPostMarkdown(post),
			[
				'# MCP vs API',
				'Source: https://corsair.dev/blog/mcp-vs-api\nPublished 2026-11-01.',
				'How they differ.',
				'Body text.\n',
			].join('\n\n'),
		);
	});
});

describe('/blog/<slug>.md rewrite', () => {
	it('sends /blog/<slug>.md to the markdown route', () => {
		const config = readFileSync(
			new URL('../../next.config.ts', import.meta.url),
			'utf8',
		);
		assert.match(
			config,
			/source: '\/blog\/:slug\.md',\s*destination: '\/blog-md\/:slug'/,
		);
	});
});
