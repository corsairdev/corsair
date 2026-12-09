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

	it('marks every path parameter required', () => {
		const loose: string[] = [];
		for (const operation of clearoutOperations) {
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
				getClearoutInputSchema(id);
				getClearoutOutputSchema(id);
			} catch (error) {
				failed.push(`${id}: ${(error as Error).message}`);
			}
		}
		expect(failed).toEqual([]);
	});

	it('requires path parameters and refuses unknown keys on body-less routes', () => {
		for (const operation of clearoutOperations) {
			if (operation.request !== 'none') continue;
			const schema = getClearoutInputSchema(operation.id);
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
		for (const operation of clearoutOperations) {
			if (operation.response !== 'json') continue;
			const output = operation.output ?? {};
			const resolved =
				typeof output.$ref === 'string'
					? (clearoutDefinitions[output.$ref] ?? {})
					: output;
			if (resolved.type !== 'object' || !resolved.properties) continue;
			const parsed = getClearoutOutputSchema(operation.id).safeParse({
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
	it('marks paid bulk uploads, removals, and exports destructive', () => {
		for (const group of ['finderLists', 'verificationLists'] as const) {
			for (const action of ['start', 'delete', 'cancel', 'download'] as const) {
				expect(clearoutEndpointMeta[`${group}.${action}`].riskLevel).toBe(
					'destructive',
				);
			}
		}
	});

	it('marks every GET read', () => {
		const wrong = clearoutOperations
			.filter((o) => o.method === 'GET')
			.filter(
				(o) =>
					clearoutEndpointMeta[o.id as keyof typeof clearoutEndpointMeta]
						.riskLevel !== 'read',
			)
			.map((o) => o.id);
		expect(wrong).toEqual([]);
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
