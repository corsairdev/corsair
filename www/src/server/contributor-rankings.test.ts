import assert from 'node:assert/strict';
import { test } from 'node:test';
import { drizzle } from 'drizzle-orm/pg-proxy';

import type { DB } from '@/db';
import { getContributorSummary } from './contributor-rankings';

test('only the latest visible claims for this contributor count, without another user lookup', async () => {
	const visible = [
		['a', 'Zeta', 'zeta', 3],
		['b', 'Alpha', 'alpha', 5],
		['c', 'Released', 'released', 7],
		['d', 'Reassigned', 'reassigned', 9],
	];
	const latest = [
		['a', 'me', 'finished'],
		['b', 'me', 'building'],
		['c', 'me', 'released'],
		['d', 'other', 'building'],
	];
	let queries = 0;
	const db = drizzle(async (sql, params) => {
		queries++;
		if (sql.includes('from "integrations"')) {
			assert.deepEqual(params, [true]);
			return { rows: visible };
		}
		assert.match(
			sql,
			/^select distinct on \("integration_status"\."integration_id"\)/,
		);
		assert.match(
			sql,
			/order by "integration_status"\."integration_id", "integration_status"\."occurred_at" desc/,
		);
		assert.deepEqual(params, ['a', 'b', 'c', 'd']);
		return {
			rows: latest.map(([id, user, phase]) => [
				id,
				id,
				user,
				phase,
				'2026-01-01 00:00:00',
				null,
				null,
				null,
				null,
			]),
		};
	});

	const summary = (id: string) =>
		getContributorSummary(db as unknown as DB, id);
	assert.deepEqual(await summary('me'), {
		completedPoints: 3,
		pendingPoints: 5,
		totalPoints: 8,
		integrations: [
			{ id: 'b', name: 'Alpha', slug: 'alpha', points: 5, phase: 'building' },
			{ id: 'a', name: 'Zeta', slug: 'zeta', points: 3, phase: 'finished' },
		],
	});
	assert.equal(queries, 2);
	assert.deepEqual(await summary('nobody'), {
		completedPoints: 0,
		pendingPoints: 0,
		totalPoints: 0,
		integrations: [],
	});
});
