import { scrapingbeeEndpointMeta } from './endpoints/catalog';
import {
	ScrapingbeeManifestSchema,
	scrapingbeeDefinitions,
	scrapingbeeManifest,
	scrapingbeeOperations,
} from './endpoints/manifest';
import {
	getScrapingbeeInputSchema,
	getScrapingbeeOutputSchema,
} from './endpoints/openapi-schema';
import { SCRAPINGBEE_OPERATION_IDS } from './endpoints/operation-types';

const ids = scrapingbeeOperations.map((operation) => operation.id);
const OPERATION_COUNT = 16;

describe('scrapingbee-manifest.json', () => {
	it('matches the manifest schema', () => {
		expect(
			ScrapingbeeManifestSchema.safeParse(scrapingbeeManifest).error?.issues ??
				[],
		).toEqual([]);
	});

	it(`has ${OPERATION_COUNT} operations, one per id and route`, () => {
		expect(ids).toHaveLength(OPERATION_COUNT);
		expect(new Set(ids).size).toBe(OPERATION_COUNT);
		expect([...SCRAPINGBEE_OPERATION_IDS].sort()).toEqual([...ids].sort());
		const routes = new Set(
			scrapingbeeOperations.map((o) => `${o.method} ${o.path}`),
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
					!(inner in scrapingbeeDefinitions)
				) {
					missing.add(inner);
				}
				visit(inner);
			}
		};
		visit(scrapingbeeManifest);
		expect([...missing]).toEqual([]);
	});
});

describe('schemas', () => {
	it('builds every input and output schema', () => {
		const failed: string[] = [];
		for (const id of ids) {
			try {
				getScrapingbeeInputSchema(id);
				getScrapingbeeOutputSchema(id);
			} catch (error) {
				failed.push(`${id}: ${(error as Error).message}`);
			}
		}
		expect(failed).toEqual([]);
	});

	it('refuses unknown keys on every route', () => {
		for (const operation of scrapingbeeOperations) {
			const result = getScrapingbeeInputSchema(operation.id).safeParse({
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
		for (const operation of scrapingbeeOperations) {
			if (operation.response !== 'json') continue;
			const output = operation.output ?? {};
			const resolved =
				typeof output.$ref === 'string'
					? (scrapingbeeDefinitions[output.$ref] ?? {})
					: output;
			if (resolved.type !== 'object' || !resolved.properties) continue;
			const parsed = getScrapingbeeOutputSchema(operation.id).safeParse({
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
		const wrong = scrapingbeeOperations
			.filter((o) => o.method === 'GET')
			.filter(
				(o) =>
					String(
						scrapingbeeEndpointMeta[
							o.id as keyof typeof scrapingbeeEndpointMeta
						].riskLevel,
					) !== 'read',
			)
			.map((o) => o.id);
		expect(wrong).toEqual([]);
	});

	it('marks every non-GET operation write or destructive, except the listed reads', () => {
		// Reads sent as POST (they spend credit and change nothing), named so a new one is a decision.
		const postReads = new Set<string>([]);
		const wrong = scrapingbeeOperations
			.filter((o) => o.method !== 'GET' && !postReads.has(o.id))
			.filter(
				(o) =>
					String(
						scrapingbeeEndpointMeta[
							o.id as keyof typeof scrapingbeeEndpointMeta
						].riskLevel,
					) === 'read',
			)
			.map((o) => o.id);
		expect(wrong).toEqual([]);
		for (const id of postReads) {
			expect(
				scrapingbeeOperations.some((o) => o.id === id && o.method !== 'GET'),
			).toBe(true);
		}
	});

	it('pins the risk level of every operation that is not a read', () => {
		const levels = Object.fromEntries(
			scrapingbeeOperations
				.filter(
					(o) =>
						String(
							scrapingbeeEndpointMeta[
								o.id as keyof typeof scrapingbeeEndpointMeta
							].riskLevel,
						) !== 'read',
				)
				.map((o) => [
					o.id,
					String(
						scrapingbeeEndpointMeta[
							o.id as keyof typeof scrapingbeeEndpointMeta
						].riskLevel,
					),
				]),
		);
		expect(levels).toEqual({
			'web.post': 'destructive',
			'web.put': 'destructive',
		});
	});

	it('gives every operation a description', () => {
		const missing = ids.filter(
			(id) =>
				(
					scrapingbeeEndpointMeta[id as keyof typeof scrapingbeeEndpointMeta]
						.description ?? ''
				).length < 20,
		);
		expect(missing).toEqual([]);
	});
});
