import { createHmac } from 'node:crypto';
import { createCorsair } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { errorHandlers } from './error-handlers';
import type { TheirstackContext } from './index';
import { theirstack } from './index';

jest.mock('corsair/core', () => ({
	...jest.requireActual<typeof import('corsair/core')>('corsair/core'),
	logEventFromContext: jest.fn().mockResolvedValue(null),
}));

const plugin = theirstack({ key: 'theirstack-fixture' });
const api = createCorsair({ plugins: [plugin] }).theirstack.api;
afterEach(() => jest.restoreAllMocks());

function wire(url: string, method: string, response: Response, body?: unknown) {
	return jest
		.spyOn(globalThis, 'fetch')
		.mockImplementationOnce(async (input, init) => {
			expect(String(input)).toBe(url);
			expect(init?.method).toBe(method);
			expect(new Headers(init?.headers).get('Authorization')).toBe(
				'Bearer theirstack-fixture',
			);
			if (body === undefined) expect(init?.body).toBeUndefined();
			else expect(JSON.parse(String(init?.body))).toEqual(body);
			return response;
		});
}

it('queries remaining credits with the API bearer token', async () => {
	const response = {
		credits: 500,
		used_credits: 55,
		credits_left: 445,
		earliest_expiration: null,
	};
	wire(
		'https://api.theirstack.com/v1/billing/credit-balance',
		'GET',
		Response.json(response),
	);
	await expect(api.billing.getBalance({})).resolves.toEqual(response);
});

it('requests the next jobs page with the original search filters', async () => {
	const filter = { job_title_or: ['Software Engineer'], limit: 1 };
	const first = {
		metadata: { total_results: 2 },
		data: [{ id: 1, job_title: 'Software Engineer' }],
	};
	const second = {
		metadata: { total_results: 2 },
		data: [{ id: 2, job_title: 'Software Engineer' }],
	};
	const mock = wire(
		'https://api.theirstack.com/v1/jobs/search',
		'POST',
		Response.json(first),
		{ ...filter, page: 0 },
	);
	wire(
		'https://api.theirstack.com/v1/jobs/search',
		'POST',
		Response.json(second),
		{ ...filter, page: 1 },
	);
	const page = await api.jobs.search({ ...filter, page: 0 });
	expect(page).toEqual(first);
	expect(page?.metadata?.total_results).toBe(2);
	await expect(api.jobs.search({ ...filter, page: 1 })).resolves.toEqual(
		second,
	);
	expect(mock).toHaveBeenCalledTimes(2);
});

it('preserves the fixed unauthorized reason with the original HTTP status', async () => {
	wire(
		'https://api.theirstack.com/v1/billing/credit-balance',
		'GET',
		Response.json({ detail: 'Invalid API key' }, { status: 401 }),
	);
	const result = api.billing.getBalance({});
	await expect(result).rejects.toBeInstanceOf(ApiError);
	await expect(result).rejects.toMatchObject({
		status: 401,
		message: 'TheirStack HTTP 401: Invalid API key',
	});
	await expect(result.catch(errorHandlers.AUTH_ERROR.match)).resolves.toBe(
		true,
	);
});

it('creates a named company list using the documented body', async () => {
	const body = { name: 'Engineering hiring' };
	const response = {
		...body,
		id: 12,
		created_at: '2026-12-03T14:00:00Z',
		companies_count: 0,
	};
	wire(
		'https://api.theirstack.com/v0/company_lists',
		'POST',
		Response.json(response),
		body,
	);
	await expect(api.companyLists.create(body)).resolves.toEqual(response);
});

it('deletes one company list by its numeric ID', async () => {
	wire(
		'https://api.theirstack.com/v0/company_lists/12',
		'DELETE',
		Response.json(null),
	);
	await expect(api.companyLists.delete({ list_id: 12 })).resolves.toBeNull();
	expect(plugin.endpointMeta?.['companyLists.delete']?.riskLevel).toBe(
		'destructive',
	);
});

it.each([
	{ type: 'job.new', payload: { id: 28, job_title: 'Software Engineer' } },
	{
		type: 'job.closed',
		payload: { id: 123, closed_at: '2026-06-08T14:00:00Z' },
	},
	{ type: 'company.new', payload: { domain: 'example.org', name: 'Example' } },
] as const)(
	'decodes a signed $type delivery for its configured webhook',
	async (details) => {
		const { type } = details;
		const payload = {
			id: 1,
			...(type === 'job.new' ? {} : { version: '2026-12-03' }),
			...details,
		};
		const rawBody = JSON.stringify(payload);
		const key = 'theirstack-fixture-secret';
		const signature = createHmac('sha256', key).update(rawBody).digest('hex');
		const headers = { 'X-TheirStack-Signature-256': 'sha256=' + signature };
		const request = { payload, rawBody, headers };
		const event =
			type === 'job.new'
				? plugin.webhooks?.job.created
				: type === 'job.closed'
					? plugin.webhooks?.job.closed
					: plugin.webhooks?.company.created;
		expect(
			plugin.pluginTenantWebhookMatcher?.({
				body: rawBody,
				headers,
				query: { webhook_id: '32' },
			}),
		).toEqual({ linkType: 'webhook_id', externalId: '32' });
		expect(event?.match({ body: payload, headers: {} })).toBe(true);
		await expect(
			event?.handler({} as TheirstackContext, {
				payload,
				headers: {},
				hubVerified: true,
			}),
		).resolves.toEqual({ success: true, data: payload });
		await expect(
			event?.handler({ key } as TheirstackContext, request),
		).resolves.toEqual({ success: true, data: payload });
		await expect(
			event?.handler({ key } as TheirstackContext, {
				...request,
				rawBody: rawBody + ' ',
			}),
		).resolves.toMatchObject({ success: false, statusCode: 401 });
	},
);
