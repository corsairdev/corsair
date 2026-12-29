import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { anrokEndpointsNested as endpoints } from './endpoints/catalog';
import { getAnrokOutputSchema } from './endpoints/openapi-schema';
import type { AnrokContext } from './index';
import { anrok } from './index';

const cursor = 'eyJleGFtcGxlIjoidGhpcyBpcyBhbiBleGFtcGxlIGN1cnNvciJ9';
const key = 'mock-anrok-credential';
const address = {
	country: 'us',
	line1: '1450 Cherokee St',
	city: 'Denver',
	region: 'CO',
	postalCode: '80204',
};
const estimate = {
	currencyCode: 'usd',
	accountingTime: '2022-01-02T03:30:00Z',
	accountingTimeZone: 'UTC' as const,
	lineItems: [
		{
			id: 'item-1',
			productExternalId: 'saas-product-1',
			amount: 15000,
			isTaxIncludedInAmount: false,
			quantity: '1',
		},
		{
			id: 'item-2',
			productExternalId: 'saas-product-2',
			amount: 31000,
			isTaxIncludedInAmount: true,
			quantity: '12.3',
		},
		{ id: 'item-3', productExternalId: 'not-taxable-3', amount: 24000 },
	],
	customerAddress: address,
	shipFromAddress: {
		country: 'us',
		line1: '230 S LaSalle St',
		city: 'Chicago',
		region: 'IL',
		postalCode: '60604',
	},
};
const fixtures = require('./reference-examples.json') as Record<
	string,
	unknown[]
>;

function reply(body: unknown, status = 200) {
	return new Response(body === undefined ? null : JSON.stringify(body), {
		status,
		headers: { 'Content-Type': 'application/json' },
	});
}
function ctx(): AnrokContext {
	return {
		key,
		options: {},
		db: {},
		endpoints: {},
		$getAccountId: async () => 'test-account',
	} as unknown as AnrokContext;
}

it('posts the cursor and bearer header for the next products page', async () => {
	const first = { products: [], nextCursor: cursor, hasMore: true };
	const fetcher = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(reply(first))
		.mockResolvedValueOnce(
			reply({ products: [], nextCursor: null, hasMore: false }),
		);
	const c = createCorsair({ plugins: [anrok({ key })] });
	await expect(c.anrok.api.products.list({ limit: 1 })).resolves.toEqual(first);
	await c.anrok.api.products.list({ limit: 1, cursor });
	expect(
		fetcher.mock.calls.map(([url, init]) => [
			String(url),
			init?.method,
			new Headers(init?.headers).get('Authorization'),
			JSON.parse(String(init?.body)),
		]),
	).toEqual([
		[
			'https://api.anrok.com/v1/seller/products/list',
			'POST',
			`Bearer ${key}`,
			{ limit: 1 },
		],
		[
			'https://api.anrok.com/v1/seller/products/list',
			'POST',
			`Bearer ${key}`,
			{ limit: 1, cursor },
		],
	]);
});

it('uses the default option with an empty stored key and gives a stored key priority', async () => {
	const db = createTestDatabase();
	try {
		await createIntegrationAndAccount(db.db, 'anrok');
		const c = createCorsair({
			plugins: [anrok({ key })],
			database: db.db,
			kek: '0123456789abcdef0123456789abcdef',
		});
		const { keys } = c.anrok;
		await keys.issue_new_dek();
		const fetcher = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(
				reply({ products: [], nextCursor: null, hasMore: false }),
			)
			.mockResolvedValueOnce(
				reply({ products: [], nextCursor: null, hasMore: false }),
			);
		expect(await keys.get_api_key()).toBeNull();
		await c.anrok.api.products.list({});
		await keys.set_api_key('mock-anrok-stored');
		await c.anrok.api.products.list({});
		expect(
			fetcher.mock.calls.map(([, init]) =>
				new Headers(init?.headers).get('Authorization'),
			),
		).toEqual([`Bearer ${key}`, 'Bearer mock-anrok-stored']);
	} finally {
		db.cleanup();
	}
});

it('posts the documented invoice estimate and the version-guarded void', async () => {
	const estimateResult = fixtures['transactions.estimate']?.[0];
	expect(estimateResult).toBeDefined();
	const fetcher = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(reply(estimateResult))
		.mockResolvedValueOnce(reply({}));
	await expect(
		endpoints.transactions.estimate(ctx(), estimate),
	).resolves.toEqual(estimateResult);
	await expect(
		endpoints.transactions.void(ctx(), {
			transactionId: 'stripe:in_1JSW342eZvKYlo2C',
			transactionExpectedVersion: 1,
		}),
	).resolves.toEqual({});
	const [estimateUrl, estimateInit] = fetcher.mock.calls[0] ?? [];
	expect(String(estimateUrl)).toBe(
		'https://api.anrok.com/v1/seller/transactions/createEphemeral',
	);
	expect(estimateInit?.method).toBe('POST');
	expect(JSON.parse(String(estimateInit?.body))).toEqual(estimate);
	const [voidUrl, voidInit] = fetcher.mock.calls[1] ?? [];
	expect(String(voidUrl)).toBe(
		'https://api.anrok.com/v1/seller/transactions/id:stripe%3Ain_1JSW342eZvKYlo2C/void',
	);
	expect(voidInit?.method).toBe('POST');
	expect(JSON.parse(String(voidInit?.body))).toEqual({
		transactionExpectedVersion: 1,
	});
});

it('keeps the documented invalid cursor machine code', async () => {
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(reply({ type: 'invalidCursor' }, 409));
	await expect(
		endpoints.products.list(ctx(), { cursor }),
	).rejects.toMatchObject({
		status: 409,
		message: 'Anrok 409: invalidCursor',
		body: { type: 'invalidCursor' },
	});
});

it.each(['', ' ', '-'])(
	'leaves the original Anrok message intact when tax ID and address inputs are %j',
	async (value) => {
		jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(
				reply(
					{ message: 'Invalid value: "" (empty). Supply a valid tax ID.' },
					400,
				),
			);
		await expect(
			endpoints.taxIds.validate(ctx(), {
				customerAddress: { ...address, line1: value },
				customerTaxIds: [{ value }],
			}),
		).rejects.toThrow(
			'Anrok 400: Invalid value: "" (empty). Supply a valid tax ID.',
		);
	},
);

it('rejects nested fields that are outside the transaction schema', async () => {
	await expect(
		endpoints.transactions.estimate(ctx(), {
			...estimate,
			lineItems: [{ ...estimate.lineItems[0], unknownFlag: true }],
		} as never),
	).rejects.toThrow(/lineItems.0: 1 unknown field/);
});

it.each(Object.entries(fixtures))(
	'%s parses each published success example',
	(id, bodies) => {
		for (const body of bodies)
			expect(getAnrokOutputSchema(id).safeParse(body).success).toBe(true);
	},
);

it('does not validate a malformed normal transaction as a void transaction', () => {
	const schema = getAnrokOutputSchema('transactions.get');
	expect(
		schema.safeParse({ version: 1, type: 'normal', body: 'invalid' }).success,
	).toBe(false);
	expect(schema.safeParse({ version: 1, type: 'void' }).success).toBe(true);
});
