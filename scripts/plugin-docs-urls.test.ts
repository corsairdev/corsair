import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { describe, it } from 'node:test';
import { PLUGIN_DOCS_URLS, resolvePluginDocsUrl } from './plugin-docs-urls.ts';

const packagesDir = path.join(import.meta.dirname, '..', 'packages');

describe('PLUGIN_DOCS_URLS', () => {
	it('names only plugin packages, each with an https URL', () => {
		for (const [id, url] of Object.entries(PLUGIN_DOCS_URLS)) {
			assert.ok(
				fs.existsSync(path.join(packagesDir, id, 'package.json')),
				`${id} is not a package`,
			);
			assert.equal(new URL(url).protocol, 'https:', id);
		}
	});

	it('gives two plugins the same URL only when they are one product', () => {
		// The MCP variant of a plugin, or the older key-based Cloudflare plugin.
		const sameProduct = new Set([
			'cloudflare cloudflareapikey',
			'monday mondaymcp',
			'tavily tavilymcp',
		]);
		const byUrl = new Map<string, string[]>();
		for (const [id, url] of Object.entries(PLUGIN_DOCS_URLS)) {
			byUrl.set(url, [...(byUrl.get(url) ?? []), id]);
		}
		for (const ids of byUrl.values()) {
			if (ids.length > 1) {
				assert.ok(sameProduct.has(ids.sort().join(' ')), ids.join(', '));
			}
		}
	});

	it('links no sign-in pages', () => {
		for (const [id, url] of Object.entries(PLUGIN_DOCS_URLS)) {
			assert.doesNotMatch(url, /\/(login|signin|sign-in)\b/i, id);
		}
	});
});

describe('resolvePluginDocsUrl', () => {
	it("prefers the plugin's own docsUrl", () => {
		assert.equal(
			resolvePluginDocsUrl('slack', ' https://example.com/docs '),
			'https://example.com/docs',
		);
	});

	it('falls back to the list, then to nothing', () => {
		assert.equal(resolvePluginDocsUrl('slack'), PLUGIN_DOCS_URLS.slack);
		assert.equal(resolvePluginDocsUrl('slack', '  '), PLUGIN_DOCS_URLS.slack);
		assert.equal(resolvePluginDocsUrl('not-a-plugin'), undefined);
		assert.equal(resolvePluginDocsUrl('constructor'), undefined);
	});
});
