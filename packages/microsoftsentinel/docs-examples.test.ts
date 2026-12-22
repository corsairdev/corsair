import { microsoftsentinelOperations } from './endpoints/manifest';
import { getMicrosoftSentinelInputSchema } from './endpoints/openapi-schema';

// jest-yaml-transform turns the yaml into a plain object.
const docs = require('./plugin-docs.yaml') as {
	domain: string;
	category: string;
	examples: Record<string, { path: string; args: Record<string, unknown> }>;
	// `unknown` because example args are free-form YAML values.
	apiExamples: Record<string, { args: Record<string, unknown> }>;
};

describe('plugin-docs.yaml', () => {
	it('names the domain and category for the catalog', () => {
		expect(docs.domain).toBe('azure.microsoft.com');
		expect(docs.category).toBe('security');
	});

	it('has one example per operation and nothing else', () => {
		expect(Object.keys(docs.apiExamples).sort()).toEqual(
			microsoftsentinelOperations.map((operation) => operation.id).sort(),
		);
	});

	it('gives examples every input schema accepts', () => {
		const failed: string[] = [];
		for (const [id, example] of Object.entries(docs.apiExamples)) {
			if (!getMicrosoftSentinelInputSchema(id).safeParse(example.args).success)
				failed.push(id);
		}
		for (const example of Object.values(docs.examples)) {
			if (
				!getMicrosoftSentinelInputSchema(example.path).safeParse(example.args)
					.success
			) {
				failed.push(example.path);
			}
		}
		expect(failed).toEqual([]);
	});

	// Y15: empty args only for operations that require nothing.
	it('gives every operation with required inputs a filled example', () => {
		const empty = microsoftsentinelOperations
			.filter(
				(operation) =>
					(operation.input.required as string[] | undefined)?.length,
			)
			.filter(
				(operation) =>
					Object.keys(docs.apiExamples[operation.id]?.args ?? {}).length === 0,
			)
			.map((operation) => operation.id);
		expect(empty).toEqual([]);
	});
});
