import { weaviateEndpointOutputSchemas as outputs } from './endpoints';

// https://github.com/weaviate/weaviate/blob/main/openapi-specs/schema.json
// Property examples assembled from response schemas. Batch results use the offline case.
const examples = require('./fixtures/responses.json') as {
	id: keyof typeof outputs;
	source: string;
	response: unknown;
}[];

it.each(examples)('$id parses $source (example $#)', ({ id, response }) => {
	expect(outputs[id].parse(response)).toEqual(response);
});
