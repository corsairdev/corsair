import { crawlbaseEndpointMeta } from './endpoints/catalog';
import {
	CrawlbaseManifestSchema,
	crawlbaseDefinitions,
	crawlbaseManifest,
	crawlbaseOperations,
} from './endpoints/manifest';
import {
	getCrawlbaseInputSchema,
	getCrawlbaseOutputSchema,
} from './endpoints/openapi-schema';
import { CRAWLBASE_OPERATION_IDS } from './endpoints/operation-types';

const ids = crawlbaseOperations.map((operation) => operation.id);
const OPERATION_COUNT = 21;

describe('crawlbase-manifest.json', () => {
	it('matches the manifest schema', () => {
		expect(
			CrawlbaseManifestSchema.safeParse(crawlbaseManifest).error?.issues ?? [],
		).toEqual([]);
	});

	it(`has ${OPERATION_COUNT} operations, one per id and route`, () => {
		expect(ids).toHaveLength(OPERATION_COUNT);
		expect(new Set(ids).size).toBe(OPERATION_COUNT);
		expect([...CRAWLBASE_OPERATION_IDS].sort()).toEqual([...ids].sort());
		const routes = new Set(
			crawlbaseOperations.map(
				(o) => `${o.method} ${o.path} ${JSON.stringify(o.presetQuery ?? {})}`,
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
					!(inner in crawlbaseDefinitions)
				) {
					missing.add(inner);
				}
				visit(inner);
			}
		};
		visit(crawlbaseManifest);
		expect([...missing]).toEqual([]);
	});

	it('marks every path parameter required', () => {
		const loose: string[] = [];
		for (const operation of crawlbaseOperations) {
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
				getCrawlbaseInputSchema(id);
				getCrawlbaseOutputSchema(id);
			} catch (error) {
				failed.push(`${id}: ${(error as Error).message}`);
			}
		}
		expect(failed).toEqual([]);
	});

	it('refuses unknown keys on every route', () => {
		for (const operation of crawlbaseOperations) {
			const result = getCrawlbaseInputSchema(operation.id).safeParse({
				__not_a_field__: 1,
			});
			expect([
				operation.id,
				result.error?.issues.some(
					(issue) => issue.code === 'unrecognized_keys',
				),
			]).toEqual([operation.id, true]);
		}
	});

	it('parses JSON responses leniently: unknown fields pass', () => {
		const failed: string[] = [];
		for (const operation of crawlbaseOperations) {
			if (operation.response !== 'json') continue;
			const output = operation.output ?? {};
			const resolved =
				typeof output.$ref === 'string'
					? (crawlbaseDefinitions[output.$ref] ?? {})
					: output;
			if (resolved.type !== 'object' || !resolved.properties) continue;
			const parsed = getCrawlbaseOutputSchema(operation.id).safeParse({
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
		const wrong = crawlbaseOperations
			.filter((o) => o.method === 'DELETE')
			.filter(
				(o) =>
					String(
						crawlbaseEndpointMeta[o.id as keyof typeof crawlbaseEndpointMeta]
							.riskLevel,
					) !== 'destructive',
			)
			.map((o) => o.id);
		expect(wrong).toEqual([]);
	});

	it('marks every GET read, except the listed ones', () => {
		// A GET whose answer holds a secret (X6) or that starts spending (X24) is not a read; each is named so a new one is a decision.
		const secretReads = new Set<string>(['crawlers.push']);
		const wrong = crawlbaseOperations
			.filter((o) => o.method === 'GET' && !secretReads.has(o.id))
			.filter(
				(o) =>
					String(
						crawlbaseEndpointMeta[o.id as keyof typeof crawlbaseEndpointMeta]
							.riskLevel,
					) !== 'read',
			)
			.map((o) => o.id);
		expect(wrong).toEqual([]);
	});

	it('marks every non-GET operation write or destructive, except the listed reads', () => {
		// Reads sent as POST (they spend credit and change nothing), named so a new one is a decision.
		const postReads = new Set<string>(['storage.getMany']);
		const wrong = crawlbaseOperations
			.filter((o) => o.method !== 'GET' && !postReads.has(o.id))
			.filter(
				(o) =>
					String(
						crawlbaseEndpointMeta[o.id as keyof typeof crawlbaseEndpointMeta]
							.riskLevel,
					) === 'read',
			)
			.map((o) => o.id);
		expect(wrong).toEqual([]);
		for (const id of postReads) {
			expect(
				crawlbaseOperations.some((o) => o.id === id && o.method !== 'GET'),
			).toBe(true);
		}
	});

	it('pins the risk level of every operation that is not a read', () => {
		const levels = Object.fromEntries(
			crawlbaseOperations
				.filter(
					(o) =>
						String(
							crawlbaseEndpointMeta[o.id as keyof typeof crawlbaseEndpointMeta]
								.riskLevel,
						) !== 'read',
				)
				.map((o) => [
					o.id,
					String(
						crawlbaseEndpointMeta[o.id as keyof typeof crawlbaseEndpointMeta]
							.riskLevel,
					),
				]),
		);
		expect(levels).toEqual({
			'crawlers.create': 'write',
			'crawlers.delete': 'destructive',
			'crawlers.pause': 'write',
			'crawlers.purge': 'destructive',
			'crawlers.push': 'destructive',
			'crawlers.unpause': 'destructive',
			'crawlers.update': 'write',
			'pages.post': 'destructive',
			'pages.put': 'destructive',
			'storage.delete': 'destructive',
			'storage.deleteMany': 'destructive',
		});
	});

	it('gives every operation a description', () => {
		const missing = ids.filter(
			(id) =>
				(
					crawlbaseEndpointMeta[id as keyof typeof crawlbaseEndpointMeta]
						.description ?? ''
				).length < 20,
		);
		expect(missing).toEqual([]);
	});
});
