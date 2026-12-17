import { kajabiEndpointOutputSchemas as outputs } from './endpoints';

// https://developers.kajabi.com/openapi.yaml
// The operation descriptions contain GET response arrays followed by separate POST delivery examples.
const examples = require('./test-fixtures/responses.json') as Array<{
	id: keyof typeof outputs;
	response: unknown;
}>;

it('retains all 119 documented success examples', () => {
	expect(examples).toHaveLength(119);
});

it.each(examples)('$id accepts the documented response', ({ id, response }) => {
	const parsed = outputs[id].safeParse(response);
	if (!parsed.success) throw parsed.error;
	expect(parsed.success).toBe(true);
});

it.each(examples.filter(({ id }) => id.endsWith('Sample')))(
	'$id rejects POST delivery envelopes',
	({ id }) => {
		expect(
			outputs[id].safeParse({ id: '1', event: 'tag_added', payload: [] })
				.success,
		).toBe(false);
	},
);
