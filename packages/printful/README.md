# @corsair-dev/printful

Connect to Printful through 107 operations and receive signed v2 webhooks.

## Install

```bash
pnpm add @corsair-dev/printful
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `approvalSheets.approveDesign` | `printful.api.approvalSheets.approveDesign` | `destructive` | Approve a design. Printful POST /approval-sheets. |
| `approvalSheets.list` | `printful.api.approvalSheets.list` | `read` | Retrieve a list of approval sheets. Printful GET /approval-sheets. |
| `approvalSheets.submitApprovalSheetBulkChanges` | `printful.api.approvalSheets.submitApprovalSheetBulkChanges` | `destructive` | Submit changes to an approval sheets in bulk. Printful POST /approval-sheets/bulk-changes. |
| `approvalSheets.submitApprovalSheetChanges` | `printful.api.approvalSheets.submitApprovalSheetChanges` | `destructive` | Submit changes to an approval sheet. Printful POST /approval-sheets/changes. |
| `approvalSheetsV2.downloadApprovalSheet` | `printful.api.approvalSheetsV2.downloadApprovalSheet` | `read` | Download approval sheet PDF. Printful GET /v2/approval-sheets/{confirm_hash}/download. |
| `approvalSheetsV2.list` | `printful.api.approvalSheetsV2.list` | `read` | Retrieve a list of approval sheets. Printful GET /v2/approval-sheets. |
| `catalog.getCategories` | `printful.api.catalog.getCategories` | `read` | Get Categories. Printful GET /categories. |
| `catalog.getCategoryById` | `printful.api.catalog.getCategoryById` | `read` | Get Category. Printful GET /categories/{id}. |
| `catalog.getProduct` | `printful.api.catalog.getProduct` | `read` | Get Product. Printful GET /products/{id}. |
| `catalog.getProductSizeGuideById` | `printful.api.catalog.getProductSizeGuideById` | `read` | Get Product Size Guide. Printful GET /products/{id}/sizes. |
| `catalog.getVariant` | `printful.api.catalog.getVariant` | `read` | Get Variant. Printful GET /products/variant/{id}. |
| `catalog.listProducts` | `printful.api.catalog.listProducts` | `read` | Get Products. Printful GET /products. |
| `catalogV2.getCategories` | `printful.api.catalogV2.getCategories` | `read` | Retrieve a list of catalog categories. Printful GET /v2/catalog-categories. |
| `catalogV2.getCategoriesByProductId` | `printful.api.catalogV2.getCategoriesByProductId` | `read` | Retrieve a list of catalog product categories. Printful GET /v2/catalog-products/{id}/catalog-categories. |
| `catalogV2.getCategoryById` | `printful.api.catalogV2.getCategoryById` | `read` | Retrieve information about specific category. Printful GET /v2/catalog-categories/{id}. |
| `catalogV2.getMockupTemplatesByProductId` | `printful.api.catalogV2.getMockupTemplatesByProductId` | `read` | Retrieve catalog product mockup templates. Printful GET /v2/catalog-products/{id}/mockup-templates. |
| `catalogV2.getProduct` | `printful.api.catalogV2.getProduct` | `read` | Retrieve a single catalog product. Printful GET /v2/catalog-products/{id}. |
| `catalogV2.getProductImagesById` | `printful.api.catalogV2.getProductImagesById` | `read` | Retrieve blank images for a catalog product. Printful GET /v2/catalog-products/{id}/images. |
| `catalogV2.getProductPricesById` | `printful.api.catalogV2.getProductPricesById` | `read` | Retrieve catalog product prices. Printful GET /v2/catalog-products/{id}/prices. |
| `catalogV2.getProductShippingCountriesById` | `printful.api.catalogV2.getProductShippingCountriesById` | `read` | Retrieve the shipping countries for a Product. Printful GET /v2/catalog-products/{id}/shipping-countries. |
| `catalogV2.getProductSizeGuideById` | `printful.api.catalogV2.getProductSizeGuideById` | `read` | Retrieve size guide for a catalog product. Printful GET /v2/catalog-products/{id}/sizes. |
| `catalogV2.getProductStockAvailabilityById` | `printful.api.catalogV2.getProductStockAvailabilityById` | `read` | Retrieve catalog product stock availability. Printful GET /v2/catalog-products/{id}/availability. |
| `catalogV2.getProductVariantsById` | `printful.api.catalogV2.getProductVariantsById` | `read` | Retrieve information about catalog product variants. Printful GET /v2/catalog-products/{id}/catalog-variants. |
| `catalogV2.getVariant` | `printful.api.catalogV2.getVariant` | `read` | Retrieve information about specific catalog variant. Printful GET /v2/catalog-variants/{id}. |
| `catalogV2.getVariantImagesById` | `printful.api.catalogV2.getVariantImagesById` | `read` | Retrieve blank images for a catalog variant. Printful GET /v2/catalog-variants/{id}/images. |
| `catalogV2.getVariantPricesById` | `printful.api.catalogV2.getVariantPricesById` | `read` | Retrieve pricing information for the catalog variant. Printful GET /v2/catalog-variants/{id}/prices. |
| `catalogV2.getVariantStockAvailabilityById` | `printful.api.catalogV2.getVariantStockAvailabilityById` | `read` | Retrieve catalog variant stock availability. Printful GET /v2/catalog-variants/{id}/availability. |
| `catalogV2.listProducts` | `printful.api.catalogV2.listProducts` | `read` | Retrieve a list of catalog products. Printful GET /v2/catalog-products. |
| `catalogV2.retrieveMockupStylesByProductId` | `printful.api.catalogV2.retrieveMockupStylesByProductId` | `read` | Retrieve catalog product mockup styles. Printful GET /v2/catalog-products/{id}/mockup-styles. |
| `countries.list` | `printful.api.countries.list` | `read` | Retrieve country list. Printful GET /countries. |
| `countriesV2.list` | `printful.api.countriesV2.list` | `read` | Retrieve a list of countries. Printful GET /v2/countries. |
| `files.create` | `printful.api.files.create` | `write` | Add a new file. Printful POST /files. |
| `files.get` | `printful.api.files.get` | `read` | Get file. Printful GET /files/{id}. |
| `files.threadColors` | `printful.api.files.threadColors` | `read` | Return available thread colors from provided image URL. Printful POST /files/thread-colors. |
| `filesV2.create` | `printful.api.filesV2.create` | `write` | Add a new file. Printful POST /v2/files. |
| `filesV2.get` | `printful.api.filesV2.get` | `read` | Retrieve a single file from the file library. Printful GET /v2/files/{id}. |
| `mockups.createGeneratorTask` | `printful.api.mockups.createGeneratorTask` | `destructive` | Create a mockup generation task. Printful POST /mockup-generator/create-task/{id}. |
| `mockups.getPrintfiles` | `printful.api.mockups.getPrintfiles` | `read` | Retrieve product variant printfiles. Printful GET /mockup-generator/printfiles/{id}. |
| `mockups.getTask` | `printful.api.mockups.getTask` | `read` | Mockup generation task result. Printful GET /mockup-generator/task. |
| `mockups.getTemplates` | `printful.api.mockups.getTemplates` | `read` | Layout templates. Printful GET /mockup-generator/templates/{id}. |
| `mockupsV2.createMockupGeneratorTasks` | `printful.api.mockupsV2.createMockupGeneratorTasks` | `destructive` | Create Mockup Generator tasks. Printful POST /v2/mockup-tasks. |
| `mockupsV2.getMockupGeneratorTasks` | `printful.api.mockupsV2.getMockupGeneratorTasks` | `read` | Retrieve Mockup Generator tasks. Printful GET /v2/mockup-tasks. |
| `orders.cancel` | `printful.api.orders.cancel` | `destructive` | Cancel an order. Printful DELETE /orders/{id}. |
| `orders.confirm` | `printful.api.orders.confirm` | `destructive` | Confirm draft for fulfillment. Printful POST /orders/{id}/confirm. |
| `orders.create` | `printful.api.orders.create` | `destructive` | Create a new order. Printful POST /orders. |
| `orders.estimateOrderCosts` | `printful.api.orders.estimateOrderCosts` | `read` | Estimate order costs. Printful POST /orders/estimate-costs. |
| `orders.get` | `printful.api.orders.get` | `read` | Get order data. Printful GET /orders/{id}. |
| `orders.list` | `printful.api.orders.list` | `read` | Get list of orders. Printful GET /orders. |
| `orders.update` | `printful.api.orders.update` | `destructive` | Update order data. Printful PUT /orders/{id}. |
| `ordersV2.cancel` | `printful.api.ordersV2.cancel` | `destructive` | Delete an order. Printful DELETE /v2/orders/{order_id}. |
| `ordersV2.confirm` | `printful.api.ordersV2.confirm` | `destructive` | Confirm an order. Printful POST /v2/orders/{order_id}/confirmation. |
| `ordersV2.create` | `printful.api.ordersV2.create` | `write` | Create a new order. Printful POST /v2/orders. |
| `ordersV2.createItemByOrderId` | `printful.api.ordersV2.createItemByOrderId` | `write` | Create a new order item. Printful POST /v2/orders/{order_id}/order-items. |
| `ordersV2.createOrderEstimationTask` | `printful.api.ordersV2.createOrderEstimationTask` | `read` | Create a new order estimation task. Printful POST /v2/order-estimation-tasks. |
| `ordersV2.deleteItemById` | `printful.api.ordersV2.deleteItemById` | `destructive` | Delete Order Item. Printful DELETE /v2/orders/{order_id}/order-items/{order_item_id}. |
| `ordersV2.get` | `printful.api.ordersV2.get` | `read` | Retrieve a single order. Printful GET /v2/orders/{order_id}. |
| `ordersV2.getInvoiceByOrderId` | `printful.api.ordersV2.getInvoiceByOrderId` | `read` | Retrieve an invoice. Printful GET /v2/orders/{order_id}/invoices. |
| `ordersV2.getItemById` | `printful.api.ordersV2.getItemById` | `read` | Retrieve a single order item. Printful GET /v2/orders/{order_id}/order-items/{order_item_id}. |
| `ordersV2.getItemsByOrderId` | `printful.api.ordersV2.getItemsByOrderId` | `read` | Retrieve a list of order items. Printful GET /v2/orders/{order_id}/order-items. |
| `ordersV2.getOrderEstimationTask` | `printful.api.ordersV2.getOrderEstimationTask` | `read` | Retrieve an order estimation task. Printful GET /v2/order-estimation-tasks. |
| `ordersV2.getShipments` | `printful.api.ordersV2.getShipments` | `read` | Retrieve a list of shipments. Printful GET /v2/orders/{order_id}/shipments. |
| `ordersV2.list` | `printful.api.ordersV2.list` | `read` | Retrieve a list of orders. Printful GET /v2/orders. |
| `ordersV2.update` | `printful.api.ordersV2.update` | `write` | Update an order. Printful PATCH /v2/orders/{order_id}. |
| `ordersV2.updateItem` | `printful.api.ordersV2.updateItem` | `write` | Update an order item. Printful PATCH /v2/orders/{order_id}/order-items/{order_item_id}. |
| `products.create` | `printful.api.products.create` | `write` | Create a new Sync Product. Printful POST /store/products. |
| `products.createSyncVariant` | `printful.api.products.createSyncVariant` | `write` | Create a new Sync Variant. Printful POST /store/products/{id}/variants. |
| `products.delete` | `printful.api.products.delete` | `destructive` | Delete a Sync Product. Printful DELETE /store/products/{id}. |
| `products.deleteSyncVariant` | `printful.api.products.deleteSyncVariant` | `destructive` | Delete a Sync Variant. Printful DELETE /store/variants/{id}. |
| `products.get` | `printful.api.products.get` | `read` | Get a Sync Product. Printful GET /store/products/{id}. |
| `products.getSyncVariantById` | `printful.api.products.getSyncVariantById` | `read` | Get a Sync Variant. Printful GET /store/variants/{id}. |
| `products.list` | `printful.api.products.list` | `read` | Get Sync Products. Printful GET /store/products. |
| `products.update` | `printful.api.products.update` | `write` | Modify a Sync Product. Printful PUT /store/products/{id}. |
| `products.updateSyncVariant` | `printful.api.products.updateSyncVariant` | `write` | Modify a Sync Variant. Printful PUT /store/variants/{id}. |
| `productTemplates.delete` | `printful.api.productTemplates.delete` | `destructive` | Delete product template. Printful DELETE /product-templates/{id}. |
| `productTemplates.get` | `printful.api.productTemplates.get` | `read` | Get product template. Printful GET /product-templates/{id}. |
| `productTemplates.list` | `printful.api.productTemplates.list` | `read` | Get product template list. Printful GET /product-templates. |
| `reports.getStatistics` | `printful.api.reports.getStatistics` | `read` | Get statistics. Printful GET /reports/statistics. |
| `scopes.list` | `printful.api.scopes.list` | `read` | Get scopes for token. Printful GET /oauth/scopes. |
| `scopesV2.list` | `printful.api.scopesV2.list` | `read` | Retrieve OAuth scopes. Printful GET /v2/oauth-scopes. |
| `shipping.calculateRates` | `printful.api.shipping.calculateRates` | `read` | Calculate shipping rates. Printful POST /shipping/rates. |
| `shippingV2.calculateRates` | `printful.api.shippingV2.calculateRates` | `read` | Calculate Shipping Rates. Printful POST /v2/shipping-rates. |
| `stores.changePackingSlip` | `printful.api.stores.changePackingSlip` | `write` | Change packing slip. Printful POST /store/packing-slip. |
| `stores.get` | `printful.api.stores.get` | `read` | Get basic information about a store. Printful GET /stores/{id}. |
| `stores.list` | `printful.api.stores.list` | `read` | Get basic information about stores. Printful GET /stores. |
| `storesV2.get` | `printful.api.storesV2.get` | `read` | Retrieve a single store. Printful GET /v2/stores/{store_id}. |
| `storesV2.getReports` | `printful.api.storesV2.getReports` | `read` | Retrieve statistics for a single store. Printful GET /v2/stores/{store_id}/statistics. |
| `storesV2.list` | `printful.api.storesV2.list` | `read` | Retrieves a list of stores. Printful GET /v2/stores. |
| `syncProducts.delete` | `printful.api.syncProducts.delete` | `destructive` | Delete a Sync Product. Printful DELETE /sync/products/{id}. |
| `syncProducts.deleteStoreSyncVariant` | `printful.api.syncProducts.deleteStoreSyncVariant` | `destructive` | Delete a Sync Variant. Printful DELETE /sync/variant/{id}. |
| `syncProducts.get` | `printful.api.syncProducts.get` | `read` | Get a Sync Product. Printful GET /sync/products/{id}. |
| `syncProducts.getStoreSyncVariantById` | `printful.api.syncProducts.getStoreSyncVariantById` | `read` | Get a Sync Variant. Printful GET /sync/variant/{id}. |
| `syncProducts.list` | `printful.api.syncProducts.list` | `read` | Get list of Sync Products. Printful GET /sync/products. |
| `syncProducts.updateStoreSyncVariant` | `printful.api.syncProducts.updateStoreSyncVariant` | `write` | Modify a Sync Variant. Printful PUT /sync/variant/{id}. |
| `tax.getTaxCountries` | `printful.api.tax.getTaxCountries` | `read` | Get a list of countries for tax calculation. Printful GET /tax/countries. |
| `warehouseProducts.get` | `printful.api.warehouseProducts.get` | `read` | Get warehouse product data. Printful GET /warehouse/products/{id}. |
| `warehouseProducts.list` | `printful.api.warehouseProducts.list` | `read` | Get a list of your warehouse products. Printful GET /warehouse/products. |
| `warehouseProductsV2.get` | `printful.api.warehouseProductsV2.get` | `read` | Retrieve a single warehouse product. Printful GET /v2/warehouse-products/{warehouse_product_id}. |
| `warehouseProductsV2.list` | `printful.api.warehouseProductsV2.list` | `read` | Retrieve a list of warehouse products. Printful GET /v2/warehouse-products. |
| `webhooks.configure` | `printful.api.webhooks.configure` | `destructive` | Set up webhook configuration. Printful POST /v2/webhooks. |
| `webhooks.createWebhookEventConfiguration` | `printful.api.webhooks.createWebhookEventConfiguration` | `write` | Set up event configuration. Printful POST /v2/webhooks/{eventType}. |
| `webhooks.disable` | `printful.api.webhooks.disable` | `destructive` | Disable webhook support. Printful DELETE /v2/webhooks. |
| `webhooks.disableWebhookEvent` | `printful.api.webhooks.disableWebhookEvent` | `destructive` | Disable support for event. Printful DELETE /v2/webhooks/{eventType}. |
| `webhooks.get` | `printful.api.webhooks.get` | `read` | Get webhook configuration. Printful GET /v2/webhooks. |
| `webhooks.getWebhookEventConfiguration` | `printful.api.webhooks.getWebhookEventConfiguration` | `read` | Get event configuration. Printful GET /v2/webhooks/{eventType}. |
| `webhooksV1.configure` | `printful.api.webhooksV1.configure` | `write` | Set up webhook configuration. Printful POST /webhooks. |
| `webhooksV1.disable` | `printful.api.webhooksV1.disable` | `destructive` | Disable webhook support. Printful DELETE /webhooks. |
| `webhooksV1.get` | `printful.api.webhooksV1.get` | `read` | Get webhook configuration. Printful GET /webhooks. |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

Handles 20 webhook events. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/printful

## License

Apache-2.0
