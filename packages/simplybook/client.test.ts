import { createCorsair } from 'corsair/core';
import { api, company } from './host';
import { simplybook } from './index';

const mock = jest.spyOn(globalThis, 'fetch');
beforeEach(() => {
	mock.mockReset().mockRejectedValue(new Error('offline'));
});
afterAll(() => {
	mock.mockRestore();
});
// Sessions are kept per account, so each test signs in as someone else.
let user = 0;
const app = () =>
	createCorsair({
		plugins: [
			simplybook({
				key: 'api_user_key_secret',
				companyLogin: 'https://mycompany.simplybook.it/v2/',
				userLogin: `user${user++}`,
				baseUrl: 'https://mycompany.secure.simplybook.it/v2/index/index',
				permissions: { mode: 'open' },
			}),
		],
	}).simplybook.api;
const json = (body: object | null, status = 200) =>
	new Response(JSON.stringify(body), { status });
const paths = () =>
	mock.mock.calls.map(([url]) => new URL(String(url)).pathname);

test.each([
	['https://user-api-v2.simplybook.me/', 'https://user-api-v2.simplybook.me'],
	['user-api-v2.simplybook.asia', 'https://user-api-v2.simplybook.asia'],
	['https://user-api.simplybook.us', 'https://user-api-v2.simplybook.us'],
	[
		'https://mycompany.secure.simplybook.it/v2/r/#/api-keys',
		'https://user-api-v2.simplybook.it',
	],
	[
		'https://mycompany.simplybook.me/v2/?a=b',
		'https://user-api-v2.simplybook.me',
	],
	['https://user-api-v2.booking.lcn.uk', 'https://user-api-v2.booking.lcn.uk'],
])('reads the place from %s', (raw, base) => {
	expect(api(raw)).toBe(base);
});

test.each([
	'http://user-api-v2.simplybook.me',
	'https://user:pass@user-api-v2.simplybook.me',
	'https://user-api-v2.simplybook.me:8443',
	'https://example.org',
	'https://user-api-v2.appointments.example.com',
	'https://simplybook.me.example.org',
	'https://notsimplybook.me',
	'https://user-api-v2.127.0.0.1',
	'https://user-api-v2.localhost',
	'not an address',
])('refuses the address %s', (raw) => {
	expect(() => api(raw)).toThrow('REST API Endpoint');
});

test('takes the company login from an address', () => {
	expect(company(' mycompany ')).toBe('mycompany');
	expect(company('https://mycompany.simplybook.it/v2/')).toBe('mycompany');
	expect(company('mycompany.secure.simplybook.me')).toBe('mycompany');
});

test('signs in once for calls at the same time and sends the session', async () => {
	const { company: own, services } = app();
	mock
		.mockResolvedValueOnce(json({ token: 'session-one' }))
		.mockResolvedValueOnce(json({ login: 'mycompany' }))
		.mockResolvedValueOnce(json({ data: [], metadata: {} }));
	await Promise.all([own.get({}), services.list({})]);
	expect(paths()).toEqual([
		'/admin/auth',
		'/admin/company/info',
		'/admin/services',
	]);
	const [url, init] = mock.mock.calls[1]!;
	expect(String(url)).toBe(
		'https://user-api-v2.simplybook.it/admin/company/info',
	);
	const headers = new Headers(init?.headers);
	expect(headers.get('X-Company-Login')).toBe('mycompany');
	expect(headers.get('X-Token')).toBe('session-one');
});

test('signs in again once when the session has ended, also for a change', async () => {
	const { bookings } = app();
	mock
		.mockResolvedValueOnce(json({ token: 'session-one' }))
		.mockResolvedValueOnce(json({ code: 419, message: 'Token Expired' }, 401))
		.mockResolvedValueOnce(json({ token: 'session-two' }))
		.mockResolvedValueOnce(json({ id: 41, status: 'canceled' }));
	await expect(bookings.cancel({ id: 41 })).resolves.toMatchObject({ id: 41 });
	expect(new Headers(mock.mock.calls[3]![1]?.headers).get('X-Token')).toBe(
		'session-two',
	);
	mock
		.mockResolvedValueOnce(json({ code: 401 }, 401))
		.mockResolvedValueOnce(json({ token: 'session-three' }))
		.mockResolvedValueOnce(json({ code: 401 }, 401));
	await expect(bookings.cancel({ id: 41 })).rejects.toMatchObject({
		status: 401,
	});
	expect(mock).toHaveBeenCalledTimes(7);
});

test.each([
	[json({ code: 400, message: '', data: { login: ['Wrong'] } }, 400), 401],
	[json({ code: 401, message: 'Unauthorized', data: [] }, 401), 401],
	[json({ code: 403, message: 'Access denied', data: [] }, 403), 401],
	[json({ token: '', require2fa: true }), 401],
	[
		json({ code: 403, message: 'Too many attempts please try later.' }, 403),
		429,
	],
	[json({ code: 402, message: 'Your subscription has expired' }, 402), 402],
])('says why the sign-in failed: %#', async (reply, status) => {
	const { bookings } = app();
	mock.mockResolvedValueOnce(reply);
	const failed = bookings.cancel({ id: 41 });
	await expect(failed).rejects.toMatchObject({ status });
	await expect(failed).rejects.not.toThrow('secret');
	expect(paths()).toEqual(['/admin/auth']);
	// A failed sign-in is not kept.
	mock
		.mockResolvedValueOnce(json({ token: 'session-one' }))
		.mockResolvedValueOnce(json({ id: 41 }));
	await expect(bookings.cancel({ id: 41 })).resolves.toBeDefined();
});

test('says what a refusal means, without the customer data in it', async () => {
	const { bookings } = app();
	mock
		.mockResolvedValueOnce(json({ token: 'session-one' }))
		.mockResolvedValueOnce(
			json(
				{
					code: 400,
					message: '',
					data: { client_membership_id: ['Membership is required'] },
				},
				400,
			),
		)
		.mockResolvedValueOnce(
			json({ code: 400, data: { phone: ['Sam Lee has no phone'] } }, 400),
		);
	const args = {
		service_id: 3,
		provider_id: 5,
		client_id: 112,
		start_datetime: '2027-01-15 14:30:00',
	};
	await expect(bookings.create(args)).rejects.toThrow(
		'give client_membership_id, or skip_membership if the business agrees. Check client_membership_id.',
	);
	const second = bookings.create(args);
	await expect(second).rejects.toThrow('Check phone.');
	await expect(second).rejects.not.toThrow('Sam');
});

test('refuses dates that do not exist', async () => {
	const { schedule, bookings } = app();
	await expect(
		schedule.listAvailableSlots({
			service_id: 3,
			provider_id: 5,
			count: 1,
			date: '2027-02-30',
		}),
	).rejects.toThrow('date');
	for (const start_datetime of [
		'2027-02-30 10:00:00',
		'2027-01-15T10:00:00Z',
		'2027-01-15 25:00:00',
	])
		await expect(
			bookings.create({
				service_id: 3,
				provider_id: 5,
				client_id: 1,
				start_datetime,
			}),
		).rejects.toThrow('time zone of the company');
	expect(mock).not.toHaveBeenCalled();
});

test('hides what an address of a webhook carries', async () => {
	const { webhooks } = app();
	const url = 'https://example.org/hook?token=private';
	mock
		.mockResolvedValueOnce(json({ token: 'session-one' }))
		.mockResolvedValueOnce(json([{ id: 1, url, event: 'new_booking' }]));
	expect(await webhooks.list({})).toEqual([
		{
			id: 1,
			url: 'https://example.org/hook?token=[set]',
			event: 'new_booking',
		},
	]);
	await expect(
		webhooks.create({
			url: 'https://example.org/hook?token=[set]',
			event: 'new_booking',
		}),
	).rejects.toThrow('stands for a value');
});

test('blocks time only for whom it is told to', async () => {
	const { notes, memberships } = app();
	const time = {
		start_date_time: '2027-01-15 12:00:00',
		end_date_time: '2027-01-15 13:00:00',
	};
	await expect(notes.blockTime({ ...time, mode: 'provider' })).rejects.toThrow(
		'Give provider_id',
	);
	await expect(
		memberships.assign({
			membership_id: 4,
			clients: [],
			period_start: '2027-01-15',
		}),
	).rejects.toThrow('clients');
	expect(mock).not.toHaveBeenCalled();
	mock
		.mockResolvedValueOnce(json({ token: 'session-one' }))
		.mockResolvedValueOnce(json({ id: 1 }))
		.mockResolvedValueOnce(json({ id: 2 }));
	await notes.blockTime({ ...time, mode: 'all' });
	await notes.create({ ...time, note: 'Lunch' });
	expect(
		mock.mock.calls.slice(1).map(([, init]) => JSON.parse(String(init?.body))),
	).toEqual([
		{ ...time, mode: 'all', time_blocked: true },
		{ ...time, note: 'Lunch', time_blocked: false },
	]);
});

test('keeps the wait of a refused sign-in, and does not retry a used-up day', async () => {
	mock.mockResolvedValueOnce(
		Response.json(
			{ code: 403, message: 'Too many attempts please try later.' },
			{ status: 403, headers: { 'Retry-After': '120' } },
		),
	);
	await expect(app().bookings.cancel({ id: 41 })).rejects.toMatchObject({
		status: 429,
		retryAfter: 120_000,
	});
	mock
		.mockReset()
		.mockResolvedValueOnce(json({ token: 'session-day' }))
		.mockResolvedValueOnce(
			json({ code: 429, message: 'API Calls Limit Exhausted' }, 429),
		);
	await expect(app().company.get({})).rejects.toThrow('daily request limit');
	expect(mock).toHaveBeenCalledTimes(2);
});

test('sends the key only to SimplyBook.me, or to the host the developer named', () => {
	for (const planted of [
		'https://user-api-v2.attacker.example.com',
		'https://user-api-v2.simplybook.me.example.com',
		'https://user-api-v2.simplybok.me',
		'https://user-api-v2.booking.example.com',
	])
		expect(() => api(planted)).toThrow('enterpriseHost');
	expect(api('https://user-api-v2.simplybook.it')).toBe(
		'https://user-api-v2.simplybook.it',
	);
	const own = 'user-api-v2.booking.example.com';
	expect(api(`https://${own}/admin`, own)).toBe(`https://${own}`);
	expect(() => api('https://user-api-v2.other.example.com', own)).toThrow();
	expect(() => api(`http://${own}`, own)).toThrow();
	expect(() => api('nonsense', 'nonsense also')).toThrow();
});

test('needs no secret key for calls: only the four sign-in fields are its own', () => {
	const { authConfig } = simplybook();
	expect(authConfig).toEqual({
		api_key: { account: ['company_login', 'user_login', 'base_url'] },
	});
});

test('takes a client back as it was read, and sends what can change', async () => {
	const { clients } = app();
	const client = {
		id: 112,
		name: 'Ann Example',
		email: 'ann@example.com',
		phone: null,
		city: 'Delft',
		is_deleted: false,
		can_be_edited: true,
	};
	mock
		.mockResolvedValueOnce(json({ token: 'session-client' }))
		.mockResolvedValueOnce(json(client))
		.mockResolvedValueOnce(json(client));
	const read = await clients.get({ id: 112 });
	// The read types an id as optional; it is there.
	await clients.update({ ...read, city: 'Leiden' } as never);
	expect(JSON.parse(String(mock.mock.calls[2]![1]?.body))).toEqual({
		name: 'Ann Example',
		email: 'ann@example.com',
		city: 'Leiden',
	});
});
