import { execute } from './endpoints/execute';
import type { GoogleFormsEndpointInputs } from './endpoints/types';

const operation = 'forms.get';
const token = process.env.GOOGLEFORMS_ACCESS_TOKEN;
const variables = {
	formId: process.env.GOOGLEFORMS_FORM_ID,
};
const enabled = Boolean(token && Object.values(variables).every(Boolean));
if (!enabled)
	process.stderr.write(
		'Skipping the live Google Forms smoke test. Set GOOGLEFORMS_ACCESS_TOKEN, GOOGLEFORMS_FORM_ID.\n',
	);
const liveTest = enabled ? it : it.skip;

liveTest('runs a read against Google Forms', async () => {
	const input = {
		...{},
		...variables,
	} as GoogleFormsEndpointInputs[typeof operation];
	const result = await execute(operation, { key: token }, input);
	expect(result).not.toBeNull();
	expect(typeof result).toBe('object');
});
