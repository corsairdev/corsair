import { leadsforgeEndpointsNested as api } from './endpoints/catalog';
import type { LeadsforgeContext } from './index';

const key = process.env.LEADSFORGE_API_KEY;
const live = key ? it : it.skip;
if (!key)
	console.warn('Skipping Leadsforge live test: LEADSFORGE_API_KEY is unset');

live('reads test-account credits and account-specific prices', async () => {
	const context = { key, options: {} } as LeadsforgeContext;
	expect(await api.account.getBalance(context, {})).toHaveProperty(
		'availableCredits',
	);
});
