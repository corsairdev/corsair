import { execute } from './endpoints/execute';
import type { GoogleMerchantCenterEndpointInputs } from './endpoints/types';

const operation = 'accounts.list';
const token = process.env.GOOGLEMERCHANTCENTER_ACCESS_TOKEN;
const variables = {};
const enabled = Boolean(token && Object.values(variables).every(Boolean));
if (!enabled)
	process.stderr.write(
		'Skipping the live Google Merchant Center smoke test. Set GOOGLEMERCHANTCENTER_ACCESS_TOKEN.\n',
	);
const liveTest = enabled ? it : it.skip;

liveTest('runs a read against Google Merchant Center', async () => {
	const input = {
		...{},
		...variables,
	} as GoogleMerchantCenterEndpointInputs[typeof operation];
	const result = await execute(operation, { key: token }, input);
	expect(result).not.toBeNull();
	expect(typeof result).toBe('object');
});
