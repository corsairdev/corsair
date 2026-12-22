import { createHmac } from 'node:crypto';
import { errorHandlers } from './error-handlers';
import type { JobberContext } from './index';
import { createJobberOperation, jobber } from './index';
import { jobberTopics } from './webhook-topics';
import { jobberWebhooks, matchJobberTenant } from './webhooks';

const ctx = {
	key: 'jobber-test-token',
	options: {},
	$getAccountId: async () => 'jobber-test',
} as JobberContext;

afterEach(() => jest.restoreAllMocks());

it('passes the next Jobber cursor in the GraphQL variables', async () => {
	const node = {
		id: 'Z2lkOi8vSm9iYmVyL0NsaWVudC8xMTkxOTUzNDA',
		name: 'Sarah Smith',
	};
	const first = {
		nodes: [node],
		totalCount: 2,
		pageInfo: { endCursor: 'MQ==', hasNextPage: true },
	};
	const last = { nodes: [], pageInfo: { hasNextPage: false } };
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json({ data: { clients: first } }))
		.mockResolvedValueOnce(Response.json({ data: { clients: last } }));
	const list = createJobberOperation('clients.list');
	const page = await list(ctx, { first: 1 });
	expect(page).toEqual(first);
	if (!page.pageInfo?.endCursor)
		throw new Error('Jobber did not return the next cursor');
	await expect(
		list(ctx, { first: 1, after: page.pageInfo.endCursor }),
	).resolves.toEqual(last);
	const query =
		'query Clients($searchTerm: String, $after: String, $before: String, $first: Int, $last: Int) { clients(searchTerm: $searchTerm, after: $after, before: $before, first: $first, last: $last) { nodes { id name firstName lastName companyName isCompany isArchived } pageInfo { endCursor startCursor hasNextPage hasPreviousPage } totalCount } }';
	expect(fetch).toHaveBeenNthCalledWith(
		2,
		'https://api.getjobber.com/api/graphql',
		expect.objectContaining({
			method: 'POST',
			body: JSON.stringify({ query, variables: { after: 'MQ==', first: 1 } }),
		}),
	);
});

it('sends client creation with the declared GraphQL input', async () => {
	const output = { client: { name: 'Sarah Smith' }, userErrors: [] };
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValue(Response.json({ data: { clientCreate: output } }));
	const args = { input: { firstName: 'Sarah', lastName: 'Smith' } };
	await expect(
		createJobberOperation('clients.create')(ctx, args),
	).resolves.toEqual(output);
	expect(fetch).toHaveBeenCalledWith(
		'https://api.getjobber.com/api/graphql',
		expect.objectContaining({
			method: 'POST',
			body: '{"query":"mutation ClientCreate($input: ClientCreateInput!) { clientCreate(input: $input) { client { id name firstName lastName companyName isCompany isArchived } userErrors { message path } } }","variables":{"input":{"firstName":"Sarah","lastName":"Smith"}}}',
		}),
	);
});

it('deletes a quote with its encoded ID and requires approval', async () => {
	const quoteId = 'Z2lkOi8vSm9iYmVyL1F1b3RlLzExOTE5NTM0MA';
	const result = { deletedQuote: { id: quoteId }, userErrors: [] };
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValue(Response.json({ data: { quoteDelete: result } }));
	await expect(
		createJobberOperation('quotes.delete')(ctx, { quoteId }),
	).resolves.toEqual(result);
	expect(fetch).toHaveBeenCalledWith(
		'https://api.getjobber.com/api/graphql',
		expect.objectContaining({
			method: 'POST',
			body: '{"query":"mutation QuoteDelete($quoteId: EncodedId!) { quoteDelete(quoteId: $quoteId) { deletedQuote { id quoteNumber quoteStatus title createdAt } userErrors { message path } } }","variables":{"quoteId":"Z2lkOi8vSm9iYmVyL1F1b3RlLzExOTE5NTM0MA"}}',
		}),
	);
	expect(jobber().endpointMeta?.['quotes.delete']?.riskLevel).toBe(
		'destructive',
	);
});

it('maps documented GraphQL throttling errors and keeps the provider reason', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValue(
		Response.json({
			errors: [{ message: 'Throttled', extensions: { code: 'THROTTLED' } }],
			extensions: {
				cost: {
					requestedQueryCost: 10001,
					actualQueryCost: 0,
					throttleStatus: {
						maximumAvailable: 10000,
						currentlyAvailable: 10000,
						restoreRate: 500,
					},
				},
			},
		}),
	);
	const error = await createJobberOperation('accounts.get')(ctx, {}).catch(
		(failure: unknown) => failure,
	);
	expect(error).toMatchObject({
		status: 429,
		message: 'Jobber 429: THROTTLED: Throttled',
		body: {
			cost: {
				requestedQueryCost: 10001,
				throttleStatus: { maximumAvailable: 10000 },
			},
		},
	});
	expect(errorHandlers.RATE_LIMIT_ERROR.match(error as Error)).toBe(true);
});

it('sends the required OAuth bearer and version headers for the account query', async () => {
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValue(
			Response.json({ data: { account: { name: 'Northwind' } } }),
		);
	await expect(createJobberOperation('accounts.get')(ctx, {})).resolves.toEqual(
		{ name: 'Northwind' },
	);
	expect(fetch).toHaveBeenCalledWith(
		'https://api.getjobber.com/api/graphql',
		expect.objectContaining({
			method: 'POST',
			body: '{"query":"query Account { account { id name createdAt } }","variables":{}}',
		}),
	);
	const headers = new Headers(fetch.mock.calls[0]?.[1]?.headers);
	expect(headers.get('authorization')).toBe('Bearer jobber-test-token');
	expect(headers.get('x-jobber-graphql-version')).toBe('2025-04-16');
	expect(jobber().oauthConfig).toMatchObject({
		authUrl: 'https://api.getjobber.com/api/oauth/authorize',
		tokenUrl: 'https://api.getjobber.com/api/oauth/token',
		pkce: true,
	});
});

it('routes the published Jobber webhook payload and bypasses verification for Hub delivery', async () => {
	const payload = {
		data: {
			webHookEvent: {
				topic: 'CLIENT_CREATE' as const,
				appId: '3ef22a50-072d-430c-a78f-b7646657560b',
				accountId: 'MQ==',
				itemId: 'MQ==',
				occurredAt: '2026-07-16T16:31:31-06:00',
			},
		},
	};
	const rawBody = JSON.stringify(payload);
	const signature = createHmac('sha256', ctx.key)
		.update(rawBody)
		.digest('base64');
	const headers = { 'x-jobber-hmac-sha256': signature };
	const hook = jobberWebhooks.clientCreate;
	expect(hook.match({ headers, body: payload })).toBe(true);
	expect(matchJobberTenant({ headers, body: payload })).toEqual({
		linkType: 'jobber_account_id',
		externalId: 'MQ==',
	});
	await expect(
		hook.handler(ctx, { headers, payload, rawBody }),
	).resolves.toEqual({ success: true, data: payload });
	await expect(
		hook.handler(ctx, { headers, payload, rawBody: rawBody + '\n' }),
	).resolves.toMatchObject({ statusCode: 401 });
	await expect(
		hook.handler({} as JobberContext, {
			headers: {},
			payload,
			hubVerified: true,
		}),
	).resolves.toEqual({ success: true, data: payload });
});

it.each(Object.entries(jobberTopics))(
	'delivers the signed %s webhook',
	async (name, topic) => {
		const payload = {
			data: {
				webHookEvent: {
					topic,
					appId: '3ef22a50-072d-430c-a78f-b7646657560b',
					accountId: 'MQ==',
					itemId: 'MQ==',
					occurredAt: '2026-07-16T16:31:31-06:00',
				},
			},
		};
		const rawBody = JSON.stringify(payload);
		const headers = {
			'x-jobber-hmac-sha256': createHmac('sha256', ctx.key)
				.update(rawBody)
				.digest('base64'),
		};
		const hook = jobberWebhooks[name as keyof typeof jobberWebhooks];
		expect(hook.match({ headers, body: payload })).toBe(true);
		await expect(
			hook.handler(ctx, { headers, payload, rawBody }),
		).resolves.toEqual({ success: true, data: payload });
	},
);

it('retries a temporary GraphQL throttle and returns the next response', async () => {
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			Response.json(
				{
					errors: [{ message: 'Throttled', extensions: { code: 'THROTTLED' } }],
					extensions: {
						cost: {
							requestedQueryCost: 10,
							throttleStatus: {
								maximumAvailable: 10000,
								currentlyAvailable: 5,
								restoreRate: 500,
							},
						},
					},
				},
				{ headers: { 'retry-after': '0' } },
			),
		)
		.mockResolvedValueOnce(
			Response.json({ data: { account: { name: 'Northwind' } } }),
		);
	await expect(createJobberOperation('accounts.get')(ctx, {})).resolves.toEqual(
		{ name: 'Northwind' },
	);
	expect(fetch).toHaveBeenCalledTimes(2);
});

it('only retries a 5xx for a read document', async () => {
	jest
		.spyOn(globalThis, 'fetch')
		.mockImplementation(async () => Response.json({}, { status: 503 }));
	for (const [id, args, maxRetries] of [
		['accounts.get', {}, 2],
		[
			'invoices.delete',
			{ invoiceId: 'Z2lkOi8vSm9iYmVyL0ludm9pY2UvMTE5MTk1MzQw' },
			0,
		],
	] as const) {
		const error = await createJobberOperation(id)(ctx, args).catch(
			(failure: unknown) => failure,
		);
		expect(error).toMatchObject({ status: 503 });
		await expect(
			errorHandlers.SERVER_ERROR.handler(error as Error),
		).resolves.toMatchObject({ maxRetries });
	}
});

it('selects the full name from the GraphQL user name object', async () => {
	const user = {
		id: 'Z2lkOi8vSm9iYmVyL1VzZXIvMTE5MTk1MzQw',
		name: { full: 'Sarah Smith' },
		status: 'ACTIVE',
	};
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValue(Response.json({ data: { user } }));
	await expect(createJobberOperation('users.get')(ctx, {})).resolves.toEqual(
		user,
	);
	expect(fetch.mock.calls[0]?.[1]?.body).toBe(
		'{"query":"query User($id: EncodedId) { user(id: $id) { id name { full } status } }","variables":{}}',
	);
});
