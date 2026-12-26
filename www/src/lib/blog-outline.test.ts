import assert from 'node:assert/strict';
import { test } from 'node:test';

import type { PortableTextBlock } from '@portabletext/types';

import { blogOutline, headingId, readingMinutes } from './blog-outline';

const block = (style: string, text: string): PortableTextBlock => ({
	_type: 'block',
	_key: text,
	style,
	children: [{ _type: 'span', _key: `${text}-s`, text, marks: [] }],
	markDefs: [],
});

test('headings get readable anchors', () => {
	assert.equal(
		headingId('How Corsair issues and renews tokens'),
		'how-corsair-issues-and-renews-tokens',
	);
	assert.equal(
		headingId('MCP vs. API: what’s different?'),
		'mcp-vs-api-what-s-different',
	);
	assert.equal(headingId('!!!'), 'section');
});

test('the outline lists H2s only, in order', () => {
	const body = [
		block('normal', 'Intro'),
		block('h2', 'First part'),
		block('h3', 'Detail'),
		block('h2', 'Second part'),
	];
	assert.deepEqual(
		blogOutline(body).map(({ id, label }) => ({ id, label })),
		[
			{ id: 'first-part', label: 'First part' },
			{ id: 'second-part', label: 'Second part' },
		],
	);
});

test('repeated and reserved headings get ids of their own', () => {
	const body = [
		block('h2', 'Example'),
		block('h2', 'Example'),
		block('h2', 'More'),
		block('h2', 'Article outline'),
	];
	assert.deepEqual(
		blogOutline(body).map((item) => item.id),
		['example', 'example-2', 'more-2', 'article-outline-2'],
	);
});

test('reading time counts words in text blocks', () => {
	const words = Array.from({ length: 460 }, () => 'word').join(' ');
	assert.equal(readingMinutes([block('normal', words)]), 2);
	assert.equal(readingMinutes([]), 1);
});
