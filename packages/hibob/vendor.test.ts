import { createHmac } from 'node:crypto';
import type { WebhookRequest } from 'corsair/core';
import { createCorsair } from 'corsair/core';
import { createHiBobOperation } from './endpoints';
import { errorHandlers } from './error-handlers';
import type { HiBobContext } from './index';
import { hibob } from './index';
import {
	bobEvents,
	hibobWebhooksNested,
	matchHiBobTenant,
	matchHiBobWebhook,
} from './webhooks';

const ctx = {
	key: 'fixture-user:fixture-token',
	options: {},
	$getAccountId: async () => '',
} as HiBobContext;
const webhookSecret = 'fixture-webhook-key';

afterEach(() => jest.restoreAllMocks());

it('uses HTTP Basic with the service-user ID and token', async () => {
	const fetcher = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValue(Response.json({ employees: [] }));
	await createHiBobOperation('profiles.list')(ctx, {});
	expect(fetcher).toHaveBeenCalledWith(
		'https://api.hibob.com/v1/profiles',
		expect.objectContaining({ method: 'GET' }),
	);
	expect(
		new Headers(fetcher.mock.calls[0]?.[1]?.headers).get('authorization'),
	).toBe('Basic Zml4dHVyZS11c2VyOmZpeHR1cmUtdG9rZW4=');
});

it('follows the next_cursor in a job role list', async () => {
	const firstPage = {
		values: [
			{
				'/jobRole/id': { value: 12345 },
				'/jobRole/name': { value: 'Developer' },
			},
		],
		response_metadata: { next_cursor: 'next-role' },
	};
	const lastPage = { values: [], response_metadata: { next_cursor: null } };
	const fetcher = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(firstPage))
		.mockResolvedValueOnce(Response.json(lastPage));
	const list = createHiBobOperation('jobRoles.list');
	const first = await list(ctx, { limit: 1 });
	expect(first).toEqual(firstPage);
	expect(
		await list(ctx, {
			cursor: first.response_metadata?.next_cursor ?? undefined,
		}),
	).toEqual(lastPage);
	expect(fetcher).toHaveBeenNthCalledWith(
		1,
		'https://api.hibob.com/v1/job-catalog/job-roles?limit=1',
		expect.objectContaining({ method: 'GET' }),
	);
	expect(fetcher).toHaveBeenNthCalledWith(
		2,
		'https://api.hibob.com/v1/job-catalog/job-roles?cursor=next-role',
		expect.objectContaining({ method: 'GET' }),
	);
});

it('puts a partial profile without wrapping the vendor request body', async () => {
	const body = {
		firstName: 'Bob',
		personal: { birthDate: '2002-01-01' },
		about: { hobbies: ['music', 'travel', 'sport'] },
	};
	const fetcher = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValue(new Response(null, { status: 200 }));
	await createHiBobOperation('people.update')(ctx, {
		identifier: '1001',
		body,
	});
	expect(fetcher).toHaveBeenCalledWith(
		'https://api.hibob.com/v1/people/1001',
		expect.objectContaining({ method: 'PUT' }),
	);
	expect(JSON.parse(String(fetcher.mock.calls[0]?.[1]?.body))).toEqual(body);
});

it('deletes an employee custom field by ID', async () => {
	const fetcher = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValue(new Response(null, { status: 200 }));
	await createHiBobOperation('employeeFields.delete')(ctx, {
		fieldId: 'custom.field',
	});
	expect(fetcher).toHaveBeenCalledWith(
		'https://api.hibob.com/v1/company/people/fields/custom.field',
		expect.objectContaining({ method: 'DELETE' }),
	);
	expect(fetcher.mock.calls[0]?.[1]?.body).toBeUndefined();
});

it('maps a documented 403 without keeping the request ID or body', async () => {
	const fetcher = jest.spyOn(globalThis, 'fetch').mockResolvedValue(
		Response.json(
			{
				code: 'FORBIDDEN',
				message: 'Access denied: IP address is not allowed',
				requestId: 'a1b2c3d4e5f6',
			},
			{ status: 403 },
		),
	);
	const failure = await createHiBobOperation('jobOpenings.search')(ctx, {
		fields: ['/jobOpening/id'],
	}).catch((error: unknown) => error);
	expect(fetcher).toHaveBeenCalledWith(
		'https://api.hibob.com/v1/hiring/job-openings/search',
		expect.objectContaining({ method: 'POST' }),
	);
	expect(JSON.parse(String(fetcher.mock.calls[0]?.[1]?.body))).toEqual({
		fields: ['/jobOpening/id'],
	});
	expect(failure).toMatchObject({
		body: {},
		status: 403,
		message: 'Access denied: IP address is not allowed (HiBob HTTP 403)',
	});
	expect(errorHandlers.AUTH_ERROR.match(failure as Error)).toBe(true);
});

describe('Bob webhooks', () => {
	it.each(Object.entries(bobEvents))(
		'verifies %s and keeps the signed JSON',
		async (name, type) => {
			const payload = {
				companyId: 637323,
				type,
				triggeredBy: '3332883804594373380',
				triggeredAt: '2024-12-26T11:29:14.399997',
				version: 'v2',
				data: { employeeId: '3332883894235038486' },
			};
			const rawBody = JSON.stringify(payload);
			const headers = {
				'Bob-Signature': createHmac('sha512', webhookSecret)
					.update(rawBody)
					.digest('base64'),
			};
			const request = { payload, rawBody, headers };
			const target = hibobWebhooksNested.events[name as keyof typeof bobEvents];
			expect(matchHiBobWebhook({ headers, body: rawBody })).toBe(true);
			expect(matchHiBobTenant({ headers, body: rawBody })).toEqual({
				linkType: 'company_id',
				externalId: '637323',
			});
			expect(target.match({ headers, body: rawBody })).toBe(true);
			expect(
				await target.handler({ ...ctx, key: webhookSecret }, request),
			).toEqual({ success: true, data: payload });
			expect(
				await target.handler(
					{ ...ctx, key: webhookSecret },
					{ ...request, rawBody: rawBody + ' ' },
				),
			).toMatchObject({ success: false, statusCode: 401 });
		},
	);

	it.each(['Ping test', '{"text":"Ping test"}'])(
		'acknowledges the documented registration ping',
		async (rawBody) => {
			const { ping } = hibobWebhooksNested.registration;
			expect(ping.match({ headers: {}, body: rawBody })).toBe(true);
			expect(
				await ping.handler(ctx, { headers: {}, payload: rawBody, rawBody }),
			).toEqual({ success: true, statusCode: 200 });
		},
	);
});

it('authenticates Bob events before the caller hook and accepts Hub verification', async () => {
	const before = jest.fn(
		(hookContext: HiBobContext, request: WebhookRequest) => ({
			ctx: hookContext,
			args: request,
			continue: true as const,
		}),
	);
	const plugin = hibob({
		webhookSecret,
		webhookHooks: { events: { employeeCreated: { before } } },
	});
	const webhook = createCorsair({ plugins: [plugin] }).hibob.webhooks.events
		.employeeCreated;
	const payload = { type: 'employee.created' };
	const rawBody = JSON.stringify(payload);
	await expect(
		webhook.handler({ payload, rawBody, headers: {} }),
	).resolves.toMatchObject({ statusCode: 401 });
	expect(before).not.toHaveBeenCalled();
	expect(webhook.match({ body: payload, headers: {} })).toBe(true);
	await expect(
		webhook.handler({ payload, rawBody, headers: {}, hubVerified: true }),
	).resolves.toMatchObject({ success: true });
	expect(before).toHaveBeenCalledTimes(1);
});
