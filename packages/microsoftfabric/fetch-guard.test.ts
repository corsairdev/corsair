import { createMicrosoftFabricOperation } from './endpoints';
import type { MicrosoftFabricContext } from './index';

// Y43: jest-setup.ts makes every fetch a test did not mock throw, so a call that slips
// past a mocked response fails here instead of reaching Fabric.
it('fails closed on a fetch the test did not mock', async () => {
	const ctx = {
		key: 'not-a-real-token',
		tenantId: 'default',
		options: {},
		keys: {},
	} as unknown as MicrosoftFabricContext;
	await expect(
		createMicrosoftFabricOperation('workspaces.list')(ctx, {} as never),
	).rejects.toThrow('unmocked fetch in a Fabric test');
});
