import { document360EndpointOutputSchemas as outputs } from './endpoints';

// https://apihub.document360.io/swagger/v2/swagger.json
// Successful OpenAPI response examples, including partial failures in bulk operations.
const examples = require('./test-fixtures/responses.json') as Array<{
	id: keyof typeof outputs;
	response: unknown;
}>;

it('retains all 141 documented success examples', () => {
	expect(examples).toHaveLength(141);
});

it.each(examples)('$id accepts the documented response', ({ id, response }) => {
	const parsed = outputs[id].safeParse(response);
	if (!parsed.success) throw parsed.error;
	expect(parsed.success).toBe(true);
});
