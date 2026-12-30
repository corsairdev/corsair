import { jfrogEndpointOutputSchemas as outputs } from './endpoints';

// https://docs.jfrog.com/artifactory/reference/llms.txt
// Plain-text bodies use the same text wrapper as the client.
const examples = require('./fixtures/responses.json') as {
	id: keyof typeof outputs;
	source: string;
	response: unknown;
}[];

it.each(examples)('$id parses $source (example $#)', ({ id, response }) => {
	expect(outputs[id].parse(response)).toEqual(response);
});
