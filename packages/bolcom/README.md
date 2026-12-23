# @corsair-dev/bolcom

Manage bol offers, stock, orders, shipments, returns, replenishments and invoices, and follow asynchronous requests and signed notifications.

## Install

```bash
pnpm add @corsair-dev/bolcom
```

## Connect a seller

In bol API settings, add a technical contact and create credentials for this integration. Enter the client ID as `clientId` and the secret as `key`. The connection check reads one offer. Only listed intermediaries can sign sellers in through their registered OAuth app. The `offline_access` scope permits token renewal. Resource permissions still apply.

List orders and get the order details to find the order item IDs. For a shipping label, compare delivery options before choosing a paid offer. Check the returned `processStatusId` with `processes.get` before retrying a label, shipment, return or cancellation. For offers, pass `page.nextCursor` as `cursor`. Other paged lists accept a page number.

For direct webhooks, store `webhook_signature` as a JSON string with the current seller's `retailerId` and the `signatureKeys` array from `subscriptions.getKeys`. Refresh the keys when bol rotates them. Deduplicate notifications by seller, resource, resource ID, event type and timestamp.

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `commissions.get` | `bolcom.api.commissions.get` | `read` | Get all commissions and reductions by EAN per single EAN. |
| `commissions.getBulk` | `bolcom.api.commissions.getBulk` | `read` | Get all commissions and reductions by EAN in bulk. |
| `commissions.getRates` | `bolcom.api.commissions.getRates` | `read` | Get a list of commissions by EAN. |
| `content.getProduct` | `bolcom.api.content.getProduct` | `read` | Get catalog product details by EAN. |
| `content.getRecommendations` | `bolcom.api.content.getRecommendations` | `read` | Get chunk recommendations. |
| `content.getReport` | `bolcom.api.content.getReport` | `read` | Get an upload report by upload id. |
| `content.submit` | `bolcom.api.content.submit` | `write` | Submit product text and assets for processing in the shared catalog. Accepted for processing. Check processes.get with processStatusId before retrying. |
| `deliveryPromise.listProfiles` | `bolcom.api.deliveryPromise.listProfiles` | `read` | Get delivery promise profiles. |
| `insights.getOffer` | `bolcom.api.insights.getOffer` | `read` | Get offer insights. |
| `insights.getPerformance` | `bolcom.api.insights.getPerformance` | `read` | Get performance indicators. |
| `insights.getProductRanks` | `bolcom.api.insights.getProductRanks` | `read` | Get product ranks. |
| `insights.getSalesForecast` | `bolcom.api.insights.getSalesForecast` | `read` | Get sales forecast. |
| `insights.getSearchTerms` | `bolcom.api.insights.getSearchTerms` | `read` | Get search terms. |
| `inventory.list` | `bolcom.api.inventory.list` | `read` | Get LVB/FBB inventory. |
| `invoices.get` | `bolcom.api.invoices.get` | `read` | Get an invoice by invoice id. |
| `invoices.getPdf` | `bolcom.api.invoices.getPdf` | `read` | Download the invoice as PDF. |
| `invoices.getSpecification` | `bolcom.api.invoices.getSpecification` | `read` | Get an invoice specification by invoice id. |
| `invoices.getSpreadsheet` | `bolcom.api.invoices.getSpreadsheet` | `read` | Download the invoice specification as an Excel workbook. |
| `invoices.list` | `bolcom.api.invoices.list` | `read` | Get all invoices. |
| `invoices.listRequests` | `bolcom.api.invoices.listRequests` | `read` | Get a list of invoice requests. |
| `invoices.upload` | `bolcom.api.invoices.upload` | `destructive` | Send a PDF invoice for a shipment to bol. Accepted for processing. Check processes.get with processStatusId before retrying. |
| `offers.create` | `bolcom.api.offers.create` | `destructive` | Publish a new offer with pricing, fulfilment and stock. |
| `offers.delete` | `bolcom.api.offers.delete` | `destructive` | Delete offer by id. |
| `offers.editText` | `bolcom.api.offers.editText` | `write` | Edit only the reference or fallback title of an offer. |
| `offers.get` | `bolcom.api.offers.get` | `read` | Get an offer by offer id. |
| `offers.getSaleRestrictions` | `bolcom.api.offers.getSaleRestrictions` | `read` | Get not for sale reasons for an offer by offer id. |
| `offers.list` | `bolcom.api.offers.list` | `read` | Get offers. |
| `offers.update` | `bolcom.api.offers.update` | `destructive` | Change live price, stock, availability, economic operator or fulfilment. Use editText for just the title or reference. |
| `operators.create` | `bolcom.api.operators.create` | `write` | Create a new economic operator. |
| `operators.delete` | `bolcom.api.operators.delete` | `destructive` | Delete a specific economic operator associated with a retailer. |
| `operators.get` | `bolcom.api.operators.get` | `read` | Retrieve a specific economic operator associated with a retailer. |
| `operators.list` | `bolcom.api.operators.list` | `read` | Retrieve economic operators based on partial match search on a name. |
| `operators.replace` | `bolcom.api.operators.replace` | `destructive` | Replace the operator record. Include all address and contact fields you want to retain. |
| `orders.cancelItems` | `bolcom.api.orders.cancelItems` | `destructive` | Cancel order items or confirm a customer cancellation request. Accepted for processing. Check processes.get with processStatusId before retrying. |
| `orders.get` | `bolcom.api.orders.get` | `read` | Get an order by order id. |
| `orders.list` | `bolcom.api.orders.list` | `read` | Get a list of orders. |
| `processes.get` | `bolcom.api.processes.get` | `read` | Get the status of an asynchronous process by process status id. |
| `processes.getBulk` | `bolcom.api.processes.getBulk` | `read` | Get the status of multiple asynchronous processes by an array of process status ids for a retailer. |
| `processes.list` | `bolcom.api.processes.list` | `read` | Get the status of an asynchronous process by entity id and event type for a retailer. |
| `products.exportWhiteSpots` | `bolcom.api.products.exportWhiteSpots` | `read` | Download the CSV of assortment opportunities. |
| `products.getAssets` | `bolcom.api.products.getAssets` | `read` | Get product assets. |
| `products.getIdentifiers` | `bolcom.api.products.getIdentifiers` | `read` | Get product ids by EAN. |
| `products.getPlacement` | `bolcom.api.products.getPlacement` | `read` | Get product placement. |
| `products.getPriceBoundaries` | `bolcom.api.products.getPriceBoundaries` | `read` | Get price star boundaries by EAN. |
| `products.getRatings` | `bolcom.api.products.getRatings` | `read` | Get product ratings. |
| `products.listCategories` | `bolcom.api.products.listCategories` | `read` | Get product categories. |
| `products.listFilters` | `bolcom.api.products.listFilters` | `read` | Get product list filters. |
| `products.listOffers` | `bolcom.api.products.listOffers` | `read` | Get a list of competing offers by EAN. |
| `products.search` | `bolcom.api.products.search` | `read` | Find products by category, search term and filters. |
| `promotions.get` | `bolcom.api.promotions.get` | `read` | Get a promotion by promotion id. |
| `promotions.list` | `bolcom.api.promotions.list` | `read` | Get a list of promotions. |
| `promotions.listProducts` | `bolcom.api.promotions.listProducts` | `read` | Get a list of products. |
| `replenishments.create` | `bolcom.api.replenishments.create` | `destructive` | Book a replenishment. Pickup and labelling by bol can incur fees. Accepted for processing. Check processes.get with processStatusId before retrying. |
| `replenishments.get` | `bolcom.api.replenishments.get` | `read` | Get a replenishment by replenishment id. |
| `replenishments.getCarrierLabels` | `bolcom.api.replenishments.getCarrierLabels` | `read` | Get load carrier labels. |
| `replenishments.getDestinations` | `bolcom.api.replenishments.getDestinations` | `read` | Get product destinations by product destinations id. |
| `replenishments.getPickList` | `bolcom.api.replenishments.getPickList` | `read` | Get pick list. |
| `replenishments.getProductLabels` | `bolcom.api.replenishments.getProductLabels` | `read` | Download printable product labels as a PDF. |
| `replenishments.list` | `bolcom.api.replenishments.list` | `read` | Get replenishments. |
| `replenishments.listDeliveryDates` | `bolcom.api.replenishments.listDeliveryDates` | `read` | Get delivery dates. |
| `replenishments.listPickupSlots` | `bolcom.api.replenishments.listPickupSlots` | `read` | Find available pickup times for a given address and load. |
| `replenishments.requestDestinations` | `bolcom.api.replenishments.requestDestinations` | `destructive` | Request product destinations. Accepted for processing. Check processes.get with processStatusId before retrying. |
| `replenishments.update` | `bolcom.api.replenishments.update` | `destructive` | Update or cancel an inbound replenishment, replacing any supplied carrier list. Accepted for processing. Check processes.get with processStatusId before retrying. |
| `retailers.get` | `bolcom.api.retailers.get` | `read` | Retrieves the retailer information for a retailer. |
| `retailers.getPerformance` | `bolcom.api.retailers.getPerformance` | `read` | Retrieves the current performance status for authenticated retailer. |
| `retailers.getRatings` | `bolcom.api.retailers.getRatings` | `read` | Retrieves the rating of a retailer. |
| `retailers.getScores` | `bolcom.api.retailers.getScores` | `read` | Retrieves the KPI scores of the current retailer for a given week. |
| `returns.create` | `bolcom.api.returns.create` | `destructive` | Create and immediately handle a return, which can refund the customer. Accepted for processing. Check processes.get with processStatusId before retrying. |
| `returns.get` | `bolcom.api.returns.get` | `read` | Get a return by return id. |
| `returns.handle` | `bolcom.api.returns.handle` | `destructive` | Set or revise a return outcome, which can refund the customer. Accepted for processing. Check processes.get with processStatusId before retrying. |
| `returns.list` | `bolcom.api.returns.list` | `read` | Get returns. |
| `shipments.addTracking` | `bolcom.api.shipments.addTracking` | `destructive` | Add tracking visible to the buyer using the transport ID from shipments.get. Accepted for processing. Check processes.get with processStatusId before retrying. |
| `shipments.create` | `bolcom.api.shipments.create` | `destructive` | Ship the selected items and notify the customer. Omitting quantity ships the entire open quantity. Accepted for processing. Check processes.get with processStatusId before retrying. |
| `shipments.get` | `bolcom.api.shipments.get` | `read` | Get a shipment by shipment id. |
| `shipments.list` | `bolcom.api.shipments.list` | `read` | Get shipment list. |
| `shippingLabels.create` | `bolcom.api.shippingLabels.create` | `destructive` | Buy a shipping label with an offer from getDeliveryOptions. Accepted for processing. Check processes.get with processStatusId before retrying. |
| `shippingLabels.get` | `bolcom.api.shippingLabels.get` | `read` | Get a shipping label. |
| `shippingLabels.getDeliveryOptions` | `bolcom.api.shippingLabels.getDeliveryOptions` | `read` | Get delivery options. |
| `subscriptions.cleanup` | `bolcom.api.subscriptions.cleanup` | `destructive` | Remove subscriptions using their one-time removal tokens without sending account credentials. |
| `subscriptions.create` | `bolcom.api.subscriptions.create` | `destructive` | Send future notifications to this destination. Save the one-time removal token securely. |
| `subscriptions.delete` | `bolcom.api.subscriptions.delete` | `destructive` | Remove a Specific Event Notification Subscription. |
| `subscriptions.get` | `bolcom.api.subscriptions.get` | `read` | Fetch Details of a Specific Event Notification Subscription. |
| `subscriptions.getKeys` | `bolcom.api.subscriptions.getKeys` | `read` | Get the current RSA public keys for validating notifications. |
| `subscriptions.list` | `bolcom.api.subscriptions.list` | `read` | Retrieve All Retailer Event Notification Subscriptions. |
| `subscriptions.sendTest` | `bolcom.api.subscriptions.sendTest` | `destructive` | Send a test event to the subscription destination. |
| `subscriptions.update` | `bolcom.api.subscriptions.update` | `destructive` | Update an Existing Event Notification Subscription. |

## Auth

Create dedicated client credentials in your bol seller account under API settings.

## Webhooks

Handles 7 webhook events. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/bolcom

## License

Apache-2.0
