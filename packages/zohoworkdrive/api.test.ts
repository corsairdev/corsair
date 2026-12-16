import { createCorsair } from 'corsair';
import type { ZohoWorkDriveRegion } from './index';
import { zohoworkdrive } from './index';

const key = process.env.ZOHO_WORKDRIVE_ACCESS_TOKEN;
const zuid = process.env.ZOHO_WORKDRIVE_USER_ID;
if (!key || !zuid)
	process.stderr.write(
		'api.test.ts: Skipping Zoho WorkDrive live tests. Set ZOHO_WORKDRIVE_ACCESS_TOKEN and ZOHO_WORKDRIVE_USER_ID.\n',
	);

(key && zuid ? describe : describe.skip)('Zoho WorkDrive live API', () => {
	test('lists teams available to the connected account', async () => {
		const sdk = createCorsair({
			plugins: [
				zohoworkdrive({
					key,
					region: process.env.ZOHO_WORKDRIVE_REGION as
						| ZohoWorkDriveRegion
						| undefined,
				}),
			],
		});
		await expect(
			sdk.zohoworkdrive.api.teams.list({ zuid: zuid ?? '' }),
		).resolves.toHaveProperty('data');
	});
});
