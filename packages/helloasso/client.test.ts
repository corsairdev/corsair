import { createCorsair } from 'corsair/core';
import { helloasso } from './index';

const mock = jest.spyOn(globalThis, 'fetch');
beforeEach(() => {
	mock.mockReset().mockRejectedValue(new Error('offline'));
});
afterAll(() => {
	mock.mockRestore();
	jest.useRealTimers();
});
let count = 0;
/** Another key each time, because the plugin keeps the token of a key. */
const connect = (environment?: string) =>
	createCorsair({
		plugins: [
			helloasso({
				clientId: `client-${++count}`,
				clientSecret: 'fixture-secret',
				environment,
				permissions: { mode: 'open' },
			}),
		],
	}).helloasso.api;
const token = (value = 'granted', more = {}) =>
	mock.mockResolvedValueOnce(
		Response.json({ access_token: value, expires_in: 1799, ...more }),
	);
const answer = (body: object | null, status = 200) =>
	mock.mockResolvedValueOnce(Response.json(body, { status }));
const sent = (at: number) => {
	const [address, init] = mock.mock.calls[at]!;
	return {
		url: String(address),
		form: Object.fromEntries(new URLSearchParams(String(init?.body))),
		auth: new Headers(init?.headers).get('Authorization'),
	};
};
const failure = (call: Promise<object | null>) =>
	call.then(
		(): Error & { status?: number } => new Error('no failure'),
		(error: Error & { status?: number }) => error,
	);

it('signs in once for calls that arrive together, and later uses the refresh token', async () => {
	const api = connect();
	mock.mockImplementation(async (address) =>
		String(address).endsWith('/oauth2/token')
			? Response.json({
					access_token: 'granted',
					refresh_token: 'later',
					expires_in: 1799,
				})
			: Response.json([]),
	);
	await Promise.all([1, 2, 3].map(() => api.organizations.listMine({})));
	const signIns = () =>
		mock.mock.calls.filter(([address]) =>
			String(address).endsWith('/oauth2/token'),
		);
	expect(signIns()).toHaveLength(1);
	jest.useFakeTimers({
		now: Date.now() + 1_740_000,
		doNotFake: ['nextTick', 'setImmediate', 'setTimeout'],
	});
	await api.organizations.listMine({});
	jest.useRealTimers();
	expect(signIns()).toHaveLength(2);
	expect(
		Object.fromEntries(new URLSearchParams(String(signIns()[1]![1]?.body))),
	).toMatchObject({ grant_type: 'refresh_token', refresh_token: 'later' });
});

it.each([
	[429, ['refresh_token'], 429],
	[503, ['refresh_token'], 503],
	[400, ['refresh_token', 'client_credentials'], undefined],
])(
	'after a %i to the refresh token asks with %j',
	async (status, kinds, failed) => {
		const api = connect();
		token('old', { refresh_token: 'later' });
		answer([]);
		await api.organizations.listMine({});
		mock.mockReset();
		const start = Date.now();
		const clock = jest.spyOn(Date, 'now').mockReturnValue(start + 1_800_000);
		mock.mockResolvedValueOnce(
			new Response('{}', { status, headers: { 'Retry-After': '90' } }),
		);
		token('new');
		answer([]);
		const result = await failure(api.organizations.listMine({}));
		clock.mockRestore();
		const asked = mock.mock.calls
			.filter(([address]) => String(address).endsWith('/oauth2/token'))
			.map(([, init]) =>
				new URLSearchParams(String(init?.body)).get('grant_type'),
			);
		expect(asked).toEqual(kinds);
		expect(result.status).toBe(failed);
		expect(result.message).toMatch(failed ? /failed/ : /^no failure$/);
	},
);

it('sends a call once more after a refused token, and no more than once', async () => {
	const api = connect();
	token('old');
	answer({}, 401);
	token('new');
	mock.mockResolvedValueOnce(new Response(null));
	expect(await api.orders.cancelFuturePayments({ orderId: 1 })).toBeNull();
	expect(sent(3).auth).toBe('Bearer new');
	const other = connect();
	token();
	answer({}, 401);
	token();
	answer({}, 401);
	await expect(other.orders.get({ orderId: 1 })).rejects.toMatchObject({
		status: 401,
	});
	expect(mock).toHaveBeenCalledTimes(8);
});

it('says that a key was refused, and never repeats it', async () => {
	for (const status of [400, 401, 403]) {
		answer({ error: 'invalid_client', secret: 'fixture-secret' }, status);
		const error = await failure(connect().organizations.listMine({}));
		expect(error).toMatchObject({ status: 401 });
		expect(error.message).toContain('need the environment sandbox');
		expect(error.message).not.toContain('fixture-secret');
	}
	answer({}, 429);
	expect(
		await failure(connect().orders.cancelFuturePayments({ orderId: 1 })),
	).toMatchObject({ status: 429 });
	expect(mock).toHaveBeenCalledTimes(4);
});

it('uses the servers of the test environment, and refuses another name', async () => {
	const api = connect(' Sandbox ');
	token();
	answer([]);
	await api.organizations.listMine({});
	expect([sent(0).url, sent(1).url]).toEqual([
		'https://api.helloasso-sandbox.com/oauth2/token',
		'https://api.helloasso-sandbox.com/v5/users/me/organizations',
	]);
	await expect(connect('test').organizations.listMine({})).rejects.toThrow(
		'production or sandbox',
	);
});

const order = {
	id: 20499,
	items: [
		{
			id: 22707,
			qrCode: 'MjI3MDc6NjM4NTYy',
			ticketUrl: 'https://www.helloasso.com/ticket?id=22707',
			membershipCardUrl: null,
			name: 'Entrée',
		},
	],
	payments: [
		{ id: 15222, paymentReceiptUrl: 'https://www.helloasso.com/receipt/15222' },
	],
};
it('hides links and codes that work without a sign-in, except in orders.getLinks', async () => {
	const api = connect();
	token();
	answer(order);
	const plain = await api.orders.get({ orderId: 20499 });
	expect(plain).toEqual({
		id: 20499,
		items: [
			{
				id: 22707,
				qrCode: '[set]',
				ticketUrl: '[set]',
				membershipCardUrl: null,
				name: 'Entrée',
			},
		],
		payments: [{ id: 15222, paymentReceiptUrl: '[set]' }],
	});
	answer({ data: order.items });
	expect(
		JSON.stringify(
			await api.items.listByOrganization({ organizationSlug: 'a' }),
		),
	).not.toMatch(/MjI3|ticket\?/);
	answer(order);
	expect(await api.orders.getLinks({ orderId: 20499 })).toEqual(order);
});

it('gives back the metadata of a checkout as it was', async () => {
	const api = connect();
	token();
	const metadata = { qrCode: 'inventory-7', secret: 'kept', ticketUrl: 'a' };
	const reply = {
		id: 1,
		metadata,
		order: { id: 2, items: [{ id: 3, qrCode: 'a' }] },
	};
	answer(reply);
	expect(
		await api.checkouts.get({ organizationSlug: 'a', checkoutIntentId: 1 }),
	).toEqual({
		...reply,
		order: { id: 2, items: [{ id: 3, qrCode: '[set]' }] },
	});
});

it('shows a signing key only when an address is set', async () => {
	const api = connect();
	token();
	answer({
		name: 'A',
		apiClient: { id: 'a', secret: 'private' },
		urlNotificationList: [
			{ url: 'https://example.org/hook?key=private', signatureKey: 'private' },
		],
	});
	expect(await api.partner.get({})).toEqual({
		name: 'A',
		apiClient: { id: 'a' },
		urlNotificationList: [{ url: 'https://example.org/[set]' }],
	});
	const made = { url: 'https://example.org/hook', signatureKey: 'shown once' };
	answer(made);
	expect(await api.partner.setNotifications({ url: made.url })).toEqual(made);
	await expect(
		api.partner.setNotifications({ url: 'https://example.org/[set]' }),
	).rejects.toThrow('stands for a value');
	answer({}, 403);
	await expect(api.partner.get({})).rejects.toThrow(
		'only the key of a HelloAsso partner',
	);
});

it('gets an uploaded file from the server for files', async () => {
	const api = connect();
	token();
	mock.mockResolvedValueOnce(
		new Response('Hello', { headers: { 'Content-Type': 'image/png' } }),
	);
	expect(await api.files.getAnswer({ id: 5 })).toMatchObject({
		contentType: 'image/png',
		byteLength: 5,
	});
	expect(sent(1).url).toBe('https://docs.helloasso.com/customFieldsAnswer/5');
});

it('gives back an uploaded JSON file as it is, also one that speaks of an error', async () => {
	const api = connect();
	token();
	const contents = [
		'{"success":false}',
		'{"error":"example"}',
		'{"errors":[{"code":"x"}]}',
		'false',
	];
	for (const content of contents) {
		mock.mockResolvedValueOnce(
			new Response(content, {
				headers: { 'Content-Type': 'application/json' },
			}),
		);
		expect(await api.files.getAnswer({ id: 5 })).toMatchObject({
			text: content,
			byteLength: content.length,
		});
	}
	// A status says that a download failed.
	answer({ errors: [{ code: 'NotFound' }] }, 404);
	await expect(api.files.getAnswer({ id: 5 })).rejects.toMatchObject({
		status: 404,
	});
});

it.each([
	[200, ['client_credentials', 'refresh_token']],
	[400, ['client_credentials', 'refresh_token', 'client_credentials']],
])(
	'tries the refresh token first after a refused token, answered with %i',
	async (status, kinds) => {
		const api = connect();
		token('old', { refresh_token: 'later' });
		answer({}, 401);
		if (status === 200) token('new', { refresh_token: 'next' });
		else {
			answer({}, status);
			token('new');
		}
		answer([]);
		expect(await api.organizations.listMine({})).toEqual([]);
		const asked = mock.mock.calls
			.filter(([address]) => String(address).endsWith('/oauth2/token'))
			.map(([, init]) => new URLSearchParams(String(init?.body)));
		expect(asked.map((fields) => fields.get('grant_type'))).toEqual(kinds);
		expect(asked[1]!.get('refresh_token')).toBe('later');
		expect(sent(mock.mock.calls.length - 1).auth).toBe('Bearer new');
	},
);

it('says who may refund when HelloAsso refuses the key of an association', async () => {
	const api = connect();
	token();
	answer({}, 403);
	const error = await failure(
		api.payments.refund({
			paymentId: 1,
			cancelOrder: false,
			sendRefundMail: false,
		}),
	);
	expect(error.message).toContain('only a partner app it approved');
});

it('asks for failed refunds too, unless told not to', async () => {
	const api = connect();
	token();
	const failed = {
		id: 1,
		state: 'Authorized',
		refundOperations: [{ id: 2, amount: 1000, status: 'Refused' }],
		order: { id: 3, isAnonymous: true, isAmountHidden: false },
	};
	answer(failed);
	expect(await api.payments.get({ paymentId: 1 })).toEqual(failed);
	expect(sent(1).url).toContain('?withFailedRefundOperation=true');
	answer({ id: 1 });
	await api.checkouts.get({ organizationSlug: 'a', checkoutIntentId: 1 });
	expect(sent(2).url).toContain('?withFailedRefundOperation=true');
	answer({ id: 1 });
	await api.payments.get({ paymentId: 1, withFailedRefundOperation: false });
	expect(sent(3).url).toContain('?withFailedRefundOperation=false');
});

it('says that HelloAsso wants a code for a refund', async () => {
	const api = connect();
	token();
	answer(
		{
			errors: [
				{ code: 'AuthorizationErrors.MFA.AccessTokenRequired', message: 'Ann' },
			],
		},
		403,
	);
	const refund = { paymentId: 1, cancelOrder: false, sendRefundMail: false };
	const error = await failure(api.payments.refund(refund));
	expect(error.message).toContain(
		'AuthorizationErrors.MFA.AccessTokenRequired',
	);
	expect(error.message).toContain('make this refund in HelloAsso');
	expect(error.message).not.toContain('Ann');
});

// The calls are wrong on purpose, so the typed inputs are left aside.
type Loose = Record<string, Record<string, (args: object) => Promise<object>>>;
const page = {
	organizationSlug: 'a',
	totalAmount: 1000,
	initialAmount: 1000,
	itemName: 'a',
	backUrl: 'https://example.org',
	errorUrl: 'https://example.org',
	returnUrl: 'https://example.org',
	containsDonation: false,
};
it.each([
	['payments.refund', { paymentId: 1 }],
	['payments.refund', { paymentId: 1, cancelOrder: false }],
	[
		'payments.refund',
		{ paymentId: 1, cancelOrder: false, sendRefundMail: false, amount: 0 },
	],
	[
		'payments.refund',
		{ paymentId: 1, cancelOrder: true, sendRefundMail: false, amount: 5 },
	],
	['checkouts.create', { ...page, initialAmount: 500 }],
	[
		'checkouts.create',
		{ ...page, terms: [{ amount: 500, date: '2027-06-01T00:00:00Z' }] },
	],
	['checkouts.create', { ...page, returnUrl: 'http://example.org' }],
	['checkouts.create', { ...page, payer: { password: 'a' } }],
	[
		'forms.setState',
		{ organizationSlug: 'a', formType: 'Event', formSlug: 'b' },
	],
	[
		'forms.setState',
		{
			organizationSlug: 'a',
			formType: 'Event',
			formSlug: 'b',
			state: 'Deleted',
		},
	],
	[
		'forms.createEvent',
		{ organizationSlug: 'a', formType: 'Event', title: 'b' },
	],
	[
		'checkouts.create',
		{
			...page,
			initialAmount: 500,
			terms: [{ amount: 500, date: '2027-03-30T00:00:00Z' }],
		},
	],
	[
		'checkouts.create',
		{
			...page,
			initialAmount: 0,
			terms: [
				{ amount: 500, date: '2027-03-01T00:00:00Z' },
				{ amount: 500, date: '2027-03-20T00:00:00Z' },
			],
		},
	],
	[
		'checkouts.create',
		{
			...page,
			totalAmount: 100,
			initialAmount: 200,
			terms: [{ amount: -100, date: '2027-03-01T00:00:00Z' }],
		},
	],
	[
		'forms.createEvent',
		{ organizationSlug: 'a', formType: 'Donation', title: 'b' },
	],
	['orders.listByOrganization', { organizationSlug: 'a', from: '2027-06-01' }],
	['payments.listByOrganization', { organizationSlug: 'a', states: [] }],
])('%s refuses %j', async (id, args) => {
	const [group, verb] = id.split('.');
	const api = connect() as unknown as Loose;
	await expect(api[group!]![verb!]!(args)).rejects.toThrow('Invalid HelloAsso');
	expect(mock).not.toHaveBeenCalled();
});

it('takes a checkout whose terms add up, and a birthday without a time', async () => {
	const api = connect();
	token();
	answer({ id: 1, redirectUrl: 'https://www.helloasso.com/pay/1' });
	await api.checkouts.create({
		...page,
		initialAmount: 400,
		terms: [{ amount: 600, date: '2027-07-01T00:00:00Z' }],
		payer: { firstName: 'Jean', dateOfBirth: '1984-05-15' },
	});
	expect(mock).toHaveBeenCalledTimes(2);
});
