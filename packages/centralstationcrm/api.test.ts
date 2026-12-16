import { createCorsair } from 'corsair/core';
import { centralstationcrm } from './index';

const key = process.env.CENTRALSTATIONCRM_API_KEY;
const accountName = process.env.CENTRALSTATIONCRM_ACCOUNT_NAME;

if (!key || !accountName)
	process.stderr.write(
		'Skipping CentralStationCRM live tests. Set CENTRALSTATIONCRM_API_KEY and CENTRALSTATIONCRM_ACCOUNT_NAME to enable them.\n',
	);

(key && accountName ? describe : describe.skip)(
	'CentralStationCRM live API',
	() => {
		it('returns documented data', async () => {
			const corsair = createCorsair({
				plugins: [centralstationcrm({ key, accountName })],
			});
			const result = await corsair.centralstationcrm.api.people.list({
				perpage: 50,
				page: 1,
			});
			expect(Array.isArray(result)).toBe(true);
		});
	},
);
