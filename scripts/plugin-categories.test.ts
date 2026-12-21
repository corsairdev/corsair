import assert from 'node:assert/strict';
import fs from 'node:fs';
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
