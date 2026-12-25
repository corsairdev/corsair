import { createCorsair } from 'corsair/core';
import { wetravel } from './index';

const mock = jest.spyOn(globalThis, 'fetch');
beforeEach(() => {
	mock.mockReset().mockRejectedValue(new Error('offline'));
});
afterAll(() => {
	mock.mockRestore();
});
// Tokens are kept per key, so each test has its own.
let count = 0;
const app = () =>
	createCorsair({
		plugins: [
			wetravel({
				key: `partner-key-${count++}`,
				permissions: { mode: 'open' },
			}),
		],
	}).wetravel.api;
const granted = (access_token: string) =>
	Response.json({ access_token }, { status: 201 });
const bearer = (call: number) =>
	new Headers(mock.mock.calls[call]![1]?.headers).get('Authorization');

test('gets one token for calls at the same time and renews a refused one once', async () => {
	const { suppliers, trips } = app();
	mock
		.mockResolvedValueOnce(granted('session-one'))
		.mockResolvedValueOnce(Response.json({ data: [] }))
		.mockResolvedValueOnce(Response.json({ data: [] }));
	await Promise.all([suppliers.list({}), trips.list({})]);
	expect([bearer(1), bearer(2)]).toEqual([
		'Bearer session-one',
		'Bearer session-one',
	]);
	mock
		.mockResolvedValueOnce(
			Response.json({ error: 'A token is not valid.' }, { status: 401 }),
		)
		.mockResolvedValueOnce(granted('session-two'))
		.mockResolvedValueOnce(new Response(null, { status: 204 }));
	await expect(trips.delete({ uuid: '4255559840' })).resolves.toBeNull();
	expect(bearer(5)).toBe('Bearer session-two');
	expect(mock).toHaveBeenCalledTimes(6);
});

test('reports a wrong key with status 401', async () => {
	const { trips } = app();
	mock.mockResolvedValueOnce(
		Response.json({ error: 'A token is not valid.' }, { status: 400 }),
	);
	const failed = trips.list({ per_page: 1 });
	await expect(failed).rejects.toMatchObject({ status: 401 });
	await expect(failed).rejects.toThrow('the Partner API key is wrong');
	expect(mock).toHaveBeenCalledTimes(1);
});

test('gives back what a batch did when only a part of it worked', async () => {
	const { bookings } = app();
	const reply = {
		successful_count: 1,
		failed_count: 1,
		data: [{ id: '8812034' }],
		errors: [{ message: 'Order not found' }],
	};
	mock
		.mockResolvedValueOnce(granted('session-token'))
		.mockResolvedValueOnce(Response.json(reply));
	const order = { option_id: 41, price: 45000 };
	expect(
		await bookings.setCustomPrices({
			batches: [
				{ order_id: '8812034', ...order },
				{ order_id: '1', ...order },
			],
		}),
	).toEqual(reply);
	await expect(bookings.setCustomPrices({ batches: [] })).rejects.toThrow(
		'batches',
	);
});

test('reads availability without the key', async () => {
	const { availability } = app();
	mock.mockResolvedValueOnce(Response.json({ availabilities: [] }));
	const range = {
		product_ids: ['4255559840'],
		departure_date_gte: '2027-06-01',
	};
	await availability.list({ ...range, departure_date_lte: '2027-06-30' });
	expect(bearer(0)).toBeNull();
	await expect(
		availability.list({ ...range, departure_date_lte: '2027-12-30' }),
	).rejects.toThrow('at most 100 days');
	await expect(
		availability.list({ ...range, departure_date_lte: '2027-06-31' }),
	).rejects.toThrow('departure_date_lte');
	expect(mock).toHaveBeenCalledTimes(1);
});

test('names the fields of a refusal without its sentence', async () => {
	const { availability } = app();
	mock.mockResolvedValueOnce(
		Response.json(
			{
				error: {
					code: 'parameter_invalid',
					message: 'Ann Example is not known',
					fields: [{ field: 'product_ids[]', code: 'required' }],
				},
			},
			{ status: 400 },
		),
	);
	const failed = availability.list({
		product_ids: ['1'],
		departure_date_gte: '2027-06-01',
		departure_date_lte: '2027-06-01',
	});
	await expect(failed).rejects.toThrow(
		'(400 parameter_invalid): the request was not accepted. Check product_ids[].',
	);
	await expect(failed).rejects.not.toThrow('Ann');
});

test('does not ask for everything by accident', async () => {
	const { leads, transactions } = app();
	await expect(leads.list({ trip_uuids: [] })).rejects.toThrow('trip_uuids');
	await expect(
		transactions.list({ filters: { trip_uuids: [] } }),
	).rejects.toThrow('trip_uuids');
	expect(mock).not.toHaveBeenCalled();
});
