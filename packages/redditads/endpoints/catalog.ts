// One entry per operation in redditads-manifest.json (Reddit Ads's OpenAPI spec). Risk levels
// follow .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { redditAdsSchemaEntry } from './openapi-schema';
import { createRedditAdsOperation as op } from './operations';

export const redditAdsEndpointsNested = {
	adAccounts: {
		get: op('adAccounts.get'),
		listByBusiness: op('adAccounts.listByBusiness'),
		listHistory: op('adAccounts.listHistory'),
		query: op('adAccounts.query'),
		update: op('adAccounts.update'),
	},
	adGroups: {
		create: op('adGroups.create'),
		get: op('adGroups.get'),
		list: op('adGroups.list'),
		update: op('adGroups.update'),
	},
	ads: {
		create: op('ads.create'),
		get: op('ads.get'),
		list: op('ads.list'),
		update: op('ads.update'),
	},
	apps: {
		getLastFiredAt: op('apps.getLastFiredAt'),
		getSkanAvailability: op('apps.getSkanAvailability'),
		list: op('apps.list'),
	},
	businesses: {
		get: op('businesses.get'),
		listMine: op('businesses.listMine'),
		update: op('businesses.update'),
	},
	campaigns: {
		create: op('campaigns.create'),
		get: op('campaigns.get'),
		list: op('campaigns.list'),
		update: op('campaigns.update'),
	},
	catalogImports: {
		getReport: op('catalogImports.getReport'),
		list: op('catalogImports.list'),
		listIssues: op('catalogImports.listIssues'),
	},
	creativeAssetUploads: {
		create: op('creativeAssetUploads.create'),
		get: op('creativeAssetUploads.get'),
		list: op('creativeAssetUploads.list'),
	},
	creativeAssets: {
		delete: op('creativeAssets.delete'),
		get: op('creativeAssets.get'),
		list: op('creativeAssets.list'),
		update: op('creativeAssets.update'),
	},
	customAudiences: {
		create: op('customAudiences.create'),
		delete: op('customAudiences.delete'),
		get: op('customAudiences.get'),
		list: op('customAudiences.list'),
		updateUsers: op('customAudiences.updateUsers'),
	},
	dataDeletionJobs: {
		create: op('dataDeletionJobs.create'),
		createForPixel: op('dataDeletionJobs.createForPixel'),
		get: op('dataDeletionJobs.get'),
	},
	forecasts: {
		estimateAudience: op('forecasts.estimateAudience'),
		getChannelReach: op('forecasts.getChannelReach'),
		plan: op('forecasts.plan'),
		suggestBid: op('forecasts.suggestBid'),
	},
	fundingInstruments: {
		list: op('fundingInstruments.list'),
		listAllocations: op('fundingInstruments.listAllocations'),
		queryByBusiness: op('fundingInstruments.queryByBusiness'),
	},
	industries: {
		list: op('industries.list'),
	},
	me: {
		get: op('me.get'),
	},
	pixels: {
		getLastFiredAt: op('pixels.getLastFiredAt'),
		listByAdAccount: op('pixels.listByAdAccount'),
		listByBusiness: op('pixels.listByBusiness'),
		sendConversionEvents: op('pixels.sendConversionEvents'),
	},
	posterJobs: {
		create: op('posterJobs.create'),
		get: op('posterJobs.get'),
	},
	posts: {
		listCreativeAssets: op('posts.listCreativeAssets'),
	},
	productCatalogs: {
		create: op('productCatalogs.create'),
		delete: op('productCatalogs.delete'),
		get: op('productCatalogs.get'),
		list: op('productCatalogs.list'),
		update: op('productCatalogs.update'),
	},
	productFeeds: {
		create: op('productFeeds.create'),
		delete: op('productFeeds.delete'),
		get: op('productFeeds.get'),
		list: op('productFeeds.list'),
		update: op('productFeeds.update'),
	},
	productSets: {
		create: op('productSets.create'),
		delete: op('productSets.delete'),
		get: op('productSets.get'),
		list: op('productSets.list'),
		update: op('productSets.update'),
	},
	products: {
		deleteMany: op('products.deleteMany'),
		list: op('products.list'),
		listBySet: op('products.listBySet'),
		upsertMany: op('products.upsertMany'),
	},
	profiles: {
		get: op('profiles.get'),
		listByAdAccount: op('profiles.listByAdAccount'),
		listByBusiness: op('profiles.listByBusiness'),
	},
	reports: {
		run: op('reports.run'),
	},
	savedAudiences: {
		create: op('savedAudiences.create'),
		get: op('savedAudiences.get'),
		list: op('savedAudiences.list'),
		update: op('savedAudiences.update'),
	},
	structuredPostJobs: {
		create: op('structuredPostJobs.create'),
		get: op('structuredPostJobs.get'),
	},
	structuredPosts: {
		get: op('structuredPosts.get'),
		list: op('structuredPosts.list'),
		update: op('structuredPosts.update'),
	},
	targeting: {
		listCarriers: op('targeting.listCarriers'),
		listCommunities: op('targeting.listCommunities'),
		listCommunitySuggestions: op('targeting.listCommunitySuggestions'),
		listDevices: op('targeting.listDevices'),
		listGeolocations: op('targeting.listGeolocations'),
		listInterests: op('targeting.listInterests'),
		listLanguages: op('targeting.listLanguages'),
		listThirdPartyAudiences: op('targeting.listThirdPartyAudiences'),
		searchCommunities: op('targeting.searchCommunities'),
		suggestKeywords: op('targeting.suggestKeywords'),
		validateGeolocations: op('targeting.validateGeolocations'),
		validateKeywords: op('targeting.validateKeywords'),
	},
	thirdPartyTrackers: {
		list: op('thirdPartyTrackers.list'),
	},
	timeZones: {
		list: op('timeZones.list'),
	},
} as const;

export const redditAdsEndpointSchemas = {
	'adAccounts.get': redditAdsSchemaEntry('adAccounts.get'),
	'adAccounts.listByBusiness': redditAdsSchemaEntry(
		'adAccounts.listByBusiness',
	),
	'adAccounts.listHistory': redditAdsSchemaEntry('adAccounts.listHistory'),
	'adAccounts.query': redditAdsSchemaEntry('adAccounts.query'),
	'adAccounts.update': redditAdsSchemaEntry('adAccounts.update'),
	'adGroups.create': redditAdsSchemaEntry('adGroups.create'),
	'adGroups.get': redditAdsSchemaEntry('adGroups.get'),
	'adGroups.list': redditAdsSchemaEntry('adGroups.list'),
	'adGroups.update': redditAdsSchemaEntry('adGroups.update'),
	'ads.create': redditAdsSchemaEntry('ads.create'),
	'ads.get': redditAdsSchemaEntry('ads.get'),
	'ads.list': redditAdsSchemaEntry('ads.list'),
	'ads.update': redditAdsSchemaEntry('ads.update'),
	'apps.getLastFiredAt': redditAdsSchemaEntry('apps.getLastFiredAt'),
	'apps.getSkanAvailability': redditAdsSchemaEntry('apps.getSkanAvailability'),
	'apps.list': redditAdsSchemaEntry('apps.list'),
	'businesses.get': redditAdsSchemaEntry('businesses.get'),
	'businesses.listMine': redditAdsSchemaEntry('businesses.listMine'),
	'businesses.update': redditAdsSchemaEntry('businesses.update'),
	'campaigns.create': redditAdsSchemaEntry('campaigns.create'),
	'campaigns.get': redditAdsSchemaEntry('campaigns.get'),
	'campaigns.list': redditAdsSchemaEntry('campaigns.list'),
	'campaigns.update': redditAdsSchemaEntry('campaigns.update'),
	'catalogImports.getReport': redditAdsSchemaEntry('catalogImports.getReport'),
	'catalogImports.list': redditAdsSchemaEntry('catalogImports.list'),
	'catalogImports.listIssues': redditAdsSchemaEntry(
		'catalogImports.listIssues',
	),
	'creativeAssetUploads.create': redditAdsSchemaEntry(
		'creativeAssetUploads.create',
	),
	'creativeAssetUploads.get': redditAdsSchemaEntry('creativeAssetUploads.get'),
	'creativeAssetUploads.list': redditAdsSchemaEntry(
		'creativeAssetUploads.list',
	),
	'creativeAssets.delete': redditAdsSchemaEntry('creativeAssets.delete'),
	'creativeAssets.get': redditAdsSchemaEntry('creativeAssets.get'),
	'creativeAssets.list': redditAdsSchemaEntry('creativeAssets.list'),
	'creativeAssets.update': redditAdsSchemaEntry('creativeAssets.update'),
	'customAudiences.create': redditAdsSchemaEntry('customAudiences.create'),
	'customAudiences.delete': redditAdsSchemaEntry('customAudiences.delete'),
	'customAudiences.get': redditAdsSchemaEntry('customAudiences.get'),
	'customAudiences.list': redditAdsSchemaEntry('customAudiences.list'),
	'customAudiences.updateUsers': redditAdsSchemaEntry(
		'customAudiences.updateUsers',
	),
	'dataDeletionJobs.create': redditAdsSchemaEntry('dataDeletionJobs.create'),
	'dataDeletionJobs.createForPixel': redditAdsSchemaEntry(
		'dataDeletionJobs.createForPixel',
	),
	'dataDeletionJobs.get': redditAdsSchemaEntry('dataDeletionJobs.get'),
	'forecasts.estimateAudience': redditAdsSchemaEntry(
		'forecasts.estimateAudience',
	),
	'forecasts.getChannelReach': redditAdsSchemaEntry(
		'forecasts.getChannelReach',
	),
	'forecasts.plan': redditAdsSchemaEntry('forecasts.plan'),
	'forecasts.suggestBid': redditAdsSchemaEntry('forecasts.suggestBid'),
	'fundingInstruments.list': redditAdsSchemaEntry('fundingInstruments.list'),
	'fundingInstruments.listAllocations': redditAdsSchemaEntry(
		'fundingInstruments.listAllocations',
	),
	'fundingInstruments.queryByBusiness': redditAdsSchemaEntry(
		'fundingInstruments.queryByBusiness',
	),
	'industries.list': redditAdsSchemaEntry('industries.list'),
	'me.get': redditAdsSchemaEntry('me.get'),
	'pixels.getLastFiredAt': redditAdsSchemaEntry('pixels.getLastFiredAt'),
	'pixels.listByAdAccount': redditAdsSchemaEntry('pixels.listByAdAccount'),
	'pixels.listByBusiness': redditAdsSchemaEntry('pixels.listByBusiness'),
	'pixels.sendConversionEvents': redditAdsSchemaEntry(
		'pixels.sendConversionEvents',
	),
	'posterJobs.create': redditAdsSchemaEntry('posterJobs.create'),
	'posterJobs.get': redditAdsSchemaEntry('posterJobs.get'),
	'posts.listCreativeAssets': redditAdsSchemaEntry('posts.listCreativeAssets'),
	'productCatalogs.create': redditAdsSchemaEntry('productCatalogs.create'),
	'productCatalogs.delete': redditAdsSchemaEntry('productCatalogs.delete'),
	'productCatalogs.get': redditAdsSchemaEntry('productCatalogs.get'),
	'productCatalogs.list': redditAdsSchemaEntry('productCatalogs.list'),
	'productCatalogs.update': redditAdsSchemaEntry('productCatalogs.update'),
	'productFeeds.create': redditAdsSchemaEntry('productFeeds.create'),
	'productFeeds.delete': redditAdsSchemaEntry('productFeeds.delete'),
	'productFeeds.get': redditAdsSchemaEntry('productFeeds.get'),
	'productFeeds.list': redditAdsSchemaEntry('productFeeds.list'),
	'productFeeds.update': redditAdsSchemaEntry('productFeeds.update'),
	'productSets.create': redditAdsSchemaEntry('productSets.create'),
	'productSets.delete': redditAdsSchemaEntry('productSets.delete'),
	'productSets.get': redditAdsSchemaEntry('productSets.get'),
	'productSets.list': redditAdsSchemaEntry('productSets.list'),
	'productSets.update': redditAdsSchemaEntry('productSets.update'),
	'products.deleteMany': redditAdsSchemaEntry('products.deleteMany'),
	'products.list': redditAdsSchemaEntry('products.list'),
	'products.listBySet': redditAdsSchemaEntry('products.listBySet'),
	'products.upsertMany': redditAdsSchemaEntry('products.upsertMany'),
	'profiles.get': redditAdsSchemaEntry('profiles.get'),
	'profiles.listByAdAccount': redditAdsSchemaEntry('profiles.listByAdAccount'),
	'profiles.listByBusiness': redditAdsSchemaEntry('profiles.listByBusiness'),
	'reports.run': redditAdsSchemaEntry('reports.run'),
	'savedAudiences.create': redditAdsSchemaEntry('savedAudiences.create'),
	'savedAudiences.get': redditAdsSchemaEntry('savedAudiences.get'),
	'savedAudiences.list': redditAdsSchemaEntry('savedAudiences.list'),
	'savedAudiences.update': redditAdsSchemaEntry('savedAudiences.update'),
	'structuredPostJobs.create': redditAdsSchemaEntry(
		'structuredPostJobs.create',
	),
	'structuredPostJobs.get': redditAdsSchemaEntry('structuredPostJobs.get'),
	'structuredPosts.get': redditAdsSchemaEntry('structuredPosts.get'),
	'structuredPosts.list': redditAdsSchemaEntry('structuredPosts.list'),
	'structuredPosts.update': redditAdsSchemaEntry('structuredPosts.update'),
	'targeting.listCarriers': redditAdsSchemaEntry('targeting.listCarriers'),
	'targeting.listCommunities': redditAdsSchemaEntry(
		'targeting.listCommunities',
	),
	'targeting.listCommunitySuggestions': redditAdsSchemaEntry(
		'targeting.listCommunitySuggestions',
	),
	'targeting.listDevices': redditAdsSchemaEntry('targeting.listDevices'),
	'targeting.listGeolocations': redditAdsSchemaEntry(
		'targeting.listGeolocations',
	),
	'targeting.listInterests': redditAdsSchemaEntry('targeting.listInterests'),
	'targeting.listLanguages': redditAdsSchemaEntry('targeting.listLanguages'),
	'targeting.listThirdPartyAudiences': redditAdsSchemaEntry(
		'targeting.listThirdPartyAudiences',
	),
	'targeting.searchCommunities': redditAdsSchemaEntry(
		'targeting.searchCommunities',
	),
	'targeting.suggestKeywords': redditAdsSchemaEntry(
		'targeting.suggestKeywords',
	),
	'targeting.validateGeolocations': redditAdsSchemaEntry(
		'targeting.validateGeolocations',
	),
	'targeting.validateKeywords': redditAdsSchemaEntry(
		'targeting.validateKeywords',
	),
	'thirdPartyTrackers.list': redditAdsSchemaEntry('thirdPartyTrackers.list'),
	'timeZones.list': redditAdsSchemaEntry('timeZones.list'),
} satisfies RequiredPluginEndpointSchemas<typeof redditAdsEndpointsNested>;

export const redditAdsEndpointMeta = {
	'adAccounts.get': {
		riskLevel: 'read',
		description: 'Retrieve ad account by ID.',
	},
	'adAccounts.listByBusiness': {
		riskLevel: 'read',
		description:
			"Retrieve the ad accounts in a business. Note: Ad accounts [shared with the business](https://business.reddithelp.com/s/article/partner-sharing) won't be returned.",
	},
	'adAccounts.listHistory': {
		riskLevel: 'read',
		description:
			'Retrieve the changelog for an ad account. Tip: Send an empty JSON object (`{}`) to return all changes made to the ad account.',
	},
	'adAccounts.query': {
		riskLevel: 'read',
		description: 'Find ad accounts in a business.',
	},
	'adAccounts.update': {
		riskLevel: 'destructive',
		description:
			"Update an ad account. Changes the account's spend cap type, attribution windows and excluded communities, so the call needs approval.",
	},
	'adGroups.create': {
		riskLevel: 'destructive',
		description:
			"Create an ad group. For an `AUTOMATED` Reddit Max ad group, follow the [Max campaign setup guide](https://ads-api.reddit.com/docs/v3/guides/programs/campaign/max-campaign-setup). Important: Starting July 13th, 2026, `conversion_pixel_id` is required for all ad groups. Retrieve your Pixel with `pixels.listByAdAccount`. Optimization goal options: `optimization_goal` is required for [conversion](https://business.reddithelp.com/s/article/About-Reddit-Ads-conversion-tracking), [video views](https://business.reddithelp.com/s/article/video-goals), [catalog sales](https://business.reddithelp.com/s/article/catalogs), and [app install](https://business.reddithelp.com/s/article/app-install-ads) campaign objectives. When `shopping_type` is `DYNAMIC`, see the `targeting` field description for which fields are applied. An ad group created with `configured_status: ACTIVE` can start delivering and spending, so the call needs approval. Amounts (`goal_value`, `bid_value`) are microcurrency: 1,000,000 = 1.00 in the account's currency. With `goal_type: DAILY_SPEND` and no `end_time`, it spends up to `goal_value` a day until paused; a lifetime limit is the parent campaign's `spend_cap` (campaigns.update), which ad groups don't take.",
	},
	'adGroups.get': {
		riskLevel: 'read',
		description: 'Retrieve an ad group.',
	},
	'adGroups.list': {
		riskLevel: 'read',
		description: 'Retrieve ad groups by ad account.',
	},
	'adGroups.update': {
		riskLevel: 'destructive',
		description:
			"Update an ad group. When `shopping_type` is `DYNAMIC`, see the `targeting` field description for which fields are applied. Changing `configured_status`, the bid or the budget changes what the account spends, so the call needs approval. Amounts (`goal_value`, `bid_value`) are microcurrency: 1,000,000 = 1.00 in the account's currency. With `goal_type: DAILY_SPEND` and no `end_time`, it spends up to `goal_value` a day until paused; a lifetime limit is the parent campaign's `spend_cap` (campaigns.update), which ad groups don't take. `configured_status: DELETED` deletes the object.",
	},
	'ads.create': {
		riskLevel: 'destructive',
		description:
			"Create an ad. For a Reddit Max campaign, create a `DYNAMIC_CREATIVE_AD_TEMPLATE` ad as described in the [Max campaign setup guide](https://ads-api.reddit.com/docs/v3/guides/programs/campaign/max-campaign-setup). For catalog sales ads using `shopping_creative`, see `click_url` for how it is handled. An ad created with `configured_status: ACTIVE` goes to review and then delivers, spending its ad group's budget, so the call needs approval.",
	},
	'ads.get': {
		riskLevel: 'read',
		description: 'Retrieve an ad.',
	},
	'ads.list': {
		riskLevel: 'read',
		description:
			'Retrieve ads by ad account. Filters combine with logical AND across different query parameters. For multi-value filters, comma-separated values within the same query parameter use logical OR. For example, `?configured_status=ACTIVE,PAUSED&effective_status=PENDING_APPROVAL` returns ads whose configured status is `ACTIVE` or `PAUSED` and whose effective status is `PENDING_APPROVAL`. Tip: Only 1 ad will appear for each Max campaign. Learn about [Max campaigns](https://business.reddithelp.com/s/article/max-campaigns).',
	},
	'ads.update': {
		riskLevel: 'destructive',
		description:
			'Update an ad. For catalog sales ads using `shopping_creative`, see `click_url` for how it is handled. Changing `configured_status` starts or stops delivery, so the call needs approval. `configured_status: DELETED` deletes the object.',
	},
	'apps.getLastFiredAt': {
		riskLevel: 'read',
		description:
			'Retrieve the last time [App Install events](https://business.reddithelp.com/s/article/app-install-ads#supported-events) fired for a specific app ID.',
	},
	'apps.getSkanAvailability': {
		riskLevel: 'read',
		description:
			'Retrieve the SKAdNetwork (SKAD) IDs availability quota for an app. Learn more about [SKAD IDs](https://business.reddithelp.com/s/article/skadnetwork). iOS App Install active limits: 10 campaigns per app ID (shared across all ad accounts); 5 ad groups per campaign; 10 ads per ad group.',
	},
	'apps.list': {
		riskLevel: 'read',
		description:
			'Retrieve mobile app identifiers previously used in [app install](https://business.reddithelp.com/s/article/app-install-ads) campaigns. Each returned item includes only the `id` field (App Store or Google Play identifier). Things to know: The set reflects apps already used in past campaign activity, not every app you may target in the future. `page_token` and `page_size` are accepted for consistency with other list endpoints; pagination is not applied yet, so `pagination.next_url` and `pagination.previous_url` are always null.',
	},
	'businesses.get': {
		riskLevel: 'read',
		description: 'Retrieve business by ID.',
	},
	'businesses.listMine': {
		riskLevel: 'read',
		description:
			"Retrieve all businesses associated with the authenticated user. Apply filters to narrow results by the user's access.",
	},
	'businesses.update': {
		riskLevel: 'write',
		description: 'Update business by ID.',
	},
	'campaigns.create': {
		riskLevel: 'destructive',
		description:
			"Create a campaign. To create an `AUTOMATED` Reddit Max campaign, follow the [Max campaign setup guide](https://ads-api.reddit.com/docs/v3/guides/programs/campaign/max-campaign-setup). Important: Starting July 13th, 2026, `conversion_pixel_id` is required for all campaign budget optimization campaigns. Retrieve your Pixel with `pixels.listByAdAccount`. A campaign created with `configured_status: ACTIVE` starts delivering and spending once its ad groups and ads are active, so the call needs approval. Amounts (`goal_value`, `bid_value`, `spend_cap`) are microcurrency: 1,000,000 = 1.00 in the account's currency. With `goal_type: DAILY_SPEND` and no `end_time` or `spend_cap`, it spends up to `goal_value` a day until paused; `spend_cap` bounds the lifetime spend.",
	},
	'campaigns.get': {
		riskLevel: 'read',
		description: 'Retrieve a campaign.',
	},
	'campaigns.list': {
		riskLevel: 'read',
		description: 'Retrieve campaigns by ad account.',
	},
	'campaigns.update': {
		riskLevel: 'destructive',
		description:
			"Update a campaign. Changing `configured_status`, the budget, bids or the spend cap changes what the account spends, so the call needs approval. Amounts (`goal_value`, `bid_value`, `spend_cap`) are microcurrency: 1,000,000 = 1.00 in the account's currency. With `goal_type: DAILY_SPEND` and no `end_time` or `spend_cap`, it spends up to `goal_value` a day until paused; `spend_cap` bounds the lifetime spend. `configured_status: DELETED` deletes the object.",
	},
	'catalogImports.getReport': {
		riskLevel: 'read',
		description:
			"Fetches a catalog import's report: the plugin reads the report link Reddit returns (it expires at `expires_at`) and returns the report file itself in `report`, with details on each product's processing status and issues. The link is not returned. When Reddit skipped the import because the feed contents did not change (HTTP 204), the answer is `{ noData: true, reason }`.",
	},
	'catalogImports.list': {
		riskLevel: 'read',
		description: 'Retrieve all imports for a catalog.',
	},
	'catalogImports.listIssues': {
		riskLevel: 'read',
		description:
			"Retrieve a list of the catalog's import issues. See [troubleshooting](https://business.reddithelp.com/s/article/troubleshoot-catalogs) and [catalog requirements](https://business.reddithelp.com/s/article/catalog-requirements) for more details.",
	},
	'creativeAssetUploads.create': {
		riskLevel: 'write',
		description:
			'Start processing 1 or more creative assets for storage in the asset library. The response provides an upload ID for each accepted asset. Use `creativeAssetUploads.list` to monitor multiple uploads, or `creativeAssetUploads.get` to monitor 1 upload and retrieve the completed asset.',
	},
	'creativeAssetUploads.get': {
		riskLevel: 'read',
		description:
			'Retrieve the processing status of 1 creative asset upload. The response includes the resulting asset after processing completes. Use `creativeAssetUploads.list` to monitor multiple uploads. Returns `404 Not Found` when the upload ID is unavailable, deleted, or not pollable.',
	},
	'creativeAssetUploads.list': {
		riskLevel: 'read',
		description:
			'Poll the processing status of one or more creative asset uploads. Nonexistent or deleted upload IDs are omitted from the response.',
	},
	'creativeAssets.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a creative asset from the asset library.',
	},
	'creativeAssets.get': {
		riskLevel: 'read',
		description:
			'Fetch metadata for your creative asset. Learn about the [asset library](https://business.reddithelp.com/s/article/asset-library).',
	},
	'creativeAssets.list': {
		riskLevel: 'read',
		description:
			'Retrieve all creative assets associated with your profile. Learn how to use the [asset library](https://business.reddithelp.com/s/article/asset-library).',
	},
	'creativeAssets.update': {
		riskLevel: 'write',
		description: "Update the creative asset's name in the asset library.",
	},
	'customAudiences.create': {
		riskLevel: 'write',
		description:
			'Create a custom audience. Learn more about [managing custom audiences](https://ads-api.reddit.com/docs/v3/manage-customer-lists).',
	},
	'customAudiences.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a custom audience.',
	},
	'customAudiences.get': {
		riskLevel: 'read',
		description: 'Retrieve a custom audience.',
	},
	'customAudiences.list': {
		riskLevel: 'read',
		description: 'Retrieve custom audiences associated with an ad account.',
	},
	'customAudiences.updateUsers': {
		riskLevel: 'destructive',
		description:
			'Update users in a custom audience. Limited to 2,500 `user_data` entries per request. Learn more about [managing custom audiences](https://ads-api.reddit.com/docs/v3/manage-customer-lists). Uploads hashed people data (emails, mobile ad ids) to the audience, so the call needs approval.',
	},
	'dataDeletionJobs.create': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Create an asynchronous job to delete ads-related data for supported user identifiers. Prefer pre-hashed identifiers when supported. Learn more about [deleting user data ](https://ads-api.reddit.com/docs/v3/guides/programs/data-deletion/delete-user-data). Reddit deletes the data the job names and it can't be restored.",
	},
	'dataDeletionJobs.createForPixel': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Create an asynchronous data deletion job for a Pixel. Requires [business admin](https://business.reddithelp.com/s/article/Add-users-to-a-Reddit-Ads-account#business-role) access to the Pixel’s owning business. Prefer pre-hashed identifiers when supported. Learn more about [deleting user data ](https://ads-api.reddit.com/docs/v3/guides/programs/data-deletion/delete-user-data). Reddit deletes the data the job names and it can't be restored.",
	},
	'dataDeletionJobs.get': {
		riskLevel: 'read',
		description:
			'Retrieve the current status of a data deletion job. Deletions are processed daily, so poll once per day until the job reaches `COMPLETED` or `FAILED`. View the [polling guidance](https://ads-api.reddit.com/docs/v3/guides/programs/data-deletion/delete-user-data#best-practices).',
	},
	'forecasts.estimateAudience': {
		riskLevel: 'read',
		description:
			"Estimate audience size and weekly delivery outcomes for the provided campaign and ad group configurations. Outcomes that don't apply with the selected objective and optimization goal are omitted. Target audience size estimates always use a fixed 30-day period, regardless of `start_time` and `end_time`. Delivery estimates cover a fixed 7-day period. For lifetime budgets, the ad group schedule determines the daily budget. The schedule also determines the seasonality adjustment. Learn about [audience estimates](https://business.reddithelp.com/s/article/Overview-Reddit-Ads-Audience-and-Targeting#audience-estimates). Only calculates; nothing is created.",
	},
	'forecasts.getChannelReach': {
		riskLevel: 'read',
		description:
			'Retrieve a 10-point reach curve at different impression levels based on targeting.',
	},
	'forecasts.plan': {
		riskLevel: 'read',
		description:
			'Retrieve audience and delivery forecasts for a campaign plan configuration. Learn more about [planning campaigns](https://ads-api.reddit.com/docs/v3/guides/programs/forecasts/forecast-campaign-delivery). Only calculates; nothing is created.',
	},
	'forecasts.suggestBid': {
		riskLevel: 'read',
		description:
			'Retrieve bid suggestions based on recent auction outcomes for a given set of targeting, budget, and bidding parameters. Use the suggested range to choose a competitive bid. Only calculates; nothing is created.',
	},
	'fundingInstruments.list': {
		riskLevel: 'read',
		description: 'Retrieve funding instruments used by an ad account.',
	},
	'fundingInstruments.listAllocations': {
		riskLevel: 'read',
		description: 'Retrieve funding instrument allocations.',
	},
	'fundingInstruments.queryByBusiness': {
		riskLevel: 'read',
		description: 'Find funding instruments in a business.',
	},
	'industries.list': {
		riskLevel: 'read',
		description: 'List supported industries.',
	},
	'me.get': {
		riskLevel: 'read',
		description: 'Retrieve the authenticated actor.',
	},
	'pixels.getLastFiredAt': {
		riskLevel: 'read',
		description:
			'Retrieve the last time a Pixel was fired for conversion events ([ISO 8601](https://www.iso.org/iso-8601-date-and-time-format.html)).',
	},
	'pixels.listByAdAccount': {
		riskLevel: 'read',
		description:
			'Retrieve Pixels associated with an ad account. Important: Starting July 13th, 2026, a Pixel is required for all ad groups and CBO campaigns. If no Pixels are currently associated with your ad account, set up your Pixel in the [Events Manager](https://ads.reddit.com/events-manager).',
	},
	'pixels.listByBusiness': {
		riskLevel: 'read',
		description: 'Retrieve Pixels associated with a business.',
	},
	'pixels.sendConversionEvents': {
		riskLevel: 'destructive',
		description:
			'Post conversion events from a specific [action source](https://business.reddithelp.com/s/article/Conversions-API#measure-impact-across-channels). [Event deduplication](https://business.reddithelp.com/s/article/event-deduplication) applies only for events in the same channel. Learn more about [setting up CAPI events](https://ads-api.reddit.com/docs/v3/capi-direct-integration). Important: The values for several fields—such as `tracking_type`—are different in CAPI v3. Learn how to [migrate from v2](https://ads-api.reddit.com/docs/v3/capi-migration). Sends conversion events about people (hashed emails, IP addresses, click ids) to Reddit, so the call needs approval.',
	},
	'posterJobs.create': {
		riskLevel: 'write',
		description:
			'Start an asynchronous poster generation job from an externally hosted video URL. Poll `posterJobs.get` for the status and results. Note: Create is not idempotent—retries after ambiguous client timeouts may create additional jobs.',
	},
	'posterJobs.get': {
		riskLevel: 'read',
		description:
			'Retrieve the status and results of a poster generation job made with `posterJobs.create`. Poll while `status` is `PROCESSING`. Poster outputs are available when `status` is `SUCCESS`; failures are reported as `FAILED`.',
	},
	'posts.listCreativeAssets': {
		riskLevel: 'read',
		description:
			'List creative assets associated with a post. Use the returned asset IDs for asset-level reporting. Results can include repeated asset relationships.',
	},
	'productCatalogs.create': {
		riskLevel: 'write',
		description:
			'Create a new product catalog. Finish setup by `products.upsertMany` or `productFeeds.create`.',
	},
	'productCatalogs.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: "Delete a catalog. Important: This action can't be undone.",
	},
	'productCatalogs.get': {
		riskLevel: 'read',
		description: 'Retrieve a catalog.',
	},
	'productCatalogs.list': {
		riskLevel: 'read',
		description: 'Retrieve details for all catalogs for your business.',
	},
	'productCatalogs.update': {
		riskLevel: 'write',
		description: "Change a catalog's name or attached Pixel ID.",
	},
	'productFeeds.create': {
		riskLevel: 'destructive',
		description:
			'Set up a new feed for a catalog. Each catalog can contain up to 2 feeds, but they must be of different types. Stores the `username` and `password` Reddit uses to fetch the feed URL, so the call needs approval; reads never return the password.',
	},
	'productFeeds.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Delete a feed in a catalog. Important: This action can't be undone.",
	},
	'productFeeds.get': {
		riskLevel: 'read',
		description:
			'Retrieve metadata for a specific feed. The feed `password` is dropped and credentials in `url` (user info, token-like query values) are masked.',
	},
	'productFeeds.list': {
		riskLevel: 'read',
		description:
			"Retrieve metadata for all feeds in a catalog. Each feed's `password` is dropped and credentials in `url` are masked.",
	},
	'productFeeds.update': {
		riskLevel: 'destructive',
		description:
			"Change a feed's metadata. Can change the stored `password` Reddit uses to fetch the feed URL, so the call needs approval; reads never return the password.",
	},
	'productSets.create': {
		riskLevel: 'write',
		description: 'Create a new product set in a catalog.',
	},
	'productSets.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Delete a product set. Important: This action can't be undone.",
	},
	'productSets.get': {
		riskLevel: 'read',
		description: 'Retrieve metadata for a specific product set.',
	},
	'productSets.list': {
		riskLevel: 'read',
		description: 'Retrieve all product sets in a catalog.',
	},
	'productSets.update': {
		riskLevel: 'write',
		description: "Change a specific product set's name and filters.",
	},
	'products.deleteMany': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Delete multiple products in a catalog. Important: This action can't be undone. Note: If using a schedule feed, update your feed to ensure your catalog is up to date. Deleted products can't be restored; upload them again with products.upsertMany.",
	},
	'products.list': {
		riskLevel: 'read',
		description: 'Retrieve all products in a catalog.',
	},
	'products.listBySet': {
		riskLevel: 'read',
		description: 'Retrieve all products in a product set.',
	},
	'products.upsertMany': {
		riskLevel: 'write',
		description:
			"Create multiple products in a catalog. See Reddit's [catalog requirements](https://business.reddithelp.com/s/article/catalog-requirements). Note: If using a schedule feed, update your feed to ensure your catalog is up to date.",
	},
	'profiles.get': {
		riskLevel: 'read',
		description: 'Retrieve profile by ID.',
	},
	'profiles.listByAdAccount': {
		riskLevel: 'read',
		description: 'Retrieve profiles associated with an ad account.',
	},
	'profiles.listByBusiness': {
		riskLevel: 'read',
		description: 'Retrieve profiles associated with a business.',
	},
	'reports.run': {
		riskLevel: 'read',
		description:
			"Generates a metrics report for up to 3 `breakdowns` (4 with `country` and `region`) from the `fields` you name; it only reads. Metrics are in UTC unless `time_zone_id` is set, and filters can limit entity types or conversion data. Divide `CONVERSION*TOTAL_VALUE` by 100, and the money metrics (`SPEND`, `CPC`, `CPV`, `ECPM`, every `*_ECPA` including the SKAN ones, and `APP_INSTALL*REVENUE`) by 1,000,000 (microcurrency); counts (`*_COUNT`) and conversion rates (`*_CVR`) are not money. Reddit recommends the `ad_id` breakdown. Metrics can take up to 6 hours to settle; delivery data goes back 24 months, reach and frequency to June 2024. Top combinations aren't supported. Reads metrics; nothing changes.",
	},
	'savedAudiences.create': {
		riskLevel: 'write',
		description: 'Create a saved audience in an ad account.',
	},
	'savedAudiences.get': {
		riskLevel: 'read',
		description: 'Retrieve a saved audience.',
	},
	'savedAudiences.list': {
		riskLevel: 'read',
		description: 'List saved audiences.',
	},
	'savedAudiences.update': {
		riskLevel: 'write',
		description: 'Update a saved audience.',
	},
	'structuredPostJobs.create': {
		riskLevel: 'destructive',
		description:
			"Create a structured post creation job. The post appears on the brand's public Reddit profile, so the call needs approval.",
	},
	'structuredPostJobs.get': {
		riskLevel: 'read',
		description: 'Retrieve a structured post creation job.',
	},
	'structuredPosts.get': {
		riskLevel: 'read',
		description: 'Retrieve a structured post.',
	},
	'structuredPosts.list': {
		riskLevel: 'read',
		description: 'Retrieve structured posts by profile.',
	},
	'structuredPosts.update': {
		riskLevel: 'write',
		description:
			'Modify `allow_comments` on an existing structured post. `structuredPostJobs.create` to change other parts of the ad, such as the headline or assets.',
	},
	'targeting.listCarriers': {
		riskLevel: 'read',
		description:
			'Retrieve details on [targetable carriers](https://business.reddithelp.com/s/article/Overview-Reddit-Ads-Audience-and-Targeting#device-and-carrier).',
	},
	'targeting.listCommunities': {
		riskLevel: 'read',
		description:
			'Retrieve details on [targetable communities](https://business.reddithelp.com/s/article/reddit-audiences#community-targeting).',
	},
	'targeting.listCommunitySuggestions': {
		riskLevel: 'read',
		description:
			'Retrieve suggested communities based on keywords and/or a website.',
	},
	'targeting.listDevices': {
		riskLevel: 'read',
		description:
			'Retrieve details on [targetable devices](https://business.reddithelp.com/s/article/Overview-Reddit-Ads-Audience-and-Targeting#device-and-carrier).',
	},
	'targeting.listGeolocations': {
		riskLevel: 'read',
		description:
			'Retrieve details on [targetable geolocations](https://business.reddithelp.com/s/article/demographics#location-targeting).',
	},
	'targeting.listInterests': {
		riskLevel: 'read',
		description:
			'Retrieve details on [targetable interests](https://business.reddithelp.com/s/article/reddit-audiences#interest-targeting).',
	},
	'targeting.listLanguages': {
		riskLevel: 'read',
		description:
			'Retrieve details on [targetable languages](https://business.reddithelp.com/s/article/demographics#language-targeting).',
	},
	'targeting.listThirdPartyAudiences': {
		riskLevel: 'read',
		description: 'Retrieve details on supported third-party audiences.',
	},
	'targeting.searchCommunities': {
		riskLevel: 'read',
		description:
			'Find [targetable communities](https://business.reddithelp.com/s/article/reddit-audiences#community-targeting) based on their name or topic.',
	},
	'targeting.suggestKeywords': {
		riskLevel: 'read',
		description:
			'Retrieve keyword suggestions seeded from a list of input terms. Each suggestion includes its monthly view count.',
	},
	'targeting.validateGeolocations': {
		riskLevel: 'read',
		description:
			'Verify whether certain geolocations are targetable. Invalid geolocations will return an error message.',
	},
	'targeting.validateKeywords': {
		riskLevel: 'read',
		description:
			'Validate whether certain [keywords are targetable](https://business.reddithelp.com/s/article/reddit-audiences#keyword-targeting).',
	},
	'thirdPartyTrackers.list': {
		riskLevel: 'read',
		description:
			'Retrieve domains recognized for click and impression tracking before creating or updating ads. Note: A listed domain does not guarantee that every tracker URL using it is valid.',
	},
	'timeZones.list': {
		riskLevel: 'read',
		description: 'List supported time zones.',
	},
} as const satisfies RequiredPluginEndpointMeta<
	typeof redditAdsEndpointsNested
>;
