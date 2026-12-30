import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { it } from 'node:test';
import type { PluginEntry } from '../explorer/src/types.ts';

it('exports literal API key auth and preserves multi-method plugins', (t) => {
	const dir = mkdtempSync(join(tmpdir(), 'catalog-auth-'));
	t.after(() => rmSync(dir, { recursive: true, force: true }));
	const output = join(dir, 'chunk.json');
	execFileSync(process.execPath, [
		'--import',
		'tsx',
		'--conditions=dev-source',
		join(import.meta.dirname, 'build-explorer-catalog.ts'),
		'--chunk',
		output,
		'clerk',
		'bexio',
	]);
	const { plugins, failures } = JSON.parse(readFileSync(output, 'utf8')) as {
		plugins: PluginEntry[];
		failures: { dir: string; error: string }[];
	};
	assert.deepEqual(failures, []);
	const clerk = plugins.find((plugin) => plugin.id === 'clerk');
	assert.deepEqual(clerk?.authTypes, ['api_key']);
	assert.deepEqual(clerk?.auth, [
		{
			authType: 'api_key',
			integrationFields: [],
			accountFields: ['api_key', 'webhook_signature'],
		},
	]);
	const bexio = plugins.find((plugin) => plugin.id === 'bexio');
	assert.deepEqual(bexio?.authTypes, ['api_key', 'oauth_2']);
});
