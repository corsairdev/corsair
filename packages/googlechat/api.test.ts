import { execute } from './endpoints/execute';
import type { GoogleChatEndpointInputs } from './endpoints/types';

const operation = 'spaces.list';
const token = process.env.GOOGLECHAT_ACCESS_TOKEN;
const variables = {};
const enabled = Boolean(token && Object.values(variables).every(Boolean));
if (!enabled)
	process.stderr.write(
		'Skipping the live Google Chat smoke test. Set GOOGLECHAT_ACCESS_TOKEN.\n',
	);
const liveTest = enabled ? it : it.skip;

liveTest('runs a read against Google Chat', async () => {
	const input = {
		...{ pageSize: 1 },
		...variables,
	} as GoogleChatEndpointInputs[typeof operation];
	const result = await execute(operation, { key: token }, input);
	expect(result).not.toBeNull();
	expect(typeof result).toBe('object');
});
