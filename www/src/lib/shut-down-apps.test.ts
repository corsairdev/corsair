import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { describe, it } from 'node:test';
import { fileURLToPath } from 'node:url';

import { shutDownApp } from './shut-down-apps';

describe('shutDownApp', () => {
	for (const [id, shutDownOn] of [
		['twitterapiio', '2026-12-19'],
		['promptlayer', '2026-12-20'],
	] as const) {
		it(`names ${id} without "(deprecated)" and fits search results`, () => {
			const app = shutDownApp(id);
			assert.ok(app);
			assert.ok(!JSON.stringify(app).includes('(deprecated)'));
			assert.ok(app.metaTitle.length <= 50, app.metaTitle);
			assert.ok(app.metaDescription.length <= 160, app.metaDescription);
		});

		it(`has the shutdown date of ${id} in its plugin-docs.yaml`, () => {
			const docs = readFileSync(
				fileURLToPath(
					new URL(`../../../packages/${id}/plugin-docs.yaml`, import.meta.url),
				),
				'utf8',
			);
			assert.ok(docs.includes(`\nshutDownOn: '${shutDownOn}'\n`));
		});
	}

	it('tells PromptLayer readers to revoke their keys first', () => {
		assert.match(
			shutDownApp('promptlayer')?.lede ?? '',
			/^Revoke every AI key/,
		);
	});

	it('is null for a working app', () => {
		assert.equal(shutDownApp('twittrapi'), null);
		assert.equal(shutDownApp('constructor'), null);
	});
});
