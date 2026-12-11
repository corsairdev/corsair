import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { ripplingOperations } from './endpoints/manifest';
import {
	getRipplingOutputSchema,
	ripplingEmptyAsNull,
} from './endpoints/openapi-schema';

// Every 2xx JSON response example the spec documents (https://developer.rippling.com/documentation/rest-api (API reference, version 2024-08-01; public routes from https://developer.rippling.com/api/endpoints.md)), copied from the spec by the
// generator's spec_examples step, never from the manifest (BATCH-Y Y13).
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

	it('covers every operation the spec gives an example for', () => {
		expect(Object.keys(examples)).toHaveLength(4);
		expect(entries).toHaveLength(4);
		const known = new Set(ripplingOperations.map((operation) => operation.id));
		expect(Object.keys(examples).filter((id) => !known.has(id))).toEqual([]);
	});

	it('parses every documented 2xx example with the output schema', () => {
		const failed = entries
			.map(({ id, status, body }) => {
				const result = getRipplingOutputSchema(id).safeParse(
					ripplingEmptyAsNull(getRipplingOutputSchema(id), body),
				);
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
