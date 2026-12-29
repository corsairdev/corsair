import { pixabay, pixabayEndpointSchemas } from './index';
import { PixabaySchema } from './schema';

// jest-yaml-transform turns the yaml into a plain object.
const docs = require('./plugin-docs.yaml') as {
	domain: string;
	description: string;
	connect: { check: { op: string; args: object } };
	examples: Record<string, { path: string; args: object }>;
	apiExamples: Record<string, { args: object }>;
	apiNotes: Record<string, string>;
};
const inputs = Object.fromEntries(
	Object.entries(pixabayEndpointSchemas).map(([id, { input }]) => [id, input]),
);

describe('plugin-docs.yaml', () => {
	it('names the vendor domain for the catalog icon', () => {
		expect(docs.domain).toBe('pixabay.com');
	});

	it('has an example and a note for every operation, and no other', () => {
		const ids = Object.keys(inputs).sort();
		expect(Object.keys(docs.apiExamples).sort()).toEqual(ids);
		expect(Object.keys(docs.apiNotes).sort()).toEqual(ids);
	});

	it('gives arguments every input schema accepts', () => {
		const given = [
			...Object.entries(docs.apiExamples).map(([op, { args }]) => ({
				op,
				args,
			})),
			...Object.values(docs.examples).map(({ path, args }) => ({
				op: path,
				args,
			})),
			docs.connect.check,
		];
		expect(
			given.filter(({ op, args }) => !inputs[op]?.safeParse(args).success),
		).toEqual([]);
	});

	it('describes the package the same way npm does', () => {
		expect(require('./package.json').description).toBe(docs.description);
	});
});

describe('the plugin', () => {
	it('only reads, and stores no records of its own', () => {
		const levels = Object.values(pixabay().endpointMeta ?? {}).map(
			(meta) => meta?.riskLevel,
		);
		expect(levels).toEqual(Array(6).fill('read'));
		expect(PixabaySchema.entities).toEqual({});
	});
});
