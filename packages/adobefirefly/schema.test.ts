import { adobefireflyEndpointMeta } from './endpoints/catalog';
import {
	AdobeFireflyManifestSchema,
	adobefireflyDefinitions,
	adobefireflyManifest,
	adobefireflyOperations,
} from './endpoints/manifest';
import {
	getAdobeFireflyInputSchema,
	getAdobeFireflyOutputSchema,
} from './endpoints/openapi-schema';
import { ADOBEFIREFLY_OPERATION_IDS } from './endpoints/operation-types';

const ids = adobefireflyOperations.map((operation) => operation.id);
const OPERATION_COUNT = 14;

describe('adobefirefly-manifest.json', () => {
	it('matches the manifest schema', () => {
		expect(
			AdobeFireflyManifestSchema.safeParse(adobefireflyManifest).error
				?.issues ?? [],
		).toEqual([]);
	});

	it(`has ${OPERATION_COUNT} operations, one per id and route`, () => {
		expect(ids).toHaveLength(OPERATION_COUNT);
		expect(new Set(ids).size).toBe(OPERATION_COUNT);
		expect([...ADOBEFIREFLY_OPERATION_IDS].sort()).toEqual([...ids].sort());
		const routes = new Set(
			adobefireflyOperations.map((o) => `${o.method} ${o.path}`),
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
					!(inner in adobefireflyDefinitions)
				) {
					missing.add(inner);
				}
				visit(inner);
			}
		};
		visit(adobefireflyManifest);
		expect([...missing]).toEqual([]);
	});

	it('marks every path parameter required', () => {
		const loose: string[] = [];
		for (const operation of adobefireflyOperations) {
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
				getAdobeFireflyInputSchema(id);
				getAdobeFireflyOutputSchema(id);
			} catch (error) {
				failed.push(`${id}: ${(error as Error).message}`);
			}
		}
		expect(failed).toEqual([]);
	});

	it('requires path parameters and refuses unknown keys on body-less routes', () => {
		for (const operation of adobefireflyOperations) {
			if (operation.request !== 'none') continue;
			const schema = getAdobeFireflyInputSchema(operation.id);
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
		for (const operation of adobefireflyOperations) {
			if (operation.response !== 'json') continue;
			const output = operation.output ?? {};
			const resolved =
				typeof output.$ref === 'string'
					? (adobefireflyDefinitions[output.$ref] ?? {})
					: output;
			if (resolved.type !== 'object' || !resolved.properties) continue;
			const parsed = getAdobeFireflyOutputSchema(operation.id).safeParse({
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
		const wrong = adobefireflyOperations
			.filter((o) => o.method === 'DELETE')
			.filter(
				(o) =>
					String(
						adobefireflyEndpointMeta[
							o.id as keyof typeof adobefireflyEndpointMeta
						].riskLevel,
					) !== 'destructive',
			)
			.map((o) => o.id);
		expect(wrong).toEqual([]);
	});

	it('marks every non-GET route other than the read POSTs as a change', () => {
		// Routes that only read although they are not a GET (a search sent as POST).
		const readPosts: string[] = [];
		const wrong = adobefireflyOperations
			.filter((o) => o.method !== 'GET' && !readPosts.includes(o.id))
			.filter(
				(o) =>
					adobefireflyEndpointMeta[
						o.id as keyof typeof adobefireflyEndpointMeta
					].riskLevel === 'read',
			)
			.map((o) => o.id);
		expect(wrong).toEqual([]);
	});

	it('gives every operation a description', () => {
		const missing = ids.filter(
			(id) =>
				(
					adobefireflyEndpointMeta[id as keyof typeof adobefireflyEndpointMeta]
						.description ?? ''
				).length < 20,
		);
		expect(missing).toEqual([]);
	});
});
