/**
 * Live run of every public (unsigned) operation against Kalshi production:
 * market data needs no key, so this reads real markets without an account.
 * Signed operations need a funded Kalshi account and are covered by
 * endpoints.test.ts and plugin.test.ts with a mocked transport.
 *
 *   KALSHI_LIVE=1 pnpm --filter @corsair-dev/kalshi test:live
 *
 * Reads only. Each call's input comes from what an earlier call returned
 * (an open basketball market, its event, a milestone), so the run follows
 * whatever is listed today.
 */
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { kalshi } from './index';

const live = process.env.KALSHI_LIVE === '1' ? describe : describe.skip;

type Row = { op: string; ok: boolean; note: string };

live('Kalshi live public reads', () => {
	jest.setTimeout(240_000);

	it('answers every public operation and parses each response', async () => {
		const testDb = createTestDatabase();
		await createIntegrationAndAccount(testDb.db, 'kalshi', 'default');
		const corsair = createCorsair({
			plugins: [kalshi()],
			database: testDb.db,
			kek: '0123456789abcdef0123456789abcdef',
		});
		// `unknown` index: each operation has its own input and output types.
		const api = corsair.kalshi.api as unknown as Record<
			string,
			Record<string, (input: object) => Promise<Record<string, unknown>>>
		>;
		const rows: Row[] = [];
		// `unknown` because results differ per operation; narrowed where read.
		const run = async (
			op: string,
			input: object,
		): Promise<Record<string, unknown> | undefined> => {
			const parts = op.split('.');
			// `unknown` walk: the bound API is nested objects of functions.
			let fn: unknown = corsair.kalshi.api;
			for (const part of parts) fn = (fn as Record<string, unknown>)[part];
			try {
				const out = await (
					fn as (i: object) => Promise<Record<string, unknown>>
				)(input);
				rows.push({ op, ok: true, note: summarize(out) });
				return out;
			} catch (error) {
				rows.push({
					op,
					ok: false,
					note:
						error instanceof Error
							? error.message.slice(0, 200)
							: String(error),
				});
				return undefined;
			}
		};
		void api;

		const now = Math.floor(Date.now() / 1000);
		const day = 24 * 3600;

		await run('exchange.status', {});
		await run('exchange.schedule', {});
		await run('exchange.userDataTimestamp', {});
		await run('account.endpointCosts', {});
		await run('series.list', { category: 'Sports' });
		await run('series.get', { series_ticker: 'KXNBAGAME' });
		await run('series.feeChanges', {});
		const markets = await run('markets.list', {
			series_ticker: 'KXNBAGAME',
			status: 'open',
			limit: 5,
		});
		const list = (markets?.markets ?? []) as Array<Record<string, unknown>>;
		const market = list[0] ?? {};
		const ticker = String(market.ticker ?? '');
		const eventTicker = String(market.event_ticker ?? '');
		const got = await run('markets.get', { ticker });
		const shard = (got?.market as Record<string, unknown> | undefined)
			?.exchange_index;
		rows.push({
			op: '(check) basketball market shard',
			ok: shard === 3,
			note: `${ticker} exchange_index=${String(shard)}`,
		});
		await run('markets.orderbook', { ticker, depth: 5 });
		await run('markets.orderbooks', {
			tickers: list.slice(0, 2).map((m) => String(m.ticker)),
		});
		await run('markets.trades', { ticker, limit: 5 });
		await run('markets.candlesticks', {
			series_ticker: 'KXNBAGAME',
			ticker,
			start_ts: now - day,
			end_ts: now,
			period_interval: 60,
		});
		await run('markets.batchCandlesticks', {
			market_tickers: ticker,
			start_ts: now - day,
			end_ts: now,
			period_interval: 60,
		});
		await run('events.list', { series_ticker: 'KXNBAGAME', limit: 5 });
		await run('events.get', { event_ticker: eventTicker });
		await run('events.metadata', { event_ticker: eventTicker });
		await run('events.candlesticks', {
			series_ticker: 'KXNBAGAME',
			ticker: eventTicker,
			start_ts: now - day,
			end_ts: now,
			period_interval: 60,
		});
		await run('events.listMultivariate', { limit: 5 });
		await run('events.feeChanges', {});
		// A basketball game that has already started has live data; a future one
		// answers 404. Take the first game from yesterday on.
		const since = new Date(Date.now() - day * 1000).toISOString().slice(0, 10);
		const milestones = await run('milestones.list', {
			limit: 50,
			category: 'Sports',
			type: 'basketball_game',
			minimum_start_date: `${since}T00:00:00Z`,
		});
		const milestone = (
			(milestones?.milestones ?? []) as Array<Record<string, unknown>>
		)[0];
		const milestoneId = String(milestone?.id ?? '');
		await run('milestones.get', { milestone_id: milestoneId });
		// Event-keyed live data is for price and weather events (a crypto
		// chart), not games: take an open hourly Bitcoin event.
		const btc = await run('events.list', {
			series_ticker: 'KXBTCD',
			status: 'open',
			limit: 1,
		});
		const btcEvent = String(
			((btc?.events ?? []) as Array<Record<string, unknown>>)[0]
				?.event_ticker ?? '',
		);
		await run('liveData.event', { event_ticker: btcEvent });
		await run('liveData.getByMilestone', { milestone_id: milestoneId });
		await run('liveData.get', {
			type: 'basketball_game',
			milestone_id: milestoneId,
		});
		await run('liveData.batch', { milestone_ids: [milestoneId] });
		await run('liveData.gameStats', { milestone_id: milestoneId });
		const targets = await run('structuredTargets.list', { page_size: 5 });
		const target = (
			(targets?.structured_targets ?? []) as Array<Record<string, unknown>>
		)[0];
		await run('structuredTargets.get', {
			structured_target_id: String(target?.id ?? ''),
		});
		const collections = await run('multivariateCollections.list', {
			limit: 5,
		});
		const collection = (
			(collections?.multivariate_contracts ?? []) as Array<
				Record<string, unknown>
			>
		)[0];
		await run('multivariateCollections.get', {
			collection_ticker: String(collection?.collection_ticker ?? ''),
		});
		await run('search.tagsByCategories', {});
		await run('search.filtersBySport', {});
		await run('incentives.programs', {});
		await run('incentives.schedules', {});
		// Listed in Kalshi's spec, but every host answered 404 on 12-04.
		const dlp = await run('incentives.dlpPrograms', {});
		if (!dlp) {
			const last = rows.pop();
			rows.push({
				op: 'incentives.dlpPrograms',
				ok: /Not Found/.test(last?.note ?? ''),
				note: `known: Kalshi answers 404 (${last?.note ?? ''})`,
			});
		}
		await run('customMarkets.weatherPoint.availability', {});
		await run('customMarkets.concertCancellation.availability', {});
		await run('liveData.weather', { city: 'NYC' });
		await run('liveData.weatherCalibrations', { city: 'NYC' });
		await run('historical.cutoff', {});
		const historical = await run('historical.markets.list', { limit: 5 });
		const old = (
			(historical?.markets ?? []) as Array<Record<string, unknown>>
		)[0];
		const oldTicker = String(old?.ticker ?? '');
		await run('historical.markets.get', { ticker: oldTicker });
		await run('historical.markets.candlesticks', {
			ticker: oldTicker,
			start_ts: 1735689600,
			end_ts: 1735689600 + 30 * day,
			period_interval: 1440,
		});
		await run('historical.trades', { limit: 5 });

		const report = rows
			.map((r) => `${r.ok ? 'ok  ' : 'FAIL'} ${r.op.padEnd(48)} ${r.note}`)
			.join('\n');
		console.log(report);
		await testDb.cleanup?.();
		expect(rows.filter((r) => !r.ok).map((r) => `${r.op}: ${r.note}`)).toEqual(
			[],
		);
	});
});

// `unknown` because each operation returns its own shape.
function summarize(out: unknown): string {
	if (!out || typeof out !== 'object') return String(out);
	return Object.entries(out as Record<string, unknown>)
		.slice(0, 3)
		.map(([k, v]) =>
			Array.isArray(v)
				? `${k}[${v.length}]`
				: v && typeof v === 'object'
					? `${k}{…}`
					: `${k}=${String(v).slice(0, 30)}`,
		)
		.join(' ');
}
