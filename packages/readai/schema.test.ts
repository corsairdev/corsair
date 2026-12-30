import { readaiEndpointMeta } from './endpoints/catalog';
import {
	ReadaiManifestSchema,
	readaiDefinitions,
	readaiManifest,
	readaiOperations,
} from './endpoints/manifest';
import {
	getReadaiInputSchema,
	getReadaiOutputSchema,
} from './endpoints/openapi-schema';
import { READAI_OPERATION_IDS } from './endpoints/operation-types';

const ids = readaiOperations.map((operation) => operation.id);
const OPERATION_COUNT = 3;

describe('readai-manifest.json', () => {
	it('matches the manifest schema', () => {
		expect(
			ReadaiManifestSchema.safeParse(readaiManifest).error?.issues ?? [],
		).toEqual([]);
	});

	it(`has ${OPERATION_COUNT} operations, one per id and route`, () => {
		expect(ids).toHaveLength(OPERATION_COUNT);
		expect(new Set(ids).size).toBe(OPERATION_COUNT);
		expect([...READAI_OPERATION_IDS].sort()).toEqual([...ids].sort());
		const routes = new Set(
			readaiOperations.map((o) => `${o.method} ${o.path}`),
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
					!(inner in readaiDefinitions)
				) {
					missing.add(inner);
				}
				visit(inner);
			}
		};
		visit(readaiManifest);
		expect([...missing]).toEqual([]);
	});

	it('marks every path parameter required', () => {
		const loose: string[] = [];
		for (const operation of readaiOperations) {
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
				getReadaiInputSchema(id);
				getReadaiOutputSchema(id);
			} catch (error) {
				failed.push(`${id}: ${(error as Error).message}`);
			}
		}
		expect(failed).toEqual([]);
	});

	it('requires path parameters and refuses unknown keys on body-less routes', () => {
		for (const operation of readaiOperations) {
			if (operation.request !== 'none') continue;
			const schema = getReadaiInputSchema(operation.id);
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
		for (const operation of readaiOperations) {
			if (operation.response !== 'json') continue;
			const output = operation.output ?? {};
			const resolved =
				typeof output.$ref === 'string'
					? (readaiDefinitions[output.$ref] ?? {})
					: output;
			if (resolved.type !== 'object' || !resolved.properties) continue;
			const parsed = getReadaiOutputSchema(operation.id).safeParse({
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
	it('has only GET routes, each marked read', () => {
		// Read AI's API only reads: no route creates, changes or deletes anything.
		expect(readaiOperations.map((o) => o.method)).toEqual(
			readaiOperations.map(() => 'GET'),
		);
		expect(
			Object.values(readaiEndpointMeta).map((meta) => meta.riskLevel),
		).toEqual(ids.map(() => 'read'));
	});

	it('gives every operation a description', () => {
		const missing = ids.filter(
			(id) =>
				(
					readaiEndpointMeta[id as keyof typeof readaiEndpointMeta]
						.description ?? ''
				).length < 20,
		);
		expect(missing).toEqual([]);
	});
});

describe('string lengths', () => {
	it('refuses an oversized meeting id by its length', () => {
		const schema = getReadaiInputSchema('meetings.get');
		const huge = schema.safeParse({ id: 'A'.repeat(4_000_000) });
		expect(huge.success).toBe(false);
		expect(JSON.stringify(huge.error?.issues)).toContain('Too long');
		expect(schema.safeParse({ id: '01HFYH0A6JM4R7MZ2E6X5T9BNP' }).success).toBe(
			true,
		);
		expect(schema.safeParse({ id: '01HFYH0A6JM4R7MZ2E6X5T9BN' }).success).toBe(
			false,
		);
	});
});
