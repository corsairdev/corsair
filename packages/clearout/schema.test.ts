import { clearoutEndpointMeta } from './endpoints/catalog';
import {
	ClearoutManifestSchema,
	clearoutDefinitions,
	clearoutManifest,
	clearoutOperations,
} from './endpoints/manifest';
import {
	getClearoutInputSchema,
	getClearoutOutputSchema,
} from './endpoints/openapi-schema';
import { CLEAROUT_OPERATION_IDS } from './endpoints/operation-types';

const ids = clearoutOperations.map((operation) => operation.id);
const OPERATION_COUNT = 31;

describe('clearout-manifest.json', () => {
	it('matches the manifest schema', () => {
		expect(
			ClearoutManifestSchema.safeParse(clearoutManifest).error?.issues ?? [],
		).toEqual([]);
	});

	it(`has ${OPERATION_COUNT} operations, one per id and route`, () => {
		expect(ids).toHaveLength(OPERATION_COUNT);
		expect(new Set(ids).size).toBe(OPERATION_COUNT);
		expect([...CLEAROUT_OPERATION_IDS].sort()).toEqual([...ids].sort());
		const routes = new Set(
			clearoutOperations.map((o) => `${o.method} ${o.path}`),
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
					!(inner in clearoutDefinitions)
				) {
					missing.add(inner);
				}
				visit(inner);
			}
		};
		visit(clearoutManifest);
		expect([...missing]).toEqual([]);
	});
});

describe('schemas', () => {
	it('builds every input and output schema', () => {
		const failed: string[] = [];
		for (const id of ids) {
			try {
				getClearoutInputSchema(id);
				getClearoutOutputSchema(id);
			} catch (error) {
				failed.push(`${id}: ${(error as Error).message}`);
			}
		}
		expect(failed).toEqual([]);
	});
});

describe('risk levels (R8)', () => {
	it('marks paid bulk uploads and removals destructive and downloads read', () => {
		for (const group of ['finderLists', 'verificationLists'] as const) {
			for (const action of ['start', 'delete', 'cancel'] as const) {
				expect(clearoutEndpointMeta[`${group}.${action}`].riskLevel).toBe(
					'destructive',
				);
			}
			expect(clearoutEndpointMeta[`${group}.download`].riskLevel).toBe('read');
		}
	});

	it('gives every operation a description', () => {
		const missing = ids.filter(
			(id) =>
				(
					clearoutEndpointMeta[id as keyof typeof clearoutEndpointMeta]
						.description ?? ''
				).length < 20,
		);
		expect(missing).toEqual([]);
	});
});
