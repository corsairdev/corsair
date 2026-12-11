import {
	microsoftdataverseEndpointMeta,
	microsoftdataverseEndpointSchemas,
	microsoftdataverseEndpointsNested,
} from './endpoints/catalog';
import type { DataverseOperationId } from './endpoints/definitions';
import { dataverseOperations } from './endpoints/definitions';

const documented = require('./__fixtures__/documented-responses.json') as {
	examples: { operation: DataverseOperationId; body: unknown }[];
};
// jest-yaml-transform turns the yaml into a plain object.
const docs = require('./plugin-docs.yaml') as {
	// `unknown` because example args are free-form YAML values.
	apiExamples: Record<DataverseOperationId, { args: Record<string, unknown> }>;
};

const ids = Object.keys(dataverseOperations) as DataverseOperationId[];
const ORIGIN = 'https://contoso.crm.dynamics.com';

describe('operation catalog', () => {
	it('has meta and schemas for every operation, and nothing else', () => {
		const nested = Object.entries(microsoftdataverseEndpointsNested).flatMap(
			([group, ops]) => Object.keys(ops).map((action) => `${group}.${action}`),
		);
		expect(nested.sort()).toEqual([...ids].sort());
		expect(Object.keys(microsoftdataverseEndpointMeta).sort()).toEqual(
			[...ids].sort(),
		);
		expect(Object.keys(microsoftdataverseEndpointSchemas).sort()).toEqual(
			[...ids].sort(),
		);
		expect(ids).toHaveLength(35);
	});

	it('rates no operation that sends anything but GET as read, except Dataverse search', async () => {
		const readPosts: string[] = [];
		for (const id of ids) {
			const definition = dataverseOperations[id];
			const args = definition.input.parse(docs.apiExamples[id].args);
			// `never` because each builder takes its own validated input type.
			const request = await definition.build(args as never, { origin: ORIGIN });
			if (
				request.method !== 'GET' &&
				microsoftdataverseEndpointMeta[id].riskLevel === 'read'
			) {
				readPosts.push(id);
			}
		}
		expect(readPosts.sort()).toEqual([
			'search.autocomplete',
			'search.query',
			'search.suggest',
		]);
	});

	it('refuses an unknown top-level key on every operation', () => {
		const accepted: string[] = [];
		for (const id of ids) {
			const args = { ...docs.apiExamples[id].args, unexpectedField: 'x' };
			if (dataverseOperations[id].input.safeParse(args).success)
				accepted.push(id);
		}
		expect(accepted).toEqual([]);
	});

	it('parses every documented 2xx response with its output schema', () => {
		expect(documented.examples.length).toBeGreaterThanOrEqual(4);
		for (const example of documented.examples) {
			const parsed = dataverseOperations[example.operation].output.safeParse(
				example.body,
			);
			expect({ operation: example.operation, success: parsed.success }).toEqual(
				{
					operation: example.operation,
					success: true,
				},
			);
		}
	});
});
