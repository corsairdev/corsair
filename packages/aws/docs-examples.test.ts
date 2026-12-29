import { awsEndpointSchemas } from './endpoints/catalog';

// jest-yaml-transform turns the yaml into a plain object.
const docs = require('./plugin-docs.yaml') as {
	displayName: string;
	domain: string;
	examples: Record<string, { path: string; args: Record<string, unknown> }>;
	// `unknown` because example args are free-form YAML values.
	apiExamples: Record<string, { args: Record<string, unknown> }>;
	apiNotes: Record<string, string>;
};

const schemas = awsEndpointSchemas as Record<
	string,
	{ input: { safeParse: (value: unknown) => { success: boolean } } }
>;

describe('plugin-docs.yaml', () => {
	it('names the vendor domain for the catalog icon', () => {
		expect(docs.displayName).toBe('AWS');
		expect(docs.domain).toBe('aws.amazon.com');
	});

	it.each(Object.entries(docs.apiExamples))(
		'%s: its example is a valid input',
		(id, example) => {
			expect(schemas[id]).toBeDefined();
			expect(schemas[id]?.input.safeParse(example.args).success).toBe(true);
		},
	);

	it.each(Object.entries(docs.examples))(
		'the %s example is a valid input',
		(_, example) => {
			expect(schemas[example.path]?.input.safeParse(example.args).success).toBe(
				true,
			);
		},
	);

	it('notes only operations that exist', () => {
		for (const id of Object.keys(docs.apiNotes))
			expect(schemas[id]).toBeDefined();
	});
});
