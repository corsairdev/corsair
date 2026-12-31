import { createCorsair } from 'corsair/core';
import { send } from './client';
import { fathomanalytics } from './index';

const origin = 'https://api.usefathom.com/v1';
const options = JSON.stringify({ key: 'long-token' });
// Mock replies have different shapes, so no single stricter body type fits them all.
const json = (body: unknown, status = 200) => Response.json(body, { status });
const mock = jest.spyOn(globalThis, 'fetch');
beforeEach(() => {
	mock.mockReset();
});
afterAll(() => {
	mock.mockRestore();
});
const app = () =>
	createCorsair({ plugins: [fathomanalytics({ key: 'long-token' })] })
		.fathomanalytics.api;
const asked = () => {
	const [url, init] = mock.mock.calls[0] ?? [];
	return {
		url: String(url),
		query: Object.fromEntries(new URL(String(url)).searchParams),
		body: init?.body && JSON.parse(String(init.body)),
	};
};
const site = { id: 'CDBUGS', object: 'site', name: 'Acme', sharing: 'none' };
const rows = [{ pathname: '/', pageviews: '12', bounce_rate: null }];

test('asks for the traffic of one site', async () => {
	mock.mockResolvedValue(json(rows));
	const reply = await app().reports.traffic({
		site_id: 'CDBUGS',
		aggregates: ['pageviews', 'bounce_rate'],
		field_grouping: ['pathname', 'country_code'],
		sort_by: 'pageviews:desc',
		date_from: '2026-11-01 00:00:00',
		limit: 20,
		filters: [
			{ property: 'pathname', operator: 'is not', value: '/a,b&c' },
			{ property: 'country_code', operator: 'is', value: 'GB' },
		],
	});
	expect(reply).toEqual(rows);
	expect(asked().url.split('?')[0]).toBe(`${origin}/aggregations`);
	expect(asked().query).toEqual({
		entity: 'pageview',
		entity_id: 'CDBUGS',
		aggregates: 'pageviews,bounce_rate',
		field_grouping: 'pathname,country_code',
		sort_by: 'pageviews:desc',
		date_from: '2026-11-01 00:00:00',
		limit: '20',
		filters:
			'[{"property":"pathname","operator":"is not","value":"/a,b&c"},{"property":"country_code","operator":"is","value":"GB"}]',
	});
});

test('asks for an event by its name', async () => {
	mock.mockResolvedValue(json([{ conversions: '3', value: '4500' }]));
	await app().reports.events({
		site_id: 'CDBUGS',
		entity_name: 'Purchase & more',
		aggregates: ['conversions', 'value'],
	});
	expect(asked().query).toEqual({
		entity: 'event',
		site_id: 'CDBUGS',
		entity_name: 'Purchase & more',
		aggregates: 'conversions,value',
	});
});

test('keeps rows whose own fields look like a refusal', async () => {
	mock.mockResolvedValue(json([{ pathname: '/error', visits: '1' }]));
	await expect(
		send(options, 'reports.traffic', { site_id: 'A', aggregates: ['visits'] }),
	).resolves.toEqual([{ pathname: '/error', visits: '1' }]);
});

test('creates a site that nobody else can see', async () => {
	mock.mockResolvedValue(json(site));
	await app().sites.create({ name: 'Acme' });
	expect(asked()).toMatchObject({
		url: `${origin}/sites`,
		body: { name: 'Acme', sharing: 'none' },
	});
});

test('changes only what is given', async () => {
	mock.mockResolvedValue(json(site));
	await app().sites.update({ site_id: 'CDBUGS', multi_domain: false });
	expect(asked().body).toEqual({ multi_domain: false });
});

test('reports sharing only as the answer has it', async () => {
	const ask = (sharing: 'none' | 'public') =>
		app().sites.setSharing({ site_id: 'CDBUGS', sharing });
	mock.mockImplementation(async () => json({ ...site, sharing: 'public' }));
	await expect(ask('public')).resolves.toMatchObject({ sharing: 'public' });
	await expect(ask('none')).rejects.toThrow(
		'that sharing is none now, but public. Check the outcome',
	);
	mock.mockImplementation(async () => json({ id: 'CDBUGS' }));
	await expect(ask('none')).rejects.toThrow(
		'that sharing is none now. Check the outcome',
	);
});

test.each([
	['sites.delete', () => app().sites.delete({ site_id: 'A' }), 'deleted'],
	[
		'milestones.delete',
		() => app().milestones.delete({ site_id: 'A', milestone_id: 'b' }),
		'deleted',
	],
	[
		'events.resetCurrency',
		() => app().events.resetCurrency({ site_id: 'A', name: 'Buy' }),
		'deleted',
	],
	[
		'events.setCurrency',
		() =>
			app().events.setCurrency({ site_id: 'A', name: 'Buy', currency: 'euro' }),
		'updated',
	],
] as const)(
	'%s is done only when the answer says so',
	async (_, ask, field) => {
		mock.mockImplementation(async () => json({ id: 'A', [field]: false }));
		await expect(ask()).rejects.toThrow(
			'does not say that it is done. Check the outcome',
		);
		mock.mockImplementation(async () => json({ id: 'A', [field]: true }));
		await expect(ask()).resolves.toMatchObject({ [field]: true });
	},
);

test('asks for details only when they are wanted', async () => {
	mock.mockImplementation(async () => json({ total: 3 }));
	await app().reports.currentVisitors({ site_id: 'A', detailed: false });
	expect(asked().query).toEqual({ site_id: 'A' });
	mock.mockClear();
	await app().reports.currentVisitors({ site_id: 'A', detailed: true });
	expect(asked().query).toEqual({ site_id: 'A', detailed: 'true' });
});

const report = (more: object) => () =>
	app().reports.traffic({ site_id: 'A', aggregates: ['visits'], ...more });
test('takes an hourly report of a week, sorted by time', async () => {
	mock.mockResolvedValue(json([]));
	await report({
		date_grouping: 'hour',
		date_from: '2026-11-01 00:00:00',
		date_to: '2026-11-08 00:00:00',
		sort_by: 'timestamp:asc',
	})();
	expect(asked().query).toMatchObject({
		date_grouping: 'hour',
		sort_by: 'timestamp:asc',
	});
});

test.each([
	['a day that does not exist', report({ date_from: '2026-02-31 00:00:00' })],
	['a time that does not exist', report({ date_to: '2026-02-01 25:61:00' })],
	[
		'an end before the start',
		report({
			date_from: '2026-02-02 00:00:00',
			date_to: '2026-02-01 00:00:00',
		}),
	],
	['hours without a start', report({ date_grouping: 'hour' })],
	[
		'hours over more than a week',
		report({
			date_grouping: 'hour',
			date_from: '2026-11-01 00:00:00',
			date_to: '2026-11-08 00:00:01',
		}),
	],
	[
		'hours from long ago until now',
		report({ date_grouping: 'hour', date_from: '2024-11-01 00:00:00' }),
	],
	[
		'a sort by a field that is not in the report',
		report({ sort_by: 'conversions:desc' }),
	],
	['a sort by time without periods', report({ sort_by: 'timestamp:asc' })],
	[
		'a milestone on a day that does not exist',
		() =>
			app().milestones.create({
				site_id: 'A',
				name: 'Launch',
				milestone_date: '2026-02-31',
			}),
	],
	['nothing to change', () => app().sites.update({ site_id: 'A' })],
	[
		'several domains without a choice',
		() => app().sites.create({ name: 'A', multi_domain: true }),
	],
	[
		'a private site without a password',
		() => app().sites.setSharing({ site_id: 'A', sharing: 'private' }),
	],
	[
		'a password for a public site',
		() =>
			app().sites.setSharing({
				site_id: 'A',
				sharing: 'public',
				share_password: 'secret',
			}),
	],
	[
		'a pattern on a country',
		() =>
			app().reports.traffic({
				site_id: 'A',
				aggregates: ['visits'],
				filters: [
					{ property: 'country_code', operator: 'is like', value: 'G*' },
				],
			}),
	],
	[
		'both cursors',
		() => app().sites.list({ starting_after: 'A', ending_before: 'B' }),
	],
	[
		'a milestone with a time',
		() =>
			app().milestones.create({
				site_id: 'A',
				name: 'Launch',
				milestone_date: '2024-01-15 00:00:00',
			}),
	],
])('refuses %s', async (_, ask) => {
	await expect(ask()).rejects.toThrow();
	expect(mock).not.toHaveBeenCalled();
});

test.each([
	[401, { message: 'Unauthenticated.' }, 'the API token was not accepted'],
	[
		400,
		{ error: "This token doesn't have permission to access this endpoint" },
		'does not have the permission',
	],
	[403, { error: 'Buy more sites at long-token' }, 'number of sites'],
	[
		400,
		{ error: 'Something else' },
		'locked for an unpaid invoice or for going over its plan',
	],
	[400, { errors: { name: ['The name field is required.'] } }, 'Check name.'],
	[
		429,
		{ error: { code: 'api_concurrency_limit_reached', limit: 5 } },
		'at the same time',
	],
])('explains %s', async (status, body, text) => {
	mock.mockImplementation(async () => json(body, status));
	const failure = send(options, 'sites.create', { name: 'A' });
	await expect(failure).rejects.toThrow(text);
	await expect(failure).rejects.not.toThrow('long-token');
});
