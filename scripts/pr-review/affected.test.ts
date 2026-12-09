import assert from 'node:assert/strict';
import { test } from 'node:test';
import {
	MAX_SHARDS,
	needsEveryPackage,
	PACKAGES_PER_SHARD,
	parseTurboLs,
	shardCount,
	shardMatrix,
} from './affected.ts';

const pkgs = (n: number) =>
	Array.from({ length: n }, (_, i) => ({ name: `pkg-${i}`, weight: 1 }));

test('parses turbo ls output after its version banner', () => {
	const out = `turbo 2.6.1\n\n${JSON.stringify({
		packageManager: 'pnpm9',
		packages: {
			count: 2,
			items: [
				{ name: '@corsair-dev/slack', path: 'packages/slack' },
				{ name: 'corsair', path: 'packages/corsair' },
			],
		},
	})}`;
	assert.deepEqual([...parseTurboLs(out)], ['@corsair-dev/slack', 'corsair']);
});

test('turbo ls output without JSON is an error, not an empty set', () => {
	assert.throws(() => parseTurboLs('turbo 2.6.1\n  x Unable to query SCM'));
	assert.throws(() => parseTurboLs('{"packages":{}}'));
});

test('shard count grows with packages and stops at the cap', () => {
	assert.equal(shardCount(0), 0);
	assert.equal(shardCount(1), 1);
	assert.equal(shardCount(PACKAGES_PER_SHARD), 1);
	assert.equal(shardCount(PACKAGES_PER_SHARD + 1), 2);
	assert.equal(shardCount(870), 5);
	assert.equal(shardCount(100_000), MAX_SHARDS);
});

test('no affected packages gives an empty matrix', () => {
	assert.deepEqual(shardMatrix(pkgs(10), new Set()), []);
});

test('the matrix holds only affected packages that define the task', () => {
	const matrix = shardMatrix(
		pkgs(10),
		new Set(['pkg-3', 'pkg-7', '@corsair/www']),
	);
	assert.deepEqual(matrix, [
		{ shard: '1', filters: '--filter=pkg-3 --filter=pkg-7' },
	]);
});

test('null means every package, split across shards', () => {
	const matrix = shardMatrix(pkgs(450), null);
	assert.equal(matrix.length, 3);
	assert.deepEqual(
		matrix.map((entry) => entry.shard),
		['1', '2', '3'],
	);
	const filters = matrix.flatMap((entry) => entry.filters.split(' '));
	assert.equal(filters.length, 450);
	assert.equal(new Set(filters).size, 450);
});

test('changes to CI itself run every package', () => {
	assert.ok(needsEveryPackage(['.github/workflows/pr-checks.yml']));
	assert.ok(needsEveryPackage(['scripts/pr-review/affected.ts']));
	assert.ok(needsEveryPackage(['turbo.json']));
	assert.ok(needsEveryPackage(['.npmrc']));
	assert.ok(!needsEveryPackage(['packages/slack/index.ts', 'docs/x.mdx']));
	assert.ok(!needsEveryPackage(['scripts/changelog-entries.json']));
});
