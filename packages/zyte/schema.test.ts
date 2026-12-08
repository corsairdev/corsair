import { zyteEndpointMeta } from './endpoints/catalog';
import {
	ZyteManifestSchema,
	zyteDefinitions,
	zyteManifest,
	zyteOperations,
} from './endpoints/manifest';
import {
	getZyteInputSchema,
	getZyteOutputSchema,
} from './endpoints/openapi-schema';
import { ZYTE_OPERATION_IDS } from './endpoints/operation-types';

const ids = zyteOperations.map((operation) => operation.id);
const OPERATION_COUNT = 16;

describe('zyte-manifest.json', () => {
	it('matches the manifest schema', () => {
		expect(
			ZyteManifestSchema.safeParse(zyteManifest).error?.issues ?? [],
		).toEqual([]);
	});

	it(`has ${OPERATION_COUNT} operations, one per id and route`, () => {
		expect(ids).toHaveLength(OPERATION_COUNT);
		expect(new Set(ids).size).toBe(OPERATION_COUNT);
		expect([...ZYTE_OPERATION_IDS].sort()).toEqual([...ids].sort());
		const routes = new Set(
			zyteOperations.map(
				(o) => `${o.method} ${o.path} ${JSON.stringify(o.presetBody ?? {})}`,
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
					!(inner in zyteDefinitions)
				) {
					missing.add(inner);
				}
				visit(inner);
			}
		};
		visit(zyteManifest);
		expect([...missing]).toEqual([]);
	});
});

describe('schemas', () => {
	it('builds every input and output schema', () => {
		const failed: string[] = [];
		for (const id of ids) {
			try {
				getZyteInputSchema(id);
				getZyteOutputSchema(id);
			} catch (error) {
				failed.push(`${id}: ${(error as Error).message}`);
			}
		}
		expect(failed).toEqual([]);
	});

	it('refuses unknown keys on every route', () => {
		for (const operation of zyteOperations) {
			const result = getZyteInputSchema(operation.id).safeParse({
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
		let checked = 0;
		for (const operation of zyteOperations) {
			const output = operation.output ?? {};
			const resolved =
				typeof output.$ref === 'string'
					? (zyteDefinitions[output.$ref] ?? {})
					: output;
			if (resolved.type !== 'object' || !resolved.properties) continue;
			checked += 1;
			const parsed = getZyteOutputSchema(operation.id).safeParse({
				url: 'https://toscrape.com/',
				__added_later__: { nested: true },
			});
			if (!parsed.success) failed.push(operation.id);
			else
				expect(parsed.data).toMatchObject({
					__added_later__: { nested: true },
				});
		}
		expect(failed).toEqual([]);
		// Every operation answers Response200, an object: none is skipped.
		expect(checked).toBe(zyteOperations.length);
	});
});

describe('risk levels (R8)', () => {
	it('marks every GET read', () => {
		const wrong = zyteOperations
			.filter((o) => o.method === 'GET')
			.filter(
				(o) =>
					String(
						zyteEndpointMeta[o.id as keyof typeof zyteEndpointMeta].riskLevel,
					) !== 'read',
			)
			.map((o) => o.id);
		expect(wrong).toEqual([]);
	});

	it('marks every non-GET operation write or destructive, except the listed reads', () => {
		// Reads sent as POST (they spend credit and change nothing), named so a new one is a decision.
		const postReads = new Set<string>([
			'articleLists.extract',
			'articleNavigation.extract',
			'articles.extract',
			'forumThreads.extract',
			'jobPostingNavigation.extract',
			'jobPostings.extract',
			'pageContent.extract',
			'pages.getBrowserHtml',
			'pages.getHttpResponse',
			'pages.getMarkdown',
			'pages.takeScreenshot',
			'productLists.extract',
			'productNavigation.extract',
			'products.extract',
			'serp.extract',
		]);
		const wrong = zyteOperations
			.filter((o) => o.method !== 'GET' && !postReads.has(o.id))
			.filter(
				(o) =>
					String(
						zyteEndpointMeta[o.id as keyof typeof zyteEndpointMeta].riskLevel,
					) === 'read',
			)
			.map((o) => o.id);
		expect(wrong).toEqual([]);
		for (const id of postReads) {
			expect(
				zyteOperations.some((o) => o.id === id && o.method !== 'GET'),
			).toBe(true);
		}
	});

	it('pins the risk level of every operation that is not a read', () => {
		const levels = Object.fromEntries(
			zyteOperations
				.filter(
					(o) =>
						String(
							zyteEndpointMeta[o.id as keyof typeof zyteEndpointMeta].riskLevel,
						) !== 'read',
				)
				.map((o) => [
					o.id,
					String(
						zyteEndpointMeta[o.id as keyof typeof zyteEndpointMeta].riskLevel,
					),
				]),
		);
		expect(levels).toEqual({
			'extract.run': 'destructive',
		});
	});

	it('gives every operation a description', () => {
		const missing = ids.filter(
			(id) =>
				(
					zyteEndpointMeta[id as keyof typeof zyteEndpointMeta].description ??
					''
				).length < 20,
		);
		expect(missing).toEqual([]);
	});
});
