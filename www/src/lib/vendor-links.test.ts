import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, it } from 'node:test';

import {
	VENDOR_LINK_OVERRIDES,
	vendorDocsLink,
	vendorLink,
} from './vendor-links';

const domains = (
	JSON.parse(
		readFileSync(
			join(
				import.meta.dirname,
				'..',
				'..',
				'..',
				'explorer',
				'data',
				'icon-manifest.json',
			),
			'utf8',
		),
	) as { domains: Record<string, string> }
).domains;

describe('vendorLink', () => {
	it('keeps the ref tag and a followed link for a partner that asked', () => {
		assert.deepEqual(vendorLink('boxd'), {
			url: 'https://boxd.sh?ref=corsair',
			label: 'boxd.sh',
			rel: 'noopener',
		});
	});

	it('links the manifest domain when there is no override', () => {
		assert.equal(Object.hasOwn(VENDOR_LINK_OVERRIDES, 'slack'), false);
		assert.deepEqual(vendorLink('slack'), {
			url: `https://${domains.slack}`,
			label: domains.slack,
			rel: 'nofollow noopener',
		});
	});

	it('uses the override over a wrong guess, with its path in the label', () => {
		assert.deepEqual(vendorLink('gemini'), {
			url: 'https://ai.google.dev',
			label: 'ai.google.dev',
			rel: 'nofollow noopener',
		});
		assert.equal(vendorLink('canvas')?.label, 'instructure.com/canvas');
	});

	it('gives no link for a null override, an unknown id or an inherited key', () => {
		assert.equal(vendorLink('geokeo'), undefined);
		assert.equal(vendorLink('not-a-plugin'), undefined);
		assert.equal(vendorLink('constructor'), undefined);
		assert.equal(vendorLink('__proto__'), undefined);
	});

	it('names only plugins in the catalog, each with an https URL', () => {
		for (const [id, url] of Object.entries(VENDOR_LINK_OVERRIDES)) {
			assert.ok(Object.hasOwn(domains, id), `${id} is not in the catalog`);
			if (url) assert.equal(new URL(url).protocol, 'https:', id);
		}
	});

	it('has a link for nearly every plugin', () => {
		const linked = Object.keys(domains).filter((id) => vendorLink(id));
		assert.ok(linked.length >= Object.keys(domains).length - 5);
	});
});

const catalogPlugins = (
	JSON.parse(
		readFileSync(
			join(
				import.meta.dirname,
				'..',
				'..',
				'..',
				'explorer',
				'data',
				'catalog.json',
			),
			'utf8',
		),
	) as { plugins: Array<{ id: string; docsUrl?: string }> }
).plugins;

describe('vendorDocsLink', () => {
	it("links the catalog's docsUrl, nofollow", () => {
		for (const plugin of catalogPlugins) {
			const docs = vendorDocsLink(plugin.id);
			if (!plugin.docsUrl) {
				assert.equal(docs, undefined, plugin.id);
				continue;
			}
			if (
				vendorLink(plugin.id)?.url.replace(/\/+$/, '') ===
				plugin.docsUrl.replace(/\/+$/, '')
			) {
				assert.equal(
					docs,
					undefined,
					`${plugin.id}: same URL as the site link`,
				);
				continue;
			}
			assert.equal(docs?.url, plugin.docsUrl, plugin.id);
			assert.equal(
				docs?.rel,
				plugin.id === 'boxd' ? 'noopener' : 'nofollow noopener',
			);
		}
	});

	it('gives no link for an unknown id or an inherited key', () => {
		assert.equal(vendorDocsLink('not-a-plugin'), undefined);
		assert.equal(vendorDocsLink('constructor'), undefined);
	});
});
