import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { describe, it } from 'node:test';
import { parse as parseYaml } from 'yaml';
import {
	listPluginDirs,
	pluginCategoryProblems,
	pluginDocsProblemsIn,
	pluginDocsYamlProblems,
	starterPluginDocsYaml,
} from './plugin-docs-requirements.ts';

describe('pluginDocsYamlProblems', () => {
	it('accepts a real name and description', () => {
		assert.deepEqual(
			pluginDocsYamlProblems(
				'displayName: bunny.net\ndescription: Edge platform API for pull zones, storage zones and DNS zones.\n',
			),
			[],
		);
	});

	it('needs both fields', () => {
		assert.deepEqual(pluginDocsYamlProblems('domain: example.com\n'), [
			'needs a displayName (the provider name as they write it)',
			'needs a description (one sentence on what the plugin covers)',
		]);
	});

	it('rejects placeholders and one-word descriptions', () => {
		assert.deepEqual(
			pluginDocsYamlProblems('displayName: TODO\ndescription: TBD\n'),
			[
				'displayName is still a placeholder',
				'description is still a placeholder',
			],
		);
		assert.match(
			pluginDocsYamlProblems(
				'displayName: Acme\ndescription: Acme API.\n',
			)[0] ?? '',
			/too short/,
		);
	});

	it('accepts ordinary words that spell a marker in lower case', () => {
		assert.deepEqual(
			pluginDocsYamlProblems(
				'displayName: Todoist\ndescription: Task manager API; this plugin reads and edits todo items and projects.\n',
			),
			[],
		);
	});

	it('rejects a shutdown date that is not real, or on a plugin still offered', () => {
		const yaml = (rest: string) =>
			`displayName: Acme\ndescription: Acme orders, customers and invoices over its REST API.\n${rest}`;
		assert.deepEqual(
			pluginDocsYamlProblems(
				yaml("deprecated: true\nshutDownOn: '2026-12-19'\n"),
			),
			[],
		);
		assert.match(
			pluginDocsYamlProblems(
				yaml("deprecated: true\nshutDownOn: '2026-02-31'\n"),
			)[0] ?? '',
			/real YYYY-MM-DD date/,
		);
		assert.match(
			pluginDocsYamlProblems(yaml("shutDownOn: '2026-12-19'\n"))[0] ?? '',
			/needs `deprecated: true`/,
		);
	});

	it('reports YAML it cannot parse', () => {
		assert.match(
			pluginDocsYamlProblems('displayName: [unclosed\n')[0] ?? '',
			/not valid YAML/,
		);
		assert.deepEqual(pluginDocsYamlProblems('- a\n- b\n'), [
			'must be a YAML mapping',
		]);
	});
});

describe('starterPluginDocsYaml', () => {
	it('starts with the name and fails until the description is written', () => {
		const text = starterPluginDocsYaml('GoogleCalendar');
		assert.match(text, /^displayName: "GoogleCalendar"$/m);
		assert.deepEqual(pluginDocsYamlProblems(text), [
			'description is still a placeholder',
		]);
	});

	it('keeps names with YAML punctuation whole', () => {
		for (const name of ['Acme: Cloud', 'Acme #1', '"Quoted" Inc', 'yes']) {
			// The parser may turn a bare `yes` into a boolean, which is the bug
			// this test guards against, so the field is checked, not assumed.
			const doc = parseYaml(starterPluginDocsYaml(name)) as {
				displayName: unknown;
			};
			assert.equal(doc.displayName, name);
		}
	});
});

describe('pluginDocsProblemsIn and listPluginDirs', () => {
	it('checks each plugin folder and skips the non-plugin packages', () => {
		const root = fs.mkdtempSync(path.join(os.tmpdir(), 'plugin-docs-'));
		for (const dir of ['corsair', 'frpc-linux-x64', 'good', 'missing']) {
			fs.mkdirSync(path.join(root, dir));
		}
		fs.writeFileSync(
			path.join(root, 'good', 'plugin-docs.yaml'),
			'displayName: Good\ndescription: Good API for widgets, gadgets and the rest of it.\ncategory: developer\n',
		);
		assert.deepEqual(listPluginDirs(root).sort(), ['good', 'missing']);
		assert.deepEqual(listPluginDirs(root, ['good', 'good']), ['good']);
		for (const id of ['corsair', 'frpc-linux-x64', '../good', 'typo']) {
			assert.throws(() => listPluginDirs(root, ['good', id]), /Unknown plugin/);
		}
		assert.deepEqual(pluginDocsProblemsIn(path.join(root, 'good')), []);
		assert.deepEqual(pluginDocsProblemsIn(path.join(root, 'missing')), [
			'Missing plugin-docs.yaml',
		]);
		fs.rmSync(root, { recursive: true, force: true });
	});
});

describe('pluginCategoryProblems', () => {
	const file = {
		categories: [
			{ id: 'chat', label: 'Chat and messaging' },
			{ id: 'other', label: 'Other' },
		],
		plugins: { slack: 'chat' },
	};
	it('accepts a plugin already in plugin-categories.json', () => {
		assert.deepEqual(pluginCategoryProblems('slack', undefined, file), []);
	});
	it('accepts a known category in plugin-docs.yaml', () => {
		assert.deepEqual(pluginCategoryProblems('pumble', 'chat', file), []);
	});
	it('asks a new plugin for a category, naming the ids', () => {
		const [problem] = pluginCategoryProblems('pumble', undefined, file);
		assert.match(problem ?? '', /needs a category.*chat, other/);
	});
	it('refuses an unknown or placeholder category', () => {
		assert.match(
			pluginCategoryProblems('pumble', 'TODO', file)[0] ?? '',
			/not one of: chat, other/,
		);
		assert.match(
			pluginCategoryProblems('slack', 'chats', file)[0] ?? '',
			/not one of/,
		);
	});
	it('the starter file fails until a category is picked', () => {
		const text = starterPluginDocsYaml('Pumble');
		assert.match(text, /^category: TODO$/m);
	});
});
