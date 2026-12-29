# @corsair-dev/loopreturns

Manage Loop returns, exchanges, labels, orders, inventory and warehouse processing.

## Install

```bash
pnpm add @corsair-dev/loopreturns
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `bulkOperations.createBulkOperation` | `loopreturns.api.bulkOperations.createBulkOperation` | `destructive` | Create Bulk Operation |
| `bulkOperations.getBulkOperation` | `loopreturns.api.bulkOperations.getBulkOperation` | `read` | Get Bulk Operation |
| `bulkOperations.listBulkOperationJobs` | `loopreturns.api.bulkOperations.listBulkOperationJobs` | `read` | List Bulk Operation Jobs |
| `bulkOperations.listBulkOperations` | `loopreturns.api.bulkOperations.listBulkOperations` | `read` | List Bulk Operations |
| `carts.createCart` | `loopreturns.api.carts.createCart` | `write` | Create Cart |
| `carts.deleteCart` | `loopreturns.api.carts.deleteCart` | `destructive` | Delete Cart |
| `carts.getCart` | `loopreturns.api.carts.getCart` | `read` | Get Cart |
| `carts.updateCart` | `loopreturns.api.carts.updateCart` | `write` | Update Cart |
| `checkoutPlus.analyzeCart` | `loopreturns.api.checkoutPlus.analyzeCart` | `read` | Analyze Cart |
| `collections.attachProductToCollection` | `loopreturns.api.collections.attachProductToCollection` | `write` | Add Product to Collection |
| `collections.attachProductToCollectionByExternalId` | `loopreturns.api.collections.attachProductToCollectionByExternalId` | `write` | Add Product to Collection by External ID |
| `collections.createCollection` | `loopreturns.api.collections.createCollection` | `write` | Create Collection |
| `collections.deleteCollection` | `loopreturns.api.collections.deleteCollection` | `destructive` | Delete Collection |
| `collections.deleteCollectionByExternalId` | `loopreturns.api.collections.deleteCollectionByExternalId` | `destructive` | Delete Collection by External ID |
| `collections.deleteProductFromCollection` | `loopreturns.api.collections.deleteProductFromCollection` | `destructive` | Delete Product from Collection |
| `collections.deleteProductFromCollectionByExternalId` | `loopreturns.api.collections.deleteProductFromCollectionByExternalId` | `destructive` | Delete Product from Collection by External ID |
| `collections.getCollection` | `loopreturns.api.collections.getCollection` | `read` | Get Collection |
| `collections.getCollectionByExternalId` | `loopreturns.api.collections.getCollectionByExternalId` | `read` | Get Collection by External ID |
| `collections.listCollections` | `loopreturns.api.collections.listCollections` | `read` | List Collections |
| `collections.patchCollection` | `loopreturns.api.collections.patchCollection` | `write` | Update Collection |
| `collections.updateCollection` | `loopreturns.api.collections.updateCollection` | `destructive` | Update Collection |
| `collections.upsertCollection` | `loopreturns.api.collections.upsertCollection` | `destructive` | Upsert Collection |
| `customers.createCustomer` | `loopreturns.api.customers.createCustomer` | `write` | Create Customer |
| `customers.deleteCustomer` | `loopreturns.api.customers.deleteCustomer` | `destructive` | Delete Customer |
| `customers.deleteCustomerByExternalId` | `loopreturns.api.customers.deleteCustomerByExternalId` | `destructive` | Delete Customer by External ID |
| `customers.getCustomer` | `loopreturns.api.customers.getCustomer` | `read` | Get Customer |
| `customers.getCustomerByExternalId` | `loopreturns.api.customers.getCustomerByExternalId` | `read` | Get Customer by External ID |
| `customers.listCustomers` | `loopreturns.api.customers.listCustomers` | `read` | List Customers |
| `customers.patchCustomer` | `loopreturns.api.customers.patchCustomer` | `write` | Update Customer |
| `customers.redactCustomer` | `loopreturns.api.customers.redactCustomer` | `destructive` | Redact Customer |
| `customers.updateCustomer` | `loopreturns.api.customers.updateCustomer` | `destructive` | Update Customer |
| `customers.upsertCustomer` | `loopreturns.api.customers.upsertCustomer` | `destructive` | Upsert Customer |
| `destinations.createDestination` | `loopreturns.api.destinations.createDestination` | `write` | Create Destination |
| `destinations.deleteDestination` | `loopreturns.api.destinations.deleteDestination` | `destructive` | Delete Destination |
| `destinations.getAllDestinations` | `loopreturns.api.destinations.getAllDestinations` | `read` | Get All Destinations |
| `destinations.getDestination` | `loopreturns.api.destinations.getDestination` | `read` | Get Destination Details |
| `destinations.updateDestination` | `loopreturns.api.destinations.updateDestination` | `destructive` | Update Destination |
| `dispositioning.assessDispositions` | `loopreturns.api.dispositioning.assessDispositions` | `destructive` | Assess Dispositions |
| `dispositioning.gradeItems` | `loopreturns.api.dispositioning.gradeItems` | `destructive` | Grade Items |
| `draftReturns.acceptReturnPolicy` | `loopreturns.api.draftReturns.acceptReturnPolicy` | `destructive` | Accept Return Policy |
| `draftReturns.addCartItem` | `loopreturns.api.draftReturns.addCartItem` | `destructive` | Add Cart Item |
| `draftReturns.addReturningItem` | `loopreturns.api.draftReturns.addReturningItem` | `destructive` | Add Returning Item |
| `draftReturns.addReturningItemExchangeItem` | `loopreturns.api.draftReturns.addReturningItemExchangeItem` | `destructive` | Add Returning Item Exchange Item |
| `draftReturns.addReturningItemUserInput` | `loopreturns.api.draftReturns.addReturningItemUserInput` | `destructive` | Add Returning Item User Input |
| `draftReturns.cancelDraftReturn` | `loopreturns.api.draftReturns.cancelDraftReturn` | `destructive` | Cancel Draft Return |
| `draftReturns.createPaymentIntent` | `loopreturns.api.draftReturns.createPaymentIntent` | `destructive` | Create Payment Intent |
| `draftReturns.deletePaymentIntent` | `loopreturns.api.draftReturns.deletePaymentIntent` | `destructive` | Remove Payment Intent |
| `draftReturns.finalizeItems` | `loopreturns.api.draftReturns.finalizeItems` | `destructive` | Finalize Items |
| `draftReturns.getDraftReturn` | `loopreturns.api.draftReturns.getDraftReturn` | `read` | Get Draft Return |
| `draftReturns.getDraftReturnOrderItems` | `loopreturns.api.draftReturns.getDraftReturnOrderItems` | `read` | List Order Line Items |
| `draftReturns.getDraftReturnTotals` | `loopreturns.api.draftReturns.getDraftReturnTotals` | `read` | Get Draft Return Totals |
| `draftReturns.initializeDraftReturn` | `loopreturns.api.draftReturns.initializeDraftReturn` | `destructive` | Initialize Draft Return |
| `draftReturns.listDraftReturns` | `loopreturns.api.draftReturns.listDraftReturns` | `read` | List Draft Returns |
| `draftReturns.removeCartItem` | `loopreturns.api.draftReturns.removeCartItem` | `destructive` | Remove Cart Item |
| `draftReturns.removeReturningItem` | `loopreturns.api.draftReturns.removeReturningItem` | `destructive` | Remove Returning Item |
| `draftReturns.selectReturnMethod` | `loopreturns.api.draftReturns.selectReturnMethod` | `destructive` | Select Return Method |
| `draftReturns.selectReturnMethodCarrier` | `loopreturns.api.draftReturns.selectReturnMethodCarrier` | `destructive` | Select Return Method Carrier |
| `draftReturns.setAddress` | `loopreturns.api.draftReturns.setAddress` | `destructive` | Set Address |
| `draftReturns.setCart` | `loopreturns.api.draftReturns.setCart` | `destructive` | Set Cart |
| `draftReturns.setCreditType` | `loopreturns.api.draftReturns.setCreditType` | `destructive` | Set Credit Type |
| `draftReturns.setCustomer` | `loopreturns.api.draftReturns.setCustomer` | `destructive` | Set Customer |
| `draftReturns.setLanguage` | `loopreturns.api.draftReturns.setLanguage` | `destructive` | Set Language |
| `draftReturns.setPresentmentCurrency` | `loopreturns.api.draftReturns.setPresentmentCurrency` | `destructive` | Set Presentment Currency |
| `draftReturns.setProcessingType` | `loopreturns.api.draftReturns.setProcessingType` | `destructive` | Set Processing Type |
| `draftReturns.setReturningItemReturnReason` | `loopreturns.api.draftReturns.setReturningItemReturnReason` | `destructive` | Set Returning Item Return Reason |
| `draftReturns.setReturningItemReturnType` | `loopreturns.api.draftReturns.setReturningItemReturnType` | `destructive` | Set Returning Item Return Type |
| `draftReturns.submitDraftReturn` | `loopreturns.api.draftReturns.submitDraftReturn` | `destructive` | Submit Draft Return |
| `draftReturns.unfinalizeItems` | `loopreturns.api.draftReturns.unfinalizeItems` | `destructive` | Unfinalize Items |
| `draftReturns.unsetCreditType` | `loopreturns.api.draftReturns.unsetCreditType` | `destructive` | Unset Credit Type |
| `fraudReports.createFraudReport` | `loopreturns.api.fraudReports.createFraudReport` | `destructive` | Create Fraud Report |
| `fraudReports.deleteFraudReport` | `loopreturns.api.fraudReports.deleteFraudReport` | `destructive` | Delete Fraud Report |
| `happyReturnsShipmentItems.getShipment` | `loopreturns.api.happyReturnsShipmentItems.getShipment` | `read` | Get Shipment Information |
| `happyReturnsShipmentItems.getShipmentItems` | `loopreturns.api.happyReturnsShipmentItems.getShipmentItems` | `read` | Get Shipment Items |
| `happyReturnsShipmentItems.getShipments` | `loopreturns.api.happyReturnsShipmentItems.getShipments` | `read` | Get Shipments |
| `inventories.deleteInventory` | `loopreturns.api.inventories.deleteInventory` | `destructive` | Delete Inventory |
| `inventories.deleteInventoryByExternalIds` | `loopreturns.api.inventories.deleteInventoryByExternalIds` | `destructive` | Delete Inventory by External IDs |
| `inventories.getInventory` | `loopreturns.api.inventories.getInventory` | `read` | Get Inventory |
| `inventories.getInventoryByExternalIds` | `loopreturns.api.inventories.getInventoryByExternalIds` | `read` | Get Inventory by External IDs |
| `inventories.listInventories` | `loopreturns.api.inventories.listInventories` | `read` | List Inventories |
| `inventories.upsertInventory` | `loopreturns.api.inventories.upsertInventory` | `destructive` | Upsert Inventory |
| `inventories.upsertInventoryByExternalIds` | `loopreturns.api.inventories.upsertInventoryByExternalIds` | `destructive` | Upsert Inventory by External IDs |
| `inventories.upsertInventoryViaPatch` | `loopreturns.api.inventories.upsertInventoryViaPatch` | `write` | Upsert Inventory |
| `inventories.upsertInventoryViaPost` | `loopreturns.api.inventories.upsertInventoryViaPost` | `write` | Upsert Inventory |
| `labels.createLabelRequestError` | `loopreturns.api.labels.createLabelRequestError` | `destructive` | Create Label Request Error |
| `labels.createLabelRequestLabel` | `loopreturns.api.labels.createLabelRequestLabel` | `destructive` | Create Label |
| `labels.generateLabel` | `loopreturns.api.labels.generateLabel` | `destructive` | Generate Label |
| `labels.getLabelRequest` | `loopreturns.api.labels.getLabelRequest` | `read` | Get Label Request |
| `labels.listLabelRequests` | `loopreturns.api.labels.listLabelRequests` | `read` | List Label Requests |
| `labels.regenerateLabel` | `loopreturns.api.labels.regenerateLabel` | `destructive` | Regenerate Label |
| `labels.updateLabelStatus` | `loopreturns.api.labels.updateLabelStatus` | `destructive` | Update Label Status |
| `listings.createAllowlistItem` | `loopreturns.api.listings.createAllowlistItem` | `write` | Create Allowlist Item |
| `listings.createBlocklistItem` | `loopreturns.api.listings.createBlocklistItem` | `write` | Create Blocklist Item |
| `listings.deleteAllowlistItem` | `loopreturns.api.listings.deleteAllowlistItem` | `destructive` | Delete Allowlist Item |
| `listings.deleteBlocklistItem` | `loopreturns.api.listings.deleteBlocklistItem` | `destructive` | Delete Blocklist Item |
| `listings.getAllowlistItem` | `loopreturns.api.listings.getAllowlistItem` | `read` | Get Allowlist Item |
| `listings.getBlocklistItem` | `loopreturns.api.listings.getBlocklistItem` | `read` | Get Blocklist Item |
| `listings.listAllowlistItems` | `loopreturns.api.listings.listAllowlistItems` | `read` | List Allowlist Items |
| `listings.listBlocklistItems` | `loopreturns.api.listings.listBlocklistItems` | `read` | List Blocklist Items |
| `locations.createLocation` | `loopreturns.api.locations.createLocation` | `write` | Create Location |
| `locations.deleteLocation` | `loopreturns.api.locations.deleteLocation` | `destructive` | Delete Location |
| `locations.deleteLocationByExternalId` | `loopreturns.api.locations.deleteLocationByExternalId` | `destructive` | Delete Location by External ID |
| `locations.getLocation` | `loopreturns.api.locations.getLocation` | `read` | Get Location |
| `locations.getLocationByExternalId` | `loopreturns.api.locations.getLocationByExternalId` | `read` | Get Location by External ID |
| `locations.listLocations` | `loopreturns.api.locations.listLocations` | `read` | List Locations |
| `locations.patchLocation` | `loopreturns.api.locations.patchLocation` | `write` | Update Location |
| `locations.updateLocation` | `loopreturns.api.locations.updateLocation` | `destructive` | Update Location |
| `locations.upsertLocation` | `loopreturns.api.locations.upsertLocation` | `destructive` | Upsert Location |
| `orders.createOrder` | `loopreturns.api.orders.createOrder` | `destructive` | Create Order |
| `orders.deleteOrder` | `loopreturns.api.orders.deleteOrder` | `destructive` | Delete Order |
| `orders.deleteOrderByExternalId` | `loopreturns.api.orders.deleteOrderByExternalId` | `destructive` | Delete Order by External ID |
| `orders.getOrder` | `loopreturns.api.orders.getOrder` | `read` | Get Order |
| `orders.getOrderByExternalId` | `loopreturns.api.orders.getOrderByExternalId` | `read` | Get Order by External ID |
| `orders.listOrders` | `loopreturns.api.orders.listOrders` | `read` | List Orders |
| `orders.lookupOrderReturnEligibilityByName` | `loopreturns.api.orders.lookupOrderReturnEligibilityByName` | `destructive` | Look Up Order Return Eligibility by Order Name |
| `orders.updateOrder` | `loopreturns.api.orders.updateOrder` | `destructive` | Update Order |
| `orders.upsertOrder` | `loopreturns.api.orders.upsertOrder` | `destructive` | Upsert Order |
| `outgoingWebhooks.createWebhook` | `loopreturns.api.outgoingWebhooks.createWebhook` | `destructive` | Create Webhook |
| `outgoingWebhooks.deleteWebhook` | `loopreturns.api.outgoingWebhooks.deleteWebhook` | `destructive` | Delete Webhook |
| `outgoingWebhooks.getSampleWebhook` | `loopreturns.api.outgoingWebhooks.getSampleWebhook` | `read` | Get Sample Webhook |
| `outgoingWebhooks.getWebhooks` | `loopreturns.api.outgoingWebhooks.getWebhooks` | `read` | Get Webhooks |
| `outgoingWebhooks.patchWebhook` | `loopreturns.api.outgoingWebhooks.patchWebhook` | `destructive` | Update Webhook |
| `outgoingWebhooks.updateWebhook` | `loopreturns.api.outgoingWebhooks.updateWebhook` | `destructive` | Update Webhook |
| `products.createProduct` | `loopreturns.api.products.createProduct` | `write` | Create Product |
| `products.createProductVariant` | `loopreturns.api.products.createProductVariant` | `write` | Create Product Variant |
| `products.deleteProduct` | `loopreturns.api.products.deleteProduct` | `destructive` | Delete Product |
| `products.deleteProductByExternalId` | `loopreturns.api.products.deleteProductByExternalId` | `destructive` | Delete Product by External ID |
| `products.deleteProductVariant` | `loopreturns.api.products.deleteProductVariant` | `destructive` | Delete Product Variant |
| `products.deleteProductVariantByExternalId` | `loopreturns.api.products.deleteProductVariantByExternalId` | `destructive` | Delete Product Variant by External ID |
| `products.getAllProductVariants` | `loopreturns.api.products.getAllProductVariants` | `read` | List Product Variants |
| `products.getProduct` | `loopreturns.api.products.getProduct` | `read` | Get Product |
| `products.getProductByExternalId` | `loopreturns.api.products.getProductByExternalId` | `read` | Get Product by External ID |
| `products.getProductVariantByExternalId` | `loopreturns.api.products.getProductVariantByExternalId` | `read` | Get Product Variant by External ID |
| `products.getProductVariantDetails` | `loopreturns.api.products.getProductVariantDetails` | `read` | Get Product Variant |
| `products.listProducts` | `loopreturns.api.products.listProducts` | `read` | List Products |
| `products.patchProduct` | `loopreturns.api.products.patchProduct` | `write` | Update Product |
| `products.replaceProductVariant` | `loopreturns.api.products.replaceProductVariant` | `destructive` | Replace Product Variant |
| `products.updateProduct` | `loopreturns.api.products.updateProduct` | `destructive` | Update Product |
| `products.updateProductVariants` | `loopreturns.api.products.updateProductVariants` | `write` | Update Product Variant |
| `products.upsertProduct` | `loopreturns.api.products.upsertProduct` | `destructive` | Upsert Product |
| `products.upsertProductVariant` | `loopreturns.api.products.upsertProductVariant` | `destructive` | Upsert Product Variant |
| `products.upsertProductVariantByProductExternalId` | `loopreturns.api.products.upsertProductVariantByProductExternalId` | `destructive` | Upsert Product Variant by Product External ID |
| `returns.cancelReturn` | `loopreturns.api.returns.cancelReturn` | `destructive` | Cancel Return |
| `returns.closeReturn` | `loopreturns.api.returns.closeReturn` | `destructive` | Close Return |
| `returns.createReturnDeepLink` | `loopreturns.api.returns.createReturnDeepLink` | `destructive` | Create Return Deep Link |
| `returns.createReturnDeepLinkWithQrCode` | `loopreturns.api.returns.createReturnDeepLinkWithQrCode` | `destructive` | Create Return Deep Link with QR Code |
| `returns.createReturnNote` | `loopreturns.api.returns.createReturnNote` | `destructive` | Create Return Note |
| `returns.flagReturn` | `loopreturns.api.returns.flagReturn` | `destructive` | Flag Return |
| `returns.getAdvancedShippingNotice` | `loopreturns.api.returns.getAdvancedShippingNotice` | `read` | Advanced Shipping Notice |
| `returns.getDetailedReturnsList` | `loopreturns.api.returns.getDetailedReturnsList` | `read` | Detailed Returns List |
| `returns.getReturnDetails` | `loopreturns.api.returns.getReturnDetails` | `read` | Get Return Details |
| `returns.getReturnNotes` | `loopreturns.api.returns.getReturnNotes` | `read` | Get Return Notes |
| `returns.processReturn` | `loopreturns.api.returns.processReturn` | `destructive` | Process Return |
| `returns.removeLineItems` | `loopreturns.api.returns.removeLineItems` | `destructive` | Remove Line Items |

## Auth

Authentication depends on how you configure the plugin factory. See the full reference for supported methods.

## Webhooks

Handles 1 webhook event. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/loopreturns

## License

Apache-2.0
