import { createBirdOperation } from './endpoints';
import type { BirdContext } from './index';

const key = process.env.BIRD_API_KEY;
if (!key) process.stderr.write('Skipping Bird live test. Set BIRD_API_KEY.\n');
(key ? it : it.skip)(
	'reads the current Bird workspace using the scoped key',
	async () => {
		const value = await createBirdOperation('workspaces.getCurrent')(
			{
				key,
				options: {},
				$getAccountId: async () => 'live-test',
			} as BirdContext,
			{},
		);
		expect(value).toBeDefined();
	},
);
