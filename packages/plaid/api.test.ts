import { createPlaidOperation } from './endpoints';
import type { PlaidContext } from './index';

const { PLAID_CLIENT_ID, PLAID_SANDBOX_SECRET } = process.env;
const enabled = Boolean(PLAID_CLIENT_ID && PLAID_SANDBOX_SECRET);
if (!enabled)
	process.stderr.write(
		'Skipping Plaid live suite. Set PLAID_CLIENT_ID and PLAID_SANDBOX_SECRET.\n',
	);
const live = enabled ? describe : describe.skip;
live('Plaid Sandbox API', () => {
	it('lists one US institution', async () => {
		const ctx = {
			key: `${PLAID_CLIENT_ID}:${PLAID_SANDBOX_SECRET}`,
			options: { environment: 'sandbox' },
			$getAccountId: async () => 'live-smoke',
		} as PlaidContext;
		const response = await createPlaidOperation('institutions.list')(ctx, {
			count: 1,
			offset: 0,
			country_codes: ['US'],
		});
		expect(Array.isArray(response.institutions)).toBe(true);
	});
});
