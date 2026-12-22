import { createCorsair } from 'corsair';
import type { ZohoSheetRegion } from './index';
import { zohosheet } from './index';

const key = process.env.ZOHO_SHEET_ACCESS_TOKEN;
if (!key)
	process.stderr.write(
		'api.test.ts: Skipping Zoho Sheet live tests. Set ZOHO_SHEET_ACCESS_TOKEN.\n',
	);

(key ? describe : describe.skip)('Zoho Sheet live API', () => {
	test('lists workbooks', async () => {
		const sdk = createCorsair({
			plugins: [
				zohosheet({
					key,
					region: process.env.ZOHO_SHEET_REGION as ZohoSheetRegion | undefined,
				}),
			],
		});
		await expect(
			sdk.zohosheet.api.workbooks.list({ count: 1 }),
		).resolves.toMatchObject({ status: 'success' });
	});
});
