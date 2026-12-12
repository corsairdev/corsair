import { createCartaOperation } from './endpoints';
import type { CartaContext } from './index';

// Y43: jest-setup.ts makes every fetch a test did not mock throw, so a call that slips
// past a mocked response fails here instead of reaching Carta.
it('fails closed on a fetch the test did not mock', async () => {
	const ctx = {
		key: 'not-a-real-token',
		tenantId: 'default',
		options: {},
		keys: {},
	} as unknown as CartaContext;
	await expect(
		createCartaOperation('corporations.listCorporations')(ctx, {}),
	).rejects.toThrow('unmocked fetch in a Carta test');
});
