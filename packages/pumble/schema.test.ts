import { pumbleEndpointMeta } from './endpoints/catalog';
import {
	PumbleManifestSchema,
	pumbleDefinitions,
	pumbleManifest,
	pumbleOperations,
} from './endpoints/manifest';
import {
	getPumbleInputSchema,
	getPumbleOutputSchema,
} from './endpoints/openapi-schema';
import { PUMBLE_OPERATION_IDS } from './endpoints/operation-types';

const ids = pumbleOperations.map((operation) => operation.id);
const OPERATION_COUNT = 26;

describe('pumble-manifest.json', () => {
	it('matches the manifest schema', () => {
		expect(
			PumbleManifestSchema.safeParse(pumbleManifest).error?.issues ?? [],
		).toEqual([]);
	});

	it(`has ${OPERATION_COUNT} operations, one per id and route`, () => {
		expect(ids).toHaveLength(OPERATION_COUNT);
		expect(new Set(ids).size).toBe(OPERATION_COUNT);
		expect([...PUMBLE_OPERATION_IDS].sort()).toEqual([...ids].sort());
		const routes = new Set(
			pumbleOperations.map((o) => `${o.method} ${o.path}`),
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
					!(inner in pumbleDefinitions)
				) {
					missing.add(inner);
				}
				visit(inner);
			}
		};
		visit(pumbleManifest);
		expect([...missing]).toEqual([]);
	});

	it('marks every path parameter required', () => {
		const loose: string[] = [];
		for (const operation of pumbleOperations) {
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
				getPumbleInputSchema(id);
				getPumbleOutputSchema(id);
			} catch (error) {
				failed.push(`${id}: ${(error as Error).message}`);
			}
		}
		expect(failed).toEqual([]);
	});

	it('requires path parameters and refuses unknown keys on body-less routes', () => {
		let checked = 0;
		for (const operation of pumbleOperations) {
			if (operation.request !== 'none') continue;
			const schema = getPumbleInputSchema(operation.id);
			if (/\{[\w.-]+\}/.test(operation.path)) {
				expect(schema.safeParse({}).success).toBe(false);
			}
			const result = schema.safeParse({ __not_a_field__: 1 });
			expect(result.error?.issues.map((issue) => issue.code)).toContain(
				'unrecognized_keys',
			);
			checked++;
		}
		expect(checked).toBeGreaterThan(0);
	});

	it('parses JSON responses leniently: unknown fields pass', () => {
		const failed: string[] = [];
		let checked = 0;
		for (const operation of pumbleOperations) {
			if (operation.response !== 'json') continue;
			const output = operation.output ?? {};
			const resolved =
				typeof output.$ref === 'string'
					? (pumbleDefinitions[output.$ref] ?? {})
					: output;
			if (resolved.type !== 'object' || !resolved.properties) continue;
			checked++;
			const parsed = getPumbleOutputSchema(operation.id).safeParse({
				__added_later__: { nested: true },
			});
			if (!parsed.success) failed.push(operation.id);
			else
				expect(parsed.data).toMatchObject({
					__added_later__: { nested: true },
				});
		}
		expect(failed).toEqual([]);
		expect(checked).toBeGreaterThan(0);
	});
});

describe('risk levels (R8)', () => {
	it('marks every DELETE destructive', () => {
		const deletes = pumbleOperations.filter((o) => o.method === 'DELETE');
		expect(deletes.length).toBeGreaterThan(0);
		const wrong = deletes
			.filter(
				(o) =>
					pumbleEndpointMeta[o.id as keyof typeof pumbleEndpointMeta]
						.riskLevel !== 'destructive',
			)
			.map((o) => o.id);
		expect(wrong).toEqual([]);
	});

	it('marks every GET read', () => {
		const gets = pumbleOperations.filter((o) => o.method === 'GET');
		expect(gets.length).toBeGreaterThan(0);
		const wrong = gets
			.filter(
				(o) =>
					pumbleEndpointMeta[o.id as keyof typeof pumbleEndpointMeta]
						.riskLevel !== 'read',
			)
			.map((o) => o.id);
		expect(wrong).toEqual([]);
	});

	it('rates every non-GET operation above read, except the listed POST reads', () => {
		const reads = pumbleOperations
			.filter(
				(o) =>
					o.method !== 'GET' &&
					pumbleEndpointMeta[o.id as keyof typeof pumbleEndpointMeta]
						.riskLevel === 'read',
			)
			.map((o) => o.id)
			.sort();
		expect(reads).toEqual(['messages.search']);
	});

	it('gives every operation a description', () => {
		const missing = ids.filter(
			(id) =>
				(
					pumbleEndpointMeta[id as keyof typeof pumbleEndpointMeta]
						.description ?? ''
				).length < 20,
		);
		expect(missing).toEqual([]);
	});
});
