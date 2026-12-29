import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { describe, it } from 'node:test';
import { fileURLToPath } from 'node:url';

import { shutDownApp } from './shut-down-apps';

describe('shutDownApp', () => {
	it('names the closed app without "(deprecated)" and fits search results', () => {
		const app = shutDownApp('twitterapiio');
		assert.ok(app);
		assert.ok(!JSON.stringify(app).includes('(deprecated)'));
		assert.ok(app.metaTitle.length <= 50, app.metaTitle);
		assert.ok(app.metaDescription.length <= 160, app.metaDescription);
	});

	it('only covers a plugin with a shutdown date in its plugin-docs.yaml', () => {
		const docs = readFileSync(
			fileURLToPath(
				new URL(
					'../../../packages/twitterapiio/plugin-docs.yaml',
					import.meta.url,
				),
			),
			'utf8',
		);
		assert.match(docs, /^shutDownOn: '2026-12-19'$/m);
	});

	it('is null for a working app', () => {
		assert.equal(shutDownApp('twittrapi'), null);
		assert.equal(shutDownApp('constructor'), null);
	});
});
