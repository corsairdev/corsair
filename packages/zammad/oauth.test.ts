import { AuthMissingError, createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { zammad } from './index';

const server = 'https://support.example.org';
const wire = jest.spyOn(globalThis, 'fetch');
beforeEach(() => {
	wire.mockReset().mockRejectedValue(new Error('offline'));
});
afterAll(() => {
	wire.mockRestore();
});

/** A signed-in person of one customer, whose token has `seconds` left. */
async function signedIn(seconds: number) {
	const { db, cleanup } = createTestDatabase();
	await createIntegrationAndAccount(db, 'zammad', 'north');
	const app = createCorsair({
		plugins: [
			zammad({
				authType: 'oauth_2',
				baseUrl: server,
				permissions: { mode: 'open' },
			}),
		],
		database: db,
		kek: Buffer.alloc(32, 4).toString('base64'),
		multiTenancy: true,
	});
	await app.keys.zammad.issue_new_dek();
	await app.keys.zammad.set_client_id('test-client');
	await app.keys.zammad.set_client_secret('test-secret');
	const account = app.withTenant('north').zammad;
	await account.keys.issue_new_dek();
	await account.keys.set_access_token('first');
	await account.keys.set_refresh_token('previous');
	await account.keys.set_expires_at(
		String(Math.floor(Date.now() / 1000) + seconds),
	);
	return { account, cleanup };
}
const renewed = () =>
	Response.json({
		access_token: 'second',
		refresh_token: 'rotated',
		expires_in: 7200,
	});
const refused = () =>
	Response.json({ error: 'Invalid token' }, { status: 401 });
const requests = () =>
	wire.mock.calls.map(([url, init]) => [
		init?.method,
		String(url).split('?')[0],
		new Headers(init?.headers).get('Authorization'),
	]);
const token = ['POST', `${server}/oauth/token`, null];

it('renews an expired token before the call', async () => {
	const { account, cleanup } = await signedIn(-60);
	try {
		wire
			.mockResolvedValueOnce(renewed())
			.mockResolvedValueOnce(Response.json({ id: 3 }));
		expect(await account.api.users.getMe({})).toEqual({ id: 3 });
		expect(requests()).toEqual([
			token,
			['GET', `${server}/api/v1/users/me`, 'Bearer second'],
		]);
		expect(
			Object.fromEntries(
				new URLSearchParams(String(wire.mock.calls[0]?.[1]?.body)),
			),
		).toMatchObject({
			client_id: 'test-client',
			client_secret: 'test-secret',
			grant_type: 'refresh_token',
			refresh_token: 'previous',
		});
		expect(await account.keys.get_refresh_token()).toBe('rotated');
	} finally {
		cleanup();
	}
});

it('renews once after a 401 and reads again', async () => {
	const { account, cleanup } = await signedIn(3600);
	try {
		wire
			.mockResolvedValueOnce(refused())
			.mockResolvedValueOnce(renewed())
			.mockResolvedValueOnce(Response.json({ id: 3 }));
		expect(await account.api.users.getMe({})).toEqual({ id: 3 });
		const read = `${server}/api/v1/users/me`;
		expect(requests()).toEqual([
			['GET', read, 'Bearer first'],
			token,
			['GET', read, 'Bearer second'],
		]);
	} finally {
		cleanup();
	}
});

it('renews once after a 401 and sends the same change again', async () => {
	const { account, cleanup } = await signedIn(3600);
	try {
		wire
			.mockResolvedValueOnce(refused())
			.mockResolvedValueOnce(renewed())
			.mockResolvedValueOnce(Response.json({}));
		await account.api.tags.create({ name: 'billing' });
		const write = `${server}/api/v1/tag_list`;
		expect(requests()).toEqual([
			['POST', write, 'Bearer first'],
			token,
			['POST', write, 'Bearer second'],
		]);
		expect(wire.mock.calls[2]?.[1]?.body).toBe(wire.mock.calls[0]?.[1]?.body);
	} finally {
		cleanup();
	}
});

it('gives up when the new token is refused too', async () => {
	const { account, cleanup } = await signedIn(3600);
	try {
		wire
			.mockResolvedValueOnce(refused())
			.mockResolvedValueOnce(renewed())
			.mockResolvedValueOnce(refused());
		await expect(
			account.api.tags.create({ name: 'billing' }),
		).rejects.toMatchObject({ status: 401 });
		expect(wire).toHaveBeenCalledTimes(3);
	} finally {
		cleanup();
	}
});

it('asks for a new sign-in without credentials', async () => {
	const app = createCorsair({
		plugins: [
			zammad({ authType: 'oauth_2', baseUrl: server, key: 'personal' }),
		],
	});
	await expect(app.zammad.api.users.getMe({})).rejects.toBeInstanceOf(
		AuthMissingError,
	);
	expect(wire).not.toHaveBeenCalled();
});
