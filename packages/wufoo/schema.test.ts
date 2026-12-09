import { wufooEndpointMeta } from './endpoints/catalog';
import {
	WufooManifestSchema,
	wufooDefinitions,
	wufooManifest,
	wufooOperations,
} from './endpoints/manifest';
import {
	getWufooInputSchema,
	getWufooOutputSchema,
} from './endpoints/openapi-schema';
import { WUFOO_OPERATION_IDS } from './endpoints/operation-types';

const ids = wufooOperations.map((operation) => operation.id);
const OPERATION_COUNT = 17;

describe('wufoo-manifest.json', () => {
	it('matches the manifest schema', () => {
		expect(
			WufooManifestSchema.safeParse(wufooManifest).error?.issues ?? [],
		).toEqual([]);
	});

	it(`has ${OPERATION_COUNT} operations, one per id and route`, () => {
		expect(ids).toHaveLength(OPERATION_COUNT);
		expect(new Set(ids).size).toBe(OPERATION_COUNT);
		expect([...WUFOO_OPERATION_IDS].sort()).toEqual([...ids].sort());
		const routes = new Set(wufooOperations.map((o) => `${o.method} ${o.path}`));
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
					!(inner in wufooDefinitions)
				) {
					missing.add(inner);
				}
				visit(inner);
			}
		};
		visit(wufooManifest);
		expect([...missing]).toEqual([]);
	});

	it('marks every path parameter required', () => {
		const loose: string[] = [];
		for (const operation of wufooOperations) {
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
				getWufooInputSchema(id);
				getWufooOutputSchema(id);
			} catch (error) {
				failed.push(`${id}: ${(error as Error).message}`);
			}
		}
		expect(failed).toEqual([]);
	});

	it('requires path parameters and refuses unknown keys on body-less routes', () => {
		for (const operation of wufooOperations) {
			if (operation.request !== 'none') continue;
			const schema = getWufooInputSchema(operation.id);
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
		for (const operation of wufooOperations) {
			if (operation.response !== 'json') continue;
			const output = operation.output ?? {};
			const resolved =
				typeof output.$ref === 'string'
					? (wufooDefinitions[output.$ref] ?? {})
					: output;
			if (resolved.type !== 'object' || !resolved.properties) continue;
			const parsed = getWufooOutputSchema(operation.id).safeParse({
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
		const wrong = wufooOperations
			.filter((o) => o.method === 'DELETE')
			.filter(
				(o) =>
					wufooEndpointMeta[o.id as keyof typeof wufooEndpointMeta]
						.riskLevel !== 'destructive',
			)
			.map((o) => o.id);
		expect(wrong).toEqual([]);
	});

	it('marks the submission and both webhook routes destructive, and nothing else changes data', () => {
		// entries.submit runs the form's emails and integrations and counts
		// against the plan's entries (paid overage); webhooks.add sends every new
		// entry to a URL; webhooks.delete stops those deliveries.
		const changes = wufooOperations
			.filter((o) => o.method !== 'GET')
			.map((o) => [
				o.id,
				wufooEndpointMeta[o.id as keyof typeof wufooEndpointMeta].riskLevel,
			]);
		expect(changes.sort()).toEqual([
			['entries.submit', 'destructive'],
			['webhooks.add', 'destructive'],
			['webhooks.delete', 'destructive'],
		]);
	});

	it('marks every GET read', () => {
		const wrong = wufooOperations
			.filter((o) => o.method === 'GET')
			.filter(
				(o) =>
					wufooEndpointMeta[o.id as keyof typeof wufooEndpointMeta]
						.riskLevel !== 'read',
			)
			.map((o) => o.id);
		expect(wrong).toEqual([]);
	});

	it('gives every operation a description', () => {
		const missing = ids.filter(
			(id) =>
				(
					wufooEndpointMeta[id as keyof typeof wufooEndpointMeta].description ??
					''
				).length < 20,
		);
		expect(missing).toEqual([]);
	});
});

describe('string lengths', () => {
	it('counts code points, not UTF-16 units, and takes no handshakeKey input', () => {
		const schema = getWufooInputSchema('webhooks.add');
		const base = {
			identifier: 's1afea8b1vk0jf7',
			url: 'https://hooks.test/wufoo',
		};
		expect(schema.safeParse(base).success).toBe(true);
		// One emoji is one character (two UTF-16 units): enough for minLength 1.
		expect(schema.safeParse({ ...base, identifier: '\u{1F600}' }).success).toBe(
			true,
		);
		const empty = schema.safeParse({ ...base, identifier: '' });
		expect(empty.success).toBe(false);
		expect(JSON.stringify(empty.error?.issues)).toContain('Too short');
		// The handshake key comes from the stored webhook secret, never from the
		// agent (X65): the input refuses it as an unknown field.
		expect(
			schema.safeParse({ ...base, handshakeKey: 'secret123' }).success,
		).toBe(false);
	});
});
