# @corsair-dev/vtex

Manage VTEX catalogs, logistics, pricing, promotions, subscriptions, checkout and orders.

## Install

```bash
pnpm add @corsair-dev/vtex
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `bulkPricing.getBatchErrors` | `vtex.api.bulkPricing.getBatchErrors` | `read` | Get batch errors |
| `bulkPricing.getBatchStatus` | `vtex.api.bulkPricing.getBatchStatus` | `read` | Get batch status |
| `bulkPricing.importPrices` | `vtex.api.bulkPricing.importPrices` | `destructive` | Import prices |
| `capacity.configureLocationCapacity` | `vtex.api.capacity.configureLocationCapacity` | `write` | Configure location capacity |
| `capacity.getLocationsCapacitiesByAccount` | `vtex.api.capacity.getLocationsCapacitiesByAccount` | `read` | Get locations capacities by account |
| `capacity.listLocationCapacities` | `vtex.api.capacity.listLocationCapacities` | `read` | List location capacities |
| `capacity.listLocations` | `vtex.api.capacity.listLocations` | `read` | List locations |
| `capacity.updateLocationStatus` | `vtex.api.capacity.updateLocationStatus` | `write` | Update location status |
| `catalog.addExcludedCollectionToProductAssortment` | `vtex.api.catalog.addExcludedCollectionToProductAssortment` | `write` | Add excluded collection to product assortment |
| `catalog.addIncludedCollectionToProductAssortment` | `vtex.api.catalog.addIncludedCollectionToProductAssortment` | `write` | Add included collection to product assortment |
| `catalog.addSimilarCategory` | `vtex.api.catalog.addSimilarCategory` | `write` | Add similar category |
| `catalog.addSKUToSubcollection` | `vtex.api.catalog.addSKUToSubcollection` | `write` | Add SKU to subcollection |
| `catalog.associateBrandToSubcollection` | `vtex.api.catalog.associateBrandToSubcollection` | `write` | Associate brand to subcollection |
| `catalog.associateCategoryToSubcollection` | `vtex.api.catalog.associateCategoryToSubcollection` | `write` | Associate category to subcollection |
| `catalog.associateProductSpecification` | `vtex.api.catalog.associateProductSpecification` | `write` | Associate product specification |
| `catalog.associateProductSpecificationUsingSpecificationNameAndGroupName` | `vtex.api.catalog.associateProductSpecificationUsingSpecificationNameAndGroupName` | `write` | Associate product specification using specification name and group name |
| `catalog.associateSKUAttachment` | `vtex.api.catalog.associateSKUAttachment` | `write` | Associate SKU attachment |
| `catalog.associateSKUService` | `vtex.api.catalog.associateSKUService` | `write` | Associate SKU service |
| `catalog.associateSKUServiceAttachment` | `vtex.api.catalog.associateSKUServiceAttachment` | `write` | Associate SKU service attachment |
| `catalog.associateSKUSpecification` | `vtex.api.catalog.associateSKUSpecification` | `write` | Associate SKU specification |
| `catalog.associateSKUSpecificationUsingSpecificationNameAndGroupName` | `vtex.api.catalog.associateSKUSpecificationUsingSpecificationNameAndGroupName` | `write` | Associate SKU specification using specification name and group name |
| `catalog.changeNotificationWithSellerIDAndSellerSKUID` | `vtex.api.catalog.changeNotificationWithSellerIDAndSellerSKUID` | `destructive` | Change notification with seller ID and seller SKU ID |
| `catalog.copyFilesFromAnSKUToAnotherSKU` | `vtex.api.catalog.copyFilesFromAnSKUToAnotherSKU` | `write` | Copy files from an SKU to another SKU |
| `catalog.createAttachment` | `vtex.api.catalog.createAttachment` | `write` | Create attachment |
| `catalog.createBrand` | `vtex.api.catalog.createBrand` | `write` | Create brand |
| `catalog.createCategory` | `vtex.api.catalog.createCategory` | `write` | Create category |
| `catalog.createCollection` | `vtex.api.catalog.createCollection` | `write` | Create collection |
| `catalog.createProductAssortment` | `vtex.api.catalog.createProductAssortment` | `write` | Create product assortment |
| `catalog.createProductWithCategoryAndBrand` | `vtex.api.catalog.createProductWithCategoryAndBrand` | `write` | Create product with category and brand |
| `catalog.createSeller` | `vtex.api.catalog.createSeller` | `write` | Create seller |
| `catalog.createSKU` | `vtex.api.catalog.createSKU` | `write` | Create SKU |
| `catalog.createSKUAttribute` | `vtex.api.catalog.createSKUAttribute` | `write` | Create SKU attribute |
| `catalog.createSKUComplement` | `vtex.api.catalog.createSKUComplement` | `write` | Create SKU complement |
| `catalog.createSKUFile` | `vtex.api.catalog.createSKUFile` | `write` | Create SKU file |
| `catalog.createSKUKit` | `vtex.api.catalog.createSKUKit` | `write` | Create SKU kit |
| `catalog.createSKUServiceType` | `vtex.api.catalog.createSKUServiceType` | `write` | Create SKU service type |
| `catalog.createSKUServiceValue` | `vtex.api.catalog.createSKUServiceValue` | `write` | Create SKU service value |
| `catalog.createSpecification` | `vtex.api.catalog.createSpecification` | `write` | Create specification |
| `catalog.createSpecificationField` | `vtex.api.catalog.createSpecificationField` | `write` | Create specification field |
| `catalog.createSpecificationFieldValue` | `vtex.api.catalog.createSpecificationFieldValue` | `write` | Create specification field value |
| `catalog.createSpecificationGroup` | `vtex.api.catalog.createSpecificationGroup` | `write` | Create specification group |
| `catalog.createSpecificationValue` | `vtex.api.catalog.createSpecificationValue` | `write` | Create specification value |
| `catalog.createSubcollection` | `vtex.api.catalog.createSubcollection` | `write` | Create subcollection |
| `catalog.createSupplier` | `vtex.api.catalog.createSupplier` | `write` | Create supplier |
| `catalog.getAllAttachments` | `vtex.api.catalog.getAllAttachments` | `read` | Get all attachments |
| `catalog.getAllCommercialConditions` | `vtex.api.catalog.getAllCommercialConditions` | `read` | Get all commercial conditions |
| `catalog.getAllInactiveCollections` | `vtex.api.catalog.getAllInactiveCollections` | `read` | Get all inactive collections |
| `catalog.getAllProductAssortments` | `vtex.api.catalog.getAllProductAssortments` | `read` | Get all product assortments |
| `catalog.getAllSKUAttributes` | `vtex.api.catalog.getAllSKUAttributes` | `read` | Get all SKU attributes |
| `catalog.getAttachmentByID` | `vtex.api.catalog.getAttachmentByID` | `read` | Get attachment by ID |
| `catalog.getAttachmentTranslation` | `vtex.api.catalog.getAttachmentTranslation` | `read` | Get attachment translation |
| `catalog.getBrandAndContext` | `vtex.api.catalog.getBrandAndContext` | `read` | Get brand and context |
| `catalog.getBrandByID` | `vtex.api.catalog.getBrandByID` | `read` | Get brand by ID |
| `catalog.getBrandList` | `vtex.api.catalog.getBrandList` | `read` | Get brand list |
| `catalog.getBrandTranslation` | `vtex.api.catalog.getBrandTranslation` | `read` | Get brand translation |
| `catalog.getCategoryByID` | `vtex.api.catalog.getCategoryByID` | `read` | Get category by ID |
| `catalog.getCategoryTranslation` | `vtex.api.catalog.getCategoryTranslation` | `read` | Get category translation |
| `catalog.getCategoryTree` | `vtex.api.catalog.getCategoryTree` | `read` | Get category tree |
| `catalog.getCollectionByID` | `vtex.api.catalog.getCollectionByID` | `read` | Get collection by ID |
| `catalog.getCollectionTranslation` | `vtex.api.catalog.getCollectionTranslation` | `read` | Get collection translation |
| `catalog.getCommercialCondition` | `vtex.api.catalog.getCommercialCondition` | `read` | Get commercial condition |
| `catalog.getDetailsOfASellerSSKU` | `vtex.api.catalog.getDetailsOfASellerSSKU` | `read` | Get details of a seller's SKU |
| `catalog.getEANBySKUID` | `vtex.api.catalog.getEANBySKUID` | `read` | Get EAN by SKU ID |
| `catalog.getGiftList` | `vtex.api.catalog.getGiftList` | `read` | Get gift list |
| `catalog.getNonStructuredSpecificationByID` | `vtex.api.catalog.getNonStructuredSpecificationByID` | `read` | Get non-structured specification by ID |
| `catalog.getNonStructuredSpecificationBySKUID` | `vtex.api.catalog.getNonStructuredSpecificationBySKUID` | `read` | Get non-structured specification by SKU ID |
| `catalog.getPaginatedBrandList` | `vtex.api.catalog.getPaginatedBrandList` | `read` | Get paginated brand list |
| `catalog.getProductAndItsGeneralContext` | `vtex.api.catalog.getProductAndItsGeneralContext` | `read` | Get product and its general context |
| `catalog.getProductAndSKUIDs` | `vtex.api.catalog.getProductAndSKUIDs` | `read` | Get product and SKU IDs |
| `catalog.getProductAssortmentByID` | `vtex.api.catalog.getProductAssortmentByID` | `read` | Get product assortment by ID |
| `catalog.getProductByID` | `vtex.api.catalog.getProductByID` | `read` | Get product by ID |
| `catalog.getProductByReferenceID` | `vtex.api.catalog.getProductByReferenceID` | `read` | Get product by reference ID |
| `catalog.getProductReviewRateByProductID` | `vtex.api.catalog.getProductReviewRateByProductID` | `read` | Get product review rate by product ID |
| `catalog.getProductsFromACollection` | `vtex.api.catalog.getProductsFromACollection` | `read` | Get products from a collection |
| `catalog.getProductSpecificationsAndTheirInformationByProductID` | `vtex.api.catalog.getProductSpecificationsAndTheirInformationByProductID` | `read` | Get product specifications and their information by product ID |
| `catalog.getProductSpecificationsByProductID` | `vtex.api.catalog.getProductSpecificationsByProductID` | `read` | Get product specifications by product ID |
| `catalog.getProductSpecificationTranslationByProductID` | `vtex.api.catalog.getProductSpecificationTranslationByProductID` | `read` | Get product specification translation by product ID |
| `catalog.getProductSSKUsByProductID` | `vtex.api.catalog.getProductSSKUsByProductID` | `read` | Get product's SKUs by product ID |
| `catalog.getProductTranslationByProductID` | `vtex.api.catalog.getProductTranslationByProductID` | `read` | Get product translation by product ID |
| `catalog.getSalesChannelByID` | `vtex.api.catalog.getSalesChannelByID` | `read` | Get sales channel by ID |
| `catalog.getSalesChannelByProductID` | `vtex.api.catalog.getSalesChannelByProductID` | `read` | Get sales channel by product ID |
| `catalog.getSalesChannelList` | `vtex.api.catalog.getSalesChannelList` | `read` | Get sales channel list |
| `catalog.getSellerByID` | `vtex.api.catalog.getSellerByID` | `read` | Get seller by ID |
| `catalog.getSellerByIDGet` | `vtex.api.catalog.getSellerByIDGet` | `read` | Get seller by ID |
| `catalog.getSellerList` | `vtex.api.catalog.getSellerList` | `read` | Get seller list |
| `catalog.getSimilarCategories` | `vtex.api.catalog.getSimilarCategories` | `read` | Get similar categories |
| `catalog.getSKU` | `vtex.api.catalog.getSKU` | `read` | Get SKU |
| `catalog.getSKUAndContext` | `vtex.api.catalog.getSKUAndContext` | `read` | Get SKU and context |
| `catalog.getSKUAttachmentsBySKUID` | `vtex.api.catalog.getSKUAttachmentsBySKUID` | `read` | Get SKU attachments by SKU ID |
| `catalog.getSKUAttributeByID` | `vtex.api.catalog.getSKUAttributeByID` | `read` | Get SKU attribute by ID |
| `catalog.getSKUAttributeTranslationBySKUID` | `vtex.api.catalog.getSKUAttributeTranslationBySKUID` | `read` | Get SKU attribute translation by SKU ID |
| `catalog.getSKUByAlternateID` | `vtex.api.catalog.getSKUByAlternateID` | `read` | Get SKU by alternate ID |
| `catalog.getSKUByEAN` | `vtex.api.catalog.getSKUByEAN` | `read` | Get SKU by EAN |
| `catalog.getSKUByReferenceID` | `vtex.api.catalog.getSKUByReferenceID` | `read` | Get SKU by reference ID |
| `catalog.getSKUComplementBySKUComplementID` | `vtex.api.catalog.getSKUComplementBySKUComplementID` | `read` | Get SKU complement by SKU complement ID |
| `catalog.getSKUComplementBySKUID` | `vtex.api.catalog.getSKUComplementBySKUID` | `read` | Get SKU complement by SKU ID |
| `catalog.getSKUComplementsByComplementTypeID` | `vtex.api.catalog.getSKUComplementsByComplementTypeID` | `read` | Get SKU complements by complement type ID |
| `catalog.getSKUComplementsByType` | `vtex.api.catalog.getSKUComplementsByType` | `read` | Get SKU complements by type |
| `catalog.getSKUFiles` | `vtex.api.catalog.getSKUFiles` | `read` | Get SKU files |
| `catalog.getSKUFileTranslationBySKUID` | `vtex.api.catalog.getSKUFileTranslationBySKUID` | `read` | Get SKU file translation by SKU ID |
| `catalog.getSKUIDByReferenceID` | `vtex.api.catalog.getSKUIDByReferenceID` | `read` | Get SKU ID by reference ID |
| `catalog.getSKUKit` | `vtex.api.catalog.getSKUKit` | `read` | Get SKU kit |
| `catalog.getSKUKitBySKUIDOrParentSKUID` | `vtex.api.catalog.getSKUKitBySKUIDOrParentSKUID` | `read` | Get SKU kit by SKU ID or parent SKU ID |
| `catalog.getSKUListByProductID` | `vtex.api.catalog.getSKUListByProductID` | `read` | Get SKU list by product ID |
| `catalog.getSKUService` | `vtex.api.catalog.getSKUService` | `read` | Get SKU service |
| `catalog.getSKUServiceTranslation` | `vtex.api.catalog.getSKUServiceTranslation` | `read` | Get SKU service translation |
| `catalog.getSKUServiceType` | `vtex.api.catalog.getSKUServiceType` | `read` | Get SKU service type |
| `catalog.getSKUServiceTypeTranslation` | `vtex.api.catalog.getSKUServiceTypeTranslation` | `read` | Get SKU service type translation |
| `catalog.getSKUServiceValue` | `vtex.api.catalog.getSKUServiceValue` | `read` | Get SKU service value |
| `catalog.getSKUServiceValueTranslation` | `vtex.api.catalog.getSKUServiceValueTranslation` | `read` | Get SKU service value translation |
| `catalog.getSKUSpecifications` | `vtex.api.catalog.getSKUSpecifications` | `read` | Get SKU specifications |
| `catalog.getSKUTranslationBySKUID` | `vtex.api.catalog.getSKUTranslationBySKUID` | `read` | Get SKU translation by SKU ID |
| `catalog.getSpecificationBySpecificationID` | `vtex.api.catalog.getSpecificationBySpecificationID` | `read` | Get specification by specification ID |
| `catalog.getSpecificationField` | `vtex.api.catalog.getSpecificationField` | `read` | Get specification field |
| `catalog.getSpecificationFieldValue` | `vtex.api.catalog.getSpecificationFieldValue` | `read` | Get specification field value |
| `catalog.getSpecificationGroup` | `vtex.api.catalog.getSpecificationGroup` | `read` | Get specification group |
| `catalog.getSpecificationGroupTranslation` | `vtex.api.catalog.getSpecificationGroupTranslation` | `read` | Get specification group translation |
| `catalog.getSpecificationsByCategoryID` | `vtex.api.catalog.getSpecificationsByCategoryID` | `read` | Get specifications by category ID |
| `catalog.getSpecificationsTreeByCategoryID` | `vtex.api.catalog.getSpecificationsTreeByCategoryID` | `read` | Get specifications tree by category ID |
| `catalog.getSpecificationTranslation` | `vtex.api.catalog.getSpecificationTranslation` | `read` | Get specification translation |
| `catalog.getSpecificationValue` | `vtex.api.catalog.getSpecificationValue` | `read` | Get specification value |
| `catalog.getSpecificationValuesBySpecificationFieldID` | `vtex.api.catalog.getSpecificationValuesBySpecificationFieldID` | `read` | Get specification values by specification field ID |
| `catalog.getSpecificationValuesBySubcollectionID` | `vtex.api.catalog.getSpecificationValuesBySubcollectionID` | `read` | Get specification values by subcollection ID |
| `catalog.getSpecificationValueTranslation` | `vtex.api.catalog.getSpecificationValueTranslation` | `read` | Get specification value translation |
| `catalog.getSubcollectionByCollectionID` | `vtex.api.catalog.getSubcollectionByCollectionID` | `read` | Get subcollection by collection ID |
| `catalog.getSubcollectionBySubcollectionID` | `vtex.api.catalog.getSubcollectionBySubcollectionID` | `read` | Get subcollection by subcollection ID |
| `catalog.listAllSKUIDs` | `vtex.api.catalog.listAllSKUIDs` | `read` | List all SKU IDs |
| `catalog.listAllSKUsInASalesChannel` | `vtex.api.catalog.listAllSKUsInASalesChannel` | `read` | List all SKUs in a sales channel |
| `catalog.listSpecificationGroupByCategory` | `vtex.api.catalog.listSpecificationGroupByCategory` | `read` | List specification group by category |
| `catalog.updateAttachment` | `vtex.api.catalog.updateAttachment` | `write` | Update attachment |
| `catalog.updateBrand` | `vtex.api.catalog.updateBrand` | `write` | Update brand |
| `catalog.updateCategory` | `vtex.api.catalog.updateCategory` | `write` | Update category |
| `catalog.updateCollection` | `vtex.api.catalog.updateCollection` | `write` | Update collection |
| `catalog.updateProduct` | `vtex.api.catalog.updateProduct` | `write` | Update product |
| `catalog.updateProductAssortment` | `vtex.api.catalog.updateProductAssortment` | `write` | Update product assortment |
| `catalog.updateSeller` | `vtex.api.catalog.updateSeller` | `write` | Update seller |
| `catalog.updateSKU` | `vtex.api.catalog.updateSKU` | `write` | Update SKU |
| `catalog.updateSKUAttribute` | `vtex.api.catalog.updateSKUAttribute` | `write` | Update SKU attribute |
| `catalog.updateSKUFile` | `vtex.api.catalog.updateSKUFile` | `write` | Update SKU file |
| `catalog.updateSKUService` | `vtex.api.catalog.updateSKUService` | `write` | Update SKU service |
| `catalog.updateSKUServiceType` | `vtex.api.catalog.updateSKUServiceType` | `write` | Update SKU service type |
| `catalog.updateSKUServiceValue` | `vtex.api.catalog.updateSKUServiceValue` | `write` | Update SKU service value |
| `catalog.updateSKUSpecification` | `vtex.api.catalog.updateSKUSpecification` | `write` | Update SKU specification |
| `catalog.updateSpecification` | `vtex.api.catalog.updateSpecification` | `write` | Update specification |
| `catalog.updateSpecificationField` | `vtex.api.catalog.updateSpecificationField` | `write` | Update specification field |
| `catalog.updateSpecificationFieldValue` | `vtex.api.catalog.updateSpecificationFieldValue` | `write` | Update specification field value |
| `catalog.updateSpecificationGroup` | `vtex.api.catalog.updateSpecificationGroup` | `write` | Update specification group |
| `catalog.updateSpecificationValue` | `vtex.api.catalog.updateSpecificationValue` | `write` | Update specification value |
| `catalog.updateSubcollection` | `vtex.api.catalog.updateSubcollection` | `write` | Update subcollection |
| `catalog.updateSupplier` | `vtex.api.catalog.updateSupplier` | `write` | Update supplier |
| `catalog.useSpecificationValueInSubcollectionByID` | `vtex.api.catalog.useSpecificationValueInSubcollectionByID` | `write` | Use specification value in subcollection by ID |
| `checkout.addAddressCustomField` | `vtex.api.checkout.addAddressCustomField` | `destructive` | Add address custom field |
| `checkout.addCartItems` | `vtex.api.checkout.addCartItems` | `destructive` | Add cart items |
| `checkout.addClientPreferences` | `vtex.api.checkout.addClientPreferences` | `destructive` | Add client preferences |
| `checkout.addClientProfile` | `vtex.api.checkout.addClientProfile` | `destructive` | Add client profile |
| `checkout.addCouponsToTheCart` | `vtex.api.checkout.addCouponsToTheCart` | `destructive` | Add coupons to the cart |
| `checkout.addItemAttachment` | `vtex.api.checkout.addItemAttachment` | `destructive` | Add item attachment |
| `checkout.addItemCustomField` | `vtex.api.checkout.addItemCustomField` | `destructive` | Add item custom field |
| `checkout.addItemSubscriptionAttachment` | `vtex.api.checkout.addItemSubscriptionAttachment` | `destructive` | Add item subscription attachment |
| `checkout.addMarketingData` | `vtex.api.checkout.addMarketingData` | `destructive` | Add marketing data |
| `checkout.addMerchantContextData` | `vtex.api.checkout.addMerchantContextData` | `destructive` | Add merchant context data |
| `checkout.addOrderCustomField` | `vtex.api.checkout.addOrderCustomField` | `destructive` | Add order custom field |
| `checkout.addPaymentData` | `vtex.api.checkout.addPaymentData` | `destructive` | Add payment data |
| `checkout.addShippingAddressAndSelectDeliveryOption` | `vtex.api.checkout.addShippingAddressAndSelectDeliveryOption` | `destructive` | Add shipping address and select delivery option |
| `checkout.attachInvoiceData` | `vtex.api.checkout.attachInvoiceData` | `destructive` | Attach invoice data |
| `checkout.batchAddCustomFields` | `vtex.api.checkout.batchAddCustomFields` | `destructive` | Batch add custom fields |
| `checkout.cartInstallments` | `vtex.api.checkout.cartInstallments` | `read` | Cart installments |
| `checkout.cartSimulation` | `vtex.api.checkout.cartSimulation` | `destructive` | Cart simulation |
| `checkout.changePriceOfAnSKUInACart` | `vtex.api.checkout.changePriceOfAnSKUInACart` | `destructive` | Change price of an SKU in a cart |
| `checkout.clearOrderFormMessages` | `vtex.api.checkout.clearOrderFormMessages` | `destructive` | Clear order form messages |
| `checkout.createOrderFormConfiguration` | `vtex.api.checkout.createOrderFormConfiguration` | `destructive` | Create order form configuration |
| `checkout.getAddressByPostalCode` | `vtex.api.checkout.getAddressByPostalCode` | `read` | Get address by postal code |
| `checkout.getCartInformationByID` | `vtex.api.checkout.getCartInformationByID` | `read` | Get cart information by ID |
| `checkout.getClientProfileByEmail` | `vtex.api.checkout.getClientProfileByEmail` | `read` | Get client profile by email |
| `checkout.getCurrentOrCreateANewCart` | `vtex.api.checkout.getCurrentOrCreateANewCart` | `read` | Get current or create a new cart |
| `checkout.getOrderFormConfiguration` | `vtex.api.checkout.getOrderFormConfiguration` | `read` | Get order form configuration |
| `checkout.getSellersByRegionOrAddress` | `vtex.api.checkout.getSellersByRegionOrAddress` | `read` | Get sellers by region or address |
| `checkout.handleCartItems` | `vtex.api.checkout.handleCartItems` | `destructive` | Handle cart items |
| `checkout.ignoreProfileDataOnCheckout` | `vtex.api.checkout.ignoreProfileDataOnCheckout` | `destructive` | Ignore profile data on checkout |
| `checkout.listPickupPointsByLocation` | `vtex.api.checkout.listPickupPointsByLocation` | `read` | List pickup points by location |
| `checkout.placeOrder` | `vtex.api.checkout.placeOrder` | `destructive` | Place order |
| `checkout.placeOrderFromAnExistingCart` | `vtex.api.checkout.placeOrderFromAnExistingCart` | `destructive` | Place order from an existing cart |
| `checkout.removeAllItemsFromShoppingCart` | `vtex.api.checkout.removeAllItemsFromShoppingCart` | `destructive` | Remove all items from shopping cart |
| `checkout.removeItemAttachment` | `vtex.api.checkout.removeItemAttachment` | `destructive` | Remove item attachment |
| `checkout.removeItemCustomField` | `vtex.api.checkout.removeItemCustomField` | `destructive` | Remove item custom field |
| `checkout.removeItemSubscriptionAttachment` | `vtex.api.checkout.removeItemSubscriptionAttachment` | `destructive` | Remove item subscription attachment |
| `checkout.removeSingleCustomFieldValue` | `vtex.api.checkout.removeSingleCustomFieldValue` | `destructive` | Remove single custom field value |
| `checkout.setMultipleCustomFieldValues` | `vtex.api.checkout.setMultipleCustomFieldValues` | `destructive` | Set multiple custom field values |
| `checkout.setSingleCustomFieldValue` | `vtex.api.checkout.setSingleCustomFieldValue` | `destructive` | Set single custom field value |
| `checkout.splitACartItem` | `vtex.api.checkout.splitACartItem` | `destructive` | Split a cart item |
| `checkout.updateCartItems` | `vtex.api.checkout.updateCartItems` | `destructive` | Update cart items |
| `credit.addAnAccountHolder` | `vtex.api.credit.addAnAccountHolder` | `destructive` | Add an account holder |
| `credit.changeCreditLimitOfAnAccount` | `vtex.api.credit.changeCreditLimitOfAnAccount` | `destructive` | Change credit limit of an account |
| `credit.changeToleranceOfAnAccount` | `vtex.api.credit.changeToleranceOfAnAccount` | `destructive` | Change tolerance of an account |
| `credit.closeAnAccount` | `vtex.api.credit.closeAnAccount` | `destructive` | Close an account |
| `credit.createAPreAuthorization` | `vtex.api.credit.createAPreAuthorization` | `destructive` | Create a pre-authorization |
| `credit.createOrChangeStoreConfiguration` | `vtex.api.credit.createOrChangeStoreConfiguration` | `destructive` | Create or change store configuration |
| `credit.createOrUpdateSettlement` | `vtex.api.credit.createOrUpdateSettlement` | `destructive` | Create or update settlement |
| `credit.decreaseBalanceOfAnAccount` | `vtex.api.credit.decreaseBalanceOfAnAccount` | `destructive` | Decrease balance of an account |
| `credit.deleteAnAccountHolder` | `vtex.api.credit.deleteAnAccountHolder` | `destructive` | Delete an account holder |
| `credit.getAccountStatements` | `vtex.api.credit.getAccountStatements` | `read` | Get account statements |
| `credit.markAnInvoiceAsPaid` | `vtex.api.credit.markAnInvoiceAsPaid` | `destructive` | Mark an invoice as paid |
| `credit.openAnAccount` | `vtex.api.credit.openAnAccount` | `destructive` | Open an account |
| `credit.partiallyOrTotallyRefundASettlement` | `vtex.api.credit.partiallyOrTotallyRefundASettlement` | `destructive` | Partially or totally refund a settlement |
| `credit.retrieveAnAccountByID` | `vtex.api.credit.retrieveAnAccountByID` | `read` | Retrieve an account by ID |
| `credit.retrieveInvoiceByID` | `vtex.api.credit.retrieveInvoiceByID` | `read` | Retrieve invoice by ID |
| `credit.retrieveInvoicesByCustomerCreditAccountID` | `vtex.api.credit.retrieveInvoicesByCustomerCreditAccountID` | `read` | Retrieve invoices by Customer Credit account ID |
| `credit.retrieveStoreConfiguration` | `vtex.api.credit.retrieveStoreConfiguration` | `read` | Retrieve store configuration |
| `credit.searchAllAccounts` | `vtex.api.credit.searchAllAccounts` | `read` | Search all accounts |
| `credit.searchAllInvoices` | `vtex.api.credit.searchAllInvoices` | `read` | Search all invoices |
| `credit.updateAccountInformation` | `vtex.api.credit.updateAccountInformation` | `destructive` | Update account information |
| `credit.updateAPreAuthorization` | `vtex.api.credit.updateAPreAuthorization` | `destructive` | Update a pre-authorization |
| `delivery.getDeliverySuggestions` | `vtex.api.delivery.getDeliverySuggestions` | `read` | Get delivery suggestions |
| `delivery.getDeliveryZonesAndPickupPointsHashes` | `vtex.api.delivery.getDeliveryZonesAndPickupPointsHashes` | `read` | Get delivery zones and pickup points hashes |
| `delivery.searchDeliverySuggestions` | `vtex.api.delivery.searchDeliverySuggestions` | `read` | Search delivery suggestions |
| `intelligentSearch.getAttemptOfCorrectionOfAMisspelledTerm` | `vtex.api.intelligentSearch.getAttemptOfCorrectionOfAMisspelledTerm` | `read` | Get attempt of correction of a misspelled term |
| `intelligentSearch.getListOfBannersRegisteredForQuery` | `vtex.api.intelligentSearch.getListOfBannersRegisteredForQuery` | `read` | Get list of banners registered for query |
| `intelligentSearch.getListOfProductsForAQuery` | `vtex.api.intelligentSearch.getListOfProductsForAQuery` | `read` | Get list of products for a query |
| `intelligentSearch.getListOfSuggestedTermsAndAttributesSimilarToTheSearchTerm` | `vtex.api.intelligentSearch.getListOfSuggestedTermsAndAttributesSimilarToTheSearchTerm` | `read` | Get list of suggested terms and attributes similar to the search term |
| `intelligentSearch.getListOfSuggestedTermsSimilarToTheSearchTerm` | `vtex.api.intelligentSearch.getListOfSuggestedTermsSimilarToTheSearchTerm` | `read` | Get list of suggested terms similar to the search term |
| `intelligentSearch.getListOfThe10MostSearchedTerms` | `vtex.api.intelligentSearch.getListOfThe10MostSearchedTerms` | `read` | Get list of the 10 most searched terms |
| `intelligentSearch.getListOfThePossibleFacetsForAGivenQuery` | `vtex.api.intelligentSearch.getListOfThePossibleFacetsForAGivenQuery` | `read` | Get list of the possible facets for a given query |
| `intelligentSearch.getPickupPointAvailabilityForDeliveryPromise` | `vtex.api.intelligentSearch.getPickupPointAvailabilityForDeliveryPromise` | `read` | Get pickup point availability for Delivery Promise |
| `logistics.activateDock` | `vtex.api.logistics.activateDock` | `write` | Activate dock |
| `logistics.addBlockedDeliveryWindows` | `vtex.api.logistics.addBlockedDeliveryWindows` | `write` | Add blocked delivery windows |
| `logistics.calculateSLA` | `vtex.api.logistics.calculateSLA` | `read` | Calculate SLA |
| `logistics.createBatchInventoryJob` | `vtex.api.logistics.createBatchInventoryJob` | `destructive` | Create batch inventory job |
| `logistics.createOrUpdateDock` | `vtex.api.logistics.createOrUpdateDock` | `write` | Create or update dock |
| `logistics.createOrUpdatePickupPoint` | `vtex.api.logistics.createOrUpdatePickupPoint` | `write` | Create or update pickup point |
| `logistics.createOrUpdatePolygon` | `vtex.api.logistics.createOrUpdatePolygon` | `write` | Create or update polygon |
| `logistics.createReservation` | `vtex.api.logistics.createReservation` | `destructive` | Create reservation |
| `logistics.deactivateDock` | `vtex.api.logistics.deactivateDock` | `destructive` | Deactivate dock |
| `logistics.deleteDock` | `vtex.api.logistics.deleteDock` | `destructive` | Delete dock |
| `logistics.deletePickupPoint` | `vtex.api.logistics.deletePickupPoint` | `destructive` | Delete pickup point |
| `logistics.deletePolygon` | `vtex.api.logistics.deletePolygon` | `destructive` | Delete polygon |
| `logistics.getBatchInventoryErrors` | `vtex.api.logistics.getBatchInventoryErrors` | `read` | Get batch inventory errors |
| `logistics.getBatchInventoryStatus` | `vtex.api.logistics.getBatchInventoryStatus` | `read` | Get batch inventory status |
| `logistics.getCapacityReservationUsageByWindow` | `vtex.api.logistics.getCapacityReservationUsageByWindow` | `read` | Get capacity reservation usage by window |
| `logistics.getPickupPointSearchRadius` | `vtex.api.logistics.getPickupPointSearchRadius` | `read` | Get pickup point search radius |
| `logistics.getWeightRangeConfiguration` | `vtex.api.logistics.getWeightRangeConfiguration` | `read` | Get weight range configuration |
| `logistics.listAllDocks` | `vtex.api.logistics.listAllDocks` | `read` | List all docks |
| `logistics.listAllWarehouses` | `vtex.api.logistics.listAllWarehouses` | `read` | List all warehouses |
| `logistics.listDockByID` | `vtex.api.logistics.listDockByID` | `read` | List dock by ID |
| `logistics.listFreightValues` | `vtex.api.logistics.listFreightValues` | `read` | List freight values |
| `logistics.listInventoryBySKU` | `vtex.api.logistics.listInventoryBySKU` | `read` | List inventory by SKU |
| `logistics.listInventoryBySKUPerWarehouse` | `vtex.api.logistics.listInventoryBySKUPerWarehouse` | `read` | List inventory by SKU per warehouse |
| `logistics.listInventoryPerDock` | `vtex.api.logistics.listInventoryPerDock` | `read` | List inventory per dock |
| `logistics.listInventoryPerDockAndWarehouse` | `vtex.api.logistics.listInventoryPerDockAndWarehouse` | `read` | List inventory per dock and warehouse |
| `logistics.listInventoryWithDispatchedReservations` | `vtex.api.logistics.listInventoryWithDispatchedReservations` | `read` | List inventory with dispatched reservations |
| `logistics.listPagedPickupPoints` | `vtex.api.logistics.listPagedPickupPoints` | `read` | List paged pickup points |
| `logistics.listPagedPolygons` | `vtex.api.logistics.listPagedPolygons` | `read` | List paged polygons |
| `logistics.listPickupPointByID` | `vtex.api.logistics.listPickupPointByID` | `read` | List pickup point by ID |
| `logistics.listPickupPoints` | `vtex.api.logistics.listPickupPoints` | `read` | List pickup points |
| `logistics.listPolygonByID` | `vtex.api.logistics.listPolygonByID` | `read` | List polygon by ID |
| `logistics.listReservationByID` | `vtex.api.logistics.listReservationByID` | `read` | List reservation by ID |
| `logistics.listShippingPolicies` | `vtex.api.logistics.listShippingPolicies` | `read` | List shipping policies |
| `logistics.listSupplyLots` | `vtex.api.logistics.listSupplyLots` | `read` | List supply lots |
| `logistics.listWarehouseByID` | `vtex.api.logistics.listWarehouseByID` | `read` | List warehouse by ID |
| `logistics.removeBlockedDeliveryWindows` | `vtex.api.logistics.removeBlockedDeliveryWindows` | `destructive` | Remove blocked delivery windows |
| `logistics.retrieveBlockedDeliveryWindows` | `vtex.api.logistics.retrieveBlockedDeliveryWindows` | `read` | Retrieve blocked delivery windows |
| `logistics.retrieveShippingPolicyByID` | `vtex.api.logistics.retrieveShippingPolicyByID` | `read` | Retrieve shipping policy by ID |
| `logistics.saveSupplyLot` | `vtex.api.logistics.saveSupplyLot` | `write` | Save supply lot |
| `logistics.searchCapacityReservationsInTimeRange` | `vtex.api.logistics.searchCapacityReservationsInTimeRange` | `read` | Search capacity reservations in time range |
| `logistics.transferSupplyLot` | `vtex.api.logistics.transferSupplyLot` | `destructive` | Transfer supply lot |
| `logistics.updateInventoryLeadTimeBySKUAndWarehouse` | `vtex.api.logistics.updateInventoryLeadTimeBySKUAndWarehouse` | `write` | Update inventory lead time by SKU and warehouse |
| `logistics.updateInventoryQuantityBySKUAndWarehouse` | `vtex.api.logistics.updateInventoryQuantityBySKUAndWarehouse` | `write` | Update inventory quantity by SKU and warehouse |
| `logistics.updatePickupPointSearchRadius` | `vtex.api.logistics.updatePickupPointSearchRadius` | `write` | Update pickup point search radius |
| `logistics.updateWeightRangeConfiguration` | `vtex.api.logistics.updateWeightRangeConfiguration` | `write` | Update weight range configuration |
| `marketplace.acceptSellerLead` | `vtex.api.marketplace.acceptSellerLead` | `destructive` | Accept seller lead |
| `marketplace.createSellerFromLead` | `vtex.api.marketplace.createSellerFromLead` | `destructive` | Create seller from lead |
| `marketplace.deleteAffiliateByID` | `vtex.api.marketplace.deleteAffiliateByID` | `destructive` | Delete affiliate by ID |
| `marketplace.deleteSellerLead` | `vtex.api.marketplace.deleteSellerLead` | `destructive` | Delete seller lead |
| `marketplace.getAffiliateByID` | `vtex.api.marketplace.getAffiliateByID` | `read` | Get affiliate by ID |
| `marketplace.getMatchedOffersDataByProductID` | `vtex.api.marketplace.getMatchedOffersDataByProductID` | `read` | Get matched offers' data by product ID |
| `marketplace.getMatchedOffersDataBySKUID` | `vtex.api.marketplace.getMatchedOffersDataBySKUID` | `read` | Get matched offers' data by SKU ID |
| `marketplace.getMatchedOffersList` | `vtex.api.marketplace.getMatchedOffersList` | `read` | Get matched offers list |
| `marketplace.getSalesChannelMappingData` | `vtex.api.marketplace.getSalesChannelMappingData` | `read` | Get sales channel mapping data |
| `marketplace.getSellerCommissionsByCategoryID` | `vtex.api.marketplace.getSellerCommissionsByCategoryID` | `read` | Get seller commissions by category ID |
| `marketplace.getSellerLeadSDataByID` | `vtex.api.marketplace.getSellerLeadSDataByID` | `read` | Get seller lead's data by ID |
| `marketplace.inviteSellerLead` | `vtex.api.marketplace.inviteSellerLead` | `destructive` | Invite seller lead |
| `marketplace.listAffiliates` | `vtex.api.marketplace.listAffiliates` | `read` | List affiliates |
| `marketplace.listSellerCommissionsBySellerID` | `vtex.api.marketplace.listSellerCommissionsBySellerID` | `read` | List seller commissions by seller ID |
| `marketplace.listSellerLeads` | `vtex.api.marketplace.listSellerLeads` | `read` | List seller leads |
| `marketplace.removeSellerCommissionsByCategoryID` | `vtex.api.marketplace.removeSellerCommissionsByCategoryID` | `destructive` | Remove seller commissions by category ID |
| `marketplace.resendSellerLeadInvite` | `vtex.api.marketplace.resendSellerLeadInvite` | `destructive` | Resend seller lead invite |
| `marketplace.updateAffiliateByID` | `vtex.api.marketplace.updateAffiliateByID` | `write` | Update affiliate by ID |
| `marketplace.upsertSalesChannelMapping` | `vtex.api.marketplace.upsertSalesChannelMapping` | `write` | Upsert sales channel mapping |
| `marketplace.upsertSellerCommissionsInBulk` | `vtex.api.marketplace.upsertSellerCommissionsInBulk` | `destructive` | Upsert seller commissions in bulk |
| `orders.cancelOrder` | `vtex.api.orders.cancelOrder` | `destructive` | Cancel order |
| `orders.createOrderModifications` | `vtex.api.orders.createOrderModifications` | `destructive` | Create order modifications |
| `orders.createOrUpdateHookConfiguration` | `vtex.api.orders.createOrUpdateHookConfiguration` | `destructive` | Create or update hook configuration |
| `orders.getFeedConfiguration` | `vtex.api.orders.getFeedConfiguration` | `read` | Get feed configuration |
| `orders.getOrder` | `vtex.api.orders.getOrder` | `read` | Get order |
| `orders.getOrderModificationsDetails` | `vtex.api.orders.getOrderModificationsDetails` | `read` | Get order modifications details |
| `orders.getOrderModificationsHistory` | `vtex.api.orders.getOrderModificationsHistory` | `read` | Get order modifications history |
| `orders.getOrderModificationsSettings` | `vtex.api.orders.getOrderModificationsSettings` | `read` | Get Order modifications settings |
| `orders.getOrderModificationsSummary` | `vtex.api.orders.getOrderModificationsSummary` | `read` | Get order modifications summary |
| `orders.getOrdersByOrderGroupID` | `vtex.api.orders.getOrdersByOrderGroupID` | `read` | Get orders by order group ID |
| `orders.getWindowToChangeSeller` | `vtex.api.orders.getWindowToChangeSeller` | `read` | Get window to change seller |
| `orders.listOrders` | `vtex.api.orders.listOrders` | `read` | List orders |
| `orders.orderInvoiceNotification` | `vtex.api.orders.orderInvoiceNotification` | `destructive` | Order invoice notification |
| `orders.previewOrderModifications` | `vtex.api.orders.previewOrderModifications` | `destructive` | Preview order modifications |
| `orders.registerModificationsOnOrder` | `vtex.api.orders.registerModificationsOnOrder` | `destructive` | Register modifications on order |
| `orders.retrieveFeedItems` | `vtex.api.orders.retrieveFeedItems` | `read` | Retrieve feed items |
| `orders.retrieveOrderConversation` | `vtex.api.orders.retrieveOrderConversation` | `read` | Retrieve order conversation |
| `orders.retrievePaymentTransaction` | `vtex.api.orders.retrievePaymentTransaction` | `read` | Retrieve payment transaction |
| `orders.retryOrderModifications` | `vtex.api.orders.retryOrderModifications` | `destructive` | Retry order modifications |
| `orders.startHandlingOrder` | `vtex.api.orders.startHandlingOrder` | `destructive` | Start handling order |
| `orders.testJSONataExpression` | `vtex.api.orders.testJSONataExpression` | `destructive` | Test JSONata expression |
| `orders.updateOrderModificationsSettings` | `vtex.api.orders.updateOrderModificationsSettings` | `destructive` | Update Order modifications settings |
| `orders.updateOrderSPartialInvoiceSendTrackingNumber` | `vtex.api.orders.updateOrderSPartialInvoiceSendTrackingNumber` | `destructive` | Update order's partial invoice (send tracking number) |
| `orders.updateOrderTrackingStatus` | `vtex.api.orders.updateOrderTrackingStatus` | `destructive` | Update order tracking status |
| `pickPack.createBinLocation` | `vtex.api.pickPack.createBinLocation` | `destructive` | Create bin location |
| `pickPack.deleteAllBinLocations` | `vtex.api.pickPack.deleteAllBinLocations` | `destructive` | Delete all bin locations |
| `pickPack.deleteBinLocation` | `vtex.api.pickPack.deleteBinLocation` | `destructive` | Delete bin location |
| `pickPack.getBinLocation` | `vtex.api.pickPack.getBinLocation` | `read` | Get bin location |
| `pickPack.listBinLocations` | `vtex.api.pickPack.listBinLocations` | `read` | List bin locations |
| `pickPack.updateBinLocation` | `vtex.api.pickPack.updateBinLocation` | `destructive` | Update bin location |
| `pickPack.updateOrderDeadline` | `vtex.api.pickPack.updateOrderDeadline` | `destructive` | Update order deadline |
| `pricing.getAllPriceTablesAndTheirRules` | `vtex.api.pricing.getAllPriceTablesAndTheirRules` | `read` | Get all price tables and their rules |
| `pricing.getComputedPriceByPriceTableOrTradePolicy` | `vtex.api.pricing.getComputedPriceByPriceTableOrTradePolicy` | `read` | Get computed price by price table or trade policy |
| `pricing.getComputedPricesForAllPriceTables` | `vtex.api.pricing.getComputedPricesForAllPriceTables` | `read` | Get computed prices for all price tables |
| `pricing.getFixedPrices` | `vtex.api.pricing.getFixedPrices` | `read` | Get fixed prices |
| `pricing.getFixedPricesOnAPriceTableOrTradePolicy` | `vtex.api.pricing.getFixedPricesOnAPriceTableOrTradePolicy` | `read` | Get fixed prices on a price table or trade policy |
| `pricing.getPriceBySKUID` | `vtex.api.pricing.getPriceBySKUID` | `read` | Get price by SKU ID |
| `pricing.getPricingConfiguration` | `vtex.api.pricing.getPricingConfiguration` | `read` | Get pricing configuration |
| `pricing.getPricingV2Status` | `vtex.api.pricing.getPricingV2Status` | `read` | Get pricing v2 status |
| `pricing.getRulesForAPriceTable` | `vtex.api.pricing.getRulesForAPriceTable` | `read` | Get rules for a price table |
| `pricing.listPriceTables` | `vtex.api.pricing.listPriceTables` | `read` | List price tables |
| `promotions.archiveCouponByCouponCode` | `vtex.api.promotions.archiveCouponByCouponCode` | `destructive` | Archive coupon by coupon code |
| `promotions.archivePromotionOrTax` | `vtex.api.promotions.archivePromotionOrTax` | `destructive` | Archive promotion or tax |
| `promotions.createCampaignAudience` | `vtex.api.promotions.createCampaignAudience` | `destructive` | Create campaign audience |
| `promotions.createMultipleCoupons` | `vtex.api.promotions.createMultipleCoupons` | `destructive` | Create multiple coupons |
| `promotions.createOrUpdateCoupon` | `vtex.api.promotions.createOrUpdateCoupon` | `destructive` | Create or update coupon |
| `promotions.createOrUpdatePromotionOrTax` | `vtex.api.promotions.createOrUpdatePromotionOrTax` | `destructive` | Create or update promotion or tax |
| `promotions.generateCouponsInBulk` | `vtex.api.promotions.generateCouponsInBulk` | `destructive` | Generate coupons in bulk |
| `promotions.getAllCampaignAudiences` | `vtex.api.promotions.getAllCampaignAudiences` | `read` | Get all campaign audiences |
| `promotions.getAllCoupons` | `vtex.api.promotions.getAllCoupons` | `read` | Get all coupons |
| `promotions.getAllPromotions` | `vtex.api.promotions.getAllPromotions` | `read` | Get all promotions |
| `promotions.getAllTaxes` | `vtex.api.promotions.getAllTaxes` | `read` | Get all taxes |
| `promotions.getArchivedCouponByCouponCode` | `vtex.api.promotions.getArchivedCouponByCouponCode` | `read` | Get archived coupon by coupon code |
| `promotions.getCampaignAudienceConfiguration` | `vtex.api.promotions.getCampaignAudienceConfiguration` | `read` | Get campaign audience configuration |
| `promotions.getCouponByCouponCode` | `vtex.api.promotions.getCouponByCouponCode` | `read` | Get coupon by coupon code |
| `promotions.getCouponUsage` | `vtex.api.promotions.getCouponUsage` | `read` | Get coupon usage |
| `promotions.getPriceBySKUID` | `vtex.api.promotions.getPriceBySKUID` | `read` | Get price by SKU ID |
| `promotions.getPriceBySKUIDAndTradePolicy` | `vtex.api.promotions.getPriceBySKUIDAndTradePolicy` | `read` | Get price by SKU ID and trade policy |
| `promotions.getPromotionOrTaxByID` | `vtex.api.promotions.getPromotionOrTaxByID` | `read` | Get promotion or tax by ID |
| `promotions.listArchivedPromotions` | `vtex.api.promotions.listArchivedPromotions` | `read` | List archived promotions |
| `promotions.listArchivedTaxes` | `vtex.api.promotions.listArchivedTaxes` | `read` | List archived taxes |
| `promotions.searchPromotionByName` | `vtex.api.promotions.searchPromotionByName` | `read` | Search promotion by name |
| `promotions.unarchiveCouponByCouponCode` | `vtex.api.promotions.unarchiveCouponByCouponCode` | `destructive` | Unarchive coupon by coupon code |
| `promotions.unarchivePromotionOrTax` | `vtex.api.promotions.unarchivePromotionOrTax` | `destructive` | Unarchive promotion or tax |
| `promotionsV2.archiveACouponBatch` | `vtex.api.promotionsV2.archiveACouponBatch` | `destructive` | Archive a coupon batch |
| `promotionsV2.createCouponBatches` | `vtex.api.promotionsV2.createCouponBatches` | `destructive` | Create coupon batches |
| `promotionsV2.editCouponBatchConfiguration` | `vtex.api.promotionsV2.editCouponBatchConfiguration` | `destructive` | Edit coupon batch configuration |
| `promotionsV2.getArchivedCoupons` | `vtex.api.promotionsV2.getArchivedCoupons` | `read` | Get archived coupons |
| `promotionsV2.getCouponBatchCodes` | `vtex.api.promotionsV2.getCouponBatchCodes` | `read` | Get coupon batch codes |
| `promotionsV2.getCouponBatchInformation` | `vtex.api.promotionsV2.getCouponBatchInformation` | `read` | Get coupon batch information |
| `promotionsV2.getCoupons` | `vtex.api.promotionsV2.getCoupons` | `read` | Get coupons |
| `promotionsV2.getUsageCountForACouponBatch` | `vtex.api.promotionsV2.getUsageCountForACouponBatch` | `read` | Get usage count for a coupon batch |
| `promotionsV2.getUsageCountForASingleCoupon` | `vtex.api.promotionsV2.getUsageCountForASingleCoupon` | `read` | Get usage count for a single coupon |
| `promotionsV2.unarchiveACouponBatch` | `vtex.api.promotionsV2.unarchiveACouponBatch` | `destructive` | Unarchive a coupon batch |
| `quotes.acknowledgeQuote` | `vtex.api.quotes.acknowledgeQuote` | `destructive` | Acknowledge quote |
| `quotes.convertQuoteToCart` | `vtex.api.quotes.convertQuoteToCart` | `destructive` | Convert quote to cart |
| `quotes.createQuote` | `vtex.api.quotes.createQuote` | `destructive` | Create quote |
| `quotes.createQuoteComment` | `vtex.api.quotes.createQuoteComment` | `destructive` | Create quote comment |
| `quotes.declineQuote` | `vtex.api.quotes.declineQuote` | `destructive` | Decline quote |
| `quotes.deleteQuoteComment` | `vtex.api.quotes.deleteQuoteComment` | `destructive` | Delete quote comment |
| `quotes.getQuoteByID` | `vtex.api.quotes.getQuoteByID` | `read` | Get quote by ID |
| `quotes.getQuoteCommentByID` | `vtex.api.quotes.getQuoteCommentByID` | `read` | Get quote comment by ID |
| `quotes.getQuoteVersion` | `vtex.api.quotes.getQuoteVersion` | `read` | Get quote version |
| `quotes.importCartAsQuote` | `vtex.api.quotes.importCartAsQuote` | `destructive` | Import cart as quote |
| `quotes.listQuoteComments` | `vtex.api.quotes.listQuoteComments` | `read` | List quote comments |
| `quotes.listQuotes` | `vtex.api.quotes.listQuotes` | `read` | List quotes |
| `quotes.listQuoteVersions` | `vtex.api.quotes.listQuoteVersions` | `read` | List quote versions |
| `quotes.retractQuoteToDraft` | `vtex.api.quotes.retractQuoteToDraft` | `destructive` | Retract quote to draft |
| `quotes.retractQuoteToReview` | `vtex.api.quotes.retractQuoteToReview` | `destructive` | Retract quote to review |
| `quotes.reviewQuote` | `vtex.api.quotes.reviewQuote` | `destructive` | Review quote |
| `quotes.submitQuote` | `vtex.api.quotes.submitQuote` | `destructive` | Submit quote |
| `quotes.updateQuote` | `vtex.api.quotes.updateQuote` | `destructive` | Update quote |
| `search.getCategoryFacets` | `vtex.api.search.getCategoryFacets` | `read` | Get category facets |
| `search.productSearchAutocomplete` | `vtex.api.search.productSearchAutocomplete` | `read` | Product search autocomplete |
| `search.searchByStoreFacets` | `vtex.api.search.searchByStoreFacets` | `read` | Search by store facets |
| `search.searchForProducts` | `vtex.api.search.searchForProducts` | `read` | Search for products |
| `search.searchForProductsWithFilterOrderAndPagination` | `vtex.api.search.searchForProductsWithFilterOrderAndPagination` | `read` | Search for products with filter, order and pagination |
| `search.searchProductByProductURL` | `vtex.api.search.searchProductByProductURL` | `read` | Search product by product URL |
| `search.searchProductOffers` | `vtex.api.search.searchProductOffers` | `read` | Search product offers |
| `search.searchSKUOffers` | `vtex.api.search.searchSKUOffers` | `read` | Search SKU offers |
| `sellerCatalog.createBrand` | `vtex.api.sellerCatalog.createBrand` | `write` | Create brand |
| `sellerCatalog.createCategory` | `vtex.api.sellerCatalog.createCategory` | `write` | Create category |
| `sellerCatalog.createProduct` | `vtex.api.sellerCatalog.createProduct` | `write` | Create product |
| `sellerCatalog.getBrandByID` | `vtex.api.sellerCatalog.getBrandByID` | `read` | Get brand by ID |
| `sellerCatalog.getCategoryByID` | `vtex.api.sellerCatalog.getCategoryByID` | `read` | Get category by ID |
| `sellerCatalog.getCategoryTree` | `vtex.api.sellerCatalog.getCategoryTree` | `read` | Get category tree |
| `sellerCatalog.getListOfBrands` | `vtex.api.sellerCatalog.getListOfBrands` | `read` | Get list of brands |
| `sellerCatalog.getListOfSKUs` | `vtex.api.sellerCatalog.getListOfSKUs` | `read` | Get list of SKUs |
| `sellerCatalog.getProductByExternalIDSKUIDSKUExternalIDOrSlug` | `vtex.api.sellerCatalog.getProductByExternalIDSKUIDSKUExternalIDOrSlug` | `read` | Get product by external ID,  SKU ID, SKU external ID or slug |
| `sellerCatalog.getProductByID` | `vtex.api.sellerCatalog.getProductByID` | `read` | Get product by ID |
| `sellerCatalog.getProductDescriptionByProductID` | `vtex.api.sellerCatalog.getProductDescriptionByProductID` | `read` | Get product description by product ID |
| `sellerCatalog.searchForSKU` | `vtex.api.sellerCatalog.searchForSKU` | `read` | Search for SKU |
| `sellerCatalog.updateBrand` | `vtex.api.sellerCatalog.updateBrand` | `write` | Update brand |
| `sellerCatalog.updateCategoryTree` | `vtex.api.sellerCatalog.updateCategoryTree` | `write` | Update category tree |
| `sellerCatalog.updateProduct` | `vtex.api.sellerCatalog.updateProduct` | `write` | Update product |
| `sellerCatalog.updateProductDescriptionByProductID` | `vtex.api.sellerCatalog.updateProductDescriptionByProductID` | `write` | Update product description by product ID |
| `skuBindings.bindASellerSSKUToAnotherSKU` | `vtex.api.skuBindings.bindASellerSSKUToAnotherSKU` | `write` | Bind a seller's SKU to another SKU |
| `skuBindings.getAllSKUBindingsBySellerID` | `vtex.api.skuBindings.getAllSKUBindingsBySellerID` | `read` | Get all SKU bindings by seller ID |
| `skuBindings.getDetailsOfASellerSSKU` | `vtex.api.skuBindings.getDetailsOfASellerSSKU` | `read` | Get details of a seller's SKU |
| `skuBindings.getPagedSKUBindingsBySellerID` | `vtex.api.skuBindings.getPagedSKUBindingsBySellerID` | `read` | Get paged SKU bindings by seller ID |
| `skuBindings.getSKUBindingsBySKUID` | `vtex.api.skuBindings.getSKUBindingsBySKUID` | `read` | Get SKU bindings by SKU ID |
| `skuBindings.getSKUBindingsInformation` | `vtex.api.skuBindings.getSKUBindingsInformation` | `read` | Get SKU bindings information |
| `subscriptions.addItemToSubscription` | `vtex.api.subscriptions.addItemToSubscription` | `destructive` | Add item to subscription |
| `subscriptions.calculateTheCurrentPricesForASubscription` | `vtex.api.subscriptions.calculateTheCurrentPricesForASubscription` | `read` | Calculate the current prices for a subscription |
| `subscriptions.calculateTheCurrentPricesForTheProvidedSubscriptionTemplate` | `vtex.api.subscriptions.calculateTheCurrentPricesForTheProvidedSubscriptionTemplate` | `read` | Calculate the current prices for the provided subscription template |
| `subscriptions.createSubscription` | `vtex.api.subscriptions.createSubscription` | `destructive` | Create subscription |
| `subscriptions.editItemFromSubscription` | `vtex.api.subscriptions.editItemFromSubscription` | `destructive` | Edit item from subscription |
| `subscriptions.editSubscriptionsSettings` | `vtex.api.subscriptions.editSubscriptionsSettings` | `destructive` | Edit subscriptions settings |
| `subscriptions.generateReport` | `vtex.api.subscriptions.generateReport` | `destructive` | Generate report |
| `subscriptions.getConversationMessages` | `vtex.api.subscriptions.getConversationMessages` | `read` | Get conversation messages |
| `subscriptions.getCycleDetails` | `vtex.api.subscriptions.getCycleDetails` | `read` | Get cycle details |
| `subscriptions.getPlanDetails` | `vtex.api.subscriptions.getPlanDetails` | `read` | Get plan details |
| `subscriptions.getReportDocumentDetails` | `vtex.api.subscriptions.getReportDocumentDetails` | `read` | Get report document details |
| `subscriptions.getSubscriptionDetailsByID` | `vtex.api.subscriptions.getSubscriptionDetailsByID` | `read` | Get subscription details by ID |
| `subscriptions.getSubscriptionsSettings` | `vtex.api.subscriptions.getSubscriptionsSettings` | `read` | Get subscriptions settings |
| `subscriptions.listCycles` | `vtex.api.subscriptions.listCycles` | `read` | List cycles |
| `subscriptions.listPlans` | `vtex.api.subscriptions.listPlans` | `read` | List plans |
| `subscriptions.listReportTemplates` | `vtex.api.subscriptions.listReportTemplates` | `read` | List report templates |
| `subscriptions.listSubscriptions` | `vtex.api.subscriptions.listSubscriptions` | `read` | List subscriptions |
| `subscriptions.removeItemFromSubscription` | `vtex.api.subscriptions.removeItemFromSubscription` | `destructive` | Remove item from subscription |
| `subscriptions.updateSubscriptionByID` | `vtex.api.subscriptions.updateSubscriptionByID` | `destructive` | Update subscription by ID |
| `suggestions.activateAutoApproveInMarketplaceSAccount` | `vtex.api.suggestions.activateAutoApproveInMarketplaceSAccount` | `destructive` | Activate autoApprove in marketplace's account |
| `suggestions.getAccountSApprovalSettings` | `vtex.api.suggestions.getAccountSApprovalSettings` | `read` | Get account's approval settings |
| `suggestions.getAccountSMatcherSettings` | `vtex.api.suggestions.getAccountSMatcherSettings` | `read` | Get account's matcher settings |
| `suggestions.getAutoApproveStatusInAccountSettings` | `vtex.api.suggestions.getAutoApproveStatusInAccountSettings` | `read` | Get autoApprove status in account settings |
| `suggestions.getSellerSApprovalSettings` | `vtex.api.suggestions.getSellerSApprovalSettings` | `read` | Get seller's approval settings |
| `suggestions.matchMultipleReceivedSKUs` | `vtex.api.suggestions.matchMultipleReceivedSKUs` | `destructive` | Match multiple received SKUs |
| `suggestions.matchReceivedSKUsIndividually` | `vtex.api.suggestions.matchReceivedSKUsIndividually` | `destructive` | Match received SKUs individually |
| `suggestions.saveAccountSApprovalSettings` | `vtex.api.suggestions.saveAccountSApprovalSettings` | `destructive` | Save account's approval settings |
| `tasks.createNote` | `vtex.api.tasks.createNote` | `destructive` | Create note |
| `tasks.listTasks` | `vtex.api.tasks.listTasks` | `read` | List tasks |

## Auth

Authentication depends on how you configure the plugin factory. See the full reference for supported methods.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/vtex

## License

Apache-2.0
