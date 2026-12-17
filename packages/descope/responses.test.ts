import { descopeEndpointOutputSchemas as outputs } from './endpoints';

// https://docs.descope.com/examples/Descope_API.yaml
// Property examples assembled from response schemas. Required sibling fields use the offline cases.
const examples = require('./fixtures/responses.json') as {
	id: keyof typeof outputs;
	source: string;
	response: unknown;
}[];

it.each(examples)('$id parses $source (example $#)', ({ id, response }) => {
	expect(outputs[id].parse(response)).toEqual(response);
});
