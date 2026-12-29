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
		date: i < 60 ? '2026-12-01' : '2026-11-30',
	}));
	const html = renderToStaticMarkup(React.createElement(Posts, { posts }));
	const links = [...html.matchAll(/href="\/blog\/([^"]+)"/g)];
	assert.deepEqual(
		links.map(([, slug]) => slug),
		posts.map(({ slug }) => slug),
	);
	assert.match(html, /Show all 150/);
	assert.match(html, /<h3>December 2026<\/h3>[\s\S]*<h3>November 2026<\/h3>/);
});
