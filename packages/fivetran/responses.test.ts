import { fivetranEndpointOutputSchemas as outputs } from './endpoints';

// https://fivetran.com/assets-docs/openapi/file_v1.json and https://github.com/fivetran/fivetran-webhook-example-express-js
// Includes complete responses and property examples assembled per operation.
// Required siblings without examples use the wire cases. Credential values are masked.
const examples = require('./fixtures/responses.json') as {
	id: keyof typeof outputs;
	source: string;
	response: unknown;
}[];

it.each(examples)('$id parses $source (example $#)', ({ id, response }) => {
	expect(outputs[id].parse(response)).toEqual(response);
});
