import { serankingEndpointMeta } from './endpoints/catalog';
import {
	SeRankingManifestSchema,
	serankingDefinitions,
	serankingManifest,
	serankingOperations,
} from './endpoints/manifest';
import {
	getSeRankingInputSchema,
	getSeRankingOutputSchema,
} from './endpoints/openapi-schema';
import { SERANKING_OPERATION_IDS } from './endpoints/operation-types';

const ids = serankingOperations.map((operation) => operation.id);
const OPERATION_COUNT = 65;

describe('seranking-manifest.json', () => {
	it('matches the manifest schema', () => {
		expect(
			SeRankingManifestSchema.safeParse(serankingManifest).error?.issues ?? [],
		).toEqual([]);
	});

	it(`has ${OPERATION_COUNT} operations, one per id and route`, () => {
		expect(ids).toHaveLength(OPERATION_COUNT);
		expect(new Set(ids).size).toBe(OPERATION_COUNT);
		expect([...SERANKING_OPERATION_IDS].sort()).toEqual([...ids].sort());
		const routes = new Set(
			serankingOperations.map((o) => `${o.method} ${o.path}`),
		);
		// serp.getResults and serp.listTasks share GET /v1/serp/classic/tasks:
		// the first sends task_id.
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
					!(inner in serankingDefinitions)
				) {
					missing.add(inner);
				}
				visit(inner);
			}
		};
		visit(serankingManifest);
		expect([...missing]).toEqual([]);
	});
});

describe('schemas', () => {
	it('builds every input and output schema', () => {
		const failed: string[] = [];
		for (const id of ids) {
			try {
				getSeRankingInputSchema(id);
				getSeRankingOutputSchema(id);
			} catch (error) {
				failed.push(`${id}: ${(error as Error).message}`);
			}
		}
		expect(failed).toEqual([]);
	});

	it('refuses unknown keys on every route', () => {
		for (const operation of serankingOperations) {
			const result = getSeRankingInputSchema(operation.id).safeParse({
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
		for (const operation of serankingOperations) {
			if (operation.response !== 'json') continue;
			const output = operation.output ?? {};
			const resolved =
				typeof output.$ref === 'string'
					? (serankingDefinitions[output.$ref] ?? {})
					: output;
			if (resolved.type !== 'object' || !resolved.properties) continue;
			const parsed = getSeRankingOutputSchema(operation.id).safeParse({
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
		const wrong = serankingOperations
			.filter((o) => o.method === 'DELETE')
			.filter(
				(o) =>
					String(
						serankingEndpointMeta[o.id as keyof typeof serankingEndpointMeta]
							.riskLevel,
					) !== 'destructive',
			)
			.map((o) => o.id);
		expect(wrong).toEqual([]);
	});

	it('marks every GET read', () => {
		const wrong = serankingOperations
			.filter((o) => o.method === 'GET')
			.filter(
				(o) =>
					String(
						serankingEndpointMeta[o.id as keyof typeof serankingEndpointMeta]
							.riskLevel,
					) !== 'read',
			)
			.map((o) => o.id);
		expect(wrong).toEqual([]);
	});

	it('marks every non-GET operation write or destructive, except the listed reads', () => {
		// Reads sent as POST (they spend credit and change nothing), named so a new one is a decision.
		const postReads = new Set<string>([
			'aiSearch.getLeaderboard',
			'keywords.getMetrics',
			'serp.addTasks',
		]);
		const wrong = serankingOperations
			.filter((o) => o.method !== 'GET' && !postReads.has(o.id))
			.filter(
				(o) =>
					String(
						serankingEndpointMeta[o.id as keyof typeof serankingEndpointMeta]
							.riskLevel,
					) === 'read',
			)
			.map((o) => o.id);
		expect(wrong).toEqual([]);
		for (const id of postReads) {
			expect(
				serankingOperations.some((o) => o.id === id && o.method !== 'GET'),
			).toBe(true);
		}
	});

	it('pins the risk level of every operation that is not a read', () => {
		const levels = Object.fromEntries(
			serankingOperations
				.filter(
					(o) =>
						String(
							serankingEndpointMeta[o.id as keyof typeof serankingEndpointMeta]
								.riskLevel,
						) !== 'read',
				)
				.map((o) => [
					o.id,
					String(
						serankingEndpointMeta[o.id as keyof typeof serankingEndpointMeta]
							.riskLevel,
					),
				]),
		);
		expect(levels).toEqual({
			'audits.create': 'destructive',
			'audits.createAdvanced': 'destructive',
			'audits.delete': 'destructive',
			'audits.recheck': 'destructive',
			'audits.recheckAdvanced': 'destructive',
			'audits.updateTitle': 'write',
		});
	});

	it('gives every operation a description', () => {
		const missing = ids.filter(
			(id) =>
				(
					serankingEndpointMeta[id as keyof typeof serankingEndpointMeta]
						.description ?? ''
				).length < 20,
		);
		expect(missing).toEqual([]);
	});
});
