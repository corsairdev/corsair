# @corsair-dev/inflow

Run inventory in inFlow: products, stock, sales orders, purchase orders, manufacturing, customers and vendors.

## Install

```bash
pnpm add @corsair-dev/inflow
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `adjustmentReasons.create` | `inflow.api.adjustmentReasons.create` | `write` | Add an adjustment reason. |
| `adjustmentReasons.get` | `inflow.api.adjustmentReasons.get` | `read` | Read one adjustment reason. |
| `adjustmentReasons.list` | `inflow.api.adjustmentReasons.list` | `read` | List adjustment reasons. |
| `adjustmentReasons.update` | `inflow.api.adjustmentReasons.update` | `write` | Change a adjustment reason. Only the fields you send change. |
| `categories.create` | `inflow.api.categories.create` | `write` | Add a product category. |
| `categories.delete` | `inflow.api.categories.delete` | `destructive` | Delete a category. Its products move to the category above it. One with categories under it is refused. |
| `categories.get` | `inflow.api.categories.get` | `read` | Read one category. |
| `categories.list` | `inflow.api.categories.list` | `read` | List product categories. |
| `categories.update` | `inflow.api.categories.update` | `destructive` | Rename a category, move it under another one, or make it the default one of the company. Only the fields you send change. |
| `countSheets.create` | `inflow.api.countSheets.create` | `destructive` | Add a count sheet with counted quantities to a stock count. |
| `countSheets.delete` | `inflow.api.countSheets.delete` | `destructive` | Delete a count sheet with its counted quantities. |
| `countSheets.get` | `inflow.api.countSheets.get` | `read` | Read one count sheet. |
| `countSheets.update` | `inflow.api.countSheets.update` | `destructive` | Change a count sheet: counted quantities, remarks or whether it is completed, which changes stock levels. inFlow does not say whether a line without countedQuantity counts as 0, so fill in every line first. Only the fields you send change. Send all lines when you change them, with their IDs: inFlow does not say what happens to those you leave out. |
| `currencies.get` | `inflow.api.currencies.get` | `read` | Read one currency. |
| `currencies.list` | `inflow.api.currencies.list` | `read` | List currencies. |
| `customers.create` | `inflow.api.customers.create` | `write` | Add a customer. |
| `customers.get` | `inflow.api.customers.get` | `read` | Read one customer. |
| `customers.list` | `inflow.api.customers.list` | `read` | List customers. |
| `customers.update` | `inflow.api.customers.update` | `destructive` | Change any field of a customer, including discount, prices, payment terms, taxes and whether it is active. New orders use them. Only the fields you send change. |
| `customers.updateDetails` | `inflow.api.customers.updateDetails` | `write` | Change the name, contacts, addresses, remarks or custom fields of a customer. Only the fields you send change. Send all addresses when you change them. |
| `customFields.createDefinition` | `inflow.api.customFields.createDefinition` | `write` | Add a custom field. |
| `customFields.getPrintLabels` | `inflow.api.customFields.getPrintLabels` | `read` | Read which custom fields show on printed documents. |
| `customFields.listDefinitions` | `inflow.api.customFields.listDefinitions` | `read` | List the custom fields with their name, type and the record they belong to. |
| `customFields.listDropdownOptions` | `inflow.api.customFields.listDropdownOptions` | `read` | List the choices of the dropdown custom fields of a kind of record. |
| `customFields.replaceDropdownOptions` | `inflow.api.customFields.replaceDropdownOptions` | `destructive` | Set the choices of a dropdown custom field. The list you send replaces the old one. |
| `customFields.updateDefinition` | `inflow.api.customFields.updateDefinition` | `write` | Change a custom field. It has to be in customFields.listDefinitions. Only the fields you send change. |
| `customFields.updatePrintLabels` | `inflow.api.customFields.updatePrintLabels` | `write` | Set which custom fields show on printed documents. customFieldsId is your company ID. |
| `locations.create` | `inflow.api.locations.create` | `write` | Add a location. |
| `locations.get` | `inflow.api.locations.get` | `read` | Read one location. |
| `locations.list` | `inflow.api.locations.list` | `read` | List locations, such as warehouses and stores. |
| `locations.listProductSublocations` | `inflow.api.locations.listProductSublocations` | `read` | List where in a location a product is stored. |
| `locations.listSublocations` | `inflow.api.locations.listSublocations` | `read` | List the known sublocations of a location, such as shelves and bins. |
| `locations.update` | `inflow.api.locations.update` | `destructive` | Change a location, including whether it is active and the default one of the company. Only the fields you send change. |
| `lots.create` | `inflow.api.lots.create` | `write` | Add a lot to a product, with its expiry date. |
| `lots.find` | `inflow.api.lots.find` | `read` | Find a lot of a product by its number. Lots need a plan with lot numbers. |
| `lots.get` | `inflow.api.lots.get` | `read` | Read one lot. |
| `lots.update` | `inflow.api.lots.update` | `write` | Change a lot. Send its product and number each time. Only the fields you send change. |
| `manufacturingOrders.create` | `inflow.api.manufacturingOrders.create` | `destructive` | Place a manufacturing order. |
| `manufacturingOrders.get` | `inflow.api.manufacturingOrders.get` | `read` | Read one manufacturing order. |
| `manufacturingOrders.list` | `inflow.api.manufacturingOrders.list` | `read` | List manufacturing orders. |
| `manufacturingOrders.update` | `inflow.api.manufacturingOrders.update` | `destructive` | Change any field of a manufacturing order: materials, picking, finished products or its state. This moves stock. Only the fields you send change. Send all lines when you change them, with their IDs: inFlow does not say what happens to those you leave out. |
| `manufacturingOrders.updateDetails` | `inflow.api.manufacturingOrders.updateDetails` | `write` | Change the remarks, custom fields or the person assigned to a manufacturing order. Only the fields you send change. |
| `operationTypes.create` | `inflow.api.operationTypes.create` | `write` | Add an operation type. |
| `operationTypes.get` | `inflow.api.operationTypes.get` | `read` | Read one operation type. |
| `operationTypes.list` | `inflow.api.operationTypes.list` | `read` | List operation types. |
| `operationTypes.update` | `inflow.api.operationTypes.update` | `write` | Change a operation type. Only the fields you send change. |
| `paymentTerms.create` | `inflow.api.paymentTerms.create` | `write` | Add a set of payment terms. |
| `paymentTerms.get` | `inflow.api.paymentTerms.get` | `read` | Read one set of payment terms. |
| `paymentTerms.list` | `inflow.api.paymentTerms.list` | `read` | List payment terms. |
| `paymentTerms.update` | `inflow.api.paymentTerms.update` | `destructive` | Change a set of payment terms. New orders with these terms get the new due date. Only the fields you send change. |
| `pricingSchemes.create` | `inflow.api.pricingSchemes.create` | `write` | Add a pricing scheme. pricingSchemes.update sets its prices. |
| `pricingSchemes.get` | `inflow.api.pricingSchemes.get` | `read` | Read one pricing scheme. |
| `pricingSchemes.list` | `inflow.api.pricingSchemes.list` | `read` | List pricing schemes. |
| `pricingSchemes.update` | `inflow.api.pricingSchemes.update` | `destructive` | Change a pricing scheme. Orders with this scheme use the new settings, and isDefault makes it the scheme of the whole company. Only the fields you send change. |
| `productCostAdjustments.create` | `inflow.api.productCostAdjustments.create` | `destructive` | Change the inventory cost of a product. |
| `productCostAdjustments.get` | `inflow.api.productCostAdjustments.get` | `read` | Read one cost change. |
| `productCostAdjustments.list` | `inflow.api.productCostAdjustments.list` | `read` | List changes to the inventory cost of products. |
| `productCostAdjustments.update` | `inflow.api.productCostAdjustments.update` | `destructive` | Change a recorded cost change, which changes the inventory cost again. Only the fields you send change. |
| `productGroups.create` | `inflow.api.productGroups.create` | `write` | Add a product group. Put products in it with productGroups.update. |
| `productGroups.get` | `inflow.api.productGroups.get` | `read` | Read one product group. |
| `productGroups.list` | `inflow.api.productGroups.list` | `read` | List product groups, which hold the variants of a product. |
| `productGroups.listQuantities` | `inflow.api.productGroups.listQuantities` | `read` | Read the stock of each variant of a product group in a location. |
| `productGroups.update` | `inflow.api.productGroups.update` | `destructive` | Change a product group: its name, options and photos, the products in it and their prices, and whether it is active. Only the fields you send change. A list you send may replace the stored one, inFlow does not say, so send it whole. |
| `products.create` | `inflow.api.products.create` | `write` | Add a product. |
| `products.get` | `inflow.api.products.get` | `read` | Read one product. |
| `products.getSummary` | `inflow.api.products.getSummary` | `read` | Read how many of a product are on hand, available and on order, in one location or in all. |
| `products.list` | `inflow.api.products.list` | `read` | List products. Prices and stock come with include. |
| `products.listSummaries` | `inflow.api.products.listSummaries` | `read` | Read the stock of up to 100 products at once. |
| `products.update` | `inflow.api.products.update` | `destructive` | Change any field of a product, including its prices, units, bill of materials, lot tracking and whether it is active. Only the fields you send change. |
| `products.updateDetails` | `inflow.api.products.updateDetails` | `write` | Change the texts, category, sizes, barcodes or custom fields of a product. Only the fields you send change. |
| `purchaseOrders.approve` | `inflow.api.purchaseOrders.approve` | `destructive` | Approve a purchase order. |
| `purchaseOrders.cancel` | `inflow.api.purchaseOrders.cancel` | `destructive` | Cancel a purchase order. inFlow voids its payments and its stock movements. |
| `purchaseOrders.convertToOrder` | `inflow.api.purchaseOrders.convertToOrder` | `destructive` | Turn a quote into a purchase order. |
| `purchaseOrders.convertToQuote` | `inflow.api.purchaseOrders.convertToQuote` | `destructive` | Turn a purchase order back into a quote. |
| `purchaseOrders.create` | `inflow.api.purchaseOrders.create` | `destructive` | Place a purchase order. inFlow works out totals and taxes you leave out. |
| `purchaseOrders.createQuote` | `inflow.api.purchaseOrders.createQuote` | `write` | Add a quote for a vendor. It moves no stock until it is turned into an order. |
| `purchaseOrders.fulfill` | `inflow.api.purchaseOrders.fulfill` | `destructive` | Mark all lines of a purchase order as received, which adds them to stock. |
| `purchaseOrders.get` | `inflow.api.purchaseOrders.get` | `read` | Read one purchase order. |
| `purchaseOrders.list` | `inflow.api.purchaseOrders.list` | `read` | List purchase orders. |
| `purchaseOrders.markPaid` | `inflow.api.purchaseOrders.markPaid` | `destructive` | Mark a purchase order as paid. This records the payment, no money moves. If Xero is connected, inFlow sends it there as a bill. |
| `purchaseOrders.unfulfill` | `inflow.api.purchaseOrders.unfulfill` | `destructive` | Take the receipt of a purchase order back, which removes its products from stock. |
| `purchaseOrders.update` | `inflow.api.purchaseOrders.update` | `destructive` | Change any field of a purchase order: lines, prices, payments, receiving, returns or its state. Canceling voids its payments and stock movements. An invoiced or paid order can go to a connected QuickBooks Online or Xero. Only the fields you send change. Send all lines when you change them, with their IDs: inFlow does not say what happens to those you leave out. |
| `purchaseOrders.updateDetails` | `inflow.api.purchaseOrders.updateDetails` | `write` | Change the remarks, custom fields or the person assigned to a purchase order. Only the fields you send change. |
| `reports.generate` | `inflow.api.reports.generate` | `write` | Start a saved report as JSON, PDF or CSV. reports.getResult returns it once it is ready. |
| `reports.getResult` | `inflow.api.reports.getResult` | `read` | Read whether a report is ready, and its result. |
| `reports.list` | `inflow.api.reports.list` | `read` | List the reports that were saved in inFlow. |
| `salesOrders.cancel` | `inflow.api.salesOrders.cancel` | `destructive` | Cancel a sales order. inFlow voids its payments and its stock movements. |
| `salesOrders.confirm` | `inflow.api.salesOrders.confirm` | `destructive` | Confirm a sales order. |
| `salesOrders.convertToOrder` | `inflow.api.salesOrders.convertToOrder` | `destructive` | Turn a quote into a sales order. |
| `salesOrders.convertToQuote` | `inflow.api.salesOrders.convertToQuote` | `destructive` | Turn a sales order back into a quote. |
| `salesOrders.create` | `inflow.api.salesOrders.create` | `destructive` | Place a sales order. inFlow works out totals and taxes you leave out. |
| `salesOrders.createQuote` | `inflow.api.salesOrders.createQuote` | `write` | Add a quote for a customer. It moves no stock until it is turned into an order. |
| `salesOrders.fulfill` | `inflow.api.salesOrders.fulfill` | `destructive` | Mark a sales order as fulfilled, which takes its products out of stock. |
| `salesOrders.get` | `inflow.api.salesOrders.get` | `read` | Read one sales order. |
| `salesOrders.invoice` | `inflow.api.salesOrders.invoice` | `destructive` | Mark a sales order as invoiced. If QuickBooks Online or Xero is connected, inFlow passes it on there. |
| `salesOrders.list` | `inflow.api.salesOrders.list` | `read` | List sales orders. |
| `salesOrders.markPaid` | `inflow.api.salesOrders.markPaid` | `destructive` | Mark a sales order as paid. This records the payment, no money moves. If QuickBooks Online or Xero is connected, inFlow passes it on there. Marking an order paid that was paid there already makes a second payment. |
| `salesOrders.markUnpaid` | `inflow.api.salesOrders.markUnpaid` | `destructive` | Remove all payments of a sales order. No money goes back to the customer. If QuickBooks Online or Xero is connected, look at the payments there too. |
| `salesOrders.pack` | `inflow.api.salesOrders.pack` | `destructive` | Mark a sales order as packed. |
| `salesOrders.pick` | `inflow.api.salesOrders.pick` | `destructive` | Mark all products of a sales order as picked, which takes them out of stock. |
| `salesOrders.restock` | `inflow.api.salesOrders.restock` | `destructive` | Put the returned products of a sales order back into stock. |
| `salesOrders.ship` | `inflow.api.salesOrders.ship` | `destructive` | Mark a sales order as picked, packed and shipped. |
| `salesOrders.startPicking` | `inflow.api.salesOrders.startPicking` | `write` | Start picking a sales order. inFlow sets its stock aside and locks the order for editing. |
| `salesOrders.stopPicking` | `inflow.api.salesOrders.stopPicking` | `write` | Stop picking a sales order. inFlow releases the stock it had set aside. |
| `salesOrders.unfulfill` | `inflow.api.salesOrders.unfulfill` | `destructive` | Take the fulfillment of a sales order back, which returns its products to stock. |
| `salesOrders.uninvoice` | `inflow.api.salesOrders.uninvoice` | `destructive` | Take the invoice of a sales order back. If QuickBooks Online or Xero is connected, look at the invoice there too. |
| `salesOrders.update` | `inflow.api.salesOrders.update` | `destructive` | Change any field of a sales order: lines, prices, payments, picking, shipping, returns or its state. Canceling voids its payments and stock movements. An invoiced or paid order can go to a connected QuickBooks Online or Xero. Only the fields you send change. Send all lines when you change them, with their IDs: inFlow does not say what happens to those you leave out. |
| `salesOrders.updateDetails` | `inflow.api.salesOrders.updateDetails` | `write` | Change the remarks, custom fields or the person assigned to a sales order. Only the fields you send change. |
| `stockAdjustments.create` | `inflow.api.stockAdjustments.create` | `destructive` | Change stock levels by an adjustment, such as damaged or found goods. |
| `stockAdjustments.get` | `inflow.api.stockAdjustments.get` | `read` | Read one stock adjustment. |
| `stockAdjustments.list` | `inflow.api.stockAdjustments.list` | `read` | List stock adjustments. |
| `stockAdjustments.update` | `inflow.api.stockAdjustments.update` | `destructive` | Change a stock adjustment, or cancel it. Stock levels follow. Only the fields you send change. Send all lines when you change them, with their IDs: inFlow does not say what happens to those you leave out. |
| `stockCounts.create` | `inflow.api.stockCounts.create` | `write` | Plan a stock count. Stock stays as it is until the count is completed. |
| `stockCounts.get` | `inflow.api.stockCounts.get` | `read` | Read one stock count. |
| `stockCounts.list` | `inflow.api.stockCounts.list` | `read` | List stock counts. |
| `stockCounts.update` | `inflow.api.stockCounts.update` | `destructive` | Change a stock count. Completing it sets stock levels to what was counted. inFlow does not say whether a line without countedQuantity counts as 0, so fill in every line first. Only the fields you send change. |
| `stockroomUsers.create` | `inflow.api.stockroomUsers.create` | `destructive` | Add a person who can use the inFlow Stockroom app. |
| `stockroomUsers.get` | `inflow.api.stockroomUsers.get` | `read` | Read one person who can use the inFlow Stockroom app. |
| `stockroomUsers.list` | `inflow.api.stockroomUsers.list` | `read` | List the people who can use the inFlow Stockroom app. |
| `stockroomUsers.update` | `inflow.api.stockroomUsers.update` | `destructive` | Change a person who can use the inFlow Stockroom app. Only the fields you send change. |
| `stockTransfers.create` | `inflow.api.stockTransfers.create` | `destructive` | Move stock from one location to another. |
| `stockTransfers.get` | `inflow.api.stockTransfers.get` | `read` | Read one stock transfer. |
| `stockTransfers.list` | `inflow.api.stockTransfers.list` | `read` | List stock transfers between locations. |
| `stockTransfers.update` | `inflow.api.stockTransfers.update` | `destructive` | Change a stock transfer, mark it as sent or received, or cancel it. Stock levels follow. Only the fields you send change. Send all lines when you change them, with their IDs: inFlow does not say what happens to those you leave out. |
| `taxCodes.get` | `inflow.api.taxCodes.get` | `read` | Read one tax code. |
| `taxCodes.list` | `inflow.api.taxCodes.list` | `read` | List tax codes. |
| `taxingSchemes.create` | `inflow.api.taxingSchemes.create` | `write` | Add a taxing scheme. taxingSchemes.update sets its default tax code. |
| `taxingSchemes.get` | `inflow.api.taxingSchemes.get` | `read` | Read one taxing scheme. |
| `taxingSchemes.list` | `inflow.api.taxingSchemes.list` | `read` | List taxing schemes. |
| `taxingSchemes.update` | `inflow.api.taxingSchemes.update` | `destructive` | Change a taxing scheme. New orders use the new tax rates, and isDefault makes it the scheme of the whole company. Only the fields you send change. |
| `teamMembers.list` | `inflow.api.teamMembers.list` | `read` | List the people with access to inFlow, and what they may do. |
| `vendors.create` | `inflow.api.vendors.create` | `write` | Add a vendor. |
| `vendors.get` | `inflow.api.vendors.get` | `read` | Read one vendor. |
| `vendors.list` | `inflow.api.vendors.list` | `read` | List vendors. |
| `vendors.update` | `inflow.api.vendors.update` | `destructive` | Change any field of a vendor, including discount, prices, payment terms, taxes and whether it is active. New orders use them. Only the fields you send change. |
| `vendors.updateDetails` | `inflow.api.vendors.updateDetails` | `write` | Change the name, contacts, addresses, remarks or custom fields of a vendor. Only the fields you send change. Send all addresses when you change them. |
| `webhooks.create` | `inflow.api.webhooks.create` | `destructive` | Send changes in inFlow to an address of yours. The reply holds the signing secret, which is shown only this once. |
| `webhooks.delete` | `inflow.api.webhooks.delete` | `destructive` | Delete a webhook. |
| `webhooks.get` | `inflow.api.webhooks.get` | `read` | Read one webhook. |
| `webhooks.list` | `inflow.api.webhooks.list` | `read` | List the webhooks with their events and failures. |
| `webhooks.update` | `inflow.api.webhooks.update` | `destructive` | Change the address or the events of a webhook. Send both: replies show only the host of the address. |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/inflow

## License

Apache-2.0
