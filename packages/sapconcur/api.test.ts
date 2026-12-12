import { createCorsair } from 'corsair/core';
import { sapconcur } from './index';

const key = process.env.SAPCONCUR_ACCESS_TOKEN;
const reportId = process.env.SAPCONCUR_REPORT_ID;
const userID = process.env.SAPCONCUR_USER_ID;

if (!key || !reportId || !userID)
	process.stderr.write(
		'Skipping SAP Concur live tests. Set SAPCONCUR_ACCESS_TOKEN, SAPCONCUR_REPORT_ID and SAPCONCUR_USER_ID to enable them.\n',
	);

(key && reportId && userID ? describe : describe.skip)(
	'SAP Concur live API',
	() => {
		it('returns documented data', async () => {
			const corsair = createCorsair({
				plugins: [
					sapconcur({ key, geolocation: process.env.SAPCONCUR_GEOLOCATION }),
				],
			});
			if (!reportId || !userID)
				throw new Error('Set SAPCONCUR_REPORT_ID and SAPCONCUR_USER_ID');
			const result = await corsair.sapconcur.api.reports.get({
				userID,
				contextType: 'TRAVELER',
				reportId,
			});
			expect('reportId' in result && result.reportId).toBeTruthy();
		});
	},
);
