import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { gustoOperations } from './endpoints/manifest';
import {
	getGustoResponseBodySchema,
	gustoEmptyAsNull,
} from './endpoints/openapi-schema';

// Every 2xx JSON response example the spec documents (https://docs.gusto.com/app-integrations/llms.txt (API reference pages, version 2026-12-01)), copied from the spec by the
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
		expect(Object.keys(examples)).toHaveLength(111);
		expect(entries).toHaveLength(131);
		const known = new Set(gustoOperations.map((operation) => operation.id));
		expect(Object.keys(examples).filter((id) => !known.has(id))).toEqual([]);
	});

	it('parses every documented 2xx example with the output schema', () => {
		const failed = entries
			.map(({ id, status, body }) => {
				const result = getGustoResponseBodySchema(id).safeParse(
					gustoEmptyAsNull(getGustoResponseBodySchema(id), body),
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
