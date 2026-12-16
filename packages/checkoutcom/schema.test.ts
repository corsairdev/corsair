import { checkoutComEndpointMeta } from './endpoints/catalog';
import {
	CheckoutComManifestSchema,
	checkoutComDefinitions,
	checkoutComManifest,
	checkoutComOperations,
} from './endpoints/manifest';
import {
	getCheckoutComInputSchema,
	getCheckoutComOutputSchema,
} from './endpoints/openapi-schema';
import { CHECKOUT_COM_OPERATION_IDS } from './endpoints/operation-types';

const ids = checkoutComOperations.map((operation) => operation.id);
const OPERATION_COUNT = 101;
/** Operations sent as POST that only read (a report, a search, a validation): R8 metered or free reads. */
const POST_READS: string[] = ['cardMetadata.get', 'payments.search'];

describe('checkoutcom-manifest.json', () => {
	it('matches the manifest schema', () => {
		expect(
			CheckoutComManifestSchema.safeParse(checkoutComManifest).error?.issues ??
				[],
		).toEqual([]);
	});

	it(`has ${OPERATION_COUNT} operations, one per id and route`, () => {
		expect(ids).toHaveLength(OPERATION_COUNT);
		expect(new Set(ids).size).toBe(OPERATION_COUNT);
		expect([...CHECKOUT_COM_OPERATION_IDS].sort()).toEqual([...ids].sort());
		const routes = new Set(
			checkoutComOperations.map((o) => `${o.method} ${o.path}`),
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
					!(inner in checkoutComDefinitions)
				) {
					missing.add(inner);
				}
				visit(inner);
			}
		};
		visit(checkoutComManifest);
		expect([...missing]).toEqual([]);
	});

	it('declares and requires every path parameter', () => {
		const loose: string[] = [];
		for (const operation of checkoutComOperations) {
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
				getCheckoutComInputSchema(id);
				getCheckoutComOutputSchema(id);
			} catch (error) {
				failed.push(`${id}: ${(error as Error).message}`);
			}
		}
		expect(failed).toEqual([]);
	});

	it('refuses an unknown top-level key on every operation', () => {
		const open = ids.filter(
			(id) =>
				!getCheckoutComInputSchema(id)
					.safeParse({ __not_a_field__: 1 })
					.error?.issues.some((issue) => issue.code === 'unrecognized_keys'),
		);
		expect(open).toEqual([]);
	});

	it('parses responses leniently: a field added later passes through', () => {
		const objects = checkoutComOperations.filter((o) => {
			const output = o.output ?? {};
			const resolved =
				typeof output.$ref === 'string'
					? (checkoutComDefinitions[output.$ref] ?? {})
					: output;
			return o.response === 'json' && resolved.properties !== undefined;
		});
		expect(objects.length).toBeGreaterThan(0);
		const failed = objects
			.filter((o) => {
				const parsed = getCheckoutComOutputSchema(o.id).safeParse({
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
		const deletes = checkoutComOperations.filter((o) => o.method === 'DELETE');
		expect(deletes.length).toBe(6);
		expect(
			deletes
				.filter(
					(o) =>
						checkoutComEndpointMeta[
							o.id as keyof typeof checkoutComEndpointMeta
						].riskLevel !== 'destructive',
				)
				.map((o) => o.id),
		).toEqual([]);
	});

	it('rates no write as read, except the listed POST reads', () => {
		const reads = checkoutComOperations
			.filter(
				(o) =>
					o.method !== 'GET' &&
					checkoutComEndpointMeta[o.id as keyof typeof checkoutComEndpointMeta]
						.riskLevel === 'read',
			)
			.map((o) => o.id)
			.sort();
		expect(reads).toEqual([...POST_READS].sort());
	});
});
