import { createCorsair } from 'corsair/core';
import { accessToken } from './auth';
import { hotmart } from './index';

const app = createCorsair({
	plugins: [
		hotmart({
			...{ key: 'fixture', clientId: 'client' },
			permissions: { mode: 'open' },
		}),
	],
});
const read = () => app.hotmart.api.account.me({});
const reply = () =>
	Response.json({
		id: 1234567,
		name: 'Maria Silva',
		email: 'maria.silva@email.com',
		login: 'mariasilva',
		ucode: 'a1b2c3d4-5678-90ab-cdef-1234567890ab',
		ddd_phone: '11',
		phone: '999999999',
		url_photo:
			'https://hotmart.s3.amazonaws.com/profile_pictures/example-uuid/photo.png',
		address: {
			address: 'Rua das Flores',
			number: '123',
			complement: 'Apto 45',
			neighborhood: 'Centro',
			city: 'São Paulo',
			state: 'SP',
			zip_code: '01001000',
			country: 'Brasil',
		},
		entity_type: 'INDIVIDUAL_ENTITY',
		locale: 'PT_BR',
		currency_code_commission: 'BRL',
		time_zone: 'AMERICA_SAO_PAULO',
	});
// The shape in the vendor's sign-in guide.
const token = (value: string, seconds = 172_799) =>
	Response.json({
		access_token: value,
		token_type: 'bearer',
		expires_in: seconds,
	});
const mock = jest.spyOn(globalThis, 'fetch');
const bearer = (call: number) =>
	new Headers(mock.mock.calls[call]?.[1]?.headers).get('Authorization');
beforeEach(() => {
	mock.mockReset().mockRejectedValue(new Error('offline'));
});
afterAll(() => {
	mock.mockRestore();
	jest.useRealTimers();
});

it('signs in once, shares the token, and replaces one the service refuses', async () => {
	mock.mockImplementation(async (target) =>
		String(target).startsWith(
			'https://api-sec-vlc.hotmart.com/security/oauth/token',
		)
			? token('first')
			: reply(),
	);
	await Promise.all([read(), read()]);
	const signIns = mock.mock.calls.filter(([target]) =>
		String(target).startsWith(
			'https://api-sec-vlc.hotmart.com/security/oauth/token',
		),
	);
	expect(signIns).toHaveLength(1);
	const [target, init] = signIns[0]!;
	expect(new URL(String(target)).searchParams.get('grant_type')).toBe(
		'client_credentials',
	);
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic ' + Buffer.from('client:fixture').toString('base64'),
	);
	expect(bearer(1)).toBe('Bearer first');

	mock
		.mockReset()
		.mockResolvedValueOnce(new Response('', { status: 401 }))
		.mockResolvedValueOnce(token('second'))
		.mockResolvedValueOnce(reply());
	await read();
	expect(bearer(2)).toBe('Bearer second');

	mock
		.mockReset()
		.mockResolvedValueOnce(new Response('', { status: 401 }))
		.mockResolvedValueOnce(token('third'))
		.mockResolvedValueOnce(new Response('', { status: 401 }));
	await expect(read()).rejects.toMatchObject({ status: 401 });
	expect(mock).toHaveBeenCalledTimes(3);
});

it('renews before the token runs out', async () => {
	// Its own credentials, so no token of another test is in the way.
	const other = createCorsair({
		plugins: [
			hotmart({
				...{ key: 'fixture', clientId: 'client' },
				key: 'renewal',
				permissions: { mode: 'open' },
			}),
		],
	});
	const again = () => other.hotmart.api.account.me({});
	mock
		.mockResolvedValueOnce(token('short', 120))
		.mockResolvedValueOnce(reply());
	await again();
	expect(bearer(1)).toBe('Bearer short');
	jest.useFakeTimers({
		now: Date.now() + 61_000,
		doNotFake: ['nextTick', 'setImmediate', 'queueMicrotask'],
	});
	mock
		.mockReset()
		.mockResolvedValueOnce(token('fresh', 120))
		.mockResolvedValueOnce(reply());
	await again();
	expect(bearer(1)).toBe('Bearer fresh');
	jest.useRealTimers();
});

it('reports a refused sign-in without the secret', async () => {
	mock
		.mockResolvedValueOnce(new Response('', { status: 401 }))
		.mockResolvedValueOnce(
			Response.json({ error: 'fixture is wrong' }, { status: 401 }),
		);
	const failure = await read().catch((error: Error) => error);
	expect(failure).toMatchObject({ status: 401 });
	expect(String(failure)).toContain('sign-in failed');
	expect(String(failure)).not.toContain('fixture');
});

it('counts a wrong key as a failed sign-in, whatever the status, and nothing else', async () => {
	const fresh = (key: string) =>
		createCorsair({
			plugins: [
				hotmart({
					...{ key: 'fixture', clientId: 'client' },
					key,
					permissions: { mode: 'open' },
				}),
			],
		}).hotmart.api.account.me({});
	mock.mockResolvedValueOnce(
		Response.json({ error: 'invalid_client' }, { status: 400 }),
	);
	await expect(fresh('wrong')).rejects.toMatchObject({ status: 401 });
	mock.mockResolvedValueOnce(
		Response.json({ error: 'invalid_request' }, { status: 400 }),
	);
	await expect(fresh('odd')).rejects.toMatchObject({ status: 400 });
});

it('forgets tokens that ran out, then the oldest, once there are many', async () => {
	mock.mockImplementation(async () => token('kept'));
	const start = Date.now();
	const clock = jest.spyOn(Date, 'now').mockReturnValue(start);
	const signIn = (name: string) =>
		accessToken({ clientId: 'client', secret: name });
	try {
		await signIn('long');
		mock.mockImplementation(async () => token('short', 120));
		for (let n = 1; n < 500; n++) await signIn(`short-${n}`);
		clock.mockReturnValue(start + 90_000);
		await signIn('new');
		mock.mockClear();
		// The older token still works, so only those that ran out made room.
		await signIn('long');
		expect(mock).not.toHaveBeenCalled();
		for (let n = 1; n < 500; n++) await signIn(`more-${n}`);
		mock.mockClear();
		await signIn('more-499');
		expect(mock).not.toHaveBeenCalled();
		await signIn('long');
		expect(mock).toHaveBeenCalledTimes(1);
	} finally {
		clock.mockRestore();
	}
});
