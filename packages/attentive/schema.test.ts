import { attentiveEndpointMeta } from './endpoints/catalog';
import {
	AttentiveManifestSchema,
	attentiveDefinitions,
	attentiveManifest,
	attentiveOperations,
} from './endpoints/manifest';
import {
	getAttentiveInputSchema,
	getAttentiveOutputSchema,
} from './endpoints/openapi-schema';
import { ATTENTIVE_OPERATION_IDS } from './endpoints/operation-types';

const ids = attentiveOperations.map((operation) => operation.id);
const OPERATION_COUNT = 33;
/** Operations sent as POST that only read (a report, a search, a validation): R8 metered or free reads. */
const POST_READS: string[] = [];

describe('attentive-manifest.json', () => {
	it('matches the manifest schema', () => {
		expect(
			AttentiveManifestSchema.safeParse(attentiveManifest).error?.issues ?? [],
		).toEqual([]);
	});

	it(`has ${OPERATION_COUNT} operations, one per id and route`, () => {
		expect(ids).toHaveLength(OPERATION_COUNT);
		expect(new Set(ids).size).toBe(OPERATION_COUNT);
		expect([...ATTENTIVE_OPERATION_IDS].sort()).toEqual([...ids].sort());
		const routes = new Set(
			attentiveOperations.map((o) => `${o.method} ${o.path}`),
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
					!(inner in attentiveDefinitions)
				) {
					missing.add(inner);
				}
				visit(inner);
			}
		};
		visit(attentiveManifest);
		expect([...missing]).toEqual([]);
	});

	it('declares and requires every path parameter', () => {
		const loose: string[] = [];
		for (const operation of attentiveOperations) {
			const properties = (operation.input.properties ?? {}) as Record<
				string,
				// `unknown` because property schemas are raw JSON Schema documents.
				Record<string, unknown>
			>;
			const required = new Set(
				(operation.input.required as string[] | undefined) ?? [],
			);
			for (const match of operation.path.matchAll(/\{(\w+)\}/g)) {
				const entry = Object.entries(properties).find(
					([name, schema]) =>
						schema['x-corsair-in'] === 'path' &&
						(schema['x-corsair-wire'] ?? name) === match[1],
				);
				if (!entry) loose.push(`${operation.id}: {${match[1]}} undeclared`);
				else if (!required.has(entry[0]))
					loose.push(`${operation.id}.${entry[0]}`);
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
				getAttentiveInputSchema(id);
				getAttentiveOutputSchema(id);
			} catch (error) {
				failed.push(`${id}: ${(error as Error).message}`);
			}
		}
		expect(failed).toEqual([]);
	});

	it('refuses an unknown top-level key on every operation', () => {
		const open = ids.filter(
			(id) =>
				!getAttentiveInputSchema(id)
					.safeParse({ __not_a_field__: 1 })
					.error?.issues.some((issue) => issue.code === 'unrecognized_keys'),
		);
		expect(open).toEqual([]);
	});

	it('parses responses leniently: a field added later passes through', () => {
		const objects = attentiveOperations.filter((o) => {
			const output = o.output ?? {};
			const resolved =
				typeof output.$ref === 'string'
					? (attentiveDefinitions[output.$ref] ?? {})
					: output;
			return o.response === 'json' && resolved.properties !== undefined;
		});
		expect(objects.length).toBeGreaterThan(0);
		const failed = objects
			.filter((o) => {
				const parsed = getAttentiveOutputSchema(o.id).safeParse({
					__added_later__: { nested: true },
				});
				return (
					!parsed.success ||
					JSON.stringify(parsed.data).indexOf('__added_later__') === -1
				);
			})
			.map((o) => o.id);
		expect(failed).toEqual([]);
	});
});

describe('risk levels (R8)', () => {
	it('marks every DELETE destructive', () => {
		const deletes = attentiveOperations.filter((o) => o.method === 'DELETE');
		expect(deletes.length).toBe(3);
		expect(
			deletes
				.filter(
					(o) =>
						attentiveEndpointMeta[o.id as keyof typeof attentiveEndpointMeta]
							.riskLevel !== 'destructive',
				)
				.map((o) => o.id),
		).toEqual([]);
	});

	it('rates no write as read, except the listed POST reads', () => {
		const reads = attentiveOperations
			.filter(
				(o) =>
					o.method !== 'GET' &&
					attentiveEndpointMeta[o.id as keyof typeof attentiveEndpointMeta]
						.riskLevel === 'read',
			)
			.map((o) => o.id)
			.sort();
		expect(reads).toEqual([...POST_READS].sort());
	});
});
