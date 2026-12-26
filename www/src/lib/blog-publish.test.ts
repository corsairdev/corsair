import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

import type { blogPost } from '@/db/blog-schema';
import { draftJson, draftOf, postFromVersion } from './blog-draft';
import { readPost, toFile } from './blog-file';
import {
	ImagesMissing,
	imageName,
	imageNamesOf,
	isSaved,
	mayPreview,
	mayPublish,
	parsePostInput,
	previewPath,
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

/** `post` as the database holds it. */
function row(
	change: Partial<typeof blogPost.$inferSelect> = {},
): typeof blogPost.$inferSelect {
	const { slug, title, description } = post;
	return {
		slug,
		title,
		description,
		author: 'Corsair Team',
		body: parsePostInput(post).body,
		status: 'published',
		publishedAt: new Date('2026-12-01T10:00:00Z'),
		updatedAt: new Date('2026-12-02T10:00:00Z'),
		metaTitle: null,
		metaDescription: null,
		keywords: ['oura mcp'],
		faqs: [],
		coverImage: null,
		coverAlt: null,
		shareImage: null,
		draft: null,
		...change,
	};
}

/** A live post with a draft next to it, as the database gives it back. */
function withDraft(change: Partial<typeof blogPost.$inferSelect> = {}) {
	const draft = draftJson(
		row({ title: 'Oura MCP, better', status: 'draft', ...change }),
	);
	return row({ draft: JSON.parse(JSON.stringify(draft)) });
}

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

describe('mayPreview', () => {
	const ask = (path: string) =>
		Object.fromEntries(new URL(path, 'https://corsair.dev').searchParams);

	it('takes a link for the post it was made for, for an hour', (t) => {
		t.mock.timers.enable({ apis: ['Date'], now: 1_000 });
		const link = ask(previewPath('oura-mcp', 'right'));
		assert.equal(mayPreview('oura-mcp', link, 'right'), true);
		assert.equal(mayPreview('other-post', link, 'right'), false);
		assert.equal(mayPreview('oura-mcp', link, 'wrong'), false);
		assert.equal(mayPreview('oura-mcp', link, ''), false);
		assert.equal(
			mayPreview('oura-mcp', { ...link, until: '9999999999999' }, 'right'),
			false,
		);
		t.mock.timers.tick(60 * 60_000);
		assert.equal(mayPreview('oura-mcp', link, 'right'), false);
	});

	it('refuses a visit without a link', () => {
		assert.equal(mayPreview('oura-mcp', {}, 'right'), false);
		const { until, key } = ask(previewPath('oura-mcp', 'right'));
		assert.equal(
			mayPreview('oura-mcp', { until, key: [key, key] }, 'right'),
			false,
		);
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

	it('reads the date readers see as "Updated", never one still to come', () => {
		const named = (updatedAt?: string | null) =>
			parsePostInput({ ...post, updatedAt }).updatedAt;
		assert.deepEqual(named('2026-12-10'), new Date('2026-12-10'));
		assert.equal(named(null), null);
		assert.equal(named(), undefined);
		assert.throws(() => named('2999-01-01'), /future/);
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
	const stored = row();
	const draft = row({ status: 'draft' });
	const edit = { ...stored, version: versionOf(stored) };

	it('never puts a new post over one that exists', () => {
		assert.match(refusal('publish', edit, stored) ?? '', /already exists/);
		assert.match(refusal('publish', edit, draft) ?? '', /already exists/);
		assert.equal(refusal('publish', edit, undefined), null);
	});

	it('updates only the post that was pulled', () => {
		assert.equal(refusal('update', edit, stored), null);
		const other = row({ slug: 'splitwise-mcp' });
		assert.match(
			refusal('update', { ...edit, slug: other.slug }, other) ?? '',
			/edit of "oura-mcp"/,
		);
		assert.match(refusal('update', edit, undefined) ?? '', /no post/);
		assert.match(
			refusal('update', { ...edit, version: undefined }, stored) ?? '',
			/Get "oura-mcp" first/,
		);
	});

	it('refuses an edit of a post that changed since, or got a draft', () => {
		// The "Updated" date stays the same through a small fix.
		const newer = row({ title: 'Oura MCP, fixed' });
		assert.match(refusal('update', edit, newer) ?? '', /changed after/);
		assert.match(refusal('update', edit, withDraft()) ?? '', /changed after/);
		const other = withDraft({ title: 'Oura MCP, other' });
		const ofDraft = { ...stored, version: versionOf(withDraft()) };
		assert.equal(refusal('update', ofDraft, withDraft()), null);
		assert.match(refusal('update', ofDraft, other) ?? '', /changed after/);
	});
});

describe('draftOf', () => {
	it('gives the draft of a live post as a post, dates as dates', () => {
		assert.equal(draftOf(row()), null);
		assert.deepEqual(
			draftOf(withDraft()),
			row({ title: 'Oura MCP, better', status: 'draft' }),
		);
	});

	it('is what an editor gets, under the version of post and draft', () => {
		const stored = withDraft();
		const { title, status, version } = toPostInput(stored);
		assert.deepEqual([title, status], ['Oura MCP, better', 'draft']);
		assert.equal(version, versionOf(stored));
		assert.notEqual(version, versionOf(row()));
	});
});

describe('readPost', () => {
	const file = `---
slug: oura-mcp
title: Oura MCP
description: Connect Oura to Claude.
updatedAt: 2026-12-02T10:00:00.000Z
coverImage: ./cover.png
---

Hello.

![Setup](./setup.png)
`;
	const images = {
		'./cover.png': '/blog-images/cover.png',
		'./setup.png': '/blog-images/setup.png',
	};
	const sent = { file, name: 'oura-mcp', images, status: 'draft' };

	it('takes a file, and the status it is sent with', () => {
		const read = readPost(sent);
		assert.equal(read.status, 'draft');
		assert.equal(read.updatedAt?.toISOString(), '2026-12-02T10:00:00.000Z');
		assert.deepEqual(imageNamesOf(read), ['cover.png', 'setup.png']);
		const live = readPost({ ...sent, status: 'published', newDate: true });
		assert.deepEqual([live.status, live.updatedAt], ['published', null]);
	});

	it('names every picture that is still to be uploaded', () => {
		assert.throws(
			() => readPost({ ...sent, images: {} }),
			(error) => {
				assert.ok(error instanceof ImagesMissing);
				assert.deepEqual(error.images, ['./cover.png', './setup.png']);
				return true;
			},
		);
	});

	it('takes the title from the text and the address from the file name', () => {
		const short = '---\ndescription: Short.\n---\n# Oura MCP\n\nHello.\n';
		const read = readPost({ ...sent, file: short, name: 'oura-guide' });
		assert.deepEqual([read.slug, read.title], ['oura-guide', 'Oura MCP']);
		assert.equal(read.body.length, 1);
	});

	it('says what is wrong with the top of a file, and runs nothing in it', () => {
		const top = (text: string) => () => readPost({ ...sent, file: text });
		assert.throws(top('Hello.'), /two --- lines/);
		assert.throws(top('---js\n{}\n---\nHello.'), /two --- lines/);
		assert.throws(top('---\ntitle: "a\n---\nHello.'), /can't be read/);
		assert.throws(top('---\nmetatitle: x\n---\nHello.'), /metatitle/);
		assert.throws(top('---\njust words\n---\nHello.'), /description/);
	});

	it('gives back the file a post was made from', () => {
		const stored = row({
			title: 'Oura: "MCP" #1',
			faqs: [{ question: 'Free?', answer: 'Yes: free.' }],
		});
		const text = toFile(toPostInput(stored));
		assert.doesNotMatch(text, /status:/);
		const { version, ...read } = readPost({
			...sent,
			file: text,
			status: 'published',
		});
		assert.equal(version, versionOf(stored));
		assert.equal(
			isSaved({ ...stored, ...read } as typeof stored, stored),
			true,
		);
	});
});

describe('isSaved', () => {
	const next = row({ updatedAt: new Date('2026-12-02T10:00:00Z') });
	const stored = {
		...next,
		// What a database gives back after JSON.
		body: JSON.parse(JSON.stringify(next.body)),
		updatedAt: new Date('2026-12-02T09:59:00Z'),
	};

	it('knows a save that was sent twice, whatever its time', () => {
		assert.equal(isSaved(next, stored), true);
		assert.equal(isSaved({ ...next, title: 'Other' }, stored), false);
		assert.equal(isSaved({ ...next, status: 'draft' }, stored), false);
		assert.equal(isSaved({ ...next, body: [] }, stored), false);
	});

	it('saves a post whose only change is the date it names', () => {
		assert.equal(isSaved(next, stored, next.updatedAt), false);
		assert.equal(isSaved(next, stored, stored.updatedAt), true);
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
		const stored = row({ faqs: [{ question: 'Free?', answer: 'Yes.' }] });
		assert.deepEqual(toPostInput(stored), {
			...post,
			version: versionOf(stored),
			author: 'Corsair Team',
			status: 'published',
			publishedAt: '2026-12-01T10:00:00.000Z',
			updatedAt: '2026-12-02T10:00:00.000Z',
			keywords: ['oura mcp'],
			faqs: [{ question: 'Free?', answer: 'Yes.' }],
		});
	});
});

describe('postFromVersion', () => {
	it('reads the draft of a live post, which the trigger keeps as it is', () => {
		const { draft } = withDraft();
		assert.equal(draft?.live, true);
		assert.equal(draft?.meta_title, null);
		assert.deepEqual(postFromVersion(draft), draftOf(withDraft()));
	});

	it('reads the JSON the trigger keeps as the row it was made from', () => {
		const stored = row({ metaTitle: 'Oura MCP for Claude' });
		// What to_jsonb() writes for that row.
		const kept = {
			slug: stored.slug,
			title: stored.title,
			description: stored.description,
			author: stored.author,
			body: stored.body,
			status: stored.status,
			published_at: '2026-12-01T10:00:00+00:00',
			updated_at: '2026-12-02T10:00:00+00:00',
			meta_title: 'Oura MCP for Claude',
			meta_description: null,
			keywords: stored.keywords,
			faqs: [],
			cover_image: null,
			cover_alt: null,
			share_image: null,
		};
		assert.deepEqual(postFromVersion(kept), stored);
	});
});
