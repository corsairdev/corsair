import { sproutsocialEndpointOutputSchemas as outputs } from './endpoints';

// https://api.sproutsocial.com/docs/
// Removed ellipses, fixed JSON punctuation, wrapped the case item in the documented data array and used the receipt for a bodyless 200.
const examples = require('./test-fixtures/responses.json') as Array<{
	id: keyof typeof outputs;
	response: unknown;
}>;

it('retains all 25 documented success examples', () => {
	expect(examples).toHaveLength(25);
});

it.each(examples)('$id accepts the documented response', ({ id, response }) => {
	const parsed = outputs[id].safeParse(response);
	if (!parsed.success) throw parsed.error;
	expect(parsed.success).toBe(true);
});
