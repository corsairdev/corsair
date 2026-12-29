import { createCorsair } from 'corsair';
import { ApiError } from 'corsair/http';
import { databuddyErrorMessage } from './client';
import { databuddy } from './index';

const key = 'test-key';
const plugin = databuddy({ key, permissions: { mode: 'open' } });
const { api } = createCorsair({
	plugins: [plugin],
	encryptDataAtRest: false,
}).databuddy;

afterEach(() => jest.restoreAllMocks());

function mockFetch(body: unknown, init?: ResponseInit) {
	return jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValue(Response.json(body, init));
}

function call(fetchMock: jest.SpyInstance, index = 0) {
	const [url, init] = (fetchMock.mock.calls[index] ?? []) as [
		string,
		RequestInit | undefined,
	];
	return {
		url: new URL(String(url)),
		method: init?.method,
		headers: new Headers(init?.headers),
		body: init?.body === undefined ? undefined : JSON.parse(String(init.body)),
	};
}

describe('analytics', () => {
	it('lists the websites the key can query', async () => {
		const fetchMock = mockFetch({
			success: true,
			websites: [{ id: 'web_1', name: null, domain: 'example.com' }],
			total: 1,
		});
		await expect(api.analytics.listWebsites({})).resolves.toMatchObject({
			total: 1,
			websites: [{ id: 'web_1' }],
		});
		const sent = call(fetchMock);
		expect(sent.url.href).toBe('https://api.databuddy.cc/v1/query/websites');
		expect(sent.method).toBe('GET');
		expect(sent.headers.get('x-api-key')).toBe(key);
	});

	it('lists query types with include_meta', async () => {
		const fetchMock = mockFetch({
			success: true,
			types: ['summary_metrics'],
			presets: ['last_7d'],
		});
		await expect(
			api.analytics.listQueryTypes({ includeMeta: true }),
		).resolves.toMatchObject({ types: ['summary_metrics'] });
		expect(call(fetchMock).url.href).toBe(
			'https://api.databuddy.cc/v1/query/types?include_meta=true',
		);
	});

	it('sends the scope as query parameters and the report as the body', async () => {
		const response = {
			success: true,
			data: [
				{ parameter: 'top_pages', success: true, data: [] },
				{ parameter: 'summary_metrics', success: false, error: 'Failed' },
			],
		};
		const fetchMock = mockFetch(response);
		const report = {
			parameters: ['top_pages', 'summary_metrics'],
			preset: 'last_week',
			page: 2,
			filters: [{ field: 'country', op: 'in' as const, value: ['US'] }],
		};
		await expect(
			api.analytics.query({
				scope: { website_id: 'site/a&b', timezone: 'America/New_York' },
				report,
			}),
		).resolves.toEqual(response);
		const sent = call(fetchMock);
		expect(sent.method).toBe('POST');
		expect(sent.url.pathname).toBe('/v1/query');
		expect(sent.url.searchParams.get('website_id')).toBe('site/a&b');
		expect(sent.url.searchParams.get('timezone')).toBe('America/New_York');
		expect(sent.body).toEqual(report);
	});

	it('sends a batch as an array and keeps per-report errors', async () => {
		const response = {
			success: true,
			batch: true,
			results: [
				{ queryId: 'overview', data: [] },
				{ queryId: 'pages', success: false, error: 'Failed' },
			],
		};
		const fetchMock = mockFetch(response);
		const report = [
			{ id: 'overview', parameters: ['summary_metrics'], preset: 'last_7d' },
			{ id: 'pages', parameters: ['top_pages'], preset: 'last_7d' },
		];
		await expect(api.analytics.query({ report })).resolves.toEqual(response);
		expect(call(fetchMock).body).toEqual(report);
	});

	it('refuses a report without dates or a preset before sending', async () => {
		const fetchMock = jest.spyOn(globalThis, 'fetch');
		await expect(
			api.analytics.query({ report: { parameters: ['top_pages'] } }),
		).rejects.toThrow('preset');
		await expect(
			api.analytics.query({
				report: { parameters: ['top_pages'], preset: 'last_7d', page: 1.5 },
			}),
		).rejects.toThrow();
		expect(fetchMock).not.toHaveBeenCalled();
	});

	it('compiles a query without running it', async () => {
		const fetchMock = mockFetch({ success: true, sql: 'SELECT 1' });
		const input = {
			type: 'summary_metrics',
			projectId: 'web_1',
			from: '2026-11-01',
			to: '2026-11-07',
		};
		await expect(api.analytics.compile(input)).resolves.toMatchObject({
			sql: 'SELECT 1',
		});
		const sent = call(fetchMock);
		expect(sent.url.href).toBe('https://api.databuddy.cc/v1/query/compile');
		expect(sent.body).toEqual(input);
	});
});

describe('events (Basket API)', () => {
	it('tracks events as an array on basket.databuddy.cc', async () => {
		const fetchMock = mockFetch({
			status: 'success',
			type: 'custom_event',
			count: 1,
			rejected: [{ index: 1, error: '1.name: Too small' }],
		});
		const events = [
			{ name: 'purchase', properties: { value: 9.99 }, websiteId: 'web_1' },
			{ name: '' },
		];
		await expect(api.events.track({ events })).resolves.toMatchObject({
			count: 1,
			rejected: [{ index: 1 }],
		});
		const sent = call(fetchMock);
		expect(sent.url.href).toBe('https://basket.databuddy.cc/track');
		expect(sent.method).toBe('POST');
		expect(sent.headers.get('x-api-key')).toBe(key);
		expect(sent.body).toEqual(events);
	});

	it('identifies a user', async () => {
		const fetchMock = mockFetch({ status: 'success', type: 'identify' });
		const input = {
			profileId: 'user_1',
			anonymousId: 'anon_1',
			traits: { plan: 'pro', old: null },
			websiteId: 'web_1',
		};
		await expect(api.events.identify(input)).resolves.toEqual({
			status: 'success',
			type: 'identify',
		});
		const sent = call(fetchMock);
		expect(sent.url.href).toBe('https://basket.databuddy.cc/identify');
		expect(sent.body).toEqual(input);
	});

	it('sets account traits and checks the group type', async () => {
		const fetchMock = mockFetch({ status: 'success', type: 'group' });
		const input = {
			groupType: 'workspace',
			groupKey: 'ws_1',
			traits: { name: 'Acme' },
		};
		await expect(api.events.group(input)).resolves.toMatchObject({
			type: 'group',
		});
		expect(call(fetchMock).url.href).toBe('https://basket.databuddy.cc/group');
		expect(call(fetchMock).body).toEqual(input);
		await expect(
			api.events.group({ groupType: 'Work Space', groupKey: 'ws_1' }),
		).rejects.toThrow();
		expect(fetchMock).toHaveBeenCalledTimes(1);
	});
});

describe('generated routes', () => {
	it('sends the input as the body and checks it first', async () => {
		const fetchMock = mockFetch({ id: 'flag_1', key: 'beta' });
		await api.flags.create({
			websiteId: 'web_1',
			key: 'beta',
			type: 'boolean',
			status: 'inactive',
			defaultValue: false,
			rolloutPercentage: 0,
		});
		expect(call(fetchMock).url.href).toBe(
			'https://api.databuddy.cc/flags/create',
		);
		expect(call(fetchMock).body).toMatchObject({ key: 'beta' });
		await expect(
			api.flags.create({
				websiteId: 'web_1',
				key: 'not a key',
				type: 'boolean',
				status: 'inactive',
				defaultValue: false,
				rolloutPercentage: 0,
			}),
		).rejects.toThrow();
		expect(fetchMock).toHaveBeenCalledTimes(1);
	});

	it('refuses a field the route forbids instead of forwarding it', async () => {
		const fetchMock = jest.spyOn(globalThis, 'fetch');
		await expect(
			api.funnels.getAnalyticsByLink({
				funnelId: 'funnel_1',
				websiteId: 'web_1',
				linkId: 'link_1',
				filters: [{ field: 'country', operator: 'eq', value: 'US' }],
			} as never),
		).rejects.toThrow();
		expect(fetchMock).not.toHaveBeenCalled();
	});

	it('sends GET routes without a body', async () => {
		const fetchMock = mockFetch({ id: 'key_1', scopes: ['read:data'] });
		await expect(api.apiKeys.self({})).resolves.toMatchObject({ id: 'key_1' });
		expect(call(fetchMock).method).toBe('GET');
		expect(call(fetchMock).body).toBeUndefined();
	});
});

describe('errors', () => {
	it('keeps the status and leaves the response body out of the error', async () => {
		jest.spyOn(globalThis, 'fetch').mockResolvedValue(
			Response.json(
				{
					success: false,
					error: 'Access denied',
					code: 'ACCESS_DENIED',
					requestId: 'req_1',
					echoedKey: key,
				},
				{ status: 403 },
			),
		);
		const error = await api.analytics.listWebsites({}).catch((e: unknown) => e);
		expect(error).toBeInstanceOf(ApiError);
		expect((error as ApiError).status).toBe(403);
		expect((error as ApiError).body).toBeUndefined();
		expect((error as ApiError).message).toBe(
			'Databuddy request failed (HTTP 403) - ACCESS_DENIED - request req_1',
		);
		expect(JSON.stringify(error)).not.toContain(key);
	});

	it('leaves 429 retries to core and keeps Retry-After on the final error', async () => {
		const fetchMock = jest
			.spyOn(globalThis, 'fetch')
			.mockImplementation(async () =>
				Response.json(
					{ success: false, code: 'RATE_LIMITED', retryAfter: 0 },
					{ status: 429, headers: { 'Retry-After': '0' } },
				),
			);
		const error = await api.analytics.listWebsites({}).catch((e: unknown) => e);
		expect(error).toBeInstanceOf(ApiError);
		expect((error as ApiError).status).toBe(429);
		expect((error as ApiError).retryAfter).toBe(0);
		// One attempt plus core's three retries; the plugin's handler adds none.
		expect(fetchMock).toHaveBeenCalledTimes(4);
		const handlers = plugin.errorHandlers ?? {};
		await expect(
			handlers.RATE_LIMIT_ERROR?.handler(error as ApiError, {} as never),
		).resolves.toEqual({ maxRetries: 0 });
	}, 30_000);

	it('keeps codes and field names but no provider text or values', () => {
		const sentinel = 'jane@example.com';
		const message = databuddyErrorMessage(400, {
			defined: true,
			code: 'BAD_REQUEST',
			status: 400,
			message: `No profile for ${sentinel}`,
			error: `Unknown visitor ${sentinel}`,
			data: {
				issues: [
					{
						path: ['organizationId'],
						message: `expected string, got ${sentinel}`,
						input: sentinel,
					},
				],
			},
		});
		expect(message).toBe(
			'Databuddy request failed (HTTP 400) - BAD_REQUEST - invalid fields: organizationId',
		);
		expect(message).not.toContain(sentinel);
	});

	it('reads the query API error shape', () => {
		expect(
			databuddyErrorMessage(400, {
				success: false,
				error: 'Unknown query type: summary',
				code: 'VALIDATION_ERROR',
				requestId: 'req_2',
				details: [{ field: 'parameters[0]', message: 'Unknown query type' }],
			}),
		).toBe(
			'Databuddy request failed (HTTP 400) - VALIDATION_ERROR - invalid fields: parameters[0] - request req_2',
		);
	});

	it('reports a malformed response by path, not by value', async () => {
		mockFetch({ websites: 'nope' });
		await expect(api.analytics.listWebsites({})).rejects.toThrow(
			'unexpected response (at websites)',
		);
	});
});

describe('risk levels', () => {
	const meta = plugin.endpointMeta ?? {};
	it.each([
		['analytics.query', 'read'],
		['sql.query', 'read'],
		['links.list', 'read'],
		['flags.create', 'write'],
		['events.track', 'write'],
		['statusPage.verifyCustomDomain', 'write'],
		['flags.delete', 'destructive'],
		['alarms.test', 'destructive'],
		['apiKeys.revokeSelf', 'destructive'],
		['visitorData.delete', 'destructive'],
		['websites.togglePublic', 'destructive'],
		['statusPage.createIncident', 'destructive'],
		['uptime.transfer', 'destructive'],
	])('%s is %s', (name, level) => {
		expect(meta[name as keyof typeof meta]?.riskLevel).toBe(level);
	});

	it('marks every delete, revoke and transfer destructive', () => {
		for (const [name, entry] of Object.entries(meta)) {
			if (/\.(delete|revoke|transfer)/i.test(name)) {
				expect([name, entry.riskLevel]).toEqual([name, 'destructive']);
			}
		}
	});
});
