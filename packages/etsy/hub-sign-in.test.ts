import { createCorsair } from 'corsair/core';
import { processManagedOAuthDelivery } from 'corsair/hub';
import { createTestDatabase } from 'corsair/tests';
import { etsy } from './index';
import { resetEtsyShopLookups } from './shop-link';

// A sign-in through Corsair Hub with the person's own Etsy app: Hub keeps the
// app, so the integration holds no client id or secret and everything a call
// needs has to come with the delivery.
const appKey = '1aa2bb33c44d55eeeeee6fff:a1b2c3d4e5';
const accessToken = '88001234.tokentail';

const originalFetch = global.fetch;
let testDb: ReturnType<typeof createTestDatabase>;
let etsyCalls: { path: string; headers: Headers }[];

beforeEach(() => {
	testDb = createTestDatabase();
	etsyCalls = [];
	global.fetch = jest.fn(async (input, init) => {
		const url = new URL(String(input));
		// Hub's own endpoints (status reports) aren't under test.
		if (url.hostname !== 'api.etsy.com') return Response.json({ ok: true });
		etsyCalls.push({ path: url.pathname, headers: new Headers(init?.headers) });
		return url.pathname.endsWith('/users/me')
			? Response.json({ user_id: 88001234, shop_id: 12345678 })
			: Response.json({ count: 0, results: [] });
	});
});

afterEach(() => {
	global.fetch = originalFetch;
	resetEtsyShopLookups();
	testDb.cleanup();
});

function hubCorsair() {
	return createCorsair({
		plugins: [etsy()],
		database: testDb.db,
		kek: '0123456789abcdef0123456789abcdef',
		hub: {
			apiUrl: 'http://127.0.0.1:1',
			projectApiKey: 'ck_prod_test',
			signingSecret: 'test-signing-secret',
		},
	});
}

async function signIn(
	providerData: Record<string, unknown>,
	corsair = hubCorsair(),
) {
	await processManagedOAuthDelivery(corsair, {
		plugin: 'etsy',
		tenantId: 'default',
		accessToken,
		refreshToken: '88001234.refreshtail',
		expiresIn: 3600,
		authType: 'oauth_2',
		providerData,
	});
	return corsair;
}

it("calls Etsy with the app key Hub delivered, and links the account's shop", async () => {
	const corsair = await signIn({ oauth_app_key: appKey });
	await corsair.etsy.api.listings.listByShop({ shop_id: 12345678 });

	expect(etsyCalls.map((call) => call.path)).toEqual([
		'/v3/application/users/me',
		'/v3/application/shops/12345678/listings',
	]);
	for (const { headers } of etsyCalls) {
		expect(headers.get('x-api-key')).toBe(appKey);
		expect(headers.get('authorization')).toBe(`Bearer ${accessToken}`);
	}
	await expect(corsair.etsy.keys.get_shop_id()).resolves.toBe('12345678');
});

it('asks for a new sign-in when the account was connected before Hub sent the key', async () => {
	const corsair = await signIn({});
	await expect(
		corsair.etsy.api.listings.listByShop({ shop_id: 12345678 }),
	).rejects.toThrow(/auth-missing:etsy/);
	expect(etsyCalls).toHaveLength(0);

	// Signing in again as the same person brings the key, and the shop is linked
	// on the very next call.
	await signIn({ oauth_app_key: appKey }, corsair);
	await corsair.etsy.api.listings.listByShop({ shop_id: 12345678 });
	await expect(corsair.etsy.keys.get_shop_id()).resolves.toBe('12345678');
});
