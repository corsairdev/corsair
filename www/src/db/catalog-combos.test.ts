import assert from 'node:assert/strict';
import { test } from 'node:test';
import { drizzle } from 'drizzle-orm/pg-proxy';

import type { DB } from '@/db';
import { fetchCatalogComboByMemberIds } from './catalog-combos';

test('combo descriptions follow member IDs and distinguish blank from missing', async () => {
	const id = 'linear+slack';
	const apps = [
		['linear', 'Linear', '', 2, 1],
		['slack', 'Slack', 'Chat', 7, 3],
	];
	const db = drizzle(async (sql) => {
		if (sql.includes('from "_integration_combos"'))
			return { rows: [[id, 'Slack and Linear']] };
		if (sql.includes('from "_integration_combo_members"')) {
			return {
				rows: [
					[id, 'slack', 0],
					[id, 'linear', 1],
				],
			};
		}
		if (sql.includes('from "_integrations"')) return { rows: apps };
		return { rows: [] };
	});

	// Drizzle's proxy uses the same query builder without a node-postgres pool.
	const load = () =>
		fetchCatalogComboByMemberIds(db as unknown as DB, 'linear', 'slack');
	const combo = await load();
	assert.equal(combo?.introA, 'Chat');
	assert.equal(combo?.introB, '');
	apps.shift();
	assert.equal((await load())?.introB, null);
});
