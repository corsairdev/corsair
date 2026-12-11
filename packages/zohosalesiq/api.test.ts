import { createCorsair } from 'corsair';
import type { ZohoSalesIQRegion } from './index';
import { zohosalesiq } from './index';

const key = process.env.ZOHO_SALESIQ_ACCESS_TOKEN;
if (!key)
	process.stderr.write(
		'api.test.ts: Skipping Zoho SalesIQ live tests. Set ZOHO_SALESIQ_ACCESS_TOKEN.\n',
	);

(key ? describe : describe.skip)('Zoho SalesIQ live API', () => {
	test('lists portals available to the OAuth account', async () => {
		const sdk = createCorsair({
			plugins: [
				zohosalesiq({
					key,
					region: process.env.ZOHO_SALESIQ_REGION as
						| ZohoSalesIQRegion
						| undefined,
				}),
			],
		});
		await expect(sdk.zohosalesiq.api.portals.list({})).resolves.toMatchObject({
			object: 'list',
		});
	});
});
