import { sendcloudEndpointOutputSchemas as outputs } from './endpoints';

// Sendcloud v3 OpenAPI (sendcloud.dev).
// Keep each response shape and scalar type, replacing identifying values.
const examples = require('./response-examples.json') as {
	id: keyof typeof outputs;
	response: unknown;
}[];
it.each(examples)('parses vendor example $# for $id', ({ id, response }) => {
	expect(outputs[id].parse(response)).toBeDefined();
});
