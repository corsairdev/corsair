import { buzzsprout } from './index';

const plugin = buzzsprout({ key: 'fallback' });
const ctx = { tenantId: 'default', hasExplicitAccount: false };
const build = (args: object) => plugin.keyBuilder!(args as never, 'endpoint');
it('reads the stored token before considering options', async () => {
	expect(
		await build({ ...ctx, keys: { get_api_key: async () => 'stored' } }),
	).toBe('Token token=stored');
	expect(await build(ctx)).toBe('Token token=fallback');
	for (const invalid of [
		{},
		{ ...ctx, tenantId: 'other' },
		{ ...ctx, hasExplicitAccount: true },
		{ ...ctx, keys: { get_api_key: async () => 'bad\nkey' } },
	])
		await expect(build(invalid)).rejects.toThrow();
});
