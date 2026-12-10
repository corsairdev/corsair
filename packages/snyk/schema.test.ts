import { snykEndpointMeta } from './endpoints/catalog';
import {
	SnykManifestSchema,
	snykDefinitions,
	snykManifest,
	snykOperations,
} from './endpoints/manifest';
import {
	getSnykInputSchema,
	getSnykOutputSchema,
} from './endpoints/openapi-schema';
import { SNYK_OPERATION_IDS } from './endpoints/operation-types';

const ids = snykOperations.map((operation) => operation.id);
const OPERATION_COUNT = 381;

describe('snyk-manifest.json', () => {
	it('matches the manifest schema', () => {
		expect(
			SnykManifestSchema.safeParse(snykManifest).error?.issues ?? [],
		).toEqual([]);
	});

	it(`has ${OPERATION_COUNT} operations, one per id and route`, () => {
		expect(ids).toHaveLength(OPERATION_COUNT);
		expect(new Set(ids).size).toBe(OPERATION_COUNT);
		expect([...SNYK_OPERATION_IDS].sort()).toEqual([...ids].sort());
		const routes = new Set(snykOperations.map((o) => `${o.method} ${o.path}`));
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
					!(inner in snykDefinitions)
				) {
					missing.add(inner);
				}
				visit(inner);
			}
		};
		visit(snykManifest);
		expect([...missing]).toEqual([]);
	});

	it('marks every path parameter required', () => {
		const loose: string[] = [];
		for (const operation of snykOperations) {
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
				getSnykInputSchema(id);
				getSnykOutputSchema(id);
			} catch (error) {
				failed.push(`${id}: ${(error as Error).message}`);
			}
		}
		expect(failed).toEqual([]);
	});

	it('requires path parameters and refuses unknown keys on body-less routes', () => {
		const bodyless = snykOperations.filter((o) => o.request === 'none');
		expect(bodyless).toHaveLength(234);
		for (const operation of bodyless) {
			const result = getSnykInputSchema(operation.id).safeParse({
				__not_a_field__: 1,
			});
			expect(result.error?.issues.map((issue) => issue.code)).toContain(
				'unrecognized_keys',
			);
		}
		const withPath = bodyless.filter((o) => /\{[\w.-]+\}/.test(o.path));
		expect(withPath).toHaveLength(224);
		for (const operation of withPath) {
			expect(getSnykInputSchema(operation.id).safeParse({}).success).toBe(
				false,
			);
		}
	});

	it('parses JSON responses leniently: unknown fields pass', () => {
		const failed: string[] = [];
		const resolved = (output: Record<string, unknown> = {}) =>
			typeof output.$ref === 'string'
				? (snykDefinitions[output.$ref] ?? {})
				: output;
		const objects = snykOperations.filter(
			(o) =>
				o.response === 'json' &&
				resolved(o.output).type === 'object' &&
				Boolean(resolved(o.output).properties),
		);
		expect(objects).toHaveLength(253);
		for (const operation of objects) {
			const parsed = getSnykOutputSchema(operation.id).safeParse({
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
		const deletes = snykOperations.filter((o) => o.method === 'DELETE');
		expect(deletes).toHaveLength(48);
		const wrong = deletes
			.filter(
				(o) =>
					snykEndpointMeta[o.id as keyof typeof snykEndpointMeta].riskLevel !==
					'destructive',
			)
			.map((o) => o.id);
		expect(wrong).toEqual([]);
	});

	it('rates every non-GET operation above read, except the listed POST reads', () => {
		const reads = snykOperations
			.filter(
				(o) =>
					o.method !== 'GET' &&
					snykEndpointMeta[o.id as keyof typeof snykEndpointMeta].riskLevel ===
						'read',
			)
			.map((o) => o.id)
			.sort();
		expect(reads).toEqual([
			'cloud.permissions.generate',
			'containerImportPolicies.dryRun',
			'depGraphs.test',
			'dependencies.list',
			'findingsDocuments.create',
			'groups.assets.search',
			'groups.inventoryAssets.createSearch',
			'groups.sastRuleExtensions.runTest',
			'inventoryAssets.createSearch',
			'licenses.list',
			'packageTests.runComposerFile',
			'packageTests.runGolangdepFile',
			'packageTests.runGovendorFile',
			'packageTests.runGradleFile',
			'packageTests.runMavenFile',
			'packageTests.runNpmFile',
			'packageTests.runPipFile',
			'packageTests.runRubygemsFile',
			'packageTests.runSbtFile',
			'packageTests.runYarnFile',
			'packages.listIssuesForMany',
			'projects.listAggregatedIssues',
			'projects.listSnapshotAggregatedIssues',
			'projects.listSnapshots',
			'reporting.countIssues',
			'reporting.countLatestIssues',
			'reporting.countLatestProjects',
			'reporting.countProjects',
			'reporting.countTests',
			'reporting.listIssues',
			'reporting.listLatestIssues',
			'sbomTests.create',
			'tenants.inventoryAssets.createSearch',
			'tests.create',
		]);
	});

	it('gives every operation a description', () => {
		const missing = ids.filter(
			(id) =>
				(
					snykEndpointMeta[id as keyof typeof snykEndpointMeta].description ??
					''
				).length < 20,
		);
		expect(missing).toEqual([]);
	});
});
