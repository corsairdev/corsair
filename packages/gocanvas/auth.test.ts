import { randomBytes } from 'node:crypto';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { gocanvas } from './index';

const TOKEN_URL = 'https://www.gocanvas.com/api/v3/oauth/token';
const me = { id: 1, login: 'jane.doe@gocanvas.com' };
// The shape in the vendor's sign-in guide.
const token = (value: string) =>
	Response.json({
		access_token: value,
		token_type: 'Bearer',
		expires_in: 7200,
		scope: 'api',
		created_at: 1733346054,
	});
const mock = () => jest.spyOn(globalThis, 'fetch');
const signIns = (spy: ReturnType<typeof mock>) =>
	spy.mock.calls.filter(([url]) => String(url) === TOKEN_URL);
// Tokens are kept per credential, so each test uses its own.
const client = (clientId?: string, key?: string) =>
	createCorsair({ plugins: [gocanvas({ clientId, key })] }).gocanvas.api;

it('signs in once with the client credentials and shares the token', async () => {
	const spy = mock().mockImplementation(async (url) =>
		String(url) === TOKEN_URL ? token('first') : Response.json(me),
	);
	const api = client('client-1', 'secret');
	expect(await Promise.all([api.account.get({}), api.account.get({})])).toEqual(
		[me, me],
	);
	await api.account.get({});
	expect(signIns(spy)).toHaveLength(1);
	const [, init] = signIns(spy)[0]!;
	expect(init?.method).toBe('POST');
	expect(Object.fromEntries(new URLSearchParams(String(init?.body)))).toEqual({
		grant_type: 'client_credentials',
		client_id: 'client-1',
		client_secret: 'secret',
		scope: 'api',
	});
	expect(
		new Headers(spy.mock.calls.at(-1)![1]?.headers).get('Authorization'),
	).toBe('Bearer first');
});
it.each(['read', 'write'])(
	'replaces a refused token once on a %s',
	async (kind) => {
		let made = 0;
		const seen: (string | null)[] = [];
		mock().mockImplementation(async (url, init) => {
			if (String(url) === TOKEN_URL) return token('t' + ++made);
			const sent = new Headers(init?.headers).get('Authorization');
			seen.push(sent);
			return sent === 'Bearer t1'
				? Response.json({ error: 'private' }, { status: 401 })
				: Response.json(kind === 'read' ? me : { id: 7, name: 'Field team' });
		});
		const api = client('client-' + kind, 'secret');
		if (kind === 'read') await api.account.get({});
		else await api.departments.create({ body: { name: 'Field team' } });
		expect(seen).toEqual(['Bearer t1', 'Bearer t2']);
	},
);
it.each([
	['invalid_client', 401],
	['invalid_client', 400],
])('reports %s with status %d as a failed sign-in', async (error, status) => {
	mock().mockImplementation(async () =>
		Response.json({ error, error_description: 'private' }, { status }),
	);
	const refused = await client('client-bad' + status, 'secret')
		.account.get({})
		.catch((e) => e);
	expect(refused).toMatchObject({ status: 401 });
	expect(refused.message).toContain('Check the client ID and client secret');
	expect(refused.message).not.toContain('private');
});
it('names what is missing before a request', async () => {
	const spy = mock();
	await expect(client('client', undefined).account.get({})).rejects.toThrow(
		'api_key',
	);
	await expect(client(undefined, 'secret').account.get({})).rejects.toThrow(
		'client_id',
	);
	expect(spy).not.toHaveBeenCalled();
});
it('takes the secret and the client ID each from where it is saved', async () => {
	const db = createTestDatabase();
	const spy = mock().mockImplementation(async (url) =>
		String(url) === TOKEN_URL ? token('mixed') : Response.json(me),
	);
	try {
		await createIntegrationAndAccount(db.db, 'gocanvas', 'default');
		const app = createCorsair({
			plugins: [gocanvas({ key: 'option', clientId: 'from-options' })],
			database: db.db,
			kek: randomBytes(32).toString('base64'),
		});
		await app.keys.gocanvas.issue_new_dek();
		await app.gocanvas.keys.issue_new_dek();
		await app.gocanvas.keys.set_api_key('stored');
		await app.gocanvas.api.account.get({});
		expect(
			Object.fromEntries(
				new URLSearchParams(String(signIns(spy)[0]![1]?.body)),
			),
		).toMatchObject({ client_id: 'from-options', client_secret: 'stored' });
	} finally {
		db.cleanup();
	}
});
