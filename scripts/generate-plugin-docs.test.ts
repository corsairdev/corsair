import assert from 'node:assert/strict';
import { test } from 'node:test';
import type { PluginDocsIntrospection } from '../packages/corsair/core/inspect/index.ts';
import {
	buildApiMdx,
	buildMainMdx,
	buildWebhooksMdx,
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
