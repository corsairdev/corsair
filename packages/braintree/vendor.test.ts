import { createHash, createHmac } from 'node:crypto';
import { BraintreeGraphQLError } from './client';
import { createBraintreeOperation } from './endpoints';
import type { BraintreeContext } from './index';
import { braintreeWebhooks, matchBraintreeTenant } from './webhooks';

const ctx = {
	key: 'mock-public:mock-private',
	options: { environment: 'sandbox' },
	$getAccountId: async () => 'test-account',
} as BraintreeContext;
const mockFetch = jest.spyOn(globalThis, 'fetch');
const url = 'https://payments.sandbox.braintree-api.com/graphql';
const json = (data: unknown) =>
	new Response(JSON.stringify(data), {
		headers: { 'Content-Type': 'application/json' },
	});
afterEach(() => mockFetch.mockReset());
afterAll(() => mockFetch.mockRestore());

it('uses the documented Braintree-Version and Basic headers for a ping', async () => {
	mockFetch.mockResolvedValueOnce(json({ data: { ping: 'pong' } }));
	await expect(createBraintreeOperation('gateway.ping')(ctx, {})).resolves.toBe(
		'pong',
	);
	expect(mockFetch).toHaveBeenCalledWith(
		url,
		expect.objectContaining({
			method: 'POST',
			body: '{"query":"query GatewayPing { ping }","variables":{}}',
		}),
	);
	expect(
		new Headers(mockFetch.mock.calls[0]?.[1]?.headers).get('braintree-version'),
	).toBe('2019-01-01');
});

it('continues a Relay customer search using the documented after cursor', async () => {
	const page = {
		edges: [{ node: { id: 'Y3VzdG9tZXJfMTIzNDU2', firstName: 'Ada' } }],
		pageInfo: { hasNextPage: true, endCursor: 'Y3Vyc29yOjE=' },
	};
	const end = { edges: [], pageInfo: { hasNextPage: false } };
	mockFetch
		.mockResolvedValueOnce(json({ data: { customers: page } }))
		.mockResolvedValueOnce(json({ data: { customers: end } }));
	const list = createBraintreeOperation('customers.list');
	const first = await list(ctx, { input: {}, first: 1 });
	expect(first).toEqual({
		items: [{ id: 'Y3VzdG9tZXJfMTIzNDU2', firstName: 'Ada' }],
		pageInfo: page.pageInfo,
	});
	await expect(
		list(ctx, {
			input: {},
			first: 1,
			after: first.pageInfo?.endCursor ?? undefined,
		}),
	).resolves.toEqual({ items: [], pageInfo: end.pageInfo });
	const sent = JSON.parse(String(mockFetch.mock.calls[1]?.[1]?.body));
	expect(sent.variables).toEqual({
		input: {},
		first: 1,
		after: 'Y3Vyc29yOjE=',
	});
	expect(sent.query).toContain(
		'customers(input: $input, first: $first, after: $after)',
	);
});

it('posts the documented createCustomer mutation and variables', async () => {
	mockFetch.mockResolvedValueOnce(
		json({
			data: { createCustomer: { customer: { id: 'Y3VzdG9tZXJfMTIzNDU2' } } },
		}),
	);
	await expect(
		createBraintreeOperation('customers.create')(ctx, {
			input: { customer: { firstName: 'Ada', lastName: 'Lovelace' } },
		}),
	).resolves.toEqual({ customer: { id: 'Y3VzdG9tZXJfMTIzNDU2' } });
	const sent = JSON.parse(String(mockFetch.mock.calls[0]?.[1]?.body));
	expect(sent.query).toContain(
		'mutation CustomersCreate($input: CreateCustomerInput) { createCustomer(input: $input)',
	);
	expect(sent.variables).toEqual({
		input: { customer: { firstName: 'Ada', lastName: 'Lovelace' } },
	});
});

it('sends the documented deleteCustomer mutation', async () => {
	mockFetch.mockResolvedValueOnce(
		json({ data: { deleteCustomer: { clientMutationId: 'remove-78214' } } }),
	);
	const input = {
		clientMutationId: 'remove-78214',
		customerId: 'Y3VzdG9tZXJfMTIzNDU2',
	};
	await expect(
		createBraintreeOperation('customers.delete')(ctx, { input }),
	).resolves.toEqual({ clientMutationId: 'remove-78214' });
	expect(mockFetch).toHaveBeenCalledWith(
		url,
		expect.objectContaining({
			method: 'POST',
			body: JSON.stringify({
				query:
					'mutation CustomersDelete($input: DeleteCustomerInput!) { deleteCustomer(input: $input) { clientMutationId } }',
				variables: { input },
			}),
		}),
	);
});

it('retains Braintree GraphQL error messages and legacy codes', async () => {
	mockFetch.mockResolvedValueOnce(
		json({
			errors: [
				{
					message: 'Customer not found.',
					path: ['deleteCustomer'],
					extensions: { errorClass: 'NOT_FOUND', legacyCode: '91565' },
				},
			],
		}),
	);
	const result = await createBraintreeOperation('customers.delete')(ctx, {
		input: { customerId: 'Y3VzdG9tZXJfMTIzNDU2' },
	}).catch((error: unknown) => error);
	expect(result).toBeInstanceOf(BraintreeGraphQLError);
	expect(result).toMatchObject({
		status: 404,
		codes: ['91565'],
		message: expect.stringContaining('Customer not found.'),
	});
});

it('verifies the Braintree signed form and trusts a Hub delivery without a key', async () => {
	const xml =
		'<?xml version="1.0"?><notification><kind>check</kind><timestamp>2012-01-01T00:00:00Z</timestamp><subject></subject></notification>';
	const encoded = Buffer.from(xml).toString('base64');
	const signature = createHmac(
		'sha1',
		createHash('sha1').update('mock-private').digest(),
	)
		.update(encoded)
		.digest('hex');
	const form = {
		bt_payload: encoded,
		bt_signature: `mock-public|${signature}`,
	};
	const route = 'DVob9duAAIT4wqxB0RDnJp3GG3n6WYSxy';
	expect(
		matchBraintreeTenant({
			headers: {},
			body: form,
			query: { braintreeAccount: route },
		}),
	).toEqual({
		linkType: 'braintree_callback_id',
		externalId: route,
	});
	const handler = braintreeWebhooks.notifications.delivery.handler;
	await expect(
		handler(ctx, { headers: {}, payload: form }),
	).resolves.toMatchObject({
		success: true,
		statusCode: 200,
		data: { kind: 'check', xml },
	});
	await expect(
		handler(ctx, {
			headers: {},
			payload: {
				...form,
				bt_signature: 'mock-public|aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa',
			},
		}),
	).resolves.toMatchObject({ statusCode: 401 });
	await expect(
		handler(
			{ ...ctx, key: '' },
			{ headers: {}, payload: form, hubVerified: true },
		),
	).resolves.toMatchObject({ success: true, statusCode: 200 });
});

it('signs the legacy Braintree verification challenge when Hub supplies only the stored webhook key', async () => {
	const value = 'a13a93dbca4e4026b8c9d649ea337911';
	const expected = createHmac(
		'sha1',
		createHash('sha1').update('mock-private').digest(),
	)
		.update(value)
		.digest('hex');
	const context = {
		...ctx,
		key: '',
		keys: {
			get_webhook_signature: async () => 'mock-public:mock-private',
		} as BraintreeContext['keys'],
	};
	await expect(
		braintreeWebhooks.notifications.challenge.handler(context, {
			headers: {},
			payload: undefined,
			query: { bt_challenge: value },
			hubVerified: true,
		}),
	).resolves.toEqual({
		success: true,
		statusCode: 200,
		returnToSender: { validationToken: `mock-public|${expected}` },
	});
});
