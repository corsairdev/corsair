import { vtexEndpointOutputSchemas as outputs } from './endpoints';

// vtex/openapi-schemas, merchant APIs.
// Keep each response shape and scalar type, replacing identifying values.
const examples = [
	...require('./checkout-response-examples.json'),
	...require('./response-examples.json'),
] as {
	id: keyof typeof outputs;
	response: unknown;
}[];
it.each(examples)('parses vendor example $# for $id', ({ id, response }) => {
	expect(outputs[id].parse(response)).toBeDefined();
});

it('preserves fractional prices and markup on SKU lookup', () => {
	const price = {
		itemId: '42',
		listPrice: 19.99,
		costPrice: 11.5,
		basePrice: 18.75,
		markup: 0.25,
	};
	expect(outputs['pricing.getPriceBySKUID'].parse(price)).toEqual(price);
});
