import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { mailchannelsEndpointOutputSchemas as outputs } from './endpoints';

// Vendor success responses from https://docs.mailchannels.com/email-api.yaml
// Identifying values are redacted. Keep field names, types and nulls intact.
// Each fixture is untrusted JSON until its operation selects a response schema.
const examples: [keyof typeof outputs, string, unknown][] = JSON.parse(
	readFileSync(join(__dirname, 'response-examples.json'), 'utf8'),
);
it.each(examples)('%s parses %s', (operation, _source, body) => {
	const result = outputs[operation].safeParse(body);
	if (!result.success) throw result.error;
	expect(result.success).toBe(true);
});
