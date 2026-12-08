import { createCorsair } from 'corsair';
import type { ZohoExpenseRegion } from './index';
import { zohoexpense } from './index';

const key = process.env.ZOHO_EXPENSE_ACCESS_TOKEN;
if (!key)
	process.stderr.write(
		'api.test.ts: Skipping Zoho Expense live tests. Set ZOHO_EXPENSE_ACCESS_TOKEN.\n',
	);

(key ? describe : describe.skip)('Zoho Expense live API', () => {
	it('lists organizations with the supplied access token', async () => {
		const corsair = createCorsair({
			plugins: [
				zohoexpense({
					key,
					region: process.env.ZOHO_EXPENSE_REGION as
						| ZohoExpenseRegion
						| undefined,
				}),
			],
		});
		const result = await corsair.zohoexpense.api.organizations.list({});
		expect(result).toMatchObject({ code: 0 });
	});
});
