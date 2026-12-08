import { ApiError } from 'corsair/http';
import { createHeyReachOperation, getHeyReachInputSchema } from './endpoints';
import { errorHandlers } from './error-handlers';
import type { HeyReachContext } from './index';

const ctx = {
	key: 'fixture-workspace-key',
	options: { key: 'fixture-unused-key' },
	$getAccountId: async () => 'fixture-account',
} as HeyReachContext;

function response(status: number, body?: unknown) {
	return new Response(body === undefined ? null : JSON.stringify(body), {
		status,
		headers:
			body === undefined ? undefined : { 'Content-Type': 'application/json' },
	});
}

function expectCall(
	fetch: jest.SpyInstance,
	index: number,
	method: string,
	url: string,
	body?: unknown,
) {
	const call = fetch.mock.calls[index];
	expect(String(call?.[0])).toBe(url);
	expect(call?.[1]?.method).toBe(method);
	expect(new Headers(call?.[1]?.headers).get('X-API-KEY')).toBe(ctx.key);
	expect(call?.[1]?.body).toBe(
		body === undefined ? undefined : JSON.stringify(body),
	);
}

afterEach(() => jest.restoreAllMocks());

it('lists webhooks and uses the returned count to request the next page', async () => {
	const item = {
		id: 123,
		webhookName: 'My Webhook Name',
		webhookUrl: 'https://webhook.site/my-webhook-url',
		eventType: 'CONNECTION_REQUEST_SENT',
		campaignIds: [123, 124],
		isActive: true,
		customHeaders: [],
	};
	const page = { totalCount: 1, items: [item] };
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(response(200, page))
		.mockResolvedValueOnce(response(200, { totalCount: 1, items: [] }));
	const list = createHeyReachOperation('webhooks.list');
	const args = { offset: 0, limit: 100, includeCustomHeaders: false };
	const result = await list(ctx, args);
	expect(result).toEqual(page);
	const next = { ...args, offset: result.items?.length ?? 0 };
	expect(await list(ctx, next)).toEqual({ totalCount: 1, items: [] });
	expectCall(
		fetch,
		0,
		'POST',
		'https://api.heyreach.io/api/public/webhooks/GetAllWebhooks',
		args,
	);
	expectCall(
		fetch,
		1,
		'POST',
		'https://api.heyreach.io/api/public/webhooks/GetAllWebhooks',
		next,
	);
});

it('authenticates the documented key check with the bound workspace key', async () => {
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(response(200));
	await expect(
		createHeyReachOperation('account.checkKey')(ctx, {}),
	).resolves.toEqual({ success: true });
	expectCall(
		fetch,
		0,
		'GET',
		'https://api.heyreach.io/api/public/auth/CheckApiKey',
	);
});

it('preserves the standard HeyReach problem details from an unauthorized key check', async () => {
	const unauthorized = {
		type: 'about:blank',
		title: 'Unauthorized',
		status: 401,
		detail: 'Invalid API key',
		instance: '/api/public/auth/CheckApiKey',
	};
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(response(401, unauthorized));
	const error = await createHeyReachOperation('account.checkKey')(
		ctx,
		{},
	).catch((error: unknown) => error);
	expect(error).toBeInstanceOf(ApiError);
	if (!(error instanceof ApiError)) throw error;
	expect(error).toMatchObject({
		status: 401,
		message: 'HeyReach 401: Invalid API key',
	});
	expect(errorHandlers.AUTH_ERROR.match(error)).toBe(true);
	expectCall(
		fetch,
		0,
		'GET',
		'https://api.heyreach.io/api/public/auth/CheckApiKey',
	);
});

it('creates a lead list with the documented type field', async () => {
	const input = { name: 'My List', type: 'USER_LIST' } as const;
	const result = {
		id: 123,
		name: 'My List',
		count: 0,
		listType: 'USER_LIST',
		creationTime: '2024-08-29T09:34:56Z',
		isDeleted: false,
		status: 'UNKNOWN',
	};
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(response(200, result));
	await expect(
		createHeyReachOperation('lists.create')(ctx, input),
	).resolves.toEqual(result);
	expectCall(
		fetch,
		0,
		'POST',
		'https://api.heyreach.io/api/public/list/CreateEmptyList',
		input,
	);
});

it('deletes a webhook using the documented query ID and no request body', async () => {
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(response(204));
	await expect(
		createHeyReachOperation('webhooks.delete')(ctx, { webhookId: 1234 }),
	).resolves.toEqual({ success: true });
	expectCall(
		fetch,
		0,
		'DELETE',
		'https://api.heyreach.io/api/public/webhooks/DeleteWebhook?webhookId=1234',
	);
});

it.each([
	{ accountId: 123, proxyCountryCode: 'US' },
	{
		accountId: 123,
		customProxy: {
			host: 'proxy.example.com',
			port: 443,
			username: 'fixture-user',
			password: 'fixture-password',
		},
	},
])('sends one documented proxy mode', async (body) => {
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(response(200));
	await createHeyReachOperation('senders.updateProxy')(ctx, body);
	expectCall(
		fetch,
		0,
		'POST',
		'https://api.heyreach.io/api/public/li_account/UpdateProxy',
		body,
	);
});

it('rejects proxy input that supplies both modes', () => {
	const schema = getHeyReachInputSchema('senders.updateProxy');
	expect(schema.safeParse({ accountId: 123 }).success).toBe(false);
	expect(
		schema.safeParse({
			accountId: 123,
			proxyCountryCode: 'US',
			customProxy: {
				host: 'proxy.example.com',
				port: 443,
				username: 'fixture-user',
				password: 'fixture-password',
			},
		}).success,
	).toBe(false);
});

it('accepts arbitrary custom field names and null deletions', async () => {
	const input = {
		listId: 23,
		leadMemberIdOrUrl: '13123123',
		customFields: { region: 'EMEA', priority: null },
	};
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(response(200, { customFields: [] }));
	await createHeyReachOperation('listLeads.updateCustomFields')(ctx, input);
	expectCall(
		fetch,
		0,
		'PATCH',
		'https://api.heyreach.io/api/public/list/UpdateLeadCustomFields/lists/23/leads/custom-fields',
		{
			leadMemberIdOrUrl: '13123123',
			customFields: { region: 'EMEA', priority: null },
		},
	);
});

it('masks unfamiliar email addresses in the provider error message', async () => {
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			response(401, { detail: 'Key belongs to owner@example.test' }),
		);
	await expect(
		createHeyReachOperation('account.checkKey')(ctx, {}),
	).rejects.toMatchObject({
		message: 'HeyReach 401: Key belongs to [REDACTED]',
	});
});
