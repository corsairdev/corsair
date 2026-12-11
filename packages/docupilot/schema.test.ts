import { docupilotEndpointMeta } from './endpoints/catalog';
import {
	DocupilotManifestSchema,
	docupilotDefinitions,
	docupilotManifest,
	docupilotOperations,
} from './endpoints/manifest';
import {
	getDocupilotInputSchema,
	getDocupilotOutputSchema,
} from './endpoints/openapi-schema';
import { DOCUPILOT_OPERATION_IDS } from './endpoints/operation-types';

const ids = docupilotOperations.map((operation) => operation.id);
const OPERATION_COUNT = 117;

describe('docupilot-manifest.json', () => {
	it('matches the manifest schema', () => {
		expect(
			DocupilotManifestSchema.safeParse(docupilotManifest).error?.issues ?? [],
		).toEqual([]);
	});

	it(`has ${OPERATION_COUNT} operations, one per id and route`, () => {
		expect(ids).toHaveLength(OPERATION_COUNT);
		expect(new Set(ids).size).toBe(OPERATION_COUNT);
		expect([...DOCUPILOT_OPERATION_IDS].sort()).toEqual([...ids].sort());
		const routes = new Set(
			docupilotOperations.map((o) => `${o.method} ${o.path}`),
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
					!(inner in docupilotDefinitions)
				) {
					missing.add(inner);
				}
				visit(inner);
			}
		};
		visit(docupilotManifest);
		expect([...missing]).toEqual([]);
	});

	it('marks every path parameter required', () => {
		const loose: string[] = [];
		for (const operation of docupilotOperations) {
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
			for (const match of operation.path.matchAll(/\{([^{}]+)\}/g)) {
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
				getDocupilotInputSchema(id);
				getDocupilotOutputSchema(id);
			} catch (error) {
				failed.push(`${id}: ${(error as Error).message}`);
			}
		}
		expect(failed).toEqual([]);
	});

	it('requires path parameters and refuses unknown keys on body-less routes', () => {
		for (const operation of docupilotOperations.filter(
			(item) => item.request === 'none',
		)) {
			const schema = getDocupilotInputSchema(operation.id);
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
		for (const operation of docupilotOperations.filter(
			(item) => item.response === 'json',
		)) {
			const output = operation.output ?? {};
			const resolved =
				typeof output.$ref === 'string'
					? (docupilotDefinitions[output.$ref] ?? {})
					: output;
			if (resolved.type !== 'object' || !resolved.properties) continue;
			const parsed = getDocupilotOutputSchema(operation.id).safeParse({
				...(operation.id === 'files.convert'
					? {
							file_url: 'https://example.com/order.pdf',
							file_name: 'Order.pdf',
						}
					: {}),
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
		const wrong = docupilotOperations
			.filter((o) => o.method === 'DELETE')
			.filter(
				(o) =>
					String(
						docupilotEndpointMeta[o.id as keyof typeof docupilotEndpointMeta]
							.riskLevel,
					) !== 'destructive',
			)
			.map((o) => o.id);
		expect(wrong).toEqual([]);
	});

	it('marks every non-GET route other than the read POSTs as a change', () => {
		// Routes that only read although they are not a GET (a search sent as POST).
		const readPosts: string[] = [];
		const wrong = docupilotOperations
			.filter((o) => o.method !== 'GET' && !readPosts.includes(o.id))
			.filter(
				(o) =>
					docupilotEndpointMeta[o.id as keyof typeof docupilotEndpointMeta]
						.riskLevel === 'read',
			)
			.map((o) => o.id);
		expect(wrong).toEqual([]);
	});

	it('gives every operation a description', () => {
		const missing = ids.filter(
			(id) =>
				(
					docupilotEndpointMeta[id as keyof typeof docupilotEndpointMeta]
						.description ?? ''
				).length < 20,
		);
		expect(missing).toEqual([]);
	});
});

it('requires destructive approval for sends and paid generation', () => {
	expect(docupilotEndpointMeta['envelopes.send'].riskLevel).toBe('destructive');
	expect(docupilotEndpointMeta['documents.generate'].riskLevel).toBe(
		'destructive',
	);
	expect(docupilotEndpointMeta['files.convert'].riskLevel).toBe('destructive');
});
