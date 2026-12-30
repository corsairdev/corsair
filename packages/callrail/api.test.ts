import { createCallRailOperation } from './endpoints';
import type { CallRailContext } from './index';

const key = process.env.CALLRAIL_API_KEY;
if (!key)
	process.stderr.write('Skipping CallRail live test. Set CALLRAIL_API_KEY.\n');

(key ? it : it.skip)(
	'reads accounts available to the CallRail API key',
	async () => {
		const result = await createCallRailOperation('accounts.list')(
			{
				key,
				options: {},
				$getAccountId: async () => 'live-test',
			} as CallRailContext,
			{},
		);
		expect(Array.isArray(result.accounts)).toBe(true);
	},
);
