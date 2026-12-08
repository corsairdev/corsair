import { EndpointInputSchemas } from './endpoints/types';
import { mobbinEndpointMeta } from './index';

// jest-yaml-transform turns the yaml into a plain object.
const docs = require('./plugin-docs.yaml') as {
	domain: string;
	examples: Record<string, { path: string; args: Record<string, unknown> }>;
	// `unknown` because example args are free-form YAML values.
	apiExamples: Record<string, { args: Record<string, unknown> }>;
};

type Id = keyof typeof EndpointInputSchemas;

describe('plugin-docs.yaml', () => {
	it('names the vendor domain for the catalog icon', () => {
		expect(docs.domain).toBe('mobbin.com');
	});

	it('has one example per operation and nothing else', () => {
		expect(Object.keys(docs.apiExamples).sort()).toEqual(
			Object.keys(mobbinEndpointMeta).sort(),
		);
	});

	it('gives examples every input schema accepts', () => {
		const examples = [
			...Object.entries(docs.apiExamples).map(([id, e]) => [id, e.args]),
			...Object.values(docs.examples).map((e) => [e.path, e.args]),
		] as [Id, Record<string, unknown>][];
		expect(examples.length).toBeGreaterThan(0);
		for (const [id, args] of examples) {
			expect(EndpointInputSchemas[id].safeParse(args).success).toBe(true);
		}
	});
});
