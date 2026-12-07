import { execute } from './endpoints/execute';
import type { GoogleDriveActivityEndpointInputs } from './endpoints/types';

const operation = 'activity.query';
const token = process.env.GOOGLEDRIVEACTIVITY_ACCESS_TOKEN;
const variables = {};
const enabled = Boolean(token && Object.values(variables).every(Boolean));
if (!enabled)
	console.warn(
		'Set GOOGLEDRIVEACTIVITY_ACCESS_TOKEN to run the live Google Drive Activity smoke test.',
	);
const liveTest = enabled ? it : it.skip;

liveTest('runs a read against Google Drive Activity', async () => {
	const input = {
		...{ body: { pageSize: 5 } },
		...variables,
	} as GoogleDriveActivityEndpointInputs[typeof operation];
	const result = await execute(operation, { key: token }, input);
	expect(result).toBeDefined();
});
