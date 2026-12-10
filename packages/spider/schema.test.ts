import { spiderEndpointMeta } from './endpoints/catalog';
import {
	SpiderManifestSchema,
	spiderDefinitions,
	spiderManifest,
	spiderOperations,
} from './endpoints/manifest';
import {
	getSpiderInputSchema,
	getSpiderOutputSchema,
} from './endpoints/openapi-schema';
import { SPIDER_OPERATION_IDS } from './endpoints/operation-types';

const ids = spiderOperations.map((operation) => operation.id);
const OPERATION_COUNT = 16;

describe('spider-manifest.json', () => {
	it('matches the manifest schema', () => {
		expect(
			SpiderManifestSchema.safeParse(spiderManifest).error?.issues ?? [],
		).toEqual([]);
	});

	it(`has ${OPERATION_COUNT} operations, one per id and route`, () => {
		expect(ids).toHaveLength(OPERATION_COUNT);
		expect(new Set(ids).size).toBe(OPERATION_COUNT);
		expect([...SPIDER_OPERATION_IDS].sort()).toEqual([...ids].sort());
		const routes = new Set(
			spiderOperations.map((o) => `${o.method} ${o.path}`),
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
					!(inner in spiderDefinitions)
				) {
					missing.add(inner);
				}
				visit(inner);
			}
		};
		visit(spiderManifest);
		expect([...missing]).toEqual([]);
	});

	it('marks every path parameter required', () => {
		const loose: string[] = [];
		for (const operation of spiderOperations) {
			const properties = (operation.input.properties ?? {}) as Record<
				string,
				// `unknown` because property schemas are raw JSON Schema documents.
				Record<string, unknown>
			>;
			const required = new Set(
				(operation.input.required as string[] | undefined) ?? [],
			);
			for (const [name, schema] of Object.entries(properties)) {
				// pages.fetch.path is optional: left out, the site root is fetched.
				const optional = `${operation.id}.${name}` === 'pages.fetch.path';
				if (
					schema['x-corsair-in'] === 'path' &&
					!required.has(name) &&
					!optional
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
				getSpiderInputSchema(id);
				getSpiderOutputSchema(id);
			} catch (error) {
				failed.push(`${id}: ${(error as Error).message}`);
			}
		}
		expect(failed).toEqual([]);
	});

	it('refuses unknown keys on every route', () => {
		for (const operation of spiderOperations) {
			const result = getSpiderInputSchema(operation.id).safeParse({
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
		for (const operation of spiderOperations) {
			const output = operation.output ?? {};
			const resolved =
				typeof output.$ref === 'string'
					? (spiderDefinitions[output.$ref] ?? {})
					: output;
			if (resolved.type !== 'object' || !resolved.properties) continue;
			const parsed = getSpiderOutputSchema(operation.id).safeParse({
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
	it('marks every GET read', () => {
		const wrong = spiderOperations
			.filter((o) => o.method === 'GET')
			.filter(
				(o) =>
					String(
						spiderEndpointMeta[o.id as keyof typeof spiderEndpointMeta]
							.riskLevel,
					) !== 'read',
			)
			.map((o) => o.id);
		expect(wrong).toEqual([]);
	});

	it('marks every non-GET operation write or destructive, except the listed reads', () => {
		// Reads sent as POST (they spend credit and change nothing), named so a new one is a decision.
		const postReads = new Set<string>([
			'ai.collectLinks',
			'ai.crawl',
			'ai.scrape',
			'ai.search',
			'html.transform',
			'pages.fetch',
			'screenshots.capture',
			'unlimited.collectLinks',
			'unlimited.crawl',
			'unlimited.scrape',
			'web.collectLinks',
			'web.crawl',
			'web.scrape',
			'web.search',
		]);
		const wrong = spiderOperations
			.filter((o) => o.method !== 'GET' && !postReads.has(o.id))
			.filter(
				(o) =>
					String(
						spiderEndpointMeta[o.id as keyof typeof spiderEndpointMeta]
							.riskLevel,
					) === 'read',
			)
			.map((o) => o.id);
		expect(wrong).toEqual([]);
		for (const id of postReads) {
			expect(
				spiderOperations.some((o) => o.id === id && o.method !== 'GET'),
			).toBe(true);
		}
	});

	it('pins the risk level of every operation that is not a read', () => {
		const levels = Object.fromEntries(
			spiderOperations
				.filter(
					(o) =>
						String(
							spiderEndpointMeta[o.id as keyof typeof spiderEndpointMeta]
								.riskLevel,
						) !== 'read',
				)
				.map((o) => [
					o.id,
					String(
						spiderEndpointMeta[o.id as keyof typeof spiderEndpointMeta]
							.riskLevel,
					),
				]),
		);
		expect(levels).toEqual({
			'ai.browse': 'destructive',
		});
	});

	it('gives every operation a description', () => {
		const missing = ids.filter(
			(id) =>
				(
					spiderEndpointMeta[id as keyof typeof spiderEndpointMeta]
						.description ?? ''
				).length < 20,
		);
		expect(missing).toEqual([]);
	});
});
