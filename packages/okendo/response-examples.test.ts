import { okendoEndpointOutputSchemas as outputs } from './endpoints';

// Okendo Merchant API 2025-02-01 (docs.okendo.io).
// Keep each response shape and scalar type, replacing identifying values.
// The spec supplies field examples only. These fixtures combine them with the response envelope.
const examples = require('./response-examples.json') as {
	id: keyof typeof outputs;
	response: unknown;
}[];
it.each(examples)('parses vendor example $# for $id', ({ id, response }) => {
	expect(outputs[id].parse(response)).toBeDefined();
});
