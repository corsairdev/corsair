import { neo4jEndpointMeta } from './endpoints/catalog';
import {
	Neo4jManifestSchema,
	neo4jDefinitions,
	neo4jManifest,
	neo4jOperations,
} from './endpoints/manifest';
import {
	getNeo4jInputSchema,
	getNeo4jOutputSchema,
} from './endpoints/openapi-schema';
import { NEO4J_OPERATION_IDS } from './endpoints/operation-types';

const ids = neo4jOperations.map((operation) => operation.id);
const OPERATION_COUNT = 151;

describe('neo4j-manifest.json', () => {
	it('matches the manifest schema', () => {
		expect(
			Neo4jManifestSchema.safeParse(neo4jManifest).error?.issues ?? [],
		).toEqual([]);
	});

	it(`has ${OPERATION_COUNT} operations, one per id and route`, () => {
		expect(ids).toHaveLength(OPERATION_COUNT);
		expect(new Set(ids).size).toBe(OPERATION_COUNT);
		expect([...NEO4J_OPERATION_IDS].sort()).toEqual([...ids].sort());
		const routes = new Set(neo4jOperations.map((o) => `${o.method} ${o.path}`));
		// query.read and query.run share POST /db/{database}/query/v2.
		expect(routes.size).toBe(OPERATION_COUNT - 1);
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
					!(inner in neo4jDefinitions)
				) {
					missing.add(inner);
				}
				visit(inner);
			}
		};
		visit(neo4jManifest);
		expect([...missing]).toEqual([]);
	});

	it('marks every path parameter required', () => {
		const loose: string[] = [];
		for (const operation of neo4jOperations) {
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
				getNeo4jInputSchema(id);
				getNeo4jOutputSchema(id);
			} catch (error) {
				failed.push(`${id}: ${(error as Error).message}`);
			}
		}
		expect(failed).toEqual([]);
	});

	it('requires path parameters and refuses unknown keys on body-less routes', () => {
		const bodyless = neo4jOperations.filter((o) => o.request === 'none');
		expect(bodyless).toHaveLength(106);
		for (const operation of bodyless) {
			const result = getNeo4jInputSchema(operation.id).safeParse({
				__not_a_field__: 1,
			});
			expect(result.error?.issues.map((issue) => issue.code)).toContain(
				'unrecognized_keys',
			);
		}
		const withPath = bodyless.filter((o) => /\{[\w.-]+\}/.test(o.path));
		expect(withPath).toHaveLength(100);
		for (const operation of withPath) {
			expect(getNeo4jInputSchema(operation.id).safeParse({}).success).toBe(
				false,
			);
		}
	});

	it('parses JSON responses leniently: unknown fields pass', () => {
		const failed: string[] = [];
		const resolved = (output: Record<string, unknown> = {}) =>
			typeof output.$ref === 'string'
				? (neo4jDefinitions[output.$ref] ?? {})
				: output;
		const objects = neo4jOperations.filter(
			(o) =>
				o.response === 'json' &&
				resolved(o.output).type === 'object' &&
				Boolean(resolved(o.output).properties),
		);
		// unstructuredImportJobs.create answers with the started job (Y90).
		expect(objects).toHaveLength(129);
		for (const operation of objects) {
			const parsed = getNeo4jOutputSchema(operation.id).safeParse({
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
	it('marks every DELETE destructive', () => {
		const deletes = neo4jOperations.filter((o) => o.method === 'DELETE');
		expect(deletes).toHaveLength(22);
		// transactions.rollback discards an open transaction's uncommitted
		// changes and touches nothing committed: the way out of a transaction,
		// rated write.
		const wrong = deletes
			.filter((o) => o.id !== 'transactions.rollback')
			.filter(
				(o) =>
					neo4jEndpointMeta[o.id as keyof typeof neo4jEndpointMeta]
						.riskLevel !== 'destructive',
			)
			.map((o) => o.id);
		expect(wrong).toEqual([]);
	});

	it('rates every non-GET operation above read, except the listed POST reads', () => {
		const reads = neo4jOperations
			.filter(
				(o) =>
					o.method !== 'GET' &&
					neo4jEndpointMeta[o.id as keyof typeof neo4jEndpointMeta]
						.riskLevel === 'read',
			)
			.map((o) => o.id)
			.sort();
		expect(reads).toEqual([
			'graphAnalytics.sessions.estimateSize',
			'instances.estimateSize',
			'projects.graphAnalytics.sessions.estimateSize',
			'query.read',
		]);
	});

	it('gives every operation a description', () => {
		const missing = ids.filter(
			(id) =>
				(
					neo4jEndpointMeta[id as keyof typeof neo4jEndpointMeta].description ??
					''
				).length < 20,
		);
		expect(missing).toEqual([]);
	});
});
