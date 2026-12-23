import { zohosheetEndpointMeta } from './endpoints/catalog';
import {
	ZohoSheetManifestSchema,
	zohosheetDefinitions,
	zohosheetManifest,
	zohosheetOperations,
} from './endpoints/manifest';
import {
	getZohoSheetInputSchema,
	getZohoSheetOutputSchema,
} from './endpoints/openapi-schema';
import { ZOHOSHEET_OPERATION_IDS } from './endpoints/operation-types';

const ids = zohosheetOperations.map((operation) => operation.id);
const OPERATION_COUNT = 127;

it('requires a name or ID when fetching records from a table', () => {
	const schema = getZohoSheetInputSchema('tables.records.fetch');
	const workbook = { resource_id: 'test-workbook' };

	expect(schema.safeParse(workbook).success).toBe(false);
	expect(schema.safeParse({ ...workbook, table_name: '' }).success).toBe(false);
	expect(schema.safeParse({ ...workbook, table_name: 'Orders' }).success).toBe(
		true,
	);
	expect(
		schema.safeParse({ ...workbook, table_id: 'test-table' }).success,
	).toBe(true);
});

describe('zohosheet-manifest.json', () => {
	it('matches the manifest schema', () => {
		expect(
			ZohoSheetManifestSchema.safeParse(zohosheetManifest).error?.issues ?? [],
		).toEqual([]);
	});

	it(`has ${OPERATION_COUNT} operations, one per id and route`, () => {
		expect(ids).toHaveLength(OPERATION_COUNT);
		expect(new Set(ids).size).toBe(OPERATION_COUNT);
		expect([...ZOHOSHEET_OPERATION_IDS].sort()).toEqual([...ids].sort());
		const routes = new Set(
			zohosheetOperations.map(
				(o) =>
					`${o.method} ${o.path}:${o.request}:${o.fixedQuery?.method ?? o.fixedBody?.method ?? o.variant ?? ''}`,
			),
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
					!(inner in zohosheetDefinitions)
				) {
					missing.add(inner);
				}
				visit(inner);
			}
		};
		visit(zohosheetManifest);
		expect([...missing]).toEqual([]);
	});

	it('marks every path parameter required', () => {
		const loose: string[] = [];
		for (const operation of zohosheetOperations) {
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
				getZohoSheetInputSchema(id);
				getZohoSheetOutputSchema(id);
			} catch (error) {
				failed.push(`${id}: ${(error as Error).message}`);
			}
		}
		expect(failed).toEqual([]);
	});

	for (const operation of zohosheetOperations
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
			const schema = getZohoSheetInputSchema(operation.id);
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
		for (const operation of zohosheetOperations) {
			if (operation.response !== 'json') continue;
			const output = operation.output ?? {};
			const resolved =
				typeof output.$ref === 'string'
					? (zohosheetDefinitions[output.$ref] ?? {})
					: output;
			if (resolved.type !== 'object' || !resolved.properties) continue;
			const sample = { __added_later__: { nested: true } };
			const paging = operation.headerCursor;
			const parsed = getZohoSheetOutputSchema(operation.id).safeParse(
				paging ? { [paging.items]: sample, nextCursor: null } : sample,
			);
			// The unknown field must survive the parse, not only be accepted.
			const result = parsed.success
				? (parsed.data as Record<string, unknown>)
				: undefined;
			const unpacked = paging
				? (result?.[paging.items] as Record<string, unknown> | undefined)
				: result;
			const kept = unpacked?.__added_later__;
			if (!parsed.success || JSON.stringify(kept) !== '{"nested":true}') {
				failed.push(operation.id);
			}
		}
		expect(failed).toEqual([]);
	});
});

describe('risk levels (R8)', () => {
	it('marks every DELETE destructive', () => {
		const wrong = zohosheetOperations
			.filter((o) => o.method === 'DELETE')
			.filter(
				(o) =>
					zohosheetEndpointMeta[o.id as keyof typeof zohosheetEndpointMeta]
						.riskLevel !== 'destructive',
			)
			.map((o) => o.id);
		expect(wrong).toEqual([]);
	});

	it('marks every GET read', () => {
		const wrong = zohosheetOperations
			.filter((o) => o.method === 'GET')
			.filter(
				(o) =>
					zohosheetEndpointMeta[o.id as keyof typeof zohosheetEndpointMeta]
						.riskLevel !== 'read',
			)
			.map((o) => o.id);
		expect(wrong).toEqual([]);
	});

	it('gives every operation a description', () => {
		const missing = ids.filter(
			(id) =>
				(
					zohosheetEndpointMeta[id as keyof typeof zohosheetEndpointMeta]
						.description ?? ''
				).length === 0,
		);
		expect(missing).toEqual([]);
	});
});
