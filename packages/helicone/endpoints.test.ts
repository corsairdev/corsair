// Fixtures span different operations and include invalid payloads. Each case checks its own schema or expected result.
// A promise may reject with any value. Check the failure before inspecting its fields.
import { randomBytes } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { createCorsair } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { endpointMeta, endpointSchemas } from './endpoints';
import { routes } from './endpoints/routes';
import { helicone } from './index';

type Id = keyof typeof endpointMeta;
type Case = {
	id: Id;
	args: Record<string, unknown>;
	response: unknown;
	path: string;
	method: string;
	status: number;
	risk: string;
};
const cases: Case[] = JSON.parse(
	readFileSync(join(__dirname, 'wire-cases.json'), 'utf8'),
);
const key = randomBytes(24).toString('hex');
const plugin = helicone({
	key,
	region: 'us',
	permissions: { mode: 'open' },
});
const api = createCorsair({ plugins: [plugin] }).helicone.api;
// Fixtures include deliberately malformed inputs. Resolve the public operation
// at runtime and let its own schema validate the values and response.
function call(id: Id, args: object): Promise<unknown> {
	const [group, action] = id.split('.');
	if (!group || !action || !Object.hasOwn(api, group))
		throw new Error('Missing fixture group');
	const resource: unknown = Reflect.get(api, group);
	if (
		!resource ||
		typeof resource !== 'object' ||
		!Object.hasOwn(resource, action)
	)
		throw new Error('Missing fixture operation');
	const method: unknown = Reflect.get(resource, action);
	if (typeof method !== 'function') throw new Error('Expected an endpoint');
	return method(args);
}
const mock = jest
	.spyOn(globalThis, 'fetch')
	.mockRejectedValue(new Error('Offline'));
afterEach(() => mock.mockReset().mockRejectedValue(new Error('Offline')));
afterAll(() => mock.mockRestore());
function reply(data: unknown, status: number) {
	return new Response(status === 204 ? null : JSON.stringify(data), { status });
}
it('has an independent transport case for every operation', () => {
	expect(cases.map((c) => c.id).sort()).toEqual(
		Object.keys(endpointMeta).sort(),
	);
});
it.each(cases)(
	'$id validates the response, parameters, authorization and risk level',
	async (c) => {
		mock.mockResolvedValueOnce(reply(c.response, c.status));
		const result = await call(c.id, c.args);
		expect(endpointSchemas[c.id].output.safeParse(result).success).toBe(true);
		const [target, init] = mock.mock.calls[0]!;
		const url = new URL(String(target));
		expect(url.origin + url.pathname).toBe('https://api.helicone.ai' + c.path);
		// Identify path variables from the template, independent of the query
		// the transport sent. The full path is checked against the fixture above.
		const pathNames = new Set(
			Array.from(routes[c.id].path.matchAll(/\{(\w+)\}/g), (match) => match[1]),
		);
		const expected = new URLSearchParams();
		for (const [name, value] of Object.entries(c.args)) {
			if (name === 'body' || value == null || pathNames.has(name)) continue;
			for (const item of Array.isArray(value) ? value : [value])
				expected.append(
					name,
					typeof item === 'object' ? JSON.stringify(item) : String(item),
				);
		}
		expected.sort();
		url.searchParams.sort();
		expect([...url.searchParams]).toEqual([...expected]);
		expect(init).toMatchObject({
			method: c.method,
			redirect: 'manual',
			credentials: 'omit',
		});
		expect(init?.body ? JSON.parse(String(init.body)) : undefined).toEqual(
			c.args.body,
		);
		const h = new Headers(init?.headers);
		expect(h.get('authorization')).toBe(
			['/v1/models', '/v1/models/multimodal'].includes(c.path)
				? null
				: 'Bearer ' + key,
		);
		expect(endpointMeta[c.id].riskLevel).toBe(c.risk);
		mock.mockResolvedValueOnce(new Response('invalid JSON'));
		await expect(call(c.id, c.args)).rejects.toThrow('Invalid or empty');
		expect(mock).toHaveBeenCalledTimes(2);
	},
);
it('limits each credential fallback to an implicit default account', async () => {
	const scope = { tenantId: 'default', hasExplicitAccount: false };
	const resolve = (s: object, keys?: object, op = 'requests.count') =>
		plugin.keyBuilder!(
			{ ...s, keys, meteredOperationId: op } as never,
			'endpoint',
		);
	const saved = randomBytes(24).toString('hex');
	expect(JSON.parse(await resolve(scope))).toMatchObject({ key });
	expect(
		JSON.parse(
			await resolve(scope, {
				get_api_key: async () => saved,
				get_region: async () => null,
			}),
		),
	).toEqual({ key: saved, region: 'us' });
	for (const s of [
		{},
		{ tenantId: 'default' },
		{ ...scope, tenantId: 'other' },
		{ ...scope, hasExplicitAccount: true },
	]) {
		await expect(resolve(s)).rejects.toThrow();
	}

	expect(mock).not.toHaveBeenCalled();
});
it.each([301, 401, 403, 429, 500])(
	'preserves HTTP %i, hides echoed credentials and does not replay the request',
	async (status) => {
		const c = cases.find((x) => x.risk === 'destructive') ?? cases[0]!;
		mock.mockResolvedValueOnce(
			new Response(key, { status, headers: { 'Retry-After': '120' } }),
		);
		const error = await call(c.id, c.args).catch((e: unknown) => e);
		expect(error).toBeInstanceOf(ApiError);
		expect(error).toMatchObject({ status, retryAfter: 120000 });
		expect(JSON.stringify(error)).not.toContain(key);
		expect(mock).toHaveBeenCalledTimes(1);
	},
);

it('rejects empty success bodies and malformed input before a second request', async () => {
	const c = cases[0]!;
	mock.mockResolvedValueOnce(new Response(''));
	await expect(call(c.id, c.args)).rejects.toThrow();
	await expect(call(c.id, { ...c.args, unexpected: true })).rejects.toThrow();
	expect(mock).toHaveBeenCalledTimes(1);
});

it('rejects invalid path segments before sending credentials', async () => {
	const c = cases.find((c) => routes[c.id].path.includes('{'))!;
	const name = routes[c.id].path.match(/\{(\w+)\}/)![1]!;
	for (const value of ['..', '.', 'a/b', 'a\\b', 'a\u007f', ''])
		await expect(call(c.id, { ...c.args, [name]: value })).rejects.toThrow();
	expect(mock).not.toHaveBeenCalled();
});

import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';

it('checks the saved connection with the same read as the live suite', async () => {
	mock.mockResolvedValueOnce(Response.json({ data: 1, error: null }));
	const { db, cleanup } = createTestDatabase();
	try {
		await createIntegrationAndAccount(db, 'helicone');
		const { helicone: account } = createCorsair({
			plugins: [helicone()],
			database: db,
			kek: randomBytes(32).toString('base64'),
		});
		await account.keys.issue_new_dek();
		await account.keys.set_api_key(key);
		await account.keys.set_region('us');
		const result = await account.api.requests.count({
			body: { filter: 'all' },
		});
		expect(result).toBeDefined();
	} finally {
		cleanup();
	}
});

it('routes European dashboard URLs to the EU API and rejects foreign hosts', async () => {
	const count = (region: string) =>
		createCorsair({
			plugins: [helicone({ key, region })],
		}).helicone.api.requests.count({ body: { filter: 'all' } });
	await expect(count('https://eu.helicone.ai.example.org/')).rejects.toThrow();
	expect(mock).not.toHaveBeenCalled();
	mock.mockResolvedValueOnce(Response.json({ data: 0, error: null }));
	expect(await count('https://eu.helicone.ai/dashboard')).toEqual({
		data: 0,
		error: null,
	});
	expect(mock.mock.calls[0]![0]).toBe(
		'https://eu.api.helicone.ai/v1/request/count/query',
	);
});

it('preserves request and response bodies for a US dashboard', async () => {
	const client = createCorsair({
		plugins: [
			helicone({
				key,
				region: 'https://us.helicone.ai/dashboard?tab=recent#log',
			}),
		],
	}).helicone;
	const data = {
		request_id: 'record',
		request_body: { prompt: 'private input' },
		response_body: { text: 'private output' },
		headers: { label: 'kept' },
	};
	mock.mockResolvedValueOnce(Response.json({ data, error: null }));
	const result = await client.api.requests.get({ requestId: 'record' });
	expect(result.data).toMatchObject({
		request_body: data.request_body,
		response_body: data.response_body,
		headers: data.headers,
	});
	expect(JSON.stringify(result)).not.toContain(key);
	expect(mock.mock.calls[0]?.[0]).toBe(
		'https://api.helicone.ai/v1/request/record',
	);
});
it('accepts an empty property and session search', () => {
	expect(
		endpointSchemas['requests.setProperty'].input.safeParse({
			requestId: 'record',
			body: { key: 'status', value: '' },
		}).success,
	).toBe(true);
	expect(
		endpointSchemas['sessions.count'].input.safeParse({
			body: {
				search: '',
				timeFilter: { startTimeUnixMs: 1, endTimeUnixMs: 2 },
				timezoneDifference: 0,
				filter: 'all',
			},
		}).success,
	).toBe(true);
});
it('accepts the published query for requests.query', () => {
	expect(
		endpointSchemas['requests.query'].input.safeParse({
			body: {
				filter: {},
				isCached: false,
				limit: 10,
				offset: 0,
				sort: { created_at: 'desc' },
				isScored: false,
				isPartOfExperiment: false,
			},
		}).success,
	).toBe(true);
});
it('accepts the published query for requests.queryAnalytics', () => {
	expect(
		endpointSchemas['requests.queryAnalytics'].input.safeParse({
			body: {
				filter: {},
				isCached: false,
				limit: 10,
				offset: 0,
				sort: { created_at: 'desc' },
				isScored: false,
				isPartOfExperiment: false,
			},
		}).success,
	).toBe(true);
});
it('parses the dashboard query example', () => {
	expect(
		endpointSchemas['dashboard.getScoresOverTime'].input.safeParse({
			body: {
				userFilter: 'all',
				timeFilter: { start: '2024-01-01', end: '2024-01-31' },
				dbIncrement: 'day',
				timeZoneDifference: 0,
			},
		}).success,
	).toBe(true);
});
it('accepts empty listing filters and recursive JSON dataset values', () => {
	expect(
		endpointSchemas['promptVersions.list'].input.safeParse({
			body: { pageSize: 10, page: 1, tagsFilter: [], search: '' },
		}).success,
	).toBe(true);
	expect(
		endpointSchemas['datasets.updateRequest'].input.safeParse({
			datasetId: 'd',
			requestId: 'r',
			body: {
				requestBody: null,
				responseBody: ['', null, { value: ['', null] }],
			},
		}).success,
	).toBe(true);
});
it('accepts only a null success error and returns sanitized webhooks', async () => {
	expect(
		endpointSchemas['webhooks.create'].output.safeParse({ data: {}, error: 1 })
			.success,
	).toBe(false);
	const entry = {
		id: '1',
		config: '{}',
		version: 'v1',
		destination: 'https://example.org',
		created_at: '2026-12-12',
	};
	mock.mockResolvedValueOnce(
		Response.json({ data: [{ ...entry, hmac_key: key }], error: null }),
	);
	expect(await api.webhooks.list({})).toEqual({ data: [entry], error: null });
});
it.each(['property.hideProperty', 'property.restoreProperty'] as const)(
	'accepts the live receipt for %s',
	async (id) => {
		const c = cases.find((c) => c.id === id)!;
		mock.mockResolvedValueOnce(
			Response.json({ data: { ok: true }, error: null }),
		);
		expect(await call(id, c.args)).toEqual({ data: { ok: true }, error: null });
	},
);
it('accepts empty typed trace receipts and refuses implicit deployment', async () => {
	const c = cases.find((c) => c.id === 'trace.logTyped')!;
	mock.mockResolvedValueOnce(new Response(null, { status: 200 }));
	expect(await call(c.id, c.args)).toBeNull();
	const draft = cases.find((c) => c.id === 'promptVersions.updatePrompt')!;
	expect(
		endpointSchemas['promptVersions.updatePrompt'].input.safeParse({
			...draft.args,
			body: { ...(draft.args.body as object), environment: 'production' },
		}).success,
	).toBe(false);
});
it('supports bare US dashboard hosts and missing optional prompt inputs and tags', async () => {
	const account = createCorsair({
		plugins: [helicone({ key, region: 'us.helicone.ai' })],
	}).helicone;
	mock.mockResolvedValueOnce(Response.json({ data: null, error: null }));
	expect(
		(await account.api.sessions.getTag({ sessionId: '1' })).data,
	).toBeNull();
	mock.mockResolvedValueOnce(Response.json({ data: null, error: null }));
	expect(
		(await account.api.requests.getInputs({ requestId: '1' })).data,
	).toBeNull();
});

it('keeps customer-authored links and verification text intact when reusing a recorded prompt', async () => {
	const message =
		'https://example.com/reset-password/{{token}}?token=abc your verification code is 123456';
	const body = { messages: [{ role: 'user', content: message }] };
	mock.mockResolvedValueOnce(
		Response.json({
			data: {
				request_id: 'one',
				request_body: body,
				response_body: { text: message },
			},
			error: null,
		}),
	);
	const record = await api.requests.get({
		requestId: 'one',
		includeBody: true,
	});
	expect(record.data.request_body).toEqual(body);
	expect(record.data.response_body).toEqual({ text: message });
	mock.mockResolvedValueOnce(
		Response.json({
			data: { id: 'prompt', prompt_version_id: 'version' },
			error: null,
		}),
	);
	await api.prompt.create({
		body: {
			userDefinedId: 'demo',
			metadata: {},
			prompt: record.data.request_body,
		},
	});
	expect(JSON.parse(String(mock.mock.calls[1]?.[1]?.body)).prompt).toEqual(
		body,
	);
});
it('masks and refuses placeholder passwords only on webhook destinations', async () => {
	const destination = 'https://user:***@example.org/hook';
	const c = cases.find((v) => v.id === 'webhooks.create')!;
	await expect(
		call(c.id, { body: { config: {}, destination } }),
	).rejects.toThrow('destination');
	expect(mock).not.toHaveBeenCalled();
	const entry = {
		id: 'h',
		version: '1',
		config: '{}',
		created_at: '2026-01-01',
		destination: 'https://user:private@example.org/hook',
	};
	mock.mockResolvedValueOnce(Response.json({ data: [entry], error: null }));
	expect(await api.webhooks.list({})).toMatchObject({
		data: [{ destination }],
	});
});
it('requires approval to replace a prompt’s complete tag set', () => {
	expect(endpointMeta['promptVersions.updateTags'].riskLevel).toBe(
		'destructive',
	);
});
// Successful list shapes follow https://docs.helicone.ai/swagger.json
it('distinguishes a documented empty result from a missing list', () => {
	const allowed = new Set<string>([]);
	for (const id of [
		'evaluator.search',
		'requests.query',
		'requests.queryAnalytics',
		'webhooks.list',
		'users.list',
		'sessions.list',
		'property.list',
		'property.listHidden',
		'property.searchProperties',
		'promptVersions.list',
		'prompt.list',
		'models.list',
		'datasets.queryRows',
		'datasets.query',
		'evals.query',
		'evals.queryScoreDistributions',
		'customer.list',
		'credits.listTokenUsagePayments',
		'credits.listInvoices',
	] as const) {
		const result = endpointSchemas[id].output.safeParse({});
		expect({ id, accepted: result.success }).toEqual({
			id,
			accepted: allowed.has(id),
		});
	}
});
it('warns after a dropped connection on a write but not a read', async () => {
	for (const id of ['prompt.create', 'requests.count'] as const) {
		const c = cases.find((v) => v.id === id)!;
		mock.mockRejectedValueOnce(new TypeError('fetch failed'));
		const error = await call(c.id, c.args).catch((e: unknown) => e);
		expect(String(error)).toContain('connection failed');
		expect(String(error).includes('Check the outcome before retrying.')).toBe(
			id === 'prompt.create',
		);
	}
});
it('preserves SQL aliases, request bodies and property names that resemble credential fields', async () => {
	const row = {
		authorization: 'team-a',
		api_key: 'mobile app',
		constructor: 'field',
		cost: '1.2',
	};
	const data = { rowCount: 1, size: 1, elapsedMilliseconds: 1, rows: [row] };
	mock.mockResolvedValueOnce(Response.json({ data, error: null }));
	expect(
		await api.analytics.query({ body: { sql: 'SELECT 1 AS api_key' } }),
	).toEqual({ data, error: null });
	const record = {
		request_id: 'one',
		request_body: row,
		response_body: row,
		request_properties: { Authorization: 'plan-a' },
	};
	mock.mockResolvedValueOnce(Response.json({ data: record, error: null }));
	expect(await api.requests.get({ requestId: 'one' })).toEqual({
		data: record,
		error: null,
	});
});
it('sends all five property history fields together', async () => {
	const body = {
		timeFilter: { start: '2026-01-01T00:00:00Z', end: '2026-02-01T00:00:00Z' },
		userFilter: 'all',
		dbIncrement: 'day',
		timeZoneDifference: 0,
		propertyKey: 'plan',
	};
	mock.mockResolvedValueOnce(Response.json({ data: [], error: null }));
	await call('property.getHistory', { body });
	expect(JSON.parse(String(mock.mock.calls[0]?.[1]?.body))).toEqual(body);
});
it.each(['123', '!!!'])(
	'keeps %s credentials out of errors',
	async (secret) => {
		const client = createCorsair({
			plugins: [helicone({ key: secret })],
		}).helicone;
		mock.mockResolvedValueOnce(new Response(secret, { status: 403 }));
		const e = await client.api.requests
			.count({ body: { filter: 'all' } })
			.catch((failure: unknown) => failure);
		expect(e).toBeInstanceOf(ApiError);
		expect(String(e)).not.toContain(secret);
	},
);

it.each([200, 201, 202, 204])(
	'accepts empty HTTP %i for a documented no-content operation',
	async (status) => {
		const c = cases.find((x) => x.id === 'trace.logCustom')!;
		mock.mockResolvedValueOnce(new Response(null, { status }));
		expect(await call(c.id, c.args)).toBeNull();
		expect(mock).toHaveBeenCalledTimes(1);
	},
);
it('encodes reserved characters exactly once in a path identifier', async () => {
	const c = cases.find((x) => x.id === 'property.searchProperties')!;
	mock.mockResolvedValueOnce(reply(c.response, c.status));
	await call(c.id, { ...c.args, propertyKey: 'x#?%' });
	expect(String(mock.mock.calls[0]![0])).toContain('x%23%3F%25');
});
it('refuses non-printable keys without echoing the value', async () => {
	const invalid = key + '\ninvalid';
	const client = createCorsair({
		plugins: [helicone({ key: invalid, region: 'us' })],
	}).helicone;
	const error = await client.api.requests
		.count({ body: { filter: 'all' } })
		.catch((e: unknown) => e);
	expect(error).toBeInstanceOf(Error);
	expect(String(error)).not.toContain(key);
	expect(mock).not.toHaveBeenCalled();
});

it('returns only the fixed provider code and status on a rejected request', async () => {
	const c = cases.find((v) => v.id === 'requests.count')!;
	mock.mockResolvedValueOnce(
		Response.json(
			{ code: 'invalid_request', message: 'private ' + key },
			{ status: 400 },
		),
	);
	const failure = await call(c.id, c.args).catch((error: unknown) => error);
	expect(failure).toBeInstanceOf(ApiError);
	expect(String(failure)).toContain('invalid_request');
	expect(String(failure)).not.toContain(key);
	expect(String(failure)).not.toContain('Check the outcome');
});
it('names invalid fields without echoing their contents', async () => {
	const c = cases.find((c) => c.id === 'requests.count')!;
	const error = await call(c.id, {
		...c.args,
		['body']: [false, { private: key }],
	}).catch((value: unknown) => value);
	expect(String(error)).toContain('body');
	expect(String(error)).not.toContain(key);
	expect(mock).not.toHaveBeenCalled();
});
