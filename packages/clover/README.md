# @corsair-dev/clover

Manage Clover merchants through 231 operations and receive merchant notifications.

## Install

```bash
pnpm add @corsair-dev/clover
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `activate.create` | `clover.api.activate.create` | `destructive` | Create and activate physical and virtual gift card. Clover POST /v1/activate. |
| `address.get` | `clover.api.address.get` | `read` | Get a merchant's address. Clover GET /v3/merchants/{mId}/address. |
| `atomicOrders.createCheckouts` | `clover.api.atomicOrders.createCheckouts` | `write` | Checkout an atomic order. Clover POST /v3/merchants/{mId}/atomic_order/checkouts. |
| `atomicOrders.createOrders` | `clover.api.atomicOrders.createOrders` | `write` | Create an atomic order. Clover POST /v3/merchants/{mId}/atomic_order/orders. |
| `attributes.create` | `clover.api.attributes.create` | `write` | Create an attribute. Clover POST /v3/merchants/{mId}/attributes. |
| `attributes.createOptions` | `clover.api.attributes.createOptions` | `write` | Create an option. Clover POST /v3/merchants/{mId}/attributes/{attributeId}/options. |
| `attributes.delete` | `clover.api.attributes.delete` | `destructive` | Delete a single attribute. Clover DELETE /v3/merchants/{mId}/attributes/{attributeId}. |
| `attributes.deleteOption` | `clover.api.attributes.deleteOption` | `destructive` | Delete an option. Clover DELETE /v3/merchants/{mId}/attributes/{attributeId}/options/{optionId}. |
| `attributes.get` | `clover.api.attributes.get` | `read` | Get a single attribute. Clover GET /v3/merchants/{mId}/attributes/{attributeId}. |
| `attributes.getOption` | `clover.api.attributes.getOption` | `read` | Get an attribute and option by ID. Clover GET /v3/merchants/{mId}/attributes/{attributeId}/options/{optionId}. |
| `attributes.list` | `clover.api.attributes.list` | `read` | Get all attributes. Clover GET /v3/merchants/{mId}/attributes. |
| `attributes.listOptions` | `clover.api.attributes.listOptions` | `read` | Get all options for an attribute. Clover GET /v3/merchants/{mId}/attributes/{attributeId}/options. |
| `attributes.update` | `clover.api.attributes.update` | `write` | Update a single attribute. Clover POST /v3/merchants/{mId}/attributes/{attributeId}. |
| `attributes.updateOption` | `clover.api.attributes.updateOption` | `write` | Update an option. Clover POST /v3/merchants/{mId}/attributes/{attributeId}/options/{optionId}. |
| `authorizations.create` | `clover.api.authorizations.create` | `destructive` | Create an authorization on a Payment. Clover POST /v3/merchants/{mId}/authorizations. |
| `authorizations.delete` | `clover.api.authorizations.delete` | `destructive` | Delete an authorization. Clover DELETE /v3/merchants/{mId}/authorizations/{authId}. |
| `authorizations.get` | `clover.api.authorizations.get` | `read` | Get a single authorization. Clover GET /v3/merchants/{mId}/authorizations/{authId}. |
| `authorizations.list` | `clover.api.authorizations.list` | `read` | Get all authorizations. Clover GET /v3/merchants/{mId}/authorizations. |
| `authorizations.update` | `clover.api.authorizations.update` | `destructive` | Update an authorization. Clover POST /v3/merchants/{mId}/authorizations/{authId}. |
| `balanceInquiry.create` | `clover.api.balanceInquiry.create` | `read` | Request gift card balance. Clover POST /v1/balance_inquiry. |
| `bulkItems.create` | `clover.api.bulkItems.create` | `write` | Create multiple inventory items. Clover POST /v3/merchants/{mId}/bulk_items. |
| `bulkItems.update` | `clover.api.bulkItems.update` | `write` | Update existing inventory items. Clover PUT /v3/merchants/{mId}/bulk_items. |
| `cashEvents.list` | `clover.api.cashEvents.list` | `read` | Get all cash events. Clover GET /v3/merchants/{mId}/cash_events. |
| `cashout.create` | `clover.api.cashout.create` | `destructive` | Request cashout of gift card balance. Clover POST /v1/cashout. |
| `categories.create` | `clover.api.categories.create` | `write` | Create an item category. Clover POST /v3/merchants/{mId}/categories. |
| `categories.createBulkSortOrders` | `clover.api.categories.createBulkSortOrders` | `write` | Update the order for categories on the menu at a time, up to 1000 categories. Clover POST /v3/merchants/{mId}/categories/bulk_sort_orders. |
| `categories.createSubCategories` | `clover.api.categories.createSubCategories` | `write` | Create a Subcategory. Clover POST /v3/merchants/{mId}/categories/{categoryId}/sub_categories. |
| `categories.delete` | `clover.api.categories.delete` | `destructive` | Delete a single item category. Clover DELETE /v3/merchants/{mId}/categories/{catId}. |
| `categories.deleteMany` | `clover.api.categories.deleteMany` | `destructive` | Delete categories. Clover DELETE /v3/merchants/{mId}/categories. |
| `categories.deleteSubcategory` | `clover.api.categories.deleteSubcategory` | `destructive` | Delete a Subcategory. Clover DELETE /v3/merchants/{mId}/categories/{subcatid}. |
| `categories.get` | `clover.api.categories.get` | `read` | Get a category. Clover GET /v3/merchants/{mId}/categories/{catId}. |
| `categories.getCategoryDetailsWithSubcategories` | `clover.api.categories.getCategoryDetailsWithSubcategories` | `read` | View subcategories in a category. Clover GET /v3/merchants/{mId}/categories/{categoryId}. |
| `categories.list` | `clover.api.categories.list` | `read` | Get all categories. Clover GET /v3/merchants/{mId}/categories. |
| `categories.listItems` | `clover.api.categories.listItems` | `read` | Get all items in a single category. Clover GET /v3/merchants/{mId}/categories/{catId}/items. |
| `categories.update` | `clover.api.categories.update` | `write` | Update a category. Clover POST /v3/merchants/{mId}/categories/{catId}. |
| `categories.updateSubCategorie` | `clover.api.categories.updateSubCategorie` | `write` | Update Subcategory Information. Clover PUT /v3/merchants/{mId}/categories/{categoryId}/sub_categories/{subcategoryId}. |
| `categoryItems.create` | `clover.api.categoryItems.create` | `write` | Create or delete associations between items and categories. Clover POST /v3/merchants/{mId}/category_items. |
| `charges.capture` | `clover.api.charges.capture` | `destructive` | Capture a charge. Clover POST /v1/charges/{chargeId}/capture. |
| `charges.create` | `clover.api.charges.create` | `destructive` | Create a charge. Clover POST /v1/charges. |
| `charges.get` | `clover.api.charges.get` | `read` | Get a charge. Clover GET /v1/charges/{chargeId}. |
| `charges.list` | `clover.api.charges.list` | `read` | Get charges. Clover GET /v1/charges. |
| `checkoutCustomers.create` | `clover.api.checkoutCustomers.create` | `write` | Create a card-on-file customer. Clover POST /v1/customers. |
| `checkoutCustomers.deleteSource` | `clover.api.checkoutCustomers.deleteSource` | `destructive` | Revoke a payment source. Clover DELETE /v1/customers/{customerId}/sources/{sourceId}. |
| `checkoutCustomers.update` | `clover.api.checkoutCustomers.update` | `write` | Update a customer. Clover PUT /v1/customers/{customerId}. |
| `checkoutOrders.create` | `clover.api.checkoutOrders.create` | `write` | Create an order. Clover POST /v1/orders. |
| `checkoutOrders.createReturns` | `clover.api.checkoutOrders.createReturns` | `destructive` | Return an order. Clover POST /v1/orders/{orderId}/returns. |
| `checkoutOrders.get` | `clover.api.checkoutOrders.get` | `read` | Get an order. Clover GET /v1/orders/{orderId}. |
| `checkoutOrders.list` | `clover.api.checkoutOrders.list` | `read` | Get orders. Clover GET /v1/orders. |
| `checkoutOrders.pay` | `clover.api.checkoutOrders.pay` | `destructive` | Pay for an order. Clover POST /v1/orders/{orderId}/pay. |
| `checkouts.create` | `clover.api.checkouts.create` | `write` | Create checkout. Clover POST /invoicingcheckoutservice/v1/checkouts. |
| `creditRefunds.get` | `clover.api.creditRefunds.get` | `read` | Get a credit refund. Clover GET /v3/merchants/{mId}/credit_refunds/{crId}. |
| `creditRefunds.list` | `clover.api.creditRefunds.list` | `read` | Get a list of credit refunds. Clover GET /v3/merchants/{mId}/credit_refunds. |
| `customers.create` | `clover.api.customers.create` | `write` | Create a customer. Clover POST /v3/merchants/{mId}/customers. |
| `customers.createAddresses` | `clover.api.customers.createAddresses` | `write` | Create an address for a customer. Clover POST /v3/merchants/{mId}/customers/{customerId}/addresses. |
| `customers.createCards` | `clover.api.customers.createCards` | `write` | Create a credit/debit card entry for a customer. Clover POST /v3/merchants/{mId}/customers/{customerId}/cards. |
| `customers.createEmailAddresses` | `clover.api.customers.createEmailAddresses` | `write` | Create an email address for a customer. Clover POST /v3/merchants/{mId}/customers/{customerId}/email_addresses. |
| `customers.createMetadata` | `clover.api.customers.createMetadata` | `write` | Create note, birthday, business name for a customer. Clover POST /v3/merchants/{mId}/customers/{customerId}/metadata. |
| `customers.createPhoneNumbers` | `clover.api.customers.createPhoneNumbers` | `write` | Create a phone number for a customer. Clover POST /v3/merchants/{mId}/customers/{customerId}/phone_numbers. |
| `customers.delete` | `clover.api.customers.delete` | `destructive` | Delete a customer. Clover DELETE /v3/merchants/{mId}/customers/{customerId}. |
| `customers.deleteAddress` | `clover.api.customers.deleteAddress` | `destructive` | Delete a customer address. Clover DELETE /v3/merchants/{mId}/customers/{customerId}/addresses/{addressId}. |
| `customers.deleteCard` | `clover.api.customers.deleteCard` | `destructive` | Delete a customer card. Clover DELETE /v3/merchants/{mId}/customers/{customerId}/cards/{cardId}. |
| `customers.deleteEmailAddresse` | `clover.api.customers.deleteEmailAddresse` | `destructive` | Delete a customer email address. Clover DELETE /v3/merchants/{mId}/customers/{customerId}/email_addresses/{emailId}. |
| `customers.deletePhoneNumber` | `clover.api.customers.deletePhoneNumber` | `destructive` | Delete a customer phone number. Clover DELETE /v3/merchants/{mId}/customers/{customerId}/phone_numbers/{phoneId}. |
| `customers.exportCsv` | `clover.api.customers.exportCsv` | `read` | Get a list of customers in CSV format. Clover GET /v3/merchants/{mId}/customers.csv. |
| `customers.get` | `clover.api.customers.get` | `read` | Get a single customer. Clover GET /v3/merchants/{mId}/customers/{customerId}. |
| `customers.list` | `clover.api.customers.list` | `read` | Get a list of customers. Clover GET /v3/merchants/{mId}/customers. |
| `customers.update` | `clover.api.customers.update` | `write` | Update a customer. Clover POST /v3/merchants/{mId}/customers/{customerId}. |
| `customers.updateAddress` | `clover.api.customers.updateAddress` | `write` | Update an address for a customer. Clover POST /v3/merchants/{mId}/customers/{customerId}/addresses/{addressId}. |
| `customers.updateCard` | `clover.api.customers.updateCard` | `write` | Update a credit/debit card record for a customer. Clover POST /v3/merchants/{mId}/customers/{customerId}/cards/{cardId}. |
| `customers.updateEmailAddresse` | `clover.api.customers.updateEmailAddresse` | `write` | Update an email address for a customer. Clover POST /v3/merchants/{mId}/customers/{customerId}/email_addresses/{emailId}. |
| `customers.updatePhoneNumber` | `clover.api.customers.updatePhoneNumber` | `write` | Update a phone number for a customer. Clover POST /v3/merchants/{mId}/customers/{customerId}/phone_numbers/{phoneId}. |
| `devices.get` | `clover.api.devices.get` | `read` | Get a single device provisioned to a merchant. Clover GET /v3/merchants/{mId}/devices/{deviceId}. |
| `devices.list` | `clover.api.devices.list` | `read` | Get all devices provisioned to a merchant. Clover GET /v3/merchants/{mId}/devices. |
| `devices.listCashEvents` | `clover.api.devices.listCashEvents` | `read` | Get all cash events for a device. Clover GET /v3/merchants/{mId}/devices/{deviceId}/cash_events. |
| `discounts.create` | `clover.api.discounts.create` | `write` | Create a discount. Clover POST /v3/merchants/{mId}/discounts. |
| `discounts.delete` | `clover.api.discounts.delete` | `destructive` | Delete a discount. Clover DELETE /v3/merchants/{mId}/discounts/{discountId}. |
| `discounts.get` | `clover.api.discounts.get` | `read` | Get a single discount. Clover GET /v3/merchants/{mId}/discounts/{discountId}. |
| `discounts.list` | `clover.api.discounts.list` | `read` | Get all discounts. Clover GET /v3/merchants/{mId}/discounts. |
| `discounts.update` | `clover.api.discounts.update` | `write` | Update an discount. Clover POST /v3/merchants/{mId}/discounts/{discountId}. |
| `employees.create` | `clover.api.employees.create` | `write` | Create an employee. Clover POST /v3/merchants/{mId}/employees. |
| `employees.createShifts` | `clover.api.employees.createShifts` | `write` | Create shift for an employee. Clover POST /v3/merchants/{mId}/employees/{empId}/shifts. |
| `employees.delete` | `clover.api.employees.delete` | `destructive` | Delete an employee. Clover DELETE /v3/merchants/{mId}/employees/{empId}. |
| `employees.deleteShift` | `clover.api.employees.deleteShift` | `destructive` | Delete a single shift. Clover DELETE /v3/merchants/{mId}/employees/{empId}/shifts/{shiftId}. |
| `employees.get` | `clover.api.employees.get` | `read` | Get a single employee. Clover GET /v3/merchants/{mId}/employees/{empId}. |
| `employees.getShift` | `clover.api.employees.getShift` | `read` | Get a single shift. Clover GET /v3/merchants/{mId}/employees/{empId}/shifts/{shiftId}. |
| `employees.list` | `clover.api.employees.list` | `read` | Get all employees. Clover GET /v3/merchants/{mId}/employees. |
| `employees.listCashEvents` | `clover.api.employees.listCashEvents` | `read` | Get all cash events for an employee. Clover GET /v3/merchants/{mId}/employees/{empId}/cash_events. |
| `employees.listOrders` | `clover.api.employees.listOrders` | `read` | Get all orders for an employee. Clover GET /v3/merchants/{mId}/employees/{empId}/orders. |
| `employees.listPayments` | `clover.api.employees.listPayments` | `read` | Get all payments under an employee. Clover GET /v3/merchants/{mId}/employees/{empId}/payments. |
| `employees.listShifts` | `clover.api.employees.listShifts` | `read` | Get all shifts for an employee. Clover GET /v3/merchants/{mId}/employees/{empId}/shifts. |
| `employees.update` | `clover.api.employees.update` | `write` | Update an employee. Clover POST /v3/merchants/{mId}/employees/{empId}. |
| `employees.updateShift` | `clover.api.employees.updateShift` | `write` | Update a single shift. Clover POST /v3/merchants/{mId}/employees/{empId}/shifts/{shiftId}. |
| `gateway.get` | `clover.api.gateway.get` | `read` | Get a merchant's payment gateway configuration. Clover GET /v3/merchants/{mId}/gateway. |
| `itemGroups.create` | `clover.api.itemGroups.create` | `write` | Create an item group. Clover POST /v3/merchants/{mId}/item_groups. |
| `itemGroups.delete` | `clover.api.itemGroups.delete` | `destructive` | Delete an item group. Clover DELETE /v3/merchants/{mId}/item_groups/{itemGroupId}. |
| `itemGroups.get` | `clover.api.itemGroups.get` | `read` | Get a single item group. Clover GET /v3/merchants/{mId}/item_groups/{itemGroupId}. |
| `itemGroups.list` | `clover.api.itemGroups.list` | `read` | Get all item groups. Clover GET /v3/merchants/{mId}/item_groups. |
| `itemGroups.update` | `clover.api.itemGroups.update` | `write` | Update an item group. Clover POST /v3/merchants/{mId}/item_groups/{itemGroupId}. |
| `itemModifierGroups.create` | `clover.api.itemModifierGroups.create` | `write` | Create or delete associations between inventory items and modifier groups. Clover POST /v3/merchants/{mId}/item_modifier_groups. |
| `items.create` | `clover.api.items.create` | `write` | Create an inventory item. Clover POST /v3/merchants/{mId}/items. |
| `items.delete` | `clover.api.items.delete` | `destructive` | Delete an inventory item. Clover DELETE /v3/merchants/{mId}/items/{itemId}. |
| `items.deleteMany` | `clover.api.items.deleteMany` | `destructive` | Delete multiple inventory items. Clover DELETE /v3/merchants/{mId}/items. |
| `items.get` | `clover.api.items.get` | `read` | View items in a subcategory. Clover GET /v3/merchants/{mId}/items/{subcategoryitemId}. |
| `items.getItem` | `clover.api.items.getItem` | `read` | Get a single inventory item. Clover GET /v3/merchants/{mId}/items/{itemId}. |
| `items.getTags` | `clover.api.items.getTags` | `read` | Get tags for a single item. Clover GET /v3/merchants/{mId}/items/{itemId}/tags. |
| `items.list` | `clover.api.items.list` | `read` | Get all inventory items. Clover GET /v3/merchants/{mId}/items. |
| `items.listCategories` | `clover.api.items.listCategories` | `read` | Get all categories of a single item. Clover GET /v3/merchants/{mId}/items/{itemId}/categories. |
| `items.listWithoutRevenueClass` | `clover.api.items.listWithoutRevenueClass` | `read` | Get all inventory without a revenue class. Clover GET /v3/merchants/{mId}/items_no_revenue_class. |
| `items.update` | `clover.api.items.update` | `write` | Update an existing inventory item. Clover POST /v3/merchants/{mId}/items/{itemId}. |
| `itemStocks.delete` | `clover.api.itemStocks.delete` | `destructive` | Delete the stock of an inventory item. Clover DELETE /v3/merchants/{mId}/item_stocks/{itemId}. |
| `itemStocks.get` | `clover.api.itemStocks.get` | `read` | Get the stock of an inventory item. Clover GET /v3/merchants/{mId}/item_stocks/{itemId}. |
| `itemStocks.list` | `clover.api.itemStocks.list` | `read` | Get the stock of all inventory items. Clover GET /v3/merchants/{mId}/item_stocks. |
| `itemStocks.update` | `clover.api.itemStocks.update` | `write` | Create item stock. Clover POST /v3/merchants/{mId}/item_stocks/{itemId}. |
| `itemStocks.updateItemStock` | `clover.api.itemStocks.updateItemStock` | `write` | Update the stock of an inventory item. Clover PUT /v3/merchants/{mId}/item_stocks/{itemId}. |
| `merchants.get` | `clover.api.merchants.get` | `read` | Get a single merchant. Clover GET /v3/merchants/{mId}. |
| `merchants.update` | `clover.api.merchants.update` | `write` | Update a merchant. Clover POST /v3/merchants/{mId}. |
| `modifierGroups.create` | `clover.api.modifierGroups.create` | `write` | Create a modifier group. Clover POST /v3/merchants/{mId}/modifier_groups. |
| `modifierGroups.createModifiers` | `clover.api.modifierGroups.createModifiers` | `write` | Create a modifier. Clover POST /v3/merchants/{mId}/modifier_groups/{modGroupId}/modifiers. |
| `modifierGroups.delete` | `clover.api.modifierGroups.delete` | `destructive` | Delete a modifier group. Clover DELETE /v3/merchants/{mId}/modifier_groups/{modGroupId}. |
| `modifierGroups.deleteMany` | `clover.api.modifierGroups.deleteMany` | `destructive` | Delete modifier groups. Clover DELETE /v3/merchants/{mId}/modifier_groups. |
| `modifierGroups.deleteModifier` | `clover.api.modifierGroups.deleteModifier` | `destructive` | Delete a single modifier. Clover DELETE /v3/merchants/{mId}/modifier_groups/{modGroupId}/modifiers/{modId}. |
| `modifierGroups.get` | `clover.api.modifierGroups.get` | `read` | Get a modifier group. Clover GET /v3/merchants/{mId}/modifier_groups/{modGroupId}. |
| `modifierGroups.getModifier` | `clover.api.modifierGroups.getModifier` | `read` | Get a single modifier. Clover GET /v3/merchants/{mId}/modifier_groups/{modGroupId}/modifiers/{modId}. |
| `modifierGroups.list` | `clover.api.modifierGroups.list` | `read` | Get all modifier groups. Clover GET /v3/merchants/{mId}/modifier_groups. |
| `modifierGroups.listItems` | `clover.api.modifierGroups.listItems` | `read` | Get all items in a single modifier group. Clover GET /v3/merchants/{mId}/modifier_groups/{modGroupId}/items. |
| `modifierGroups.listModifiers` | `clover.api.modifierGroups.listModifiers` | `read` | Get all modifiers in a single modifier group. Clover GET /v3/merchants/{mId}/modifier_groups/{modGroupId}/modifiers. |
| `modifierGroups.update` | `clover.api.modifierGroups.update` | `write` | Update a modifier group. Clover POST /v3/merchants/{mId}/modifier_groups/{modGroupId}. |
| `modifierGroups.updateLayoutAdd` | `clover.api.modifierGroups.updateLayoutAdd` | `write` | Add Modifiers to a Group. Clover PUT /v3/merchants/{mId}/modifier_groups/{modGroupId}/layout_add. |
| `modifierGroups.updateLayoutRemove` | `clover.api.modifierGroups.updateLayoutRemove` | `write` | Remove Modifiers from a Group. Clover PUT /v3/merchants/{mId}/modifier_groups/{modGroupId}/layout_remove. |
| `modifierGroups.updateModifier` | `clover.api.modifierGroups.updateModifier` | `write` | Update a single modifier. Clover POST /v3/merchants/{mId}/modifier_groups/{modGroupId}/modifiers/{modId}. |
| `modifierGroupSortOrders.create` | `clover.api.modifierGroupSortOrders.create` | `write` | Update the priorities for a collection of up to 200 modifier groups at a time. Clover POST /v3/merchants/{mId}/modifier_group_sort_orders. |
| `modifiers.list` | `clover.api.modifiers.list` | `read` | Get all modifiers. Clover GET /v3/merchants/{mId}/modifiers. |
| `openingHours.create` | `clover.api.openingHours.create` | `write` | Create a set of merchant opening hours. Clover POST /v3/merchants/{mId}/opening_hours. |
| `openingHours.delete` | `clover.api.openingHours.delete` | `destructive` | Delete a set of merchant opening hours. Clover DELETE /v3/merchants/{mId}/opening_hours/{hId}. |
| `openingHours.get` | `clover.api.openingHours.get` | `read` | Get a specific set of merchant opening hours. Clover GET /v3/merchants/{mId}/opening_hours/{hId}. |
| `openingHours.list` | `clover.api.openingHours.list` | `read` | Get a list this merchant opening hours. Clover GET /v3/merchants/{mId}/opening_hours. |
| `openingHours.update` | `clover.api.openingHours.update` | `write` | Update a set of merchant opening hours. Clover POST /v3/merchants/{mId}/opening_hours/{hId}. |
| `optionItems.create` | `clover.api.optionItems.create` | `write` | Create or delete item/option association. Clover POST /v3/merchants/{mId}/option_items. |
| `options.list` | `clover.api.options.list` | `read` | Get all options. Clover GET /v3/merchants/{mId}/options. |
| `orders.create` | `clover.api.orders.create` | `write` | Create custom orders. Clover POST /v3/merchants/{mId}/orders. |
| `orders.createBulkLineItems` | `clover.api.orders.createBulkLineItems` | `write` | Create multiple line items. Clover POST /v3/merchants/{mId}/orders/{orderId}/bulk_line_items. |
| `orders.createDiscounts` | `clover.api.orders.createDiscounts` | `write` | Create a discount on an order. Clover POST /v3/merchants/{mId}/orders/{orderId}/discounts. |
| `orders.createLineItemDiscount` | `clover.api.orders.createLineItemDiscount` | `write` | Create a discount on a line item. Clover POST /v3/merchants/{mId}/orders/{orderId}/line_items/{lineItemId}/discounts. |
| `orders.createLineItems` | `clover.api.orders.createLineItems` | `write` | Create a new line item. Clover POST /v3/merchants/{mId}/orders/{orderId}/line_items. |
| `orders.createModifications` | `clover.api.orders.createModifications` | `write` | Apply a modification to a line item. Clover POST /v3/merchants/{mId}/orders/{orderId}/line_items/{lineItemId}/modifications. |
| `orders.createPayments` | `clover.api.orders.createPayments` | `destructive` | Create a payment record on an order. Clover POST /v3/merchants/{mId}/orders/{orderId}/payments. |
| `orders.createServiceCharge` | `clover.api.orders.createServiceCharge` | `destructive` | Apply a service charge to an order. Clover POST /v3/merchants/{mId}/orders/{orderId}/service_charge/. |
| `orders.createVoidedLineItems` | `clover.api.orders.createVoidedLineItems` | `write` | Create a list of voided line items. Clover POST /v3/merchants/{mId}/orders/{orderId}/voided_line_items. |
| `orders.delete` | `clover.api.orders.delete` | `destructive` | Delete an order. Clover DELETE /v3/merchants/{mId}/orders/{orderId}. |
| `orders.deleteAllLineItems` | `clover.api.orders.deleteAllLineItems` | `destructive` | Delete all the line items in an order. Clover DELETE /v3/merchants/{mId}/orders/{orderId}/line_items. |
| `orders.deleteDiscount` | `clover.api.orders.deleteDiscount` | `destructive` | Delete a discount. Clover DELETE /v3/merchants/{mId}/orders/{orderId}/line_items/{lineItemId}/discounts/{discountId}. |
| `orders.deleteLineItem` | `clover.api.orders.deleteLineItem` | `destructive` | Void a line item. Clover DELETE /v3/merchants/{mId}/orders/{orderId}/line_items/{lineItemId}. |
| `orders.deleteModification` | `clover.api.orders.deleteModification` | `destructive` | Remove a modification from a line item. Clover DELETE /v3/merchants/{mId}/orders/{orderId}/line_items/{lineItemId}/modifications/{modificationId}. |
| `orders.deleteServiceCharge` | `clover.api.orders.deleteServiceCharge` | `destructive` | Remove service charge from an order. Clover DELETE /v3/merchants/{mId}/orders/{orderId}/service_charge/{chargeId}. |
| `orders.get` | `clover.api.orders.get` | `read` | Get a single order. Clover GET /v3/merchants/{mId}/orders/{orderId}. |
| `orders.getLineItem` | `clover.api.orders.getLineItem` | `read` | Get a line item. Clover GET /v3/merchants/{mId}/orders/{orderId}/line_items/{lineItemId}. |
| `orders.list` | `clover.api.orders.list` | `read` | Gets a list of orders. Clover GET /v3/merchants/{mId}/orders. |
| `orders.listDiscounts` | `clover.api.orders.listDiscounts` | `read` | Get all discounts for an order. Clover GET /v3/merchants/{mId}/orders/{orderId}/discounts. |
| `orders.listLineItems` | `clover.api.orders.listLineItems` | `read` | Get all line items for an order. Clover GET /v3/merchants/{mId}/orders/{orderId}/line_items. |
| `orders.listPayments` | `clover.api.orders.listPayments` | `read` | Get all payments for an order. Clover GET /v3/merchants/{mId}/orders/{orderId}/payments. |
| `orders.removeOrderDiscount` | `clover.api.orders.removeOrderDiscount` | `destructive` | Delete an order discount. Clover DELETE /v3/merchants/{mId}/orders/{orderId}/discounts/{discountId}. |
| `orders.update` | `clover.api.orders.update` | `write` | Update an order. Clover POST /v3/merchants/{mId}/orders/{orderId}. |
| `orders.updateExchange` | `clover.api.orders.updateExchange` | `write` | Create or exchange a line item. Clover POST /v3/merchants/{mId}/orders/{orderId}/line_items/{oldLineItemId}/exchange/{lineItemId}. |
| `orders.updateLineItem` | `clover.api.orders.updateLineItem` | `write` | Update a line item. Clover POST /v3/merchants/{mId}/orders/{orderId}/line_items/{lineItemId}. |
| `orderTypeCategories.create` | `clover.api.orderTypeCategories.create` | `write` | Create or delete associations between order types and categories. Clover POST /v3/merchants/{mId}/order_type_categories. |
| `orderTypes.create` | `clover.api.orderTypes.create` | `write` | Create Order Type For Merchant. Clover POST /v3/merchants/{mId}/order_types. |
| `orderTypes.delete` | `clover.api.orderTypes.delete` | `destructive` | Delete an order type. Clover DELETE /v3/merchants/{mId}/order_types/{orderTypeId}. |
| `orderTypes.get` | `clover.api.orderTypes.get` | `read` | Get a single order type. Clover GET /v3/merchants/{mId}/order_types/{orderTypeId}. |
| `orderTypes.list` | `clover.api.orderTypes.list` | `read` | Get all order types for a merchant. Clover GET /v3/merchants/{mId}/order_types. |
| `orderTypes.listSystem` | `clover.api.orderTypes.listSystem` | `read` | Return a list of system order types. Clover GET /v3/merchants/{mId}/system_order_types. |
| `orderTypes.update` | `clover.api.orderTypes.update` | `write` | Update a single order type. Clover POST /v3/merchants/{mId}/order_types/{orderTypeId}. |
| `payments.get` | `clover.api.payments.get` | `read` | Get a single payment. Clover GET /v3/merchants/{mId}/payments/{payId}. |
| `payments.list` | `clover.api.payments.list` | `read` | Get all payments. Clover GET /v3/merchants/{mId}/payments. |
| `payments.update` | `clover.api.payments.update` | `destructive` | Update a payment. Clover POST /v3/merchants/{mId}/payments/{payId}. |
| `plans.create` | `clover.api.plans.create` | `write` | Create a plan. Clover POST /recurring/v1/plans. |
| `plans.createSubscriptions` | `clover.api.plans.createSubscriptions` | `destructive` | Create a subscription under a plan. Clover POST /recurring/v1/plans/{planId}/subscriptions. |
| `plans.delete` | `clover.api.plans.delete` | `destructive` | Delete a plan. Clover DELETE /recurring/v1/plans/{planId}. |
| `plans.get` | `clover.api.plans.get` | `read` | Get a plan. Clover GET /recurring/v1/plans/{planId}. |
| `plans.getSubscriptions` | `clover.api.plans.getSubscriptions` | `read` | Get subscriptions under a plan. Clover GET /recurring/v1/plans/{planId}/subscriptions. |
| `plans.list` | `clover.api.plans.list` | `read` | Get all plans. Clover GET /recurring/v1/plans. |
| `plans.update` | `clover.api.plans.update` | `write` | Update a plan. Clover PUT /recurring/v1/plans/{planId}. |
| `printEvents.create` | `clover.api.printEvents.create` | `destructive` | Submit a print request to the merchant's default order printer. Clover POST /v3/merchants/{mId}/print_event. |
| `printEvents.get` | `clover.api.printEvents.get` | `read` | Get a print event by its ID. Clover GET /v3/merchants/{mId}/print_event/{eventId}. |
| `properties.create` | `clover.api.properties.create` | `write` | Update merchant properties. Clover POST /v3/merchants/{mId}/properties. |
| `properties.get` | `clover.api.properties.get` | `read` | Get a merchant's properties. Clover GET /v3/merchants/{mId}/properties. |
| `refunds.create` | `clover.api.refunds.create` | `destructive` | Create a refund. Clover POST /v1/refunds. |
| `refunds.get` | `clover.api.refunds.get` | `read` | Get a refund. Clover GET /v1/refunds/{refundId}. |
| `refunds.getRefund` | `clover.api.refunds.getRefund` | `read` | Get a single refund. Clover GET /v3/merchants/{mId}/refunds/{refundId}. |
| `refunds.getRefunds` | `clover.api.refunds.getRefunds` | `read` | Get all refunds for a merchant. Clover GET /v3/merchants/{mId}/refunds. |
| `refunds.list` | `clover.api.refunds.list` | `read` | Get refunds list. Clover GET /v1/refunds. |
| `reload.create` | `clover.api.reload.create` | `destructive` | Reload gift card. Clover POST /v1/reload. |
| `roles.create` | `clover.api.roles.create` | `write` | Create a role. Clover POST /v3/merchants/{mId}/roles. |
| `roles.delete` | `clover.api.roles.delete` | `destructive` | Delete a role. Clover DELETE /v3/merchants/{mId}/roles/{roleId}. |
| `roles.get` | `clover.api.roles.get` | `read` | Get a single role. Clover GET /v3/merchants/{mId}/roles/{roleId}. |
| `roles.list` | `clover.api.roles.list` | `read` | Get all roles for a merchant. Clover GET /v3/merchants/{mId}/roles. |
| `roles.update` | `clover.api.roles.update` | `write` | Update a single role. Clover POST /v3/merchants/{mId}/roles/{roleId}. |
| `serviceCharge.get` | `clover.api.serviceCharge.get` | `read` | Get default service charge for a merchant. Clover GET /v3/merchants/{mId}/default_service_charge. |
| `shifts.exportCsv` | `clover.api.shifts.exportCsv` | `read` | Get .csv of all shifts. Clover GET /v3/merchants/{mId}/shifts.csv. |
| `shifts.get` | `clover.api.shifts.get` | `read` | Get a single shift. Clover GET /v3/merchants/{mId}/shifts/{shiftId}. |
| `shifts.list` | `clover.api.shifts.list` | `read` | Get all shifts. Clover GET /v3/merchants/{mId}/shifts. |
| `subscriptions.delete` | `clover.api.subscriptions.delete` | `destructive` | Delete a subscription. Clover DELETE /recurring/v1/subscriptions/{subscriptionId}. |
| `subscriptions.get` | `clover.api.subscriptions.get` | `read` | Get a subscription. Clover GET /recurring/v1/subscriptions/{subscriptionId}. |
| `subscriptions.list` | `clover.api.subscriptions.list` | `read` | Get all subscriptions. Clover GET /recurring/v1/subscriptions. |
| `subscriptions.update` | `clover.api.subscriptions.update` | `destructive` | Update a subscription. Clover PUT /recurring/v1/subscriptions/{subscriptionId}. |
| `tags.create` | `clover.api.tags.create` | `write` | Create or delete associations between tags and items. Clover POST /v3/merchants/{mId}/tag_items. |
| `tags.createTag` | `clover.api.tags.createTag` | `write` | Create a tag. Clover POST /v3/merchants/{mId}/tags. |
| `tags.delete` | `clover.api.tags.delete` | `destructive` | Delete a tag. Clover DELETE /v3/merchants/{mId}/tags/{tagId}. |
| `tags.deleteMany` | `clover.api.tags.deleteMany` | `destructive` | Delete tags. Clover DELETE /v3/merchants/{mId}/tags. |
| `tags.get` | `clover.api.tags.get` | `read` | Get a single tag. Clover GET /v3/merchants/{mId}/tags/{tagId}. |
| `tags.getTags` | `clover.api.tags.getTags` | `read` | Get all tags. Clover GET /v3/merchants/{mId}/tags. |
| `tags.list` | `clover.api.tags.list` | `read` | Get a list of all tag to item mappings. Clover GET /v3/merchants/{mId}/tag_items. |
| `tags.listItems` | `clover.api.tags.listItems` | `read` | Get all items for a single tag. Clover GET /v3/merchants/{mId}/tags/{tagId}/items. |
| `tags.update` | `clover.api.tags.update` | `write` | Update a single tag. Clover POST /v3/merchants/{mId}/tags/{tagId}. |
| `taxRateItems.create` | `clover.api.taxRateItems.create` | `write` | Create or delete association between items and tax rates. Clover POST /v3/merchants/{mId}/tax_rate_items. |
| `taxRates.create` | `clover.api.taxRates.create` | `write` | Create a tax rate for a merchant. Clover POST /v3/merchants/{mId}/tax_rates. |
| `taxRates.delete` | `clover.api.taxRates.delete` | `destructive` | Delete a single tax rate. Clover DELETE /v3/merchants/{mId}/tax_rates/{taxId}. |
| `taxRates.get` | `clover.api.taxRates.get` | `read` | Get a single tax rate. Clover GET /v3/merchants/{mId}/tax_rates/{taxId}. |
| `taxRates.getItems` | `clover.api.taxRates.getItems` | `read` | Get items by tax rate. Clover GET /v3/merchants/{mId}/tax_rates/{taxId}/items. |
| `taxRates.list` | `clover.api.taxRates.list` | `read` | Get all tax rates. Clover GET /v3/merchants/{mId}/tax_rates. |
| `taxRates.update` | `clover.api.taxRates.update` | `write` | Update a single tax rate. Clover POST /v3/merchants/{mId}/tax_rates/{taxId}. |
| `taxRules.get` | `clover.api.taxRules.get` | `read` | Get an individual tax exemption rule. Clover GET /v3/merchants/{mId}/tax_rules/{taxRuleId}. |
| `taxRules.list` | `clover.api.taxRules.list` | `read` | Get all tax exemption rules. Clover GET /v3/merchants/{mId}/tax_rules. |
| `tenders.create` | `clover.api.tenders.create` | `write` | Adds a new tender. Clover POST /v3/merchants/{mId}/tenders. |
| `tenders.delete` | `clover.api.tenders.delete` | `destructive` | Deletes an existing tender. Clover DELETE /v3/merchants/{mId}/tenders/{tenderId}. |
| `tenders.get` | `clover.api.tenders.get` | `read` | Get a single merchant tender. Clover GET /v3/merchants/{mId}/tenders/{tenderId}. |
| `tenders.list` | `clover.api.tenders.list` | `read` | Get all tenders for a merchant. Clover GET /v3/merchants/{mId}/tenders. |
| `tenders.update` | `clover.api.tenders.update` | `write` | Updates an existing tender. Clover POST /v3/merchants/{mId}/tenders/{tenderId}. |
| `tipSuggestions.get` | `clover.api.tipSuggestions.get` | `read` | Get a single tip suggestion. Clover GET /v3/merchants/{mId}/tip_suggestions/{tId}. |
| `tipSuggestions.list` | `clover.api.tipSuggestions.list` | `read` | Get all tip suggestions for a merchant. Clover GET /v3/merchants/{mId}/tip_suggestions. |
| `tipSuggestions.update` | `clover.api.tipSuggestions.update` | `write` | Update a single tip suggestion. Clover POST /v3/merchants/{mId}/tip_suggestions/{tId}. |
| `voidedLineItems.getTotals` | `clover.api.voidedLineItems.getTotals` | `read` | Get summary about line items and orders which were deleted. Clover GET /v3/merchants/{mId}/voided_line_items/totals. |

## Auth

Auth: OAuth 2.0, API key (default OAuth 2.0). Set `authType` on the plugin factory to pick one.

## Webhooks

Handles 2 webhook events. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/clover

## License

Apache-2.0
