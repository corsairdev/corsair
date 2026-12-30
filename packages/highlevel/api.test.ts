import type { HighLevelContext } from './index';
import { createHighLevelOperation } from './index';

const key = process.env.HIGHLEVEL_ACCESS_TOKEN;
const locationId = process.env.HIGHLEVEL_LOCATION_ID;
if (!key || !locationId)
	process.stderr.write(
		'Skipping the live HighLevel suite. Set HIGHLEVEL_ACCESS_TOKEN and HIGHLEVEL_LOCATION_ID.\n',
	);

(key && locationId ? describe : describe.skip)('HighLevel live API', () => {
	it('reads the configured location', async () => {
		if (!locationId) throw new Error('The live location ID is unavailable');
		const result = await createHighLevelOperation('locations.get')(
			{
				key,
				options: {},
				$getAccountId: async () => 'live-account',
			} as HighLevelContext,
			{ locationId },
		);
		expect(result?.location?.id).toBe(locationId);
	});
});
