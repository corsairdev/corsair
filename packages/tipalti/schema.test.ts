import { tipaltiEndpointMeta } from './endpoints/catalog';
import {
	TipaltiManifestSchema,
	tipaltiDefinitions,
	tipaltiManifest,
	tipaltiOperations,
} from './endpoints/manifest';
import {
	getTipaltiInputSchema,
	getTipaltiOutputSchema,
} from './endpoints/openapi-schema';
import { TIPALTI_OPERATION_IDS } from './endpoints/operation-types';

const ids = tipaltiOperations.map((operation) => operation.id);
const OPERATION_COUNT = 36;

describe('tipalti-manifest.json', () => {
	it('matches the manifest schema', () => {
		expect(
			TipaltiManifestSchema.safeParse(tipaltiManifest).error?.issues ?? [],
		).toEqual([]);
	});

	it(`has ${OPERATION_COUNT} operations, one per id and route`, () => {
		expect(ids).toHaveLength(OPERATION_COUNT);
		expect(new Set(ids).size).toBe(OPERATION_COUNT);
		expect([...TIPALTI_OPERATION_IDS].sort()).toEqual([...ids].sort());
		const routes = new Set(
			tipaltiOperations.map((o) => `${o.method} ${o.path}`),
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
					!(inner in tipaltiDefinitions)
				) {
					missing.add(inner);
				}
				visit(inner);
			}
		};
		visit(tipaltiManifest);
		expect([...missing]).toEqual([]);
	});

	it('marks every path parameter required', () => {
		const loose: string[] = [];
		for (const operation of tipaltiOperations) {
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
				getTipaltiInputSchema(id);
				getTipaltiOutputSchema(id);
			} catch (error) {
				failed.push(`${id}: ${(error as Error).message}`);
			}
		}
		expect(failed).toEqual([]);
	});

	it('requires path parameters and refuses unknown keys on body-less routes', () => {
		const bodyless = tipaltiOperations.filter((o) => o.request === 'none');
		expect(bodyless).toHaveLength(25);
		for (const operation of bodyless) {
			const schema = getTipaltiInputSchema(operation.id);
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
		const objects = tipaltiOperations.filter((operation) => {
			const output = operation.output ?? {};
			const resolved =
				typeof output.$ref === 'string'
					? (tipaltiDefinitions[output.$ref] ?? {})
					: output;
			return (
				operation.response === 'json' &&
				resolved.type === 'object' &&
				Boolean(resolved.properties)
			);
		});
		expect(objects).toHaveLength(35);
		const failed = objects
			.map((operation) => ({
				id: operation.id,
				parsed: getTipaltiOutputSchema(operation.id).safeParse({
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
	it('rates every non-GET operation above read, except the listed POST reads', () => {
		const reads = tipaltiOperations
			.filter(
				(o) =>
					o.method !== 'GET' &&
					tipaltiEndpointMeta[o.id as keyof typeof tipaltiEndpointMeta]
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
					tipaltiEndpointMeta[id as keyof typeof tipaltiEndpointMeta]
						.description ?? ''
				).length < 20,
		);
		expect(missing).toEqual([]);
	});
});
