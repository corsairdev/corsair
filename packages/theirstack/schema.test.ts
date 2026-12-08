import { theirstackEndpointMeta } from './endpoints/catalog';
import {
	TheirstackManifestSchema,
	theirstackDefinitions,
	theirstackManifest,
	theirstackOperations,
} from './endpoints/manifest';
import {
	getTheirstackInputSchema,
	getTheirstackOutputSchema,
} from './endpoints/openapi-schema';
import { THEIRSTACK_OPERATION_IDS } from './endpoints/operation-types';

const ids = theirstackOperations.map((operation) => operation.id);
const OPERATION_COUNT = 50;

describe('theirstack-manifest.json', () => {
	it('matches the manifest schema', () => {
		expect(
			TheirstackManifestSchema.safeParse(theirstackManifest).error?.issues ??
				[],
		).toEqual([]);
	});

	it(`has ${OPERATION_COUNT} operations, one per id and route`, () => {
		expect(ids).toHaveLength(OPERATION_COUNT);
		expect(new Set(ids).size).toBe(OPERATION_COUNT);
		expect([...THEIRSTACK_OPERATION_IDS].sort()).toEqual([...ids].sort());
		const routes = new Set(
			theirstackOperations.map((o) => `${o.method} ${o.path}`),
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
					!(inner in theirstackDefinitions)
				) {
					missing.add(inner);
				}
				visit(inner);
			}
		};
		visit(theirstackManifest);
		expect([...missing]).toEqual([]);
	});

	it('marks every path parameter required', () => {
		const loose: string[] = [];
		for (const operation of theirstackOperations) {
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
				getTheirstackInputSchema(id);
				getTheirstackOutputSchema(id);
			} catch (error) {
				failed.push(`${id}: ${(error as Error).message}`);
			}
		}
		expect(failed).toEqual([]);
	});

	it('requires path parameters and refuses unknown keys on body-less routes', () => {
		const schema = getTheirstackInputSchema('companyLists.get');
		const valid = { list_id: 12 };
		expect(schema.safeParse({}).success).toBe(false);
		expect(schema.safeParse(valid).success).toBe(true);
		const withUnknown = schema.safeParse({ ...valid, __not_a_field__: 1 });
		expect(withUnknown.success).toBe(false);
		expect(JSON.stringify(withUnknown.error?.issues)).toContain(
			'unrecognized_keys',
		);
	});

	it('parses JSON responses leniently: unknown fields pass', () => {
		const failed: string[] = [];
		for (const operation of theirstackOperations) {
			if (operation.response !== 'json') continue;
			const output = operation.output ?? {};
			const resolved =
				typeof output.$ref === 'string'
					? (theirstackDefinitions[output.$ref] ?? {})
					: output;
			if (resolved.type !== 'object' || !resolved.properties) continue;
			const parsed = getTheirstackOutputSchema(operation.id).safeParse({
				__added_later__: { nested: true },
			});
			if (!parsed.success) failed.push(operation.id);
		}
		expect(failed).toEqual([]);
	});
});

describe('risk levels (R8)', () => {
	it('marks every DELETE destructive', () => {
		const wrong = theirstackOperations
			.filter((o) => o.method === 'DELETE')
			.filter(
				(o) =>
					String(
						theirstackEndpointMeta[o.id as keyof typeof theirstackEndpointMeta]
							.riskLevel,
					) !== 'destructive',
			)
			.map((o) => o.id);
		expect(wrong).toEqual([]);
	});

	it('marks every GET read', () => {
		const wrong = theirstackOperations
			.filter((o) => o.method === 'GET')
			.filter(
				(o) =>
					String(
						theirstackEndpointMeta[o.id as keyof typeof theirstackEndpointMeta]
							.riskLevel,
					) !== 'read',
			)
			.map((o) => o.id);
		expect(wrong).toEqual([]);
	});

	it('gives every operation a description', () => {
		const missing = ids.filter(
			(id) =>
				(
					theirstackEndpointMeta[id as keyof typeof theirstackEndpointMeta]
						.description ?? ''
				).length < 20,
		);
		expect(missing).toEqual([]);
	});
});

it('validates TheirStack conditional inputs', () => {
	const links = getTheirstackInputSchema('appUrls.generate');
	expect(links.safeParse({ type: 'company_list' }).success).toBe(false);
	expect(links.safeParse({ type: 'company_list', list_id: 12 }).success).toBe(
		true,
	);
	const tests = getTheirstackInputSchema('webhookSubscriptions.sendTest');
	expect(
		tests.safeParse({ url: 'https://example.com/hook', event_type: null })
			.success,
	).toBe(false);
	expect(tests.safeParse({ webhook_id: 32 }).success).toBe(true);
	expect(
		tests.safeParse({ url: 'https://example.com/hook', event_type: 'job_new' })
			.success,
	).toBe(true);
	const saved = getTheirstackInputSchema('savedSearches.update');
	expect(
		saved.safeParse({
			search_id: 1,
			type: 'companies',
			body: { job_title_or: ['Engineer'] },
		}).success,
	).toBe(false);
	expect(
		saved.safeParse({
			search_id: 1,
			type: 'jobs',
			body: { job_title_or: ['Engineer'] },
		}).success,
	).toBe(true);
	expect(
		saved.safeParse({ search_id: 1, name: 'Engineering hiring' }).success,
	).toBe(true);
	const jobs = getTheirstackInputSchema('jobs.search');
	expect(
		jobs.safeParse({ job_location_or: [5128581, { id: 5128581 }] }).success,
	).toBe(true);
});
