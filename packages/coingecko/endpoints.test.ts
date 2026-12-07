import { createCorsair } from 'corsair/core';
import { COINGECKO_API_BASE } from './client';
import { coingeckoEndpointsNested } from './endpoints/catalog';
import {
	coingeckoDefinitions,
	coingeckoOperations,
} from './endpoints/manifest';
import type { CoinGeckoContext } from './index';
import { coingecko } from './index';

// Examples have different query types. Mirror the declared wire format when comparing them.
function queryValue(value: unknown, join?: string) {
	return Array.isArray(value) && join ? value.join(join) : value;
}
// Every call goes through the real client and core transport; only fetch is fake.

type Captured = {
	url: string;
	method: string;
	headers: Record<string, string>;
	// `unknown` because the sent body is a JSON string, a FormData or a Blob.
	body: unknown;
};

let calls: Captured[] = [];

function reply(
	status: number,
	// `unknown` because each case answers its own JSON body.
	body: unknown,
) {
	jest.spyOn(globalThis, 'fetch').mockImplementation(async (input, init) => {
		const headers: Record<string, string> = {};
		new Headers(init?.headers).forEach((value, key) => {
			headers[key] = value;
		});
		calls.push({
			url: String(input),
			method: init?.method ?? 'GET',
			headers,
			body: init?.body,
		});
		return new Response(JSON.stringify(body), {
			status,
			headers: { 'content-type': 'application/json' },
		});
	});
}

// jest-yaml-transform turns the yaml into a plain object.
const docs = require('./plugin-docs.yaml') as {
	// `unknown` because example args are free-form YAML values.
	apiExamples: Record<string, { args: Record<string, unknown> }>;
};

const KEY = 'test-key';

function ctx(options: Record<string, string> = {}): CoinGeckoContext {
	return {
		endpoints: {},
		$getAccountId: () => Promise.resolve('test-account'),
		key: KEY,
		options,
		keys: { get_api_key: () => Promise.resolve(KEY) },
		db: {},
		// `unknown` because a test context fills only the fields the endpoints read.
	} as unknown as CoinGeckoContext;
}

// `unknown` because the endpoint tree holds functions of many input types.
type AnyEndpoint = (ctx: CoinGeckoContext, input: unknown) => Promise<unknown>;

function endpointFor(id: string): AnyEndpoint {
	// `unknown` because the walk goes through nested groups of endpoints.
	let node: unknown = coingeckoEndpointsNested;
	for (const part of id.split('.')) {
		node = (node as Record<string, unknown>)[part];
	}
	if (typeof node !== 'function') throw new Error(`no endpoint ${id}`);
	return node as AnyEndpoint;
}

// `unknown` because the schema is raw JSON Schema from the manifest.
function resolveSchema(schema: unknown): Record<string, unknown> {
	let current = schema as Record<string, unknown> | undefined;
	for (let i = 0; i < 10 && typeof current?.$ref === 'string'; i++) {
		current = coingeckoDefinitions[current.$ref];
	}
	return current ?? {};
}

beforeEach(() => {
	calls = [];
});

afterEach(() => {
	jest.restoreAllMocks();
});

describe('every operation', () => {
	it.each(coingeckoOperations.map((o) => [o.id, o] as const))(
		'%s sends its documented method, route and auth',
		async (id, operation) => {
			const output = resolveSchema(operation.output);
			reply(
				200,
				output.type === 'array'
					? []
					: output.type === 'string'
						? 'ok'
						: output.type === 'integer' || output.type === 'number'
							? 1
							: output.type === 'boolean'
								? true
								: {},
			);
			const args = docs.apiExamples[id]?.args ?? {};
			await endpointFor(id)(ctx(), args);
			expect(calls).toHaveLength(1);
			const url = new URL(String(calls[0]?.url));
			const base = new URL(COINGECKO_API_BASE);
			const properties = (operation.input.properties ?? {}) as Record<
				string,
				// `unknown` because property schemas are raw JSON Schema documents.
				Record<string, unknown>
			>;
			const byWire = new Map(
				Object.entries(properties).map(([name, schema]) => [
					(schema['x-corsair-name'] as string | undefined) ?? name,
					name,
				]),
			);
			const route = operation.path.replace(/\{(\w+)\}/g, (_, wire: string) =>
				encodeURIComponent(String(args[byWire.get(wire) ?? wire])),
			);
			expect(url.host).toBe(base.host);
			expect(decodeURIComponent(url.pathname)).toBe(
				decodeURIComponent(`${base.pathname.replace(/\/$/, '')}${route}`),
			);
			expect(calls[0]?.method).toBe(operation.method);
			expect(calls[0]?.headers['x-cg-demo-api-key']).toBe(`${KEY}`);
			expect(calls[0]?.body).toBeUndefined();
			// Every query field of the example reaches the URL.
			for (const [name, value] of Object.entries(args)) {
				if (properties[name]?.['x-corsair-in'] !== 'query') continue;
				// Maps go out as name[key]=value; vendor tests check those.
				if (
					typeof value === 'object' &&
					value !== null &&
					!Array.isArray(value)
				)
					continue;
				const wire =
					(properties[name]?.['x-corsair-name'] as string | undefined) ?? name;
				const join = properties[name]?.['x-corsair-join'] as string | undefined;
				const sent = queryValue(value, join);
				expect([wire, url.searchParams.getAll(wire)]).toEqual([
					wire,
					(Array.isArray(sent) ? sent : [sent]).map(String),
				]);
			}
		},
	);
});

it('preserves each requested asset and currency in a public price lookup', async () => {
	const prices = {
		bitcoin: { usd: 100, eur: 95 },
		ethereum: { usd: 10, eur: 9.5 },
	};
	reply(200, prices);
	const api = createCorsair({ plugins: [coingecko()] }).coingecko.api;
	const result = await api.prices.simple({
		ids: 'bitcoin,ethereum',
		vs_currencies: 'usd,eur',
	});
	expect(result).toEqual(prices);
	const quote = result.bitcoin;
	if (Array.isArray(quote))
		throw new Error('ID lookup returned symbol matches');
	const eur: number | null | undefined = quote?.eur;
	expect(eur).toBe(95);
	const url = new URL(calls[0]!.url);
	expect(url.pathname).toBe('/api/v3/simple/price');
	expect(url.searchParams.get('ids')).toBe('bitcoin,ethereum');
	expect(url.searchParams.get('vs_currencies')).toBe('usd,eur');
	expect(calls[0]?.headers['x-cg-demo-api-key']).toBeUndefined();
});

it('returns every asset matching a symbol with its native ID, name and prices', async () => {
	const matches = {
		btc: [
			{ id: 'bitcoin', name: 'Bitcoin', usd: 100, eur: 95 },
			{ id: 'another-btc', name: 'Another BTC', usd: 0.2, eur: null },
		],
		other: [],
	};
	reply(200, matches);
	const api = createCorsair({ plugins: [coingecko()] }).coingecko.api;
	const result = await api.prices.simple({
		symbols: 'btc,other',
		vs_currencies: 'usd,eur',
		include_tokens: 'all',
	});
	expect(result).toEqual(matches);
	const rows = result.btc;
	if (!Array.isArray(rows)) throw new Error('Expected symbol matches');
	expect(rows[0]?.id).toBe('bitcoin');
	const url = new URL(calls[0]!.url);
	expect(url.pathname).toBe('/api/v3/simple/price');
	expect(Object.fromEntries(url.searchParams)).toEqual({
		symbols: 'btc,other',
		vs_currencies: 'usd,eur',
		include_tokens: 'all',
	});
});
