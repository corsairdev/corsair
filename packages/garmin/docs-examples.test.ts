import { garminEndpointSchemas } from './endpoints/catalog';
import { garminOperations } from './endpoints/manifest';
import { getGarminInputSchema } from './endpoints/openapi-schema';

// The Personal API operations from the manifest plus the summaries operations.
const SUMMARIES_IDS = ['summaries.list', 'summaries.status'] as const;
const inputSchema = (id: string) =>
	id === 'summaries.list' || id === 'summaries.status'
		? garminEndpointSchemas[id].input
		: getGarminInputSchema(id);

// jest-yaml-transform turns the yaml into a plain object.
const docs = require('./plugin-docs.yaml') as {
	domain: string;
	category: string;
	// `unknown` because example args are free-form YAML values.
	examples: Record<string, { path: string; args: Record<string, unknown> }>;
	// `unknown` because example args are free-form YAML values.
	apiExamples: Record<string, { args: Record<string, unknown> }>;
};

describe('plugin-docs.yaml', () => {
	it('names the vendor domain and category for the catalog', () => {
		expect(docs.domain).toBe('garmin.com');
		expect(docs.category).toBe('health');
	});

	it('has one example per operation and nothing else', () => {
		expect(Object.keys(docs.apiExamples).sort()).toEqual(
			[...garminOperations.map((o) => o.id), ...SUMMARIES_IDS].sort(),
		);
	});

	it('gives examples every input schema accepts', () => {
		const failed: string[] = [];
		for (const [id, example] of Object.entries(docs.apiExamples)) {
			const parsed = inputSchema(id).safeParse(example.args);
			if (!parsed.success) failed.push(`${id}: ${parsed.error.message}`);
		}
		for (const example of Object.values(docs.examples)) {
			if (!inputSchema(example.path).safeParse(example.args).success) {
				failed.push(example.path);
			}
		}
		expect(failed).toEqual([]);
	});
});
