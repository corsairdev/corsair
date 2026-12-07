import { zohorecruitEndpointMeta } from './endpoints/catalog';
import {
	ZohoRecruitManifestSchema,
	zohorecruitDefinitions,
	zohorecruitManifest,
	zohorecruitOperations,
} from './endpoints/manifest';
import {
	getZohoRecruitInputSchema,
	getZohoRecruitOutputSchema,
} from './endpoints/openapi-schema';
import { ZOHORECRUIT_OPERATION_IDS } from './endpoints/operation-types';

const ids = zohorecruitOperations.map((operation) => operation.id);
const OPERATION_COUNT = 35;

describe('zohorecruit-manifest.json', () => {
	it('matches the manifest schema', () => {
		expect(
			ZohoRecruitManifestSchema.safeParse(zohorecruitManifest).error?.issues ??
				[],
		).toEqual([]);
	});

	it(`has ${OPERATION_COUNT} operations, one per id and route`, () => {
		expect(ids).toHaveLength(OPERATION_COUNT);
		expect(new Set(ids).size).toBe(OPERATION_COUNT);
		expect([...ZOHORECRUIT_OPERATION_IDS].sort()).toEqual([...ids].sort());
		const routes = new Set(
			zohorecruitOperations.map((o) => `${o.method} ${o.path}`),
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
					!(inner in zohorecruitDefinitions)
				) {
					missing.add(inner);
				}
				visit(inner);
			}
		};
		visit(zohorecruitManifest);
		expect([...missing]).toEqual([]);
	});

	it('marks every path parameter required', () => {
		const loose: string[] = [];
		for (const operation of zohorecruitOperations) {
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
				getZohoRecruitInputSchema(id);
				getZohoRecruitOutputSchema(id);
			} catch (error) {
				failed.push(`${id}: ${(error as Error).message}`);
			}
		}
		expect(failed).toEqual([]);
	});

	it('requires parameters and refuses unknown keys on body-less routes', () => {
		const schema = getZohoRecruitInputSchema('records.get');
		const valid = { module_api_name: 'Candidates', record_id: '123' };
		expect(schema.safeParse(valid).success).toBe(true);
		expect(
			schema.safeParse({ ...valid, ['record_id']: undefined }).success,
		).toBe(false);
		const extra = schema.safeParse({ ...valid, __not_a_field__: 1 });
		expect(JSON.stringify(extra.error?.issues)).toContain('unrecognized_keys');
	});

	it('parses JSON responses leniently: unknown fields pass', () => {
		const failed: string[] = [];
		for (const operation of zohorecruitOperations) {
			if (operation.response !== 'json') continue;
			const output = operation.output ?? {};
			const resolved =
				typeof output.$ref === 'string'
					? (zohorecruitDefinitions[output.$ref] ?? {})
					: output;
			if (resolved.type !== 'object' || !resolved.properties) continue;
			const parsed = getZohoRecruitOutputSchema(operation.id).safeParse({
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
		const wrong = zohorecruitOperations
			.filter((o) => o.method === 'DELETE')
			.filter(
				(o) =>
					zohorecruitEndpointMeta[o.id as keyof typeof zohorecruitEndpointMeta]
						.riskLevel !== 'destructive',
			)
			.map((o) => o.id);
		expect(wrong).toEqual([]);
	});

	it('marks every GET read', () => {
		const wrong = zohorecruitOperations
			.filter((o) => o.method === 'GET')
			.filter(
				(o) =>
					zohorecruitEndpointMeta[o.id as keyof typeof zohorecruitEndpointMeta]
						.riskLevel !== 'read',
			)
			.map((o) => o.id);
		expect(wrong).toEqual([]);
	});

	it('gives every operation a description', () => {
		const missing = ids.filter(
			(id) =>
				(
					zohorecruitEndpointMeta[id as keyof typeof zohorecruitEndpointMeta]
						.description ?? ''
				).length < 20,
		);
		expect(missing).toEqual([]);
	});
});
