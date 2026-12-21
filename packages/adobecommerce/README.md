# @corsair-dev/adobecommerce

Manage products, categories and inventory, read orders and invoices, and process signed Adobe Commerce notifications.

## Install

```bash
pnpm add @corsair-dev/adobecommerce
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `addresses.deleteAddressId` | `adobecommerce.api.addresses.deleteAddressId` | `destructive` | Delete customer address by ID. |
| `attributeMetadata.getCustomer` | `adobecommerce.api.attributeMetadata.getCustomer` | `read` | Get all attribute metadata. |
| `attributeMetadata.getCustomerAddress` | `adobecommerce.api.attributeMetadata.getCustomerAddress` | `read` | Get all attribute metadata. |
| `attributeMetadata.getCustomerAddressAttributeAttributeCode` | `adobecommerce.api.attributeMetadata.getCustomerAddressAttributeAttributeCode` | `read` | Retrieve attribute metadata. |
| `attributeMetadata.getCustomerAddressCustom` | `adobecommerce.api.attributeMetadata.getCustomerAddressCustom` | `read` | Get custom attributes metadata for the given data interface. |
| `attributeMetadata.getCustomerAddressFormFormCode` | `adobecommerce.api.attributeMetadata.getCustomerAddressFormFormCode` | `read` | Retrieve all attributes filtered by form code. |
| `attributeMetadata.getCustomerAttributeAttributeCode` | `adobecommerce.api.attributeMetadata.getCustomerAttributeAttributeCode` | `read` | Retrieve attribute metadata. |
| `attributeMetadata.getCustomerCustom` | `adobecommerce.api.attributeMetadata.getCustomerCustom` | `read` | Get custom attributes metadata for the given data interface. |
| `attributeMetadata.getCustomerFormFormCode` | `adobecommerce.api.attributeMetadata.getCustomerFormFormCode` | `read` | Retrieve all attributes filtered by form code. |
| `bundleProducts.deleteSkuOptionsOptionId` | `adobecommerce.api.bundleProducts.deleteSkuOptionsOptionId` | `destructive` | Remove bundle option. |
| `bundleProducts.deleteSkuOptionsOptionIdChildrenChildSku` | `adobecommerce.api.bundleProducts.deleteSkuOptionsOptionIdChildrenChildSku` | `destructive` | Remove product from Bundle product option. |
| `bundleProducts.getOptionsTypes` | `adobecommerce.api.bundleProducts.getOptionsTypes` | `read` | Get all types for options for bundle products. |
| `bundleProducts.getProductSkuChildren` | `adobecommerce.api.bundleProducts.getProductSkuChildren` | `read` | Get all children for Bundle product. |
| `bundleProducts.getSkuOptionsAll` | `adobecommerce.api.bundleProducts.getSkuOptionsAll` | `read` | Get all options for bundle product. |
| `bundleProducts.getSkuOptionsOptionId` | `adobecommerce.api.bundleProducts.getSkuOptionsOptionId` | `read` | Get option for bundle product. |
| `bundleProducts.postOptionsAdd` | `adobecommerce.api.bundleProducts.postOptionsAdd` | `destructive` | Add new option for bundle product. |
| `bundleProducts.postSkuLinksOptionId` | `adobecommerce.api.bundleProducts.postSkuLinksOptionId` | `destructive` | Add child product to specified Bundle option by product sku. |
| `bundleProducts.putOptionsOptionId` | `adobecommerce.api.bundleProducts.putOptionsOptionId` | `destructive` | Add new option for bundle product. |
| `bundleProducts.putSkuLinksId` | `adobecommerce.api.bundleProducts.putSkuLinksId` | `destructive` | Bundle-products/{sku}/links/{id}. |
| `carts.deleteCartIdBalanceUnapply` | `adobecommerce.api.carts.deleteCartIdBalanceUnapply` | `destructive` | Remove store credit from cart. |
| `carts.deleteCartIdCoupons` | `adobecommerce.api.carts.deleteCartIdCoupons` | `destructive` | Deletes a coupon from a specified cart. |
| `carts.deleteCartIdItemsItemId` | `adobecommerce.api.carts.deleteCartIdItemsItemId` | `destructive` | Removes the specified item from the specified cart. |
| `carts.getCartId` | `adobecommerce.api.carts.getCartId` | `read` | Enables an administrative user to return information for a specified cart. |
| `carts.getCartIdBillingaddress` | `adobecommerce.api.carts.getCartIdBillingaddress` | `read` | Returns the billing address for a specified quote. |
| `carts.getCartIdCoupons` | `adobecommerce.api.carts.getCartIdCoupons` | `read` | Returns information for a coupon in a specified cart. |
| `carts.getCartIdGiftmessage` | `adobecommerce.api.carts.getCartIdGiftmessage` | `read` | Return the gift message for a specified order. |
| `carts.getCartIdGiftmessageItemId` | `adobecommerce.api.carts.getCartIdGiftmessageItemId` | `read` | Return the gift message for a specified item in a specified shopping cart. |
| `carts.getCartIdItems` | `adobecommerce.api.carts.getCartIdItems` | `read` | Lists items that are assigned to a specified cart. |
| `carts.getCartIdShippingmethods` | `adobecommerce.api.carts.getCartIdShippingmethods` | `read` | Lists applicable shipping methods for a specified quote. |
| `carts.getCartIdTotals` | `adobecommerce.api.carts.getCartIdTotals` | `read` | Returns quote totals data for a specified cart. |
| `carts.getGetV2CartsCartIdCoupons` | `adobecommerce.api.carts.getGetV2CartsCartIdCoupons` | `read` | Returns information for all coupons in a specified cart. |
| `carts.getSearch` | `adobecommerce.api.carts.getSearch` | `read` | Get search. |
| `carts.postAll` | `adobecommerce.api.carts.postAll` | `destructive` | Creates an empty cart and quote for a guest. |
| `carts.postCartIdBalanceApply` | `adobecommerce.api.carts.postCartIdBalanceApply` | `destructive` | Apply store credit. |
| `carts.postCartIdBillingaddress` | `adobecommerce.api.carts.postCartIdBillingaddress` | `destructive` | Assigns a specified billing address to a specified cart. |
| `carts.postCartIdEstimateshippingmethods` | `adobecommerce.api.carts.postCartIdEstimateshippingmethods` | `destructive` | Estimate shipping by address and return list of available shipping methods. |
| `carts.postCartIdEstimateshippingmethodsbyaddressid` | `adobecommerce.api.carts.postCartIdEstimateshippingmethodsbyaddressid` | `destructive` | Estimate shipping. |
| `carts.postCartIdGiftmessage` | `adobecommerce.api.carts.postCartIdGiftmessage` | `destructive` | Set the gift message for an entire order. |
| `carts.postCartIdGiftmessageItemId` | `adobecommerce.api.carts.postCartIdGiftmessageItemId` | `destructive` | Set the gift message for a specified item in a specified shopping cart. |
| `carts.postCartIdShippinginformation` | `adobecommerce.api.carts.postCartIdShippinginformation` | `destructive` | Carts/{cartId}/shipping-information. |
| `carts.postCartIdTotalsinformation` | `adobecommerce.api.carts.postCartIdTotalsinformation` | `destructive` | Calculate quote totals based on address and shipping method. |
| `carts.postQuoteIdItems` | `adobecommerce.api.carts.postQuoteIdItems` | `destructive` | Add/update the specified cart item. |
| `carts.putCartId` | `adobecommerce.api.carts.putCartId` | `destructive` | Assigns a specified customer to a specified shopping cart. |
| `carts.putCartIdCouponsCouponCode` | `adobecommerce.api.carts.putCartIdCouponsCouponCode` | `destructive` | Adds a coupon by code to a specified cart. |
| `carts.putCartIdItemsItemId` | `adobecommerce.api.carts.putCartIdItemsItemId` | `destructive` | Add/update the specified cart item. |
| `carts.putCartIdOrder` | `adobecommerce.api.carts.putCartIdOrder` | `destructive` | Places an order for a specified cart. |
| `categories.deleteCategoryId` | `adobecommerce.api.categories.deleteCategoryId` | `destructive` | Delete category by identifier. |
| `categories.deleteCategoryIdProductsSku` | `adobecommerce.api.categories.deleteCategoryIdProductsSku` | `destructive` | Remove the product assignment from the category by category id and sku. |
| `categories.getAll` | `adobecommerce.api.categories.getAll` | `read` | Retrieve list of categories. |
| `categories.getAttributes` | `adobecommerce.api.categories.getAttributes` | `read` | Retrieve all attributes for entity type. |
| `categories.getAttributesAttributeCode` | `adobecommerce.api.categories.getAttributesAttributeCode` | `read` | Retrieve specific attribute. |
| `categories.getAttributesAttributeCodeOptions` | `adobecommerce.api.categories.getAttributesAttributeCodeOptions` | `read` | Retrieve list of attribute options. |
| `categories.getCategoryId` | `adobecommerce.api.categories.getCategoryId` | `read` | Get info about category by category id. |
| `categories.getCategoryIdProducts` | `adobecommerce.api.categories.getCategoryIdProducts` | `read` | Get products assigned to category. |
| `categories.getList` | `adobecommerce.api.categories.getList` | `read` | Get category list. |
| `categories.postAll` | `adobecommerce.api.categories.postAll` | `write` | Create category service. |
| `categories.postCategoryIdProducts` | `adobecommerce.api.categories.postCategoryIdProducts` | `destructive` | Assign a product to the required category. |
| `categories.putCategoryIdMove` | `adobecommerce.api.categories.putCategoryIdMove` | `destructive` | Move category. |
| `categories.putCategoryIdProducts` | `adobecommerce.api.categories.putCategoryIdProducts` | `destructive` | Assign a product to the required category. |
| `categories.putId` | `adobecommerce.api.categories.putId` | `write` | Create category service. |
| `cmsBlock.deleteBlockId` | `adobecommerce.api.cmsBlock.deleteBlockId` | `destructive` | Delete block by ID. |
| `cmsBlock.getBlockId` | `adobecommerce.api.cmsBlock.getBlockId` | `read` | Retrieve block. |
| `cmsBlock.getSearch` | `adobecommerce.api.cmsBlock.getSearch` | `read` | Retrieve blocks matching the specified criteria. |
| `cmsBlock.postAll` | `adobecommerce.api.cmsBlock.postAll` | `write` | Save block. |
| `cmsBlock.putId` | `adobecommerce.api.cmsBlock.putId` | `destructive` | Save block. |
| `cmsPage.deletePageId` | `adobecommerce.api.cmsPage.deletePageId` | `destructive` | Delete page by ID. |
| `cmsPage.getPageId` | `adobecommerce.api.cmsPage.getPageId` | `read` | Retrieve page. |
| `cmsPage.getSearch` | `adobecommerce.api.cmsPage.getSearch` | `read` | Retrieve pages matching the specified criteria. |
| `cmsPage.postAll` | `adobecommerce.api.cmsPage.postAll` | `write` | Save page. |
| `cmsPage.putId` | `adobecommerce.api.cmsPage.putId` | `destructive` | Save page. |
| `company.deleteCompanyId` | `adobecommerce.api.company.deleteCompanyId` | `destructive` | Delete a company. Customers belonging to a company are not deleted with this request. |
| `company.deleteRoleRoleId` | `adobecommerce.api.company.deleteRoleRoleId` | `destructive` | Delete a role. |
| `company.getAll` | `adobecommerce.api.company.getAll` | `read` | Returns the list of companies. The list is an array of objects, and detailed information about item attributes might not be included. |
| `company.getCompanyId` | `adobecommerce.api.company.getCompanyId` | `read` | Returns company details. |
| `company.getRelations` | `adobecommerce.api.company.getRelations` | `read` | Get existing company relation(s). |
| `company.getRole` | `adobecommerce.api.company.getRole` | `read` | Returns the list of roles and permissions for a specified company. |
| `company.getRoleRoleId` | `adobecommerce.api.company.getRoleRoleId` | `read` | Returns the list of permissions for a specified role. |
| `company.getRoleRoleIdUsers` | `adobecommerce.api.company.getRoleRoleIdUsers` | `read` | View the list of company users assigned to a specified role. |
| `company.postAll` | `adobecommerce.api.company.postAll` | `destructive` | Create or update a company account. |
| `company.postRole` | `adobecommerce.api.company.postRole` | `destructive` | Create or update a role for a selected company. |
| `company.putAssignRoles` | `adobecommerce.api.company.putAssignRoles` | `destructive` | Change a role for a company user. |
| `company.putCompanyId` | `adobecommerce.api.company.putCompanyId` | `destructive` | Create or update a company account. |
| `company.putRoleId` | `adobecommerce.api.company.putRoleId` | `destructive` | Create or update a role for a selected company. |
| `companyCredits.getAll` | `adobecommerce.api.companyCredits.getAll` | `read` | Returns the list of credits for specified companies. |
| `companyCredits.getCompanyCompanyId` | `adobecommerce.api.companyCredits.getCompanyCompanyId` | `read` | Returns data on the credit limit for a specified company. |
| `companyCredits.getCreditId` | `adobecommerce.api.companyCredits.getCreditId` | `read` | Returns data on the credit limit for a specified credit limit ID. |
| `companyCredits.getHistory` | `adobecommerce.api.companyCredits.getHistory` | `read` | Returns the credit history for one or more companies. |
| `companyCredits.postCreditIdDecreaseBalance` | `adobecommerce.api.companyCredits.postCreditIdDecreaseBalance` | `destructive` | Post credit id decrease balance. |
| `companyCredits.postCreditIdIncreaseBalance` | `adobecommerce.api.companyCredits.postCreditIdIncreaseBalance` | `destructive` | Post credit id increase balance. |
| `companyCredits.putHistoryHistoryId` | `adobecommerce.api.companyCredits.putHistoryHistoryId` | `destructive` | Update the PO Number and/or comment for a Reimburse transaction. |
| `companyCredits.putId` | `adobecommerce.api.companyCredits.putId` | `destructive` | Update the following company credit attributes: credit currency, credit limit and setting to exceed credit. |
| `configurableProducts.deleteSkuChildrenChildSku` | `adobecommerce.api.configurableProducts.deleteSkuChildrenChildSku` | `destructive` | Remove configurable product option. |
| `configurableProducts.deleteSkuOptionsId` | `adobecommerce.api.configurableProducts.deleteSkuOptionsId` | `destructive` | Remove option from configurable product. |
| `configurableProducts.getSkuChildren` | `adobecommerce.api.configurableProducts.getSkuChildren` | `read` | Get all children for Configurable product. |
| `configurableProducts.getSkuOptionsAll` | `adobecommerce.api.configurableProducts.getSkuOptionsAll` | `read` | Get all options for configurable product. |
| `configurableProducts.getSkuOptionsId` | `adobecommerce.api.configurableProducts.getSkuOptionsId` | `read` | Get option for configurable product. |
| `configurableProducts.postSkuChild` | `adobecommerce.api.configurableProducts.postSkuChild` | `destructive` | Configurable-products/{sku}/child. |
| `configurableProducts.postSkuOptions` | `adobecommerce.api.configurableProducts.postSkuOptions` | `destructive` | Save option. |
| `configurableProducts.putSkuOptionsId` | `adobecommerce.api.configurableProducts.putSkuOptionsId` | `destructive` | Save option. |
| `configurableProducts.putVariation` | `adobecommerce.api.configurableProducts.putVariation` | `destructive` | Generate variation based on same product. |
| `coupons.deleteCouponId` | `adobecommerce.api.coupons.deleteCouponId` | `destructive` | Delete coupon by coupon id. |
| `coupons.getCouponId` | `adobecommerce.api.coupons.getCouponId` | `read` | Get coupon by coupon id. |
| `coupons.getSearch` | `adobecommerce.api.coupons.getSearch` | `read` | Get search. |
| `coupons.postAll` | `adobecommerce.api.coupons.postAll` | `destructive` | Save a coupon. |
| `coupons.postDeleteByCodes` | `adobecommerce.api.coupons.postDeleteByCodes` | `destructive` | Delete coupon by coupon codes. |
| `coupons.postDeleteByIds` | `adobecommerce.api.coupons.postDeleteByIds` | `destructive` | Delete coupon by coupon ids. |
| `coupons.postGenerate` | `adobecommerce.api.coupons.postGenerate` | `destructive` | Generate coupon for a rule. |
| `coupons.putCouponId` | `adobecommerce.api.coupons.putCouponId` | `destructive` | Save a coupon. |
| `creditmemo.getId` | `adobecommerce.api.creditmemo.getId` | `read` | Loads a specified credit memo. |
| `creditmemo.getIdComments` | `adobecommerce.api.creditmemo.getIdComments` | `read` | Lists comments for a specified credit memo. |
| `creditmemo.postAll` | `adobecommerce.api.creditmemo.postAll` | `destructive` | Performs persist operations for a specified credit memo. |
| `creditmemo.postIdComments` | `adobecommerce.api.creditmemo.postIdComments` | `destructive` | Performs persist operations for a specified entity. |
| `creditmemo.postRefund` | `adobecommerce.api.creditmemo.postRefund` | `destructive` | Prepare creditmemo to refund and save it. |
| `creditmemo.putId` | `adobecommerce.api.creditmemo.putId` | `destructive` | Cancels a specified credit memo. |
| `creditmemos.getAll` | `adobecommerce.api.creditmemos.getAll` | `read` | Get all. |
| `customerGroups.deleteId` | `adobecommerce.api.customerGroups.deleteId` | `destructive` | Delete customer group by ID. |
| `customerGroups.getDefault` | `adobecommerce.api.customerGroups.getDefault` | `read` | Get default customer group. |
| `customerGroups.getDefaultStoreId` | `adobecommerce.api.customerGroups.getDefaultStoreId` | `read` | Get default customer group. |
| `customerGroups.getId` | `adobecommerce.api.customerGroups.getId` | `read` | Get customer group by group ID. |
| `customerGroups.getIdPermissions` | `adobecommerce.api.customerGroups.getIdPermissions` | `read` | Check if customer group can be deleted. |
| `customerGroups.getSearch` | `adobecommerce.api.customerGroups.getSearch` | `read` | Get search. |
| `customerGroups.postAll` | `adobecommerce.api.customerGroups.postAll` | `destructive` | Save customer group. |
| `customerGroups.putDefaultId` | `adobecommerce.api.customerGroups.putDefaultId` | `destructive` | Set system default customer group. |
| `customerGroups.putId` | `adobecommerce.api.customerGroups.putId` | `destructive` | Save customer group. |
| `customers.deleteCustomerId` | `adobecommerce.api.customers.deleteCustomerId` | `destructive` | Delete customer by Customer ID. |
| `customers.getAddressesAddressId` | `adobecommerce.api.customers.getAddressesAddressId` | `read` | Retrieve customer address. |
| `customers.getCompanies` | `adobecommerce.api.customers.getCompanies` | `read` | Returns the list of company customer attributes. |
| `customers.getCustomerId` | `adobecommerce.api.customers.getCustomerId` | `read` | Get customer by Customer ID. |
| `customers.getCustomerIdBalanceWebsiteId` | `adobecommerce.api.customers.getCustomerIdBalanceWebsiteId` | `read` | Get customer store credit balance for a given website. |
| `customers.getCustomerIdBillingAddress` | `adobecommerce.api.customers.getCustomerIdBillingAddress` | `read` | Retrieve default billing address for the given customerId. |
| `customers.getCustomerIdCompanies` | `adobecommerce.api.customers.getCustomerIdCompanies` | `read` | Returns a list of companies the customer is assigned to. |
| `customers.getCustomerIdCompaniesCompanyId` | `adobecommerce.api.customers.getCustomerIdCompaniesCompanyId` | `read` | Returns customer attributes for company by ID. |
| `customers.getCustomerIdConfirm` | `adobecommerce.api.customers.getCustomerIdConfirm` | `read` | Gets the account confirmation status. |
| `customers.getCustomerIdPermissionsReadonly` | `adobecommerce.api.customers.getCustomerIdPermissionsReadonly` | `read` | Check if customer can be deleted. |
| `customers.getCustomerIdShippingAddress` | `adobecommerce.api.customers.getCustomerIdShippingAddress` | `read` | Retrieve default shipping address for the given customerId. |
| `customers.getSearch` | `adobecommerce.api.customers.getSearch` | `read` | Get search. |
| `customers.postActivate` | `adobecommerce.api.customers.postActivate` | `destructive` | Activate a customer account using a key that was sent in a confirmation email. |
| `customers.postAll` | `adobecommerce.api.customers.postAll` | `destructive` | Create customer account. Perform necessary business operations like sending email. |
| `customers.postConfirm` | `adobecommerce.api.customers.postConfirm` | `destructive` | Resend confirmation email. |
| `customers.postCustomerIdCarts` | `adobecommerce.api.customers.postCustomerIdCarts` | `destructive` | Creates an empty cart and quote for a specified customer if customer does not have a cart yet. |
| `customers.putCustomerId` | `adobecommerce.api.customers.putCustomerId` | `destructive` | Create or update a customer. |
| `customers.putValidate` | `adobecommerce.api.customers.putValidate` | `destructive` | Validate customer data. |
| `directory.getCountries` | `adobecommerce.api.directory.getCountries` | `read` | Get all countries and regions information for the store. |
| `directory.getCountriesCountryId` | `adobecommerce.api.directory.getCountriesCountryId` | `read` | Get country and region information for the store. |
| `directory.getCurrency` | `adobecommerce.api.directory.getCurrency` | `read` | Get currency information for the store. |
| `eav.deleteAttributesetsAttributeSetId` | `adobecommerce.api.eav.deleteAttributesetsAttributeSetId` | `destructive` | Remove attribute set by given ID. |
| `eav.getAttributesetsAttributeSetId` | `adobecommerce.api.eav.getAttributesetsAttributeSetId` | `read` | Retrieve attribute set information based on given ID. |
| `eav.getAttributesetsList` | `adobecommerce.api.eav.getAttributesetsList` | `read` | Get attributesets list. |
| `eav.postAttributesets` | `adobecommerce.api.eav.postAttributesets` | `destructive` | Create attribute set from data. |
| `eav.putAttributesetsAttributeSetId` | `adobecommerce.api.eav.putAttributesetsAttributeSetId` | `destructive` | Save attribute set data. |
| `giftWrappings.deleteId` | `adobecommerce.api.giftWrappings.deleteId` | `destructive` | Delete gift wrapping. |
| `giftWrappings.getAll` | `adobecommerce.api.giftWrappings.getAll` | `read` | Return list of gift wrapping data objects based on search criteria. |
| `giftWrappings.getId` | `adobecommerce.api.giftWrappings.getId` | `read` | Return data object for specified wrapping ID and store. |
| `giftWrappings.postAll` | `adobecommerce.api.giftWrappings.postAll` | `destructive` | Create/Update new gift wrapping with data object values. |
| `giftWrappings.putWrappingId` | `adobecommerce.api.giftWrappings.putWrappingId` | `destructive` | Create/Update new gift wrapping with data object values. |
| `hierarchy.getId` | `adobecommerce.api.hierarchy.getId` | `read` | Returns the list of teams and company users in the company structure. |
| `inventory.getAreproductsalableforrequestedqty` | `adobecommerce.api.inventory.getAreproductsalableforrequestedqty` | `read` | Get whether products are salable in requested Qty for given set of SKUs in specified stock. |
| `inventory.getAreproductssalable` | `adobecommerce.api.inventory.getAreproductssalable` | `read` | Get products salable status for given SKUs and given Stock. |
| `inventory.getDumpstockindexdataSalesChannelTypeSalesChannelCode` | `adobecommerce.api.inventory.getDumpstockindexdataSalesChannelTypeSalesChannelCode` | `read` | Provides stock index export from inventory_stock_% table. |
| `inventory.getExportstocksalableqtySalesChannelTypeSalesChannelCode` | `adobecommerce.api.inventory.getExportstocksalableqtySalesChannelTypeSalesChannelCode` | `read` | Export product stock data filtered by search criteria. |
| `inventory.getGetdistance` | `adobecommerce.api.inventory.getGetdistance` | `read` | Get distance between two points. |
| `inventory.getGetdistanceprovidercode` | `adobecommerce.api.inventory.getGetdistanceprovidercode` | `read` | Get Default distance provider code. |
| `inventory.getGetlatlngfromaddress` | `adobecommerce.api.inventory.getGetlatlngfromaddress` | `read` | Get latitude and longitude object from address. |
| `inventory.getGetlatslngsfromaddress` | `adobecommerce.api.inventory.getGetlatslngsfromaddress` | `read` | Get all available latitude and longitude objects from address. |
| `inventory.getGetproductsalablequantitySkuStockId` | `adobecommerce.api.inventory.getGetproductsalablequantitySkuStockId` | `read` | Get Product Quantity for given SKU and Stock. |
| `inventory.getGetsourcesassignedtostockorderedbypriorityStockId` | `adobecommerce.api.inventory.getGetsourcesassignedtostockorderedbypriorityStockId` | `read` | Get Sources assigned to Stock ordered by priority If Stock with given id doesn't exist then return an empty array. |
| `inventory.getInstorepickupPickuplocations` | `adobecommerce.api.inventory.getInstorepickupPickuplocations` | `read` | Get Pickup Locations according to the results of filtration by Search Request. |
| `inventory.getIsproductsalableforrequestedqtySkuStockIdRequestedQty` | `adobecommerce.api.inventory.getIsproductsalableforrequestedqtySkuStockIdRequestedQty` | `read` | Get is product salable for given SKU in a given Stock for a certain Qty. |
| `inventory.getIsproductsalableSkuStockId` | `adobecommerce.api.inventory.getIsproductsalableSkuStockId` | `read` | Get is product in salable for given SKU in a given Stock. |
| `inventory.getLowquantitynotificationSourceCodeSku` | `adobecommerce.api.inventory.getLowquantitynotificationSourceCodeSku` | `read` | Get the source item configuration. |
| `inventory.getSourceitems` | `adobecommerce.api.inventory.getSourceitems` | `read` | Get sourceitems. |
| `inventory.getSources` | `adobecommerce.api.inventory.getSources` | `read` | Find Sources by SearchCriteria SearchCriteria is not required because load all stocks is useful case. |
| `inventory.getSourceselectionalgorithmlist` | `adobecommerce.api.inventory.getSourceselectionalgorithmlist` | `read` | Returns a list of registered Source Selection Algorithm (SSA) data interfaces available in the system. |
| `inventory.getSourcesSourceCode` | `adobecommerce.api.inventory.getSourcesSourceCode` | `read` | Get sources source code. |
| `inventory.getStockresolverTypeCode` | `adobecommerce.api.inventory.getStockresolverTypeCode` | `read` | Resolve Stock by Sales Channel type and code. |
| `inventory.getStocks` | `adobecommerce.api.inventory.getStocks` | `read` | Find Stocks by given SearchCriteria SearchCriteria is not required because load all stocks is useful case. |
| `inventory.getStocksourcelinks` | `adobecommerce.api.inventory.getStocksourcelinks` | `read` | Find StockSourceLink list by given SearchCriteria. |
| `inventory.getStocksStockId` | `adobecommerce.api.inventory.getStocksStockId` | `read` | Get stocks stock id. |
| `inventory.postBulkproductsourceassign` | `adobecommerce.api.inventory.postBulkproductsourceassign` | `destructive` | Run mass product to source assignment. |
| `inventory.postBulkproductsourcetransfer` | `adobecommerce.api.inventory.postBulkproductsourcetransfer` | `destructive` | Run bulk inventory transfer. |
| `inventory.postBulkproductsourceunassign` | `adobecommerce.api.inventory.postBulkproductsourceunassign` | `destructive` | Run mass product to source un-assignment. |
| `inventory.postInstorepickupPickuplocations` | `adobecommerce.api.inventory.postInstorepickupPickuplocations` | `read` | Get Pickup Locations according to the results of filtration by Search Request. |
| `inventory.postSourceselectionalgorithmresult` | `adobecommerce.api.inventory.postSourceselectionalgorithmresult` | `read` | Executes the source selection service using the provided inventory request and algorithm code. |
| `inventory.postStocks` | `adobecommerce.api.inventory.postStocks` | `write` | Save Stock data. |
| `inventory.putStocksStockId` | `adobecommerce.api.inventory.putStocksStockId` | `write` | Save Stock data. |
| `invoice.postInvoiceIdRefund` | `adobecommerce.api.invoice.postInvoiceIdRefund` | `destructive` | Create refund for invoice. |
| `invoices.getAll` | `adobecommerce.api.invoices.getAll` | `read` | Get all. |
| `invoices.getId` | `adobecommerce.api.invoices.getId` | `read` | Loads a specified invoice. |
| `invoices.getIdComments` | `adobecommerce.api.invoices.getIdComments` | `read` | Lists comments for a specified invoice. |
| `invoices.postAll` | `adobecommerce.api.invoices.postAll` | `destructive` | Performs persist operations for a specified invoice. |
| `invoices.postComments` | `adobecommerce.api.invoices.postComments` | `destructive` | Performs persist operations for a specified invoice comment. |
| `invoices.postIdCapture` | `adobecommerce.api.invoices.postIdCapture` | `destructive` | Sets invoice capture. |
| `invoices.postIdVoid` | `adobecommerce.api.invoices.postIdVoid` | `destructive` | Voids a specified invoice. |
| `negotiableCarts.deleteCartIdCoupons` | `adobecommerce.api.negotiableCarts.deleteCartIdCoupons` | `destructive` | Deletes a coupon from a specified cart. |
| `negotiableCarts.getCartIdBillingaddress` | `adobecommerce.api.negotiableCarts.getCartIdBillingaddress` | `read` | Returns the billing address for a specified quote. |
| `negotiableCarts.getCartIdTotals` | `adobecommerce.api.negotiableCarts.getCartIdTotals` | `read` | Returns quote totals data for a specified cart. |
| `negotiableCarts.postCartIdBillingaddress` | `adobecommerce.api.negotiableCarts.postCartIdBillingaddress` | `destructive` | Assigns a specified billing address to a specified cart. |
| `negotiableCarts.postCartIdEstimateshippingmethods` | `adobecommerce.api.negotiableCarts.postCartIdEstimateshippingmethods` | `destructive` | Estimate shipping by address and return list of available shipping methods. |
| `negotiableCarts.postCartIdEstimateshippingmethodsbyaddressid` | `adobecommerce.api.negotiableCarts.postCartIdEstimateshippingmethodsbyaddressid` | `destructive` | Estimate shipping. |
| `negotiableCarts.postCartIdShippinginformation` | `adobecommerce.api.negotiableCarts.postCartIdShippinginformation` | `destructive` | Negotiable-carts/{cartId}/shipping-information. |
| `negotiableCarts.putCartIdCouponsCouponCode` | `adobecommerce.api.negotiableCarts.putCartIdCouponsCouponCode` | `destructive` | Adds a coupon by code to a specified cart. |
| `negotiableQuote.getAttachmentContent` | `adobecommerce.api.negotiableQuote.getAttachmentContent` | `read` | Returns content for one or more files attached on the quote comment. |
| `negotiableQuote.getQuoteIdComments` | `adobecommerce.api.negotiableQuote.getQuoteIdComments` | `read` | Returns comments for a specified negotiable quote. |
| `negotiableQuote.postDecline` | `adobecommerce.api.negotiableQuote.postDecline` | `destructive` | Decline the B2B quote. All custom pricing will be removed from this quote. The buyer will be able to place an order using their standard catalog prices and discounts. |
| `negotiableQuote.postDraft` | `adobecommerce.api.negotiableQuote.postDraft` | `destructive` | Create a new empty B2B quote with NegotiableQuoteInterface::STATUS_DRAFT_BY_ADMIN status. |
| `negotiableQuote.postNegotiableQuoteIdDuplicate` | `adobecommerce.api.negotiableQuote.postNegotiableQuoteIdDuplicate` | `destructive` | Duplicate Negotiable Quote based on the ID of existing negotiable quote. Returns ID of a duplicated quote. |
| `negotiableQuote.postPricesUpdated` | `adobecommerce.api.negotiableQuote.postPricesUpdated` | `destructive` | Post prices updated. |
| `negotiableQuote.postRequest` | `adobecommerce.api.negotiableQuote.postRequest` | `destructive` | Post request. |
| `negotiableQuote.postSubmitToCustomer` | `adobecommerce.api.negotiableQuote.postSubmitToCustomer` | `destructive` | Submit the B2B quote to the customer. The quote status for the customer will be changed to 'Updated', and the customer can work with the quote. |
| `negotiableQuote.putQuoteIdShippingMethod` | `adobecommerce.api.negotiableQuote.putQuoteIdShippingMethod` | `destructive` | Updates the shipping method on a negotiable quote. |
| `negotiableQuoteTemplate.getAll` | `adobecommerce.api.negotiableQuoteTemplate.getAll` | `read` | Get list of quote templates. |
| `negotiableQuoteTemplate.getReferenceDocumentLink` | `adobecommerce.api.negotiableQuoteTemplate.getReferenceDocumentLink` | `read` | Get list of reference document links. |
| `negotiableQuoteTemplate.getReferenceDocumentLinkLinkId` | `adobecommerce.api.negotiableQuoteTemplate.getReferenceDocumentLinkLinkId` | `read` | Get reference document link by id. |
| `negotiableQuoteTemplate.getTemplateId` | `adobecommerce.api.negotiableQuoteTemplate.getTemplateId` | `read` | Return the negotiable quote template for a specified quote ID. |
| `negotiableQuoteTemplate.postDraft` | `adobecommerce.api.negotiableQuoteTemplate.postDraft` | `destructive` | Create a new empty B2B quote template with NegotiableQuoteInterface::STATUS_DRAFT_BY_ADMIN status. |
| `negotiableQuoteTemplate.postGenerateQuote` | `adobecommerce.api.negotiableQuoteTemplate.postGenerateQuote` | `destructive` | Generate quote from template. |
| `negotiableQuoteTemplate.postRequest` | `adobecommerce.api.negotiableQuoteTemplate.postRequest` | `destructive` | Create a template for a quote. |
| `order.postNotifyordersarereadyforpickup` | `adobecommerce.api.order.postNotifyordersarereadyforpickup` | `destructive` | Notify customer that the orders is ready for pickup. |
| `order.postOrderIdInvoice` | `adobecommerce.api.order.postOrderIdInvoice` | `destructive` | Order/{orderId}/invoice. |
| `order.postOrderIdRefund` | `adobecommerce.api.order.postOrderIdRefund` | `destructive` | Create offline refund for order. |
| `order.postOrderIdShip` | `adobecommerce.api.order.postOrderIdShip` | `destructive` | Creates new Shipment for given Order. |
| `orders.getAll` | `adobecommerce.api.orders.getAll` | `read` | Get all. |
| `orders.getId` | `adobecommerce.api.orders.getId` | `read` | Loads a specified order. |
| `orders.getIdComments` | `adobecommerce.api.orders.getIdComments` | `read` | Lists comments for a specified order. |
| `orders.getIdStatuses` | `adobecommerce.api.orders.getIdStatuses` | `read` | Gets the status for a specified order. |
| `orders.getItems` | `adobecommerce.api.orders.getItems` | `read` | Get items. |
| `orders.getItemsId` | `adobecommerce.api.orders.getItemsId` | `read` | Loads a specified order item. |
| `orders.postAll` | `adobecommerce.api.orders.postAll` | `destructive` | Performs persist operations for a specified order. |
| `orders.postIdCancel` | `adobecommerce.api.orders.postIdCancel` | `destructive` | Cancels a specified order. |
| `orders.postIdComments` | `adobecommerce.api.orders.postIdComments` | `destructive` | Adds a comment to a specified order. |
| `orders.postIdHold` | `adobecommerce.api.orders.postIdHold` | `destructive` | Holds a specified order. |
| `orders.postIdUnhold` | `adobecommerce.api.orders.postIdUnhold` | `destructive` | Releases a specified order from hold status. |
| `orders.putCreate` | `adobecommerce.api.orders.putCreate` | `destructive` | Performs persist operations for a specified order. |
| `orders.putParentId` | `adobecommerce.api.orders.putParentId` | `destructive` | Performs persist operations for a specified order address. |
| `products.deleteAttributesAttributeCode` | `adobecommerce.api.products.deleteAttributesAttributeCode` | `destructive` | Delete Attribute by id. |
| `products.deleteAttributesAttributeCodeOptionsOptionId` | `adobecommerce.api.products.deleteAttributesAttributeCodeOptionsOptionId` | `destructive` | Delete option from attribute. |
| `products.deleteAttributesetsAttributeSetId` | `adobecommerce.api.products.deleteAttributesetsAttributeSetId` | `destructive` | Remove attribute set by given ID. |
| `products.deleteAttributesetsAttributeSetIdAttributesAttributeCode` | `adobecommerce.api.products.deleteAttributesetsAttributeSetIdAttributesAttributeCode` | `destructive` | Remove attribute from attribute set. |
| `products.deleteAttributesetsGroupsGroupId` | `adobecommerce.api.products.deleteAttributesetsGroupsGroupId` | `destructive` | Remove attribute group by id. |
| `products.deleteSku` | `adobecommerce.api.products.deleteSku` | `destructive` | Products/{sku}. |
| `products.deleteSkuGrouppricesCustomerGroupIdTiersQty` | `adobecommerce.api.products.deleteSkuGrouppricesCustomerGroupIdTiersQty` | `destructive` | Remove tier price from product. |
| `products.deleteSkuLinksTypeLinkedProductSku` | `adobecommerce.api.products.deleteSkuLinksTypeLinkedProductSku` | `destructive` | Products/{sku}/links/{type}/{linkedProductSku}. |
| `products.deleteSkuOptionsOptionId` | `adobecommerce.api.products.deleteSkuOptionsOptionId` | `destructive` | Products/{sku}/options/{optionId}. |
| `products.deleteSkuWebsitesWebsiteId` | `adobecommerce.api.products.deleteSkuWebsitesWebsiteId` | `destructive` | Remove the website assignment from the product by product sku. |
| `products.getAttributes` | `adobecommerce.api.products.getAttributes` | `read` | Retrieve all attributes for entity type. |
| `products.getAttributesAttributeCode` | `adobecommerce.api.products.getAttributesAttributeCode` | `read` | Retrieve specific attribute. |
| `products.getAttributesAttributeCodeIsfilterable` | `adobecommerce.api.products.getAttributesAttributeCodeIsfilterable` | `read` | Retrieve 'is_filterable' property for specific attribute as integer. |
| `products.getAttributesAttributeCodeOptions` | `adobecommerce.api.products.getAttributesAttributeCodeOptions` | `read` | Retrieve list of attribute options. |
| `products.getAttributesetsAttributeSetId` | `adobecommerce.api.products.getAttributesetsAttributeSetId` | `read` | Retrieve attribute set information based on given ID. |
| `products.getAttributesetsAttributeSetIdAttributes` | `adobecommerce.api.products.getAttributesetsAttributeSetIdAttributes` | `read` | Retrieve related attributes based on given attribute set ID. |
| `products.getAttributesetsGroupsList` | `adobecommerce.api.products.getAttributesetsGroupsList` | `read` | Retrieve list of attribute groups. |
| `products.getAttributesetsSetsList` | `adobecommerce.api.products.getAttributesetsSetsList` | `read` | Retrieve list of Attribute Sets. |
| `products.getAttributesTypes` | `adobecommerce.api.products.getAttributesTypes` | `read` | Retrieve list of product attribute types. |
| `products.getLinksTypeAttributes` | `adobecommerce.api.products.getLinksTypeAttributes` | `read` | Provide a list of the product link type attributes. |
| `products.getLinksTypes` | `adobecommerce.api.products.getLinksTypes` | `read` | Retrieve information about available product link types. |
| `products.getOptionsTypes` | `adobecommerce.api.products.getOptionsTypes` | `read` | Get custom option types. |
| `products.getSku` | `adobecommerce.api.products.getSku` | `read` | Get info about product by product SKU. |
| `products.getSkuGrouppricesCustomerGroupIdTiers` | `adobecommerce.api.products.getSkuGrouppricesCustomerGroupIdTiers` | `read` | Get tier price of product. |
| `products.getSkuLinksType` | `adobecommerce.api.products.getSkuLinksType` | `read` | Provide the list of links for a specific product. |
| `products.getSkuOptions` | `adobecommerce.api.products.getSkuOptions` | `read` | Get the list of custom options for a specific product. |
| `products.getSkuOptionsOptionId` | `adobecommerce.api.products.getSkuOptionsOptionId` | `read` | Get custom option for a specific product. |
| `products.getTypes` | `adobecommerce.api.products.getTypes` | `read` | Retrieve available product types. |
| `products.list` | `adobecommerce.api.products.list` | `read` | Get product list. |
| `products.postAll` | `adobecommerce.api.products.postAll` | `write` | Create product. |
| `products.postAttributes` | `adobecommerce.api.products.postAttributes` | `write` | Save attribute data. |
| `products.postAttributesAttributeCodeOptions` | `adobecommerce.api.products.postAttributesAttributeCodeOptions` | `destructive` | Add option to attribute. |
| `products.postAttributesets` | `adobecommerce.api.products.postAttributesets` | `write` | Create attribute set from data. |
| `products.postAttributesetsAttributes` | `adobecommerce.api.products.postAttributesetsAttributes` | `destructive` | Assign attribute to attribute set. |
| `products.postAttributesetsGroups` | `adobecommerce.api.products.postAttributesetsGroups` | `destructive` | Save attribute group. |
| `products.postBaseprices` | `adobecommerce.api.products.postBaseprices` | `destructive` | Post baseprices. |
| `products.postBasepricesinformation` | `adobecommerce.api.products.postBasepricesinformation` | `read` | Return product prices. In case of at least one of skus is not found exception will be thrown. |
| `products.postCost` | `adobecommerce.api.products.postCost` | `destructive` | Post cost. |
| `products.postCostdelete` | `adobecommerce.api.products.postCostdelete` | `destructive` | Delete product cost. In case of at least one of skus is not found exception will be thrown. If error occurred during the delete exception will be thrown. |
| `products.postCostinformation` | `adobecommerce.api.products.postCostinformation` | `read` | Return product prices. In case of at least one of skus is not found exception will be thrown. |
| `products.postOptions` | `adobecommerce.api.products.postOptions` | `write` | Save Custom Option. |
| `products.postSkuGrouppricesCustomerGroupIdTiersQtyPricePrice` | `adobecommerce.api.products.postSkuGrouppricesCustomerGroupIdTiersQtyPricePrice` | `destructive` | Create tier price for product. |
| `products.postSkuLinks` | `adobecommerce.api.products.postSkuLinks` | `destructive` | Assign a product link to another product. |
| `products.postSkuWebsites` | `adobecommerce.api.products.postSkuWebsites` | `destructive` | Assign a product to the website. |
| `products.postSpecialprice` | `adobecommerce.api.products.postSpecialprice` | `destructive` | Post specialprice. |
| `products.postSpecialpricedelete` | `adobecommerce.api.products.postSpecialpricedelete` | `destructive` | Post specialpricedelete. |
| `products.postSpecialpriceinformation` | `adobecommerce.api.products.postSpecialpriceinformation` | `read` | Return product's special price. In case of at least one of skus is not found exception will be thrown. |
| `products.postTierprices` | `adobecommerce.api.products.postTierprices` | `destructive` | Post tierprices. |
| `products.postTierpricesdelete` | `adobecommerce.api.products.postTierpricesdelete` | `destructive` | Post tierpricesdelete. |
| `products.postTierpricesinformation` | `adobecommerce.api.products.postTierpricesinformation` | `read` | Return product prices. In case of at least one of skus is not found exception will be thrown. |
| `products.putAttributesAttributeCode` | `adobecommerce.api.products.putAttributesAttributeCode` | `destructive` | Save attribute data. |
| `products.putAttributesAttributeCodeIsfilterableIsFilterable` | `adobecommerce.api.products.putAttributesAttributeCodeIsfilterableIsFilterable` | `destructive` | Set 'is_filterable' property for specific attribute as integer. |
| `products.putAttributesAttributeCodeOptionsOptionId` | `adobecommerce.api.products.putAttributesAttributeCodeOptionsOptionId` | `destructive` | Update attribute option. |
| `products.putAttributesetsAttributeSetId` | `adobecommerce.api.products.putAttributesetsAttributeSetId` | `destructive` | Save attribute set data. |
| `products.putAttributesetsAttributeSetIdGroups` | `adobecommerce.api.products.putAttributesetsAttributeSetIdGroups` | `destructive` | Save attribute group. |
| `products.putOptionsOptionId` | `adobecommerce.api.products.putOptionsOptionId` | `destructive` | Save Custom Option. |
| `products.putProductSkuStockItemsItemId` | `adobecommerce.api.products.putProductSkuStockItemsItemId` | `destructive` | Products/{productSku}/stockItems/{itemId}. |
| `products.putSku` | `adobecommerce.api.products.putSku` | `write` | Create product. |
| `products.putSkuLinks` | `adobecommerce.api.products.putSkuLinks` | `destructive` | Save product link. |
| `products.putSkuWebsites` | `adobecommerce.api.products.putSkuWebsites` | `destructive` | Assign a product to the website. |
| `products.putTierprices` | `adobecommerce.api.products.putTierprices` | `destructive` | Put tierprices. |
| `productsRenderInfo.getAll` | `adobecommerce.api.productsRenderInfo.getAll` | `read` | Collect and retrieve the list of product render info. This info contains raw prices and formatted prices, product name, stock status, store_id, etc. |
| `purchaseOrderCarts.getCartIdTotals` | `adobecommerce.api.purchaseOrderCarts.getCartIdTotals` | `read` | Returns quote totals data for a specified cart. |
| `purchaseOrderCarts.postCartIdBillingaddress` | `adobecommerce.api.purchaseOrderCarts.postCartIdBillingaddress` | `destructive` | Assigns a specified billing address to a specified cart. |
| `purchaseOrderCarts.postCartIdEstimateshippingmethods` | `adobecommerce.api.purchaseOrderCarts.postCartIdEstimateshippingmethods` | `destructive` | Estimate shipping by address and return list of available shipping methods. |
| `purchaseOrderCarts.postCartIdEstimateshippingmethodsbyaddressid` | `adobecommerce.api.purchaseOrderCarts.postCartIdEstimateshippingmethodsbyaddressid` | `destructive` | Estimate shipping. |
| `requisitionLists.postRequisitionLists` | `adobecommerce.api.requisitionLists.postRequisitionLists` | `destructive` | Save Requisition List. |
| `returns.deleteId` | `adobecommerce.api.returns.deleteId` | `destructive` | Delete RMA. |
| `returns.deleteIdTrackingnumbersTrackId` | `adobecommerce.api.returns.deleteIdTrackingnumbersTrackId` | `destructive` | Remove track by id. |
| `returns.getAll` | `adobecommerce.api.returns.getAll` | `read` | Return list of rma data objects based on search criteria. |
| `returns.getId` | `adobecommerce.api.returns.getId` | `read` | Return data object for specified RMA id. |
| `returns.getIdComments` | `adobecommerce.api.returns.getIdComments` | `read` | Comments list. |
| `returns.getIdLabels` | `adobecommerce.api.returns.getIdLabels` | `read` | Get shipping label int the PDF format. |
| `returns.getIdTrackingnumbers` | `adobecommerce.api.returns.getIdTrackingnumbers` | `read` | Get track list. |
| `returns.postAll` | `adobecommerce.api.returns.postAll` | `destructive` | Save RMA. |
| `returns.postIdComments` | `adobecommerce.api.returns.postIdComments` | `destructive` | Add comment. |
| `returns.postIdTrackingnumbers` | `adobecommerce.api.returns.postIdTrackingnumbers` | `destructive` | Add track. |
| `returns.putId` | `adobecommerce.api.returns.putId` | `destructive` | Save RMA. |
| `returnsAttributeMetadata.getAll` | `adobecommerce.api.returnsAttributeMetadata.getAll` | `read` | Get all attribute metadata. |
| `returnsAttributeMetadata.getAttributeCode` | `adobecommerce.api.returnsAttributeMetadata.getAttributeCode` | `read` | Retrieve attribute metadata. |
| `returnsAttributeMetadata.getCustom` | `adobecommerce.api.returnsAttributeMetadata.getCustom` | `read` | Get custom attribute metadata for the given Data object's attribute set. |
| `returnsAttributeMetadata.getFormFormCode` | `adobecommerce.api.returnsAttributeMetadata.getFormFormCode` | `read` | Retrieve all attributes filtered by form code. |
| `salesRules.deleteRuleId` | `adobecommerce.api.salesRules.deleteRuleId` | `destructive` | Delete rule by ID. |
| `salesRules.getRuleId` | `adobecommerce.api.salesRules.getRuleId` | `read` | Get rule by ID. |
| `salesRules.getSearch` | `adobecommerce.api.salesRules.getSearch` | `read` | Get search. |
| `salesRules.postAll` | `adobecommerce.api.salesRules.postAll` | `destructive` | Save sales rule. |
| `salesRules.putRuleId` | `adobecommerce.api.salesRules.putRuleId` | `destructive` | Save sales rule. |
| `search.getAll` | `adobecommerce.api.search.getAll` | `read` | Make Full Text Search and return found Documents. |
| `sharedCatalog.deleteSharedCatalogId` | `adobecommerce.api.sharedCatalog.deleteSharedCatalogId` | `destructive` | Delete a shared catalog by ID. |
| `sharedCatalog.getAll` | `adobecommerce.api.sharedCatalog.getAll` | `read` | Return the list of shared catalogs and basic properties for each catalog. |
| `sharedCatalog.getIdCategories` | `adobecommerce.api.sharedCatalog.getIdCategories` | `read` | Return the list of categories in the selected shared catalog. |
| `sharedCatalog.getIdProducts` | `adobecommerce.api.sharedCatalog.getIdProducts` | `read` | Return the list of product SKUs in the selected shared catalog. |
| `sharedCatalog.getSharedCatalogId` | `adobecommerce.api.sharedCatalog.getSharedCatalogId` | `read` | Return the following properties for the selected shared catalog: ID, Store Group ID, Name, Type, Description, Customer Group, Tax Class. |
| `sharedCatalog.getSharedCatalogIdCompanies` | `adobecommerce.api.sharedCatalog.getSharedCatalogIdCompanies` | `read` | Return the list of company IDs for the companies assigned to the selected catalog. |
| `sharedCatalog.postAll` | `adobecommerce.api.sharedCatalog.postAll` | `destructive` | Create or update Shared Catalog service. |
| `sharedCatalog.postIdAssignCategories` | `adobecommerce.api.sharedCatalog.postIdAssignCategories` | `destructive` | Add categories into the shared catalog. |
| `sharedCatalog.postIdAssignProducts` | `adobecommerce.api.sharedCatalog.postIdAssignProducts` | `destructive` | Add products into the shared catalog. |
| `sharedCatalog.postIdUnassignCategories` | `adobecommerce.api.sharedCatalog.postIdUnassignCategories` | `destructive` | Remove the specified categories from the shared catalog. |
| `sharedCatalog.postIdUnassignProducts` | `adobecommerce.api.sharedCatalog.postIdUnassignProducts` | `destructive` | Remove the specified products from the shared catalog. |
| `sharedCatalog.postSharedCatalogIdAssignCompanies` | `adobecommerce.api.sharedCatalog.postSharedCatalogIdAssignCompanies` | `destructive` | Assign companies to a shared catalog. |
| `sharedCatalog.postSharedCatalogIdUnassignCompanies` | `adobecommerce.api.sharedCatalog.postSharedCatalogIdUnassignCompanies` | `destructive` | Unassign companies from a shared catalog. |
| `sharedCatalog.putId` | `adobecommerce.api.sharedCatalog.putId` | `destructive` | Create or update Shared Catalog service. |
| `shipment.deleteTrackId` | `adobecommerce.api.shipment.deleteTrackId` | `destructive` | Deletes a specified shipment track by ID. |
| `shipment.getId` | `adobecommerce.api.shipment.getId` | `read` | Loads a specified shipment. |
| `shipment.getIdComments` | `adobecommerce.api.shipment.getIdComments` | `read` | Lists comments for a specified shipment. |
| `shipment.getIdLabel` | `adobecommerce.api.shipment.getIdLabel` | `read` | Gets a specified shipment label. |
| `shipment.postAll` | `adobecommerce.api.shipment.postAll` | `destructive` | Performs persist operations for a specified shipment. |
| `shipment.postIdComments` | `adobecommerce.api.shipment.postIdComments` | `destructive` | Performs persist operations for a specified shipment comment. |
| `shipment.postTrack` | `adobecommerce.api.shipment.postTrack` | `destructive` | Performs persist operations for a specified shipment track. |
| `shipments.getAll` | `adobecommerce.api.shipments.getAll` | `read` | Get all. |
| `stockItems.getLowStock` | `adobecommerce.api.stockItems.getLowStock` | `read` | Retrieves a list of SKU's with low inventory qty. |
| `stockItems.getProductSku` | `adobecommerce.api.stockItems.getProductSku` | `read` | StockItems/{productSku}. |
| `stockStatuses.getProductSku` | `adobecommerce.api.stockStatuses.getProductSku` | `read` | StockStatuses/{productSku}. |
| `store.getStoreConfigs` | `adobecommerce.api.store.getStoreConfigs` | `read` | Store/storeConfigs. |
| `store.getStoreGroups` | `adobecommerce.api.store.getStoreGroups` | `read` | Retrieve list of all groups. |
| `store.getStoreViews` | `adobecommerce.api.store.getStoreViews` | `read` | Retrieve list of all stores. |
| `store.getWebsites` | `adobecommerce.api.store.getWebsites` | `read` | Retrieve list of all websites. |
| `taxClasses.deleteTaxClassId` | `adobecommerce.api.taxClasses.deleteTaxClassId` | `destructive` | Delete a tax class with the given tax class id. |
| `taxClasses.getSearch` | `adobecommerce.api.taxClasses.getSearch` | `read` | Get search. |
| `taxClasses.getTaxClassId` | `adobecommerce.api.taxClasses.getTaxClassId` | `read` | Get a tax class with the given tax class id. |
| `taxClasses.postAll` | `adobecommerce.api.taxClasses.postAll` | `destructive` | Create a Tax Class. |
| `taxClasses.putClassId` | `adobecommerce.api.taxClasses.putClassId` | `destructive` | Create a Tax Class. |
| `taxRates.deleteRateId` | `adobecommerce.api.taxRates.deleteRateId` | `destructive` | Delete tax rate. |
| `taxRates.getRateId` | `adobecommerce.api.taxRates.getRateId` | `read` | Get tax rate. |
| `taxRates.getSearch` | `adobecommerce.api.taxRates.getSearch` | `read` | Get search. |
| `taxRates.postAll` | `adobecommerce.api.taxRates.postAll` | `destructive` | Create or update tax rate. |
| `taxRates.putAll` | `adobecommerce.api.taxRates.putAll` | `destructive` | Create or update tax rate. |
| `taxRules.deleteRuleId` | `adobecommerce.api.taxRules.deleteRuleId` | `destructive` | Delete TaxRule. |
| `taxRules.getRuleId` | `adobecommerce.api.taxRules.getRuleId` | `read` | Get TaxRule. |
| `taxRules.getSearch` | `adobecommerce.api.taxRules.getSearch` | `read` | Get search. |
| `taxRules.postAll` | `adobecommerce.api.taxRules.postAll` | `destructive` | Save TaxRule. |
| `taxRules.putAll` | `adobecommerce.api.taxRules.putAll` | `destructive` | Save TaxRule. |
| `team.getAll` | `adobecommerce.api.team.getAll` | `read` | Returns the list of teams for the specified search criteria (team name or description). |
| `team.getTeamId` | `adobecommerce.api.team.getTeamId` | `read` | Returns data for a team in the company, by entity id. |
| `team.putTeamId` | `adobecommerce.api.team.putTeamId` | `destructive` | Update a team in the company structure. |
| `transactions.getAll` | `adobecommerce.api.transactions.getAll` | `read` | Get all. |
| `transactions.getId` | `adobecommerce.api.transactions.getId` | `read` | Loads a specified transaction. |

## Auth

Use Adobe Commerce on premises or Magento Open Source 2.4.9 or later.

## Webhooks

Handles 1 webhook event. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/adobecommerce

## License

Apache-2.0
