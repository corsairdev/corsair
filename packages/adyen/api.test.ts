import { createAdyenOperation } from './endpoints';
import type { AdyenContext } from './index';

const { ADYEN_TEST_API_KEY } = process.env;
if (!ADYEN_TEST_API_KEY)
	process.stderr.write('Skipping Adyen live suite. Set ADYEN_TEST_API_KEY.\n');
const live = ADYEN_TEST_API_KEY ? describe : describe.skip;

live('Adyen Test Management API', () => {
	it('lists Test Customer Area company accounts', async () => {
		const ctx = {
			key: ADYEN_TEST_API_KEY,
			options: { environment: 'test' },
			$getAccountId: async () => 'live-smoke',
		} as AdyenContext;
		const response = await createAdyenOperation('companies.list')(ctx, {
			pageNumber: 1,
			pageSize: 1,
		});
		expect(Array.isArray(response.data)).toBe(true);
	});
});
