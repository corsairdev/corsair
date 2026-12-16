import { lovableEndpointSchemas } from './index';

// jest-yaml-transform turns the yaml into a plain object.
const docs = require('./plugin-docs.yaml') as {
	domain: string;
	category: string;
	// `unknown` because example args are free-form YAML values.
	examples: Record<string, { path: string; args: Record<string, unknown> }>;
	apiExamples: Record<string, { args: Record<string, unknown> }>;
};

type OperationId = keyof typeof lovableEndpointSchemas;

function inputFor(id: string) {
	const entry = lovableEndpointSchemas[id as OperationId];
	if (!entry) throw new Error(`no operation ${id}`);
	return entry.input;
}

describe('plugin-docs.yaml', () => {
	it('names the vendor domain and category', () => {
		expect(docs.domain).toBe('lovable.dev');
		expect(docs.category).toBe('developer');
	});

	it('has one example per operation and nothing else', () => {
		expect(Object.keys(docs.apiExamples).sort()).toEqual(
			Object.keys(lovableEndpointSchemas).sort(),
		);
	});

	it('gives examples every input schema accepts', () => {
		const failed: string[] = [];
		for (const [id, example] of Object.entries(docs.apiExamples)) {
			if (!inputFor(id).safeParse(example.args).success) failed.push(id);
		}
		for (const example of Object.values(docs.examples)) {
			if (!inputFor(example.path).safeParse(example.args).success) {
				failed.push(example.path);
			}
		}
		expect(failed).toEqual([]);
	});
});
