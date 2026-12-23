import assert from 'node:assert/strict';
import { it } from 'node:test';
import { PortableText } from '@portabletext/react';
import * as React from 'react';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { blocksFromMarkdown } from '@/lib/blog-from-markdown';

// tsx compiles the components with the classic JSX runtime (the Next tsconfig
// has jsx: preserve), so React must be global before they load.
Object.assign(globalThis, { React });
const { portableTextComponents } = await import('./portable-text-components');

it('shows a table with column and row headings, and marks in its cells', () => {
	const html = renderToStaticMarkup(
		createElement(PortableText, {
			components: portableTextComponents,
			value: blocksFromMarkdown(
				[
					'| | Setup | Tools |',
					'|---|---|---|',
					'| `gh` | [Slack](/integrations/slack) | **83** |',
				].join('\n'),
			),
			onMissingComponent: (message: string) => {
				throw new Error(message);
			},
		}),
	);
	assert.match(html, /<th scope="col"><span class="sr-only">Compared on</);
	assert.match(html, /<th scope="col">Setup<\/th><th scope="col">Tools<\/th>/);
	assert.match(html, /<th scope="row"><code translate="no">gh<\/code><\/th>/);
	assert.match(html, /<td><a href="\/integrations\/slack">Slack<\/a><\/td>/);
	assert.match(html, /<td><strong>83<\/strong><\/td>/);
});
