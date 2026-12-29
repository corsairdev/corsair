import assert from 'node:assert/strict';
import { test } from 'node:test';
import { codeqlExclusions } from './codeql-scope.ts';

const plugin = 'packages/slack/index.ts';
const registry = 'packages/corsair/core/constants.ts';
const readPackage = (name: string) =>
	JSON.stringify({
		name: `@corsair-dev/${name}`,
		devDependencies: { corsair: 'workspace:*' },
	});
const manifests = [
	'packages/slack/plugin-docs.yaml',
	'packages/gmail/plugin-docs.yaml',
	'packages/slackbot/plugin-docs.yaml',
];

test('keeps the plugin and shared code, excluding only literal sibling plugin paths', () => {
	assert.deepEqual(
		codeqlExclusions(
			[plugin],
			[
				...manifests,
				'packages/corsair/plugin-docs.yaml',
				'packages/cli/plugin-docs.yaml',
				'packages/frpc-linux-x64/plugin-docs.yaml',
				'packages/*/plugin-docs.yaml',
				'packages/nested/foo/plugin-docs.yaml',
				'packages/bad\npath/plugin-docs.yaml',
			],
			readPackage,
		),
		['packages/gmail', 'packages/slackbot'],
	);
});

test('recognizes a registration with generated docs and a lockfile update', () => {
	const files = [
		plugin,
		registry,
		'docs/docs.json',
		'docs/plugins/slack/api.mdx',
		'pnpm-lock.yaml',
	];
	const before = 'providers\nnames\ntypes\n';
	const after =
		"providers\n\t'slack',\nnames\n\tslack: 'Slack',\ntypes\n\t| 'slack'\n";
	assert.deepEqual(
		codeqlExclusions(files, manifests, readPackage, { before, after }),
		['packages/gmail', 'packages/slackbot'],
	);
});

test('falls back on any other change to shared constants', () => {
	const files = [plugin, registry];
	assert.deepEqual(codeqlExclusions(files, manifests, readPackage), []);
	const before = 'existing\n';
	for (const after of [
		'',
		"existing\n\t'other',\n",
		'existing\n\tslack: getName(),\n',
		"existing\n\t'slack',\nrun();\n",
	]) {
		assert.deepEqual(
			codeqlExclusions(files, manifests, readPackage, { before, after }),
			[],
		);
	}
});

test('keeps full scans for unknown, mixed, docs-only, deleted and multi-plugin changes', () => {
	for (const files of [
		[],
		['pnpm-lock.yaml'],
		['packages/slack/plugin-docs.yaml'],
		['packages/unknown/index.ts'],
		[plugin, 'packages/gmail/old.ts'],
		[plugin, 'packages/corsair/core/client.ts'],
		[plugin, 'scripts/pr-review/codeql-scope.ts'],
		[plugin, 'docs/plugins/gmail/overview.mdx'],
		[plugin, '.github/workflows/codeql.yml'],
	]) {
		assert.deepEqual(
			codeqlExclusions(files, manifests, readPackage),
			[],
			files.join(', '),
		);
	}
	assert.deepEqual(
		codeqlExclusions([plugin], manifests.slice(1), readPackage),
		[],
	);
});

test('includes all sources when the plugin depends on another workspace package', () => {
	for (const dependencies of [
		{ '@corsair-dev/gmail': '^1.0.0' },
		{ alias: 'workspace:*' },
		{ alias: 'npm:@corsair-dev/gmail@latest' },
		{ corsair: 'npm:@corsair-dev/gmail@latest' },
	]) {
		const read = () =>
			JSON.stringify({ name: '@corsair-dev/slack', dependencies });
		assert.deepEqual(codeqlExclusions([plugin], manifests, read), []);
	}
});
