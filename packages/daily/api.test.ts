import { createDailyOperation } from './endpoints';
import type { DailyContext } from './index';

const key = process.env.DAILY_API_KEY;
if (!key)
	process.stderr.write('Skipping Daily live test. Set DAILY_API_KEY.\n');
(key ? it : it.skip)('reads Daily domain configuration', async () => {
	const result = await createDailyOperation('domain.get')(
		{
			key,
			options: {},
			$getAccountId: async () => 'live-test',
		} as DailyContext,
		{},
	);
	expect(result).toBeDefined();
});
