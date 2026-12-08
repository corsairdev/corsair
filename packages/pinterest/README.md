# @corsair-dev/pinterest

Manage Pinterest pins, boards, ad accounts, campaigns, ad groups, ads, audiences, catalogs and analytics through the v5 REST API.

## Install

```bash
pnpm add @corsair-dev/pinterest
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `abTests.create` | `pinterest.api.abTests.create` | `destructive` | Create AB test and associate experiment campaigns. |
| `abTests.get` | `pinterest.api.abTests.get` | `read` | Get AB test data and experiment campaign association data. |
| `abTests.list` | `pinterest.api.abTests.list` | `read` | List AB tests for an ad account. |
| `abTests.update` | `pinterest.api.abTests.update` | `destructive` | Update an existing ab test and, when versions change, its experiment cell / campaign associations. |
| `adAccountRequests.accept` | `pinterest.api.adAccountRequests.accept` | `destructive` | Accept AOAA requests. |
| `adAccountRequests.create` | `pinterest.api.adAccountRequests.create` | `destructive` | Create a request for an Agency Owned Ad Account (AOAA). |
| `adAccountRequests.delete` | `pinterest.api.adAccountRequests.delete` | `destructive` | Deletes the Agency Owned Ad Account (AOAA) request created by the business. |
| `adAccountRequests.list` | `pinterest.api.adAccountRequests.list` | `read` | Get Agency Owned Ad Account (AOAA) requests. |
| `adAccountRequests.reject` | `pinterest.api.adAccountRequests.reject` | `destructive` | Reject AOAA requests. |
| `adAccountRequests.update` | `pinterest.api.adAccountRequests.update` | `destructive` | Update a request for an Agency Owned Ad Account (AOAA). |
| `adAccounts.create` | `pinterest.api.adAccounts.create` | `write` | Create a new ad account. |
| `adAccounts.deleteSandbox` | `pinterest.api.adAccounts.deleteSandbox` | `destructive` | Delete ads data for ad account in API Sandbox. |
| `adAccounts.get` | `pinterest.api.adAccounts.get` | `read` | Get ad account in Pinterest. |
| `adAccounts.getAnalytics` | `pinterest.api.adAccounts.getAnalytics` | `read` | Get ad account analytics. |
| `adAccounts.getAudienceInsights` | `pinterest.api.adAccounts.getAudienceInsights` | `read` | Get audience insights. |
| `adAccounts.getAudienceInsightTypes` | `pinterest.api.adAccounts.getAudienceInsightTypes` | `read` | Get audience insights scope and type. |
| `adAccounts.getPinAnalytics` | `pinterest.api.adAccounts.getPinAnalytics` | `read` | Get analytics for the pins given a campaign and pins in the specified `ad_account_id`, filtered by the specified options. |
| `adAccounts.getProductGroupAnalytics` | `pinterest.api.adAccounts.getProductGroupAnalytics` | `read` | Get product group analytics. |
| `adAccounts.getPublisherBlocklist` | `pinterest.api.adAccounts.getPublisherBlocklist` | `read` | Get ad account publisher blocklist. |
| `adAccounts.getTargetingAnalytics` | `pinterest.api.adAccounts.getTargetingAnalytics` | `read` | Get targeting analytics for an ad account. |
| `adAccounts.getTermsOfService` | `pinterest.api.adAccounts.getTermsOfService` | `read` | Get terms of service. |
| `adAccounts.list` | `pinterest.api.adAccounts.list` | `read` | Get a list of the ad_accounts that the "operation user_account" has access to. |
| `adAccounts.listEntityHistory` | `pinterest.api.adAccounts.listEntityHistory` | `read` | Get ad entities change history. |
| `adAccounts.updatePublisherBlocklist` | `pinterest.api.adAccounts.updatePublisherBlocklist` | `write` | Update ad account publisher blocklist. |
| `adGroups.create` | `pinterest.api.adGroups.create` | `destructive` | Create multiple new ad groups. |
| `adGroups.downloadDynamicTitles` | `pinterest.api.adGroups.downloadDynamicTitles` | `read` | Get dynamic titles CSV download URL. |
| `adGroups.get` | `pinterest.api.adGroups.get` | `read` | Get a specific ad group given the ad group ID. |
| `adGroups.getAnalytics` | `pinterest.api.adGroups.getAnalytics` | `read` | Get ad group analytics. |
| `adGroups.getAudienceSizing` | `pinterest.api.adGroups.getAudienceSizing` | `read` | Get potential audience size for an ad group with given targeting criteria. |
| `adGroups.getBidFloor` | `pinterest.api.adGroups.getBidFloor` | `read` | List bid floors for your campaign configuration. |
| `adGroups.getDynamicTitlesStatus` | `pinterest.api.adGroups.getDynamicTitlesStatus` | `read` | Get dynamic titles status. |
| `adGroups.getDynamicTitlesUploadUrl` | `pinterest.api.adGroups.getDynamicTitlesUploadUrl` | `read` | Get dynamic titles upload URL. |
| `adGroups.getPublisherBlocklist` | `pinterest.api.adGroups.getPublisherBlocklist` | `read` | Get ad group publisher blocklist. |
| `adGroups.getTargetingAnalytics` | `pinterest.api.adGroups.getTargetingAnalytics` | `read` | Get targeting analytics for ad groups. |
| `adGroups.list` | `pinterest.api.adGroups.list` | `read` | List ad groups based on provided campaign IDs or ad group IDs.(campaign_ids or ad_group_ids). |
| `adGroups.processDynamicTitles` | `pinterest.api.adGroups.processDynamicTitles` | `write` | Process dynamic titles CSV. |
| `adGroups.update` | `pinterest.api.adGroups.update` | `destructive` | Update multiple existing ad groups. |
| `adGroups.updatePublisherBlocklist` | `pinterest.api.adGroups.updatePublisherBlocklist` | `write` | Update ad group publisher blocklist. |
| `ads.create` | `pinterest.api.ads.create` | `destructive` | Create multiple new ads. |
| `ads.createPreview` | `pinterest.api.ads.createPreview` | `read` | Create ad preview with pin or image. |
| `ads.get` | `pinterest.api.ads.get` | `read` | Get a specific ad given the ad ID. |
| `ads.getAnalytics` | `pinterest.api.ads.getAnalytics` | `read` | Get analytics for the specified ads in the specified `ad_account_id`, filtered by the specified options. |
| `ads.getTargetingAnalytics` | `pinterest.api.ads.getTargetingAnalytics` | `read` | Get targeting analytics for ads. |
| `ads.list` | `pinterest.api.ads.list` | `read` | List ads that meet the filters provided: - Listed campaign ids or ad group ids or ad ids - Listed entity statuses If no filter is provided, all ads in the ad account are returned. |
| `ads.update` | `pinterest.api.ads.update` | `destructive` | Update multiple existing ads. |
| `adsCredit.listDiscounts` | `pinterest.api.adsCredit.listDiscounts` | `read` | Get ads credit discounts. |
| `adsCredit.redeem` | `pinterest.api.adsCredit.redeem` | `destructive` | Redeem ads credit on behalf of the ad account id and apply it towards billing. |
| `advancedAuction.getItems` | `pinterest.api.advancedAuction.getItems` | `read` | Get item bid options (POST). |
| `advancedAuction.submitItems` | `pinterest.api.advancedAuction.submitItems` | `destructive` | Operate on item level bid options. |
| `advertiserEvents.create` | `pinterest.api.advertiserEvents.create` | `write` | Create advertiser defined events. |
| `advertiserEvents.deleteMany` | `pinterest.api.advertiserEvents.deleteMany` | `destructive` | Delete advertiser defined events. |
| `advertiserEvents.list` | `pinterest.api.advertiserEvents.list` | `read` | Get advertiser defined events. |
| `advertiserEvents.update` | `pinterest.api.advertiserEvents.update` | `write` | Update advertiser defined events. |
| `assetGroups.create` | `pinterest.api.assetGroups.create` | `write` | Create a new asset group. |
| `assetGroups.deleteMany` | `pinterest.api.assetGroups.deleteMany` | `destructive` | Delete asset groups. |
| `assetGroups.update` | `pinterest.api.assetGroups.update` | `write` | Update asset groups. |
| `audiences.create` | `pinterest.api.audiences.create` | `write` | Create a new audience for the ad account. |
| `audiences.get` | `pinterest.api.audiences.get` | `read` | Get a specific audience given the audience ID. |
| `audiences.list` | `pinterest.api.audiences.list` | `read` | Get list of audiences for the ad account. |
| `audiences.listSharedAccounts` | `pinterest.api.audiences.listSharedAccounts` | `read` | List accounts with access to an audience owned by an ad account. |
| `audiences.shareWithAdAccounts` | `pinterest.api.audiences.shareWithAdAccounts` | `destructive` | Update audience sharing between ad accounts. |
| `audiences.shareWithBusinesses` | `pinterest.api.audiences.shareWithBusinesses` | `destructive` | Update audience sharing from an ad account to businesses. |
| `audiences.update` | `pinterest.api.audiences.update` | `write` | Update an existing audience for the ad account. |
| `autoLocalization.create` | `pinterest.api.autoLocalization.create` | `write` | Create auto-localization config. |
| `autoLocalization.get` | `pinterest.api.autoLocalization.get` | `read` | Get auto-localization config. |
| `autoLocalization.listTranslations` | `pinterest.api.autoLocalization.listTranslations` | `read` | List translations produced for an auto-localization config owned by the "operation user_account". |
| `autoLocalization.reviewTranslations` | `pinterest.api.autoLocalization.reviewTranslations` | `write` | Approve or reject translations for an auto-localization config owned by the "operation user_account". |
| `autoLocalization.update` | `pinterest.api.autoLocalization.update` | `write` | Update auto-localization config. |
| `billing.downloadInvoice` | `pinterest.api.billing.downloadInvoice` | `read` | Get download url for a billing invoice. |
| `billing.listInvoices` | `pinterest.api.billing.listInvoices` | `read` | Get billing invoices. |
| `billing.listProfiles` | `pinterest.api.billing.listProfiles` | `read` | Get billing profiles. |
| `boards.create` | `pinterest.api.boards.create` | `write` | Create a board owned by the "operation user_account". |
| `boards.delete` | `pinterest.api.boards.delete` | `destructive` | Delete a board owned by the "operation user_account". |
| `boards.get` | `pinterest.api.boards.get` | `read` | Get a board owned by the operation user_account - or a group board that has been shared with this account. |
| `boards.list` | `pinterest.api.boards.list` | `read` | List boards in Pinterest. |
| `boards.listPins` | `pinterest.api.boards.listPins` | `read` | Get a list of the Pins on a board owned by the "operation user_account" - or on a group board that has been shared with this account. |
| `boards.search` | `pinterest.api.boards.search` | `read` | Search user's boards. |
| `boards.update` | `pinterest.api.boards.update` | `destructive` | Update a board owned by the "operating user_account". |
| `boardSections.create` | `pinterest.api.boardSections.create` | `write` | Create board section. |
| `boardSections.delete` | `pinterest.api.boardSections.delete` | `destructive` | Delete board section. |
| `boardSections.list` | `pinterest.api.boardSections.list` | `read` | Get a list of all board sections from a board owned by the "operation user_account" - or a group board that has been shared with this account. |
| `boardSections.listPins` | `pinterest.api.boardSections.listPins` | `read` | List Pins on board section. |
| `boardSections.update` | `pinterest.api.boardSections.update` | `write` | Update board section. |
| `bulk.createDownload` | `pinterest.api.bulk.createDownload` | `write` | Get advertiser entities in bulk. |
| `bulk.get` | `pinterest.api.bulk.get` | `read` | Download advertiser entities in bulk. |
| `bulk.upsert` | `pinterest.api.bulk.upsert` | `destructive` | Create/update ad entities in bulk. |
| `businessAssets.list` | `pinterest.api.businessAssets.list` | `read` | List business assets. |
| `businessAssets.listMembers` | `pinterest.api.businessAssets.listMembers` | `read` | Get members with access to asset. |
| `businessAssets.listPartners` | `pinterest.api.businessAssets.listPartners` | `read` | Get partners with access to asset. |
| `businessAudiences.list` | `pinterest.api.businessAudiences.list` | `read` | List received audiences for a business. |
| `businessAudiences.listSharedAccounts` | `pinterest.api.businessAudiences.listSharedAccounts` | `read` | List accounts with access to an audience owned by a business. |
| `businessAudiences.shareWithAdAccounts` | `pinterest.api.businessAudiences.shareWithAdAccounts` | `destructive` | Update audience sharing from a business to ad accounts. |
| `businessAudiences.shareWithBusinesses` | `pinterest.api.businessAudiences.shareWithBusinesses` | `destructive` | Update audience sharing between businesses. |
| `businesses.getAggregatedTimeline` | `pinterest.api.businesses.getAggregatedTimeline` | `read` | Get aggregated timeline business analytics. |
| `businesses.getAnalytics` | `pinterest.api.businesses.getAnalytics` | `read` | Get business analytics. |
| `businesses.listEmployers` | `pinterest.api.businesses.listEmployers` | `read` | List business employers for user. |
| `businesses.updateSystemUser` | `pinterest.api.businesses.updateSystemUser` | `write` | Update a system user information. |
| `businessHierarchy.createBrandAccount` | `pinterest.api.businessHierarchy.createBrandAccount` | `write` | Create a Brand Account. |
| `businessHierarchy.updateBrandAccount` | `pinterest.api.businessHierarchy.updateBrandAccount` | `write` | Update a Brand Account. |
| `businessInvites.assignAssets` | `pinterest.api.businessInvites.assignAssets` | `destructive` | Update invite/request with an asset permission. |
| `businessInvites.cancel` | `pinterest.api.businessInvites.cancel` | `destructive` | Cancel invites/requests. |
| `businessInvites.create` | `pinterest.api.businessInvites.create` | `destructive` | Create invites or requests. |
| `businessInvites.list` | `pinterest.api.businessInvites.list` | `read` | Get invites/requests. |
| `businessInvites.respond` | `pinterest.api.businessInvites.respond` | `destructive` | Accept or decline an invite/request. |
| `businessMembers.deleteAssetAccess` | `pinterest.api.businessMembers.deleteAssetAccess` | `destructive` | Delete member access to asset. |
| `businessMembers.deleteMany` | `pinterest.api.businessMembers.deleteMany` | `destructive` | Terminate business memberships. |
| `businessMembers.list` | `pinterest.api.businessMembers.list` | `read` | Get business members. |
| `businessMembers.listAssets` | `pinterest.api.businessMembers.listAssets` | `read` | Get assets assigned to a member. |
| `businessMembers.update` | `pinterest.api.businessMembers.update` | `destructive` | Update member's business role. |
| `businessMembers.updateAssetAccess` | `pinterest.api.businessMembers.updateAssetAccess` | `destructive` | Assign/Update member asset permissions. |
| `businessPartners.deleteAssetAccess` | `pinterest.api.businessPartners.deleteAssetAccess` | `destructive` | Delete partner access to asset. |
| `businessPartners.deleteMany` | `pinterest.api.businessPartners.deleteMany` | `destructive` | Terminate business partnerships. |
| `businessPartners.list` | `pinterest.api.businessPartners.list` | `read` | Get business partners. |
| `businessPartners.listAssets` | `pinterest.api.businessPartners.listAssets` | `read` | Get assets assigned to a partner or assets assigned by a partner. |
| `businessPartners.requestAssetAccess` | `pinterest.api.businessPartners.requestAssetAccess` | `destructive` | Create a request to access an existing partner's assets. |
| `businessPartners.updateAssetAccess` | `pinterest.api.businessPartners.updateAssetAccess` | `destructive` | Assign/Update partner asset permissions. |
| `campaigns.create` | `pinterest.api.campaigns.create` | `destructive` | Create multiple new campaigns. |
| `campaigns.createAdPreview` | `pinterest.api.campaigns.createAdPreview` | `read` | Create ad preview records for one or more ad groups. |
| `campaigns.deleteAdPreview` | `pinterest.api.campaigns.deleteAdPreview` | `destructive` | Delete ad preview records for one or more ad groups. |
| `campaigns.get` | `pinterest.api.campaigns.get` | `read` | Get a specific campaign given the campaign ID. |
| `campaigns.getAdPreview` | `pinterest.api.campaigns.getAdPreview` | `read` | Fetch ad preview records for one or more ad groups. |
| `campaigns.getAnalytics` | `pinterest.api.campaigns.getAnalytics` | `read` | Get campaign analytics. |
| `campaigns.getDeliveryEstimates` | `pinterest.api.campaigns.getDeliveryEstimates` | `read` | Get campaign delivery estimates. |
| `campaigns.getTargetingAnalytics` | `pinterest.api.campaigns.getTargetingAnalytics` | `read` | Get targeting analytics for campaigns. |
| `campaigns.list` | `pinterest.api.campaigns.list` | `read` | Get a list of the campaigns in the specified `ad_account_id`, filtered by the specified options. |
| `campaigns.update` | `pinterest.api.campaigns.update` | `destructive` | Update multiple ad campaigns based on campaign_ids. |
| `catalogFeeds.create` | `pinterest.api.catalogFeeds.create` | `destructive` | Create a new feed owned by the "operation user_account". |
| `catalogFeeds.delete` | `pinterest.api.catalogFeeds.delete` | `destructive` | Delete a feed owned by the "operation user_account". |
| `catalogFeeds.get` | `pinterest.api.catalogFeeds.get` | `destructive` | Get a single feed owned by the "operation user_account". |
| `catalogFeeds.ingest` | `pinterest.api.catalogFeeds.ingest` | `write` | Ingest items for a given feed owned by the "operation user_account". |
| `catalogFeeds.list` | `pinterest.api.catalogFeeds.list` | `destructive` | Fetch feeds owned by the "operation user_account". |
| `catalogFeeds.listProcessingResults` | `pinterest.api.catalogFeeds.listProcessingResults` | `read` | List feed processing results. |
| `catalogFeeds.update` | `pinterest.api.catalogFeeds.update` | `destructive` | Update a feed owned by the "operation user_account". |
| `catalogItems.getBatch` | `pinterest.api.catalogItems.getBatch` | `read` | Get item batch status. |
| `catalogItems.list` | `pinterest.api.catalogItems.list` | `read` | Get catalogs items (POST). |
| `catalogItems.listIssues` | `pinterest.api.catalogItems.listIssues` | `read` | List item validation issues for a given feed processing result owned by the "operation user_account". |
| `catalogItems.runBatch` | `pinterest.api.catalogItems.runBatch` | `destructive` | Operate on item batch. |
| `catalogReports.create` | `pinterest.api.catalogReports.create` | `write` | Build catalogs report. |
| `catalogReports.get` | `pinterest.api.catalogReports.get` | `read` | This returns a URL to a report given a token returned from [Build catalogs report](/docs/api/v5/#operation/reports/create). |
| `catalogReports.getStats` | `pinterest.api.catalogReports.getStats` | `read` | List aggregated numbers of issues for a catalog owned by the "operation user_account". |
| `catalogs.create` | `pinterest.api.catalogs.create` | `write` | Create a new catalog owned by the "operation user_account". |
| `catalogs.deleteCountryLocaleMapping` | `pinterest.api.catalogs.deleteCountryLocaleMapping` | `destructive` | Delete country/locale mapping. |
| `catalogs.getCountryLocaleMapping` | `pinterest.api.catalogs.getCountryLocaleMapping` | `read` | Get country/locale mapping. |
| `catalogs.list` | `pinterest.api.catalogs.list` | `read` | Fetch catalogs owned by the "operation user_account". |
| `catalogs.listFilterValues` | `pinterest.api.catalogs.listFilterValues` | `read` | List available filter values. |
| `catalogs.replaceCountryLocaleMapping` | `pinterest.api.catalogs.replaceCountryLocaleMapping` | `destructive` | Replace country/locale mapping. |
| `catalogs.update` | `pinterest.api.catalogs.update` | `write` | Update catalog default country and locale. |
| `conversionDeletionRequests.create` | `pinterest.api.conversionDeletionRequests.create` | `destructive` | Create a conversion deletion request. |
| `conversionDeletionRequests.delete` | `pinterest.api.conversionDeletionRequests.delete` | `destructive` | Delete a conversion deletion request. |
| `conversionDeletionRequests.get` | `pinterest.api.conversionDeletionRequests.get` | `read` | Get a single conversion deletion request. |
| `conversionDeletionRequests.list` | `pinterest.api.conversionDeletionRequests.list` | `read` | List conversion deletion requests. |
| `conversions.getEventQualityScore` | `pinterest.api.conversions.getEventQualityScore` | `read` | Get event quality score (EQS). |
| `conversions.sendEvents` | `pinterest.api.conversions.sendEvents` | `destructive` | The Pinterest API offers advertisers a way to send Pinterest their conversion information (including web conversions, in-app conversions, or even offline conversions) based on their `ad_account_id`. |
| `conversionSegments.create` | `pinterest.api.conversionSegments.create` | `write` | Create conversion segment. |
| `conversionSegments.delete` | `pinterest.api.conversionSegments.delete` | `destructive` | Delete conversion segment. |
| `conversionSegments.update` | `pinterest.api.conversionSegments.update` | `write` | Update conversion segment. |
| `conversionTags.create` | `pinterest.api.conversionTags.create` | `write` | Create conversion tag. |
| `conversionTags.get` | `pinterest.api.conversionTags.get` | `read` | Get information about an existing conversion tag. |
| `conversionTags.list` | `pinterest.api.conversionTags.list` | `read` | List conversion tags. |
| `conversionTags.listOcpmEligible` | `pinterest.api.conversionTags.listOcpmEligible` | `read` | Get Ocpm eligible conversion tags. |
| `conversionTags.listPageVisit` | `pinterest.api.conversionTags.listPageVisit` | `read` | Get page visit conversion tags. |
| `customerLists.create` | `pinterest.api.customerLists.create` | `write` | Create customer lists. |
| `customerLists.createUpload` | `pinterest.api.customerLists.createUpload` | `write` | Create customer list upload. |
| `customerLists.get` | `pinterest.api.customerLists.get` | `read` | Gets a specific customer list given the customer list ID. |
| `customerLists.getUpload` | `pinterest.api.customerLists.getUpload` | `read` | Get customer list upload. |
| `customerLists.list` | `pinterest.api.customerLists.list` | `read` | Get a set of customer lists including id and name based on the filters provided. |
| `customerLists.runUpload` | `pinterest.api.customerLists.runUpload` | `destructive` | Run customer list upload. |
| `customerLists.update` | `pinterest.api.customerLists.update` | `destructive` | Update customer list. |
| `customerSegments.create` | `pinterest.api.customerSegments.create` | `write` | Create customer segments. |
| `customerSegments.list` | `pinterest.api.customerSegments.list` | `read` | List customer segments. |
| `customerSegments.update` | `pinterest.api.customerSegments.update` | `write` | Update customer segments. |
| `keywords.create` | `pinterest.api.keywords.create` | `destructive` | Create keywords for the following entity types (advertiser, campaign, ad group, or ad). |
| `keywords.getCountryMetrics` | `pinterest.api.keywords.getCountryMetrics` | `read` | Get country's keyword metrics. |
| `keywords.list` | `pinterest.api.keywords.list` | `read` | Get a list of keywords based on the filters provided. |
| `keywords.update` | `pinterest.api.keywords.update` | `destructive` | Update one or more keywords' bid and archived fields. |
| `labels.apply` | `pinterest.api.labels.apply` | `write` | Apply label to entity. |
| `labels.create` | `pinterest.api.labels.create` | `write` | [Closed beta](/docs/getting-started/using-beta-and-restricted-features/) Apply one or more labels to a campaign. |
| `labels.list` | `pinterest.api.labels.list` | `read` | [Closed beta](/docs/getting-started/using-beta-and-restricted-features/) See a list of labels for assets that your account owns, and filter the list by different criteria. |
| `labels.remove` | `pinterest.api.labels.remove` | `write` | Remove label from entities. |
| `labels.update` | `pinterest.api.labels.update` | `write` | [Closed beta](/docs/getting-started/using-beta-and-restricted-features/) Change the properties of one or more labels. |
| `leadForms.create` | `pinterest.api.leadForms.create` | `write` | **This feature is currently in beta and not available to all apps, if you're interested in joining the beta, please reach out to your Pinterest account manager.** Create lead forms. |
| `leadForms.createTest` | `pinterest.api.leadForms.createTest` | `write` | Create lead form test data. |
| `leadForms.get` | `pinterest.api.leadForms.get` | `read` | **This feature is currently in beta and not available to all apps, if you're interested in joining the beta, please reach out to your Pinterest account manager.** Gets a lead form given it's ID. |
| `leadForms.list` | `pinterest.api.leadForms.list` | `read` | **This feature is currently in beta and not available to all apps, if you're interested in joining the beta, please reach out to your Pinterest account manager.** List lead forms associated with an ad account ID. |
| `leadForms.update` | `pinterest.api.leadForms.update` | `write` | **This feature is currently in beta and not available to all apps, if you're interested in joining the beta, please reach out to your Pinterest account manager.** Update lead forms. |
| `leadsExports.create` | `pinterest.api.leadsExports.create` | `write` | Create a request to export leads collected from a lead ad. |
| `leadsExports.get` | `pinterest.api.leadsExports.get` | `read` | Get the lead export from the lead export create call. |
| `leadSubscriptions.create` | `pinterest.api.leadSubscriptions.create` | `destructive` | Create lead ads subscription. |
| `leadSubscriptions.delete` | `pinterest.api.leadSubscriptions.delete` | `destructive` | Delete lead ads subscription. |
| `leadSubscriptions.get` | `pinterest.api.leadSubscriptions.get` | `destructive` | Get lead ads subscription by ID. |
| `leadSubscriptions.list` | `pinterest.api.leadSubscriptions.list` | `destructive` | Get lead ads subscriptions. |
| `localInventory.query` | `pinterest.api.localInventory.query` | `read` | Get local inventory items (POST). |
| `localInventory.runBatch` | `pinterest.api.localInventory.runBatch` | `destructive` | Operate on local inventory item batch. |
| `localStores.create` | `pinterest.api.localStores.create` | `write` | Create a local store for a catalog owned by the "operation user_account". |
| `localStores.deleteMany` | `pinterest.api.localStores.deleteMany` | `destructive` | Delete multiple local stores for a catalog owned by the "operation user_account". |
| `localStores.list` | `pinterest.api.localStores.list` | `read` | Fetch local stores for a catalog owned by the "operation user_account". |
| `localStores.update` | `pinterest.api.localStores.update` | `write` | Update a local store for a catalog owned by the "operation user_account". |
| `media.get` | `pinterest.api.media.get` | `read` | Get media upload details. |
| `media.list` | `pinterest.api.media.list` | `read` | List media uploads filtered by given parameters. |
| `media.registerUpload` | `pinterest.api.media.registerUpload` | `write` | Register media upload. |
| `mediaLibrary.create` | `pinterest.api.mediaLibrary.create` | `write` | Create one or more media library assets for a business. |
| `mediaLibrary.deleteMany` | `pinterest.api.mediaLibrary.deleteMany` | `destructive` | Delete one or more media library assets for a business. |
| `mediaLibrary.get` | `pinterest.api.mediaLibrary.get` | `read` | Get a single media library asset for a business. |
| `mediaLibrary.list` | `pinterest.api.mediaLibrary.list` | `read` | Get media library assets for a business. |
| `mediaLibrary.update` | `pinterest.api.mediaLibrary.update` | `write` | Edit one or more media library assets for a business. |
| `merchants.getStatus` | `pinterest.api.merchants.getStatus` | `read` | Get the approval status of a merchant, including any pending reasons. |
| `orderLines.get` | `pinterest.api.orderLines.get` | `read` | Get a specific existing order line associated with an ad account. |
| `orderLines.list` | `pinterest.api.orderLines.list` | `read` | List existing order lines associated with an ad account. |
| `overlayRules.create` | `pinterest.api.overlayRules.create` | `write` | Create overlay assignment rule. |
| `overlayRules.delete` | `pinterest.api.overlayRules.delete` | `destructive` | Delete overlay assignment rule. |
| `overlayRules.get` | `pinterest.api.overlayRules.get` | `read` | Get overlay assignment rule. |
| `overlayRules.list` | `pinterest.api.overlayRules.list` | `read` | Get overlay assignment rules. |
| `overlayRules.update` | `pinterest.api.overlayRules.update` | `write` | Update overlay assignment rule. |
| `overlays.create` | `pinterest.api.overlays.create` | `write` | Create a new overlay. |
| `overlays.delete` | `pinterest.api.overlays.delete` | `destructive` | Delete an overlay by ID. |
| `overlays.get` | `pinterest.api.overlays.get` | `read` | Get an overlay by ID. |
| `overlays.list` | `pinterest.api.overlays.list` | `read` | Get a list of overlays. |
| `overlays.update` | `pinterest.api.overlays.update` | `write` | Update an overlay by ID. |
| `pins.addProductTags` | `pinterest.api.pins.addProductTags` | `write` | Add product tags to pin. |
| `pins.create` | `pinterest.api.pins.create` | `destructive` | Create a Pin on a board or board section owned by the "operation user_account". |
| `pins.delete` | `pinterest.api.pins.delete` | `destructive` | Delete a Pins owned by the "operation user_account" - or on a group board that has been shared with this account. |
| `pins.deleteProductTags` | `pinterest.api.pins.deleteProductTags` | `destructive` | Delete product tags from pin. |
| `pins.get` | `pinterest.api.pins.get` | `read` | Get a Pin owned by the "operation user_account" - or on a group board that has been shared with this account. |
| `pins.getAnalytics` | `pinterest.api.pins.getAnalytics` | `read` | Get analytics for a Pin owned by the "operation user_account" - or on a group board that has been shared with this account. |
| `pins.getManyAnalytics` | `pinterest.api.pins.getManyAnalytics` | `read` | Get multiple Pin analytics. |
| `pins.list` | `pinterest.api.pins.list` | `read` | Get a list of the Pins owned by the "operation user_account". |
| `pins.listProductTags` | `pinterest.api.pins.listProductTags` | `read` | Get product tags for pin. |
| `pins.save` | `pinterest.api.pins.save` | `destructive` | Save a Pin on a board or board section owned by the "operation user_account". |
| `pins.search` | `pinterest.api.pins.search` | `read` | Search for pins for the "operation user_account". |
| `pins.searchPartner` | `pinterest.api.pins.searchPartner` | `read` | Search pins by a given search term. |
| `pins.update` | `pinterest.api.pins.update` | `destructive` | Update a pin owned by the "operating user_account". |
| `productGroupPromotions.create` | `pinterest.api.productGroupPromotions.create` | `destructive` | Create product group promotions. |
| `productGroupPromotions.get` | `pinterest.api.productGroupPromotions.get` | `read` | Get a product group promotion by id. |
| `productGroupPromotions.list` | `pinterest.api.productGroupPromotions.list` | `read` | Get product group promotions. |
| `productGroupPromotions.update` | `pinterest.api.productGroupPromotions.update` | `destructive` | Update product group promotions. |
| `productGroups.create` | `pinterest.api.productGroups.create` | `write` | Create product group. |
| `productGroups.createMany` | `pinterest.api.productGroups.createMany` | `write` | Create product groups. |
| `productGroups.delete` | `pinterest.api.productGroups.delete` | `destructive` | Delete product group. |
| `productGroups.deleteMany` | `pinterest.api.productGroups.deleteMany` | `destructive` | Delete product groups. |
| `productGroups.get` | `pinterest.api.productGroups.get` | `read` | Get a single product group for a given Catalogs Product Group Id owned by the "operation user_account". |
| `productGroups.getProductCounts` | `pinterest.api.productGroups.getProductCounts` | `read` | Get a product counts for a given Catalogs Product Group owned by the "operation user_account". |
| `productGroups.list` | `pinterest.api.productGroups.list` | `read` | Get a list of product groups for a given Catalogs Feed Id owned by the "operation user_account". |
| `productGroups.listProducts` | `pinterest.api.productGroups.listProducts` | `read` | List products by product group. |
| `productGroups.listProductsByFilter` | `pinterest.api.productGroups.listProductsByFilter` | `read` | List products by filter. |
| `productGroups.update` | `pinterest.api.productGroups.update` | `write` | Update single product group. |
| `promotions.create` | `pinterest.api.promotions.create` | `destructive` | Create multiple new promotions. |
| `promotions.delete` | `pinterest.api.promotions.delete` | `destructive` | Delete promotion by id. |
| `promotions.get` | `pinterest.api.promotions.get` | `read` | Get a promotion by its Pinterest-specific id. |
| `promotions.list` | `pinterest.api.promotions.list` | `read` | Gets all promotions associated with an ad account ID that can be applied to an ad group. |
| `promotions.listAppliedEntities` | `pinterest.api.promotions.listAppliedEntities` | `read` | List of ad groups using promotions IDs. |
| `promotions.update` | `pinterest.api.promotions.update` | `destructive` | Update multiple promotions. |
| `reports.create` | `pinterest.api.reports.create` | `write` | Create async request for an account analytics report. |
| `reports.createBrandCategorySku` | `pinterest.api.reports.createBrandCategorySku` | `write` | Create a request for a brand, category, SKU report. |
| `reports.createMmm` | `pinterest.api.reports.createMmm` | `write` | Create a request for a Marketing Mix Modeling (MMM) report. |
| `reports.get` | `pinterest.api.reports.get` | `read` | Get the account analytics report created by the async call. |
| `reports.getBrandCategorySku` | `pinterest.api.reports.getBrandCategorySku` | `read` | Get advertiser brand, category, SKU report. |
| `reports.getMmm` | `pinterest.api.reports.getMmm` | `read` | Get advertiser Marketing Mix Modeling (MMM) report. |
| `reportTemplates.createReport` | `pinterest.api.reportTemplates.createReport` | `write` | Create async request for an analytics report using a template. |
| `reportTemplates.list` | `pinterest.api.reportTemplates.list` | `read` | Gets all Templates associated with an ad account ID. |
| `resources.getInterest` | `pinterest.api.resources.getInterest` | `read` | Get interest details. |
| `resources.getMetricsReadyState` | `pinterest.api.resources.getMetricsReadyState` | `read` | Get metrics ready state. |
| `resources.listAdAccountCountries` | `pinterest.api.resources.listAdAccountCountries` | `read` | Get ad accounts countries. |
| `resources.listDeliveryMetrics` | `pinterest.api.resources.listDeliveryMetrics` | `read` | Get available metrics' definitions. |
| `resources.listLeadFormQuestions` | `pinterest.api.resources.listLeadFormQuestions` | `read` | Get lead form questions. |
| `resources.listTargetingOptions` | `pinterest.api.resources.listTargetingOptions` | `read` | Get targeting options. |
| `schedules.create` | `pinterest.api.schedules.create` | `destructive` | Batch create schedules. |
| `schedules.list` | `pinterest.api.schedules.list` | `read` | Get schedules for a specific advertiser. |
| `schedules.update` | `pinterest.api.schedules.update` | `destructive` | Update one or more schedules. |
| `ssio.createInsertionOrder` | `pinterest.api.ssio.createInsertionOrder` | `destructive` | Create insertion order through SSIO. |
| `ssio.getAccount` | `pinterest.api.ssio.getAccount` | `read` | Get Salesforce account details including bill-to information. |
| `ssio.getInsertionOrderStatus` | `pinterest.api.ssio.getInsertionOrderStatus` | `read` | Get insertion order status by pin order id. |
| `ssio.listInsertionOrderStatuses` | `pinterest.api.ssio.listInsertionOrderStatuses` | `read` | Get insertion order status by ad account id. |
| `ssio.listOrderLines` | `pinterest.api.ssio.listOrderLines` | `read` | Get Salesforce order lines by ad account id. |
| `ssio.updateInsertionOrder` | `pinterest.api.ssio.updateInsertionOrder` | `destructive` | Edit insertion order through SSIO. |
| `supplementalFeeds.create` | `pinterest.api.supplementalFeeds.create` | `write` | Create supplemental feed. |
| `supplementalFeeds.delete` | `pinterest.api.supplementalFeeds.delete` | `destructive` | Delete supplemental feed. |
| `supplementalFeeds.get` | `pinterest.api.supplementalFeeds.get` | `read` | Get supplemental feed. |
| `supplementalFeeds.getItemsBatch` | `pinterest.api.supplementalFeeds.getItemsBatch` | `read` | Get supplemental items batch status. |
| `supplementalFeeds.list` | `pinterest.api.supplementalFeeds.list` | `read` | List supplemental feeds. |
| `supplementalFeeds.update` | `pinterest.api.supplementalFeeds.update` | `write` | Update supplemental feed. |
| `targetingTemplates.create` | `pinterest.api.targetingTemplates.create` | `write` | Create targeting templates. |
| `targetingTemplates.list` | `pinterest.api.targetingTemplates.list` | `read` | List targeting templates. |
| `targetingTemplates.update` | `pinterest.api.targetingTemplates.update` | `write` | Update targeting templates. |
| `terms.listRelated` | `pinterest.api.terms.listRelated` | `read` | Get a list of terms logically related to each input term. |
| `terms.listSuggested` | `pinterest.api.terms.listSuggested` | `read` | List suggested terms. |
| `trends.listEditorialArticles` | `pinterest.api.trends.listEditorialArticles` | `read` | Returns editorial articles for a given region. |
| `trends.listFeaturedTopics` | `pinterest.api.trends.listFeaturedTopics` | `read` | Enables advertisers to pull top five trending topics by interest and market, at full parity with the Pinterest Trends UI. |
| `trends.listKeywords` | `pinterest.api.trends.listKeywords` | `read` | List trending keywords. |
| `trends.listProductCategoryDetails` | `pinterest.api.trends.listProductCategoryDetails` | `read` | Get product category details. |
| `trends.listTrendingProductCategories` | `pinterest.api.trends.listTrendingProductCategories` | `read` | Get a list of growing Shopping Product Categories. |
| `userAccount.follow` | `pinterest.api.userAccount.follow` | `destructive` | Use this request, as a signed-in user, to follow another user. |
| `userAccount.get` | `pinterest.api.userAccount.get` | `read` | Get account information for the "operation user_account" - By default, the "operation user_account" is the token user_account. |
| `userAccount.getAnalytics` | `pinterest.api.userAccount.getAnalytics` | `read` | Get user account analytics. |
| `userAccount.getTopPins` | `pinterest.api.userAccount.getTopPins` | `read` | Get user account top pins analytics. |
| `userAccount.getTopVideoPins` | `pinterest.api.userAccount.getTopVideoPins` | `read` | Get user account top video pins analytics. |
| `userAccount.getWebsiteVerificationCode` | `pinterest.api.userAccount.getWebsiteVerificationCode` | `read` | Get user verification code for website claiming. |
| `userAccount.listBusinesses` | `pinterest.api.userAccount.listBusinesses` | `read` | List linked businesses. |
| `userAccount.listFollowedBoards` | `pinterest.api.userAccount.listFollowedBoards` | `read` | List following boards. |
| `userAccount.listFollowers` | `pinterest.api.userAccount.listFollowers` | `read` | Get a list of your followers. |
| `userAccount.listFollowing` | `pinterest.api.userAccount.listFollowing` | `read` | Get a list of who a certain user follows. |
| `userAccount.listWebsites` | `pinterest.api.userAccount.listWebsites` | `read` | Get user websites, claimed or not. |
| `userAccount.unverifyWebsite` | `pinterest.api.userAccount.unverifyWebsite` | `destructive` | Unverify a website verified by the signed-in user. |
| `userAccount.verifyWebsite` | `pinterest.api.userAccount.verifyWebsite` | `write` | Verify a website as a signed-in user. |
| `users.listFollowedInterests` | `pinterest.api.users.listFollowedInterests` | `read` | List following interests. |

## Auth

Auth: API key, OAuth 2.0 (default OAuth 2.0). Set `authType` on the plugin factory to pick one.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/pinterest

## License

Apache-2.0
