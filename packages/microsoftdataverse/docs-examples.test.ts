import type { DataverseOperationId } from './endpoints/definitions';
import { dataverseOperations } from './endpoints/definitions';

// jest-yaml-transform turns the yaml into a plain object.
const docs = require('./plugin-docs.yaml') as {
	domain: string;
	category: string;
	examples: Record<
		string,
		{ path: DataverseOperationId; args: Record<string, unknown> }
	>;
	// `unknown` because example args are free-form YAML values.
	apiExamples: Record<string, { args: Record<string, unknown> }>;
};

const ids = Object.keys(dataverseOperations) as DataverseOperationId[];

/** Operations that take no input at all. */
const NO_INPUT = new Set([
	'optionSets.list',
	'organization.get',
	'organization.getVersion',
	'users.getCurrent',
]);

describe('plugin-docs.yaml', () => {
	it('names the domain and category for the catalog', () => {
		expect(docs.domain).toBe('dynamics.microsoft.com');
		expect(docs.category).toBe('databases');
	});

	it('has one example per operation and nothing else', () => {
		expect(Object.keys(docs.apiExamples).sort()).toEqual([...ids].sort());
	});

	it('gives examples every input schema accepts', () => {
		const failed: string[] = [];
		for (const [id, example] of Object.entries(docs.apiExamples)) {
			const parsed = dataverseOperations[
				id as DataverseOperationId
			].input.safeParse(example.args);
			if (!parsed.success) failed.push(`${id}: ${parsed.error.message}`);
		}
		for (const example of Object.values(docs.examples)) {
			if (
				!dataverseOperations[example.path].input.safeParse(example.args).success
			) {
				failed.push(example.path);
			}
		}
		expect(failed).toEqual([]);
	});

	// Y15: only operations without inputs have empty args; no value is an empty `{}` or `[]`.
	it('has no empty args or values', () => {
		const empty = (value: unknown): boolean =>
			Array.isArray(value)
				? value.length === 0 || value.some(empty)
				: typeof value === 'object' && value !== null
					? Object.keys(value).length === 0 || Object.values(value).some(empty)
					: false;
		const bad = Object.entries(docs.apiExamples)
			.filter(([id, example]) =>
				NO_INPUT.has(id)
					? Object.keys(example.args).length > 0
					: empty(example.args),
			)
			.map(([id]) => id);
		expect(bad).toEqual([]);
	});

	it('has no placeholder values', () => {
		const text = JSON.stringify(docs);
		expect(text).not.toMatch(/\bexample\.com\b|"string"|\bfoo\b|\bTODO\b/);
	});
});
