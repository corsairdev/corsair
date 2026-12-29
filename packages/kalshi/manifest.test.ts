import { kalshiEndpointMeta, kalshiEndpointSchemas } from './endpoints/catalog';
import {
	KalshiManifestSchema,
	kalshiManifest,
	kalshiOperations,
} from './endpoints/manifest';
import {
	getKalshiInputSchema,
	getKalshiOutputSchema,
	kalshiInputFields,
} from './endpoints/openapi-schema';
import { KALSHI_OPERATION_IDS } from './endpoints/operation-types';

const ids = kalshiOperations.map((operation) => operation.id);
const meta = (id: string) =>
	kalshiEndpointMeta[id as keyof typeof kalshiEndpointMeta] as {
		riskLevel: string;
		irreversible?: boolean;
	};

// The names 0.1.x had: scripts written against them must keep working.
const LEGACY = [
	'exchange.status',
	'exchange.schedule',
	'markets.list',
	'markets.get',
	'markets.orderbook',
	'markets.trades',
	'markets.candlesticks',
	'events.list',
	'events.get',
	'series.list',
	'series.get',
	'portfolio.balance',
	'portfolio.positions',
	'portfolio.fills',
	'portfolio.settlements',
	'orders.list',
	'orders.get',
	'orders.create',
	'orders.amend',
	'orders.cancel',
	'orders.batchCreate',
];

describe('kalshi-manifest.json', () => {
	it('matches the manifest schema', () => {
		expect(
			KalshiManifestSchema.safeParse(kalshiManifest).error?.issues ?? [],
		).toEqual([]);
	});

	it("has every published route of Kalshi's spec, once each", () => {
		expect(ids).toHaveLength(125);
		expect(new Set(ids).size).toBe(125);
		expect([...KALSHI_OPERATION_IDS].sort()).toEqual([...ids].sort());
		const routes = kalshiOperations.map((o) => `${o.method} ${o.path}`);
		expect(new Set(routes).size).toBe(125);
		expect(kalshiManifest.version).toBe('3.39.0');
	});

	it('keeps the 0.1.x operation names on the same routes', () => {
		for (const id of LEGACY) expect(ids).toContain(id);
		const route = (id: string) => {
			const o = kalshiOperations.find((op) => op.id === id);
			return `${o?.method} ${o?.path}`;
		};
		expect(route('orders.create')).toBe('POST /portfolio/events/orders');
		expect(route('orders.cancel')).toBe(
			'DELETE /portfolio/events/orders/{order_id}',
		);
		expect(route('orders.batchCreate')).toBe(
			'POST /portfolio/events/orders/batched',
		);
		expect(route('markets.candlesticks')).toBe(
			'GET /series/{series_ticker}/markets/{ticker}/candlesticks',
		);
	});

	it('signs account routes and leaves market data public', () => {
		const auth = (id: string) =>
			kalshiOperations.find((o) => o.id === id)?.auth;
		expect(auth('markets.list')).toBe('none');
		expect(auth('exchange.status')).toBe('none');
		expect(auth('portfolio.balance')).toBe('signed');
		expect(auth('portfolio.transfers.create')).toBe('signed');
		expect(auth('orders.create')).toBe('signed');
		expect(kalshiOperations.filter((o) => o.auth === 'signed')).toHaveLength(
			80,
		);
	});
});

describe('schemas', () => {
	it('builds every input and output schema', () => {
		const failed: string[] = [];
		for (const id of ids) {
			try {
				getKalshiInputSchema(id);
				getKalshiOutputSchema(id);
			} catch {
				failed.push(id);
			}
		}
		expect(failed).toEqual([]);
		expect(Object.keys(kalshiEndpointMeta).sort()).toEqual([...ids].sort());
		expect(Object.keys(kalshiEndpointSchemas).sort()).toEqual([...ids].sort());
	});

	it('takes exchange_index wherever Kalshi does', () => {
		const names = (id: string) => kalshiInputFields(id).map((f) => f.name);
		for (const id of [
			'orders.create',
			'orders.amend',
			'orders.decrease',
			'orders.cancel',
			'orders.list',
			'portfolio.balance',
			'portfolio.positions',
			'portfolio.fills',
		]) {
			expect(names(id)).toContain('exchange_index');
		}
		const batch = getKalshiInputSchema('orders.batchCreate').parse({
			orders: [
				{
					ticker: 'T',
					side: 'bid',
					count: '1.00',
					price: '0.5000',
					time_in_force: 'good_till_canceled',
					exchange_index: 3,
				},
			],
		}) as { orders: Array<Record<string, unknown>> };
		expect(batch.orders[0]?.exchange_index).toBe(3);
	});

	it("fills in taker_at_cross self-trade prevention, as 0.1.x did, and keeps a caller's choice", () => {
		const order = {
			ticker: 'KXNBAGAME-26DEC06LACMIN-MIN',
			side: 'bid',
			count: '10.00',
			price: '0.5600',
			time_in_force: 'good_till_canceled',
		};
		expect(getKalshiInputSchema('orders.create').parse(order)).toMatchObject({
			self_trade_prevention_type: 'taker_at_cross',
		});
		expect(
			getKalshiInputSchema('orders.create').parse({
				...order,
				self_trade_prevention_type: 'maker',
			}),
		).toMatchObject({ self_trade_prevention_type: 'maker' });
		const batch = getKalshiInputSchema('orders.batchCreate').parse({
			orders: [order],
		}) as { orders: Array<Record<string, unknown>> };
		expect(batch.orders[0]?.self_trade_prevention_type).toBe('taker_at_cross');
	});

	it('checks inputs strictly and keeps outputs lenient', () => {
		const create = getKalshiInputSchema('orders.create');
		expect(create.safeParse({ ticker: 'T' }).success).toBe(false);
		// The market ticker says which shard the order rests on (0.1.x required it too).
		expect(
			getKalshiInputSchema('orders.cancel').safeParse({ order_id: 'o' })
				.success,
		).toBe(false);
		const transfer = getKalshiInputSchema('portfolio.transfers.create');
		expect(
			transfer.safeParse({
				source: 'event_contract',
				destination: 'event_contract',
				amount: 10000,
				destination_exchange_shard: 3,
			}).success,
		).toBe(true);
		expect(
			transfer.safeParse({
				source: 'wallet',
				destination: 'event_contract',
				amount: 1,
			}).success,
		).toBe(false);
		// A query-only operation refuses a key it would otherwise drop.
		expect(
			getKalshiInputSchema('portfolio.balance').safeParse({ exchnge_index: 3 })
				.success,
		).toBe(false);
		const market = getKalshiOutputSchema('markets.get');
		expect(
			market.safeParse({
				market: { ticker: 'T', exchange_index: 3, field_kalshi_adds: 1 },
			}).success,
		).toBe(true);
	});

	it('checks that target allocations add up to 100, and lets an empty list turn rebalancing off', () => {
		const set = getKalshiInputSchema('portfolio.targetAllocation.set');
		expect(
			set.safeParse({
				allocations: [
					{ exchange_index: 0, percent: 60 },
					{ exchange_index: 3, percent: 40 },
				],
			}).success,
		).toBe(true);
		expect(
			set.safeParse({
				allocations: [
					{ exchange_index: 0, percent: 60 },
					{ exchange_index: 3, percent: 30 },
				],
			}).success,
		).toBe(false);
		expect(set.safeParse({ allocations: [] }).success).toBe(true);
	});

	it('accepts an empty status filter and refuses an empty required list', () => {
		expect(
			getKalshiInputSchema('markets.list').safeParse({ status: '' }).success,
		).toBe(true);
		expect(
			getKalshiInputSchema('events.list').safeParse({ status: '' }).success,
		).toBe(true);
		expect(
			getKalshiInputSchema('liveData.batch').safeParse({ milestone_ids: [] })
				.success,
		).toBe(false);
	});

	it('routes path, query and body fields', () => {
		const where = (id: string) =>
			Object.fromEntries(
				kalshiInputFields(id).map((f) => [f.name, `${f.in}:${f.wire}`]),
			);
		expect(where('markets.get')).toMatchObject({ ticker: 'path:ticker' });
		expect(where('orders.cancel')).toMatchObject({
			order_id: 'path:order_id',
			market_ticker: 'query:market_ticker',
			exchange_index: 'query:exchange_index',
		});
		expect(where('orders.amend')).toMatchObject({
			order_id: 'path:order_id',
			subaccount: 'query:subaccount',
			price: 'body:price',
		});
		expect(where('portfolio.transfers.create')).toMatchObject({
			amount: 'body:amount',
			destination_exchange_shard: 'body:destination_exchange_shard',
		});
	});
});

describe('risk levels', () => {
	it('marks trading, quotes and credentials destructive and keeps lookups read', () => {
		for (const id of [
			'orders.create',
			'orders.batchCreate',
			'orders.amend',
			'orders.decrease',
			'orders.cancel',
			'orders.cancelAll',
			'orders.batchCancel',
			'communications.quotes.create',
			'communications.rfqs.quotes.accept',
			'apiKeys.create',
			'apiKeys.delete',
			'communications.rfqs.create',
			'orderGroups.updateLimit',
		]) {
			expect(meta(id).riskLevel).toBe('destructive');
		}
		for (const id of ['orders.cancel', 'orders.cancelAll', 'apiKeys.delete']) {
			expect(meta(id).irreversible).toBe(true);
		}
		for (const id of [
			'portfolio.transfers.create',
			'portfolio.targetAllocation.set',
			'portfolio.subaccounts.transfer',
		]) {
			expect(meta(id).riskLevel).toBe('write');
		}
		for (const id of [
			'markets.list',
			'portfolio.balance',
			'portfolio.transfers.get',
			'historical.fills',
		]) {
			expect(meta(id).riskLevel).toBe('read');
		}
	});

	it('tells an agent how to fund a sports order', () => {
		const description = (id: string) =>
			(
				kalshiEndpointMeta[id as keyof typeof kalshiEndpointMeta] as {
					description: string;
				}
			).description;
		expect(description('orders.create')).toMatch(
			/portfolio\.transfers\.create/,
		);
		expect(description('portfolio.transfers.create')).toMatch(/\$1 = 10000/);
	});
});
