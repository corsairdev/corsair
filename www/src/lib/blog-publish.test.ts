import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

import {
	imageName,
	imageNamesOf,
	mayPublish,
	parsePostInput,
	refusal,
	toPostInput,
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
		assert.throws(() => parsePostInput({ ...post, markdown: ' \n' }), /empty/);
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
	const live = { status: 'published', title: 'Oura MCP' } as const;
	const draft = { status: 'draft', title: 'Oura MCP' } as const;

	it('never puts a new post over a live one', () => {
		assert.match(
			refusal('publish', post.slug, live, 'published') ?? '',
			/live/,
		);
		assert.equal(refusal('publish', post.slug, draft, 'published'), null);
		assert.equal(refusal('publish', post.slug, undefined, 'published'), null);
	});

	it('updates only a post that exists, so an edit cannot make a second page', () => {
		assert.match(
			refusal('update', 'new', undefined, 'published') ?? '',
			/no post/,
		);
		assert.equal(refusal('update', post.slug, live, 'published'), null);
	});

	it('never takes a live post down', () => {
		assert.match(refusal('update', post.slug, live, 'draft') ?? '', /down/);
		assert.equal(refusal('update', post.slug, draft, 'draft'), null);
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
			updatedAt: new Date(),
			metaTitle: null,
			metaDescription: null,
			coverImage: null,
			coverAlt: null,
			shareImage: null,
		};
		assert.deepEqual(toPostInput(stored), {
			...post,
			author: 'Corsair Team',
			status: 'published',
			publishedAt: '2026-12-01T10:00:00.000Z',
			keywords: ['oura mcp'],
			faqs: [{ question: 'Free?', answer: 'Yes.' }],
		});
	});
});
