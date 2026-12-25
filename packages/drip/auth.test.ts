import { createCorsair } from 'corsair/core';
import { drip } from './index';

it('uses the saved private token and isolates option credentials', async () => {
	const app = drip({ key: 'token' });
	// The test supplies only the credential and callbacks this handler reads from the bound context.
	const resolve = (v: object) => app.keyBuilder!(v as never, 'endpoint');
	const ctx = {
		authType: 'api_key',
		tenantId: 'default',
		hasExplicitAccount: false,
	};
	expect(await resolve(ctx)).toBe(
		'Basic ' + Buffer.from('token:').toString('base64'),
	);
	expect(
		await resolve({ ...ctx, keys: { get_api_key: async () => 'saved' } }),
	).toBe('Basic ' + Buffer.from('saved:').toString('base64'));
	for (const c of [
		{ ...ctx, tenantId: 'other' },
		{ ...ctx, hasExplicitAccount: true },
		{ tenantId: 'default' },
	])
		await expect(resolve(c)).rejects.toThrow('auth-missing');
});
it('declares Drip metadata for public sign-in', () => {
	expect(drip().oauthConfig).toMatchObject({
		pkce: true,
		scopes: ['public', 'write'],
		tokenUrl: 'https://www.getdrip.com/oauth/token',
		tokenAuthMethod: 'body',
	});
	expect(Object.keys(drip().authConfig!)).toEqual([
		'api_key',
		'oauth_2',
		'managed',
	]);
});
it('allows an option token without a database while refusing unsupported stored auth', async () => {
	const app = drip({ key: 'token' });
	const client = createCorsair({ plugins: [app] });
	const spy = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json({ accounts: [] }));
	try {
		await expect(client.drip.api.accounts.list({})).resolves.toMatchObject({
			accounts: [],
		});
		expect(
			new Headers(spy.mock.calls[0]![1]?.headers).get('Authorization'),
		).toBe('Basic ' + Buffer.from('token:').toString('base64'));
		await expect(
			app.keyBuilder!(
				{
					tenantId: 'default',
					hasExplicitAccount: false,
					authType: 'oauth_2',
					// This fixture exercises the runtime schema directly, bypassing the bound client’s input type.
				} as never,
				'endpoint',
			),
		).rejects.toThrow('auth-missing');
	} finally {
		spy.mockRestore();
	}
});
