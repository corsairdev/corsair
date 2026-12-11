import { liveChatOperations } from './endpoints/manifest';
import { getLiveChatInputSchema } from './endpoints/openapi-schema';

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
		expect(docs.domain).toBe('livechat.com');
		expect(docs.category).toBe('support');
	});

	it('has one example per operation and nothing else', () => {
		expect(Object.keys(docs.apiExamples).sort()).toEqual(
			liveChatOperations.map((o) => o.id).sort(),
		);
	});

	it('gives examples every input schema accepts', () => {
		const failed: string[] = [];
		for (const [id, example] of Object.entries(docs.apiExamples)) {
			const parsed = getLiveChatInputSchema(id).safeParse(example.args);
			if (!parsed.success) failed.push(`${id}: ${parsed.error.message}`);
		}
		for (const example of Object.values(docs.examples)) {
			if (
				!getLiveChatInputSchema(example.path).safeParse(example.args).success
			) {
				failed.push(example.path);
			}
		}
		expect(failed).toEqual([]);
	});
});
