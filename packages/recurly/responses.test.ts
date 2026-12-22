import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { recurlyEndpointOutputSchemas as outputs } from './endpoints';

// https://github.com/recurly/recurly-client-node/blob/v3-v2021-02-25/openapi/api.yaml publishes only field examples, no complete response bodies.
const cases: { id: keyof typeof outputs; response: unknown }[] = JSON.parse(
	readFileSync(join(__dirname, 'wire-cases.json'), 'utf8'),
);
it('accepts the documented account time zone and preserves new response fields', () => {
	const body = {
		id: 'account-id',
		preferred_time_zone: 'America/Los_Angeles',
		new_field: true,
	};
	expect(outputs['account.getAccount'].parse(body)).toEqual(body);
});
it.each(cases)(
	'parses $id through the public output schema',
	({ id, response }) => {
		expect(outputs[id].safeParse(response).success).toBe(true);
	},
);
