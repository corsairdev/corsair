import { coingeckoOperations } from './endpoints/manifest';
import { getCoinGeckoInputSchema } from './endpoints/openapi-schema';

// YAML example arguments have different shapes. The matching endpoint schema validates them below.
type ExampleArgs = Record<string, unknown>;

const docs = require('./plugin-docs.yaml') as {
	domain: string;
	examples: Record<string, { path: string; args: ExampleArgs }>;
	apiExamples: Record<string, { args: ExampleArgs }>;
};

describe('plugin-docs.yaml', () => {
	it('names the vendor domain for the catalog icon', () => {
		expect(docs.domain).toBe('coingecko.com');
	});

	it('has one example per operation and nothing else', () => {
		expect(Object.keys(docs.apiExamples).sort()).toEqual(
			coingeckoOperations.map((o) => o.id).sort(),
		);
	});

	it('gives examples every input schema accepts', () => {
		const failed: string[] = [];
		for (const [id, example] of Object.entries(docs.apiExamples)) {
			if (!getCoinGeckoInputSchema(id).safeParse(example.args).success) {
				failed.push(id);
			}
		}
		for (const example of Object.values(docs.examples)) {
			if (
				!getCoinGeckoInputSchema(example.path).safeParse(example.args).success
			) {
				failed.push(example.path);
			}
		}
		expect(failed).toEqual([]);
	});
});
