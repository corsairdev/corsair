import { deployedEndpointSchemas } from './endpoints/deployed';
import { basetenOperations } from './endpoints/manifest';
import { getBasetenInputSchema } from './endpoints/openapi-schema';

// jest-yaml-transform turns the yaml into a plain object.
const docs = require('./plugin-docs.yaml') as {
	domain: string;
	examples: Record<string, { path: string; args: Record<string, unknown> }>;
	// `unknown` because example args are free-form YAML values.
	apiExamples: Record<string, { args: Record<string, unknown> }>;
};

// The deployed-model calls are hand-written (endpoints/deployed.ts), outside the manifest.
function inputSchema(id: string) {
	return id in deployedEndpointSchemas
		? deployedEndpointSchemas[id as keyof typeof deployedEndpointSchemas].input
		: getBasetenInputSchema(id);
}

describe('plugin-docs.yaml', () => {
	it('names the vendor domain for the catalog icon', () => {
		expect(docs.domain).toBe('baseten.co');
	});

	it('has one example per operation and nothing else', () => {
		expect(Object.keys(docs.apiExamples).sort()).toEqual(
			[
				...basetenOperations.map((o) => o.id),
				...Object.keys(deployedEndpointSchemas),
			].sort(),
		);
	});

	it('gives examples every input schema accepts', () => {
		const failed: string[] = [];
		for (const [id, example] of Object.entries(docs.apiExamples)) {
			if (!inputSchema(id).safeParse(example.args).success) {
				failed.push(id);
			}
		}
		for (const example of Object.values(docs.examples)) {
			if (!inputSchema(example.path).safeParse(example.args).success) {
				failed.push(example.path);
			}
		}
		expect(failed).toEqual([]);
	});
});
