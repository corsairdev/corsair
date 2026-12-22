import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { test } from 'node:test';
import {
	hashOfCacheFile,
	parseTurboJson,
	pruneTurboCache,
} from './prune-turbo-cache.ts';

// The fields of a turbo run summary that pruning reads.
type Summary = { tasks: { hash: string }[] };

function turboDir(files: string[], summaries: Summary[]): string {
	const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'turbo-prune-'));
	fs.mkdirSync(path.join(dir, 'cache'));
	for (const file of files) fs.writeFileSync(path.join(dir, 'cache', file), '');
	if (summaries.length > 0) {
		fs.mkdirSync(path.join(dir, 'runs'));
		summaries.forEach((summary, i) =>
			fs.writeFileSync(
				path.join(dir, 'runs', `run${i}.json`),
				JSON.stringify(summary),
			),
		);
	}
	return dir;
}

test('reads the hash from both cache file kinds', () => {
	assert.equal(hashOfCacheFile('b6561f2b8c20d8e0.tar.zst'), 'b6561f2b8c20d8e0');
	assert.equal(
		hashOfCacheFile('b6561f2b8c20d8e0-meta.json'),
		'b6561f2b8c20d8e0',
	);
	assert.equal(hashOfCacheFile('something-else'), null);
});

test('keeps entries of tasks in any run summary and drops the rest', () => {
	const dir = turboDir(
		[
			'aaaa.tar.zst',
			'aaaa-meta.json',
			'bbbb.tar.zst',
			'bbbb-meta.json',
			'cccc.tar.zst',
			'cccc-meta.json',
		],
		[{ tasks: [{ hash: 'aaaa' }] }, { tasks: [{ hash: 'cccc' }] }],
	);
	assert.deepEqual(pruneTurboCache(dir), { kept: 4, removed: 2 });
	assert.deepEqual(fs.readdirSync(path.join(dir, 'cache')).sort(), [
		'aaaa-meta.json',
		'aaaa.tar.zst',
		'cccc-meta.json',
		'cccc.tar.zst',
	]);
	assert.ok(!fs.existsSync(path.join(dir, 'runs')));
});

test('without a run summary nothing is deleted', () => {
	const dir = turboDir(['aaaa.tar.zst', 'aaaa-meta.json'], []);
	assert.deepEqual(pruneTurboCache(dir), { kept: 0, removed: 0 });
	assert.equal(fs.readdirSync(path.join(dir, 'cache')).length, 2);
});

test('parses turbo JSON after a version banner', () => {
	assert.deepEqual(
		parseTurboJson('turbo 2.6.1\n\n{"tasks":[{"hash":"abcd"}]}'),
		['abcd'],
	);
	assert.throws(() => parseTurboJson('turbo 2.6.1\n  x failed'));
});

test('given JSON files, keeps their tasks and leaves run summaries alone', () => {
	const dir = turboDir(
		['aaaa.tar.zst', 'bbbb.tar.zst', 'cccc.tar.zst'],
		[{ tasks: [{ hash: 'cccc' }] }],
	);
	const live = path.join(dir, 'live.json');
	fs.writeFileSync(
		live,
		`turbo 2.6.1\n${JSON.stringify({ tasks: [{ hash: 'aaaa' }, { hash: 'bbbb' }] })}`,
	);
	assert.deepEqual(pruneTurboCache(dir, [live]), { kept: 2, removed: 1 });
	assert.deepEqual(fs.readdirSync(path.join(dir, 'cache')).sort(), [
		'aaaa.tar.zst',
		'bbbb.tar.zst',
	]);
	assert.ok(fs.existsSync(path.join(dir, 'runs')));
});
