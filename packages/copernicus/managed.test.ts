import { randomBytes } from 'node:crypto';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { copernicus } from './index';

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
	await createIntegrationAndAccount(db.db, 'copernicus', 'default');
	const client = createCorsair({
		// These belong to whoever set up the plugin: a managed call must not use them.
		plugins: [
			copernicus({
				authType: 'managed',
				clientId: 'sh-owner',
				key: 'owner-secret',
			}),
		],
		database: db.db,
		kek: randomBytes(32).toString('base64'),
		hub,
	});
	await client.keys.copernicus.issue_new_dek();
	return client;
}

/** An account whose sign-in finished. Its token still looks fresh. */
async function signIn() {
	const client = await setUp();
	const { keys } = client.copernicus;
	await keys.issue_new_dek();
	await keys.set_access_token('previous');
	await keys.set_refresh_token('original');
	await keys.set_expires_at(String(Math.floor(Date.now() / 1000) + 600));
	return client;
}

type Refusal = { status: number; body: object };

/** Hub renews the token once. Copernicus accepts only the renewed one. */
function serve(answer: object, refusal: Refusal = { status: 401, body: {} }) {
	const seen: string[] = [];
	jest
		.spyOn(globalThis, 'fetch')
		.mockImplementation(async (address, init = {}) => {
			const url = String(address);
			if (url === 'https://hub.test/oauth/refresh') {
				expect(JSON.parse(String(init.body))).toMatchObject({
					plugin: 'copernicus',
					tenantId: 'default',
					refresh_token: 'original',
				});
				seen.push('renewed by Hub');
				return Response.json({
					access_token: 'next',
					refresh_token: 'rotated',
					expires_in: 600,
				});
			}
			if (url.startsWith('https://hub.test/')) return Response.json({});
			const sent = new Headers(init.headers).get('Authorization');
			seen.push(
				`${init.method} ${new URL(url).hostname.split('.')[0]} ${sent}`,
			);
			return !sent || sent.endsWith('next')
				? Response.json(answer)
				: Response.json(refusal.body, { status: refusal.status });
		});
	return seen;
}

const search = {
	collections: ['sentinel-2-l2a'],
	bbox: [12.45, 41.86, 12.53, 41.92],
	limit: 1,
};

describe('managed sign-in', () => {
	it("sends the person's own token, and renews it through Hub once when openEO refuses it", async () => {
		const client = await signIn();
		const seen = serve(
			{ user_id: 'ada' },
			{ status: 403, body: { code: 'TokenInvalid', message: 'Expired' } },
		);
		const account = await client.copernicus.api.openeo.getAccount({});
		expect(account.user_id).toBe('ada');
		expect(seen).toEqual([
			'GET openeo Bearer oidc/CDSE/previous',
			'renewed by Hub',
			'GET openeo Bearer oidc/CDSE/next',
		]);
		expect(await client.copernicus.keys.get_refresh_token()).toBe('rotated');
	});

	it('repeats a write once when the token was refused before it ran', async () => {
		const client = await signIn();
		const seen = serve({});
		await client.copernicus.api.subscriptions.cancel({
			subscriptionId: '3f2b8c1e-0a4d-4c55-9d5e-1b6f7a8c9d0e',
		});
		expect(seen).toEqual([
			'DELETE catalogue Bearer previous',
			'renewed by Hub',
			'DELETE catalogue Bearer next',
		]);
	});

	it('gives up when the renewed token is refused too', async () => {
		const client = await signIn();
		const seen = serve({});
		jest.mocked(globalThis.fetch).mockImplementation(async (address) => {
			const url = String(address);
			if (url === 'https://hub.test/oauth/refresh') {
				seen.push('renewed by Hub');
				return Response.json({ access_token: 'next', expires_in: 600 });
			}
			if (url.startsWith('https://hub.test/')) return Response.json({});
			seen.push('refused');
			return Response.json({}, { status: 401 });
		});
		await expect(
			client.copernicus.api.openeo.getAccount({}),
		).rejects.toMatchObject({ status: 401 });
		expect(seen).toEqual(['refused', 'renewed by Hub', 'refused']);
	});

	it('searches without a sign-in, and asks for one only when an operation needs it', async () => {
		const client = await setUp();
		const seen = serve({ type: 'FeatureCollection', features: [] });
		// Without and with an encryption key on the account.
		for (const prepare of [
			async () => {},
			() => client.copernicus.keys.issue_new_dek(),
		]) {
			await prepare();
			seen.length = 0;
			await client.copernicus.api.catalog.search(search);
			expect(seen).toEqual(['POST stac null']);
			await expect(
				client.copernicus.api.openeo.getAccount({}),
			).rejects.toMatchObject({
				name: 'AuthMissingError',
				authType: 'managed',
			});
			expect(seen).toHaveLength(1);
		}
	});

	it("never uses the owner's client or a saved one", async () => {
		const plugin = copernicus({
			authType: 'managed',
			clientId: 'sh-owner',
			key: 'owner-secret',
		});
		const keys = {
			get_client_id: async () => 'sh-saved',
			get_api_key: async () => 'saved-secret',
		};
		// The test supplies only the fields the key builder reads.
		for (const ctx of [
			{ tenantId: 'default', hub },
			{ tenantId: 'default', hub, authType: 'managed' },
			{ tenantId: 'default', hub, authType: 'api_key', keys },
		])
			expect(await plugin.keyBuilder!(ctx as never, 'endpoint')).toBe(
				'{"signIn":"missing"}',
			);
	});
});
