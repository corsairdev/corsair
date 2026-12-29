import { commercetoolsEndpointOutputSchemas as outputs } from './endpoints';

// commercetools/commercetools-api-reference, api-specs/api RAML.
// Keep each response shape and scalar type, replacing identifying values.
const examples = require('./response-examples.json') as {
	id: keyof typeof outputs;
	response: unknown;
}[];
it.each(examples)('parses vendor example $# for $id', ({ id, response }) => {
	expect(outputs[id].parse(response)).toBeDefined();
});
