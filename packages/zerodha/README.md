# @corsair-dev/zerodha

Read holdings, positions, funds, orders and market data from Zerodha Kite, place orders that the account owner approves on Kite, and set GTT triggers and price alerts.

## Install

```bash
pnpm add @corsair-dev/zerodha
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `account.margins` | `zerodha.api.account.margins` | `read` | Cash and margin that can be used for trading, for shares and for commodities. |
| `account.profile` | `zerodha.api.account.profile` | `read` | Who is signed in: name, email, client ID, and the exchanges and products the account may use. |
| `account.session` | `zerodha.api.account.session` | `read` | Whether the Kite sign-in still works, and when it ends. It lasts 7 days at most. |
| `alerts.create` | `zerodha.api.alerts.create` | `write` | Create an alert that notifies the owner when a price or another value is reached. It places no order. |
| `alerts.createWithOrders` | `zerodha.api.alerts.createWithOrders` | `destructive` | Create an alert that places up to 20 orders when its condition is met. Kite does not ask the owner again before it sends an order. Refused when the condition is already true just before Kite saves it, or cannot be checked. |
| `alerts.delete` | `zerodha.api.alerts.delete` | `destructive` | Delete alerts for good. Orders that they would have placed are no longer placed. |
| `alerts.get` | `zerodha.api.alerts.get` | `read` | One alert, and when it was triggered if asked for. |
| `alerts.list` | `zerodha.api.alerts.list` | `read` | Price alerts, also the ones that place orders (ato). |
| `alerts.modify` | `zerodha.api.alerts.modify` | `write` | Replace the condition of an alert that places no orders. Send all of it. A disabled alert may be on again afterwards. |
| `alerts.modifyWithOrders` | `zerodha.api.alerts.modifyWithOrders` | `destructive` | Replace the condition and all orders of an alert. An alert without orders gets them. Kite does not ask the owner again before it sends an order. A disabled alert may be on again afterwards. Refused when the condition is already true just before Kite saves it, or cannot be checked. |
| `gtt.delete` | `zerodha.api.gtt.delete` | `destructive` | Delete a GTT trigger, such as a stop-loss. The position is then no longer protected by it. |
| `gtt.list` | `zerodha.api.gtt.list` | `read` | GTT triggers: orders that Kite sends when a price is reached, within a year. |
| `gtt.modify` | `zerodha.api.gtt.modify` | `destructive` | Replace a single GTT trigger with the values given here. Kite does not ask the owner again before it sends an order. |
| `gtt.modifyTwoLeg` | `zerodha.api.gtt.modifyTwoLeg` | `destructive` | Replace a two-leg GTT trigger with the values given here. Kite does not ask the owner again before it sends an order. |
| `gtt.place` | `zerodha.api.gtt.place` | `destructive` | Have Kite send one limit order when the price reaches a trigger, on any day within a year. Kite does not ask the owner again before it sends an order. |
| `gtt.placeTwoLeg` | `zerodha.api.gtt.placeTwoLeg` | `destructive` | Have Kite send one of two limit orders, a target above the price or a stop-loss below it, whichever is reached first. Kite does not ask the owner again before it sends an order. |
| `market.historical` | `zerodha.api.market.historical` | `read` | Past candles from one minute to one day, for one instrument_token. |
| `market.lastPrice` | `zerodha.api.market.lastPrice` | `read` | Only the last traded price, for up to 500 instruments. |
| `market.ohlc` | `zerodha.api.market.ohlc` | `read` | Last price with today's open, high, low and the previous close, for up to 500 instruments. |
| `market.optionChain` | `zerodha.api.market.optionChain` | `read` | All strikes of an option chain for one expiry, with the call and put at each. Prices come from market.quote. |
| `market.quote` | `zerodha.api.market.quote` | `read` | Live price, volume, day range, circuit limits, open interest and the five best bids and offers, for up to 500 instruments. |
| `market.search` | `zerodha.api.market.search` | `read` | Find shares, indices, futures and options by symbol, name or ISIN. Gives the instrument_token and lot_size that other operations need. |
| `orders.allTrades` | `zerodha.api.orders.allTrades` | `read` | All of today's trades. |
| `orders.approvalStatus` | `zerodha.api.orders.approvalStatus` | `read` | What became of an order that waited for approval on Kite: still waiting, declined, expired, or sent, with its order ID. Look once after the owner says they are done, not in a loop. |
| `orders.cancel` | `zerodha.api.orders.cancel` | `destructive` | Cancel an open order. What is filled already stays. Nothing is sent by this call: it returns approval_url, and the owner approves on Kite within 5 minutes, unless they told Kite to stop asking this connection. |
| `orders.history` | `zerodha.api.orders.history` | `read` | Each step one order went through, the newest last, with the reason if it was rejected. |
| `orders.list` | `zerodha.api.orders.list` | `read` | Today's orders, also the rejected and cancelled ones. |
| `orders.modify` | `zerodha.api.orders.modify` | `destructive` | Change the price, quantity or type of an open order. Nothing is sent by this call: it returns approval_url, and the owner approves on Kite within 5 minutes, unless they told Kite to stop asking this connection. Kite may refuse a change to MARKET or SL-M, since its server takes no market protection here: cancel and place a new order then. |
| `orders.permissions` | `zerodha.api.orders.permissions` | `read` | Whether the owner let this connection trade without asking on Kite each time, and the page where they can take that back. |
| `orders.place` | `zerodha.api.orders.place` | `destructive` | Buy or sell on the exchange with real money. Nothing is sent by this call: it returns approval_url, and the owner approves on Kite within 5 minutes, unless they told Kite to stop asking this connection. |
| `orders.trades` | `zerodha.api.orders.trades` | `read` | The trades that filled one order. |
| `portfolio.holdings` | `zerodha.api.portfolio.holdings` | `read` | Shares and ETFs in the demat account, with average price, current price and profit or loss. The owned quantity is quantity + t1_quantity + collateral_quantity. |
| `portfolio.holdingsSummary` | `zerodha.api.portfolio.holdingsSummary` | `read` | Totals of the holdings: amount invested, value now, profit or loss in all and today. |
| `portfolio.mutualFunds` | `zerodha.api.portfolio.mutualFunds` | `read` | Mutual fund units held on Coin by Zerodha. |
| `portfolio.positions` | `zerodha.api.portfolio.positions` | `read` | Open intraday, futures and options positions. Each can appear twice: view "net" is what is open now, "day" is what was traded today. |

## Auth

Auth: OAuth 2.0, Managed OAuth (default OAuth 2.0). Set `authType` on the plugin factory to pick one.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/zerodha

## License

Apache-2.0
