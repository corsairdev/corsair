# @corsair-dev/lightspeedretail

Manage a Lightspeed Retail X-Series store through 214 operations.

## Install

```bash
pnpm add @corsair-dev/lightspeedretail
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `auditlogEvents.list` | `lightspeedretail.api.auditlogEvents.list` | `read` | List audit events. Lightspeed Retail GET /api/2026-10/auditlog_events. |
| `brands.create` | `lightspeedretail.api.brands.create` | `write` | Create brand. Lightspeed Retail POST /api/2026-10/brands. |
| `brands.delete` | `lightspeedretail.api.brands.delete` | `destructive` | Delete a single brand. Lightspeed Retail DELETE /api/2026-10/brands/{brand_id}. |
| `brands.get` | `lightspeedretail.api.brands.get` | `read` | Get a single brand. Lightspeed Retail GET /api/2026-10/brands/{brand_id}. |
| `brands.list` | `lightspeedretail.api.brands.list` | `read` | List brands. Lightspeed Retail GET /api/2026-10/brands. |
| `brands.update` | `lightspeedretail.api.brands.update` | `write` | Update a single brand. Lightspeed Retail PUT /api/2026-10/brands/{brand_id}. |
| `buttonLayouts.get` | `lightspeedretail.api.buttonLayouts.get` | `read` | Get a single button layout. Lightspeed Retail GET /api/2026-10/button_layouts/{id}. |
| `buttonLayouts.list` | `lightspeedretail.api.buttonLayouts.list` | `read` | List button layouts. Lightspeed Retail GET /api/2026-10/button_layouts. |
| `channelRequests.get` | `lightspeedretail.api.channelRequests.get` | `read` | Get a single request log. Lightspeed Retail GET /api/2026-10/channel_requests/{request_id}. |
| `channelRequests.getsinglerequesttext` | `lightspeedretail.api.channelRequests.getsinglerequesttext` | `read` | Get a single request log as text. Lightspeed Retail GET /api/2026-10/channel_requests/{request_id}.txt. |
| `channelRequests.list` | `lightspeedretail.api.channelRequests.list` | `read` | List request records. Lightspeed Retail GET /api/2026-10/channel_requests. |
| `channels.list` | `lightspeedretail.api.channels.list` | `read` | List channel records. Lightspeed Retail GET /api/2026-10/channels. |
| `consignments.create` | `lightspeedretail.api.consignments.create` | `write` | Create a consignment. Lightspeed Retail POST /api/2026-10/consignments. |
| `consignments.createBulk` | `lightspeedretail.api.consignments.createBulk` | `write` | Bulk update consignment products. Lightspeed Retail POST /api/2026-10/consignments/{consignment_id}/bulk. |
| `consignments.createProducts` | `lightspeedretail.api.consignments.createProducts` | `write` | Add a product to a consignment. Lightspeed Retail POST /api/2026-10/consignments/{consignment_id}/products. |
| `consignments.delete` | `lightspeedretail.api.consignments.delete` | `destructive` | Delete a consignment. Lightspeed Retail DELETE /api/2026-10/consignments/{consignment_id}. |
| `consignments.deleteProducts` | `lightspeedretail.api.consignments.deleteProducts` | `destructive` | Delete an item from a consignment. Lightspeed Retail DELETE /api/2026-10/consignments/{consignment_id}/products/{id}. |
| `consignments.get` | `lightspeedretail.api.consignments.get` | `read` | Get a single consignment. Lightspeed Retail GET /api/2026-10/consignments/{consignment_id}. |
| `consignments.list` | `lightspeedretail.api.consignments.list` | `read` | List consignments. Lightspeed Retail GET /api/2026-10/consignments. |
| `consignments.listProducts` | `lightspeedretail.api.consignments.listProducts` | `read` | List all products for a specific consignment. Lightspeed Retail GET /api/2026-10/consignments/{consignment_id}/products. |
| `consignments.listTotals` | `lightspeedretail.api.consignments.listTotals` | `read` | Get consignment totals. Lightspeed Retail GET /api/2026-10/consignments/{consignment_id}/totals. |
| `consignments.update` | `lightspeedretail.api.consignments.update` | `write` | Update a consignment. Lightspeed Retail PUT /api/2026-10/consignments/{consignment_id}. |
| `consignments.updateProducts` | `lightspeedretail.api.consignments.updateProducts` | `write` | Update a product in a consignment. Lightspeed Retail PUT /api/2026-10/consignments/{consignment_id}/products/{id}. |
| `customerGroups.create` | `lightspeedretail.api.customerGroups.create` | `write` | Create new customer group. Lightspeed Retail POST /api/2026-10/customer_groups. |
| `customerGroups.createCustomers` | `lightspeedretail.api.customerGroups.createCustomers` | `write` | Add customers to customer group. Lightspeed Retail POST /api/2026-10/customer_groups/{customer_group_id}/customers. |
| `customerGroups.deleteManyCustomers` | `lightspeedretail.api.customerGroups.deleteManyCustomers` | `destructive` | Delete customers from customer group. Lightspeed Retail DELETE /api/2026-10/customer_groups/{customer_group_id}/customers. |
| `customerGroups.get` | `lightspeedretail.api.customerGroups.get` | `read` | Get single customer group. Lightspeed Retail GET /api/2026-10/customer_groups/{id}. |
| `customerGroups.list` | `lightspeedretail.api.customerGroups.list` | `read` | List customer groups. Lightspeed Retail GET /api/2026-10/customer_groups. |
| `customerGroups.listCustomers` | `lightspeedretail.api.customerGroups.listCustomers` | `read` | Get customers for customer group. Lightspeed Retail GET /api/2026-10/customer_groups/{customer_group_id}/customers. |
| `customerGroups.update` | `lightspeedretail.api.customerGroups.update` | `write` | Update the given customer group. Lightspeed Retail PUT /api/2026-10/customer_groups/{id}. |
| `customers.create` | `lightspeedretail.api.customers.create` | `write` | Create a new customer. Lightspeed Retail POST /api/2026-10/customers. |
| `customers.createAddresses` | `lightspeedretail.api.customers.createAddresses` | `write` | Create a new address for a customer. Lightspeed Retail POST /api/2026-10/customers/{customer_id}/addresses. |
| `customers.createContactChannels` | `lightspeedretail.api.customers.createContactChannels` | `write` | Create a contact channel for a customer. Lightspeed Retail POST /api/2026-10/customers/{customer_id}/contact_channels. |
| `customers.createContactChannelsDefault` | `lightspeedretail.api.customers.createContactChannelsDefault` | `write` | Set the default contact channel. Lightspeed Retail POST /api/2026-10/customers/{customer_id}/contact_channels/default. |
| `customers.delete` | `lightspeedretail.api.customers.delete` | `destructive` | Delete a customer. Lightspeed Retail DELETE /api/2026-10/customers/{id}. |
| `customers.deleteAddresses` | `lightspeedretail.api.customers.deleteAddresses` | `destructive` | Delete an address. Lightspeed Retail DELETE /api/2026-10/customers/{customer_id}/addresses/{address_id}. |
| `customers.deleteContactChannels` | `lightspeedretail.api.customers.deleteContactChannels` | `destructive` | Delete a contact channel. Lightspeed Retail DELETE /api/2026-10/customers/{customer_id}/contact_channels/{contact_channel_id}. |
| `customers.get` | `lightspeedretail.api.customers.get` | `read` | Get a single customer. Lightspeed Retail GET /api/2026-10/customers/{id}. |
| `customers.getAddresses` | `lightspeedretail.api.customers.getAddresses` | `read` | Get a single address. Lightspeed Retail GET /api/2026-10/customers/{customer_id}/addresses/{address_id}. |
| `customers.getContactChannels` | `lightspeedretail.api.customers.getContactChannels` | `read` | Get a contact channel. Lightspeed Retail GET /api/2026-10/customers/{customer_id}/contact_channels/{contact_channel_id}. |
| `customers.list` | `lightspeedretail.api.customers.list` | `read` | List customers. Lightspeed Retail GET /api/2026-10/customers. |
| `customers.listAddresses` | `lightspeedretail.api.customers.listAddresses` | `read` | List all addresses for a customer. Lightspeed Retail GET /api/2026-10/customers/{customer_id}/addresses. |
| `customers.listContactChannels` | `lightspeedretail.api.customers.listContactChannels` | `read` | List contact channels for a customer. Lightspeed Retail GET /api/2026-10/customers/{customer_id}/contact_channels. |
| `customers.update` | `lightspeedretail.api.customers.update` | `write` | Update a customer. Lightspeed Retail PUT /api/2026-10/customers/{id}. |
| `customers.updateAddresses` | `lightspeedretail.api.customers.updateAddresses` | `write` | Update an address. Lightspeed Retail PUT /api/2026-10/customers/{customer_id}/addresses/{address_id}. |
| `customers.updateContactChannels` | `lightspeedretail.api.customers.updateContactChannels` | `write` | Replace all contact channels of a customer. Lightspeed Retail PUT /api/2026-10/customers/{customer_id}/contact_channels. |
| `customers.updatecustomercontactchannel` | `lightspeedretail.api.customers.updatecustomercontactchannel` | `write` | Update a contact channel. Lightspeed Retail PUT /api/2026-10/customers/{customer_id}/contact_channels/{contact_channel_id}. |
| `customerTaxes.createBulk` | `lightspeedretail.api.customerTaxes.createBulk` | `write` | Bulk update customer tax assignments. Lightspeed Retail POST /api/2026-10/customer_taxes/bulk. |
| `customerTaxes.list` | `lightspeedretail.api.customerTaxes.list` | `read` | List customer tax assignments. Lightspeed Retail GET /api/2026-10/customer_taxes. |
| `customInventoryAdjustmentReasons.create` | `lightspeedretail.api.customInventoryAdjustmentReasons.create` | `write` | Create a custom inventory adjustment reason. Lightspeed Retail POST /api/2026-10/custom_inventory_adjustment_reasons. |
| `customInventoryAdjustmentReasons.list` | `lightspeedretail.api.customInventoryAdjustmentReasons.list` | `read` | List custom inventory adjustment reasons. Lightspeed Retail GET /api/2026-10/custom_inventory_adjustment_reasons. |
| `customInventoryAdjustmentReasons.update` | `lightspeedretail.api.customInventoryAdjustmentReasons.update` | `write` | Update a custom inventory adjustment reason. Lightspeed Retail PUT /api/2026-10/custom_inventory_adjustment_reasons/{custom-reason-id}. |
| `discount.create` | `lightspeedretail.api.discount.create` | `write` | Apply discounts to a sale object. Lightspeed Retail POST /api/2026-10/discount. |
| `fulfillments.createFulfill` | `lightspeedretail.api.fulfillments.createFulfill` | `write` | Fulfill line items within a sale. Lightspeed Retail POST /api/2026-10/fulfillments/{id}/fulfill. |
| `fulfillments.createPack` | `lightspeedretail.api.fulfillments.createPack` | `write` | Partial Pack line items within a sale. Lightspeed Retail POST /api/2026-10/fulfillments/{id}/pack. |
| `fulfillments.createPick` | `lightspeedretail.api.fulfillments.createPick` | `write` | Partial Pick line items within a sale. Lightspeed Retail POST /api/2026-10/fulfillments/{id}/pick. |
| `fulfillments.list` | `lightspeedretail.api.fulfillments.list` | `read` | Get Fulfillments Summary. Lightspeed Retail GET /api/2026-10/fulfillments. |
| `fulfillments.listHistory` | `lightspeedretail.api.fulfillments.listHistory` | `read` | Get Fulfillment History. Lightspeed Retail GET /api/2026-10/fulfillments/{id}/history. |
| `fulfillments.postfulfillsale` | `lightspeedretail.api.fulfillments.postfulfillsale` | `write` | Fulfill a Sale. Lightspeed Retail POST /api/2026-10/fulfillments/fulfill. |
| `giftCards.create` | `lightspeedretail.api.giftCards.create` | `write` | Create gift card. Lightspeed Retail POST /api/2026-10/gift_cards. |
| `giftCards.createTransactions` | `lightspeedretail.api.giftCards.createTransactions` | `write` | Create a gift card transaction. Lightspeed Retail POST /api/2026-10/gift_cards/{card_number}/transactions. |
| `giftCards.deleteById` | `lightspeedretail.api.giftCards.deleteById` | `destructive` | Void gift card by id. Lightspeed Retail DELETE /api/2026-10/gift_cards/by_id/{id}. |
| `giftCards.deleteByNumber` | `lightspeedretail.api.giftCards.deleteByNumber` | `destructive` | Void gift card by number. Lightspeed Retail DELETE /api/2026-10/gift_cards/by_number/{card_number}. |
| `giftCards.deleteTransactions` | `lightspeedretail.api.giftCards.deleteTransactions` | `destructive` | Reverse gift card transaction. Lightspeed Retail DELETE /api/2026-10/gift_cards/transactions/{transaction_id}. |
| `giftCards.getById` | `lightspeedretail.api.giftCards.getById` | `read` | Find gift card by id. Lightspeed Retail GET /api/2026-10/gift_cards/by_id/{id}. |
| `giftCards.getByNumber` | `lightspeedretail.api.giftCards.getByNumber` | `read` | Find gift card by number. Lightspeed Retail GET /api/2026-10/gift_cards/by_number/{card_number}. |
| `giftCards.getTransactions` | `lightspeedretail.api.giftCards.getTransactions` | `read` | Find gift card by transaction id. Lightspeed Retail GET /api/2026-10/gift_cards/transactions/{transaction_id}. |
| `giftCards.list` | `lightspeedretail.api.giftCards.list` | `read` | List gift cards. Lightspeed Retail GET /api/2026-10/gift_cards. |
| `inventory.create` | `lightspeedretail.api.inventory.create` | `write` | List inventory records. Lightspeed Retail POST /api/2026-10/inventory. |
| `inventory.createReorderPoints` | `lightspeedretail.api.inventory.createReorderPoints` | `write` | Set reorder points. Lightspeed Retail POST /api/2026-10/inventory/reorder_points. |
| `inventory.get` | `lightspeedretail.api.inventory.get` | `read` | List inventory records for a single product. Lightspeed Retail GET /api/2026-10/inventory/{product_id}. |
| `inventoryLevels.create` | `lightspeedretail.api.inventoryLevels.create` | `write` | List inventory levels. Lightspeed Retail POST /api/2026-10/inventory_levels. |
| `inventoryLevels.get` | `lightspeedretail.api.inventoryLevels.get` | `read` | List inventory levels for a single product. Lightspeed Retail GET /api/2026-10/inventory_levels/{product_id}. |
| `loyalty.createAdjustmentsBulk` | `lightspeedretail.api.loyalty.createAdjustmentsBulk` | `destructive` | Perform a Loyalty Adjustment bulk operation. Lightspeed Retail POST /api/2026-10/loyalty/adjustments/bulk. |
| `outlets.get` | `lightspeedretail.api.outlets.get` | `read` | Get a single outlet. Lightspeed Retail GET /api/2026-10/outlets/{id}. |
| `outlets.list` | `lightspeedretail.api.outlets.list` | `read` | List outlets. Lightspeed Retail GET /api/2026-10/outlets. |
| `outletTaxes.list` | `lightspeedretail.api.outletTaxes.list` | `read` | List outlet product taxes. Lightspeed Retail GET /api/2026-10/outlet_taxes. |
| `packingSlip.get` | `lightspeedretail.api.packingSlip.get` | `read` | Render Packing Slip. Lightspeed Retail GET /api/2026-10/packing_slip/{pickListGroupID}. |
| `partialPackingSlip.create` | `lightspeedretail.api.partialPackingSlip.create` | `write` | Render Partial Packing Slip. Lightspeed Retail POST /api/2026-10/partial_packing_slip/{pickListGroupID}. |
| `partner.createBillingToken` | `lightspeedretail.api.partner.createBillingToken` | `write` | Create a partner subscription token. Lightspeed Retail POST /api/2026-10/partner/billing/token. |
| `partner.createBillingUpdateSubscriptionToken` | `lightspeedretail.api.partner.createBillingUpdateSubscriptionToken` | `write` | Create a partner update subscription token. Lightspeed Retail POST /api/2026-10/partner/billing/update-subscription/token. |
| `partner.getBillingSubscriptions` | `lightspeedretail.api.partner.getBillingSubscriptions` | `read` | Get a partner subscription. Lightspeed Retail GET /api/2026-10/partner/billing/subscriptions/{subscription_id}. |
| `partner.getBillingToken` | `lightspeedretail.api.partner.getBillingToken` | `read` | Get subscription by token. Lightspeed Retail GET /api/2026-10/partner/billing/token/{partner_subscription_token}. |
| `partner.listBillingSubscriptions` | `lightspeedretail.api.partner.listBillingSubscriptions` | `read` | List partner subscriptions. Lightspeed Retail GET /api/2026-10/partner/billing/subscriptions. |
| `paymentTypes.list` | `lightspeedretail.api.paymentTypes.list` | `read` | List payment types. Lightspeed Retail GET /api/2026-10/payment_types. |
| `priceBookProducts.list` | `lightspeedretail.api.priceBookProducts.list` | `read` | List price book products. Lightspeed Retail GET /api/2026-10/price_book_products. |
| `priceBooks.create` | `lightspeedretail.api.priceBooks.create` | `write` | Create a single price book. Lightspeed Retail POST /api/2026-10/price_books. |
| `priceBooks.createProducts` | `lightspeedretail.api.priceBooks.createProducts` | `write` | Add the products to a price book. Lightspeed Retail POST /api/2026-10/price_books/{id}/products. |
| `priceBooks.deleteManyProducts` | `lightspeedretail.api.priceBooks.deleteManyProducts` | `destructive` | Delete some entries for a price book. Lightspeed Retail DELETE /api/2026-10/price_books/{id}/products. |
| `priceBooks.get` | `lightspeedretail.api.priceBooks.get` | `read` | Get a single price book. Lightspeed Retail GET /api/2026-10/price_books/{id}. |
| `priceBooks.list` | `lightspeedretail.api.priceBooks.list` | `read` | List price books. Lightspeed Retail GET /api/2026-10/price_books. |
| `priceBooks.listProducts` | `lightspeedretail.api.priceBooks.listProducts` | `read` | List price book products per price book. Lightspeed Retail GET /api/2026-10/price_books/{id}/products. |
| `priceBooks.replaceProducts` | `lightspeedretail.api.priceBooks.replaceProducts` | `write` | Update the products in a price book. Lightspeed Retail PUT /api/2026-10/price_books/{id}/products. |
| `priceBooks.update` | `lightspeedretail.api.priceBooks.update` | `write` | Update a single price book. Lightspeed Retail PUT /api/2026-10/price_books/{id}. |
| `priceBooks.updateProducts` | `lightspeedretail.api.priceBooks.updateProducts` | `write` | Update the products in a price book. Lightspeed Retail PATCH /api/2026-10/price_books/{id}/products. |
| `productCategories.createBulk` | `lightspeedretail.api.productCategories.createBulk` | `write` | Create and update a product category hierarchy. Lightspeed Retail POST /api/2026-10/product_categories/bulk. |
| `productCategories.deleteManyBulk` | `lightspeedretail.api.productCategories.deleteManyBulk` | `destructive` | Delete a list of product categories. Lightspeed Retail DELETE /api/2026-10/product_categories/bulk. |
| `productCategories.list` | `lightspeedretail.api.productCategories.list` | `read` | List product categories. Lightspeed Retail GET /api/2026-10/product_categories. |
| `productFamilies.create` | `lightspeedretail.api.productFamilies.create` | `write` | Create product family. Lightspeed Retail POST /api/2026-10/product_families. |
| `productFamilies.createImages` | `lightspeedretail.api.productFamilies.createImages` | `write` | Add image to product family. Lightspeed Retail POST /api/2026-10/product_families/{id}/images. |
| `productFamilies.createProducts` | `lightspeedretail.api.productFamilies.createProducts` | `write` | Add products to product family. Lightspeed Retail POST /api/2026-10/product_families/{id}/products. |
| `productFamilies.delete` | `lightspeedretail.api.productFamilies.delete` | `destructive` | Delete product family. Lightspeed Retail DELETE /api/2026-10/product_families/{id}. |
| `productFamilies.deleteImages` | `lightspeedretail.api.productFamilies.deleteImages` | `destructive` | Delete product family image. Lightspeed Retail DELETE /api/2026-10/product_families/{id}/images/{image_id}. |
| `productFamilies.get` | `lightspeedretail.api.productFamilies.get` | `read` | Get product family by ID. Lightspeed Retail GET /api/2026-10/product_families/{id}. |
| `productFamilies.update` | `lightspeedretail.api.productFamilies.update` | `write` | Update product family. Lightspeed Retail PATCH /api/2026-10/product_families/{id}. |
| `productImages.get` | `lightspeedretail.api.productImages.get` | `read` | Get a single product image data. Lightspeed Retail GET /api/2026-10/product_images/{product_image_id}. |
| `productImages.update` | `lightspeedretail.api.productImages.update` | `write` | Set image position. Lightspeed Retail PUT /api/2026-10/product_images/{product_image_id}. |
| `products.createGenerateProductCodes` | `lightspeedretail.api.products.createGenerateProductCodes` | `write` | Generate product codes. Lightspeed Retail POST /api/2026-10/products/generate_product_codes. |
| `products.createImages` | `lightspeedretail.api.products.createImages` | `write` | Add image to product. Lightspeed Retail POST /api/2026-10/products/{id}/images. |
| `products.delete` | `lightspeedretail.api.products.delete` | `destructive` | Delete product. Lightspeed Retail DELETE /api/2026-10/products/{id}. |
| `products.deleteImages` | `lightspeedretail.api.products.deleteImages` | `destructive` | Delete product image. Lightspeed Retail DELETE /api/2026-10/products/{id}/images/{image_id}. |
| `products.get` | `lightspeedretail.api.products.get` | `read` | Get product by ID. Lightspeed Retail GET /api/2026-10/products/{id}. |
| `products.list` | `lightspeedretail.api.products.list` | `read` | List products. Lightspeed Retail GET /api/2026-10/products. |
| `products.listFamily` | `lightspeedretail.api.products.listFamily` | `read` | Get product family by product ID. Lightspeed Retail GET /api/2026-10/products/{id}/family. |
| `products.listPriceBookProducts` | `lightspeedretail.api.products.listPriceBookProducts` | `read` | Get a list of price books the given product is in. Lightspeed Retail GET /api/2026-10/products/{id}/price_book_products. |
| `products.update` | `lightspeedretail.api.products.update` | `write` | Update product. Lightspeed Retail PATCH /api/2026-10/products/{id}. |
| `productTypes.get` | `lightspeedretail.api.productTypes.get` | `read` | Get a single product type. Lightspeed Retail GET /api/2026-10/product_types/{id}. |
| `promocode.createBulkActive` | `lightspeedretail.api.promocode.createBulkActive` | `write` | Get the active status of promo codes. Lightspeed Retail POST /api/2026-10/promocode/bulk/active. |
| `promocode.deleteManyBulk` | `lightspeedretail.api.promocode.deleteManyBulk` | `destructive` | Delete promo codes. Lightspeed Retail DELETE /api/2026-10/promocode/bulk. |
| `promotions.create` | `lightspeedretail.api.promotions.create` | `write` | Create a promotion. Lightspeed Retail POST /api/2026-10/promotions. |
| `promotions.get` | `lightspeedretail.api.promotions.get` | `read` | Get a promotion by ID. Lightspeed Retail GET /api/2026-10/promotions/{id}. |
| `promotions.getPromocodes` | `lightspeedretail.api.promotions.getPromocodes` | `read` | Get the promo codes for a promotion. Lightspeed Retail GET /api/2026-10/promotions/{id}/promocodes. |
| `promotions.list` | `lightspeedretail.api.promotions.list` | `read` | List promotions. Lightspeed Retail GET /api/2026-10/promotions. |
| `promotions.listProducts` | `lightspeedretail.api.promotions.listProducts` | `read` | Get products for a promotion. Lightspeed Retail GET /api/2026-10/promotions/{id}/products. |
| `promotions.listSearch` | `lightspeedretail.api.promotions.listSearch` | `read` | Search promotions. Lightspeed Retail GET /api/2026-10/promotions/search. |
| `promotions.update` | `lightspeedretail.api.promotions.update` | `write` | Update a promotion. Lightspeed Retail PUT /api/2026-10/promotions/{id}. |
| `purchaseOrders.get` | `lightspeedretail.api.purchaseOrders.get` | `read` | Get purchase order by ID. Lightspeed Retail GET /api/2026-10/purchase_orders/{purchase_order_id}. |
| `purchaseOrders.list` | `lightspeedretail.api.purchaseOrders.list` | `read` | List purchase orders. Lightspeed Retail GET /api/2026-10/purchase_orders. |
| `purchaseOrders.listDeliveries` | `lightspeedretail.api.purchaseOrders.listDeliveries` | `read` | List purchase order deliveries. Lightspeed Retail GET /api/2026-10/purchase_orders/{purchase_order_id}/deliveries. |
| `purchaseOrders.listDeliveriesLineItems` | `lightspeedretail.api.purchaseOrders.listDeliveriesLineItems` | `read` | List purchase order delivery line items. Lightspeed Retail GET /api/2026-10/purchase_orders/{purchase_order_id}/deliveries/{delivery_id}/line_items. |
| `purchaseOrders.listLineItems` | `lightspeedretail.api.purchaseOrders.listLineItems` | `read` | List purchase order line items. Lightspeed Retail GET /api/2026-10/purchase_orders/{purchase_order_id}/line_items. |
| `quotes.get` | `lightspeedretail.api.quotes.get` | `read` | Get Quote. Lightspeed Retail GET /api/2026-10/quotes/{id}. |
| `quotes.list` | `lightspeedretail.api.quotes.list` | `read` | List Quotes. Lightspeed Retail GET /api/2026-10/quotes. |
| `registers.close` | `lightspeedretail.api.registers.close` | `destructive` | Close a single register. Lightspeed Retail PUT /api/2026-10/registers/{register_id}/actions/close. |
| `registers.get` | `lightspeedretail.api.registers.get` | `read` | Get a single register. Lightspeed Retail GET /api/2026-10/registers/{id}. |
| `registers.list` | `lightspeedretail.api.registers.list` | `read` | List registers. Lightspeed Retail GET /api/2026-10/registers. |
| `registers.listPaymentsSummary` | `lightspeedretail.api.registers.listPaymentsSummary` | `read` | Get all the payments data associated with a single register. Lightspeed Retail GET /api/2026-10/registers/{id}/payments_summary. |
| `registers.open` | `lightspeedretail.api.registers.open` | `write` | Open a single register. Lightspeed Retail PUT /api/2026-10/registers/{register_id}/actions/open. |
| `retailer.get` | `lightspeedretail.api.retailer.get` | `read` | Get information about this retailer. Lightspeed Retail GET /api/2026-10/retailer. |
| `sales.create` | `lightspeedretail.api.sales.create` | `destructive` | Create a sale. Lightspeed Retail POST /api/2026-10/sales. |
| `sales.get` | `lightspeedretail.api.sales.get` | `read` | Get a single sale. Lightspeed Retail GET /api/2026-10/sales/{id}. |
| `sales.list` | `lightspeedretail.api.sales.list` | `read` | List Sales. Lightspeed Retail GET /api/2026-10/sales. |
| `sales.return` | `lightspeedretail.api.sales.return` | `destructive` | Return a sale. Lightspeed Retail POST /api/2026-10/sales/{id}/actions/return. |
| `sales.update` | `lightspeedretail.api.sales.update` | `destructive` | Update a sale. Lightspeed Retail PUT /api/2026-10/sales/{id}. |
| `search.list` | `lightspeedretail.api.search.list` | `read` | Search for resources. Lightspeed Retail GET /api/2026-10/search. |
| `securityEvents.list` | `lightspeedretail.api.securityEvents.list` | `read` | List security events for current user. Lightspeed Retail GET /api/2026-10/security_events. |
| `serialnumbers.create` | `lightspeedretail.api.serialnumbers.create` | `write` | Create a serial number. Lightspeed Retail POST /api/2026-10/serialnumbers. |
| `serialnumbers.delete` | `lightspeedretail.api.serialnumbers.delete` | `destructive` | Delete a serial number. Lightspeed Retail DELETE /api/2026-10/serialnumbers/{id}. |
| `serialnumbers.get` | `lightspeedretail.api.serialnumbers.get` | `read` | Get a single serial number. Lightspeed Retail GET /api/2026-10/serialnumbers/{id}. |
| `serialnumbers.list` | `lightspeedretail.api.serialnumbers.list` | `read` | List serial numbers. Lightspeed Retail GET /api/2026-10/serialnumbers. |
| `serviceItems.getCustomer` | `lightspeedretail.api.serviceItems.getCustomer` | `read` | List a customer's service items. Lightspeed Retail GET /api/2026-10/service_items/customer/{customer_id}. |
| `services.create` | `lightspeedretail.api.services.create` | `write` | Create a service order. Lightspeed Retail POST /api/2026-10/services. |
| `services.get` | `lightspeedretail.api.services.get` | `read` | Get service. Lightspeed Retail GET /api/2026-10/services/{id}. |
| `services.list` | `lightspeedretail.api.services.list` | `read` | List services. Lightspeed Retail GET /api/2026-10/services. |
| `servicesAgenda.getOutlet` | `lightspeedretail.api.servicesAgenda.getOutlet` | `read` | Get services agenda by outlet. Lightspeed Retail GET /api/2026-10/services_agenda/outlet/{outlet_id}. |
| `serviceStatuses.create` | `lightspeedretail.api.serviceStatuses.create` | `write` | Create a service status. Lightspeed Retail POST /api/2026-10/service_statuses. |
| `serviceStatuses.delete` | `lightspeedretail.api.serviceStatuses.delete` | `destructive` | Delete a service status. Lightspeed Retail DELETE /api/2026-10/service_statuses/{id}. |
| `serviceStatuses.get` | `lightspeedretail.api.serviceStatuses.get` | `read` | Get a service status. Lightspeed Retail GET /api/2026-10/service_statuses/{id}. |
| `serviceStatuses.list` | `lightspeedretail.api.serviceStatuses.list` | `read` | List service statuses. Lightspeed Retail GET /api/2026-10/service_statuses. |
| `serviceStatuses.update` | `lightspeedretail.api.serviceStatuses.update` | `write` | Update a service status. Lightspeed Retail PATCH /api/2026-10/service_statuses/{id}. |
| `shifts.list` | `lightspeedretail.api.shifts.list` | `read` | List shifts. Lightspeed Retail GET /api/2026-10/shifts. |
| `stockAdjustments.create` | `lightspeedretail.api.stockAdjustments.create` | `write` | Create stock adjustments. Lightspeed Retail POST /api/2026-10/stock_adjustments. |
| `stockAdjustments.list` | `lightspeedretail.api.stockAdjustments.list` | `read` | List stock adjustments. Lightspeed Retail GET /api/2026-10/stock_adjustments. |
| `storeCredits.createBalancesBulk` | `lightspeedretail.api.storeCredits.createBalancesBulk` | `read` | Bulk Store Credit customers balances. Lightspeed Retail POST /api/2026-10/store_credits/balances-bulk. |
| `storeCredits.createBulk` | `lightspeedretail.api.storeCredits.createBulk` | `destructive` | Bulk Store Credit customers. Lightspeed Retail POST /api/2026-10/store_credits/bulk. |
| `storeCredits.createHold` | `lightspeedretail.api.storeCredits.createHold` | `destructive` | Create a store credit HOLD transaction. Lightspeed Retail POST /api/2026-10/store_credits/{customer_id}/hold. |
| `storeCredits.createHoldReverse` | `lightspeedretail.api.storeCredits.createHoldReverse` | `destructive` | Reverse a store credit HOLD transaction. Lightspeed Retail POST /api/2026-10/store_credits/{customer_id}/hold/reverse. |
| `storeCredits.createTransactions` | `lightspeedretail.api.storeCredits.createTransactions` | `destructive` | Create a store credit transaction. Lightspeed Retail POST /api/2026-10/store_credits/{customer_id}/transactions. |
| `storeCredits.get` | `lightspeedretail.api.storeCredits.get` | `read` | Store Credit operations and a balance of a customer. Lightspeed Retail GET /api/2026-10/store_credits/{customer_id}. |
| `storeCredits.list` | `lightspeedretail.api.storeCredits.list` | `read` | Get store credit usage for the store. Lightspeed Retail GET /api/2026-10/store_credits. |
| `storeCredits.listBalance` | `lightspeedretail.api.storeCredits.listBalance` | `read` | Store Credit balance of a customer. Lightspeed Retail GET /api/2026-10/store_credits/{customer_id}/balance. |
| `storeCredits.listReport` | `lightspeedretail.api.storeCredits.listReport` | `read` | Store credit report. Lightspeed Retail GET /api/2026-10/store_credits/report. |
| `suppliers.create` | `lightspeedretail.api.suppliers.create` | `write` | Create new supplier. Lightspeed Retail POST /api/2026-10/suppliers. |
| `suppliers.delete` | `lightspeedretail.api.suppliers.delete` | `destructive` | Delete a single supplier. Lightspeed Retail DELETE /api/2026-10/suppliers/{supplier_id}. |
| `suppliers.get` | `lightspeedretail.api.suppliers.get` | `read` | Get a single supplier. Lightspeed Retail GET /api/2026-10/suppliers/{supplier_id}. |
| `suppliers.list` | `lightspeedretail.api.suppliers.list` | `read` | List suppliers. Lightspeed Retail GET /api/2026-10/suppliers. |
| `suppliers.update` | `lightspeedretail.api.suppliers.update` | `write` | Update a supplier. Lightspeed Retail PUT /api/2026-10/suppliers/{supplier_id}. |
| `tags.create` | `lightspeedretail.api.tags.create` | `write` | Create tag. Lightspeed Retail POST /api/2026-10/tags. |
| `tags.delete` | `lightspeedretail.api.tags.delete` | `destructive` | Delete a single tag. Lightspeed Retail DELETE /api/2026-10/tags/{tag_id}. |
| `tags.get` | `lightspeedretail.api.tags.get` | `read` | Get a single tag. Lightspeed Retail GET /api/2026-10/tags/{tag_id}. |
| `tags.list` | `lightspeedretail.api.tags.list` | `read` | List tags. Lightspeed Retail GET /api/2026-10/tags. |
| `tags.update` | `lightspeedretail.api.tags.update` | `write` | Update a single tag. Lightspeed Retail PUT /api/2026-10/tags/{tag_id}. |
| `taxes.create` | `lightspeedretail.api.taxes.create` | `write` | Create tax. Lightspeed Retail POST /api/2026-10/taxes. |
| `taxes.get` | `lightspeedretail.api.taxes.get` | `read` | Get a single tax. Lightspeed Retail GET /api/2026-10/taxes/{id}. |
| `taxes.list` | `lightspeedretail.api.taxes.list` | `read` | List taxes. Lightspeed Retail GET /api/2026-10/taxes. |
| `user.list` | `lightspeedretail.api.user.list` | `read` | Get current user. Lightspeed Retail GET /api/2026-10/user. |
| `users.createBulk` | `lightspeedretail.api.users.createBulk` | `write` | Get multiple users by id. Lightspeed Retail POST /api/2026-10/users/bulk. |
| `users.delete` | `lightspeedretail.api.users.delete` | `destructive` | Delete a single user. Lightspeed Retail DELETE /api/2026-10/users/{id}. |
| `users.deleteManySessions` | `lightspeedretail.api.users.deleteManySessions` | `destructive` | Delete user sessions. Lightspeed Retail DELETE /api/2026-10/users/{id}/sessions. |
| `users.get` | `lightspeedretail.api.users.get` | `read` | Get a single user. Lightspeed Retail GET /api/2026-10/users/{id}. |
| `users.getSaleTotals` | `lightspeedretail.api.users.getSaleTotals` | `read` | Get the sales totals for a single user. Lightspeed Retail GET /api/2026-10/users/{id}/sale_totals. |
| `users.list` | `lightspeedretail.api.users.list` | `read` | List users. Lightspeed Retail GET /api/2026-10/users. |
| `variantAttributes.create` | `lightspeedretail.api.variantAttributes.create` | `write` | Create a Variant Attribute. Lightspeed Retail POST /api/2026-10/variant_attributes. |
| `variantAttributes.delete` | `lightspeedretail.api.variantAttributes.delete` | `destructive` | Delete a variant attribute. Lightspeed Retail DELETE /api/2026-10/variant_attributes/{attribute_id}. |
| `variantAttributes.get` | `lightspeedretail.api.variantAttributes.get` | `read` | Retrieve a single Variant Attribute. Lightspeed Retail GET /api/2026-10/variant_attributes/{attribute_id}. |
| `variantAttributes.list` | `lightspeedretail.api.variantAttributes.list` | `read` | Retrieve all Variant Attributes. Lightspeed Retail GET /api/2026-10/variant_attributes. |
| `variantAttributes.update` | `lightspeedretail.api.variantAttributes.update` | `write` | Update a Variant Attribute's. Lightspeed Retail PUT /api/2026-10/variant_attributes/{attribute_id}. |
| `webhooks.create` | `lightspeedretail.api.webhooks.create` | `write` | Create Webhook. Lightspeed Retail POST /api/2026-10/webhooks. |
| `webhooks.delete` | `lightspeedretail.api.webhooks.delete` | `destructive` | Delete Webhook. Lightspeed Retail DELETE /api/2026-10/webhooks/{id}. |
| `webhooks.get` | `lightspeedretail.api.webhooks.get` | `read` | Get Webhook. Lightspeed Retail GET /api/2026-10/webhooks/{id}. |
| `webhooks.list` | `lightspeedretail.api.webhooks.list` | `read` | List webhooks. Lightspeed Retail GET /api/2026-10/webhooks. |
| `webhooks.update` | `lightspeedretail.api.webhooks.update` | `write` | Update Webhook. Lightspeed Retail PUT /api/2026-10/webhooks/{id}. |
| `workflows.createCustomFields` | `lightspeedretail.api.workflows.createCustomFields` | `write` | Define a new custom field. Lightspeed Retail POST /api/2026-10/workflows/custom_fields. |
| `workflows.createCustomFieldsValues` | `lightspeedretail.api.workflows.createCustomFieldsValues` | `write` | Set new custom field values. Lightspeed Retail POST /api/2026-10/workflows/custom_fields/values. |
| `workflows.createRemoteRules` | `lightspeedretail.api.workflows.createRemoteRules` | `write` | Create remote rule. Lightspeed Retail POST /api/2026-10/workflows/remote_rules. |
| `workflows.createRules` | `lightspeedretail.api.workflows.createRules` | `write` | Create rule. Lightspeed Retail POST /api/2026-10/workflows/rules. |
| `workflows.deleteCustomFields` | `lightspeedretail.api.workflows.deleteCustomFields` | `destructive` | Delete a custom field. Lightspeed Retail DELETE /api/2026-10/workflows/custom_fields/{id}. |
| `workflows.deleteRemoteRules` | `lightspeedretail.api.workflows.deleteRemoteRules` | `destructive` | Delete a remote rule. Lightspeed Retail DELETE /api/2026-10/workflows/remote_rules/{id}. |
| `workflows.deleteRules` | `lightspeedretail.api.workflows.deleteRules` | `destructive` | Delete a business rule. Lightspeed Retail DELETE /api/2026-10/workflows/rules/{id}. |
| `workflows.listCustomFields` | `lightspeedretail.api.workflows.listCustomFields` | `read` | List custom field definitions. Lightspeed Retail GET /api/2026-10/workflows/custom_fields. |
| `workflows.listCustomFieldsValues` | `lightspeedretail.api.workflows.listCustomFieldsValues` | `read` | List custom field values. Lightspeed Retail GET /api/2026-10/workflows/custom_fields/values. |
| `workflows.listRemoteRules` | `lightspeedretail.api.workflows.listRemoteRules` | `read` | List remote rules. Lightspeed Retail GET /api/2026-10/workflows/remote_rules. |
| `workflows.listRules` | `lightspeedretail.api.workflows.listRules` | `read` | List rules. Lightspeed Retail GET /api/2026-10/workflows/rules. |
| `workflows.updateCustomFields` | `lightspeedretail.api.workflows.updateCustomFields` | `write` | Update a custom field. Lightspeed Retail PUT /api/2026-10/workflows/custom_fields/{id}. |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

Handles 7 webhook events. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/lightspeedretail

## License

Apache-2.0
