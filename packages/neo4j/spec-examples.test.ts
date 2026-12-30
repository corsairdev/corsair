import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { neo4jOperations } from './endpoints/manifest';
import { getNeo4jOutputSchema } from './endpoints/openapi-schema';

// Every 2xx response example the Neo4j specs document (Aura API v1, v1beta5, v2beta1 and v2beta2, and the Query API docs), copied from the
// specs by the generator's prepare step, never from the manifest (Y13).
type Example = { status: number; media: string; body: unknown };
const examples = JSON.parse(
	readFileSync(
		join(__dirname, '__fixtures__', 'spec-response-examples.json'),
		'utf8',
	),
) as Record<string, Example[]>;

describe('documented response examples', () => {
	const entries = Object.entries(examples).flatMap(([id, list]) =>
		list.map((example) => ({ id, ...example })),
	);

	it('covers every operation the specs give an example for', () => {
		expect(Object.keys(examples)).toHaveLength(109);
		expect(entries).toHaveLength(123);
		const known = new Set(neo4jOperations.map((operation) => operation.id));
		expect(Object.keys(examples).filter((id) => !known.has(id))).toEqual([]);
	});

	it('parses every documented 2xx example with the output schema', () => {
		const failed = entries
			.map(({ id, status, body }) => {
				const result = getNeo4jOutputSchema(id).safeParse(body);
				return result.success
					? null
					: `${id} (${status}): ${result.error.issues
							.slice(0, 2)
							.map((issue) => `${issue.path.join('.')} ${issue.message}`)
							.join('; ')}`;
			})
			.filter((line): line is string => line !== null);
		expect(failed).toEqual([]);
	});
});
