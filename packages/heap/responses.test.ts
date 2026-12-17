import { heapEndpointOutputSchemas as outputs } from './endpoints';

// https://developers.heap.io/reference/server-side-apis-overview
// Single and bulk operations share the same three response examples. The status placeholder uses the ID from deletion.
const examples = require('./fixtures/responses.json') as Array<{
	id: keyof typeof outputs;
	response: unknown;
}>;

it('retains all 8 documented success examples', () => {
	expect(examples).toHaveLength(8);
});

it.each(examples)('$id accepts the documented response', ({ id, response }) => {
	const parsed = outputs[id].safeParse(response);
	if (!parsed.success) throw parsed.error;
	expect(parsed.success).toBe(true);
});
