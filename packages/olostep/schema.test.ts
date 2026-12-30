import { olostepEndpointMeta } from './endpoints/catalog';
import {
	OlostepManifestSchema,
	olostepDefinitions,
	olostepManifest,
	olostepOperations,
} from './endpoints/manifest';
import {
	getOlostepInputSchema,
	getOlostepOutputSchema,
} from './endpoints/openapi-schema';
import { OLOSTEP_OPERATION_IDS } from './endpoints/operation-types';

const ids = olostepOperations.map((operation) => operation.id);
const OPERATION_COUNT = 42;

describe('olostep-manifest.json', () => {
	it('matches the manifest schema', () => {
		expect(
			OlostepManifestSchema.safeParse(olostepManifest).error?.issues ?? [],
		).toEqual([]);
	});

	it(`has ${OPERATION_COUNT} operations, one per id and route`, () => {
		expect(ids).toHaveLength(OPERATION_COUNT);
		expect(new Set(ids).size).toBe(OPERATION_COUNT);
		expect([...OLOSTEP_OPERATION_IDS].sort()).toEqual([...ids].sort());
		const routes = new Set(
			olostepOperations.map((o) => `${o.method} ${o.path}`),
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
					!(inner in olostepDefinitions)
				) {
					missing.add(inner);
				}
				visit(inner);
			}
		};
		visit(olostepManifest);
		expect([...missing]).toEqual([]);
	});

	it('marks every path parameter required', () => {
		const loose: string[] = [];
		for (const operation of olostepOperations) {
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
				getOlostepInputSchema(id);
				getOlostepOutputSchema(id);
			} catch (error) {
				failed.push(`${id}: ${(error as Error).message}`);
			}
		}
		expect(failed).toEqual([]);
	});

	it('requires path parameters and refuses unknown keys on body-less routes', () => {
		for (const operation of olostepOperations) {
			if (operation.request !== 'none') continue;
			const schema = getOlostepInputSchema(operation.id);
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
		const failed: string[] = [];
		for (const operation of olostepOperations) {
			if (operation.response !== 'json') continue;
			const output = operation.output ?? {};
			const resolved =
				typeof output.$ref === 'string'
					? (olostepDefinitions[output.$ref] ?? {})
					: output;
			if (resolved.type !== 'object' || !resolved.properties) continue;
			const parsed = getOlostepOutputSchema(operation.id).safeParse({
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
		const wrong = olostepOperations
			.filter((o) => o.method === 'DELETE')
			.filter(
				(o) =>
					olostepEndpointMeta[o.id as keyof typeof olostepEndpointMeta]
						.riskLevel !== 'destructive',
			)
			.map((o) => o.id);
		expect(wrong).toEqual([]);
	});

	it('marks every GET read', () => {
		const wrong = olostepOperations
			.filter((o) => o.method === 'GET' && o.id !== 'files.getContent')
			.filter(
				(o) =>
					olostepEndpointMeta[o.id as keyof typeof olostepEndpointMeta]
						.riskLevel !== 'read',
			)
			.map((o) => o.id);
		expect(wrong).toEqual([]);
	});

	it('gives every operation a description', () => {
		const missing = ids.filter(
			(id) =>
				(
					olostepEndpointMeta[id as keyof typeof olostepEndpointMeta]
						.description ?? ''
				).length < 20,
		);
		expect(missing).toEqual([]);
	});
});

it('accepts scalar batch metadata and rejects arrays', () => {
	const create = getOlostepInputSchema('batches.create');
	const update = getOlostepInputSchema('batches.update');
	const item = {
		custom_id: 'html-guide',
		url: 'https://en.wikipedia.org/wiki/Web_scraping',
	};
	const metadata = { priority: 2, urgent: true, title: 'Guide' };
	expect(create.parse({ items: [{ ...item, metadata }] })).toMatchObject({
		items: [{ metadata }],
	});
	expect(
		update.parse({ batch_id: 'batch_a1b2c3d4e5f6g7h8', metadata }),
	).toMatchObject({ metadata });
	expect(
		create.safeParse({ items: [{ ...item, metadata: { title: ['Guide'] } }] })
			.success,
	).toBe(false);
	expect(
		update.safeParse({
			batch_id: 'batch_a1b2c3d4e5f6g7h8',
			metadata: { title: ['Guide'] },
		}).success,
	).toBe(false);
});

it('accepts selector presets and JSON arrays of selectors', () => {
	const input = getOlostepInputSchema('scrapes.create');
	const required = {
		url_to_scrape: 'https://en.wikipedia.org/wiki/Web_scraping',
	};
	for (const option of ['default', 'none', '[".banner","footer"]']) {
		expect(
			input.parse({ ...required, remove_css_selectors: option }),
		).toMatchObject({
			remove_css_selectors: option,
		});
	}
	expect(
		input.safeParse({ ...required, remove_css_selectors: '[true]' }).success,
	).toBe(false);
});
