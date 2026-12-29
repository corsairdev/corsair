import { execute } from './endpoints/execute';
import type { GoogleSiteVerificationEndpointInputs } from './endpoints/types';

const operation = 'webResource.list';
const token = process.env.GOOGLESITEVERIFICATION_ACCESS_TOKEN;
const variables = {};
const enabled = Boolean(token && Object.values(variables).every(Boolean));
if (!enabled)
	process.stderr.write(
		'Skipping the live Google Site Verification smoke test. Set GOOGLESITEVERIFICATION_ACCESS_TOKEN.\n',
	);
const liveTest = enabled ? it : it.skip;

liveTest('runs a read against Google Site Verification', async () => {
	const input = {
		...{},
		...variables,
	} as GoogleSiteVerificationEndpointInputs[typeof operation];
	const result = await execute(operation, { key: token }, input);
	expect(result).not.toBeNull();
	expect(typeof result).toBe('object');
});
