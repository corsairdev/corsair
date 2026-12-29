import assert from 'node:assert/strict';
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { test } from 'node:test';
import type { PluginDocsIntrospection } from '../packages/corsair/core/inspect/index.ts';
import {
	batches,
	buildChangesetContent,
	fillPackageMetadata,
	isWorkspaceNotInstalledError,
	MISSING_METADATA_FIELDS,
	missingMetadataFields,
	missingPackageName,
	readReadmeAuthLineOverride,
	renderPluginReadme,
	runInBatches,
	summarizeCheckResults,
} from './generate-plugin-readmes.ts';

const sampleIntrospection: PluginDocsIntrospection = {
	pluginId: 'acme',
	api: [
		{
			path: 'acme.api.messages.list',
			shortPath: 'messages.list',
			description: 'List messages',
			riskLevel: 'read',
			input: { kind: 'object', fields: [] },
			output: { kind: 'inline', type: 'unknown' },
		},
		{
			path: 'acme.api.messages.send',
			shortPath: 'messages.send',
			description: 'Send a message',
			riskLevel: 'write',
			input: { kind: 'object', fields: [] },
			output: { kind: 'inline', type: 'unknown' },
		},
	],
	webhooks: [
		{
			path: 'acme.webhooks.messages.created',
			description: 'A message was created',
			payload: { kind: 'inline', type: 'unknown' },
			usageExample: '',
		},
	],
	db: [],
};

test('renderPluginReadme puts every operation in the endpoint table', () => {
	const md = renderPluginReadme({
		pluginId: 'acme',
		npmName: '@corsair-dev/acme',
		description: 'Acme plugin for Corsair',
		data: sampleIntrospection,
		authTypes: ['api_key'],
		defaultAuthType: 'api_key',
	});
	assert.match(md, /^# @corsair-dev\/acme/);
	assert.match(md, /pnpm add @corsair-dev\/acme/);
	assert.match(md, /\| `messages\.list` \| `acme\.api\.messages\.list` \|/);
	assert.match(md, /\| `messages\.send` \| `acme\.api\.messages\.send` \|/);
	assert.match(md, /List messages/);
	assert.match(md, /https:\/\/docs\.corsair\.dev\/plugins\/acme/);
	assert.match(md, /## License\n\nApache-2\.0/);
	// Auth line derives from real metadata, not invented.
	assert.match(md, /API key/i);
	// Webhooks are surfaced when present.
	assert.match(md, /1 webhook event/i);
});

test('renderPluginReadme notes when a plugin has no webhooks', () => {
	const md = renderPluginReadme({
		pluginId: 'acme',
		npmName: '@corsair-dev/acme',
		description: 'Acme plugin for Corsair',
		data: { ...sampleIntrospection, webhooks: [] },
		authTypes: ['oauth_2'],
		defaultAuthType: 'oauth_2',
	});
	assert.match(md, /No webhooks/i);
	assert.match(md, /OAuth 2\.0/);
});

test('fillPackageMetadata fills only missing fields', () => {
	const pkg = {
		name: '@corsair-dev/acme',
		version: '0.1.0',
		description: 'Acme plugin for Corsair',
		license: 'Apache-2.0',
	};
	const { pkg: out, changed } = fillPackageMetadata(pkg, 'acme');
	assert.deepEqual(out.repository, {
		type: 'git',
		url: 'git+https://github.com/corsairdev/corsair.git',
		directory: 'packages/acme',
	});
	assert.equal(out.homepage, 'https://docs.corsair.dev/plugins/acme');
	assert.equal(out.author, 'Corsair (https://corsair.dev)');
	assert.ok(Array.isArray(out.keywords));
	assert.ok((out.keywords as string[]).includes('acme'));
	assert.ok((out.keywords as string[]).includes('mcp'));
	// license already present → untouched, not in changed set.
	assert.ok(!changed.includes('license'));
	assert.ok(changed.includes('repository'));
	assert.ok(changed.includes('homepage'));
	assert.ok(changed.includes('author'));
	assert.ok(changed.includes('keywords'));
});

test('fillPackageMetadata never clobbers an existing description or author', () => {
	const pkg = {
		name: '@corsair-dev/acme',
		version: '0.1.0',
		description: 'A carefully hand-written description',
		author: 'Jane Doe',
		homepage: 'https://example.com/custom',
	};
	const { pkg: out, changed } = fillPackageMetadata(pkg, 'acme');
	assert.equal(out.description, 'A carefully hand-written description');
	assert.equal(out.author, 'Jane Doe');
	assert.equal(out.homepage, 'https://example.com/custom');
	assert.ok(!changed.includes('description'));
	assert.ok(!changed.includes('author'));
	assert.ok(!changed.includes('homepage'));
});

test('fillPackageMetadata adds a missing license', () => {
	const pkg = { name: '@corsair-dev/acme', version: '0.1.0' };
	const { pkg: out, changed } = fillPackageMetadata(pkg, 'acme');
	assert.equal(out.license, 'Apache-2.0');
	assert.ok(changed.includes('license'));
});

test('missingMetadataFields detects gaps for --check', () => {
	const complete = {
		name: '@corsair-dev/acme',
		repository: { type: 'git', url: 'x' },
		homepage: 'x',
		keywords: ['a'],
		author: 'x',
		license: 'Apache-2.0',
	};
	assert.deepEqual(missingMetadataFields(complete), []);
	const partial = { name: '@corsair-dev/acme', keywords: [] };
	const gaps = missingMetadataFields(partial);
	for (const f of MISSING_METADATA_FIELDS) {
		assert.ok(gaps.includes(f), `expected ${f} to be reported missing`);
	}
});

/** Temp repo root where each listed plugin dir has a populated node_modules. */
function withRepoRoot(installed: string[], fn: (root: string) => void) {
	const root = mkdtempSync(join(tmpdir(), 'readmes-root-'));
	try {
		for (const dir of installed) {
			mkdirSync(join(root, 'packages', dir, 'node_modules', 'jest'), {
				recursive: true,
			});
		}
		fn(root);
	} finally {
		rmSync(root, { recursive: true, force: true });
	}
}

const missing = (pkg: string, dir: string) =>
	`import failed: Cannot find package '${pkg}' imported from '/repo/packages/${dir}/index.ts'`;

test('isWorkspaceNotInstalledError detects lane-scoped missing installs', () => {
	withRepoRoot([], (root) => {
		assert.equal(
			isWorkspaceNotInstalledError(missing('corsair', 'acme'), 'acme', root),
			true,
		);
		assert.equal(
			isWorkspaceNotInstalledError(
				missing('zod', 'zohobigin'),
				'zohobigin',
				root,
			),
			true,
		);
		assert.equal(
			isWorkspaceNotInstalledError(missing('lodash', 'acme'), 'acme', root),
			false,
		);
		assert.equal(
			isWorkspaceNotInstalledError('factory() threw: boom', 'acme', root),
			false,
		);
		assert.equal(
			isWorkspaceNotInstalledError('no factory export "acme"', 'acme', root),
			false,
		);
	});
});

test('missingPackageName extracts the package from import failures', () => {
	assert.equal(
		missingPackageName(
			"import failed: Cannot find package 'zod' imported from '/repo/packages/zohobigin/index.ts'",
		),
		'zod',
	);
	assert.equal(
		missingPackageName(
			"import failed: Cannot find package 'corsair' imported from '/repo/packages/acme/index.ts'",
		),
		'corsair',
	);
	assert.equal(missingPackageName('factory() threw: boom'), undefined);
});

test('isWorkspaceNotInstalledError is lane aware via the plugin node_modules', () => {
	withRepoRoot(['acme'], (root) => {
		assert.equal(
			isWorkspaceNotInstalledError(missing('zod', 'acme'), 'acme', root),
			false,
		);
		assert.equal(
			isWorkspaceNotInstalledError(missing('corsair', 'acme'), 'acme', root),
			false,
		);
		assert.equal(
			isWorkspaceNotInstalledError(missing('zod', 'other'), 'other', root),
			true,
		);
	});
});

test('summarizeCheckResults skips uninstalled plugins but fails on gaps', () => {
	const results = [
		{ dir: 'acme', gaps: [], error: undefined },
		{ dir: 'beta', gaps: [], error: missing('corsair', 'beta') },
	];
	withRepoRoot(['acme'], (root) => {
		const summary = summarizeCheckResults(results, root);
		assert.equal(summary.ok, true);
		assert.deepEqual(summary.skipped, ['beta']);
		assert.deepEqual(summary.offenders, []);
		assert.deepEqual(summary.errored, []);
	});
});

test('summarizeCheckResults skips both corsair and zod missing, but not other packages', () => {
	const results = [
		{ dir: 'finerworks', gaps: [], error: undefined },
		{ dir: 'zohobigin', gaps: [], error: missing('zod', 'zohobigin') },
		{ dir: 'beta', gaps: [], error: missing('corsair', 'beta') },
		{ dir: 'broken', gaps: [], error: missing('lodash', 'broken') },
	];
	withRepoRoot(['finerworks'], (root) => {
		const summary = summarizeCheckResults(results, root);
		assert.equal(summary.ok, false);
		assert.deepEqual(summary.skipped, ['zohobigin', 'beta']);
		assert.deepEqual(summary.errored, ['broken']);
		assert.deepEqual(summary.offenders, []);
	});
});

test('summarizeCheckResults errors on installed plugins missing corsair or zod', () => {
	const results = [
		{ dir: 'finerworks', gaps: [], error: undefined },
		{ dir: 'forgotzod', gaps: [], error: missing('zod', 'forgotzod') },
		{
			dir: 'forgotcorsair',
			gaps: [],
			error: missing('corsair', 'forgotcorsair'),
		},
	];
	withRepoRoot(['finerworks', 'forgotzod', 'forgotcorsair'], (root) => {
		const summary = summarizeCheckResults(results, root);
		assert.equal(summary.ok, false);
		assert.deepEqual(summary.skipped, []);
		assert.deepEqual(summary.errored, ['forgotzod', 'forgotcorsair']);
	});
});

test('summarizeCheckResults still fails on real gaps and other errors', () => {
	const results = [
		{ dir: 'acme', gaps: ['README.md'], error: undefined },
		{ dir: 'beta', gaps: [], error: 'factory() threw: boom' },
		{ dir: 'gamma', gaps: [], error: missing('corsair', 'gamma') },
	];
	withRepoRoot(['acme', 'beta'], (root) => {
		const summary = summarizeCheckResults(results, root);
		assert.equal(summary.ok, false);
		assert.deepEqual(summary.offenders, ['acme']);
		assert.deepEqual(summary.errored, ['beta']);
		assert.deepEqual(summary.skipped, ['gamma']);
	});
});

test('summarizeCheckResults fails when nothing introspected at all', () => {
	const results = [
		{ dir: 'beta', gaps: [], error: missing('corsair', 'beta') },
	];
	withRepoRoot([], (root) => {
		const summary = summarizeCheckResults(results, root);
		assert.equal(summary.ok, false);
		assert.deepEqual(summary.skipped, ['beta']);
	});
});

test('buildChangesetContent lists exactly the touched packages at patch', () => {
	const md = buildChangesetContent(['@corsair-dev/beta', '@corsair-dev/acme']);
	// front-matter sorted, each at patch
	assert.match(md, /^---\n/);
	assert.match(md, /'@corsair-dev\/acme': patch/);
	assert.match(md, /'@corsair-dev\/beta': patch/);
	// summary line
	assert.match(md, /Add package README and npm metadata\./);
	// deterministic ordering: acme before beta
	assert.ok(md.indexOf('acme') < md.indexOf('beta'));
});

test('batches splits plugins into fixed-size chunks, keeping order', () => {
	assert.deepEqual(batches(['a', 'b', 'c', 'd', 'e'], 2), [
		['a', 'b'],
		['c', 'd'],
		['e'],
	]);
	assert.deepEqual(batches([], 50), []);
});

test('runInBatches checks a plugin in a child process and returns its result', () => {
	const [result] = runInBatches(['slack'], ['--check']);
	assert.equal(result?.pluginId, 'slack');
	assert.equal(result?.error, undefined);
});

test('runInBatches marks a batch failed when its child writes no results', () => {
	const dir = mkdtempSync(join(tmpdir(), 'readmes-batch-'));
	const script = join(dir, 'exits.mjs');
	writeFileSync(script, 'process.exit(1);');
	try {
		const results = runInBatches(['a', 'b'], ['--check'], script);
		assert.deepEqual(
			results.map((r) => [r.dir, r.error]),
			[
				['a', 'batch process exited without results'],
				['b', 'batch process exited without results'],
			],
		);
	} finally {
		rmSync(dir, { recursive: true, force: true });
	}
});

const authSection = (md: string) =>
	md.slice(md.indexOf('## Auth'), md.indexOf('## Webhooks')).trim();

test('renderPluginReadme keeps the generated Auth sentence without an override', () => {
	const md = renderPluginReadme({
		pluginId: 'acme',
		npmName: '@corsair-dev/acme',
		data: sampleIntrospection,
		authTypes: ['api_key'],
		defaultAuthType: 'api_key',
	});
	assert.equal(
		authSection(md),
		'## Auth\n\nAuth: API key. Corsair prompts your tenant for credentials on first use.',
	);
});

test('renderPluginReadme uses the readmeAuthLine override for the Auth sentence', () => {
	const md = renderPluginReadme({
		pluginId: 'acme',
		npmName: '@corsair-dev/acme',
		data: sampleIntrospection,
		authTypes: ['api_key'],
		defaultAuthType: 'api_key',
		readmeAuthLine:
			'Auth: API key, optional for `ip.lookup` and required for `ip.lookupBulk`.',
	});
	assert.equal(
		authSection(md),
		'## Auth\n\nAuth: API key, optional for `ip.lookup` and required for `ip.lookupBulk`.',
	);
	assert.doesNotMatch(md, /prompts your tenant/);
});

test('readReadmeAuthLineOverride reads readmeAuthLine from plugin-docs.yaml', () => {
	const dir = mkdtempSync(join(tmpdir(), 'readmes-auth-'));
	try {
		assert.equal(readReadmeAuthLineOverride(dir), undefined);
		writeFileSync(
			join(dir, 'plugin-docs.yaml'),
			'displayName: Acme\nreadmeAuthLine: >-\n  Auth: API key, optional for `ip.lookup`\n  and required for `ip.lookupBulk`.\n',
		);
		assert.equal(
			readReadmeAuthLineOverride(dir),
			'Auth: API key, optional for `ip.lookup` and required for `ip.lookupBulk`.',
		);
	} finally {
		rmSync(dir, { recursive: true, force: true });
	}
});

test('readReadmeAuthLineOverride ignores blank, non-string and invalid values', () => {
	const dir = mkdtempSync(join(tmpdir(), 'readmes-auth-'));
	const file = join(dir, 'plugin-docs.yaml');
	try {
		for (const yaml of [
			'displayName: Acme\n',
			'readmeAuthLine: "   "\n',
			'readmeAuthLine: 3\n',
			'readmeAuthLine: [a]\n',
			'- just\n- a list\n',
			'readmeAuthLine: [unclosed\n',
		]) {
			writeFileSync(file, yaml);
			assert.equal(readReadmeAuthLineOverride(dir), undefined, yaml);
		}
	} finally {
		rmSync(dir, { recursive: true, force: true });
	}
});
