import { companieshouseEndpointMeta } from './endpoints/catalog';
import {
	CompaniesHouseManifestSchema,
	companieshouseDefinitions,
	companieshouseManifest,
	companieshouseOperations,
} from './endpoints/manifest';
import {
	getCompaniesHouseInputSchema,
	getCompaniesHouseOutputSchema,
} from './endpoints/openapi-schema';
import { COMPANIESHOUSE_OPERATION_IDS } from './endpoints/operation-types';

const ids = companieshouseOperations.map((operation) => operation.id);
const OPERATION_COUNT = 34;

describe('companieshouse-manifest.json', () => {
	it('matches the manifest schema', () => {
		expect(
			CompaniesHouseManifestSchema.safeParse(companieshouseManifest).error
				?.issues ?? [],
		).toEqual([]);
	});

	it(`has ${OPERATION_COUNT} operations, one per id and route`, () => {
		expect(ids).toHaveLength(OPERATION_COUNT);
		expect(new Set(ids).size).toBe(OPERATION_COUNT);
		expect([...COMPANIESHOUSE_OPERATION_IDS].sort()).toEqual([...ids].sort());
		const routes = new Set(
			companieshouseOperations.map((o) => `${o.method} ${o.path}`),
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
					!(inner in companieshouseDefinitions)
				) {
					missing.add(inner);
				}
				visit(inner);
			}
		};
		visit(companieshouseManifest);
		expect([...missing]).toEqual([]);
	});

	it('marks every path parameter required', () => {
		const loose: string[] = [];
		for (const operation of companieshouseOperations) {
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
				getCompaniesHouseInputSchema(id);
				getCompaniesHouseOutputSchema(id);
			} catch (error) {
				failed.push(`${id}: ${(error as Error).message}`);
			}
		}
		expect(failed).toEqual([]);
	});

	it('requires path parameters and refuses unknown keys on body-less routes', () => {
		// A route whose only required fields are plain-string path values.
		const operation = companieshouseOperations.find((o) => {
			if (o.request !== 'none' || !/\{\w+\}/.test(o.path)) return false;
			const properties = (o.input.properties ?? {}) as Record<
				string,
				// A manifest property can contain any JSON Schema keyword.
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
		});
		if (!operation) return;
		const schema = getCompaniesHouseInputSchema(operation.id);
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

	it('parses JSON responses leniently: unknown fields pass', () => {
		const failed: string[] = [];
		for (const operation of companieshouseOperations) {
			if (operation.response !== 'json') continue;
			const output = operation.output ?? {};
			const resolved =
				typeof output.$ref === 'string'
					? (companieshouseDefinitions[output.$ref] ?? {})
					: output;
			if (resolved.type !== 'object' || !resolved.properties) continue;
			const parsed = getCompaniesHouseOutputSchema(operation.id).safeParse({
				__added_later__: { nested: true },
			});
			if (!parsed.success) failed.push(operation.id);
			else
				expect(parsed.data).toHaveProperty('__added_later__', { nested: true });
		}
		expect(failed).toEqual([]);
	});
});

describe('risk levels (R8)', () => {
	it('marks every GET read', () => {
		const wrong = companieshouseOperations
			.filter((o) => o.method === 'GET')
			.filter(
				(o) =>
					companieshouseEndpointMeta[
						o.id as keyof typeof companieshouseEndpointMeta
					].riskLevel !== 'read',
			)
			.map((o) => o.id);
		expect(wrong).toEqual([]);
	});

	it('gives every operation a description', () => {
		const missing = ids.filter(
			(id) =>
				(
					companieshouseEndpointMeta[
						id as keyof typeof companieshouseEndpointMeta
					].description ?? ''
				).length < 20,
		);
		expect(missing).toEqual([]);
	});
});

it('validates nested company profile fields and keeps new address keys', () => {
	const schema = getCompaniesHouseOutputSchema('companies.get');
	const profile = {
		accounts: { accounting_reference_date: { day: '05', month: '04' } },
		links: { self: '/company/00000006' },
		registered_office_address: { locality: 'Cardiff', new_field: true },
	};
	expect(schema.parse(profile)).toEqual(profile);
	expect(schema.safeParse({ links: { self: 123 } }).success).toBe(false);
	expect(
		schema.safeParse({ registered_office_address: { locality: 42 } }).success,
	).toBe(false);
});
