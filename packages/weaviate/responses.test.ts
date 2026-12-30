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

it('accepts the unlimited Go heap sentinel alongside finite memory limits', () => {
	const plan = JSON.parse(
		'{"nodes":[{"memoryLimitBytes":9223372036854775807},{"memoryLimitBytes":4096}]}',
	);
	const output = outputs['replication.getRebalancePlan'];
	expect(output.parse(plan)).toEqual(plan);
	expect(output.safeParse({ nodes: [{ memoryLimitBytes: 1.5 }] }).success).toBe(
		false,
	);
});
