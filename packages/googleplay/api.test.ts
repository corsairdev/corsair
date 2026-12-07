import { execute } from './endpoints/execute';
import type { GooglePlayEndpointInputs } from './endpoints/types';

const operation = 'reviews.list';
const token = process.env.GOOGLEPLAY_ACCESS_TOKEN;
const variables = {
	packageName: process.env.GOOGLEPLAY_PACKAGE_NAME,
};
const enabled = Boolean(token && Object.values(variables).every(Boolean));
if (!enabled)
	console.warn(
		'Set GOOGLEPLAY_ACCESS_TOKEN, GOOGLEPLAY_PACKAGE_NAME to run the live Google Play smoke test.',
	);
const liveTest = enabled ? it : it.skip;

liveTest('runs a read against Google Play', async () => {
	const input = {
		...{},
		...variables,
	} as GooglePlayEndpointInputs[typeof operation];
	const result = await execute(operation, { key: token }, input);
	expect(result).toBeDefined();
});
