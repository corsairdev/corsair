import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

import { BlogMarkdownError, blocksFromMarkdown } from './blog-from-markdown';
import type { PortableBlock } from './llms-full';
import { portableTextToMarkdown } from './llms-full';

/** Markdown -> blocks -> Markdown, with the writer behind /blog/<slug>.md. */
function roundTrip(markdown: string) {
	return portableTextToMarkdown(
		blocksFromMarkdown(markdown) as PortableBlock[],
	);
}

describe('blocksFromMarkdown', () => {
	it('keeps everything a post page can show', () => {
		const post = [
			'Read **this `code` first**, then *that* on [the docs](https://docs.corsair.dev).',
			'## Set it up',
			'### In Codex',
			'- one\n- two\n  - inside two\n- three',
			'> A quote with a [link](/pricing).',
			'1. first\n2. second',
			'```toml\n[mcp_servers.corsair]\nurl = "x"\n```',
		].join('\n\n');
		assert.equal(roundTrip(post), post);
	});

	it('keeps characters that Markdown escapes', () => {
		const post = 'Send \\*all\\* of `<tenantId>` & more.';
		assert.equal(roundTrip(post), post);
		const [block] = blocksFromMarkdown(post) as PortableBlock[];
		assert.deepEqual(
			block?.children?.map((span) => span.text),
			['Send *all* of ', '<tenantId>', ' & more.'],
		);
	});

	it('reads a code block file name', () => {
		assert.deepEqual(
			blocksFromMarkdown('```toml title="~/.codex/config.toml"\na = 1\n```'),
			[
				{
					_type: 'codeBlock',
					_key: 'b0',
					code: 'a = 1',
					language: 'toml',
					filename: '~/.codex/config.toml',
				},
			],
		);
	});

	it('reads an image with its alt text and caption', () => {
		assert.deepEqual(
			blocksFromMarkdown('![The setup screen](/blog-images/a.png "Step 1")'),
			[
				{
					_type: 'image',
					_key: 'b0',
					src: '/blog-images/a.png',
					alt: 'The setup screen',
					caption: 'Step 1',
				},
			],
		);
	});

	it('gives every block and span its own key', () => {
		const blocks = blocksFromMarkdown('a **b** c\n\n## d\n\n- e\n- f');
		const keys = blocks.flatMap((block) => [
			block._key,
			...((block as { children?: { _key: string }[] }).children ?? []).map(
				(span) => span._key,
			),
		]);
		assert.equal(new Set(keys).size, keys.length);
	});

	it('refuses what a post page would drop or break', () => {
		for (const markdown of [
			'| a |\n|---|\n| 1 |',
			'# A second title',
			'Use <tenantId> here.',
			'Text with ![an image](/a.png) inside.',
			'![](/a.png)',
			'[bad](javascript:alert(1))',
			'- one\n\n  a second paragraph',
			'---',
		]) {
			assert.throws(
				() => blocksFromMarkdown(markdown),
				BlogMarkdownError,
				markdown,
			);
		}
	});
});
