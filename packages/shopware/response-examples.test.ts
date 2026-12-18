import { shopwareEndpointOutputSchemas as outputs } from './endpoints';

// shopware/admin-api-reference, adminapi.json.
// Keep each response shape and scalar type, replacing identifying values.
// The spec supplies field examples only. These fixtures combine them with the response envelope.
const examples = require('./response-examples.json') as {
	id: keyof typeof outputs;
	response: unknown;
}[];
it.each(examples)('parses vendor example $# for $id', ({ id, response }) => {
	expect(outputs[id].parse(response)).toBeDefined();
});
