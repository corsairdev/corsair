import { randomBytes } from 'node:crypto';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { workfront } from './index';

const TOKEN_URL = 'https://ims-na1.adobelogin.com/ims/token/v3';
const good = {
	data: [
		{
			ID: '4c78821c0000d6fa8d5e52f07a1d54d0',
			name: 'Sam Rivera',
			objCode: 'USER',
		},
	],
};
// The shape in the vendor's sign-in guide.
const token = (value: string) =>
	Response.json({
		access_token: value,
		token_type: 'Bearer',
		expires_in: 3599,
	});
const mock = () => jest.spyOn(globalThis, 'fetch');
const signIns = (spy: ReturnType<typeof mock>) =>
	spy.mock.calls.filter(([url]) => String(url) === TOKEN_URL);
const form = (call: Parameters<typeof fetch>) =>
	Object.fromEntries(new URLSearchParams(String(call[1]?.body)));
// Tokens are kept per credential, so each test uses its own.
const client = (clientId?: string, key?: string) =>
	createCorsair({
		plugins: [
			workfront({
				clientId,
				key,
				authType: 'api_key',
				domain: 'acme',
				scopes: 'openid, AdobeID',
			}),
		],
	}).workfront.api;

it('signs in once for calls that arrive together and keeps the token', async () => {
	const spy = mock().mockImplementation(async (url) =>
		String(url) === TOKEN_URL ? token('first') : Response.json(good),
	);
	const api = client('client-1', 'secret');
	await Promise.all([api.users.getMe({}), api.users.getMe({})]);
	await api.users.getMe({});
	expect(signIns(spy)).toHaveLength(1);
	const [call] = signIns(spy);
	expect(call![1]?.method).toBe('POST');
	expect(call![1]?.redirect).toBe('error');
	expect(form(call!)).toMatchObject({
		grant_type: 'client_credentials',
		client_id: 'client-1',
		client_secret: 'secret',
		scope: 'openid,AdobeID',
	});
	expect(
		new Headers(spy.mock.calls.at(-1)![1]?.headers).get('Authorization'),
	).toBe('Bearer first');
});
it('replaces a refused token once and gives up on the second refusal', async () => {
	let made = 0;
	const seen: (string | null)[] = [];
	mock().mockImplementation(async (url, init) => {
		if (String(url) === TOKEN_URL) return token('t' + ++made);
		const sent = new Headers(init?.headers).get('Authorization');
		seen.push(sent);
		return sent === 'Bearer t2'
			? Response.json(good)
			: Response.json({ error: { message: 'private' } }, { status: 401 });
	});
	const api = client('client-2', 'secret');
	await api.users.getMe({});
	expect(seen).toEqual(['Bearer t1', 'Bearer t2']);
	mock().mockImplementation(async (url) =>
		String(url) === TOKEN_URL
			? token('t' + ++made)
			: Response.json({ error: { message: 'private' } }, { status: 401 }),
	);
	await expect(
		client('client-3', 'secret').users.getMe({}),
	).rejects.toMatchObject({ status: 401 });
});
it.each([
	['invalid_client', 401],
	['invalid_client', 400],
])('reports %s with status %d as a failed sign-in', async (error, status) => {
	mock().mockImplementation(async () =>
		Response.json({ error, error_description: 'private' }, { status }),
	);
	const refused = await client('client-bad' + status, 'secret')
		.users.getMe({})
		.catch((e) => e);
	expect(refused).toMatchObject({ status: 401 });
	expect(refused.message).toContain('Check the client ID and client secret');
	expect(refused.message).not.toMatch(/private|client-bad/);
});
it.each([429, 503])(
	'says to try later when the sign-in answers %d',
	async (status) => {
		mock().mockImplementation(async () => new Response('private', { status }));
		const busy = await client('client-busy' + status, 'secret')
			.users.getMe({})
			.catch((e) => e);
		expect(busy).toMatchObject({ status });
		expect(busy.body.message).toContain('Try again later');
		expect(busy.message).not.toMatch(/Check the|private/);
	},
);
it('names what is missing or malformed before a request, without repeating it', async () => {
	const spy = mock();
	await expect(client('client').users.getMe({})).rejects.toThrow('api_key');
	await expect(client(undefined, 'secret').users.getMe({})).rejects.toThrow(
		'client_id',
	);
	const error = await client('client', 'bad\nsecret')
		.users.getMe({})
		.catch((e) => e);
	expect(String(error)).toContain('api_key');
	expect(String(error)).not.toContain('bad');
	expect(spy).not.toHaveBeenCalled();
});
it.each(['api_key', 'client_id'] as const)(
	'uses no option beside a saved %s',
	async (saved) => {
		const db = createTestDatabase();
		const spy = mock().mockImplementation(async (url) =>
			String(url) === TOKEN_URL ? token('mixed') : Response.json(good),
		);
		try {
			await createIntegrationAndAccount(db.db, 'workfront', 'default');
			const app = createCorsair({
				plugins: [
					workfront({
						key: 'option',
						clientId: 'for-' + saved,
						authType: 'api_key',
						domain: 'acme',
						scopes: 'openid, AdobeID',
					}),
				],
				database: db.db,
				kek: randomBytes(32).toString('base64'),
			});
			await app.keys.workfront.issue_new_dek();
			const { keys, api } = app.workfront;
			await keys.issue_new_dek();
			await api.users.getMe({});
			expect(form(signIns(spy)[0]!)).toMatchObject({
				client_id: 'for-' + saved,
				client_secret: 'option',
			});
			spy.mockClear();
			if (saved === 'api_key') await keys.set_api_key('stored');
			else await keys.set_client_id('stored');
			await expect(api.users.getMe({})).rejects.toThrow(
				saved === 'api_key' ? 'client_id' : 'api_key',
			);
			expect(spy).not.toHaveBeenCalled();
			await keys.set_api_key('stored');
			await keys.set_client_id('stored-' + saved);
			await expect(api.users.getMe({})).rejects.toThrow('domain');
			await keys.set_domain('acme');
			await expect(api.users.getMe({})).rejects.toThrow('scopes');
			await keys.set_scopes('openid AdobeID');
			await api.users.getMe({});
			expect(form(signIns(spy)[0]!)).toMatchObject({
				client_id: 'stored-' + saved,
				client_secret: 'stored',
			});
		} finally {
			db.cleanup();
		}
	},
);
it.each([
	['acme', 'acme.my.workfront.adobe.com'],
	[' ACME ', 'acme.my.workfront.adobe.com'],
	['acme.my.workfront.com', 'acme.my.workfront.com'],
	[
		'https://acme.my.workfront.adobe.com/project/1?a=b',
		'acme.my.workfront.adobe.com',
	],
	['acme.preview.workfront.com', 'acme.preview.workfront.com'],
])('finds the address in %j', async (domain, host) => {
	const spy = mock().mockImplementation(async (url) =>
		String(url) === TOKEN_URL ? token('a') : Response.json(good),
	);
	const app = createCorsair({
		plugins: [
			workfront({
				authType: 'api_key',
				clientId: 'client-9',
				key: 'secret',
				domain,
				scopes: 'openid',
			}),
		],
	});
	await app.workfront.api.users.getMe({});
	expect(new URL(String(spy.mock.calls.at(-1)![0])).host).toBe(host);
});
it.each([
	'',
	'experience.adobe.com',
	'acme.example.org',
	'evil.example/acme.my.workfront.com',
	'acme.my.workfront.com.evil.example',
	'a@acme.my.workfront.com',
	'http://acme.my.workfront.com',
])('refuses %j as an address before a request', async (domain) => {
	const spy = mock();
	const app = createCorsair({
		plugins: [
			workfront({
				authType: 'api_key',
				clientId: 'client',
				key: 'secret',
				domain,
				scopes: 'openid',
			}),
		],
	});
	await expect(app.workfront.api.users.getMe({})).rejects.toThrow('domain');
	expect(spy).not.toHaveBeenCalled();
});
it.each([
	'openid,AdobeID',
	' openid  AdobeID ',
	'scope=openid,AdobeID',
	"'scope=openid, AdobeID'",
])('reads the scopes in %j', async (scopes) => {
	const spy = mock().mockImplementation(async (url) =>
		String(url) === TOKEN_URL ? token('a') : Response.json(good),
	);
	const app = createCorsair({
		plugins: [
			workfront({
				authType: 'api_key',
				clientId: 'client-' + scopes.length,
				key: 'secret',
				domain: 'acme',
				scopes,
			}),
		],
	});
	await app.workfront.api.users.getMe({});
	expect(
		new URLSearchParams(String(spy.mock.calls[0]![1]?.body)).get('scope'),
	).toBe('openid,AdobeID');
});
it('says when Adobe refuses the scopes', async () => {
	mock().mockResolvedValueOnce(
		Response.json(
			{ error: 'invalid_scope', error_description: 'private' },
			{ status: 400 },
		),
	);
	const error = await client('client-scope', 'secret')
		.users.getMe({})
		.catch((e) => e);
	expect(error.message).toContain('Adobe refused the scopes');
	expect(error.message).not.toContain('private');
});
