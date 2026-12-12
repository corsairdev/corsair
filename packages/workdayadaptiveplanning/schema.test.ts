import { workdayadaptiveplanningEndpointMeta } from './endpoints/catalog';
import {
	WorkdayAdaptivePlanningManifestSchema,
	workdayadaptiveplanningDefinitions,
	workdayadaptiveplanningManifest,
	workdayadaptiveplanningOperations,
} from './endpoints/manifest';
import { methods } from './endpoints/methods';
import {
	getWorkdayAdaptivePlanningInputSchema,
	getWorkdayAdaptivePlanningOutputSchema,
} from './endpoints/openapi-schema';
import { WORKDAYADAPTIVEPLANNING_OPERATION_IDS } from './endpoints/operation-types';

const ids = workdayadaptiveplanningOperations.map((operation) => operation.id);
const OPERATION_COUNT = 20;

describe('workdayadaptiveplanning-manifest.json', () => {
	it('matches the manifest schema', () => {
		expect(
			WorkdayAdaptivePlanningManifestSchema.safeParse(
				workdayadaptiveplanningManifest,
			).error?.issues ?? [],
		).toEqual([]);
	});

	it(`has ${OPERATION_COUNT} operations, with unique IDs and a shared dimension method`, () => {
		expect(ids).toHaveLength(OPERATION_COUNT);
		expect(new Set(ids).size).toBe(OPERATION_COUNT);
		expect([...WORKDAYADAPTIVEPLANNING_OPERATION_IDS].sort()).toEqual(
			[...ids].sort(),
		);
		const routes = new Set(
			workdayadaptiveplanningOperations.map(
				(o) => `${o.method} ${o.path} ${methods[o.id as keyof typeof methods]}`,
			),
		);
		expect(routes.size).toBe(OPERATION_COUNT - 1);
		expect(methods['dimensions.create']).toBe(
			methods['dimensions.createValue'],
		);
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
					!(inner in workdayadaptiveplanningDefinitions)
				) {
					missing.add(inner);
				}
				visit(inner);
			}
		};
		visit(workdayadaptiveplanningManifest);
		expect([...missing]).toEqual([]);
	});

	it('marks every path parameter required', () => {
		const loose: string[] = [];
		for (const operation of workdayadaptiveplanningOperations) {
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
				getWorkdayAdaptivePlanningInputSchema(id);
				getWorkdayAdaptivePlanningOutputSchema(id);
			} catch (error) {
				failed.push(`${id}: ${(error as Error).message}`);
			}
		}
		expect(failed).toEqual([]);
	});

	it('refuses unknown keys in typed XML requests', () => {
		for (const operation of workdayadaptiveplanningOperations) {
			const schema = getWorkdayAdaptivePlanningInputSchema(operation.id);
			if (/\{[\w.-]+\}/.test(operation.path)) {
				expect(schema.safeParse({}).success).toBe(false);
			}
			const result = schema.safeParse({ __not_a_field__: 1 });
			expect(result.error?.issues.map((issue) => issue.code)).toContain(
				'unrecognized_keys',
			);
		}
	});

	it('preserves forward-compatible values in parsed XML output', () => {
		const failed: string[] = [];
		for (const operation of workdayadaptiveplanningOperations) {
			if (operation.response !== 'json') continue;
			const output = operation.output ?? {};
			const resolved =
				typeof output.$ref === 'string'
					? (workdayadaptiveplanningDefinitions[output.$ref] ?? {})
					: output;
			if (resolved.type !== 'object' || !resolved.properties) continue;
			const parsed = getWorkdayAdaptivePlanningOutputSchema(
				operation.id,
			).safeParse({
				success: true,
				status: 200,
				output: { __added_later__: { nested: true } },
			});
			if (!parsed.success) failed.push(operation.id);
			else
				expect(parsed.data).toMatchObject({
					output: { __added_later__: { nested: true } },
				});
		}
		expect(failed).toEqual([]);
	});
});

describe('risk levels (R8)', () => {
	it('marks every DELETE destructive', () => {
		const wrong = workdayadaptiveplanningOperations
			.filter((o) => o.method === 'DELETE')
			.filter(
				(o) =>
					String(
						workdayadaptiveplanningEndpointMeta[
							o.id as keyof typeof workdayadaptiveplanningEndpointMeta
						].riskLevel,
					) !== 'destructive',
			)
			.map((o) => o.id);
		expect(wrong).toEqual([]);
	});

	it('marks every non-GET route other than the read POSTs as a change', () => {
		// Routes that only read although they are not a GET (a search sent as POST).
		const readPosts: string[] = [
			'accounts.list',
			'data.export',
			'data.exportModeledSheet',
			'dimensions.list',
			'dimensions.listFamilies',
			'levels.list',
			'model.getCalendar',
			'model.getTime',
			'model.getTransactionDefinition',
			'model.listAttributes',
			'model.listCurrencies',
			'model.listInstances',
			'model.listLocales',
			'sheets.getDefinition',
			'sheets.list',
			'versions.list',
		];
		const wrong = workdayadaptiveplanningOperations
			.filter((o) => o.method !== 'GET' && !readPosts.includes(o.id))
			.filter(
				(o) =>
					workdayadaptiveplanningEndpointMeta[
						o.id as keyof typeof workdayadaptiveplanningEndpointMeta
					].riskLevel === 'read',
			)
			.map((o) => o.id);
		expect(wrong).toEqual([]);
	});

	it('gives every operation a description', () => {
		const missing = ids.filter(
			(id) =>
				(
					workdayadaptiveplanningEndpointMeta[
						id as keyof typeof workdayadaptiveplanningEndpointMeta
					].description ?? ''
				).length < 20,
		);
		expect(missing).toEqual([]);
	});
});
