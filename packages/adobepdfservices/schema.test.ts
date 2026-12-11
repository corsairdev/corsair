import { adobepdfservicesEndpointMeta } from './endpoints/catalog';
import {
	AdobePdfServicesManifestSchema,
	adobepdfservicesDefinitions,
	adobepdfservicesManifest,
	adobepdfservicesOperations,
} from './endpoints/manifest';
import {
	getAdobePdfServicesInputSchema,
	getAdobePdfServicesOutputSchema,
} from './endpoints/openapi-schema';
import { ADOBEPDFSERVICES_OPERATION_IDS } from './endpoints/operation-types';

const ids = adobepdfservicesOperations.map((operation) => operation.id);
const OPERATION_COUNT = 49;

describe('adobepdfservices-manifest.json', () => {
	it('matches the manifest schema', () => {
		expect(
			AdobePdfServicesManifestSchema.safeParse(adobepdfservicesManifest).error
				?.issues ?? [],
		).toEqual([]);
	});

	it(`has ${OPERATION_COUNT} operations, one per id and route`, () => {
		expect(ids).toHaveLength(OPERATION_COUNT);
		expect(new Set(ids).size).toBe(OPERATION_COUNT);
		expect([...ADOBEPDFSERVICES_OPERATION_IDS].sort()).toEqual([...ids].sort());
		const routes = new Set(
			adobepdfservicesOperations.map((o) => `${o.method} ${o.path}`),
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
					!(inner in adobepdfservicesDefinitions)
				) {
					missing.add(inner);
				}
				visit(inner);
			}
		};
		visit(adobepdfservicesManifest);
		expect([...missing]).toEqual([]);
	});

	it('marks every path parameter required', () => {
		const loose: string[] = [];
		for (const operation of adobepdfservicesOperations) {
			const properties = (operation.input.properties ?? {}) as Record<
				string,
				// `unknown` because property schemas are raw JSON Schema documents.
				Record<string, unknown>
			>;
			const required = new Set(
				(operation.input.required as string[] | undefined) ?? [],
			);
			for (const [name, schema] of Object.entries(properties)) {
				if (schema['x-corsair-in'] === 'path' && !required.has(name)) {
					loose.push(`${operation.id}.${name}`);
				}
			}
			for (const match of operation.path.matchAll(/\{(\w+)\}/g)) {
				const wire = match[1];
				const declared = Object.entries(properties).some(
					([name, schema]) =>
						schema['x-corsair-in'] === 'path' &&
						(schema['x-corsair-name'] ?? name) === wire,
				);
				if (!declared) loose.push(`${operation.id}: {${wire}} undeclared`);
			}
		}
		expect(loose).toEqual([]);
	});
});

describe('schemas', () => {
	it('builds every input and output schema', () => {
		const failed: string[] = [];
		for (const id of ids) {
			try {
				getAdobePdfServicesInputSchema(id);
				getAdobePdfServicesOutputSchema(id);
			} catch (error) {
				failed.push(`${id}: ${(error as Error).message}`);
			}
		}
		expect(failed).toEqual([]);
	});

	it('requires path parameters and refuses unknown keys on body-less routes', () => {
		for (const operation of adobepdfservicesOperations) {
			if (operation.request !== 'none') continue;
			const schema = getAdobePdfServicesInputSchema(operation.id);
			if (/\{[\w.-]+\}/.test(operation.path)) {
				expect(schema.safeParse({}).success).toBe(false);
			}
			const result = schema.safeParse({ __not_a_field__: 1 });
			expect(result.error?.issues.map((issue) => issue.code)).toContain(
				'unrecognized_keys',
			);
		}
	});

	it('parses JSON responses leniently: unknown fields pass', () => {
		const failed: string[] = [];
		for (const operation of adobepdfservicesOperations) {
			if (operation.response !== 'json') continue;
			if (operation.id.endsWith('.submit')) continue;
			const output = operation.output ?? {};
			const resolved =
				typeof output.$ref === 'string'
					? (adobepdfservicesDefinitions[output.$ref] ?? {})
					: output;
			if (resolved.type !== 'object' || !resolved.properties) continue;
			const parsed = getAdobePdfServicesOutputSchema(operation.id).safeParse({
				__added_later__: { nested: true },
			});
			if (!parsed.success) failed.push(operation.id);
			else
				expect(parsed.data).toMatchObject({
					__added_later__: { nested: true },
				});
		}
		expect(failed).toEqual([]);
	});

	it('validates fields in the failed job status branch', () => {
		const schema = getAdobePdfServicesOutputSchema('compressPdf.getStatus');
		expect(schema.safeParse({ status: 'failed', error: 42 }).success).toBe(
			false,
		);
		expect(
			schema.safeParse({
				status: 'failed',
				error: { code: 'CORRUPT_DOCUMENT' },
			}).success,
		).toBe(true);
		expect(schema.safeParse({ status: 'queued' }).success).toBe(true);
	});

	it('requires every external Combine PDF item to have an input', () => {
		const schema = getAdobePdfServicesInputSchema('combinePdf.submit');
		expect(schema.safeParse({ job: { inputs: [{}, {}] } }).success).toBe(false);
		expect(
			schema.safeParse({
				job: {
					inputs: [{ input: { uri: 'https://example.com/example.pdf' } }],
				},
			}).success,
		).toBe(true);
	});

	it.each([[{}], [[{ section: {} }]]])(
		'accepts documented fragment forms in both modes',
		(fragments) => {
			const schema = getAdobePdfServicesInputSchema(
				'documentGeneration.submit',
			);
			expect(
				schema.safeParse({
					job: {
						assetID: 'urn:aaid:AS:UE1:example',
						jsonDataForMerge: {},
						fragments,
					},
				}).success,
			).toBe(true);
			expect(
				schema.safeParse({
					job: {
						input: { uri: 'https://example.com/template.docx' },
						params: { jsonDataForMerge: {}, fragments },
					},
				}).success,
			).toBe(true);
		},
	);
});

describe('risk levels (R8)', () => {
	it('marks every DELETE destructive', () => {
		const wrong = adobepdfservicesOperations
			.filter((o) => o.method === 'DELETE')
			.filter(
				(o) =>
					String(
						adobepdfservicesEndpointMeta[
							o.id as keyof typeof adobepdfservicesEndpointMeta
						].riskLevel,
					) !== 'destructive',
			)
			.map((o) => o.id);
		expect(wrong).toEqual([]);
	});

	it('marks every non-GET route other than the read POSTs as a change', () => {
		// Routes that only read although they are not a GET (a search sent as POST).
		const readPosts: string[] = [];
		const wrong = adobepdfservicesOperations
			.filter((o) => o.method !== 'GET' && !readPosts.includes(o.id))
			.filter(
				(o) =>
					adobepdfservicesEndpointMeta[
						o.id as keyof typeof adobepdfservicesEndpointMeta
					].riskLevel === 'read',
			)
			.map((o) => o.id);
		expect(wrong).toEqual([]);
	});

	it('gives every operation a description', () => {
		const missing = ids.filter(
			(id) =>
				(
					adobepdfservicesEndpointMeta[
						id as keyof typeof adobepdfservicesEndpointMeta
					].description ?? ''
				).length < 20,
		);
		expect(missing).toEqual([]);
	});
});
