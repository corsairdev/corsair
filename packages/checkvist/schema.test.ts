import { checkvistEndpointMeta } from './endpoints/catalog';
import {
	CheckvistManifestSchema,
	checkvistDefinitions,
	checkvistManifest,
	checkvistOperations,
} from './endpoints/manifest';
import {
	getCheckvistInputSchema,
	getCheckvistOutputSchema,
} from './endpoints/openapi-schema';
import { CHECKVIST_OPERATION_IDS } from './endpoints/operation-types';

const ids = checkvistOperations.map((operation) => operation.id);
const OPERATION_COUNT = 23;

describe('checkvist-manifest.json', () => {
	it('matches the manifest schema', () => {
		expect(
			CheckvistManifestSchema.safeParse(checkvistManifest).error?.issues ?? [],
		).toEqual([]);
	});

	it(`has ${OPERATION_COUNT} operations, one per id and route`, () => {
		expect(ids).toHaveLength(OPERATION_COUNT);
		expect(new Set(ids).size).toBe(OPERATION_COUNT);
		expect([...CHECKVIST_OPERATION_IDS].sort()).toEqual([...ids].sort());
		const routes = new Set(
			checkvistOperations.map((o) => `${o.method} ${o.path}`),
		);
		expect(routes.size).toBe(OPERATION_COUNT - 1);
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
					!(inner in checkvistDefinitions)
				) {
					missing.add(inner);
				}
				visit(inner);
			}
		};
		visit(checkvistManifest);
		expect([...missing]).toEqual([]);
	});

	it('marks every path parameter required', () => {
		const loose: string[] = [];
		for (const operation of checkvistOperations) {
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
				getCheckvistInputSchema(id);
				getCheckvistOutputSchema(id);
			} catch (error) {
				failed.push(`${id}: ${(error as Error).message}`);
			}
		}
		expect(failed).toEqual([]);
	});

	it('requires path parameters and refuses unknown keys on body-less routes', () => {
		for (const operation of checkvistOperations) {
			if (operation.request !== 'none') continue;
			const schema = getCheckvistInputSchema(operation.id);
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
		for (const operation of checkvistOperations) {
			if (operation.response !== 'json') continue;
			const output = operation.output ?? {};
			const resolved =
				typeof output.$ref === 'string'
					? (checkvistDefinitions[output.$ref] ?? {})
					: output;
			if (resolved.type !== 'object' || !resolved.properties) continue;
			const parsed = getCheckvistOutputSchema(operation.id).safeParse({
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
		const wrong = checkvistOperations
			.filter((o) => o.method === 'DELETE')
			.filter(
				(o) =>
					String(
						checkvistEndpointMeta[o.id as keyof typeof checkvistEndpointMeta]
							.riskLevel,
					) !== 'destructive',
			)
			.map((o) => o.id);
		expect(wrong).toEqual([]);
	});

	it('marks every non-GET route as a change', () => {
		const wrong = checkvistOperations
			.filter((o) => o.method !== 'GET')
			.filter(
				(o) =>
					checkvistEndpointMeta[o.id as keyof typeof checkvistEndpointMeta]
						.riskLevel === 'read',
			)
			.map((o) => o.id);
		expect(wrong).toEqual([]);
	});

	it('gives every operation a description', () => {
		const missing = ids.filter(
			(id) =>
				(
					checkvistEndpointMeta[id as keyof typeof checkvistEndpointMeta]
						.description ?? ''
				).length === 0,
		);
		expect(missing).toEqual([]);
	});
});
