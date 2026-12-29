import { randomBytes } from 'node:crypto';
import { AuthMissingError, createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { PushbulletAPIError, pushbullet } from './index';

const hub = {
	apiUrl: 'https://hub.test',
	projectApiKey: 'mock-project',
	signingSecret: 'mock-secret',
};

let db: ReturnType<typeof createTestDatabase>;

beforeEach(() => {
	db = createTestDatabase();
});

afterEach(() => {
	jest.restoreAllMocks();
	db.cleanup();
});

async function setUp() {
	await createIntegrationAndAccount(db.db, 'pushbullet', 'default');
	const client = createCorsair({
		// The key belongs to whoever set up the plugin: a managed call must not send it.
		plugins: [pushbullet({ authType: 'managed', key: 'owner-token' })],
		database: db.db,
		kek: randomBytes(32).toString('base64'),
		hub,
	});
	await client.keys.pushbullet.issue_new_dek();
	return client;
}

/** An account as a Pushbullet sign-in leaves it: no refresh token, no expiry. */
async function signIn() {
	const client = await setUp();
	await client.pushbullet.keys.issue_new_dek();
	await client.pushbullet.keys.set_access_token('issued');
	return client;
}

function serve(status: number) {
	const seen: string[] = [];
	jest.spyOn(globalThis, 'fetch').mockImplementation(async (url, init) => {
		// Core also asks Hub for a connect link. Only Pushbullet calls count.
		if (!String(url).startsWith('https://api.pushbullet.com/'))
			return Response.json({}, { status: 404 });
		seen.push(
			`${init?.method} ${new Headers(init?.headers).get('Access-Token')}`,
		);
		return status === 200
			? Response.json({ iden: 'ujpah72o0', email: 'elon@example.com' })
			: Response.json(
					{
						error: {
							type: 'invalid_access_token',
							message: 'Access token is missing or invalid.',
						},
					},
					{ status },
				);
	});
	return seen;
}

describe('managed sign-in', () => {
	it('sends the token Hub delivered, which has no expiry or refresh token', async () => {
		const client = await signIn();
		const seen = serve(200);
		await expect(client.pushbullet.api.users.me({})).resolves.toMatchObject({
			iden: 'ujpah72o0',
		});
		expect(seen).toEqual(['GET issued']);
	});

	it('asks the person to connect again when Pushbullet refuses a read or a write, each sent once', async () => {
		const client = await signIn();
		const seen = serve(401);
		for (const run of [
			() => client.pushbullet.api.users.me({}),
			() => client.pushbullet.api.pushes.create({ type: 'note', body: 'hi' }),
		]) {
			seen.length = 0;
			const error = await run().then(
				() => undefined,
				(reason) => reason,
			);
			expect(error).toBeInstanceOf(AuthMissingError);
			expect(error).toMatchObject({ authType: 'managed', reason: 'revoked' });
			expect(seen).toHaveLength(1);
		}
		// A 403 is about that one request, so the connection stays.
		serve(403);
		await expect(client.pushbullet.api.users.me({})).rejects.toBeInstanceOf(
			PushbulletAPIError,
		);
	});

	it('asks the person to connect when nobody has signed in', async () => {
		const client = await setUp();
		const seen = serve(200);
		// Without and with an encryption key on the account.
		await expect(client.pushbullet.api.users.me({})).rejects.toMatchObject({
			name: 'AuthMissingError',
			authType: 'managed',
		});
		await client.pushbullet.keys.issue_new_dek();
		await expect(client.pushbullet.api.users.me({})).rejects.toMatchObject({
			name: 'AuthMissingError',
			authType: 'managed',
		});
		expect(seen).toEqual([]);
	});

	it('never uses the key option or the tokens of another sign-in type', async () => {
		const plugin = pushbullet({ authType: 'managed', key: 'owner-token' });
		const keys = {
			get_api_key: async () => 'stored-key',
			get_access_token: async () => 'own-app-token',
			get_refresh_token: async () => null,
			get_expires_at: async () => null,
		};
		for (const ctx of [
			{ tenantId: 'default', hub },
			{ tenantId: 'default', hub, authType: 'managed' },
			{ tenantId: 'default', hub, authType: 'api_key', keys },
			{ tenantId: 'default', hub, authType: 'oauth_2', keys },
		]) {
			// The test supplies only the fields the key builder reads.
			await expect(
				plugin.keyBuilder!(ctx as never, 'endpoint'),
			).rejects.toMatchObject({
				name: 'AuthMissingError',
				authType: 'managed',
			});
		}
	});
});
