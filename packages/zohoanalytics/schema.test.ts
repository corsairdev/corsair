import { zohoanalyticsEndpointMeta } from './endpoints/catalog';
import {
	ZohoAnalyticsManifestSchema,
	zohoanalyticsDefinitions,
	zohoanalyticsManifest,
	zohoanalyticsOperations,
} from './endpoints/manifest';
import {
	getZohoAnalyticsInputSchema,
	getZohoAnalyticsOutputSchema,
} from './endpoints/openapi-schema';
import { ZOHOANALYTICS_OPERATION_IDS } from './endpoints/operation-types';

const ids = zohoanalyticsOperations.map((operation) => operation.id);
const OPERATION_COUNT = 204;

describe('zohoanalytics-manifest.json', () => {
	it('matches the manifest schema', () => {
		expect(
			ZohoAnalyticsManifestSchema.safeParse(zohoanalyticsManifest).error
				?.issues ?? [],
		).toEqual([]);
	});

	it(`has ${OPERATION_COUNT} operations, one per id and route`, () => {
		expect(ids).toHaveLength(OPERATION_COUNT);
		expect(new Set(ids).size).toBe(OPERATION_COUNT);
		expect([...ZOHOANALYTICS_OPERATION_IDS].sort()).toEqual([...ids].sort());
		const routes = new Set(
			zohoanalyticsOperations.map((o) => `${o.method} ${o.path}`),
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
					!(inner in zohoanalyticsDefinitions)
				) {
					missing.add(inner);
				}
				visit(inner);
			}
		};
		visit(zohoanalyticsManifest);
		expect([...missing]).toEqual([]);
	});

	it('marks every path parameter required', () => {
		const loose: string[] = [];
		for (const operation of zohoanalyticsOperations) {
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
				getZohoAnalyticsInputSchema(id);
				getZohoAnalyticsOutputSchema(id);
			} catch (error) {
				failed.push(`${id}: ${(error as Error).message}`);
			}
		}
		expect(failed).toEqual([]);
	});

	for (const operation of zohoanalyticsOperations
		.filter((o) => {
			if (o.request !== 'none' || !/\{\w+\}/.test(o.path)) return false;
			const properties = (o.input.properties ?? {}) as Record<
				string,
				Record<string, unknown>
			>;
			return ((o.input.required ?? []) as string[]).every((name) => {
				const field = properties[name];
				return (
					field?.['x-corsair-in'] === 'path' &&
					field.type === 'string' &&
					!field.format &&
					!field.pattern &&
					!field.enum
				);
			});
		})
		.slice(0, 1)) {
		it('requires path parameters and refuses unknown keys on body-less routes', () => {
			const schema = getZohoAnalyticsInputSchema(operation.id);
			const valid = Object.fromEntries(
				((operation.input.required ?? []) as string[]).map((name) => [
					name,
					'value-1',
				]),
			);
			expect(schema.safeParse({}).success).toBe(false);
			expect(schema.safeParse(valid).success).toBe(true);
			const withUnknown = schema.safeParse({ ...valid, __not_a_field__: 1 });
			expect(withUnknown.success).toBe(false);
			expect(JSON.stringify(withUnknown.error?.issues)).toContain(
				'unrecognized_keys',
			);
		});
	}

	it('parses JSON responses leniently: unknown fields pass', () => {
		const failed: string[] = [];
		for (const operation of zohoanalyticsOperations) {
			if (operation.response !== 'json') continue;
			const output = operation.output ?? {};
			const resolved =
				typeof output.$ref === 'string'
					? (zohoanalyticsDefinitions[output.$ref] ?? {})
					: output;
			if (resolved.type !== 'object' || !resolved.properties) continue;
			const parsed = getZohoAnalyticsOutputSchema(operation.id).safeParse({
				__added_later__: { nested: true },
			});
			if (!parsed.success) failed.push(operation.id);
		}
		expect(failed).toEqual([]);
	});
});

describe('risk levels (R8)', () => {
	it('marks every DELETE destructive', () => {
		const wrong = zohoanalyticsOperations
			.filter((o) => o.method === 'DELETE')
			.filter(
				(o) =>
					zohoanalyticsEndpointMeta[
						o.id as keyof typeof zohoanalyticsEndpointMeta
					].riskLevel !== 'destructive',
			)
			.map((o) => o.id);
		expect(wrong).toEqual([]);
	});

	it('requires approval to reveal a workspace secret key and marks other GETs read', () => {
		expect(
			zohoanalyticsEndpointMeta['workspaces.revealSecretKey'].riskLevel,
		).toBe('destructive');
		const wrong = zohoanalyticsOperations
			.filter(
				(o) => o.method === 'GET' && o.id !== 'workspaces.revealSecretKey',
			)
			.filter(
				(o) =>
					zohoanalyticsEndpointMeta[
						o.id as keyof typeof zohoanalyticsEndpointMeta
					].riskLevel !== 'read',
			)
			.map((o) => o.id);
		expect(wrong).toEqual([]);
	});

	it('gives every operation a description', () => {
		const missing = ids.filter(
			(id) =>
				(
					zohoanalyticsEndpointMeta[
						id as keyof typeof zohoanalyticsEndpointMeta
					].description ?? ''
				).length < 20,
		);
		expect(missing).toEqual([]);
	});
});
