import { createCorsair } from 'corsair/core';
import { signature } from './client';
import { smoobu } from './index';

const mock = jest.spyOn(globalThis, 'fetch');
beforeEach(() => {
	mock.mockReset().mockRejectedValue(new Error('offline'));
});
afterAll(() => {
	mock.mockRestore();
});
const api = createCorsair({
	plugins: [
		smoobu({
			key: 'usr_live_fixture',
			secret: 'fixture-secret',
			permissions: { mode: 'open' },
		}),
	],
}).smoobu.api;
const reply = (body: object, status = 200) =>
	mock.mockResolvedValueOnce(Response.json(body, { status }));

// The two examples of the Smoobu reference, run with its own openssl commands.
const documented = { key: 'usr_live_abc123', secret: 'your_api_secret' };
test('signs a request with a body as the reference does', () => {
	const url = new URL('https://login.smoobu.com/api/reservations');
	expect(
		signature(
			documented,
			'POST',
			url,
			'{"apartmentId":123,"from":"2026-04-01","to":"2026-04-10"}',
			'2026-04-01T12:00:00Z',
			'550e8400-e29b-41d4-a716-446655440000',
		),
	).toEqual({
		'X-API-Key': 'usr_live_abc123',
		'X-Timestamp': '2026-04-01T12:00:00Z',
		'X-Nonce': '550e8400-e29b-41d4-a716-446655440000',
		'X-Signature': '64zVmuaX7u9BPPU7J8ruvr5rzoaCcpZtYgFoKGJOdig=',
	});
});
test('signs a query in alphabetical order, and sends it that way', () => {
	const url = new URL(
		'https://login.smoobu.com/api/reservations?to=2026-04-10&from=2026-04-01',
	);
	expect(
		signature(
			documented,
			'GET',
			url,
			undefined,
			'2026-04-01T12:00:00Z',
			'6ba7b810-9dad-11d1-80b4-00c04fd430c8',
		)['X-Signature'],
	).toBe('Bu2/61pneyRyjQejH7PoCJC2P8iRm3NnC9R6CGFOQho=');
	expect(url.search).toBe('?from=2026-04-01&to=2026-04-10');
});

test('encodes the query by RFC 3986 and signs every call anew', async () => {
	reply({ guests: [] });
	await api.guests.list({ query: "O'Neil & (Söhne)", page: 1 });
	expect(String(mock.mock.calls[0]![0])).toBe(
		'https://login.smoobu.com/api/guests?page=1&query=O%27Neil%20%26%20%28S%C3%B6hne%29',
	);
	reply({ data: [] });
	await api.rates.list({
		apartments: [401, 398],
		start_date: '2027-03-01',
		end_date: '2027-03-02',
	});
	expect(new URL(String(mock.mock.calls[1]![0])).search).toBe(
		'?apartments%5B%5D=398&apartments%5B%5D=401&end_date=2027-03-02&start_date=2027-03-01',
	);
	const [first, second] = mock.mock.calls.map(
		([, init]) => new Headers(init?.headers),
	);
	expect(first!.get('X-Nonce')).not.toBe(second!.get('X-Nonce'));
	expect(first!.get('X-Timestamp')).toMatch(
		/^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\dZ$/,
	);
	expect(first!.has('Authorization')).toBe(false);
});

test('sends a token without a signature', async () => {
	const plugin = smoobu({ authType: 'oauth_2' });
	reply({ id: 7 });
	const { send } = await import('./client');
	await send(JSON.stringify({ token: 'granted' }), 'account.get', {});
	const headers = new Headers(mock.mock.calls[0]![1]?.headers);
	expect(headers.get('Authorization')).toBe('Bearer granted');
	expect(headers.has('X-Signature')).toBe(false);
	expect(plugin.options?.authType).toBe('oauth_2');
});

test.each([
	[
		400,
		{
			status: 400,
			detail: 'Failed validation',
			validation_messages: {
				error:
					'There exists already a reservation from 05.09.2019 to 08.09.2019.',
			},
		},
		'already booked',
	],
	[
		400,
		{
			status: 400,
			detail: 'Failed validation',
			validation_messages: {
				error: 'Channel with id 144 not found for user 7',
			},
		},
		'does not have this channel',
	],
	[
		400,
		{
			status: 400,
			detail: 'Failed validation',
			validation_messages: { arrivalTime: { wrongFormat: 'Please enter Ann' } },
		},
		'Check arrivalTime.',
	],
	[500, { status: 500, detail: 'Price is required' }, 'give daily_price too'],
	[
		500,
		{ status: 500, detail: 'Apartment not found for this user' },
		'does not have this apartment',
	],
])('explains a refusal with status %i: %#', async (status, body, words) => {
	reply(body, status);
	const failed = api.bookings.create({
		arrivalDate: '2027-03-01',
		departureDate: '2027-03-04',
		apartmentId: 398,
	});
	await expect(failed).rejects.toMatchObject({ status });
	await expect(failed).rejects.toThrow(words);
	await expect(failed).rejects.not.toThrow('Ann');
});

test('reads the sign-in fault that the availability check answers', async () => {
	reply({ title: 'Error occurred', detail: 'verification error' });
	const failed = api.availability.check({
		arrivalDate: '2027-03-01',
		departureDate: '2027-03-04',
		apartments: [],
		customerId: 7,
	});
	await expect(failed).rejects.toMatchObject({ status: 401 });
	await expect(failed).rejects.toThrow('the credentials were not accepted');
});

test('waits until the time a throttled answer names', async () => {
	const at = Math.ceil(Date.now() / 1000) + 30;
	mock.mockResolvedValueOnce(
		new Response(null, {
			status: 429,
			headers: { 'X-RateLimit-Retry-After': String(at) },
		}),
	);
	const error = await api.bookings.cancel({ reservationId: 1 }).then(
		() => undefined,
		(e: { retryAfter?: number }) => e,
	);
	expect(error?.retryAfter).toBeGreaterThan(28_000);
	expect(error?.retryAfter).toBeLessThanOrEqual(31_000);
});

test('refuses what Smoobu would misread, before anything is sent', async () => {
	const stay = { arrivalDate: '2027-03-04', departureDate: '2027-03-01' };
	await expect(
		api.bookings.create({ ...stay, apartmentId: 1 }),
	).rejects.toThrow('departureDate');
	await expect(api.bookings.list({ from: '2027-02-30' })).rejects.toThrow(
		'from',
	);
	for (const nothing of [{}, { notice: undefined }])
		await expect(
			api.bookings.update({ reservationId: 1, ...nothing }),
		).rejects.toThrow('at least one value');
	await expect(
		api.bookings.setPrice({ reservationId: 1, price: undefined }),
	).rejects.toThrow('at least one value');
	await expect(
		api.rates.update({
			apartments: [1],
			operations: [{ dates: ['2027-03-01'] }],
		}),
	).rejects.toThrow('daily_price or min_length_of_stay');
	for (const operations of [
		[{ dates: ['2027-02-29'], daily_price: 100 }],
		[{ dates: ['2027-03-05:2027-03-01'], daily_price: 100 }],
	])
		await expect(
			api.rates.update({ apartments: [1], operations }),
		).rejects.toThrow('operations');
	await expect(
		api.rates.update({
			apartments: [],
			operations: [{ dates: ['2027-03-01'], daily_price: 100 }],
		}),
	).rejects.toThrow('apartments');
	await expect(
		api.rates.update({
			apartments: [1],
			operations: [{ dates: ['2027-03-01'], daily_price: 0 }],
		}),
	).rejects.toThrow('daily_price');
	// Without it, the guest would see a message meant for the host.
	const note = { reservationId: 1, messageBody: 'Call the cleaner' };
	await expect(api.messages.sendToHost(note as never)).rejects.toThrow(
		'internal',
	);
	// The price has its own operation, which asks first.
	const priced = { reservationId: 1, price: 5 };
	await expect(api.bookings.update(priced)).rejects.toThrow('no field price');
	await expect(
		api.webhooks.update({ id: 1, webhookUrl: 'https://example.org/[set]' }),
	).rejects.toThrow('stands for a value');
	expect(mock).not.toHaveBeenCalled();
});

test('reads a wait that is given as a date', async () => {
	const now = Date.parse('2027-01-15T10:00:00Z');
	const clock = jest.spyOn(Date, 'now').mockReturnValue(now);
	mock.mockResolvedValueOnce(
		new Response(null, {
			status: 429,
			headers: { 'Retry-After': new Date(now + 30_000).toUTCString() },
		}),
	);
	const error = await api.bookings.cancel({ reservationId: 1 }).then(
		() => undefined,
		(e: { retryAfter?: number }) => e,
	);
	clock.mockRestore();
	expect(error?.retryAfter).toBe(30_000);
});

test('never completes a saved sign-in from the options', async () => {
	const plugin = smoobu({ key: 'option', secret: 'option' });
	const build = (first: string | null, second: string | null) =>
		plugin.keyBuilder!(
			{
				tenantId: 'default',
				authType: 'api_key',
				hasExplicitAccount: false,
				keys: {
					get_api_key: async () => first,
					get_api_secret: async () => second,
				},
			} as never,
			'endpoint',
		);
	await expect(build('saved', null)).rejects.toThrow('api_secret');
	await expect(build(null, 'saved')).rejects.toThrow('api_key');
	const read = async (...saved: Parameters<typeof build>) =>
		JSON.parse(String(await build(...saved)));
	expect(await read('saved', 'saved')).toEqual({
		key: 'saved',
		secret: 'saved',
	});
	expect(await read(null, null)).toEqual({ key: 'option', secret: 'option' });
});
