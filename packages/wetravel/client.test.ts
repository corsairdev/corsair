import { createCorsair } from 'corsair/core';
import { wetravel, wetravelEndpointOutputSchemas } from './index';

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
	// WeTravel knows three sizes of a page of leads.
	await expect(leads.list({ per_page: 10 as never })).rejects.toThrow(
		'per_page',
	);
	expect(mock).not.toHaveBeenCalled();
});

test('renews a token once for calls that were refused together', async () => {
	const { suppliers } = app();
	let issued = 0;
	mock.mockImplementation(async (input, init) => {
		if (String(input).endsWith('/auth/tokens/access'))
			return granted(`session-${++issued}`);
		return new Headers(init?.headers).get('Authorization') ===
			'Bearer session-1'
			? new Response(null, { status: 401 })
			: Response.json({ data: [] });
	});
	const pages = [1, 2, 3].map((page) => suppliers.list({ page }));
	await expect(Promise.all(pages)).resolves.toHaveLength(3);
	expect(issued).toBe(2);
});

test('tries a throttled sign-in again, also for a change', async () => {
	const { trips } = app();
	mock
		.mockResolvedValueOnce(
			new Response(null, { status: 429, headers: { 'Retry-After': '0' } }),
		)
		.mockResolvedValueOnce(granted('session-token'))
		.mockResolvedValueOnce(new Response(null, { status: 204 }));
	await expect(trips.delete({ uuid: '4255559840' })).resolves.toBeNull();
	expect(mock).toHaveBeenCalledTimes(3);
});

test('gives the state of a failed image job, with its reason', async () => {
	const { images } = app();
	const job = { job_id: 'a1b2', status: 'failed', error: 'Not an image' };
	mock
		.mockResolvedValueOnce(granted('session-token'))
		.mockResolvedValueOnce(Response.json(job));
	expect(await images.getUpload({ job_id: 'a1b2' })).toEqual(job);
});

test('takes null to lift the limit of a discount, and no range backwards', async () => {
	const { trips, availability } = app();
	mock
		.mockResolvedValueOnce(granted('session-token'))
		.mockResolvedValueOnce(Response.json({ uuid: '4255559840' }));
	await trips.update({
		uuid: '4255559840',
		discounts: [{ id: '5', quantity: null }],
	} as never);
	expect(JSON.parse(String(mock.mock.calls[1]![1]?.body))).toEqual({
		discounts: [{ id: '5', quantity: null }],
	});
	await expect(
		availability.list({
			product_ids: ['1'],
			departure_date_gte: '2027-06-02',
			departure_date_lte: '2027-06-01',
		}),
	).rejects.toThrow('is before');
});

// The shapes of the Booking API pages, such as https://developer.wetravel.com/reference/editpaymentplanbyorderid
const installment = {
	amount: 100000,
	type: 'installment',
	days_before_departure: 60,
} as const;
const plan = { allow_partial_payment: true, enable_auto_payment: false };
const paid = {
	type: 'deposit',
	total: 5000,
	previous_payment: 5000,
	due: 0,
	paid: true,
	date: '2021-06-25T00:00:00.000Z',
};

test('sends a payment plan the way the Booking API documents it', async () => {
	const { bookings } = app();
	const payment_plan = { ...plan, installments: [installment] };
	mock
		.mockResolvedValueOnce(granted('session-token'))
		.mockResolvedValueOnce(Response.json({ id: 1, installments: [paid] }))
		.mockResolvedValueOnce(Response.json({ successful_count: 1 }));
	expect(
		await bookings.setPaymentPlan({ order_id: '8812034', payment_plan }),
	).toEqual({ id: 1, installments: [paid] });
	await bookings.setPaymentPlans({
		batches: [{ order_id: '8812034', payment_plan }],
	});
	const sent = (call: number) =>
		JSON.parse(String(mock.mock.calls[call]![1]?.body));
	expect(sent(1)).toEqual({ payment_plan });
	expect(sent(2)).toEqual({
		batches: [{ order_id: '8812034', payment_plan }],
	});
});

test('refuses a payment plan in the shape of a trip, or with a part left out', async () => {
	const { bookings } = app();
	for (const payment_plan of [
		{ ...plan, installments: [{ price: 145.99, days_before_departure: 60 }] },
		{ ...plan, deposit: 150, installments: [installment] },
		{ ...plan, installments: [] },
		// WeTravel would switch automatic payment off without a word.
		{ allow_partial_payment: true, installments: [installment] },
	])
		await expect(
			bookings.setPaymentPlan({
				order_id: '8812034',
				payment_plan: payment_plan as never,
			}),
		).rejects.toThrow('payment_plan');
	expect(mock).not.toHaveBeenCalled();
});

test('gives order, buyer and participant fields their documented types', () => {
	const read = wetravelEndpointOutputSchemas['bookings.get'];
	expect(read.safeParse({ id: 1, installments: [paid] }).success).toBe(true);
	expect(
		read.safeParse({ id: 1, installments: [{ ...paid, total: {} }] }).success,
	).toBe(false);
	expect(
		wetravelEndpointOutputSchemas['bookings.list'].safeParse({
			data: [{ buyer: { id: 1, full_name: {} } }],
		}).success,
	).toBe(false);
});

test('wants the dates of a trip, fixed or recurring', async () => {
	const { trips } = app();
	const trip = {
		title: 'Epic London Trip',
		description: 'A week in London',
		currency: 'USD',
		min_people: 1,
		max_people: 25,
		visibility: 'public',
		participant_fees: 'none',
		destination: { title: 'London' },
		images: [{ url: 'https://example.com/photo.jpg' }],
		trip_options: [{ name: 'Standard Package', type: 'package' }],
	} as const;
	for (const dates of [
		{},
		{ start_date: '2027-05-07' },
		{ recurring: true, length: 7 },
		{ recurring: true, start_date: '2027-05-07', end_date: '2027-05-12' },
	])
		await expect(trips.create({ ...trip, ...dates } as never)).rejects.toThrow(
			'Give start_date and end_date',
		);
	expect(mock).not.toHaveBeenCalled();
	for (const dates of [
		{ start_date: '2027-05-07', end_date: '2027-05-12' },
		{ recurring: true, length: 7, departures: ['2027-05-07'] },
	]) {
		mock
			.mockReset()
			.mockImplementation(async (input) =>
				String(input).endsWith('/access')
					? granted('session-trip')
					: Response.json({ uuid: '4255559840' }),
			);
		await expect(
			trips.create({ ...trip, ...dates } as never),
		).resolves.toMatchObject({ uuid: '4255559840' });
	}
});
