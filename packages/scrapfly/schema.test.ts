import { scrapflyEndpointMeta } from './endpoints/catalog';
import {
	ScrapflyManifestSchema,
	scrapflyDefinitions,
	scrapflyManifest,
	scrapflyOperations,
} from './endpoints/manifest';
import {
	getScrapflyInputSchema,
	getScrapflyOutputSchema,
} from './endpoints/openapi-schema';
import { SCRAPFLY_OPERATION_IDS } from './endpoints/operation-types';

const ids = scrapflyOperations.map((operation) => operation.id);
const OPERATION_COUNT = 50;

describe('scrapfly-manifest.json', () => {
	it('matches the manifest schema', () => {
		expect(
			ScrapflyManifestSchema.safeParse(scrapflyManifest).error?.issues ?? [],
		).toEqual([]);
	});

	it(`has ${OPERATION_COUNT} operations, one per id and route`, () => {
		expect(ids).toHaveLength(OPERATION_COUNT);
		expect(new Set(ids).size).toBe(OPERATION_COUNT);
		expect([...SCRAPFLY_OPERATION_IDS].sort()).toEqual([...ids].sort());
		const routes = new Set(
			scrapflyOperations.map((o) => `${o.method} ${o.path}`),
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
					!(inner in scrapflyDefinitions)
				) {
					missing.add(inner);
				}
				visit(inner);
			}
		};
		visit(scrapflyManifest);
		expect([...missing]).toEqual([]);
	});

	it('marks every path parameter required', () => {
		const loose: string[] = [];
		for (const operation of scrapflyOperations) {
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
				getScrapflyInputSchema(id);
				getScrapflyOutputSchema(id);
			} catch (error) {
				failed.push(`${id}: ${(error as Error).message}`);
			}
		}
		expect(failed).toEqual([]);
	});

	it('refuses unknown keys on every route', () => {
		for (const operation of scrapflyOperations) {
			const result = getScrapflyInputSchema(operation.id).safeParse({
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
		for (const operation of scrapflyOperations) {
			if (operation.response !== 'json') continue;
			const output = operation.output ?? {};
			const resolved =
				typeof output.$ref === 'string'
					? (scrapflyDefinitions[output.$ref] ?? {})
					: output;
			if (resolved.type !== 'object' || !resolved.properties) continue;
			const parsed = getScrapflyOutputSchema(operation.id).safeParse({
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
		const wrong = scrapflyOperations
			.filter((o) => o.method === 'DELETE')
			.filter(
				(o) =>
					String(
						scrapflyEndpointMeta[o.id as keyof typeof scrapflyEndpointMeta]
							.riskLevel,
					) !== 'destructive',
			)
			.map((o) => o.id);
		expect(wrong).toEqual([]);
	});

	it('marks every GET read, except the listed ones whose answer holds a secret', () => {
		// Review X6: a GET that returns a secret (a signing key) is destructive, named so a new one is a decision.
		const secretReads = new Set<string>(['alerts.get']);
		const wrong = scrapflyOperations
			.filter((o) => o.method === 'GET' && !secretReads.has(o.id))
			.filter(
				(o) =>
					String(
						scrapflyEndpointMeta[o.id as keyof typeof scrapflyEndpointMeta]
							.riskLevel,
					) !== 'read',
			)
			.map((o) => o.id);
		expect(wrong).toEqual([]);
	});

	it('marks every non-GET operation write or destructive, except the listed reads', () => {
		// Reads sent as POST (they spend credit and change nothing), named so a new one is a decision.
		const postReads = new Set<string>([
			'crawls.extract',
			'crawls.prompt',
			'crawls.promptOne',
			'crawls.search',
			'extraction.extract',
			'scrape.classify',
		]);
		const wrong = scrapflyOperations
			.filter((o) => o.method !== 'GET' && !postReads.has(o.id))
			.filter(
				(o) =>
					String(
						scrapflyEndpointMeta[o.id as keyof typeof scrapflyEndpointMeta]
							.riskLevel,
					) === 'read',
			)
			.map((o) => o.id);
		expect(wrong).toEqual([]);
		for (const id of postReads) {
			expect(
				scrapflyOperations.some((o) => o.id === id && o.method !== 'GET'),
			).toBe(true);
		}
	});

	it('pins the risk level of every operation that is not a read', () => {
		const levels = Object.fromEntries(
			scrapflyOperations
				.filter(
					(o) =>
						String(
							scrapflyEndpointMeta[o.id as keyof typeof scrapflyEndpointMeta]
								.riskLevel,
						) !== 'read',
				)
				.map((o) => [
					o.id,
					String(
						scrapflyEndpointMeta[o.id as keyof typeof scrapflyEndpointMeta]
							.riskLevel,
					),
				]),
		);
		expect(levels).toEqual({
			'alerts.get': 'destructive',
			'alerts.test': 'destructive',
			'crawlSchedules.cancel': 'destructive',
			'crawlSchedules.create': 'destructive',
			'crawlSchedules.execute': 'destructive',
			'crawlSchedules.pause': 'write',
			'crawlSchedules.resume': 'destructive',
			'crawlSchedules.update': 'destructive',
			'crawls.cancel': 'write',
			'crawls.create': 'destructive',
			'crawls.refresh': 'destructive',
			'crawls.updateRefresh': 'destructive',
			'scrape.patch': 'destructive',
			'scrape.post': 'destructive',
			'scrape.put': 'destructive',
			'scrapeSchedules.cancel': 'destructive',
			'scrapeSchedules.create': 'destructive',
			'scrapeSchedules.execute': 'destructive',
			'scrapeSchedules.pause': 'write',
			'scrapeSchedules.resume': 'destructive',
			'scrapeSchedules.update': 'destructive',
			'screenshotSchedules.cancel': 'destructive',
			'screenshotSchedules.create': 'destructive',
			'screenshotSchedules.execute': 'destructive',
			'screenshotSchedules.pause': 'write',
			'screenshotSchedules.resume': 'destructive',
			'screenshotSchedules.update': 'destructive',
		});
	});

	it('gives every operation a description', () => {
		const missing = ids.filter(
			(id) =>
				(
					scrapflyEndpointMeta[id as keyof typeof scrapflyEndpointMeta]
						.description ?? ''
				).length < 20,
		);
		expect(missing).toEqual([]);
	});
});
