import { execute } from './endpoints/execute';
import type { LookerStudioEndpointInputs } from './endpoints/types';

const operation = 'assets.search';
const token = process.env.LOOKERSTUDIO_ACCESS_TOKEN;
const variables = {};
const enabled = Boolean(token && Object.values(variables).every(Boolean));
if (!enabled)
	process.stderr.write(
		'Skipping the live Looker Studio smoke test. Set LOOKERSTUDIO_ACCESS_TOKEN.\n',
	);
const liveTest = enabled ? it : it.skip;

liveTest('runs a read against Looker Studio', async () => {
	const input = {
		...{ assetTypes: ['REPORT'], pageSize: 5 },
		...variables,
	} as LookerStudioEndpointInputs[typeof operation];
	const result = await execute(operation, { key: token }, input);
	expect(result).not.toBeNull();
	expect(typeof result).toBe('object');
});
