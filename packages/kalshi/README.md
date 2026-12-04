# @corsair-dev/kalshi

Kalshi integration for Corsair: the whole Trade API v2 (125 operations): markets, events, series, order books and candlesticks, orders and order groups, balances per exchange shard, transfers between shards, subaccounts, RFQs and quotes, live data and historical data.

## Install

```bash
pnpm add @corsair-dev/kalshi
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `account.apiUsageLevelProgress` | `kalshi.api.account.apiUsageLevelProgress` | `read` | Get Account API Usage Level Volume Progress |
| `account.endpointCosts` | `kalshi.api.account.endpointCosts` | `read` | List Non-Default Endpoint Costs |
| `account.limits` | `kalshi.api.account.limits` | `read` | Get Account API Limits |
| `account.upgradeApiUsageLevel` | `kalshi.api.account.upgradeApiUsageLevel` | `write` | Upgrade Account API Usage Level |
| `apiKeys.create` | `kalshi.api.apiKeys.create` | `destructive` | Create API Key |
| `apiKeys.delete` | `kalshi.api.apiKeys.delete` | `destructive` | Delete API Key |
| `apiKeys.generate` | `kalshi.api.apiKeys.generate` | `destructive` | Generate API Key |
| `apiKeys.list` | `kalshi.api.apiKeys.list` | `read` | Get API Keys |
| `communications.blockTrades.accept` | `kalshi.api.communications.blockTrades.accept` | `destructive` | Accept Block Trade Proposal |
| `communications.blockTrades.cancel` | `kalshi.api.communications.blockTrades.cancel` | `destructive` | Cancel Block Trade Proposal |
| `communications.blockTrades.list` | `kalshi.api.communications.blockTrades.list` | `read` | Get Block Trade Proposals |
| `communications.blockTrades.propose` | `kalshi.api.communications.blockTrades.propose` | `destructive` | Propose Block Trade |
| `communications.blockTrades.reject` | `kalshi.api.communications.blockTrades.reject` | `destructive` | Reject Block Trade Proposal |
| `communications.id` | `kalshi.api.communications.id` | `read` | Get Communications ID |
| `communications.quotes.create` | `kalshi.api.communications.quotes.create` | `destructive` | Create Quote |
| `communications.quotes.list` | `kalshi.api.communications.quotes.list` | `read` | Get Quotes |
| `communications.rfqs.create` | `kalshi.api.communications.rfqs.create` | `destructive` | Create a request for quotes, which other traders see and can quote on. With replace_existing, Kalshi also closes your older RFQs in the same subaccount |
| `communications.rfqs.delete` | `kalshi.api.communications.rfqs.delete` | `destructive` | Delete RFQ |
| `communications.rfqs.get` | `kalshi.api.communications.rfqs.get` | `read` | Get RFQ |
| `communications.rfqs.list` | `kalshi.api.communications.rfqs.list` | `read` | Get RFQs |
| `communications.rfqs.quotes.accept` | `kalshi.api.communications.rfqs.quotes.accept` | `destructive` | Accept RFQ Quote |
| `communications.rfqs.quotes.confirm` | `kalshi.api.communications.rfqs.quotes.confirm` | `destructive` | Confirm RFQ Quote |
| `communications.rfqs.quotes.delete` | `kalshi.api.communications.rfqs.quotes.delete` | `destructive` | Delete RFQ Quote |
| `communications.rfqs.quotes.get` | `kalshi.api.communications.rfqs.quotes.get` | `read` | Get RFQ Quote |
| `customMarkets.concertCancellation.availability` | `kalshi.api.customMarkets.concertCancellation.availability` | `read` | Get Concert Cancellation Market Availability |
| `customMarkets.concertCancellation.concerts` | `kalshi.api.customMarkets.concertCancellation.concerts` | `read` | Get Concerts |
| `customMarkets.concertCancellation.create` | `kalshi.api.customMarkets.concertCancellation.create` | `write` | Create Concert Cancellation Market |
| `customMarkets.concertCancellation.searchConcerts` | `kalshi.api.customMarkets.concertCancellation.searchConcerts` | `read` | Search Concerts |
| `customMarkets.weatherPoint.availability` | `kalshi.api.customMarkets.weatherPoint.availability` | `read` | Get Weather Point Market Availability |
| `customMarkets.weatherPoint.create` | `kalshi.api.customMarkets.weatherPoint.create` | `write` | Create Weather Point Market |
| `events.candlesticks` | `kalshi.api.events.candlesticks` | `read` | Get Event Candlesticks |
| `events.feeChanges` | `kalshi.api.events.feeChanges` | `read` | Get Event Fee Changes |
| `events.forecastPercentileHistory` | `kalshi.api.events.forecastPercentileHistory` | `read` | Get Event Forecast Percentile History |
| `events.get` | `kalshi.api.events.get` | `read` | Get an event by ticker |
| `events.list` | `kalshi.api.events.list` | `read` | List events with filters and cursor pagination |
| `events.listMultivariate` | `kalshi.api.events.listMultivariate` | `read` | Get Multivariate Events |
| `events.metadata` | `kalshi.api.events.metadata` | `read` | Get Event Metadata |
| `exchange.schedule` | `kalshi.api.exchange.schedule` | `read` | Get the exchange trading schedule and maintenance windows |
| `exchange.status` | `kalshi.api.exchange.status` | `read` | Get whether the exchange and trading are active, per exchange shard |
| `exchange.userDataTimestamp` | `kalshi.api.exchange.userDataTimestamp` | `read` | Get User Data Timestamp |
| `fcm.fills` | `kalshi.api.fcm.fills` | `read` | Get FCM Fills |
| `fcm.orders` | `kalshi.api.fcm.orders` | `read` | Get FCM Orders |
| `fcm.positions.list` | `kalshi.api.fcm.positions.list` | `read` | Get FCM Positions |
| `fcm.positions.transfer` | `kalshi.api.fcm.positions.transfer` | `destructive` | Create FCM Position Transfer |
| `fcm.subtraders.blockedCategories.get` | `kalshi.api.fcm.subtraders.blockedCategories.get` | `read` | Get FCM Subtrader Blocked Categories |
| `fcm.subtraders.blockedCategories.update` | `kalshi.api.fcm.subtraders.blockedCategories.update` | `write` | Update FCM Subtrader Blocked Categories |
| `fcm.subtraders.create` | `kalshi.api.fcm.subtraders.create` | `write` | Create FCM Subtrader |
| `fcm.subtraders.dailyCap.delete` | `kalshi.api.fcm.subtraders.dailyCap.delete` | `destructive` | Delete FCM Subtrader Event Contract Daily Cap |
| `fcm.subtraders.dailyCap.get` | `kalshi.api.fcm.subtraders.dailyCap.get` | `read` | Get FCM Subtrader Event Contract Daily Cap |
| `fcm.subtraders.dailyCap.update` | `kalshi.api.fcm.subtraders.dailyCap.update` | `write` | Update FCM Subtrader Event Contract Daily Cap |
| `fcm.subtraders.list` | `kalshi.api.fcm.subtraders.list` | `read` | List FCM Subtraders |
| `historical.cutoff` | `kalshi.api.historical.cutoff` | `read` | Get Historical Cutoff Timestamps |
| `historical.fills` | `kalshi.api.historical.fills` | `read` | Get Historical Fills |
| `historical.markets.candlesticks` | `kalshi.api.historical.markets.candlesticks` | `read` | Get Historical Market Candlesticks |
| `historical.markets.get` | `kalshi.api.historical.markets.get` | `read` | Get Historical Market |
| `historical.markets.list` | `kalshi.api.historical.markets.list` | `read` | Get Historical Markets |
| `historical.orders` | `kalshi.api.historical.orders` | `read` | Get Historical Orders |
| `historical.positions` | `kalshi.api.historical.positions` | `read` | Get Historical Positions |
| `historical.trades` | `kalshi.api.historical.trades` | `read` | Get Historical Trades |
| `incentives.dlpPrograms` | `kalshi.api.incentives.dlpPrograms` | `read` | List designated liquidity provider programs. In Kalshi's spec, but every Kalshi host answered 404 on 2026-12-04, so expect Not Found until Kalshi serves it |
| `incentives.programs` | `kalshi.api.incentives.programs` | `read` | Get Incentives |
| `incentives.schedules` | `kalshi.api.incentives.schedules` | `read` | Get Incentive Schedules |
| `liveData.batch` | `kalshi.api.liveData.batch` | `read` | Get Multiple Live Data |
| `liveData.event` | `kalshi.api.liveData.event` | `read` | Get Event Live Data |
| `liveData.gameStats` | `kalshi.api.liveData.gameStats` | `read` | Get Game Stats |
| `liveData.get` | `kalshi.api.liveData.get` | `read` | Get Live Data (with type) |
| `liveData.getByMilestone` | `kalshi.api.liveData.getByMilestone` | `read` | Get Live Data |
| `liveData.weather` | `kalshi.api.liveData.weather` | `read` | Get Weather Index |
| `liveData.weatherCalibrations` | `kalshi.api.liveData.weatherCalibrations` | `read` | Get Weather Index Calibrations |
| `markets.batchCandlesticks` | `kalshi.api.markets.batchCandlesticks` | `read` | Batch Get Market Candlesticks |
| `markets.candlesticks` | `kalshi.api.markets.candlesticks` | `read` | Get OHLC candlesticks for a market over a time range, by minute, hour or day |
| `markets.get` | `kalshi.api.markets.get` | `read` | Get a market by ticker, including its price ranges and exchange_index (shard) |
| `markets.list` | `kalshi.api.markets.list` | `read` | List markets with filters and cursor pagination; each market carries its exchange_index |
| `markets.orderbook` | `kalshi.api.markets.orderbook` | `read` | Get the order book for a market |
| `markets.orderbooks` | `kalshi.api.markets.orderbooks` | `read` | Get Multiple Market Orderbooks |
| `markets.trades` | `kalshi.api.markets.trades` | `read` | List recent trades, optionally for one market |
| `milestones.get` | `kalshi.api.milestones.get` | `read` | Get Milestone |
| `milestones.list` | `kalshi.api.milestones.list` | `read` | Get Milestones |
| `multivariateCollections.createMarket` | `kalshi.api.multivariateCollections.createMarket` | `write` | Create Market In Multivariate Event Collection |
| `multivariateCollections.get` | `kalshi.api.multivariateCollections.get` | `read` | Get Multivariate Event Collection |
| `multivariateCollections.list` | `kalshi.api.multivariateCollections.list` | `read` | Get Multivariate Event Collections |
| `orderGroups.create` | `kalshi.api.orderGroups.create` | `write` | Create Order Group |
| `orderGroups.delete` | `kalshi.api.orderGroups.delete` | `destructive` | Delete Order Group |
| `orderGroups.get` | `kalshi.api.orderGroups.get` | `read` | Get Order Group |
| `orderGroups.list` | `kalshi.api.orderGroups.list` | `read` | Get Order Groups |
| `orderGroups.reset` | `kalshi.api.orderGroups.reset` | `write` | Reset Order Group |
| `orderGroups.trigger` | `kalshi.api.orderGroups.trigger` | `destructive` | Trigger Order Group |
| `orderGroups.updateLimit` | `kalshi.api.orderGroups.updateLimit` | `destructive` | Change an order group's contract limit. If the group has already reached the new limit, Kalshi triggers it and cancels every resting order in the group |
| `orders.amend` | `kalshi.api.orders.amend` | `destructive` | Change an existing order's price or size; a new price can fill at once. Spends real money when the environment is production. |
| `orders.batchCancel` | `kalshi.api.orders.batchCancel` | `destructive` | Cancel several resting orders in one request |
| `orders.batchCreate` | `kalshi.api.orders.batchCreate` | `destructive` | Place several orders in one request; each order that fails carries its own error in the response. Spends real money when the environment is production. Kalshi keeps a separate balance per exchange shard (exchange_index: 0 default, 1 combos, 2 crypto and commodities, 3 tennis, baseball and basketball); an API order is paid only from the balance on its market's shard. |
| `orders.cancel` | `kalshi.api.orders.cancel` | `destructive` | Cancel a resting order's remaining contracts; a cancelled order can't be restored |
| `orders.cancelAll` | `kalshi.api.orders.cancelAll` | `destructive` | Cancel every resting order on the account, or only one subaccount's |
| `orders.create` | `kalshi.api.orders.create` | `destructive` | Place an order. Spends real money when the environment is production. Kalshi keeps a separate balance per exchange shard (exchange_index: 0 default, 1 combos, 2 crypto and commodities, 3 tennis, baseball and basketball); an API order is paid only from the balance on its market's shard. If it fails with insufficient_balance, move cash to that shard first with portfolio.transfers.create |
| `orders.decrease` | `kalshi.api.orders.decrease` | `destructive` | Reduce the remaining size of a resting order without changing its price or queue place |
| `orders.get` | `kalshi.api.orders.get` | `read` | Get a single order by ID |
| `orders.list` | `kalshi.api.orders.list` | `read` | List orders, optionally filtered by status, market or exchange shard |
| `orders.queuePosition` | `kalshi.api.orders.queuePosition` | `read` | Get Order Queue Position |
| `orders.queuePositions` | `kalshi.api.orders.queuePositions` | `read` | Get Queue Positions for Orders |
| `portfolio.balance` | `kalshi.api.portfolio.balance` | `read` | Get the account balance and portfolio value. exchange_index narrows balance and portfolio value to one exchange shard; balance_breakdown always lists every shard, summed over all subaccounts |
| `portfolio.creditHistory` | `kalshi.api.portfolio.creditHistory` | `read` | Get Credit History |
| `portfolio.deposits` | `kalshi.api.portfolio.deposits` | `read` | Get Deposits |
| `portfolio.fills` | `kalshi.api.portfolio.fills` | `read` | List order fills for the account |
| `portfolio.positions` | `kalshi.api.portfolio.positions` | `read` | List market and event positions. Includes closed markets awaiting settlement and fully exited positions, so not every row is open exposure |
| `portfolio.restingOrderValue` | `kalshi.api.portfolio.restingOrderValue` | `read` | Get Total Resting Order Value |
| `portfolio.settlements` | `kalshi.api.portfolio.settlements` | `read` | List settled positions for the account |
| `portfolio.subaccounts.balances` | `kalshi.api.portfolio.subaccounts.balances` | `read` | Get All Subaccount Balances |
| `portfolio.subaccounts.create` | `kalshi.api.portfolio.subaccounts.create` | `write` | Create Subaccount |
| `portfolio.subaccounts.getNetting` | `kalshi.api.portfolio.subaccounts.getNetting` | `read` | Get Subaccount Netting |
| `portfolio.subaccounts.listTransfers` | `kalshi.api.portfolio.subaccounts.listTransfers` | `read` | Get Subaccount Transfers |
| `portfolio.subaccounts.transfer` | `kalshi.api.portfolio.subaccounts.transfer` | `write` | Move cash between subaccounts on one exchange shard. amount_cents is in cents (not centicents) |
| `portfolio.subaccounts.updateNetting` | `kalshi.api.portfolio.subaccounts.updateNetting` | `write` | Update Subaccount Netting |
| `portfolio.targetAllocation.get` | `kalshi.api.portfolio.targetAllocation.get` | `read` | Get the target split of cash across exchange shards Kalshi rebalances to, if one is set |
| `portfolio.targetAllocation.set` | `kalshi.api.portfolio.targetAllocation.set` | `write` | Set the percent of cash Kalshi keeps on each exchange shard (must add up to 100); Kalshi then rebalances every 10 seconds when at least $100 needs to move. An empty allocations list turns it off |
| `portfolio.transfers.create` | `kalshi.api.portfolio.transfers.create` | `write` | Move cash between exchange shards of your own account (Kalshi calls it an intra account transfer), e.g. from shard 0 to shard 3 before trading basketball markets. amount is in centicents: $1 = 10000. The transfer completes asynchronously; check it with portfolio.transfers.get |
| `portfolio.transfers.get` | `kalshi.api.portfolio.transfers.get` | `read` | Get one transfer between exchange shards, with its status (pending, complete or failed) |
| `portfolio.transfers.list` | `kalshi.api.portfolio.transfers.list` | `read` | List transfers between exchange shards, newest first |
| `portfolio.withdrawals` | `kalshi.api.portfolio.withdrawals` | `read` | Get Withdrawals |
| `search.filtersBySport` | `kalshi.api.search.filtersBySport` | `read` | Get Filters for Sports |
| `search.tagsByCategories` | `kalshi.api.search.tagsByCategories` | `read` | Get Tags for Series Categories |
| `series.feeChanges` | `kalshi.api.series.feeChanges` | `read` | Get Series Fee Changes |
| `series.get` | `kalshi.api.series.get` | `read` | Get a series by ticker |
| `series.list` | `kalshi.api.series.list` | `read` | List event series, optionally by category or tags |
| `structuredTargets.get` | `kalshi.api.structuredTargets.get` | `read` | Get Structured Target |
| `structuredTargets.list` | `kalshi.api.structuredTargets.list` | `read` | Get Structured Targets |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

Kalshi needs two credentials: an API key ID and the matching PEM private key (RSA or Ed25519). `kalshi()` defaults to the production environment, where orders spend real money; pass `kalshi({ environment: 'demo' })` with demo credentials to try it safely. Market data (`markets.*`, `events.*`, `series.*`, `liveData.*`, `historical.markets.*`) runs without a key.

## Exchange shards

Kalshi runs several matching engines (`exchange_index`: 0 default, 1 combos, 2 crypto and commodities, 3 tennis, baseball and basketball) and keeps a separate cash balance on each. An order sent through the API is paid only from the balance on its market's shard, so an order on a basketball market fails with `insufficient_balance` while the cash sits on shard 0. Move cash first:

```ts
await corsair.kalshi.api.portfolio.transfers.create({
	source: 'event_contract',
	destination: 'event_contract',
	amount: 250000, // centicents: $25
	source_exchange_shard: 0,
	destination_exchange_shard: 3,
});
```

or have Kalshi keep a split with `portfolio.targetAllocation.set`. `portfolio.balance` lists each shard's cash in `balance_breakdown`, and `markets.get` gives a market's `exchange_index`.

## Source

Generated from Kalshi's OpenAPI document (https://docs.kalshi.com/openapi.yaml, version 3.39.0): every route Kalshi publishes. Left out: the 17 routes Kalshi hides from its docs (`x-excluded`: exit triggers, RFQ batches, flight disruption markets) and the 4 deprecated `/communications/quotes/{quote_id}` routes. `incentives.dlpPrograms` is in the spec but Kalshi answered 404 on every host on 2026-12-04.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/kalshi

## License

Apache-2.0
