import { xaiEndpointOutputSchemas as outputs } from './endpoints';

// https://docs.x.ai/openapi.json and https://docs.grok.com/developers/rest-api-reference/inference/batches
// Also includes response examples from the inference reference Markdown pages.
const examples = require('./fixtures/responses.json') as {
	id: keyof typeof outputs;
	source: string;
	response: unknown;
}[];

it.each(examples)('$id parses $source (example $#)', ({ id, response }) => {
	expect(outputs[id].parse(response)).toEqual(response);
});
