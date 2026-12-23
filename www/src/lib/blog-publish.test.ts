import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

import {
	imageName,
	imageNamesOf,
	isSaved,
	mayPublish,
	parsePostInput,
	refusal,
	toPostInput,
	versionOf,
} from './blog-publish';

const post = {
	slug: 'oura-mcp',
	title: 'Oura MCP',
	description: 'Connect Oura to Claude.',
	markdown: 'Hello.\n\n![Setup](/blog-images/abc.png)',
};

function request(authorization?: string) {
	return new Request('https://corsair.dev/api/blog/posts', {
		headers: authorization ? { authorization } : {},
	});
}

describe('mayPublish', () => {
	it('takes only the right token', () => {
		assert.equal(mayPublish(request('Bearer right'), 'right'), true);
		assert.equal(mayPublish(request('Bearer wrong'), 'right'), false);
		assert.equal(mayPublish(request(), 'right'), false);
	});

	it('refuses everyone when no token is set', () => {
		assert.equal(mayPublish(request('Bearer '), ''), false);
		assert.equal(mayPublish(request('Bearer undefined'), undefined), false);
	});
});

describe('imageName', () => {
	it('names an image after its bytes, and takes only image types', () => {
		const name = imageName(Buffer.from('a'), 'image/png');
		assert.match(name ?? '', /^[0-9a-f]{40}\.png$/);
		assert.equal(imageName(Buffer.from('a'), 'image/png'), name);
		assert.notEqual(imageName(Buffer.from('b'), 'image/png'), name);
		assert.equal(imageName(Buffer.from('a'), 'image/svg+xml'), null);
	});

	it('starts with words from the file name, so image search can read it', () => {
		const name = imageName(Buffer.from('a'), 'image/png', 'X API prices_2026');
		assert.match(name ?? '', /^x-api-prices-2026-[0-9a-f]{12}\.png$/);
		assert.match(
			imageName(Buffer.from('a'), 'image/png', '../..') ?? '',
			/^[0-9a-f]{40}\.png$/,
		);
	});
});

describe('parsePostInput', () => {
	it('reads a post, published unless it says draft', () => {
		const parsed = parsePostInput(post);
		assert.equal(parsed.status, 'published');
		assert.equal(parsed.author, 'Corsair Team');
		assert.deepEqual(
			parsed.body.map((block) => block._type),
			['block', 'image'],
		);
	});

	it('keeps the indent of a first line of code', () => {
		const { body } = parsePostInput({ ...post, markdown: '\n    a = 1\n' });
		assert.equal(body[0]?._type, 'codeBlock');
	});

	it('refuses a post that would show nothing', () => {
		for (const markdown of ['', ' \n', '[docs]: https://docs.corsair.dev']) {
			assert.throws(() => parsePostInput({ ...post, markdown }), /no text/);
		}
	});

	it('reads a blank publish date as none, not as 1970', () => {
		assert.equal(
			parsePostInput({ ...post, publishedAt: null }).publishedAt,
			null,
		);
	});

	it('refuses a bad slug, a misspelled field and an image that was not uploaded', () => {
		assert.throws(() => parsePostInput({ ...post, slug: 'Oura MCP' }), /slug/);
		assert.throws(
			() => parsePostInput({ ...post, metatitle: 'x' }),
			/metatitle/,
		);
		assert.throws(
			() => parsePostInput({ ...post, markdown: '![Setup](./setup.png)' }),
			/uploaded/,
		);
	});
});

describe('refusal', () => {
	const updatedAt = new Date('2026-12-23T09:00:00.123Z');
	const live = { slug: 'oura-mcp', title: 'Oura', updatedAt } as const;
	const stored = { ...live, status: 'published' } as const;
	const draft = { ...live, status: 'draft' } as const;
	const edit = { ...stored, version: versionOf(stored) };

	it('never puts a new post over one that exists', () => {
		assert.match(refusal('publish', edit, stored) ?? '', /already exists/);
		assert.match(refusal('publish', edit, draft) ?? '', /already exists/);
		assert.equal(refusal('publish', edit, undefined), null);
	});

	it('updates only the post that was pulled', () => {
		assert.equal(refusal('update', edit, stored), null);
		// Imported posts share update times, so the time alone isn't enough.
		const other = { ...stored, slug: 'splitwise-mcp' };
		assert.match(
			refusal('update', { ...edit, slug: other.slug }, other) ?? '',
			/edit of "oura-mcp"/,
		);
		assert.match(refusal('update', edit, undefined) ?? '', /no post/);
		assert.match(
			refusal('update', { ...edit, version: undefined }, stored) ?? '',
			/Pull/,
		);
	});

	it('refuses an edit of a post that changed since it was pulled', () => {
		const newer = { ...stored, updatedAt: new Date('2026-12-23T09:05:00Z') };
		assert.match(refusal('update', edit, newer) ?? '', /changed after/);
	});

	it('never takes a live post down', () => {
		const toDraft = { ...edit, status: 'draft' } as const;
		assert.match(refusal('update', toDraft, stored) ?? '', /down/);
		assert.equal(refusal('update', toDraft, draft), null);
	});
});

describe('isSaved', () => {
	it('knows a save that was sent twice, whatever its time', () => {
		const { body, slug, title, description } = parsePostInput(post);
		const next = {
			slug,
			title,
			description,
			author: 'Corsair Team',
			body,
			status: 'published' as const,
			publishedAt: new Date('2026-12-01T10:00:00Z'),
			updatedAt: new Date('2026-12-02T10:00:00Z'),
			metaTitle: null,
			metaDescription: null,
			keywords: ['oura mcp'],
			faqs: [],
			coverImage: null,
			coverAlt: null,
			shareImage: null,
		};
		const stored = {
			...next,
			// What a database gives back after JSON.
			body: JSON.parse(JSON.stringify(body)),
			updatedAt: new Date('2026-12-02T09:59:00Z'),
		};
		assert.equal(isSaved(next, stored), true);
		assert.equal(isSaved({ ...next, title: 'Other' }, stored), false);
		assert.equal(isSaved({ ...next, status: 'draft' }, stored), false);
		assert.equal(isSaved({ ...next, body: [] }, stored), false);
	});
});

describe('imageNamesOf', () => {
	it('lists each image of a post once, share picture included', () => {
		const parsed = parsePostInput({
			...post,
			coverImage: '/blog-images/share.png',
			shareImage: '/blog-images/share.png',
		});
		assert.deepEqual(imageNamesOf(parsed), ['share.png', 'abc.png']);
	});
});

describe('toPostInput', () => {
	it('gives back what the post was published from', () => {
		const { publishedAt, ...parsed } = parsePostInput({
			...post,
			publishedAt: '2026-12-01T10:00:00.000Z',
			keywords: ['oura mcp'],
			faqs: [{ question: 'Free?', answer: 'Yes.' }],
		});
		const stored = {
			...parsed,
			publishedAt: publishedAt ?? null,
			updatedAt: new Date('2026-12-02T10:00:00.000Z'),
			metaTitle: null,
			metaDescription: null,
			coverImage: null,
			coverAlt: null,
			shareImage: null,
		};
		assert.deepEqual(toPostInput(stored), {
			...post,
			version: 'oura-mcp@2026-12-02T10:00:00.000Z',
			author: 'Corsair Team',
			status: 'published',
			publishedAt: '2026-12-01T10:00:00.000Z',
			keywords: ['oura mcp'],
			faqs: [{ question: 'Free?', answer: 'Yes.' }],
		});
	});
});
