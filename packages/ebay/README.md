# @corsair-dev/ebay

Manage an eBay seller through 217 operations and validate eBay notifications.

## Install

```bash
pnpm add @corsair-dev/ebay
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `adCampaign.bulkCreateAdsByInventoryReference` | `ebay.api.adCampaign.bulkCreateAdsByInventoryReference` | `destructive` | adCampaign.bulkCreateAdsByInventoryReference. eBay POST /sell/marketing/v1/ad_campaign/{campaign_id}/bulk_create_ads_by_inventory_reference. |
| `adCampaign.bulkCreateAdsByListingId` | `ebay.api.adCampaign.bulkCreateAdsByListingId` | `destructive` | adCampaign.bulkCreateAdsByListingId. eBay POST /sell/marketing/v1/ad_campaign/{campaign_id}/bulk_create_ads_by_listing_id. |
| `adCampaign.bulkCreateKeyword` | `ebay.api.adCampaign.bulkCreateKeyword` | `destructive` | adCampaign.bulkCreateKeyword. eBay POST /sell/marketing/v1/ad_campaign/{campaign_id}/bulk_create_keyword. |
| `adCampaign.bulkDeleteAdsByInventoryReference` | `ebay.api.adCampaign.bulkDeleteAdsByInventoryReference` | `destructive` | adCampaign.bulkDeleteAdsByInventoryReference. eBay POST /sell/marketing/v1/ad_campaign/{campaign_id}/bulk_delete_ads_by_inventory_reference. |
| `adCampaign.bulkDeleteAdsByListingId` | `ebay.api.adCampaign.bulkDeleteAdsByListingId` | `destructive` | adCampaign.bulkDeleteAdsByListingId. eBay POST /sell/marketing/v1/ad_campaign/{campaign_id}/bulk_delete_ads_by_listing_id. |
| `adCampaign.bulkUpdateAdsBidByInventoryReference` | `ebay.api.adCampaign.bulkUpdateAdsBidByInventoryReference` | `destructive` | adCampaign.bulkUpdateAdsBidByInventoryReference. eBay POST /sell/marketing/v1/ad_campaign/{campaign_id}/bulk_update_ads_bid_by_inventory_reference. |
| `adCampaign.bulkUpdateAdsBidByListingId` | `ebay.api.adCampaign.bulkUpdateAdsBidByListingId` | `destructive` | adCampaign.bulkUpdateAdsBidByListingId. eBay POST /sell/marketing/v1/ad_campaign/{campaign_id}/bulk_update_ads_bid_by_listing_id. |
| `adCampaign.bulkUpdateAdsStatus` | `ebay.api.adCampaign.bulkUpdateAdsStatus` | `destructive` | adCampaign.bulkUpdateAdsStatus. eBay POST /sell/marketing/v1/ad_campaign/{campaign_id}/bulk_update_ads_status. |
| `adCampaign.bulkUpdateAdsStatusByListingId` | `ebay.api.adCampaign.bulkUpdateAdsStatusByListingId` | `destructive` | adCampaign.bulkUpdateAdsStatusByListingId. eBay POST /sell/marketing/v1/ad_campaign/{campaign_id}/bulk_update_ads_status_by_listing_id. |
| `adCampaign.bulkUpdateKeyword` | `ebay.api.adCampaign.bulkUpdateKeyword` | `destructive` | adCampaign.bulkUpdateKeyword. eBay POST /sell/marketing/v1/ad_campaign/{campaign_id}/bulk_update_keyword. |
| `adCampaign.cloneCampaign` | `ebay.api.adCampaign.cloneCampaign` | `destructive` | adCampaign.cloneCampaign. eBay POST /sell/marketing/v1/ad_campaign/{campaign_id}/clone. |
| `adCampaign.create` | `ebay.api.adCampaign.create` | `destructive` | adCampaign.create. eBay POST /sell/marketing/v1/ad_campaign. |
| `adCampaign.createAdByListingId` | `ebay.api.adCampaign.createAdByListingId` | `destructive` | adCampaign.createAdByListingId. eBay POST /sell/marketing/v1/ad_campaign/{campaign_id}/ad. |
| `adCampaign.createAdGroup` | `ebay.api.adCampaign.createAdGroup` | `destructive` | adCampaign.createAdGroup. eBay POST /sell/marketing/v1/ad_campaign/{campaign_id}/ad_group. |
| `adCampaign.createAdsByInventoryReference` | `ebay.api.adCampaign.createAdsByInventoryReference` | `destructive` | adCampaign.createAdsByInventoryReference. eBay POST /sell/marketing/v1/ad_campaign/{campaign_id}/create_ads_by_inventory_reference. |
| `adCampaign.createKeyword` | `ebay.api.adCampaign.createKeyword` | `destructive` | adCampaign.createKeyword. eBay POST /sell/marketing/v1/ad_campaign/{campaign_id}/keyword. |
| `adCampaign.delete` | `ebay.api.adCampaign.delete` | `destructive` | adCampaign.delete. eBay DELETE /sell/marketing/v1/ad_campaign/{campaign_id}. |
| `adCampaign.deleteAd` | `ebay.api.adCampaign.deleteAd` | `destructive` | adCampaign.deleteAd. eBay DELETE /sell/marketing/v1/ad_campaign/{campaign_id}/ad/{ad_id}. |
| `adCampaign.deleteAdsByInventoryReference` | `ebay.api.adCampaign.deleteAdsByInventoryReference` | `destructive` | adCampaign.deleteAdsByInventoryReference. eBay POST /sell/marketing/v1/ad_campaign/{campaign_id}/delete_ads_by_inventory_reference. |
| `adCampaign.endCampaign` | `ebay.api.adCampaign.endCampaign` | `destructive` | adCampaign.endCampaign. eBay POST /sell/marketing/v1/ad_campaign/{campaign_id}/end. |
| `adCampaign.findCampaignByAdReference` | `ebay.api.adCampaign.findCampaignByAdReference` | `read` | adCampaign.findCampaignByAdReference. eBay GET /sell/marketing/v1/ad_campaign/find_campaign_by_ad_reference. |
| `adCampaign.get` | `ebay.api.adCampaign.get` | `read` | adCampaign.get. eBay GET /sell/marketing/v1/ad_campaign/{campaign_id}. |
| `adCampaign.getAd` | `ebay.api.adCampaign.getAd` | `read` | adCampaign.getAd. eBay GET /sell/marketing/v1/ad_campaign/{campaign_id}/ad/{ad_id}. |
| `adCampaign.getAdGroup` | `ebay.api.adCampaign.getAdGroup` | `read` | adCampaign.getAdGroup. eBay GET /sell/marketing/v1/ad_campaign/{campaign_id}/ad_group/{ad_group_id}. |
| `adCampaign.getAdGroups` | `ebay.api.adCampaign.getAdGroups` | `read` | adCampaign.getAdGroups. eBay GET /sell/marketing/v1/ad_campaign/{campaign_id}/ad_group. |
| `adCampaign.getAds` | `ebay.api.adCampaign.getAds` | `read` | adCampaign.getAds. eBay GET /sell/marketing/v1/ad_campaign/{campaign_id}/ad. |
| `adCampaign.getAdsByInventoryReference` | `ebay.api.adCampaign.getAdsByInventoryReference` | `read` | adCampaign.getAdsByInventoryReference. eBay GET /sell/marketing/v1/ad_campaign/{campaign_id}/get_ads_by_inventory_reference. |
| `adCampaign.getCampaignByName` | `ebay.api.adCampaign.getCampaignByName` | `read` | adCampaign.getCampaignByName. eBay GET /sell/marketing/v1/ad_campaign/get_campaign_by_name. |
| `adCampaign.getKeyword` | `ebay.api.adCampaign.getKeyword` | `read` | adCampaign.getKeyword. eBay GET /sell/marketing/v1/ad_campaign/{campaign_id}/keyword/{keyword_id}. |
| `adCampaign.getKeywords` | `ebay.api.adCampaign.getKeywords` | `read` | adCampaign.getKeywords. eBay GET /sell/marketing/v1/ad_campaign/{campaign_id}/keyword. |
| `adCampaign.list` | `ebay.api.adCampaign.list` | `read` | adCampaign.list. eBay GET /sell/marketing/v1/ad_campaign. |
| `adCampaign.pauseCampaign` | `ebay.api.adCampaign.pauseCampaign` | `destructive` | adCampaign.pauseCampaign. eBay POST /sell/marketing/v1/ad_campaign/{campaign_id}/pause. |
| `adCampaign.resumeCampaign` | `ebay.api.adCampaign.resumeCampaign` | `destructive` | adCampaign.resumeCampaign. eBay POST /sell/marketing/v1/ad_campaign/{campaign_id}/resume. |
| `adCampaign.suggestBids` | `ebay.api.adCampaign.suggestBids` | `destructive` | adCampaign.suggestBids. eBay POST /sell/marketing/v1/ad_campaign/{campaign_id}/ad_group/{ad_group_id}/suggest_bids. |
| `adCampaign.suggestBudget` | `ebay.api.adCampaign.suggestBudget` | `read` | adCampaign.suggestBudget. eBay GET /sell/marketing/v1/ad_campaign/suggest_budget. |
| `adCampaign.suggestItems` | `ebay.api.adCampaign.suggestItems` | `read` | adCampaign.suggestItems. eBay GET /sell/marketing/v1/ad_campaign/{campaign_id}/suggest_items. |
| `adCampaign.suggestKeywords` | `ebay.api.adCampaign.suggestKeywords` | `destructive` | adCampaign.suggestKeywords. eBay POST /sell/marketing/v1/ad_campaign/{campaign_id}/ad_group/{ad_group_id}/suggest_keywords. |
| `adCampaign.suggestMaxCpc` | `ebay.api.adCampaign.suggestMaxCpc` | `destructive` | adCampaign.suggestMaxCpc. eBay POST /sell/marketing/v1/ad_campaign/suggest_max_cpc. |
| `adCampaign.updateAdGroup` | `ebay.api.adCampaign.updateAdGroup` | `destructive` | adCampaign.updateAdGroup. eBay PUT /sell/marketing/v1/ad_campaign/{campaign_id}/ad_group/{ad_group_id}. |
| `adCampaign.updateAdRateStrategy` | `ebay.api.adCampaign.updateAdRateStrategy` | `destructive` | adCampaign.updateAdRateStrategy. eBay POST /sell/marketing/v1/ad_campaign/{campaign_id}/update_ad_rate_strategy. |
| `adCampaign.updateBid` | `ebay.api.adCampaign.updateBid` | `destructive` | adCampaign.updateBid. eBay POST /sell/marketing/v1/ad_campaign/{campaign_id}/ad/{ad_id}/update_bid. |
| `adCampaign.updateBiddingStrategy` | `ebay.api.adCampaign.updateBiddingStrategy` | `destructive` | adCampaign.updateBiddingStrategy. eBay POST /sell/marketing/v1/ad_campaign/{campaign_id}/update_bidding_strategy. |
| `adCampaign.updateCampaignBudget` | `ebay.api.adCampaign.updateCampaignBudget` | `destructive` | adCampaign.updateCampaignBudget. eBay POST /sell/marketing/v1/ad_campaign/{campaign_id}/update_campaign_budget. |
| `adCampaign.updateCampaignIdentification` | `ebay.api.adCampaign.updateCampaignIdentification` | `destructive` | adCampaign.updateCampaignIdentification. eBay POST /sell/marketing/v1/ad_campaign/{campaign_id}/update_campaign_identification. |
| `adCampaign.updateKeyword` | `ebay.api.adCampaign.updateKeyword` | `destructive` | adCampaign.updateKeyword. eBay PUT /sell/marketing/v1/ad_campaign/{campaign_id}/keyword/{keyword_id}. |
| `adReport.get` | `ebay.api.adReport.get` | `read` | adReport.get. eBay GET /sell/marketing/v1/ad_report/{report_id}. |
| `adReportMetadata.get` | `ebay.api.adReportMetadata.get` | `read` | adReportMetadata.get. eBay GET /sell/marketing/v1/ad_report_metadata. |
| `adReportTask.create` | `ebay.api.adReportTask.create` | `write` | adReportTask.create. eBay POST /sell/marketing/v1/ad_report_task. |
| `adReportTask.delete` | `ebay.api.adReportTask.delete` | `destructive` | adReportTask.delete. eBay DELETE /sell/marketing/v1/ad_report_task/{report_task_id}. |
| `adReportTask.get` | `ebay.api.adReportTask.get` | `read` | adReportTask.get. eBay GET /sell/marketing/v1/ad_report_task/{report_task_id}. |
| `adReportTask.list` | `ebay.api.adReportTask.list` | `read` | adReportTask.list. eBay GET /sell/marketing/v1/ad_report_task. |
| `advertisingEligibility.get` | `ebay.api.advertisingEligibility.get` | `read` | advertisingEligibility.get. eBay GET /sell/account/v1/advertising_eligibility. |
| `bulkCreateNegativeKeyword.bulkCreateNegativeKeyword` | `ebay.api.bulkCreateNegativeKeyword.bulkCreateNegativeKeyword` | `write` | bulkCreateNegativeKeyword.bulkCreateNegativeKeyword. eBay POST /sell/marketing/v1/bulk_create_negative_keyword. |
| `bulkCreateOffer.bulkCreateOffer` | `ebay.api.bulkCreateOffer.bulkCreateOffer` | `write` | bulkCreateOffer.bulkCreateOffer. eBay POST /sell/inventory/v1/bulk_create_offer. |
| `bulkCreateOrReplaceInventoryItem.bulkCreateOrReplaceInventoryItem` | `ebay.api.bulkCreateOrReplaceInventoryItem.bulkCreateOrReplaceInventoryItem` | `write` | bulkCreateOrReplaceInventoryItem.bulkCreateOrReplaceInventoryItem. eBay POST /sell/inventory/v1/bulk_create_or_replace_inventory_item. |
| `bulkCreateOrReplaceSalesTax.bulkCreateOrReplaceSalesTax` | `ebay.api.bulkCreateOrReplaceSalesTax.bulkCreateOrReplaceSalesTax` | `write` | bulkCreateOrReplaceSalesTax.bulkCreateOrReplaceSalesTax. eBay POST /sell/account/v1/bulk_create_or_replace_sales_tax. |
| `bulkGetInventoryItem.bulkGetInventoryItem` | `ebay.api.bulkGetInventoryItem.bulkGetInventoryItem` | `write` | bulkGetInventoryItem.bulkGetInventoryItem. eBay POST /sell/inventory/v1/bulk_get_inventory_item. |
| `bulkMigrateListing.bulkMigrateListing` | `ebay.api.bulkMigrateListing.bulkMigrateListing` | `write` | bulkMigrateListing.bulkMigrateListing. eBay POST /sell/inventory/v1/bulk_migrate_listing. |
| `bulkPublishOffer.bulkPublishOffer` | `ebay.api.bulkPublishOffer.bulkPublishOffer` | `destructive` | bulkPublishOffer.bulkPublishOffer. eBay POST /sell/inventory/v1/bulk_publish_offer. |
| `bulkUpdateNegativeKeyword.bulkUpdateNegativeKeyword` | `ebay.api.bulkUpdateNegativeKeyword.bulkUpdateNegativeKeyword` | `write` | bulkUpdateNegativeKeyword.bulkUpdateNegativeKeyword. eBay POST /sell/marketing/v1/bulk_update_negative_keyword. |
| `bulkUpdatePriceQuantity.bulkUpdatePriceQuantity` | `ebay.api.bulkUpdatePriceQuantity.bulkUpdatePriceQuantity` | `write` | bulkUpdatePriceQuantity.bulkUpdatePriceQuantity. eBay POST /sell/inventory/v1/bulk_update_price_quantity. |
| `compatibilities.getCompatibilitiesBySpecification` | `ebay.api.compatibilities.getCompatibilitiesBySpecification` | `write` | compatibilities.getCompatibilitiesBySpecification. eBay POST /sell/metadata/v1/compatibilities/get_compatibilities_by_specification. |
| `compatibilities.getCompatibilityPropertyNames` | `ebay.api.compatibilities.getCompatibilityPropertyNames` | `write` | compatibilities.getCompatibilityPropertyNames. eBay POST /sell/metadata/v1/compatibilities/get_compatibility_property_names. |
| `compatibilities.getCompatibilityPropertyValues` | `ebay.api.compatibilities.getCompatibilityPropertyValues` | `write` | compatibilities.getCompatibilityPropertyValues. eBay POST /sell/metadata/v1/compatibilities/get_compatibility_property_values. |
| `compatibilities.getMultiCompatibilityPropertyValues` | `ebay.api.compatibilities.getMultiCompatibilityPropertyValues` | `write` | compatibilities.getMultiCompatibilityPropertyValues. eBay POST /sell/metadata/v1/compatibilities/get_multi_compatibility_property_values. |
| `compatibilities.getProductCompatibilities` | `ebay.api.compatibilities.getProductCompatibilities` | `write` | compatibilities.getProductCompatibilities. eBay POST /sell/metadata/v1/compatibilities/get_product_compatibilities. |
| `config.get` | `ebay.api.config.get` | `read` | config.get. eBay GET /commerce/notification/v1/config. |
| `config.update` | `ebay.api.config.update` | `write` | config.update. eBay PUT /commerce/notification/v1/config. |
| `country.getSalesTaxJurisdictions` | `ebay.api.country.getSalesTaxJurisdictions` | `read` | country.getSalesTaxJurisdictions. eBay GET /sell/metadata/v1/country/{countryCode}/sales_tax_jurisdiction. |
| `customerServiceMetric.get` | `ebay.api.customerServiceMetric.get` | `read` | customerServiceMetric.get. eBay GET /sell/analytics/v1/customer_service_metric/{customer_service_metric_type}/{evaluation_type}. |
| `customPolicy.create` | `ebay.api.customPolicy.create` | `write` | customPolicy.create. eBay POST /sell/account/v1/custom_policy/. |
| `customPolicy.get` | `ebay.api.customPolicy.get` | `read` | customPolicy.get. eBay GET /sell/account/v1/custom_policy/{custom_policy_id}. |
| `customPolicy.list` | `ebay.api.customPolicy.list` | `read` | customPolicy.list. eBay GET /sell/account/v1/custom_policy/. |
| `customPolicy.update` | `ebay.api.customPolicy.update` | `write` | customPolicy.update. eBay PUT /sell/account/v1/custom_policy/{custom_policy_id}. |
| `destination.create` | `ebay.api.destination.create` | `write` | destination.create. eBay POST /commerce/notification/v1/destination. |
| `destination.delete` | `ebay.api.destination.delete` | `destructive` | destination.delete. eBay DELETE /commerce/notification/v1/destination/{destination_id}. |
| `destination.get` | `ebay.api.destination.get` | `read` | destination.get. eBay GET /commerce/notification/v1/destination/{destination_id}. |
| `destination.list` | `ebay.api.destination.list` | `read` | destination.list. eBay GET /commerce/notification/v1/destination. |
| `destination.update` | `ebay.api.destination.update` | `write` | destination.update. eBay PUT /commerce/notification/v1/destination/{destination_id}. |
| `emailCampaign.create` | `ebay.api.emailCampaign.create` | `destructive` | emailCampaign.create. eBay POST /sell/marketing/v1/email_campaign. |
| `emailCampaign.delete` | `ebay.api.emailCampaign.delete` | `destructive` | emailCampaign.delete. eBay DELETE /sell/marketing/v1/email_campaign/{email_campaign_id}. |
| `emailCampaign.get` | `ebay.api.emailCampaign.get` | `read` | emailCampaign.get. eBay GET /sell/marketing/v1/email_campaign/{email_campaign_id}. |
| `emailCampaign.getAudiences` | `ebay.api.emailCampaign.getAudiences` | `read` | emailCampaign.getAudiences. eBay GET /sell/marketing/v1/email_campaign/audience. |
| `emailCampaign.getEmailPreview` | `ebay.api.emailCampaign.getEmailPreview` | `read` | emailCampaign.getEmailPreview. eBay GET /sell/marketing/v1/email_campaign/{email_campaign_id}/email_preview. |
| `emailCampaign.getEmailReport` | `ebay.api.emailCampaign.getEmailReport` | `read` | emailCampaign.getEmailReport. eBay GET /sell/marketing/v1/email_campaign/report. |
| `emailCampaign.list` | `ebay.api.emailCampaign.list` | `read` | emailCampaign.list. eBay GET /sell/marketing/v1/email_campaign. |
| `emailCampaign.update` | `ebay.api.emailCampaign.update` | `destructive` | emailCampaign.update. eBay PUT /sell/marketing/v1/email_campaign/{email_campaign_id}. |
| `fulfillmentPolicy.create` | `ebay.api.fulfillmentPolicy.create` | `write` | fulfillmentPolicy.create. eBay POST /sell/account/v1/fulfillment_policy/. |
| `fulfillmentPolicy.delete` | `ebay.api.fulfillmentPolicy.delete` | `destructive` | fulfillmentPolicy.delete. eBay DELETE /sell/account/v1/fulfillment_policy/{fulfillmentPolicyId}. |
| `fulfillmentPolicy.get` | `ebay.api.fulfillmentPolicy.get` | `read` | fulfillmentPolicy.get. eBay GET /sell/account/v1/fulfillment_policy/{fulfillmentPolicyId}. |
| `fulfillmentPolicy.getFulfillmentPolicyByName` | `ebay.api.fulfillmentPolicy.getFulfillmentPolicyByName` | `read` | fulfillmentPolicy.getFulfillmentPolicyByName. eBay GET /sell/account/v1/fulfillment_policy/get_by_policy_name. |
| `fulfillmentPolicy.list` | `ebay.api.fulfillmentPolicy.list` | `read` | fulfillmentPolicy.list. eBay GET /sell/account/v1/fulfillment_policy. |
| `fulfillmentPolicy.update` | `ebay.api.fulfillmentPolicy.update` | `write` | fulfillmentPolicy.update. eBay PUT /sell/account/v1/fulfillment_policy/{fulfillmentPolicyId}. |
| `inventoryItem.create` | `ebay.api.inventoryItem.create` | `write` | inventoryItem.create. eBay PUT /sell/inventory/v1/inventory_item/{sku}. |
| `inventoryItem.createOrReplaceProductCompatibility` | `ebay.api.inventoryItem.createOrReplaceProductCompatibility` | `write` | inventoryItem.createOrReplaceProductCompatibility. eBay PUT /sell/inventory/v1/inventory_item/{sku}/product_compatibility. |
| `inventoryItem.delete` | `ebay.api.inventoryItem.delete` | `destructive` | inventoryItem.delete. eBay DELETE /sell/inventory/v1/inventory_item/{sku}. |
| `inventoryItem.deleteProductCompatibility` | `ebay.api.inventoryItem.deleteProductCompatibility` | `destructive` | inventoryItem.deleteProductCompatibility. eBay DELETE /sell/inventory/v1/inventory_item/{sku}/product_compatibility. |
| `inventoryItem.get` | `ebay.api.inventoryItem.get` | `read` | inventoryItem.get. eBay GET /sell/inventory/v1/inventory_item/{sku}. |
| `inventoryItem.getProductCompatibility` | `ebay.api.inventoryItem.getProductCompatibility` | `read` | inventoryItem.getProductCompatibility. eBay GET /sell/inventory/v1/inventory_item/{sku}/product_compatibility. |
| `inventoryItem.list` | `ebay.api.inventoryItem.list` | `read` | inventoryItem.list. eBay GET /sell/inventory/v1/inventory_item. |
| `inventoryItemGroup.create` | `ebay.api.inventoryItemGroup.create` | `write` | inventoryItemGroup.create. eBay PUT /sell/inventory/v1/inventory_item_group/{inventoryItemGroupKey}. |
| `inventoryItemGroup.delete` | `ebay.api.inventoryItemGroup.delete` | `destructive` | inventoryItemGroup.delete. eBay DELETE /sell/inventory/v1/inventory_item_group/{inventoryItemGroupKey}. |
| `inventoryItemGroup.get` | `ebay.api.inventoryItemGroup.get` | `read` | inventoryItemGroup.get. eBay GET /sell/inventory/v1/inventory_item_group/{inventoryItemGroupKey}. |
| `itemPriceMarkdown.create` | `ebay.api.itemPriceMarkdown.create` | `write` | itemPriceMarkdown.create. eBay POST /sell/marketing/v1/item_price_markdown. |
| `itemPriceMarkdown.delete` | `ebay.api.itemPriceMarkdown.delete` | `destructive` | itemPriceMarkdown.delete. eBay DELETE /sell/marketing/v1/item_price_markdown/{promotion_id}. |
| `itemPriceMarkdown.get` | `ebay.api.itemPriceMarkdown.get` | `read` | itemPriceMarkdown.get. eBay GET /sell/marketing/v1/item_price_markdown/{promotion_id}. |
| `itemPriceMarkdown.update` | `ebay.api.itemPriceMarkdown.update` | `write` | itemPriceMarkdown.update. eBay PUT /sell/marketing/v1/item_price_markdown/{promotion_id}. |
| `itemPromotion.create` | `ebay.api.itemPromotion.create` | `write` | itemPromotion.create. eBay POST /sell/marketing/v1/item_promotion. |
| `itemPromotion.delete` | `ebay.api.itemPromotion.delete` | `destructive` | itemPromotion.delete. eBay DELETE /sell/marketing/v1/item_promotion/{promotion_id}. |
| `itemPromotion.get` | `ebay.api.itemPromotion.get` | `read` | itemPromotion.get. eBay GET /sell/marketing/v1/item_promotion/{promotion_id}. |
| `itemPromotion.update` | `ebay.api.itemPromotion.update` | `write` | itemPromotion.update. eBay PUT /sell/marketing/v1/item_promotion/{promotion_id}. |
| `kyc.get` | `ebay.api.kyc.get` | `read` | kyc.get. eBay GET /sell/account/v1/kyc. |
| `listing.createOrReplaceSkuLocationMapping` | `ebay.api.listing.createOrReplaceSkuLocationMapping` | `write` | listing.createOrReplaceSkuLocationMapping. eBay PUT /sell/inventory/v1/listing/{listingId}/sku/{sku}/locations. |
| `listing.deleteSkuLocationMapping` | `ebay.api.listing.deleteSkuLocationMapping` | `destructive` | listing.deleteSkuLocationMapping. eBay DELETE /sell/inventory/v1/listing/{listingId}/sku/{sku}/locations. |
| `listing.getSkuLocationMapping` | `ebay.api.listing.getSkuLocationMapping` | `read` | listing.getSkuLocationMapping. eBay GET /sell/inventory/v1/listing/{listingId}/sku/{sku}/locations. |
| `location.create` | `ebay.api.location.create` | `write` | location.create. eBay POST /sell/inventory/v1/location/{merchantLocationKey}. |
| `location.delete` | `ebay.api.location.delete` | `destructive` | location.delete. eBay DELETE /sell/inventory/v1/location/{merchantLocationKey}. |
| `location.disableInventoryLocation` | `ebay.api.location.disableInventoryLocation` | `write` | location.disableInventoryLocation. eBay POST /sell/inventory/v1/location/{merchantLocationKey}/disable. |
| `location.enableInventoryLocation` | `ebay.api.location.enableInventoryLocation` | `write` | location.enableInventoryLocation. eBay POST /sell/inventory/v1/location/{merchantLocationKey}/enable. |
| `location.get` | `ebay.api.location.get` | `read` | location.get. eBay GET /sell/inventory/v1/location/{merchantLocationKey}. |
| `location.list` | `ebay.api.location.list` | `read` | location.list. eBay GET /sell/inventory/v1/location. |
| `location.updateInventoryLocation` | `ebay.api.location.updateInventoryLocation` | `write` | location.updateInventoryLocation. eBay POST /sell/inventory/v1/location/{merchantLocationKey}/update_location_details. |
| `marketing.getReportMetadataForReportType` | `ebay.api.marketing.getReportMetadataForReportType` | `read` | marketing.getReportMetadataForReportType. eBay GET /sell/marketing/v1/ad_report_metadata/{report_type}. |
| `marketplace.getAutomotivePartsCompatibilityPolicies` | `ebay.api.marketplace.getAutomotivePartsCompatibilityPolicies` | `read` | marketplace.getAutomotivePartsCompatibilityPolicies. eBay GET /sell/metadata/v1/marketplace/{marketplace_id}/get_automotive_parts_compatibility_policies. |
| `marketplace.getCategoryPolicies` | `ebay.api.marketplace.getCategoryPolicies` | `read` | marketplace.getCategoryPolicies. eBay GET /sell/metadata/v1/marketplace/{marketplace_id}/get_category_policies. |
| `marketplace.getClassifiedAdPolicies` | `ebay.api.marketplace.getClassifiedAdPolicies` | `read` | marketplace.getClassifiedAdPolicies. eBay GET /sell/metadata/v1/marketplace/{marketplace_id}/get_classified_ad_policies. |
| `marketplace.getCurrencies` | `ebay.api.marketplace.getCurrencies` | `read` | marketplace.getCurrencies. eBay GET /sell/metadata/v1/marketplace/{marketplace_id}/get_currencies. |
| `marketplace.getExtendedProducerResponsibilityPolicies` | `ebay.api.marketplace.getExtendedProducerResponsibilityPolicies` | `read` | marketplace.getExtendedProducerResponsibilityPolicies. eBay GET /sell/metadata/v1/marketplace/{marketplace_id}/get_extended_producer_responsibility_policies. |
| `marketplace.getHazardousMaterialsLabels` | `ebay.api.marketplace.getHazardousMaterialsLabels` | `read` | marketplace.getHazardousMaterialsLabels. eBay GET /sell/metadata/v1/marketplace/{marketplace_id}/get_hazardous_materials_labels. |
| `marketplace.getItemConditionPolicies` | `ebay.api.marketplace.getItemConditionPolicies` | `read` | marketplace.getItemConditionPolicies. eBay GET /sell/metadata/v1/marketplace/{marketplace_id}/get_item_condition_policies. |
| `marketplace.getListingStructurePolicies` | `ebay.api.marketplace.getListingStructurePolicies` | `read` | marketplace.getListingStructurePolicies. eBay GET /sell/metadata/v1/marketplace/{marketplace_id}/get_listing_structure_policies. |
| `marketplace.getListingTypePolicies` | `ebay.api.marketplace.getListingTypePolicies` | `read` | marketplace.getListingTypePolicies. eBay GET /sell/metadata/v1/marketplace/{marketplace_id}/get_listing_type_policies. |
| `marketplace.getMotorsListingPolicies` | `ebay.api.marketplace.getMotorsListingPolicies` | `read` | marketplace.getMotorsListingPolicies. eBay GET /sell/metadata/v1/marketplace/{marketplace_id}/get_motors_listing_policies. |
| `marketplace.getNegotiatedPricePolicies` | `ebay.api.marketplace.getNegotiatedPricePolicies` | `read` | marketplace.getNegotiatedPricePolicies. eBay GET /sell/metadata/v1/marketplace/{marketplace_id}/get_negotiated_price_policies. |
| `marketplace.getProductSafetyLabels` | `ebay.api.marketplace.getProductSafetyLabels` | `read` | marketplace.getProductSafetyLabels. eBay GET /sell/metadata/v1/marketplace/{marketplace_id}/get_product_safety_labels. |
| `marketplace.getRegulatoryPolicies` | `ebay.api.marketplace.getRegulatoryPolicies` | `read` | marketplace.getRegulatoryPolicies. eBay GET /sell/metadata/v1/marketplace/{marketplace_id}/get_regulatory_policies. |
| `marketplace.getReturnPolicies` | `ebay.api.marketplace.getReturnPolicies` | `read` | marketplace.getReturnPolicies. eBay GET /sell/metadata/v1/marketplace/{marketplace_id}/get_return_policies. |
| `marketplace.getShippingPolicies` | `ebay.api.marketplace.getShippingPolicies` | `read` | marketplace.getShippingPolicies. eBay GET /sell/metadata/v1/marketplace/{marketplace_id}/get_shipping_policies. |
| `marketplace.getSiteVisibilityPolicies` | `ebay.api.marketplace.getSiteVisibilityPolicies` | `read` | marketplace.getSiteVisibilityPolicies. eBay GET /sell/metadata/v1/marketplace/{marketplace_id}/get_site_visibility_policies. |
| `negativeKeyword.create` | `ebay.api.negativeKeyword.create` | `write` | negativeKeyword.create. eBay POST /sell/marketing/v1/negative_keyword. |
| `negativeKeyword.get` | `ebay.api.negativeKeyword.get` | `read` | negativeKeyword.get. eBay GET /sell/marketing/v1/negative_keyword/{negative_keyword_id}. |
| `negativeKeyword.list` | `ebay.api.negativeKeyword.list` | `read` | negativeKeyword.list. eBay GET /sell/marketing/v1/negative_keyword. |
| `negativeKeyword.update` | `ebay.api.negativeKeyword.update` | `write` | negativeKeyword.update. eBay PUT /sell/marketing/v1/negative_keyword/{negative_keyword_id}. |
| `notification.getSubscription` | `ebay.api.notification.getSubscription` | `read` | notification.getSubscription. eBay GET /commerce/notification/v1/subscription/{subscription_id}. |
| `offer.create` | `ebay.api.offer.create` | `write` | offer.create. eBay POST /sell/inventory/v1/offer. |
| `offer.delete` | `ebay.api.offer.delete` | `destructive` | offer.delete. eBay DELETE /sell/inventory/v1/offer/{offerId}. |
| `offer.get` | `ebay.api.offer.get` | `read` | offer.get. eBay GET /sell/inventory/v1/offer/{offerId}. |
| `offer.getListingFees` | `ebay.api.offer.getListingFees` | `write` | offer.getListingFees. eBay POST /sell/inventory/v1/offer/get_listing_fees. |
| `offer.list` | `ebay.api.offer.list` | `read` | offer.list. eBay GET /sell/inventory/v1/offer. |
| `offer.publishOffer` | `ebay.api.offer.publishOffer` | `destructive` | offer.publishOffer. eBay POST /sell/inventory/v1/offer/{offerId}/publish. |
| `offer.publishOfferByInventoryItemGroup` | `ebay.api.offer.publishOfferByInventoryItemGroup` | `destructive` | offer.publishOfferByInventoryItemGroup. eBay POST /sell/inventory/v1/offer/publish_by_inventory_item_group. |
| `offer.update` | `ebay.api.offer.update` | `write` | offer.update. eBay PUT /sell/inventory/v1/offer/{offerId}. |
| `offer.withdrawOffer` | `ebay.api.offer.withdrawOffer` | `destructive` | offer.withdrawOffer. eBay POST /sell/inventory/v1/offer/{offerId}/withdraw. |
| `offer.withdrawOfferByInventoryItemGroup` | `ebay.api.offer.withdrawOfferByInventoryItemGroup` | `destructive` | offer.withdrawOfferByInventoryItemGroup. eBay POST /sell/inventory/v1/offer/withdraw_by_inventory_item_group. |
| `orders.createShippingFulfillment` | `ebay.api.orders.createShippingFulfillment` | `destructive` | orders.createShippingFulfillment. eBay POST /sell/fulfillment/v1/order/{orderId}/shipping_fulfillment. |
| `orders.get` | `ebay.api.orders.get` | `read` | orders.get. eBay GET /sell/fulfillment/v1/order/{orderId}. |
| `orders.getShippingFulfillment` | `ebay.api.orders.getShippingFulfillment` | `read` | orders.getShippingFulfillment. eBay GET /sell/fulfillment/v1/order/{orderId}/shipping_fulfillment/{fulfillmentId}. |
| `orders.getShippingFulfillments` | `ebay.api.orders.getShippingFulfillments` | `read` | orders.getShippingFulfillments. eBay GET /sell/fulfillment/v1/order/{orderId}/shipping_fulfillment. |
| `orders.issueRefund` | `ebay.api.orders.issueRefund` | `destructive` | Issue Refund. eBay POST /sell/fulfillment/v1/order/{order_id}/issue_refund. |
| `orders.list` | `ebay.api.orders.list` | `read` | orders.list. eBay GET /sell/fulfillment/v1/order. |
| `paymentDispute.acceptPaymentDispute` | `ebay.api.paymentDispute.acceptPaymentDispute` | `destructive` | Accept Payment Dispute. eBay POST /sell/fulfillment/v1/payment_dispute/{payment_dispute_id}/accept. |
| `paymentDispute.addEvidence` | `ebay.api.paymentDispute.addEvidence` | `write` | Add an Evidence File. eBay POST /sell/fulfillment/v1/payment_dispute/{payment_dispute_id}/add_evidence. |
| `paymentDispute.contestPaymentDispute` | `ebay.api.paymentDispute.contestPaymentDispute` | `destructive` | Contest Payment Dispute. eBay POST /sell/fulfillment/v1/payment_dispute/{payment_dispute_id}/contest. |
| `paymentDispute.fetchEvidenceContent` | `ebay.api.paymentDispute.fetchEvidenceContent` | `read` | Get Payment Dispute Evidence File. eBay GET /sell/fulfillment/v1/payment_dispute/{payment_dispute_id}/fetch_evidence_content. |
| `paymentDispute.get` | `ebay.api.paymentDispute.get` | `read` | Get Payment Dispute Details. eBay GET /sell/fulfillment/v1/payment_dispute/{payment_dispute_id}. |
| `paymentDispute.getActivities` | `ebay.api.paymentDispute.getActivities` | `read` | Get Payment Dispute Activity. eBay GET /sell/fulfillment/v1/payment_dispute/{payment_dispute_id}/activity. |
| `paymentDispute.updateEvidence` | `ebay.api.paymentDispute.updateEvidence` | `write` | Update evidence. eBay POST /sell/fulfillment/v1/payment_dispute/{payment_dispute_id}/update_evidence. |
| `paymentDispute.uploadEvidenceFile` | `ebay.api.paymentDispute.uploadEvidenceFile` | `write` | Upload an Evidence File. eBay POST /sell/fulfillment/v1/payment_dispute/{payment_dispute_id}/upload_evidence_file. |
| `paymentDisputeSummary.list` | `ebay.api.paymentDisputeSummary.list` | `read` | Search Payment Dispute by Filters. eBay GET /sell/fulfillment/v1/payment_dispute_summary. |
| `paymentPolicy.create` | `ebay.api.paymentPolicy.create` | `write` | paymentPolicy.create. eBay POST /sell/account/v1/payment_policy. |
| `paymentPolicy.delete` | `ebay.api.paymentPolicy.delete` | `destructive` | paymentPolicy.delete. eBay DELETE /sell/account/v1/payment_policy/{payment_policy_id}. |
| `paymentPolicy.get` | `ebay.api.paymentPolicy.get` | `read` | paymentPolicy.get. eBay GET /sell/account/v1/payment_policy/{payment_policy_id}. |
| `paymentPolicy.getPaymentPolicyByName` | `ebay.api.paymentPolicy.getPaymentPolicyByName` | `read` | paymentPolicy.getPaymentPolicyByName. eBay GET /sell/account/v1/payment_policy/get_by_policy_name. |
| `paymentPolicy.list` | `ebay.api.paymentPolicy.list` | `read` | paymentPolicy.list. eBay GET /sell/account/v1/payment_policy. |
| `paymentPolicy.update` | `ebay.api.paymentPolicy.update` | `write` | paymentPolicy.update. eBay PUT /sell/account/v1/payment_policy/{payment_policy_id}. |
| `paymentsProgram.get` | `ebay.api.paymentsProgram.get` | `read` | paymentsProgram.get. eBay GET /sell/account/v1/payments_program/{marketplace_id}/{payments_program_type}. |
| `paymentsProgram.getPaymentsProgramOnboarding` | `ebay.api.paymentsProgram.getPaymentsProgramOnboarding` | `read` | paymentsProgram.getPaymentsProgramOnboarding. eBay GET /sell/account/v1/payments_program/{marketplace_id}/{payments_program_type}/onboarding. |
| `privilege.list` | `ebay.api.privilege.list` | `read` | privilege.list. eBay GET /sell/account/v1/privilege. |
| `program.getOptedInPrograms` | `ebay.api.program.getOptedInPrograms` | `read` | program.getOptedInPrograms. eBay GET /sell/account/v1/program/get_opted_in_programs. |
| `program.optInToProgram` | `ebay.api.program.optInToProgram` | `write` | program.optInToProgram. eBay POST /sell/account/v1/program/opt_in. |
| `program.optOutOfProgram` | `ebay.api.program.optOutOfProgram` | `write` | program.optOutOfProgram. eBay POST /sell/account/v1/program/opt_out. |
| `promotion.getListingSet` | `ebay.api.promotion.getListingSet` | `read` | promotion.getListingSet. eBay GET /sell/marketing/v1/promotion/{promotion_id}/get_listing_set. |
| `promotion.list` | `ebay.api.promotion.list` | `read` | promotion.list. eBay GET /sell/marketing/v1/promotion. |
| `promotion.pausePromotion` | `ebay.api.promotion.pausePromotion` | `write` | promotion.pausePromotion. eBay POST /sell/marketing/v1/promotion/{promotion_id}/pause. |
| `promotion.resumePromotion` | `ebay.api.promotion.resumePromotion` | `write` | promotion.resumePromotion. eBay POST /sell/marketing/v1/promotion/{promotion_id}/resume. |
| `promotionReport.list` | `ebay.api.promotionReport.list` | `read` | promotionReport.list. eBay GET /sell/marketing/v1/promotion_report. |
| `promotionSummaryReport.get` | `ebay.api.promotionSummaryReport.get` | `read` | promotionSummaryReport.get. eBay GET /sell/marketing/v1/promotion_summary_report. |
| `rateTable.list` | `ebay.api.rateTable.list` | `read` | rateTable.list. eBay GET /sell/account/v1/rate_table. |
| `returnPolicy.create` | `ebay.api.returnPolicy.create` | `write` | returnPolicy.create. eBay POST /sell/account/v1/return_policy. |
| `returnPolicy.delete` | `ebay.api.returnPolicy.delete` | `destructive` | returnPolicy.delete. eBay DELETE /sell/account/v1/return_policy/{return_policy_id}. |
| `returnPolicy.get` | `ebay.api.returnPolicy.get` | `read` | returnPolicy.get. eBay GET /sell/account/v1/return_policy/{return_policy_id}. |
| `returnPolicy.getReturnPolicyByName` | `ebay.api.returnPolicy.getReturnPolicyByName` | `read` | returnPolicy.getReturnPolicyByName. eBay GET /sell/account/v1/return_policy/get_by_policy_name. |
| `returnPolicy.list` | `ebay.api.returnPolicy.list` | `read` | returnPolicy.list. eBay GET /sell/account/v1/return_policy. |
| `returnPolicy.update` | `ebay.api.returnPolicy.update` | `write` | returnPolicy.update. eBay PUT /sell/account/v1/return_policy/{return_policy_id}. |
| `salesTax.create` | `ebay.api.salesTax.create` | `write` | salesTax.create. eBay PUT /sell/account/v1/sales_tax/{countryCode}/{jurisdictionId}. |
| `salesTax.delete` | `ebay.api.salesTax.delete` | `destructive` | salesTax.delete. eBay DELETE /sell/account/v1/sales_tax/{countryCode}/{jurisdictionId}. |
| `salesTax.get` | `ebay.api.salesTax.get` | `read` | salesTax.get. eBay GET /sell/account/v1/sales_tax/{countryCode}/{jurisdictionId}. |
| `salesTax.list` | `ebay.api.salesTax.list` | `read` | salesTax.list. eBay GET /sell/account/v1/sales_tax. |
| `sellerStandardsProfile.findSellerStandardsProfiles` | `ebay.api.sellerStandardsProfile.findSellerStandardsProfiles` | `read` | sellerStandardsProfile.findSellerStandardsProfiles. eBay GET /sell/analytics/v1/seller_standards_profile. |
| `sellerStandardsProfile.get` | `ebay.api.sellerStandardsProfile.get` | `read` | sellerStandardsProfile.get. eBay GET /sell/analytics/v1/seller_standards_profile/{program}/{cycle}. |
| `shipping.getExcludeShippingLocations` | `ebay.api.shipping.getExcludeShippingLocations` | `read` | shipping.getExcludeShippingLocations. eBay GET /sell/metadata/v1/shipping/marketplace/{marketplace_id}/get_exclude_shipping_locations. |
| `shipping.getHandlingTimes` | `ebay.api.shipping.getHandlingTimes` | `read` | shipping.getHandlingTimes. eBay GET /sell/metadata/v1/shipping/marketplace/{marketplace_id}/get_handling_times. |
| `shipping.getShippingCarriers` | `ebay.api.shipping.getShippingCarriers` | `read` | shipping.getShippingCarriers. eBay GET /sell/metadata/v1/shipping/marketplace/{marketplace_id}/get_shipping_carriers. |
| `shipping.getShippingLocations` | `ebay.api.shipping.getShippingLocations` | `read` | shipping.getShippingLocations. eBay GET /sell/metadata/v1/shipping/marketplace/{marketplace_id}/get_shipping_locations. |
| `shipping.getShippingServices` | `ebay.api.shipping.getShippingServices` | `read` | shipping.getShippingServices. eBay GET /sell/metadata/v1/shipping/marketplace/{marketplace_id}/get_shipping_services. |
| `subscription.create` | `ebay.api.subscription.create` | `write` | subscription.create. eBay POST /commerce/notification/v1/subscription. |
| `subscription.createSubscriptionFilter` | `ebay.api.subscription.createSubscriptionFilter` | `write` | subscription.createSubscriptionFilter. eBay POST /commerce/notification/v1/subscription/{subscription_id}/filter. |
| `subscription.delete` | `ebay.api.subscription.delete` | `destructive` | subscription.delete. eBay DELETE /commerce/notification/v1/subscription/{subscription_id}. |
| `subscription.deleteSubscriptionFilter` | `ebay.api.subscription.deleteSubscriptionFilter` | `destructive` | subscription.deleteSubscriptionFilter. eBay DELETE /commerce/notification/v1/subscription/{subscription_id}/filter/{filter_id}. |
| `subscription.disableSubscription` | `ebay.api.subscription.disableSubscription` | `write` | subscription.disableSubscription. eBay POST /commerce/notification/v1/subscription/{subscription_id}/disable. |
| `subscription.enableSubscription` | `ebay.api.subscription.enableSubscription` | `write` | subscription.enableSubscription. eBay POST /commerce/notification/v1/subscription/{subscription_id}/enable. |
| `subscription.get` | `ebay.api.subscription.get` | `read` | subscription.get. eBay GET /sell/account/v1/subscription. |
| `subscription.getSubscriptionFilter` | `ebay.api.subscription.getSubscriptionFilter` | `read` | subscription.getSubscriptionFilter. eBay GET /commerce/notification/v1/subscription/{subscription_id}/filter/{filter_id}. |
| `subscription.list` | `ebay.api.subscription.list` | `read` | subscription.list. eBay GET /commerce/notification/v1/subscription. |
| `subscription.testSubscription` | `ebay.api.subscription.testSubscription` | `write` | subscription.testSubscription. eBay POST /commerce/notification/v1/subscription/{subscription_id}/test. |
| `subscription.update` | `ebay.api.subscription.update` | `write` | subscription.update. eBay PUT /commerce/notification/v1/subscription/{subscription_id}. |
| `trafficReport.get` | `ebay.api.trafficReport.get` | `read` | trafficReport.get. eBay GET /sell/analytics/v1/traffic_report. |

## Auth

Auth: OAuth 2.0, API key (default OAuth 2.0). Set `authType` on the plugin factory to pick one.

## Webhooks

Handles 2 webhook events. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/ebay

## License

Apache-2.0
