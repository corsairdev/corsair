# @corsair-dev/adobecommerce

Manage products, categories and inventory, read orders and invoices, and process signed Adobe Commerce notifications.

## Install

```bash
pnpm add @corsair-dev/adobecommerce
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `addresses.delete` | `adobecommerce.api.addresses.delete` | `destructive` | Delete customer address by ID. |
| `attributeMetadata.getAddressField` | `adobecommerce.api.attributeMetadata.getAddressField` | `read` | Retrieve attribute metadata. |
| `attributeMetadata.getAddressForm` | `adobecommerce.api.attributeMetadata.getAddressForm` | `read` | Retrieve all attributes filtered by form code. |
| `attributeMetadata.getCustomerField` | `adobecommerce.api.attributeMetadata.getCustomerField` | `read` | Retrieve attribute metadata. |
| `attributeMetadata.getCustomerForm` | `adobecommerce.api.attributeMetadata.getCustomerForm` | `read` | Retrieve all attributes filtered by form code. |
| `attributeMetadata.listAddressFields` | `adobecommerce.api.attributeMetadata.listAddressFields` | `read` | Get all attribute metadata. |
| `attributeMetadata.listCustomAddressFields` | `adobecommerce.api.attributeMetadata.listCustomAddressFields` | `read` | Get custom attributes metadata for the given data interface. |
| `attributeMetadata.listCustomCustomerFields` | `adobecommerce.api.attributeMetadata.listCustomCustomerFields` | `read` | Get custom attributes metadata for the given data interface. |
| `attributeMetadata.listCustomerFields` | `adobecommerce.api.attributeMetadata.listCustomerFields` | `read` | Get all attribute metadata. |
| `bundleProducts.addLink` | `adobecommerce.api.bundleProducts.addLink` | `destructive` | Add child product to specified Bundle option by product sku. |
| `bundleProducts.addOption` | `adobecommerce.api.bundleProducts.addOption` | `destructive` | Add new option for bundle product. |
| `bundleProducts.deleteOption` | `adobecommerce.api.bundleProducts.deleteOption` | `destructive` | Remove bundle option. |
| `bundleProducts.getOption` | `adobecommerce.api.bundleProducts.getOption` | `read` | Get option for bundle product. |
| `bundleProducts.listChildren` | `adobecommerce.api.bundleProducts.listChildren` | `read` | Get all children for Bundle product. |
| `bundleProducts.listOptions` | `adobecommerce.api.bundleProducts.listOptions` | `read` | Get all options for bundle product. |
| `bundleProducts.listOptionTypes` | `adobecommerce.api.bundleProducts.listOptionTypes` | `read` | Get all types for options for bundle products. |
| `bundleProducts.removeChild` | `adobecommerce.api.bundleProducts.removeChild` | `destructive` | Remove product from Bundle product option. |
| `bundleProducts.updateLink` | `adobecommerce.api.bundleProducts.updateLink` | `destructive` | Bundle-products/{sku}/links/{id}. |
| `bundleProducts.updateOption` | `adobecommerce.api.bundleProducts.updateOption` | `destructive` | Add new option for bundle product. |
| `carts.addItem` | `adobecommerce.api.carts.addItem` | `write` | Add/update the specified cart item. |
| `carts.applyBalance` | `adobecommerce.api.carts.applyBalance` | `destructive` | Apply store credit. |
| `carts.applyCoupon` | `adobecommerce.api.carts.applyCoupon` | `destructive` | Adds a coupon by code to a specified cart. |
| `carts.assignCustomer` | `adobecommerce.api.carts.assignCustomer` | `destructive` | Assigns a specified customer to a specified shopping cart. |
| `carts.calculateTotals` | `adobecommerce.api.carts.calculateTotals` | `read` | Calculate quote totals based on address and shipping method. |
| `carts.create` | `adobecommerce.api.carts.create` | `write` | Creates an empty cart and quote for a guest. |
| `carts.deleteItem` | `adobecommerce.api.carts.deleteItem` | `destructive` | Removes the specified item from the specified cart. |
| `carts.estimateShippingMethods` | `adobecommerce.api.carts.estimateShippingMethods` | `read` | Estimate shipping by address and return list of available shipping methods. |
| `carts.estimateShippingMethodsByAddress` | `adobecommerce.api.carts.estimateShippingMethodsByAddress` | `read` | Estimate shipping. |
| `carts.get` | `adobecommerce.api.carts.get` | `read` | Enables an administrative user to return information for a specified cart. |
| `carts.getBillingAddress` | `adobecommerce.api.carts.getBillingAddress` | `read` | Returns the billing address for a specified quote. |
| `carts.getCoupon` | `adobecommerce.api.carts.getCoupon` | `read` | Returns information for a coupon in a specified cart. |
| `carts.getGiftMessage` | `adobecommerce.api.carts.getGiftMessage` | `read` | Return the gift message for a specified order. |
| `carts.getItemGiftMessage` | `adobecommerce.api.carts.getItemGiftMessage` | `read` | Return the gift message for a specified item in a specified shopping cart. |
| `carts.getTotals` | `adobecommerce.api.carts.getTotals` | `read` | Returns quote totals data for a specified cart. |
| `carts.listCoupons` | `adobecommerce.api.carts.listCoupons` | `read` | Returns information for all coupons in a specified cart. |
| `carts.listItems` | `adobecommerce.api.carts.listItems` | `read` | Lists items that are assigned to a specified cart. |
| `carts.listShippingMethods` | `adobecommerce.api.carts.listShippingMethods` | `read` | Lists applicable shipping methods for a specified quote. |
| `carts.placeOrder` | `adobecommerce.api.carts.placeOrder` | `destructive` | Places an order for a specified cart. |
| `carts.removeCoupon` | `adobecommerce.api.carts.removeCoupon` | `destructive` | Deletes a coupon from a specified cart. |
| `carts.search` | `adobecommerce.api.carts.search` | `read` | Enables administrative users to list carts that match specified search criteria. |
| `carts.setBillingAddress` | `adobecommerce.api.carts.setBillingAddress` | `write` | Assigns a specified billing address to a specified cart. |
| `carts.setGiftMessage` | `adobecommerce.api.carts.setGiftMessage` | `write` | Set the gift message for an entire order. |
| `carts.setItemGiftMessage` | `adobecommerce.api.carts.setItemGiftMessage` | `write` | Set the gift message for a specified item in a specified shopping cart. |
| `carts.setShippingInformation` | `adobecommerce.api.carts.setShippingInformation` | `write` | Set the shipping address, carrier and delivery method for a cart. |
| `carts.unapplyBalance` | `adobecommerce.api.carts.unapplyBalance` | `destructive` | Remove store credit from cart. |
| `carts.updateItem` | `adobecommerce.api.carts.updateItem` | `write` | Add/update the specified cart item. |
| `categories.addProduct` | `adobecommerce.api.categories.addProduct` | `destructive` | Assign a product to the required category. |
| `categories.create` | `adobecommerce.api.categories.create` | `write` | Create a hidden category. Use categories.createWithVisibility to publish. |
| `categories.createWithVisibility` | `adobecommerce.api.categories.createWithVisibility` | `destructive` | Create category service. Allows changes to include_in_menu, is_active. |
| `categories.delete` | `adobecommerce.api.categories.delete` | `destructive` | Delete category by identifier. |
| `categories.get` | `adobecommerce.api.categories.get` | `read` | Get info about category by category id. |
| `categories.getAttribute` | `adobecommerce.api.categories.getAttribute` | `read` | Retrieve specific attribute. |
| `categories.getTree` | `adobecommerce.api.categories.getTree` | `read` | Retrieve list of categories. |
| `categories.list` | `adobecommerce.api.categories.list` | `read` | Get category list. |
| `categories.listAttributeOptions` | `adobecommerce.api.categories.listAttributeOptions` | `read` | Retrieve list of attribute options. |
| `categories.listAttributes` | `adobecommerce.api.categories.listAttributes` | `read` | Retrieve all attributes for entity type. |
| `categories.listProducts` | `adobecommerce.api.categories.listProducts` | `read` | Get products assigned to category. |
| `categories.move` | `adobecommerce.api.categories.move` | `destructive` | Move category. |
| `categories.removeProduct` | `adobecommerce.api.categories.removeProduct` | `destructive` | Remove the product assignment from the category by category id and sku. |
| `categories.update` | `adobecommerce.api.categories.update` | `write` | Edit category text by ID. Use categories.updateWithVisibility to change its visibility. |
| `categories.updateProduct` | `adobecommerce.api.categories.updateProduct` | `destructive` | Assign a product to the required category. |
| `categories.updateWithVisibility` | `adobecommerce.api.categories.updateWithVisibility` | `destructive` | Create category service. Allows changes to include_in_menu, is_active. |
| `cmsBlocks.create` | `adobecommerce.api.cmsBlocks.create` | `write` | Create a hidden block. Use cmsBlocks.createWithVisibility to publish. |
| `cmsBlocks.createWithVisibility` | `adobecommerce.api.cmsBlocks.createWithVisibility` | `destructive` | Save block. Allows changes to active. |
| `cmsBlocks.delete` | `adobecommerce.api.cmsBlocks.delete` | `destructive` | Delete block by ID. |
| `cmsBlocks.get` | `adobecommerce.api.cmsBlocks.get` | `read` | Retrieve block. |
| `cmsBlocks.search` | `adobecommerce.api.cmsBlocks.search` | `read` | Retrieve blocks matching the specified criteria. |
| `cmsBlocks.update` | `adobecommerce.api.cmsBlocks.update` | `write` | Save block. Use cmsBlocks.updateWithVisibility to change live settings. |
| `cmsBlocks.updateWithVisibility` | `adobecommerce.api.cmsBlocks.updateWithVisibility` | `destructive` | Save block. Allows changes to active. |
| `cmsPages.create` | `adobecommerce.api.cmsPages.create` | `write` | Create a hidden page. Use cmsPages.createWithVisibility to publish. |
| `cmsPages.createWithVisibility` | `adobecommerce.api.cmsPages.createWithVisibility` | `destructive` | Save page. Allows changes to active. |
| `cmsPages.delete` | `adobecommerce.api.cmsPages.delete` | `destructive` | Delete page by ID. |
| `cmsPages.get` | `adobecommerce.api.cmsPages.get` | `read` | Retrieve page. |
| `cmsPages.search` | `adobecommerce.api.cmsPages.search` | `read` | Retrieve pages matching the specified criteria. |
| `cmsPages.update` | `adobecommerce.api.cmsPages.update` | `write` | Save page. Use cmsPages.updateWithVisibility to change live settings. |
| `cmsPages.updateWithVisibility` | `adobecommerce.api.cmsPages.updateWithVisibility` | `destructive` | Save page. Allows changes to active. |
| `companies.assignRoles` | `adobecommerce.api.companies.assignRoles` | `destructive` | Change a role for a company user. |
| `companies.create` | `adobecommerce.api.companies.create` | `destructive` | Create or update a company account. |
| `companies.createRole` | `adobecommerce.api.companies.createRole` | `destructive` | Create or update a role for a selected company. |
| `companies.delete` | `adobecommerce.api.companies.delete` | `destructive` | Delete a company. |
| `companies.deleteRole` | `adobecommerce.api.companies.deleteRole` | `destructive` | Delete a role. |
| `companies.get` | `adobecommerce.api.companies.get` | `read` | Returns company details. |
| `companies.getRole` | `adobecommerce.api.companies.getRole` | `read` | Returns the list of permissions for a specified role. |
| `companies.list` | `adobecommerce.api.companies.list` | `read` | Returns the list of companies. |
| `companies.listRelations` | `adobecommerce.api.companies.listRelations` | `read` | Get existing company relation(s). |
| `companies.listRoles` | `adobecommerce.api.companies.listRoles` | `read` | Returns the list of roles and permissions for a specified company. |
| `companies.listRoleUsers` | `adobecommerce.api.companies.listRoleUsers` | `read` | View the list of company users assigned to a specified role. |
| `companies.update` | `adobecommerce.api.companies.update` | `destructive` | Create or update a company account. |
| `companies.updateRole` | `adobecommerce.api.companies.updateRole` | `destructive` | Create or update a role for a selected company. |
| `companyCredits.decreaseBalance` | `adobecommerce.api.companyCredits.decreaseBalance` | `destructive` | Decreases the company credit with an Update, Reimburse, or Purchase transaction. |
| `companyCredits.get` | `adobecommerce.api.companyCredits.get` | `read` | Returns data on the credit limit for a specified credit limit ID. |
| `companyCredits.getForCompany` | `adobecommerce.api.companyCredits.getForCompany` | `read` | Returns data on the credit limit for a specified company. |
| `companyCredits.increaseBalance` | `adobecommerce.api.companyCredits.increaseBalance` | `destructive` | Increases the company credit with an Allocate, Update, Refund, Revert, or Reimburse transaction. |
| `companyCredits.list` | `adobecommerce.api.companyCredits.list` | `read` | Returns the list of credits for specified companies. |
| `companyCredits.listHistory` | `adobecommerce.api.companyCredits.listHistory` | `read` | Returns the credit history for one or more companies. |
| `companyCredits.update` | `adobecommerce.api.companyCredits.update` | `destructive` | Update the following company credit attributes: credit currency, credit limit and setting to exceed credit. |
| `companyCredits.updateHistory` | `adobecommerce.api.companyCredits.updateHistory` | `destructive` | Update the PO Number and/or comment for a Reimburse transaction. |
| `configurableProducts.addChild` | `adobecommerce.api.configurableProducts.addChild` | `destructive` | Configurable-products/{sku}/child. |
| `configurableProducts.addOption` | `adobecommerce.api.configurableProducts.addOption` | `destructive` | Save option. |
| `configurableProducts.deleteOption` | `adobecommerce.api.configurableProducts.deleteOption` | `destructive` | Remove option from configurable product. |
| `configurableProducts.generateVariation` | `adobecommerce.api.configurableProducts.generateVariation` | `write` | Generate variation based on same product. |
| `configurableProducts.getOption` | `adobecommerce.api.configurableProducts.getOption` | `read` | Get option for configurable product. |
| `configurableProducts.listChildren` | `adobecommerce.api.configurableProducts.listChildren` | `read` | Get all children for Configurable product. |
| `configurableProducts.listOptions` | `adobecommerce.api.configurableProducts.listOptions` | `read` | Get all options for configurable product. |
| `configurableProducts.removeChild` | `adobecommerce.api.configurableProducts.removeChild` | `destructive` | Remove configurable product option. |
| `configurableProducts.updateOption` | `adobecommerce.api.configurableProducts.updateOption` | `destructive` | Save option. |
| `coupons.create` | `adobecommerce.api.coupons.create` | `destructive` | Save a coupon. |
| `coupons.delete` | `adobecommerce.api.coupons.delete` | `destructive` | Delete coupon by coupon id. |
| `coupons.deleteByCodes` | `adobecommerce.api.coupons.deleteByCodes` | `destructive` | Delete coupon by coupon codes. |
| `coupons.deleteByIds` | `adobecommerce.api.coupons.deleteByIds` | `destructive` | Delete coupon by coupon ids. |
| `coupons.generate` | `adobecommerce.api.coupons.generate` | `destructive` | Generate coupon for a rule. |
| `coupons.get` | `adobecommerce.api.coupons.get` | `read` | Get coupon by coupon id. |
| `coupons.search` | `adobecommerce.api.coupons.search` | `read` | Retrieve a coupon using the specified search criteria. |
| `coupons.update` | `adobecommerce.api.coupons.update` | `destructive` | Save a coupon. |
| `creditMemos.addComment` | `adobecommerce.api.creditMemos.addComment` | `destructive` | Performs persist operations for a specified entity. |
| `creditMemos.cancel` | `adobecommerce.api.creditMemos.cancel` | `destructive` | Cancels a specified credit memo. |
| `creditMemos.create` | `adobecommerce.api.creditMemos.create` | `destructive` | Performs persist operations for a specified credit memo. |
| `creditMemos.get` | `adobecommerce.api.creditMemos.get` | `read` | Loads a specified credit memo. |
| `creditMemos.list` | `adobecommerce.api.creditMemos.list` | `read` | Lists credit memos that match specified search criteria. |
| `creditMemos.listComments` | `adobecommerce.api.creditMemos.listComments` | `read` | Lists comments for a specified credit memo. |
| `creditMemos.refund` | `adobecommerce.api.creditMemos.refund` | `destructive` | Prepare creditmemo to refund and save it. |
| `customerGroups.create` | `adobecommerce.api.customerGroups.create` | `destructive` | Save customer group. |
| `customerGroups.delete` | `adobecommerce.api.customerGroups.delete` | `destructive` | Delete customer group by ID. |
| `customerGroups.get` | `adobecommerce.api.customerGroups.get` | `read` | Get customer group by group ID. |
| `customerGroups.getDefault` | `adobecommerce.api.customerGroups.getDefault` | `read` | Get default customer group. |
| `customerGroups.getStoreDefault` | `adobecommerce.api.customerGroups.getStoreDefault` | `read` | Get default customer group. |
| `customerGroups.listPermissions` | `adobecommerce.api.customerGroups.listPermissions` | `read` | Check if customer group can be deleted. |
| `customerGroups.search` | `adobecommerce.api.customerGroups.search` | `read` | Retrieve customer groups. |
| `customerGroups.setDefault` | `adobecommerce.api.customerGroups.setDefault` | `destructive` | Set system default customer group. |
| `customerGroups.update` | `adobecommerce.api.customerGroups.update` | `destructive` | Save customer group. |
| `customers.activate` | `adobecommerce.api.customers.activate` | `destructive` | Activate a customer account using a key that was sent in a confirmation email. |
| `customers.create` | `adobecommerce.api.customers.create` | `destructive` | Create customer account. |
| `customers.createCart` | `adobecommerce.api.customers.createCart` | `destructive` | Creates an empty cart and quote for a specified customer if customer does not have a cart yet. |
| `customers.delete` | `adobecommerce.api.customers.delete` | `destructive` | Delete customer by Customer ID. |
| `customers.get` | `adobecommerce.api.customers.get` | `read` | Get customer by Customer ID. |
| `customers.getAddress` | `adobecommerce.api.customers.getAddress` | `read` | Retrieve customer address. |
| `customers.getAssignedCompany` | `adobecommerce.api.customers.getAssignedCompany` | `read` | Returns customer attributes for company by ID. |
| `customers.getBalance` | `adobecommerce.api.customers.getBalance` | `read` | Get customer store credit balance for a given website. |
| `customers.getBillingAddress` | `adobecommerce.api.customers.getBillingAddress` | `read` | Retrieve default billing address for the given customerId. |
| `customers.getConfirmationStatus` | `adobecommerce.api.customers.getConfirmationStatus` | `read` | Gets the account confirmation status. |
| `customers.getReadOnlyPermissions` | `adobecommerce.api.customers.getReadOnlyPermissions` | `read` | Check if customer can be deleted. |
| `customers.getShippingAddress` | `adobecommerce.api.customers.getShippingAddress` | `read` | Retrieve default shipping address for the given customerId. |
| `customers.listAssignedCompanies` | `adobecommerce.api.customers.listAssignedCompanies` | `read` | Returns a list of companies the customer is assigned to. |
| `customers.listCompanies` | `adobecommerce.api.customers.listCompanies` | `read` | Returns the list of company customer attributes. |
| `customers.resendConfirmation` | `adobecommerce.api.customers.resendConfirmation` | `destructive` | Resend confirmation email. |
| `customers.search` | `adobecommerce.api.customers.search` | `read` | Retrieve customers which match a specified criteria. |
| `customers.update` | `adobecommerce.api.customers.update` | `destructive` | Create or update a customer. |
| `customers.validate` | `adobecommerce.api.customers.validate` | `read` | Validate customer data. |
| `directory.getCountry` | `adobecommerce.api.directory.getCountry` | `read` | Get country and region information for the store. |
| `directory.getCurrency` | `adobecommerce.api.directory.getCurrency` | `read` | Get currency information for the store. |
| `directory.listCountries` | `adobecommerce.api.directory.listCountries` | `read` | Get all countries and regions information for the store. |
| `eav.createAttributeSet` | `adobecommerce.api.eav.createAttributeSet` | `write` | Create attribute set from data. |
| `eav.deleteAttributeSet` | `adobecommerce.api.eav.deleteAttributeSet` | `destructive` | Remove attribute set by given ID. |
| `eav.getAttributeSet` | `adobecommerce.api.eav.getAttributeSet` | `read` | Retrieve attribute set information based on given ID. |
| `eav.listAttributeSets` | `adobecommerce.api.eav.listAttributeSets` | `read` | Retrieve list of Attribute Sets This call returns an array of objects, but detailed information about each object’s attributes might not be included. |
| `eav.updateAttributeSet` | `adobecommerce.api.eav.updateAttributeSet` | `write` | Save attribute set data. |
| `giftWrappings.create` | `adobecommerce.api.giftWrappings.create` | `destructive` | Create/Update new gift wrapping with data object values. |
| `giftWrappings.delete` | `adobecommerce.api.giftWrappings.delete` | `destructive` | Delete gift wrapping. |
| `giftWrappings.get` | `adobecommerce.api.giftWrappings.get` | `read` | Return data object for specified wrapping ID and store. |
| `giftWrappings.list` | `adobecommerce.api.giftWrappings.list` | `read` | Return list of gift wrapping data objects based on search criteria. |
| `giftWrappings.update` | `adobecommerce.api.giftWrappings.update` | `destructive` | Create/Update new gift wrapping with data object values. |
| `hierarchy.get` | `adobecommerce.api.hierarchy.get` | `read` | Returns the list of teams and company users in the company structure. |
| `images.download` | `adobecommerce.api.images.download` | `read` | Download a public catalog image by its storage path on this store. No bearer token is sent. |
| `images.get` | `adobecommerce.api.images.get` | `read` | Return information about gallery entry. |
| `images.list` | `adobecommerce.api.images.list` | `read` | Retrieve the list of gallery entries associated with given product. |
| `images.remove` | `adobecommerce.api.images.remove` | `destructive` | Remove gallery entry. |
| `images.update` | `adobecommerce.api.images.update` | `destructive` | Update gallery entry. |
| `images.upload` | `adobecommerce.api.images.upload` | `write` | Create new gallery entry. |
| `inventory.assignSources` | `adobecommerce.api.inventory.assignSources` | `destructive` | Run mass product to source assignment. |
| `inventory.checkProduct` | `adobecommerce.api.inventory.checkProduct` | `read` | Get is product in salable for given SKU in a given Stock. |
| `inventory.checkRequestedQuantities` | `adobecommerce.api.inventory.checkRequestedQuantities` | `read` | Get whether products are salable in requested Qty for given set of SKUs in specified stock. |
| `inventory.checkRequestedQuantity` | `adobecommerce.api.inventory.checkRequestedQuantity` | `read` | Get is product salable for given SKU in a given Stock for a certain Qty. |
| `inventory.checkSalability` | `adobecommerce.api.inventory.checkSalability` | `read` | Get products salable status for given SKUs and given Stock. |
| `inventory.createStock` | `adobecommerce.api.inventory.createStock` | `write` | Save Stock data. |
| `inventory.exportSalableQuantity` | `adobecommerce.api.inventory.exportSalableQuantity` | `read` | Export product stock data filtered by search criteria. |
| `inventory.geocodeAddress` | `adobecommerce.api.inventory.geocodeAddress` | `read` | Get latitude and longitude object from address. |
| `inventory.geocodeAddresses` | `adobecommerce.api.inventory.geocodeAddresses` | `read` | Get all available latitude and longitude objects from address. |
| `inventory.getDistance` | `adobecommerce.api.inventory.getDistance` | `read` | Get distance between two points. |
| `inventory.getDistanceProvider` | `adobecommerce.api.inventory.getDistanceProvider` | `read` | Get Default distance provider code. |
| `inventory.getLowStockThreshold` | `adobecommerce.api.inventory.getLowStockThreshold` | `read` | Get the source item configuration. |
| `inventory.getSalableQuantity` | `adobecommerce.api.inventory.getSalableQuantity` | `read` | Get Product Quantity for given SKU and Stock. |
| `inventory.getSource` | `adobecommerce.api.inventory.getSource` | `read` | Get Source data by given code. |
| `inventory.getStock` | `adobecommerce.api.inventory.getStock` | `read` | Get Stock data by given stockId. |
| `inventory.getStockIndex` | `adobecommerce.api.inventory.getStockIndex` | `read` | Provides stock index export from inventory_stock_% table. |
| `inventory.listPickupLocations` | `adobecommerce.api.inventory.listPickupLocations` | `read` | Get Pickup Locations according to the results of filtration by Search Request. |
| `inventory.listSelectionAlgorithms` | `adobecommerce.api.inventory.listSelectionAlgorithms` | `read` | Returns a list of registered Source Selection Algorithm (SSA) data interfaces available in the system. |
| `inventory.listSourceItems` | `adobecommerce.api.inventory.listSourceItems` | `read` | Get sourceitems. |
| `inventory.listSourceLinks` | `adobecommerce.api.inventory.listSourceLinks` | `read` | Find StockSourceLink list by given SearchCriteria. |
| `inventory.listSources` | `adobecommerce.api.inventory.listSources` | `read` | Find Sources by SearchCriteria SearchCriteria is not required because load all stocks is useful case. |
| `inventory.listSourcesByPriority` | `adobecommerce.api.inventory.listSourcesByPriority` | `read` | Get Sources assigned to Stock ordered by priority If Stock with given id doesn't exist then return an empty array. |
| `inventory.listStocks` | `adobecommerce.api.inventory.listStocks` | `read` | Find Stocks by given SearchCriteria SearchCriteria is not required because load all stocks is useful case. |
| `inventory.resolveStock` | `adobecommerce.api.inventory.resolveStock` | `read` | Resolve Stock by Sales Channel type and code. |
| `inventory.searchPickupLocations` | `adobecommerce.api.inventory.searchPickupLocations` | `read` | Get Pickup Locations according to the results of filtration by Search Request. |
| `inventory.selectSources` | `adobecommerce.api.inventory.selectSources` | `read` | Executes the source selection service using the provided inventory request and algorithm code. |
| `inventory.transferSources` | `adobecommerce.api.inventory.transferSources` | `destructive` | Run bulk inventory transfer. |
| `inventory.unassignSources` | `adobecommerce.api.inventory.unassignSources` | `destructive` | Run mass product to source un-assignment. |
| `inventory.updateStock` | `adobecommerce.api.inventory.updateStock` | `write` | Save Stock data. |
| `invoices.addComment` | `adobecommerce.api.invoices.addComment` | `destructive` | Performs persist operations for a specified invoice comment. |
| `invoices.capture` | `adobecommerce.api.invoices.capture` | `destructive` | Sets invoice capture. |
| `invoices.create` | `adobecommerce.api.invoices.create` | `destructive` | Performs persist operations for a specified invoice. |
| `invoices.get` | `adobecommerce.api.invoices.get` | `read` | Loads a specified invoice. |
| `invoices.list` | `adobecommerce.api.invoices.list` | `read` | Lists invoices that match specified search criteria. |
| `invoices.listComments` | `adobecommerce.api.invoices.listComments` | `read` | Lists comments for a specified invoice. |
| `invoices.refundInvoice` | `adobecommerce.api.invoices.refundInvoice` | `destructive` | Create refund for invoice. |
| `invoices.void` | `adobecommerce.api.invoices.void` | `destructive` | Voids a specified invoice. |
| `negotiableCarts.applyCoupon` | `adobecommerce.api.negotiableCarts.applyCoupon` | `destructive` | Adds a coupon by code to a specified cart. |
| `negotiableCarts.estimateShippingMethods` | `adobecommerce.api.negotiableCarts.estimateShippingMethods` | `read` | Estimate shipping by address and return list of available shipping methods. |
| `negotiableCarts.estimateShippingMethodsByAddress` | `adobecommerce.api.negotiableCarts.estimateShippingMethodsByAddress` | `read` | Estimate shipping. |
| `negotiableCarts.getBillingAddress` | `adobecommerce.api.negotiableCarts.getBillingAddress` | `read` | Returns the billing address for a specified quote. |
| `negotiableCarts.getTotals` | `adobecommerce.api.negotiableCarts.getTotals` | `read` | Returns quote totals data for a specified cart. |
| `negotiableCarts.removeCoupon` | `adobecommerce.api.negotiableCarts.removeCoupon` | `destructive` | Deletes a coupon from a specified cart. |
| `negotiableCarts.setBillingAddress` | `adobecommerce.api.negotiableCarts.setBillingAddress` | `write` | Assigns a specified billing address to a specified cart. |
| `negotiableCarts.setShippingInformation` | `adobecommerce.api.negotiableCarts.setShippingInformation` | `write` | Set the shipping address, carrier and delivery method for a cart. |
| `negotiableQuote.createDraft` | `adobecommerce.api.negotiableQuote.createDraft` | `write` | Create a new empty B2B quote with NegotiableQuoteInterface::STATUS_DRAFT_BY_ADMIN status. |
| `negotiableQuote.decline` | `adobecommerce.api.negotiableQuote.decline` | `destructive` | Decline the B2B quote. |
| `negotiableQuote.duplicate` | `adobecommerce.api.negotiableQuote.duplicate` | `write` | Duplicate Negotiable Quote based on the ID of existing negotiable quote. |
| `negotiableQuote.listComments` | `adobecommerce.api.negotiableQuote.listComments` | `read` | Returns comments for a specified negotiable quote. |
| `negotiableQuote.refreshPrices` | `adobecommerce.api.negotiableQuote.refreshPrices` | `destructive` | Refreshes item prices, taxes, discounts, cart rules in the negotiable quote as per the latest changes in the catalog / shared catalog and in the price rules. |
| `negotiableQuote.request` | `adobecommerce.api.negotiableQuote.request` | `destructive` | Create a B2B quote based on a regular Magento quote. |
| `negotiableQuote.setShippingMethod` | `adobecommerce.api.negotiableQuote.setShippingMethod` | `write` | Updates the shipping method on a negotiable quote. |
| `negotiableQuote.submitToCustomer` | `adobecommerce.api.negotiableQuote.submitToCustomer` | `destructive` | Submit the B2B quote to the customer. |
| `negotiableQuoteTemplate.createDraft` | `adobecommerce.api.negotiableQuoteTemplate.createDraft` | `write` | Create a new empty B2B quote template with NegotiableQuoteInterface::STATUS_DRAFT_BY_ADMIN status. |
| `negotiableQuoteTemplate.generateQuote` | `adobecommerce.api.negotiableQuoteTemplate.generateQuote` | `destructive` | Generate quote from template. |
| `negotiableQuoteTemplate.get` | `adobecommerce.api.negotiableQuoteTemplate.get` | `read` | Return the negotiable quote template for a specified quote ID. |
| `negotiableQuoteTemplate.getReferenceLink` | `adobecommerce.api.negotiableQuoteTemplate.getReferenceLink` | `read` | Get reference document link by id. |
| `negotiableQuoteTemplate.list` | `adobecommerce.api.negotiableQuoteTemplate.list` | `read` | Get list of quote templates. |
| `negotiableQuoteTemplate.listReferenceLinks` | `adobecommerce.api.negotiableQuoteTemplate.listReferenceLinks` | `read` | Get list of reference document links. |
| `negotiableQuoteTemplate.request` | `adobecommerce.api.negotiableQuoteTemplate.request` | `destructive` | Create a template for a quote. |
| `orders.addComment` | `adobecommerce.api.orders.addComment` | `destructive` | Adds a comment to a specified order. |
| `orders.cancel` | `adobecommerce.api.orders.cancel` | `destructive` | Cancels a specified order. |
| `orders.create` | `adobecommerce.api.orders.create` | `destructive` | Performs persist operations for a specified order. |
| `orders.createInvoice` | `adobecommerce.api.orders.createInvoice` | `destructive` | Order/{orderId}/invoice. |
| `orders.get` | `adobecommerce.api.orders.get` | `read` | Loads a specified order. |
| `orders.getItem` | `adobecommerce.api.orders.getItem` | `read` | Loads a specified order item. |
| `orders.hold` | `adobecommerce.api.orders.hold` | `destructive` | Holds a specified order. |
| `orders.list` | `adobecommerce.api.orders.list` | `read` | Lists orders that match specified search criteria. |
| `orders.listComments` | `adobecommerce.api.orders.listComments` | `read` | Lists comments for a specified order. |
| `orders.listItems` | `adobecommerce.api.orders.listItems` | `read` | Lists order items that match specified search criteria. |
| `orders.listStatuses` | `adobecommerce.api.orders.listStatuses` | `read` | Gets the status for a specified order. |
| `orders.notifyReadyForPickup` | `adobecommerce.api.orders.notifyReadyForPickup` | `destructive` | Notify customer that the orders is ready for pickup. |
| `orders.place` | `adobecommerce.api.orders.place` | `destructive` | Performs persist operations for a specified order. |
| `orders.refund` | `adobecommerce.api.orders.refund` | `destructive` | Create offline refund for order. |
| `orders.ship` | `adobecommerce.api.orders.ship` | `destructive` | Creates new Shipment for given Order. |
| `orders.unhold` | `adobecommerce.api.orders.unhold` | `destructive` | Releases a specified order from hold status. |
| `orders.updateAddress` | `adobecommerce.api.orders.updateAddress` | `destructive` | Performs persist operations for a specified order address. |
| `products.addAttributeOption` | `adobecommerce.api.products.addAttributeOption` | `write` | Add option to attribute. |
| `products.addLinks` | `adobecommerce.api.products.addLinks` | `destructive` | Assign a product link to another product. |
| `products.addWebsite` | `adobecommerce.api.products.addWebsite` | `destructive` | Assign a product to the website. |
| `products.assignAttribute` | `adobecommerce.api.products.assignAttribute` | `destructive` | Assign attribute to attribute set. |
| `products.create` | `adobecommerce.api.products.create` | `write` | Check the SKU and create a disabled product only if the store returns 404. Requires catalog read access. Use products.update for an existing product. |
| `products.createAttribute` | `adobecommerce.api.products.createAttribute` | `write` | Save attribute data. Use products.createAttributeWithVisibility to change live settings. |
| `products.createAttributeGroup` | `adobecommerce.api.products.createAttributeGroup` | `write` | Save attribute group. |
| `products.createAttributeSet` | `adobecommerce.api.products.createAttributeSet` | `write` | Create attribute set from data. |
| `products.createAttributeWithVisibility` | `adobecommerce.api.products.createAttributeWithVisibility` | `destructive` | Save attribute data. Allows changes to is_pagebuilder_enabled, is_visible, is_visible_in_advanced_search, is_visible_in_grid, is_visible_on_front, is_wysiwyg_enabled. |
| `products.createOption` | `adobecommerce.api.products.createOption` | `destructive` | Save Custom Option. |
| `products.createWithVisibility` | `adobecommerce.api.products.createWithVisibility` | `destructive` | Create product. Allows changes to status, visibility. |
| `products.delete` | `adobecommerce.api.products.delete` | `destructive` | Products/{sku}. |
| `products.deleteAttribute` | `adobecommerce.api.products.deleteAttribute` | `destructive` | Delete Attribute by id. |
| `products.deleteAttributeGroup` | `adobecommerce.api.products.deleteAttributeGroup` | `destructive` | Remove attribute group by id. |
| `products.deleteAttributeOption` | `adobecommerce.api.products.deleteAttributeOption` | `destructive` | Delete option from attribute. |
| `products.deleteAttributeSet` | `adobecommerce.api.products.deleteAttributeSet` | `destructive` | Remove attribute set by given ID. |
| `products.deleteCosts` | `adobecommerce.api.products.deleteCosts` | `destructive` | Delete product cost. |
| `products.deleteLink` | `adobecommerce.api.products.deleteLink` | `destructive` | Products/{sku}/links/{type}/{linkedProductSku}. |
| `products.deleteOption` | `adobecommerce.api.products.deleteOption` | `destructive` | Products/{sku}/options/{optionId}. |
| `products.deleteSpecialPrices` | `adobecommerce.api.products.deleteSpecialPrices` | `destructive` | Delete product's special price. |
| `products.deleteTierPrice` | `adobecommerce.api.products.deleteTierPrice` | `destructive` | Remove tier price from product. |
| `products.deleteTierPrices` | `adobecommerce.api.products.deleteTierPrices` | `destructive` | Delete product tier prices. |
| `products.get` | `adobecommerce.api.products.get` | `read` | Get info about product by product SKU. |
| `products.getAttribute` | `adobecommerce.api.products.getAttribute` | `read` | Retrieve specific attribute. |
| `products.getAttributeSet` | `adobecommerce.api.products.getAttributeSet` | `read` | Retrieve attribute set information based on given ID. |
| `products.getBasePrices` | `adobecommerce.api.products.getBasePrices` | `read` | Return product prices. |
| `products.getCosts` | `adobecommerce.api.products.getCosts` | `read` | Return product prices. |
| `products.getFilterability` | `adobecommerce.api.products.getFilterability` | `read` | Retrieve 'is_filterable' property for specific attribute as integer. |
| `products.getOption` | `adobecommerce.api.products.getOption` | `read` | Get custom option for a specific product. |
| `products.getSpecialPrices` | `adobecommerce.api.products.getSpecialPrices` | `read` | Return product's special price. |
| `products.getTierPrices` | `adobecommerce.api.products.getTierPrices` | `read` | Return product prices. |
| `products.list` | `adobecommerce.api.products.list` | `read` | Get product list. |
| `products.listAttributeGroups` | `adobecommerce.api.products.listAttributeGroups` | `read` | Retrieve list of attribute groups. |
| `products.listAttributeOptions` | `adobecommerce.api.products.listAttributeOptions` | `read` | Retrieve list of attribute options. |
| `products.listAttributes` | `adobecommerce.api.products.listAttributes` | `read` | Retrieve all attributes for entity type. |
| `products.listAttributeSets` | `adobecommerce.api.products.listAttributeSets` | `read` | Retrieve list of Attribute Sets. |
| `products.listAttributeTypes` | `adobecommerce.api.products.listAttributeTypes` | `read` | Retrieve list of product attribute types. |
| `products.listLinkAttributes` | `adobecommerce.api.products.listLinkAttributes` | `read` | Provide a list of the product link type attributes. |
| `products.listLinks` | `adobecommerce.api.products.listLinks` | `read` | Provide the list of links for a specific product. |
| `products.listLinkTypes` | `adobecommerce.api.products.listLinkTypes` | `read` | Retrieve information about available product link types. |
| `products.listOptions` | `adobecommerce.api.products.listOptions` | `read` | Get the list of custom options for a specific product. |
| `products.listOptionTypes` | `adobecommerce.api.products.listOptionTypes` | `read` | Get custom option types. |
| `products.listSetAttributes` | `adobecommerce.api.products.listSetAttributes` | `read` | Retrieve related attributes based on given attribute set ID. |
| `products.listTierPrices` | `adobecommerce.api.products.listTierPrices` | `read` | Get tier price of product. |
| `products.listTypes` | `adobecommerce.api.products.listTypes` | `read` | Retrieve available product types. |
| `products.removeAttributeFromSet` | `adobecommerce.api.products.removeAttributeFromSet` | `destructive` | Remove attribute from attribute set. |
| `products.removeWebsite` | `adobecommerce.api.products.removeWebsite` | `destructive` | Remove the website assignment from the product by product sku. |
| `products.replaceLinks` | `adobecommerce.api.products.replaceLinks` | `destructive` | Save product link. |
| `products.replaceTierPrices` | `adobecommerce.api.products.replaceTierPrices` | `destructive` | Remove existing tier prices and replace them with the new ones. |
| `products.replaceWebsites` | `adobecommerce.api.products.replaceWebsites` | `destructive` | Assign a product to the website. |
| `products.setBasePrices` | `adobecommerce.api.products.setBasePrices` | `destructive` | Add or update product prices. |
| `products.setCosts` | `adobecommerce.api.products.setCosts` | `destructive` | Add or update product cost. |
| `products.setFilterability` | `adobecommerce.api.products.setFilterability` | `destructive` | Set 'is_filterable' property for specific attribute as integer. |
| `products.setSpecialPrices` | `adobecommerce.api.products.setSpecialPrices` | `destructive` | Add or update product's special price. |
| `products.setTierPrice` | `adobecommerce.api.products.setTierPrice` | `destructive` | Create tier price for product. |
| `products.setTierPrices` | `adobecommerce.api.products.setTierPrices` | `destructive` | Add or update product prices. |
| `products.update` | `adobecommerce.api.products.update` | `write` | Edit product text. Use products.updateWithVisibility for pricing, visibility, stock, links or replacement sets. |
| `products.updateAttribute` | `adobecommerce.api.products.updateAttribute` | `write` | Save attribute data. Use products.updateAttributeWithVisibility to change live settings. |
| `products.updateAttributeGroup` | `adobecommerce.api.products.updateAttributeGroup` | `write` | Save attribute group. |
| `products.updateAttributeOption` | `adobecommerce.api.products.updateAttributeOption` | `write` | Update attribute option. |
| `products.updateAttributeSet` | `adobecommerce.api.products.updateAttributeSet` | `write` | Save attribute set data. |
| `products.updateAttributeWithVisibility` | `adobecommerce.api.products.updateAttributeWithVisibility` | `destructive` | Save attribute data. Allows changes to is_pagebuilder_enabled, is_visible, is_visible_in_advanced_search, is_visible_in_grid, is_visible_on_front, is_wysiwyg_enabled. |
| `products.updateOption` | `adobecommerce.api.products.updateOption` | `destructive` | Save Custom Option. |
| `products.updateStockItem` | `adobecommerce.api.products.updateStockItem` | `destructive` | Products/{productSku}/stockItems/{itemId}. |
| `products.updateWithVisibility` | `adobecommerce.api.products.updateWithVisibility` | `destructive` | Create product. Allows changes to status, visibility. |
| `productsRenderInfo.list` | `adobecommerce.api.productsRenderInfo.list` | `read` | Collect and retrieve the list of product render info. |
| `purchaseOrderCarts.estimateShippingMethods` | `adobecommerce.api.purchaseOrderCarts.estimateShippingMethods` | `read` | Estimate shipping by address and return list of available shipping methods. |
| `purchaseOrderCarts.estimateShippingMethodsByAddress` | `adobecommerce.api.purchaseOrderCarts.estimateShippingMethodsByAddress` | `read` | Estimate shipping. |
| `purchaseOrderCarts.getTotals` | `adobecommerce.api.purchaseOrderCarts.getTotals` | `read` | Returns quote totals data for a specified cart. |
| `purchaseOrderCarts.setBillingAddress` | `adobecommerce.api.purchaseOrderCarts.setBillingAddress` | `write` | Assigns a specified billing address to a specified cart. |
| `requisitionLists.create` | `adobecommerce.api.requisitionLists.create` | `write` | Save Requisition List. |
| `returns.addComment` | `adobecommerce.api.returns.addComment` | `destructive` | Add comment. |
| `returns.addTrackingNumber` | `adobecommerce.api.returns.addTrackingNumber` | `destructive` | Add track. |
| `returns.create` | `adobecommerce.api.returns.create` | `destructive` | Save RMA. |
| `returns.delete` | `adobecommerce.api.returns.delete` | `destructive` | Delete RMA. |
| `returns.deleteTrackingNumber` | `adobecommerce.api.returns.deleteTrackingNumber` | `destructive` | Remove track by id. |
| `returns.get` | `adobecommerce.api.returns.get` | `read` | Return data object for specified RMA id. |
| `returns.list` | `adobecommerce.api.returns.list` | `read` | Return list of rma data objects based on search criteria. |
| `returns.listComments` | `adobecommerce.api.returns.listComments` | `read` | Comments list. |
| `returns.listLabels` | `adobecommerce.api.returns.listLabels` | `read` | Get shipping label int the PDF format. |
| `returns.listTrackingNumbers` | `adobecommerce.api.returns.listTrackingNumbers` | `read` | Get track list. |
| `returns.update` | `adobecommerce.api.returns.update` | `destructive` | Save RMA. |
| `returnsAttributeMetadata.get` | `adobecommerce.api.returnsAttributeMetadata.get` | `read` | Retrieve attribute metadata. |
| `returnsAttributeMetadata.getForm` | `adobecommerce.api.returnsAttributeMetadata.getForm` | `read` | Retrieve all attributes filtered by form code. |
| `returnsAttributeMetadata.list` | `adobecommerce.api.returnsAttributeMetadata.list` | `read` | Get all attribute metadata. |
| `returnsAttributeMetadata.listCustomFields` | `adobecommerce.api.returnsAttributeMetadata.listCustomFields` | `read` | Get custom attribute metadata for the given Data object's attribute set. |
| `salesRules.create` | `adobecommerce.api.salesRules.create` | `destructive` | Save sales rule. |
| `salesRules.delete` | `adobecommerce.api.salesRules.delete` | `destructive` | Delete rule by ID. |
| `salesRules.get` | `adobecommerce.api.salesRules.get` | `read` | Get rule by ID. |
| `salesRules.search` | `adobecommerce.api.salesRules.search` | `read` | Retrieve sales rules that match te specified criteria. |
| `salesRules.update` | `adobecommerce.api.salesRules.update` | `destructive` | Save sales rule. |
| `search.query` | `adobecommerce.api.search.query` | `read` | Make Full Text Search and return found Documents. |
| `sharedCatalog.assignCategories` | `adobecommerce.api.sharedCatalog.assignCategories` | `destructive` | Add categories into the shared catalog. |
| `sharedCatalog.assignCompanies` | `adobecommerce.api.sharedCatalog.assignCompanies` | `destructive` | Assign companies to a shared catalog. |
| `sharedCatalog.assignProducts` | `adobecommerce.api.sharedCatalog.assignProducts` | `destructive` | Add products into the shared catalog. |
| `sharedCatalog.create` | `adobecommerce.api.sharedCatalog.create` | `destructive` | Create or update Shared Catalog service. |
| `sharedCatalog.delete` | `adobecommerce.api.sharedCatalog.delete` | `destructive` | Delete a shared catalog by ID. |
| `sharedCatalog.get` | `adobecommerce.api.sharedCatalog.get` | `read` | Return the following properties for the selected shared catalog: ID, Store Group ID, Name, Type, Description, Customer Group, Tax Class. |
| `sharedCatalog.list` | `adobecommerce.api.sharedCatalog.list` | `read` | Return the list of shared catalogs and basic properties for each catalog. |
| `sharedCatalog.listCategories` | `adobecommerce.api.sharedCatalog.listCategories` | `read` | Return the list of categories in the selected shared catalog. |
| `sharedCatalog.listCompanies` | `adobecommerce.api.sharedCatalog.listCompanies` | `read` | Return the list of company IDs for the companies assigned to the selected catalog. |
| `sharedCatalog.listProducts` | `adobecommerce.api.sharedCatalog.listProducts` | `read` | Return the list of product SKUs in the selected shared catalog. |
| `sharedCatalog.unassignCategories` | `adobecommerce.api.sharedCatalog.unassignCategories` | `destructive` | Remove the specified categories from the shared catalog. |
| `sharedCatalog.unassignCompanies` | `adobecommerce.api.sharedCatalog.unassignCompanies` | `destructive` | Unassign companies from a shared catalog. |
| `sharedCatalog.unassignProducts` | `adobecommerce.api.sharedCatalog.unassignProducts` | `destructive` | Remove the specified products from the shared catalog. |
| `sharedCatalog.update` | `adobecommerce.api.sharedCatalog.update` | `destructive` | Create or update Shared Catalog service. |
| `shipments.addComment` | `adobecommerce.api.shipments.addComment` | `destructive` | Performs persist operations for a specified shipment comment. |
| `shipments.addTracking` | `adobecommerce.api.shipments.addTracking` | `destructive` | Performs persist operations for a specified shipment track. |
| `shipments.create` | `adobecommerce.api.shipments.create` | `destructive` | Performs persist operations for a specified shipment. |
| `shipments.deleteTracking` | `adobecommerce.api.shipments.deleteTracking` | `destructive` | Deletes a specified shipment track by ID. |
| `shipments.get` | `adobecommerce.api.shipments.get` | `read` | Loads a specified shipment. |
| `shipments.getLabel` | `adobecommerce.api.shipments.getLabel` | `read` | Gets a specified shipment label. |
| `shipments.list` | `adobecommerce.api.shipments.list` | `read` | Lists shipments that match specified search criteria. |
| `shipments.listComments` | `adobecommerce.api.shipments.listComments` | `read` | Lists comments for a specified shipment. |
| `stockItems.get` | `adobecommerce.api.stockItems.get` | `read` | StockItems/{productSku}. |
| `stockItems.listLowStock` | `adobecommerce.api.stockItems.listLowStock` | `read` | Retrieves a list of SKU's with low inventory qty. |
| `stockStatuses.get` | `adobecommerce.api.stockStatuses.get` | `read` | StockStatuses/{productSku}. |
| `store.listConfigs` | `adobecommerce.api.store.listConfigs` | `read` | Store/storeConfigs. |
| `store.listGroups` | `adobecommerce.api.store.listGroups` | `read` | Retrieve list of all groups. |
| `store.listViews` | `adobecommerce.api.store.listViews` | `read` | Retrieve list of all stores. |
| `store.listWebsites` | `adobecommerce.api.store.listWebsites` | `read` | Retrieve list of all websites. |
| `taxClasses.create` | `adobecommerce.api.taxClasses.create` | `destructive` | Create a Tax Class. |
| `taxClasses.delete` | `adobecommerce.api.taxClasses.delete` | `destructive` | Delete a tax class with the given tax class id. |
| `taxClasses.get` | `adobecommerce.api.taxClasses.get` | `read` | Get a tax class with the given tax class id. |
| `taxClasses.search` | `adobecommerce.api.taxClasses.search` | `read` | Retrieve tax classes which match a specific criteria. |
| `taxClasses.update` | `adobecommerce.api.taxClasses.update` | `destructive` | Create a Tax Class. |
| `taxRates.create` | `adobecommerce.api.taxRates.create` | `destructive` | Create or update tax rate. |
| `taxRates.delete` | `adobecommerce.api.taxRates.delete` | `destructive` | Delete tax rate. |
| `taxRates.get` | `adobecommerce.api.taxRates.get` | `read` | Get tax rate. |
| `taxRates.search` | `adobecommerce.api.taxRates.search` | `read` | Search TaxRates This call returns an array of objects, but detailed information about each object’s attributes might not be included. |
| `taxRates.update` | `adobecommerce.api.taxRates.update` | `destructive` | Create or update tax rate. |
| `taxRules.create` | `adobecommerce.api.taxRules.create` | `destructive` | Save TaxRule. |
| `taxRules.delete` | `adobecommerce.api.taxRules.delete` | `destructive` | Delete TaxRule. |
| `taxRules.get` | `adobecommerce.api.taxRules.get` | `read` | Get TaxRule. |
| `taxRules.search` | `adobecommerce.api.taxRules.search` | `read` | Search tax rules. The result contains items, search_criteria and total_count. |
| `taxRules.update` | `adobecommerce.api.taxRules.update` | `destructive` | Save TaxRule. |
| `team.get` | `adobecommerce.api.team.get` | `read` | Returns data for a team in the company, by entity id. |
| `team.list` | `adobecommerce.api.team.list` | `read` | Returns the list of teams for the specified search criteria (team name or description). |
| `team.update` | `adobecommerce.api.team.update` | `destructive` | Update a team in the company structure. |
| `transactions.get` | `adobecommerce.api.transactions.get` | `read` | Loads a specified transaction. |
| `transactions.list` | `adobecommerce.api.transactions.list` | `read` | Lists transactions that match specified search criteria. |

## Auth

Use Magento Open Source or Adobe Commerce on premises.

## Webhooks

Handles 1 webhook event. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/adobecommerce

## License

Apache-2.0
