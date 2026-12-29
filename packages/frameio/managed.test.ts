import { randomBytes } from 'node:crypto';
import { createCorsair } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { frameio } from './index';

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
	await createIntegrationAndAccount(db.db, 'frameio', 'default');
	const client = createCorsair({
		// The key belongs to whoever set up the plugin: a managed call must not send it.
		plugins: [frameio({ authType: 'managed', key: 'owner-token' })],
		database: db.db,
		kek: randomBytes(32).toString('base64'),
		hub,
	});
	await client.keys.frameio.issue_new_dek();
	return client;
}

/** An account whose sign-in finished. Its token still looks fresh. */
async function signIn() {
	const client = await setUp();
	const { keys } = client.frameio;
	await keys.issue_new_dek();
	await keys.set_access_token('previous');
	await keys.set_refresh_token('original');
	await keys.set_expires_at(String(Math.floor(Date.now() / 1000) + 3600));
	return client;
}

/** Hub renews the token once. The API accepts only the renewed one. */
function serve(
	// unknown: each API answers a different JSON body.
	answer: unknown,
	// unknown: the report is only compared.
	onReport: (report: unknown) => void = () => {},
) {
	const seen: string[] = [];
	jest.spyOn(globalThis, 'fetch').mockImplementation(async (url, init) => {
		if (String(url) === 'https://hub.test/oauth/refresh') {
			expect(JSON.parse(String(init?.body))).toMatchObject({
				plugin: 'frameio',
				tenantId: 'default',
				refresh_token: 'original',
			});
			seen.push('renewed by Hub');
			return Response.json({
				access_token: 'next',
				refresh_token: 'rotated',
				expires_in: 3600,
			});
		}
		if (String(url) === 'https://hub.test/connections/report') {
			onReport(JSON.parse(String(init?.body)));
			return Response.json({});
		}
		if (!String(url).startsWith('https://api.frame.io/'))
			throw new Error(`Unexpected request to ${url}`);
		const sent = new Headers(init?.headers).get('Authorization') ?? '';
		seen.push(`${init?.method} ${sent}`);
		return sent === 'Bearer next'
			? Response.json(answer)
			: Response.json(
					{ errors: [{ detail: 'Invalid or missing authorization token' }] },
					{ status: 401 },
				);
	});
	return seen;
}

describe('managed sign-in', () => {
	it('sends the token Hub holds, and renews it through Hub once when a read gets a 401', async () => {
		const client = await signIn();
		const { promise: reported, resolve } = Promise.withResolvers<unknown>();
		const seen = serve(
			{ data: [], links: { next: null }, total_count: 0 },
			resolve,
		);
		await client.frameio.api.accounts.list({});
		expect(seen).toEqual([
			'GET Bearer previous',
			'renewed by Hub',
			'GET Bearer next',
		]);
		expect(await client.frameio.keys.get_refresh_token()).toBe('rotated');
		// Core reports the working connection to Hub in the background. Let that
		// finish before the mock is taken away.
		expect(await reported).toMatchObject({
			plugin: 'frameio',
			tenantId: 'default',
			authType: 'managed',
			connected: true,
		});
	});

	it('does not send a refused write again', async () => {
		const client = await signIn();
		const seen = serve({});
		await expect(
			client.frameio.api.projects.delete({
				account_id: '2d24a8ef-1b0e-4dec-82f7-f3d56d8d326c',
				project_id: 'f70e8ae5-e314-401d-86af-68810cfc954f',
			}),
		).rejects.toBeInstanceOf(ApiError);
		expect(seen).toHaveLength(1);
		expect(seen[0]).toContain('Bearer previous');
	});

	it('asks the person to connect when nobody has signed in', async () => {
		const client = await setUp();
		const seen = serve({});
		// Without and with an encryption key on the account.
		await expect(client.frameio.api.accounts.list({})).rejects.toMatchObject({
			name: 'AuthMissingError',
			authType: 'managed',
		});
		await client.frameio.keys.issue_new_dek();
		await expect(client.frameio.api.accounts.list({})).rejects.toMatchObject({
			name: 'AuthMissingError',
			authType: 'managed',
		});
		expect(seen).toEqual([]);
	});

	it('never uses the key option or the tokens of another sign-in type', async () => {
		const plugin = frameio({ authType: 'managed', key: 'owner-token' });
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
