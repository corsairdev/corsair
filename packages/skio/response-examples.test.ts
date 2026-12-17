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
