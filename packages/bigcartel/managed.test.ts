import { setupCorsair } from 'corsair';
import { createCorsair } from 'corsair/core';
import { processManagedOAuthDelivery } from 'corsair/hub';
import { createTestDatabase } from 'corsair/tests';
import { bigcartel } from './index';

it('links the shop from the grant and renews a managed grant through Hub at most once', async () => {
	const { db, cleanup } = createTestDatabase();
	const wire = jest
		.fn<ReturnType<typeof fetch>, Parameters<typeof fetch>>()
		.mockRejectedValue(new Error('Unexpected URL'));
	const mock = jest
		.spyOn(globalThis, 'fetch')
		.mockImplementation(async (url, opts) =>
			/hub\.test\/(connections\/report|.*tenant-link)/.test(String(url))
				? Response.json({ ok: true })
				: wire(url, opts),
		);
	try {
		const options = { authType: 'managed' as const, key: 'ignored' };
		const app = createCorsair({
			database: db,
			multiTenancy: true,
			kek: '0123456789abcdef0123456789abcdef',
			plugins: [bigcartel(options)],
			hub: {
				apiUrl: 'https://hub.test',
				projectApiKey: 'ck_prod_test',
				signingSecret: 'mock-secret',
			},
		});
		await setupCorsair(app, { tenantId: 'default', silent: true });
		// The vendor returns an access token. Supply a synthetic renewable Hub grant solely to exercise the SDK's retry path.
		await processManagedOAuthDelivery(app, {
			plugin: 'bigcartel',
			tenantId: 'shop',
			accessToken: 'managed-first',
			refreshToken: 'hub-grant',
			expiresIn: 3600,
			providerData: { account_id: 12345 },
		});
		const account = app.withTenant('shop').bigcartel;
		expect(await account.keys.get_shop_id()).toBe('12345');
		wire
			.mockResolvedValueOnce(Response.json({}, { status: 401 }))
			.mockResolvedValueOnce(
				Response.json({
					access_token: 'managed-second',
					refresh_token: 'rotated',
					expires_in: 3600,
				}),
			)
			.mockResolvedValueOnce(
				Response.json({
					data: {
						id: '12345',
						type: 'accounts',
						attributes: { store_name: 'Shop' },
					},
				}),
			);
		await account.api.account.get({});
		const url = 'https://api.bigcartel.com/v1/accounts/12345';
		expect(wire.mock.calls.map(([uri]) => String(uri))).toEqual([
			url,
			'https://hub.test/oauth/refresh',
			url,
		]);
		expect(
			new Headers(wire.mock.calls[0]?.[1]?.headers).get('authorization'),
		).toBe('Bearer managed-first');
		expect(
			new Headers(wire.mock.calls[2]?.[1]?.headers).get('authorization'),
		).toBe('Bearer managed-second');
		expect(await account.keys.get_refresh_token()).toBe('rotated');
	} finally {
		mock.mockRestore();
		cleanup();
	}
});
