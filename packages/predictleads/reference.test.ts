import { createHmac } from 'node:crypto';
import { createCorsair } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { createHeaderBuilder } from './auth';
import type { PredictleadsContext } from './index';
import { predictleads } from './index';

jest.mock('corsair/core', () => ({
	...jest.requireActual<typeof import('corsair/core')>('corsair/core'),
	logEventFromContext: jest.fn().mockResolvedValue(null),
}));

const credentials = { key: 'fixture-client', apiToken: 'fixture-token' };
const plugin = predictleads(credentials);
const api = createCorsair({ plugins: [plugin] }).predictleads.api;
const base = 'https://predictleads.com/api/v3';
afterEach(() => jest.restoreAllMocks());

function wire(url: string, method: string, response: Response) {
	return jest
		.spyOn(globalThis, 'fetch')
		.mockImplementationOnce(async (input, init) => {
			expect(String(input)).toBe(base + url);
			expect(init?.method).toBe(method);
			expect(init?.body).toBeUndefined();
			const headers = new Headers(init?.headers);
			expect(headers.get('x-api-key')).toBe(credentials.key);
			expect(headers.get('x-api-token')).toBe(credentials.apiToken);
			return response;
		});
}

it('uses the page query and preserves the following result count', async () => {
	const result = {
		data: [],
		included: [],
		meta: { schema_version: '3.2', count: 2 },
	};
	const request = wire(
		'/followings?page=1&limit=1',
		'GET',
		Response.json(result),
	);
	wire(
		'/followings?page=2&limit=1',
		'GET',
		Response.json({ ...result, data: [] }),
	);
	await expect(api.followings.list({ page: 1, limit: 1 })).resolves.toEqual(
		result,
	);
	await expect(api.followings.list({ page: 2, limit: 1 })).resolves.toEqual(
		result,
	);
	expect(request).toHaveBeenCalledTimes(2);
});

it('keeps a credit exhaustion status while suppressing the provider error body', async () => {
	wire(
		'/api_access',
		'GET',
		Response.json(
			{ error: { type: 'payment_required', message: 'fixture-token' } },
			{ status: 402 },
		),
	);
	const error = await api.account.getUsage({}).catch((error: unknown) => error);
	expect(error).toBeInstanceOf(ApiError);
	expect(error).toMatchObject({
		status: 402,
		message: 'PredictLeads HTTP 402: Payment Required',
		body: { code: 'payment_required' },
	});
	expect(JSON.stringify(error)).not.toContain('fixture-token');
});

it('follows a company with the documented custom identifier query', async () => {
	const response = {
		success: { type: 'follow_successful', message: 'Followed example.org' },
	};
	wire(
		'/companies/example.org/follow?custom_company_identifier=crm-1042',
		'POST',
		Response.json(response),
	);
	await expect(
		api.companies.follow({
			company_id_or_domain: 'example.org',
			custom_company_identifier: 'crm-1042',
		}),
	).resolves.toEqual(response);
});

it('unfollows a company via DELETE behind destructive permission', async () => {
	const response = {
		success: { type: 'unfollow_successful', message: 'Unfollowed example.org' },
	};
	wire('/companies/example.org/follow', 'DELETE', Response.json(response));
	await expect(
		api.companies.unfollow({ company_id_or_domain: 'example.org' }),
	).resolves.toEqual(response);
	expect(plugin.endpointMeta?.['companies.unfollow']?.riskLevel).toBe(
		'destructive',
	);
});

it('exchanges and reuses a client credentials token', async () => {
	const oauth = createCorsair({
		plugins: [predictleads({ ...credentials, authMode: 'client_credentials' })],
	}).predictleads.api;
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockImplementationOnce(async (input, init) => {
			expect(String(input)).toBe('https://oauth.predictleads.com/token');
			expect(init?.method).toBe('POST');
			expect(init?.body?.toString()).toBe('grant_type=client_credentials');
			expect(new Headers(init?.headers).get('authorization')).toBe(
				'Basic ' +
					Buffer.from('fixture-client:fixture-token').toString('base64'),
			);
			return Response.json({
				access_token: 'fixture-access-token',
				expires_in: 3600,
			});
		})
		.mockImplementation(async (input, init) => {
			expect(String(input)).toBe(base + '/api_access');
			const headers = new Headers(init?.headers);
			expect(headers.get('authorization')).toBe('Bearer fixture-access-token');
			expect(headers.has('x-api-token')).toBe(false);
			return Response.json({ data: [] });
		});
	await Promise.all([oauth.account.getUsage({}), oauth.account.getUsage({})]);
	await oauth.account.getUsage({});
	expect(fetch).toHaveBeenCalledTimes(4);
});

it('routes a deleted job to its linked tenant and validates the raw HMAC', async () => {
	const payload = {
		data: [{ id: 'fixture-job', type: 'job_opening' }],
		meta: { schema_version: '3.2', record_state: 'deleted' as const },
	};
	const rawBody = JSON.stringify(payload);
	const key = 'fixture-trigger-signing-key';
	const signature = createHmac('sha1', key).update(rawBody).digest('hex');
	const headers = { 'X-Predict-Signature': signature };
	const request = { payload, rawBody, headers };
	const raw = {
		body: rawBody,
		headers,
		query: { trigger_id: 'fixture-trigger' },
	};
	expect(plugin.pluginTenantWebhookMatcher?.(raw)).toEqual({
		linkType: 'trigger_id',
		externalId: 'fixture-trigger',
	});
	expect(plugin.webhooks?.jobOpening.updated.match(raw)).toBe(false);
	const webhook = plugin.webhooks?.jobOpening.deleted;
	expect(webhook?.match({ body: payload, headers: {} })).toBe(true);
	await expect(
		webhook?.handler({} as PredictleadsContext, {
			payload,
			headers: {},
			hubVerified: true,
		}),
	).resolves.toEqual({ success: true, data: payload });
	const handler = plugin.webhooks?.jobOpening.deleted.handler;
	expect(handler).toBeDefined();
	await expect(
		handler?.({ key } as PredictleadsContext, request),
	).resolves.toEqual({ success: true, data: payload });
	await expect(
		handler?.({ key } as PredictleadsContext, {
			...request,
			rawBody: rawBody + ' ',
		}),
	).resolves.toMatchObject({ success: false, statusCode: 401 });
});

it('preserves Retry-After on a token endpoint failure and allows a later exchange', async () => {
	const fetchMock = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			new Response(null, { status: 429, headers: { 'Retry-After': '30' } }),
		)
		.mockResolvedValueOnce(
			Response.json({ access_token: 'fixture-access', expires_in: 60 }),
		);
	const headers = createHeaderBuilder();
	await expect(
		headers('default', 'client', 'token', true),
	).rejects.toMatchObject({
		status: 429,
		retryAfter: 30_000,
	});
	expect(fetchMock).toHaveBeenCalledTimes(1);
	await expect(headers('default', 'client', 'token', true)).resolves.toBe(
		JSON.stringify({ Authorization: 'Bearer fixture-access' }),
	);
});

it('shares a pending token exchange while the resolved cache fills', async () => {
	let finish: ((response: Response) => void) | undefined;
	const pending = new Promise<Response>((resolve) => {
		finish = resolve;
	});
	const fetchMock = jest
		.spyOn(globalThis, 'fetch')
		.mockReturnValueOnce(pending)
		.mockImplementation(async () =>
			Response.json({ access_token: 'fixture-other', expires_in: 60 }),
		);
	const headers = createHeaderBuilder();
	const original = headers('pending', 'client-pending', 'token', true);
	await Promise.all(
		Array.from({ length: 256 }, (_, i) =>
			headers('tenant-' + i, 'other-client', 'token', true),
		),
	);
	const joined = headers('pending', 'client-pending', 'token', true);
	finish?.(Response.json({ access_token: 'fixture-shared', expires_in: 60 }));
	await expect(joined).resolves.toBe(await original);
	expect(fetchMock).toHaveBeenCalledTimes(257);
});

it('keeps OAuth cache entries isolated by tenant and replaces rotated credentials', async () => {
	let finishOld!: (response: Response) => void;
	const old = new Promise<Response>((resolve) => {
		finishOld = resolve;
	});
	const fetchMock = jest
		.spyOn(globalThis, 'fetch')
		.mockReturnValueOnce(old)
		.mockResolvedValueOnce(
			Response.json({ access_token: 'fixture-other-tenant', expires_in: 60 }),
		)
		.mockResolvedValueOnce(
			Response.json({ access_token: 'fixture-rotated', expires_in: 60 }),
		);
	const headers = createHeaderBuilder();
	const original = headers(
		'northwind',
		'shared-client',
		'original-token',
		true,
	);
	await expect(
		headers('contoso', 'shared-client', 'original-token', true),
	).resolves.toContain('fixture-other-tenant');
	await expect(
		headers('northwind', 'shared-client', 'new-token', true),
	).resolves.toContain('fixture-rotated');
	finishOld(Response.json({ access_token: 'fixture-old', expires_in: 60 }));
	await expect(original).resolves.toContain('fixture-old');
	await expect(
		headers('northwind', 'shared-client', 'new-token', true),
	).resolves.toContain('fixture-rotated');
	expect(fetchMock).toHaveBeenCalledTimes(3);
});
