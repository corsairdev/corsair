# @corsair-dev/redditads

Manage Reddit Ads accounts, campaigns, ad groups, ads, audiences, product catalogs, creatives and reports through the Reddit Ads API v3 (103 operations).

## Install

```bash
pnpm add @corsair-dev/redditads
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `adAccounts.get` | `redditads.api.adAccounts.get` | `read` | Retrieve ad account by ID. |
| `adAccounts.listByBusiness` | `redditads.api.adAccounts.listByBusiness` | `read` | Retrieve the ad accounts in a business. Note: Ad accounts [shared with the business](https://business.reddithelp.com/s/article/partner-sharing) won't be returned. |
| `adAccounts.listHistory` | `redditads.api.adAccounts.listHistory` | `read` | Retrieve the changelog for an ad account. Tip: Send an empty JSON object (`{}`) to return all changes made to the ad account. |
| `adAccounts.query` | `redditads.api.adAccounts.query` | `read` | Find ad accounts in a business. |
| `adAccounts.update` | `redditads.api.adAccounts.update` | `destructive` | Update an ad account. Changes the account's spend cap type, attribution windows and excluded communities, so the call needs approval. |
| `adGroups.create` | `redditads.api.adGroups.create` | `destructive` | Create an ad group. For an `AUTOMATED` Reddit Max ad group, follow the [Max campaign setup guide](https://ads-api.reddit.com/docs/v3/guides/programs/campaign/max-campaign-setup). Important: Starting July 13th, 2026, `conversion_pixel_id` is required for all ad groups. Retrieve your Pixel with `pixels.listByAdAccount`. Optimization goal options: `optimization_goal` is required for [conversion](https://business.reddithelp.com/s/article/About-Reddit-Ads-conversion-tracking), [video views](https://business.reddithelp.com/s/article/video-goals), [catalog sales](https://business.reddithelp.com/s/article/catalogs), and [app install](https://business.reddithelp.com/s/article/app-install-ads) campaign objectives. When `shopping_type` is `DYNAMIC`, see the `targeting` field description for which fields are applied. An ad group created with `configured_status: ACTIVE` can start delivering and spending, so the call needs approval. Amounts (`goal_value`, `bid_value`) are microcurrency: 1,000,000 = 1.00 in the account's currency. With `goal_type: DAILY_SPEND` and no `end_time`, it spends up to `goal_value` a day until paused; a lifetime limit is the parent campaign's `spend_cap` (campaigns.update), which ad groups don't take. |
| `adGroups.get` | `redditads.api.adGroups.get` | `read` | Retrieve an ad group. |
| `adGroups.list` | `redditads.api.adGroups.list` | `read` | Retrieve ad groups by ad account. |
| `adGroups.update` | `redditads.api.adGroups.update` | `destructive` | Update an ad group. When `shopping_type` is `DYNAMIC`, see the `targeting` field description for which fields are applied. Changing `configured_status`, the bid or the budget changes what the account spends, so the call needs approval. Amounts (`goal_value`, `bid_value`) are microcurrency: 1,000,000 = 1.00 in the account's currency. With `goal_type: DAILY_SPEND` and no `end_time`, it spends up to `goal_value` a day until paused; a lifetime limit is the parent campaign's `spend_cap` (campaigns.update), which ad groups don't take. `configured_status: DELETED` deletes the object. |
| `ads.create` | `redditads.api.ads.create` | `destructive` | Create an ad. For a Reddit Max campaign, create a `DYNAMIC_CREATIVE_AD_TEMPLATE` ad as described in the [Max campaign setup guide](https://ads-api.reddit.com/docs/v3/guides/programs/campaign/max-campaign-setup). For catalog sales ads using `shopping_creative`, see `click_url` for how it is handled. An ad created with `configured_status: ACTIVE` goes to review and then delivers, spending its ad group's budget, so the call needs approval. |
| `ads.get` | `redditads.api.ads.get` | `read` | Retrieve an ad. |
| `ads.list` | `redditads.api.ads.list` | `read` | Retrieve ads by ad account. Filters combine with logical AND across different query parameters. For multi-value filters, comma-separated values within the same query parameter use logical OR. For example, `?configured_status=ACTIVE,PAUSED&effective_status=PENDING_APPROVAL` returns ads whose configured status is `ACTIVE` or `PAUSED` and whose effective status is `PENDING_APPROVAL`. Tip: Only 1 ad will appear for each Max campaign. Learn about [Max campaigns](https://business.reddithelp.com/s/article/max-campaigns). |
| `ads.update` | `redditads.api.ads.update` | `destructive` | Update an ad. For catalog sales ads using `shopping_creative`, see `click_url` for how it is handled. Changing `configured_status` starts or stops delivery, so the call needs approval. `configured_status: DELETED` deletes the object. |
| `apps.getLastFiredAt` | `redditads.api.apps.getLastFiredAt` | `read` | Retrieve the last time [App Install events](https://business.reddithelp.com/s/article/app-install-ads#supported-events) fired for a specific app ID. |
| `apps.getSkanAvailability` | `redditads.api.apps.getSkanAvailability` | `read` | Retrieve the SKAdNetwork (SKAD) IDs availability quota for an app. Learn more about [SKAD IDs](https://business.reddithelp.com/s/article/skadnetwork). iOS App Install active limits: 10 campaigns per app ID (shared across all ad accounts); 5 ad groups per campaign; 10 ads per ad group. |
| `apps.list` | `redditads.api.apps.list` | `read` | Retrieve mobile app identifiers previously used in [app install](https://business.reddithelp.com/s/article/app-install-ads) campaigns. Each returned item includes only the `id` field (App Store or Google Play identifier). Things to know: The set reflects apps already used in past campaign activity, not every app you may target in the future. `page_token` and `page_size` are accepted for consistency with other list endpoints; pagination is not applied yet, so `pagination.next_url` and `pagination.previous_url` are always null. |
| `businesses.get` | `redditads.api.businesses.get` | `read` | Retrieve business by ID. |
| `businesses.listMine` | `redditads.api.businesses.listMine` | `read` | Retrieve all businesses associated with the authenticated user. Apply filters to narrow results by the user's access. |
| `businesses.update` | `redditads.api.businesses.update` | `write` | Update business by ID. |
| `campaigns.create` | `redditads.api.campaigns.create` | `destructive` | Create a campaign. To create an `AUTOMATED` Reddit Max campaign, follow the [Max campaign setup guide](https://ads-api.reddit.com/docs/v3/guides/programs/campaign/max-campaign-setup). Important: Starting July 13th, 2026, `conversion_pixel_id` is required for all campaign budget optimization campaigns. Retrieve your Pixel with `pixels.listByAdAccount`. A campaign created with `configured_status: ACTIVE` starts delivering and spending once its ad groups and ads are active, so the call needs approval. Amounts (`goal_value`, `bid_value`, `spend_cap`) are microcurrency: 1,000,000 = 1.00 in the account's currency. With `goal_type: DAILY_SPEND` and no `end_time` or `spend_cap`, it spends up to `goal_value` a day until paused; `spend_cap` bounds the lifetime spend. |
| `campaigns.get` | `redditads.api.campaigns.get` | `read` | Retrieve a campaign. |
| `campaigns.list` | `redditads.api.campaigns.list` | `read` | Retrieve campaigns by ad account. |
| `campaigns.update` | `redditads.api.campaigns.update` | `destructive` | Update a campaign. Changing `configured_status`, the budget, bids or the spend cap changes what the account spends, so the call needs approval. Amounts (`goal_value`, `bid_value`, `spend_cap`) are microcurrency: 1,000,000 = 1.00 in the account's currency. With `goal_type: DAILY_SPEND` and no `end_time` or `spend_cap`, it spends up to `goal_value` a day until paused; `spend_cap` bounds the lifetime spend. `configured_status: DELETED` deletes the object. |
| `catalogImports.getReport` | `redditads.api.catalogImports.getReport` | `read` | Fetches a catalog import's report: the plugin reads the report link Reddit returns (it expires at `expires_at`) and returns the report file itself in `report`, with details on each product's processing status and issues. The link is not returned. When Reddit skipped the import because the feed contents did not change (HTTP 204), the answer is `{ noData: true, reason }`. |
| `catalogImports.list` | `redditads.api.catalogImports.list` | `read` | Retrieve all imports for a catalog. |
| `catalogImports.listIssues` | `redditads.api.catalogImports.listIssues` | `read` | Retrieve a list of the catalog's import issues. See [troubleshooting](https://business.reddithelp.com/s/article/troubleshoot-catalogs) and [catalog requirements](https://business.reddithelp.com/s/article/catalog-requirements) for more details. |
| `creativeAssets.delete` | `redditads.api.creativeAssets.delete` | `destructive` | Delete a creative asset from the asset library. |
| `creativeAssets.get` | `redditads.api.creativeAssets.get` | `read` | Fetch metadata for your creative asset. Learn about the [asset library](https://business.reddithelp.com/s/article/asset-library). |
| `creativeAssets.list` | `redditads.api.creativeAssets.list` | `read` | Retrieve all creative assets associated with your profile. Learn how to use the [asset library](https://business.reddithelp.com/s/article/asset-library). |
| `creativeAssets.update` | `redditads.api.creativeAssets.update` | `write` | Update the creative asset's name in the asset library. |
| `creativeAssetUploads.create` | `redditads.api.creativeAssetUploads.create` | `write` | Start processing 1 or more creative assets for storage in the asset library. The response provides an upload ID for each accepted asset. Use `creativeAssetUploads.list` to monitor multiple uploads, or `creativeAssetUploads.get` to monitor 1 upload and retrieve the completed asset. |
| `creativeAssetUploads.get` | `redditads.api.creativeAssetUploads.get` | `read` | Retrieve the processing status of 1 creative asset upload. The response includes the resulting asset after processing completes. Use `creativeAssetUploads.list` to monitor multiple uploads. Returns `404 Not Found` when the upload ID is unavailable, deleted, or not pollable. |
| `creativeAssetUploads.list` | `redditads.api.creativeAssetUploads.list` | `read` | Poll the processing status of one or more creative asset uploads. Nonexistent or deleted upload IDs are omitted from the response. |
| `customAudiences.create` | `redditads.api.customAudiences.create` | `write` | Create a custom audience. Learn more about [managing custom audiences](https://ads-api.reddit.com/docs/v3/manage-customer-lists). |
| `customAudiences.delete` | `redditads.api.customAudiences.delete` | `destructive` | Delete a custom audience. |
| `customAudiences.get` | `redditads.api.customAudiences.get` | `read` | Retrieve a custom audience. |
| `customAudiences.list` | `redditads.api.customAudiences.list` | `read` | Retrieve custom audiences associated with an ad account. |
| `customAudiences.updateUsers` | `redditads.api.customAudiences.updateUsers` | `destructive` | Update users in a custom audience. Limited to 2,500 `user_data` entries per request. Learn more about [managing custom audiences](https://ads-api.reddit.com/docs/v3/manage-customer-lists). Uploads hashed people data (emails, mobile ad ids) to the audience, so the call needs approval. |
| `dataDeletionJobs.create` | `redditads.api.dataDeletionJobs.create` | `destructive` | Create an asynchronous job to delete ads-related data for supported user identifiers. Prefer pre-hashed identifiers when supported. Learn more about [deleting user data ](https://ads-api.reddit.com/docs/v3/guides/programs/data-deletion/delete-user-data). Reddit deletes the data the job names and it can't be restored. |
| `dataDeletionJobs.createForPixel` | `redditads.api.dataDeletionJobs.createForPixel` | `destructive` | Create an asynchronous data deletion job for a Pixel. Requires [business admin](https://business.reddithelp.com/s/article/Add-users-to-a-Reddit-Ads-account#business-role) access to the Pixel’s owning business. Prefer pre-hashed identifiers when supported. Learn more about [deleting user data ](https://ads-api.reddit.com/docs/v3/guides/programs/data-deletion/delete-user-data). Reddit deletes the data the job names and it can't be restored. |
| `dataDeletionJobs.get` | `redditads.api.dataDeletionJobs.get` | `read` | Retrieve the current status of a data deletion job. Deletions are processed daily, so poll once per day until the job reaches `COMPLETED` or `FAILED`. View the [polling guidance](https://ads-api.reddit.com/docs/v3/guides/programs/data-deletion/delete-user-data#best-practices). |
| `forecasts.estimateAudience` | `redditads.api.forecasts.estimateAudience` | `read` | Estimate audience size and weekly delivery outcomes for the provided campaign and ad group configurations. Outcomes that don't apply with the selected objective and optimization goal are omitted. Target audience size estimates always use a fixed 30-day period, regardless of `start_time` and `end_time`. Delivery estimates cover a fixed 7-day period. For lifetime budgets, the ad group schedule determines the daily budget. The schedule also determines the seasonality adjustment. Learn about [audience estimates](https://business.reddithelp.com/s/article/Overview-Reddit-Ads-Audience-and-Targeting#audience-estimates). Only calculates; nothing is created. |
| `forecasts.getChannelReach` | `redditads.api.forecasts.getChannelReach` | `read` | Retrieve a 10-point reach curve at different impression levels based on targeting. |
| `forecasts.plan` | `redditads.api.forecasts.plan` | `read` | Retrieve audience and delivery forecasts for a campaign plan configuration. Learn more about [planning campaigns](https://ads-api.reddit.com/docs/v3/guides/programs/forecasts/forecast-campaign-delivery). Only calculates; nothing is created. |
| `forecasts.suggestBid` | `redditads.api.forecasts.suggestBid` | `read` | Retrieve bid suggestions based on recent auction outcomes for a given set of targeting, budget, and bidding parameters. Use the suggested range to choose a competitive bid. Only calculates; nothing is created. |
| `fundingInstruments.list` | `redditads.api.fundingInstruments.list` | `read` | Retrieve funding instruments used by an ad account. |
| `fundingInstruments.listAllocations` | `redditads.api.fundingInstruments.listAllocations` | `read` | Retrieve funding instrument allocations. |
| `fundingInstruments.queryByBusiness` | `redditads.api.fundingInstruments.queryByBusiness` | `read` | Find funding instruments in a business. |
| `industries.list` | `redditads.api.industries.list` | `read` | List supported industries. |
| `me.get` | `redditads.api.me.get` | `read` | Retrieve the authenticated actor. |
| `pixels.getLastFiredAt` | `redditads.api.pixels.getLastFiredAt` | `read` | Retrieve the last time a Pixel was fired for conversion events ([ISO 8601](https://www.iso.org/iso-8601-date-and-time-format.html)). |
| `pixels.listByAdAccount` | `redditads.api.pixels.listByAdAccount` | `read` | Retrieve Pixels associated with an ad account. Important: Starting July 13th, 2026, a Pixel is required for all ad groups and CBO campaigns. If no Pixels are currently associated with your ad account, set up your Pixel in the [Events Manager](https://ads.reddit.com/events-manager). |
| `pixels.listByBusiness` | `redditads.api.pixels.listByBusiness` | `read` | Retrieve Pixels associated with a business. |
| `pixels.sendConversionEvents` | `redditads.api.pixels.sendConversionEvents` | `destructive` | Post conversion events from a specific [action source](https://business.reddithelp.com/s/article/Conversions-API#measure-impact-across-channels). [Event deduplication](https://business.reddithelp.com/s/article/event-deduplication) applies only for events in the same channel. Learn more about [setting up CAPI events](https://ads-api.reddit.com/docs/v3/capi-direct-integration). Important: The values for several fields—such as `tracking_type`—are different in CAPI v3. Learn how to [migrate from v2](https://ads-api.reddit.com/docs/v3/capi-migration). Sends conversion events about people (hashed emails, IP addresses, click ids) to Reddit, so the call needs approval. |
| `posterJobs.create` | `redditads.api.posterJobs.create` | `write` | Start an asynchronous poster generation job from an externally hosted video URL. Poll `posterJobs.get` for the status and results. Note: Create is not idempotent—retries after ambiguous client timeouts may create additional jobs. |
| `posterJobs.get` | `redditads.api.posterJobs.get` | `read` | Retrieve the status and results of a poster generation job made with `posterJobs.create`. Poll while `status` is `PROCESSING`. Poster outputs are available when `status` is `SUCCESS`; failures are reported as `FAILED`. |
| `posts.listCreativeAssets` | `redditads.api.posts.listCreativeAssets` | `read` | List creative assets associated with a post. Use the returned asset IDs for asset-level reporting. Results can include repeated asset relationships. |
| `productCatalogs.create` | `redditads.api.productCatalogs.create` | `write` | Create a new product catalog. Finish setup by `products.upsertMany` or `productFeeds.create`. |
| `productCatalogs.delete` | `redditads.api.productCatalogs.delete` | `destructive` | Delete a catalog. Important: This action can't be undone. |
| `productCatalogs.get` | `redditads.api.productCatalogs.get` | `read` | Retrieve a catalog. |
| `productCatalogs.list` | `redditads.api.productCatalogs.list` | `read` | Retrieve details for all catalogs for your business. |
| `productCatalogs.update` | `redditads.api.productCatalogs.update` | `write` | Change a catalog's name or attached Pixel ID. |
| `productFeeds.create` | `redditads.api.productFeeds.create` | `destructive` | Set up a new feed for a catalog. Each catalog can contain up to 2 feeds, but they must be of different types. Stores the `username` and `password` Reddit uses to fetch the feed URL, so the call needs approval; reads never return the password. |
| `productFeeds.delete` | `redditads.api.productFeeds.delete` | `destructive` | Delete a feed in a catalog. Important: This action can't be undone. |
| `productFeeds.get` | `redditads.api.productFeeds.get` | `read` | Retrieve metadata for a specific feed. The feed `password` is dropped and credentials in `url` (user info, token-like query values) are masked. |
| `productFeeds.list` | `redditads.api.productFeeds.list` | `read` | Retrieve metadata for all feeds in a catalog. Each feed's `password` is dropped and credentials in `url` are masked. |
| `productFeeds.update` | `redditads.api.productFeeds.update` | `destructive` | Change a feed's metadata. Can change the stored `password` Reddit uses to fetch the feed URL, so the call needs approval; reads never return the password. |
| `products.deleteMany` | `redditads.api.products.deleteMany` | `destructive` | Delete multiple products in a catalog. Important: This action can't be undone. Note: If using a schedule feed, update your feed to ensure your catalog is up to date. Deleted products can't be restored; upload them again with products.upsertMany. |
| `products.list` | `redditads.api.products.list` | `read` | Retrieve all products in a catalog. |
| `products.listBySet` | `redditads.api.products.listBySet` | `read` | Retrieve all products in a product set. |
| `products.upsertMany` | `redditads.api.products.upsertMany` | `write` | Create multiple products in a catalog. See Reddit's [catalog requirements](https://business.reddithelp.com/s/article/catalog-requirements). Note: If using a schedule feed, update your feed to ensure your catalog is up to date. |
| `productSets.create` | `redditads.api.productSets.create` | `write` | Create a new product set in a catalog. |
| `productSets.delete` | `redditads.api.productSets.delete` | `destructive` | Delete a product set. Important: This action can't be undone. |
| `productSets.get` | `redditads.api.productSets.get` | `read` | Retrieve metadata for a specific product set. |
| `productSets.list` | `redditads.api.productSets.list` | `read` | Retrieve all product sets in a catalog. |
| `productSets.update` | `redditads.api.productSets.update` | `write` | Change a specific product set's name and filters. |
| `profiles.get` | `redditads.api.profiles.get` | `read` | Retrieve profile by ID. |
| `profiles.listByAdAccount` | `redditads.api.profiles.listByAdAccount` | `read` | Retrieve profiles associated with an ad account. |
| `profiles.listByBusiness` | `redditads.api.profiles.listByBusiness` | `read` | Retrieve profiles associated with a business. |
| `reports.run` | `redditads.api.reports.run` | `read` | Generates a metrics report for up to 3 `breakdowns` (4 with `country` and `region`) from the `fields` you name; it only reads. Metrics are in UTC unless `time_zone_id` is set, and filters can limit entity types or conversion data. Divide `CONVERSION*TOTAL_VALUE` by 100, and the money metrics (`SPEND`, `CPC`, `CPV`, `ECPM`, every `*_ECPA` including the SKAN ones, and `APP_INSTALL*REVENUE`) by 1,000,000 (microcurrency); counts (`*_COUNT`) and conversion rates (`*_CVR`) are not money. Reddit recommends the `ad_id` breakdown. Metrics can take up to 6 hours to settle; delivery data goes back 24 months, reach and frequency to June 2024. Top combinations aren't supported. Reads metrics; nothing changes. |
| `savedAudiences.create` | `redditads.api.savedAudiences.create` | `write` | Create a saved audience in an ad account. |
| `savedAudiences.get` | `redditads.api.savedAudiences.get` | `read` | Retrieve a saved audience. |
| `savedAudiences.list` | `redditads.api.savedAudiences.list` | `read` | List saved audiences. |
| `savedAudiences.update` | `redditads.api.savedAudiences.update` | `write` | Update a saved audience. |
| `structuredPostJobs.create` | `redditads.api.structuredPostJobs.create` | `destructive` | Create a structured post creation job. The post appears on the brand's public Reddit profile, so the call needs approval. |
| `structuredPostJobs.get` | `redditads.api.structuredPostJobs.get` | `read` | Retrieve a structured post creation job. |
| `structuredPosts.get` | `redditads.api.structuredPosts.get` | `read` | Retrieve a structured post. |
| `structuredPosts.list` | `redditads.api.structuredPosts.list` | `read` | Retrieve structured posts by profile. |
| `structuredPosts.update` | `redditads.api.structuredPosts.update` | `write` | Modify `allow_comments` on an existing structured post. `structuredPostJobs.create` to change other parts of the ad, such as the headline or assets. |
| `targeting.listCarriers` | `redditads.api.targeting.listCarriers` | `read` | Retrieve details on [targetable carriers](https://business.reddithelp.com/s/article/Overview-Reddit-Ads-Audience-and-Targeting#device-and-carrier). |
| `targeting.listCommunities` | `redditads.api.targeting.listCommunities` | `read` | Retrieve details on [targetable communities](https://business.reddithelp.com/s/article/reddit-audiences#community-targeting). |
| `targeting.listCommunitySuggestions` | `redditads.api.targeting.listCommunitySuggestions` | `read` | Retrieve suggested communities based on keywords and/or a website. |
| `targeting.listDevices` | `redditads.api.targeting.listDevices` | `read` | Retrieve details on [targetable devices](https://business.reddithelp.com/s/article/Overview-Reddit-Ads-Audience-and-Targeting#device-and-carrier). |
| `targeting.listGeolocations` | `redditads.api.targeting.listGeolocations` | `read` | Retrieve details on [targetable geolocations](https://business.reddithelp.com/s/article/demographics#location-targeting). |
| `targeting.listInterests` | `redditads.api.targeting.listInterests` | `read` | Retrieve details on [targetable interests](https://business.reddithelp.com/s/article/reddit-audiences#interest-targeting). |
| `targeting.listLanguages` | `redditads.api.targeting.listLanguages` | `read` | Retrieve details on [targetable languages](https://business.reddithelp.com/s/article/demographics#language-targeting). |
| `targeting.listThirdPartyAudiences` | `redditads.api.targeting.listThirdPartyAudiences` | `read` | Retrieve details on supported third-party audiences. |
| `targeting.searchCommunities` | `redditads.api.targeting.searchCommunities` | `read` | Find [targetable communities](https://business.reddithelp.com/s/article/reddit-audiences#community-targeting) based on their name or topic. |
| `targeting.suggestKeywords` | `redditads.api.targeting.suggestKeywords` | `read` | Retrieve keyword suggestions seeded from a list of input terms. Each suggestion includes its monthly view count. |
| `targeting.validateGeolocations` | `redditads.api.targeting.validateGeolocations` | `read` | Verify whether certain geolocations are targetable. Invalid geolocations will return an error message. |
| `targeting.validateKeywords` | `redditads.api.targeting.validateKeywords` | `read` | Validate whether certain [keywords are targetable](https://business.reddithelp.com/s/article/reddit-audiences#keyword-targeting). |
| `thirdPartyTrackers.list` | `redditads.api.thirdPartyTrackers.list` | `read` | Retrieve domains recognized for click and impression tracking before creating or updating ads. Note: A listed domain does not guarantee that every tracker URL using it is valid. |
| `timeZones.list` | `redditads.api.timeZones.list` | `read` | List supported time zones. |

## Auth

Auth: OAuth 2.0. Corsair prompts your tenant for credentials on first use.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/redditads

## License

Apache-2.0
