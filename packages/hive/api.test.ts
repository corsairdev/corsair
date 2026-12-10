import type { HiveContext } from './index';
import { createHiveOperation } from './index';

const key = process.env.HIVE_API_KEY;
if (!key)
	process.stderr.write('Skipping the live Hive suite. Set HIVE_API_KEY.\n');

(key ? describe : describe.skip)('Hive live API', () => {
	it('lists workspaces available to the API key owner', async () => {
		const page = await createHiveOperation('workspaces.list')(
			{
				key,
				options: {},
				$getAccountId: async () => 'live-account',
			} as HiveContext,
			{ first: 1 },
		);
		expect(page?.edges).toBeDefined();
	});
});
