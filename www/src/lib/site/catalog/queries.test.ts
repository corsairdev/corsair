import assert from 'node:assert/strict';
import { DatabaseSync } from 'node:sqlite';
import { test } from 'node:test';
import { drizzle } from 'drizzle-orm/pg-proxy';

import type { DB } from '@/db';
import { fetchComboSummaries } from './queries';

test('one query keeps member order and skips pairs whose detail page cannot load', async (t) => {
	const sql = new DatabaseSync(':memory:');
	t.after(() => sql.close());
	sql.exec(`
		CREATE TABLE _integrations (id, display_name);
		CREATE TABLE _integration_combos (id, title);
		CREATE TABLE _integration_combo_members (combo_id, integration_id, works_with_blurb, sort_order);
		CREATE TABLE _integration_combo_kb_tools (id, combo_id);
		CREATE TABLE _integration_combo_kb_tool_apps (tool_id);
		CREATE TABLE _integration_combo_workflows (combo_id, trigger_picker_item_id, action_picker_item_id);
		CREATE TABLE _integration_combo_picker_items (id, combo_id);

		INSERT INTO _integrations VALUES ('slack', 'Slack'), ('linear', 'Linear'), ('', 'Unknown');
		INSERT INTO _integration_combos VALUES ('ok', 'Triage'), ('one', 'Incomplete'), ('blank', 'Invalid'),
		('kb', 'Missing app'), ('trigger', 'Wrong trigger'), ('action', 'Wrong action');
		INSERT INTO _integration_combo_members SELECT id, 'linear', 'Share updates', 2 FROM _integration_combos;
		INSERT INTO _integration_combo_members SELECT id, 'slack', 'Create issues', 1 FROM _integration_combos WHERE id NOT IN ('one','blank');
		INSERT INTO _integration_combo_members VALUES ('blank', '', 'Empty ID', 1);
		INSERT INTO _integration_combo_kb_tools VALUES ('t1','ok'), ('t2','kb'), ('t3','kb');
		INSERT INTO _integration_combo_kb_tool_apps VALUES ('t1'),('t1'),('t2');
		INSERT INTO _integration_combo_picker_items VALUES ('p','ok'),('x','trigger'),('y','action');
		INSERT INTO _integration_combo_workflows VALUES ('trigger','p','x'),('action','y','p');
`);
	let calls = 0;
	const db = drizzle(async (query) => {
		calls++;
		return { rows: sql.prepare(query).all().map(Object.values) };
	});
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
