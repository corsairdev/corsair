import assert from 'node:assert/strict';
import { test } from 'node:test';
import { drizzle } from 'drizzle-orm/pg-proxy';

import type { DB } from '@/db';
import { fetchComboSummaries } from './queries';

test('one lookup keeps member order and skips incomplete Works with pairs', async () => {
	let calls = 0;
	const db = drizzle(async () => {
		calls++;
		return {
			rows: [
				['a', 'slack', 'Create issues', 'Slack', 'Triage'],
				['a', 'linear', 'Share updates', 'Linear', 'Triage'],
				['b', 'slack', 'Missing partner', 'Slack', 'Incomplete'],
				['c', '', 'Empty ID', 'Unknown', 'Invalid'],
				['c', 'linear', 'Missing partner', 'Linear', 'Invalid'],
			],
		};
	});

	// The proxy runs Drizzle's PostgreSQL query builder without a node-postgres pool.
	const summaries = await fetchComboSummaries(db as unknown as DB);
	assert.equal(calls, 1);
	assert.deepEqual(summaries, [
		{
			slugA: 'slack',
			slugB: 'linear',
			displayA: 'Slack',
			displayB: 'Linear',
			title: 'Triage',
			blurbA: 'Create issues',
			blurbB: 'Share updates',
		},
	]);
});
