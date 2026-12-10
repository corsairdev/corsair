import { createDataverseOperation } from './endpoints';
import type { MicrosoftDataverseContext } from './index';

// Y43: jest-setup.ts makes every fetch a test did not mock throw, so a call that slips
// past a mocked response fails here instead of reaching Dataverse.
it('fails closed on a fetch the test did not mock', async () => {
	const ctx = {
		key: 'not-a-real-token',
		tenantId: 'default',
		options: { environmentUrl: 'https://contoso.crm.dynamics.com' },
		keys: {},
	} as unknown as MicrosoftDataverseContext;
	await expect(
		createDataverseOperation('users.getCurrent')(ctx, {} as never),
	).rejects.toThrow('unmocked fetch in a Dataverse test');
});
