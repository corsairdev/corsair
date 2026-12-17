import { rechargeEndpointOutputSchemas as outputs } from './endpoints';

// Recharge v2 OpenAPI (developer.rechargepayments.com/openapi/v2.json).
// Keep each response shape and scalar type, replacing identifying values.
// Empty success examples are represented by the HTTP status receipts returned by send().
const examples = require('./response-examples.json') as {
	id: keyof typeof outputs;
	response: unknown;
}[];
it.each(examples)('parses vendor example $# for $id', ({ id, response }) => {
	expect(outputs[id].parse(response)).toBeDefined();
});
