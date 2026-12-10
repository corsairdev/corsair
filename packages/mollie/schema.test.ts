import { mollieEndpointMeta } from './endpoints/catalog';
import {
	MollieManifestSchema,
	mollieDefinitions,
	mollieManifest,
	mollieOperations,
} from './endpoints/manifest';
import {
	getMollieInputSchema,
	getMollieOutputSchema,
} from './endpoints/openapi-schema';
import { MOLLIE_OPERATION_IDS } from './endpoints/operation-types';

const ids = mollieOperations.map((operation) => operation.id);
const OPERATION_COUNT = 145;

describe('mollie-manifest.json', () => {
	it('matches the manifest schema', () => {
		expect(
			MollieManifestSchema.safeParse(mollieManifest).error?.issues ?? [],
		).toEqual([]);
	});

	it(`has ${OPERATION_COUNT} operations, one per id and route`, () => {
		expect(ids).toHaveLength(OPERATION_COUNT);
		expect(new Set(ids).size).toBe(OPERATION_COUNT);
		expect([...MOLLIE_OPERATION_IDS].sort()).toEqual([...ids].sort());
		const routes = new Set(
			mollieOperations.map((o) => `${o.method} ${o.path}`),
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
					!(inner in mollieDefinitions)
				) {
					missing.add(inner);
				}
				visit(inner);
			}
		};
		visit(mollieManifest);
		expect([...missing]).toEqual([]);
	});

	it('marks every path parameter required', () => {
		const loose: string[] = [];
		for (const operation of mollieOperations) {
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
				getMollieInputSchema(id);
				getMollieOutputSchema(id);
			} catch (error) {
				failed.push(`${id}: ${(error as Error).message}`);
			}
		}
		expect(failed).toEqual([]);
	});

	it('requires path parameters and refuses unknown keys on body-less routes', () => {
		const bodyless = mollieOperations.filter((o) => o.request === 'none');
		expect(bodyless).toHaveLength(96);
		for (const operation of bodyless) {
			const schema = getMollieInputSchema(operation.id);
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
		const objects = mollieOperations.filter((operation) => {
			const output = operation.output ?? {};
			const resolved =
				typeof output.$ref === 'string'
					? (mollieDefinitions[output.$ref] ?? {})
					: output;
			return (
				operation.response === 'json' &&
				resolved.type === 'object' &&
				Boolean(resolved.properties)
			);
		});
		expect(objects).toHaveLength(79);
		const failed = objects
			.map((operation) => ({
				id: operation.id,
				parsed: getMollieOutputSchema(operation.id).safeParse({
					__added_later__: { nested: true },
				}),
			}))
			.filter(
				({ parsed }) =>
					!parsed.success ||
					JSON.stringify(
						(parsed.data as Record<string, unknown>).__added_later__,
					) !== '{"nested":true}',
			)
			.map(({ id }) => id);
		expect(failed).toEqual([]);
	});
});

describe('risk levels (R8)', () => {
	it('marks every DELETE destructive', () => {
		const deletes = mollieOperations.filter((o) => o.method === 'DELETE');
		expect(deletes.length).toBeGreaterThan(0);
		const wrong = deletes
			.filter(
				(o) =>
					mollieEndpointMeta[o.id as keyof typeof mollieEndpointMeta]
						.riskLevel !== 'destructive',
			)
			.map((o) => o.id);
		expect(wrong).toEqual([]);
	});

	it('rates every non-GET operation above read, except the listed POST reads', () => {
		const reads = mollieOperations
			.filter(
				(o) =>
					o.method !== 'GET' &&
					mollieEndpointMeta[o.id as keyof typeof mollieEndpointMeta]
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
					mollieEndpointMeta[id as keyof typeof mollieEndpointMeta]
						.description ?? ''
				).length < 20,
		);
		expect(missing).toEqual([]);
	});
});
