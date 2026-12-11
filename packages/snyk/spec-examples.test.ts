import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { snykOperations } from './endpoints/manifest';
import { getSnykOutputSchema } from './endpoints/openapi-schema';

// Every 2xx response example the Snyk specs document (REST 2026-09-09 and v1), copied from the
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
		expect(Object.keys(examples)).toHaveLength(54);
		expect(entries).toHaveLength(69);
		const known = new Set(snykOperations.map((operation) => operation.id));
		expect(Object.keys(examples).filter((id) => !known.has(id))).toEqual([]);
	});

	it('parses every documented 2xx example with the output schema', () => {
		const failed = entries
			.map(({ id, status, body }) => {
				const result = getSnykOutputSchema(id).safeParse(body);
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
