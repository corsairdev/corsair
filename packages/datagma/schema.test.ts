import { datagmaEndpointMeta } from './endpoints/catalog';
import {
	DatagmaManifestSchema,
	datagmaDefinitions,
	datagmaManifest,
	datagmaOperations,
} from './endpoints/manifest';
import {
	getDatagmaInputSchema,
	getDatagmaOutputSchema,
} from './endpoints/openapi-schema';
import { DATAGMA_OPERATION_IDS } from './endpoints/operation-types';

const ids = datagmaOperations.map((operation) => operation.id);
const OPERATION_COUNT = 13;

describe('datagma-manifest.json', () => {
	it('matches the manifest schema', () => {
		expect(
			DatagmaManifestSchema.safeParse(datagmaManifest).error?.issues ?? [],
		).toEqual([]);
	});

	it(`has ${OPERATION_COUNT} operations, one per id and route`, () => {
		expect(ids).toHaveLength(OPERATION_COUNT);
		expect(new Set(ids).size).toBe(OPERATION_COUNT);
		expect([...DATAGMA_OPERATION_IDS].sort()).toEqual([...ids].sort());
		const routes = new Set(
			datagmaOperations.map((o) => `${o.method} ${o.path}`),
		);
		expect(routes.size).toBe(OPERATION_COUNT);
	});

	it('resolves every schema reference', () => {
		const missing = new Set<string>();
		// `unknown` because the walk covers raw JSON Schema documents.
		const visit = (value: unknown) => {
			if (Array.isArray(value)) return value.forEach(visit);
			if (typeof value !== 'object' || value === null) return;
			for (const [key, inner] of Object.entries(value)) {
				if (
					key === '$ref' &&
					typeof inner === 'string' &&
					!(inner in datagmaDefinitions)
				) {
					missing.add(inner);
				}
				visit(inner);
			}
		};
		visit(datagmaManifest);
		expect([...missing]).toEqual([]);
	});
});

describe('schemas', () => {
	it('builds every input and output schema', () => {
		const failed: string[] = [];
		for (const id of ids) {
			try {
				getDatagmaInputSchema(id);
				getDatagmaOutputSchema(id);
			} catch (error) {
				failed.push(`${id}: ${(error as Error).message}`);
			}
		}
		expect(failed).toEqual([]);
	});
});

describe('risk levels (R8)', () => {
	it('gives every operation a description', () => {
		const missing = ids.filter(
			(id) =>
				(
					datagmaEndpointMeta[id as keyof typeof datagmaEndpointMeta]
						.description ?? ''
				).length < 20,
		);
		expect(missing).toEqual([]);
	});
});
