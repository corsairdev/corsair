import { raindropEndpointMeta } from './endpoints/catalog';
import {
	RaindropManifestSchema,
	raindropDefinitions,
	raindropManifest,
	raindropOperations,
} from './endpoints/manifest';
import {
	getRaindropInputSchema,
	getRaindropOutputSchema,
} from './endpoints/openapi-schema';
import { RAINDROP_OPERATION_IDS } from './endpoints/operation-types';

const ids = raindropOperations.map((operation) => operation.id);
const OPERATION_COUNT = 49;

describe('raindrop-manifest.json', () => {
	it('matches the manifest schema', () => {
		expect(
			RaindropManifestSchema.safeParse(raindropManifest).error?.issues ?? [],
		).toEqual([]);
	});

	it(`has ${OPERATION_COUNT} operations, one per id and route`, () => {
		expect(ids).toHaveLength(OPERATION_COUNT);
		expect(new Set(ids).size).toBe(OPERATION_COUNT);
		expect([...RAINDROP_OPERATION_IDS].sort()).toEqual([...ids].sort());
		const routes = new Set(
			raindropOperations.map((o) => `${o.method} ${o.path}`),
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
					!(inner in raindropDefinitions)
				) {
					missing.add(inner);
				}
				visit(inner);
			}
		};
		visit(raindropManifest);
		expect([...missing]).toEqual([]);
	});

	it('marks every path parameter required', () => {
		const loose: string[] = [];
		for (const operation of raindropOperations) {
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
				getRaindropInputSchema(id);
				getRaindropOutputSchema(id);
			} catch (error) {
				failed.push(`${id}: ${(error as Error).message}`);
			}
		}
		expect(failed).toEqual([]);
	});

	it('requires path parameters and refuses unknown keys on body-less routes', () => {
		for (const operation of raindropOperations) {
			if (operation.request !== 'none') continue;
			const schema = getRaindropInputSchema(operation.id);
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
		for (const operation of raindropOperations) {
			if (operation.response !== 'json') continue;
			const output = operation.output ?? {};
			const resolved =
				typeof output.$ref === 'string'
					? (raindropDefinitions[output.$ref] ?? {})
					: output;
			if (resolved.type !== 'object' || !resolved.properties) continue;
			const parsed = getRaindropOutputSchema(operation.id).safeParse({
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
		const wrong = raindropOperations
			.filter((o) => o.method === 'DELETE')
			.filter(
				(o) =>
					raindropEndpointMeta[o.id as keyof typeof raindropEndpointMeta]
						.riskLevel !== 'destructive',
			)
			.map((o) => o.id);
		expect(wrong).toEqual([]);
	});

	it('marks every non-GET route other than the read POSTs as a change', () => {
		// Routes that only read although they are not a GET (a search sent as POST).
		const readPosts = [
			'import.checkUrls',
			'import.parseFile',
			'raindrops.suggestForLink',
		];
		const wrong = raindropOperations
			.filter((o) => o.method !== 'GET' && !readPosts.includes(o.id))
			.filter(
				(o) =>
					raindropEndpointMeta[o.id as keyof typeof raindropEndpointMeta]
						.riskLevel === 'read',
			)
			.map((o) => o.id);
		expect(wrong).toEqual([]);
	});

	it('marks every GET read, except the one that starts a backup', () => {
		// GET /backup starts a backup and Raindrop emails the owner the export:
		// an operation that sends a message is destructive (R8).
		expect(
			raindropEndpointMeta[
				'backups.create' as keyof typeof raindropEndpointMeta
			].riskLevel,
		).toBe('destructive');
		const wrong = raindropOperations
			.filter((o) => o.method === 'GET' && o.id !== 'backups.create')
			.filter(
				(o) =>
					raindropEndpointMeta[o.id as keyof typeof raindropEndpointMeta]
						.riskLevel !== 'read',
			)
			.map((o) => o.id);
		expect(wrong).toEqual([]);
	});

	it('gives every operation a description', () => {
		const missing = ids.filter(
			(id) =>
				(
					raindropEndpointMeta[id as keyof typeof raindropEndpointMeta]
						.description ?? ''
				).length < 20,
		);
		expect(missing).toEqual([]);
	});
});

describe('string lengths (shared runtime fix, X64)', () => {
	it('refuses an oversized value before copying it, and counts code points, not UTF-16 units', () => {
		const schema = getRaindropInputSchema('raindrops.create');
		const base = { link: 'https://example.com/a' };
		const huge = schema.safeParse({ ...base, title: 'k'.repeat(4_000_000) });
		expect(huge.success).toBe(false);
		expect(JSON.stringify(huge.error?.issues)).toContain('Too long');
		// 1000 emoji are 2000 UTF-16 units but 1000 characters: within the limit.
		expect(
			schema.safeParse({ ...base, title: '\u{1F600}'.repeat(1000) }).success,
		).toBe(true);
		expect(
			schema.safeParse({ ...base, title: '\u{1F600}'.repeat(1001) }).success,
		).toBe(false);
	});
});
