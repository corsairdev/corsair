import { fivetranEndpointOutputSchemas as outputs } from './endpoints';

// https://fivetran.com/assets-docs/openapi/file_v1.json and https://github.com/fivetran/fivetran-webhook-example-express-js
const examples = require('./fixtures/responses.json') as {
	id: keyof typeof outputs;
	source: string;
	response: unknown;
}[];

it.each(examples)('$id parses $source (example $#)', ({ id, response }) => {
	expect(outputs[id].parse(response)).toEqual(response);
});
