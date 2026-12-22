# @corsair-dev/prestashop

Manage PrestaShop catalog, order, inventory, customer, tax and store records with XML writes and JSON reads.

## Install

```bash
pnpm add @corsair-dev/prestashop
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `addresses.create` | `prestashop.api.addresses.create` | `write` | Create a address. Supply the writable fields from the shop schema. |
| `addresses.createWithStatus` | `prestashop.api.addresses.createWithStatus` | `destructive` | Change pricing, associations or visibility on a address. |
| `addresses.get` | `prestashop.api.addresses.get` | `read` | Read a single address by ID. |
| `addresses.list` | `prestashop.api.addresses.list` | `read` | List addresses by page or ID range. |
| `addresses.remove` | `prestashop.api.addresses.remove` | `destructive` | Delete a address. |
| `addresses.update` | `prestashop.api.addresses.update` | `write` | Update a address. Supply the writable fields from the shop schema. |
| `addresses.updateWithStatus` | `prestashop.api.addresses.updateWithStatus` | `destructive` | Change pricing, associations or visibility on a address. |
| `carriers.create` | `prestashop.api.carriers.create` | `destructive` | Create a carrier. Supply the writable fields from the shop schema. |
| `carriers.get` | `prestashop.api.carriers.get` | `read` | Read a single carrier by ID. |
| `carriers.list` | `prestashop.api.carriers.list` | `read` | List carriers by page or ID range. |
| `carriers.remove` | `prestashop.api.carriers.remove` | `destructive` | Delete a carrier. |
| `carriers.update` | `prestashop.api.carriers.update` | `destructive` | Update a carrier. Supply the writable fields from the shop schema. |
| `cartRules.create` | `prestashop.api.cartRules.create` | `destructive` | Create a cart rule. Supply the writable fields from the shop schema. |
| `cartRules.get` | `prestashop.api.cartRules.get` | `read` | Read a single cart rule by ID. |
| `cartRules.list` | `prestashop.api.cartRules.list` | `read` | List cart rules by page or ID range. |
| `cartRules.remove` | `prestashop.api.cartRules.remove` | `destructive` | Delete a cart rule. |
| `cartRules.update` | `prestashop.api.cartRules.update` | `destructive` | Update a cart rule. Supply the writable fields from the shop schema. |
| `carts.create` | `prestashop.api.carts.create` | `destructive` | Create a cart. Supply the writable fields from the shop schema. |
| `carts.get` | `prestashop.api.carts.get` | `read` | Read a single cart by ID. |
| `carts.list` | `prestashop.api.carts.list` | `read` | List carts by page or ID range. |
| `carts.remove` | `prestashop.api.carts.remove` | `destructive` | Delete a cart. |
| `carts.update` | `prestashop.api.carts.update` | `destructive` | Update a cart. Supply the writable fields from the shop schema. |
| `categories.create` | `prestashop.api.categories.create` | `destructive` | Create a category. Supply the writable fields from the shop schema. |
| `categories.get` | `prestashop.api.categories.get` | `read` | Read a single category by ID. |
| `categories.list` | `prestashop.api.categories.list` | `read` | List categories by page or ID range. |
| `categories.remove` | `prestashop.api.categories.remove` | `destructive` | Delete a category. |
| `categories.update` | `prestashop.api.categories.update` | `destructive` | Update a category. Supply the writable fields from the shop schema. |
| `combinations.create` | `prestashop.api.combinations.create` | `write` | Create a combination. Supply the writable fields from the shop schema. |
| `combinations.createWithStatus` | `prestashop.api.combinations.createWithStatus` | `destructive` | Change pricing, associations or visibility on a combination. |
| `combinations.get` | `prestashop.api.combinations.get` | `read` | Read a single combination by ID. |
| `combinations.list` | `prestashop.api.combinations.list` | `read` | List combinations by page or ID range. |
| `combinations.remove` | `prestashop.api.combinations.remove` | `destructive` | Delete a combination. |
| `combinations.update` | `prestashop.api.combinations.update` | `write` | Update a combination. Supply the writable fields from the shop schema. |
| `combinations.updateWithStatus` | `prestashop.api.combinations.updateWithStatus` | `destructive` | Change pricing, associations or visibility on a combination. |
| `contacts.create` | `prestashop.api.contacts.create` | `write` | Create a contact. Supply the writable fields from the shop schema. |
| `contacts.createWithStatus` | `prestashop.api.contacts.createWithStatus` | `destructive` | Change pricing, associations or visibility on a contact. |
| `contacts.get` | `prestashop.api.contacts.get` | `read` | Read a single contact by ID. |
| `contacts.list` | `prestashop.api.contacts.list` | `read` | List contacts by page or ID range. |
| `contacts.remove` | `prestashop.api.contacts.remove` | `destructive` | Delete a contact. |
| `contacts.update` | `prestashop.api.contacts.update` | `write` | Update a contact. Supply the writable fields from the shop schema. |
| `contacts.updateWithStatus` | `prestashop.api.contacts.updateWithStatus` | `destructive` | Change pricing, associations or visibility on a contact. |
| `contentManagementSystem.create` | `prestashop.api.contentManagementSystem.create` | `write` | Create a content. Supply the writable fields from the shop schema. Use contentManagementSystem.createWithStatus to change live settings. |
| `contentManagementSystem.createWithStatus` | `prestashop.api.contentManagementSystem.createWithStatus` | `destructive` | Create a content. Supply the writable fields from the shop schema. Allows changes to visibility, status or notifications. |
| `contentManagementSystem.get` | `prestashop.api.contentManagementSystem.get` | `read` | Read a single content by ID. |
| `contentManagementSystem.list` | `prestashop.api.contentManagementSystem.list` | `read` | List content management system by page or ID range. |
| `contentManagementSystem.remove` | `prestashop.api.contentManagementSystem.remove` | `destructive` | Delete a content. |
| `contentManagementSystem.update` | `prestashop.api.contentManagementSystem.update` | `write` | Update a content. Supply the writable fields from the shop schema. Use contentManagementSystem.updateWithStatus to change live settings. |
| `contentManagementSystem.updateWithStatus` | `prestashop.api.contentManagementSystem.updateWithStatus` | `destructive` | Update a content. Supply the writable fields from the shop schema. Allows changes to visibility, status or notifications. |
| `countries.create` | `prestashop.api.countries.create` | `write` | Create a country. Supply the writable fields from the shop schema. Use countries.createWithStatus to change live settings. |
| `countries.createWithStatus` | `prestashop.api.countries.createWithStatus` | `destructive` | Create a country. Supply the writable fields from the shop schema. Allows changes to visibility, status or notifications. |
| `countries.get` | `prestashop.api.countries.get` | `read` | Read a single country by ID. |
| `countries.list` | `prestashop.api.countries.list` | `read` | List countries by page or ID range. |
| `countries.remove` | `prestashop.api.countries.remove` | `destructive` | Delete a country. |
| `countries.update` | `prestashop.api.countries.update` | `write` | Update a country. Supply the writable fields from the shop schema. Use countries.updateWithStatus to change live settings. |
| `countries.updateWithStatus` | `prestashop.api.countries.updateWithStatus` | `destructive` | Update a country. Supply the writable fields from the shop schema. Allows changes to visibility, status or notifications. |
| `currencies.create` | `prestashop.api.currencies.create` | `destructive` | Create a currency. Supply the writable fields from the shop schema. Use currencies.createWithStatus to change live settings. |
| `currencies.get` | `prestashop.api.currencies.get` | `read` | Read a single currency by ID. |
| `currencies.list` | `prestashop.api.currencies.list` | `read` | List currencies by page or ID range. |
| `currencies.remove` | `prestashop.api.currencies.remove` | `destructive` | Delete a currency. |
| `currencies.update` | `prestashop.api.currencies.update` | `write` | Update a currency. Supply the writable fields from the shop schema. Use currencies.updateWithStatus to change live settings. |
| `currencies.updateWithStatus` | `prestashop.api.currencies.updateWithStatus` | `destructive` | Update a currency. Supply the writable fields from the shop schema. Allows changes to visibility, status or notifications. |
| `customerMessages.create` | `prestashop.api.customerMessages.create` | `destructive` | Create a customer message. Supply the writable fields from the shop schema. |
| `customerMessages.get` | `prestashop.api.customerMessages.get` | `read` | Read a single customer message by ID. |
| `customerMessages.list` | `prestashop.api.customerMessages.list` | `read` | List customer messages by page or ID range. |
| `customerMessages.remove` | `prestashop.api.customerMessages.remove` | `destructive` | Delete a customer message. |
| `customerMessages.update` | `prestashop.api.customerMessages.update` | `destructive` | Update a customer message. Supply the writable fields from the shop schema. |
| `customers.create` | `prestashop.api.customers.create` | `destructive` | Create a customer. Supply the writable fields from the shop schema. |
| `customers.get` | `prestashop.api.customers.get` | `read` | Read a single customer by ID. |
| `customers.list` | `prestashop.api.customers.list` | `read` | List customers by page or ID range. |
| `customers.remove` | `prestashop.api.customers.remove` | `destructive` | Delete a customer. |
| `customers.update` | `prestashop.api.customers.update` | `destructive` | Update a customer. Supply the writable fields from the shop schema. |
| `customerThreads.create` | `prestashop.api.customerThreads.create` | `destructive` | Create a customer thread. Supply the writable fields from the shop schema. |
| `customerThreads.get` | `prestashop.api.customerThreads.get` | `read` | Read a single customer thread by ID. |
| `customerThreads.list` | `prestashop.api.customerThreads.list` | `read` | List customer threads by page or ID range. |
| `customerThreads.remove` | `prestashop.api.customerThreads.remove` | `destructive` | Delete a customer thread. |
| `customerThreads.update` | `prestashop.api.customerThreads.update` | `destructive` | Update a customer thread. Supply the writable fields from the shop schema. |
| `customizations.create` | `prestashop.api.customizations.create` | `destructive` | Create a customization. Supply the writable fields from the shop schema. |
| `customizations.get` | `prestashop.api.customizations.get` | `read` | Read a single customization by ID. |
| `customizations.list` | `prestashop.api.customizations.list` | `read` | List customizations by page or ID range. |
| `customizations.remove` | `prestashop.api.customizations.remove` | `destructive` | Delete a customization. |
| `customizations.update` | `prestashop.api.customizations.update` | `write` | Update a customization. Supply the writable fields from the shop schema. |
| `customizations.updateWithStatus` | `prestashop.api.customizations.updateWithStatus` | `destructive` | Change pricing, associations or visibility on a customization. |
| `deliveries.create` | `prestashop.api.deliveries.create` | `destructive` | Create a delivery. Supply the writable fields from the shop schema. |
| `deliveries.get` | `prestashop.api.deliveries.get` | `read` | Read a single delivery by ID. |
| `deliveries.list` | `prestashop.api.deliveries.list` | `read` | List deliveries by page or ID range. |
| `deliveries.remove` | `prestashop.api.deliveries.remove` | `destructive` | Delete a delivery. |
| `deliveries.update` | `prestashop.api.deliveries.update` | `destructive` | Update a delivery. Supply the writable fields from the shop schema. |
| `groups.create` | `prestashop.api.groups.create` | `write` | Create a group. Supply the writable fields from the shop schema. |
| `groups.createWithStatus` | `prestashop.api.groups.createWithStatus` | `destructive` | Change pricing, associations or visibility on a group. |
| `groups.get` | `prestashop.api.groups.get` | `read` | Read a single group by ID. |
| `groups.list` | `prestashop.api.groups.list` | `read` | List groups by page or ID range. |
| `groups.remove` | `prestashop.api.groups.remove` | `destructive` | Delete a group. |
| `groups.update` | `prestashop.api.groups.update` | `write` | Update a group. Supply the writable fields from the shop schema. |
| `groups.updateWithStatus` | `prestashop.api.groups.updateWithStatus` | `destructive` | Change pricing, associations or visibility on a group. |
| `guests.create` | `prestashop.api.guests.create` | `write` | Create a guest. Supply the writable fields from the shop schema. |
| `guests.createWithStatus` | `prestashop.api.guests.createWithStatus` | `destructive` | Change pricing, associations or visibility on a guest. |
| `guests.get` | `prestashop.api.guests.get` | `read` | Read a single guest by ID. |
| `guests.list` | `prestashop.api.guests.list` | `read` | List guests by page or ID range. |
| `guests.remove` | `prestashop.api.guests.remove` | `destructive` | Delete a guest. |
| `guests.update` | `prestashop.api.guests.update` | `write` | Update a guest. Supply the writable fields from the shop schema. |
| `guests.updateWithStatus` | `prestashop.api.guests.updateWithStatus` | `destructive` | Change pricing, associations or visibility on a guest. |
| `images.addProductImage` | `prestashop.api.images.addProductImage` | `write` | Attach a product image that can appear immediately on the storefront. |
| `images.getProductImage` | `prestashop.api.images.getProductImage` | `read` | Download a product image at its original size. |
| `imageTypes.create` | `prestashop.api.imageTypes.create` | `write` | Create a image type. Supply the writable fields from the shop schema. |
| `imageTypes.createWithStatus` | `prestashop.api.imageTypes.createWithStatus` | `destructive` | Change pricing, associations or visibility on a image type. |
| `imageTypes.get` | `prestashop.api.imageTypes.get` | `read` | Read a single image type by ID. |
| `imageTypes.list` | `prestashop.api.imageTypes.list` | `read` | List image types by page or ID range. |
| `imageTypes.remove` | `prestashop.api.imageTypes.remove` | `destructive` | Delete a image type. |
| `imageTypes.update` | `prestashop.api.imageTypes.update` | `write` | Update a image type. Supply the writable fields from the shop schema. |
| `imageTypes.updateWithStatus` | `prestashop.api.imageTypes.updateWithStatus` | `destructive` | Change pricing, associations or visibility on a image type. |
| `languages.create` | `prestashop.api.languages.create` | `write` | Create a language. Supply the writable fields from the shop schema. Use languages.createWithStatus to change live settings. |
| `languages.createWithStatus` | `prestashop.api.languages.createWithStatus` | `destructive` | Create a language. Supply the writable fields from the shop schema. Allows changes to visibility, status or notifications. |
| `languages.get` | `prestashop.api.languages.get` | `read` | Read a single language by ID. |
| `languages.list` | `prestashop.api.languages.list` | `read` | List languages by page or ID range. |
| `languages.remove` | `prestashop.api.languages.remove` | `destructive` | Delete a language. |
| `languages.update` | `prestashop.api.languages.update` | `write` | Update a language. Supply the writable fields from the shop schema. Use languages.updateWithStatus to change live settings. |
| `languages.updateWithStatus` | `prestashop.api.languages.updateWithStatus` | `destructive` | Update a language. Supply the writable fields from the shop schema. Allows changes to visibility, status or notifications. |
| `manufacturers.create` | `prestashop.api.manufacturers.create` | `write` | Create a manufacturer. Supply the writable fields from the shop schema. Use manufacturers.createWithStatus to change live settings. |
| `manufacturers.createWithStatus` | `prestashop.api.manufacturers.createWithStatus` | `destructive` | Create a manufacturer. Supply the writable fields from the shop schema. Allows changes to visibility, status or notifications. |
| `manufacturers.get` | `prestashop.api.manufacturers.get` | `read` | Read a single manufacturer by ID. |
| `manufacturers.list` | `prestashop.api.manufacturers.list` | `read` | List manufacturers by page or ID range. |
| `manufacturers.remove` | `prestashop.api.manufacturers.remove` | `destructive` | Delete a manufacturer. |
| `manufacturers.update` | `prestashop.api.manufacturers.update` | `write` | Update a manufacturer. Supply the writable fields from the shop schema. Use manufacturers.updateWithStatus to change live settings. |
| `manufacturers.updateWithStatus` | `prestashop.api.manufacturers.updateWithStatus` | `destructive` | Update a manufacturer. Supply the writable fields from the shop schema. Allows changes to visibility, status or notifications. |
| `messages.create` | `prestashop.api.messages.create` | `destructive` | Create a message. Supply the writable fields from the shop schema. |
| `messages.get` | `prestashop.api.messages.get` | `read` | Read a single message by ID. |
| `messages.list` | `prestashop.api.messages.list` | `read` | List messages by page or ID range. |
| `messages.remove` | `prestashop.api.messages.remove` | `destructive` | Delete a message. |
| `messages.update` | `prestashop.api.messages.update` | `destructive` | Update a message. Supply the writable fields from the shop schema. |
| `orderCarriers.create` | `prestashop.api.orderCarriers.create` | `destructive` | Create a order carrier. Supply the writable fields from the shop schema. |
| `orderCarriers.get` | `prestashop.api.orderCarriers.get` | `read` | Read a single order carrier by ID. |
| `orderCarriers.list` | `prestashop.api.orderCarriers.list` | `read` | List order carriers by page or ID range. |
| `orderCarriers.remove` | `prestashop.api.orderCarriers.remove` | `destructive` | Delete a order carrier. |
| `orderCarriers.update` | `prestashop.api.orderCarriers.update` | `destructive` | Update a order carrier. Supply the writable fields from the shop schema. |
| `orderCartRules.create` | `prestashop.api.orderCartRules.create` | `destructive` | Create a order cart rule. Supply the writable fields from the shop schema. |
| `orderCartRules.get` | `prestashop.api.orderCartRules.get` | `read` | Read a single order cart rule by ID. |
| `orderCartRules.list` | `prestashop.api.orderCartRules.list` | `read` | List order cart rules by page or ID range. |
| `orderCartRules.remove` | `prestashop.api.orderCartRules.remove` | `destructive` | Delete a order cart rule. |
| `orderCartRules.update` | `prestashop.api.orderCartRules.update` | `destructive` | Update a order cart rule. Supply the writable fields from the shop schema. |
| `orderDetails.create` | `prestashop.api.orderDetails.create` | `destructive` | Create a order detail. Supply the writable fields from the shop schema. |
| `orderDetails.get` | `prestashop.api.orderDetails.get` | `read` | Read a single order detail by ID. |
| `orderDetails.list` | `prestashop.api.orderDetails.list` | `read` | List order details by page or ID range. |
| `orderDetails.remove` | `prestashop.api.orderDetails.remove` | `destructive` | Delete a order detail. |
| `orderDetails.update` | `prestashop.api.orderDetails.update` | `destructive` | Update a order detail. Supply the writable fields from the shop schema. |
| `orderHistories.create` | `prestashop.api.orderHistories.create` | `destructive` | Create a order history. Supply the writable fields from the shop schema. |
| `orderHistories.get` | `prestashop.api.orderHistories.get` | `read` | Read a single order history by ID. |
| `orderHistories.list` | `prestashop.api.orderHistories.list` | `read` | List order histories by page or ID range. |
| `orderHistories.remove` | `prestashop.api.orderHistories.remove` | `destructive` | Delete a order history. |
| `orderHistories.update` | `prestashop.api.orderHistories.update` | `destructive` | Update a order history. Supply the writable fields from the shop schema. |
| `orderInvoices.create` | `prestashop.api.orderInvoices.create` | `destructive` | Create a order invoice. Supply the writable fields from the shop schema. |
| `orderInvoices.get` | `prestashop.api.orderInvoices.get` | `read` | Read a single order invoice by ID. |
| `orderInvoices.list` | `prestashop.api.orderInvoices.list` | `read` | List order invoices by page or ID range. |
| `orderInvoices.remove` | `prestashop.api.orderInvoices.remove` | `destructive` | Delete a order invoice. |
| `orderInvoices.update` | `prestashop.api.orderInvoices.update` | `destructive` | Update a order invoice. Supply the writable fields from the shop schema. |
| `orderReturns.create` | `prestashop.api.orderReturns.create` | `destructive` | Create a order return. Supply the writable fields from the shop schema. |
| `orderReturns.get` | `prestashop.api.orderReturns.get` | `read` | Read a single order return by ID. |
| `orderReturns.list` | `prestashop.api.orderReturns.list` | `read` | List order returns by page or ID range. |
| `orderReturns.remove` | `prestashop.api.orderReturns.remove` | `destructive` | Delete a order return. |
| `orderReturns.update` | `prestashop.api.orderReturns.update` | `destructive` | Update a order return. Supply the writable fields from the shop schema. |
| `orders.create` | `prestashop.api.orders.create` | `destructive` | Create a order. Supply the writable fields from the shop schema. |
| `orders.get` | `prestashop.api.orders.get` | `read` | Read a single order by ID. |
| `orders.list` | `prestashop.api.orders.list` | `read` | List orders by page or ID range. |
| `orders.remove` | `prestashop.api.orders.remove` | `destructive` | Delete a order. |
| `orders.update` | `prestashop.api.orders.update` | `destructive` | Update a order. Supply the writable fields from the shop schema. |
| `orderSlip.create` | `prestashop.api.orderSlip.create` | `destructive` | Create a order slip. Supply the writable fields from the shop schema. |
| `orderSlip.get` | `prestashop.api.orderSlip.get` | `read` | Read a single order slip by ID. |
| `orderSlip.list` | `prestashop.api.orderSlip.list` | `read` | List order slip by page or ID range. |
| `orderSlip.remove` | `prestashop.api.orderSlip.remove` | `destructive` | Delete a order slip. |
| `orderSlip.update` | `prestashop.api.orderSlip.update` | `destructive` | Update a order slip. Supply the writable fields from the shop schema. |
| `orderStates.create` | `prestashop.api.orderStates.create` | `destructive` | Create a order state. Supply the writable fields from the shop schema. |
| `orderStates.get` | `prestashop.api.orderStates.get` | `read` | Read a single order state by ID. |
| `orderStates.list` | `prestashop.api.orderStates.list` | `read` | List order states by page or ID range. |
| `orderStates.remove` | `prestashop.api.orderStates.remove` | `destructive` | Delete a order state. |
| `orderStates.update` | `prestashop.api.orderStates.update` | `destructive` | Update a order state. Supply the writable fields from the shop schema. |
| `priceRanges.create` | `prestashop.api.priceRanges.create` | `write` | Create a price range. Supply the writable fields from the shop schema. |
| `priceRanges.createWithStatus` | `prestashop.api.priceRanges.createWithStatus` | `destructive` | Change pricing, associations or visibility on a price range. |
| `priceRanges.get` | `prestashop.api.priceRanges.get` | `read` | Read a single price range by ID. |
| `priceRanges.list` | `prestashop.api.priceRanges.list` | `read` | List price ranges by page or ID range. |
| `priceRanges.remove` | `prestashop.api.priceRanges.remove` | `destructive` | Delete a price range. |
| `priceRanges.update` | `prestashop.api.priceRanges.update` | `write` | Update a price range. Supply the writable fields from the shop schema. |
| `priceRanges.updateWithStatus` | `prestashop.api.priceRanges.updateWithStatus` | `destructive` | Change pricing, associations or visibility on a price range. |
| `productCustomizationFields.create` | `prestashop.api.productCustomizationFields.create` | `write` | Create a customization field. Supply the writable fields from the shop schema. |
| `productCustomizationFields.createWithStatus` | `prestashop.api.productCustomizationFields.createWithStatus` | `destructive` | Change pricing, associations or visibility on a customization field. |
| `productCustomizationFields.get` | `prestashop.api.productCustomizationFields.get` | `read` | Read a single customization field by ID. |
| `productCustomizationFields.list` | `prestashop.api.productCustomizationFields.list` | `read` | List product customization fields by page or ID range. |
| `productCustomizationFields.remove` | `prestashop.api.productCustomizationFields.remove` | `destructive` | Delete a customization field. |
| `productCustomizationFields.update` | `prestashop.api.productCustomizationFields.update` | `write` | Update a customization field. Supply the writable fields from the shop schema. |
| `productCustomizationFields.updateWithStatus` | `prestashop.api.productCustomizationFields.updateWithStatus` | `destructive` | Change pricing, associations or visibility on a customization field. |
| `productFeatures.create` | `prestashop.api.productFeatures.create` | `write` | Create a product feature. Supply the writable fields from the shop schema. |
| `productFeatures.createWithStatus` | `prestashop.api.productFeatures.createWithStatus` | `destructive` | Change pricing, associations or visibility on a product feature. |
| `productFeatures.get` | `prestashop.api.productFeatures.get` | `read` | Read a single product feature by ID. |
| `productFeatures.list` | `prestashop.api.productFeatures.list` | `read` | List product features by page or ID range. |
| `productFeatures.remove` | `prestashop.api.productFeatures.remove` | `destructive` | Delete a product feature. |
| `productFeatures.update` | `prestashop.api.productFeatures.update` | `write` | Update a product feature. Supply the writable fields from the shop schema. |
| `productFeatures.updateWithStatus` | `prestashop.api.productFeatures.updateWithStatus` | `destructive` | Change pricing, associations or visibility on a product feature. |
| `productFeatureValues.create` | `prestashop.api.productFeatureValues.create` | `write` | Create a product feature value. Supply the writable fields from the shop schema. |
| `productFeatureValues.createWithStatus` | `prestashop.api.productFeatureValues.createWithStatus` | `destructive` | Change pricing, associations or visibility on a product feature value. |
| `productFeatureValues.get` | `prestashop.api.productFeatureValues.get` | `read` | Read a single product feature value by ID. |
| `productFeatureValues.list` | `prestashop.api.productFeatureValues.list` | `read` | List product feature values by page or ID range. |
| `productFeatureValues.remove` | `prestashop.api.productFeatureValues.remove` | `destructive` | Delete a product feature value. |
| `productFeatureValues.update` | `prestashop.api.productFeatureValues.update` | `write` | Update a product feature value. Supply the writable fields from the shop schema. |
| `productFeatureValues.updateWithStatus` | `prestashop.api.productFeatureValues.updateWithStatus` | `destructive` | Change pricing, associations or visibility on a product feature value. |
| `productOptions.create` | `prestashop.api.productOptions.create` | `write` | Create a product option. Supply the writable fields from the shop schema. |
| `productOptions.createWithStatus` | `prestashop.api.productOptions.createWithStatus` | `destructive` | Change pricing, associations or visibility on a product option. |
| `productOptions.get` | `prestashop.api.productOptions.get` | `read` | Read a single product option by ID. |
| `productOptions.list` | `prestashop.api.productOptions.list` | `read` | List product options by page or ID range. |
| `productOptions.remove` | `prestashop.api.productOptions.remove` | `destructive` | Delete a product option. |
| `productOptions.update` | `prestashop.api.productOptions.update` | `write` | Update a product option. Supply the writable fields from the shop schema. |
| `productOptions.updateWithStatus` | `prestashop.api.productOptions.updateWithStatus` | `destructive` | Change pricing, associations or visibility on a product option. |
| `productOptionValues.create` | `prestashop.api.productOptionValues.create` | `write` | Create a product option value. Supply the writable fields from the shop schema. |
| `productOptionValues.createWithStatus` | `prestashop.api.productOptionValues.createWithStatus` | `destructive` | Change pricing, associations or visibility on a product option value. |
| `productOptionValues.get` | `prestashop.api.productOptionValues.get` | `read` | Read a single product option value by ID. |
| `productOptionValues.list` | `prestashop.api.productOptionValues.list` | `read` | List product option values by page or ID range. |
| `productOptionValues.remove` | `prestashop.api.productOptionValues.remove` | `destructive` | Delete a product option value. |
| `productOptionValues.update` | `prestashop.api.productOptionValues.update` | `write` | Update a product option value. Supply the writable fields from the shop schema. |
| `productOptionValues.updateWithStatus` | `prestashop.api.productOptionValues.updateWithStatus` | `destructive` | Change pricing, associations or visibility on a product option value. |
| `products.create` | `prestashop.api.products.create` | `write` | Create a product. Supply the writable fields from the shop schema. Use products.createWithStatus to change live settings. |
| `products.createWithStatus` | `prestashop.api.products.createWithStatus` | `destructive` | Create a product. Supply the writable fields from the shop schema. Allows changes to visibility, status or notifications. |
| `products.get` | `prestashop.api.products.get` | `read` | Read a single product by ID. |
| `products.list` | `prestashop.api.products.list` | `read` | List products by page or ID range. |
| `products.remove` | `prestashop.api.products.remove` | `destructive` | Delete a product. |
| `products.update` | `prestashop.api.products.update` | `write` | Update a product. Supply the writable fields from the shop schema. Use products.updateWithStatus to change live settings. |
| `products.updateWithStatus` | `prestashop.api.products.updateWithStatus` | `destructive` | Update a product. Supply the writable fields from the shop schema. Allows changes to visibility, status or notifications. |
| `productSuppliers.create` | `prestashop.api.productSuppliers.create` | `write` | Create a product supplier. Supply the writable fields from the shop schema. |
| `productSuppliers.createWithStatus` | `prestashop.api.productSuppliers.createWithStatus` | `destructive` | Change pricing, associations or visibility on a product supplier. |
| `productSuppliers.get` | `prestashop.api.productSuppliers.get` | `read` | Read a single product supplier by ID. |
| `productSuppliers.list` | `prestashop.api.productSuppliers.list` | `read` | List product suppliers by page or ID range. |
| `productSuppliers.remove` | `prestashop.api.productSuppliers.remove` | `destructive` | Delete a product supplier. |
| `productSuppliers.update` | `prestashop.api.productSuppliers.update` | `write` | Update a product supplier. Supply the writable fields from the shop schema. |
| `productSuppliers.updateWithStatus` | `prestashop.api.productSuppliers.updateWithStatus` | `destructive` | Change pricing, associations or visibility on a product supplier. |
| `shopGroups.create` | `prestashop.api.shopGroups.create` | `destructive` | Create a shop group. Supply the writable fields from the shop schema. |
| `shopGroups.get` | `prestashop.api.shopGroups.get` | `read` | Read a single shop group by ID. |
| `shopGroups.list` | `prestashop.api.shopGroups.list` | `read` | List shop groups by page or ID range. |
| `shopGroups.remove` | `prestashop.api.shopGroups.remove` | `destructive` | Delete a shop group. |
| `shopGroups.update` | `prestashop.api.shopGroups.update` | `destructive` | Update a shop group. Supply the writable fields from the shop schema. |
| `shops.create` | `prestashop.api.shops.create` | `destructive` | Create a shop. Supply the writable fields from the shop schema. |
| `shops.get` | `prestashop.api.shops.get` | `read` | Read a single shop by ID. |
| `shops.list` | `prestashop.api.shops.list` | `read` | List shops by page or ID range. |
| `shops.remove` | `prestashop.api.shops.remove` | `destructive` | Delete a shop. |
| `shops.update` | `prestashop.api.shops.update` | `destructive` | Update a shop. Supply the writable fields from the shop schema. |
| `shopUrls.create` | `prestashop.api.shopUrls.create` | `destructive` | Create a shop url. Supply the writable fields from the shop schema. |
| `shopUrls.get` | `prestashop.api.shopUrls.get` | `read` | Read a single shop url by ID. |
| `shopUrls.list` | `prestashop.api.shopUrls.list` | `read` | List shop urls by page or ID range. |
| `shopUrls.remove` | `prestashop.api.shopUrls.remove` | `destructive` | Delete a shop url. |
| `shopUrls.update` | `prestashop.api.shopUrls.update` | `destructive` | Update a shop url. Supply the writable fields from the shop schema. |
| `specificPriceRules.create` | `prestashop.api.specificPriceRules.create` | `destructive` | Create a specific price rule. Supply the writable fields from the shop schema. |
| `specificPriceRules.get` | `prestashop.api.specificPriceRules.get` | `read` | Read a single specific price rule by ID. |
| `specificPriceRules.list` | `prestashop.api.specificPriceRules.list` | `read` | List specific price rules by page or ID range. |
| `specificPriceRules.remove` | `prestashop.api.specificPriceRules.remove` | `destructive` | Delete a specific price rule. |
| `specificPriceRules.update` | `prestashop.api.specificPriceRules.update` | `destructive` | Update a specific price rule. Supply the writable fields from the shop schema. |
| `specificPrices.create` | `prestashop.api.specificPrices.create` | `destructive` | Create a specific price. Supply the writable fields from the shop schema. |
| `specificPrices.get` | `prestashop.api.specificPrices.get` | `read` | Read a single specific price by ID. |
| `specificPrices.list` | `prestashop.api.specificPrices.list` | `read` | List specific prices by page or ID range. |
| `specificPrices.remove` | `prestashop.api.specificPrices.remove` | `destructive` | Delete a specific price. |
| `specificPrices.update` | `prestashop.api.specificPrices.update` | `destructive` | Update a specific price. Supply the writable fields from the shop schema. |
| `states.create` | `prestashop.api.states.create` | `write` | Create a state. Supply the writable fields from the shop schema. Use states.createWithStatus to change live settings. |
| `states.createWithStatus` | `prestashop.api.states.createWithStatus` | `destructive` | Create a state. Supply the writable fields from the shop schema. Allows changes to visibility, status or notifications. |
| `states.get` | `prestashop.api.states.get` | `read` | Read a single state by ID. |
| `states.list` | `prestashop.api.states.list` | `read` | List states by page or ID range. |
| `states.remove` | `prestashop.api.states.remove` | `destructive` | Delete a state. |
| `states.update` | `prestashop.api.states.update` | `write` | Update a state. Supply the writable fields from the shop schema. Use states.updateWithStatus to change live settings. |
| `states.updateWithStatus` | `prestashop.api.states.updateWithStatus` | `destructive` | Update a state. Supply the writable fields from the shop schema. Allows changes to visibility, status or notifications. |
| `stockAvailables.get` | `prestashop.api.stockAvailables.get` | `read` | Read a single stock available by ID. |
| `stockAvailables.list` | `prestashop.api.stockAvailables.list` | `read` | List stock availables by page or ID range. |
| `stockAvailables.update` | `prestashop.api.stockAvailables.update` | `destructive` | Update a stock available. Supply the writable fields from the shop schema. |
| `stockMovementReasons.create` | `prestashop.api.stockMovementReasons.create` | `write` | Create a stock movement reason. Supply the writable fields from the shop schema. |
| `stockMovementReasons.createWithStatus` | `prestashop.api.stockMovementReasons.createWithStatus` | `destructive` | Change pricing, associations or visibility on a stock movement reason. |
| `stockMovementReasons.get` | `prestashop.api.stockMovementReasons.get` | `read` | Read a single stock movement reason by ID. |
| `stockMovementReasons.list` | `prestashop.api.stockMovementReasons.list` | `read` | List stock movement reasons by page or ID range. |
| `stockMovementReasons.remove` | `prestashop.api.stockMovementReasons.remove` | `destructive` | Delete a stock movement reason. |
| `stockMovementReasons.update` | `prestashop.api.stockMovementReasons.update` | `write` | Update a stock movement reason. Supply the writable fields from the shop schema. |
| `stockMovementReasons.updateWithStatus` | `prestashop.api.stockMovementReasons.updateWithStatus` | `destructive` | Change pricing, associations or visibility on a stock movement reason. |
| `stockMovements.get` | `prestashop.api.stockMovements.get` | `read` | Read a single stock mvt by ID. |
| `stockMovements.list` | `prestashop.api.stockMovements.list` | `read` | List stock movements by page or ID range. |
| `stocks.get` | `prestashop.api.stocks.get` | `read` | Read a single stock by ID. |
| `stocks.list` | `prestashop.api.stocks.list` | `read` | List stocks by page or ID range. |
| `stores.create` | `prestashop.api.stores.create` | `destructive` | Create a store. Supply the writable fields from the shop schema. |
| `stores.get` | `prestashop.api.stores.get` | `read` | Read a single store by ID. |
| `stores.list` | `prestashop.api.stores.list` | `read` | List stores by page or ID range. |
| `stores.remove` | `prestashop.api.stores.remove` | `destructive` | Delete a store. |
| `stores.update` | `prestashop.api.stores.update` | `write` | Update a store. Supply the writable fields from the shop schema. Use stores.updateWithStatus to change live settings. |
| `stores.updateWithStatus` | `prestashop.api.stores.updateWithStatus` | `destructive` | Update a store. Supply the writable fields from the shop schema. Allows changes to visibility, status or notifications. |
| `suppliers.create` | `prestashop.api.suppliers.create` | `write` | Create a supplier. Supply the writable fields from the shop schema. Use suppliers.createWithStatus to change live settings. |
| `suppliers.createWithStatus` | `prestashop.api.suppliers.createWithStatus` | `destructive` | Create a supplier. Supply the writable fields from the shop schema. Allows changes to visibility, status or notifications. |
| `suppliers.get` | `prestashop.api.suppliers.get` | `read` | Read a single supplier by ID. |
| `suppliers.list` | `prestashop.api.suppliers.list` | `read` | List suppliers by page or ID range. |
| `suppliers.remove` | `prestashop.api.suppliers.remove` | `destructive` | Delete a supplier. |
| `suppliers.update` | `prestashop.api.suppliers.update` | `write` | Update a supplier. Supply the writable fields from the shop schema. Use suppliers.updateWithStatus to change live settings. |
| `suppliers.updateWithStatus` | `prestashop.api.suppliers.updateWithStatus` | `destructive` | Update a supplier. Supply the writable fields from the shop schema. Allows changes to visibility, status or notifications. |
| `tags.create` | `prestashop.api.tags.create` | `write` | Create a tag. Supply the writable fields from the shop schema. |
| `tags.createWithStatus` | `prestashop.api.tags.createWithStatus` | `destructive` | Change pricing, associations or visibility on a tag. |
| `tags.get` | `prestashop.api.tags.get` | `read` | Read a single tag by ID. |
| `tags.list` | `prestashop.api.tags.list` | `read` | List tags by page or ID range. |
| `tags.remove` | `prestashop.api.tags.remove` | `destructive` | Delete a tag. |
| `tags.update` | `prestashop.api.tags.update` | `write` | Update a tag. Supply the writable fields from the shop schema. |
| `tags.updateWithStatus` | `prestashop.api.tags.updateWithStatus` | `destructive` | Change pricing, associations or visibility on a tag. |
| `taxes.create` | `prestashop.api.taxes.create` | `destructive` | Create a tax. Supply the writable fields from the shop schema. |
| `taxes.get` | `prestashop.api.taxes.get` | `read` | Read a single tax by ID. |
| `taxes.list` | `prestashop.api.taxes.list` | `read` | List taxes by page or ID range. |
| `taxes.remove` | `prestashop.api.taxes.remove` | `destructive` | Delete a tax. |
| `taxes.update` | `prestashop.api.taxes.update` | `destructive` | Update a tax. Supply the writable fields from the shop schema. |
| `taxRuleGroups.create` | `prestashop.api.taxRuleGroups.create` | `destructive` | Create a tax rule group. Supply the writable fields from the shop schema. |
| `taxRuleGroups.get` | `prestashop.api.taxRuleGroups.get` | `read` | Read a single tax rule group by ID. |
| `taxRuleGroups.list` | `prestashop.api.taxRuleGroups.list` | `read` | List tax rule groups by page or ID range. |
| `taxRuleGroups.remove` | `prestashop.api.taxRuleGroups.remove` | `destructive` | Delete a tax rule group. |
| `taxRuleGroups.update` | `prestashop.api.taxRuleGroups.update` | `destructive` | Update a tax rule group. Supply the writable fields from the shop schema. |
| `taxRules.create` | `prestashop.api.taxRules.create` | `destructive` | Create a tax rule. Supply the writable fields from the shop schema. |
| `taxRules.get` | `prestashop.api.taxRules.get` | `read` | Read a single tax rule by ID. |
| `taxRules.list` | `prestashop.api.taxRules.list` | `read` | List tax rules by page or ID range. |
| `taxRules.remove` | `prestashop.api.taxRules.remove` | `destructive` | Delete a tax rule. |
| `taxRules.update` | `prestashop.api.taxRules.update` | `destructive` | Update a tax rule. Supply the writable fields from the shop schema. |
| `warehouses.create` | `prestashop.api.warehouses.create` | `write` | Create a warehouse. Supply the writable fields from the shop schema. |
| `warehouses.createWithStatus` | `prestashop.api.warehouses.createWithStatus` | `destructive` | Change pricing, associations or visibility on a warehouse. |
| `warehouses.get` | `prestashop.api.warehouses.get` | `read` | Read a single warehouse by ID. |
| `warehouses.list` | `prestashop.api.warehouses.list` | `read` | List warehouses by page or ID range. |
| `warehouses.update` | `prestashop.api.warehouses.update` | `write` | Update a warehouse. Supply the writable fields from the shop schema. |
| `warehouses.updateWithStatus` | `prestashop.api.warehouses.updateWithStatus` | `destructive` | Change pricing, associations or visibility on a warehouse. |
| `weightRanges.create` | `prestashop.api.weightRanges.create` | `write` | Create a weight range. Supply the writable fields from the shop schema. |
| `weightRanges.createWithStatus` | `prestashop.api.weightRanges.createWithStatus` | `destructive` | Change pricing, associations or visibility on a weight range. |
| `weightRanges.get` | `prestashop.api.weightRanges.get` | `read` | Read a single weight range by ID. |
| `weightRanges.list` | `prestashop.api.weightRanges.list` | `read` | List weight ranges by page or ID range. |
| `weightRanges.remove` | `prestashop.api.weightRanges.remove` | `destructive` | Delete a weight range. |
| `weightRanges.update` | `prestashop.api.weightRanges.update` | `write` | Update a weight range. Supply the writable fields from the shop schema. |
| `weightRanges.updateWithStatus` | `prestashop.api.weightRanges.updateWithStatus` | `destructive` | Change pricing, associations or visibility on a weight range. |
| `zones.create` | `prestashop.api.zones.create` | `write` | Create a zone. Supply the writable fields from the shop schema. Use zones.createWithStatus to change live settings. |
| `zones.createWithStatus` | `prestashop.api.zones.createWithStatus` | `destructive` | Create a zone. Supply the writable fields from the shop schema. Allows changes to visibility, status or notifications. |
| `zones.get` | `prestashop.api.zones.get` | `read` | Read a single zone by ID. |
| `zones.list` | `prestashop.api.zones.list` | `read` | List zones by page or ID range. |
| `zones.remove` | `prestashop.api.zones.remove` | `destructive` | Delete a zone. |
| `zones.update` | `prestashop.api.zones.update` | `write` | Update a zone. Supply the writable fields from the shop schema. Use zones.updateWithStatus to change live settings. |
| `zones.updateWithStatus` | `prestashop.api.zones.updateWithStatus` | `destructive` | Update a zone. Supply the writable fields from the shop schema. Allows changes to visibility, status or notifications. |

## Auth

On PrestaShop 9.0 or later, enable the webservice in Advanced Parameters, Webservice.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/prestashop

## License

Apache-2.0
