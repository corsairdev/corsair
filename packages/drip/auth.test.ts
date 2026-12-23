import { drip } from './index';

it('uses the saved private token and isolates option credentials', async () => {
	const app = drip({ key: 'token' });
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
it('does not advertise a sign-in at the missing authorize endpoint', () => {
	expect(drip().oauthConfig).toBeUndefined();
	expect(Object.keys(drip().authConfig!)).toEqual(['api_key']);
});
