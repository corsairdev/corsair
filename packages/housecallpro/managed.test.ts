import { randomBytes } from 'node:crypto';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { housecallpro } from './index';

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
	await createIntegrationAndAccount(db.db, 'housecallpro', 'default');
	const client = createCorsair({
		// The key belongs to whoever set up the plugin: a managed call must not send it.
		plugins: [housecallpro({ authType: 'managed', key: 'owner-key' })],
		database: db.db,
		kek: randomBytes(32).toString('base64'),
		hub,
	});
	await client.keys.housecallpro.issue_new_dek();
	return client;
}

/** An account whose sign-in finished. Its token still looks fresh. */
async function signIn() {
	const client = await setUp();
	const { keys } = client.housecallpro;
	await keys.issue_new_dek();
	await keys.set_access_token('previous');
	await keys.set_refresh_token('original');
	await keys.set_expires_at(String(Math.floor(Date.now() / 1000) + 3600));
	return client;
}

/** Hub renews the token once. The API accepts only the renewed one. */
function serve(
	answer: { status: number; body: object },
	// unknown: the report is only compared.
	onReport: (report: unknown) => void = () => {},
) {
	const seen: string[] = [];
	jest.spyOn(globalThis, 'fetch').mockImplementation(async (url, init) => {
		if (String(url) === 'https://hub.test/oauth/refresh') {
			expect(JSON.parse(String(init?.body))).toMatchObject({
				plugin: 'housecallpro',
				tenantId: 'default',
				refresh_token: 'original',
			});
			seen.push('renewed by Hub');
			return Response.json({
				access_token: 'next',
				refresh_token: 'rotated',
				expires_in: 2592000,
			});
		}
		if (String(url) === 'https://hub.test/connections/report') {
			onReport(JSON.parse(String(init?.body)));
			return Response.json({});
		}
		if (!String(url).startsWith('https://api.housecallpro.com/'))
			throw new Error(`Unexpected request to ${url}`);
		const sent = new Headers(init?.headers).get('Authorization') ?? '';
		seen.push(`${init?.method} ${sent}`);
		return sent === 'Bearer next'
			? Response.json(answer.body, { status: answer.status })
			: Response.json({}, { status: 401 });
	});
	return seen;
}

describe('managed sign-in', () => {
	it('sends the token as Bearer, also after Hub renews it', async () => {
		const client = await signIn();
		const { promise: reported, resolve } = Promise.withResolvers<unknown>();
		const seen = serve(
			{
				status: 200,
				body: { id: 'co_1', name: 'Service', time_zone: 'America/New_York' },
			},
			resolve,
		);
		await expect(
			client.housecallpro.api.company.get({}),
		).resolves.toMatchObject({ name: 'Service' });
		expect(seen).toEqual([
			'GET Bearer previous',
			'renewed by Hub',
			'GET Bearer next',
		]);
		expect(await client.housecallpro.keys.get_refresh_token()).toBe('rotated');
		// Core reports the working connection to Hub in the background. Let that
		// finish before the mock is taken away.
		expect(await reported).toMatchObject({
			plugin: 'housecallpro',
			tenantId: 'default',
			authType: 'managed',
			connected: true,
		});
	});

	it('sends a change refused with a 401 once more, with the renewed token', async () => {
		const client = await signIn();
		const seen = serve({
			status: 201,
			body: { id: 'tag_1', name: 'Referral' },
		});
		await client.housecallpro.api.tags.create({ body: { name: 'Referral' } });
		expect(seen).toEqual([
			'POST Bearer previous',
			'renewed by Hub',
			'POST Bearer next',
		]);
	});

	it('asks the person to connect when nobody has signed in', async () => {
		const client = await setUp();
		const seen = serve({ status: 200, body: {} });
		const missing = { name: 'AuthMissingError', authType: 'managed' };
		// Without and with an encryption key on the account.
		await expect(client.housecallpro.api.company.get({})).rejects.toMatchObject(
			missing,
		);
		await client.housecallpro.keys.issue_new_dek();
		await expect(client.housecallpro.api.company.get({})).rejects.toMatchObject(
			missing,
		);
		expect(seen).toEqual([]);
	});

	it('never uses the key option or the tokens of another sign-in type', async () => {
		const plugin = housecallpro({ authType: 'managed', key: 'owner-key' });
		const keys = {
			get_api_key: async () => 'stored-key',
			get_access_token: async () => 'own-app-token',
			get_refresh_token: async () => null,
			get_expires_at: async () => null,
		};
		for (const ctx of [
			{ tenantId: 'default', hub, hasExplicitAccount: false },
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
