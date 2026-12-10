import { blitzapiEndpointMeta } from './endpoints/catalog';
import {
	BlitzApiManifestSchema,
	blitzapiDefinitions,
	blitzapiManifest,
	blitzapiOperations,
} from './endpoints/manifest';
import {
	getBlitzApiInputSchema,
	getBlitzApiOutputSchema,
} from './endpoints/openapi-schema';
import { BLITZAPI_OPERATION_IDS } from './endpoints/operation-types';

const ids = blitzapiOperations.map((operation) => operation.id);
const OPERATION_COUNT = 25;

describe('blitzapi-manifest.json', () => {
	it('matches the manifest schema', () => {
		expect(
			BlitzApiManifestSchema.safeParse(blitzapiManifest).error?.issues ?? [],
		).toEqual([]);
	});

	it(`has ${OPERATION_COUNT} operations, one per id and route`, () => {
		expect(ids).toHaveLength(OPERATION_COUNT);
		expect(new Set(ids).size).toBe(OPERATION_COUNT);
		expect([...BLITZAPI_OPERATION_IDS].sort()).toEqual([...ids].sort());
		const routes = new Set(
			blitzapiOperations.map((o) => `${o.method} ${o.path}`),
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
					!(inner in blitzapiDefinitions)
				) {
					missing.add(inner);
				}
				visit(inner);
			}
		};
		visit(blitzapiManifest);
		expect([...missing]).toEqual([]);
	});
});

describe('schemas', () => {
	it('builds every input and output schema', () => {
		const failed: string[] = [];
		for (const id of ids) {
			try {
				getBlitzApiInputSchema(id);
				getBlitzApiOutputSchema(id);
			} catch (error) {
				failed.push(`${id}: ${(error as Error).message}`);
			}
		}
		expect(failed).toEqual([]);
	});

	it('caps search requests at 100 results', () => {
		expect(
			getBlitzApiInputSchema('search.findPeople').safeParse({
				max_results: 101,
			}).success,
		).toBe(false);
	});

	it('rejects undocumented nested filters', () => {
		expect(
			getBlitzApiInputSchema('search.findCompanies').safeParse({
				company: { unknown_filter: true },
			}).success,
		).toBe(false);
	});

	it('requires the message and contact when submitting feedback', () => {
		expect(
			getBlitzApiInputSchema('feedback.send').safeParse({ subject: 'Issue' })
				.success,
		).toBe(false);
		expect(blitzapiEndpointMeta['feedback.send'].riskLevel).toBe('destructive');
	});
});
