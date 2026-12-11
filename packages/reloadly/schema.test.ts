import { reloadlyEndpointMeta } from './endpoints/catalog';
import {
	ReloadlyManifestSchema,
	reloadlyDefinitions,
	reloadlyManifest,
	reloadlyOperations,
} from './endpoints/manifest';
import {
	getReloadlyInputSchema,
	getReloadlyOutputSchema,
} from './endpoints/openapi-schema';
import { RELOADLY_OPERATION_IDS } from './endpoints/operation-types';

const ids = reloadlyOperations.map((operation) => operation.id);
const OPERATION_COUNT = 41;

describe('reloadly-manifest.json', () => {
	it('matches the manifest schema', () => {
		expect(
			ReloadlyManifestSchema.safeParse(reloadlyManifest).error?.issues ?? [],
		).toEqual([]);
	});

	it(`has ${OPERATION_COUNT} operations, one per id and product route`, () => {
		expect(ids).toHaveLength(OPERATION_COUNT);
		expect(new Set(ids).size).toBe(OPERATION_COUNT);
		expect([...RELOADLY_OPERATION_IDS].sort()).toEqual([...ids].sort());
		const routes = new Set(
			reloadlyOperations.map(
				(o) => `${o.id.split('.')[0]} ${o.method} ${o.path}`,
			),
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
					!Object.hasOwn(reloadlyDefinitions, inner)
				) {
					missing.add(inner);
				}
				visit(inner);
			}
		};
		visit(reloadlyManifest);
		expect([...missing]).toEqual([]);
	});

	it('marks every path parameter required', () => {
		const loose: string[] = [];
		for (const operation of reloadlyOperations) {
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
			for (const match of operation.path.matchAll(/\{([^}]+)\}/g)) {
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
				getReloadlyInputSchema(id);
				getReloadlyOutputSchema(id);
			} catch (error) {
				failed.push(`${id}: ${(error as Error).message}`);
			}
		}
		expect(failed).toEqual([]);
	});

	it('requires path parameters and refuses unknown keys on body-less routes', () => {
		for (const operation of reloadlyOperations) {
			if (operation.request !== 'none') continue;
			const schema = getReloadlyInputSchema(operation.id);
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
		for (const operation of reloadlyOperations) {
			if (operation.response !== 'json') continue;
			const output = operation.output ?? {};
			const resolved =
				typeof output.$ref === 'string'
					? (reloadlyDefinitions[output.$ref] ?? {})
					: output;
			if (resolved.type !== 'object' || !resolved.properties) continue;
			const parsed = getReloadlyOutputSchema(operation.id).safeParse({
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
		const wrong = reloadlyOperations
			.filter((o) => o.method === 'DELETE')
			.filter(
				(o) =>
					String(
						reloadlyEndpointMeta[o.id as keyof typeof reloadlyEndpointMeta]
							.riskLevel,
					) !== 'destructive',
			)
			.map((o) => o.id);
		expect(wrong).toEqual([]);
	});

	it('marks every non-GET route other than the read POSTs as a change', () => {
		// Routes that only read although they are not a GET (a search sent as POST).
		const readPosts: string[] = ['airtime.getFxRate'];
		const wrong = reloadlyOperations
			.filter((o) => o.method !== 'GET' && !readPosts.includes(o.id))
			.filter(
				(o) =>
					reloadlyEndpointMeta[o.id as keyof typeof reloadlyEndpointMeta]
						.riskLevel === 'read',
			)
			.map((o) => o.id);
		expect(wrong).toEqual([]);
	});

	it('gives every operation a description', () => {
		const missing = ids.filter(
			(id) =>
				(
					reloadlyEndpointMeta[id as keyof typeof reloadlyEndpointMeta]
						.description ?? ''
				).length < 20,
		);
		expect(missing).toEqual([]);
	});
});
