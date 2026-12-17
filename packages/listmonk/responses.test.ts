import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { listmonkEndpointOutputSchemas as outputs } from './endpoints';

// Vendor success responses from https://listmonk.app/docs/swagger/collections.yaml
// Identifying values are redacted. Keep field names, types and nulls intact.
const examples: [keyof typeof outputs, string, unknown][] = JSON.parse(
	readFileSync(join(__dirname, 'response-examples.json'), 'utf8'),
);
it.each(examples)('%s parses %s', (operation, _source, body) => {
	const result = outputs[operation].safeParse(body);
	if (!result.success) throw result.error;
	expect(result.success).toBe(true);
});

it.each([{ data: [] }, { data: [{ id: 1, name: 'News' }] }])(
	'accepts minimal list data %#',
	(body) => {
		expect(outputs['lists.list'].parse(body)).toEqual(body);
	},
);
