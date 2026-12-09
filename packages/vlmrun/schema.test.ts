import { vlmrunEndpointMeta } from './endpoints/catalog';
import {
	VlmRunManifestSchema,
	vlmrunDefinitions,
	vlmrunManifest,
	vlmrunOperations,
} from './endpoints/manifest';
import {
	getVlmRunInputSchema,
	getVlmRunOutputSchema,
} from './endpoints/openapi-schema';
import { VLMRUN_OPERATION_IDS } from './endpoints/operation-types';

const ids = vlmrunOperations.map((operation) => operation.id);
const OPERATION_COUNT = 52;

describe('vlmrun-manifest.json', () => {
	it('matches the manifest schema', () => {
		expect(
			VlmRunManifestSchema.safeParse(vlmrunManifest).error?.issues ?? [],
		).toEqual([]);
	});

	it(`has ${OPERATION_COUNT} operations, one per id and route`, () => {
		expect(ids).toHaveLength(OPERATION_COUNT);
		expect(new Set(ids).size).toBe(OPERATION_COUNT);
		expect([...VLMRUN_OPERATION_IDS].sort()).toEqual([...ids].sort());
		const routes = new Set(
			vlmrunOperations.map((o) => `${o.method} ${o.path}`),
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
					!(inner in vlmrunDefinitions)
				) {
					missing.add(inner);
				}
				visit(inner);
			}
		};
		visit(vlmrunManifest);
		expect([...missing]).toEqual([]);
	});

	it('marks every path parameter required', () => {
		const loose: string[] = [];
		for (const operation of vlmrunOperations) {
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
				getVlmRunInputSchema(id);
				getVlmRunOutputSchema(id);
			} catch (error) {
				failed.push(`${id}: ${(error as Error).message}`);
			}
		}
		expect(failed).toEqual([]);
	});

	it('requires path parameters and refuses unknown keys on body-less routes', () => {
		for (const operation of vlmrunOperations) {
			if (operation.request !== 'none') continue;
			const schema = getVlmRunInputSchema(operation.id);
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
		for (const operation of vlmrunOperations) {
			if (operation.response !== 'json') continue;
			const output = operation.output ?? {};
			const resolved =
				typeof output.$ref === 'string'
					? (vlmrunDefinitions[output.$ref] ?? {})
					: output;
			if (resolved.type !== 'object' || !resolved.properties) continue;
			const parsed = getVlmRunOutputSchema(operation.id).safeParse({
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
		const wrong = vlmrunOperations
			.filter((o) => o.method === 'DELETE')
			.filter(
				(o) =>
					String(
						vlmrunEndpointMeta[o.id as keyof typeof vlmrunEndpointMeta]
							.riskLevel,
					) !== 'destructive',
			)
			.map((o) => o.id);
		expect(wrong).toEqual([]);
	});

	it('marks every non-GET route other than the read POSTs as a change', () => {
		// Routes that only read although they are not a GET (a search sent as POST).
		const readPosts: string[] = [
			'agents.lookup',
			'domains.getSchema',
			'skills.lookup',
		];
		const wrong = vlmrunOperations
			.filter((o) => o.method !== 'GET' && !readPosts.includes(o.id))
			.filter(
				(o) =>
					vlmrunEndpointMeta[o.id as keyof typeof vlmrunEndpointMeta]
						.riskLevel === 'read',
			)
			.map((o) => o.id);
		expect(wrong).toEqual([]);
	});

	it('marks every GET read, except the reads that return live credentials', () => {
		// Reads whose response carries a secret in plain text (rule X6).
		const readsAboveRead = [
			'artifacts.download',
			'files.findByHash',
			'files.get',
			'files.list',
			'files.verifyUpload',
			'gatewayFiles.get',
			'skills.getDownloadUrl',
		];
		const wrong = vlmrunOperations
			.filter((o) => o.method === 'GET' && !readsAboveRead.includes(o.id))
			.filter(
				(o) =>
					String(
						vlmrunEndpointMeta[o.id as keyof typeof vlmrunEndpointMeta]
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
					vlmrunEndpointMeta[id as keyof typeof vlmrunEndpointMeta]
						.description ?? ''
				).length < 20,
		);
		expect(missing).toEqual([]);
	});
});
