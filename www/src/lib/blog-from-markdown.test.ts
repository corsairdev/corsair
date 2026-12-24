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

	it('gives back a stored post that was pulled to edit', () => {
		const stored: PortableBlock[] = blocksFromMarkdown(
			[
				'One line\\\nand a break, see https://corsair.dev/pricing there.',
				'- \\[ ] not a checkbox\n- [X](/integrations/twitter): an app',
				'```toml title="~/.codex/config.toml"\na = 1\n```',
				'![A "quoted" \\[alt\\] C:\\\\tmp \\*x\\*](/blog-images/a.png "Say \\"hi\\"")',
				'- \\# not a heading\\\n\\- not an item, \\&lt; and `&lt;` as typed',
			].join('\n\n'),
		) as PortableBlock[];
		assert.equal(stored[0]?.children?.length, 1);
		assert.equal(stored[1]?.children?.[0]?.text, '[ ] not a checkbox');
		assert.equal(stored[4]?.alt, 'A "quoted" [alt] C:\\tmp *x*');
		assert.equal(
			stored[5]?.children?.map((span) => span.text).join(''),
			'# not a heading\n- not an item, &lt; and &lt; as typed',
		);
		assert.deepEqual(
			blocksFromMarkdown(portableTextToMarkdown(stored, { forEditing: true })),
			stored,
		);
	});

	it('gives back a backslash at the end of a line or a mark', () => {
		for (const text of ['C:\\dir\\', 'one \\\ntwo', 'two \\\\\nof them'])
			for (const marks of [[], ['strong']]) {
				const span = { _key: 'b0s0', _type: 'span', marks, text };
				const pulled = portableTextToMarkdown(
					[{ _type: 'block', children: [span] }],
					{ forEditing: true },
				);
				const [block] = blocksFromMarkdown(pulled) as PortableBlock[];
				assert.deepEqual(block?.children, [span]);
			}
	});

	it('gives back a bare address without added backslashes', () => {
		const text = 'See https://x.com/_corsair and https://x.com/a_*b*_ there.';
		const span = { _key: 'b0s0', _type: 'span', marks: [], text };
		const pulled = portableTextToMarkdown(
			[{ _type: 'block', children: [span] }],
			{ forEditing: true },
		);
		const [block] = blocksFromMarkdown(pulled) as PortableBlock[];
		assert.deepEqual(block?.children, [span]);
	});

	it('refuses a line break in a heading, which could not be edited later', () => {
		assert.throws(() => blocksFromMarkdown('one  \ntwo\n---'), /line break/);
		const [heading] = blocksFromMarkdown('one\ntwo\n---') as PortableBlock[];
		assert.equal(heading?.children?.[0]?.text, 'one two');
		assert.equal(
			portableTextToMarkdown(
				[
					{
						_type: 'block',
						style: 'h2',
						children: [{ _type: 'span', text: 'one\ntwo' }],
					},
				],
				{ forEditing: true },
			),
			'## one two',
		);
	});

	it('reads links whose addresses are listed apart', () => {
		const post = [
			'See [Docs][docs].',
			'- In a list: [hub]\n\n  [hub]: https://hub.corsair.dev',
			'> In a quote: [Docs][docs]\n>\n> [other]: https://corsair.dev',
			'[docs]: https://docs.corsair.dev',
		].join('\n\n');
		assert.equal(
			roundTrip(post),
			[
				'See [Docs](https://docs.corsair.dev).',
				'- In a list: [hub](https://hub.corsair.dev)',
				'> In a quote: [Docs](https://docs.corsair.dev)',
			].join('\n\n'),
		);
	});

	it('joins a line that only wraps in the file', () => {
		const [block] = blocksFromMarkdown('one\ntwo') as PortableBlock[];
		assert.equal(block?.children?.[0]?.text, 'one two');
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

	it('refuses a table row with more cells than there are headings', () => {
		const table = (row: string) => `| a | b |\n| --- | --- |\n${row}`;
		for (const row of ['| 1 | 2 | 3 |', '1 | 2 | 3', '| `x | y` | 2 |']) {
			assert.throws(() => blocksFromMarkdown(table(row)), /more cells/, row);
		}
		for (const row of ['| 1 | 2 |', '1 | 2', '| 1 |', '| `x \\| y` | 2 |']) {
			assert.equal(blocksFromMarkdown(table(row)).length, 1, row);
		}
	});

	it('keeps a table, with links, code, bold and a "|" in its cells', () => {
		const table = [
			'| | Default | **One** tool |',
			'| --- | --- | --- |',
			'| [Slack](/integrations/slack) | `a \\| b` | 1 \\| 2 |',
			'| R&D, C:\\\\\\| | | \\*all\\* |',
		].join('\n');
		const post = `Before\n\n${table}\n\nAfter`;
		const blocks = blocksFromMarkdown(post) as PortableBlock[];
		const pulled = portableTextToMarkdown(blocks, { forEditing: true });
		assert.deepEqual(blocksFromMarkdown(pulled), blocks);
		assert.equal(pulled, roundTrip(post));
		assert.deepEqual(
			blocks[1]?.rows?.map((row) =>
				row.map((cell) => cell.children?.map((span) => span.text).join('')),
			),
			[
				['', 'Default', 'One tool'],
				['Slack', 'a | b', '1 | 2'],
				['R&D, C:\\|', '', '*all*'],
			],
		);
	});

	it('refuses what a post page would drop or break', () => {
		for (const markdown of [
			'| a |\n|---|\n| <br> |',
			'| a |\n|---|\n| [x](javascript:alert) |',
			'# A second title',
			'Use <tenantId> here.',
			'Text with ![an image](/a.png) inside.',
			'![](/a.png)',
			'[bad](javascript:alert(1))',
			'[elsewhere](//evil.example)',
			'[docs](/docs "Our docs")',
			'Fish &amp; chips',
			'[a](https://example.com/?a=1&amp;b=2)',
			'1. one\n\n```\ncode\n```\n\n2. two',
			'```js {1,3}\ncode\n```',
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
