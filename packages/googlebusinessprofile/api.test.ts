import { execute } from './endpoints/execute';
import type { GoogleBusinessProfileEndpointInputs } from './endpoints/types';

const operation = 'accounts.list';
const token = process.env.GOOGLEBUSINESSPROFILE_ACCESS_TOKEN;
const variables = {};
const enabled = Boolean(token && Object.values(variables).every(Boolean));
if (!enabled)
	process.stderr.write(
		'Skipping the live Google Business Profile smoke test. Set GOOGLEBUSINESSPROFILE_ACCESS_TOKEN.\n',
	);
const liveTest = enabled ? it : it.skip;

liveTest('runs a read against Google Business Profile', async () => {
	const input = {
		...{},
		...variables,
	} as GoogleBusinessProfileEndpointInputs[typeof operation];
	const result = await execute(operation, { key: token }, input);
	expect(result).not.toBeNull();
	expect(typeof result).toBe('object');
});
