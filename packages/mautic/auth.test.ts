import { createCorsair } from 'corsair/core';
import { accessToken } from './auth';
import { mautic, serverRoot } from './index';

const app = createCorsair({
	plugins: [
		mautic({
			...{
				key: 'fixture',
				clientId: '1_3f8kq0examplepublickey0000000000000',
				server: 'https://mautic.example.com',
			},
			permissions: { mode: 'open' },
		}),
	],
});
const read = () => app.mautic.api.tags.list({ limit: 1 });
const reply = () => Response.json({ total: 0, tags: [] });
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
		String(target).startsWith('https://mautic.example.com/oauth/v2/token')
			? token('first')
			: reply(),
	);
	await Promise.all([read(), read()]);
	const signIns = mock.mock.calls.filter(([target]) =>
		String(target).startsWith('https://mautic.example.com/oauth/v2/token'),
	);
	expect(signIns).toHaveLength(1);
	const form = new URLSearchParams(String(signIns[0]?.[1]?.body));
	expect(Object.fromEntries(form)).toEqual({
		grant_type: 'client_credentials',
		client_id: '1_3f8kq0examplepublickey0000000000000',
		client_secret: 'fixture',
	});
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
			mautic({
				...{
					key: 'fixture',
					clientId: '1_3f8kq0examplepublickey0000000000000',
					server: 'https://mautic.example.com',
				},
				key: 'renewal',
				permissions: { mode: 'open' },
			}),
		],
	});
	const again = () => other.mautic.api.tags.list({ limit: 1 });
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

it('signs in with a password when it gets a username', async () => {
	const basic = createCorsair({
		plugins: [
			mautic({
				server: 'https://mautic.example.com',
				clientId: 'sam@example.org',
				key: 'pässword',
			}),
		],
	});
	mock.mockResolvedValueOnce(reply());
	await basic.mautic.api.tags.list({ limit: 1 });
	expect(mock).toHaveBeenCalledTimes(1);
	expect(bearer(0)).toBe(
		`Basic ${Buffer.from('sam@example.org:pässword').toString('base64')}`,
	);
});

it.each([
	['https://mautic.example.com/', 'https://mautic.example.com'],
	['mautic.example.com/s/dashboard', 'https://mautic.example.com'],
	[
		'https://mautic.example.com/s/login?next=1#top',
		'https://mautic.example.com',
	],
	[
		'https://example.com/mautic/index.php/s/contacts',
		'https://example.com/mautic',
	],
	['https://example.com/mautic/', 'https://example.com/mautic'],
	['https://example.com/api', 'https://example.com'],
	[
		'https://example.com/marketing/tools',
		'https://example.com/marketing/tools',
	],
	['http://localhost:8080/s/dashboard', 'http://localhost:8080'],
])('reads the server from %s', (pasted, root) => {
	expect(serverRoot(pasted)).toBe(root);
});

it.each([
	'http://mautic.example.com',
	'https://user:pass@mautic.example.com',
	'https:\\\\mautic.example.com',
	'ftp://mautic.example.com',
	'',
])('refuses %s', (pasted) => {
	expect(() => serverRoot(pasted)).toThrow('Enter the address');
});

it('counts a wrong key as a failed sign-in, whatever the status, and nothing else', async () => {
	const fresh = (key: string) =>
		createCorsair({
			plugins: [
				mautic({
					...{
						key: 'fixture',
						clientId: '1_3f8kq0examplepublickey0000000000000',
						server: 'https://mautic.example.com',
					},
					key,
					permissions: { mode: 'open' },
				}),
			],
		}).mautic.api.tags.list({ limit: 1 });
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
		accessToken({
			server: 'https://mautic.example.com',
			clientId: 'client',
			secret: name,
		});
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
