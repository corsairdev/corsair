import { createCorsair, getStructuredSchema } from 'corsair';
import { statsigEndpointMeta } from './endpoints/catalog';
import {
	StatsigManifestSchema,
	statsigDefinitions,
	statsigManifest,
	statsigOperations,
} from './endpoints/manifest';
import {
	getStatsigInputSchema,
	getStatsigOutputSchema,
} from './endpoints/openapi-schema';
import { STATSIG_OPERATION_IDS } from './endpoints/operation-types';
import { statsig } from './index';

const ids = statsigOperations.map((operation) => operation.id);
const OPERATION_COUNT = 371;

describe('statsig-manifest.json', () => {
	it('matches the manifest schema', () => {
		expect(
			StatsigManifestSchema.safeParse(statsigManifest).error?.issues ?? [],
		).toEqual([]);
	});

	it(`has ${OPERATION_COUNT} operations, one per id and route`, () => {
		expect(ids).toHaveLength(OPERATION_COUNT);
		expect(new Set(ids).size).toBe(OPERATION_COUNT);
		expect([...STATSIG_OPERATION_IDS].sort()).toEqual([...ids].sort());
		const routes = new Set(
			statsigOperations.map((o) => `${o.method} ${o.path}`),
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
					!(inner in statsigDefinitions)
				) {
					missing.add(inner);
				}
				visit(inner);
			}
		};
		visit(statsigManifest);
		expect([...missing]).toEqual([]);
	});

	it('marks every path parameter required', () => {
		const loose: string[] = [];
		for (const operation of statsigOperations) {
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
				getStatsigInputSchema(id);
				getStatsigOutputSchema(id);
			} catch (error) {
				failed.push(`${id}: ${(error as Error).message}`);
			}
		}
		expect(failed).toEqual([]);
	});

	{
		// A route whose only required fields are plain-string path values.
		const operation = statsigOperations.find((o) => {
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
		if (operation) {
			it('requires path parameters and refuses unknown keys on body-less routes', () => {
				const schema = getStatsigInputSchema(operation.id);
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
	}

	it('parses JSON responses leniently: unknown fields pass', () => {
		const failed: string[] = [];
		for (const operation of statsigOperations) {
			// A header-paged route wraps its body in { items, nextCursor }.
			if (operation.response !== 'json' || operation.headerCursor) continue;
			const output = operation.output ?? {};
			const resolved =
				typeof output.$ref === 'string'
					? (statsigDefinitions[output.$ref] ?? {})
					: output;
			if (resolved.type !== 'object' || !resolved.properties) continue;
			const parsed = getStatsigOutputSchema(operation.id).safeParse({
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
	});
});

describe('risk levels (R8)', () => {
	it('marks every DELETE destructive', () => {
		const wrong = statsigOperations
			.filter((o) => o.method === 'DELETE')
			.filter(
				(o) =>
					statsigEndpointMeta[o.id as keyof typeof statsigEndpointMeta]
						.riskLevel !== 'destructive',
			)
			.map((o) => o.id);
		expect(wrong).toEqual([]);
	});

	it('marks every GET read', () => {
		const wrong = statsigOperations
			.filter((o) => o.method === 'GET')
			.filter(
				(o) =>
					statsigEndpointMeta[o.id as keyof typeof statsigEndpointMeta]
						.riskLevel !== 'read',
			)
			.map((o) => o.id);
		expect(wrong).toEqual([]);
	});

	it('gives every operation a description', () => {
		const missing = ids.filter(
			(id) =>
				(
					statsigEndpointMeta[id as keyof typeof statsigEndpointMeta]
						.description ?? ''
				).length < 20,
		);
		expect(missing).toEqual([]);
	});
});

it('exposes editable rule members while dropping a returned rollout field', () => {
	const schema = getStructuredSchema(
		createCorsair({ plugins: [statsig()] }),
		'statsig.dynamicConfigs.update',
	);
	expect(schema?.input).toMatchObject({
		kind: 'object',
		fields: {
			rules: {
				kind: 'array',
				items: { kind: 'object', fields: { name: { kind: 'string' } } },
			},
		},
	});
	const parsed = getStatsigInputSchema('dynamicConfigs.update').parse({
		id: 'config-fixture',
		rules: [
			{
				name: 'fixture',
				conditions: [],
				completedAutomatedRollouts: [{ passPercent: 100 }],
			},
		],
	});
	expect(parsed.rules).toEqual([{ name: 'fixture', conditions: [] }]);
});
