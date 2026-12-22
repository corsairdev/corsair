import { skioEndpointOutputSchemas as outputs } from './endpoints';

// Skio GraphQL reference (code.skio.com).
// Keep each response shape and scalar type, replacing identifying values.
// Quick-action tokens are excluded from both queries and fixtures.
const examples = require('./response-examples.json') as {
	id: keyof typeof outputs;
	response: unknown;
}[];
it.each(examples)('parses vendor example $# for $id', ({ id, response }) => {
	expect(outputs[id].parse(response)).toBeDefined();
});

it('accepts missing products and jsonb arrays without treating GraphQL errors as success', () => {
	const output = outputs['queries.productByPk'];
	for (const ProductByPk of [
		null,
		{ id: 'p', images: [], metafields: [], shopifyTags: 'sale' },
	]) {
		const response = { data: { ProductByPk } };
		expect(output.parse(response)).toEqual(response);
		expect(
			output.safeParse({ ...response, errors: [{ message: 'failed' }] })
				.success,
		).toBe(false);
	}
});
