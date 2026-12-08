import { createSmartleadOperation } from './endpoints';
import type { SmartleadContext } from './index';

const key = process.env.SMARTLEAD_API_KEY;
if (!key)
	process.stderr.write(
		'Skipping Smartlead live test. Set SMARTLEAD_API_KEY.\n',
	);

(key ? it : it.skip)('reads Smartlead account and plan details', async () => {
	const result = await createSmartleadOperation('account.get')(
		{
			key,
			options: {},
			$getAccountId: async () => 'live-test',
		} as SmartleadContext,
		{},
	);
	expect(result.success).toBe(true);
});
