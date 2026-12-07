import { execute } from './endpoints/execute';
import type { GoogleAdSenseEndpointInputs } from './endpoints/types';

const operation = 'accounts.list';
const token = process.env.GOOGLEADSENSE_ACCESS_TOKEN;
const variables = {};
const enabled = Boolean(token && Object.values(variables).every(Boolean));
if (!enabled)
	console.warn(
		'Set GOOGLEADSENSE_ACCESS_TOKEN to run the live Google AdSense smoke test.',
	);
const liveTest = enabled ? it : it.skip;

liveTest('runs a read against Google AdSense', async () => {
	const input = {
		...{},
		...variables,
	} as GoogleAdSenseEndpointInputs[typeof operation];
	const result = await execute(operation, { key: token }, input);
	expect(result).toBeDefined();
});
