import { zeroBounceEndpointSchemas } from './index';

// jest-yaml-transform turns the yaml into a plain object.
const docs = require('./plugin-docs.yaml') as {
	domain: string;
	// unknown: example args are free-form YAML values.
	examples: Record<string, { path: string; args: Record<string, unknown> }>;
	// unknown: example args are free-form YAML values.
	apiExamples: Record<string, { args: Record<string, unknown> }>;
	apiNotes: Record<string, string>;
};

type Path = keyof typeof zeroBounceEndpointSchemas;

describe('plugin-docs.yaml', () => {
	it('names the vendor domain for the catalog icon', () => {
		expect(docs.domain).toBe('zerobounce.net');
	});

	it('has one example per operation and nothing else', () => {
		expect(Object.keys(docs.apiExamples).sort()).toEqual(
			Object.keys(zeroBounceEndpointSchemas).sort(),
		);
	});

	it('gives examples every input schema accepts', () => {
		const failed: string[] = [];
		const examples = [
			...Object.entries(docs.apiExamples).map(([path, e]) => [path, e.args]),
			...Object.values(docs.examples).map((e) => [e.path, e.args]),
			// unknown: each path's input schema parses the args below.
		] as [Path, unknown][];
		for (const [path, args] of examples) {
			if (!zeroBounceEndpointSchemas[path].input.safeParse(args).success) {
				failed.push(path);
			}
		}
		expect(failed).toEqual([]);
	});

	it('keeps notes on real operations', () => {
		for (const path of Object.keys(docs.apiNotes)) {
			expect(zeroBounceEndpointSchemas).toHaveProperty([path]);
		}
	});
});
