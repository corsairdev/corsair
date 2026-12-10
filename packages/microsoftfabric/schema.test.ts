import {
	microsoftfabricEndpointMeta,
	microsoftfabricEndpointSchemas,
	microsoftfabricEndpointsNested,
} from './endpoints/catalog';
import {
	MicrosoftFabricManifestSchema,
	microsoftfabricManifest,
	microsoftfabricOperations,
} from './endpoints/manifest';
import {
	getMicrosoftFabricInputSchema,
	microsoftfabricInputFields,
} from './endpoints/openapi-schema';

// jest-yaml-transform turns the yaml into a plain object.
const docs = require('./plugin-docs.yaml') as {
	// `unknown` because example args are free-form YAML values.
	apiExamples: Record<string, { args: Record<string, unknown> }>;
};

const ids = microsoftfabricOperations.map((operation) => operation.id).sort();

/** Actions that only read, whatever the method (a POST search, a definition export, ML scoring). */
const READ_ACTION =
	/^(get|list|search|retrieve|amIInScope|discover|preview|preflight|query|executeQuery|check|test|format|download|export|bulkExport|nlToKql|score)/;

describe('manifest and catalog', () => {
	it('parses with the manifest schema', () => {
		expect(
			MicrosoftFabricManifestSchema.safeParse(microsoftfabricManifest).success,
		).toBe(true);
	});

	it('has meta, schemas and an endpoint for every operation and nothing else', () => {
		const nested = Object.entries(microsoftfabricEndpointsNested).flatMap(
			([group, actions]) =>
				Object.keys(actions).map((action) => `${group}.${action}`),
		);
		expect(nested.sort()).toEqual(ids);
		expect(Object.keys(microsoftfabricEndpointMeta).sort()).toEqual(ids);
		expect(Object.keys(microsoftfabricEndpointSchemas).sort()).toEqual(ids);
		expect(ids).toHaveLength(892);
	});

	it('names every operation group.action with at most three segments', () => {
		for (const id of ids) {
			expect(id).toMatch(/^[a-z][A-Za-z]*\.[a-z][A-Za-z]*$/);
		}
	});

	it('knows where every input field goes', () => {
		for (const id of ids) {
			expect(() => microsoftfabricInputFields(id)).not.toThrow();
		}
	});
});

describe('risk levels', () => {
	it('rates every DELETE destructive', () => {
		const deletes = microsoftfabricOperations.filter(
			(operation) => operation.method === 'DELETE',
		);
		expect(deletes.length).toBeGreaterThan(100);
		for (const operation of deletes) {
			expect({
				id: operation.id,
				risk: microsoftfabricEndpointMeta[
					operation.id as keyof typeof microsoftfabricEndpointMeta
				].riskLevel,
			}).toEqual({ id: operation.id, risk: 'destructive' });
		}
	});

	it('rates a non-GET read only when its action only reads', () => {
		const misrated = microsoftfabricOperations
			.filter((operation) => operation.method !== 'GET')
			.filter(
				(operation) =>
					microsoftfabricEndpointMeta[
						operation.id as keyof typeof microsoftfabricEndpointMeta
					].riskLevel === 'read',
			)
			.filter(
				(operation) => !READ_ACTION.test(operation.id.split('.')[1] ?? ''),
			)
			.map((operation) => operation.id);
		expect(misrated).toEqual([]);
	});
});

describe('input schemas', () => {
	it('refuse an unknown top-level key on every operation (Y36)', () => {
		const accepted = ids.filter(
			(id) =>
				getMicrosoftFabricInputSchema(id).safeParse({
					...(docs.apiExamples[id]?.args ?? {}),
					unexpectedField: 'x',
				}).success,
		);
		expect(accepted).toEqual([]);
	});

	it('refuse an unknown key inside a declared request object', () => {
		const parsed = getMicrosoftFabricInputSchema('lakehouses.create').safeParse(
			{
				workspaceId: 'cfafbeb1-8037-4d0c-896e-a46fb27ff229',
				displayName: 'Lakehouse_1',
				creationPayload: { enableSchemas: true, enableSchema: true },
			},
		);
		expect(parsed.success).toBe(false);
	});

	it('take free-form objects where Fabric defines the keys per item type', () => {
		const parsed = getMicrosoftFabricInputSchema('jobs.run').safeParse({
			workspaceId: '4b218778-e7a5-4d73-8187-f10824047715',
			itemId: '431e8d7b-4a95-4c02-8ccd-6faef5ba1bd7',
			jobType: 'DefaultJob',
			executionData: {
				tableName: 'Table1',
				optimizeSettings: { vOrder: true },
			},
		});
		expect(parsed.success).toBe(true);
	});
});
