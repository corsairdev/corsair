import { pipedreamEndpointMeta } from './endpoints/catalog';
import {
	PipedreamManifestSchema,
	pipedreamDefinitions,
	pipedreamManifest,
	pipedreamOperations,
} from './endpoints/manifest';
import {
	getPipedreamInputSchema,
	getPipedreamOutputSchema,
} from './endpoints/openapi-schema';
import { PIPEDREAM_OPERATION_IDS } from './endpoints/operation-types';

const ids = pipedreamOperations.map((operation) => operation.id);
const OPERATION_COUNT = 69;

describe('pipedream-manifest.json', () => {
	it('matches the manifest schema', () => {
		expect(
			PipedreamManifestSchema.safeParse(pipedreamManifest).error?.issues ?? [],
		).toEqual([]);
	});

	it(`has ${OPERATION_COUNT} operations, one per id and route`, () => {
		expect(ids).toHaveLength(OPERATION_COUNT);
		expect(new Set(ids).size).toBe(OPERATION_COUNT);
		expect([...PIPEDREAM_OPERATION_IDS].sort()).toEqual([...ids].sort());
		const routes = new Set(
			pipedreamOperations.map((o) => `${o.method} ${o.path}`),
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
					!(inner in pipedreamDefinitions)
				) {
					missing.add(inner);
				}
				visit(inner);
			}
		};
		visit(pipedreamManifest);
		expect([...missing]).toEqual([]);
	});

	it('marks every path parameter required', () => {
		const loose: string[] = [];
		for (const operation of pipedreamOperations) {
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
				if (
					!declared &&
					!(wire === 'url_64' && operation.id.startsWith('proxy.'))
				) {
					loose.push(`${operation.id}: {${wire}} undeclared`);
				}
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
				getPipedreamInputSchema(id);
				getPipedreamOutputSchema(id);
			} catch (error) {
				failed.push(`${id}: ${(error as Error).message}`);
			}
		}
		expect(failed).toEqual([]);
	});

	it('requires path parameters and refuses unknown keys on body-less routes', () => {
		const bodyless = pipedreamOperations.filter((o) => o.request === 'none');
		expect(bodyless).toHaveLength(45);
		for (const operation of bodyless) {
			const result = getPipedreamInputSchema(operation.id).safeParse({
				__not_a_field__: 1,
			});
			expect(result.error?.issues.map((issue) => issue.code)).toContain(
				'unrecognized_keys',
			);
		}
		const withPath = bodyless.filter((o) => /\{[\w.-]+\}/.test(o.path));
		expect(withPath).toHaveLength(40);
		for (const operation of withPath) {
			expect(getPipedreamInputSchema(operation.id).safeParse({}).success).toBe(
				false,
			);
		}
	});

	it('parses JSON responses leniently: unknown fields pass', () => {
		const failed: string[] = [];
		const resolved = (output: Record<string, unknown> = {}) =>
			typeof output.$ref === 'string'
				? (pipedreamDefinitions[output.$ref] ?? {})
				: output;
		const objects = pipedreamOperations.filter(
			(o) =>
				o.response === 'json' &&
				resolved(o.output).type === 'object' &&
				Boolean(resolved(o.output).properties),
		);
		expect(objects).toHaveLength(51);
		for (const operation of objects) {
			const parsed = getPipedreamOutputSchema(operation.id).safeParse({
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
		const deletes = pipedreamOperations.filter((o) => o.method === 'DELETE');
		expect(deletes).toHaveLength(9);
		const wrong = deletes
			.filter(
				(o) =>
					pipedreamEndpointMeta[o.id as keyof typeof pipedreamEndpointMeta]
						.riskLevel !== 'destructive',
			)
			.map((o) => o.id);
		expect(wrong).toEqual([]);
	});

	it('rates every non-GET operation above read, except the listed POST reads', () => {
		const reads = pipedreamOperations
			.filter(
				(o) =>
					o.method !== 'GET' &&
					pipedreamEndpointMeta[o.id as keyof typeof pipedreamEndpointMeta]
						.riskLevel === 'read',
			)
			.map((o) => o.id)
			.sort();
		expect(reads).toEqual([
			'actions.configureProp',
			'actions.reloadProps',
			'components.configureProp',
			'components.reloadProps',
			'triggers.configureProp',
			'triggers.reloadProps',
		]);
	});

	it('gives every operation a description', () => {
		const missing = ids.filter(
			(id) =>
				(
					pipedreamEndpointMeta[id as keyof typeof pipedreamEndpointMeta]
						.description ?? ''
				).length < 20,
		);
		expect(missing).toEqual([]);
	});
});
