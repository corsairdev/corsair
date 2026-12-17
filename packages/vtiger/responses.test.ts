import { vtigerEndpointOutputSchemas as outputs } from './endpoints';

// https://help.vtiger.com/article/147111249-Rest-API-Manual
// The manual uses pseudocode. Placeholders are concrete values of the documented types.
const examples = require('./test-fixtures/responses.json') as Array<{
	id: keyof typeof outputs;
	response: unknown;
}>;

it('retains all 28 documented success examples', () => {
	expect(examples).toHaveLength(28);
});

it.each(examples)('$id accepts the documented response', ({ id, response }) => {
	const parsed = outputs[id].safeParse(response);
	if (!parsed.success) throw parsed.error;
	expect(parsed.success).toBe(true);
});
