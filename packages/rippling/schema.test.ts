import { ripplingEndpointMeta } from './endpoints/catalog';
import {
	RipplingManifestSchema,
	ripplingDefinitions,
	ripplingManifest,
	ripplingOperations,
} from './endpoints/manifest';
import {
	getRipplingInputSchema,
	getRipplingOutputSchema,
} from './endpoints/openapi-schema';
import { RIPPLING_OPERATION_IDS } from './endpoints/operation-types';
import { RIPPLING_RECORD_DOWNLOADS } from './transfers';

const ids = ripplingOperations.map((operation) => operation.id);
const OPERATION_COUNT = 274;

describe('rippling-manifest.json', () => {
	it('matches the manifest schema', () => {
		expect(
			RipplingManifestSchema.safeParse(ripplingManifest).error?.issues ?? [],
		).toEqual([]);
	});

	it(`has ${OPERATION_COUNT} operations, one per id and route`, () => {
		expect(ids).toHaveLength(OPERATION_COUNT);
		expect(new Set(ids).size).toBe(OPERATION_COUNT);
		expect([...RIPPLING_OPERATION_IDS].sort()).toEqual([...ids].sort());
		// A download op reads its record's own route (transfers.ts
		// RIPPLING_RECORD_DOWNLOADS); every other op has a route of its own.
		const own = ripplingOperations.filter(
			(o) => !(o.id in RIPPLING_RECORD_DOWNLOADS),
		);
		const routes = new Set(own.map((o) => `${o.method} ${o.path}`));
		expect(routes.size).toBe(own.length);
		for (const o of ripplingOperations) {
			expect(routes.has(`${o.method} ${o.path}`)).toBe(true);
		}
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
					!(inner in ripplingDefinitions)
				) {
					missing.add(inner);
				}
				visit(inner);
			}
		};
		visit(ripplingManifest);
		expect([...missing]).toEqual([]);
	});

	it('marks every path parameter required', () => {
		const loose: string[] = [];
		for (const operation of ripplingOperations) {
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
				getRipplingInputSchema(id);
				getRipplingOutputSchema(id);
			} catch (error) {
				failed.push(`${id}: ${(error as Error).message}`);
			}
		}
		expect(failed).toEqual([]);
	});

	it('requires path parameters', () => {
		const withPath = ripplingOperations.filter((o) =>
			/\{[\w.-]+\}/.test(o.path),
		);
		expect(withPath.length).toBeGreaterThan(0);
		// Each path parameter is reported missing at its own path, so dropping one
		// requirement fails even while another path parameter is still required.
		const loose: string[] = [];
		for (const operation of withPath) {
			const result = getRipplingInputSchema(operation.id).safeParse({});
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
		const bodiless = ripplingOperations.filter((o) => o.request === 'none');
		expect(bodiless.length).toBeGreaterThan(0);
		const open = bodiless
			.filter(
				(o) =>
					!getRipplingInputSchema(o.id)
						.safeParse({ __not_a_field__: 1 })
						.error?.issues.some((issue) => issue.code === 'unrecognized_keys'),
			)
			.map((o) => o.id);
		expect(open).toEqual([]);
	});

	it('parses JSON responses leniently: unknown fields pass', () => {
		const objects = ripplingOperations.filter((o) => {
			const output = o.output ?? {};
			const resolved =
				typeof output.$ref === 'string'
					? (ripplingDefinitions[output.$ref] ?? {})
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
				const parsed = getRipplingOutputSchema(o.id).safeParse({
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
		const deletes = ripplingOperations.filter((o) => o.method === 'DELETE');
		expect(deletes.length).toBeGreaterThan(0);
		const wrong = deletes
			.filter(
				(o) =>
					ripplingEndpointMeta[o.id as keyof typeof ripplingEndpointMeta]
						.riskLevel !== 'destructive',
			)
			.map((o) => o.id);
		expect(wrong).toEqual([]);
	});

	it('rates every non-GET operation above read, except the listed POST reads', () => {
		const reads = ripplingOperations
			.filter(
				(o) =>
					o.method !== 'GET' &&
					ripplingEndpointMeta[o.id as keyof typeof ripplingEndpointMeta]
						.riskLevel === 'read',
			)
			.map((o) => o.id)
			.sort();
		expect(reads).toEqual([
			'customObjectComments.checkMentionAccess',
			'customObjectRecords.query',
		]);
	});

	it('gives every operation a description', () => {
		const missing = ids.filter(
			(id) =>
				(
					ripplingEndpointMeta[id as keyof typeof ripplingEndpointMeta]
						.description ?? ''
				).length < 20,
		);
		expect(missing).toEqual([]);
	});
});
