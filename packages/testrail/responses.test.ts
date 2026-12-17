import { testrailEndpointOutputSchemas as outputs } from './endpoints';

// https://support.testrail.com/hc/en-us/sections/7077185274644-API-reference
// Omitted ellipses and corrected punctuation in the case, label and pagination examples.
const examples = require('./fixtures/responses.json') as {
	id: keyof typeof outputs;
	source: string;
	// The operation ID determines which schema can narrow the raw fixture.
	response: unknown;
}[];

it.each(examples)('$id parses $source (example $#)', ({ id, response }) => {
	expect(outputs[id].parse(response)).toEqual(response);
});
