import assert from 'node:assert/strict';
import { it } from 'node:test';
import { listBothWays } from './sign-in-way.ts';

const ops = (...paths: string[]) => paths.map((shortPath) => ({ shortPath }));

it('lists the operations of both ways once, and names the ones a sign-in runs', () => {
	const both = listBothWays(
		ops('notes.search'),
		ops('mcp.searchNotes', 'mcp.getNote'),
		{ check: { op: 'notes.search' } },
	);
	assert.deepEqual(
		both.api.map((e) => e.shortPath),
		['notes.search', 'mcp.searchNotes', 'mcp.getNote'],
	);
	assert.deepEqual(both.connect, {
		check: { op: 'notes.search' },
		sign_in_runs: ['mcp.*'],
	});
});

it('names them one by one where a key runs some too, and changes nothing without a second way', () => {
	assert.deepEqual(
		listBothWays(
			ops('notes.search', 'mcp.getNote'),
			ops('mcp.searchNotes', 'mcp.getNote'),
			undefined,
		).connect,
		{ sign_in_runs: ['mcp.searchNotes'] },
	);
	const key = ops('notes.search');
	assert.deepEqual(listBothWays(key, undefined, undefined), {
		api: key,
		connect: undefined,
	});
});
