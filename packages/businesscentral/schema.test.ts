import { businesscentralEndpointMeta } from './endpoints/catalog';
import {
	BusinessCentralManifestSchema,
	businesscentralDefinitions,
	businesscentralManifest,
	businesscentralOperations,
} from './endpoints/manifest';
import {
	getBusinessCentralInputSchema,
	getBusinessCentralOutputSchema,
} from './endpoints/openapi-schema';
import type { BusinessCentralOperationOutputs } from './endpoints/operation-types';
import { BUSINESSCENTRAL_OPERATION_IDS } from './endpoints/operation-types';

const ids = businesscentralOperations.map((operation) => operation.id);
const OPERATION_COUNT = 36;

describe('businesscentral-manifest.json', () => {
	it('matches the manifest schema', () => {
		expect(
			BusinessCentralManifestSchema.safeParse(businesscentralManifest).error
				?.issues ?? [],
		).toEqual([]);
	});

	it(`has ${OPERATION_COUNT} operations, one per id and route`, () => {
		expect(ids).toHaveLength(OPERATION_COUNT);
		expect(new Set(ids).size).toBe(OPERATION_COUNT);
		expect([...BUSINESSCENTRAL_OPERATION_IDS].sort()).toEqual([...ids].sort());
		const routes = new Set(
			businesscentralOperations.map((o) => `${o.method} ${o.path}`),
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
					!(inner in businesscentralDefinitions)
				) {
					missing.add(inner);
				}
				visit(inner);
			}
		};
		visit(businesscentralManifest);
		expect([...missing]).toEqual([]);
	});

	it('marks every path parameter required', () => {
		const loose: string[] = [];
		for (const operation of businesscentralOperations) {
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
			for (const match of operation.path.matchAll(/\{([^{}]+)\}/g)) {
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
				getBusinessCentralInputSchema(id);
				getBusinessCentralOutputSchema(id);
			} catch (error) {
				failed.push(`${id}: ${(error as Error).message}`);
			}
		}
		expect(failed).toEqual([]);
	});

	it('requires path parameters and refuses unknown keys on body-less routes', () => {
		const schema = getBusinessCentralInputSchema('companies.list');
		const valid = { environment: 'Production' };
		expect(schema.safeParse({}).success).toBe(false);
		expect(schema.safeParse(valid).success).toBe(true);
		const withUnknown = schema.safeParse({ ...valid, __not_a_field__: 1 });
		expect(withUnknown.success).toBe(false);
		expect(JSON.stringify(withUnknown.error?.issues)).toContain(
			'unrecognized_keys',
		);
	});

	it('parses JSON responses leniently: unknown fields pass', () => {
		const response: BusinessCentralOperationOutputs['customers.get'] = {
			__added_later__: { nested: true },
		};
		expect(
			getBusinessCentralOutputSchema('customers.get').parse(response),
		).toEqual(response);
	});
});

describe('risk levels (R8)', () => {
	it('marks every DELETE destructive', () => {
		const wrong = businesscentralOperations
			.filter((o) => o.method === 'DELETE')
			.filter(
				(o) =>
					businesscentralEndpointMeta[
						o.id as keyof typeof businesscentralEndpointMeta
					].riskLevel !== 'destructive',
			)
			.map((o) => o.id);
		expect(wrong).toEqual([]);
	});

	it('marks every GET read', () => {
		const wrong = businesscentralOperations
			.filter((o) => o.method === 'GET')
			.filter(
				(o) =>
					businesscentralEndpointMeta[
						o.id as keyof typeof businesscentralEndpointMeta
					].riskLevel !== 'read',
			)
			.map((o) => o.id);
		expect(wrong).toEqual([]);
	});

	it('gives every operation a description', () => {
		const missing = ids.filter(
			(id) =>
				(
					businesscentralEndpointMeta[
						id as keyof typeof businesscentralEndpointMeta
					].description ?? ''
				).length < 20,
		);
		expect(missing).toEqual([]);
	});
});
