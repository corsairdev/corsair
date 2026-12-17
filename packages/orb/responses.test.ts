import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { orbEndpointOutputSchemas as outputs } from './endpoints';

// Success examples from https://docs.withorb.com/api-reference/orb-openapi.json (ingestion and usage descriptions, ellipses omitted)
// Credential values are replaced. Keep multiple examples for the same operation.
const examples: { op: keyof typeof outputs; body: unknown }[] = JSON.parse(
	readFileSync(join(__dirname, 'response-examples.json'), 'utf8'),
);
it('covers the published response examples', () =>
	expect(examples).toHaveLength(3));
it.each(examples)('parses $op response %#', ({ op, body }) => {
	const result = outputs[op].safeParse(body);
	if (!result.success)
		throw new Error(
			result.error.issues
				.map((issue) => issue.path.join('.') + ' ' + issue.code)
				.join(', '),
		);
	expect(result.success).toBe(true);
});
