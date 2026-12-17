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
