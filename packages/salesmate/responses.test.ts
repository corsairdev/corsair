import { salesmateEndpointOutputSchemas as outputs } from './endpoints';

// https://apidocs.salesmate.io/
// Successful bodies from the public Postman collection, including two without a status code.
const examples = require('./test-fixtures/responses.json') as Array<{
	id: keyof typeof outputs;
	response: unknown;
}>;

it('retains all 60 documented success examples', () => {
	expect(examples).toHaveLength(60);
});

it.each(examples)('$id accepts the documented response', ({ id, response }) => {
	const parsed = outputs[id].safeParse(response);
	if (!parsed.success) throw parsed.error;
	expect(parsed.success).toBe(true);
});
