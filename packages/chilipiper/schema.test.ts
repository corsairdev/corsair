import { chilipiperEndpointMeta } from './endpoints/catalog';
import {
	ChiliPiperManifestSchema,
	chilipiperDefinitions,
	chilipiperManifest,
	chilipiperOperations,
} from './endpoints/manifest';
import {
	getChiliPiperInputSchema,
	getChiliPiperOutputSchema,
} from './endpoints/openapi-schema';
import { CHILIPIPER_OPERATION_IDS } from './endpoints/operation-types';

const ids = chilipiperOperations.map((operation) => operation.id);
const OPERATION_COUNT = 253;

describe('chilipiper-manifest.json', () => {
	it('matches the manifest schema', () => {
		expect(
			ChiliPiperManifestSchema.safeParse(chilipiperManifest).error?.issues ??
				[],
		).toEqual([]);
	});

	it(`has ${OPERATION_COUNT} operations, one per id and route`, () => {
		expect(ids).toHaveLength(OPERATION_COUNT);
		expect(new Set(ids).size).toBe(OPERATION_COUNT);
		expect([...CHILIPIPER_OPERATION_IDS].sort()).toEqual([...ids].sort());
		const routes = new Set(
			chilipiperOperations.map((o) => `${o.method} ${o.path}`),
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
					!(inner in chilipiperDefinitions)
				) {
					missing.add(inner);
				}
				visit(inner);
			}
		};
		visit(chilipiperManifest);
		expect([...missing]).toEqual([]);
	});

	it('marks every path parameter required', () => {
		const loose: string[] = [];
		for (const operation of chilipiperOperations) {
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
				getChiliPiperInputSchema(id);
				getChiliPiperOutputSchema(id);
			} catch (error) {
				failed.push(`${id}: ${(error as Error).message}`);
			}
		}
		expect(failed).toEqual([]);
	});

	it('requires path parameters and refuses unknown keys on body-less routes', () => {
		for (const operation of chilipiperOperations) {
			if (operation.request !== 'none') continue;
			const schema = getChiliPiperInputSchema(operation.id);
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
		for (const operation of chilipiperOperations) {
			if (operation.response !== 'json') continue;
			const output = operation.output ?? {};
			const resolved =
				typeof output.$ref === 'string'
					? (chilipiperDefinitions[output.$ref] ?? {})
					: output;
			if (resolved.type !== 'object' || !resolved.properties) continue;
			const parsed = getChiliPiperOutputSchema(operation.id).safeParse({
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
	it('requires approval for reminders and meeting outcome automations', () => {
		for (const id of [
			'crm.createNoshow',
			'distro.updateRouters',
			'meetingTypes.attachReminders',
			'meetings.markNoShow',
			'meetings.markShowed',
		] as const) {
			expect(chilipiperEndpointMeta[id].riskLevel).toBe('destructive');
		}
	});

	it('marks every DELETE destructive', () => {
		const wrong = chilipiperOperations
			.filter((o) => o.method === 'DELETE')
			.filter(
				(o) =>
					String(
						chilipiperEndpointMeta[o.id as keyof typeof chilipiperEndpointMeta]
							.riskLevel,
					) !== 'destructive',
			)
			.map((o) => o.id);
		expect(wrong).toEqual([]);
	});

	it('marks non-GET reads exactly where the provider documents them', () => {
		for (const operation of chilipiperOperations) {
			if (operation.method === 'GET') continue;
			const meta =
				chilipiperEndpointMeta[
					operation.id as keyof typeof chilipiperEndpointMeta
				];
			const documentedRead = /\] READ-ONLY\b/.test(meta.description ?? '');
			expect([operation.id, meta.riskLevel === 'read']).toEqual([
				operation.id,
				documentedRead,
			]);
		}
	});

	it('gives every operation a description', () => {
		const missing = ids.filter(
			(id) =>
				(
					chilipiperEndpointMeta[id as keyof typeof chilipiperEndpointMeta]
						.description ?? ''
				).length < 20,
		);
		expect(missing).toEqual([]);
	});
});
