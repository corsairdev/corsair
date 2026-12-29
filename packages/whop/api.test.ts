import { createCorsair } from 'corsair/core';
import { whop } from './index';

const key =
	process.env.CORSAIR_PLUGIN_LIVE === '1'
		? process.env.WHOP_SANDBOX_API_KEY
		: undefined;
const account_id = process.env.WHOP_SANDBOX_ACCOUNT_ID;
if (!key || !account_id)
	process.stderr.write(
		'Skipping Whop live tests. Set CORSAIR_PLUGIN_LIVE=1, WHOP_SANDBOX_API_KEY, and WHOP_SANDBOX_ACCOUNT_ID.\n',
	);
(key && account_id ? describe : describe.skip)('Whop sandbox API', () => {
	it('lists the products of a sandbox account', async () => {
		await expect(
			createCorsair({
				plugins: [whop({ key, environment: 'sandbox' })],
			}).whop.api.products.list({ account_id, first: 1 }),
		).resolves.toHaveProperty('data');
	});
});
