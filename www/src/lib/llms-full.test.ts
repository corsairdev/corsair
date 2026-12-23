import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { describe, it } from 'node:test';
import type { LlmsFullPost } from './llms-full';
import {
	buildLlmsFull,
	portableTextToMarkdown,
	postToMarkdown,
} from './llms-full';

const block = (text: string, extra: Record<string, unknown> = {}) => ({
	_type: 'block',
	style: 'normal',
	children: [{ _type: 'span', text, marks: [] }],
	markDefs: [],
	...extra,
});

describe('portableTextToMarkdown', () => {
	it('writes headings, paragraphs, quotes and marks', () => {
		const md = portableTextToMarkdown([
			block('Setup', { style: 'h2' }),
			{
				_type: 'block',
				style: 'normal',
				markDefs: [
					{ _key: 'l1', _type: 'link', href: 'https://docs.corsair.dev' },
				],
				children: [
					{ text: 'Read ' },
					{ text: 'the docs', marks: ['l1'] },
					{ text: ', run ' },
					{ text: 'pnpm i', marks: ['code'] },
					{ text: ' and ' },
					{ text: 'stop', marks: ['strong'] },
					{ text: '.' },
				],
			},
			block('A quote', { style: 'blockquote' }),
		]);
		assert.equal(
			md,
			'## Setup\n\nRead [the docs](https://docs.corsair.dev), run `pnpm i` and **stop**.\n\n> A quote',
		);
	});

	it('keeps list items together and numbers them per list', () => {
		const md = portableTextToMarkdown([
			block('one', { listItem: 'number', level: 1 }),
			block('two', { listItem: 'number', level: 1 }),
			block('nested', { listItem: 'bullet', level: 2 }),
			block('three', { listItem: 'number', level: 1 }),
			block('Between'),
			block('again', { listItem: 'number', level: 1 }),
		]);
		assert.equal(
			md,
			'1. one\n2. two\n   - nested\n3. three\n\nBetween\n\n1. again',
		);
	});

	it('indents a nested item to the text of its parent', () => {
		const md = portableTextToMarkdown([
			...Array.from({ length: 10 }, (_, i) =>
				block(`item ${i + 1}`, { listItem: 'number', level: 1 }),
			),
			block('under ten', { listItem: 'bullet', level: 2 }),
			block('deeper', { listItem: 'bullet', level: 3 }),
		]);
		assert.ok(md.endsWith('10. item 10\n    - under ten\n      - deeper'));
	});

	it('fences a block that is all inline code over several lines', () => {
		const md = portableTextToMarkdown([
			{
				_type: 'block',
				style: 'normal',
				children: [{ text: 'HTTP/1.1 200 OK\n\n{ "id": 1 }', marks: ['code'] }],
			},
		]);
		assert.equal(md, '```\nHTTP/1.1 200 OK\n\n{ "id": 1 }\n```');
	});

	it('writes code blocks and images with their address, skips empty blocks', () => {
		const md = portableTextToMarkdown([
			{
				_type: 'codeBlock',
				language: 'bash',
				filename: 'setup.sh',
				code: 'pnpm add corsair',
			},
			{ _type: 'codeBlock', language: 'bash' },
			{ _type: 'image', alt: 'Prices [2026]', src: '/blog-images/prices.png' },
			{ _type: 'image' },
			block('   '),
		]);
		assert.equal(
			md,
			'setup.sh:\n\n```bash\npnpm add corsair\n```\n\n![Prices \\[2026\\]](https://corsair.dev/blog-images/prices.png)',
		);
	});
});

const post = (slug: string, text: string): LlmsFullPost => ({
	slug,
	title: `Post ${slug}`,
	description: `About ${slug}`,
	publishedAt: '2026-11-01T10:00:00Z',
	updatedAt: '2026-11-20T08:00:00Z',
	body: [block(text)],
});

describe('postToMarkdown', () => {
	it('gives the title, URL, dates, description and body', () => {
		assert.equal(
			postToMarkdown(post('mcp-vs-api', 'Body text.')),
			[
				'# Post mcp-vs-api',
				'Source: https://corsair.dev/blog/mcp-vs-api\nPublished 2026-11-01, updated 2026-11-20.',
				'About mcp-vs-api',
				'Body text.',
			].join('\n\n'),
		);
	});
});

describe('buildLlmsFull', () => {
	const home = '---\ntitle: Corsair\n---\n\n# One URL\n\nHome text.\n';

	it('starts with the homepage, without its front matter, then the posts', () => {
		const out = buildLlmsFull(home, [
			post('a', 'A body.'),
			post('b', 'B body.'),
		]);
		assert.match(out, /^# Corsair: full text of corsair\.dev\n/);
		assert.ok(
			out.includes('Source: https://corsair.dev/\n\n# One URL\n\nHome text.'),
		);
		assert.ok(!out.includes('title: Corsair'));
		assert.ok(out.indexOf('A body.') < out.indexOf('B body.'));
		assert.ok(!out.includes('# More posts'));
	});

	it('lists posts as links once the size limit is reached', () => {
		const big = 'x'.repeat(600);
		const out = buildLlmsFull(
			home,
			[post('a', big), post('b', big), post('c', 'small')],
			1400,
		);
		assert.ok(out.includes(big));
		assert.equal(out.split(big).length, 2, 'only the first post is inlined');
		assert.ok(
			out.includes(
				'# More posts\n\n- [Post b](https://corsair.dev/blog/b): About b\n- [Post c](https://corsair.dev/blog/c): About c',
			),
		);
	});
});

describe('fences and byte limit', () => {
	it('fences code with more backticks than the code contains', () => {
		const md = portableTextToMarkdown([
			{ _type: 'codeBlock', language: 'md', code: '```ts\nconst a = 1;\n```' },
		]);
		assert.equal(md, '````md\n```ts\nconst a = 1;\n```\n````');
	});

	it('keeps the whole file, link list included, within the byte limit', () => {
		const home = '# Home\n';
		const posts = Array.from({ length: 30 }, (_, i) =>
			post(`p${i}`, 'y'.repeat(300)),
		);
		for (const limit of [2000, 5000, 9000, 20000]) {
			const out = buildLlmsFull(home, posts, limit);
			assert.ok(
				new TextEncoder().encode(out).length <= limit,
				`over ${limit}: ${out.length}`,
			);
			assert.equal(out.split('https://corsair.dev/blog/p29').length, 2);
		}
	});
});

describe('inline marks', () => {
	const inline = (children: unknown[], markDefs: unknown[] = []) =>
		portableTextToMarkdown([
			{ _type: 'block', style: 'normal', children, markDefs } as never,
		]);

	it('keeps spaces at the edge of a mark outside it', () => {
		assert.equal(
			inline([
				{ text: 'a ' },
				{ text: '401 Unauthorized ', marks: ['strong'] },
				{ text: 'means' },
			]),
			'a **401 Unauthorized** means',
		);
	});

	it('puts a link outside code whatever order the marks come in', () => {
		const defs = [{ _key: 'l', _type: 'link', href: 'https://x.dev' }];
		for (const marks of [
			['code', 'l'],
			['l', 'code'],
		]) {
			assert.equal(
				inline([{ text: 'withTenant()', marks }], defs),
				'[`withTenant()`](https://x.dev)',
			);
		}
	});

	it('wraps neighbouring spans that share a mark once', () => {
		assert.equal(
			inline([
				{ text: 'Teams using ', marks: ['strong'] },
				{ text: 'gws', marks: ['strong', 'code'] },
				{ text: ' today', marks: ['strong'] },
				{ text: '.' },
			]),
			'**Teams using `gws` today**.',
		);
	});

	it('fences inline code that holds a backtick', () => {
		assert.equal(inline([{ text: 'a`b', marks: ['code'] }]), '`` a`b ``');
	});

	it('escapes literal text that markdown would read as syntax', () => {
		assert.equal(
			inline([{ text: 'Use <tenantId> here.' }]),
			'Use \\<tenantId> here.',
		);
		assert.equal(
			inline([{ text: 'a*b*c `x` _y_' }]),
			'a\\*b\\*c \\`x\\` \\_y\\_',
		);
		assert.equal(inline([{ text: '[a](b)' }]), '[a\\](b)');
		assert.equal(
			inline([{ text: '# not a heading\n1. not a list\n- or this' }]),
			'\\# not a heading\n1\\. not a list\n\\- or this',
		);
	});

	it('leaves code, word underscores and plain punctuation alone', () => {
		assert.equal(
			inline([{ text: '<tenantId> a*b', marks: ['code'] }]),
			'`<tenantId> a*b`',
		);
		const plain = 'Set channel_id, 5 < 6, [ ] done, and $9.99 - fine.';
		assert.equal(inline([{ text: plain }]), plain);
	});

	it('keeps code over several lines in one span when it has a link or text beside it', () => {
		const defs = [{ _key: 'l', _type: 'link', href: 'https://x.dev' }];
		assert.equal(
			inline([{ text: 'one\n\ntwo', marks: ['code', 'l'] }], defs),
			'[`one  two`](https://x.dev)',
		);
		assert.equal(
			inline([{ text: 'a\n2. b', marks: ['code'] }, { text: ' suffix' }]),
			'`a 2. b` suffix',
		);
		assert.equal(
			inline([{ text: 'a\n b', marks: ['code'] }, { text: ' suffix' }]),
			'`a  b` suffix',
		);
	});

	it('emphasizes whole words and parts of words', () => {
		assert.equal(
			inline([
				{ text: 'pre' },
				{ text: 'fix', marks: ['em'] },
				{ text: 'ed, ' },
				{ text: 'always', marks: ['em'] },
			]),
			'pre*fix*ed, *always*',
		);
	});

	it('keeps a soft line break inside a heading or quote', () => {
		assert.equal(
			portableTextToMarkdown([
				block('one\ntwo', { style: 'h2' }),
				block('one\ntwo', { style: 'blockquote' }),
			]),
			'## one two\n\n> one\n> two',
		);
	});
});

describe('dates and limits', () => {
	it('does not show an update date before the publish date', () => {
		const out = postToMarkdown({
			...post('a', 'Body.'),
			publishedAt: '2026-12-03T14:00:00Z',
			updatedAt: '2026-12-02T17:45:00Z',
		});
		assert.ok(out.includes('Published 2026-12-03.'));
		assert.ok(!out.includes('updated'));
	});

	it('refuses a limit below the homepage and the links', () => {
		assert.throws(
			() => buildLlmsFull('# Home\n', [], 100),
			/over the 100 limit/,
		);
		assert.throws(
			() => buildLlmsFull('# Home\n', [post('a', 'A body.')], 380),
			/over the 380 limit/,
		);
	});
});

describe('llms.txt', () => {
	it('links to llms-full.txt', () => {
		const llms = readFileSync(
			new URL('../../public/llms.txt', import.meta.url),
			'utf8',
		);
		assert.ok(llms.includes('https://corsair.dev/llms-full.txt'));
	});
});
