# @corsair-dev/printful

Connect to Printful through 107 operations and receive signed v2 webhooks.

## Install

```bash
pnpm add @corsair-dev/printful
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `approvalSheets.download` | `printful.api.approvalSheets.download` | `read` | Download approval sheet PDF. Printful GET /v2/approval-sheets/{confirm_hash}/download. |
| `approvalSheets.list` | `printful.api.approvalSheets.list` | `read` | Retrieve a list of approval sheets. Printful GET /v2/approval-sheets. |
| `catalog.getCategories` | `printful.api.catalog.getCategories` | `read` | Retrieve a list of catalog categories. Printful GET /v2/catalog-categories. |
| `catalog.getCategory` | `printful.api.catalog.getCategory` | `read` | Retrieve information about specific category. Printful GET /v2/catalog-categories/{id}. |
| `catalog.getProduct` | `printful.api.catalog.getProduct` | `read` | Retrieve a single catalog product. Printful GET /v2/catalog-products/{id}. |
| `catalog.getProductAvailability` | `printful.api.catalog.getProductAvailability` | `read` | Retrieve catalog product stock availability. Printful GET /v2/catalog-products/{id}/availability. |
| `catalog.getProductPrices` | `printful.api.catalog.getProductPrices` | `read` | Retrieve catalog product prices. Printful GET /v2/catalog-products/{id}/prices. |
| `catalog.getSizeGuide` | `printful.api.catalog.getSizeGuide` | `read` | Retrieve size guide for a catalog product. Printful GET /v2/catalog-products/{id}/sizes. |
| `catalog.getVariant` | `printful.api.catalog.getVariant` | `read` | Retrieve information about specific catalog variant. Printful GET /v2/catalog-variants/{id}. |
| `catalog.getVariantAvailability` | `printful.api.catalog.getVariantAvailability` | `read` | Retrieve catalog variant stock availability. Printful GET /v2/catalog-variants/{id}/availability. |
| `catalog.getVariantPrices` | `printful.api.catalog.getVariantPrices` | `read` | Retrieve pricing information for the catalog variant. Printful GET /v2/catalog-variants/{id}/prices. |
| `catalog.listMockupStyles` | `printful.api.catalog.listMockupStyles` | `read` | Retrieve catalog product mockup styles. Printful GET /v2/catalog-products/{id}/mockup-styles. |
| `catalog.listMockupTemplates` | `printful.api.catalog.listMockupTemplates` | `read` | Retrieve catalog product mockup templates. Printful GET /v2/catalog-products/{id}/mockup-templates. |
| `catalog.listProductCategories` | `printful.api.catalog.listProductCategories` | `read` | Retrieve a list of catalog product categories. Printful GET /v2/catalog-products/{id}/catalog-categories. |
| `catalog.listProductImages` | `printful.api.catalog.listProductImages` | `read` | Retrieve blank images for a catalog product. Printful GET /v2/catalog-products/{id}/images. |
| `catalog.listProducts` | `printful.api.catalog.listProducts` | `read` | Retrieve a list of catalog products. Printful GET /v2/catalog-products. |
| `catalog.listShippingCountries` | `printful.api.catalog.listShippingCountries` | `read` | Retrieve the shipping countries for a Product. Printful GET /v2/catalog-products/{id}/shipping-countries. |
| `catalog.listVariantImages` | `printful.api.catalog.listVariantImages` | `read` | Retrieve blank images for a catalog variant. Printful GET /v2/catalog-variants/{id}/images. |
| `catalog.listVariants` | `printful.api.catalog.listVariants` | `read` | Retrieve information about catalog product variants. Printful GET /v2/catalog-products/{id}/catalog-variants. |
| `countries.list` | `printful.api.countries.list` | `read` | Retrieve a list of countries. Printful GET /v2/countries. |
| `files.create` | `printful.api.files.create` | `write` | Add a new file. Printful POST /v2/files. |
| `files.get` | `printful.api.files.get` | `read` | Retrieve a single file from the file library. Printful GET /v2/files/{id}. |
| `legacyApprovalSheets.approveDesign` | `printful.api.legacyApprovalSheets.approveDesign` | `destructive` | Approve a design. Printful POST /approval-sheets. |
| `legacyApprovalSheets.list` | `printful.api.legacyApprovalSheets.list` | `read` | Retrieve a list of approval sheets. Printful GET /approval-sheets. |
| `legacyApprovalSheets.submitApprovalSheetBulkChanges` | `printful.api.legacyApprovalSheets.submitApprovalSheetBulkChanges` | `destructive` | Submit changes to an approval sheets in bulk. Printful POST /approval-sheets/bulk-changes. |
| `legacyApprovalSheets.submitApprovalSheetChanges` | `printful.api.legacyApprovalSheets.submitApprovalSheetChanges` | `destructive` | Submit changes to an approval sheet. Printful POST /approval-sheets/changes. |
| `legacyCatalog.getCategories` | `printful.api.legacyCatalog.getCategories` | `read` | Get Categories. Printful GET /categories. |
| `legacyCatalog.getCategory` | `printful.api.legacyCatalog.getCategory` | `read` | Get Category. Printful GET /categories/{id}. |
| `legacyCatalog.getProduct` | `printful.api.legacyCatalog.getProduct` | `read` | Get Product. Printful GET /products/{id}. |
| `legacyCatalog.getSizeGuide` | `printful.api.legacyCatalog.getSizeGuide` | `read` | Get Product Size Guide. Printful GET /products/{id}/sizes. |
| `legacyCatalog.getVariant` | `printful.api.legacyCatalog.getVariant` | `read` | Get Variant. Printful GET /products/variant/{id}. |
| `legacyCatalog.listProducts` | `printful.api.legacyCatalog.listProducts` | `read` | Get Products. Printful GET /products. |
| `legacyCountries.list` | `printful.api.legacyCountries.list` | `read` | Retrieve country list. Printful GET /countries. |
| `legacyFiles.create` | `printful.api.legacyFiles.create` | `write` | Add a new file. Printful POST /files. |
| `legacyFiles.get` | `printful.api.legacyFiles.get` | `read` | Get file. Printful GET /files/{id}. |
| `legacyFiles.threadColors` | `printful.api.legacyFiles.threadColors` | `read` | Return available thread colors from provided image URL. Printful POST /files/thread-colors. |
| `legacyMockups.createGeneratorTask` | `printful.api.legacyMockups.createGeneratorTask` | `destructive` | Create a mockup generation task. Printful POST /mockup-generator/create-task/{id}. |
| `legacyMockups.getPrintfiles` | `printful.api.legacyMockups.getPrintfiles` | `read` | Retrieve product variant printfiles. Printful GET /mockup-generator/printfiles/{id}. |
| `legacyMockups.getTask` | `printful.api.legacyMockups.getTask` | `read` | Mockup generation task result. Printful GET /mockup-generator/task. |
| `legacyMockups.getTemplates` | `printful.api.legacyMockups.getTemplates` | `read` | Layout templates. Printful GET /mockup-generator/templates/{id}. |
| `legacyOrders.cancel` | `printful.api.legacyOrders.cancel` | `destructive` | Cancel an order. Printful DELETE /orders/{id}. |
| `legacyOrders.confirm` | `printful.api.legacyOrders.confirm` | `destructive` | Confirm draft for fulfillment. Printful POST /orders/{id}/confirm. |
| `legacyOrders.create` | `printful.api.legacyOrders.create` | `destructive` | Create a new order. Printful POST /orders. |
| `legacyOrders.estimateCosts` | `printful.api.legacyOrders.estimateCosts` | `read` | Estimate order costs. Printful POST /orders/estimate-costs. |
| `legacyOrders.get` | `printful.api.legacyOrders.get` | `read` | Get order data. Printful GET /orders/{id}. |
| `legacyOrders.list` | `printful.api.legacyOrders.list` | `read` | Get list of orders. Printful GET /orders. |
| `legacyOrders.update` | `printful.api.legacyOrders.update` | `destructive` | Update order data. Printful PUT /orders/{id}. |
| `legacyScopes.list` | `printful.api.legacyScopes.list` | `read` | Get scopes for token. Printful GET /oauth/scopes. |
| `legacyShipping.calculateRates` | `printful.api.legacyShipping.calculateRates` | `read` | Calculate shipping rates. Printful POST /shipping/rates. |
| `legacyStores.changePackingSlip` | `printful.api.legacyStores.changePackingSlip` | `write` | Change packing slip. Printful POST /store/packing-slip. |
| `legacyStores.get` | `printful.api.legacyStores.get` | `read` | Get basic information about a store. Printful GET /stores/{id}. |
| `legacyStores.list` | `printful.api.legacyStores.list` | `read` | Get basic information about stores. Printful GET /stores. |
| `legacyWarehouseProducts.get` | `printful.api.legacyWarehouseProducts.get` | `read` | Get warehouse product data. Printful GET /warehouse/products/{id}. |
| `legacyWarehouseProducts.list` | `printful.api.legacyWarehouseProducts.list` | `read` | Get a list of your warehouse products. Printful GET /warehouse/products. |
| `legacyWebhooks.configure` | `printful.api.legacyWebhooks.configure` | `destructive` | Set up webhook configuration. Printful POST /webhooks. |
| `legacyWebhooks.disable` | `printful.api.legacyWebhooks.disable` | `destructive` | Disable webhook support. Printful DELETE /webhooks. |
| `legacyWebhooks.get` | `printful.api.legacyWebhooks.get` | `read` | Get webhook configuration. Printful GET /webhooks. |
| `mockups.createTasks` | `printful.api.mockups.createTasks` | `destructive` | Create Mockup Generator tasks. Printful POST /v2/mockup-tasks. |
| `mockups.listTasks` | `printful.api.mockups.listTasks` | `read` | Retrieve Mockup Generator tasks. Printful GET /v2/mockup-tasks. |
| `orders.cancel` | `printful.api.orders.cancel` | `destructive` | Delete an order. Printful DELETE /v2/orders/{order_id}. |
| `orders.confirm` | `printful.api.orders.confirm` | `destructive` | Confirm an order. Printful POST /v2/orders/{order_id}/confirmation. |
| `orders.create` | `printful.api.orders.create` | `write` | Create a new order. Printful POST /v2/orders. |
| `orders.createItem` | `printful.api.orders.createItem` | `write` | Create a new order item. Printful POST /v2/orders/{order_id}/order-items. |
| `orders.deleteItem` | `printful.api.orders.deleteItem` | `destructive` | Delete Order Item. Printful DELETE /v2/orders/{order_id}/order-items/{order_item_id}. |
| `orders.estimateCosts` | `printful.api.orders.estimateCosts` | `read` | Create a new order estimation task. Printful POST /v2/order-estimation-tasks. |
| `orders.get` | `printful.api.orders.get` | `read` | Retrieve a single order. Printful GET /v2/orders/{order_id}. |
| `orders.getEstimation` | `printful.api.orders.getEstimation` | `read` | Retrieve an order estimation task. Printful GET /v2/order-estimation-tasks. |
| `orders.getInvoice` | `printful.api.orders.getInvoice` | `read` | Retrieve an invoice. Printful GET /v2/orders/{order_id}/invoices. |
| `orders.getItem` | `printful.api.orders.getItem` | `read` | Retrieve a single order item. Printful GET /v2/orders/{order_id}/order-items/{order_item_id}. |
| `orders.list` | `printful.api.orders.list` | `read` | Retrieve a list of orders. Printful GET /v2/orders. |
| `orders.listItems` | `printful.api.orders.listItems` | `read` | Retrieve a list of order items. Printful GET /v2/orders/{order_id}/order-items. |
| `orders.listShipments` | `printful.api.orders.listShipments` | `read` | Retrieve a list of shipments. Printful GET /v2/orders/{order_id}/shipments. |
| `orders.update` | `printful.api.orders.update` | `write` | Update an order. Printful PATCH /v2/orders/{order_id}. |
| `orders.updateItem` | `printful.api.orders.updateItem` | `write` | Update an order item. Printful PATCH /v2/orders/{order_id}/order-items/{order_item_id}. |
| `products.create` | `printful.api.products.create` | `write` | Create a new Sync Product. Printful POST /store/products. |
| `products.createSyncVariant` | `printful.api.products.createSyncVariant` | `write` | Create a new Sync Variant. Printful POST /store/products/{id}/variants. |
| `products.delete` | `printful.api.products.delete` | `destructive` | Delete a Sync Product. Printful DELETE /store/products/{id}. |
| `products.deleteSyncVariant` | `printful.api.products.deleteSyncVariant` | `destructive` | Delete a Sync Variant. Printful DELETE /store/variants/{id}. |
| `products.get` | `printful.api.products.get` | `read` | Get a Sync Product. Printful GET /store/products/{id}. |
| `products.getSyncVariantById` | `printful.api.products.getSyncVariantById` | `read` | Get a Sync Variant. Printful GET /store/variants/{id}. |
| `products.list` | `printful.api.products.list` | `read` | Get Sync Products. Printful GET /store/products. |
| `products.update` | `printful.api.products.update` | `destructive` | Modify a Sync Product. Printful PUT /store/products/{id}. |
| `products.updateSyncVariant` | `printful.api.products.updateSyncVariant` | `write` | Modify a Sync Variant. Printful PUT /store/variants/{id}. |
| `productTemplates.delete` | `printful.api.productTemplates.delete` | `destructive` | Delete product template. Printful DELETE /product-templates/{id}. |
| `productTemplates.get` | `printful.api.productTemplates.get` | `read` | Get product template. Printful GET /product-templates/{id}. |
| `productTemplates.list` | `printful.api.productTemplates.list` | `read` | Get product template list. Printful GET /product-templates. |
| `reports.getStatistics` | `printful.api.reports.getStatistics` | `read` | Get statistics. Printful GET /reports/statistics. |
| `scopes.list` | `printful.api.scopes.list` | `read` | Retrieve OAuth scopes. Printful GET /v2/oauth-scopes. |
| `shipping.calculateRates` | `printful.api.shipping.calculateRates` | `read` | Calculate Shipping Rates. Printful POST /v2/shipping-rates. |
| `stores.get` | `printful.api.stores.get` | `read` | Retrieve a single store. Printful GET /v2/stores/{store_id}. |
| `stores.getReports` | `printful.api.stores.getReports` | `read` | Retrieve statistics for a single store. Printful GET /v2/stores/{store_id}/statistics. |
| `stores.list` | `printful.api.stores.list` | `read` | Retrieves a list of stores. Printful GET /v2/stores. |
| `syncProducts.delete` | `printful.api.syncProducts.delete` | `destructive` | Delete a Sync Product. Printful DELETE /sync/products/{id}. |
| `syncProducts.deleteStoreSyncVariant` | `printful.api.syncProducts.deleteStoreSyncVariant` | `destructive` | Delete a Sync Variant. Printful DELETE /sync/variant/{id}. |
| `syncProducts.get` | `printful.api.syncProducts.get` | `read` | Get a Sync Product. Printful GET /sync/products/{id}. |
| `syncProducts.getStoreSyncVariantById` | `printful.api.syncProducts.getStoreSyncVariantById` | `read` | Get a Sync Variant. Printful GET /sync/variant/{id}. |
| `syncProducts.list` | `printful.api.syncProducts.list` | `read` | Get list of Sync Products. Printful GET /sync/products. |
| `syncProducts.updateStoreSyncVariant` | `printful.api.syncProducts.updateStoreSyncVariant` | `write` | Modify a Sync Variant. Printful PUT /sync/variant/{id}. |
| `tax.getTaxCountries` | `printful.api.tax.getTaxCountries` | `read` | Get a list of countries for tax calculation. Printful GET /tax/countries. |
| `warehouseProducts.get` | `printful.api.warehouseProducts.get` | `read` | Retrieve a single warehouse product. Printful GET /v2/warehouse-products/{warehouse_product_id}. |
| `warehouseProducts.list` | `printful.api.warehouseProducts.list` | `read` | Retrieve a list of warehouse products. Printful GET /v2/warehouse-products. |
| `webhooks.configure` | `printful.api.webhooks.configure` | `destructive` | Set up webhook configuration. Printful POST /v2/webhooks. |
| `webhooks.configureEvent` | `printful.api.webhooks.configureEvent` | `write` | Set up event configuration. Printful POST /v2/webhooks/{eventType}. |
| `webhooks.disable` | `printful.api.webhooks.disable` | `destructive` | Disable webhook support. Printful DELETE /v2/webhooks. |
| `webhooks.disableEvent` | `printful.api.webhooks.disableEvent` | `destructive` | Disable support for event. Printful DELETE /v2/webhooks/{eventType}. |
| `webhooks.get` | `printful.api.webhooks.get` | `read` | Get webhook configuration. Printful GET /v2/webhooks. |
| `webhooks.getEvent` | `printful.api.webhooks.getEvent` | `read` | Get event configuration. Printful GET /v2/webhooks/{eventType}. |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

Handles 20 webhook events. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/printful

## License

Apache-2.0
