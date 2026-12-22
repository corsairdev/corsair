import assert from 'node:assert/strict';
import fs from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { describe, it } from 'node:test';
import { catalogCategory, declaredDefaultAuthType } from './plugin-category.ts';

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

const noAuth = { source: '' };
const keyed = { source: '', selected: 'api_key' };
const oauth = { source: '', selected: 'oauth_2' };

it('groups explicit public sources separately without moving mixed-access apps', () => {
	assert.equal(
		file.categories.find((c) => c.id === 'publicdata')?.label,
		'Public Data APIs',
	);
	assert.equal(
		catalogCategory({ credentialFree: true, category: 'developer' }, noAuth),
		'publicdata',
	);
	assert.equal(catalogCategory({ category: 'developer' }, noAuth), 'developer');
	assert.equal(catalogCategory({ category: 'data' }, keyed), 'data');
	assert.equal(catalogCategory({}, noAuth), undefined);
	assert.equal(catalogCategory({ category: '  ' }, noAuth), undefined);
	assert.equal(catalogCategory({ category: ' crm ' }, oauth), 'crm');
	assert.throws(
		() =>
			catalogCategory(
				{ credentialFree: true, recommendedAuth: 'managed' },
				noAuth,
			),
		/account authentication/,
	);
	assert.throws(
		() => catalogCategory({ credentialFree: true }, oauth),
		/account authentication/,
	);
	assert.throws(
		() => catalogCategory({ category: 'publicdata', connect: {} }, noAuth),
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
			() => catalogCategory(docs, keyed, registry, 'demo'),
			/account authentication/,
		);
	}
	assert.equal(
		catalogCategory({ category: 'crm' }, keyed, registry, 'demo'),
		'crm',
	);
	assert.equal(catalogCategory({}, null, registry, 'demo'), 'other');
	assert.equal(
		catalogCategory({ credentialFree: true, connect: {} }, null),
		'other',
	);
	assert.equal(catalogCategory({ credentialFree: true }, null), 'other');
	assert.equal(catalogCategory({}, noAuth, registry, 'demo'), 'publicdata');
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

it('refuses managed and other non-display authentication in public categories', () => {
	const registry = {
		categories: file.categories,
		plugins: { demo: 'publicdata' },
	};
	for (const auth of [
		{ source: "type Options = {authType?: PickAuth<'managed'>}" },
		{ source: "type Options = {authType?: PickAuth<'managed_pricing'>}" },
		{ source: '', selected: 'managed' },
		{ source: '', selected: 'managed_pricing' },
		{ source: '', config: { managed: {} } },
	]) {
		assert.throws(
			() => catalogCategory({ credentialFree: true }, auth),
			/account authentication/,
		);
		assert.throws(
			() => catalogCategory({}, auth, registry, 'demo'),
			/account authentication/,
		);
		assert.equal(
			catalogCategory({ category: 'data' }, auth, registry, 'demo'),
			'data',
		);
	}
	assert.equal(
		catalogCategory(
			{ credentialFree: true },
			{ source: "/** Example: PickAuth<'api_key'> */" },
		),
		'publicdata',
	);
});

it('does not promote a missing plugin during legacy sidebar migration', async (t) => {
	const { syncPluginDocsJson } = await import('./generate-plugin-docs.ts');
	const root = fs.mkdtempSync(path.join(tmpdir(), 'legacy-public-'));
	t.after(() => fs.rmSync(root, { recursive: true, force: true }));
	for (const dir of ['scripts', 'packages', 'docs/plugins/verified']) {
		fs.mkdirSync(path.join(root, dir), { recursive: true });
	}
	fs.writeFileSync(
		path.join(root, 'scripts/plugin-categories.json'),
		JSON.stringify({
			categories: file.categories,
			plugins: { absent: 'publicdata' },
		}),
	);
	fs.writeFileSync(
		path.join(root, 'docs/plugins/verified/overview.mdx'),
		'verified',
	);
	const nav = path.join(root, 'docs/docs.json');
	fs.writeFileSync(
		nav,
		JSON.stringify({
			navigation: {
				tabs: [
					{
						tab: 'Plugins',
						groups: [{ group: 'Plugins', pages: ['plugins/absent/overview'] }],
					},
				],
			},
		}),
	);
	syncPluginDocsJson(root, 'verified', 'Verified', undefined, 'publicdata');
	const { anchors } = JSON.parse(fs.readFileSync(nav, 'utf8')).navigation
		.tabs[0] as { anchors: { anchor: string; groups: object[] }[] };
	const publicGroup = anchors.find((a) => a.anchor === 'Public Data APIs');
	const other = anchors.find((a) => a.anchor === 'Other');
	assert.ok(
		JSON.stringify(publicGroup?.groups).includes('plugins/verified/overview'),
	);
	assert.ok(
		!JSON.stringify(publicGroup?.groups).includes('plugins/absent/overview'),
	);
	assert.ok(JSON.stringify(other?.groups).includes('plugins/absent/overview'));
});

it('ignores authentication examples in prose when checking public eligibility', () => {
	const source = [
		'const example = "PickAuth<\'api_key\'>";',
		"const tip = `PickAuth<'oauth_2'>`;",
		"/* import { PickAuth as Auth } from 'corsair/core'; */",
		"type Label = Auth<'public'>;",
	].join('\n');
	assert.equal(
		catalogCategory({ credentialFree: true }, { source }),
		'publicdata',
	);
});

it('rejects aliased and qualified authentication declarations for public sources', () => {
	for (const source of [
		"import type { PickAuth as Login } from 'corsair/core'; type T = Login<'managed'>;",
		"import * as SDK from 'corsair/core'; type T = SDK.PickAuth<'api_key'>;",
		"type Methods = 'oauth_2'; type T = PickAuth<Methods>;",
	]) {
		assert.throws(
			() => catalogCategory({ credentialFree: true }, { source }),
			/account authentication/,
		);
	}
});

it('uses real default methods and ignores examples in comments and strings', () => {
	const example = [
		"// const defaultAuthType = 'api_key';",
		'const help = "const defaultAuthType = \'managed\';";',
	].join('\n');
	assert.equal(declaredDefaultAuthType(example), undefined);
	assert.equal(
		catalogCategory({ credentialFree: true }, { source: example }),
		'publicdata',
	);
	const source =
		example + "\nconst defaultAuthType: AuthTypes = ('bot_token' as const);";
	assert.equal(declaredDefaultAuthType(source), 'bot_token');
	assert.throws(
		() => catalogCategory({ credentialFree: true }, { source }),
		/account authentication/,
	);
});

it('protects navigation from overlapping generators and releases the lock after errors', async (t) => {
	const { syncPluginDocsJson } = await import('./generate-plugin-docs.ts');
	const root = fs.mkdtempSync(path.join(tmpdir(), 'public-nav-'));
	t.after(() => fs.rmSync(root, { recursive: true, force: true }));
	const docs = path.join(root, 'docs');
	fs.mkdirSync(path.join(root, 'scripts'));
	fs.writeFileSync(
		path.join(root, 'scripts/plugin-categories.json'),
		JSON.stringify(file),
	);
	const nav = path.join(docs, 'docs.json');
	const lock = nav + '.lock';
	for (const id of ['first', 'second']) {
		const dir = path.join(docs, 'plugins', id);
		fs.mkdirSync(dir, { recursive: true });
		fs.writeFileSync(path.join(dir, 'overview.mdx'), id);
	}
	const sync = (id: string, category: string) =>
		syncPluginDocsJson(root, id, id, undefined, category);
	fs.writeFileSync(
		nav,
		JSON.stringify({ navigation: { tabs: [{ tab: 'Plugins', anchors: [] }] } }),
	);
	sync('first', 'publicdata');
	const original = fs.readFileSync(nav, 'utf8');
	fs.writeFileSync(lock, 'another generator');
	assert.throws(() => sync('second', 'data'), /docs.json.*retry/i);
	assert.equal(fs.readFileSync(nav, 'utf8'), original);
	assert.equal(fs.readFileSync(lock, 'utf8'), 'another generator');
	fs.unlinkSync(lock);
	fs.writeFileSync(nav, '{');
	assert.throws(() => sync('first', 'data'), SyntaxError);
	assert.equal(fs.existsSync(lock), false);
	fs.writeFileSync(nav, original);
	sync('first', 'data');
	sync('second', 'data');
	sync('second', 'data');
	assert.equal(fs.existsSync(lock), false);
	const anchors = JSON.parse(fs.readFileSync(nav, 'utf8')).navigation.tabs[0]
		.anchors as { anchor: string; groups: object[] }[];
	const label = file.categories.find((c) => c.id === 'data')?.label;
	const data = JSON.stringify(anchors.find((a) => a.anchor === label)?.groups);
	assert.match(data, /plugins\/first\/overview/);
	assert.match(data, /plugins\/second\/overview/);
	assert.ok(
		!JSON.stringify(
			anchors.filter((a) => a.anchor === 'Public Data APIs'),
		).includes('plugins/first/overview'),
	);
});
