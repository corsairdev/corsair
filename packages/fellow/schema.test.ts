import { fellowEndpointMeta } from './endpoints/catalog';
import {
	FellowManifestSchema,
	fellowDefinitions,
	fellowManifest,
	fellowOperations,
} from './endpoints/manifest';
import {
	getFellowInputSchema,
	getFellowOutputSchema,
} from './endpoints/openapi-schema';
import { FELLOW_OPERATION_IDS } from './endpoints/operation-types';

const ids = fellowOperations.map((operation) => operation.id);
const OPERATION_COUNT = 23;

describe('fellow-manifest.json', () => {
	it('matches the manifest schema', () => {
		expect(
			FellowManifestSchema.safeParse(fellowManifest).error?.issues ?? [],
		).toEqual([]);
	});

	it(`has ${OPERATION_COUNT} operations, one per id and route`, () => {
		expect(ids).toHaveLength(OPERATION_COUNT);
		expect(new Set(ids).size).toBe(OPERATION_COUNT);
		expect([...FELLOW_OPERATION_IDS].sort()).toEqual([...ids].sort());
		const routes = new Set(
			fellowOperations.map((o) => `${o.method} ${o.path}`),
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
					!(inner in fellowDefinitions)
				) {
					missing.add(inner);
				}
				visit(inner);
			}
		};
		visit(fellowManifest);
		expect([...missing]).toEqual([]);
	});

	it('marks every path parameter required', () => {
		const loose: string[] = [];
		for (const operation of fellowOperations) {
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
				getFellowInputSchema(id);
				getFellowOutputSchema(id);
			} catch (error) {
				failed.push(`${id}: ${(error as Error).message}`);
			}
		}
		expect(failed).toEqual([]);
	});

	it('requires path parameters and refuses unknown keys on body-less routes', () => {
		for (const operation of fellowOperations) {
			if (operation.request !== 'none') continue;
			const schema = getFellowInputSchema(operation.id);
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
		for (const operation of fellowOperations) {
			if (operation.response !== 'json') continue;
			const output = operation.output ?? {};
			const resolved =
				typeof output.$ref === 'string'
					? (fellowDefinitions[output.$ref] ?? {})
					: output;
			if (resolved.type !== 'object' || !resolved.properties) continue;
			const parsed = getFellowOutputSchema(operation.id).safeParse({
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
		const deletes = fellowOperations.filter((o) => o.method === 'DELETE');
		// notes.delete, recordings.delete, webhooks.delete.
		expect(deletes.map((o) => o.id).sort()).toEqual([
			'notes.delete',
			'recordings.delete',
			'webhooks.delete',
		]);
		const wrong = deletes
			.filter(
				(o) =>
					fellowEndpointMeta[o.id as keyof typeof fellowEndpointMeta]
						.riskLevel !== 'destructive',
			)
			.map((o) => o.id);
		expect(wrong).toEqual([]);
	});

	it('marks every non-GET route other than the read POSTs as a change', () => {
		// Routes that only read although they are not a GET (a search sent as POST).
		const readPosts = [
			'actionItems.list',
			'notes.list',
			'recordings.list',
			'uploads.list',
		];
		const wrong = fellowOperations
			.filter((o) => o.method !== 'GET' && !readPosts.includes(o.id))
			.filter(
				(o) =>
					fellowEndpointMeta[o.id as keyof typeof fellowEndpointMeta]
						.riskLevel === 'read',
			)
			.map((o) => o.id);
		expect(wrong).toEqual([]);
	});

	it('marks every GET read', () => {
		const wrong = fellowOperations
			.filter((o) => o.method === 'GET')
			.filter(
				(o) =>
					fellowEndpointMeta[o.id as keyof typeof fellowEndpointMeta]
						.riskLevel !== 'read',
			)
			.map((o) => o.id);
		expect(wrong).toEqual([]);
	});

	it('gives every operation a description', () => {
		const missing = ids.filter(
			(id) =>
				(
					fellowEndpointMeta[id as keyof typeof fellowEndpointMeta]
						.description ?? ''
				).length < 20,
		);
		expect(missing).toEqual([]);
	});
});

describe('string lengths', () => {
	it('refuses an oversized value and counts code points, not UTF-16 units', () => {
		const schema = getFellowInputSchema('recordings.upload');
		const base = { url: 'https://media.test/call.mp4' };
		const huge = schema.safeParse({ ...base, title: 't'.repeat(4_000_000) });
		expect(huge.success).toBe(false);
		expect(JSON.stringify(huge.error?.issues)).toContain('Too long');
		// 255 emoji are 510 UTF-16 units but 255 characters: within the limit.
		expect(
			schema.safeParse({ ...base, title: '\u{1F600}'.repeat(255) }).success,
		).toBe(true);
		expect(
			schema.safeParse({ ...base, title: '\u{1F600}'.repeat(256) }).success,
		).toBe(false);
	});

	it('refuses an empty url on an otherwise valid upload, at url', () => {
		const schema = getFellowInputSchema('recordings.upload');
		const valid = { url: 'https://media.test/call.mp4', title: 'Weekly sync' };
		expect(schema.safeParse(valid).success).toBe(true);
		const empty = schema.safeParse({ ...valid, url: '' });
		expect(empty.success).toBe(false);
		expect(empty.error?.issues.map((issue) => issue.path.join('.'))).toEqual([
			'url',
		]);
	});
});

describe('oneOf on a request', () => {
	it('takes exactly one media_auth shape, and keeps null and single shapes', () => {
		const schema = getFellowInputSchema('recordings.upload');
		const upload = { url: 'https://media.test/call.mp4', title: 'Weekly sync' };
		for (const media_auth of [
			null,
			{ token: 'abc' },
			{ type: 'bearer_token', token: 'abc' },
			{ type: 'basic_auth', username: 'u', password: 'p' },
			{ username: 'u', password: 'p' },
		]) {
			expect(schema.safeParse({ ...upload, media_auth }).success).toBe(true);
		}
		const both = schema.safeParse({
			...upload,
			media_auth: { token: 'abc', username: 'u', password: 'p' },
		});
		expect(both.success).toBe(false);
		expect(JSON.stringify(both.error?.issues)).toContain(
			'Matches more than one of the allowed shapes',
		);
	});
});
