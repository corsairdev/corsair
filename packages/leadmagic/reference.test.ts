import { createHmac } from 'node:crypto';
import { createCorsair } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { errorHandlers } from './error-handlers';
import type { LeadmagicContext } from './index';
import { leadmagic } from './index';

jest.mock('corsair/core', () => ({
	...jest.requireActual<typeof import('corsair/core')>('corsair/core'),
	logEventFromContext: jest.fn().mockResolvedValue(null),
}));

const plugin = leadmagic({ key: 'leadmagic-fixture' });
const api = createCorsair({ plugins: [plugin] }).leadmagic.api;
afterEach(() => jest.restoreAllMocks());

function wire(url: string, method: string, response: Response, body?: unknown) {
	return jest
		.spyOn(globalThis, 'fetch')
		.mockImplementationOnce(async (input, init) => {
			expect(String(input)).toBe(url);
			expect(init?.method).toBe(method);
			expect(new Headers(init?.headers).get('X-API-Key')).toBe(
				'leadmagic-fixture',
			);
			if (body === undefined) expect(init?.body).toBeUndefined();
			else expect(JSON.parse(String(init?.body))).toEqual(body);
			return response;
		});
}

it('reads the workspace credit balance with its API header', async () => {
	const result = { credits: 500 };
	wire('https://api.leadmagic.io/v1/credits', 'GET', Response.json(result));
	await expect(api.credits.get({})).resolves.toEqual(result);
});

it('follows a people search cursor with the same filters', async () => {
	const first = { people: [], next_cursor: 'opaque-page-2' };
	const second = { people: [], next_cursor: null };
	const body = { company_domain: 'example.com', limit: 25 };
	const mock = wire(
		'https://api.leadmagic.io/v3/people/search',
		'POST',
		Response.json(first),
		body,
	);
	wire(
		'https://api.leadmagic.io/v3/people/search',
		'POST',
		Response.json(second),
		{ ...body, cursor: 'opaque-page-2' },
	);
	const page = await api.people.search(body);
	expect(page).toEqual(first);
	await expect(
		api.people.search({ ...body, cursor: page?.next_cursor ?? undefined }),
	).resolves.toEqual(second);
	expect(mock).toHaveBeenCalledTimes(2);
});

it('retains the documented error reason without retaining contact data', async () => {
	const body = { email: 'alex@example.com' };
	wire(
		'https://api.leadmagic.io/v1/people/email-validation',
		'POST',
		Response.json(
			{ error: 'Unauthorized', email: 'alex@example.com' },
			{ status: 401 },
		),
		body,
	);
	const result = api.people.validateEmail(body);
	await expect(result).rejects.toBeInstanceOf(ApiError);
	await expect(result).rejects.toMatchObject({
		status: 401,
		message: 'LeadMagic HTTP 401: Unauthorized',
		body: undefined,
	});
	await expect(result.catch(errorHandlers.AUTH_ERROR.match)).resolves.toBe(
		true,
	);
	await expect(
		result.catch((error: unknown) => JSON.stringify(error)),
	).resolves.not.toContain('alex@example.com');
});

it('queues a paid batch with the documented JSON body', async () => {
	const body = {
		items: [
			{ product: 'email_validation', input: { email: 'alex@example.com' } },
		],
	};
	const response = {
		batchId: 'a1b2c3d4-e5f6-7890-abcd-ef1234567890',
		status: 'accepted',
		items_count: 1,
	};
	wire(
		'https://api.leadmagic.io/v1/batch',
		'POST',
		Response.json(response, { status: 202 }),
		body,
	);
	await expect(api.batches.submit(body)).resolves.toEqual(response);
	expect(plugin.endpointMeta?.['batches.submit']?.riskLevel).toBe(
		'destructive',
	);
});

it('deletes a single budget without a request body', async () => {
	wire(
		'https://api.leadmagic.io/v1/batch/budgets/budget_123',
		'DELETE',
		new Response(null, { status: 200 }),
	);
	await expect(api.budgets.delete({ id: 'budget_123' })).resolves.toEqual({
		success: true,
	});
	expect(plugin.endpointMeta?.['budgets.delete']?.riskLevel).toBe(
		'destructive',
	);
});

const event = {
	event: 'batch.completed' as const,
	batch_id: 'a1b2c3d4-e5f6-7890-abcd-ef1234567890',
	client_id: 'client_abc123',
	status: 'completed',
	total_items: 100,
	succeeded_items: 98,
	failed_items: 2,
	credits_consumed: '98.00',
	timestamp: '2026-07-09T14:45:00.000Z',
};
it.each(['batch.completed', 'batch.failed'] as const)(
	'routes a signed %s event to its client',
	async (type) => {
		const payload = { ...event, event: type };
		const rawBody = JSON.stringify(payload);
		const key = 'fixture-client-secret';
		const signature = createHmac('sha256', key).update(rawBody).digest('hex');
		const headers = { 'X-LeadMagic-Signature': signature };
		const request = { payload, rawBody, headers };
		const webhook =
			type === 'batch.completed'
				? plugin.webhooks?.batch.completed
				: plugin.webhooks?.batch.failed;
		expect(
			plugin.pluginTenantWebhookMatcher?.({ body: rawBody, headers }),
		).toEqual({ linkType: 'client_id', externalId: 'client_abc123' });
		await expect(
			webhook?.handler({ key } as LeadmagicContext, request),
		).resolves.toEqual({ success: true, data: payload });
		await expect(
			webhook?.handler({ key } as LeadmagicContext, {
				...request,
				rawBody: rawBody + ' ',
			}),
		).resolves.toMatchObject({ success: false, statusCode: 401 });
	},
);

it('does not retry either a daily quota response or a metered lookup with unknown outcome', async () => {
	const args = { company_domain: 'example.com', limit: 2 };
	const request = wire(
		'https://api.leadmagic.io/v3/people/search',
		'POST',
		Response.json(
			{ error: 'rate_limit_exceeded' },
			{ status: 429, headers: { 'Retry-After': '86400' } },
		),
		args,
	);
	await expect(api.people.search(args)).rejects.toMatchObject({ status: 429 });
	expect(request).toHaveBeenCalledTimes(1);
	const response = Response.json(
		{ error: 'Service unavailable' },
		{ status: 503 },
	);
	wire('https://api.leadmagic.io/v3/people/search', 'POST', response, args);
	await expect(api.people.search(args)).rejects.toMatchObject({ status: 503 });
	expect(request).toHaveBeenCalledTimes(2);
});

it('validates exclusive sources and positional restarts before touching the network', async () => {
	const fetch = jest.spyOn(globalThis, 'fetch');
	const product = { product: 'email_validation' };
	await expect(api.bulkJobs.submit(product)).rejects.toThrow(/rows/);
	await expect(
		api.bulkJobs.submit({
			...product,
			rows: [{ email: 'fixture@example.test' }],
			csv: 'email',
		}),
	).rejects.toThrow(/rows/);
	await expect(
		api.bulkJobs.restart({
			jobId: 'a1b2c3d4-e5f6-7890-abcd-ef1234567890',
			mode: 'from_row',
		}),
	).rejects.toThrow(/mode/);
	expect(fetch).not.toHaveBeenCalled();
});

it('keeps a dry-run result and rejects a malformed queued-job ID', async () => {
	const args = { keywords: ['software'], cities: ['Austin'] };
	const preview = { creditsRequired: 200, searches: [] };
	wire(
		'https://api.leadmagic.io/bulk/local-leads',
		'POST',
		Response.json(preview),
		{ ...args, dryRun: true },
	);
	await expect(
		api.bulkJobs.submitLocalLeads({ ...args, dryRun: true }),
	).resolves.toEqual(preview);
	wire(
		'https://api.leadmagic.io/bulk/local-leads',
		'POST',
		Response.json({ jobId: 123, status: 'queued' }, { status: 202 }),
		args,
	);
	await expect(api.bulkJobs.submitLocalLeads(args)).rejects.toThrow(
		/queued-job/,
	);
});

it('matches and validates a verified Hub delivery without a vendor header', async () => {
	const webhook = plugin.webhooks?.batch.completed;
	expect(webhook?.match({ body: event, headers: {} })).toBe(true);
	await expect(
		webhook?.handler({} as LeadmagicContext, {
			payload: event,
			headers: {},
			hubVerified: true,
		}),
	).resolves.toEqual({ success: true, data: event });
});
