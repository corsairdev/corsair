import { createCorsair } from 'corsair/core';
import { beds24 } from './index';

const mock = jest.spyOn(globalThis, 'fetch');
beforeEach(() => {
	mock.mockReset().mockRejectedValue(new Error('offline'));
});
afterAll(() => {
	mock.mockRestore();
});
const json = (body: object, status = 200) => Response.json(body, { status });
const granted = (token: string) => json({ token, expiresIn: 86400 });
const wrong = () =>
	json(
		{ success: false, type: 'error', code: 401, error: 'Token not valid' },
		401,
	);
// Tokens are kept per saved key, so each test uses its own.
let count = 0;
const app = () =>
	createCorsair({
		plugins: [
			beds24({ key: `refresh-${count++}`, permissions: { mode: 'open' } }),
		],
	}).beds24.api;
const header = (call: number, name = 'token') =>
	new Headers(mock.mock.calls[call]![1]?.headers).get(name);
const body = (call: number) =>
	JSON.parse(String(mock.mock.calls[call]![1]?.body));
const data = { success: true, data: [] };

test('gets one token for calls at the same time and renews a refused one once', async () => {
	const { accounts, calendar } = app();
	mock
		.mockResolvedValueOnce(granted('one'))
		.mockResolvedValueOnce(json(data))
		.mockResolvedValueOnce(json(data));
	await Promise.all([accounts.list({}), accounts.list({ includeUsage: true })]);
	expect(mock).toHaveBeenCalledTimes(3);
	expect([header(1), header(2)]).toEqual(['one', 'one']);
	mock
		.mockResolvedValueOnce(wrong())
		.mockResolvedValueOnce(granted('two'))
		.mockResolvedValueOnce(json([{ success: true }], 201));
	const rooms = [
		{
			roomId: 1,
			calendar: [{ from: '2027-03-01', to: '2027-03-02', price1: null }],
		},
	];
	await expect(calendar.update({ rooms })).resolves.toEqual([
		{ success: true },
	]);
	expect(header(5)).toBe('two');
	mock
		.mockResolvedValueOnce(wrong())
		.mockResolvedValueOnce(granted('three'))
		.mockResolvedValueOnce(wrong());
	await expect(calendar.update({ rooms })).rejects.toMatchObject({
		status: 401,
	});
	expect(mock).toHaveBeenCalledTimes(9);
});

test.each([400, 401])(
	'uses a long life token as it is, after %i',
	async (status) => {
		const { accounts } = app();
		mock
			.mockResolvedValueOnce(json({ success: false, code: status }, status))
			.mockResolvedValueOnce(json(data))
			.mockResolvedValueOnce(json(data));
		await accounts.list({});
		await accounts.list({});
		expect(header(0, 'refreshToken')).toMatch(/^refresh-/);
		expect(header(1)).toBe(header(0, 'refreshToken'));
		expect(mock).toHaveBeenCalledTimes(3);
	},
);

test('refuses a wrong key with status 401, though Beds24 answers 200', async () => {
	mock
		.mockResolvedValueOnce(wrong())
		.mockResolvedValueOnce(
			json({ validToken: false, diagnostics: { requestIp: '203.0.113.5' } }),
		);
	const failed = app().account.get({});
	await expect(failed).rejects.toMatchObject({ status: 401 });
	await expect(failed).rejects.toThrow('credentials were not accepted');
});

test('tries the exchange again after a saved token was refused', async () => {
	const { accounts } = app();
	mock.mockResolvedValueOnce(wrong()).mockResolvedValueOnce(wrong());
	await expect(accounts.list({})).rejects.toMatchObject({ status: 401 });
	mock.mockResolvedValueOnce(granted('one')).mockResolvedValueOnce(json(data));
	await expect(accounts.list({})).resolves.toEqual(data);
	expect(mock).toHaveBeenCalledTimes(4);
	expect(header(3)).toBe('one');
});

test('checks the bookings of units on every day', async () => {
	const { inventory } = app();
	const reply = (unit: object) => ({
		success: true,
		data: [{ roomId: 1, unitBookings: { '2027-03-01': unit } }],
	});
	mock
		.mockResolvedValueOnce(granted('one'))
		.mockResolvedValueOnce(json(reply({ '1': 2 })))
		.mockResolvedValueOnce(json(reply(['none'])));
	await expect(inventory.listUnitBookings({ roomId: [1] })).resolves.toEqual(
		reply({ '1': 2 }),
	);
	await expect(inventory.listUnitBookings({ roomId: [1] })).rejects.toThrow(
		'shape',
	);
});

test('does not take a fault of the sign-in for a long life token', async () => {
	mock.mockResolvedValueOnce(json({}, 503));
	await expect(app().accounts.list({})).rejects.toMatchObject({ status: 503 });
	expect(mock).toHaveBeenCalledTimes(1);
});

test('returns what worked, and refuses a change in which nothing did', async () => {
	const { bookings } = app();
	const change = {
		bookings: [
			{ id: 1, notes: 'a' },
			{ id: 2, notes: 'b' },
		],
	};
	const failed = {
		success: false,
		errors: [
			{ action: 'modify booking', field: 'notes', message: 'Ann Example' },
			{ action: 'modify booking', field: 'ann@example.com', message: 'no' },
		],
	};
	mock
		.mockResolvedValueOnce(granted('one'))
		.mockResolvedValueOnce(
			json([{ success: true, modified: { id: 1 } }, failed], 201),
		);
	await expect(bookings.update(change)).resolves.toEqual([
		{ success: true, modified: { id: 1 } },
		failed,
	]);
	mock.mockResolvedValueOnce(json([failed, failed], 201));
	const refused = bookings.update(change);
	await expect(refused).rejects.toThrow(
		'record 1 (notes), record 2 (notes), and nothing',
	);
	await expect(refused).rejects.toThrow('Check the outcome before retrying.');
	await expect(refused).rejects.not.toThrow(/Ann|ann@/);
	mock.mockResolvedValueOnce(
		json([{ ...failed, new: {}, modified: {} }, failed], 201),
	);
	await expect(bookings.update(change)).rejects.toThrow('reports an error');
	// A new booking with a bad info item: the booking is there all the same.
	mock.mockResolvedValueOnce(json([{ ...failed, new: { id: 9 } }], 201));
	await expect(
		bookings.create({
			bookings: [{ roomId: 1, arrival: '2027-03-01', departure: '2027-03-02' }],
		}),
	).resolves.toMatchObject([{ success: false, new: { id: 9 } }]);
});

test('asks for the usual values of a calendar unless told which', async () => {
	const { calendar } = app();
	mock
		.mockResolvedValueOnce(granted('one'))
		.mockResolvedValueOnce(json(data))
		.mockResolvedValueOnce(json(data));
	const days = {
		startDate: '2027-03-01',
		endDate: '2027-03-02',
		roomId: [1, 2],
	};
	await calendar.list(days);
	await calendar.list({ ...days, includeMaxStay: true });
	const search = (call: number) =>
		new URL(String(mock.mock.calls[call]![0])).search;
	expect(search(1)).toBe(
		'?startDate=2027-03-01&endDate=2027-03-02&roomId=1&roomId=2&includeNumAvail=true&includeMinStay=true&includeOverride=true&includePrices=true',
	);
	expect(search(2)).toBe(
		'?startDate=2027-03-01&endDate=2027-03-02&roomId=1&roomId=2&includeMaxStay=true',
	);
});

test('imports a listing as a new property when none is named', async () => {
	const { airbnb } = app();
	mock
		.mockResolvedValueOnce(granted('one'))
		.mockResolvedValueOnce(json([{ success: true }], 201));
	const listing = {
		airbnbUserId: '1',
		airbnbListingId: '2',
		connect: 'none',
	} as const;
	await airbnb.importListing(listing);
	expect(body(1)).toEqual([{ action: 'importAsNewProperty', ...listing }]);
});

test('leaves out card tokens and the secret of a webhook, and keeps the rest', async () => {
	const { bookings, properties } = app();
	const notes = 'token: abc https://example.org/reset?token=1';
	mock
		.mockResolvedValueOnce(granted('one'))
		.mockResolvedValueOnce(
			json({
				success: true,
				data: [{ id: 1, notes, stripeToken: 'cus_1', pcibookingToken: 'p1' }],
			}),
		)
		.mockResolvedValueOnce(
			json({
				success: true,
				data: [
					{
						id: 1,
						webhooks: {
							version: 'one',
							url: 'https://example.org/private?key=1',
							customHeader: 'X-Key: private',
						},
					},
				],
			}),
		);
	expect(await bookings.list({})).toEqual({
		success: true,
		data: [{ id: 1, notes }],
	});
	expect(await properties.list({})).toEqual({
		success: true,
		data: [
			{ id: 1, webhooks: { version: 'one', url: 'https://example.org/[set]' } },
		],
	});
});

test('waits until the credits come back', async () => {
	mock.mockResolvedValueOnce(granted('one')).mockResolvedValueOnce(
		new Response(
			JSON.stringify({ error: 'Usage limit exceeded in last 5 minutes' }),
			{
				status: 429,
				headers: { 'X-FiveMinCreditLimit-ResetsIn': '240' },
			},
		),
	);
	const failed = app().accounts.list({});
	await expect(failed).rejects.toMatchObject({ retryAfter: 240_000 });
	await expect(failed).rejects.toThrow('credits of these 5 minutes');
});

test('refuses what would do more than asked, before anything is sent', async () => {
	const { bookings, messages, calendar, properties } = app();
	await expect(
		// With only an id, Beds24 deletes an info item.
		bookings.update({ bookings: [{ id: 1, infoItems: [{ id: 2 }] }] }),
	).rejects.toThrow('Beds24 deletes it');
	const moved = { id: 1, departure: '2027-03-02' };
	await expect(bookings.update({ bookings: [moved] })).rejects.toThrow(
		'no field departure',
	);
	await expect(bookings.delete({ id: [] })).rejects.toThrow('id');
	await expect(messages.setAllRead({ read: true })).rejects.toThrow(
		'at least one of',
	);
	await expect(
		messages.setAllRead({ read: true, propertyId: [] }),
	).rejects.toThrow('propertyId');
	await expect(
		calendar.update({
			rooms: [
				{
					roomId: 1,
					calendar: [{ from: '2027-02-30', to: '2027-03-01', price1: 5 }],
				},
			],
		}),
	).rejects.toThrow('from');
	for (const nothing of [{}, { name: undefined }])
		await expect(
			properties.update({ properties: [{ id: 1, ...nothing }] }),
		).rejects.toThrow('at least one value');
	expect(mock).not.toHaveBeenCalled();
});

test('reads a wait that is given as a date', async () => {
	const now = Date.parse('2027-01-15T10:00:00Z');
	const clock = jest.spyOn(Date, 'now').mockReturnValue(now);
	mock.mockResolvedValueOnce(granted('one')).mockResolvedValueOnce(
		new Response(null, {
			status: 429,
			headers: { 'Retry-After': new Date(now + 30_000).toUTCString() },
		}),
	);
	const error = await app()
		.bookings.delete({ id: [1] })
		.then(
			() => undefined,
			(e: { retryAfter?: number }) => e,
		);
	clock.mockRestore();
	expect(error?.retryAfter).toBe(30_000);
});

test('does not book a full room unless told to', async () => {
	const { bookings } = app();
	const stay = { roomId: 1, arrival: '2027-03-01', departure: '2027-03-02' };
	mock
		.mockResolvedValueOnce(granted('one'))
		.mockResolvedValueOnce(
			json([{ success: true, new: { id: 9, stripeToken: 'cus_1' } }], 201),
		)
		.mockResolvedValueOnce(json([{ success: true }], 201));
	expect(
		await bookings.create({
			bookings: [
				stay,
				{
					...stay,
					actions: { notifyGuest: true, checkAvailability: undefined },
				},
			],
		}),
	).toEqual([{ success: true, new: { id: 9 } }]);
	await bookings.create({
		bookings: [{ ...stay, actions: { checkAvailability: false } }],
	});
	expect(body(1)).toEqual([
		{ ...stay, actions: { checkAvailability: true } },
		{ ...stay, actions: { checkAvailability: true, notifyGuest: true } },
	]);
	expect(body(2)).toEqual([{ ...stay, actions: { checkAvailability: false } }]);
});

test('takes an empty list for no answer to a change', async () => {
	const { bookings, payments } = app();
	mock
		.mockResolvedValueOnce(granted('one'))
		.mockResolvedValueOnce(json([], 201))
		.mockResolvedValueOnce(json([], 201));
	await expect(bookings.delete({ id: [1] })).rejects.toThrow(
		'Check the outcome before retrying.',
	);
	await expect(
		payments.refund({ bookingId: 1, stripeChargeId: 'ch_1', amount: 200 }),
	).rejects.toThrow('Check the outcome before retrying.');
});

test('shows calendar links only as far as the host, and takes no mark back', async () => {
	const { channels } = app();
	const room = (link: string) => ({
		id: 5,
		iCalUri1: link,
		import1: 'disable',
	});
	const reply = (link: string, more = {}) => ({
		success: true,
		data: [
			{
				channel: 'iCalImport',
				properties: [{ id: 1, roomTypes: [room(link)] }],
			},
			{
				channel: 'iCalExport',
				properties: [
					{
						id: 1,
						...more,
						roomTypes: [{ id: 5, propertyDescriptionICalUri: link }],
					},
				],
			},
		],
	});
	const link = 'https://calendar.example.org/private/abc.ics?key=1';
	mock
		.mockResolvedValueOnce(granted('one'))
		.mockResolvedValueOnce(json(reply(link, { seed: 'private' })))
		.mockResolvedValueOnce(json([{ success: true }], 201));
	const shown = 'https://calendar.example.org/[set]';
	expect(await channels.getSettings({ propertyId: 1 })).toEqual(reply(shown));
	const settings = (value: string) => [
		{
			channel: 'iCalImport' as const,
			properties: [
				{
					id: 1,
					roomTypes: [{ id: 5, iCalUri1: value, import1: 'disable' as const }],
				},
			],
		},
	];
	await expect(
		channels.updateSettings({ settings: settings(shown) }),
	).rejects.toThrow('stands for a value');
	expect(mock).toHaveBeenCalledTimes(2);
	await channels.updateSettings({ settings: settings(link) });
	expect(body(2)).toEqual(settings(link));
});

test('removes a value from the calendar and a booking from its group with null', async () => {
	const { calendar, bookings } = app();
	mock
		.mockResolvedValueOnce(granted('one'))
		.mockResolvedValueOnce(json([{ success: true }], 201))
		.mockResolvedValueOnce(json([{ success: true }], 201));
	const rooms = [
		{
			roomId: 1,
			calendar: [{ from: '2027-03-01', to: '2027-03-02', minStay: null }],
		},
	];
	await calendar.update({ rooms });
	await bookings.changeStay({ bookings: [{ id: 1, masterId: null }] });
	expect([body(1), body(2)]).toEqual([rooms, [{ id: 1, masterId: null }]]);
});

test('renews a session that only the account check calls invalid', async () => {
	const { account, accounts } = app();
	const invalid = () => json({ validToken: false });
	mock
		.mockResolvedValueOnce(granted('one'))
		.mockResolvedValueOnce(json(data))
		.mockResolvedValueOnce(invalid())
		.mockResolvedValueOnce(granted('two'))
		.mockResolvedValueOnce(json({ validToken: true }));
	await accounts.list({});
	await expect(account.get({})).resolves.toEqual({ validToken: true });
	expect([header(2), header(4)]).toEqual(['one', 'two']);
	mock
		.mockResolvedValueOnce(invalid())
		.mockResolvedValueOnce(granted('three'))
		.mockResolvedValueOnce(invalid());
	await expect(account.get({})).rejects.toMatchObject({ status: 401 });
	expect(mock).toHaveBeenCalledTimes(8);
});

test('tries the exchange again after the account check refused a saved token', async () => {
	const { account } = app();
	mock
		.mockResolvedValueOnce(wrong())
		.mockResolvedValueOnce(json({ validToken: false }));
	await expect(account.get({})).rejects.toMatchObject({ status: 401 });
	mock
		.mockResolvedValueOnce(granted('one'))
		.mockResolvedValueOnce(json({ validToken: true }));
	await expect(account.get({})).resolves.toEqual({ validToken: true });
	expect(header(3)).toBe('one');
});
