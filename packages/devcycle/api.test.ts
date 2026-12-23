import type { DevCycleContext } from './index';
import { createDevCycleOperation } from './index';

const clientId = process.env.DEVCYCLE_CLIENT_ID;
const clientSecret = process.env.DEVCYCLE_CLIENT_SECRET;

if (!clientId || !clientSecret) {
	process.stderr.write(
		'Skipping DevCycle live test. Set DEVCYCLE_CLIENT_ID and DEVCYCLE_CLIENT_SECRET.\n',
	);
}

(clientId && clientSecret ? describe : describe.skip)(
	'DevCycle live API',
	() => {
		it('lists the projects the API credentials can view', async () => {
			const result = await createDevCycleOperation('projects.list')(
				{
					key: `${clientId}:${clientSecret}`,
					options: {},
					$getAccountId: async () => 'test-account',
				} as DevCycleContext,
				{},
			);
			expect(result).toBeInstanceOf(Array);
		});
	},
);
