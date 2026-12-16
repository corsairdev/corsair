import { ringcentralOperations } from './endpoints/manifest';
import { getRingCentralInputSchema } from './endpoints/openapi-schema';

// jest-yaml-transform turns the yaml into a plain object.
const docs = require('./plugin-docs.yaml') as {
	domain: string;
	examples: Record<string, { path: string; args: Record<string, unknown> }>;
	// `unknown` because example args are free-form YAML values.
	apiExamples: Record<string, { args: Record<string, unknown> }>;
};

describe('plugin-docs.yaml', () => {
	it('names the vendor domain for the catalog icon', () => {
		expect(docs.domain).toBe('ringcentral.com');
	});

	it('has one example per operation and nothing else', () => {
		expect(Object.keys(docs.apiExamples).sort()).toEqual(
			ringcentralOperations.map((o) => o.id).sort(),
		);
	});

	it('gives examples every input schema accepts', () => {
		const failed: string[] = [];
		for (const [id, example] of Object.entries(docs.apiExamples)) {
			if (!getRingCentralInputSchema(id).safeParse(example.args).success) {
				failed.push(id);
			}
		}
		for (const example of Object.values(docs.examples)) {
			if (
				!getRingCentralInputSchema(example.path).safeParse(example.args).success
			) {
				failed.push(example.path);
			}
		}
		expect(failed).toEqual([]);
	});

	// Y15: a write example carries its main input, and no value is an empty `{}` or `[]`.
	it('gives every write a body field and no empty values', () => {
		const empty = (value: unknown): boolean =>
			Array.isArray(value)
				? value.length === 0 || value.some(empty)
				: typeof value === 'object' && value !== null
					? Object.keys(value).length === 0 || Object.values(value).some(empty)
					: false;
		const bodyless = ringcentralOperations
			.filter((operation) => {
				const properties = (operation.input.properties ?? {}) as Record<
					string,
					// `unknown` because property schemas are raw JSON Schema documents.
					Record<string, unknown>
				>;
				const body = Object.keys(properties).filter(
					(name) => (properties[name]?.['x-corsair-in'] ?? 'body') === 'body',
				);
				const args = docs.apiExamples[operation.id]?.args ?? {};
				return (
					operation.method !== 'GET' &&
					body.length > 0 &&
					!body.some((name) => name in args)
				);
			})
			.map((operation) => operation.id);
		expect(bodyless).toEqual([]);
		const withEmpty = Object.entries(docs.apiExamples)
			.filter(([, example]) => Object.values(example.args).some(empty))
			.map(([id]) => id);
		expect(withEmpty).toEqual([]);
	});
});
