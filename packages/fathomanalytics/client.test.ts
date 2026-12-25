import { createCorsair } from 'corsair/core';
import { send } from './client';
import { fathomanalytics } from './index';

const origin = 'https://api.usefathom.com/v1';
const options = JSON.stringify({ key: 'long-token' });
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

test.each([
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
