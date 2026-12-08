import { createHeyReachOperation } from './endpoints';
import type { HeyReachContext } from './index';

const key = process.env.HEYREACH_API_KEY;
if (!key)
	process.stderr.write('Skipping HeyReach live test. Set HEYREACH_API_KEY.\n');

(key ? it : it.skip)(
	'authenticates with the documented read-only key check',
	async () => {
		const result = await createHeyReachOperation('account.checkKey')(
			{
				key,
				options: {},
				$getAccountId: async () => 'live-test',
			} as HeyReachContext,
			{},
		);
		expect(result).toEqual({ success: true });
	},
);
