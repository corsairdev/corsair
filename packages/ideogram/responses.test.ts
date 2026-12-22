import { ideogramEndpointOutputSchemas as outputs } from './endpoints';

// https://developer.ideogram.ai/openapi/ideogram-api-v2.json and https://developer.ideogram.ai/openapi/ideogram-api-v1.json
// Examples from /v2/ideogram-api/{quickstart,price-quotes,responses-and-metadata}.
const examples = require('./fixtures/responses.json') as {
	id: keyof typeof outputs;
	source: string;
	response: unknown;
}[];

it.each(examples)('$id parses $source (example $#)', ({ id, response }) => {
	expect(outputs[id].parse(response)).toEqual(response);
});
