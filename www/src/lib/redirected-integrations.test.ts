import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, it } from 'node:test';
import { fileURLToPath } from 'node:url';

import {
	isRedirectedIntegration,
	REDIRECTED_INTEGRATIONS,
} from './redirected-integrations';

const packagesDir = fileURLToPath(
	new URL('../../../packages', import.meta.url),
);

describe('redirected integrations', () => {
	it('points each page at a plugin that exists and is not redirected itself', () => {
		for (const [from, to] of Object.entries(REDIRECTED_INTEGRATIONS)) {
			assert.notEqual(from, to);
			assert.equal(isRedirectedIntegration(to), false, `${to} redirects too`);
			assert.ok(
				existsSync(join(packagesDir, to, 'package.json')),
				`${from} redirects to ${to}, which has no package`,
			);
		}
	});

	it('only redirects a plugin marked deprecated in its plugin-docs.yaml', () => {
		for (const from of Object.keys(REDIRECTED_INTEGRATIONS)) {
			const docs = readFileSync(
				join(packagesDir, from, 'plugin-docs.yaml'),
				'utf8',
			);
			assert.match(docs, /^deprecated: true$/m);
		}
	});

	it('leaves other ids alone', () => {
		assert.equal(isRedirectedIntegration('cloudflare'), false);
		assert.equal(isRedirectedIntegration('slack'), false);
		assert.equal(isRedirectedIntegration('constructor'), false);
	});
});
