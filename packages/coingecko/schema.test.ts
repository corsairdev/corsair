import { execFileSync } from 'node:child_process';
import { resolve } from 'node:path';
import { coingeckoEndpointMeta } from './endpoints/catalog';
import {
	CoinGeckoManifestSchema,
	coingeckoDefinitions,
	coingeckoManifest,
	coingeckoOperations,
} from './endpoints/manifest';
import {
	getCoinGeckoInputSchema,
	getCoinGeckoOutputSchema,
} from './endpoints/openapi-schema';
import { COINGECKO_OPERATION_IDS } from './endpoints/operation-types';

const ids = coingeckoOperations.map((operation) => operation.id);
const OPERATION_COUNT = 67;

describe('coingecko-manifest.json', () => {
	it('matches the committed TypeScript declarations', () => {
		execFileSync(process.execPath, [
			resolve(__dirname, 'scripts/generate-types.mjs'),
			'--check',
		]);
	});
	it('matches the manifest schema', () => {
		expect(
			CoinGeckoManifestSchema.safeParse(coingeckoManifest).error?.issues ?? [],
		).toEqual([]);
	});

	it(`has ${OPERATION_COUNT} operations, one per id and route`, () => {
		expect(ids).toHaveLength(OPERATION_COUNT);
		expect(new Set(ids).size).toBe(OPERATION_COUNT);
		expect([...COINGECKO_OPERATION_IDS].sort()).toEqual([...ids].sort());
		const routes = new Set(
			coingeckoOperations.map((o) => `${o.method} ${o.path}`),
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
					!(inner in coingeckoDefinitions)
				) {
					missing.add(inner);
				}
				visit(inner);
			}
		};
		visit(coingeckoManifest);
		expect([...missing]).toEqual([]);
	});

	it('marks every path parameter required', () => {
		const loose: string[] = [];
		for (const operation of coingeckoOperations) {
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
				getCoinGeckoInputSchema(id);
				getCoinGeckoOutputSchema(id);
			} catch (error) {
				failed.push(`${id}: ${(error as Error).message}`);
			}
		}
		expect(failed).toEqual([]);
	});

	it('requires path parameters and refuses unknown keys on body-less routes', () => {
		// A route whose only required fields are plain-string path values.
		const operation = coingeckoOperations.find((o) => {
			if (o.request !== 'none' || !/\{\w+\}/.test(o.path)) return false;
			const properties = (o.input.properties ?? {}) as Record<
				string,
				// A manifest property can contain any JSON Schema keyword.
				Record<string, unknown>
			>;
			return ((o.input.required ?? []) as string[]).every((name) => {
				const field = properties[name];
				return (
					field?.['x-corsair-in'] === 'path' &&
					field.type === 'string' &&
					!field.format &&
					!field.pattern &&
					!field.enum
				);
			});
		});
		if (!operation) return;
		const schema = getCoinGeckoInputSchema(operation.id);
		const valid = Object.fromEntries(
			((operation.input.required ?? []) as string[]).map((name) => [
				name,
				'value-1',
			]),
		);
		expect(schema.safeParse({}).success).toBe(false);
		expect(schema.safeParse(valid).success).toBe(true);
		const withUnknown = schema.safeParse({ ...valid, __not_a_field__: 1 });
		expect(withUnknown.success).toBe(false);
		expect(JSON.stringify(withUnknown.error?.issues)).toContain(
			'unrecognized_keys',
		);
	});

	it('parses JSON responses leniently: unknown fields pass', () => {
		const failed: string[] = [];
		for (const operation of coingeckoOperations) {
			if (operation.response !== 'json') continue;
			const output = operation.output ?? {};
			const resolved =
				typeof output.$ref === 'string'
					? (coingeckoDefinitions[output.$ref] ?? {})
					: output;
			if (resolved.type !== 'object' || !resolved.properties) continue;
			const parsed = getCoinGeckoOutputSchema(operation.id).safeParse({
				__added_later__: { nested: true },
			});
			if (!parsed.success) failed.push(operation.id);
		}
		expect(failed).toEqual([]);
	});
});

describe('risk levels (R8)', () => {
	it('marks every GET read', () => {
		const wrong = coingeckoOperations
			.filter((o) => o.method === 'GET')
			.filter(
				(o) =>
					coingeckoEndpointMeta[o.id as keyof typeof coingeckoEndpointMeta]
						.riskLevel !== 'read',
			)
			.map((o) => o.id);
		expect(wrong).toEqual([]);
	});

	it('gives every operation a description', () => {
		const missing = ids.filter(
			(id) =>
				(
					coingeckoEndpointMeta[id as keyof typeof coingeckoEndpointMeta]
						.description ?? ''
				).length < 20,
		);
		expect(missing).toEqual([]);
	});
});

it('checks sparklines on coin and contract lookups', () => {
	for (const id of ['coins.get', 'contracts.get']) {
		const schema = getCoinGeckoOutputSchema(id);
		const data = { market_data: { sparkline_7d: { price: [99, 101] } } };
		expect(schema.parse(data)).toEqual(data);
		expect(
			schema.safeParse({ market_data: { sparkline_7d: { price: ['99'] } } })
				.success,
		).toBe(false);
	}
});

it('checks currency values for prices and token prices', () => {
	for (const id of ['prices.simple', 'prices.tokens']) {
		const schema = getCoinGeckoOutputSchema(id);
		const data = {
			asset: { usd: 100, eur: 95, eur_24h_change: null, last_updated_at: 123 },
		};
		expect(schema.parse(data)).toEqual(data);
		expect(schema.safeParse({ asset: { eur: '95' } }).success).toBe(false);
	}
});

it('checks the five values in each OHLC row', () => {
	const schema = getCoinGeckoOutputSchema('coins.ohlc');
	for (const data of [[], [[1700000000000, 99, 105, 90, 101]]])
		expect(schema.parse(data)).toEqual(data);
	expect(schema.safeParse([[1700000000000, 99]]).success).toBe(false);
	expect(schema.safeParse([[1700000000000, 99, 105, 90, 101, 8]]).success).toBe(
		false,
	);
});

it('checks treasury lists even when the other list is absent', () => {
	const schema = getCoinGeckoOutputSchema('treasury.holders');
	for (const list of ['companies', 'governments']) {
		const page = { total_holdings: 0, [list]: [], new_field: true };
		expect(schema.parse(page)).toEqual(page);
		expect(schema.safeParse({ ...page, [list]: 'unavailable' }).success).toBe(
			false,
		);
	}
});

it('validates symbol metadata and quote values and keeps token-address lookups object-only', () => {
	const simple = getCoinGeckoOutputSchema('prices.simple');
	const tokens = getCoinGeckoOutputSchema('prices.tokens');
	const entry = { id: 'bitcoin', name: 'Bitcoin', eur: 95 };
	expect(simple.parse({ btc: [entry] })).toEqual({ btc: [entry] });
	expect(tokens.safeParse({ btc: [entry] }).success).toBe(false);
	for (const malformed of [
		{ ...entry, id: 1 },
		{ ...entry, name: false },
		{ ...entry, eur: '95' },
	]) {
		expect(simple.safeParse({ btc: [malformed] }).success).toBe(false);
	}
	expect(simple.parse({})).toEqual({});
	expect(tokens.parse({})).toEqual({});
	type Outputs =
		import('./endpoints/operation-types').CoinGeckoOperationOutputs;
	const simpleMayOmitAnAsset: undefined extends Outputs['prices.simple'][string]
		? true
		: false = true;
	const tokensMayOmitAnAsset: undefined extends Outputs['prices.tokens'][string]
		? true
		: false = true;
	expect(simpleMayOmitAnAsset && tokensMayOmitAnAsset).toBe(true);
});
