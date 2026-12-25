import { createHash, randomBytes } from 'node:crypto';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { accessToken } from './auth';
import { guesty } from './index';

const TOKEN = 'https://open-api.guesty.com/oauth2/token';
let issued = 0;
// Guesty's token route and one read, as its authentication page shows them.
const mock = (refused: string[] = []) =>
	jest.spyOn(globalThis, 'fetch').mockImplementation(async (url, init) => {
		if (String(url) === TOKEN)
			return Response.json({
				token_type: 'Bearer',
				expires_in: 86400,
				access_token: 'token-' + ++issued,
				scope: 'open-api',
			});
		const token = new Headers(init?.headers).get('Authorization') ?? '';
		return refused.includes(token.replace('Bearer ', ''))
			? Response.json({ message: 'Not Authorized' }, { status: 401 })
			: Response.json({ _id: '1', name: 'Acme Stays' });
	});
const tokenCalls = (spy: ReturnType<typeof mock>) =>
	spy.mock.calls.filter(([url]) => String(url) === TOKEN);
const used = (spy: ReturnType<typeof mock>) =>
	new Headers(spy.mock.calls.at(-1)![1]?.headers).get('Authorization');

async function account(options: Parameters<typeof guesty>[0] = {}) {
	const db = createTestDatabase();
	await createIntegrationAndAccount(db.db, 'guesty', 'default');
	const kek = randomBytes(32).toString('base64');
	const app = createCorsair({
		plugins: [guesty(options)],
		database: db.db,
		kek,
	});
	await app.keys.guesty.issue_new_dek();
	await app.guesty.keys.issue_new_dek();
	return { app, cleanup: db.cleanup };
}

it('makes one token, keeps it with the account and shares it', async () => {
	const spy = mock();
	const { app, cleanup } = await account();
	try {
		await app.guesty.keys.set_api_key('secret-a');
		await app.guesty.keys.set_client_id('client-a');
		await Promise.all([
			app.guesty.api.account.get({}),
			app.guesty.api.account.get({}),
		]);
		expect(tokenCalls(spy)).toHaveLength(1);
		const [, init] = tokenCalls(spy)[0]!;
		expect(init?.method).toBe('POST');
		expect(Object.fromEntries(new URLSearchParams(String(init?.body)))).toEqual(
			{
				grant_type: 'client_credentials',
				scope: 'open-api',
				client_id: 'client-a',
				client_secret: 'secret-a',
			},
		);
		const saved = JSON.parse((await app.guesty.keys.get_refresh_token())!);
		expect(used(spy)).toBe('Bearer ' + saved.token);
		expect(saved.until - saved.since).toBe(86_400_000);
	} finally {
		cleanup();
	}
});
it('uses a token that another process saved', async () => {
	const spy = mock();
	const { app, cleanup } = await account();
	try {
		await app.guesty.keys.set_api_key('secret-b');
		await app.guesty.keys.set_client_id('client-b');
		await app.guesty.api.account.get({});
		const saved = await app.guesty.keys.get_refresh_token();
		// A second copy of the module has nothing in memory, like a new process.
		let other: typeof import('./auth') | undefined;
		jest.isolateModules(() => {
			other = require('./auth');
		});
		const key = JSON.stringify({
			clientId: 'client-b',
			clientSecret: 'secret-b',
			saved,
		});
		expect(await other!.accessToken({ key })).toBe(JSON.parse(saved!).token);
		expect(tokenCalls(spy)).toHaveLength(1);
	} finally {
		cleanup();
	}
});
it('reads the ID and the secret from the options one by one', async () => {
	const spy = mock();
	const { app, cleanup } = await account({
		key: 'option',
		clientId: 'client-c',
	});
	try {
		await app.guesty.keys.set_api_key('secret-c');
		await app.guesty.api.account.get({});
		const body = new URLSearchParams(String(tokenCalls(spy)[0]![1]?.body));
		expect(body.get('client_id')).toBe('client-c');
		expect(body.get('client_secret')).toBe('secret-c');
	} finally {
		cleanup();
	}
});
it('replaces an old token once when Guesty refuses it', async () => {
	const clock = jest.spyOn(Date, 'now');
	const start = 1_800_000_000_000;
	clock.mockReturnValue(start);
	const key = JSON.stringify({
		clientId: 'client-d',
		clientSecret: 'secret-d',
	});
	const spy = mock();
	const first = await accessToken({ key });
	// Two minutes old: a new one would be refused as well, so none is made.
	clock.mockReturnValue(start + 120_000);
	expect(await accessToken({ key }, first)).toBeUndefined();
	expect(tokenCalls(spy)).toHaveLength(1);
	clock.mockReturnValue(start + 7_200_000);
	const second = await accessToken({ key }, first);
	expect(second).not.toBe(first);
	expect(tokenCalls(spy)).toHaveLength(2);
	// It ends a day later, and is replaced before that.
	clock.mockReturnValue(start + 7_200_000 + 86_400_000 - 60_000);
	expect(await accessToken({ key })).not.toBe(second);
});
it('sends a refused call once more with the new token', async () => {
	const clock = jest.spyOn(Date, 'now');
	const start = 1_800_000_000_000;
	clock.mockReturnValue(start);
	const spy = mock();
	const app = createCorsair({
		plugins: [guesty({ key: 'secret-e', clientId: 'client-e' })],
	});
	await app.guesty.api.account.get({});
	const old = used(spy)!.replace('Bearer ', '');
	clock.mockReturnValue(start + 7_200_000);
	spy.mockRestore();
	const next = mock([old]);
	expect(await app.guesty.api.account.get({})).toMatchObject({ _id: '1' });
	expect(used(next)).not.toBe('Bearer ' + old);
	expect(tokenCalls(next)).toHaveLength(1);
});
it('saves a token again after the first save failed', async () => {
	const spy = mock();
	const save = jest
		// The setter's own result type is unknown, so the mock's is too.
		.fn(async (_: string) => undefined as unknown)
		.mockRejectedValueOnce(new Error('down'));
	const key = JSON.stringify({
		clientId: 'client-f',
		clientSecret: 'secret-f',
	});
	const ctx = { key, keys: { set_refresh_token: save } };
	const token = await accessToken(ctx);
	expect(await accessToken(ctx)).toBe(token);
	expect(save).toHaveBeenCalledTimes(2);
	expect(JSON.parse(save.mock.calls[1]![0]).token).toBe(token);
	// Once it is saved, it is left alone.
	const saved = save.mock.calls[1]![0];
	const next = { ...ctx, key: JSON.stringify({ ...JSON.parse(key), saved }) };
	expect(await accessToken(next)).toBe(token);
	expect(save).toHaveBeenCalledTimes(2);
	expect(tokenCalls(spy)).toHaveLength(1);
});
it.each([
	[400, { error: 'invalid_client' }, 401, 'Check the client ID'],
	[401, { error: 'access_denied' }, 401, 'Check the client ID'],
	[429, {}, 429, 'five tokens in 24 hours'],
	[503, {}, 503, 'Try again later'],
])('reports a sign-in answer of %i', async (status, body, seen, text) => {
	jest
		.spyOn(globalThis, 'fetch')
		.mockImplementation(async () =>
			Response.json(body, { status, headers: { 'ratelimit-reset': '74699' } }),
		);
	const app = createCorsair({
		plugins: [guesty({ key: 'secret-' + status, clientId: 'private-id' })],
	});
	const error = await app.guesty.api.account.get({}).catch((e) => e);
	expect(error).toMatchObject({ status: seen, retryAfter: 74_699_000 });
	expect(error.message).toContain(text);
	expect(error.message).not.toMatch(/secret-|private-id/);
});
it.each<{ key?: string; clientId?: string }>([
	{},
	{ key: 'secret' },
	{ clientId: 'client' },
	{ key: 'bad key', clientId: 'client' },
	{ key: 'secret', clientId: 'bad\nid' },
])('refuses %j before a request', async (options) => {
	const spy = mock();
	const app = createCorsair({ plugins: [guesty(options)] });
	await expect(app.guesty.api.account.get({})).rejects.toThrow('auth-missing');
	expect(spy).not.toHaveBeenCalled();
});
it('takes a 401 about the dates for a refused booking, not a bad token', async () => {
	const clock = jest.spyOn(Date, 'now');
	const start = 1_800_000_000_000;
	clock.mockReturnValue(start);
	const app = createCorsair({
		plugins: [guesty({ key: 'secret-g', clientId: 'client-g' })],
	});
	mock();
	await app.guesty.api.account.get({});
	// Old enough that a refused token would be replaced.
	clock.mockReturnValue(start + 7_200_000);
	const spy = jest
		.spyOn(globalThis, 'fetch')
		.mockImplementation(async () =>
			Response.json({ message: 'Dates are not available' }, { status: 401 }),
		);
	spy.mockClear();
	const error = await app.guesty.api.reservations
		.updateDates({
			reservationId: '1',
			body: { checkInDateLocalized: '2027-03-01' },
		})
		.catch((e) => e);
	expect(error).toMatchObject({ status: 422 });
	expect(error.message).toContain(
		'the dates are taken or outside the stay rules',
	);
	expect(spy).toHaveBeenCalledTimes(1);
	// Any other route reports the 401, and makes no new token for it either.
	expect(await app.guesty.api.account.get({}).catch((e) => e)).toMatchObject({
		status: 401,
	});
	expect(tokenCalls(spy)).toHaveLength(0);
});
it('makes one token when several processes start together', async () => {
	const spy = mock();
	const key = JSON.stringify({
		clientId: 'client-h',
		clientSecret: 'secret-h',
	});
	let field: string | null = null;
	const keys = {
		get_refresh_token: async () => field,
		set_refresh_token: async (value: string) => {
			field = value;
		},
	};
	// A copy of the module has nothing in memory, like a process of its own.
	const processes = Array.from({ length: 6 }, () => {
		let copy: typeof import('./auth') | undefined;
		jest.isolateModules(() => {
			copy = require('./auth');
		});
		return copy!;
	});
	const tokens = await Promise.all(
		processes.map((p) => p.accessToken({ key, keys })),
	);
	expect(new Set(tokens).size).toBe(1);
	expect(tokenCalls(spy)).toHaveLength(1);
});
it('lets the next one try after a failed sign-in, and after a process that died', async () => {
	const app = createHash('sha256')
		.update(JSON.stringify(['client-i', 'secret-i']))
		.digest('hex');
	const key = JSON.stringify({
		clientId: 'client-i',
		clientSecret: 'secret-i',
	});
	// Left behind a minute ago by a process that never came back.
	let field = JSON.stringify({ app, claim: 'gone', at: Date.now() - 60_000 });
	const keys = {
		get_refresh_token: async () => field,
		set_refresh_token: async (value: string) => {
			field = value;
		},
	};
	jest
		.spyOn(globalThis, 'fetch')
		.mockImplementationOnce(async () => Response.json({}, { status: 503 }));
	await expect(accessToken({ key, keys })).rejects.toMatchObject({
		status: 503,
	});
	expect(field).toBe('{}');
	jest.restoreAllMocks();
	mock();
	const token = await accessToken({ key, keys });
	expect(JSON.parse(field)).toMatchObject({ app, token });
});
