import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { zulipEndpointOutputSchemas as outputs } from './endpoints';

// Vendor success responses from https://developers.zulip.com/api/rest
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

it.each([
	{ mobile: { status: 'active', timestamp: 123 } },
	{
		terminal: { status: 'idle', timestamp: 120 },
		aggregated: { status: 'idle', timestamp: 120 },
	},
	{ active_timestamp: 123, idle_timestamp: 120 },
])('accepts user presence without a website client %#', (presence) => {
	const body = { result: 'success', msg: '', presence };
	expect(outputs['users.getUserPresence'].parse(body)).toEqual(body);
});
