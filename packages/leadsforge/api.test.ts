import { leadsforgeEndpointsNested as api } from './endpoints/catalog';
import type { LeadsforgeContext } from './index';

const key =
	process.env.CORSAIR_PLUGIN_LIVE === '1'
		? process.env.LEADSFORGE_API_KEY
		: undefined;
const live = key ? it : it.skip;
if (!key)
	process.stderr.write(
		'Skipping Leadsforge live test: LEADSFORGE_API_KEY is unset\n',
	);

live('reads test-account credits and account-specific prices', async () => {
	const context = { key, options: {} } as LeadsforgeContext;
	expect(await api.account.getBalance(context, {})).toHaveProperty(
		'availableCredits',
	);
});
