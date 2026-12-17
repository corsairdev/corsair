import { kajabiEndpointOutputSchemas as outputs } from './endpoints';

// https://developers.kajabi.com/openapi.yaml
// Includes response fragments in operation descriptions and sample webhook envelopes. Removed trailing commas.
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
