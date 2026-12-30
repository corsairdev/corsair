import { checkrEndpointMeta } from './endpoints/catalog';
import {
	CheckrManifestSchema,
	checkrDefinitions,
	checkrManifest,
	checkrOperations,
} from './endpoints/manifest';
import {
	getCheckrInputSchema,
	getCheckrOutputSchema,
} from './endpoints/openapi-schema';
import { CHECKR_OPERATION_IDS } from './endpoints/operation-types';

const ids = checkrOperations.map((operation) => operation.id);
const OPERATION_COUNT = 123;

describe('checkr-manifest.json', () => {
	it('matches the manifest schema', () => {
		expect(
			CheckrManifestSchema.safeParse(checkrManifest).error?.issues ?? [],
		).toEqual([]);
	});

	it(`has ${OPERATION_COUNT} operations, one per id and route`, () => {
		expect(ids).toHaveLength(OPERATION_COUNT);
		expect(new Set(ids).size).toBe(OPERATION_COUNT);
		expect([...CHECKR_OPERATION_IDS].sort()).toEqual([...ids].sort());
		const routes = new Set(
			checkrOperations.map((o) => `${o.method} ${o.path}`),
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
					!(inner in checkrDefinitions)
				) {
					missing.add(inner);
				}
				visit(inner);
			}
		};
		visit(checkrManifest);
		expect([...missing]).toEqual([]);
	});

	it('marks every path parameter required', () => {
		const loose: string[] = [];
		for (const operation of checkrOperations) {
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
				getCheckrInputSchema(id);
				getCheckrOutputSchema(id);
			} catch (error) {
				failed.push(`${id}: ${(error as Error).message}`);
			}
		}
		expect(failed).toEqual([]);
	});

	it('requires path parameters', () => {
		const withPath = checkrOperations.filter((o) => /\{[\w.-]+\}/.test(o.path));
		expect(withPath.length).toBeGreaterThan(0);
		const loose = withPath
			.filter((o) => getCheckrInputSchema(o.id).safeParse({}).success)
			.map((o) => o.id);
		expect(loose).toEqual([]);
	});

	it('refuses unknown keys on body-less routes', () => {
		const bodiless = checkrOperations.filter((o) => o.request === 'none');
		expect(bodiless.length).toBeGreaterThan(0);
		const open = bodiless
			.filter(
				(o) =>
					!getCheckrInputSchema(o.id)
						.safeParse({ __not_a_field__: 1 })
						.error?.issues.some((issue) => issue.code === 'unrecognized_keys'),
			)
			.map((o) => o.id);
		expect(open).toEqual([]);
	});

	it('parses JSON responses leniently: unknown fields pass', () => {
		const objects = checkrOperations.filter((o) => {
			const output = o.output ?? {};
			const resolved =
				typeof output.$ref === 'string'
					? (checkrDefinitions[output.$ref] ?? {})
					: output;
			return (
				o.response === 'json' &&
				resolved.type === 'object' &&
				resolved.properties !== undefined
			);
		});
		expect(objects.length).toBeGreaterThan(0);
		const failed = objects
			.filter((o) => {
				const parsed = getCheckrOutputSchema(o.id).safeParse({
					__added_later__: { nested: true },
				});
				return (
					!parsed.success ||
					JSON.stringify(parsed.data).indexOf('__added_later__') === -1
				);
			})
			.map((o) => o.id);
		expect(failed).toEqual([]);
	});
});

describe('risk levels (R8)', () => {
	it('marks every DELETE destructive', () => {
		const deletes = checkrOperations.filter((o) => o.method === 'DELETE');
		expect(deletes.length).toBeGreaterThan(0);
		const wrong = deletes
			.filter(
				(o) =>
					checkrEndpointMeta[o.id as keyof typeof checkrEndpointMeta]
						.riskLevel !== 'destructive',
			)
			.map((o) => o.id);
		expect(wrong).toEqual([]);
	});

	it('rates every non-GET operation above read, except the listed POST reads', () => {
		const reads = checkrOperations
			.filter(
				(o) =>
					o.method !== 'GET' &&
					checkrEndpointMeta[o.id as keyof typeof checkrEndpointMeta]
						.riskLevel === 'read',
			)
			.map((o) => o.id)
			.sort();
		expect(reads).toEqual([]);
	});

	it('gives every operation a description', () => {
		const missing = ids.filter(
			(id) =>
				(
					checkrEndpointMeta[id as keyof typeof checkrEndpointMeta]
						.description ?? ''
				).length < 20,
		);
		expect(missing).toEqual([]);
	});
});
