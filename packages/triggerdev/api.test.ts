import { createTriggerDevOperation } from './endpoints';
import type { TriggerDevContext } from './index';

const key = process.env.TRIGGERDEV_API_KEY;
if (!key)
	process.stderr.write(
		'Skipping Trigger.dev live test. Set TRIGGERDEV_API_KEY.\n',
	);
(key ? it : it.skip)('lists runs in the environment', async () => {
	const value = await createTriggerDevOperation('runs.list')(
		{
			key,
			options: {},
			$getAccountId: async () => 'live-test',
		} as TriggerDevContext,
		{},
	);
	expect(value).toBeDefined();
});
