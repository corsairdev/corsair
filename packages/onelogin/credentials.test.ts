import { randomBytes } from 'node:crypto';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { onelogin } from './index';

const TOKEN_URL = 'https://acme.onelogin.com/auth/oauth2/v2/token';
const good = [
	{
		activated_at: null,
		distinguished_name: null,
		external_id: null,
		firstname: 'Mike',
		last_login: null,
		lastname: 'Tester',
		directory_id: null,
		invitation_sent_at: null,
		member_of: null,
		updated_at: '2019-08-22T18:43:55.188Z',
		created_at: '2019-08-22T18:43:55.188Z',
		id: 56781966,
		invalid_login_attempts: 0,
		locked_until: null,
		username: null,
		email: 'mike.tester@onelogin.com',
		phone: null,
		state: 1,
		group_id: null,
		password_changed_at: '2019-08-22T18:43:55.172Z',
		status: 1,
		samaccountname: null,
	},
];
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
/** The ID and the secret of a sign-in. */
const form = (call: Parameters<typeof fetch>) => {
	const [, login = ''] = (
		new Headers(call[1]?.headers).get('Authorization') ?? ''
	).split(' ');
	const [client_id, client_secret] = Buffer.from(login, 'base64')
		.toString()
		.split(':');
	return { ...JSON.parse(String(call[1]?.body)), client_id, client_secret };
};
// Tokens are kept per credential, so each test uses its own.
const client = (clientId?: string, key?: string) =>
	createCorsair({ plugins: [onelogin({ clientId, key, subdomain: 'acme' })] })
		.onelogin.api;

it('signs in once for calls that arrive together and keeps the token', async () => {
	const spy = mock().mockImplementation(async (url) =>
		String(url) === TOKEN_URL ? token('first') : Response.json(good),
	);
	const api = client('client-1', 'secret');
	await Promise.all([
		api.users.list({ email: '*@example.com', limit: 20 }),
		api.users.list({ email: '*@example.com', limit: 20 }),
	]);
	await api.users.list({ email: '*@example.com', limit: 20 });
	expect(signIns(spy)).toHaveLength(1);
	const [call] = signIns(spy);
	expect(call![1]?.method).toBe('POST');
	expect(call![1]?.redirect).toBe('error');
	expect(form(call!)).toMatchObject({
		grant_type: 'client_credentials',
		client_id: 'client-1',
		client_secret: 'secret',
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
			: Response.json(
					{
						status: 401,
						error: 'UnauthorizedError',
						description: 'Not authorized',
					},
					{ status: 401 },
				);
	});
	const api = client('client-2', 'secret');
	await api.users.list({ email: '*@example.com', limit: 20 });
	// The one in the middle asks whether the token itself is still good.
	expect(seen).toEqual(['Bearer t1', 'Bearer t1', 'Bearer t2']);
	mock().mockImplementation(async (url) =>
		String(url) === TOKEN_URL
			? token('t' + ++made)
			: Response.json(
					{
						status: 401,
						error: 'UnauthorizedError',
						description: 'Not authorized',
					},
					{ status: 401 },
				),
	);
	await expect(
		client('client-3', 'secret').users.list({
			email: '*@example.com',
			limit: 20,
		}),
	).rejects.toMatchObject({ status: 403 });
});
it.each([400, 401, 404])('reports %d as a failed sign-in', async (status) => {
	mock().mockImplementation(async () =>
		Response.json({ status: { error: true, message: 'private' } }, { status }),
	);
	const refused = await client('client-bad' + status, 'secret')
		.users.list({ email: '*@example.com', limit: 20 })
		.catch((e) => e);
	expect(refused).toMatchObject({ status: 401 });
	expect(refused.message).toContain('Check the subdomain, the client ID');
	expect(refused.message).not.toMatch(/private|client-bad/);
});
it.each([
	'acme',
	' ACME ',
	'acme.onelogin.com',
	'https://acme.onelogin.com/',
	'https://acme.onelogin.com/portal/?tab=1',
])('finds the account in %j', async (subdomain) => {
	const spy = mock().mockImplementation(async (url) =>
		String(url) === TOKEN_URL ? token('a') : Response.json(good),
	);
	const app = createCorsair({
		plugins: [onelogin({ clientId: 'client-9', key: 'secret', subdomain })],
	});
	await app.onelogin.api.users.list({ email: '*@example.com', limit: 20 });
	expect(String(spy.mock.calls.at(-1)![0])).toMatch(
		/^https:\/\/acme\.onelogin\.com\/api\//,
	);
});
it.each([
	'',
	'acme.example.org',
	'https://evil.example/acme.onelogin.com',
	'acme@evil',
	'a.b.onelogin.com',
])('refuses %j as an account before a request', async (subdomain) => {
	const spy = mock();
	const app = createCorsair({
		plugins: [onelogin({ clientId: 'client', key: 'secret', subdomain })],
	});
	await expect(
		app.onelogin.api.users.list({ email: '*@example.com', limit: 20 }),
	).rejects.toThrow('subdomain');
	expect(spy).not.toHaveBeenCalled();
});
it('takes a refusal for a missing scope when the token still works, and never sends a change twice', async () => {
	// The newer routes answer a missing scope with the same words as a bad token.
	const spy = mock().mockImplementation(async (url) => {
		if (String(url) === TOKEN_URL) return token('c');
		if (String(url).endsWith('/auth/rate_limit'))
			return Response.json({ data: {} });
		return Response.json(
			{ message: 'private', name: 'UnauthorizedError', statusCode: 401 },
			{ status: 401 },
		);
	});
	const api = client('client-v2', 'secret');
	const error = await api.users
		.update({ user_id: 1, body: { title: 'a' } })
		.catch((e) => e);
	expect(error).toMatchObject({ status: 403 });
	expect(error.body.message).toContain('The API credential works');
	expect(error.message).toContain('Manage Users or Manage All');
	expect(error.message).not.toMatch(/private|econnect/);
	const sent = spy.mock.calls.filter(([, init]) => init?.method === 'PUT');
	expect(sent).toHaveLength(1);
	expect(signIns(spy)).toHaveLength(1);
	const read = await api.roles.list({ limit: 1 }).catch((e) => e);
	expect(read.message).toContain('Read Users, Read All or Manage All');
	expect((await api.policies.list({}).catch((e) => e)).message).toMatch(
		/It takes .*Manage All/,
	);
});
it('does not send again when nobody can tell whether the token works', async () => {
	for (const [status, i] of [
		[429, 1],
		[503, 2],
		[0, 3],
	] as const) {
		const spy = mock()
			.mockReset()
			.mockImplementation(async (url) => {
				if (String(url) === TOKEN_URL) return token('e');
				if (!String(url).endsWith('/auth/rate_limit'))
					return Response.json({ statusCode: 401 }, { status: 401 });
				if (!status) throw new TypeError('private');
				return Response.json({}, { status });
			});
		const error = await client('client-unsure' + i, 'secret')
			.users.update({ user_id: 1, body: { title: 'a' } })
			.catch((e) => e);
		expect(error).toMatchObject({ status: 403 });
		expect(error.message).toContain('did not say whether');
		expect(
			spy.mock.calls.filter(([, init]) => init?.method === 'PUT'),
		).toHaveLength(1);
		expect(signIns(spy)).toHaveLength(1);
	}
});
it.each([429, 503])(
	'says to try later when the sign-in answers %d',
	async (status) => {
		mock().mockImplementation(async () => new Response('private', { status }));
		const error = await client('client-busy' + status, 'secret')
			.users.list({ limit: 1 })
			.catch((e) => e);
		expect(error).toMatchObject({ status });
		expect(error.body.message).toContain('Try again later');
		expect(error.message).not.toMatch(/Check the|private/);
	},
);
it('reports a refused new sign-in as that, not as a missing scope', async () => {
	let made = 0;
	mock().mockImplementation(async (url) =>
		String(url) === TOKEN_URL && !made++
			? token('f')
			: Response.json({}, { status: 401 }),
	);
	const error = await client('client-gone', 'secret')
		.users.delete({ user_id: 1 })
		.catch((e) => e);
	expect(error).toMatchObject({ status: 401 });
	expect(error.message).toContain('Check the subdomain, the client ID');
});
it('does not send a code twice', async () => {
	const spy = mock().mockImplementation(async (url) =>
		String(url) === TOKEN_URL
			? token('d')
			: Response.json(
					{ name: 'InvalidCredentials', statusCode: 401 },
					{ status: 401 },
				),
	);
	const api = client('client-code', 'secret');
	for (const run of [
		() =>
			api.mfa.checkCode({
				user_id: 1,
				challenge_id: 'c1',
				body: { otp: '123456', device_id: 9 },
			}),
		() =>
			api.mfa.confirmEnrollment({
				user_id: 1,
				registration_id: 'r1',
				body: { otp: '123456' },
			}),
	]) {
		spy.mockClear();
		const error = await run().catch((e) => e);
		expect(error).toMatchObject({ status: 400 });
		expect(error.message).toContain('refused the code or the credential');
		expect(
			spy.mock.calls.filter(([url]) => String(url) !== TOKEN_URL),
		).toHaveLength(1);
	}
});
it('does not sign in again when the credential lacks a scope', async () => {
	const spy = mock().mockImplementation(async (url) =>
		String(url) === TOKEN_URL
			? token('b')
			: Response.json(
					{
						status: {
							error: true,
							code: 401,
							type: 'Unauthorized',
							message: 'Insufficient Permission',
						},
					},
					{ status: 401 },
				),
	);
	const error = await client('client-scope', 'secret')
		.users.delete({ user_id: 1 })
		.catch((e) => e);
	expect(error).toMatchObject({ status: 403 });
	expect(error.message).toContain(
		'its scope does not allow this. It takes Manage',
	);
	expect(signIns(spy)).toHaveLength(1);
});
it('names what is missing or malformed before a request, without repeating it', async () => {
	const spy = mock();
	await expect(
		client('client').users.list({ email: '*@example.com', limit: 20 }),
	).rejects.toThrow('api_key');
	await expect(
		client(undefined, 'secret').users.list({
			email: '*@example.com',
			limit: 20,
		}),
	).rejects.toThrow('client_id');
	const error = await client('client', 'bad\nsecret')
		.users.list({ email: '*@example.com', limit: 20 })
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
			await createIntegrationAndAccount(db.db, 'onelogin', 'default');
			const app = createCorsair({
				plugins: [
					onelogin({
						key: 'option',
						clientId: 'for-' + saved,
						subdomain: 'acme',
					}),
				],
				database: db.db,
				kek: randomBytes(32).toString('base64'),
			});
			await app.keys.onelogin.issue_new_dek();
			const { keys, api } = app.onelogin;
			await keys.issue_new_dek();
			await api.users.list({ email: '*@example.com', limit: 20 });
			expect(form(signIns(spy)[0]!)).toMatchObject({
				client_id: 'for-' + saved,
				client_secret: 'option',
			});
			spy.mockClear();
			if (saved === 'api_key') await keys.set_api_key('stored');
			else await keys.set_client_id('stored');
			await expect(
				api.users.list({ email: '*@example.com', limit: 20 }),
			).rejects.toThrow(saved === 'api_key' ? 'subdomain' : 'api_key');
			expect(spy).not.toHaveBeenCalled();
			await keys.set_api_key('stored');
			await keys.set_client_id('stored-' + saved);
			await expect(
				api.users.list({ email: '*@example.com', limit: 20 }),
			).rejects.toThrow('subdomain');
			await keys.set_subdomain('acme');
			await api.users.list({ email: '*@example.com', limit: 20 });
			expect(form(signIns(spy)[0]!)).toMatchObject({
				client_id: 'stored-' + saved,
				client_secret: 'stored',
			});
		} finally {
			db.cleanup();
		}
	},
);
