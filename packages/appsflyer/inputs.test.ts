import type { z } from 'zod';
import { appsflyerEndpointInputSchemas as inputs } from './index';

const good = (id: keyof typeof inputs, value: object) =>
	// Each operation has a schema of its own; here they are read as plain ones.
	(inputs[id] as z.ZodType).safeParse(value).success;
const span = { app_id: 'a', from: '2026-12-01', to: '2026-12-02' };
const master = { app_ids: ['a'], groupings: ['pid'], kpis: ['installs'] };
const listed = { platform: 'ios', time_zone: 'UTC', currency: 'USD' };
const cost = {
	date: '2026-12-01',
	app_id: 'id1',
	media_source: 'network_int',
	campaign_id: '42',
	campaign_name: 'spring',
	currency: 'USD',
	spend: 1,
};
const parts = (...ratios: (number | undefined)[]) => ({
	audience_id: 1,
	connections: ratios.map((split_ratio, i) => ({
		integration_id: i + 1,
		...(split_ratio === undefined ? {} : { split_ratio }),
	})),
});

test.each([
	['rawReports.installs', { ...span, from: '2026-12-01 21:45' }],
	['rawReports.installs', { ...span, to: '2026-12-01 21:45:10' }],
	['rawReports.installs', { ...span, media_source: 'x', category: 'standard' }],
	['reports.master', { ...master, from: '2026-12-01', to: '2026-12-31' }],
	[
		'reports.master',
		{ ...master, app_ids: ['all'], from: '2026-12-01', to: '2026-12-01' },
	],
	['audiences.setPartners', parts(40, 60)],
	['audiences.setPartners', parts(undefined, undefined)],
	['apps.create', { ...listed, status: 'pending', app_id: '123456789' }],
	[
		'auditLogs.list',
		{
			limit: 1,
			offset: 0,
			from_date: '2026-12-01T21:45:00',
			to_date: '2026-12-01',
		},
	],
	[
		'costs.upload',
		{
			app_id: 'id1',
			costs: [
				{
					...cost,
					adset_id: '7',
					adset_name: 'x',
					channel: 'c',
					keywords: 'k',
				},
			],
		},
	],
	[
		'clickSigning.getReport',
		{
			'signature-version': 'v2',
			'start-date': '2026-12-01T10',
			'end-date': '2026-12-01T11',
		},
	],
] as const)('%s takes %j', (id, value) => {
	expect(good(id, value)).toBe(true);
});

test.each([
	['rawReports.installs', { ...span, from: '2026-02-30' }],
	['rawReports.installs', { ...span, from: '2026-12-03' }],
	['rawReports.installs', { ...span, from: '2026-12-01 25:00' }],
	['rawReports.installs', { ...span, media_source: 'x' }],
	['rawReports.installs', { ...span, maximum_rows: 5 }],
	['reports.daily', { ...span, from: '2026-02-30' }],
	['reports.master', { ...master, from: '2026-12-01', to: '2027-01-01' }],
	// An empty list must never mean everything.
	[
		'reports.master',
		{ ...master, app_ids: [], from: '2026-12-01', to: '2026-12-01' },
	],
	['skan.listPartnerSchemas', { app_id: [] }],
	['adRevenue.deleteIntegrations', { app_ids: ['a'], network: [] }],
	['adRevenue.deleteIntegrations', { app_ids: ['a'] }],
	['adRevenue.deleteAllIntegrations', { app_ids: ['all'] }],
	['adRevenue.deleteAllIntegrations', { app_ids: ['a,b'] }],
	['netRevenue.deleteCommissionRates', { app_ids: ['ALL'] }],
	['users.delete', { emails: [] }],
	['audiences.setPartners', parts()],
	['audiences.setPartners', parts(40, 50)],
	['audiences.setPartners', parts(100, undefined)],
	['audiences.setSplitPartners', { audience_id: 1, connections: [] }],
	[
		'audiences.replacePeople',
		{ import_key: 'k', platform: 'ios', devices: [] },
	],
	[
		'audiences.addPeople',
		{
			import_key: 'k',
			platform: 'ios',
			devices: [{ app_id: 'a', emails: 'x' }],
		},
	],
	['pushApi.update', { app_id: 'a', endpoints: [] }],
	['apps.create', { ...listed, status: 'available' }],
	['apps.create', { ...listed, status: 'out_of_store', app_id: 'a' }],
	['apps.updateSettings', { app_id: 'a', platform: 'ios' }],
	['auditLogs.list', { limit: 1, offset: 0, to_date: '2026-12-01' }],
	[
		'auditLogs.list',
		{
			limit: 1,
			offset: 0,
			from_date: '2026-12-01 21:45',
			to_date: '2026-12-02',
		},
	],
	[
		'auditLogs.list',
		{ limit: 1, offset: 0, from_date: '2026-12-03', to_date: '2026-12-02' },
	],
	['costs.upload', { app_id: 'id1', costs: [{ ...cost, adset_name: 'x' }] }],
	[
		'clickSigning.getReport',
		{
			'signature-version': 'v2',
			'start-date': '2026-02-30T10',
			'end-date': '2026-12-01T11',
		},
	],
] as const)('%s refuses %j', (id, value) => {
	expect(good(id, value)).toBe(false);
});
