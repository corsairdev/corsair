import assert from 'node:assert/strict';
import { test } from 'node:test';
import * as React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';

// The test runner turns JSX into React.createElement, Next.js does not.
Object.assign(globalThis, { React });

test('the HTML links every post, also the ones behind "Show all"', async () => {
	const { Posts } = await import('./posts');
	const posts = Array.from({ length: 150 }, (_, i) => ({
		slug: `post-${i}`,
		title: `Post ${i}`,
		line: 'What it says.',
		by: '1 December 2026 · Someone',
	}));
	const html = renderToStaticMarkup(React.createElement(Posts, { posts }));
	const links = [...html.matchAll(/href="\/blog\/([^"]+)"/g)];
	assert.deepEqual(
		links.map(([, slug]) => slug),
		posts.map(({ slug }) => slug),
	);
	assert.match(html, /Show all 150/);
});
