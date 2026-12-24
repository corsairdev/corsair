import { readFileSync } from 'node:fs';
import { createCorsair } from 'corsair/core';
import { send } from './client';
import { endpointSchemas as schemas } from './endpoints';
import { routes } from './endpoints/routes';
import { sumup } from './index';

afterEach(() => jest.restoreAllMocks());
const ids = { merchant_code: 'M1', transaction_id: 'tx' };
const reader = { merchant_code: 'M1', reader_id: 'r' };
const total_amount = { currency: 'CLP', value: 1000 };
it('sends integer minor units, never a legacy amount or accidental full refund', async () => {
	const mock = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValue(Response.json({}, { status: 201 }));
	const account = createCorsair({ plugins: [sumup({ key: 'bound' })] }).sumup;
	for (const body of [
		{ amount: 5 },
		{ amount_minor: 24.42 },
		{ amount_minor: 0 },
		{ amount_minor: -1 },
		{ amount_minor: 1e20 },
		{},
	])
		expect(
			schemas['transactions.refund'].input.safeParse({ ...ids, body }).success,
		).toBe(false);
	await account.api.transactions.refund({
		...ids,
		body: { amount_minor: 500 },
	});
	expect(mock.mock.calls[0]?.[1]?.body).toBe('{"amount":500}');
	expect(routes['transactions.refund'].description).toContain(
		'500 for EUR 5.00',
	);
});
it.each([
	[{ errors: { type: 'READER_OFFLINE' } }, 'READER_OFFLINE'],
	[{ errors: { type: 'INVALID_AFFILIATE_KEY' } }, 'INVALID_AFFILIATE_KEY'],
	[[{ error_code: 'MISSING', message: 'private' }], 'MISSING'],
	[
		{
			type: 'https://developer.sumup.com/problem/unprocessable-entity',
			errors: [
				{
					code: 'INVALID_AMOUNT',
					reason: 'amount_too_high',
					max_refundable_amount: 1000,
					detail: 'private',
				},
			],
		},
		'INVALID_AMOUNT amount_too_high max_refundable_amount=1000',
	],
	[{ error_code: 'CHECKOUT_PROCESSED' }, 'checkouts.get'],
] as const)('exposes only safe details for %j', async (problem, reason) => {
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValue(Response.json(problem, { status: 422 }));
	const error = await send('bound', 'checkouts.process', {}).catch((e) => e);
	expect(error).toBeInstanceOf(Error);
	if (!(error instanceof Error)) throw error;
	expect(error.message).toContain(reason);
	expect(error.message).not.toContain('private');
});
it('explains recovery even for a missing reader reply', async () => {
	jest.spyOn(globalThis, 'fetch').mockRejectedValue(new Error('private'));
	const error = await send('bound', 'readers.startCheckout', {}).catch(String);
	expect(error).toContain('transactions.get');
	// An idle reader doesn't show whether the earlier payment went through.
	expect(error).not.toContain('readers.status');
	expect(routes['readers.startCheckout'].description).not.toContain(
		'readers.status',
	);
	expect(routes['readers.startCheckout'].description).toContain(
		'affiliate.foreign_transaction_id',
	);
});
it('uses three distinct whole percentages and validates the included Go tip', () => {
	const schema = schemas['readers.startCheckout'].input;
	for (const tip_rates of [
		[0.1, 0.2, 0.3, 0.4],
		[0.1, 0.1, 0.2],
		[0.1, 0.155, 0.2],
		[0.1, 0.2, 1.01],
		[0, 0.1, 0.2],
	])
		expect(
			schema.safeParse({ ...reader, body: { total_amount, tip_rates } })
				.success,
		).toBe(false);
	for (const tip_rates of [
		[0.1, 0.15, 0.2],
		[0.01, 0.2, 1],
	])
		expect(
			schema.safeParse({ ...reader, body: { total_amount, tip_rates } })
				.success,
		).toBe(true);
	for (const tip_amount of [-1, 1001])
		expect(
			schemas['readers.startGoCheckout'].input.safeParse({
				...reader,
				body: { total_amount, tip_amount, client_transaction_id: 'a' },
			}).success,
		).toBe(false);
});
it('uses whole CLP on the reader request and retains the two-place reader response', async () => {
	const mock = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json({ data: { checkout_id: 'order' } }))
		.mockResolvedValueOnce(
			Response.json({
				data: { total_amount: { currency: 'CLP', value: 100000 } },
			}),
		);
	const account = createCorsair({ plugins: [sumup({ key: 'bound' })] }).sumup;
	await account.api.readers.startCheckout({
		...reader,
		body: { total_amount },
	});
	expect(
		JSON.parse(String(mock.mock.calls[0]?.[1]?.body)).total_amount,
	).toEqual(total_amount);
	expect(
		await account.api.readers.getCheckout({ ...reader, checkout_id: 'order' }),
	).toMatchObject({ data: { total_amount: { value: 100000 } } });
	expect(routes['readers.getCheckout'].description).toContain('100000');
});
it('permits zero for supported card setup and checks currency precision', () => {
	for (const id of ['checkouts.prepare', 'checkouts.create'] as const) {
		const input = schemas[id].input;
		const body = {
			checkout_reference: 'order',
			merchant_code: 'M1',
			currency: 'EUR',
			amount: 0,
		};
		expect(input.safeParse({ body }).success).toBe(false);
		expect(
			input.safeParse({
				body: {
					...body,
					customer_id: 'customer',
					purpose: 'SETUP_RECURRING_PAYMENT',
				},
			}).success,
		).toBe(true);
		for (const currency of ['HUF', 'COP', 'CLP'])
			expect(
				input.safeParse({ body: { ...body, currency, amount: 2.51 } }).success,
			).toBe(false);
		expect(input.safeParse({ body: { ...body, amount: 2.51 } }).success).toBe(
			true,
		);
	}
});
it.each([
	'readers.unpair',
	'members.remove',
	'roles.remove',
	'readers.terminateCheckout',
	'customers.deactivateInstrument',
] as const)('%s accepts empty successes but refuses other objects', (id) => {
	const schema = schemas[id].output;
	expect(schema.safeParse(null).success).toBe(true);
	expect(schema.safeParse({}).success).toBe(true);
	expect(schema.safeParse({ error: 'unknown' }).success).toBe(false);
});
it('documents the default key and a valid refund input', () => {
	const docs = readFileSync(__dirname + '/plugin-docs.yaml', 'utf8');
	expect(docs).toContain('recommendedAuth: api_key');
	expect(docs).toContain('amount_minor: 2442');
});
