import { aviationstackEndpointMeta } from './endpoints/catalog';
import {
	AviationstackManifestSchema,
	aviationstackDefinitions,
	aviationstackManifest,
	aviationstackOperations,
} from './endpoints/manifest';
import {
	getAviationstackInputSchema,
	getAviationstackOutputSchema,
} from './endpoints/openapi-schema';
import { AVIATIONSTACK_OPERATION_IDS } from './endpoints/operation-types';

const ids = aviationstackOperations.map((operation) => operation.id);
const OPERATION_COUNT = 11;

describe('aviationstack-manifest.json', () => {
	it('matches the manifest schema', () => {
		expect(
			AviationstackManifestSchema.safeParse(aviationstackManifest).error
				?.issues ?? [],
		).toEqual([]);
	});

	it(`has ${OPERATION_COUNT} operations, one per id and route`, () => {
		expect(ids).toHaveLength(OPERATION_COUNT);
		expect(new Set(ids).size).toBe(OPERATION_COUNT);
		expect([...AVIATIONSTACK_OPERATION_IDS].sort()).toEqual([...ids].sort());
		const routes = new Set(
			aviationstackOperations.map((o) => `${o.method} ${o.path}`),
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
					!(inner in aviationstackDefinitions)
				) {
					missing.add(inner);
				}
				visit(inner);
			}
		};
		visit(aviationstackManifest);
		expect([...missing]).toEqual([]);
	});

	it('marks every path parameter required', () => {
		const loose: string[] = [];
		for (const operation of aviationstackOperations) {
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
				getAviationstackInputSchema(id);
				getAviationstackOutputSchema(id);
			} catch (error) {
				failed.push(`${id}: ${(error as Error).message}`);
			}
		}
		expect(failed).toEqual([]);
	});

	it('requires path parameters and refuses unknown keys on body-less routes', () => {
		// A route whose only required fields are plain-string path values.
		const operation = aviationstackOperations.find((o) => {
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
		});
		if (!operation) return;
		const schema = getAviationstackInputSchema(operation.id);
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
		for (const operation of aviationstackOperations) {
			if (operation.response !== 'json') continue;
			const output = operation.output ?? {};
			const resolved =
				typeof output.$ref === 'string'
					? (aviationstackDefinitions[output.$ref] ?? {})
					: output;
			if (resolved.type !== 'object' || !resolved.properties) continue;
			const parsed = getAviationstackOutputSchema(operation.id).safeParse({
				data: [],
				__added_later__: { nested: true },
			});
			if (!parsed.success) failed.push(operation.id);
			else
				expect(parsed.data).toMatchObject({
					data: [],
					__added_later__: { nested: true },
				});
		}
		expect(failed).toEqual([]);
	});
});

describe('risk levels (R8)', () => {
	it('marks every DELETE destructive', () => {
		const wrong = aviationstackOperations
			.filter((o) => o.method === 'DELETE')
			.filter(
				(o) =>
					String(
						aviationstackEndpointMeta[
							o.id as keyof typeof aviationstackEndpointMeta
						].riskLevel,
					) !== 'destructive',
			)
			.map((o) => o.id);
		expect(wrong).toEqual([]);
	});

	it('marks every GET read', () => {
		const wrong = aviationstackOperations
			.filter((o) => o.method === 'GET')
			.filter(
				(o) =>
					String(
						aviationstackEndpointMeta[
							o.id as keyof typeof aviationstackEndpointMeta
						].riskLevel,
					) !== 'read',
			)
			.map((o) => o.id);
		expect(wrong).toEqual([]);
	});

	it('gives every operation a description', () => {
		const missing = ids.filter(
			(id) =>
				(
					aviationstackEndpointMeta[
						id as keyof typeof aviationstackEndpointMeta
					].description ?? ''
				).length < 20,
		);
		expect(missing).toEqual([]);
	});
});

it('accepts only real calendar dates for flight and schedule lookups', () => {
	const flight = getAviationstackInputSchema('flights.list');
	expect(flight.safeParse({}).success).toBe(true);
	expect(flight.safeParse({ flight_date: '2024-02-29' }).success).toBe(true);
	expect(flight.safeParse({ flight_date: '2025-02-29' }).success).toBe(false);
	const future = getAviationstackInputSchema('schedules.future');
	const location = { iataCode: 'JFK', type: 'departure' };
	expect(future.safeParse(location).success).toBe(false);
	expect(future.safeParse({ ...location, date: '12/15/2026' }).success).toBe(
		false,
	);
	expect(future.safeParse({ ...location, date: '2026-12-15' }).success).toBe(
		true,
	);
});
