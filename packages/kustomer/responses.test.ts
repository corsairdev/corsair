import { kustomerEndpointOutputSchemas as outputs } from './endpoints';

// https://developer.kustomer.com/api
// Successful JSON examples from the endpoint reference. Secret values and email addresses are placeholders.
const examples = require('./test-fixtures/responses.json') as Array<{
	id: keyof typeof outputs;
	response: unknown;
}>;

it('retains all 380 documented success examples', () => {
	expect(examples).toHaveLength(380);
});

it.each(examples)('$id accepts the documented response', ({ id, response }) => {
	const parsed = outputs[id].safeParse(response);
	if (!parsed.success) throw parsed.error;
	expect(parsed.success).toBe(true);
});
