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
		description: 'Create AB test and associate experiment campaigns.',
	},
	'abTests.get': {
		riskLevel: 'read',
		description: 'Get AB test data and experiment campaign association data.',
	},
	'abTests.list': {
		riskLevel: 'read',
		description: 'List AB tests for an ad account.',
	},
	'abTests.update': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Update an existing ab test and, when versions change, its experiment cell / campaign associations.',
	},
	'adAccountRequests.accept': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Accept AOAA requests.',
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
			'Deletes the Agency Owned Ad Account (AOAA) request created by the business.',
	},
	'adAccountRequests.list': {
		riskLevel: 'read',
		description: 'Get Agency Owned Ad Account (AOAA) requests.',
	},
	'adAccountRequests.reject': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Reject AOAA requests.',
	},
	'adAccountRequests.update': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Update a request for an Agency Owned Ad Account (AOAA).',
	},
	'adAccounts.create': {
		riskLevel: 'write',
		description: 'Create a new ad account.',
	},
	'adAccounts.deleteSandbox': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete ads data for ad account in API Sandbox.',
	},
	'adAccounts.get': {
		riskLevel: 'read',
		description: 'Get ad account in Pinterest.',
	},
	'adAccounts.getAnalytics': {
		riskLevel: 'read',
		description: 'Get ad account analytics.',
	},
	'adAccounts.getAudienceInsightTypes': {
		riskLevel: 'read',
		description: 'Get audience insights scope and type.',
	},
	'adAccounts.getAudienceInsights': {
		riskLevel: 'read',
		description: 'Get audience insights.',
	},
	'adAccounts.getPinAnalytics': {
		riskLevel: 'read',
		description:
			'Get analytics for the pins given a campaign and pins in the specified `ad_account_id`, filtered by the specified options.',
	},
	'adAccounts.getProductGroupAnalytics': {
		riskLevel: 'read',
		description: 'Get product group analytics.',
	},
	'adAccounts.getPublisherBlocklist': {
		riskLevel: 'read',
		description: 'Get ad account publisher blocklist.',
	},
	'adAccounts.getTargetingAnalytics': {
		riskLevel: 'read',
		description: 'Get targeting analytics for an ad account.',
	},
	'adAccounts.getTermsOfService': {
		riskLevel: 'read',
		description: 'Get terms of service.',
	},
	'adAccounts.list': {
		riskLevel: 'read',
		description:
			'Get a list of the ad_accounts that the "operation user_account" has access to.',
	},
	'adAccounts.listEntityHistory': {
		riskLevel: 'read',
		description: 'Get ad entities change history.',
	},
	'adAccounts.updatePublisherBlocklist': {
		riskLevel: 'write',
		description: 'Update ad account publisher blocklist.',
	},
	'adGroups.create': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Create multiple new ad groups.',
	},
	'adGroups.downloadDynamicTitles': {
		riskLevel: 'read',
		description: 'Get dynamic titles CSV download URL.',
	},
	'adGroups.get': {
		riskLevel: 'read',
		description: 'Get a specific ad group given the ad group ID.',
	},
	'adGroups.getAnalytics': {
		riskLevel: 'read',
		description: 'Get ad group analytics.',
	},
	'adGroups.getAudienceSizing': {
		riskLevel: 'read',
		description:
			'Get potential audience size for an ad group with given targeting criteria.',
	},
	'adGroups.getBidFloor': {
		riskLevel: 'read',
		description: 'List bid floors for your campaign configuration.',
	},
	'adGroups.getDynamicTitlesStatus': {
		riskLevel: 'read',
		description: 'Get dynamic titles status.',
	},
	'adGroups.getDynamicTitlesUploadUrl': {
		riskLevel: 'read',
		description: 'Get dynamic titles upload URL.',
	},
	'adGroups.getPublisherBlocklist': {
		riskLevel: 'read',
		description: 'Get ad group publisher blocklist.',
	},
	'adGroups.getTargetingAnalytics': {
		riskLevel: 'read',
		description: 'Get targeting analytics for ad groups.',
	},
	'adGroups.list': {
		riskLevel: 'read',
		description:
			'List ad groups based on provided campaign IDs or ad group IDs.(campaign_ids or ad_group_ids).',
	},
	'adGroups.processDynamicTitles': {
		riskLevel: 'write',
		description: 'Process dynamic titles CSV.',
	},
	'adGroups.update': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Update multiple existing ad groups.',
	},
	'adGroups.updatePublisherBlocklist': {
		riskLevel: 'write',
		description: 'Update ad group publisher blocklist.',
	},
	'ads.create': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Create multiple new ads.',
	},
	'ads.createPreview': {
		riskLevel: 'read',
		description: 'Create ad preview with pin or image.',
	},
	'ads.get': {
		riskLevel: 'read',
		description: 'Get a specific ad given the ad ID.',
	},
	'ads.getAnalytics': {
		riskLevel: 'read',
		description:
			'Get analytics for the specified ads in the specified `ad_account_id`, filtered by the specified options.',
	},
	'ads.getTargetingAnalytics': {
		riskLevel: 'read',
		description: 'Get targeting analytics for ads.',
	},
	'ads.list': {
		riskLevel: 'read',
		description:
			'List ads that meet the filters provided: - Listed campaign ids or ad group ids or ad ids - Listed entity statuses If no filter is provided, all ads in the ad account are returned.',
	},
	'ads.update': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Update multiple existing ads.',
	},
	'adsCredit.listDiscounts': {
		riskLevel: 'read',
		description: 'Get ads credit discounts.',
	},
	'adsCredit.redeem': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Redeem ads credit on behalf of the ad account id and apply it towards billing.',
	},
	'advancedAuction.getItems': {
		riskLevel: 'read',
		description: 'Get item bid options (POST).',
	},
	'advancedAuction.submitItems': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Operate on item level bid options.',
	},
	'advertiserEvents.create': {
		riskLevel: 'write',
		description: 'Create advertiser defined events.',
	},
	'advertiserEvents.deleteMany': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete advertiser defined events.',
	},
	'advertiserEvents.list': {
		riskLevel: 'read',
		description: 'Get advertiser defined events.',
	},
	'advertiserEvents.update': {
		riskLevel: 'write',
		description: 'Update advertiser defined events.',
	},
	'assetGroups.create': {
		riskLevel: 'write',
		description: 'Create a new asset group.',
	},
	'assetGroups.deleteMany': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete asset groups.',
	},
	'assetGroups.update': {
		riskLevel: 'write',
		description: 'Update asset groups.',
	},
	'audiences.create': {
		riskLevel: 'write',
		description: 'Create a new audience for the ad account.',
	},
	'audiences.get': {
		riskLevel: 'read',
		description: 'Get a specific audience given the audience ID.',
	},
	'audiences.list': {
		riskLevel: 'read',
		description: 'Get list of audiences for the ad account.',
	},
	'audiences.listSharedAccounts': {
		riskLevel: 'read',
		description:
			'List accounts with access to an audience owned by an ad account.',
	},
	'audiences.shareWithAdAccounts': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Update audience sharing between ad accounts.',
	},
	'audiences.shareWithBusinesses': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Update audience sharing from an ad account to businesses.',
	},
	'audiences.update': {
		riskLevel: 'write',
		description: 'Update an existing audience for the ad account.',
	},
	'autoLocalization.create': {
		riskLevel: 'write',
		description: 'Create auto-localization config.',
	},
	'autoLocalization.get': {
		riskLevel: 'read',
		description: 'Get auto-localization config.',
	},
	'autoLocalization.listTranslations': {
		riskLevel: 'read',
		description:
			'List translations produced for an auto-localization config owned by the "operation user_account".',
	},
	'autoLocalization.reviewTranslations': {
		riskLevel: 'write',
		description:
			'Approve or reject translations for an auto-localization config owned by the "operation user_account".',
	},
	'autoLocalization.update': {
		riskLevel: 'write',
		description: 'Update auto-localization config.',
	},
	'billing.downloadInvoice': {
		riskLevel: 'read',
		description: 'Get download url for a billing invoice.',
	},
	'billing.listInvoices': {
		riskLevel: 'read',
		description: 'Get billing invoices.',
	},
	'billing.listProfiles': {
		riskLevel: 'read',
		description: 'Get billing profiles.',
	},
	'boardSections.create': {
		riskLevel: 'write',
		description: 'Create board section.',
	},
	'boardSections.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete board section.',
	},
	'boardSections.list': {
		riskLevel: 'read',
		description:
			'Get a list of all board sections from a board owned by the "operation user_account" - or a group board that has been shared with this account.',
	},
	'boardSections.listPins': {
		riskLevel: 'read',
		description: 'List Pins on board section.',
	},
	'boardSections.update': {
		riskLevel: 'write',
		description: 'Update board section.',
	},
	'boards.create': {
		riskLevel: 'write',
		description: 'Create a board owned by the "operation user_account".',
	},
	'boards.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a board owned by the "operation user_account".',
	},
	'boards.get': {
		riskLevel: 'read',
		description:
			'Get a board owned by the operation user_account - or a group board that has been shared with this account.',
	},
	'boards.list': {
		riskLevel: 'read',
		description: 'List boards in Pinterest.',
	},
	'boards.listPins': {
		riskLevel: 'read',
		description:
			'Get a list of the Pins on a board owned by the "operation user_account" - or on a group board that has been shared with this account.',
	},
	'boards.search': {
		riskLevel: 'read',
		description: "Search user's boards.",
	},
	'boards.update': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Update a board owned by the "operating user_account".',
	},
	'bulk.createDownload': {
		riskLevel: 'write',
		description: 'Get advertiser entities in bulk.',
	},
	'bulk.get': {
		riskLevel: 'read',
		description: 'Download advertiser entities in bulk.',
	},
	'bulk.upsert': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Create/update ad entities in bulk.',
	},
	'businessAssets.list': {
		riskLevel: 'read',
		description: 'List business assets.',
	},
	'businessAssets.listMembers': {
		riskLevel: 'read',
		description: 'Get members with access to asset.',
	},
	'businessAssets.listPartners': {
		riskLevel: 'read',
		description: 'Get partners with access to asset.',
	},
	'businessAudiences.list': {
		riskLevel: 'read',
		description: 'List received audiences for a business.',
	},
	'businessAudiences.listSharedAccounts': {
		riskLevel: 'read',
		description:
			'List accounts with access to an audience owned by a business.',
	},
	'businessAudiences.shareWithAdAccounts': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Update audience sharing from a business to ad accounts.',
	},
	'businessAudiences.shareWithBusinesses': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Update audience sharing between businesses.',
	},
	'businessHierarchy.createBrandAccount': {
		riskLevel: 'write',
		description: 'Create a Brand Account.',
	},
	'businessHierarchy.updateBrandAccount': {
		riskLevel: 'write',
		description: 'Update a Brand Account.',
	},
	'businessInvites.assignAssets': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Update invite/request with an asset permission.',
	},
	'businessInvites.cancel': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Cancel invites/requests.',
	},
	'businessInvites.create': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Create invites or requests.',
	},
	'businessInvites.list': {
		riskLevel: 'read',
		description: 'Get invites/requests.',
	},
	'businessInvites.respond': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Accept or decline an invite/request.',
	},
	'businessMembers.deleteAssetAccess': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete member access to asset.',
	},
	'businessMembers.deleteMany': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Terminate business memberships.',
	},
	'businessMembers.list': {
		riskLevel: 'read',
		description: 'Get business members.',
	},
	'businessMembers.listAssets': {
		riskLevel: 'read',
		description: 'Get assets assigned to a member.',
	},
	'businessMembers.update': {
		riskLevel: 'destructive',
		irreversible: true,
		description: "Update member's business role.",
	},
	'businessMembers.updateAssetAccess': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Assign/Update member asset permissions.',
	},
	'businessPartners.deleteAssetAccess': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete partner access to asset.',
	},
	'businessPartners.deleteMany': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Terminate business partnerships.',
	},
	'businessPartners.list': {
		riskLevel: 'read',
		description: 'Get business partners.',
	},
	'businessPartners.listAssets': {
		riskLevel: 'read',
		description:
			'Get assets assigned to a partner or assets assigned by a partner.',
	},
	'businessPartners.requestAssetAccess': {
		riskLevel: 'destructive',
		irreversible: true,
		description: "Create a request to access an existing partner's assets.",
	},
	'businessPartners.updateAssetAccess': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Assign/Update partner asset permissions.',
	},
	'businesses.getAggregatedTimeline': {
		riskLevel: 'read',
		description: 'Get aggregated timeline business analytics.',
	},
	'businesses.getAnalytics': {
		riskLevel: 'read',
		description: 'Get business analytics.',
	},
	'businesses.listEmployers': {
		riskLevel: 'read',
		description: 'List business employers for user.',
	},
	'businesses.updateSystemUser': {
		riskLevel: 'write',
		description: 'Update a system user information.',
	},
	'campaigns.create': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Create multiple new campaigns.',
	},
	'campaigns.createAdPreview': {
		riskLevel: 'read',
		description: 'Create ad preview records for one or more ad groups.',
	},
	'campaigns.deleteAdPreview': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete ad preview records for one or more ad groups.',
	},
	'campaigns.get': {
		riskLevel: 'read',
		description: 'Get a specific campaign given the campaign ID.',
	},
	'campaigns.getAdPreview': {
		riskLevel: 'read',
		description: 'Fetch ad preview records for one or more ad groups.',
	},
	'campaigns.getAnalytics': {
		riskLevel: 'read',
		description: 'Get campaign analytics.',
	},
	'campaigns.getDeliveryEstimates': {
		riskLevel: 'read',
		description: 'Get campaign delivery estimates.',
	},
	'campaigns.getTargetingAnalytics': {
		riskLevel: 'read',
		description: 'Get targeting analytics for campaigns.',
	},
	'campaigns.list': {
		riskLevel: 'read',
		description:
			'Get a list of the campaigns in the specified `ad_account_id`, filtered by the specified options.',
	},
	'campaigns.update': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Update multiple ad campaigns based on campaign_ids.',
	},
	'catalogFeeds.create': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Create a new feed owned by the "operation user_account".',
	},
	'catalogFeeds.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a feed owned by the "operation user_account".',
	},
	'catalogFeeds.get': {
		riskLevel: 'destructive',
		description: 'Get a single feed owned by the "operation user_account".',
	},
	'catalogFeeds.ingest': {
		riskLevel: 'write',
		description:
			'Ingest items for a given feed owned by the "operation user_account".',
	},
	'catalogFeeds.list': {
		riskLevel: 'destructive',
		description: 'Fetch feeds owned by the "operation user_account".',
	},
	'catalogFeeds.listProcessingResults': {
		riskLevel: 'read',
		description: 'List feed processing results.',
	},
	'catalogFeeds.update': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Update a feed owned by the "operation user_account".',
	},
	'catalogItems.getBatch': {
		riskLevel: 'read',
		description: 'Get item batch status.',
	},
	'catalogItems.list': {
		riskLevel: 'read',
		description: 'Get catalogs items (POST).',
	},
	'catalogItems.listIssues': {
		riskLevel: 'read',
		description:
			'List item validation issues for a given feed processing result owned by the "operation user_account".',
	},
	'catalogItems.runBatch': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Operate on item batch.',
	},
	'catalogReports.create': {
		riskLevel: 'write',
		description: 'Build catalogs report.',
	},
	'catalogReports.get': {
		riskLevel: 'read',
		description:
			'This returns a URL to a report given a token returned from [Build catalogs report](/docs/api/v5/#operation/reports/create).',
	},
	'catalogReports.getStats': {
		riskLevel: 'read',
		description:
			'List aggregated numbers of issues for a catalog owned by the "operation user_account".',
	},
	'catalogs.create': {
		riskLevel: 'write',
		description: 'Create a new catalog owned by the "operation user_account".',
	},
	'catalogs.deleteCountryLocaleMapping': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete country/locale mapping.',
	},
	'catalogs.getCountryLocaleMapping': {
		riskLevel: 'read',
		description: 'Get country/locale mapping.',
	},
	'catalogs.list': {
		riskLevel: 'read',
		description: 'Fetch catalogs owned by the "operation user_account".',
	},
	'catalogs.listFilterValues': {
		riskLevel: 'read',
		description: 'List available filter values.',
	},
	'catalogs.replaceCountryLocaleMapping': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Replace country/locale mapping.',
	},
	'catalogs.update': {
		riskLevel: 'write',
		description: 'Update catalog default country and locale.',
	},
	'conversionDeletionRequests.create': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Create a conversion deletion request.',
	},
	'conversionDeletionRequests.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a conversion deletion request.',
	},
	'conversionDeletionRequests.get': {
		riskLevel: 'read',
		description: 'Get a single conversion deletion request.',
	},
	'conversionDeletionRequests.list': {
		riskLevel: 'read',
		description: 'List conversion deletion requests.',
	},
	'conversionSegments.create': {
		riskLevel: 'write',
		description: 'Create conversion segment.',
	},
	'conversionSegments.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete conversion segment.',
	},
	'conversionSegments.update': {
		riskLevel: 'write',
		description: 'Update conversion segment.',
	},
	'conversionTags.create': {
		riskLevel: 'write',
		description: 'Create conversion tag.',
	},
	'conversionTags.get': {
		riskLevel: 'read',
		description: 'Get information about an existing conversion tag.',
	},
	'conversionTags.list': {
		riskLevel: 'read',
		description: 'List conversion tags.',
	},
	'conversionTags.listOcpmEligible': {
		riskLevel: 'read',
		description: 'Get Ocpm eligible conversion tags.',
	},
	'conversionTags.listPageVisit': {
		riskLevel: 'read',
		description: 'Get page visit conversion tags.',
	},
	'conversions.getEventQualityScore': {
		riskLevel: 'read',
		description: 'Get event quality score (EQS).',
	},
	'conversions.sendEvents': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'The Pinterest API offers advertisers a way to send Pinterest their conversion information (including web conversions, in-app conversions, or even offline conversions) based on their `ad_account_id`.',
	},
	'customerLists.create': {
		riskLevel: 'write',
		description: 'Create customer lists.',
	},
	'customerLists.createUpload': {
		riskLevel: 'write',
		description: 'Create customer list upload.',
	},
	'customerLists.get': {
		riskLevel: 'read',
		description: 'Gets a specific customer list given the customer list ID.',
	},
	'customerLists.getUpload': {
		riskLevel: 'read',
		description: 'Get customer list upload.',
	},
	'customerLists.list': {
		riskLevel: 'read',
		description:
			'Get a set of customer lists including id and name based on the filters provided.',
	},
	'customerLists.runUpload': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Run customer list upload.',
	},
	'customerLists.update': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Update customer list.',
	},
	'customerSegments.create': {
		riskLevel: 'write',
		description: 'Create customer segments.',
	},
	'customerSegments.list': {
		riskLevel: 'read',
		description: 'List customer segments.',
	},
	'customerSegments.update': {
		riskLevel: 'write',
		description: 'Update customer segments.',
	},
	'keywords.create': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Create keywords for the following entity types (advertiser, campaign, ad group, or ad).',
	},
	'keywords.getCountryMetrics': {
		riskLevel: 'read',
		description: "Get country's keyword metrics.",
	},
	'keywords.list': {
		riskLevel: 'read',
		description: 'Get a list of keywords based on the filters provided.',
	},
	'keywords.update': {
		riskLevel: 'destructive',
		irreversible: true,
		description: "Update one or more keywords' bid and archived fields.",
	},
	'labels.apply': {
		riskLevel: 'write',
		description: 'Apply label to entity.',
	},
	'labels.create': {
		riskLevel: 'write',
		description:
			'[Closed beta](/docs/getting-started/using-beta-and-restricted-features/) Apply one or more labels to a campaign.',
	},
	'labels.list': {
		riskLevel: 'read',
		description:
			'[Closed beta](/docs/getting-started/using-beta-and-restricted-features/) See a list of labels for assets that your account owns, and filter the list by different criteria.',
	},
	'labels.remove': {
		riskLevel: 'write',
		description: 'Remove label from entities.',
	},
	'labels.update': {
		riskLevel: 'write',
		description:
			'[Closed beta](/docs/getting-started/using-beta-and-restricted-features/) Change the properties of one or more labels.',
	},
	'leadForms.create': {
		riskLevel: 'write',
		description:
			"**This feature is currently in beta and not available to all apps, if you're interested in joining the beta, please reach out to your Pinterest account manager.** Create lead forms.",
	},
	'leadForms.createTest': {
		riskLevel: 'write',
		description: 'Create lead form test data.',
	},
	'leadForms.get': {
		riskLevel: 'read',
		description:
			"**This feature is currently in beta and not available to all apps, if you're interested in joining the beta, please reach out to your Pinterest account manager.** Gets a lead form given it's ID.",
	},
	'leadForms.list': {
		riskLevel: 'read',
		description:
			"**This feature is currently in beta and not available to all apps, if you're interested in joining the beta, please reach out to your Pinterest account manager.** List lead forms associated with an ad account ID.",
	},
	'leadForms.update': {
		riskLevel: 'write',
		description:
			"**This feature is currently in beta and not available to all apps, if you're interested in joining the beta, please reach out to your Pinterest account manager.** Update lead forms.",
	},
	'leadSubscriptions.create': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Create lead ads subscription.',
	},
	'leadSubscriptions.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete lead ads subscription.',
	},
	'leadSubscriptions.get': {
		riskLevel: 'destructive',
		description: 'Get lead ads subscription by ID.',
	},
	'leadSubscriptions.list': {
		riskLevel: 'destructive',
		description: 'Get lead ads subscriptions.',
	},
	'leadsExports.create': {
		riskLevel: 'write',
		description: 'Create a request to export leads collected from a lead ad.',
	},
	'leadsExports.get': {
		riskLevel: 'read',
		description: 'Get the lead export from the lead export create call.',
	},
	'localInventory.query': {
		riskLevel: 'read',
		description: 'Get local inventory items (POST).',
	},
	'localInventory.runBatch': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Operate on local inventory item batch.',
	},
	'localStores.create': {
		riskLevel: 'write',
		description:
			'Create a local store for a catalog owned by the "operation user_account".',
	},
	'localStores.deleteMany': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete multiple local stores for a catalog owned by the "operation user_account".',
	},
	'localStores.list': {
		riskLevel: 'read',
		description:
			'Fetch local stores for a catalog owned by the "operation user_account".',
	},
	'localStores.update': {
		riskLevel: 'write',
		description:
			'Update a local store for a catalog owned by the "operation user_account".',
	},
	'media.get': {
		riskLevel: 'read',
		description: 'Get media upload details.',
	},
	'media.list': {
		riskLevel: 'read',
		description: 'List media uploads filtered by given parameters.',
	},
	'media.registerUpload': {
		riskLevel: 'write',
		description: 'Register media upload.',
	},
	'mediaLibrary.create': {
		riskLevel: 'write',
		description: 'Create one or more media library assets for a business.',
	},
	'mediaLibrary.deleteMany': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete one or more media library assets for a business.',
	},
	'mediaLibrary.get': {
		riskLevel: 'read',
		description: 'Get a single media library asset for a business.',
	},
	'mediaLibrary.list': {
		riskLevel: 'read',
		description: 'Get media library assets for a business.',
	},
	'mediaLibrary.update': {
		riskLevel: 'write',
		description: 'Edit one or more media library assets for a business.',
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
		description: 'Create overlay assignment rule.',
	},
	'overlayRules.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete overlay assignment rule.',
	},
	'overlayRules.get': {
		riskLevel: 'read',
		description: 'Get overlay assignment rule.',
	},
	'overlayRules.list': {
		riskLevel: 'read',
		description: 'Get overlay assignment rules.',
	},
	'overlayRules.update': {
		riskLevel: 'write',
		description: 'Update overlay assignment rule.',
	},
	'overlays.create': {
		riskLevel: 'write',
		description: 'Create a new overlay.',
	},
	'overlays.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete an overlay by ID.',
	},
	'overlays.get': {
		riskLevel: 'read',
		description: 'Get an overlay by ID.',
	},
	'overlays.list': {
		riskLevel: 'read',
		description: 'Get a list of overlays.',
	},
	'overlays.update': {
		riskLevel: 'write',
		description: 'Update an overlay by ID.',
	},
	'pins.addProductTags': {
		riskLevel: 'write',
		description: 'Add product tags to pin.',
	},
	'pins.create': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Create a Pin on a board or board section owned by the "operation user_account".',
	},
	'pins.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a Pins owned by the "operation user_account" - or on a group board that has been shared with this account.',
	},
	'pins.deleteProductTags': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete product tags from pin.',
	},
	'pins.get': {
		riskLevel: 'read',
		description:
			'Get a Pin owned by the "operation user_account" - or on a group board that has been shared with this account.',
	},
	'pins.getAnalytics': {
		riskLevel: 'read',
		description:
			'Get analytics for a Pin owned by the "operation user_account" - or on a group board that has been shared with this account.',
	},
	'pins.getManyAnalytics': {
		riskLevel: 'read',
		description: 'Get multiple Pin analytics.',
	},
	'pins.list': {
		riskLevel: 'read',
		description:
			'Get a list of the Pins owned by the "operation user_account".',
	},
	'pins.listProductTags': {
		riskLevel: 'read',
		description: 'Get product tags for pin.',
	},
	'pins.save': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Save a Pin on a board or board section owned by the "operation user_account".',
	},
	'pins.search': {
		riskLevel: 'read',
		description: 'Search for pins for the "operation user_account".',
	},
	'pins.searchPartner': {
		riskLevel: 'read',
		description: 'Search pins by a given search term.',
	},
	'pins.update': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Update a pin owned by the "operating user_account".',
	},
	'productGroupPromotions.create': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Create product group promotions.',
	},
	'productGroupPromotions.get': {
		riskLevel: 'read',
		description: 'Get a product group promotion by id.',
	},
	'productGroupPromotions.list': {
		riskLevel: 'read',
		description: 'Get product group promotions.',
	},
	'productGroupPromotions.update': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Update product group promotions.',
	},
	'productGroups.create': {
		riskLevel: 'write',
		description: 'Create product group.',
	},
	'productGroups.createMany': {
		riskLevel: 'write',
		description: 'Create product groups.',
	},
	'productGroups.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete product group.',
	},
	'productGroups.deleteMany': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete product groups.',
	},
	'productGroups.get': {
		riskLevel: 'read',
		description:
			'Get a single product group for a given Catalogs Product Group Id owned by the "operation user_account".',
	},
	'productGroups.getProductCounts': {
		riskLevel: 'read',
		description:
			'Get a product counts for a given Catalogs Product Group owned by the "operation user_account".',
	},
	'productGroups.list': {
		riskLevel: 'read',
		description:
			'Get a list of product groups for a given Catalogs Feed Id owned by the "operation user_account".',
	},
	'productGroups.listProducts': {
		riskLevel: 'read',
		description: 'List products by product group.',
	},
	'productGroups.listProductsByFilter': {
		riskLevel: 'read',
		description: 'List products by filter.',
	},
	'productGroups.update': {
		riskLevel: 'write',
		description: 'Update single product group.',
	},
	'promotions.create': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Create multiple new promotions.',
	},
	'promotions.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete promotion by id.',
	},
	'promotions.get': {
		riskLevel: 'read',
		description: 'Get a promotion by its Pinterest-specific id.',
	},
	'promotions.list': {
		riskLevel: 'read',
		description:
			'Gets all promotions associated with an ad account ID that can be applied to an ad group.',
	},
	'promotions.listAppliedEntities': {
		riskLevel: 'read',
		description: 'List of ad groups using promotions IDs.',
	},
	'promotions.update': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Update multiple promotions.',
	},
	'reportTemplates.createReport': {
		riskLevel: 'write',
		description:
			'Create async request for an analytics report using a template.',
	},
	'reportTemplates.list': {
		riskLevel: 'read',
		description: 'Gets all Templates associated with an ad account ID.',
	},
	'reports.create': {
		riskLevel: 'write',
		description: 'Create async request for an account analytics report.',
	},
	'reports.createBrandCategorySku': {
		riskLevel: 'write',
		description: 'Create a request for a brand, category, SKU report.',
	},
	'reports.createMmm': {
		riskLevel: 'write',
		description: 'Create a request for a Marketing Mix Modeling (MMM) report.',
	},
	'reports.get': {
		riskLevel: 'read',
		description: 'Get the account analytics report created by the async call.',
	},
	'reports.getBrandCategorySku': {
		riskLevel: 'read',
		description: 'Get advertiser brand, category, SKU report.',
	},
	'reports.getMmm': {
		riskLevel: 'read',
		description: 'Get advertiser Marketing Mix Modeling (MMM) report.',
	},
	'resources.getInterest': {
		riskLevel: 'read',
		description: 'Get interest details.',
	},
	'resources.getMetricsReadyState': {
		riskLevel: 'read',
		description: 'Get metrics ready state.',
	},
	'resources.listAdAccountCountries': {
		riskLevel: 'read',
		description: 'Get ad accounts countries.',
	},
	'resources.listDeliveryMetrics': {
		riskLevel: 'read',
		description: "Get available metrics' definitions.",
	},
	'resources.listLeadFormQuestions': {
		riskLevel: 'read',
		description: 'Get lead form questions.',
	},
	'resources.listTargetingOptions': {
		riskLevel: 'read',
		description: 'Get targeting options.',
	},
	'schedules.create': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Batch create schedules.',
	},
	'schedules.list': {
		riskLevel: 'read',
		description: 'Get schedules for a specific advertiser.',
	},
	'schedules.update': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Update one or more schedules.',
	},
	'ssio.createInsertionOrder': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Create insertion order through SSIO.',
	},
	'ssio.getAccount': {
		riskLevel: 'read',
		description:
			'Get Salesforce account details including bill-to information.',
	},
	'ssio.getInsertionOrderStatus': {
		riskLevel: 'read',
		description: 'Get insertion order status by pin order id.',
	},
	'ssio.listInsertionOrderStatuses': {
		riskLevel: 'read',
		description: 'Get insertion order status by ad account id.',
	},
	'ssio.listOrderLines': {
		riskLevel: 'read',
		description: 'Get Salesforce order lines by ad account id.',
	},
	'ssio.updateInsertionOrder': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Edit insertion order through SSIO.',
	},
	'supplementalFeeds.create': {
		riskLevel: 'write',
		description: 'Create supplemental feed.',
	},
	'supplementalFeeds.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete supplemental feed.',
	},
	'supplementalFeeds.get': {
		riskLevel: 'read',
		description: 'Get supplemental feed.',
	},
	'supplementalFeeds.getItemsBatch': {
		riskLevel: 'read',
		description: 'Get supplemental items batch status.',
	},
	'supplementalFeeds.list': {
		riskLevel: 'read',
		description: 'List supplemental feeds.',
	},
	'supplementalFeeds.update': {
		riskLevel: 'write',
		description: 'Update supplemental feed.',
	},
	'targetingTemplates.create': {
		riskLevel: 'write',
		description: 'Create targeting templates.',
	},
	'targetingTemplates.list': {
		riskLevel: 'read',
		description: 'List targeting templates.',
	},
	'targetingTemplates.update': {
		riskLevel: 'write',
		description: 'Update targeting templates.',
	},
	'terms.listRelated': {
		riskLevel: 'read',
		description: 'Get a list of terms logically related to each input term.',
	},
	'terms.listSuggested': {
		riskLevel: 'read',
		description: 'List suggested terms.',
	},
	'trends.listEditorialArticles': {
		riskLevel: 'read',
		description: 'Returns editorial articles for a given region.',
	},
	'trends.listFeaturedTopics': {
		riskLevel: 'read',
		description:
			'Enables advertisers to pull top five trending topics by interest and market, at full parity with the Pinterest Trends UI.',
	},
	'trends.listKeywords': {
		riskLevel: 'read',
		description: 'List trending keywords.',
	},
	'trends.listProductCategoryDetails': {
		riskLevel: 'read',
		description: 'Get product category details.',
	},
	'trends.listTrendingProductCategories': {
		riskLevel: 'read',
		description: 'Get a list of growing Shopping Product Categories.',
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
			'Get account information for the "operation user_account" - By default, the "operation user_account" is the token user_account.',
	},
	'userAccount.getAnalytics': {
		riskLevel: 'read',
		description: 'Get user account analytics.',
	},
	'userAccount.getTopPins': {
		riskLevel: 'read',
		description: 'Get user account top pins analytics.',
	},
	'userAccount.getTopVideoPins': {
		riskLevel: 'read',
		description: 'Get user account top video pins analytics.',
	},
	'userAccount.getWebsiteVerificationCode': {
		riskLevel: 'read',
		description: 'Get user verification code for website claiming.',
	},
	'userAccount.listBusinesses': {
		riskLevel: 'read',
		description: 'List linked businesses.',
	},
	'userAccount.listFollowedBoards': {
		riskLevel: 'read',
		description: 'List following boards.',
	},
	'userAccount.listFollowers': {
		riskLevel: 'read',
		description: 'Get a list of your followers.',
	},
	'userAccount.listFollowing': {
		riskLevel: 'read',
		description: 'Get a list of who a certain user follows.',
	},
	'userAccount.listWebsites': {
		riskLevel: 'read',
		description: 'Get user websites, claimed or not.',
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
		description: 'List following interests.',
	},
} as const satisfies RequiredPluginEndpointMeta<
	typeof pinterestEndpointsNested
>;
