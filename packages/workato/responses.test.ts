import { workatoEndpointOutputSchemas as outputs } from './endpoints';

// https://docs.workato.com/en/workato-api/resources
// Repair the missing comma in the recipe list. Credential and callback values are masked.
const examples = require('./fixtures/responses.json') as {
	id: keyof typeof outputs;
	source: string;
	response: unknown;
}[];

it.each(examples)('$id parses $source (example $#)', ({ id, response }) => {
	expect(outputs[id].parse(response)).toEqual(response);
});
