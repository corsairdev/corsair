# @corsair-dev/walmart

Manage a US Walmart Marketplace catalog, orders, inventory, prices, returns, notifications and reports.

## Install

```bash
pnpm add @corsair-dev/walmart
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `feeds.downloadFitmentErrors` | `walmart.api.feeds.downloadFitmentErrors` | `read` | Download a fitment feed’s processing error report as a file. |
| `feeds.get` | `walmart.api.feeds.get` | `read` | Check a bulk feed’s status and optionally retrieve submission results for its items. |
| `feeds.list` | `walmart.api.feeds.list` | `read` | List bulk feed submissions with status and time filters. |
| `feeds.submit` | `walmart.api.feeds.submit` | `destructive` | Submit a catalog, price or inventory feed file. The selected feed type determines which records the queued job changes. |
| `inventory.get` | `walmart.api.inventory.get` | `read` | Read inventory for one SKU and its specified or default ship node. |
| `inventory.getNodes` | `walmart.api.inventory.getNodes` | `read` | Retrieve inventory balances by ship node for the requested SKU. |
| `inventory.listNodes` | `walmart.api.inventory.listNodes` | `read` | List seller inventory balances across SKUs and ship nodes. |
| `inventory.listWfs` | `walmart.api.inventory.listWfs` | `read` | List stock data for items managed by Walmart Fulfillment Services. |
| `inventory.update` | `walmart.api.inventory.update` | `write` | Set available inventory for a SKU at the specified or default ship node. |
| `inventory.updateNodes` | `walmart.api.inventory.updateNodes` | `write` | Set inventory quantities for the specified SKU across selected ship nodes. |
| `items.countByStatus` | `walmart.api.items.countByStatus` | `read` | Count seller catalog records grouped or filtered by lifecycle and publishing status. |
| `items.get` | `walmart.api.items.get` | `read` | Get one Marketplace catalog item using a SKU or another supported product identifier. |
| `items.getSpec` | `walmart.api.items.getSpec` | `read` | Retrieve the item setup schema for a feed type, product types and schema version. |
| `items.getTaxonomy` | `walmart.api.items.getTaxonomy` | `read` | Read the catalog taxonomy and available product types for the selected feed definition. |
| `items.list` | `walmart.api.items.list` | `read` | List the seller catalog and filter items by SKU, GTIN, or listing status. |
| `items.retire` | `walmart.api.items.retire` | `destructive` | Retire a Marketplace item by SKU, removing the offer from sale. |
| `items.searchCatalog` | `walmart.api.items.searchCatalog` | `read` | Search the merchant catalog by keyword or structured catalog filters. |
| `items.searchWalmart` | `walmart.api.items.searchWalmart` | `read` | Look up matching items in the public Walmart catalog using supported search terms. |
| `orders.acknowledge` | `walmart.api.orders.acknowledge` | `write` | Acknowledge receipt of a released purchase order so it can be fulfilled. |
| `orders.cancelLines` | `walmart.api.orders.cancelLines` | `destructive` | Cancel selected order lines with cancellation reasons and quantities. |
| `orders.get` | `walmart.api.orders.get` | `read` | Get a purchase order and its line items using the Walmart purchase order ID. |
| `orders.list` | `walmart.api.orders.list` | `read` | List seller orders with date and status filters. Preserve the opaque nextCursor from the order-list metadata. |
| `orders.listReleased` | `walmart.api.orders.listReleased` | `read` | List new orders in Released status ready for seller fulfillment. |
| `orders.refundLines` | `walmart.api.orders.refundLines` | `destructive` | Issue refunds for selected order lines and charges. This moves money to the customer. |
| `orders.shipLines` | `walmart.api.orders.shipLines` | `destructive` | Mark selected order lines shipped and record the carrier and tracking details. |
| `prices.getInsights` | `walmart.api.prices.getInsights` | `read` | Retrieve Walmart pricing recommendations and seller offer insights using the supplied filters. |
| `prices.update` | `walmart.api.prices.update` | `destructive` | Replace the Marketplace price on the offer for the selected SKU. |
| `reports.download` | `walmart.api.reports.download` | `read` | Fetch the generated report bytes using the provider’s temporary download URL. |
| `reports.get` | `walmart.api.reports.get` | `read` | Check a report generation request using the provider-issued request ID. |
| `reports.list` | `walmart.api.reports.list` | `read` | List report requests for the selected report type and optional status and submission time filters. |
| `reports.request` | `walmart.api.reports.request` | `write` | Queue a report of the requested type and keep the returned request ID for polling. |
| `returns.issueRefund` | `walmart.api.returns.issueRefund` | `destructive` | Issue a refund against a return order and selected refund lines. This moves money to the customer. |
| `returns.list` | `walmart.api.returns.list` | `read` | List Marketplace returns, with optional order, status and time filters. |
| `subscriptions.delete` | `walmart.api.subscriptions.delete` | `destructive` | Delete an existing Marketplace event subscription and stop delivery. |
| `subscriptions.list` | `walmart.api.subscriptions.list` | `read` | List the seller’s notification subscriptions with delivery authentication details masked. |
| `subscriptions.listEventTypes` | `walmart.api.subscriptions.listEventTypes` | `read` | List notification event types and supported resource categories and versions. |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

Handles 3 webhook events. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/walmart

## License

Apache-2.0
