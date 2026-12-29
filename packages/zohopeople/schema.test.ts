import { zohopeopleEndpointMeta } from './endpoints/catalog';
import {
	ZohoPeopleManifestSchema,
	zohopeopleDefinitions,
	zohopeopleManifest,
	zohopeopleOperations,
} from './endpoints/manifest';
import {
	getZohoPeopleInputSchema,
	getZohoPeopleOutputSchema,
} from './endpoints/openapi-schema';
import { ZOHOPEOPLE_OPERATION_IDS } from './endpoints/operation-types';

const ids = zohopeopleOperations.map((operation) => operation.id);
const OPERATION_COUNT = 39;

describe('zohopeople-manifest.json', () => {
	it('matches the manifest schema', () => {
		expect(
			ZohoPeopleManifestSchema.safeParse(zohopeopleManifest).error?.issues ??
				[],
		).toEqual([]);
	});

	it(`has ${OPERATION_COUNT} operations, one per id and route`, () => {
		expect(ids).toHaveLength(OPERATION_COUNT);
		expect(new Set(ids).size).toBe(OPERATION_COUNT);
		expect([...ZOHOPEOPLE_OPERATION_IDS].sort()).toEqual([...ids].sort());
		const routes = new Set(
			zohopeopleOperations.map((o) => `${o.method} ${o.path}`),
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
					!(inner in zohopeopleDefinitions)
				) {
					missing.add(inner);
				}
				visit(inner);
			}
		};
		visit(zohopeopleManifest);
		expect([...missing]).toEqual([]);
	});

	it('marks every path parameter required', () => {
		const loose: string[] = [];
		for (const operation of zohopeopleOperations) {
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
				getZohoPeopleInputSchema(id);
				getZohoPeopleOutputSchema(id);
			} catch (error) {
				failed.push(`${id}: ${(error as Error).message}`);
			}
		}
		expect(failed).toEqual([]);
	});

	it('requires parameters and refuses unknown keys on body-less routes', () => {
		const schema = getZohoPeopleInputSchema('clients.get');
		const valid = { client_id: '123' };
		expect(schema.safeParse(valid).success).toBe(true);
		expect(
			schema.safeParse({ ...valid, ['client_id']: undefined }).success,
		).toBe(false);
		const extra = schema.safeParse({ ...valid, __not_a_field__: 1 });
		expect(JSON.stringify(extra.error?.issues)).toContain('unrecognized_keys');
	});

	it('parses JSON responses leniently: unknown fields pass', () => {
		const failed: string[] = [];
		for (const operation of zohopeopleOperations) {
			if (operation.response !== 'json') continue;
			const output = operation.output ?? {};
			const resolved =
				typeof output.$ref === 'string'
					? (zohopeopleDefinitions[output.$ref] ?? {})
					: output;
			if (resolved.type !== 'object' || !resolved.properties) continue;
			const parsed = getZohoPeopleOutputSchema(operation.id).safeParse({
				__added_later__: { nested: true },
			});
			if (
				!parsed.success ||
				JSON.stringify(
					(parsed.data as Record<string, unknown>).__added_later__,
				) !== '{"nested":true}'
			)
				failed.push(operation.id);
		}
		expect(failed).toEqual([]);
	});
});

describe('risk levels (R8)', () => {
	it('marks every DELETE destructive', () => {
		const wrong = zohopeopleOperations
			.filter((o) => o.method === 'DELETE')
			.filter(
				(o) =>
					zohopeopleEndpointMeta[o.id as keyof typeof zohopeopleEndpointMeta]
						.riskLevel !== 'destructive',
			)
			.map((o) => o.id);
		expect(wrong).toEqual([]);
	});

	it('marks every GET read', () => {
		const wrong = zohopeopleOperations
			.filter((o) => o.method === 'GET')
			.filter(
				(o) =>
					zohopeopleEndpointMeta[o.id as keyof typeof zohopeopleEndpointMeta]
						.riskLevel !== 'read',
			)
			.map((o) => o.id);
		expect(wrong).toEqual([]);
	});

	it('gives every operation a description', () => {
		const missing = ids.filter(
			(id) =>
				(
					zohopeopleEndpointMeta[id as keyof typeof zohopeopleEndpointMeta]
						.description ?? ''
				).length < 20,
		);
		expect(missing).toEqual([]);
	});
});
