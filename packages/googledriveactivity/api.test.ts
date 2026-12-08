import { execute } from './endpoints/execute';
import type { GoogleDriveActivityEndpointInputs } from './endpoints/types';

const operation = 'activity.query';
const token = process.env.GOOGLEDRIVEACTIVITY_ACCESS_TOKEN;
const variables = {};
const enabled = Boolean(token && Object.values(variables).every(Boolean));
if (!enabled)
	process.stderr.write(
		'Skipping the live Google Drive Activity smoke test. Set GOOGLEDRIVEACTIVITY_ACCESS_TOKEN.\n',
	);
const liveTest = enabled ? it : it.skip;

liveTest('runs a read against Google Drive Activity', async () => {
	const input = {
		...{ body: { pageSize: 5 } },
		...variables,
	} as GoogleDriveActivityEndpointInputs[typeof operation];
	const result = await execute(operation, { key: token }, input);
	expect(result).not.toBeNull();
	expect(typeof result).toBe('object');
});
