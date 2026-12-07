import { execute } from './endpoints/execute';
import type { GoogleAppsScriptEndpointInputs } from './endpoints/types';

const operation = 'projects.get';
const token = process.env.GOOGLEAPPSSCRIPT_ACCESS_TOKEN;
const variables = {
	scriptId: process.env.GOOGLEAPPSSCRIPT_SCRIPT_ID,
};
const enabled = Boolean(token && Object.values(variables).every(Boolean));
if (!enabled)
	process.stderr.write(
		'Skipping the live Google Apps Script smoke test. Set GOOGLEAPPSSCRIPT_ACCESS_TOKEN, GOOGLEAPPSSCRIPT_SCRIPT_ID.\n',
	);
const liveTest = enabled ? it : it.skip;

liveTest('runs a read against Google Apps Script', async () => {
	const input = {
		...{},
		...variables,
	} as GoogleAppsScriptEndpointInputs[typeof operation];
	const result = await execute(operation, { key: token }, input);
	expect(result).not.toBeNull();
	expect(typeof result).toBe('object');
});
