import { createCorsair } from 'corsair/core';
import { rezdy } from './index';

const mock = jest.spyOn(globalThis, 'fetch');
beforeEach(() => {
	mock.mockReset().mockRejectedValue(new Error('offline'));
});
afterAll(() => {
	mock.mockRestore();
});
const api = createCorsair({
	plugins: [rezdy({ key: 'private-key', permissions: { mode: 'open' } })],
}).rezdy.api;
const requestStatus = { success: true, version: 'v1' };
const refusal = (error: object) => ({
	requestStatus: { success: false, error },
});
const body = () => JSON.parse(String(mock.mock.calls[0]![1]?.body));

test('reads a refusal inside any status', async () => {
	for (const status of [200, 400]) {
		mock.mockResolvedValueOnce(
			Response.json(
				refusal({
					errorCode: '21',
					errorMessage: 'Rick Sanchez cannot book',
					seatsAvailable: 2,
				}),
				{ status },
			),
		);
		const failed = api.bookings.cancel({
			orderNumber: 'RSQ6K2F',
			sendNotifications: false,
		});
		await expect(failed).rejects.toThrow(
			'not enough seats are free in this session, 2 left',
		);
		await expect(failed).rejects.not.toThrow('Rick');
	}
});

test('reports a wrong key with status 401', async () => {
	mock.mockResolvedValueOnce(
		Response.json(
			refusal({ errorCode: '4', errorMessage: 'Invalid API Key' }),
			{ status: 401 },
		),
	);
	const failed = api.categories.list({ limit: 1 });
	await expect(failed).rejects.toMatchObject({ status: 401 });
	await expect(failed).rejects.toThrow('the API key is wrong or missing');
});

test('takes 406 for the rate limit it is, and does not send a change again', async () => {
	mock.mockResolvedValue(new Response('Too Many Requests', { status: 406 }));
	await expect(
		api.categories.addProduct({ categoryId: 31, productCode: 'P12345' }),
	).rejects.toMatchObject({ status: 429 });
	expect(mock).toHaveBeenCalledTimes(1);
});

const booking = {
	orderNumber: 'RSQ6K2F',
	supplierId: 13398,
	customer: { id: 2, firstName: 'Rick' },
	items: [
		{
			productCode: 'P12345',
			quantities: [{ optionLabel: 'Adult', value: 1 }],
			participants: [{ fields: [{ label: 'First Name', value: 'Rick' }] }],
		},
	],
	creditCard: { cardType: 'VISA', cardNumber: '4111', cardToken: 'tok_1' },
};

test('gives a booking back the way it was read, without card data', async () => {
	mock.mockResolvedValue(Response.json({ requestStatus, booking }));
	const read = await api.bookings.get({ orderNumber: 'RSQ6K2F' });
	expect(read.booking).toEqual({
		...booking,
		creditCard: { cardType: 'VISA' },
	});
	mock.mockReset().mockResolvedValue(Response.json({ requestStatus, booking }));
	await api.bookings.update({
		orderNumber: 'RSQ6K2F',
		// What was read is accepted as it is.
		body: read.booking as never,
	});
	const { creditCard, ...rest } = booking;
	expect(body()).toEqual(rest);
});

test('refuses an update that would delete participants', async () => {
	const { participants, ...item } = booking.items[0]!;
	await expect(
		api.bookings.update({
			orderNumber: 'RSQ6K2F',
			body: { ...booking, items: [item] } as never,
		}),
	).rejects.toThrow('participants');
	expect(mock).not.toHaveBeenCalled();
});

test('never takes a card number', async () => {
	const { customer, items } = booking;
	const make = (creditCard: object) =>
		api.bookings.create({
			customer: { firstName: customer.firstName },
			items,
			sendNotifications: false,
			creditCard: creditCard as never,
		});
	await expect(
		make({ cardNumber: '4111111111111111', cardSecurityNumber: '123' }),
	).rejects.toThrow('creditCard');
	expect(mock).not.toHaveBeenCalled();
	mock.mockResolvedValueOnce(Response.json({ requestStatus, booking }));
	await make({ cardToken: 'tok_1' });
	expect(body().creditCard).toEqual({ cardToken: 'tok_1' });
});

test('asks for a product, a time and a change before it touches sessions', async () => {
	const span = {
		startTimeLocal: '2027-01-15 00:00:00',
		endTimeLocal: '2027-01-15 23:59:59',
	};
	// Without a product code Rezdy changes the sessions of all products.
	await expect(
		api.availability.updateRange({
			...span,
			productCode: '',
			seatsAvailable: 0,
		}),
	).rejects.toThrow('productCode');
	await expect(
		api.availability.updateRange({ ...span, productCode: 'P12345' }),
	).rejects.toThrow('Give seats');
	await expect(
		api.availability.updateRange({
			productCode: 'P12345',
			startTimeLocal: span.startTimeLocal,
			seats: 5,
		}),
	).rejects.toThrow('Give a start and an end');
	await expect(
		api.checkins.setSession({ productCode: 'P12345', checkin: true }),
	).rejects.toThrow('Give startTimeLocal');
	await expect(
		api.availability.delete({
			productCode: 'P12345',
			startTimeLocal: '2027-02-30 09:00:00',
		}),
	).rejects.toThrow('time zone of the supplier');
	expect(mock).not.toHaveBeenCalled();
});

test('takes a booking back as it was read, also with empty parts', async () => {
	const read = {
		...booking,
		fields: null,
		items: [
			{
				productCode: 'P12345',
				quantities: [{ optionLabel: 'Adult', value: '1' }],
				participants: null,
			},
		],
		creditCard: undefined,
	};
	mock.mockImplementation(async () =>
		Response.json({ requestStatus, booking: read }),
	);
	const { booking: got } = await api.bookings.get({ orderNumber: 'RSQ6K2F' });
	mock.mockClear();
	await api.bookings.update({
		orderNumber: 'RSQ6K2F',
		// What was read is accepted as it is.
		body: got as never,
	});
	expect(body()).toEqual(JSON.parse(JSON.stringify(read)));
});
