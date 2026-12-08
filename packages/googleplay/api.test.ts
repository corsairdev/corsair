import { execute } from './endpoints/execute';
import type { GooglePlayEndpointInputs } from './endpoints/types';

const operation = 'reviews.list';
const token = process.env.GOOGLEPLAY_ACCESS_TOKEN;
const variables = {
	packageName: process.env.GOOGLEPLAY_PACKAGE_NAME,
};
const enabled = Boolean(token && Object.values(variables).every(Boolean));
if (!enabled)
	process.stderr.write(
		'Skipping the live Google Play smoke test. Set GOOGLEPLAY_ACCESS_TOKEN, GOOGLEPLAY_PACKAGE_NAME.\n',
	);
const liveTest = enabled ? it : it.skip;

liveTest('runs a read against Google Play', async () => {
	const input = {
		...{},
		...variables,
	} as GooglePlayEndpointInputs[typeof operation];
	const result = await execute(operation, { key: token }, input);
	expect(result).not.toBeNull();
	expect(typeof result).toBe('object');
});
