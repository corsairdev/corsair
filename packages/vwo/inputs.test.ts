import type { z } from 'zod';
import { vwoEndpointInputSchemas as inputs } from './index';

const good = (id: keyof typeof inputs, value: object) =>
	// Each operation has a schema of its own; here they are read as plain ones.
	(inputs[id] as z.ZodType).safeParse({ account_id: 'current', ...value })
		.success;
const urls = [{ type: 'url', value: 'https://example.org/' }];
const visit = { name: 'a', type: 'visitPage', urls };
const test1 = {
	type: 'ab',
	urls,
	primaryUrl: 'https://example.org/',
	goals: [visit],
};
const flag = {
	name: 'a',
	featureKey: 'a',
	featureType: 'TEMPORARY',
	goals: [{ metricId: 1 }],
};
const holds = (dataType: string, defaultValue: unknown) => ({
	...flag,
	variables: [{ variableName: 'a', dataType, defaultValue }],
});
const goal = (value: object) => ({ campaign_id: 1, name: 'a', ...value });

test.each([
	['campaigns.create', test1],
	[
		'campaigns.create',
		{
			...test1,
			type: 'split',
			variations: [
				{ name: 'a', urls, percentSplit: 33.3 },
				{ name: 'b', urls, percentSplit: 66.7 },
			],
		},
	],
	['goals.create', goal({ type: 'engagement' })],
	['goals.create', goal({ type: 'clickElement', cssSelectors: ['#a'] })],
	['flags.create', holds('float', 1.5)],
	['flags.create', holds('json', { a: 1 })],
	['variations.get', { campaign_id: 1, variation_id: '1,2' }],
	['workspaces.setEnabled', { account_id: 5, enabled: false }],
] as const)('%s takes %j', (id, value) => {
	expect(good(id, value)).toBe(true);
});

test.each([
	['campaigns.create', { ...test1, goals: [] }],
	['campaigns.create', { ...test1, type: 'split' }],
	[
		'campaigns.create',
		{
			...test1,
			type: 'split',
			variations: [{ name: 'a', urls }, { name: 'b' }],
		},
	],
	[
		'campaigns.create',
		{ ...test1, variations: [{ name: 'a', percentSplit: 50 }, { name: 'b' }] },
	],
	[
		'campaigns.create',
		{ ...test1, variations: [{ name: 'a', percentSplit: 50 }] },
	],
	['campaigns.update', { campaign_id: 1 }],
	// An empty list of pages would leave the test without any.
	['campaigns.update', { campaign_id: 1, urls: [] }],
	['campaigns.setStatus', { ids: [], status: 'RUNNING' }],
	['goals.create', goal({ type: 'visitPage' })],
	['goals.create', goal({ type: 'clickElement', urls })],
	['drafts.update', { draft_id: 1, body: { name: 'only this' } }],
	['widgets.update', { widget_id: 1, code: { html: '<p>a</p>' } }],
	['flags.create', holds('int', '10')],
	['flags.create', holds('json', 'a')],
	['flags.update', { feature: 'a' }],
	[
		'flags.create',
		{
			...flag,
			variables: [
				{ id: 1, variableName: 'a', dataType: 'string', defaultValue: 'b' },
			],
		},
	],
	['workspaces.setEnabled', { enabled: false }],
	['workspaces.listActivity', { startTime: 5, endTime: 4 }],
	['attributeLists.replace', { list_id: 1, values: [] }],
	['attributeLists.create', { name: 'a', values: ['a\nb'] }],
	['attributeLists.create', { name: 'a', values: [' '] }],
] as const)('%s refuses %j', (id, value) => {
	expect(good(id, value)).toBe(false);
});
