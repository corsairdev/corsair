import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { sendpulseEndpointOutputSchemas as outputs } from './endpoints';

// Vendor success responses from https://api.sendpulse.com/.well-known/openapi/index.yaml
// Identifying values are redacted. Keep field names, types and nulls intact.
const examples: [keyof typeof outputs, string, unknown][] = JSON.parse(
	readFileSync(join(__dirname, 'response-examples.json'), 'utf8'),
);
it.each(examples)('%s parses %s', (operation, _source, body) => {
	const result = outputs[operation].safeParse(body);
	if (!result.success) throw result.error;
	expect(result.success).toBe(true);
});
