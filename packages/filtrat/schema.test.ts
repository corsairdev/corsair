import { filtratEndpointMeta } from './endpoints/catalog';
import {
	FiltratManifestSchema,
	filtratDefinitions,
	filtratManifest,
	filtratOperations,
} from './endpoints/manifest';
import {
	getFiltratInputSchema,
	getFiltratOutputSchema,
} from './endpoints/openapi-schema';
import { FILTRAT_OPERATION_IDS } from './endpoints/operation-types';

const ids = filtratOperations.map((operation) => operation.id);
const OPERATION_COUNT = 199;

describe('filtrat-manifest.json', () => {
	it('matches the manifest schema', () => {
		expect(
			FiltratManifestSchema.safeParse(filtratManifest).error?.issues ?? [],
		).toEqual([]);
	});

	it(`has ${OPERATION_COUNT} operations, one per id and route`, () => {
		expect(ids).toHaveLength(OPERATION_COUNT);
		expect(new Set(ids).size).toBe(OPERATION_COUNT);
		expect([...FILTRAT_OPERATION_IDS].sort()).toEqual([...ids].sort());
		const routes = new Set(
			filtratOperations.map((o) => `${o.method} ${o.path}`),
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
					!(inner in filtratDefinitions)
				) {
					missing.add(inner);
				}
				visit(inner);
			}
		};
		visit(filtratManifest);
		expect([...missing]).toEqual([]);
	});

	it('marks every path parameter required', () => {
		const loose: string[] = [];
		for (const operation of filtratOperations) {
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
				getFiltratInputSchema(id);
				getFiltratOutputSchema(id);
			} catch (error) {
				failed.push(`${id}: ${(error as Error).message}`);
			}
		}
		expect(failed).toEqual([]);
	});

	it('requires path parameters and refuses unknown keys on body-less routes', () => {
		for (const operation of filtratOperations) {
			if (operation.request !== 'none') continue;
			const schema = getFiltratInputSchema(operation.id);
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
		for (const operation of filtratOperations) {
			if (operation.response !== 'json') continue;
			const output = operation.output ?? {};
			const resolved =
				typeof output.$ref === 'string'
					? (filtratDefinitions[output.$ref] ?? {})
					: output;
			if (resolved.type !== 'object' || !resolved.properties) continue;
			const parsed = getFiltratOutputSchema(operation.id).safeParse({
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
		const wrong = filtratOperations
			.filter((o) => o.method === 'DELETE')
			.filter(
				(o) =>
					String(
						filtratEndpointMeta[o.id as keyof typeof filtratEndpointMeta]
							.riskLevel,
					) !== 'destructive',
			)
			.map((o) => o.id);
		expect(wrong).toEqual([]);
	});

	it('marks every non-GET route other than the read POSTs as a change', () => {
		// Routes that only read although they are not a GET (a search sent as POST).
		const readPosts: string[] = [
			'companies.findProfile',
			'companyLists.companyLookupEstimate',
			'domains.inspect',
			'domains.lookup',
			'emails.find',
			'emails.findByProfile',
			'emails.verify',
			'enrichmentJobs.estimate',
			'exclusions.check',
			'finderJobs.previewRefind',
			'leadImports.estimateFile',
			'leadImports.previewFile',
			'linkedin.getCompany',
			'linkedin.getProfile',
			'linkedinSearch.companies',
			'profileJobs.preview',
			'profiles.findByEmail',
			'verificationJobs.previewReverification',
		];
		const wrong = filtratOperations
			.filter((o) => o.method !== 'GET' && !readPosts.includes(o.id))
			.filter(
				(o) =>
					filtratEndpointMeta[o.id as keyof typeof filtratEndpointMeta]
						.riskLevel === 'read',
			)
			.map((o) => o.id);
		expect(wrong).toEqual([]);
	});

	it('gives every operation a description', () => {
		const missing = ids.filter(
			(id) =>
				(
					filtratEndpointMeta[id as keyof typeof filtratEndpointMeta]
						.description ?? ''
				).length < 20,
		);
		expect(missing).toEqual([]);
	});
});
