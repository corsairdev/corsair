// Generated with endpoints/operation-types.ts from Pinterest's OpenAPI spec:
// one entry per operation in pinterest-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { pinterestSchemaEntry } from './openapi-schema';
import { createPinterestOperation as op } from './operations';

export const pinterestEndpointsNested = {
	abTests: {
		create: op('abTests.create'),
		get: op('abTests.get'),
		list: op('abTests.list'),
		update: op('abTests.update'),
	},
	adAccountRequests: {
		accept: op('adAccountRequests.accept'),
		create: op('adAccountRequests.create'),
		delete: op('adAccountRequests.delete'),
		list: op('adAccountRequests.list'),
		reject: op('adAccountRequests.reject'),
		update: op('adAccountRequests.update'),
	},
	adAccounts: {
		create: op('adAccounts.create'),
		deleteSandbox: op('adAccounts.deleteSandbox'),
		get: op('adAccounts.get'),
		getAnalytics: op('adAccounts.getAnalytics'),
		getAudienceInsightTypes: op('adAccounts.getAudienceInsightTypes'),
		getAudienceInsights: op('adAccounts.getAudienceInsights'),
		getPinAnalytics: op('adAccounts.getPinAnalytics'),
		getProductGroupAnalytics: op('adAccounts.getProductGroupAnalytics'),
		getPublisherBlocklist: op('adAccounts.getPublisherBlocklist'),
		getTargetingAnalytics: op('adAccounts.getTargetingAnalytics'),
		getTermsOfService: op('adAccounts.getTermsOfService'),
		list: op('adAccounts.list'),
		listEntityHistory: op('adAccounts.listEntityHistory'),
		updatePublisherBlocklist: op('adAccounts.updatePublisherBlocklist'),
	},
	adGroups: {
		create: op('adGroups.create'),
		downloadDynamicTitles: op('adGroups.downloadDynamicTitles'),
		get: op('adGroups.get'),
		getAnalytics: op('adGroups.getAnalytics'),
		getAudienceSizing: op('adGroups.getAudienceSizing'),
		getBidFloor: op('adGroups.getBidFloor'),
		getDynamicTitlesStatus: op('adGroups.getDynamicTitlesStatus'),
		getDynamicTitlesUploadUrl: op('adGroups.getDynamicTitlesUploadUrl'),
		getPublisherBlocklist: op('adGroups.getPublisherBlocklist'),
		getTargetingAnalytics: op('adGroups.getTargetingAnalytics'),
		list: op('adGroups.list'),
		processDynamicTitles: op('adGroups.processDynamicTitles'),
		update: op('adGroups.update'),
		updatePublisherBlocklist: op('adGroups.updatePublisherBlocklist'),
	},
	ads: {
		create: op('ads.create'),
		createPreview: op('ads.createPreview'),
		get: op('ads.get'),
		getAnalytics: op('ads.getAnalytics'),
		getTargetingAnalytics: op('ads.getTargetingAnalytics'),
		list: op('ads.list'),
		update: op('ads.update'),
	},
	adsCredit: {
		listDiscounts: op('adsCredit.listDiscounts'),
		redeem: op('adsCredit.redeem'),
	},
	advancedAuction: {
		getItems: op('advancedAuction.getItems'),
		submitItems: op('advancedAuction.submitItems'),
	},
	advertiserEvents: {
		create: op('advertiserEvents.create'),
		deleteMany: op('advertiserEvents.deleteMany'),
		list: op('advertiserEvents.list'),
		update: op('advertiserEvents.update'),
	},
	assetGroups: {
		create: op('assetGroups.create'),
		deleteMany: op('assetGroups.deleteMany'),
		update: op('assetGroups.update'),
	},
	audiences: {
		create: op('audiences.create'),
		get: op('audiences.get'),
		list: op('audiences.list'),
		listSharedAccounts: op('audiences.listSharedAccounts'),
		shareWithAdAccounts: op('audiences.shareWithAdAccounts'),
		shareWithBusinesses: op('audiences.shareWithBusinesses'),
		update: op('audiences.update'),
	},
	autoLocalization: {
		create: op('autoLocalization.create'),
		get: op('autoLocalization.get'),
		listTranslations: op('autoLocalization.listTranslations'),
		reviewTranslations: op('autoLocalization.reviewTranslations'),
		update: op('autoLocalization.update'),
	},
	billing: {
		downloadInvoice: op('billing.downloadInvoice'),
		listInvoices: op('billing.listInvoices'),
		listProfiles: op('billing.listProfiles'),
	},
	boardSections: {
		create: op('boardSections.create'),
		delete: op('boardSections.delete'),
		list: op('boardSections.list'),
		listPins: op('boardSections.listPins'),
		update: op('boardSections.update'),
	},
	boards: {
		create: op('boards.create'),
		delete: op('boards.delete'),
		get: op('boards.get'),
		list: op('boards.list'),
		listPins: op('boards.listPins'),
		search: op('boards.search'),
		update: op('boards.update'),
	},
	bulk: {
		createDownload: op('bulk.createDownload'),
		get: op('bulk.get'),
		upsert: op('bulk.upsert'),
	},
	businessAssets: {
		list: op('businessAssets.list'),
		listMembers: op('businessAssets.listMembers'),
		listPartners: op('businessAssets.listPartners'),
	},
	businessAudiences: {
		list: op('businessAudiences.list'),
		listSharedAccounts: op('businessAudiences.listSharedAccounts'),
		shareWithAdAccounts: op('businessAudiences.shareWithAdAccounts'),
		shareWithBusinesses: op('businessAudiences.shareWithBusinesses'),
	},
	businessHierarchy: {
		createBrandAccount: op('businessHierarchy.createBrandAccount'),
		updateBrandAccount: op('businessHierarchy.updateBrandAccount'),
	},
	businessInvites: {
		assignAssets: op('businessInvites.assignAssets'),
		cancel: op('businessInvites.cancel'),
		create: op('businessInvites.create'),
		list: op('businessInvites.list'),
		respond: op('businessInvites.respond'),
	},
	businessMembers: {
		deleteAssetAccess: op('businessMembers.deleteAssetAccess'),
		deleteMany: op('businessMembers.deleteMany'),
		list: op('businessMembers.list'),
		listAssets: op('businessMembers.listAssets'),
		update: op('businessMembers.update'),
		updateAssetAccess: op('businessMembers.updateAssetAccess'),
	},
	businessPartners: {
		deleteAssetAccess: op('businessPartners.deleteAssetAccess'),
		deleteMany: op('businessPartners.deleteMany'),
		list: op('businessPartners.list'),
		listAssets: op('businessPartners.listAssets'),
		requestAssetAccess: op('businessPartners.requestAssetAccess'),
		updateAssetAccess: op('businessPartners.updateAssetAccess'),
	},
	businesses: {
		getAggregatedTimeline: op('businesses.getAggregatedTimeline'),
		getAnalytics: op('businesses.getAnalytics'),
		listEmployers: op('businesses.listEmployers'),
		updateSystemUser: op('businesses.updateSystemUser'),
	},
	campaigns: {
		create: op('campaigns.create'),
		createAdPreview: op('campaigns.createAdPreview'),
		deleteAdPreview: op('campaigns.deleteAdPreview'),
		get: op('campaigns.get'),
		getAdPreview: op('campaigns.getAdPreview'),
		getAnalytics: op('campaigns.getAnalytics'),
		getDeliveryEstimates: op('campaigns.getDeliveryEstimates'),
		getTargetingAnalytics: op('campaigns.getTargetingAnalytics'),
		list: op('campaigns.list'),
		update: op('campaigns.update'),
	},
	catalogFeeds: {
		create: op('catalogFeeds.create'),
		delete: op('catalogFeeds.delete'),
		get: op('catalogFeeds.get'),
		ingest: op('catalogFeeds.ingest'),
		list: op('catalogFeeds.list'),
		listProcessingResults: op('catalogFeeds.listProcessingResults'),
		update: op('catalogFeeds.update'),
	},
	catalogItems: {
		getBatch: op('catalogItems.getBatch'),
		list: op('catalogItems.list'),
		listIssues: op('catalogItems.listIssues'),
		runBatch: op('catalogItems.runBatch'),
	},
	catalogReports: {
		create: op('catalogReports.create'),
		get: op('catalogReports.get'),
		getStats: op('catalogReports.getStats'),
	},
	catalogs: {
		create: op('catalogs.create'),
		deleteCountryLocaleMapping: op('catalogs.deleteCountryLocaleMapping'),
		getCountryLocaleMapping: op('catalogs.getCountryLocaleMapping'),
		list: op('catalogs.list'),
		listFilterValues: op('catalogs.listFilterValues'),
		replaceCountryLocaleMapping: op('catalogs.replaceCountryLocaleMapping'),
		update: op('catalogs.update'),
	},
	conversionDeletionRequests: {
		create: op('conversionDeletionRequests.create'),
		delete: op('conversionDeletionRequests.delete'),
		get: op('conversionDeletionRequests.get'),
		list: op('conversionDeletionRequests.list'),
	},
	conversionSegments: {
		create: op('conversionSegments.create'),
		delete: op('conversionSegments.delete'),
		update: op('conversionSegments.update'),
	},
	conversionTags: {
		create: op('conversionTags.create'),
		get: op('conversionTags.get'),
		list: op('conversionTags.list'),
		listOcpmEligible: op('conversionTags.listOcpmEligible'),
		listPageVisit: op('conversionTags.listPageVisit'),
	},
	conversions: {
		getEventQualityScore: op('conversions.getEventQualityScore'),
		sendEvents: op('conversions.sendEvents'),
	},
	customerLists: {
		create: op('customerLists.create'),
		createUpload: op('customerLists.createUpload'),
		get: op('customerLists.get'),
		getUpload: op('customerLists.getUpload'),
		list: op('customerLists.list'),
		runUpload: op('customerLists.runUpload'),
		update: op('customerLists.update'),
	},
	customerSegments: {
		create: op('customerSegments.create'),
		list: op('customerSegments.list'),
		update: op('customerSegments.update'),
	},
	keywords: {
		create: op('keywords.create'),
		getCountryMetrics: op('keywords.getCountryMetrics'),
		list: op('keywords.list'),
		update: op('keywords.update'),
	},
	labels: {
		apply: op('labels.apply'),
		create: op('labels.create'),
		list: op('labels.list'),
		remove: op('labels.remove'),
		update: op('labels.update'),
	},
	leadForms: {
		create: op('leadForms.create'),
		createTest: op('leadForms.createTest'),
		get: op('leadForms.get'),
		list: op('leadForms.list'),
		update: op('leadForms.update'),
	},
	leadSubscriptions: {
		create: op('leadSubscriptions.create'),
		delete: op('leadSubscriptions.delete'),
		get: op('leadSubscriptions.get'),
		list: op('leadSubscriptions.list'),
	},
	leadsExports: {
		create: op('leadsExports.create'),
		get: op('leadsExports.get'),
	},
	localInventory: {
		query: op('localInventory.query'),
		runBatch: op('localInventory.runBatch'),
	},
	localStores: {
		create: op('localStores.create'),
		deleteMany: op('localStores.deleteMany'),
		list: op('localStores.list'),
		update: op('localStores.update'),
	},
	media: {
		get: op('media.get'),
		list: op('media.list'),
		registerUpload: op('media.registerUpload'),
	},
	mediaLibrary: {
		create: op('mediaLibrary.create'),
		deleteMany: op('mediaLibrary.deleteMany'),
		get: op('mediaLibrary.get'),
		list: op('mediaLibrary.list'),
		update: op('mediaLibrary.update'),
	},
	merchants: {
		getStatus: op('merchants.getStatus'),
	},
	orderLines: {
		get: op('orderLines.get'),
		list: op('orderLines.list'),
	},
	overlayRules: {
		create: op('overlayRules.create'),
		delete: op('overlayRules.delete'),
		get: op('overlayRules.get'),
		list: op('overlayRules.list'),
		update: op('overlayRules.update'),
	},
	overlays: {
		create: op('overlays.create'),
		delete: op('overlays.delete'),
		get: op('overlays.get'),
		list: op('overlays.list'),
		update: op('overlays.update'),
	},
	pins: {
		addProductTags: op('pins.addProductTags'),
		create: op('pins.create'),
		delete: op('pins.delete'),
		deleteProductTags: op('pins.deleteProductTags'),
		get: op('pins.get'),
		getAnalytics: op('pins.getAnalytics'),
		getManyAnalytics: op('pins.getManyAnalytics'),
		list: op('pins.list'),
		listProductTags: op('pins.listProductTags'),
		save: op('pins.save'),
		search: op('pins.search'),
		searchPartner: op('pins.searchPartner'),
		update: op('pins.update'),
	},
	productGroupPromotions: {
		create: op('productGroupPromotions.create'),
		get: op('productGroupPromotions.get'),
		list: op('productGroupPromotions.list'),
		update: op('productGroupPromotions.update'),
	},
	productGroups: {
		create: op('productGroups.create'),
		createMany: op('productGroups.createMany'),
		delete: op('productGroups.delete'),
		deleteMany: op('productGroups.deleteMany'),
		get: op('productGroups.get'),
		getProductCounts: op('productGroups.getProductCounts'),
		list: op('productGroups.list'),
		listProducts: op('productGroups.listProducts'),
		listProductsByFilter: op('productGroups.listProductsByFilter'),
		update: op('productGroups.update'),
	},
	promotions: {
		create: op('promotions.create'),
		delete: op('promotions.delete'),
		get: op('promotions.get'),
		list: op('promotions.list'),
		listAppliedEntities: op('promotions.listAppliedEntities'),
		update: op('promotions.update'),
	},
	reportTemplates: {
		createReport: op('reportTemplates.createReport'),
		list: op('reportTemplates.list'),
	},
	reports: {
		create: op('reports.create'),
		createBrandCategorySku: op('reports.createBrandCategorySku'),
		createMmm: op('reports.createMmm'),
		get: op('reports.get'),
		getBrandCategorySku: op('reports.getBrandCategorySku'),
		getMmm: op('reports.getMmm'),
	},
	resources: {
		getInterest: op('resources.getInterest'),
		getMetricsReadyState: op('resources.getMetricsReadyState'),
		listAdAccountCountries: op('resources.listAdAccountCountries'),
		listDeliveryMetrics: op('resources.listDeliveryMetrics'),
		listLeadFormQuestions: op('resources.listLeadFormQuestions'),
		listTargetingOptions: op('resources.listTargetingOptions'),
	},
	schedules: {
		create: op('schedules.create'),
		list: op('schedules.list'),
		update: op('schedules.update'),
	},
	ssio: {
		createInsertionOrder: op('ssio.createInsertionOrder'),
		getAccount: op('ssio.getAccount'),
		getInsertionOrderStatus: op('ssio.getInsertionOrderStatus'),
		listInsertionOrderStatuses: op('ssio.listInsertionOrderStatuses'),
		listOrderLines: op('ssio.listOrderLines'),
		updateInsertionOrder: op('ssio.updateInsertionOrder'),
	},
	supplementalFeeds: {
		create: op('supplementalFeeds.create'),
		delete: op('supplementalFeeds.delete'),
		get: op('supplementalFeeds.get'),
		getItemsBatch: op('supplementalFeeds.getItemsBatch'),
		list: op('supplementalFeeds.list'),
		update: op('supplementalFeeds.update'),
	},
	targetingTemplates: {
		create: op('targetingTemplates.create'),
		list: op('targetingTemplates.list'),
		update: op('targetingTemplates.update'),
	},
	terms: {
		listRelated: op('terms.listRelated'),
		listSuggested: op('terms.listSuggested'),
	},
	trends: {
		listEditorialArticles: op('trends.listEditorialArticles'),
		listFeaturedTopics: op('trends.listFeaturedTopics'),
		listKeywords: op('trends.listKeywords'),
		listProductCategoryDetails: op('trends.listProductCategoryDetails'),
		listTrendingProductCategories: op('trends.listTrendingProductCategories'),
	},
	userAccount: {
		follow: op('userAccount.follow'),
		get: op('userAccount.get'),
		getAnalytics: op('userAccount.getAnalytics'),
		getTopPins: op('userAccount.getTopPins'),
		getTopVideoPins: op('userAccount.getTopVideoPins'),
		getWebsiteVerificationCode: op('userAccount.getWebsiteVerificationCode'),
		listBusinesses: op('userAccount.listBusinesses'),
		listFollowedBoards: op('userAccount.listFollowedBoards'),
		listFollowers: op('userAccount.listFollowers'),
		listFollowing: op('userAccount.listFollowing'),
		listWebsites: op('userAccount.listWebsites'),
		unverifyWebsite: op('userAccount.unverifyWebsite'),
		verifyWebsite: op('userAccount.verifyWebsite'),
	},
	users: {
		listFollowedInterests: op('users.listFollowedInterests'),
	},
} as const;

export const pinterestEndpointSchemas = {
	'abTests.create': pinterestSchemaEntry('abTests.create'),
	'abTests.get': pinterestSchemaEntry('abTests.get'),
	'abTests.list': pinterestSchemaEntry('abTests.list'),
	'abTests.update': pinterestSchemaEntry('abTests.update'),
	'adAccountRequests.accept': pinterestSchemaEntry('adAccountRequests.accept'),
	'adAccountRequests.create': pinterestSchemaEntry('adAccountRequests.create'),
	'adAccountRequests.delete': pinterestSchemaEntry('adAccountRequests.delete'),
	'adAccountRequests.list': pinterestSchemaEntry('adAccountRequests.list'),
	'adAccountRequests.reject': pinterestSchemaEntry('adAccountRequests.reject'),
	'adAccountRequests.update': pinterestSchemaEntry('adAccountRequests.update'),
	'adAccounts.create': pinterestSchemaEntry('adAccounts.create'),
	'adAccounts.deleteSandbox': pinterestSchemaEntry('adAccounts.deleteSandbox'),
	'adAccounts.get': pinterestSchemaEntry('adAccounts.get'),
	'adAccounts.getAnalytics': pinterestSchemaEntry('adAccounts.getAnalytics'),
	'adAccounts.getAudienceInsightTypes': pinterestSchemaEntry(
		'adAccounts.getAudienceInsightTypes',
	),
	'adAccounts.getAudienceInsights': pinterestSchemaEntry(
		'adAccounts.getAudienceInsights',
	),
	'adAccounts.getPinAnalytics': pinterestSchemaEntry(
		'adAccounts.getPinAnalytics',
	),
	'adAccounts.getProductGroupAnalytics': pinterestSchemaEntry(
		'adAccounts.getProductGroupAnalytics',
	),
	'adAccounts.getPublisherBlocklist': pinterestSchemaEntry(
		'adAccounts.getPublisherBlocklist',
	),
	'adAccounts.getTargetingAnalytics': pinterestSchemaEntry(
		'adAccounts.getTargetingAnalytics',
	),
	'adAccounts.getTermsOfService': pinterestSchemaEntry(
		'adAccounts.getTermsOfService',
	),
	'adAccounts.list': pinterestSchemaEntry('adAccounts.list'),
	'adAccounts.listEntityHistory': pinterestSchemaEntry(
		'adAccounts.listEntityHistory',
	),
	'adAccounts.updatePublisherBlocklist': pinterestSchemaEntry(
		'adAccounts.updatePublisherBlocklist',
	),
	'adGroups.create': pinterestSchemaEntry('adGroups.create'),
	'adGroups.downloadDynamicTitles': pinterestSchemaEntry(
		'adGroups.downloadDynamicTitles',
	),
	'adGroups.get': pinterestSchemaEntry('adGroups.get'),
	'adGroups.getAnalytics': pinterestSchemaEntry('adGroups.getAnalytics'),
	'adGroups.getAudienceSizing': pinterestSchemaEntry(
		'adGroups.getAudienceSizing',
	),
	'adGroups.getBidFloor': pinterestSchemaEntry('adGroups.getBidFloor'),
	'adGroups.getDynamicTitlesStatus': pinterestSchemaEntry(
		'adGroups.getDynamicTitlesStatus',
	),
	'adGroups.getDynamicTitlesUploadUrl': pinterestSchemaEntry(
		'adGroups.getDynamicTitlesUploadUrl',
	),
	'adGroups.getPublisherBlocklist': pinterestSchemaEntry(
		'adGroups.getPublisherBlocklist',
	),
	'adGroups.getTargetingAnalytics': pinterestSchemaEntry(
		'adGroups.getTargetingAnalytics',
	),
	'adGroups.list': pinterestSchemaEntry('adGroups.list'),
	'adGroups.processDynamicTitles': pinterestSchemaEntry(
		'adGroups.processDynamicTitles',
	),
	'adGroups.update': pinterestSchemaEntry('adGroups.update'),
	'adGroups.updatePublisherBlocklist': pinterestSchemaEntry(
		'adGroups.updatePublisherBlocklist',
	),
	'ads.create': pinterestSchemaEntry('ads.create'),
	'ads.createPreview': pinterestSchemaEntry('ads.createPreview'),
	'ads.get': pinterestSchemaEntry('ads.get'),
	'ads.getAnalytics': pinterestSchemaEntry('ads.getAnalytics'),
	'ads.getTargetingAnalytics': pinterestSchemaEntry(
		'ads.getTargetingAnalytics',
	),
	'ads.list': pinterestSchemaEntry('ads.list'),
	'ads.update': pinterestSchemaEntry('ads.update'),
	'adsCredit.listDiscounts': pinterestSchemaEntry('adsCredit.listDiscounts'),
	'adsCredit.redeem': pinterestSchemaEntry('adsCredit.redeem'),
	'advancedAuction.getItems': pinterestSchemaEntry('advancedAuction.getItems'),
	'advancedAuction.submitItems': pinterestSchemaEntry(
		'advancedAuction.submitItems',
	),
	'advertiserEvents.create': pinterestSchemaEntry('advertiserEvents.create'),
	'advertiserEvents.deleteMany': pinterestSchemaEntry(
		'advertiserEvents.deleteMany',
	),
	'advertiserEvents.list': pinterestSchemaEntry('advertiserEvents.list'),
	'advertiserEvents.update': pinterestSchemaEntry('advertiserEvents.update'),
	'assetGroups.create': pinterestSchemaEntry('assetGroups.create'),
	'assetGroups.deleteMany': pinterestSchemaEntry('assetGroups.deleteMany'),
	'assetGroups.update': pinterestSchemaEntry('assetGroups.update'),
	'audiences.create': pinterestSchemaEntry('audiences.create'),
	'audiences.get': pinterestSchemaEntry('audiences.get'),
	'audiences.list': pinterestSchemaEntry('audiences.list'),
	'audiences.listSharedAccounts': pinterestSchemaEntry(
		'audiences.listSharedAccounts',
	),
	'audiences.shareWithAdAccounts': pinterestSchemaEntry(
		'audiences.shareWithAdAccounts',
	),
	'audiences.shareWithBusinesses': pinterestSchemaEntry(
		'audiences.shareWithBusinesses',
	),
	'audiences.update': pinterestSchemaEntry('audiences.update'),
	'autoLocalization.create': pinterestSchemaEntry('autoLocalization.create'),
	'autoLocalization.get': pinterestSchemaEntry('autoLocalization.get'),
	'autoLocalization.listTranslations': pinterestSchemaEntry(
		'autoLocalization.listTranslations',
	),
	'autoLocalization.reviewTranslations': pinterestSchemaEntry(
		'autoLocalization.reviewTranslations',
	),
	'autoLocalization.update': pinterestSchemaEntry('autoLocalization.update'),
	'billing.downloadInvoice': pinterestSchemaEntry('billing.downloadInvoice'),
	'billing.listInvoices': pinterestSchemaEntry('billing.listInvoices'),
	'billing.listProfiles': pinterestSchemaEntry('billing.listProfiles'),
	'boardSections.create': pinterestSchemaEntry('boardSections.create'),
	'boardSections.delete': pinterestSchemaEntry('boardSections.delete'),
	'boardSections.list': pinterestSchemaEntry('boardSections.list'),
	'boardSections.listPins': pinterestSchemaEntry('boardSections.listPins'),
	'boardSections.update': pinterestSchemaEntry('boardSections.update'),
	'boards.create': pinterestSchemaEntry('boards.create'),
	'boards.delete': pinterestSchemaEntry('boards.delete'),
	'boards.get': pinterestSchemaEntry('boards.get'),
	'boards.list': pinterestSchemaEntry('boards.list'),
	'boards.listPins': pinterestSchemaEntry('boards.listPins'),
	'boards.search': pinterestSchemaEntry('boards.search'),
	'boards.update': pinterestSchemaEntry('boards.update'),
	'bulk.createDownload': pinterestSchemaEntry('bulk.createDownload'),
	'bulk.get': pinterestSchemaEntry('bulk.get'),
	'bulk.upsert': pinterestSchemaEntry('bulk.upsert'),
	'businessAssets.list': pinterestSchemaEntry('businessAssets.list'),
	'businessAssets.listMembers': pinterestSchemaEntry(
		'businessAssets.listMembers',
	),
	'businessAssets.listPartners': pinterestSchemaEntry(
		'businessAssets.listPartners',
	),
	'businessAudiences.list': pinterestSchemaEntry('businessAudiences.list'),
	'businessAudiences.listSharedAccounts': pinterestSchemaEntry(
		'businessAudiences.listSharedAccounts',
	),
	'businessAudiences.shareWithAdAccounts': pinterestSchemaEntry(
		'businessAudiences.shareWithAdAccounts',
	),
	'businessAudiences.shareWithBusinesses': pinterestSchemaEntry(
		'businessAudiences.shareWithBusinesses',
	),
	'businessHierarchy.createBrandAccount': pinterestSchemaEntry(
		'businessHierarchy.createBrandAccount',
	),
	'businessHierarchy.updateBrandAccount': pinterestSchemaEntry(
		'businessHierarchy.updateBrandAccount',
	),
	'businessInvites.assignAssets': pinterestSchemaEntry(
		'businessInvites.assignAssets',
	),
	'businessInvites.cancel': pinterestSchemaEntry('businessInvites.cancel'),
	'businessInvites.create': pinterestSchemaEntry('businessInvites.create'),
	'businessInvites.list': pinterestSchemaEntry('businessInvites.list'),
	'businessInvites.respond': pinterestSchemaEntry('businessInvites.respond'),
	'businessMembers.deleteAssetAccess': pinterestSchemaEntry(
		'businessMembers.deleteAssetAccess',
	),
	'businessMembers.deleteMany': pinterestSchemaEntry(
		'businessMembers.deleteMany',
	),
	'businessMembers.list': pinterestSchemaEntry('businessMembers.list'),
	'businessMembers.listAssets': pinterestSchemaEntry(
		'businessMembers.listAssets',
	),
	'businessMembers.update': pinterestSchemaEntry('businessMembers.update'),
	'businessMembers.updateAssetAccess': pinterestSchemaEntry(
		'businessMembers.updateAssetAccess',
	),
	'businessPartners.deleteAssetAccess': pinterestSchemaEntry(
		'businessPartners.deleteAssetAccess',
	),
	'businessPartners.deleteMany': pinterestSchemaEntry(
		'businessPartners.deleteMany',
	),
	'businessPartners.list': pinterestSchemaEntry('businessPartners.list'),
	'businessPartners.listAssets': pinterestSchemaEntry(
		'businessPartners.listAssets',
	),
	'businessPartners.requestAssetAccess': pinterestSchemaEntry(
		'businessPartners.requestAssetAccess',
	),
	'businessPartners.updateAssetAccess': pinterestSchemaEntry(
		'businessPartners.updateAssetAccess',
	),
	'businesses.getAggregatedTimeline': pinterestSchemaEntry(
		'businesses.getAggregatedTimeline',
	),
	'businesses.getAnalytics': pinterestSchemaEntry('businesses.getAnalytics'),
	'businesses.listEmployers': pinterestSchemaEntry('businesses.listEmployers'),
	'businesses.updateSystemUser': pinterestSchemaEntry(
		'businesses.updateSystemUser',
	),
	'campaigns.create': pinterestSchemaEntry('campaigns.create'),
	'campaigns.createAdPreview': pinterestSchemaEntry(
		'campaigns.createAdPreview',
	),
	'campaigns.deleteAdPreview': pinterestSchemaEntry(
		'campaigns.deleteAdPreview',
	),
	'campaigns.get': pinterestSchemaEntry('campaigns.get'),
	'campaigns.getAdPreview': pinterestSchemaEntry('campaigns.getAdPreview'),
	'campaigns.getAnalytics': pinterestSchemaEntry('campaigns.getAnalytics'),
	'campaigns.getDeliveryEstimates': pinterestSchemaEntry(
		'campaigns.getDeliveryEstimates',
	),
	'campaigns.getTargetingAnalytics': pinterestSchemaEntry(
		'campaigns.getTargetingAnalytics',
	),
	'campaigns.list': pinterestSchemaEntry('campaigns.list'),
	'campaigns.update': pinterestSchemaEntry('campaigns.update'),
	'catalogFeeds.create': pinterestSchemaEntry('catalogFeeds.create'),
	'catalogFeeds.delete': pinterestSchemaEntry('catalogFeeds.delete'),
	'catalogFeeds.get': pinterestSchemaEntry('catalogFeeds.get'),
	'catalogFeeds.ingest': pinterestSchemaEntry('catalogFeeds.ingest'),
	'catalogFeeds.list': pinterestSchemaEntry('catalogFeeds.list'),
	'catalogFeeds.listProcessingResults': pinterestSchemaEntry(
		'catalogFeeds.listProcessingResults',
	),
	'catalogFeeds.update': pinterestSchemaEntry('catalogFeeds.update'),
	'catalogItems.getBatch': pinterestSchemaEntry('catalogItems.getBatch'),
	'catalogItems.list': pinterestSchemaEntry('catalogItems.list'),
	'catalogItems.listIssues': pinterestSchemaEntry('catalogItems.listIssues'),
	'catalogItems.runBatch': pinterestSchemaEntry('catalogItems.runBatch'),
	'catalogReports.create': pinterestSchemaEntry('catalogReports.create'),
	'catalogReports.get': pinterestSchemaEntry('catalogReports.get'),
	'catalogReports.getStats': pinterestSchemaEntry('catalogReports.getStats'),
	'catalogs.create': pinterestSchemaEntry('catalogs.create'),
	'catalogs.deleteCountryLocaleMapping': pinterestSchemaEntry(
		'catalogs.deleteCountryLocaleMapping',
	),
	'catalogs.getCountryLocaleMapping': pinterestSchemaEntry(
		'catalogs.getCountryLocaleMapping',
	),
	'catalogs.list': pinterestSchemaEntry('catalogs.list'),
	'catalogs.listFilterValues': pinterestSchemaEntry(
		'catalogs.listFilterValues',
	),
	'catalogs.replaceCountryLocaleMapping': pinterestSchemaEntry(
		'catalogs.replaceCountryLocaleMapping',
	),
	'catalogs.update': pinterestSchemaEntry('catalogs.update'),
	'conversionDeletionRequests.create': pinterestSchemaEntry(
		'conversionDeletionRequests.create',
	),
	'conversionDeletionRequests.delete': pinterestSchemaEntry(
		'conversionDeletionRequests.delete',
	),
	'conversionDeletionRequests.get': pinterestSchemaEntry(
		'conversionDeletionRequests.get',
	),
	'conversionDeletionRequests.list': pinterestSchemaEntry(
		'conversionDeletionRequests.list',
	),
	'conversionSegments.create': pinterestSchemaEntry(
		'conversionSegments.create',
	),
	'conversionSegments.delete': pinterestSchemaEntry(
		'conversionSegments.delete',
	),
	'conversionSegments.update': pinterestSchemaEntry(
		'conversionSegments.update',
	),
	'conversionTags.create': pinterestSchemaEntry('conversionTags.create'),
	'conversionTags.get': pinterestSchemaEntry('conversionTags.get'),
	'conversionTags.list': pinterestSchemaEntry('conversionTags.list'),
	'conversionTags.listOcpmEligible': pinterestSchemaEntry(
		'conversionTags.listOcpmEligible',
	),
	'conversionTags.listPageVisit': pinterestSchemaEntry(
		'conversionTags.listPageVisit',
	),
	'conversions.getEventQualityScore': pinterestSchemaEntry(
		'conversions.getEventQualityScore',
	),
	'conversions.sendEvents': pinterestSchemaEntry('conversions.sendEvents'),
	'customerLists.create': pinterestSchemaEntry('customerLists.create'),
	'customerLists.createUpload': pinterestSchemaEntry(
		'customerLists.createUpload',
	),
	'customerLists.get': pinterestSchemaEntry('customerLists.get'),
	'customerLists.getUpload': pinterestSchemaEntry('customerLists.getUpload'),
	'customerLists.list': pinterestSchemaEntry('customerLists.list'),
	'customerLists.runUpload': pinterestSchemaEntry('customerLists.runUpload'),
	'customerLists.update': pinterestSchemaEntry('customerLists.update'),
	'customerSegments.create': pinterestSchemaEntry('customerSegments.create'),
	'customerSegments.list': pinterestSchemaEntry('customerSegments.list'),
	'customerSegments.update': pinterestSchemaEntry('customerSegments.update'),
	'keywords.create': pinterestSchemaEntry('keywords.create'),
	'keywords.getCountryMetrics': pinterestSchemaEntry(
		'keywords.getCountryMetrics',
	),
	'keywords.list': pinterestSchemaEntry('keywords.list'),
	'keywords.update': pinterestSchemaEntry('keywords.update'),
	'labels.apply': pinterestSchemaEntry('labels.apply'),
	'labels.create': pinterestSchemaEntry('labels.create'),
	'labels.list': pinterestSchemaEntry('labels.list'),
	'labels.remove': pinterestSchemaEntry('labels.remove'),
	'labels.update': pinterestSchemaEntry('labels.update'),
	'leadForms.create': pinterestSchemaEntry('leadForms.create'),
	'leadForms.createTest': pinterestSchemaEntry('leadForms.createTest'),
	'leadForms.get': pinterestSchemaEntry('leadForms.get'),
	'leadForms.list': pinterestSchemaEntry('leadForms.list'),
	'leadForms.update': pinterestSchemaEntry('leadForms.update'),
	'leadSubscriptions.create': pinterestSchemaEntry('leadSubscriptions.create'),
	'leadSubscriptions.delete': pinterestSchemaEntry('leadSubscriptions.delete'),
	'leadSubscriptions.get': pinterestSchemaEntry('leadSubscriptions.get'),
	'leadSubscriptions.list': pinterestSchemaEntry('leadSubscriptions.list'),
	'leadsExports.create': pinterestSchemaEntry('leadsExports.create'),
	'leadsExports.get': pinterestSchemaEntry('leadsExports.get'),
	'localInventory.query': pinterestSchemaEntry('localInventory.query'),
	'localInventory.runBatch': pinterestSchemaEntry('localInventory.runBatch'),
	'localStores.create': pinterestSchemaEntry('localStores.create'),
	'localStores.deleteMany': pinterestSchemaEntry('localStores.deleteMany'),
	'localStores.list': pinterestSchemaEntry('localStores.list'),
	'localStores.update': pinterestSchemaEntry('localStores.update'),
	'media.get': pinterestSchemaEntry('media.get'),
	'media.list': pinterestSchemaEntry('media.list'),
	'media.registerUpload': pinterestSchemaEntry('media.registerUpload'),
	'mediaLibrary.create': pinterestSchemaEntry('mediaLibrary.create'),
	'mediaLibrary.deleteMany': pinterestSchemaEntry('mediaLibrary.deleteMany'),
	'mediaLibrary.get': pinterestSchemaEntry('mediaLibrary.get'),
	'mediaLibrary.list': pinterestSchemaEntry('mediaLibrary.list'),
	'mediaLibrary.update': pinterestSchemaEntry('mediaLibrary.update'),
	'merchants.getStatus': pinterestSchemaEntry('merchants.getStatus'),
	'orderLines.get': pinterestSchemaEntry('orderLines.get'),
	'orderLines.list': pinterestSchemaEntry('orderLines.list'),
	'overlayRules.create': pinterestSchemaEntry('overlayRules.create'),
	'overlayRules.delete': pinterestSchemaEntry('overlayRules.delete'),
	'overlayRules.get': pinterestSchemaEntry('overlayRules.get'),
	'overlayRules.list': pinterestSchemaEntry('overlayRules.list'),
	'overlayRules.update': pinterestSchemaEntry('overlayRules.update'),
	'overlays.create': pinterestSchemaEntry('overlays.create'),
	'overlays.delete': pinterestSchemaEntry('overlays.delete'),
	'overlays.get': pinterestSchemaEntry('overlays.get'),
	'overlays.list': pinterestSchemaEntry('overlays.list'),
	'overlays.update': pinterestSchemaEntry('overlays.update'),
	'pins.addProductTags': pinterestSchemaEntry('pins.addProductTags'),
	'pins.create': pinterestSchemaEntry('pins.create'),
	'pins.delete': pinterestSchemaEntry('pins.delete'),
	'pins.deleteProductTags': pinterestSchemaEntry('pins.deleteProductTags'),
	'pins.get': pinterestSchemaEntry('pins.get'),
	'pins.getAnalytics': pinterestSchemaEntry('pins.getAnalytics'),
	'pins.getManyAnalytics': pinterestSchemaEntry('pins.getManyAnalytics'),
	'pins.list': pinterestSchemaEntry('pins.list'),
	'pins.listProductTags': pinterestSchemaEntry('pins.listProductTags'),
	'pins.save': pinterestSchemaEntry('pins.save'),
	'pins.search': pinterestSchemaEntry('pins.search'),
	'pins.searchPartner': pinterestSchemaEntry('pins.searchPartner'),
	'pins.update': pinterestSchemaEntry('pins.update'),
	'productGroupPromotions.create': pinterestSchemaEntry(
		'productGroupPromotions.create',
	),
	'productGroupPromotions.get': pinterestSchemaEntry(
		'productGroupPromotions.get',
	),
	'productGroupPromotions.list': pinterestSchemaEntry(
		'productGroupPromotions.list',
	),
	'productGroupPromotions.update': pinterestSchemaEntry(
		'productGroupPromotions.update',
	),
	'productGroups.create': pinterestSchemaEntry('productGroups.create'),
	'productGroups.createMany': pinterestSchemaEntry('productGroups.createMany'),
	'productGroups.delete': pinterestSchemaEntry('productGroups.delete'),
	'productGroups.deleteMany': pinterestSchemaEntry('productGroups.deleteMany'),
	'productGroups.get': pinterestSchemaEntry('productGroups.get'),
	'productGroups.getProductCounts': pinterestSchemaEntry(
		'productGroups.getProductCounts',
	),
	'productGroups.list': pinterestSchemaEntry('productGroups.list'),
	'productGroups.listProducts': pinterestSchemaEntry(
		'productGroups.listProducts',
	),
	'productGroups.listProductsByFilter': pinterestSchemaEntry(
		'productGroups.listProductsByFilter',
	),
	'productGroups.update': pinterestSchemaEntry('productGroups.update'),
	'promotions.create': pinterestSchemaEntry('promotions.create'),
	'promotions.delete': pinterestSchemaEntry('promotions.delete'),
	'promotions.get': pinterestSchemaEntry('promotions.get'),
	'promotions.list': pinterestSchemaEntry('promotions.list'),
	'promotions.listAppliedEntities': pinterestSchemaEntry(
		'promotions.listAppliedEntities',
	),
	'promotions.update': pinterestSchemaEntry('promotions.update'),
	'reportTemplates.createReport': pinterestSchemaEntry(
		'reportTemplates.createReport',
	),
	'reportTemplates.list': pinterestSchemaEntry('reportTemplates.list'),
	'reports.create': pinterestSchemaEntry('reports.create'),
	'reports.createBrandCategorySku': pinterestSchemaEntry(
		'reports.createBrandCategorySku',
	),
	'reports.createMmm': pinterestSchemaEntry('reports.createMmm'),
	'reports.get': pinterestSchemaEntry('reports.get'),
	'reports.getBrandCategorySku': pinterestSchemaEntry(
		'reports.getBrandCategorySku',
	),
	'reports.getMmm': pinterestSchemaEntry('reports.getMmm'),
	'resources.getInterest': pinterestSchemaEntry('resources.getInterest'),
	'resources.getMetricsReadyState': pinterestSchemaEntry(
		'resources.getMetricsReadyState',
	),
	'resources.listAdAccountCountries': pinterestSchemaEntry(
		'resources.listAdAccountCountries',
	),
	'resources.listDeliveryMetrics': pinterestSchemaEntry(
		'resources.listDeliveryMetrics',
	),
	'resources.listLeadFormQuestions': pinterestSchemaEntry(
		'resources.listLeadFormQuestions',
	),
	'resources.listTargetingOptions': pinterestSchemaEntry(
		'resources.listTargetingOptions',
	),
	'schedules.create': pinterestSchemaEntry('schedules.create'),
	'schedules.list': pinterestSchemaEntry('schedules.list'),
	'schedules.update': pinterestSchemaEntry('schedules.update'),
	'ssio.createInsertionOrder': pinterestSchemaEntry(
		'ssio.createInsertionOrder',
	),
	'ssio.getAccount': pinterestSchemaEntry('ssio.getAccount'),
	'ssio.getInsertionOrderStatus': pinterestSchemaEntry(
		'ssio.getInsertionOrderStatus',
	),
	'ssio.listInsertionOrderStatuses': pinterestSchemaEntry(
		'ssio.listInsertionOrderStatuses',
	),
	'ssio.listOrderLines': pinterestSchemaEntry('ssio.listOrderLines'),
	'ssio.updateInsertionOrder': pinterestSchemaEntry(
		'ssio.updateInsertionOrder',
	),
	'supplementalFeeds.create': pinterestSchemaEntry('supplementalFeeds.create'),
	'supplementalFeeds.delete': pinterestSchemaEntry('supplementalFeeds.delete'),
	'supplementalFeeds.get': pinterestSchemaEntry('supplementalFeeds.get'),
	'supplementalFeeds.getItemsBatch': pinterestSchemaEntry(
		'supplementalFeeds.getItemsBatch',
	),
	'supplementalFeeds.list': pinterestSchemaEntry('supplementalFeeds.list'),
	'supplementalFeeds.update': pinterestSchemaEntry('supplementalFeeds.update'),
	'targetingTemplates.create': pinterestSchemaEntry(
		'targetingTemplates.create',
	),
	'targetingTemplates.list': pinterestSchemaEntry('targetingTemplates.list'),
	'targetingTemplates.update': pinterestSchemaEntry(
		'targetingTemplates.update',
	),
	'terms.listRelated': pinterestSchemaEntry('terms.listRelated'),
	'terms.listSuggested': pinterestSchemaEntry('terms.listSuggested'),
	'trends.listEditorialArticles': pinterestSchemaEntry(
		'trends.listEditorialArticles',
	),
	'trends.listFeaturedTopics': pinterestSchemaEntry(
		'trends.listFeaturedTopics',
	),
	'trends.listKeywords': pinterestSchemaEntry('trends.listKeywords'),
	'trends.listProductCategoryDetails': pinterestSchemaEntry(
		'trends.listProductCategoryDetails',
	),
	'trends.listTrendingProductCategories': pinterestSchemaEntry(
		'trends.listTrendingProductCategories',
	),
	'userAccount.follow': pinterestSchemaEntry('userAccount.follow'),
	'userAccount.get': pinterestSchemaEntry('userAccount.get'),
	'userAccount.getAnalytics': pinterestSchemaEntry('userAccount.getAnalytics'),
	'userAccount.getTopPins': pinterestSchemaEntry('userAccount.getTopPins'),
	'userAccount.getTopVideoPins': pinterestSchemaEntry(
		'userAccount.getTopVideoPins',
	),
	'userAccount.getWebsiteVerificationCode': pinterestSchemaEntry(
		'userAccount.getWebsiteVerificationCode',
	),
	'userAccount.listBusinesses': pinterestSchemaEntry(
		'userAccount.listBusinesses',
	),
	'userAccount.listFollowedBoards': pinterestSchemaEntry(
		'userAccount.listFollowedBoards',
	),
	'userAccount.listFollowers': pinterestSchemaEntry(
		'userAccount.listFollowers',
	),
	'userAccount.listFollowing': pinterestSchemaEntry(
		'userAccount.listFollowing',
	),
	'userAccount.listWebsites': pinterestSchemaEntry('userAccount.listWebsites'),
	'userAccount.unverifyWebsite': pinterestSchemaEntry(
		'userAccount.unverifyWebsite',
	),
	'userAccount.verifyWebsite': pinterestSchemaEntry(
		'userAccount.verifyWebsite',
	),
	'users.listFollowedInterests': pinterestSchemaEntry(
		'users.listFollowedInterests',
	),
} satisfies RequiredPluginEndpointSchemas<typeof pinterestEndpointsNested>;

export const pinterestEndpointMeta = {
	'abTests.create': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Create a new ab test and an experiment according to the test version configuration. Associate the given campaigns on version groups. Accepts an array and returns per-item `{ data, exceptions }` results, matching V4: a request can partially succeed, and callers rely on the per-item `error_code` to distinguish blocking validation failures from non-blocking warnings.',
	},
	'abTests.get': {
		riskLevel: 'read',
		description:
			"Get a specific ab test given the ab test ID. Reused for external partner integrations too, rather than a dedicated endpoint -- gatedFeature dropped at the operation level so a partner's OAuth token can reach it. The handler still verifies ownership and filters drafts itself for an external caller. Rate limit: READ.",
	},
	'abTests.list': {
		riskLevel: 'read',
		description:
			'Get all AB tests for the given ad account ID. Reused for external partner integrations too -- gatedFeature dropped at the operation level. The handler force-excludes draft rows for an external caller regardless of the requested status filter. Rate limit: READ.',
	},
	'abTests.update': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Update an existing ab test and, when versions change, its experiment cell / campaign associations. Setting the status to COMPLETED or CANCELLED schedules the associated experiment for deletion. Setting the status of a DRAFT test to ACTIVE publishes it: the experiment is provisioned and the full create validation runs.',
	},
	'adAccountRequests.accept': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Bulk accept agency owned ad account (AOAA) requests on behalf of the requesting business. Each accepted request transitions to ACCEPTED and the owning business's biz admins/owner are notified by email.",
	},
	'adAccountRequests.create': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Create a request for an Agency Owned Ad Account (AOAA).',
	},
	'adAccountRequests.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes the Agency Owned Ad Account (AOAA) request created by the business. The underlying request transitions to CANCELED rather than being hard-deleted, preserving history.',
	},
	'adAccountRequests.list': {
		riskLevel: 'read',
		description: 'Get Agency Owned Ad Account (AOAA) requests.',
	},
	'adAccountRequests.reject': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Bulk reject agency owned ad account (AOAA) requests on behalf of the requesting business. Each rejected request transitions to DECLINED and the owning business's biz admins/owner are notified by email.",
	},
	'adAccountRequests.update': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Update a request for an Agency Owned Ad Account (AOAA). If status is updated to PENDING, the invite will be resent. Provide either business_request_status or business_id_to_permissions, but not both.',
	},
	'adAccounts.create': {
		riskLevel: 'write',
		description:
			'Create a new ad account. Different ad accounts can support different currencies, payment methods, etc. An ad account is needed to create campaigns, ad groups, and ads; other accounts (your employees or partners) can be assigned business access and appropriate roles to access an ad account. You can set up up to 50 ad accounts per user. (The user must have a business account to create an ad account.) For more, see Create an advertiser account.',
	},
	'adAccounts.deleteSandbox': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete an ad account and all the ads data associated with that account. A string message is returned indicating the status of the delete operation. Note: This endpoint is only allowed in the Pinterest API Sandbox (https://api-sandbox.pinterest.com/v5). Go to /docs/developer-tools/sandbox/ for more information.',
	},
	'adAccounts.get': {
		riskLevel: 'read',
		description:
			"Reads one ad account by id: name, owner (id and username), country, currency, time zone, the caller's permissions on it, and created and updated times.",
	},
	'adAccounts.getAnalytics': {
		riskLevel: 'read',
		description:
			"Get analytics for the specified `ad_account_id`, filtered by the specified options. - The token's user_account must either be the Owner of the specified ad account, or have one of the necessary roles granted to them via Business Access: Admin, Analyst, Campaign Manager. - If granularity is not HOUR, you can pull data from up to 90 days before the current date in UTC time, with a maximum time range of 90 days.",
	},
	'adAccounts.getAudienceInsightTypes': {
		riskLevel: 'read',
		description:
			'Get the scope and type of available audiences, which along with a date, is an audience that has recently had an interaction (referred to here as a type) on pins. Interacted pins can belong to at least the most common partner or Pinterest scopes. This means that user interactions made on advertiser or partner pins will have the partner scope. You can also have user interactions performed in general on Pinterest with the Pinterest scope.',
	},
	'adAccounts.getAudienceInsights': {
		riskLevel: 'read',
		description:
			"Get Audience Insights for an ad account. The response will return insights for 3 types of audiences: the ad account's engaged audience on Pinterest, the ad account's total audience on Pinterest and Pinterest's total audience. Learn more about Audience Insights.",
	},
	'adAccounts.getPinAnalytics': {
		riskLevel: 'read',
		description:
			"Get analytics for the pins given a campaign and pins in the specified `ad_account_id`, filtered by the specified options. - The token's user_account must either be the Owner of the specified ad account, or have one of the necessary roles granted to them via Business Access: Admin, Analyst, Campaign Manager.",
	},
	'adAccounts.getProductGroupAnalytics': {
		riskLevel: 'read',
		description:
			"Get analytics for the specified product groups in the specified `ad_account_id`, filtered by the specified options. - The token's user_account must either be the Owner of the specified ad account, or have one of the necessary roles granted to them via Business Access: Admin, Analyst, Campaign Manager. - If granularity is not HOUR, you can pull data from up to 90 days before the current date in UTC time, with a maximum time range of 90 days.",
	},
	'adAccounts.getPublisherBlocklist': {
		riskLevel: 'read',
		description:
			'Get the publisher blocklist for an ad account included in the offsite placement advertiser allowlist.',
	},
	'adAccounts.getTargetingAnalytics': {
		riskLevel: 'read',
		description:
			'Get targeting analytics for an ad account. For the requested account and metrics, the response will include the requested metric information (e.g. SPEND_IN_DOLLAR) for the requested target type (e.g. "age_bucket") for applicable values (e.g. "45-49"). * The token\'s user_account must either be the Owner of the specified ad account, or have one of the necessary roles granted to them via Business Access: Admin, Analyst, Campaign Manager.',
	},
	'adAccounts.getTermsOfService': {
		riskLevel: 'read',
		description:
			'Get the text of the terms of service and see whether the advertiser has accepted the terms of service.',
	},
	'adAccounts.list': {
		riskLevel: 'read',
		description:
			'Get a list of the ad_accounts that the "operation user_account" has access to. - This includes ad_accounts they own and ad_accounts that are owned by others who have granted them Business Access.',
	},
	'adAccounts.listEntityHistory': {
		riskLevel: 'read',
		description:
			"Closed beta. Reads the change history of an ad entity (`entity_id`, or several `entity_ids`) between `start_time` and `end_time` (Unix seconds): each change's time, entity type and name, operation, changed fields and the user who made it, with bookmark paging. Filter by `user_id_filter` or `field_filters`; `order` defaults to oldest first.",
	},
	'adAccounts.updatePublisherBlocklist': {
		riskLevel: 'write',
		description:
			'Replace the publisher blocklist for an ad account included in the offsite placement advertiser allowlist.',
	},
	'adGroups.create': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Create multiple new ad groups. All ads in a given ad group will have the same budget, bid, run dates, targeting, and placement (search, browse, other). For more information, click here. Notes: - `bid_in_micro_currency` and `budget_in_micro_currency` should be expressed in microcurrency amounts based on the currency field set in the advertiser's profile. Microcurrency is used to track very small transactions, based on the currency set in the advertiser's profile.",
	},
	'adGroups.downloadDynamicTitles': {
		riskLevel: 'read',
		description:
			'Get a presigned S3 download URL for the dynamic titles review CSV. Returns 400 if titles have not been generated yet.',
	},
	'adGroups.get': {
		riskLevel: 'read',
		description:
			'Reads one ad group by id: campaign, status, budget and bid in micro currency, bid strategy, billable event, start and end times, targeting spec, tracking URLs, and created and updated times.',
	},
	'adGroups.getAnalytics': {
		riskLevel: 'read',
		description:
			"Get analytics for the specified ad groups in the specified `ad_account_id`, filtered by the specified options. - The token's user_account must either be the Owner of the specified ad account, or have one of the necessary roles granted to them via Business Access: Admin, Analyst, Campaign Manager. - If granularity is not HOUR, you can pull data from up to 90 days before the current date in UTC time, with a maximum time range of 90 days.",
	},
	'adGroups.getAudienceSizing': {
		riskLevel: 'read',
		description:
			'Get potential audience size for an ad group with given targeting criteria. Potential audience size estimates the number of people you may be able to reach per month with your campaign. It is based on historical advertising data and the targeting criteria you select. It does not guarantee results or take into account factors such as bid, budget, schedule, seasonality or product experiments.',
	},
	'adGroups.getBidFloor': {
		riskLevel: 'read',
		description:
			"List bid floors for your campaign configuration. Bid floors are given in microcurrency values based on the currency in the bid floor specification. Microcurrency is used to track very small transactions, based on the currency set in the advertiser's profile. A microcurrency unit is 10^(-6) of the standard unit of currency selected in the advertiser's profile.",
	},
	'adGroups.getDynamicTitlesStatus': {
		riskLevel: 'read',
		description:
			'Get dynamic titles generation status for an ad group, including whether titles are ready for review and counts of generated and reviewed titles.',
	},
	'adGroups.getDynamicTitlesUploadUrl': {
		riskLevel: 'read',
		description:
			'Get a presigned S3 upload URL for the dynamic titles review CSV and a request_id for submission.',
	},
	'adGroups.getPublisherBlocklist': {
		riskLevel: 'read',
		description:
			'Get the publisher blocklist for an ad group whose owning ad account is included in the offsite placement advertiser allowlist.',
	},
	'adGroups.getTargetingAnalytics': {
		riskLevel: 'read',
		description:
			'Get targeting analytics for one or more ad groups. For the requested ad group(s) and metrics, the response will include the requested metric information (e.g. SPEND_IN_DOLLAR) for the requested target type (e.g. "age_bucket") for applicable values (e.g. "45-49"). - The token\'s user_account must either be the Owner of the specified ad account, or have one of the necessary roles granted to them via Business Access: Admin, Analyst, Campaign Manager.',
	},
	'adGroups.list': {
		riskLevel: 'read',
		description:
			'List ad groups based on provided campaign IDs or ad group IDs.(campaign_ids or ad_group_ids). Note: Provide only campaign_id or ad_group_id. Do not provide both.',
	},
	'adGroups.processDynamicTitles': {
		riskLevel: 'write',
		description:
			'Validate and process the uploaded dynamic titles review CSV. Returns validation errors if the CSV is invalid.',
	},
	'adGroups.update': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Updates up to 30 existing ad groups in one call; each item names its `id` and the fields to change (status, budget, bid, start and end times, targeting, tracking URLs). Only draft ad groups can change their billable event. Returns each updated ad group or the exception for it.',
	},
	'adGroups.updatePublisherBlocklist': {
		riskLevel: 'write',
		description:
			'Replace the publisher blocklist for an ad group whose owning ad account is included in the offsite placement advertiser allowlist.',
	},
	'ads.create': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Create multiple new ads. Request must contain ad_group_id, creative_type, and the source Pin pin_id.',
	},
	'ads.createPreview': {
		riskLevel: 'read',
		description:
			'Create an ad preview given an ad account ID and either an existing organic pin ID or the URL for an image to be used to create the Pin and the ad. If you are creating a preview from an existing Pin, that Pin must be promotable: that is, it must have a clickthrough link and meet other requirements. (See Ads Overview.) You can view the returned preview URL on a webpage or iframe for 7 days, after which the URL expires. Collection ads are not currently supported ad preview.',
	},
	'ads.get': {
		riskLevel: 'read',
		description:
			'Get a specific ad given the ad ID. If your pin is rejected, rejected_reasons will contain additional information from the Ad Review process. For more information about our policies and rejection reasons see the Pinterest advertising standards.',
	},
	'ads.getAnalytics': {
		riskLevel: 'read',
		description:
			"Get analytics for the specified ads in the specified `ad_account_id`, filtered by the specified options. - The token's user_account must either be the Owner of the specified ad account, or have one of the necessary roles granted to them via Business Access: Admin, Analyst, Campaign Manager. - The request must contain either ad_ids or both campaign_ids and pin_ids.",
	},
	'ads.getTargetingAnalytics': {
		riskLevel: 'read',
		description:
			'Get targeting analytics for one or more ads. For the requested ad(s) and metrics, the response will include the requested metric information (e.g. SPEND_IN_DOLLAR) for the requested target type (e.g. "age_bucket") for applicable values (e.g. "45-49"). * The token\'s user_account must either be the Owner of the specified ad account, or have one of the necessary roles granted to them via Business Access: Admin, Analyst, Campaign Manager.',
	},
	'ads.list': {
		riskLevel: 'read',
		description:
			'List ads that meet the filters provided: - Listed campaign ids or ad group ids or ad ids - Listed entity statuses If no filter is provided, all ads in the ad account are returned. Note: Provide only `campaign_id` or `ad_group_id` or `ad_id`. Do not provide more than one type. Review status is provided for each ad; if `review_status` is `REJECTED`, the `rejected_reasons` field will contain additional information. For more, see Pinterest advertising standards.',
	},
	'ads.update': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Updates up to 30 existing ads in one call; each item names its `id` and the fields to change (status, name, destination URL, deep links, CTA, tracking URLs). Returns each updated ad or the exception for it.',
	},
	'adsCredit.listDiscounts': {
		riskLevel: 'read',
		description:
			'Returns the list of discounts applied to the account. This endpoint might not be available to all apps.',
	},
	'adsCredit.redeem': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Redeem ads credit on behalf of the ad account id and apply it towards billing. This endpoint might not be available to all apps.',
	},
	'advancedAuction.getItems': {
		riskLevel: 'read',
		description:
			'Get the bid options for a batch of retail catalog items. The catalog must be owned by the "operation user_account". See detailed documentation here. By default, the "operation user_account" is the token user_account. Optional: Business Access: Specify an `ad_account_id` (obtained via List ad accounts) to use the owner of that ad_account as the "operation user_account".',
	},
	'advancedAuction.submitItems': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'This endpoint supports multiple operations on a set of one or more bid options (bid price and bid adjustments for targeting categories) for retail catalog items. These advanced auction settings are applied in campaigns using objective_type `CATALOG_SALES` and ad groups using bid_strategy_type `MAX_BID`. The catalog must be owned by the "operation user_account". See detailed documentation here. By default, the "operation user_account" is the token user_account.',
	},
	'advertiserEvents.create': {
		riskLevel: 'write',
		description:
			'Map advertiser defined events to standard events for the given ad account.',
	},
	'advertiserEvents.deleteMany': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Untrack advertiser defined events for the given ad account.',
	},
	'advertiserEvents.list': {
		riskLevel: 'read',
		description: 'Get advertiser defined events for the given ad account.',
	},
	'advertiserEvents.update': {
		riskLevel: 'write',
		description:
			'Update advertiser defined event names or mappings for the given ad account.',
	},
	'assetGroups.create': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Create a new asset group with the specified parameters. - An asset group is a custom group of assets based on how you would like to manage your accounts.',
	},
	'assetGroups.deleteMany': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes several asset groups of a business (`asset_groups_to_delete`, a list of ids) and returns the deleted ids plus an exception for each id that failed.',
	},
	'assetGroups.update': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Update a batch of asset groups with the specified parameters.',
	},
	'audiences.create': {
		riskLevel: 'write',
		description: 'Create a new audience for the ad account.',
	},
	'audiences.get': {
		riskLevel: 'read',
		description:
			'Reads one audience by id: name, type, status, size, the rule that defines it (customer list, engagement filters, visitor event), geography, data source and created time.',
	},
	'audiences.list': {
		riskLevel: 'read',
		description:
			"Lists the ad account's audiences (customer list, engagement, visitor and actalike): name, type, status (READY, INITIALIZING, TOO_SMALL), size, rule and created time, with bookmark paging. `ownership_type` filters by owner and `exclude_nca` leaves out new-customer-acquisition audiences.",
	},
	'audiences.listSharedAccounts': {
		riskLevel: 'read',
		description:
			'List all ad accounts and/or businesses that have access to a specific audience. The audience must be owned by the requesting ad account.',
	},
	'audiences.shareWithAdAccounts': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'From an ad account, share a specific audience with another ad account, or revoke access to a previously shared audience. Only the audience owner account can share the audience. The recipient ad account(s) must be in the same Pinterest Business Hierarchy as the business owner of the ad account. This endpoint is not available to all apps.',
	},
	'audiences.shareWithBusinesses': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'From an ad account, share a specific audience with a business account, or revoke access to a previously shared audience. Only the audience owner account can share the audience. The recipient business account must be in the same business hierarchy as the business owner of the ad account. This endpoint is not available to all apps.',
	},
	'audiences.update': {
		riskLevel: 'write',
		description: 'Update an existing audience for the ad account.',
	},
	'autoLocalization.create': {
		riskLevel: 'write',
		description:
			'Create an auto-localization config for a Pinterest international product catalog owned by the "operation user_account". - By default, the "operation user_account" is the token user_account. Optional: Business Access: Specify an `ad_account_id` (obtained via List ad accounts) to use the owner of that ad_account as the "operation user_account".',
	},
	'autoLocalization.get': {
		riskLevel: 'read',
		description:
			'Get a single auto-localization config owned by the "operation user_account". - By default, the "operation user_account" is the token user_account. Optional: Business Access: Specify an `ad_account_id` (obtained via List ad accounts) to use the owner of that ad_account as the "operation user_account". In order to do this, the token user_account must have one of the following Business Access roles on the ad_account: Owner, Admin, Catalogs Manager.',
	},
	'autoLocalization.listTranslations': {
		riskLevel: 'read',
		description:
			'List translations produced for an auto-localization config owned by the "operation user_account". - By default, the "operation user_account" is the token user_account. Optional: Business Access: Specify an `ad_account_id` (obtained via List ad accounts) to use the owner of that ad_account as the "operation user_account". In order to do this, the token user_account must have one of the following Business Access roles on the ad_account: Owner, Admin, Catalogs Manager.',
	},
	'autoLocalization.reviewTranslations': {
		riskLevel: 'write',
		description:
			'Approve or reject translations for an auto-localization config owned by the "operation user_account". This is a bulk operation scoped by target locales, merchant item ids, and/or current status. - By default, the "operation user_account" is the token user_account. Optional: Business Access: Specify an `ad_account_id` (obtained via List ad accounts) to use the owner of that ad_account as the "operation user_account".',
	},
	'autoLocalization.update': {
		riskLevel: 'write',
		description:
			'Update an auto-localization config owned by the "operation user_account". This is a full-state write (PUT semantics). - By default, the "operation user_account" is the token user_account. Optional: Business Access: Specify an `ad_account_id` (obtained via List ad accounts) to use the owner of that ad_account as the "operation user_account".',
	},
	'billing.downloadInvoice': {
		riskLevel: 'read',
		description:
			'Returns a `download_url` for one billing invoice of the ad account.',
	},
	'billing.listInvoices': {
		riskLevel: 'read',
		description:
			"Lists the ad account's billing invoices: billing period, amounts billed, discount, tax and net in micro currency, currency, document type, payment terms, status and due date, with bookmark paging. Filter by `status`, `document_type` or a due-date range (`start_due_date`, `end_due_date`, YYYY-MM-DD).",
	},
	'billing.listProfiles': {
		riskLevel: 'read',
		description:
			'Get billing profiles in the advertiser account. This endpoint might not be available to all apps.',
	},
	'boardSections.create': {
		riskLevel: 'write',
		description:
			'Create a board section on a board owned by the "operation user_account" - or on a group board that has been shared with this account. Optional: Business Access: Specify an ad_account_id to use the owner of that ad_account as the "operation user_account". - By default, the "operation user_account" is the token user_account.',
	},
	'boardSections.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a board section on a board owned by the "operation user_account" - or on a group board that has been shared with this account. Optional: Business Access: Specify an ad_account_id to use the owner of that ad_account as the "operation user_account". - By default, the "operation user_account" is the token user_account.',
	},
	'boardSections.list': {
		riskLevel: 'read',
		description:
			'Get a list of all board sections from a board owned by the "operation user_account" - or a group board that has been shared with this account. Optional: Business Access: Specify an ad_account_id to use the owner of that ad_account as the "operation user_account". - By default, the "operation user_account" is the token user_account.',
	},
	'boardSections.listPins': {
		riskLevel: 'read',
		description:
			'Get a list of the Pins on a board section of a board owned by the "operation user_account" - or on a group board that has been shared with this account. Optional: Business Access: Specify an ad_account_id to use the owner of that ad_account as the "operation user_account". - By default, the "operation user_account" is the token user_account.',
	},
	'boardSections.update': {
		riskLevel: 'write',
		description:
			'Update a board section on a board owned by the "operation user_account" - or on a group board that has been shared with this account. Optional: Business Access: Specify an ad_account_id to use the owner of that ad_account as the "operation user_account". - By default, the "operation user_account" is the token user_account.',
	},
	'boards.create': {
		riskLevel: 'write',
		description:
			'Create a board owned by the "operation user_account". Optional: Business Access: Specify an ad_account_id to use the owner of that ad_account as the "operation user_account". * By default, the "operation user_account" is the token user_account.',
	},
	'boards.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a board owned by the "operation user_account". * Optional: Business Access: Specify an ad_account_id to use the owner of that ad_account as the "operation user_account". * By default, the "operation user_account" is the token user_account.',
	},
	'boards.get': {
		riskLevel: 'read',
		description:
			'Get a board owned by the operation user_account - or a group board that has been shared with this account. * Optional: Business Access: Specify an ad_account_id to use the owner of that ad_account as the "operation user_account". * By default, the "operation user_account" is the token user_account.',
	},
	'boards.list': {
		riskLevel: 'read',
		description:
			'Get a list of the boards owned by the "operation user_account" + group boards where this account is a collaborator Optional: Business Access: Specify an ad_account_id to use the owner of that ad_account as the "operation user_account". Optional: Specify a privacy type (public, protected, or secret) to indicate which boards to return.',
	},
	'boards.listPins': {
		riskLevel: 'read',
		description:
			'Get a list of the Pins on a board owned by the "operation user_account" - or on a group board that has been shared with this account. - Optional: Business Access: Specify an ad_account_id to use the owner of that ad_account as the "operation user_account". - By default, the "operation user_account" is the token user_account.',
	},
	'boards.search': {
		riskLevel: 'read',
		description:
			'Search for boards for the "operation user_account". This includes boards of all board types. - By default, the "operation user_account" is the token user_account. If using Business Access: Specify an ad_account_id to use the owner of that ad_account as the "operation user_account". See Understanding Business Access for more information.',
	},
	'boards.update': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Update a board owned by the "operating user_account". * Optional: Business Access: Specify an ad_account_id to use the owner of that ad_account as the "operation user_account". * By default, the "operation user_account" is the token user_account.',
	},
	'bulk.createDownload': {
		riskLevel: 'write',
		description:
			'Create an asynchronous report that may include information on campaigns, ad groups, product groups, ads, keywords, schedules, labels, and/or entity change history; can filter by campaigns. Though the entities may be active, archived, or paused, only active entities will return data. When `ENTITY_HISTORY` is requested, the report returns audit-log change events for the ad account regardless of entity status.',
	},
	'bulk.get': {
		riskLevel: 'read',
		description:
			'Get the status of a bulk request by `request_id`, along with a download URL that will allow you to download the new or updated entity data (campaigns, ad groups, product groups, ads, schedules, keywords) or entity change history.',
	},
	'bulk.upsert': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Either create or update any combination of campaigns, ad groups, product groups, ads, keywords, schedules, or labels. Note that this request will be processed asynchronously; the response will include a `request_id` that can be used to obtain the status of the request.',
	},
	'businessAssets.list': {
		riskLevel: 'read',
		description:
			'Get all the assets the requesting business has access to. This includes assets the business owns and assets the business has access to through partnerships.',
	},
	'businessAssets.listMembers': {
		riskLevel: 'read',
		description:
			'Get all the members the requesting business has granted access to on the given asset.',
	},
	'businessAssets.listPartners': {
		riskLevel: 'read',
		description:
			'Get all the partners the requesting business has granted access to on the given asset. Note: If the asset has been shared with you, an empty array will be returned. This is because an asset shared with you cannot be shared with a different partner.',
	},
	'businessAudiences.list': {
		riskLevel: 'read',
		description:
			'Lists the audiences other businesses have shared with this business: name, type, status, size, rule and created time, with bookmark paging.',
	},
	'businessAudiences.listSharedAccounts': {
		riskLevel: 'read',
		description:
			'List all ad accounts and/or businesses that have access to a specific audience. The audience must either be owned by an ad account in the requesting business, or it must have been shared with the requesting business. If the requesting business is not the owner of the audience, only ad accounts owned by the requesting business will be returned.',
	},
	'businessAudiences.shareWithAdAccounts': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'From a business, share a specific audience with other ad account(s), or revoke access to a previously shared audience. - If the business is the owner of the audience, it can share with any ad account within the same business hierarchy. - If the business is the recipient of the audience, it can share with any of its owned ad accounts. This endpoint is not available to all apps.',
	},
	'businessAudiences.shareWithBusinesses': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'From a business, share a specific audience with another business account, or revoke access to a previously shared audience. Only the audience owner can share the audience with other businesses, and the recipient business must be within the same business hierarchy. This endpoint is not available to all apps.',
	},
	'businessHierarchy.createBrandAccount': {
		riskLevel: 'write',
		description:
			'Create a Brand Account that will be a child business of a business hierarchy. Request must contain name, username, and country.',
	},
	'businessHierarchy.updateBrandAccount': {
		riskLevel: 'write',
		description:
			'Updates a brand account in a business hierarchy: name, about text, profile image, public contact email and phone, country, profile address and whether it shows, and impressum URL (required in DE/AT/CH). Returns the updated brand account.',
	},
	'businessInvites.assignAssets': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Assign asset permissions information to an existing invite/request. Can be used to: - Request access to a partner\'s asset. Note: This is only for when no existing partnership exists. If an existing partnership exists, use "Create a request to access an existing partner\'s assets" to request access to your partner\'s assets. - invite_type="PARTNER_REQUEST" - Invite a partner to access your business assets. Note: This is only for when there is no existing partnership.',
	},
	'businessInvites.cancel': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Cancels membership or partnership invites and requests the business sent (`invite_ids`) and returns each cancelled invite or the exception for it.',
	},
	'businessInvites.create': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Create batch invites or requests. Can create batch invites or requests as described below. - Invite members to join the business. This would required specifying the following: - invite_type="MEMBER_INVITE" - business_role="EMPLOYEE" OR business_role="BIZ_ADMIN" (To learn more about business roles, visit https://help.pinterest.com/en/business/article/profile-permissions-in-business-access.) - members - Invite partners to access your business assets.',
	},
	'businessInvites.list': {
		riskLevel: 'read',
		description:
			'Get the membership/partnership invites and/or requests for the authorized user.',
	},
	'businessInvites.respond': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Accepts or declines invites or requests sent to the connected user: each item names its `invite_id` and `accept_invite` (true or false), optionally with asset permissions. Returns each invite or the exception for it.',
	},
	'businessMembers.deleteAssetAccess': {
		riskLevel: 'destructive',
		irreversible: true,
		description: "Terminate multiple members' access to an asset.",
	},
	'businessMembers.deleteMany': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Terminate memberships between the specified members and your business.',
	},
	'businessMembers.list': {
		riskLevel: 'read',
		description:
			"Get all members of the specified business. The return response will include the member's business_role and assets they have access to if assets_summary=TRUE.",
	},
	'businessMembers.listAssets': {
		riskLevel: 'read',
		description:
			'Get assets on which you assigned asset permissions to the given member. Can be used to: - get all assets, regardless of asset type or - get assets of one asset type by using the asset_type query. The return response will include the permissions the member has to that asset and the asset type.',
	},
	'businessMembers.update': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Changes members' roles in the business: each item names its `member_id` and `business_role`, EMPLOYEE (sees only the assets assigned to them) or BIZ_ADMIN (full control of roles, employees, partners and asset access).",
	},
	'businessMembers.updateAssetAccess': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Grant multiple members access to assets and/or update multiple member's exisiting permissions to an asset. Note: Not all listed permissions are applicable to each asset type. For example, PROFILE_PUBLISHER would not be applicable to an asset of type AD_ACCOUNT. The permission level PROFILE_PUBLISHER is only available to an asset of the type PROFILE.",
	},
	'businessPartners.deleteAssetAccess': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Terminate multiple partners' access to an asset. If - partner_type=INTERNAL: You will terminate a partner's asset access to your business assets. - partner_type=EXTERNAL: You will terminate your own access to your partner's business assets.",
	},
	'businessPartners.deleteMany': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Terminate partnerships between the specified partners and your business. Note: You may only batch terminate partners of the same partner type.',
	},
	'businessPartners.list': {
		riskLevel: 'read',
		description:
			"Get all partners of the specified business. If the assets_summary=TRUE and: - partner_type=INTERNAL, the business assets returned are your business assets the partner has access to. - partner_type=EXTERNAL, the business assets returned are your partner's business assets the partner has granted you access to.",
	},
	'businessPartners.listAssets': {
		riskLevel: 'read',
		description:
			"Can be used to get the business assets your partner has granted you access to or the business assets you have granted your partner access to. If you specify: - partner_type=INTERNAL, you will retrieve your business assets that the partner has access to. - partner_type=EXTERNAL, you will retrieve the partner's business assets that the partner has granted you access to.",
	},
	'businessPartners.requestAssetAccess': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Create a request to access an existing partner's assets with the specified permissions. The request will be sent to the partner for approval. The assets that can be requested are ad accounts and profiles.",
	},
	'businessPartners.updateAssetAccess': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Grant multiple partners access to assets and/or update multiple partner's exisiting permissions to an asset. If your partner already had permissions on the asset, they will be overriden with the new permissions you assign to them. To learn more about permission levels, visit https://help.pinterest.com/en/business/article/business-manager-overview Note: Not all listed permissions are applicable to each asset type.",
	},
	'businesses.getAggregatedTimeline': {
		riskLevel: 'read',
		description:
			'This endpoint is currently in beta and not available to all apps. Get aggregated analytics across business entities over a timeline.',
	},
	'businesses.getAnalytics': {
		riskLevel: 'read',
		description:
			'This endpoint is currently in beta and not available to all apps. Get analytics broken down by the requested entity type per entity over the requested time window.',
	},
	'businesses.listEmployers': {
		riskLevel: 'read',
		description:
			"Lists the businesses the connected user works for: the business, the user's role (EMPLOYEE, BIZ_ADMIN or PARTNER), partner type and when the relationship began, with an assets summary of the ad accounts and profiles they can reach (`assets_summary`, default true) and bookmark paging.",
	},
	'businesses.updateSystemUser': {
		riskLevel: 'write',
		description: 'Update a system user information such as name.',
	},
	'campaigns.create': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Create multiple new campaigns. Every campaign has its own campaign_id and houses one or more ad groups, which contain one or more ads. For more, see Set up your campaign. Campaign objective types are changing! As part of objective simplification, `WEB_CONVERSION` and `CATALOG_SALES` objectives are being deprecated and replaced by `SALES` and `LEADS`.',
	},
	'campaigns.createAdPreview': {
		riskLevel: 'read',
		description:
			'Create ad preview records for one or more ad groups that can be shared. Each ad group is processed independently; individual failures do not block other previews.',
	},
	'campaigns.deleteAdPreview': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete ad preview records for one or more ad groups. All ad groups are validated before deleting any records.',
	},
	'campaigns.get': {
		riskLevel: 'read',
		description:
			'Reads one campaign by id: name, status, objective type, lifetime and daily spend caps, budget optimization, bid options, start and end times, tracking URLs, and created and updated times.',
	},
	'campaigns.getAdPreview': {
		riskLevel: 'read',
		description:
			'Fetch ad preview records for one or more ad groups. Returns all active previews associated with the provided ad group IDs.',
	},
	'campaigns.getAnalytics': {
		riskLevel: 'read',
		description:
			"Get analytics for the specified campaigns in the specified `ad_account_id`, filtered by the specified options. - The token's user_account must either be the Owner of the specified ad account, or have one of the necessary roles granted to them via Business Access: Admin, Analyst, Campaign Manager. - If granularity is not HOUR, you can pull data from up to 90 days before the current date in UTC time, with a maximum time range of 90 days.",
	},
	'campaigns.getDeliveryEstimates': {
		riskLevel: 'read',
		description:
			'Get delivery estimates for an ads campaign This endpoint is currently in beta and is not available to all apps.',
	},
	'campaigns.getTargetingAnalytics': {
		riskLevel: 'read',
		description:
			'Get targeting analytics for one or more campaigns. For the requested account and metrics, the response will include the requested metric information (e.g. SPEND_IN_DOLLAR) for the requested target type (e.g. "age_bucket") for applicable values (e.g. "45-49"). * The token\'s user_account must either be the Owner of the specified ad account, or have one of the necessary roles granted to them via Business Access: Admin, Analyst, Campaign Manager.',
	},
	'campaigns.list': {
		riskLevel: 'read',
		description:
			"Get a list of the campaigns in the specified `ad_account_id`, filtered by the specified options. - The token's user_account must either be the Owner of the specified ad account, or have one of the necessary roles granted to them via Business Access: Admin, Analyst, Campaign Manager.",
	},
	'campaigns.update': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Update multiple ad campaigns based on campaign_ids. Campaign objective types are changing! As part of objective simplification, `WEB_CONVERSION` and `CATALOG_SALES` objectives are being deprecated and replaced by `SALES` and `LEADS`. A new optional `intended_promotion_type` parameter is also being introduced, allowing you to create ads from either Pins or product catalog under the `SALES` and `CONSIDERATION` objectives.',
	},
	'catalogFeeds.create': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Create a new feed owned by the "operation user_account". - By default, the "operation user_account" is the token user_account. Please, be aware that "default_country" and "default_locale" are not required in the spec for forward compatibility but for now the API will not accept requests without those fields. Optional: Business Access: Specify an `ad_account_id` (obtained via List ad accounts) to use the owner of that ad_account as the "operation user_account".',
	},
	'catalogFeeds.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a feed owned by the "operation user_account". - By default, the "operation user_account" is the token user_account. Optional: Business Access: Specify an `ad_account_id` (obtained via List ad accounts) to use the owner of that ad_account as the "operation user_account". In order to do this, the token user_account must have one of the following Business Access roles on the ad_account: Owner, Admin, Catalogs Manager.',
	},
	'catalogFeeds.get': {
		riskLevel: 'destructive',
		description:
			'Get a single feed owned by the "operation user_account". - By default, the "operation user_account" is the token user_account. Optional: Business Access: Specify an `ad_account_id` (obtained via List ad accounts) to use the owner of that ad_account as the "operation user_account". In order to do this, the token user_account must have one of the following Business Access roles on the ad_account: Owner, Admin, Catalogs Manager.',
	},
	'catalogFeeds.ingest': {
		riskLevel: 'write',
		description:
			'Ingest items for a given feed owned by the "operation user_account". Optional: Business Access: Specify an `ad_account_id` (obtained via List ad accounts) to use the owner of that ad_account as the "operation user_account". In order to do this, the token user_account must have one of the following Business Access roles on the ad_account: Owner, Admin, Catalogs Manager. Learn more Note: This endpoint is restricted to a specific group of users.',
	},
	'catalogFeeds.list': {
		riskLevel: 'destructive',
		description:
			'Fetch feeds owned by the "operation user_account". - By default, the "operation user_account" is the token user_account. Optional: Business Access: Specify an `ad_account_id` (obtained via List ad accounts) to use the owner of that ad_account as the "operation user_account". In order to do this, the token user_account must have one of the following Business Access roles on the ad_account: Owner, Admin, Catalogs Manager.',
	},
	'catalogFeeds.listProcessingResults': {
		riskLevel: 'read',
		description:
			'Fetch a feed processing results owned by the "operation user_account". Please note that for now the bookmark parameter is not functional and only the first page will be available until it is implemented in some release in the near future. - By default, the "operation user_account" is the token user_account. Optional: Business Access: Specify an `ad_account_id` (obtained via List ad accounts) to use the owner of that ad_account as the "operation user_account".',
	},
	'catalogFeeds.update': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Update a feed owned by the "operation user_account". - By default, the "operation user_account" is the token user_account. Optional: Business Access: Specify an `ad_account_id` (obtained via List ad accounts) to use the owner of that ad_account as the "operation user_account". In order to do this, the token user_account must have one of the following Business Access roles on the ad_account: Owner, Admin, Catalogs Manager.',
	},
	'catalogItems.getBatch': {
		riskLevel: 'read',
		description:
			'Get a single catalogs items batch owned by the "operating user_account". See detailed documentation here. - By default, the "operation user_account" is the token user_account. Optional: Business Access: Specify an `ad_account_id` (obtained via List ad accounts) to use the owner of that ad_account as the "operation user_account". In order to do this, the token user_account must have one of the following Business Access roles on the ad_account: Owner, Admin, Catalogs Manager.',
	},
	'catalogItems.list': {
		riskLevel: 'read',
		description:
			'Get the items of the catalog owned by the "operation user_account". See detailed documentation here. - By default, the "operation user_account" is the token user_account. Optional: Business Access: Specify an `ad_account_id` (obtained via List ad accounts) to use the owner of that ad_account as the "operation user_account". In order to do this, the token user_account must have one of the following Business Access roles on the ad_account: Owner, Admin, Catalogs Manager.',
	},
	'catalogItems.listIssues': {
		riskLevel: 'read',
		description:
			'List item validation issues for a given feed processing result owned by the "operation user_account". Up to 20 random samples of affected items are returned for each error and warning code. Please note that for now query parameters \'item_numbers\' and \'item_validation_issue\' cannot be used simultaneously until it is implemented in some release in the future. - By default, the "operation user_account" is the token user_account.',
	},
	'catalogItems.runBatch': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'This endpoint supports multiple operations on a set of one or more catalog items owned by the "operation user_account". See detailed documentation here. - By default, the "operation user_account" is the token user_account. Optional: Business Access: Specify an `ad_account_id` (obtained via List ad accounts) to use the owner of that ad_account as the "operation user_account".',
	},
	'catalogReports.create': {
		riskLevel: 'write',
		description:
			'Async request to create a report of the catalog owned by the "operation user_account". This endpoint generates a report upon receiving the first approved request of the day. Any following requests with identical parameters will yield the same report even if data has changed. - By default, the "operation user_account" is the token user_account.',
	},
	'catalogReports.get': {
		riskLevel: 'read',
		description:
			'This returns a URL to a report given a token returned from Build catalogs report. You can use the URL to download the report. - By default, the "operation user_account" is the token user_account. Optional: Business Access: Specify an `ad_account_id` (obtained via List ad accounts) to use the owner of that ad_account as the "operation user_account".',
	},
	'catalogReports.getStats': {
		riskLevel: 'read',
		description:
			'List aggregated numbers of issues for a catalog owned by the "operation user_account". - By default, the "operation user_account" is the token user_account. Optional: Business Access: Specify an `ad_account_id` (obtained via List ad accounts) to use the owner of that ad_account as the "operation user_account". In order to do this, the token user_account must have one of the following Business Access roles on the ad_account: Owner, Admin, Catalogs Manager.',
	},
	'catalogs.create': {
		riskLevel: 'write',
		description:
			'Create a new catalog owned by the "operation user_account". - By default, the "operation user_account" is the token user_account. Optional: Business Access: Specify an ad_account_id (obtained via List ad accounts) to use the owner of that ad_account as the "operation user_account". In order to do this, the token user_account must have one of the following Business Access roles on the ad_account: Owner, Admin, Catalogs Manager.',
	},
	'catalogs.deleteCountryLocaleMapping': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete (soft-clear) the country/locale mapping for a Pinterest international product catalog owned by the "operation user_account". The mapping is cleared in place; the underlying catalog and items are preserved. - By default, the "operation user_account" is the token user_account. Optional: Business Access: Specify an `ad_account_id` (obtained via List ad accounts) to use the owner of that ad_account as the "operation user_account".',
	},
	'catalogs.getCountryLocaleMapping': {
		riskLevel: 'read',
		description:
			'Get the country/locale mapping for a Pinterest international product catalog owned by the "operation user_account". - By default, the "operation user_account" is the token user_account. Optional: Business Access: Specify an `ad_account_id` (obtained via List ad accounts) to use the owner of that ad_account as the "operation user_account".',
	},
	'catalogs.list': {
		riskLevel: 'read',
		description:
			'Fetch catalogs owned by the "operation user_account". - By default, the "operation user_account" is the token user_account. Optional: Business Access: Specify an ad_account_id (obtained via List ad accounts) to use the owner of that ad_account as the "operation user_account". In order to do this, the token user_account must have one of the following Business Access roles on the ad_account: Owner, Admin, Catalogs Manager. Learn more.',
	},
	'catalogs.listFilterValues': {
		riskLevel: 'read',
		description:
			'Get the available filter attributes and values associated with a given feed or catalog owned by the "operation user_account". - By default, the "operation user_account" is the token user_account. - `country`, `language`, and `feed_id` are only used in retail catalogs. - Note: It is not guaranteed that all available filter values will be returned. Instead this endpoint will return values from a sample of up to 1000 items.',
	},
	'catalogs.replaceCountryLocaleMapping': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Replace the country/locale mapping for a Pinterest international product catalog owned by the "operation user_account". The supplied `country_to_locales` payload replaces any existing mapping in full (PUT semantics). - By default, the "operation user_account" is the token user_account. Optional: Business Access: Specify an `ad_account_id` (obtained via List ad accounts) to use the owner of that ad_account as the "operation user_account".',
	},
	'catalogs.update': {
		riskLevel: 'write',
		description:
			'Update default country and locale on an existing RETAIL catalog owned by the "operation user_account" for international (INTL) supplemental feeds (M2.1). Both `country` and `locale` must be sent together; partial updates with only one field are not supported. `catalog_type` must match the existing catalog (currently only `RETAIL` is supported for INTL localization). - By default, the "operation user_account" is the token user_account.',
	},
	'conversionDeletionRequests.create': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'This endpoint is currently in beta and not available to all apps. Create a request to delete conversion data for a list of user emails and/or EPIKs, limited to the specified `ad_account_id`. After 72 hours the request is processed and submitted to our deletion process. Then the deletion process ensures deletion within a 30 days period, once the request is submitted to the deletion process it cannot be canceled.',
	},
	'conversionDeletionRequests.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'This endpoint is currently in beta and not available to all apps. Delete a conversion deletion request from `ad_account_id` with `request_id`. This will cancel the request and prevent it from being processed. This can only be done if the request is in the `PENDING` status and before the 72 hours mark.',
	},
	'conversionDeletionRequests.get': {
		riskLevel: 'read',
		description:
			'This endpoint is currently in beta and not available to all apps. Get a single conversion deletion request from `ad_account_id` with `request_id`.',
	},
	'conversionDeletionRequests.list': {
		riskLevel: 'read',
		description:
			'This endpoint is currently in beta and not available to all apps. Get a list of the conversion deletion requests for the specified `ad_account_id`.',
	},
	'conversionSegments.create': {
		riskLevel: 'write',
		description:
			'This endpoint is currently in beta and not available to all apps. Create a conversion segment.',
	},
	'conversionSegments.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes a conversion segment from the ad account and returns the deleted segment.',
	},
	'conversionSegments.update': {
		riskLevel: 'write',
		description:
			'Updates a conversion segment: its name, conversion types, and the products it covers (`product_ids`, or `catalog_id` with `filters`). Returns the updated segment.',
	},
	'conversionTags.create': {
		riskLevel: 'write',
		description:
			"Create a conversion tag, also known as Pinterest tag, with the option to enable enhanced match. The Pinterest Tag tracks actions people take on the ad account's website after they view the ad account's ad on Pinterest. The advertiser needs to customize this tag to track conversions. For more information, see: Set up the Pinterest tag Pinterest Tag Enhanced match.",
	},
	'conversionTags.get': {
		riskLevel: 'read',
		description: 'Get information about an existing conversion tag.',
	},
	'conversionTags.list': {
		riskLevel: 'read',
		description: 'List conversion tags associated with an ad account.',
	},
	'conversionTags.listOcpmEligible': {
		riskLevel: 'read',
		description: 'Get Ocpm eligible conversion tag events for an ad account.',
	},
	'conversionTags.listPageVisit': {
		riskLevel: 'read',
		description: 'Get all page visit conversion tag events for an ad account.',
	},
	'conversions.getEventQualityScore': {
		riskLevel: 'read',
		description:
			'Get the Event Quality Score (EQS) of your conversion signals. Event Quality Score indicates how effective the customer information and event insights (metadata) passed with your web, app and offline conversion events may be at matching to a Pinterest user.',
	},
	'conversions.sendEvents': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'The Pinterest API offers advertisers a way to send Pinterest their conversion information (including web conversions, in-app conversions, or even offline conversions) based on their `ad_account_id`. The request body should be a JSON object. - This endpoint requires an `access_token` be generated through Ads Manager. Review the Conversions Guide for more details. (Note that the authorization header required is `Authorization: Bearer `).',
	},
	'customerLists.create': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Create a customer list from your records (hashed or plain-text email addresses, or hashed MAIDs or IDFAs). A customer list is one of the four types of Pinterest audiences: for more information, see Audience targeting or the Audiences section of the ads management guide. Please review our requirements for what type of information is allowed when uploading a customer list.',
	},
	'customerLists.createUpload': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Create a customer list upload request for multipart S3 upload. Note: Each part must be at least 5mb; however the last part can be any size greater than 0. Clients with smaller files can request a single part count. This minimal part size restriction is defined by the AWS S3 API. Please review the update customer list endpoint documentation for additional information.',
	},
	'customerLists.get': {
		riskLevel: 'read',
		description: 'Gets a specific customer list given the customer list ID.',
	},
	'customerLists.getUpload': {
		riskLevel: 'read',
		description: 'Get the metadata for a given upload by its ID.',
	},
	'customerLists.list': {
		riskLevel: 'read',
		description:
			'Get a set of customer lists including id and name based on the filters provided. (Customer lists are a type of audience.) For more information, see Audience targeting or the Audiences section of the ads management guide.',
	},
	'customerLists.runUpload': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Starts processing a customer list upload (adding or removing records) and returns its state with record and error counts. The call takes no body.',
	},
	'customerLists.update': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Append or remove records to/from an existing customer list. (A customer list is one of the four types of Pinterest audiences.) When you add records to an existing customer list, the system scans the additions for existing Pinterest accounts; those are the records that will be added to your "CUSTOMER_LIST" audience. Your original list of records to add will be deleted when the matching process is complete.',
	},
	'customerSegments.create': {
		riskLevel: 'write',
		description:
			'Customer segments allow advertisers to define existing customers for Pinterest Performance+ campaigns. Customer segments are made up of audience lists.',
	},
	'customerSegments.list': {
		riskLevel: 'read',
		description:
			'Get a list of the customer segments in the specified `ad_account_id`.',
	},
	'customerSegments.update': {
		riskLevel: 'write',
		description:
			'Update the customer segment given advertiser ID and customer segment ID.',
	},
	'keywords.create': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Create keywords for the following entity types (advertiser, campaign, ad group, or ad). For more information, see Keyword targeting. Notes: - Advertisers and campaigns can only be assigned keywords with excluding (`_NEGATIVE`). - All keyword match types are available for ad groups. For more information on match types, see match type enums. Returns: - A successful call returns an object containing an array of new keyword objects and an empty `errors` object array.',
	},
	'keywords.getCountryMetrics': {
		riskLevel: 'read',
		description:
			'See keyword metrics for a specified country, aggregated across all of Pinterest. (Definitions are available from the "Get delivery metrics definitions" API endpoint).',
	},
	'keywords.list': {
		riskLevel: 'read',
		description:
			'Get a list of keywords based on the filters provided. If no filter is provided, it will default to the `ad_account_id` filter, which means it will only return keywords that specifically have `parent_id` set to the `ad_account_id`. Note: Keywords can have `ad_account_ids`, `campaign_ids`, and `ad_group_ids` set as their `parent_ids`. Keywords created through Ads Manager will have their `parent_id` set to an `ad_group_id`, not `ad_account_id`.',
	},
	'keywords.update': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Update one or more keywords' bid and archived fields. Archiving a keyword effectively deletes it - keywords no longer receive metrics and are no longer visible within the parent entity's keywords list.",
	},
	'labels.apply': {
		riskLevel: 'write',
		description:
			'Closed beta Apply a label to one or more campaigns. Future releases may support labels for other entities in addition to campaigns. Currently, you can apply brand and custom labels. Future releases will provide more options. Note: You can only apply one brand label to a campaign. You can apply up to 30 custom labels to a campaign.',
	},
	'labels.create': {
		riskLevel: 'write',
		description:
			'Closed beta Apply one or more labels to a campaign. Future releases may support labels for other entities. Currently, you can apply brand and custom labels. Future releases will provide more options. Note: You can only apply one brand label to a campaign. You can apply 30 custom labels to a campaign.',
	},
	'labels.list': {
		riskLevel: 'read',
		description:
			'Closed beta See a list of labels for assets that your account owns, and filter the list by different criteria. If no filter is provided, it will default to labels associated with the ad account id.',
	},
	'labels.remove': {
		riskLevel: 'write',
		description: 'Closed beta Remove a label from one or more entities.',
	},
	'labels.update': {
		riskLevel: 'write',
		description: 'Closed beta Change the properties of one or more labels.',
	},
	'leadForms.create': {
		riskLevel: 'write',
		description:
			"This feature is currently in beta and not available to all apps, if you're interested in joining the beta, please reach out to your Pinterest account manager. Create lead forms. Lead forms are used in lead ads and allow you to control what text appears on the lead form's description, questions and confirmation sections. For more, see Lead ads.",
	},
	'leadForms.createTest': {
		riskLevel: 'write',
		description:
			'Create lead form test data based on the list of answers provided as part of the body. - List of answers should follow the questions creation order.',
	},
	'leadForms.get': {
		riskLevel: 'read',
		description:
			"This feature is currently in beta and not available to all apps, if you're interested in joining the beta, please reach out to your Pinterest account manager. Gets a lead form given it's ID. It must also be associated with the provided ad account ID. For more, see Lead ads.",
	},
	'leadForms.list': {
		riskLevel: 'read',
		description:
			"This feature is currently in beta and not available to all apps, if you're interested in joining the beta, please reach out to your Pinterest account manager. List lead forms associated with an ad account ID. For more, see Lead ads.",
	},
	'leadForms.update': {
		riskLevel: 'write',
		description:
			"This feature is currently in beta and not available to all apps, if you're interested in joining the beta, please reach out to your Pinterest account manager. Update lead forms. Lead ads help you reach people who are actively looking for, and interested in, your goods and services. The lead form can be associated with an ad to allow people to fill out the form. For more, see Lead ads.",
	},
	'leadSubscriptions.create': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Create a lead ads webhook subscription. Subscriptions allow Pinterest to deliver lead data from Ads Manager directly to the subscriber. Subscriptions can exist for a specific lead form or at ad account level. - Only requests for the OWNER or ADMIN of the ad_account will be allowed. - Advertisers can set up multiple integrations using ad_account_id + lead_form_id but only one integration per unique records. - For data security, egress lead data is encrypted with AES-256-GCM.',
	},
	'leadSubscriptions.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Delete an existing lead ads webhook subscription by ID. - Only requests for the OWNER or ADMIN of the ad_account will be allowed.'.",
	},
	'leadSubscriptions.get': {
		riskLevel: 'destructive',
		description:
			"Get an existing lead ads webhook subscription by ID. - Only requests for the OWNER or ADMIN of the ad_account will be allowed.'.",
	},
	'leadSubscriptions.list': {
		riskLevel: 'destructive',
		description:
			"Get the advertiser's list of lead ads subscriptions. Only requests for the OWNER or ADMIN of the ad_account will be allowed.",
	},
	'leadsExports.create': {
		riskLevel: 'write',
		description:
			"This feature is currently in beta and not available to all apps. If you're interested in joining the beta, please reach out to your Pinterest account manager. Create an export of leads collected from a lead ad. This returns a `leads_export_id` token that you can use to download the export when it is ready. Note: Lead ad data will be available up to 30 days after the lead has been submitted. For more, see Lead ads.",
	},
	'leadsExports.get': {
		riskLevel: 'read',
		description:
			"This feature is currently in beta and not available to all apps. If you're interested in joining the beta, please reach out to your Pinterest account manager. Get the export of leads collected from a lead ad. This returns a URL to a list of lead export given a lead_export_id token returned from the create a lead export call. You can use the URL to download the report. Note: Lead ad data will be available up to 30 days after the lead has been submitted. For more, see Lead ads.",
	},
	'localInventory.query': {
		riskLevel: 'read',
		description:
			'Get local inventory items for a catalog owned by the "operation user_account". - Must provide an array of {item_id, store_code} pairs in item filters to identify local inventory items. - By default, the "operation user_account" is the token user_account. Optional: Business Access: Specify an ad_account_id (obtained via List ad accounts) to use the owner of that ad_account as the "operation user_account".',
	},
	'localInventory.runBatch': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Managing local inventory information in batches supporting CREATE, UPDATE, UPSERT, DELETE operations. Up to 1000 items per request to match catalogs/items. - Must provide both item_id and store_code to identify a local inventory item. - By default, the "operation user_account" is the token user_account. Optional: Business Access: Specify an ad_account_id (obtained via List ad accounts) to use the owner of that ad_account as the "operation user_account".',
	},
	'localStores.create': {
		riskLevel: 'write',
		description:
			'Create a local store for a catalog owned by the "operation user_account". - By default, the "operation user_account" is the token user_account. - Supports optional filtering by store codes. Optional: Business Access: Specify an ad_account_id (obtained via List ad accounts) to use the owner of that ad_account as the "operation user_account".',
	},
	'localStores.deleteMany': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete multiple local stores for a catalog owned by the "operation user_account". - By default, the "operation user_account" is the token user_account. - Supports optional filtering by store codes. Optional: Business Access: Specify an ad_account_id (obtained via List ad accounts) to use the owner of that ad_account as the "operation user_account".',
	},
	'localStores.list': {
		riskLevel: 'read',
		description:
			'Fetch local stores for a catalog owned by the "operation user_account". - By default, the "operation user_account" is the token user_account. - Supports optional filtering by store codes. Optional: Business Access: Specify an ad_account_id (obtained via List ad accounts) to use the owner of that ad_account as the "operation user_account".',
	},
	'localStores.update': {
		riskLevel: 'write',
		description:
			'Update a local store for a catalog owned by the "operation user_account". - By default, the "operation user_account" is the token user_account. - Supports optional filtering by store codes. Optional: Business Access: Specify an ad_account_id (obtained via List ad accounts) to use the owner of that ad_account as the "operation user_account".',
	},
	'media.get': {
		riskLevel: 'read',
		description:
			'Get details for a registered media upload, including its current status. Learn more about video Pin creation.',
	},
	'media.list': {
		riskLevel: 'read',
		description:
			'List media uploads filtered by given parameters. Learn more about video Pin creation.',
	},
	'media.registerUpload': {
		riskLevel: 'write',
		description:
			"Register your intent to upload media. The response includes all of the information needed to upload the media to Pinterest. To upload the media, make an HTTP POST request (using `curl`, for example) to `upload_url` using the `Content-Type` header value. Send the media file's contents as the request's `file` parameter and also include all of the parameters from `upload_parameters`. Learn more about video Pin creation.",
	},
	'mediaLibrary.create': {
		riskLevel: 'write',
		description:
			'Create one or more media library assets for a business. Assets are reusable image or video creatives at the business level, not Pins. Use them later in ads without creating a Pin first. Before creating a media library asset: - Register the media upload. - Upload the asset file to the Pinterest Media AWS bucket using the URL and metadata returned to you in the preceding step. - Confirm the upload. Get detailed steps for uploading assets.',
	},
	'mediaLibrary.deleteMany': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete one or more media library assets for a business. Assets are reusable image or video creatives at the business level, not Pins. At most 100 assets per request. Duplicate IDs in the same request are counted once, and an ID that is already deleted counts as a success. After a successful delete, GET for that `asset_id` returns 404.',
	},
	'mediaLibrary.get': {
		riskLevel: 'read',
		description:
			'Get a single media library asset for a business. Assets are reusable image or video creatives at the business level, not Pins. Use this to retrieve one asset from Media library. The asset must belong to the owner business in the path. The response is an `IMAGE` or `VIDEO` asset. Access requires the token user to be the business owner or to have a Business Access role with media library read access: Admin, Campaign Manager, Analyst, Profile Publisher, or Restricted Owner.',
	},
	'mediaLibrary.list': {
		riskLevel: 'read',
		description:
			'Get media library assets for a business. Assets are reusable image or video creatives at the business level, not Pins. Use this to browse, search, and filter assets from Media library. Results are paginated. The default `page_size` is 25 and the maximum is 250. When more assets remain, the response includes a `pagination_token`; pass it back unchanged to fetch the next page. A request whose filters match nothing returns HTTP 200 with an empty `assets` array, not a 404.',
	},
	'mediaLibrary.update': {
		riskLevel: 'write',
		description:
			'Edit one or more media library assets for a business. Assets are reusable image or video creatives at the business level, not Pins. Use this to rename assets and update their tags in Media library. This does not replace the image or video file. The editable fields are `name` and `tags`. Omitting a field, or sending it as `null`, leaves it unchanged. To change tags, send the full replacement list; send an empty list (`[]`) to remove all tags.',
	},
	'merchants.getStatus': {
		riskLevel: 'read',
		description:
			'Get the approval status of a merchant, including any pending reasons.',
	},
	'orderLines.get': {
		riskLevel: 'read',
		description:
			'Get a specific existing order line associated with an ad account.',
	},
	'orderLines.list': {
		riskLevel: 'read',
		description: 'List existing order lines associated with an ad account.',
	},
	'overlayRules.create': {
		riskLevel: 'write',
		description:
			"Create an overlay assignment rule. Overlay assignment rules define which overlays should be applied to catalog products based on filter criteria. To apply a rule to an ad account's products, create it with the ad account owner's access token. This endpoint allows you to: - Define filter criteria to match specific products in your catalog - Assign an overlay to be applied to those matching products - Reference overlays by either merchant-provided IDs or global overlay IDs.",
	},
	'overlayRules.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete an overlay assignment rule by ID. This will stop applying the specified overlays to matching products.',
	},
	'overlayRules.get': {
		riskLevel: 'read',
		description:
			'Get an overlay assignment rule by ID. Overlay assignment rules define which overlays should be applied to catalog products based on filter criteria.',
	},
	'overlayRules.list': {
		riskLevel: 'read',
		description:
			'Get a list of overlay assignment rules. Overlay assignment rules define which overlays should be applied to catalog products based on filter criteria.',
	},
	'overlayRules.update': {
		riskLevel: 'write',
		description:
			'Update an overlay assignment rule by ID. You can update the name, overlay references, and filter criteria.',
	},
	'overlays.create': {
		riskLevel: 'write',
		description:
			"Create a new overlay. Overlays are transparent PNG images that Pinterest draws on product images in shopping ads during specific time periods. To use an overlay in an ad account's ad groups, create it with the ad account owner's access token.",
	},
	'overlays.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete an overlay by ID. Overlays are transparent PNG images that Pinterest draws on product images in shopping ads during specific time periods.',
	},
	'overlays.get': {
		riskLevel: 'read',
		description:
			'Get an overlay by ID. Overlays are transparent PNG images that Pinterest draws on product images in shopping ads during specific time periods.',
	},
	'overlays.list': {
		riskLevel: 'read',
		description:
			'Get a list of overlays. Overlays are transparent PNG images that Pinterest draws on product images in shopping ads during specific time periods.',
	},
	'overlays.update': {
		riskLevel: 'write',
		description:
			'Update an overlay by ID. Overlays are transparent PNG images that Pinterest draws on product images in shopping ads during specific time periods.',
	},
	'pins.addProductTags': {
		riskLevel: 'write',
		description:
			'Add product tags to a pin. Product tags allow you to tag product pins onto a hero pin. - Maximum 24 product tags can be added in a single request. - Duplicate pin_ids in the request will result in an error. - If any product tag fails eligibility check, the entire request fails (all-or-nothing). - If a product tag is already tagged on the pin, it is treated as a no-op success.',
	},
	'pins.create': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Create a Pin on a board or board section owned by the "operation user_account". Note: If the current "operation user_account" (defined by the access token) has access to another user\'s Ad Accounts via Pinterest Business Access, you can modify your request to make use of the current operation_user_account\'s permissions to those Ad Accounts by including the ad_account_id in the path parameters for the request (e.g. .../?ad_account_id=12345&...).',
	},
	'pins.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a Pins owned by the "operation user_account" - or on a group board that has been shared with this account. - By default, the "operation user_account" is the token user_account. Optional: Business Access: Specify an `ad_account_id` (obtained via List ad accounts) to use the owner of that ad_account as the "operation user_account".',
	},
	'pins.deleteProductTags': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete product tags from a pin. - If a product tag is not found on the pin, it is treated as a no-op success.',
	},
	'pins.get': {
		riskLevel: 'read',
		description:
			'Get a Pin owned by the "operation user_account" - or on a group board that has been shared with this account. - By default, the "operation user_account" is the token user_account. Optional: Business Access: Specify an `ad_account_id` (obtained via List ad accounts) to use the owner of that ad_account as the "operation user_account".',
	},
	'pins.getAnalytics': {
		riskLevel: 'read',
		description:
			'Get analytics for a Pin owned by the "operation user_account" - or on a group board that has been shared with this account. - By default, the "operation user_account" is the token user_account. Optional: Business Access: Specify an `ad_account_id` (obtained via List ad accounts) to use the owner of that ad_account as the "operation user_account".',
	},
	'pins.getManyAnalytics': {
		riskLevel: 'read',
		description:
			'This endpoint is currently in beta and not available to all apps. Get analytics for multiple pins owned by the "operation user_account" - or on a group board that has been shared with this account. - The maximum number of pins supported in a single request is 100. - By default, the "operation user_account" is the token user_account.',
	},
	'pins.list': {
		riskLevel: 'read',
		description:
			'Get a list of the Pins owned by the "operation user_account". - By default, the "operation user_account" is the token user_account. - All Pins owned by the "operation user_account" are included, regardless of who owns the board they are on. Optional: Business Access: Specify an `ad_account_id` to use the owner of that ad_account as the "operation user_account".',
	},
	'pins.listProductTags': {
		riskLevel: 'read',
		description:
			'Retrieve all product tags for a pin. - Returns an empty array if the pin has no product tags.',
	},
	'pins.save': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Save a Pin on a board or board section owned by the "operation user_account". - By default, the "operation user_account" is the token user_account. Optional: Business Access: Specify an `ad_account_id` (obtained via List ad accounts) to use the owner of that ad_account as the "operation user_account".',
	},
	'pins.search': {
		riskLevel: 'read',
		description:
			'Search for pins for the "operation user_account". - By default, the "operation user_account" is the token user_account. If using Business Access: Specify an ad_account_id to use the owner of that ad_account as the "operation user_account". See Understanding Business Access for more information.',
	},
	'pins.searchPartner': {
		riskLevel: 'read',
		description:
			'This endpoint is currently in beta and not available to all apps. Get the top 10 Pins by a given search term.',
	},
	'pins.update': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Update a pin owned by the "operating user_account". - By default, the "operation user_account" is the token user_account. Optional: Business Access: Specify an `ad_account_id` (obtained via List ad accounts) to use the owner of that ad_account as the "operation user_account". In order to do this, the token user_account must have one of the following Business Access roles on the ad_account: - For Pins on public or protected boards: Owner, Admin, Analyst, Campaign Manager.',
	},
	'productGroupPromotions.create': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Add one or more product groups from your catalog to an existing ad group. (Product groups added to an ad group are a 'product group promotion.').",
	},
	'productGroupPromotions.get': {
		riskLevel: 'read',
		description:
			'Reads one product group promotion by id: its ad group, the catalog product group it promotes, bid in micro currency, status, creative type, CTA and collections settings, and tracking URLs.',
	},
	'productGroupPromotions.list': {
		riskLevel: 'read',
		description:
			'List existing product group promotions associated with an ad account. Include either ad_group_id or product_group_promotion_ids in your request. Note: ad_group_ids and product_group_promotion_ids are mutually exclusive parameters. Only provide one. If multiple options are provided, product_group_promotion_ids takes precedence over ad_group_ids. If none are provided, the endpoint returns an error.',
	},
	'productGroupPromotions.update': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Updates several product group promotions of one ad group (`ad_group_id`), matched by product group: bid in micro currency, status, creative type, CTA and collections settings, tracking URLs. Returns each updated promotion or the exception for it.',
	},
	'productGroups.create': {
		riskLevel: 'write',
		description:
			'Create product group to use in Catalogs owned by the "operation user_account". - By default, the "operation user_account" is the token user_account. Optional: Business Access: Specify an `ad_account_id` (obtained via List ad accounts) to use the owner of that ad_account as the "operation user_account". In order to do this, the token user_account must have one of the following Business Access roles on the ad_account: Owner, Admin, Catalogs Manager.',
	},
	'productGroups.createMany': {
		riskLevel: 'write',
		description:
			'Create product group to use in Catalogs owned by the "operation user_account". - By default, the "operation user_account" is the token user_account. Optional: Business Access: Specify an `ad_account_id` (obtained via List ad accounts) to use the owner of that ad_account as the "operation user_account". In order to do this, the token user_account must have one of the following Business Access roles on the ad_account: Owner, Admin, Catalogs Manager.',
	},
	'productGroups.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a product group owned by the "operation user_account" from being in use in Catalogs. - By default, the "operation user_account" is the token user_account. Optional: Business Access: Specify an `ad_account_id` (obtained via List ad accounts) to use the owner of that ad_account as the "operation user_account". In order to do this, the token user_account must have one of the following Business Access roles on the ad_account: Owner, Admin, Catalogs Manager. Learn more.',
	},
	'productGroups.deleteMany': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete product groups owned by the "operation user_account". - By default, the "operation user_account" is the token user_account. Optional: Business Access: Specify an `ad_account_id` (obtained via List ad accounts) to use the owner of that ad_account as the "operation user_account". In order to do this, the token user_account must have one of the following Business Access roles on the ad_account: Owner, Admin, Catalogs Manager. Learn more.',
	},
	'productGroups.get': {
		riskLevel: 'read',
		description:
			'Get a single product group for a given Catalogs Product Group Id owned by the "operation user_account". - By default, the "operation user_account" is the token user_account. Optional: Business Access: Specify an `ad_account_id` (obtained via List ad accounts) to use the owner of that ad_account as the "operation user_account". In order to do this, the token user_account must have one of the following Business Access roles on the ad_account: Owner, Admin, Catalogs Manager.',
	},
	'productGroups.getProductCounts': {
		riskLevel: 'read',
		description:
			'Get a product counts for a given Catalogs Product Group owned by the "operation user_account". - By default, the "operation user_account" is the token user_account. Optional: Business Access: Specify an `ad_account_id` (obtained via List ad accounts) to use the owner of that ad_account as the "operation user_account". In order to do this, the token user_account must have one of the following Business Access roles on the ad_account: Owner, Admin, Catalogs Manager. Learn more.',
	},
	'productGroups.list': {
		riskLevel: 'read',
		description:
			'Get a list of product groups for a given Catalogs Feed Id owned by the "operation user_account". - By default, the "operation user_account" is the token user_account. Optional: Business Access: Specify an `ad_account_id` (obtained via List ad accounts) to use the owner of that ad_account as the "operation user_account". In order to do this, the token user_account must have one of the following Business Access roles on the ad_account: Owner, Admin, Catalogs Manager. Learn more.',
	},
	'productGroups.listProducts': {
		riskLevel: 'read',
		description:
			'Get a list of product pins for a given Catalogs Product Group Id owned by the "operation user_account". - By default, the "operation user_account" is the token user_account. Optional: Business Access: Specify an `ad_account_id` (obtained via List ad accounts) to use the owner of that ad_account as the "operation user_account". In order to do this, the token user_account must have one of the following Business Access roles on the ad_account: Owner, Admin, Catalogs Manager.',
	},
	'productGroups.listProductsByFilter': {
		riskLevel: 'read',
		description:
			'List products Pins owned by the "operation user_account" that meet the criteria specified in the Catalogs Product Group Filter given in the request. - This endpoint has been implemented in POST to allow for complex filters. This specific POST endpoint is designed to be idempotent. - By default, the "operation user_account" is the token user_account.',
	},
	'productGroups.update': {
		riskLevel: 'write',
		description:
			'Update product group owned by the "operation user_account" to use in Catalogs. - By default, the "operation user_account" is the token user_account. Optional: Business Access: Specify an `ad_account_id` (obtained via List ad accounts) to use the owner of that ad_account as the "operation user_account". In order to do this, the token user_account must have one of the following Business Access roles on the ad_account: Owner, Admin, Catalogs Manager.',
	},
	'promotions.create': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Creates up to 30 promotions (discount offers shown on ads); each needs `promotion_type` and `promotion_title`, with optional promotion code, start and end times and template values. Returns each created promotion or the exception for it.',
	},
	'promotions.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes one promotion from the ad account and returns the deleted promotion.',
	},
	'promotions.get': {
		riskLevel: 'read',
		description:
			'Get a promotion by its Pinterest-specific id. It must be associated with the provided ad account id.',
	},
	'promotions.list': {
		riskLevel: 'read',
		description:
			'Gets all promotions associated with an ad account ID that can be applied to an ad group. Can be either internally-saved promotions or external promotions imported from a commerce integration.',
	},
	'promotions.listAppliedEntities': {
		riskLevel: 'read',
		description:
			'Get a list of ad groups that are associated with those promotion ids.',
	},
	'promotions.update': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Updates up to 30 promotions; each item names its `id` and the fields to change (title, code, type, start and end times, template values). Returns each updated promotion or the exception for it.',
	},
	'reportTemplates.createReport': {
		riskLevel: 'write',
		description:
			'This takes a template ID and an optional custom timeframe and constructs an asynchronous report based on the template. It returns a token that you can use to download the report when it is ready.',
	},
	'reportTemplates.list': {
		riskLevel: 'read',
		description: 'Gets all Templates associated with an ad account ID.',
	},
	'reports.create': {
		riskLevel: 'write',
		description:
			"This returns a token that you can use to download the report when it is ready. Note that this endpoint requires the parameters to be passed as JSON-formatted in the request body. This endpoint does not support URL query parameters. - The token's user_account must either be the Owner of the specified ad account, or have one of the necessary roles granted to them via Business Access: Admin, Analyst, Campaign Manager.",
	},
	'reports.createBrandCategorySku': {
		riskLevel: 'write',
		description:
			'Restricted This creates an asynchronous brand, category, SKU report based on the given request. This request returns a token that you can use to download the report when it is ready.',
	},
	'reports.createMmm': {
		riskLevel: 'write',
		description:
			"This creates an asynchronous mmm report based on the given request. It returns a token that you can use to download the report when it is ready. NOTE: An additional limit of 5 queries per minute per advertiser applies to this endpoint while it's in beta release.",
	},
	'reports.get': {
		riskLevel: 'read',
		description:
			"This returns a URL to an analytics report given a token returned from the post request report creation call. You can use the URL to download the report. The link is valid for five minutes and the report is valid for one hour. - The token's user_account must either be the Owner of the specified ad account, or have one of the necessary roles granted to them via Business Access: Admin, Analyst, Campaign Manager.",
	},
	'reports.getBrandCategorySku': {
		riskLevel: 'read',
		description:
			'Restricted Get a brand, category, SKU report for an ad account. This call returns the URL for the report that matches the token returned in the request to the Create brand, category, SKU report endpoint.',
	},
	'reports.getMmm': {
		riskLevel: 'read',
		description:
			'Get an mmm report for an ad account. This returns a URL to an mmm metrics report given a token returned from the create mmm report endpoint.',
	},
	'resources.getInterest': {
		riskLevel: 'read',
		description:
			'Get details of a specific interest given interest ID. Click here for a spreadsheet listing interests and their IDs.',
	},
	'resources.getMetricsReadyState': {
		riskLevel: 'read',
		description:
			'Learn whether conversion or non-conversion metrics are finalized and ready to query.',
	},
	'resources.listAdAccountCountries': {
		riskLevel: 'read',
		description:
			'Lists the countries an ad account can be created in, each with its code, name and currency.',
	},
	'resources.listDeliveryMetrics': {
		riskLevel: 'read',
		description:
			'Get the definitions for ads and organic metrics available across both synchronous and asynchronous report endpoints. The `display_name` attribute will match how the metric is named in our native tools like Ads Manager. See Organic Analytics and Ads Analytics for more information.',
	},
	'resources.listLeadFormQuestions': {
		riskLevel: 'read',
		description:
			'Get a list of all lead form question type names. Some questions might not be used. This endpoint is currently in beta and not available to all apps.',
	},
	'resources.listTargetingOptions': {
		riskLevel: 'read',
		description:
			'You can use targeting values in ads placement to define your intended audience. Targeting metrics are organized around targeting specifications. For more information on ads targeting, see Audience targeting.',
	},
	'schedules.create': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Creates scheduled changes for campaigns: each item names its `entity_id`, the type (CAMPAIGN_BUDGET_CHANGE or CAMPAIGN_BID_MULTIPLIERS), the action (INCREASE_BY_VALUE or INCREASE_BY_PERCENT), the value, and start and end times. Returns the created schedules.',
	},
	'schedules.list': {
		riskLevel: 'read',
		description:
			'Lists the scheduled budget and bid-multiplier changes for the given campaigns (`entity_ids`, required): name, type (CAMPAIGN_BUDGET_CHANGE, CAMPAIGN_BID_MULTIPLIERS), action, value, status and start and end times, with bookmark paging. Filter by `schedule_statuses` or `schedule_type`.',
	},
	'schedules.update': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Updates scheduled budget or bid-multiplier changes; each item names its `schedule_id` and the fields to change (value, action, status, start and end times). Returns each updated schedule or its error.',
	},
	'ssio.createInsertionOrder': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Create insertion order through SSIO for `ad_account_id`. - The token's `user_account` must either be the owner of the specified ad account, or have one of the necessary roles granted via Business Access: Admin, Finance, Campaign.",
	},
	'ssio.getAccount': {
		riskLevel: 'read',
		description:
			"Get Salesforce account details including bill-to information to be used in insertion orders process for `ad_account_id`. - The token's `user_account` must either be the owner of the specified ad account, or have one of the necessary roles granted via Business Access: Admin, Finance, Campaign.",
	},
	'ssio.getInsertionOrderStatus': {
		riskLevel: 'read',
		description:
			"Get insertion order status for `pin_order_id`. - The token's `user_account` must either be the owner of the specified ad account, or have one of the necessary roles granted via Business Access: Admin, Finance, Campaign.",
	},
	'ssio.listInsertionOrderStatuses': {
		riskLevel: 'read',
		description:
			"Get insertion order status for `ad_account_id`. - The token's `user_account` must either be the owner of the specified ad account, or have one of the necessary roles granted via Business Access: Admin, Finance, Campaign.",
	},
	'ssio.listOrderLines': {
		riskLevel: 'read',
		description:
			"Get Salesforce order lines for account id `ad_account_id`. - The token's `user_account` must either be the owner of the specified ad account, or have one of the necessary roles granted via Business Access: Admin, Finance, Campaign.",
	},
	'ssio.updateInsertionOrder': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Edit insertion order through SSIO for `ad_account_id`. - The token's `user_account` must either be the owner of the specified ad account, or have one of the necessary roles granted via Business Access: Admin, Finance, Campaign.",
	},
	'supplementalFeeds.create': {
		riskLevel: 'write',
		description:
			'Create a supplemental feed for a RETAIL catalog owned by the "operation user_account". - By default, the "operation user_account" is the token user_account. Optional: Business Access: Specify an `ad_account_id` (obtained via List ad accounts) to use the owner of that ad_account as the "operation user_account". In order to do this, the token user_account must have one of the following Business Access roles on the ad_account: Owner, Admin, Catalogs Manager. Learn more.',
	},
	'supplementalFeeds.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a supplemental feed owned by the "operation user_account". - By default, the "operation user_account" is the token user_account. Optional: Business Access: Specify an `ad_account_id` (obtained via List ad accounts) to use the owner of that ad_account as the "operation user_account". In order to do this, the token user_account must have one of the following Business Access roles on the ad_account: Owner, Admin, Catalogs Manager.',
	},
	'supplementalFeeds.get': {
		riskLevel: 'read',
		description:
			'Get a single supplemental feed owned by the "operation user_account". - By default, the "operation user_account" is the token user_account. Optional: Business Access: Specify an `ad_account_id` (obtained via List ad accounts) to use the owner of that ad_account as the "operation user_account". In order to do this, the token user_account must have one of the following Business Access roles on the ad_account: Owner, Admin, Catalogs Manager.',
	},
	'supplementalFeeds.getItemsBatch': {
		riskLevel: 'read',
		description:
			'Fetch the status and results of a supplemental items batch operation. - By default, the "operation user_account" is the token user_account. Optional: Business Access: Specify an ad_account_id (obtained via List ad accounts) to use the owner of that ad_account as the "operation user_account". In order to do this, the token user_account must have one of the following Business Access roles on the ad_account: Owner, Admin, Catalogs Manager. Learn more.',
	},
	'supplementalFeeds.list': {
		riskLevel: 'read',
		description:
			'List supplemental feeds for a RETAIL catalog owned by the "operation user_account". - By default, the "operation user_account" is the token user_account. Optional: Business Access: Specify an `ad_account_id` (obtained via List ad accounts) to use the owner of that ad_account as the "operation user_account". In order to do this, the token user_account must have one of the following Business Access roles on the ad_account: Owner, Admin, Catalogs Manager. Learn more.',
	},
	'supplementalFeeds.update': {
		riskLevel: 'write',
		description:
			'Update a supplemental feed owned by the "operation user_account". - By default, the "operation user_account" is the token user_account. Optional: Business Access: Specify an `ad_account_id` (obtained via List ad accounts) to use the owner of that ad_account as the "operation user_account". In order to do this, the token user_account must have one of the following Business Access roles on the ad_account: Owner, Admin, Catalogs Manager.',
	},
	'targetingTemplates.create': {
		riskLevel: 'write',
		description:
			'Targeting templates allow advertisers to save a set of targeting details including audience lists, keywords & interest, demographics, and placements to use more than once during the campaign creation process. Templates can be used to build out basic targeting criteria that you plan to use across campaigns and to reuse performance targeting from prior campaigns for new campaigns.',
	},
	'targetingTemplates.list': {
		riskLevel: 'read',
		description:
			'Get a list of the targeting templates in the specified `ad_account_id`.',
	},
	'targetingTemplates.update': {
		riskLevel: 'write',
		description:
			'Update the targeting template given advertiser ID and targeting template ID.',
	},
	'terms.listRelated': {
		riskLevel: 'read',
		description:
			"Get a list of terms logically related to each input term. Example: the term 'workout' would list related terms like 'one song workout', 'yoga workout', 'workout motivation', etc.",
	},
	'terms.listSuggested': {
		riskLevel: 'read',
		description:
			"Get popular search terms that begin with your input term. Example: 'sport' would return popular terms like 'sports bar' and 'sportswear', but not 'motor sports' since the phrase does not begin with the given term.",
	},
	'trends.listEditorialArticles': {
		riskLevel: 'read',
		description:
			'Get a list of published editorial articles. Translations of the editorials will be provided if available; otherwise, the default language will be English.',
	},
	'trends.listFeaturedTopics': {
		riskLevel: 'read',
		description:
			'Enables advertisers to pull top five trending topics by interest and market, at full parity with the Pinterest Trends UI.',
	},
	'trends.listKeywords': {
		riskLevel: 'read',
		description:
			'Get the top trending search keywords among the Pinterest user audience. Trending keywords can be used to inform ad targeting, budget strategy, and creative decisions about which products and Pins will resonate with your audience. Geographic, demographic and interest-based filters are available to narrow down to the top trends among a specific audience. Multiple trend types are supported that can be used to identify newly-popular, evergreen or seasonal keywords.',
	},
	'trends.listProductCategoryDetails': {
		riskLevel: 'read',
		description:
			'Enables advertisers to retrieve demographic information, related pins, and trend lines for specified product categories.',
	},
	'trends.listTrendingProductCategories': {
		riskLevel: 'read',
		description:
			'Get a list of growing Shopping Product Categories in ranked order allowing filtering by engagement type, vertical, age, and gender.',
	},
	'userAccount.follow': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Use this request, as a signed-in user, to follow another user.',
	},
	'userAccount.get': {
		riskLevel: 'read',
		description:
			'Get account information for the "operation user_account" - By default, the "operation user_account" is the token user_account. If using Business Access: Specify an ad_account_id to use the owner of that ad_account as the "operation user_account". See Understanding Business Access for more information.',
	},
	'userAccount.getAnalytics': {
		riskLevel: 'read',
		description:
			'Get analytics for the "operation user_account" - By default, the "operation user_account" is the token user_account. Optional: Business Access: Specify an ad_account_id to use the owner of that ad_account as the "operation user_account".',
	},
	'userAccount.getTopPins': {
		riskLevel: 'read',
		description:
			'Gets analytics data about a user\'s top pins (limited to the top 50). - By default, the "operation user_account" is the token user_account. Optional: Business Access: Specify an ad_account_id to use the owner of that ad_account as the "operation user_account".',
	},
	'userAccount.getTopVideoPins': {
		riskLevel: 'read',
		description:
			'Gets analytics data about a user\'s top video pins (limited to the top 50). - By default, the "operation user_account" is the token user_account. Optional: Business Access: Specify an ad_account_id to use the owner of that ad_account as the "operation user_account".',
	},
	'userAccount.getWebsiteVerificationCode': {
		riskLevel: 'read',
		description:
			'Get verification code for user to install on the website to claim it.',
	},
	'userAccount.listBusinesses': {
		riskLevel: 'read',
		description: 'Get a list of your linked business accounts.',
	},
	'userAccount.listFollowedBoards': {
		riskLevel: 'read',
		description:
			'Get a list of the boards a user follows. The request returns a board summary object array.',
	},
	'userAccount.listFollowers': {
		riskLevel: 'read',
		description:
			"Lists the usernames of the connected user's followers, with bookmark paging.",
	},
	'userAccount.listFollowing': {
		riskLevel: 'read',
		description: 'Get a list of who a certain user follows.',
	},
	'userAccount.listWebsites': {
		riskLevel: 'read',
		description:
			"Lists the websites on the connected user's account, claimed or not, each with its verification status and when it was verified, with bookmark paging.",
	},
	'userAccount.unverifyWebsite': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Unverify a website verified by the signed-in user.',
	},
	'userAccount.verifyWebsite': {
		riskLevel: 'write',
		description: 'Verify a website as a signed-in user.',
	},
	'users.listFollowedInterests': {
		riskLevel: 'read',
		description: "Get a list of a user's following interests in one place.",
	},
} as const satisfies RequiredPluginEndpointMeta<
	typeof pinterestEndpointsNested
>;
