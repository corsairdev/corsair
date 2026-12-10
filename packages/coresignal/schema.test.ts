import { coresignalEndpointMeta } from './endpoints/catalog';
import {
	CoresignalManifestSchema,
	coresignalDefinitions,
	coresignalManifest,
	coresignalOperations,
} from './endpoints/manifest';
import {
	getCoresignalInputSchema,
	getCoresignalOutputSchema,
} from './endpoints/openapi-schema';
import { CORESIGNAL_OPERATION_IDS } from './endpoints/operation-types';

const ids = coresignalOperations.map((operation) => operation.id);
const OPERATION_COUNT = 47;

describe('coresignal-manifest.json', () => {
	it('matches the manifest schema', () => {
		expect(
			CoresignalManifestSchema.safeParse(coresignalManifest).error?.issues ??
				[],
		).toEqual([]);
	});

	it(`has ${OPERATION_COUNT} operations, one per id and route`, () => {
		expect(ids).toHaveLength(OPERATION_COUNT);
		expect(new Set(ids).size).toBe(OPERATION_COUNT);
		expect([...CORESIGNAL_OPERATION_IDS].sort()).toEqual([...ids].sort());
		const routes = new Set(
			coresignalOperations.map((o) => `${o.method} ${o.path}`),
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
					!(inner in coresignalDefinitions)
				) {
					missing.add(inner);
				}
				visit(inner);
			}
		};
		visit(coresignalManifest);
		expect([...missing]).toEqual([]);
	});

	it('marks every path parameter required', () => {
		const loose: string[] = [];
		for (const operation of coresignalOperations) {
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
						schema['x-corsair-in'] === 'path' && name === wire,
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
				getCoresignalInputSchema(id);
				getCoresignalOutputSchema(id);
			} catch (error) {
				failed.push(`${id}: ${(error as Error).message}`);
			}
		}
		expect(failed).toEqual([]);
	});

	it('requires path parameters and refuses unknown keys, including JSON requests', () => {
		for (const operation of coresignalOperations) {
			const schema = getCoresignalInputSchema(operation.id);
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
		const operations = coresignalOperations.filter((operation) => {
			if (operation.response !== 'json') return false;
			const output = operation.output ?? {};
			const resolved =
				typeof output.$ref === 'string'
					? (coresignalDefinitions[output.$ref] ?? {})
					: output;
			return resolved.type === 'object' && Boolean(resolved.properties);
		});
		expect(operations.length).toBeGreaterThan(0);
		const failed: string[] = [];
		for (const operation of operations) {
			const parsed = getCoresignalOutputSchema(operation.id).safeParse({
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
		const wrong = coresignalOperations
			.filter((o) => o.method === 'DELETE')
			.filter(
				(o) =>
					coresignalEndpointMeta[o.id as keyof typeof coresignalEndpointMeta]
						.riskLevel !== 'destructive',
			)
			.map((o) => o.id);
		expect(wrong).toEqual([]);
	});

	it('distinguishes export approval from metered searches', () => {
		expect(coresignalEndpointMeta['bulkRequests.download'].riskLevel).toBe(
			'read',
		);
		expect(coresignalEndpointMeta['companies.startByIds'].riskLevel).toBe(
			'destructive',
		);
		expect(coresignalEndpointMeta['companies.search'].riskLevel).toBe('read');
		expect(coresignalEndpointMeta['agenticSearch.search'].riskLevel).toBe(
			'read',
		);
	});

	it('gives every operation a description', () => {
		const missing = ids.filter(
			(id) =>
				(
					coresignalEndpointMeta[id as keyof typeof coresignalEndpointMeta]
						.description ?? ''
				).length < 20,
		);
		expect(missing).toEqual([]);
	});
});

it('accepts valid post publication dates and requires a reasoning session UUID', () => {
	const posts = getCoresignalInputSchema('employeePosts.searchByFilters');
	expect(posts.safeParse({ date_published_gte: 'yesterday' }).success).toBe(
		false,
	);
	expect(
		posts.safeParse({
			date_published_gte: '2026-12-09',
			date_published_lte: null,
		}).success,
	).toBe(true);
	const reasoning = getCoresignalInputSchema(
		'agenticSearch.searchWithClarification',
	);
	expect(reasoning.safeParse({ prompt: 'Find CTOs' }).success).toBe(false);
	expect(
		reasoning.safeParse({
			prompt: 'Find CTOs',
			session_id: '2bf83608-98f4-400b-8724-ec96c5b4141b',
		}).success,
	).toBe(true);
});

it('only retries safe admissions and all regular GETs', () => {
	const operations = coresignalOperations;
	expect(
		operations
			.filter(
				(operation) =>
					operation.retryOnServerError &&
					(operation.id.includes('.start') ||
						(operation.id.startsWith('subscriptions.') &&
							operation.method !== 'GET')),
			)
			.map((operation) => operation.id),
	).toEqual([]);
	expect(
		operations
			.filter(
				(operation) =>
					operation.method === 'GET' &&
					operation.id !== 'bulkRequests.download' &&
					!operation.retryOnServerError,
			)
			.map((operation) => operation.id),
	).toEqual([]);
});
