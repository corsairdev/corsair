import { simplelocalizeEndpointMeta } from './endpoints/catalog';
import {
	SimpleLocalizeManifestSchema,
	simplelocalizeDefinitions,
	simplelocalizeManifest,
	simplelocalizeOperations,
} from './endpoints/manifest';
import {
	getSimpleLocalizeInputSchema,
	getSimpleLocalizeOutputSchema,
} from './endpoints/openapi-schema';
import { SIMPLELOCALIZE_OPERATION_IDS } from './endpoints/operation-types';

/** JSON operations whose answer is an object schema (manifest 2026-12-08). */
const JSON_OBJECT_OUTPUTS = 44;

const ids = simplelocalizeOperations.map((operation) => operation.id);
const OPERATION_COUNT = 67;

/** A test's subject from the manifest: the test fails when there is none. */
function subject<T>(value: T | undefined): T {
	if (value === undefined)
		throw new Error('The manifest has no subject for this test.');
	return value;
}

describe('simplelocalize-manifest.json', () => {
	it('matches the manifest schema', () => {
		expect(
			SimpleLocalizeManifestSchema.safeParse(simplelocalizeManifest).error
				?.issues ?? [],
		).toEqual([]);
	});

	it(`has ${OPERATION_COUNT} operations, one per id and route`, () => {
		expect(ids).toHaveLength(OPERATION_COUNT);
		expect(new Set(ids).size).toBe(OPERATION_COUNT);
		expect([...SIMPLELOCALIZE_OPERATION_IDS].sort()).toEqual([...ids].sort());
		const routes = new Set(
			simplelocalizeOperations.map((o) => `${o.method} ${o.path}`),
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
					!(inner in simplelocalizeDefinitions)
				) {
					missing.add(inner);
				}
				visit(inner);
			}
		};
		visit(simplelocalizeManifest);
		expect([...missing]).toEqual([]);
	});

	it('marks every path parameter required', () => {
		const loose: string[] = [];
		for (const operation of simplelocalizeOperations) {
			const properties = (operation.input.properties ?? {}) as Record<
				string,
				// `unknown` because property schemas are raw JSON Schema documents.
				Record<string, unknown>
			>;
			const required = new Set(
				(operation.input.required as string[] | undefined) ?? [],
			);
			for (const [name, schema] of Object.entries(properties)) {
				// A segment the vendor marks optional is the one exception.
				if (
					schema['x-corsair-in'] === 'path' &&
					schema['x-corsair-optional-segment'] !== true &&
					!required.has(name)
				) {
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
				getSimpleLocalizeInputSchema(id);
				getSimpleLocalizeOutputSchema(id);
			} catch (error) {
				failed.push(`${id}: ${(error as Error).message}`);
			}
		}
		expect(failed).toEqual([]);
	});

	it('requires path parameters and refuses unknown keys on body-less routes', () => {
		// A route whose only required fields are plain-string path values.
		const operation = subject(
			simplelocalizeOperations.find((o) => {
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
			}),
		);
		const schema = getSimpleLocalizeInputSchema(operation.id);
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
		let checked = 0;
		for (const operation of simplelocalizeOperations) {
			if (operation.response !== 'json') continue;
			const output = operation.output ?? {};
			const resolved =
				typeof output.$ref === 'string'
					? (simplelocalizeDefinitions[output.$ref] ?? {})
					: output;
			// An object schema can leave out `type: "object"` and only list properties.
			if (
				!resolved.properties ||
				(resolved.type !== undefined && resolved.type !== 'object')
			)
				continue;
			checked += 1;
			const parsed = getSimpleLocalizeOutputSchema(operation.id).safeParse({
				__added_later__: { nested: true },
			});
			if (
				!parsed.success ||
				!(
					typeof parsed.data === 'object' &&
					parsed.data !== null &&
					'__added_later__' in parsed.data
				)
			)
				failed.push(operation.id);
		}
		expect(failed).toEqual([]);
		// Every JSON answer with an object schema; a drop here means cases were skipped.
		expect(checked).toBe(JSON_OBJECT_OUTPUTS);
	});
});

describe('risk levels (R8)', () => {
	it('marks every DELETE destructive', () => {
		const wrong = simplelocalizeOperations
			.filter((o) => o.method === 'DELETE')
			.filter(
				(o) =>
					simplelocalizeEndpointMeta[
						o.id as keyof typeof simplelocalizeEndpointMeta
					].riskLevel !== 'destructive',
			)
			.map((o) => o.id);
		expect(wrong).toEqual([]);
	});

	it('applies the documented GET operation risk levels', () => {
		const overrides = new Map<string, string>([
			['projects.list', 'destructive'],
		]);
		const wrong = simplelocalizeOperations
			.filter((o) => o.method === 'GET')
			.filter(
				(o) =>
					simplelocalizeEndpointMeta[
						o.id as keyof typeof simplelocalizeEndpointMeta
					].riskLevel !== (overrides.get(o.id) ?? 'read'),
			)
			.map((o) => o.id);
		expect(wrong).toEqual([]);
	});

	it('marks every non-GET operation above read', () => {
		const searches = new Set<string>([]);
		const wrong = simplelocalizeOperations
			.filter((o) => o.method !== 'GET' && !searches.has(o.id))
			.filter(
				(o) =>
					simplelocalizeEndpointMeta[
						o.id as keyof typeof simplelocalizeEndpointMeta
					].riskLevel === 'read',
			)
			.map((o) => o.id);
		expect(wrong).toEqual([]);
	});

	it('gives every operation a description', () => {
		const missing = ids.filter(
			(id) =>
				(
					simplelocalizeEndpointMeta[
						id as keyof typeof simplelocalizeEndpointMeta
					].description ?? ''
				).length < 20,
		);
		expect(missing).toEqual([]);
	});
});
