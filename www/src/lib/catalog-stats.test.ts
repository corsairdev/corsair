import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import type { Catalog } from './catalog-stats';
import { computeCatalogStats } from './catalog-stats';

const catalog: Catalog = {
	generatedAt: '2026-12-16T00:00:00.000Z',
	corsairVersion: '0.0.1',
	categories: [{ id: 'chat', label: 'Chat and messaging' }],
	plugins: [
		{
			id: 'a',
			displayName: 'A',
			authTypes: ['api_key'],
			counts: { api: 3, webhooks: 2, db: 0 },
			category: 'chat',
		},
		{
			id: 'b',
			displayName: 'B',
			authTypes: ['api_key', 'oauth_2'],
			counts: { api: 1, webhooks: 0, db: 0 },
		},
	],
	search: [
		{ pluginId: 'a', kind: 'api', haystack: 'x.get a.api.x.get get one read' },
		{ pluginId: 'a', kind: 'api', haystack: 'x.set a.api.x.set set it write' },
		{
			pluginId: 'a',
			kind: 'api',
			haystack: 'x.rm a.api.x.rm delete it destructive',
		},
		{ pluginId: 'a', kind: 'webhook', haystack: 'x.created a thing was read' },
		{ pluginId: 'b', kind: 'api', haystack: 'y.list b.api.y.list list all' },
	],
};

describe('computeCatalogStats', () => {
	const stats = computeCatalogStats(catalog);

	it('counts risk levels from api entries only', () => {
		assert.deepEqual(stats.risk, { read: 1, write: 1, destructive: 1 });
		assert.equal(stats.unlabeled, 1);
		assert.equal(stats.appsWithDestructive, 1);
	});

	it('totals apps, operations, webhooks and sign-in types', () => {
		assert.equal(stats.apps, 2);
		assert.equal(stats.operations, 4);
		assert.equal(stats.medianOperations, 2);
		assert.equal(stats.webhookEvents, 2);
		assert.equal(stats.appsWithWebhooks, 1);
		assert.deepEqual(stats.auth, { apiKeyOnly: 1, oauthOnly: 0, both: 1 });
	});

	it('groups by category, with no category as Other', () => {
		assert.deepEqual(
			stats.categories.map((c) => [c.label, c.apps, c.destructive]),
			[
				['Chat and messaging', 1, 1],
				['Other', 1, 0],
			],
		);
		assert.equal(stats.largest[0].id, 'a');
	});
});
