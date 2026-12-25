import { randomBytes } from 'node:crypto';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { sharetribe } from './index';

const TOKEN = 'https://flex-api.sharetribe.com/v1/auth/token';
let issued = 0;
// The token route and one read, as the API reference shows them.
const mock = (refuse = () => false) =>
	jest.spyOn(globalThis, 'fetch').mockImplementation(async (url) => {
		if (String(url) === TOKEN)
			return Response.json({
				access_token: 'token-' + ++issued,
				scope: 'integ',
				token_type: 'bearer',
				expires_in: 3600,
				refresh_token: 'v1:refresh',
			});
		return refuse()
			? Response.json(
					{ errors: [{ status: 401, code: 'auth-invalid-access-token' }] },
					{ status: 401 },
				)
			: Response.json({
					data: { id: '1', type: 'marketplace', attributes: { name: 'Bikes' } },
				});
	});
type Spy = ReturnType<typeof mock>;
const tokens = (spy: Spy) =>
	spy.mock.calls.filter(([url]) => String(url) === TOKEN);
const used = (spy: Spy) =>
	new Headers(spy.mock.calls.at(-1)![1]?.headers).get('Authorization');
const open = (name: string) =>
	createCorsair({
		plugins: [
			sharetribe({ key: 'secret-' + name, clientId: 'client-' + name }),
		],
	});

it('signs in once for calls that start together, and again near the end', async () => {
	const clock = jest.spyOn(Date, 'now').mockReturnValue(1_800_000_000_000);
	const spy = mock();
	const app = open('a');
	await Promise.all([
		app.sharetribe.api.marketplace.get({}),
		app.sharetribe.api.marketplace.get({}),
	]);
	expect(tokens(spy)).toHaveLength(1);
	expect(
		Object.fromEntries(new URLSearchParams(String(tokens(spy)[0]![1]?.body))),
	).toEqual({
		client_id: 'client-a',
		client_secret: 'secret-a',
		grant_type: 'client_credentials',
		scope: 'integ',
	});
	expect(used(spy)).toBe('Bearer token-' + issued);
	clock.mockReturnValue(1_800_000_000_000 + 3_550_000);
	await app.sharetribe.api.marketplace.get({});
	expect(tokens(spy)).toHaveLength(2);
});
it('replaces a refused token once', async () => {
	let left = 1;
	const spy = mock(() => left-- > 0);
	await open('b').sharetribe.api.marketplace.get({});
	expect(tokens(spy)).toHaveLength(2);
	left = 9;
	await expect(
		open('b').sharetribe.api.marketplace.get({}),
	).rejects.toMatchObject({ status: 401 });
	expect(tokens(spy)).toHaveLength(3);
});
it('takes the ID and the secret from the same place', async () => {
	const db = createTestDatabase();
	const spy = mock();
	try {
		await createIntegrationAndAccount(db.db, 'sharetribe', 'default');
		const app = createCorsair({
			plugins: [sharetribe({ key: 'option', clientId: 'client-c' })],
			database: db.db,
			kek: randomBytes(32).toString('base64'),
		});
		await app.keys.sharetribe.issue_new_dek();
		await app.sharetribe.keys.issue_new_dek();
		await app.sharetribe.keys.set_api_key('stored');
		// The ID in the options belongs to another secret.
		await expect(app.sharetribe.api.marketplace.get({})).rejects.toThrow(
			'auth-missing',
		);
		expect(spy).not.toHaveBeenCalled();
		await app.sharetribe.keys.set_client_id('client-d');
		// The same secret in the options changes nothing.
		await app.sharetribe.keys.set_api_key('option');
		await app.sharetribe.api.marketplace.get({});
		expect(
			new URLSearchParams(String(tokens(spy)[0]![1]?.body)).get('client_id'),
		).toBe('client-d');
		await app.sharetribe.keys.set_api_key('stored');
		await app.sharetribe.api.marketplace.get({});
		const body = new URLSearchParams(String(tokens(spy)[1]![1]?.body));
		expect(body.get('client_id')).toBe('client-d');
		expect(body.get('client_secret')).toBe('stored');
	} finally {
		db.cleanup();
	}
});
it.each([
	[400, 401, 'Check the client ID'],
	[401, 401, 'Check the client ID'],
	[429, 429, 'Try again later'],
	[503, 503, 'Try again later'],
])('reports a sign-in answer of %i', async (status, seen, text) => {
	jest
		.spyOn(globalThis, 'fetch')
		.mockImplementation(async () =>
			Response.json({}, { status, headers: { 'Retry-After': '90' } }),
		);
	const error = await open('s' + status)
		.sharetribe.api.marketplace.get({})
		.catch((e) => e);
	expect(error).toMatchObject({ status: seen, retryAfter: 90_000 });
	expect(error.message).toContain(text);
	expect(error.message).not.toMatch(/secret-|client-s/);
});
it.each<{ key?: string; clientId?: string }>([
	{},
	{ key: 'secret' },
	{ clientId: 'client' },
	{ key: 'bad key', clientId: 'client' },
	{ key: 'secret', clientId: 'bad\nid' },
])('refuses %j before a request', async (options) => {
	const spy = mock();
	const app = createCorsair({ plugins: [sharetribe(options)] });
	await expect(app.sharetribe.api.marketplace.get({})).rejects.toThrow(
		'auth-missing',
	);
	expect(spy).not.toHaveBeenCalled();
});
