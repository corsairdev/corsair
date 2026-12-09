import { cometapiEndpointMeta } from './endpoints/catalog';
import {
	CometApiManifestSchema,
	cometapiDefinitions,
	cometapiManifest,
	cometapiOperations,
} from './endpoints/manifest';
import {
	getCometApiInputSchema,
	getCometApiOutputSchema,
} from './endpoints/openapi-schema';
import { COMETAPI_OPERATION_IDS } from './endpoints/operation-types';

const ids = cometapiOperations.map((operation) => operation.id);
const OPERATION_COUNT = 76;

describe('cometapi-manifest.json', () => {
	it('matches the manifest schema', () => {
		expect(
			CometApiManifestSchema.safeParse(cometapiManifest).error?.issues ?? [],
		).toEqual([]);
	});

	it(`has ${OPERATION_COUNT} operations, one per id and route`, () => {
		expect(ids).toHaveLength(OPERATION_COUNT);
		expect(new Set(ids).size).toBe(OPERATION_COUNT);
		expect([...COMETAPI_OPERATION_IDS].sort()).toEqual([...ids].sort());
		const routes = new Set(
			cometapiOperations.map((o) => `${o.method} ${o.path}`),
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
					!(inner in cometapiDefinitions)
				) {
					missing.add(inner);
				}
				visit(inner);
			}
		};
		visit(cometapiManifest);
		expect([...missing]).toEqual([]);
	});

	it('marks every path parameter required', () => {
		const loose: string[] = [];
		for (const operation of cometapiOperations) {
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
				getCometApiInputSchema(id);
				getCometApiOutputSchema(id);
			} catch (error) {
				failed.push(`${id}: ${(error as Error).message}`);
			}
		}
		expect(failed).toEqual([]);
	});

	it('requires path parameters and refuses unknown keys on body-less routes', () => {
		for (const operation of cometapiOperations) {
			if (operation.request !== 'none') continue;
			const schema = getCometApiInputSchema(operation.id);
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
		for (const operation of cometapiOperations) {
			if (operation.response !== 'json') continue;
			const output = operation.output ?? {};
			const resolved =
				typeof output.$ref === 'string'
					? (cometapiDefinitions[output.$ref] ?? {})
					: output;
			if (resolved.type !== 'object' || !resolved.properties) continue;
			const parsed = getCometApiOutputSchema(operation.id).safeParse({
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
});

describe('risk levels (R8)', () => {
	it('marks every DELETE destructive', () => {
		const wrong = cometapiOperations
			.filter((o) => o.method === 'DELETE')
			.filter(
				(o) =>
					String(
						cometapiEndpointMeta[o.id as keyof typeof cometapiEndpointMeta]
							.riskLevel,
					) !== 'destructive',
			)
			.map((o) => o.id);
		expect(wrong).toEqual([]);
	});

	it('marks every non-GET route other than the read POSTs as a change', () => {
		// Routes that only read although they are not a GET (a search sent as POST).
		const readPosts: string[] = [];
		const wrong = cometapiOperations
			.filter((o) => o.method !== 'GET' && !readPosts.includes(o.id))
			.filter(
				(o) =>
					cometapiEndpointMeta[o.id as keyof typeof cometapiEndpointMeta]
						.riskLevel === 'read',
			)
			.map((o) => o.id);
		expect(wrong).toEqual([]);
	});

	it('marks every GET read, except the reads that return live credentials', () => {
		// Reads whose response carries a secret in plain text (rule X6).
		const readsAboveRead = [
			'assetGroups.get',
			'assetGroups.getVerification',
			'assetGroups.list',
			'assets.get',
			'assets.list',
			'flux.get',
			'grokVideos.get',
			'images.get',
			'klingImages.getOmni',
			'klingModelRoutes.get',
			'klingTasks.get',
			'klingVideos.getOmni',
			'replicate.getPrediction',
			'runway.get',
			'videos.download',
			'videos.get',
		];
		const wrong = cometapiOperations
			.filter((o) => o.method === 'GET' && !readsAboveRead.includes(o.id))
			.filter(
				(o) =>
					String(
						cometapiEndpointMeta[o.id as keyof typeof cometapiEndpointMeta]
							.riskLevel,
					) !== 'read',
			)
			.map((o) => o.id);
		expect(wrong).toEqual([]);
	});

	it('gives every operation a description', () => {
		const missing = ids.filter(
			(id) =>
				(
					cometapiEndpointMeta[id as keyof typeof cometapiEndpointMeta]
						.description ?? ''
				).length < 20,
		);
		expect(missing).toEqual([]);
	});
});
