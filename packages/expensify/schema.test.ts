import { expensifyEndpointMeta } from './endpoints/catalog';
import {
	ExpensifyManifestSchema,
	expensifyDefinitions,
	expensifyManifest,
	expensifyOperations,
} from './endpoints/manifest';
import {
	getExpensifyInputSchema,
	getExpensifyOutputSchema,
} from './endpoints/openapi-schema';
import { EXPENSIFY_OPERATION_IDS } from './endpoints/operation-types';

const ids = expensifyOperations.map((operation) => operation.id);
const OPERATION_COUNT = 15;

describe('expensify-manifest.json', () => {
	it('matches the manifest schema', () => {
		expect(
			ExpensifyManifestSchema.safeParse(expensifyManifest).error?.issues ?? [],
		).toEqual([]);
	});

	it(`has ${OPERATION_COUNT} operations, one per ID sharing the Integration Server route`, () => {
		expect(ids).toHaveLength(OPERATION_COUNT);
		expect(new Set(ids).size).toBe(OPERATION_COUNT);
		expect([...EXPENSIFY_OPERATION_IDS].sort()).toEqual([...ids].sort());
		const routes = new Set(
			expensifyOperations.map((o) => `${o.method} ${o.path}`),
		);
		expect([...routes]).toEqual([
			'POST /Integration-Server/ExpensifyIntegrations',
		]);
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
					!(inner in expensifyDefinitions)
				) {
					missing.add(inner);
				}
				visit(inner);
			}
		};
		visit(expensifyManifest);
		expect([...missing]).toEqual([]);
	});

	it('marks every path parameter required', () => {
		const loose: string[] = [];
		for (const operation of expensifyOperations) {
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
				getExpensifyInputSchema(id);
				getExpensifyOutputSchema(id);
			} catch (error) {
				failed.push(`${id}: ${(error as Error).message}`);
			}
		}
		expect(failed).toEqual([]);
	});

	it('refuses undocumented top-level parameters for every job', () => {
		for (const operation of expensifyOperations) {
			const schema = getExpensifyInputSchema(operation.id);
			const result = schema.safeParse({ __not_a_field__: 1 });
			expect(result.error?.issues.map((issue) => issue.code)).toContain(
				'unrecognized_keys',
			);
		}
	});

	it('parses JSON responses leniently: unknown fields pass', () => {
		const failed: string[] = [];
		for (const operation of expensifyOperations) {
			if (operation.id === 'exports.download') continue; // Download returns a file or receipt.
			if (operation.response !== 'json') continue;
			const output = operation.output ?? {};
			const resolved =
				typeof output.$ref === 'string'
					? (expensifyDefinitions[output.$ref] ?? {})
					: output;
			if (resolved.type !== 'object' || !resolved.properties) continue;
			const parsed = getExpensifyOutputSchema(operation.id).safeParse({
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
		const wrong = expensifyOperations
			.filter((o) => o.method === 'DELETE')
			.filter(
				(o) =>
					String(
						expensifyEndpointMeta[o.id as keyof typeof expensifyEndpointMeta]
							.riskLevel,
					) !== 'destructive',
			)
			.map((o) => o.id);
		expect(wrong).toEqual([]);
	});

	it('marks every non-GET route other than the read POSTs as a change', () => {
		// Routes that only read although they are not a GET (a search sent as POST).
		const readPosts = [
			'cards.listDomain',
			'exports.download',
			'policies.get',
			'policies.list',
		];
		const wrong = expensifyOperations
			.filter((o) => o.method !== 'GET' && !readPosts.includes(o.id))
			.filter(
				(o) =>
					expensifyEndpointMeta[o.id as keyof typeof expensifyEndpointMeta]
						.riskLevel === ('read' as string),
			)
			.map((o) => o.id);
		expect(wrong).toEqual([]);
	});

	it('gives every operation a description', () => {
		const missing = ids.filter(
			(id) =>
				(
					expensifyEndpointMeta[id as keyof typeof expensifyEndpointMeta]
						.description ?? ''
				).length < 20,
		);
		expect(missing).toEqual([]);
	});
});
