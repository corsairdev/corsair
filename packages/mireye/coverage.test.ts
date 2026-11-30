import { createCorsair } from 'corsair';
import { mireye } from './index';

const plugin = mireye({ key: 'test-key', permissions: { mode: 'open' } });
const { api } = createCorsair({
	plugins: [plugin],
	encryptDataAtRest: false,
}).mireye;
afterEach(() => jest.restoreAllMocks());

type Case = {
	op: string;
	call: (a: typeof api) => Promise<unknown>;
	method: string;
	path: string;
	query?: Record<string, string>;
	json?: unknown;
	idempotencyKey?: string;
	response?: unknown;
	public?: boolean;
};

const point = { lat: 29.3, lng: -94.8 };
const fetchResult = { ...point, fields: {}, partial_failures: [] };
const turn = { conversation_id: 'c_1', turn_id: 't1', status: 'complete' };

const cases: Case[] = [
	{
		op: 'fields.list',
		call: (a) => a.fields.list({}),
		method: 'GET',
		path: '/v1/meta/fields',
		public: true,
		response: { fields: [], presets: {}, us_envelope: {}, billing: {} },
	},
	{
		op: 'fields.listEnrich',
		call: (a) => a.fields.listEnrich({}),
		method: 'GET',
		path: '/v1/enrich/fields',
		response: {
			version: '1',
			pricing: { plan_prices_usd: {} },
			presets: [],
			fields: [],
		},
	},
	{
		op: 'fields.listSearch',
		call: (a) => a.fields.listSearch({}),
		method: 'GET',
		path: '/v1/search/fields',
		response: { version: '1', pricing: { plan_prices_usd: {} }, fields: [] },
	},
	{
		op: 'locations.geocode',
		call: (a) => a.locations.geocode({ address: '1 Main St, Austin, TX' }),
		method: 'POST',
		path: '/v1/geocode',
		json: { address: '1 Main St, Austin, TX' },
		response: point,
	},
	{
		op: 'locations.fetch',
		call: (a) => a.locations.fetch({ ...point, preset: 'terrain' }),
		method: 'POST',
		path: '/v1/fetch',
		json: { ...point, preset: 'terrain' },
		response: fetchResult,
	},
	{
		op: 'locations.fetchBatch',
		call: (a) =>
			a.locations.fetchBatch({
				body: { locations: [point], fields: ['elevation'] },
				idempotencyKey: 'k1',
			}),
		method: 'POST',
		path: '/v1/fetch/batch',
		json: { locations: [point], fields: ['elevation'] },
		idempotencyKey: 'k1',
		response: { fetched_at: 'now', results: [] },
	},
	{
		op: 'locations.enrich',
		call: (a) =>
			a.locations.enrich({
				body: { ...point, fields: ['owner'], max_cost_usd: '0.05' },
				idempotencyKey: 'k2',
			}),
		method: 'POST',
		path: '/v1/enrich',
		json: { ...point, fields: ['owner'], max_cost_usd: '0.05' },
		idempotencyKey: 'k2',
		response: {
			...point,
			resolved_location: { ...point, source: 'coordinate' },
			parcel_match: { status: 'no_match' },
			fields: {},
		},
	},
	{
		op: 'locations.proximity',
		call: (a) =>
			a.locations.proximity({
				body: {
					op: 'distance',
					origins: ['29.3,-94.8'],
					destinations: ['29.4,-94.9'],
					mode: 'straightline',
				},
			}),
		method: 'POST',
		path: '/v1/proximity',
		json: {
			op: 'distance',
			origins: ['29.3,-94.8'],
			destinations: ['29.4,-94.9'],
			mode: 'straightline',
		},
	},
	{
		op: 'parcels.search',
		call: (a) =>
			a.parcels.search({
				body: {
					filters: [{ field: 'state2', op: 'eq', value: 'TX' }],
					limit: 5,
				},
			}),
		method: 'POST',
		path: '/v1/search',
		json: { filters: [{ field: 'state2', op: 'eq', value: 'TX' }], limit: 5 },
		response: { matches: [], next_cursor: null, remarks: [], request_id: 'r' },
	},
	{
		op: 'permits.vocabulary',
		call: (a) => a.permits.vocabulary({}),
		method: 'GET',
		path: '/v1/permits/vocabulary',
	},
	{
		op: 'permits.coverage',
		call: (a) => a.permits.coverage({ state: 'TX', countyFips: '48453' }),
		method: 'GET',
		path: '/v1/permits/coverage',
		query: { state: 'TX', county_fips: '48453' },
	},
	{
		op: 'permits.lookup',
		call: (a) => a.permits.lookup({ id: ['p1'], maxCostUsd: '0.02' }),
		method: 'GET',
		path: '/v1/permits',
		query: { id: 'p1', max_cost_usd: '0.02' },
	},
	{
		op: 'permits.search',
		call: (a) =>
			a.permits.search({ body: { where: { state: 'TX' }, limit: 0 } }),
		method: 'POST',
		path: '/v1/permits/search',
		json: { where: { state: 'TX' }, limit: 0 },
	},
	{
		op: 'permits.stats',
		call: (a) =>
			a.permits.stats({
				body: { where: { county_fips: '48453' }, group_by: 'month' },
			}),
		method: 'POST',
		path: '/v1/permits/stats',
		json: { where: { county_fips: '48453' }, group_by: 'month' },
	},
	{
		op: 'permits.byParcel',
		call: (a) =>
			a.permits.byParcel({
				body: { where: { state: 'TX', county_fips: '48453' }, limit: 0 },
			}),
		method: 'POST',
		path: '/v1/permits/parcels',
		json: { where: { state: 'TX', county_fips: '48453' }, limit: 0 },
	},
	{
		op: 'fieldRequests.create',
		call: (a) =>
			a.fieldRequests.create({
				body: {
					description: 'Distance to the nearest fire station',
					example_locations: [point],
				},
			}),
		method: 'POST',
		path: '/v1/field-requests',
		json: {
			description: 'Distance to the nearest fire station',
			example_locations: [point],
		},
	},
	{
		op: 'fieldRequests.get',
		call: (a) => a.fieldRequests.get({ requestId: 'fr_1' }),
		method: 'GET',
		path: '/v1/field-requests/fr_1',
	},
	{
		op: 'operations.get',
		call: (a) => a.operations.get({ operationId: 'op_1' }),
		method: 'GET',
		path: '/v1/operations/op_1',
	},
	{
		op: 'runs.submit',
		call: (a) =>
			a.runs.submit({
				body: {
					kind: 'fetch_batch',
					request: { locations: [point], fields: ['elevation'] },
				},
			}),
		method: 'POST',
		path: '/v1/runs',
		json: {
			kind: 'fetch_batch',
			request: { locations: [point], fields: ['elevation'] },
		},
	},
	{
		op: 'runs.get',
		call: (a) => a.runs.get({ runId: 'run_1' }),
		method: 'GET',
		path: '/v1/runs/run_1',
	},
	{
		op: 'runs.downloadArtifact',
		call: (a) => a.runs.downloadArtifact({ runId: 'run_1', format: 'geojson' }),
		method: 'GET',
		path: '/v1/runs/run_1/artifacts/geojson',
		response: { type: 'FeatureCollection', features: [] },
	},
	{
		op: 'meta.plans',
		call: (a) => a.meta.plans({}),
		method: 'GET',
		path: '/v1/meta/plans',
	},
	{
		op: 'account.get',
		call: (a) => a.account.get({}),
		method: 'GET',
		path: '/v1/users/me',
	},
	{
		op: 'account.listRequests',
		call: (a) => a.account.listRequests({ limit: 10, cursor: 'c' }),
		method: 'GET',
		path: '/v1/users/me/requests',
		query: { limit: '10', cursor: 'c' },
	},
	{
		op: 'wallet.get',
		call: (a) => a.wallet.get({}),
		method: 'GET',
		path: '/v1/users/me/wallet',
	},
	{
		op: 'wallet.listOperations',
		call: (a) => a.wallet.listOperations({ limit: 5 }),
		method: 'GET',
		path: '/v1/users/me/wallet/operations',
		query: { limit: '5' },
	},
	{
		op: 'wallet.getControls',
		call: (a) => a.wallet.getControls({}),
		method: 'GET',
		path: '/v1/users/me/wallet/controls',
	},
	{
		op: 'billing.get',
		call: (a) => a.billing.get({}),
		method: 'GET',
		path: '/v1/users/me/billing',
	},
	{
		op: 'agent.ask',
		call: (a) =>
			a.agent.ask({
				message: 'Parcels over 100 acres in Loving County, TX',
				maxCostUsd: '0.50',
			}),
		method: 'POST',
		path: '/v1/agent',
		json: {
			message: 'Parcels over 100 acres in Loving County, TX',
			max_cost_usd: '0.50',
		},
		response: turn,
	},
	{
		op: 'agent.getTurn',
		call: (a) => a.agent.getTurn({ conversationId: 'c_1', turnId: 't1' }),
		method: 'GET',
		path: '/v1/agent/c_1/turns/t1',
		response: turn,
	},
	{
		op: 'agent.confirmTurn',
		call: (a) =>
			a.agent.confirmTurn({
				conversationId: 'c_1',
				turnId: 't1',
				maxCostUsd: '0.20',
			}),
		method: 'POST',
		path: '/v1/agent/c_1/turns/t1/confirm',
		json: { max_cost_usd: '0.20' },
		response: turn,
	},
	{
		op: 'agent.cancelTurn',
		call: (a) => a.agent.cancelTurn({ conversationId: 'c_1', turnId: 't1' }),
		method: 'POST',
		path: '/v1/agent/c_1/turns/t1/cancel',
		response: { ...turn, status: 'cancelled' },
	},
	{
		op: 'agent.resumeTurn',
		call: (a) => a.agent.resumeTurn({ conversationId: 'c_1', turnId: 't1' }),
		method: 'POST',
		path: '/v1/agent/c_1/turns/t1/resume',
		response: turn,
	},
	{
		op: 'agent.getResultRows',
		call: (a) =>
			a.agent.getResultRows({
				conversationId: 'c_1',
				resultId: 't1.s1',
				offset: 0,
				limit: 50,
			}),
		method: 'GET',
		path: '/v1/agent/c_1/results/t1.s1/rows',
		query: { offset: '0', limit: '50' },
		response: { columns: [], rows: [], offset: 0, limit: 50, row_count: 0 },
	},
];

it('registers all 34 operations and tests each one', () => {
	const ops = Object.keys(plugin.endpointSchemas ?? {});
	expect(ops).toHaveLength(34);
	expect(cases.map((c) => c.op).sort()).toEqual([...ops].sort());
});

it('marks spending Agent calls destructive and metered lookups read', () => {
	const risk = (op: string) =>
		(plugin.endpointMeta as Record<string, { riskLevel: string }>)[op]
			?.riskLevel;
	for (const op of ['agent.ask', 'agent.confirmTurn', 'agent.resumeTurn']) {
		expect(risk(op)).toBe('destructive');
	}
	for (const op of [
		'locations.enrich',
		'parcels.search',
		'permits.search',
		'locations.proximity',
		'wallet.get',
	]) {
		expect(risk(op)).toBe('read');
	}
	expect(risk('runs.submit')).toBe('write');
	expect(risk('agent.cancelTurn')).toBe('write');
});

it.each(cases)(
	'$op sends $method $path',
	async ({
		call,
		method,
		path,
		query,
		json,
		idempotencyKey,
		response,
		public: isPublic,
	}) => {
		const fetchMock = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(Response.json(response ?? { ok: true }));
		await expect(call(api)).resolves.toBeDefined();
		const [url, init] = fetchMock.mock.calls[0] ?? [];
		const sent = new URL(String(url));
		expect(sent.origin + sent.pathname).toBe(`https://api.mireye.com${path}`);
		expect(init?.method).toBe(method);
		const headers = new Headers(init?.headers);
		expect(headers.get('x-api-key')).toBe(isPublic ? null : 'test-key');
		if (query) expect(Object.fromEntries(sent.searchParams)).toEqual(query);
		if (json !== undefined)
			expect(JSON.parse(String(init?.body))).toEqual(json);
		if (idempotencyKey)
			expect(headers.get('idempotency-key')).toBe(idempotencyKey);
		else expect(headers.has('idempotency-key')).toBe(false);
	},
);

it('keeps batch failures and successes in request order', async () => {
	const response = {
		fetched_at: '2026-11-30T00:00:00Z',
		results: [
			{
				index: 0,
				ok: true,
				lat: 29.3,
				lng: -94.8,
				fields: { elevation: { value: 4.2 } },
				partial_failures: [],
			},
			{ index: 1, ok: false, error: { code: 'address_not_found' } },
		],
	};
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(response));
	await expect(
		api.locations.fetchBatch({
			body: {
				locations: [{ lat: 29.3, lng: -94.8 }, { address: 'Nowhere' }],
				fields: ['elevation'],
			},
		}),
	).resolves.toEqual(response);
});

it('rejects unknown keys in a Search body before sending it', async () => {
	const fetchMock = jest.spyOn(globalThis, 'fetch');
	await expect(
		api.parcels.search({
			body: {
				filters: [{ field: 'state2', op: 'eq', value: 'TX' }],
				// @ts-expect-error Mireye rejects keys it doesn't document
				preset: 'parcel',
			},
		}),
	).rejects.toThrow();
	expect(fetchMock).not.toHaveBeenCalled();
});

it('returns a CSV artifact as text', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		new Response('lat,lng,elevation\n29.3,-94.8,4.2\n', {
			headers: { 'content-type': 'text/csv' },
		}),
	);
	await expect(
		api.runs.downloadArtifact({ runId: 'run_1', format: 'csv' }),
	).resolves.toBe('lat,lng,elevation\n29.3,-94.8,4.2\n');
});

it('refuses a distance matrix over 10,000 pairs before sending it', async () => {
	const fetchMock = jest
		.spyOn(globalThis, 'fetch')
		.mockImplementation(async () => Response.json({ ok: true }));
	const points = (n: number) => Array.from({ length: n }, () => '29.3,-94.8');
	await expect(
		api.locations.proximity({
			body: { op: 'distance', origins: points(101), destinations: points(100) },
		}),
	).rejects.toThrow();
	expect(fetchMock).not.toHaveBeenCalled();
	await api.locations.proximity({
		body: { op: 'distance', origins: points(100), destinations: points(100) },
		idempotencyKey: 'prox-1',
	});
	expect(
		new Headers(fetchMock.mock.calls[0]?.[1]?.headers).get('idempotency-key'),
	).toBe('prox-1');
});

it('accepts the permit shorthand Mireye documents', async () => {
	const fetchMock = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json({ permits: [], next_cursor: null }));
	const body = {
		where: { state: 'FL', county: 'Lee' },
		limit: 5,
		max_cost_usd: 0.15,
	};
	await api.permits.search({ body });
	expect(JSON.parse(String(fetchMock.mock.calls[0]?.[1]?.body))).toEqual(body);
});

it('rejects a permit search answer that is not an object', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json(null));
	await expect(
		api.permits.search({ body: { where: { state: 'TX' }, limit: 0 } }),
	).rejects.toThrow('unexpected response');
});

it('does not cap the Fetch field list locally', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		Response.json({
			lat: 29.3,
			lng: -94.8,
			fields: {},
			partial_failures: [],
		}),
	);
	await expect(
		api.locations.fetch({
			lat: 29.3,
			lng: -94.8,
			fields: Array.from({ length: 51 }, () => 'elevation'),
		}),
	).resolves.toBeDefined();
});

it('keeps the quote on max_cost_too_low and drops non-field names', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		Response.json(
			{
				detail: {
					error: 'max_cost_too_low',
					message: 'The price is above your max_cost_usd.',
					quoted_usd: '0.200000',
					max_cost_usd: '0.10',
					limit_that_fits: 8,
					fields_unknown: ['someone@example.com', 'flood_zone_x'],
				},
			},
			{ status: 402 },
		),
	);
	const error = await api.permits
		.search({
			body: { where: { state: 'TX' }, limit: 25, max_cost_usd: '0.10' },
		})
		.catch((e: unknown) => e);
	expect(error).toMatchObject({
		status: 402,
		body: {
			error: 'max_cost_too_low',
			quoted_usd: '0.200000',
			max_cost_usd: '0.10',
			limit_that_fits: 8,
			fields_unknown: ['flood_zone_x'],
		},
	});
	expect(JSON.stringify(error)).not.toContain('example.com');
});

it('marks field requests destructive because Mireye notifies the callback', () => {
	expect(
		(plugin.endpointMeta as Record<string, { riskLevel: string }>)[
			'fieldRequests.create'
		]?.riskLevel,
	).toBe('destructive');
});

it('reads by-parcel rows and refuses a rows value that is not a list', async () => {
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json({ rows: [{ parcel_id: 'p1' }] }))
		.mockResolvedValueOnce(Response.json({ rows: 'invalid' }))
		.mockResolvedValueOnce(
			Response.json({ rows: [{ parcel_id: 'p1', permit_count: 'invalid' }] }),
		);
	const body = { where: { state: 'TX', county_fips: '48453' }, limit: 1 };
	await expect(api.permits.byParcel({ body })).resolves.toMatchObject({
		rows: [{ parcel_id: 'p1' }],
	});
	await expect(api.permits.byParcel({ body })).rejects.toThrow(
		'unexpected response',
	);
	await expect(api.permits.byParcel({ body })).rejects.toThrow(
		'unexpected response',
	);
});
