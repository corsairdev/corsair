// Y74: spec examples often carry empty lists (`deductions: []`), which hide a
// field two allOf members type differently. This parses one filled-in answer
// per operation (__fixtures__/sample-answer.ts) with the operation's own
// answer schema.
import {
	isSchema,
	resolveSchema,
	sampleAnswer,
} from './__fixtures__/sample-answer';
import { gustoOperations } from './endpoints/manifest';
import { getGustoResponseBodySchema } from './endpoints/openapi-schema';

describe('filled-in answers (Y74)', () => {
	const json = gustoOperations.filter(
		(operation) =>
			operation.response === 'json' &&
			isSchema(resolveSchema(operation.output)),
	);

	it('has answers to fill in', () => {
		expect(json.length).toBeGreaterThan(0);
	});

	it.each(json.map((operation) => [operation.id, operation] as const))(
		'%s parses an answer with every list and field filled in',
		(id, operation) => {
			const parsed = getGustoResponseBodySchema(id).safeParse(
				sampleAnswer(operation.output),
			);
			expect(parsed.error?.issues ?? []).toEqual([]);
		},
	);
});
