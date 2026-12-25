import assert from 'node:assert/strict';
import {
	mkdirSync,
	mkdtempSync,
	readFileSync,
	rmSync,
	writeFileSync,
} from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { test } from 'node:test';
import type { PluginDocsIntrospection } from '../packages/corsair/core/inspect/index.ts';
import {
	buildApiMdx,
	buildMainMdx,
	buildWebhooksMdx,
	generatePluginDocsForEntry,
} from './generate-plugin-docs.ts';

const data: PluginDocsIntrospection = {
	pluginId: 'demo',
	db: [],
	webhooks: [],
	api: ['contacts.get', 'contacts.update'].map((shortPath, index) => ({
		path: 'demo.api.' + shortPath,
		shortPath,
		riskLevel: index ? 'write' : 'read',
		input: { kind: 'object', fields: [] },
		output: { kind: 'object', fields: [] },
	})),
};
const options = {
	pluginId: 'demo',
	title: 'Demo',
	exportKey: 'demo',
	npmPackageName: '@corsair-dev/demo',
	frontmatterDescription: 'Contact operations',
	data,
	authTypes: ['api_key'],
	defaultAuthType: 'api_key',
	hasGetCredentials: false,
	deprecationWarning: '',
};
const apiExamples = {
	'Contacts.Get': { args: { id: 41 } },
	'Contacts.Update': { name: 'Fallback' },
	'contacts.update': { name: 'Example' },
};

test('overview and reference use configured arguments for inferred calls, preferring exact keys', () => {
	const overview = buildMainMdx({ ...options, docsConfig: { apiExamples } });
	const reference = buildApiMdx('demo', 'Demo', data, apiExamples).index;
	for (const page of [overview, reference]) {
		assert.ok(page.includes('contacts.get({ id: 41 })'));
		assert.ok(page.includes("contacts.update({ name: 'Example' })"));
	}
});

test('a plugin that runs without a key says which operations need one', () => {
	const connect = {
		fields: { api_key: { needed_for: 'changes' } },
		without_key: 'choice',
		needs_key: ['contacts.update'],
	} as const;
	const docsConfig = {
		connect: { ...connect, needs_key: [...connect.needs_key] },
	};
	const overview = buildMainMdx({ ...options, docsConfig });
	assert.ok(
		overview.includes('- 2 typed API operations, 1 of them without a key'),
	);
	assert.ok(overview.includes('For changes, store `api_key`'));
	const reference = (connect?: typeof docsConfig.connect) =>
		buildApiMdx(
			'demo',
			'Demo',
			data,
			{},
			undefined,
			undefined,
			undefined,
			connect,
		).index;
	assert.ok(
		reference(docsConfig.connect).includes(
			'**Risk:** `read` · **Key:** not needed',
		),
	);
	assert.ok(
		reference(docsConfig.connect).includes(
			'**Risk:** `write` · **Key:** needed',
		),
	);
	assert.ok(!reference().includes('**Key:**'));
});

test('an explicit empty overview example wins over configured API arguments', () => {
	const overview = buildMainMdx({
		...options,
		docsConfig: {
			apiExamples,
			examples: { read: { path: 'contacts.get', args: {} } },
		},
	});
	assert.ok(overview.includes('tenant.demo.api.contacts.get({})'));
	assert.ok(
		overview.includes("tenant.demo.api.contacts.update({ name: 'Example' })"),
	);
});

test('raw overview expressions resolve nested reads through the selected tenant', () => {
	const call =
		"{ ...(await corsair.demo.api.contacts.get({ id: 12 })).data, name: 'corsair.demo' }";
	const overview = buildMainMdx({
		...options,
		docsConfig: { apiExamples: { 'contacts.update': { call } } },
	});
	assert.ok(
		overview.includes(
			"const tenant = corsair.withTenant('acme');\n{\n    const corsair = tenant;\n    await corsair.demo.api.contacts.update(" +
				call +
				');',
		),
	);
});

test('only Iterable maps a processing failure to a retryable 503', () => {
	for (const pluginId of ['dixa', 'iterable']) {
		const page = buildWebhooksMdx(pluginId, pluginId, {
			...data,
			pluginId,
			webhooks: [
				{
					path: pluginId + '.webhooks.event.created',
					payload: { kind: 'object', fields: [] },
					usageExample: '',
				},
			],
		}).index;
		assert.ok(page.includes('result.response.statusCode ?? 400'));
		assert.ok(page.includes('app/api/webhook/route.ts'));
		assert.ok(page.includes('processWebhook(corsair, headers, body, query);'));
		assert.equal(
			page.includes('status === 500 ? 503 : status'),
			pluginId === 'iterable',
		);
		assert.equal(
			page.includes('status: deliveryStatus'),
			pluginId === 'iterable',
		);
	}
});

test('webhook pages are noindex unless the page had Search Console clicks', () => {
	for (const [pluginId, noindex] of [
		['demo', true],
		['xquik', false],
	] as const) {
		const page = buildWebhooksMdx(pluginId, pluginId, {
			...data,
			pluginId,
			webhooks: [
				{
					path: pluginId + '.webhooks.event.created',
					payload: { kind: 'object', fields: [] },
					usageExample: '',
				},
			],
		}).index;
		assert.equal(page.includes('\nrobots: "noindex"\n---'), noindex);
	}
});

test('the API index and overview stay indexed', () => {
	const overview = buildMainMdx({ ...options, docsConfig: { apiExamples } });
	const reference = buildApiMdx('demo', 'Demo', data, apiExamples).index;
	assert.ok(!overview.includes('noindex'));
	assert.ok(!reference.includes('noindex'));
});

test('a public plugin needs only a client and direct API calls', () => {
	const overview = buildMainMdx({
		...options,
		data: { ...data, api: data.api.slice(0, 1) },
		authTypes: [],
		defaultAuthType: undefined,
		docsConfig: { credentialFree: true, apiExamples },
	});
	assert.match(overview, /^sidebarTitle: "Overview"$/m);
	assert.match(overview, /plugins: \[/);
	assert.match(overview, /demo\(\)/);
	assert.match(overview, /await corsair\.demo\.api\.contacts\.get/);
	assert.doesNotMatch(
		overview,
		/withTenant|Hub|CORSAIR_|createLink|authentication|Connect \/ OAuth|better-sqlite3|No write/,
	);
	assert.throws(
		() => buildMainMdx({ ...options, docsConfig: { credentialFree: true } }),
		/Conflicting/,
	);
});
test('key setup lists paired credentials and omits optional fields and secret arguments', () => {
	const overview = buildMainMdx({
		...options,
		docsConfig: {
			connect: {
				fields: {
					api_key: { required: true },
					client_id: { required: true },
					region: {},
				},
			},
		},
	});
	assert.match(overview, /Supply `api_key`, `client_id`/);
	assert.doesNotMatch(overview, /region|api_key=|--tenant|<your-key>/);
	assert.match(overview, /createLink/);
});
test('alternate logins and bot tokens stay out of command lines', () => {
	const alternative = buildMainMdx({
		...options,
		docsConfig: { connect: { instead_of_key: ['repository_id', 'password'] } },
	});
	assert.match(alternative, /Supply `api_key` or `repository_id`, `password`/);
	const bot = buildMainMdx({
		...options,
		authTypes: ['bot_token'],
		defaultAuthType: 'bot_token',
		docsConfig: {},
	});
	assert.match(bot, /Supply `bot_token`/);
	assert.doesNotMatch(bot, /bot_token=|<your-token>/);
});

for (const skipMain of [false, true]) {
	test(
		'returns setup conflicts without deleting old pages (skipMain=' +
			skipMain +
			')',
		async (t) => {
			const root = mkdtempSync(join(tmpdir(), 'public-setup-'));
			t.after(() => rmSync(root, { force: true, recursive: true }));
			const pkg = join(root, 'packages', 'sample');
			const out = join(root, 'docs', 'plugins', 'sample');
			mkdirSync(pkg, { recursive: true });
			mkdirSync(out, { recursive: true });
			const entry = join(pkg, 'index.mjs');
			writeFileSync(
				entry,
				"export function sample(){return {id:'sample',options:{},schema:{version:'1.0.0',entities:{}},endpoints:{},webhooks:{}}}",
			);
			writeFileSync(join(pkg, 'plugin-docs.yaml'), 'credentialFree: true\n');
			for (const page of ['main', 'api-endpoints', 'get-credentials'])
				writeFileSync(join(out, page + '.mdx'), 'before');
			const result = await generatePluginDocsForEntry(root, entry, {
				skipMain,
			});
			assert.ok(!result.ok);
			assert.match(result.error, /Conflicting credential-free/);
			for (const page of ['main', 'api-endpoints', 'get-credentials'])
				assert.equal(readFileSync(join(out, page + '.mdx'), 'utf8'), 'before');
		},
	);
}

test('Jira handlers select the intended receiver without bypassing verification', () => {
	for (const pluginId of ['jira', 'jiraservicemanagement']) {
		const page = buildWebhooksMdx(pluginId, pluginId, {
			...data,
			pluginId,
			webhooks: [
				{
					path: pluginId + '.webhooks.issues.created',
					payload: { kind: 'object', fields: [] },
					usageExample: '',
				},
			],
		}).index;
		assert.ok(
			page.includes(
				"processWebhook(corsair, headers, body, query, { plugin: '" +
					pluginId +
					"' })",
			),
		);
		assert.ok(page.includes('app/api/webhook/' + pluginId + '/route.ts'));
		assert.ok(page.includes('/api/webhook/' + pluginId + '?tenantId=acme'));
		assert.match(page, /dedicated/i);
		assert.match(
			page,
			/shared.*processWebhook\(corsair, headers, body, query\)/i,
		);
		assert.doesNotMatch(page, /hubVerified/);
	}
});
test('setup excludes optional primary keys, including when there is an alternative', () => {
	const render = (
		fields: Record<string, { optional?: boolean; required?: boolean }>,
		instead_of_key?: string[],
	) =>
		buildMainMdx({
			...options,
			docsConfig: { connect: { fields, instead_of_key } },
		});
	const fields = {
		api_key: { optional: true },
		client_id: { required: true },
		client_secret: { required: true },
	};
	assert.match(render(fields), /Supply `client_id`, `client_secret`\./);
	assert.match(
		render(fields, ['client_id', 'client_secret']),
		/Supply `client_id`, `client_secret`\./,
	);
	assert.doesNotMatch(render({ api_key: { optional: true } }), /Supply /);
});

test('invalid Connect credentials fail before the generator touches existing pages', async (t) => {
	const root = mkdtempSync(join(tmpdir(), 'connect-setup-'));
	t.after(() => rmSync(root, { recursive: true, force: true }));
	const pkg = join(root, 'packages', 'demo');
	const out = join(root, 'docs', 'plugins', 'demo');
	mkdirSync(pkg, { recursive: true });
	mkdirSync(out, { recursive: true });
	const entry = join(pkg, 'index.mjs');
	writeFileSync(
		entry,
		"export function demo(){return {id:'demo',options:{authType:'api_key'},authConfig:{api_key:{account:['client_id','client_secret']}},schema:{version:'1.0.0',entities:{}},endpoints:{},webhooks:{}}}",
	);
	const overview = join(out, 'overview.mdx');
	writeFileSync(overview, 'original');
	for (const [settings, pattern] of [
		['instead_of_key: client_id', /connect\.instead_of_key/],
		['instead_of_key: [missing]', /connect\.instead_of_key/],
		[
			'fields: {api_key: {required: true, optional: true}}',
			/connect\.fields\.api_key/,
		],
		['fields: {unknown: {required: true}}', /connect\.fields\.unknown/],
	] as const) {
		writeFileSync(
			join(pkg, 'plugin-docs.yaml'),
			'connect:\n  ' + settings + '\n',
		);
		const result = await generatePluginDocsForEntry(root, entry, {
			skipMain: false,
		});
		assert.ok(!result.ok, settings);
		assert.match(result.error, pattern);
		assert.equal(readFileSync(overview, 'utf8'), 'original');
	}
	writeFileSync(
		join(pkg, 'plugin-docs.yaml'),
		'connect:\n  instead_of_key: [client_id, client_secret]\n',
	);
	assert.ok(
		(await generatePluginDocsForEntry(root, entry, { skipMain: false })).ok,
	);
});

test('Connect uses the declared bot token even when comments show longer PickAuth examples', async (t) => {
	const root = mkdtempSync(join(tmpdir(), 'bot-setup-'));
	t.after(() => rmSync(root, { recursive: true, force: true }));
	const pkg = join(root, 'packages', 'demo');
	mkdirSync(pkg, { recursive: true });
	const entry = join(pkg, 'index.mts');
	writeFileSync(
		entry,
		`
  const pattern = 'https://*.example.org/*';
  /** Example: PickAuth<'api_key' | 'oauth_2'> */
  type PickAuth<T> = T;
  type Options = { authType?: PickAuth<'bot_token'> }; // PickAuth<'api_key' | 'managed'>
  export function demo(){return {id:'demo',options:{authType:'bot_token'},schema:{version:'1.0.0',entities:{}},endpoints:{},webhooks:{}}}
 `,
	);
	const yaml = join(pkg, 'plugin-docs.yaml');
	const overview = join(root, 'docs', 'plugins', 'demo', 'overview.mdx');
	for (const skipMain of [false, true]) {
		writeFileSync(yaml, 'connect:\n  fields: {bot_token: {}}\n');
		const result = await generatePluginDocsForEntry(root, entry, { skipMain });
		assert.deepEqual(result, { ok: true, pluginId: 'demo' });
		const text = readFileSync(overview, 'utf8');
		assert.match(text, /Supply `bot_token`/);
		assert.doesNotMatch(text, /api_key|oauth_2/);
		writeFileSync(yaml, 'connect:\n  fields: {api_key: {}}\n');
		const invalid = await generatePluginDocsForEntry(root, entry, { skipMain });
		assert.ok(!invalid.ok);
		assert.match(invalid.error, /connect\.fields\.api_key/);
		assert.equal(readFileSync(overview, 'utf8'), text);
	}
});

test('the JSM guide binds multiple accounts to configured routes and refuses missing IDs', () => {
	const pluginId = 'jiraservicemanagement';
	const page = buildWebhooksMdx(pluginId, 'Jira Service Management', {
		...data,
		pluginId,
		webhooks: [
			{
				path: pluginId + '.webhooks.issues.created',
				payload: { kind: 'object', fields: [] },
				usageExample: '',
			},
		],
	}).index;
	assert.match(page, /process\.env\.JSM_ACCOUNT_ID/);
	assert.match(page, /process\.env\.JSM_TENANT_ID/);
	assert.match(page, /if \(!tenantId \|\| !accountId\)/);
	assert.match(
		page,
		/plugin: 'jiraservicemanagement', accountId, accountRequired: true/,
	);
	assert.doesNotMatch(page, /query\.accountId|hubVerified/);
});

test('invalid plugin YAML preserves existing pages and navigation in both modes', async (t) => {
	const root = mkdtempSync(join(tmpdir(), 'invalid-yaml-'));
	t.after(() => rmSync(root, { recursive: true, force: true }));
	const pkg = join(root, 'packages', 'demo');
	const out = join(root, 'docs', 'plugins', 'demo');
	mkdirSync(pkg, { recursive: true });
	mkdirSync(out, { recursive: true });
	const entry = join(pkg, 'index.mjs');
	writeFileSync(
		entry,
		"export function demo(){return {id:'demo',options:{authType:'oauth_2'},schema:{version:'1.0.0',entities:{}},endpoints:{},webhooks:{}}}",
	);
	const yaml = join(pkg, 'plugin-docs.yaml');
	const files = [
		'main',
		'overview',
		'api-endpoints',
		'api',
		'database',
		'webhooks',
	].map((name) => join(out, name + '.mdx'));
	mkdirSync(join(root, 'scripts'));
	writeFileSync(
		join(root, 'scripts', 'plugin-categories.json'),
		JSON.stringify({
			categories: [{ id: 'other', label: 'Other' }],
			plugins: {},
		}),
	);
	const nav = join(root, 'docs', 'docs.json');
	const navText = JSON.stringify({
		navigation: { tabs: [{ tab: 'Plugins', groups: [] }] },
	});
	writeFileSync(nav, navText);
	for (const path of files) writeFileSync(path, 'original');
	for (const invalid of [
		'connect: [private-fixture',
		'- invalid',
		'not a mapping',
		'displayName: First\ndisplayName: Second',
		'authInstructions: false',
		'authInstructions: [private-fixture]',
		'authInstructions: { api_key: false }',
		'authInstructions: { oauth_2: [private-fixture] }',
		'factory: { note: [private-fixture] }',
	]) {
		writeFileSync(yaml, invalid);
		for (const skipMain of [false, true]) {
			const result = await generatePluginDocsForEntry(root, entry, {
				skipMain,
			});
			assert.ok(!result.ok);
			assert.match(result.error, /plugin-docs\.yaml/);
			assert.doesNotMatch(result.error, /private-fixture/);
			for (const path of files)
				assert.equal(readFileSync(path, 'utf8'), 'original');
			assert.equal(readFileSync(nav, 'utf8'), navText);
		}
	}
	rmSync(yaml);
	mkdirSync(yaml);
	const unreadable = await generatePluginDocsForEntry(root, entry, {
		skipMain: false,
	});
	assert.ok(!unreadable.ok);
	assert.match(unreadable.error, /plugin-docs\.yaml/);
	for (const path of files)
		assert.equal(readFileSync(path, 'utf8'), 'original');
	rmSync(yaml, { recursive: true });
	for (const source of [
		undefined,
		'',
		'# No overrides',
		'authInstructions:\nfactory:\n  note:',
		'authInstructions: { managed: , oauth_2: Use PKCE. }',
	]) {
		if (source !== undefined) writeFileSync(yaml, source);
		const result = await generatePluginDocsForEntry(root, entry, {
			skipMain: false,
		});
		assert.deepEqual(result, { ok: true, pluginId: 'demo' });
	}
});

test('OAuth setup overrides are independent, escaped and leave API keys alone', () => {
	const multi = { ...options, authTypes: ['managed', 'oauth_2', 'api_key'] };
	const render = (authInstructions?: { managed?: string; oauth_2?: string }) =>
		buildMainMdx({ ...multi, docsConfig: { authInstructions } });
	const baseline = render();
	assert.match(baseline, /Corsair hosts the OAuth app/);
	assert.match(baseline, /\*\*client secret\*\*/);
	assert.equal(render({ managed: '  ', oauth_2: '' }), baseline);
	assert.equal(
		render({ managed: 'Pending <review>' }),
		baseline.replace(
			'No setup required. Corsair hosts the OAuth app for **Demo** — your tenants connect through Hub when they sign in.',
			'Pending &lt;review&gt;',
		),
	);
	const publicClient = render({ oauth_2: 'Use `client_id` with {PKCE}.' });
	assert.match(publicClient, /Use `client_id` with &#123;PKCE&#125;\./);
	assert.match(publicClient, /Corsair hosts the OAuth app/);
	assert.doesNotMatch(publicClient, /client secret/);
	assert.match(
		render({ oauth_2: '> Use your own <client>.\n> A > B.' }),
		/^> Use your own &lt;client&gt;\.\n> A &gt; B\.$/m,
	);
	// Code keeps its own text: a literal &gt; is not turned into a quote.
	assert.match(
		render({ oauth_2: '```html\n&gt; <b>\n> c\n```' }),
		/^```html\n&gt; <b>\n> c\n```$/m,
	);
	const both = render({ managed: 'Pending review.', oauth_2: 'Use PKCE.' });
	assert.doesNotMatch(both, /Corsair hosts the OAuth app|client secret/);
	assert.match(both, /Supply `api_key`/);
	assert.match(both, /Pending review\./);
	assert.match(both, /Use PKCE\./);
});

test('a shared factory note appears once before multiple tabs or inside the only tab', () => {
	const docsConfig = { factory: { note: 'Use the <region> setting.' } };
	const single = buildMainMdx({ ...options, docsConfig });
	const multiple = buildMainMdx({
		...options,
		authTypes: ['api_key', 'managed', 'oauth_2'],
		docsConfig,
	});
	for (const page of [single, multiple])
		assert.equal(page.split('Use the &lt;region&gt; setting.').length, 2);
	assert.ok(
		single.indexOf('Use the &lt;region&gt;') > single.indexOf('<Tab title='),
	);
	assert.ok(
		multiple.indexOf('Use the &lt;region&gt;') <
			multiple.indexOf('<Tab title='),
	);
});
