import { readFileSync } from 'node:fs';
import { join } from 'node:path';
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
const body = () => JSON.parse(String(mock.mock.calls.at(-1)![1]?.body));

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
	mock
		.mockReset()
		.mockImplementation(async () => Response.json({ requestStatus, booking }));
	await api.bookings.update({
		orderNumber: 'RSQ6K2F',
		// What was read is accepted as it is, also by its type.
		body: read.booking,
	});
	const { creditCard, ...rest } = booking;
	expect(body()).toEqual(rest);
});

test('refuses an update that would delete participants', async () => {
	const { participants, ...item } = booking.items[0]!;
	const [{ quantities, ...bare }] = booking.items as [
		(typeof booking.items)[number],
	];
	const { customer, items, ...rest } = booking;
	for (const [body, name] of [
		[{ ...booking, items: [bare] }, 'quantities'],
		[{ ...booking, items: [{ ...bare, quantities: [{}] }] }, 'quantities'],
		[{ ...booking, items: [{ participants, quantities }] }, 'productCode'],
		[{ ...rest, items }, 'customer'],
		[{ ...rest, customer }, 'items'],
		[{ ...booking, items: [] }, 'items'],
	] as const)
		await expect(
			api.bookings.update({ orderNumber: 'RSQ6K2F', body: body as never }),
		).rejects.toThrow(name);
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
		body: got,
	});
	expect(body()).toEqual(JSON.parse(JSON.stringify(read)));
});

const whole = {
	orderNumber: 'RSQ6K2F',
	customer: { id: 2, firstName: 'Rick', name: 'Rick', phone: '+61484123456' },
	items: [
		{
			productCode: 'P12345',
			quantities: [{ optionLabel: 'Adult', value: 1 }],
			participants: [{ fields: [{ label: 'First Name', value: 'Rick' }] }],
			pickupLocation: { locationName: 'Harbour Hotel' },
		},
	],
	fields: [
		{ label: 'Special Requirements', value: 'Peanut allergy' },
		{ label: 'Hotel', value: '' },
	],
	resellerComments: 'Voucher 8812',
	resellerReference: 'AG-1042',
};
const change = (body: object) =>
	// Each case leaves out or empties a part.
	api.bookings.update({ orderNumber: 'RSQ6K2F', body: body as never });

test('refuses an update that leaves out what Rezdy would delete', async () => {
	mock.mockImplementation(async () =>
		Response.json({ requestStatus, booking: whole }),
	);
	const { fields, resellerComments, resellerReference, ...rest } = whole;
	const [item] = whole.items;
	const { pickupLocation, ...walking } = item!;
	const { phone, ...customer } = whole.customer;
	for (const [sent, names] of [
		[rest, 'fields, resellerComments, resellerReference'],
		[{ ...whole, fields: [{ label: 'Hotel', value: 'Ibis' }] }, 'fields'],
		[{ ...whole, customer }, 'customer.phone'],
		[{ ...whole, items: [walking] }, 'items.0.pickupLocation'],
		[
			{ ...whole, items: [{ ...item, participants: [{}] }] },
			'items.0.participants.0.fields',
		],
		// The label alone is no answer.
		[
			{
				...whole,
				fields: [{ label: 'Special Requirements' }, whole.fields[1]],
			},
			'fields',
		],
		[
			{
				...whole,
				items: [
					{
						...item,
						participants: [{ fields: [{ label: 'First Name' }] }],
					},
				],
			},
			'items.0.participants.0.fields',
		],
	] as const) {
		const failed = change(sent);
		await expect(failed).rejects.toThrow(`Rezdy would delete ${names}.`);
		await expect(failed).rejects.not.toThrow('Peanut');
	}
	expect(mock.mock.calls.every(([, init]) => init?.method === 'GET')).toBe(
		true,
	);
	await expect(change({ ...whole, customer: {} })).rejects.toThrow('customer');
});

test('sends a whole booking, and null for what is cleared on purpose', async () => {
	mock.mockImplementation(async () =>
		Response.json({ requestStatus, booking: whole }),
	);
	const sent = { ...whole, resellerComments: null, fields: [] };
	await change(sent);
	const [address, init] = mock.mock.calls.at(-1)!;
	expect(String(address)).toBe('https://api.rezdy.com/v1/bookings/RSQ6K2F');
	expect(init?.method).toBe('PUT');
	expect(body()).toEqual(sent);
	mock.mockReset().mockRejectedValue(new Error('offline'));
	await expect(change(whole)).rejects.toThrow('bookings.get');
	expect(mock).toHaveBeenCalledTimes(1);
});

test('refuses an update that drops one of two participants', async () => {
	const person = (value: string) => ({
		fields: [{ label: 'First Name', value }],
	});
	const [item] = whole.items;
	const two = {
		...whole,
		items: [{ ...item, participants: [person('Rick'), person('Morty')] }],
	};
	mock.mockImplementation(async () =>
		Response.json({ requestStatus, booking: two }),
	);
	const sent = (participants: object[] | null) =>
		change({ ...two, items: [{ ...item, participants }] });
	await expect(sent([person('Rick')])).rejects.toThrow(
		'Rezdy would delete items.0.participants.1.',
	);
	expect(mock).toHaveBeenCalledTimes(1);
	for (const meant of [[], null, [person('Rick'), person('Summer')]])
		await expect(sent(meant)).resolves.toBeDefined();
});

test('sends no update when the booking could not be read first', async () => {
	for (const reply of [
		{},
		{ requestStatus },
		{ requestStatus, booking: null },
		{ requestStatus, booking: 'x' },
	]) {
		mock.mockReset().mockImplementation(async () => Response.json(reply));
		await expect(change(whole)).rejects.toThrow('was not sent');
		expect(mock).toHaveBeenCalledTimes(1);
	}
});

test('takes a product, an extra and a pickup list back as they were read', async () => {
	const wire: { id: string; response: Record<string, object> }[] = JSON.parse(
		readFileSync(join(__dirname, 'wire.json'), 'utf8'),
	);
	const reply = (id: string) => wire.find((c) => c.id === id)!.response;
	mock
		.mockResolvedValueOnce(Response.json(reply('products.get')))
		.mockResolvedValueOnce(Response.json({ requestStatus }));
	// The whole product of Rezdy's own example, with a Phone field and price options with ids.
	const { product } = await api.products.get({ productCode: 'PWQF1Y' });
	expect(product.bookingFields?.some((f) => f.fieldType === 'Phone')).toBe(
		true,
	);
	await api.products.update({
		...product,
		productCode: 'PWQF1Y',
		sessionUpdateMode: 'PRODUCT_ONLY',
	} as never);
	const sent = body();
	expect(sent.bookingFields).toEqual(product.bookingFields);
	expect(sent.priceOptions).toEqual(
		product.priceOptions?.map(({ id, ...option }) => option),
	);
	expect(sent.name).toBe(product.name);
	for (const name of ['productType', 'supplierId', 'images', 'timezone'])
		expect(sent).not.toHaveProperty(name);

	mock
		.mockResolvedValueOnce(Response.json({ requestStatus, extra: { id: 7 } }))
		.mockResolvedValueOnce(Response.json({ requestStatus }));
	const extra = { id: 7, name: 'Camera', description: null, price: 15 };
	await api.extras.update({ ...extra, extraId: 7 }).catch(() => undefined);
	expect(body()).toEqual({ name: 'Camera', price: 15 });
	const list = {
		id: 12,
		name: 'Hotels',
		pickupLocations: [{ locationName: 'Harbour Hotel' }],
	};
	mock.mockReset().mockResolvedValue(Response.json({ requestStatus }));
	await api.pickups
		.update({ ...list, pickupListId: 12 })
		.catch(() => undefined);
	expect(body()).toEqual({
		name: 'Hotels',
		pickupLocations: list.pickupLocations,
	});
});
