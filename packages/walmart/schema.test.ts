import { walmartEndpointMeta } from './endpoints/catalog';
import {
	WalmartManifestSchema,
	walmartDefinitions,
	walmartManifest,
	walmartOperations,
} from './endpoints/manifest';
import {
	getWalmartInputSchema,
	getWalmartOutputSchema,
} from './endpoints/openapi-schema';
import { WALMART_OPERATION_IDS } from './endpoints/operation-types';

const ids = walmartOperations.map((operation) => operation.id);
const OPERATION_COUNT = 224;

describe('walmart-manifest.json', () => {
	it('matches the manifest schema', () => {
		expect(
			WalmartManifestSchema.safeParse(walmartManifest).error?.issues ?? [],
		).toEqual([]);
	});

	it(`has ${OPERATION_COUNT} operations, one per id and route`, () => {
		expect(ids).toHaveLength(OPERATION_COUNT);
		expect(new Set(ids).size).toBe(OPERATION_COUNT);
		expect([...WALMART_OPERATION_IDS].sort()).toEqual([...ids].sort());
		const routes = new Set(
			walmartOperations.map(
				(o) => `${o.method} ${o.path} ${JSON.stringify(o.fixedQuery)}`,
			),
		);
		expect(routes.size).toBe(OPERATION_COUNT);
	});

	it('accounts for every reference page and exported operation', () => {
		const covered = new Set<string>();
		for (const source of Object.values(walmartManifest.sources)) {
			expect(Object.keys(source.pages)).toHaveLength(source.operationCount);
			for (const [url, id] of Object.entries(source.pages)) {
				if (url.endsWith('/tokenapi') || url.endsWith('/getentitymatch'))
					continue;
				covered.add(id);
			}
		}
		expect([...covered].sort()).toEqual([...ids].sort());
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
					!(inner in walmartDefinitions)
				) {
					missing.add(inner);
				}
				visit(inner);
			}
		};
		visit(walmartManifest);
		expect([...missing]).toEqual([]);
	});

	it('marks every path parameter required', () => {
		const loose: string[] = [];
		for (const operation of walmartOperations) {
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
				getWalmartInputSchema(id);
				getWalmartOutputSchema(id);
			} catch (error) {
				failed.push(`${id}: ${(error as Error).message}`);
			}
		}
		expect(failed).toEqual([]);
	});

	it('requires path parameters and refuses unknown keys on body-less routes', () => {
		for (const operation of walmartOperations) {
			if (operation.request !== 'none') continue;
			const schema = getWalmartInputSchema(operation.id);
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
		for (const operation of walmartOperations) {
			if (operation.response !== 'json') continue;
			const output = operation.output ?? {};
			const resolved =
				typeof output.$ref === 'string'
					? (walmartDefinitions[output.$ref] ?? {})
					: output;
			if (resolved.type !== 'object' || !resolved.properties) continue;
			const parsed = getWalmartOutputSchema(operation.id).safeParse({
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
		const wrong = walmartOperations
			.filter((o) => o.method === 'DELETE')
			.filter(
				(o) =>
					String(
						walmartEndpointMeta[o.id as keyof typeof walmartEndpointMeta]
							.riskLevel,
					) !== 'destructive',
			)
			.map((o) => o.id);
		expect(wrong).toEqual([]);
	});

	it('marks every non-GET route other than the read POSTs as a change', () => {
		// Routes that only read although they are not a GET (a search sent as POST).
		const readPosts = walmartOperations
			.filter((o) => o.readOnly)
			.map((o) => o.id);
		const wrong = walmartOperations
			.filter((o) => o.method !== 'GET' && !readPosts.includes(o.id))
			.filter(
				(o) =>
					walmartEndpointMeta[o.id as keyof typeof walmartEndpointMeta]
						.riskLevel === 'read',
			)
			.map((o) => o.id);
		expect(wrong).toEqual([]);
	});

	it('gives every operation a description', () => {
		const missing = ids.filter(
			(id) =>
				(
					walmartEndpointMeta[id as keyof typeof walmartEndpointMeta]
						.description ?? ''
				).length < 20,
		);
		expect(missing).toEqual([]);
	});
});

describe('Walmart response drift', () => {
	it.each([
		['items.getTaxonomy', { itemTaxonomy: [{ category: 'Home' }] }],
		[
			'items.list',
			{
				ItemResponse: [
					{ sku: null, publishedStatus: 'FUTURE_STATUS', extra: true },
				],
				totalItems: '7',
			},
		],
		['inventory.get', { quantity: { amount: '3.50', unit: 'NEW_UNIT' } }],
		['reports.updateSchedule', { payload: { dayOfWeek: 'SATURDAY' } }],
		[
			'settings.getAccount',
			{ calendarDayConfiguration: { additionalDaysOff: [] } },
		],
		[
			'recommendations.getRestock',
			{ payload: { recommendedItems: [{ insights: { daysOfSupply: 5 } }] } },
		],
		[
			'orders.list',
			{ list: { elements: { order: { purchaseOrderId: 'sample' } } } },
		],
		[
			'items.list',
			{ ItemResponse: [{ variantGroupInfo: [{ isPrimary: 'yes' }] }] },
		],
	] as const)('preserves the provider payload for %s', (id, payload) => {
		expect(getWalmartOutputSchema(id).parse(payload)).toStrictEqual(payload);
	});

	it('still rejects invalid requests and non-JSON read failures', () => {
		expect(
			getWalmartInputSchema('inventory.update').safeParse({
				sku: 'MUG',
				quantity: { unit: 'EACH', amount: '5' },
			}).success,
		).toBe(false);
		expect(
			getWalmartInputSchema('subscriptions.create').safeParse({}).success,
		).toBe(false);
		expect(
			getWalmartInputSchema('feeds.submit').safeParse({
				feedType: 'UNSUPPORTED',
				file: { base64: 'dGVzdA==' },
			}).success,
		).toBe(false);
		for (const body of [null, undefined, '<html>Bad gateway</html>'])
			expect(getWalmartOutputSchema('items.list').safeParse(body).success).toBe(
				false,
			);
	});
});
