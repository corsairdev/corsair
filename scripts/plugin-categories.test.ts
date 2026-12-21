import assert from 'node:assert/strict';
import fs from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { describe, it } from 'node:test';
import { catalogCategory } from './plugin-category.ts';

// scripts/plugin-categories.json: the category list corsair.dev/integrations and
// Hub filter by, and each plugin's category. A plugin missing from it only
// shows under "other" (the catalog build warns), so a new plugin never fails
// here; a typo in a category or a duplicate does.
const file = JSON.parse(
	fs.readFileSync(
		path.join(import.meta.dirname, 'plugin-categories.json'),
		'utf8',
	),
) as {
	categories: Array<{ id: string; label: string }>;
	plugins: Record<string, string>;
};

describe('plugin-categories.json', () => {
	it('lists each category once, with a label', () => {
		const ids = file.categories.map((c) => c.id);
		assert.equal(new Set(ids).size, ids.length);
		for (const category of file.categories) {
			assert.match(category.id, /^[a-z]+$/);
			assert.ok(category.label.trim().length > 0, category.id);
		}
		assert.ok(ids.includes('other'), 'the fallback category "other" exists');
	});

	it('files every plugin under a category that exists', () => {
		const known = new Set(file.categories.map((c) => c.id));
		const unknown = Object.entries(file.plugins).filter(
			([, category]) => !known.has(category),
		);
		assert.deepEqual(unknown, []);
	});

	it('names plugins by their package id', () => {
		for (const pluginId of Object.keys(file.plugins)) {
			assert.match(pluginId, /^[a-z0-9]+$/, pluginId);
		}
	});
});

it('groups explicit public sources separately without moving mixed-access apps', () => {
	assert.equal(
		file.categories.find((c) => c.id === 'publicdata')?.label,
		'Public Data APIs',
	);
	assert.equal(
		catalogCategory({ credentialFree: true, category: 'developer' }, []),
		'publicdata',
	);
	assert.equal(catalogCategory({ category: 'developer' }, []), 'developer');
	assert.equal(catalogCategory({ category: 'data' }, ['api_key']), 'data');
	assert.equal(catalogCategory({}, []), undefined);
	assert.equal(catalogCategory({ category: '  ' }, []), undefined);
	assert.equal(catalogCategory({ category: ' crm ' }, ['oauth_2']), 'crm');
	assert.throws(
		() =>
			catalogCategory({ credentialFree: true, recommendedAuth: 'managed' }, []),
		/account authentication/,
	);
	assert.throws(
		() => catalogCategory({ credentialFree: true }, ['oauth_2']),
		/account authentication/,
	);
	assert.throws(
		() => catalogCategory({ category: 'publicdata', connect: {} }, []),
		/account authentication/,
	);
});

it('checks map fallbacks and leaves unverifiable legacy entries out of the public filter', () => {
	const registry = {
		categories: file.categories,
		plugins: { demo: 'publicdata' },
	};
	for (const docs of [{}, { category: 'misspelled' }]) {
		assert.throws(
			() => catalogCategory(docs, ['api_key'], registry, 'demo'),
			/account authentication/,
		);
	}
	assert.equal(
		catalogCategory({ category: 'crm' }, ['api_key'], registry, 'demo'),
		'crm',
	);
	assert.equal(catalogCategory({}, null, registry, 'demo'), 'other');
	assert.equal(
		catalogCategory({ credentialFree: true, connect: {} }, null),
		'other',
	);
	assert.equal(catalogCategory({ credentialFree: true }, null), 'other');
	assert.equal(catalogCategory({}, [], registry, 'demo'), 'publicdata');
});

it('invalid public settings return a per-plugin error before touching existing pages', async (t) => {
	const { generatePluginDocsForEntry } = await import(
		'./generate-plugin-docs.ts'
	);
	const root = fs.mkdtempSync(path.join(tmpdir(), 'public-docs-'));
	t.after(() => fs.rmSync(root, { recursive: true, force: true }));
	const dir = path.join(root, 'packages', 'example');
	const out = path.join(root, 'docs', 'plugins', 'example');
	fs.mkdirSync(dir, { recursive: true });
	fs.mkdirSync(out, { recursive: true });
	const entry = path.join(dir, 'index.mjs');
	// Native Node runs this suite with type stripping and no workspace loader.
	// The factory selects a literal method without a PickAuth declaration.
	fs.writeFileSync(
		entry,
		"export function example() { return { id: 'example', options: { authType: 'api_key' } }; }",
	);
	fs.writeFileSync(
		path.join(dir, 'plugin-docs.yaml'),
		'credentialFree: true\n',
	);
	fs.writeFileSync(path.join(out, 'api-endpoints.mdx'), 'legacy');
	fs.writeFileSync(path.join(out, 'overview.mdx'), 'original');
	const result = await generatePluginDocsForEntry(root, entry, {
		skipMain: false,
	});
	assert.ok(!result.ok);
	assert.match(result.error, /Public Data APIs cannot declare/);
	assert.equal(
		fs.readFileSync(path.join(out, 'api-endpoints.mdx'), 'utf8'),
		'legacy',
	);
	assert.equal(
		fs.readFileSync(path.join(out, 'overview.mdx'), 'utf8'),
		'original',
	);
});
