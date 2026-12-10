import { htmlcsstoimageEndpointMeta } from './endpoints/catalog';
import {
	HtmlCssToImageManifestSchema,
	htmlcsstoimageDefinitions,
	htmlcsstoimageManifest,
	htmlcsstoimageOperations,
} from './endpoints/manifest';
import {
	getHtmlCssToImageInputSchema,
	getHtmlCssToImageOutputSchema,
} from './endpoints/openapi-schema';
import { HTMLCSSTOIMAGE_OPERATION_IDS } from './endpoints/operation-types';

const ids = htmlcsstoimageOperations.map((operation) => operation.id);
const OPERATION_COUNT = 61;

describe('htmlcsstoimage-manifest.json', () => {
	it('matches the manifest schema', () => {
		expect(
			HtmlCssToImageManifestSchema.safeParse(htmlcsstoimageManifest).error
				?.issues ?? [],
		).toEqual([]);
	});

	it(`has ${OPERATION_COUNT} operations, one per ID, route and request encoding`, () => {
		expect(ids).toHaveLength(OPERATION_COUNT);
		expect(new Set(ids).size).toBe(OPERATION_COUNT);
		expect([...HTMLCSSTOIMAGE_OPERATION_IDS].sort()).toEqual([...ids].sort());
		const routes = new Set(
			htmlcsstoimageOperations.map((o) => `${o.method} ${o.path} ${o.request}`),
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
					!(inner in htmlcsstoimageDefinitions)
				) {
					missing.add(inner);
				}
				visit(inner);
			}
		};
		visit(htmlcsstoimageManifest);
		expect([...missing]).toEqual([]);
	});

	it('marks every path parameter required', () => {
		const loose: string[] = [];
		for (const operation of htmlcsstoimageOperations) {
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
				getHtmlCssToImageInputSchema(id);
				getHtmlCssToImageOutputSchema(id);
			} catch (error) {
				failed.push(`${id}: ${(error as Error).message}`);
			}
		}
		expect(failed).toEqual([]);
	});

	it('requires path parameters and refuses unknown keys on body-less routes', () => {
		for (const operation of htmlcsstoimageOperations.filter(
			(item) => item.request === 'none',
		)) {
			const schema = getHtmlCssToImageInputSchema(operation.id);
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
		let checked = 0;
		for (const operation of htmlcsstoimageOperations.filter(
			(item) => item.response === 'json',
		)) {
			const output = operation.output ?? {};
			const resolved =
				typeof output.$ref === 'string'
					? (htmlcsstoimageDefinitions[output.$ref] ?? {})
					: output;
			if (resolved.type !== 'object' || !resolved.properties) continue;
			checked++;
			const parsed = getHtmlCssToImageOutputSchema(operation.id).safeParse({
				__added_later__: { nested: true },
			});
			if (!parsed.success) failed.push(operation.id);
			else
				expect(parsed.data).toMatchObject({
					__added_later__: { nested: true },
				});
		}
		expect(checked).toBeGreaterThan(0);
		expect(failed).toEqual([]);
	});
});

describe('risk levels (R8)', () => {
	it('marks every DELETE destructive', () => {
		const wrong = htmlcsstoimageOperations
			.filter((o) => o.method === 'DELETE')
			.filter(
				(o) =>
					String(
						htmlcsstoimageEndpointMeta[
							o.id as keyof typeof htmlcsstoimageEndpointMeta
						].riskLevel,
					) !== 'destructive',
			)
			.map((o) => o.id);
		expect(wrong).toEqual([]);
	});

	it('marks every non-GET route other than the read POSTs as a change', () => {
		// Routes that only read although they are not a GET (a search sent as POST).
		const readPosts: string[] = [];
		const wrong = htmlcsstoimageOperations
			.filter((o) => o.method !== 'GET' && !readPosts.includes(o.id))
			.filter(
				(o) =>
					htmlcsstoimageEndpointMeta[
						o.id as keyof typeof htmlcsstoimageEndpointMeta
					].riskLevel === 'read',
			)
			.map((o) => o.id);
		expect(wrong).toEqual([]);
	});

	it('gives every operation a description', () => {
		const missing = ids.filter(
			(id) =>
				(
					htmlcsstoimageEndpointMeta[
						id as keyof typeof htmlcsstoimageEndpointMeta
					].description ?? ''
				).length < 20,
		);
		expect(missing).toEqual([]);
	});
});
