# @corsair-dev/kraken

Check Kraken exchange balances, analyze markets, place orders and manage funding on Spot and Futures.

## Install

```bash
pnpm add @corsair-dev/kraken
```

## Connect an exchange account

Create a [dedicated API key](https://support.kraken.com/articles/360041395271-using-the-kraken-api-with-a-third-party-service). Store its public key as `api_key` and the matching Base64 secret as `private_key`. Set `market` to `spot` or `futures`. Each market uses a separate connection. This plugin supports nonce-based keys without API 2FA. Use each pair in one process. Connect checks the key without placing an order.

Start with read access. Look up a symbol with `markets.getTradableAssetPairs` or `instruments.getInstruments`. Pass decimal strings for Spot prices and volume. Test a Spot order with `validate: true`. Grant trading or withdrawal permissions only when required.

Check the returned statuses and every batch entry before retrying. A transport error can follow an executed trade. For `transfers.createAccountTransfer`, choose a new UUID for each transfer. If you need to retry that transfer, keep the original `idempotencyKey` and identical body. Use a fresh UUID for each new transfer. The same intent is deduplicated for at least 72 hours. Without a key, duplicate prevention is not guaranteed. Every retry needs a fresh nonce and signature. Check status before retrying a pending transfer. Futures transfers do not accept this header. Reports up to 128 MiB are supported.

Use orders.addGroup for conditional closes. Use a separate key per worker. If workers must share one key, serialize signed requests through one coordinator with a strictly increasing nonce. A nonce window cannot prevent duplicate nonces. Check open orders and account history before retrying a timeout.

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `access.check` | `kraken.api.access.check` | `read` | Verify the configured Spot or Futures key and read permissions. |
| `access.checkFuturesKey` | `kraken.api.access.checkFuturesKey` | `read` | Verify API key access and return the authenticated key's details. |
| `access.checkSpotKey` | `kraken.api.access.checkSpotKey` | `read` | Retrieve information about the API key that is used to make the request, including its name, permissions, restrictions, and usage timestamps. |
| `account.getAccountBalance` | `kraken.api.account.getAccountBalance` | `read` | Retrieve all cash balances, net of pending withdrawals. |
| `account.getClosedOrders` | `kraken.api.account.getClosedOrders` | `read` | Retrieve information about orders that have been closed (filled or cancelled). |
| `account.getCreditLines` | `kraken.api.account.getCreditLines` | `read` | Retrieve all credit line details for VIPs with this functionality. |
| `account.getExtendedBalance` | `kraken.api.account.getExtendedBalance` | `read` | Retrieve all extended account balances, including credits and held amounts. |
| `account.getLedgers` | `kraken.api.account.getLedgers` | `read` | Retrieve information about ledger entries. |
| `account.getLedgersInfo` | `kraken.api.account.getLedgersInfo` | `read` | Retrieve information about specific ledger entries. |
| `account.getOpenOrders` | `kraken.api.account.getOpenOrders` | `read` | Retrieve information about currently open orders. |
| `account.getOpenPositions` | `kraken.api.account.getOpenPositions` | `read` | Get information about open margin positions. |
| `account.getOrderAmends` | `kraken.api.account.getOrderAmends` | `read` | Retrieves an audit trail of amend transactions on the specified order. |
| `account.getOrdersInfo` | `kraken.api.account.getOrdersInfo` | `read` | Retrieve information about specific orders. |
| `account.getTradeBalance` | `kraken.api.account.getTradeBalance` | `read` | Retrieve a summary of collateral balances, margin position valuations, equity and margin level. |
| `account.getTradeHistory` | `kraken.api.account.getTradeHistory` | `read` | Retrieve information about trades/fills. |
| `account.getTradesInfo` | `kraken.api.account.getTradesInfo` | `read` | Retrieve information about specific trades/fills. |
| `account.getTradeVolume` | `kraken.api.account.getTradeVolume` | `read` | Returns 30 day USD trading volume and resulting fee schedule for any asset pair(s) provided. |
| `account.listWalletAccounts` | `kraken.api.account.listWalletAccounts` | `read` | Retrieve the wallet accounts associated with the authenticated user. |
| `analytics.liquidityPoolStats` | `kraken.api.analytics.liquidityPoolStats` | `read` | Get liquidity pool statistic including usd value. |
| `analytics.marketAnalytics` | `kraken.api.analytics.marketAnalytics` | `read` | Analytics data divided into time buckets. |
| `assignments.addAssignmentProgram` | `kraken.api.assignments.addAssignmentProgram` | `destructive` | Enroll in the assignment program, which can create positions in your account. |
| `assignments.deleteAssignmentProgram` | `kraken.api.assignments.deleteAssignmentProgram` | `destructive` | This endpoint deletes an assignment program preference. |
| `assignments.getAssignmentProgramCurrent` | `kraken.api.assignments.getAssignmentProgramCurrent` | `read` | This endpoint returns information on currently active assignment programs. |
| `assignments.getAssignmentProgramHistory` | `kraken.api.assignments.getAssignmentProgramHistory` | `read` | List assignment preferences history. |
| `charts.candles` | `kraken.api.charts.candles` | `read` | Candles for specified tick type, market, and resolution. |
| `charts.resolutions` | `kraken.api.charts.resolutions` | `read` | Candle resolutions available for specified tick type and market. |
| `charts.symbols` | `kraken.api.charts.symbols` | `read` | Markets available for specified tick type. |
| `charts.tickTypes` | `kraken.api.charts.tickTypes` | `read` | Tick Types. |
| `earn.allocateStrategy` | `kraken.api.earn.allocateStrategy` | `destructive` | Allocate funds to the Strategy. |
| `earn.deallocateStrategy` | `kraken.api.earn.deallocateStrategy` | `destructive` | Deallocate funds from a strategy. |
| `earn.getAllocateStrategyStatus` | `kraken.api.earn.getAllocateStrategyStatus` | `read` | Get the status of the last allocation request. |
| `earn.getDeallocateStrategyStatus` | `kraken.api.earn.getDeallocateStrategyStatus` | `read` | Get the status of the last deallocation request. |
| `earn.listAllocations` | `kraken.api.earn.listAllocations` | `read` | List all allocations for the user. |
| `earn.listStrategies` | `kraken.api.earn.listStrategies` | `read` | List earn strategies along with their parameters. |
| `exports.addExport` | `kraken.api.exports.addExport` | `write` | Queue a trades or ledgers report. Poll exportStatus before downloading. |
| `exports.exportStatus` | `kraken.api.exports.exportStatus` | `read` | Get status of requested data exports. |
| `exports.removeExport` | `kraken.api.exports.removeExport` | `destructive` | Cancel a pending export or delete a completed report. |
| `exports.retrieveExport` | `kraken.api.exports.retrieveExport` | `read` | Download a completed account export as a ZIP, CSV, TSV or PDF. |
| `funding.calculateFees` | `kraken.api.funding.calculateFees` | `read` | Calculate the fee for a funding method and amount. |
| `funding.claimDepositAddress` | `kraken.api.funding.claimDepositAddress` | `write` | Generate a deposit address for a funding method. |
| `funding.createAddress` | `kraken.api.funding.createAddress` | `destructive` | Save a withdrawal address to the account for a funding method, network, or network group. |
| `funding.createWithdrawal` | `kraken.api.funding.createWithdrawal` | `destructive` | Withdraw funds to a verified address. Check fees, amount and destination before sending. |
| `funding.deleteAddress` | `kraken.api.funding.deleteAddress` | `destructive` | Delete a saved withdrawal address. |
| `funding.listAddresses` | `kraken.api.funding.listAddresses` | `read` | Retrieve saved withdrawal addresses for your account. |
| `funding.listAssets` | `kraken.api.funding.listAssets` | `read` | Retrieve assets available for the requested direction (deposit or withdraw). |
| `funding.listClaimedAddresses` | `kraken.api.funding.listClaimedAddresses` | `read` | List Funding Claimed Addresses (v2). |
| `funding.listDepositLimits` | `kraken.api.funding.listDepositLimits` | `read` | Retrieve deposit limits for an asset, including remaining and maximum amounts where applicable. |
| `funding.listDeposits` | `kraken.api.funding.listDeposits` | `read` | Retrieve information about deposits. |
| `funding.listMethods` | `kraken.api.funding.listMethods` | `read` | Retrieve funding methods for the requested direction (deposit or withdraw). |
| `funding.listNetworks` | `kraken.api.funding.listNetworks` | `read` | Retrieve networks and network groups available for funding, including which networks share an address format. |
| `funding.listWithdrawalLimits` | `kraken.api.funding.listWithdrawalLimits` | `read` | Retrieve withdrawal limits for an asset, including remaining and maximum amounts where applicable. |
| `funding.listWithdrawals` | `kraken.api.funding.listWithdrawals` | `read` | Retrieve information about withdrawals. |
| `funding.updateAddress` | `kraken.api.funding.updateAddress` | `write` | Edit the saved name and description of a withdrawal address. |
| `futuresAccount.getAccounts` | `kraken.api.futuresAccount.getAccounts` | `read` | This endpoint returns key information relating to all your accounts which may either be cash accounts or margin accounts. |
| `futuresAccount.getNotifications` | `kraken.api.futuresAccount.getNotifications` | `read` | This endpoint provides the platform's notifications. |
| `futuresAccount.getOpenPositions` | `kraken.api.futuresAccount.getOpenPositions` | `read` | This endpoint returns the size and average entry price of all open positions in Futures contracts. |
| `futuresAccount.getPortfolioMarginingParameters` | `kraken.api.futuresAccount.getPortfolioMarginingParameters` | `read` | Retrieve current portfolio margin calculation parameters. |
| `futuresAccount.getUnwindQueue` | `kraken.api.futuresAccount.getUnwindQueue` | `read` | Get position percentile of unwind queue. |
| `futuresAccount.simulateIv` | `kraken.api.futuresAccount.simulateIv` | `read` | Calculate the IV for options at a specific price. |
| `futuresAccount.simulatePortfolio` | `kraken.api.futuresAccount.simulatePortfolio` | `read` | Calculate portfolio margin, pnl and greeks. |
| `futuresHistory.accountLog` | `kraken.api.futuresHistory.accountLog` | `read` | Lists account log entries, paged by timestamp or by ID. |
| `futuresHistory.accountLogCsv` | `kraken.api.futuresHistory.accountLogCsv` | `read` | Download the Futures account log in CSV format. |
| `futuresHistory.getExecutionEvents` | `kraken.api.futuresHistory.getExecutionEvents` | `read` | Lists executions/trades for authenticated account. |
| `futuresHistory.getFills` | `kraken.api.futuresHistory.getFills` | `read` | This endpoint returns information on your filled orders for all futures contracts. |
| `futuresHistory.getOrderEvents` | `kraken.api.futuresHistory.getOrderEvents` | `read` | Lists order events for authenticated account. |
| `futuresHistory.getPositionEvents` | `kraken.api.futuresHistory.getPositionEvents` | `read` | Lists position events for authenticated account. |
| `futuresHistory.getRestTransactionEvents` | `kraken.api.futuresHistory.getRestTransactionEvents` | `read` | Lists REST request and response history for your account. |
| `futuresHistory.getTriggerEvents` | `kraken.api.futuresHistory.getTriggerEvents` | `read` | Lists trigger events for authenticated account. |
| `futuresMargin.deletePnlCurrencyPreference` | `kraken.api.futuresMargin.deletePnlCurrencyPreference` | `destructive` | Removes a PNL currency preference, so what it covered falls back on the next rule. |
| `futuresMargin.getLeverageSetting` | `kraken.api.futuresMargin.getLeverageSetting` | `read` | Returns list of configured leverage preferences. |
| `futuresMargin.getPnlCurrencyPreference` | `kraken.api.futuresMargin.getPnlCurrencyPreference` | `read` | The PNL currency preference is used to determine which currency to pay out when realizing PNL gains. |
| `futuresMargin.setLeverageSetting` | `kraken.api.futuresMargin.setLeverageSetting` | `destructive` | Change leverage and margin mode. Omitting maxLeverage can switch to cross margin. |
| `futuresMargin.setPnlCurrencyPreference` | `kraken.api.futuresMargin.setPnlCurrencyPreference` | `destructive` | The PNL currency preference is used to determine which currency to pay out when realizing PNL gains. |
| `futuresMarkets.getHistory` | `kraken.api.futuresMarkets.getHistory` | `read` | This endpoint returns the most recent 100 trades prior to the specified `lastTime` value up to past 7 days or recent trading engine restart (whichever is sooner). |
| `futuresMarkets.getOrderbook` | `kraken.api.futuresMarkets.getOrderbook` | `read` | This endpoint returns the entire non-cumulative order book of currently listed Futures contracts. |
| `futuresMarkets.getTicker` | `kraken.api.futuresMarkets.getTicker` | `read` | Get market data for contract or index by symbol. |
| `futuresMarkets.getTickers` | `kraken.api.futuresMarkets.getTickers` | `read` | This endpoint returns current market data for all currently listed Futures contracts and indices. |
| `futuresMarkets.historicalFundingRates` | `kraken.api.futuresMarkets.historicalFundingRates` | `read` | Returns list of historical funding rates for given market. |
| `futuresOrders.cancelAllOrders` | `kraken.api.futuresOrders.cancelAllOrders` | `destructive` | Cancel all open orders. On Futures you can restrict cancellation by symbol. |
| `futuresOrders.cancelAllOrdersAfter` | `kraken.api.futuresOrders.cancelAllOrdersAfter` | `destructive` | Schedule cancellation of all orders after the timeout in seconds. Zero disarms the timer. |
| `futuresOrders.cancelOrder` | `kraken.api.futuresOrders.cancelOrder` | `destructive` | This endpoint allows cancelling an open order for a Futures contract. |
| `futuresOrders.editOrder` | `kraken.api.futuresOrders.editOrder` | `destructive` | This endpoint allows editing an existing order for a currently listed Futures contract. |
| `futuresOrders.getOpenOrders` | `kraken.api.futuresOrders.getOpenOrders` | `read` | This endpoint returns information on all open orders for all Futures contracts. |
| `futuresOrders.getOrderStatus` | `kraken.api.futuresOrders.getOrderStatus` | `read` | Returns information on specified orders which are open or were filled/cancelled in the last 5 seconds. |
| `futuresOrders.sendBatchOrder` | `kraken.api.futuresOrders.sendBatchOrder` | `destructive` | Place, edit or cancel Futures orders in one batch. Check every batchStatus entry. |
| `futuresOrders.sendOrder` | `kraken.api.futuresOrders.sendOrder` | `destructive` | Submit a Futures order. Inspect sendStatus even when result is success. |
| `futuresSettings.deleteOptionsMmGreekLimits` | `kraken.api.futuresSettings.deleteOptionsMmGreekLimits` | `destructive` | Deletes options MM greek limits. |
| `futuresSettings.deleteRfqAssignmentMaxLeverage` | `kraken.api.futuresSettings.deleteRfqAssignmentMaxLeverage` | `destructive` | Clear the off-book max leverage cap. |
| `futuresSettings.getOptionsMmGreekLimits` | `kraken.api.futuresSettings.getOptionsMmGreekLimits` | `read` | Returns the per-currency delta and vega limits configured for this options market maker account, keyed by base currency (e.g. |
| `futuresSettings.getRfqAssignmentMaxLeverage` | `kraken.api.futuresSettings.getRfqAssignmentMaxLeverage` | `read` | Returns the account-level off-book maximum leverage cap, or `null` when no cap is configured. |
| `futuresSettings.getSelfTradeStrategy` | `kraken.api.futuresSettings.getSelfTradeStrategy` | `read` | Returns account-wide self-trade matching strategy. |
| `futuresSettings.setOptionsMmGreekLimits` | `kraken.api.futuresSettings.setOptionsMmGreekLimits` | `destructive` | Update options MM greek limits for a currency. |
| `futuresSettings.setSelfTradeStrategy` | `kraken.api.futuresSettings.setSelfTradeStrategy` | `destructive` | Updates account-wide self-trade matching behavior to given strategy. |
| `futuresSettings.updateRfqAssignmentMaxLeverage` | `kraken.api.futuresSettings.updateRfqAssignmentMaxLeverage` | `destructive` | Sets the account-level off-book maximum leverage cap for the authenticated master account and returns the stored value. |
| `futuresSubaccounts.getSubaccountTradingCapability` | `kraken.api.futuresSubaccounts.getSubaccountTradingCapability` | `read` | Returns trading capability info for given subaccount. |
| `futuresSubaccounts.listSubaccounts` | `kraken.api.futuresSubaccounts.listSubaccounts` | `read` | Return information about subaccounts, including balances and UIDs. |
| `futuresSubaccounts.updateSubaccountTradingCapability` | `kraken.api.futuresSubaccounts.updateSubaccountTradingCapability` | `destructive` | Updates trading capabilities for given subaccount. |
| `futuresTransfers.getTransferableAssets` | `kraken.api.futuresTransfers.getTransferableAssets` | `read` | Get transferable assets. |
| `futuresTransfers.subAccountTransfer` | `kraken.api.futuresTransfers.subAccountTransfer` | `destructive` | Initiate sub account transfer. |
| `futuresTransfers.transfer` | `kraken.api.futuresTransfers.transfer` | `destructive` | Initiate wallet transfer. |
| `instruments.getInstruments` | `kraken.api.instruments.getInstruments` | `read` | Returns specifications for all currently listed markets and indices. |
| `instruments.getTradingInstruments` | `kraken.api.instruments.getTradingInstruments` | `read` | Returns specifications for all currently accessible markets and indices. |
| `instruments.instrumentsStatus` | `kraken.api.instruments.instrumentsStatus` | `read` | Returns price dislocation and volatility details for all markets. |
| `instruments.instrumentStatus` | `kraken.api.instruments.instrumentStatus` | `read` | Returns price dislocation and volatility details for given market. |
| `marketHistory.getPublicExecutionEvents` | `kraken.api.marketHistory.getPublicExecutionEvents` | `read` | Lists trades for a market. |
| `marketHistory.getPublicOrderEvents` | `kraken.api.marketHistory.getPublicOrderEvents` | `read` | Lists order events for a market. |
| `marketHistory.getPublicPriceEvents` | `kraken.api.marketHistory.getPublicPriceEvents` | `read` | Lists price events for a market. |
| `markets.getAssetInfo` | `kraken.api.markets.getAssetInfo` | `read` | Get information about the assets that are available for deposit, withdrawal, trading and earn. |
| `markets.getGroupedOrderBook` | `kraken.api.markets.getGroupedOrderBook` | `read` | The GroupedBook endpoint aggregates the volume in the order book over a specified tick range. |
| `markets.getLevel3OrderBook` | `kraken.api.markets.getLevel3OrderBook` | `read` | Retrieve Level3 order book data, which provides individual order information at each price level. |
| `markets.getMaintenanceSchedule` | `kraken.api.markets.getMaintenanceSchedule` | `read` | Get all scheduled maintenance events in the next 7-day window, ordered by `expected_start_utc` ascending. |
| `markets.getOHLCData` | `kraken.api.markets.getOHLCData` | `read` | Get OHLC Data. |
| `markets.getOrderBook` | `kraken.api.markets.getOrderBook` | `read` | Returns level 2 (L2) order book, which describes the individual price levels in the book with aggregated order quantities at each level. |
| `markets.getRecentSpreads` | `kraken.api.markets.getRecentSpreads` | `read` | Returns the last ~200 top-of-book spreads for a given pair. |
| `markets.getRecentTrades` | `kraken.api.markets.getRecentTrades` | `read` | Returns the last 1000 trades by default. |
| `markets.getServerTime` | `kraken.api.markets.getServerTime` | `read` | Get Server Time. |
| `markets.getSystemStatus` | `kraken.api.markets.getSystemStatus` | `read` | Get the current system status or trading mode, along with any scheduled maintenance or ongoing emergency advisories. |
| `markets.getTickerInformation` | `kraken.api.markets.getTickerInformation` | `read` | Get ticker information for all or requested markets. |
| `markets.getTradableAssetPairs` | `kraken.api.markets.getTradableAssetPairs` | `read` | Get Tradable Asset Pairs. |
| `orders.addGroup` | `kraken.api.orders.addGroup` | `destructive` | Place a group of related orders in a single request. |
| `orders.addOrder` | `kraken.api.orders.addOrder` | `destructive` | Place a spot or margin order. Set validate to true to check it without trading. Use orders.addGroup for attached exits. |
| `orders.addOrderBatch` | `kraken.api.orders.addOrderBatch` | `destructive` | Place 2 to 15 orders. Inspect every result before retrying a partial batch. Use orders.addGroup for attached exits. |
| `orders.amendOrder` | `kraken.api.orders.amendOrder` | `destructive` | The amend request enables clients to modify the order parameters in-place without the need to cancel the existing order and create a new one. |
| `orders.cancelAllOrders` | `kraken.api.orders.cancelAllOrders` | `destructive` | Cancel every open Spot order. |
| `orders.cancelAllOrdersAfter` | `kraken.api.orders.cancelAllOrdersAfter` | `destructive` | Schedule cancellation of all orders after the timeout in seconds. Zero disarms the timer. |
| `orders.cancelGroup` | `kraken.api.orders.cancelGroup` | `destructive` | Cancel Group. |
| `orders.cancelOrder` | `kraken.api.orders.cancelOrder` | `destructive` | Cancel an order by transaction ID, user reference or client order ID. |
| `orders.cancelOrderBatch` | `kraken.api.orders.cancelOrderBatch` | `destructive` | Cancel up to 50 orders by ID or user reference. |
| `quotes.acceptRfqOffer` | `kraken.api.quotes.acceptRfqOffer` | `destructive` | Accept an offer on a specific open RFQ created by the authenticated account. |
| `quotes.cancelRfqOffer` | `kraken.api.quotes.cancelRfqOffer` | `destructive` | Cancel the current open offer on the specified open RFQ. |
| `quotes.cancelUserRfq` | `kraken.api.quotes.cancelUserRfq` | `destructive` | Cancel a specific open RFQ created by the authenticated account. |
| `quotes.createUserRfq` | `kraken.api.quotes.createUserRfq` | `destructive` | Create a new RFQ for the authenticated account. |
| `quotes.getClosedRfqOffers` | `kraken.api.quotes.getClosedRfqOffers` | `read` | List offers placed by the account on closed RFQs. |
| `quotes.getOpenRfqOffers` | `kraken.api.quotes.getOpenRfqOffers` | `read` | Retrieve all open offers for the account on currently open RFQs. |
| `quotes.getOpenRfqs` | `kraken.api.quotes.getOpenRfqs` | `read` | Retrieve all currently open RFQs. |
| `quotes.getOpenRfqsForAccount` | `kraken.api.quotes.getOpenRfqsForAccount` | `read` | Retrieve all currently open RFQs created by the authenticated account. |
| `quotes.getRfq` | `kraken.api.quotes.getRfq` | `read` | Retrieve a single RFQ (open or recently closed). |
| `quotes.placeRfqOffer` | `kraken.api.quotes.placeRfqOffer` | `destructive` | Place a new offer on the specified open RFQ. |
| `strategies.addStrategy` | `kraken.api.strategies.addStrategy` | `destructive` | Create a new algorithmic strategy. |
| `strategies.cancelStrategy` | `kraken.api.strategies.cancelStrategy` | `destructive` | Cancel a `pending` or `open` strategy by `strategy_id`. |
| `strategies.getClosedStrategies` | `kraken.api.strategies.getClosedStrategies` | `read` | Retrieve strategies in a terminal state (`closed`, `expired` or `cancelled`) as an ordered array in `result.closed`. |
| `strategies.getOpenStrategies` | `kraken.api.strategies.getOpenStrategies` | `read` | List active algorithmic strategies. |
| `strategies.queryStrategies` | `kraken.api.strategies.queryStrategies` | `read` | Retrieve specific strategies by `strategy_ids`, a comma delimited list. |
| `subaccounts.accountTransfer` | `kraken.api.subaccounts.accountTransfer` | `destructive` | Transfer funds between a main account and a subaccount. |
| `subaccounts.createSubaccount` | `kraken.api.subaccounts.createSubaccount` | `destructive` | Create a trading subaccount. |
| `subaccounts.listAccountTransfers` | `kraken.api.subaccounts.listAccountTransfers` | `read` | Master/subaccount transfer history. |
| `transfers.createAccountTransfer` | `kraken.api.transfers.createAccountTransfer` | `destructive` | Move funds between your Kraken accounts. Reuse idempotencyKey only for a retry of the same transfer. |
| `transparency.getPostTrade` | `kraken.api.transparency.getPostTrade` | `read` | Returns a list of trades on the spot exchange. |
| `transparency.getPreTrade` | `kraken.api.transparency.getPreTrade` | `read` | Returns the price levels in the order book with aggregated order quantities at each price level. |

## Auth

Create a dedicated key pair in Kraken Pro under Settings → API. Use a separate connection for Futures.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/kraken

## License

Apache-2.0
