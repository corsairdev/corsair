import { gustoEndpointMeta } from './endpoints/catalog';
import {
	GustoManifestSchema,
	gustoDefinitions,
	gustoManifest,
	gustoOperations,
} from './endpoints/manifest';
import {
	getGustoInputSchema,
	getGustoOutputSchema,
	getGustoResponseBodySchema,
} from './endpoints/openapi-schema';
import { GUSTO_OPERATION_IDS } from './endpoints/operation-types';

const ids = gustoOperations.map((operation) => operation.id);
const OPERATION_COUNT = 124;

describe('gusto-manifest.json', () => {
	it('matches the manifest schema', () => {
		expect(
			GustoManifestSchema.safeParse(gustoManifest).error?.issues ?? [],
		).toEqual([]);
	});

	it(`has ${OPERATION_COUNT} operations, one per id and route`, () => {
		expect(ids).toHaveLength(OPERATION_COUNT);
		expect(new Set(ids).size).toBe(OPERATION_COUNT);
		expect([...GUSTO_OPERATION_IDS].sort()).toEqual([...ids].sort());
		const routes = new Set(gustoOperations.map((o) => `${o.method} ${o.path}`));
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
					!(inner in gustoDefinitions)
				) {
					missing.add(inner);
				}
				visit(inner);
			}
		};
		visit(gustoManifest);
		expect([...missing]).toEqual([]);
	});

	it('marks every path parameter required', () => {
		const loose: string[] = [];
		for (const operation of gustoOperations) {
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
						schema['x-corsair-in'] === 'path' && name === wire,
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
				getGustoInputSchema(id);
				getGustoOutputSchema(id);
			} catch (error) {
				failed.push(`${id}: ${(error as Error).message}`);
			}
		}
		expect(failed).toEqual([]);
	});

	it('requires path parameters', () => {
		const withPath = gustoOperations.filter((o) => /\{[\w.-]+\}/.test(o.path));
		expect(withPath.length).toBeGreaterThan(0);
		// Each path parameter is reported missing at its own path, so dropping one
		// requirement fails even while another path parameter is still required.
		const loose: string[] = [];
		for (const operation of withPath) {
			const result = getGustoInputSchema(operation.id).safeParse({});
			const missing = new Set(
				result.success
					? []
					: result.error.issues.map((issue) => String(issue.path[0])),
			);
			const properties = (operation.input.properties ?? {}) as Record<
				string,
				// `unknown` because property schemas are raw JSON Schema documents.
				Record<string, unknown>
			>;
			for (const [name, schema] of Object.entries(properties)) {
				if (schema['x-corsair-in'] === 'path' && !missing.has(name)) {
					loose.push(`${operation.id}.${name}`);
				}
			}
		}
		expect(loose).toEqual([]);
	});

	it('refuses unknown keys on body-less routes', () => {
		const bodiless = gustoOperations.filter((o) => o.request === 'none');
		expect(bodiless.length).toBeGreaterThan(0);
		const open = bodiless
			.filter(
				(o) =>
					!getGustoInputSchema(o.id)
						.safeParse({ __not_a_field__: 1 })
						.error?.issues.some((issue) => issue.code === 'unrecognized_keys'),
			)
			.map((o) => o.id);
		expect(open).toEqual([]);
	});

	it('parses JSON responses leniently: unknown fields pass', () => {
		const objects = gustoOperations.filter((o) => {
			const output = o.output ?? {};
			const resolved =
				typeof output.$ref === 'string'
					? (gustoDefinitions[output.$ref] ?? {})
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
				const parsed = getGustoResponseBodySchema(o.id).safeParse({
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
		const deletes = gustoOperations.filter((o) => o.method === 'DELETE');
		expect(deletes.length).toBeGreaterThan(0);
		const wrong = deletes
			.filter(
				(o) =>
					gustoEndpointMeta[o.id as keyof typeof gustoEndpointMeta]
						.riskLevel !== 'destructive',
			)
			.map((o) => o.id);
		expect(wrong).toEqual([]);
	});

	it('rates every non-GET operation above read, except the listed POST reads', () => {
		const reads = gustoOperations
			.filter(
				(o) =>
					o.method !== 'GET' &&
					gustoEndpointMeta[o.id as keyof typeof gustoEndpointMeta]
						.riskLevel === 'read',
			)
			.map((o) => o.id)
			.sort();
		expect(reads).toEqual([
			'payrolls.calculateAccruingTimeOff',
			'reports.createGeneralLedger',
		]);
	});

	it('gives every operation a description', () => {
		const missing = ids.filter(
			(id) =>
				(
					gustoEndpointMeta[id as keyof typeof gustoEndpointMeta].description ??
					''
				).length < 20,
		);
		expect(missing).toEqual([]);
	});
});
