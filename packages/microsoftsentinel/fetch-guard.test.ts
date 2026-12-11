import { createMicrosoftSentinelOperation } from './endpoints';
import type { MicrosoftSentinelContext } from './index';

// Y43: jest-setup.ts makes every fetch a test did not mock throw, so a call that slips
// past a mocked response fails here instead of reaching Azure.
it('fails closed on a fetch the test did not mock', async () => {
	const ctx = {
		key: 'not-a-real-token',
		tenantId: 'default',
		options: {},
		keys: {},
	} as unknown as MicrosoftSentinelContext;
	await expect(
		createMicrosoftSentinelOperation('incidents.list')(ctx, {
			subscriptionId: 'd0cfe6b2-9ac0-4464-9919-dccaee2e48c0',
			resourceGroupName: 'myRg',
			workspaceName: 'myWorkspace',
		}),
	).rejects.toThrow('unmocked fetch in a Sentinel test');
});
