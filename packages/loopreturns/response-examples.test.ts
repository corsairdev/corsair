import { loopreturnsEndpointOutputSchemas as outputs } from './endpoints';

// Loop Returns API 2026-10 OpenAPI (docs.loopreturns.com).
// Keep each response shape and scalar type, replacing identifying values.
const examples = require('./response-examples.json') as {
	id: keyof typeof outputs;
	response: unknown;
}[];
it.each(examples)('parses vendor example $# for $id', ({ id, response }) => {
	expect(outputs[id].parse(response)).toBeDefined();
});
