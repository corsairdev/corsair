// Generated with endpoints/operation-types.ts from an OpenAPI document built from TikTok's Marketing API reference:
// one entry per operation in tiktokads-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { tiktokadsSchemaEntry } from './openapi-schema';
import { createTikTokAdsOperation as op } from './operations';

export const tiktokadsEndpointsNested = {
	adGroups: {
		appeal: op('adGroups.appeal'),
		create: op('adGroups.create'),
		createRf: op('adGroups.createRf'),
		getQuota: op('adGroups.getQuota'),
		getReviewInfo: op('adGroups.getReviewInfo'),
		getRfEstimated: op('adGroups.getRfEstimated'),
		list: op('adGroups.list'),
		update: op('adGroups.update'),
		updateBudget: op('adGroups.updateBudget'),
		updateRf: op('adGroups.updateRf'),
		updateStatus: op('adGroups.updateStatus'),
	},
	ads: {
		create: op('ads.create'),
		createAco: op('ads.createAco'),
		estimateAudienceSize: op('ads.estimateAudienceSize'),
		getAco: op('ads.getAco'),
		getReviewInfo: op('ads.getReviewInfo'),
		list: op('ads.list'),
		update: op('ads.update'),
		updateAco: op('ads.updateAco'),
		updateAcoMaterialStatus: op('ads.updateAcoMaterialStatus'),
		updateStatus: op('ads.updateStatus'),
	},
	advertisers: {
		getBalance: op('advertisers.getBalance'),
		getInfo: op('advertisers.getInfo'),
		getTransaction: op('advertisers.getTransaction'),
		update: op('advertisers.update'),
	},
	apps: {
		create: op('apps.create'),
		getInfo: op('apps.getInfo'),
		getOptimizationEvent: op('apps.getOptimizationEvent'),
		getOptimizationEventRetargeting: op('apps.getOptimizationEventRetargeting'),
		list: op('apps.list'),
		track: op('apps.track'),
		trackBatch: op('apps.trackBatch'),
		update: op('apps.update'),
	},
	assets: {
		getBindQuota: op('assets.getBindQuota'),
	},
	audienceInsights: {
		getInsight: op('audienceInsights.getInsight'),
		getInsightOverlap: op('audienceInsights.getInsightOverlap'),
	},
	audiences: {
		applyCustomAudience: op('audiences.applyCustomAudience'),
		cancelCustomAudienceShare: op('audiences.cancelCustomAudienceShare'),
		createCustomAudience: op('audiences.createCustomAudience'),
		createCustomAudienceLookalike: op(
			'audiences.createCustomAudienceLookalike',
		),
		createCustomAudienceRule: op('audiences.createCustomAudienceRule'),
		createSavedAudience: op('audiences.createSavedAudience'),
		deleteCustomAudience: op('audiences.deleteCustomAudience'),
		deleteSavedAudience: op('audiences.deleteSavedAudience'),
		getCustomAudience: op('audiences.getCustomAudience'),
		getCustomAudienceApplyLog: op('audiences.getCustomAudienceApplyLog'),
		getCustomAudienceShareLog: op('audiences.getCustomAudienceShareLog'),
		listCustomAudience: op('audiences.listCustomAudience'),
		listSavedAudience: op('audiences.listSavedAudience'),
		shareCustomAudience: op('audiences.shareCustomAudience'),
		updateCustomAudience: op('audiences.updateCustomAudience'),
		updateCustomAudienceLookalike: op(
			'audiences.updateCustomAudienceLookalike',
		),
		uploadCustomAudienceFile: op('audiences.uploadCustomAudienceFile'),
	},
	automatedRules: {
		bindRules: op('automatedRules.bindRules'),
		createRule: op('automatedRules.createRule'),
		getRule: op('automatedRules.getRule'),
		getRuleResult: op('automatedRules.getRuleResult'),
		listRule: op('automatedRules.listRule'),
		listRuleResult: op('automatedRules.listRuleResult'),
		updateRule: op('automatedRules.updateRule'),
		updateRuleStatus: op('automatedRules.updateRuleStatus'),
	},
	blockedWords: {
		check: op('blockedWords.check'),
		checkTask: op('blockedWords.checkTask'),
		create: op('blockedWords.create'),
		createTask: op('blockedWords.createTask'),
		delete: op('blockedWords.delete'),
		downloadTask: op('blockedWords.downloadTask'),
		list: op('blockedWords.list'),
		update: op('blockedWords.update'),
	},
	businessCenters: {
		addPartner: op('businessCenters.addPartner'),
		assignAsset: op('businessCenters.assignAsset'),
		assignAssetAdvertiser: op('businessCenters.assignAssetAdvertiser'),
		checkAdvertiserUnionpayInfo: op(
			'businessCenters.checkAdvertiserUnionpayInfo',
		),
		createAdvertiser: op('businessCenters.createAdvertiser'),
		createAssetGroup: op('businessCenters.createAssetGroup'),
		createBillingGroup: op('businessCenters.createBillingGroup'),
		createInvoiceTask: op('businessCenters.createInvoiceTask'),
		createOa: op('businessCenters.createOa'),
		deleteAssetAdmin: op('businessCenters.deleteAssetAdmin'),
		deleteAssetGroup: op('businessCenters.deleteAssetGroup'),
		deleteMember: op('businessCenters.deleteMember'),
		deletePartner: op('businessCenters.deletePartner'),
		deletePartnerAsset: op('businessCenters.deletePartnerAsset'),
		disableAdvertiser: op('businessCenters.disableAdvertiser'),
		downloadInvoice: op('businessCenters.downloadInvoice'),
		getAccountAuthorizationUrl: op(
			'businessCenters.getAccountAuthorizationUrl',
		),
		getAccountBudgetChangelog: op('businessCenters.getAccountBudgetChangelog'),
		getAccountCost: op('businessCenters.getAccountCost'),
		getAccountTransaction: op('businessCenters.getAccountTransaction'),
		getAdvertiserAttribute: op('businessCenters.getAdvertiserAttribute'),
		getAdvertiserQualification: op(
			'businessCenters.getAdvertiserQualification',
		),
		getAsset: op('businessCenters.getAsset'),
		getAssetAdmin: op('businessCenters.getAssetAdmin'),
		getAssetAdvertiserAssigned: op(
			'businessCenters.getAssetAdvertiserAssigned',
		),
		getAssetGroup: op('businessCenters.getAssetGroup'),
		getAssetMember: op('businessCenters.getAssetMember'),
		getAssetPartner: op('businessCenters.getAssetPartner'),
		getBalance: op('businessCenters.getBalance'),
		getBillingGroup: op('businessCenters.getBillingGroup'),
		getInvoice: op('businessCenters.getInvoice'),
		getInvoiceTask: op('businessCenters.getInvoiceTask'),
		getInvoiceUnpaid: op('businessCenters.getInvoiceUnpaid'),
		getMember: op('businessCenters.getMember'),
		getPartner: op('businessCenters.getPartner'),
		getPartnerAsset: op('businessCenters.getPartnerAsset'),
		getPixelLink: op('businessCenters.getPixelLink'),
		getTransaction: op('businessCenters.getTransaction'),
		inviteMember: op('businessCenters.inviteMember'),
		list: op('businessCenters.list'),
		listAssetGroup: op('businessCenters.listAssetGroup'),
		listBillingGroupAdvertiser: op(
			'businessCenters.listBillingGroupAdvertiser',
		),
		listInvoiceTask: op('businessCenters.listInvoiceTask'),
		submitAdvertiserUnionpayInfo: op(
			'businessCenters.submitAdvertiserUnionpayInfo',
		),
		transfer: op('businessCenters.transfer'),
		transferPixel: op('businessCenters.transferPixel'),
		unassignAsset: op('businessCenters.unassignAsset'),
		unassignAssetAdvertiser: op('businessCenters.unassignAssetAdvertiser'),
		updateAssetGroup: op('businessCenters.updateAssetGroup'),
		updateBillingGroup: op('businessCenters.updateBillingGroup'),
		updateMember: op('businessCenters.updateMember'),
		updatePixelLink: op('businessCenters.updatePixelLink'),
		uploadImage: op('businessCenters.uploadImage'),
	},
	campaignLabels: {
		list: op('campaignLabels.list'),
	},
	campaigns: {
		checkCopyTask: op('campaigns.checkCopyTask'),
		create: op('campaigns.create'),
		createCopyTask: op('campaigns.createCopyTask'),
		createGmvMax: op('campaigns.createGmvMax'),
		createGmvMaxSession: op('campaigns.createGmvMaxSession'),
		deleteGmvMaxSession: op('campaigns.deleteGmvMaxSession'),
		getGmvMax: op('campaigns.getGmvMax'),
		getGmvMaxSession: op('campaigns.getGmvMaxSession'),
		getQuota: op('campaigns.getQuota'),
		list: op('campaigns.list'),
		listGmvMaxSession: op('campaigns.listGmvMaxSession'),
		update: op('campaigns.update'),
		updateGmvMax: op('campaigns.updateGmvMax'),
		updateGmvMaxCreative: op('campaigns.updateGmvMaxCreative'),
		updateGmvMaxSession: op('campaigns.updateGmvMaxSession'),
		updateStatus: op('campaigns.updateStatus'),
	},
	catalogs: {
		bindEventsource: op('catalogs.bindEventsource'),
		capitalize: op('catalogs.capitalize'),
		create: op('catalogs.create'),
		createFeed: op('catalogs.createFeed'),
		delete: op('catalogs.delete'),
		deleteFeed: op('catalogs.deleteFeed'),
		deleteProduct: op('catalogs.deleteProduct'),
		deleteVideo: op('catalogs.deleteVideo'),
		getAvailableCountry: op('catalogs.getAvailableCountry'),
		getEventsourceBind: op('catalogs.getEventsourceBind'),
		getFeed: op('catalogs.getFeed'),
		getFeedLog: op('catalogs.getFeedLog'),
		getInsightCategory: op('catalogs.getInsightCategory'),
		getInsightFilter: op('catalogs.getInsightFilter'),
		getInsightProduct: op('catalogs.getInsightProduct'),
		getLexicon: op('catalogs.getLexicon'),
		getLocationCurrency: op('catalogs.getLocationCurrency'),
		getOverview: op('catalogs.getOverview'),
		getProduct: op('catalogs.getProduct'),
		getProductLog: op('catalogs.getProductLog'),
		getSetProduct: op('catalogs.getSetProduct'),
		getVideo: op('catalogs.getVideo'),
		getVideoLog: op('catalogs.getVideoLog'),
		list: op('catalogs.list'),
		setCreate: op('catalogs.setCreate'),
		setDelete: op('catalogs.setDelete'),
		setGet: op('catalogs.setGet'),
		setUpdate: op('catalogs.setUpdate'),
		setUpload: op('catalogs.setUpload'),
		unbindEventsource: op('catalogs.unbindEventsource'),
		update: op('catalogs.update'),
		updateFeed: op('catalogs.updateFeed'),
		updateFeedSchedule: op('catalogs.updateFeedSchedule'),
		updateProduct: op('catalogs.updateProduct'),
		uploadProduct: op('catalogs.uploadProduct'),
		uploadProductFile: op('catalogs.uploadProductFile'),
		uploadVideoFile: op('catalogs.uploadVideoFile'),
	},
	changeLogs: {
		checkTask: op('changeLogs.checkTask'),
		createTask: op('changeLogs.createTask'),
		downloadTask: op('changeLogs.downloadTask'),
		list: op('changeLogs.list'),
	},
	comments: {
		checkTask: op('comments.checkTask'),
		createTask: op('comments.createTask'),
		delete: op('comments.delete'),
		downloadTask: op('comments.downloadTask'),
		getReference: op('comments.getReference'),
		list: op('comments.list'),
		post: op('comments.post'),
		updateStatus: op('comments.updateStatus'),
	},
	creativeFatigue: {
		list: op('creativeFatigue.list'),
	},
	creatives: {
		createAdsPreview: op('creatives.createAdsPreview'),
		createAutoMessage: op('creatives.createAutoMessage'),
		createPortfolio: op('creatives.createPortfolio'),
		deleteAsset: op('creatives.deleteAsset'),
		deletePortfolio: op('creatives.deletePortfolio'),
		editImage: op('creatives.editImage'),
		feedbackSmartText: op('creatives.feedbackSmartText'),
		generateSmartText: op('creatives.generateSmartText'),
		getAutoMessage: op('creatives.getAutoMessage'),
		getPortfolio: op('creatives.getPortfolio'),
		getReport: op('creatives.getReport'),
		listPortfolio: op('creatives.listPortfolio'),
		recommendCta: op('creatives.recommendCta'),
	},
	crm: {
		list: op('crm.list'),
	},
	customConversions: {
		create: op('customConversions.create'),
		delete: op('customConversions.delete'),
		list: op('customConversions.list'),
		listCustomConversion: op('customConversions.listCustomConversion'),
		update: op('customConversions.update'),
	},
	diagnostics: {
		createCatalogProductTask: op('diagnostics.createCatalogProductTask'),
		getCatalog: op('diagnostics.getCatalog'),
		getCatalogEventsourceIssue: op('diagnostics.getCatalogEventsourceIssue'),
		getCatalogEventsourceMetric: op('diagnostics.getCatalogEventsourceMetric'),
		getCatalogProductTask: op('diagnostics.getCatalogProductTask'),
	},
	discovery: {
		detail: op('discovery.detail'),
		getCmlTrendingList: op('discovery.getCmlTrendingList'),
		getCmlVideoList: op('discovery.getCmlVideoList'),
		getTrendingList: op('discovery.getTrendingList'),
		getTrendingSearchKeyword: op('discovery.getTrendingSearchKeyword'),
		getVideoList: op('discovery.getVideoList'),
		searchTrending: op('discovery.searchTrending'),
	},
	files: {
		checkName: op('files.checkName'),
		finishUpload: op('files.finishUpload'),
		getImageAd: op('files.getImageAd'),
		getMusic: op('files.getMusic'),
		getVideoAd: op('files.getVideoAd'),
		getVideoSuggestcover: op('files.getVideoSuggestcover'),
		searchImageAd: op('files.searchImageAd'),
		searchVideoAd: op('files.searchVideoAd'),
		startUpload: op('files.startUpload'),
		updateImageAd: op('files.updateImageAd'),
		updateVideoAd: op('files.updateVideoAd'),
		uploadChunk: op('files.uploadChunk'),
		uploadImageAd: op('files.uploadImageAd'),
		uploadMusic: op('files.uploadMusic'),
		uploadTemporarily: op('files.uploadTemporarily'),
		uploadVideoAd: op('files.uploadVideoAd'),
	},
	gmvMax: {
		createExclusiveAuthorization: op('gmvMax.createExclusiveAuthorization'),
		getCampaign: op('gmvMax.getCampaign'),
		getCustomAnchorVideoList: op('gmvMax.getCustomAnchorVideoList'),
		getExclusiveAuthorization: op('gmvMax.getExclusiveAuthorization'),
		getIdentity: op('gmvMax.getIdentity'),
		getReport: op('gmvMax.getReport'),
		getStoreShopAdUsageCheck: op('gmvMax.getStoreShopAdUsageCheck'),
		getVideo: op('gmvMax.getVideo'),
		listOccupiedCustomShopAds: op('gmvMax.listOccupiedCustomShopAds'),
		listStore: op('gmvMax.listStore'),
		recommendBid: op('gmvMax.recommendBid'),
	},
	identities: {
		create: op('identities.create'),
		delete: op('identities.delete'),
		getInfo: op('identities.getInfo'),
		getLive: op('identities.getLive'),
		getMusicAuthorization: op('identities.getMusicAuthorization'),
		getVideo: op('identities.getVideo'),
		getVideoIdentity: op('identities.getVideoIdentity'),
		list: op('identities.list'),
	},
	leads: {
		getField: op('leads.getField'),
		list: op('leads.list'),
	},
	messageEvents: {
		getMessageEventSet: op('messageEvents.getMessageEventSet'),
	},
	minis: {
		list: op('minis.list'),
	},
	offlineEventSets: {
		create: op('offlineEventSets.create'),
		delete: op('offlineEventSets.delete'),
		list: op('offlineEventSets.list'),
		track: op('offlineEventSets.track'),
		trackBatch: op('offlineEventSets.trackBatch'),
		update: op('offlineEventSets.update'),
	},
	pages: {
		createLeadMock: op('pages.createLeadMock'),
		deleteLeadMock: op('pages.deleteLeadMock'),
		getField: op('pages.getField'),
		getLeadMock: op('pages.getLeadMock'),
		getLibrary: op('pages.getLibrary'),
		list: op('pages.list'),
		transferLibrary: op('pages.transferLibrary'),
	},
	paymentPortfolios: {
		create: op('paymentPortfolios.create'),
		getAdvertiser: op('paymentPortfolios.getAdvertiser'),
		getUser: op('paymentPortfolios.getUser'),
		list: op('paymentPortfolios.list'),
		updateAdvertiser: op('paymentPortfolios.updateAdvertiser'),
		updateCreditLine: op('paymentPortfolios.updateCreditLine'),
	},
	pixels: {
		create: op('pixels.create'),
		createEvent: op('pixels.createEvent'),
		deleteEvent: op('pixels.deleteEvent'),
		getInstantPageEvent: op('pixels.getInstantPageEvent'),
		list: op('pixels.list'),
		statsEvent: op('pixels.statsEvent'),
		track: op('pixels.track'),
		trackBatch: op('pixels.trackBatch'),
		update: op('pixels.update'),
		updateEvent: op('pixels.updateEvent'),
	},
	playables: {
		delete: op('playables.delete'),
		list: op('playables.list'),
		save: op('playables.save'),
		upload: op('playables.upload'),
		validate: op('playables.validate'),
	},
	reachFrequency: {
		cancelOrder: op('reachFrequency.cancelOrder'),
		estimateInventory: op('reachFrequency.estimateInventory'),
		getDeliveryTimezone: op('reachFrequency.getDeliveryTimezone'),
		queryContract: op('reachFrequency.queryContract'),
	},
	reports: {
		cancelTask: op('reports.cancelTask'),
		checkTask: op('reports.checkTask'),
		createTask: op('reports.createTask'),
		downloadTask: op('reports.downloadTask'),
		getAdBenchmark: op('reports.getAdBenchmark'),
		getIntegrated: op('reports.getIntegrated'),
		getVideoPerformance: op('reports.getVideoPerformance'),
	},
	search: {
		getRegion: op('search.getRegion'),
	},
	searchAds: {
		addNegativeKeyword: op('searchAds.addNegativeKeyword'),
		deleteNegativeKeyword: op('searchAds.deleteNegativeKeyword'),
		downloadNegativeKeyword: op('searchAds.downloadNegativeKeyword'),
		getNegativeKeyword: op('searchAds.getNegativeKeyword'),
		updateNegativeKeyword: op('searchAds.updateNegativeKeyword'),
	},
	segments: {
		addMapping: op('segments.addMapping'),
		manageAudience: op('segments.manageAudience'),
	},
	showcase: {
		getIdentity: op('showcase.getIdentity'),
		getProduct: op('showcase.getProduct'),
		getRegion: op('showcase.getRegion'),
	},
	smartPlus: {
		appealAd: op('smartPlus.appealAd'),
		createAd: op('smartPlus.createAd'),
		createAdgroup: op('smartPlus.createAdgroup'),
		createCampaign: op('smartPlus.createCampaign'),
		getAd: op('smartPlus.getAd'),
		getAdReviewInfo: op('smartPlus.getAdReviewInfo'),
		getAdgroup: op('smartPlus.getAdgroup'),
		getCampaign: op('smartPlus.getCampaign'),
		getMaterialReportBreakdown: op('smartPlus.getMaterialReportBreakdown'),
		getMaterialReportOverview: op('smartPlus.getMaterialReportOverview'),
		getMaterialReviewInfo: op('smartPlus.getMaterialReviewInfo'),
		previewAd: op('smartPlus.previewAd'),
		updateAd: op('smartPlus.updateAd'),
		updateAdMaterialStatus: op('smartPlus.updateAdMaterialStatus'),
		updateAdStatus: op('smartPlus.updateAdStatus'),
		updateAdgroup: op('smartPlus.updateAdgroup'),
		updateAdgroupBudget: op('smartPlus.updateAdgroupBudget'),
		updateAdgroupStatus: op('smartPlus.updateAdgroupStatus'),
		updateCampaign: op('smartPlus.updateCampaign'),
		updateCampaignStatus: op('smartPlus.updateCampaignStatus'),
	},
	splitTests: {
		create: op('splitTests.create'),
		end: op('splitTests.end'),
		getResult: op('splitTests.getResult'),
		promote: op('splitTests.promote'),
		update: op('splitTests.update'),
	},
	targeting: {
		search: op('targeting.search'),
	},
	terms: {
		check: op('terms.check'),
		confirm: op('terms.confirm'),
		list: op('terms.list'),
	},
	tiktokInventoryFilters: {
		list: op('tiktokInventoryFilters.list'),
		update: op('tiktokInventoryFilters.update'),
	},
	tools: {
		getActionCategory: op('tools.getActionCategory'),
		getBrandSafetyPartnerAuthorizeStatus: op(
			'tools.getBrandSafetyPartnerAuthorizeStatus',
		),
		getCarrier: op('tools.getCarrier'),
		getContentExclusion: op('tools.getContentExclusion'),
		getContentExclusionTool: op('tools.getContentExclusionTool'),
		getContextualTag: op('tools.getContextualTag'),
		getContextualTagTool: op('tools.getContextualTagTool'),
		getDeviceModel: op('tools.getDeviceModel'),
		getDiagnosis: op('tools.getDiagnosis'),
		getDiagnosisSearchHealth: op('tools.getDiagnosisSearchHealth'),
		getHashtag: op('tools.getHashtag'),
		getInterestCategory: op('tools.getInterestCategory'),
		getInterestKeyword: op('tools.getInterestKeyword'),
		getLanguage: op('tools.getLanguage'),
		getOpenUrl: op('tools.getOpenUrl'),
		getOsVersion: op('tools.getOsVersion'),
		getPhoneRegionCode: op('tools.getPhoneRegionCode'),
		getRegion: op('tools.getRegion'),
		getSearchKeywordKeywordIdea: op('tools.getSearchKeywordKeywordIdea'),
		getTargeting: op('tools.getTargeting'),
		getTimezone: op('tools.getTimezone'),
		getUrlValidate: op('tools.getUrlValidate'),
		getVboStatus: op('tools.getVboStatus'),
		listTargeting: op('tools.listTargeting'),
		recommendBid: op('tools.recommendBid'),
		recommendHashtag: op('tools.recommendHashtag'),
		recommendInterestKeyword: op('tools.recommendInterestKeyword'),
		recommendSearchKeyword: op('tools.recommendSearchKeyword'),
		recommendTargetingCategory: op('tools.recommendTargetingCategory'),
		searchTargeting: op('tools.searchTargeting'),
	},
	ttVideos: {
		authorize: op('ttVideos.authorize'),
		getInfo: op('ttVideos.getInfo'),
		list: op('ttVideos.list'),
		unbind: op('ttVideos.unbind'),
	},
	users: {
		getInfo: op('users.getInfo'),
	},
	videos: {
		createFixTask: op('videos.createFixTask'),
		getFixTask: op('videos.getFixTask'),
	},
} as const;

export const tiktokadsEndpointSchemas = {
	'adGroups.appeal': tiktokadsSchemaEntry('adGroups.appeal'),
	'adGroups.create': tiktokadsSchemaEntry('adGroups.create'),
	'adGroups.createRf': tiktokadsSchemaEntry('adGroups.createRf'),
	'adGroups.getQuota': tiktokadsSchemaEntry('adGroups.getQuota'),
	'adGroups.getReviewInfo': tiktokadsSchemaEntry('adGroups.getReviewInfo'),
	'adGroups.getRfEstimated': tiktokadsSchemaEntry('adGroups.getRfEstimated'),
	'adGroups.list': tiktokadsSchemaEntry('adGroups.list'),
	'adGroups.update': tiktokadsSchemaEntry('adGroups.update'),
	'adGroups.updateBudget': tiktokadsSchemaEntry('adGroups.updateBudget'),
	'adGroups.updateRf': tiktokadsSchemaEntry('adGroups.updateRf'),
	'adGroups.updateStatus': tiktokadsSchemaEntry('adGroups.updateStatus'),
	'ads.create': tiktokadsSchemaEntry('ads.create'),
	'ads.createAco': tiktokadsSchemaEntry('ads.createAco'),
	'ads.estimateAudienceSize': tiktokadsSchemaEntry('ads.estimateAudienceSize'),
	'ads.getAco': tiktokadsSchemaEntry('ads.getAco'),
	'ads.getReviewInfo': tiktokadsSchemaEntry('ads.getReviewInfo'),
	'ads.list': tiktokadsSchemaEntry('ads.list'),
	'ads.update': tiktokadsSchemaEntry('ads.update'),
	'ads.updateAco': tiktokadsSchemaEntry('ads.updateAco'),
	'ads.updateAcoMaterialStatus': tiktokadsSchemaEntry(
		'ads.updateAcoMaterialStatus',
	),
	'ads.updateStatus': tiktokadsSchemaEntry('ads.updateStatus'),
	'advertisers.getBalance': tiktokadsSchemaEntry('advertisers.getBalance'),
	'advertisers.getInfo': tiktokadsSchemaEntry('advertisers.getInfo'),
	'advertisers.getTransaction': tiktokadsSchemaEntry(
		'advertisers.getTransaction',
	),
	'advertisers.update': tiktokadsSchemaEntry('advertisers.update'),
	'apps.create': tiktokadsSchemaEntry('apps.create'),
	'apps.getInfo': tiktokadsSchemaEntry('apps.getInfo'),
	'apps.getOptimizationEvent': tiktokadsSchemaEntry(
		'apps.getOptimizationEvent',
	),
	'apps.getOptimizationEventRetargeting': tiktokadsSchemaEntry(
		'apps.getOptimizationEventRetargeting',
	),
	'apps.list': tiktokadsSchemaEntry('apps.list'),
	'apps.track': tiktokadsSchemaEntry('apps.track'),
	'apps.trackBatch': tiktokadsSchemaEntry('apps.trackBatch'),
	'apps.update': tiktokadsSchemaEntry('apps.update'),
	'assets.getBindQuota': tiktokadsSchemaEntry('assets.getBindQuota'),
	'audienceInsights.getInsight': tiktokadsSchemaEntry(
		'audienceInsights.getInsight',
	),
	'audienceInsights.getInsightOverlap': tiktokadsSchemaEntry(
		'audienceInsights.getInsightOverlap',
	),
	'audiences.applyCustomAudience': tiktokadsSchemaEntry(
		'audiences.applyCustomAudience',
	),
	'audiences.cancelCustomAudienceShare': tiktokadsSchemaEntry(
		'audiences.cancelCustomAudienceShare',
	),
	'audiences.createCustomAudience': tiktokadsSchemaEntry(
		'audiences.createCustomAudience',
	),
	'audiences.createCustomAudienceLookalike': tiktokadsSchemaEntry(
		'audiences.createCustomAudienceLookalike',
	),
	'audiences.createCustomAudienceRule': tiktokadsSchemaEntry(
		'audiences.createCustomAudienceRule',
	),
	'audiences.createSavedAudience': tiktokadsSchemaEntry(
		'audiences.createSavedAudience',
	),
	'audiences.deleteCustomAudience': tiktokadsSchemaEntry(
		'audiences.deleteCustomAudience',
	),
	'audiences.deleteSavedAudience': tiktokadsSchemaEntry(
		'audiences.deleteSavedAudience',
	),
	'audiences.getCustomAudience': tiktokadsSchemaEntry(
		'audiences.getCustomAudience',
	),
	'audiences.getCustomAudienceApplyLog': tiktokadsSchemaEntry(
		'audiences.getCustomAudienceApplyLog',
	),
	'audiences.getCustomAudienceShareLog': tiktokadsSchemaEntry(
		'audiences.getCustomAudienceShareLog',
	),
	'audiences.listCustomAudience': tiktokadsSchemaEntry(
		'audiences.listCustomAudience',
	),
	'audiences.listSavedAudience': tiktokadsSchemaEntry(
		'audiences.listSavedAudience',
	),
	'audiences.shareCustomAudience': tiktokadsSchemaEntry(
		'audiences.shareCustomAudience',
	),
	'audiences.updateCustomAudience': tiktokadsSchemaEntry(
		'audiences.updateCustomAudience',
	),
	'audiences.updateCustomAudienceLookalike': tiktokadsSchemaEntry(
		'audiences.updateCustomAudienceLookalike',
	),
	'audiences.uploadCustomAudienceFile': tiktokadsSchemaEntry(
		'audiences.uploadCustomAudienceFile',
	),
	'automatedRules.bindRules': tiktokadsSchemaEntry('automatedRules.bindRules'),
	'automatedRules.createRule': tiktokadsSchemaEntry(
		'automatedRules.createRule',
	),
	'automatedRules.getRule': tiktokadsSchemaEntry('automatedRules.getRule'),
	'automatedRules.getRuleResult': tiktokadsSchemaEntry(
		'automatedRules.getRuleResult',
	),
	'automatedRules.listRule': tiktokadsSchemaEntry('automatedRules.listRule'),
	'automatedRules.listRuleResult': tiktokadsSchemaEntry(
		'automatedRules.listRuleResult',
	),
	'automatedRules.updateRule': tiktokadsSchemaEntry(
		'automatedRules.updateRule',
	),
	'automatedRules.updateRuleStatus': tiktokadsSchemaEntry(
		'automatedRules.updateRuleStatus',
	),
	'blockedWords.check': tiktokadsSchemaEntry('blockedWords.check'),
	'blockedWords.checkTask': tiktokadsSchemaEntry('blockedWords.checkTask'),
	'blockedWords.create': tiktokadsSchemaEntry('blockedWords.create'),
	'blockedWords.createTask': tiktokadsSchemaEntry('blockedWords.createTask'),
	'blockedWords.delete': tiktokadsSchemaEntry('blockedWords.delete'),
	'blockedWords.downloadTask': tiktokadsSchemaEntry(
		'blockedWords.downloadTask',
	),
	'blockedWords.list': tiktokadsSchemaEntry('blockedWords.list'),
	'blockedWords.update': tiktokadsSchemaEntry('blockedWords.update'),
	'businessCenters.addPartner': tiktokadsSchemaEntry(
		'businessCenters.addPartner',
	),
	'businessCenters.assignAsset': tiktokadsSchemaEntry(
		'businessCenters.assignAsset',
	),
	'businessCenters.assignAssetAdvertiser': tiktokadsSchemaEntry(
		'businessCenters.assignAssetAdvertiser',
	),
	'businessCenters.checkAdvertiserUnionpayInfo': tiktokadsSchemaEntry(
		'businessCenters.checkAdvertiserUnionpayInfo',
	),
	'businessCenters.createAdvertiser': tiktokadsSchemaEntry(
		'businessCenters.createAdvertiser',
	),
	'businessCenters.createAssetGroup': tiktokadsSchemaEntry(
		'businessCenters.createAssetGroup',
	),
	'businessCenters.createBillingGroup': tiktokadsSchemaEntry(
		'businessCenters.createBillingGroup',
	),
	'businessCenters.createInvoiceTask': tiktokadsSchemaEntry(
		'businessCenters.createInvoiceTask',
	),
	'businessCenters.createOa': tiktokadsSchemaEntry('businessCenters.createOa'),
	'businessCenters.deleteAssetAdmin': tiktokadsSchemaEntry(
		'businessCenters.deleteAssetAdmin',
	),
	'businessCenters.deleteAssetGroup': tiktokadsSchemaEntry(
		'businessCenters.deleteAssetGroup',
	),
	'businessCenters.deleteMember': tiktokadsSchemaEntry(
		'businessCenters.deleteMember',
	),
	'businessCenters.deletePartner': tiktokadsSchemaEntry(
		'businessCenters.deletePartner',
	),
	'businessCenters.deletePartnerAsset': tiktokadsSchemaEntry(
		'businessCenters.deletePartnerAsset',
	),
	'businessCenters.disableAdvertiser': tiktokadsSchemaEntry(
		'businessCenters.disableAdvertiser',
	),
	'businessCenters.downloadInvoice': tiktokadsSchemaEntry(
		'businessCenters.downloadInvoice',
	),
	'businessCenters.getAccountAuthorizationUrl': tiktokadsSchemaEntry(
		'businessCenters.getAccountAuthorizationUrl',
	),
	'businessCenters.getAccountBudgetChangelog': tiktokadsSchemaEntry(
		'businessCenters.getAccountBudgetChangelog',
	),
	'businessCenters.getAccountCost': tiktokadsSchemaEntry(
		'businessCenters.getAccountCost',
	),
	'businessCenters.getAccountTransaction': tiktokadsSchemaEntry(
		'businessCenters.getAccountTransaction',
	),
	'businessCenters.getAdvertiserAttribute': tiktokadsSchemaEntry(
		'businessCenters.getAdvertiserAttribute',
	),
	'businessCenters.getAdvertiserQualification': tiktokadsSchemaEntry(
		'businessCenters.getAdvertiserQualification',
	),
	'businessCenters.getAsset': tiktokadsSchemaEntry('businessCenters.getAsset'),
	'businessCenters.getAssetAdmin': tiktokadsSchemaEntry(
		'businessCenters.getAssetAdmin',
	),
	'businessCenters.getAssetAdvertiserAssigned': tiktokadsSchemaEntry(
		'businessCenters.getAssetAdvertiserAssigned',
	),
	'businessCenters.getAssetGroup': tiktokadsSchemaEntry(
		'businessCenters.getAssetGroup',
	),
	'businessCenters.getAssetMember': tiktokadsSchemaEntry(
		'businessCenters.getAssetMember',
	),
	'businessCenters.getAssetPartner': tiktokadsSchemaEntry(
		'businessCenters.getAssetPartner',
	),
	'businessCenters.getBalance': tiktokadsSchemaEntry(
		'businessCenters.getBalance',
	),
	'businessCenters.getBillingGroup': tiktokadsSchemaEntry(
		'businessCenters.getBillingGroup',
	),
	'businessCenters.getInvoice': tiktokadsSchemaEntry(
		'businessCenters.getInvoice',
	),
	'businessCenters.getInvoiceTask': tiktokadsSchemaEntry(
		'businessCenters.getInvoiceTask',
	),
	'businessCenters.getInvoiceUnpaid': tiktokadsSchemaEntry(
		'businessCenters.getInvoiceUnpaid',
	),
	'businessCenters.getMember': tiktokadsSchemaEntry(
		'businessCenters.getMember',
	),
	'businessCenters.getPartner': tiktokadsSchemaEntry(
		'businessCenters.getPartner',
	),
	'businessCenters.getPartnerAsset': tiktokadsSchemaEntry(
		'businessCenters.getPartnerAsset',
	),
	'businessCenters.getPixelLink': tiktokadsSchemaEntry(
		'businessCenters.getPixelLink',
	),
	'businessCenters.getTransaction': tiktokadsSchemaEntry(
		'businessCenters.getTransaction',
	),
	'businessCenters.inviteMember': tiktokadsSchemaEntry(
		'businessCenters.inviteMember',
	),
	'businessCenters.list': tiktokadsSchemaEntry('businessCenters.list'),
	'businessCenters.listAssetGroup': tiktokadsSchemaEntry(
		'businessCenters.listAssetGroup',
	),
	'businessCenters.listBillingGroupAdvertiser': tiktokadsSchemaEntry(
		'businessCenters.listBillingGroupAdvertiser',
	),
	'businessCenters.listInvoiceTask': tiktokadsSchemaEntry(
		'businessCenters.listInvoiceTask',
	),
	'businessCenters.submitAdvertiserUnionpayInfo': tiktokadsSchemaEntry(
		'businessCenters.submitAdvertiserUnionpayInfo',
	),
	'businessCenters.transfer': tiktokadsSchemaEntry('businessCenters.transfer'),
	'businessCenters.transferPixel': tiktokadsSchemaEntry(
		'businessCenters.transferPixel',
	),
	'businessCenters.unassignAsset': tiktokadsSchemaEntry(
		'businessCenters.unassignAsset',
	),
	'businessCenters.unassignAssetAdvertiser': tiktokadsSchemaEntry(
		'businessCenters.unassignAssetAdvertiser',
	),
	'businessCenters.updateAssetGroup': tiktokadsSchemaEntry(
		'businessCenters.updateAssetGroup',
	),
	'businessCenters.updateBillingGroup': tiktokadsSchemaEntry(
		'businessCenters.updateBillingGroup',
	),
	'businessCenters.updateMember': tiktokadsSchemaEntry(
		'businessCenters.updateMember',
	),
	'businessCenters.updatePixelLink': tiktokadsSchemaEntry(
		'businessCenters.updatePixelLink',
	),
	'businessCenters.uploadImage': tiktokadsSchemaEntry(
		'businessCenters.uploadImage',
	),
	'campaignLabels.list': tiktokadsSchemaEntry('campaignLabels.list'),
	'campaigns.checkCopyTask': tiktokadsSchemaEntry('campaigns.checkCopyTask'),
	'campaigns.create': tiktokadsSchemaEntry('campaigns.create'),
	'campaigns.createCopyTask': tiktokadsSchemaEntry('campaigns.createCopyTask'),
	'campaigns.createGmvMax': tiktokadsSchemaEntry('campaigns.createGmvMax'),
	'campaigns.createGmvMaxSession': tiktokadsSchemaEntry(
		'campaigns.createGmvMaxSession',
	),
	'campaigns.deleteGmvMaxSession': tiktokadsSchemaEntry(
		'campaigns.deleteGmvMaxSession',
	),
	'campaigns.getGmvMax': tiktokadsSchemaEntry('campaigns.getGmvMax'),
	'campaigns.getGmvMaxSession': tiktokadsSchemaEntry(
		'campaigns.getGmvMaxSession',
	),
	'campaigns.getQuota': tiktokadsSchemaEntry('campaigns.getQuota'),
	'campaigns.list': tiktokadsSchemaEntry('campaigns.list'),
	'campaigns.listGmvMaxSession': tiktokadsSchemaEntry(
		'campaigns.listGmvMaxSession',
	),
	'campaigns.update': tiktokadsSchemaEntry('campaigns.update'),
	'campaigns.updateGmvMax': tiktokadsSchemaEntry('campaigns.updateGmvMax'),
	'campaigns.updateGmvMaxCreative': tiktokadsSchemaEntry(
		'campaigns.updateGmvMaxCreative',
	),
	'campaigns.updateGmvMaxSession': tiktokadsSchemaEntry(
		'campaigns.updateGmvMaxSession',
	),
	'campaigns.updateStatus': tiktokadsSchemaEntry('campaigns.updateStatus'),
	'catalogs.bindEventsource': tiktokadsSchemaEntry('catalogs.bindEventsource'),
	'catalogs.capitalize': tiktokadsSchemaEntry('catalogs.capitalize'),
	'catalogs.create': tiktokadsSchemaEntry('catalogs.create'),
	'catalogs.createFeed': tiktokadsSchemaEntry('catalogs.createFeed'),
	'catalogs.delete': tiktokadsSchemaEntry('catalogs.delete'),
	'catalogs.deleteFeed': tiktokadsSchemaEntry('catalogs.deleteFeed'),
	'catalogs.deleteProduct': tiktokadsSchemaEntry('catalogs.deleteProduct'),
	'catalogs.deleteVideo': tiktokadsSchemaEntry('catalogs.deleteVideo'),
	'catalogs.getAvailableCountry': tiktokadsSchemaEntry(
		'catalogs.getAvailableCountry',
	),
	'catalogs.getEventsourceBind': tiktokadsSchemaEntry(
		'catalogs.getEventsourceBind',
	),
	'catalogs.getFeed': tiktokadsSchemaEntry('catalogs.getFeed'),
	'catalogs.getFeedLog': tiktokadsSchemaEntry('catalogs.getFeedLog'),
	'catalogs.getInsightCategory': tiktokadsSchemaEntry(
		'catalogs.getInsightCategory',
	),
	'catalogs.getInsightFilter': tiktokadsSchemaEntry(
		'catalogs.getInsightFilter',
	),
	'catalogs.getInsightProduct': tiktokadsSchemaEntry(
		'catalogs.getInsightProduct',
	),
	'catalogs.getLexicon': tiktokadsSchemaEntry('catalogs.getLexicon'),
	'catalogs.getLocationCurrency': tiktokadsSchemaEntry(
		'catalogs.getLocationCurrency',
	),
	'catalogs.getOverview': tiktokadsSchemaEntry('catalogs.getOverview'),
	'catalogs.getProduct': tiktokadsSchemaEntry('catalogs.getProduct'),
	'catalogs.getProductLog': tiktokadsSchemaEntry('catalogs.getProductLog'),
	'catalogs.getSetProduct': tiktokadsSchemaEntry('catalogs.getSetProduct'),
	'catalogs.getVideo': tiktokadsSchemaEntry('catalogs.getVideo'),
	'catalogs.getVideoLog': tiktokadsSchemaEntry('catalogs.getVideoLog'),
	'catalogs.list': tiktokadsSchemaEntry('catalogs.list'),
	'catalogs.setCreate': tiktokadsSchemaEntry('catalogs.setCreate'),
	'catalogs.setDelete': tiktokadsSchemaEntry('catalogs.setDelete'),
	'catalogs.setGet': tiktokadsSchemaEntry('catalogs.setGet'),
	'catalogs.setUpdate': tiktokadsSchemaEntry('catalogs.setUpdate'),
	'catalogs.setUpload': tiktokadsSchemaEntry('catalogs.setUpload'),
	'catalogs.unbindEventsource': tiktokadsSchemaEntry(
		'catalogs.unbindEventsource',
	),
	'catalogs.update': tiktokadsSchemaEntry('catalogs.update'),
	'catalogs.updateFeed': tiktokadsSchemaEntry('catalogs.updateFeed'),
	'catalogs.updateFeedSchedule': tiktokadsSchemaEntry(
		'catalogs.updateFeedSchedule',
	),
	'catalogs.updateProduct': tiktokadsSchemaEntry('catalogs.updateProduct'),
	'catalogs.uploadProduct': tiktokadsSchemaEntry('catalogs.uploadProduct'),
	'catalogs.uploadProductFile': tiktokadsSchemaEntry(
		'catalogs.uploadProductFile',
	),
	'catalogs.uploadVideoFile': tiktokadsSchemaEntry('catalogs.uploadVideoFile'),
	'changeLogs.checkTask': tiktokadsSchemaEntry('changeLogs.checkTask'),
	'changeLogs.createTask': tiktokadsSchemaEntry('changeLogs.createTask'),
	'changeLogs.downloadTask': tiktokadsSchemaEntry('changeLogs.downloadTask'),
	'changeLogs.list': tiktokadsSchemaEntry('changeLogs.list'),
	'comments.checkTask': tiktokadsSchemaEntry('comments.checkTask'),
	'comments.createTask': tiktokadsSchemaEntry('comments.createTask'),
	'comments.delete': tiktokadsSchemaEntry('comments.delete'),
	'comments.downloadTask': tiktokadsSchemaEntry('comments.downloadTask'),
	'comments.getReference': tiktokadsSchemaEntry('comments.getReference'),
	'comments.list': tiktokadsSchemaEntry('comments.list'),
	'comments.post': tiktokadsSchemaEntry('comments.post'),
	'comments.updateStatus': tiktokadsSchemaEntry('comments.updateStatus'),
	'creativeFatigue.list': tiktokadsSchemaEntry('creativeFatigue.list'),
	'creatives.createAdsPreview': tiktokadsSchemaEntry(
		'creatives.createAdsPreview',
	),
	'creatives.createAutoMessage': tiktokadsSchemaEntry(
		'creatives.createAutoMessage',
	),
	'creatives.createPortfolio': tiktokadsSchemaEntry(
		'creatives.createPortfolio',
	),
	'creatives.deleteAsset': tiktokadsSchemaEntry('creatives.deleteAsset'),
	'creatives.deletePortfolio': tiktokadsSchemaEntry(
		'creatives.deletePortfolio',
	),
	'creatives.editImage': tiktokadsSchemaEntry('creatives.editImage'),
	'creatives.feedbackSmartText': tiktokadsSchemaEntry(
		'creatives.feedbackSmartText',
	),
	'creatives.generateSmartText': tiktokadsSchemaEntry(
		'creatives.generateSmartText',
	),
	'creatives.getAutoMessage': tiktokadsSchemaEntry('creatives.getAutoMessage'),
	'creatives.getPortfolio': tiktokadsSchemaEntry('creatives.getPortfolio'),
	'creatives.getReport': tiktokadsSchemaEntry('creatives.getReport'),
	'creatives.listPortfolio': tiktokadsSchemaEntry('creatives.listPortfolio'),
	'creatives.recommendCta': tiktokadsSchemaEntry('creatives.recommendCta'),
	'crm.list': tiktokadsSchemaEntry('crm.list'),
	'customConversions.create': tiktokadsSchemaEntry('customConversions.create'),
	'customConversions.delete': tiktokadsSchemaEntry('customConversions.delete'),
	'customConversions.list': tiktokadsSchemaEntry('customConversions.list'),
	'customConversions.listCustomConversion': tiktokadsSchemaEntry(
		'customConversions.listCustomConversion',
	),
	'customConversions.update': tiktokadsSchemaEntry('customConversions.update'),
	'diagnostics.createCatalogProductTask': tiktokadsSchemaEntry(
		'diagnostics.createCatalogProductTask',
	),
	'diagnostics.getCatalog': tiktokadsSchemaEntry('diagnostics.getCatalog'),
	'diagnostics.getCatalogEventsourceIssue': tiktokadsSchemaEntry(
		'diagnostics.getCatalogEventsourceIssue',
	),
	'diagnostics.getCatalogEventsourceMetric': tiktokadsSchemaEntry(
		'diagnostics.getCatalogEventsourceMetric',
	),
	'diagnostics.getCatalogProductTask': tiktokadsSchemaEntry(
		'diagnostics.getCatalogProductTask',
	),
	'discovery.detail': tiktokadsSchemaEntry('discovery.detail'),
	'discovery.getCmlTrendingList': tiktokadsSchemaEntry(
		'discovery.getCmlTrendingList',
	),
	'discovery.getCmlVideoList': tiktokadsSchemaEntry(
		'discovery.getCmlVideoList',
	),
	'discovery.getTrendingList': tiktokadsSchemaEntry(
		'discovery.getTrendingList',
	),
	'discovery.getTrendingSearchKeyword': tiktokadsSchemaEntry(
		'discovery.getTrendingSearchKeyword',
	),
	'discovery.getVideoList': tiktokadsSchemaEntry('discovery.getVideoList'),
	'discovery.searchTrending': tiktokadsSchemaEntry('discovery.searchTrending'),
	'files.checkName': tiktokadsSchemaEntry('files.checkName'),
	'files.finishUpload': tiktokadsSchemaEntry('files.finishUpload'),
	'files.getImageAd': tiktokadsSchemaEntry('files.getImageAd'),
	'files.getMusic': tiktokadsSchemaEntry('files.getMusic'),
	'files.getVideoAd': tiktokadsSchemaEntry('files.getVideoAd'),
	'files.getVideoSuggestcover': tiktokadsSchemaEntry(
		'files.getVideoSuggestcover',
	),
	'files.searchImageAd': tiktokadsSchemaEntry('files.searchImageAd'),
	'files.searchVideoAd': tiktokadsSchemaEntry('files.searchVideoAd'),
	'files.startUpload': tiktokadsSchemaEntry('files.startUpload'),
	'files.updateImageAd': tiktokadsSchemaEntry('files.updateImageAd'),
	'files.updateVideoAd': tiktokadsSchemaEntry('files.updateVideoAd'),
	'files.uploadChunk': tiktokadsSchemaEntry('files.uploadChunk'),
	'files.uploadImageAd': tiktokadsSchemaEntry('files.uploadImageAd'),
	'files.uploadMusic': tiktokadsSchemaEntry('files.uploadMusic'),
	'files.uploadTemporarily': tiktokadsSchemaEntry('files.uploadTemporarily'),
	'files.uploadVideoAd': tiktokadsSchemaEntry('files.uploadVideoAd'),
	'gmvMax.createExclusiveAuthorization': tiktokadsSchemaEntry(
		'gmvMax.createExclusiveAuthorization',
	),
	'gmvMax.getCampaign': tiktokadsSchemaEntry('gmvMax.getCampaign'),
	'gmvMax.getCustomAnchorVideoList': tiktokadsSchemaEntry(
		'gmvMax.getCustomAnchorVideoList',
	),
	'gmvMax.getExclusiveAuthorization': tiktokadsSchemaEntry(
		'gmvMax.getExclusiveAuthorization',
	),
	'gmvMax.getIdentity': tiktokadsSchemaEntry('gmvMax.getIdentity'),
	'gmvMax.getReport': tiktokadsSchemaEntry('gmvMax.getReport'),
	'gmvMax.getStoreShopAdUsageCheck': tiktokadsSchemaEntry(
		'gmvMax.getStoreShopAdUsageCheck',
	),
	'gmvMax.getVideo': tiktokadsSchemaEntry('gmvMax.getVideo'),
	'gmvMax.listOccupiedCustomShopAds': tiktokadsSchemaEntry(
		'gmvMax.listOccupiedCustomShopAds',
	),
	'gmvMax.listStore': tiktokadsSchemaEntry('gmvMax.listStore'),
	'gmvMax.recommendBid': tiktokadsSchemaEntry('gmvMax.recommendBid'),
	'identities.create': tiktokadsSchemaEntry('identities.create'),
	'identities.delete': tiktokadsSchemaEntry('identities.delete'),
	'identities.getInfo': tiktokadsSchemaEntry('identities.getInfo'),
	'identities.getLive': tiktokadsSchemaEntry('identities.getLive'),
	'identities.getMusicAuthorization': tiktokadsSchemaEntry(
		'identities.getMusicAuthorization',
	),
	'identities.getVideo': tiktokadsSchemaEntry('identities.getVideo'),
	'identities.getVideoIdentity': tiktokadsSchemaEntry(
		'identities.getVideoIdentity',
	),
	'identities.list': tiktokadsSchemaEntry('identities.list'),
	'leads.getField': tiktokadsSchemaEntry('leads.getField'),
	'leads.list': tiktokadsSchemaEntry('leads.list'),
	'messageEvents.getMessageEventSet': tiktokadsSchemaEntry(
		'messageEvents.getMessageEventSet',
	),
	'minis.list': tiktokadsSchemaEntry('minis.list'),
	'offlineEventSets.create': tiktokadsSchemaEntry('offlineEventSets.create'),
	'offlineEventSets.delete': tiktokadsSchemaEntry('offlineEventSets.delete'),
	'offlineEventSets.list': tiktokadsSchemaEntry('offlineEventSets.list'),
	'offlineEventSets.track': tiktokadsSchemaEntry('offlineEventSets.track'),
	'offlineEventSets.trackBatch': tiktokadsSchemaEntry(
		'offlineEventSets.trackBatch',
	),
	'offlineEventSets.update': tiktokadsSchemaEntry('offlineEventSets.update'),
	'pages.createLeadMock': tiktokadsSchemaEntry('pages.createLeadMock'),
	'pages.deleteLeadMock': tiktokadsSchemaEntry('pages.deleteLeadMock'),
	'pages.getField': tiktokadsSchemaEntry('pages.getField'),
	'pages.getLeadMock': tiktokadsSchemaEntry('pages.getLeadMock'),
	'pages.getLibrary': tiktokadsSchemaEntry('pages.getLibrary'),
	'pages.list': tiktokadsSchemaEntry('pages.list'),
	'pages.transferLibrary': tiktokadsSchemaEntry('pages.transferLibrary'),
	'paymentPortfolios.create': tiktokadsSchemaEntry('paymentPortfolios.create'),
	'paymentPortfolios.getAdvertiser': tiktokadsSchemaEntry(
		'paymentPortfolios.getAdvertiser',
	),
	'paymentPortfolios.getUser': tiktokadsSchemaEntry(
		'paymentPortfolios.getUser',
	),
	'paymentPortfolios.list': tiktokadsSchemaEntry('paymentPortfolios.list'),
	'paymentPortfolios.updateAdvertiser': tiktokadsSchemaEntry(
		'paymentPortfolios.updateAdvertiser',
	),
	'paymentPortfolios.updateCreditLine': tiktokadsSchemaEntry(
		'paymentPortfolios.updateCreditLine',
	),
	'pixels.create': tiktokadsSchemaEntry('pixels.create'),
	'pixels.createEvent': tiktokadsSchemaEntry('pixels.createEvent'),
	'pixels.deleteEvent': tiktokadsSchemaEntry('pixels.deleteEvent'),
	'pixels.getInstantPageEvent': tiktokadsSchemaEntry(
		'pixels.getInstantPageEvent',
	),
	'pixels.list': tiktokadsSchemaEntry('pixels.list'),
	'pixels.statsEvent': tiktokadsSchemaEntry('pixels.statsEvent'),
	'pixels.track': tiktokadsSchemaEntry('pixels.track'),
	'pixels.trackBatch': tiktokadsSchemaEntry('pixels.trackBatch'),
	'pixels.update': tiktokadsSchemaEntry('pixels.update'),
	'pixels.updateEvent': tiktokadsSchemaEntry('pixels.updateEvent'),
	'playables.delete': tiktokadsSchemaEntry('playables.delete'),
	'playables.list': tiktokadsSchemaEntry('playables.list'),
	'playables.save': tiktokadsSchemaEntry('playables.save'),
	'playables.upload': tiktokadsSchemaEntry('playables.upload'),
	'playables.validate': tiktokadsSchemaEntry('playables.validate'),
	'reachFrequency.cancelOrder': tiktokadsSchemaEntry(
		'reachFrequency.cancelOrder',
	),
	'reachFrequency.estimateInventory': tiktokadsSchemaEntry(
		'reachFrequency.estimateInventory',
	),
	'reachFrequency.getDeliveryTimezone': tiktokadsSchemaEntry(
		'reachFrequency.getDeliveryTimezone',
	),
	'reachFrequency.queryContract': tiktokadsSchemaEntry(
		'reachFrequency.queryContract',
	),
	'reports.cancelTask': tiktokadsSchemaEntry('reports.cancelTask'),
	'reports.checkTask': tiktokadsSchemaEntry('reports.checkTask'),
	'reports.createTask': tiktokadsSchemaEntry('reports.createTask'),
	'reports.downloadTask': tiktokadsSchemaEntry('reports.downloadTask'),
	'reports.getAdBenchmark': tiktokadsSchemaEntry('reports.getAdBenchmark'),
	'reports.getIntegrated': tiktokadsSchemaEntry('reports.getIntegrated'),
	'reports.getVideoPerformance': tiktokadsSchemaEntry(
		'reports.getVideoPerformance',
	),
	'search.getRegion': tiktokadsSchemaEntry('search.getRegion'),
	'searchAds.addNegativeKeyword': tiktokadsSchemaEntry(
		'searchAds.addNegativeKeyword',
	),
	'searchAds.deleteNegativeKeyword': tiktokadsSchemaEntry(
		'searchAds.deleteNegativeKeyword',
	),
	'searchAds.downloadNegativeKeyword': tiktokadsSchemaEntry(
		'searchAds.downloadNegativeKeyword',
	),
	'searchAds.getNegativeKeyword': tiktokadsSchemaEntry(
		'searchAds.getNegativeKeyword',
	),
	'searchAds.updateNegativeKeyword': tiktokadsSchemaEntry(
		'searchAds.updateNegativeKeyword',
	),
	'segments.addMapping': tiktokadsSchemaEntry('segments.addMapping'),
	'segments.manageAudience': tiktokadsSchemaEntry('segments.manageAudience'),
	'showcase.getIdentity': tiktokadsSchemaEntry('showcase.getIdentity'),
	'showcase.getProduct': tiktokadsSchemaEntry('showcase.getProduct'),
	'showcase.getRegion': tiktokadsSchemaEntry('showcase.getRegion'),
	'smartPlus.appealAd': tiktokadsSchemaEntry('smartPlus.appealAd'),
	'smartPlus.createAd': tiktokadsSchemaEntry('smartPlus.createAd'),
	'smartPlus.createAdgroup': tiktokadsSchemaEntry('smartPlus.createAdgroup'),
	'smartPlus.createCampaign': tiktokadsSchemaEntry('smartPlus.createCampaign'),
	'smartPlus.getAd': tiktokadsSchemaEntry('smartPlus.getAd'),
	'smartPlus.getAdReviewInfo': tiktokadsSchemaEntry(
		'smartPlus.getAdReviewInfo',
	),
	'smartPlus.getAdgroup': tiktokadsSchemaEntry('smartPlus.getAdgroup'),
	'smartPlus.getCampaign': tiktokadsSchemaEntry('smartPlus.getCampaign'),
	'smartPlus.getMaterialReportBreakdown': tiktokadsSchemaEntry(
		'smartPlus.getMaterialReportBreakdown',
	),
	'smartPlus.getMaterialReportOverview': tiktokadsSchemaEntry(
		'smartPlus.getMaterialReportOverview',
	),
	'smartPlus.getMaterialReviewInfo': tiktokadsSchemaEntry(
		'smartPlus.getMaterialReviewInfo',
	),
	'smartPlus.previewAd': tiktokadsSchemaEntry('smartPlus.previewAd'),
	'smartPlus.updateAd': tiktokadsSchemaEntry('smartPlus.updateAd'),
	'smartPlus.updateAdMaterialStatus': tiktokadsSchemaEntry(
		'smartPlus.updateAdMaterialStatus',
	),
	'smartPlus.updateAdStatus': tiktokadsSchemaEntry('smartPlus.updateAdStatus'),
	'smartPlus.updateAdgroup': tiktokadsSchemaEntry('smartPlus.updateAdgroup'),
	'smartPlus.updateAdgroupBudget': tiktokadsSchemaEntry(
		'smartPlus.updateAdgroupBudget',
	),
	'smartPlus.updateAdgroupStatus': tiktokadsSchemaEntry(
		'smartPlus.updateAdgroupStatus',
	),
	'smartPlus.updateCampaign': tiktokadsSchemaEntry('smartPlus.updateCampaign'),
	'smartPlus.updateCampaignStatus': tiktokadsSchemaEntry(
		'smartPlus.updateCampaignStatus',
	),
	'splitTests.create': tiktokadsSchemaEntry('splitTests.create'),
	'splitTests.end': tiktokadsSchemaEntry('splitTests.end'),
	'splitTests.getResult': tiktokadsSchemaEntry('splitTests.getResult'),
	'splitTests.promote': tiktokadsSchemaEntry('splitTests.promote'),
	'splitTests.update': tiktokadsSchemaEntry('splitTests.update'),
	'targeting.search': tiktokadsSchemaEntry('targeting.search'),
	'terms.check': tiktokadsSchemaEntry('terms.check'),
	'terms.confirm': tiktokadsSchemaEntry('terms.confirm'),
	'terms.list': tiktokadsSchemaEntry('terms.list'),
	'tiktokInventoryFilters.list': tiktokadsSchemaEntry(
		'tiktokInventoryFilters.list',
	),
	'tiktokInventoryFilters.update': tiktokadsSchemaEntry(
		'tiktokInventoryFilters.update',
	),
	'tools.getActionCategory': tiktokadsSchemaEntry('tools.getActionCategory'),
	'tools.getBrandSafetyPartnerAuthorizeStatus': tiktokadsSchemaEntry(
		'tools.getBrandSafetyPartnerAuthorizeStatus',
	),
	'tools.getCarrier': tiktokadsSchemaEntry('tools.getCarrier'),
	'tools.getContentExclusion': tiktokadsSchemaEntry(
		'tools.getContentExclusion',
	),
	'tools.getContentExclusionTool': tiktokadsSchemaEntry(
		'tools.getContentExclusionTool',
	),
	'tools.getContextualTag': tiktokadsSchemaEntry('tools.getContextualTag'),
	'tools.getContextualTagTool': tiktokadsSchemaEntry(
		'tools.getContextualTagTool',
	),
	'tools.getDeviceModel': tiktokadsSchemaEntry('tools.getDeviceModel'),
	'tools.getDiagnosis': tiktokadsSchemaEntry('tools.getDiagnosis'),
	'tools.getDiagnosisSearchHealth': tiktokadsSchemaEntry(
		'tools.getDiagnosisSearchHealth',
	),
	'tools.getHashtag': tiktokadsSchemaEntry('tools.getHashtag'),
	'tools.getInterestCategory': tiktokadsSchemaEntry(
		'tools.getInterestCategory',
	),
	'tools.getInterestKeyword': tiktokadsSchemaEntry('tools.getInterestKeyword'),
	'tools.getLanguage': tiktokadsSchemaEntry('tools.getLanguage'),
	'tools.getOpenUrl': tiktokadsSchemaEntry('tools.getOpenUrl'),
	'tools.getOsVersion': tiktokadsSchemaEntry('tools.getOsVersion'),
	'tools.getPhoneRegionCode': tiktokadsSchemaEntry('tools.getPhoneRegionCode'),
	'tools.getRegion': tiktokadsSchemaEntry('tools.getRegion'),
	'tools.getSearchKeywordKeywordIdea': tiktokadsSchemaEntry(
		'tools.getSearchKeywordKeywordIdea',
	),
	'tools.getTargeting': tiktokadsSchemaEntry('tools.getTargeting'),
	'tools.getTimezone': tiktokadsSchemaEntry('tools.getTimezone'),
	'tools.getUrlValidate': tiktokadsSchemaEntry('tools.getUrlValidate'),
	'tools.getVboStatus': tiktokadsSchemaEntry('tools.getVboStatus'),
	'tools.listTargeting': tiktokadsSchemaEntry('tools.listTargeting'),
	'tools.recommendBid': tiktokadsSchemaEntry('tools.recommendBid'),
	'tools.recommendHashtag': tiktokadsSchemaEntry('tools.recommendHashtag'),
	'tools.recommendInterestKeyword': tiktokadsSchemaEntry(
		'tools.recommendInterestKeyword',
	),
	'tools.recommendSearchKeyword': tiktokadsSchemaEntry(
		'tools.recommendSearchKeyword',
	),
	'tools.recommendTargetingCategory': tiktokadsSchemaEntry(
		'tools.recommendTargetingCategory',
	),
	'tools.searchTargeting': tiktokadsSchemaEntry('tools.searchTargeting'),
	'ttVideos.authorize': tiktokadsSchemaEntry('ttVideos.authorize'),
	'ttVideos.getInfo': tiktokadsSchemaEntry('ttVideos.getInfo'),
	'ttVideos.list': tiktokadsSchemaEntry('ttVideos.list'),
	'ttVideos.unbind': tiktokadsSchemaEntry('ttVideos.unbind'),
	'users.getInfo': tiktokadsSchemaEntry('users.getInfo'),
	'videos.createFixTask': tiktokadsSchemaEntry('videos.createFixTask'),
	'videos.getFixTask': tiktokadsSchemaEntry('videos.getFixTask'),
} satisfies RequiredPluginEndpointSchemas<typeof tiktokadsEndpointsNested>;

export const tiktokadsEndpointMeta = {
	'adGroups.appeal': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Use this endpoint to appeal the rejection decision, that is, to request for the ad group to be re-evaluated, when your ad group is rejected during review. After the appeal, you need to wait for some time and call the /adgroup/review_info/ endpoint to check the appeal status and see if the review status is updated.',
	},
	'adGroups.create': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Use this endpoint to create a Manual Ad Group. At the ad group level, you can configure placement, audience settings (see Ad Targeting), budget, schedules, as well as bidding and optimization options for ads. To learn about the procedure and the essential data fields to create an ad group, see Create an Ad Group. Permission scope: Ads Management > Ad Group > Create and Update Ad Groups.',
	},
	'adGroups.createRf': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Use this endpoint to create a Reach & Frequency ad group. See Create a Reach & Frequency campaign for detailed instructions. Permission scope: Reach & Frequency > Create and Update Ad Groups.',
	},
	'adGroups.getQuota': {
		riskLevel: 'read',
		description:
			'Use this endpoint to get the dynamic quota on the number of active auction ad groups that an advertiser can have. Permission scope: Ads Management > Ad Group > Read Ad Groups.',
	},
	'adGroups.getReviewInfo': {
		riskLevel: 'read',
		description:
			'Use this endpoint to get information about the review of ad groups. An ad group needs to be approved before it can be deployed, and it may get rejected due to various reasons, such as incorrect placement or targeting selections. Based on the rejection reasons and suggestions you get, you can adjust your ad group accordingly. Permission scope: Ads Management > Ad Group> Read Ad Groups.',
	},
	'adGroups.getRfEstimated': {
		riskLevel: 'read',
		description:
			'Use this endpoint to query the estimated daily cost and frequency distribution. If the adgroup does not have a valid estimate, no corresponding record will be returned. Permission scope: Reach & Frequency > Create and Update Ad Groups.',
	},
	'adGroups.list': {
		riskLevel: 'read',
		description:
			'Use this endpoint to obtain detailed information of an ad group or ad groups. The returned information from this query can be customized by specifying the information needed in the `fields` field of the request. Use the `filtering` field to specify which ad group is returned. Permission scope: Ads Management > Ad Group > Read Ad Groups.',
	},
	'adGroups.update': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Use this endpoint to update an ad group. Not all information of an ad group can be modified (For example, placement). Important This update mode of this endpoint is full replacement, not incremental update. Even if you only want to update one data field, you need to specify all required data fields. Permission scope: Ads Management > Ad Group > Create and Update Ad Groups.',
	},
	'adGroups.updateBudget': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Use this endpoint to update the lifetime budgets of one or more ad groups or set a scheduled budget changes to the daily budgets or dynamic daily budgets of one or more ad groups. The scheduled budget changes will take effect starting around 00:00 a.m. the next day in the ad account's time zone. Permission scope: Ads Management > Ad Group > Create and Update Ad Groups.",
	},
	'adGroups.updateRf': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Use this endpoint to update Reach & Frequency ad groups. Permission scope: Reach & Frequency > Create and Update Ad Groups.',
	},
	'adGroups.updateStatus': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Use this endpoint to enable, disable or delete an ad group. You can: - Enable the ad group and deliver it to your audience with a specified delivery plan. - Disable the ad group, suspend the delivery. - Delete the ad group. Note: - The ad group in a Dedicated Campaign cannot be deleted. To delete such an ad group, you have to delete the campaign. Permission scope: Ads Management > Ad Group > Create and Update Ad Groups.',
	},
	'ads.create': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Use this endpoint to upload your ad creatives (pictures, videos, texts, call-to-action) and create a regular Manual Ad. For different placements, the creative formats and requirements are different. Upload your ad creatives according to the placement requirements. See here to learn about how to create regular ads. Permission scope: Ads Management > Ad > Create and Update Ads.',
	},
	'ads.createAco': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Use this endpoint to create Smart Creative ads by uploading necessary ad creatives to the library. With this endpoint, you can upload multiple ad texts, titles, materials, and call-to-actions to the library. The platform automatically combines your ad creatives and prepares them for delivery. `ad_id` is not returned in the response. Permission scope: Ads Management > Ad > Create and Update Ads.',
	},
	'ads.estimateAudienceSize': {
		riskLevel: 'read',
		description:
			'Use this endpoint to get the estimated audience size. The parameters for this endpoint are similar to the ones for creating an ad group. Note: Due to data security requirements, an estimated audience size does not include audiences under 18 years of age. Ad delivery as permitted by applicable laws will not be affected. Permission scope: Ads Management > Ad Group > Create and Update Ad Groups.',
	},
	'ads.getAco': {
		riskLevel: 'read',
		description:
			'Use this endpoint to get creative materials for Smart Creative ads, including call-to-actions, texts, ad names, images, or video materials. This is a totally new endpoint in v1.3. Permission scope: Ads Management > Ad > Read Ads.',
	},
	'ads.getReviewInfo': {
		riskLevel: 'read',
		description:
			'Use this endpoint to get information about the review of ads. Permission scope: Ads Management > Ad > Read Ads.',
	},
	'ads.list': {
		riskLevel: 'read',
		description:
			'Use this endpoint to get the data of regular ads and Smart Creative ads. To retrieve creative materials for Smart Creative ads, use the /ad/aco/get/ endpoint. Permission scope: Ads Management > Ad > Read Ads.',
	},
	'ads.update': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Use this endpoint to modify the creatives of your regular ads such as call-to-action, ad name, text, image and video material. Important Creating non-Spark Ads using Custom Identities in ad groups that deliver to Automatic Placement or Select Placement when TikTok is included is no longer supported for existing ad accounts. Permission scope: Ads Management > Ad > Create and Update Ads.',
	},
	'ads.updateAco': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Use this endpoint to modify Smart Creative ad creatives. You can modify call-to-action, ad names, images, and video materials. This is a totally new endpoint in v1.3. This endpoint supports incremental updates. Permission scope: Ads Management > Ad > Create and Update Ads.',
	},
	'ads.updateAcoMaterialStatus': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Use this endpoint to update the status of creative materials for Smart Creative ads, including ad texts, images, and video materials. This is a totally new endpoint in v1.3. Permission scope: Ads Management > Ad > Create and Update Ads.',
	},
	'ads.updateStatus': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Use this endpoint to enable, disable or delete an ad or ads. Note: The operation status of a deleted ad or an ad in a deleted ad group or campaign cannot be modified. You can use /campaign/get/, /adgroup/get/, or /ad/get/ to get the operation status of a campaign, an ad group or an ad via `operation_status`. Permission scope: Ads Management > Ad > Create and Update Ads.',
	},
	'advertisers.getBalance': {
		riskLevel: 'read',
		description:
			'Use this endpoint to obtain the balance of ad accounts in the Business Center. You can also use this endpoint to obtain the budget of the ad accounts owned by the Business Center in auto-allocation mode. This endpoint only returns the ad accounts that the Business Center has administrator permissions over. Permission scope: Ad Account Management > Business Center > Ad Account Balance and Transaction.',
	},
	'advertisers.getInfo': {
		riskLevel: 'read',
		description:
			"Use this endpoint to obtain the details of an advertiser's ad account. To add a partner and assign ad accounts to this partner, use the /bc/partner/add/ endpoint. Set `asset_type` to `ADVERTISER` and pass in advertiser IDs to the `asset_ids` field. You can get the advertiser IDs in the response field `advertiser_id` of `/advertiser/info/`. Permission scope: Ad Account Management > Ad Account Information > Read Ad Account Information.",
	},
	'advertisers.getTransaction': {
		riskLevel: 'read',
		description:
			'Use this endpoint to get the transaction records of ad accounts in the Business Center. This endpoint only returns the transaction records of ad accounts that the Business Center has administrator rights over. Both Agency and Direct Business Centers are able to perform payment-related operations. Permission scope: Ad Account Management > Business Center > Ad Account Balance and Transaction.',
	},
	'advertisers.update': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Use this endpoint to update ad accounts that were created in the Business Centers. You can also use this endpoint to update the budget of the ad accounts owned by a Business Center in auto-allocation mode. Incremental update is supported. You need to be an Admin user of the Business Center. Permission scope: Ad Account Management > Business Center > Create Ad Account.',
	},
	'apps.create': {
		riskLevel: 'write',
		description:
			'Use this endpoint to create a mobile App. The created App can be used to Create ads. > Important > By using Events API endpoints, you agree to the TikTok Business Products (Data) Terms and that you will not share sensitive data with TikTok. Permission scope: App Management > Create and Update Apps.',
	},
	'apps.getInfo': {
		riskLevel: 'read',
		description:
			'Use this endpoint to obtain the details of an App. > Important > By using Events API endpoints, you agree to the TikTok Business Products (Data) Terms and that you will not share sensitive data with TikTok. Permission scope: App Management > Read Apps.',
	},
	'apps.getOptimizationEvent': {
		riskLevel: 'read',
		description:
			'Use this endpoint to obtain information about an app conversion event. > Important > By using Events API endpoints, you agree to the TikTok Business Products (Data) Terms and that you will not share sensitive data with TikTok. Permission scope: App Management > Read Apps.',
	},
	'apps.getOptimizationEventRetargeting': {
		riskLevel: 'read',
		description:
			'Use this endpoint to obtain information about an App Retargeting Event, which can be used to define Audience Rules. See Audience rules. > Important > By using Events API endpoints, you agree to the TikTok Business Products (Data) Terms and that you will not share sensitive data with TikTok. Permission scope: App Management > Read Apps.',
	},
	'apps.list': {
		riskLevel: 'read',
		description:
			'Use this endpoint to obtain the list of apps under your account. > Important > By using Events API endpoints, you agree to the TikTok Business Products (Data) Terms and that you will not share sensitive data with TikTok. Permission scope: App Management > Read Apps.',
	},
	'apps.track': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Use this endpoint to report a mobile (i.e. Android/iOS) app event (e.g. Launch APP, Purchase) to TikTok. > Important > By using Events API endpoints, you agree to the TikTok Business Products (Data) Terms and that you will not share sensitive data with TikTok. Permission scope: Measurement > Report App Event.',
	},
	'apps.trackBatch': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Use this endpoint to report app events in bulk to reduce traffic to the Marketing API. You can report up to 1000 events in one request. If a request contains more than 1000 events, the entire request will be rejected. Permission scope: Measurement > Report App Event.',
	},
	'apps.update': {
		riskLevel: 'write',
		description:
			'Use this endpoint to update a mobile App. App details like download links and third-party tracking links can be modified. > Important > By using Events API endpoints, you agree to the TikTok Business Products (Data) Terms and that you will not share sensitive data with TikTok. Permission scope: App Management > Create and Update Apps.',
	},
	'assets.getBindQuota': {
		riskLevel: 'read',
		description:
			'Use this endpoint to check how many ads an asset has been bound to, and how many more ads this asset can be bound to. Each asset can only be used to create a certain number of ads. Permission scope: Ad Account Management > Business Center > Business Center Asset.',
	},
	'audienceInsights.getInsight': {
		riskLevel: 'read',
		description:
			'Use this endpoint to get the details of your potential audiences. > Note This endpoint uses the POST method. Permission scope: Audience Management > Read Custom Audiences.',
	},
	'audienceInsights.getInsightOverlap': {
		riskLevel: 'read',
		description:
			'Use this endpoint to get the details of the audience overlap between the benchmark audience and up to four other TikTok Custom Audience segments. Permission scope: Audience Management > Read Custom Audiences.',
	},
	'audiences.applyCustomAudience': {
		riskLevel: 'write',
		description:
			'Use this endpoint to apply audience to or disconnect audience from multiple ad groups. Permission scope: Audience Management > Create and Update Custom Audiences.',
	},
	'audiences.cancelCustomAudienceShare': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Use this endpoint to stop the sharing of an audience with advertisers. Permission scope: Audience Management > Share Custom Audiences.',
	},
	'audiences.createCustomAudience': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Use this endpoint to create an audience by file. You must first upload the data file and obtain a globally unique `file_path`. The obtained `file_path` is used to create a corresponding audience. Refer to Guidelines for identifier normalization to learn about how to normalize your identifiers. Permission scope: Audience Management > Create and Update Custom Audiences.',
	},
	'audiences.createCustomAudienceLookalike': {
		riskLevel: 'write',
		description:
			'Use this endpoint to create a lookalike audience. You need to provide an existing audience under your advertiser account. Note: - Newly created audiences require at most 48 hours to be analyzed and processed before they become active. - Use /dmp/custom_audience/get/ to check the current status of an audience. Permission scope: Audience Management > Create and Update Custom Audiences.',
	},
	'audiences.createCustomAudienceRule': {
		riskLevel: 'write',
		description:
			'Use this endpoint to create an audience by rules. To create an audience, you need to specify a set of inclusion rules and optionally a set of exclusion rules. Note: - Newly created audiences require at most 48 hours to be analyzed and processed before they become active. - Use /dmp/custom_audience/get/ to check the current status of an audience. Permission scope: Audience Management > Create and Update Custom Audiences.',
	},
	'audiences.createSavedAudience': {
		riskLevel: 'write',
		description:
			'Use this endpoint to create a Saved Audience. An advertiser account can have up to 400 Saved Audiences. Permission scope: Audience Management > Create and Update Custom Audiences.',
	},
	'audiences.deleteCustomAudience': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Use this endpoint to delete audiences. ## Comparing v1.2 and v1.3 The following table outlines the differences between v1.2 and v1.3 endpoints. Permission scope: Audience Management > Create and Update Custom Audiences.',
	},
	'audiences.deleteSavedAudience': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Use this endpoint to delete Saved Audiences. Note: If you have already applied a Saved Audience to an ad group, then you can only delete the Saved Audience when the ad group has been deleted. Permission scope: Audience Management > Create and Update Custom Audiences.',
	},
	'audiences.getCustomAudience': {
		riskLevel: 'read',
		description:
			'Use this endpoint to obtain the details of specified audiences, such as current status and modification record. Details for both owned and shared audiences will be returned. You can use `is_creator` to check whether this advertiser is the owner of this audience. Note: A maximum of 100 audiences can be queried per request. Permission scope: Audience Management > Read Custom Audiences.',
	},
	'audiences.getCustomAudienceApplyLog': {
		riskLevel: 'read',
		description:
			'Use this endpoint to get the latest application log of custom audiences. Note that this endpoint will only get the log of apply operation (`action_mode` = `Apply`). Permission scope: Audience Management > Create and Update Custom Audiences.',
	},
	'audiences.getCustomAudienceShareLog': {
		riskLevel: 'read',
		description:
			'Use this endpoint to get the sharing log of an audience. The information in the log includes the advertiser IDs and names that the audience has been shared with. Permission scope: Audience Management > Share Custom Audiences.',
	},
	'audiences.listCustomAudience': {
		riskLevel: 'read',
		description:
			'Use this endpoint to get all audiences. The returned list is paginated with a maximum paging size of 100. For each audience, information like ID, name, type, creation time, expiration time will be returned in the response. This endpoint returns both owned and shared audiences. Permission scope: Audience Management > Read Custom Audiences.',
	},
	'audiences.listSavedAudience': {
		riskLevel: 'read',
		description:
			'Use this endpoint to get the details of Saved Audiences associated with an ad account. Permission scope: Audience Management > Read Custom Audiences.',
	},
	'audiences.shareCustomAudience': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Use this endpoint to start sharing audiences. Ad account owners, or users in Admin or Operator roles can share a Custom Audience (only created from Customer file, Segment, Engagement, App Activity or Website Traffic) or a Lookalike Audience with specified ad accounts within the same Business Center. Permission scope: Audience Management > Share Custom Audiences.',
	},
	'audiences.updateCustomAudience': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Use this endpoint to update the details of an audience, like audience name and audience file. The TikTok API for Business supports three types of audience modifications for customer file audience: 1. `REPLACE` (Replace)：Replace previous (all) data files. 2. `APPEND` (New): Add new data files. 3. `REMOVE` (Remove): Remove specified data files. Permission scope: Audience Management > Create and Update Custom Audiences.',
	},
	'audiences.updateCustomAudienceLookalike': {
		riskLevel: 'write',
		description:
			'Use this endpoint to manually refresh a Lookalike Audience. Permission scope: Audience Management > Create and Update Custom Audiences.',
	},
	'audiences.uploadCustomAudienceFile': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Use this endpoint to upload a data file. After the data file has been uploaded, a unique file path is provided to you. This file path can be used to create or update an audience. Refer to Guidelines for identifier normalization to learn about how to normalize your identifiers. Permission scope: Audience Management > Create and Update Custom Audiences.',
	},
	'automatedRules.bindRules': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Use this endpoint to bind objects to an existing rule, or unbind objects from a rule that they were previously bound to. Permission scope: Automated Rules > Create and Update Automated Rules.',
	},
	'automatedRules.createRule': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Use this endpoint to create automated rules. Important Currently, this endpoint is supported exclusively for direct advertisers. Automated rule notifications are routed directly to the developer's registered email address. Permission scope: Automated Rules > Create and Update Automated Rules.",
	},
	'automatedRules.getRule': {
		riskLevel: 'read',
		description:
			'Use this endpoint to get rules by rule IDs. Permission scope: Automated Rules > Read Automated Rules.',
	},
	'automatedRules.getRuleResult': {
		riskLevel: 'read',
		description:
			'Use this endpoint to get rule execution results by execution IDs. Permission scope: Automated Rules > Read Automated Rules.',
	},
	'automatedRules.listRule': {
		riskLevel: 'read',
		description:
			'Use this endpoint to get rules based on the values of certain filters. Permission scope: Automated Rules > Read Automated Rules.',
	},
	'automatedRules.listRuleResult': {
		riskLevel: 'read',
		description:
			'Use this endpoint to get the execution results of rules based on the values of certain filters. Permission scope: Automated Rules > Read Automated Rules.',
	},
	'automatedRules.updateRule': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Use this endpoint to update the details of rules. Permission scope: Automated Rules > Create and Update Automated Rules.',
	},
	'automatedRules.updateRuleStatus': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Use this endpoint to turn on, turn off, or delete a group of rules. If updating the status of one rule fails, the whole operation will fail. If it happens, no rules will be updated. Permission scope: Automated Rules > Create and Update Automated Rules.',
	},
	'blockedWords.check': {
		riskLevel: 'read',
		description:
			'Use this endpoint to check if a list of words are blocked. Permission scope: Ad Comments > Blocked Word Management > Read Blocked Words.',
	},
	'blockedWords.checkTask': {
		riskLevel: 'read',
		description:
			'Use this endpoint to check the status of a blocked word export task. When the task completes, you can call /blockedword/task/download/ to download the exported data. Permission scope: Ad Comments > Blocked Word Management > Read Blocked Words.',
	},
	'blockedWords.create': {
		riskLevel: 'write',
		description:
			'Use this endpoint to add words to the blocked word list. Each ad account can have up to 500 blocked words. Permission scope: Ad Comments > Blocked Word Management > Write Blocked Words.',
	},
	'blockedWords.createTask': {
		riskLevel: 'write',
		description:
			'Use this endpoint to create a blocked word export task. After the task is created, you can use /blockedword/task/check/ to check the status of the task. When the task completes, you can call /blockedword/task/download/ to download the exported data. Permission scope: Ad Comments > Blocked Word Management > Read Blocked Words.',
	},
	'blockedWords.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Use this endpoint to delete one or more blocked words from the blocked word list. When a blocked word is deleted, comments that contain this word will become public instead of being visible only to the commentor. Permission scope: Ad Comments > Blocked Word Management > Write Blocked Words.',
	},
	'blockedWords.downloadTask': {
		riskLevel: 'read',
		description:
			'Use this endpoint to download the exported blocked words when an export task completes. The downloaded file is in CSV format. Permission scope: Ad Comments > Blocked Word Management > Read Blocked Words.',
	},
	'blockedWords.list': {
		riskLevel: 'read',
		description:
			'Use this endpoint to get the list of blocked words for an ad account. Permission scope: Ad Comments > Blocked Word Management > Read Blocked Words.',
	},
	'blockedWords.update': {
		riskLevel: 'write',
		description:
			'Use this endpoint to replace a blocked word with another word. Permission scope: Ad Comments > Blocked Word Management > Write Blocked Words.',
	},
	'businessCenters.addPartner': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Use this endpoint to add a partner and optionally share your assets to a Business Center. A Business Center can only share assets it owns. You need to be an Admin of the Business Center. Permission scope: Ad Account Management > Business Center > Business Center Partner Management.',
	},
	'businessCenters.assignAsset': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Use this endpoint to assign an asset in the Business Center to a TikTok For Business user that is already in the Business Center. You need to be an Admin user of the Business Center. Permission scope: Ad Account Management > Business Center > Business Center Asset.',
	},
	'businessCenters.assignAssetAdvertiser': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Use this endpoint to link a TikTok account to an ad account in a Business Center. Once the linkage is completed, Business Center members with access to the linked ad accounts can use the TikTok account for ad delivery across these ad accounts. Permission scope: Ad Account Management > Business Center > Business Center Asset.',
	},
	'businessCenters.checkAdvertiserUnionpayInfo': {
		riskLevel: 'read',
		description:
			'Use this endpoint to check whether UnionPay verification is required for your business license. For ad accounts registered in the Chinese Mainland and belonging to one of the following types, you need to complete UnionPay verification for the associated business licenses after creating an ad account with the same business license using /bc/advertiser/create/... Permission scope: Ad Account Management > Business Center > Create Ad Account.',
	},
	'businessCenters.createAdvertiser': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Use this endpoint to create an auction ad account in the Agency or Direct Business Center. You need to be an Admin user of the Business Center. To create auction ad accounts, fill in `AUCTION` in the `type` field under `advertiser_info`. Permission scope: Ad Account Management > Business Center > Create Ad Account.',
	},
	'businessCenters.createAssetGroup': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Use this endpoint to create an Asset Group in your Business Center. You need to be an Admin user of the Business Center. Permission scope: Ad Account Management > Business Center > Asset Group.',
	},
	'businessCenters.createBillingGroup': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Use this endpoint to create a Billing Group in a Business Center. Both Agency and Direct Business Centers are able to perform billing group related operations. Note: Only users with Finance Manager or Finance Analyst permission can manage payments and invoices in a Business Center. Permission scope: Ad Account Management > Business Center > Business Center Billing Group Management.',
	},
	'businessCenters.createInvoiceTask': {
		riskLevel: 'write',
		description:
			'Use this endpoint to create an asynchronous download task. Both Agency and Direct Business Centers are able to perform invoice related operations. Note: Only users with Finance Manager or Finance Analyst permission can manage payments and invoices in a Business Center. Permission scope: Ad Account Management > Business Center > Invoice Management.',
	},
	'businessCenters.createOa': {
		riskLevel: 'write',
		description:
			'Use this endpoint to create an Organization Account in a Business Center. Note: Creating Organization Accounts in a Business Center through API is currently an allowlist-only feature. If you would like to access it, please contact your TikTok representative. Permission scope: Ad Account Management > Business Center > Business Center Asset.',
	},
	'businessCenters.deleteAssetAdmin': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Use this endpoint to delete assets from a Business Center. You need to be an Admin user of the Business Center. The type of assets that you can delete includes leads, and TikTok accounts. Permission scope: Ad Account Management > Business Center > Business Center Asset.',
	},
	'businessCenters.deleteAssetGroup': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Use this endpoint to delete Asset Groups from your Business Center. You need to be an Admin user of the Business Center. Please note that the deletion will remove members' access to assets in an Asset Group, and these assets and members will not be deleted. Permission scope: Ad Account Management > Business Center > Asset Group.",
	},
	'businessCenters.deleteMember': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Use this endpoint to delete a member in a Business Center or revoke a member invitation. You need to be an Admin of the Business Center. Permission scope: Ad Account Management > Business Center > Business Center Member Management.',
	},
	'businessCenters.deletePartner': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Use this endpoint to delete a partner in the Business Center. You need to be an Admin of the Business Center. Permission scope: Ad Account Management > Business Center > Business Center Partner Management.',
	},
	'businessCenters.deletePartnerAsset': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Use this endpoint to cancel the sharing of assets with a partner. You need to be an Admin of the Business Center. Permission scope: Ad Account Management > Business Center > Business Center Partner Management.',
	},
	'businessCenters.disableAdvertiser': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Use this endpoint to disable an ad account in the Business Center. You need to be an Admin user of the Business Center. Please disable an ad account only when you no longer want to use the account, because once disabled, the ad account will be closed and you cannot restore the account to normal status ("Approved" status). Permission scope: Ad Account Management > Business Center > Create Ad Account.',
	},
	'businessCenters.downloadInvoice': {
		riskLevel: 'read',
		description:
			'Use this endpoint to download an individual invoice synchronously. Both Agency and Direct Business Centers are able to perform invoice related operations. Note: Only users with Finance Manager or Finance Analyst permission can manage payments and invoices in a Business Center. Permission scope: Ad Account Management > Business Center > Invoice Management.',
	},
	'businessCenters.getAccountAuthorizationUrl': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Use this endpoint to generate an authorization URL for requesting ad delivery permissions from a TikTok account. Once you obtain the authorization URL, generate a QR code from it using a QR code generator and share the QR code with a TikTok account owner. Permission scope: Ad Account Management > Business Center > Business Center Asset.',
	},
	'businessCenters.getAccountBudgetChangelog': {
		riskLevel: 'read',
		description:
			'Use this endpoint to retrieve the budget change history of an ad account within a Business Center. Note: Only members with Finance Manager or Finance Analyst role can retrieve the budget change history of ad accounts within the Business Center. To configure or update the Finance roles for members, use /bc/member/invite/ and /bc/member/update/. Permission scope: Ad Account Management > Business Center > Ad Account Balance and Transaction.',
	},
	'businessCenters.getAccountCost': {
		riskLevel: 'read',
		description:
			'Use this endpoint to retrieve the cost records at the ad account and Business Center levels. Note: - Only members with Finance Manager or Finance Analyst role can retrieve the cost records of a Business Center. To configure or update the Finance roles for members, use /bc/member/invite/ and /bc/member/update/. Permission scope: Ad Account Management > Business Center > Ad Account Balance and Transaction.',
	},
	'businessCenters.getAccountTransaction': {
		riskLevel: 'read',
		description:
			'Use this endpoint to retrieve the transaction records of your Business Center (BC) or ad accounts within the Business Center. Permission scope: Ad Account Management > Business Center > Ad Account Balance and Transaction.',
	},
	'businessCenters.getAdvertiserAttribute': {
		riskLevel: 'read',
		description:
			'Use this endpoint to retrieve the currencies and places of registration for ad accounts within a Business Center. You can pass the returned currencies and places of registration to the filter fields `registered_area` and `currency_of_account` in a Business Center report. Permission scope: Ad Account Management > Business Center > Create Ad Account.',
	},
	'businessCenters.getAdvertiserQualification': {
		riskLevel: 'read',
		description:
			'Use this endpoint to retrieve existing qualifications within a Business Center. Once you obtain the `qualification_id` from the response, you can reuse the qualification for ad account creation by passing it to the `qualification_id` parameter in /bc/advertiser/create/. Permission scope: Ad Account Management > Business Center > Create Ad Account.',
	},
	'businessCenters.getAsset': {
		riskLevel: 'read',
		description:
			'Use this endpoint to get assets that you or a particular user has access to. Permission scope: Ad Account Management > Business Center > Business Center Asset.',
	},
	'businessCenters.getAssetAdmin': {
		riskLevel: 'read',
		description:
			'Use this endpoint to get additional information about assets in a Business Center. You need to be an Admin user of the Business Center. The additional information that you can get and filter results by includes ad account status, the relation type between the Business Center and the asset, and the relation status. Permission scope: Ad Account Management > Business Center > Business Center Asset.',
	},
	'businessCenters.getAssetAdvertiserAssigned': {
		riskLevel: 'read',
		description:
			'Use this endpoint to retrieve the list of ad accounts linked to a TikTok account in a Business Center. Once an ad account is linked to a TikTok account in a Business Center, Business Center members with access to the linked ad account can use the TikTok account for ad delivery from the ad account. Permission scope: Ad Account Management > Business Center > Business Center Asset.',
	},
	'businessCenters.getAssetGroup': {
		riskLevel: 'read',
		description:
			'Use this endpoint to get the assets or members of an Asset Group in a Business Center. You need to be an Admin user of the Business Center. Permission scope: Ad Account Management > Business Center > Asset Group.',
	},
	'businessCenters.getAssetMember': {
		riskLevel: 'read',
		description:
			'Use this endpoint to get members that have access to an asset. You need to be an Admin user of the Business Center. Permission scope: Ad Account Management > Business Center > Business Center Asset.',
	},
	'businessCenters.getAssetPartner': {
		riskLevel: 'read',
		description:
			'Use this endpoint to get the partners that you have shared a particular asset with. You need to be an Admin user of the Business Center. Permission scope: Ad Account Management > Business Center > Business Center Asset.',
	},
	'businessCenters.getBalance': {
		riskLevel: 'read',
		description:
			'Use this endpoint to obtain the balance of a Business Center. Both Agency and Direct Business Centers are able to perform payment-related operations. Note: Only users with Finance Manager or Finance Analyst permission can manage payments and invoices in a Business Center. Permission scope: Ad Account Management > Business Center > Read Business Center.',
	},
	'businessCenters.getBillingGroup': {
		riskLevel: 'read',
		description:
			'Use this endpoint to get all Billing Groups in a Business Center. Both Agency and Direct Business Centers are able to perform billing group related operations. Note: Only users with Finance Manager or Finance Analyst permission can manage payments and invoices in a Business Center. Permission scope: Ad Account Management > Business Center > Business Center Billing Group Management.',
	},
	'businessCenters.getInvoice': {
		riskLevel: 'read',
		description:
			'Use this endpoint to get invoices of a Business Center account. Both Agency and Direct Business Centers are able to perform invoice related operations. > Note Only users with Finance Manager or Finance Analyst permission can manage payments and invoices in a Business Center. Permission scope: Ad Account Management > Business Center > Invoice Management.',
	},
	'businessCenters.getInvoiceTask': {
		riskLevel: 'read',
		description:
			'Use this endpoint to check whether the `BILLING_REPORT` task has completed. If the tasks have been completed, you will get the Excel file stream. Both Agency and Direct Business Centers are able to perform invoice related operations. Note: Only users with Finance Manager or Finance Analyst permission can manage payments and invoices in a Business Center. Permission scope: Ad Account Management > Business Center > Invoice Management.',
	},
	'businessCenters.getInvoiceUnpaid': {
		riskLevel: 'read',
		description:
			'Use this endpoint to get total unpaid amount of your Business Center account. Both Agency and Direct Business Centers are able to perform invoice related operations. > Note Only users with Finance Manager or Finance Analyst permission can manage payments and invoices in a Business Center. Permission scope: Ad Account Management > Business Center > Invoice Management.',
	},
	'businessCenters.getMember': {
		riskLevel: 'read',
		description:
			'Use this endpoint to get members in a Business Center. You need to be an Admin of the Business Center. If you need to get assets for a member, use the /bc/asset/get/ endpoint. You need to pass in either `user_id` or `user_email`. Permission scope: Ad Account Management > Business Center > Business Center Member Management.',
	},
	'businessCenters.getPartner': {
		riskLevel: 'read',
		description:
			'Use this endpoint to get the list of partners of a Business Center. You need to be an Admin of the Business Center. Permission scope: Ad Account Management > Business Center > Business Center Partner Management.',
	},
	'businessCenters.getPartnerAsset': {
		riskLevel: 'read',
		description:
			'Use this endpoint to get assets that you have shared with a partner, or assets that are shared by a partner. You need to be an Admin of the Business Center. Permission scope: Ad Account Management > Business Center > Business Center Partner Management.',
	},
	'businessCenters.getPixelLink': {
		riskLevel: 'read',
		description:
			'Use this endpoint to get a list of ad accounts that have been linked to the pixel that you specify in the request. Permission scope: Ad Account Management > Business Center > Business Center Asset.',
	},
	'businessCenters.getTransaction': {
		riskLevel: 'read',
		description:
			'Use this endpoint to get the transaction records of your Business Centers. Both Agency and Direct Business Centers are able to perform payment-related operations. Note: Only users with Finance Manager or Finance Analyst permission can manage payments and invoices in a Business Center. Permission scope: Ad Account Management > Business Center > Read Business Center.',
	},
	'businessCenters.inviteMember': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Use this endpoint to invite members to a Business Center and assign roles and assets to members. You need to be an Admin of the Business Center. For each Business Center, the maximum number of members is 4000, and the maximum number of admins online is 20. Permission scope: Ad Account Management > Business Center > Business Center Member Management.',
	},
	'businessCenters.list': {
		riskLevel: 'read',
		description:
			'Use this endpoint to obtain the list of Business Centers that a user has access to. Permission scope: Ad Account Management > Business Center > Read Business Center.',
	},
	'businessCenters.listAssetGroup': {
		riskLevel: 'read',
		description:
			'Use this endpoint to get all Asset Groups in your Business Center. You need to be an Admin user of the Business Center. Permission scope: Ad Account Management > Business Center > Asset Group.',
	},
	'businessCenters.listBillingGroupAdvertiser': {
		riskLevel: 'read',
		description:
			'Use this endpoint to get the list of advertisers that are bound to a Billing Group. Both Agency and Direct Business Centers are able to perform billing group related operations. Note: Only users with Finance Manager or Finance Analyst permission are authorized to get the Billing Group advertiser list. Permission scope: Ad Account Management > Business Center > Business Center Billing Group Management.',
	},
	'businessCenters.listInvoiceTask': {
		riskLevel: 'read',
		description:
			'Use this endpoint to get `BILLING_REPORT`, `INVOICE_LIST` and `INVOICE_BATCH` tasks. If the tasks have been completed, you can download files via the URL in the response. Both Agency and Direct Business Centers are able to perform invoice related operations. Permission scope: Ad Account Management > Business Center > Invoice Management.',
	},
	'businessCenters.submitAdvertiserUnionpayInfo': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Use this endpoint to submit UnionPay verification for a business license. Once you submit UnionPay verification, wait for around 20 seconds and use /advertiser/info/ to confirm the status of the ad account. Permission scope: Ad Account Management > Business Center > Create Ad Account.',
	},
	'businessCenters.transfer': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Use this endpoint to recharge money to or deduct money from an ad account in a Business Center, or to increase or decrease the credit balance of a Business Center. Both Agency and Direct Business Centers are able to perform payment-related operations. Note: Only users with Finance Manager permission can process a payment in a Business Center. Permission scope: Ad Account Management > Business Center > Ad Account Balance and Transaction.',
	},
	'businessCenters.transferPixel': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Use this endpoint to transfer a pixel to a BC. To successfully transfer a pixel, the following two requirements need to be met: 1. If the pixel is being transferred to an Agency BC, the transfer has to be done by the admin user of the Agency BC. Meanwhile, the ad account this pixel was originally tied to has to be owned by the Agency BC. 2. Permission scope: Ad Account Management > Business Center > Business Center Asset.',
	},
	'businessCenters.unassignAsset': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Use this endpoint to revoke the access to an asset from a user. You need to be an Admin user of the Business Center. Permission scope: Ad Account Management > Business Center > Business Center Asset.',
	},
	'businessCenters.unassignAssetAdvertiser': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Use this endpoint to unlink a TikTok account from an ad account in a Business Center. Once the linkage is removed, Business Center members with access to the ad account that is previously linked to the TikTok account can no longer use the TikTok account for ad delivery from the ad account. Permission scope: Ad Account Management > Business Center > Business Center Asset.',
	},
	'businessCenters.updateAssetGroup': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Use this endpoint to update assets, members or the name of an Asset Group. You need to be an Admin user of the Business Center. Permission scope: Ad Account Management > Business Center > Asset Group.',
	},
	'businessCenters.updateBillingGroup': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Use this endpoint to update the settings of a Billing Group. Both Agency and Direct Business Centers are able to perform billing group related operations. > Note Only users with Finance Manager or Finance Analyst permission can manage payments and invoices in a Business Center. Permission scope: Ad Account Management > Business Center > Business Center Billing Group Management.',
	},
	'businessCenters.updateMember': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Use this endpoint to update a member's user name and their role in the Business Center. You need to be an Admin of the Business Center. Permission scope: Ad Account Management > Business Center > Business Center Member Management.",
	},
	'businessCenters.updatePixelLink': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Use this endpoint to link a pixel to ad accounts, or to unlink a pixel from ad accounts. Permission scope: Ad Account Management > Business Center > Business Center Asset.',
	},
	'businessCenters.uploadImage': {
		riskLevel: 'write',
		description:
			'Use this endpoint to upload a business certificate. You need to be an Admin user of the Business Center. If you want to create an ad account in the Business Center for advertisers that are registered in the Chinese Mainland, Hong Kong, France, Brazil, or Mexico, you need to upload images of business licenses or other qualification documents. Permission scope: Ad Account Management > Business Center > Create Ad Account.',
	},
	'campaignLabels.list': {
		riskLevel: 'read',
		description:
			'Use this endpoint to retrieve the list of campaign labels within an ad account. Permission scope: Ads Management > Campaign Label (Management) > Read Campaign Labels.',
	},
	'campaigns.checkCopyTask': {
		riskLevel: 'read',
		description:
			'Use this endpoint to check the results of an asynchronous copy task for a Manual Campaign. We recommend waiting approximately one minute after creating a task using /campaign/copy/task/create/ before checking the results. To check the results of an asynchronous copy task for an Upgraded Smart+ Campaign, use /smart_plus/campaign/copy/task/check/ instead. Permission scope: Ads Management > Campaign > Read Campaigns.',
	},
	'campaigns.create': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Use this endpoint to create a Manual Campaign. Each ad account can have up to 999 campaigns. A campaign can contain one or more ad groups. Before you migrate your calls to v1.3, please see Migrate campaign management APIs to learn about the highlighted differences between v1.2 and v1.3 campaign management APIs. Permission scope: Ads Management > Campaign > Create and Update Campaigns.',
	},
	'campaigns.createCopyTask': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Use this endpoint to create an asynchronous copy task for a Manual Campaign. You can only copy one campaign at a time. To learn about the detailed steps, see Copy a Manual Campaign. After you create the task, use /campaign/copy/task/check/ to check the results. To copy an Upgraded Smart+ Campaign, use /smart_plus/campaign/copy/task/create/ instead. Permission scope: Ads Management > Campaign > Create and Update Campaigns.',
	},
	'campaigns.createGmvMax': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Use this endpoint to create a GMV Max Campaign. Permission scope: Ads Management > Campaign > Create and Update Campaigns.',
	},
	'campaigns.createGmvMaxSession': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Use this endpoint to create a max delivery session for a specific product or a creative boost session for a specific video in a Product GMV Max Campaign. - Max delivery for GMV Max uses an additional budget and maximizes gross revenue for selected products in your campaign over a selected period of time. Permission scope: Ads Management > GMV MAX > Session.',
	},
	'campaigns.deleteGmvMaxSession': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Use this endpoint to delete a max delivery session for a specific product or a creative boost session for a specific video in an active Product GMV Max Campaign. Permission scope: Ads Management > GMV MAX > Session.',
	},
	'campaigns.getGmvMax': {
		riskLevel: 'read',
		description:
			'Use this endpoint to retrieve the details of a GMV Max Campaign. Permission scope: Ads Management > Campaign > Read Campaigns.',
	},
	'campaigns.getGmvMaxSession': {
		riskLevel: 'read',
		description:
			'Use this endpoint to retrieve the details of max delivery or creative boost sessions for a list of given session IDs. Permission scope: Ads Management > GMV MAX > Session.',
	},
	'campaigns.getQuota': {
		riskLevel: 'read',
		description:
			'Use this endpoint to get the quota for SKAN Dedicated Campaigns per ad network, the ad group quota under a campaign, and the ad quota for an ad group within a SKAN 4.0 Dedicated Campaign. An iOS app can have up to 15 or 25 (allowlist-only) active SKAN Dedicated Campaigns per ad network and up to five active ad groups within each SKAN Dedicated Campaign. Permission scope: Ads Management > Campaign > Read Campaigns.',
	},
	'campaigns.list': {
		riskLevel: 'read',
		description:
			'Use this endpoint to get all campaigns for an ad account. Optionally, you can use filters in your request to return only certain campaigns. Note: If you wish to query deleted campaigns in your request, either specify the value of `STATUS_DELETE `in the `primary_status` field or `CAMPAIGN_STATUS_DELETE` in the `secondary_status` field. Permission scope: Ads Management > Campaign > Read Campaigns.',
	},
	'campaigns.listGmvMaxSession': {
		riskLevel: 'read',
		description:
			'Use this endpoint to retrieve all active max delivery sessions for products or creative boost sessions for videos within a Product GMV Max Campaign. Sessions that have ended cannot be accessed via `/campaign/gmv_max/session/list/`. To access details of those sessions, use /campaign/gmv_max/session/get/. Permission scope: Ads Management > GMV MAX > Session.',
	},
	'campaigns.update': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Use this endpoint to modify a campaign after it has been created. Permission scope: Ads Management > Campaign > Create and Update Campaigns.',
	},
	'campaigns.updateGmvMax': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Use this endpoint to update a GMV Max Campaign. This endpoint supports incremental updates. Note: If you want to update the on/off status of a GMV Max Campaign, use /campaign/status/update/. Permission scope: Ads Management > Campaign > Create and Update Campaigns.',
	},
	'campaigns.updateGmvMaxCreative': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Use this endpoint to either remove creatives (videos) from a Product or Live GMV Max Campaign or to restore creatives that were previously removed. Permission scope: Ads Management > GMV MAX > Identity And Video.',
	},
	'campaigns.updateGmvMaxSession': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Use this endpoint to update a max delivery session for a specific product or a creative boost session for a specific video within a Product GMV Max Campaign. Note: You cannot update max delivery or creative boost sessions that have ended. Permission scope: Ads Management > GMV MAX > Session.',
	},
	'campaigns.updateStatus': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Use this endpoint to enable, disable or delete a campaign. > Note > The operation status of a deleted campaign cannot be modified. You can use /campaign/get/ to get the operation status of a campaign via `operation_status`. Permission scope: Ads Management > Campaign > Create and Update Campaigns.',
	},
	'catalogs.bindEventsource': {
		riskLevel: 'write',
		description:
			'Use this endpoint to bind an app event or a website event to a catalog in a Business Center. Permission scope: DPA Catalog Management > Event Source Bind > Create and Delete Event Source Bind.',
	},
	'catalogs.capitalize': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Use this endpoint to migrate a catalog under your ad account to your Business Center. Note: To be able to migrate catalogs to a Business Center, you must meet two requirements: - You are the owner of the ad account that the catalogs belong to. - You are an Admin of an existing Business Center. Permission scope: DPA Catalog Management > Catalog Management > Create and Update Catalogs.',
	},
	'catalogs.create': {
		riskLevel: 'write',
		description:
			'Use this endpoint to create and set up your catalog using information such as name, targeted locations, and currency. Permission scope: DPA Catalog Management > Catalog Management > Create and Update Catalogs.',
	},
	'catalogs.createFeed': {
		riskLevel: 'write',
		description:
			'Use this endpoint to create a feed. Permission scope: DPA Catalog Management > Feed > Post Feed.',
	},
	'catalogs.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Use this endpoint to delete an existing catalog. Permission scope: DPA Catalog Management > Catalog Management > Create and Update Catalogs.',
	},
	'catalogs.deleteFeed': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Use this endpoint to delete a feed. Permission scope: DPA Catalog Management > Feed > Post Feed.',
	},
	'catalogs.deleteProduct': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Use this endpoint to delete products in bulk. In the response, you will get a task processing ID `feed_log_id`. With this ID you can view the processing status and final results of the task via the /catalog/product/log/ endpoint. Permission scope: DPA Catalog Management > Product Management > Create and Update Product.',
	},
	'catalogs.deleteVideo': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Use this endpoint to delete uploaded catalog videos from an E-commerce catalog. Permission scope: DPA Catalog Management > Catalog Video Management > Post Catalog Video.',
	},
	'catalogs.getAvailableCountry': {
		riskLevel: 'read',
		description:
			'Use this endpoint to query for the countries and regions that ads for a catalog can be delivered to. Permission scope: DPA Catalog Management > Catalog Management > Read Catalogs.',
	},
	'catalogs.getEventsourceBind': {
		riskLevel: 'read',
		description:
			'Use this endpoint to get the binding information about app or web event sources of a catalog in a Business Center. Permission scope: DPA Catalog Management > Event Source Bind > Read Event Source Bind.',
	},
	'catalogs.getFeed': {
		riskLevel: 'read',
		description:
			'Use this endpoint to get the information about a particular feed or all feeds for a catalog. Permission scope: DPA Catalog Management > Feed > Get Feed.',
	},
	'catalogs.getFeedLog': {
		riskLevel: 'read',
		description:
			'Use this endpoint to return the last 10 operations to the feed. Permission scope: DPA Catalog Management > Feed > Get Feed.',
	},
	'catalogs.getInsightCategory': {
		riskLevel: 'read',
		description:
			'Use this endpoint to retrieve the number of products in your E-commerce catalog that match the top 50 trending product categories based on user engagement on TikTok, along with the product availability percentage. Note: - Catalog Product Insights become available 24 hours after you have uploaded a minimum of 20 products to your E-commerce catalog. Permission scope: DPA Catalog Management > Catalog Insight > Catalog Insight.',
	},
	'catalogs.getInsightFilter': {
		riskLevel: 'read',
		description:
			'Use this endpoint to obtain the available filters for generating targeted insights on a limited number of products within an E-commerce catalog. The returned filter values can be used with /catalog/insight/product/get/ to obtain insights about trending products in your catalog. Permission scope: DPA Catalog Management > Catalog Insight > Catalog Insight.',
	},
	'catalogs.getInsightProduct': {
		riskLevel: 'read',
		description:
			'Use this endpoint to retrieve up to top 50 trending products based on user engagement on TikTok within an E-commerce catalog. Note: - Catalog Product Insights become available 24 hours after you have uploaded a minimum of 20 products to your E-commerce catalog. - The insights are refreshed daily at around 4:00 AM UTC time. Permission scope: DPA Catalog Management > Catalog Insight > Catalog Insight.',
	},
	'catalogs.getLexicon': {
		riskLevel: 'read',
		description:
			'Use this endpoint to get the lexicon for your catalog. A lexicon means a list of variables that you can use in ad texts when promoting your catalog. Permission scope: DPA Catalog Management > Catalog Management > Read Catalogs.',
	},
	'catalogs.getLocationCurrency': {
		riskLevel: 'read',
		description:
			'Use this endpoint to get the list of locations (country or region abbreviations) that are supported by Catalog Management API and the corresponding currency for each location. Permission scope: DPA Catalog Management > Catalog Management > Read Catalogs.',
	},
	'catalogs.getOverview': {
		riskLevel: 'read',
		description:
			'Use this endpoint to get the number of products in different audit statuses (approved, rejected, and processing) in a catalog. Permission scope: DPA Catalog Management > Catalog Management > Read Catalogs.',
	},
	'catalogs.getProduct': {
		riskLevel: 'read',
		description:
			'Use this endpoint to get the list of products in your product catalog. You can filter the products you want to get by specifying product IDs, SKU IDs, product set IDs or by using custom conditions (`conditions`). You can also order the results by product availability or custom conditions. Permission scope: DPA Catalog Management > Product Management > Read Products.',
	},
	'catalogs.getProductLog': {
		riskLevel: 'read',
		description:
			'Use this endpoint to check if the products are uploaded or deleted successfully, and what to do if the upload or deletion fails. Permission scope: DPA Catalog Management > Product Management > Read Products.',
	},
	'catalogs.getSetProduct': {
		riskLevel: 'read',
		description:
			'Use this endpoint to get products in a product set. Permission scope: DPA Catalog Management > DPA Set Management > Get Catalog Set.',
	},
	'catalogs.getVideo': {
		riskLevel: 'read',
		description:
			'Use this endpoint to retrieve the list of uploaded catalog videos within an E-commerce catalog. Permission scope: DPA Catalog Management > Catalog Video Management > Get Catalog Video.',
	},
	'catalogs.getVideoLog': {
		riskLevel: 'read',
		description:
			'Use this endpoint to check if the catalog videos are uploaded successfully, and what to do if the upload fails. Permission scope: DPA Catalog Management > Catalog Video Management > Get Catalog Video.',
	},
	'catalogs.list': {
		riskLevel: 'read',
		description:
			'Use this endpoint to get information about a catalog or all catalogs under a Business Center. Permission scope: DPA Catalog Management > Catalog Management > Read Catalogs.',
	},
	'catalogs.setCreate': {
		riskLevel: 'write',
		description:
			'Use this endpoint to create a product set by conditions in a catalog under your Business Center. Permission scope: DPA Catalog Management > DPA Set Management > Post Catalog Set.',
	},
	'catalogs.setDelete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Use this endpoint to delete product sets in a catalog under a Business Center. Permission scope: DPA Catalog Management > DPA Set Management > Post Catalog Set.',
	},
	'catalogs.setGet': {
		riskLevel: 'read',
		description:
			'Use this endpoint to get a list of product sets or one specified product set in a catalog under your Business Center. Permission scope: DPA Catalog Management > Get Catalog Set.',
	},
	'catalogs.setUpdate': {
		riskLevel: 'write',
		description:
			'Use this endpoint to update the filter conditions or name of a product set. You only need to include the fields that you want to update the values for. Permission scope: DPA Catalog Management > DPA Set Management > Post Catalog Set.',
	},
	'catalogs.setUpload': {
		riskLevel: 'write',
		description:
			'Use this endpoint to create an E-commerce product set by uploading a CSV file containing SKU IDs in an E-commerce catalog under your Business Center. Permission scope: DPA Catalog Management > DPA Set Management > Post Catalog Set.',
	},
	'catalogs.unbindEventsource': {
		riskLevel: 'write',
		description:
			'Use this endpoint to unbind an app event or a website event from a catalog in a Business Center. Permission scope: DPA Catalog Management > Event Source Bind > Create and Delete Event Source Bind.',
	},
	'catalogs.update': {
		riskLevel: 'write',
		description:
			'Use this endpoint to update the name of a catalog. The catalog must be under a Business Center. If the catalog is still under your ad account, you must migrate the catalog to your Business Center first. You can migrate a catalog under your ad account to your Business Center by calling /catalog/capitalize/. Permission scope: DPA Catalog Management > Catalog Management > Create and Update Catalogs.',
	},
	'catalogs.updateFeed': {
		riskLevel: 'write',
		description:
			'Use this endpoint to update a feed. Permission scope: DPA Catalog Management > Feed > Post Feed.',
	},
	'catalogs.updateFeedSchedule': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Use this endpoint to update the schedule status of a feed. Permission scope: DPA Catalog Management > Feed > Post Feed.',
	},
	'catalogs.updateProduct': {
		riskLevel: 'write',
		description:
			'Use this endpoint to update products in a catalog in batch and you can update up to 5000 products at a time. The products specified in the request will be updated asynchronously, and you will get a task processing ID, `feed_log_id`. With this ID you can view the processing status via the /catalog/product/log/ endpoint. Permission scope: DPA Catalog Management > Product Management > Create and Update Product.',
	},
	'catalogs.uploadProduct': {
		riskLevel: 'write',
		description:
			'Use this endpoint to upload products to the catalog in batch and you can upload up to 5000 products at a time. The system will enter the products specified in the request asynchronously, and at the same time, you will get a task processing ID, `feed_log_id`. With this ID you can view the processing status via the /catalog/product/log/ endpoint. Permission scope: DPA Catalog Management > Product Management > Create and Update Product.',
	},
	'catalogs.uploadProductFile': {
		riskLevel: 'write',
		description:
			'Use this endpoint to upload products via a file URL. Products will be added or updated to the catalog asynchronously. In the response, you will get a task processing ID `feed_log_id`. With this ID you can view the processing status and final results of the task via the /catalog/product/log/ endpoint. Permission scope: DPA Catalog Management > Product Management > Create and Update Product.',
	},
	'catalogs.uploadVideoFile': {
		riskLevel: 'write',
		description:
			'Use this endpoint to upload catalog videos via a file URL. Videos will be added to the E-commerce catalog through an asynchronous task. The response will include a `feed_log_id` representing the task processing ID. You can use this ID to check the processing status and final results via the /catalog/video/log/ endpoint. Permission scope: DPA Catalog Management > Catalog Video Management > Post Catalog Video.',
	},
	'changeLogs.checkTask': {
		riskLevel: 'read',
		description:
			'Use this endpoint to check whether a change log download task has completed or not. Permission scope: Ads Management > Change Log > Change Log.',
	},
	'changeLogs.createTask': {
		riskLevel: 'write',
		description:
			'Use this endpoint to initiate a change log download task for an ad account based on the parameters that you specify. Permission scope: Ads Management > Change Log > Change Log.',
	},
	'changeLogs.downloadTask': {
		riskLevel: 'read',
		description:
			'Use this endpoint to download the change log file. Permission scope: Ads Management > Change Log > Change Log.',
	},
	'changeLogs.list': {
		riskLevel: 'read',
		description:
			'Use this endpoint to get the activity log of Business Centers. The activity log records the operation history of the Business Center. Permission scope: Ads Management > Change Log > Change Log.',
	},
	'comments.checkTask': {
		riskLevel: 'read',
		description:
			'Use this endpoint to check the status of a comment export task. When the task completes, you can call /comment/task/download/ to download the exported data. Permission scope: Ad Comments > Ad Comment Management > Read Comments.',
	},
	'comments.createTask': {
		riskLevel: 'write',
		description:
			'Use this endpoint to create a comment export task. After the task is created, you can use /comment/task/check/ to check the status of the task. When the task completes, you can call /comment/task/download/ to download the exported data. Permission scope: Ad Comments > Ad Comment Management > Read Comments.',
	},
	'comments.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Use this endpoint to delete a comment. For users who add comments to TikTok ads that are created by users linked to Custom User or TikTok User types of identities (`identity_type` = `CUSTOMIZED_USER` or `TT_USER`), they can delete their own comments. Permission scope: Ad Comments > Ad Comment Management > Write Comments.',
	},
	'comments.downloadTask': {
		riskLevel: 'read',
		description:
			'Use this endpoint to download the exported data after an export task completes successfully. The exported data is in CSV, and has the following headers: Content, Likes, Replies, Comment Type, Create Time, Campaign Name, Ad Group Name, Ad Name. If a comment contains mentions of user names, the mentions will be processed as "@user_name" in the exported table. Permission scope: Ad Comments > Ad Comment Management > Read Comments.',
	},
	'comments.getReference': {
		riskLevel: 'read',
		description:
			'Use this endpoint to get related comments. For an original comment, you can get the comment itself and all of its replies. For a reply, you can get the reply and its original comment. Permission scope: Ad Comments > Ad Comment Management > Read Comments.',
	},
	'comments.list': {
		riskLevel: 'read',
		description:
			'Use this endpoint to get the comments under the video ads of an ad account. You need to specify a search value and the time range for the comments you want to get. This endpoint returns comments for both paid impression ads and Spark Ads. Permission scope: Ad Comments > Ad Comment Management > Read Comments.',
	},
	'comments.post': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Use this endpoint to reply to a comment. For TikTok ads that are created by users linked to TikTok User or Custom User types of identities (`identity_type` = `TT_USER` or `CUSTOMIZED_USER`), users who are linked to these two types of identities and have comment management permissions can reply to first-level comments under the ads. Permission scope: Ad Comments > Ad Comment Management > Write Comments.',
	},
	'comments.updateStatus': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Use this endpoint to change the statuses of a list of comments from public to hidden, or vice versa. Permission scope: Ad Comments > Ad Comment Management > Write Comments.',
	},
	'creativeFatigue.list': {
		riskLevel: 'read',
		description:
			'Use this endpoint to detect whether Creative Fatigue occurred for creatives within a specified time range in the past. To find out a detailed introduction of the Creative Fatigue Detection feature, see here. Important This endpoint has been completely revamped with an updated schema. Permission scope: Reporting > Creative Fatigue Insight.',
	},
	'creatives.createAdsPreview': {
		riskLevel: 'write',
		description:
			'Use this endpoint to preview an ad or a creative. Permission scope: Creative Management > Creative tool.',
	},
	'creatives.createAutoMessage': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Use this endpoint to create a welcome message in your ad account. Each welcome message will be saved in the welcome message library of the ad account for future use in TikTok Direct Messaging Ads. Permission scope: Creative Management > TikTok Message Management.',
	},
	'creatives.createPortfolio': {
		riskLevel: 'write',
		description:
			'Use this endpoint to create a portfolio of creative assets or an end card. Note: You can only create one portfolio or end card each time you call the endpoint. Permission scope: Creative Management > Creative Recommendation > CTA Recommendation.',
	},
	'creatives.deleteAsset': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Use this endpoint to delete your creative assets. Permission scope: Creative Management > Creative tool.',
	},
	'creatives.deletePortfolio': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Use this endpoint to bulk delete creative portfolios (interactive add-ons) or end cards. Permission scope: Creative Management > Creative Recommendation > CTA Recommendation.',
	},
	'creatives.editImage': {
		riskLevel: 'write',
		description:
			'Use this endpoint to edit an image. The image editing endpoint can edit an image according to the size you want as well as apply creative trimmings. This endpoint only supports cropping/trimming of an image that has been uploaded to the Asset Library. Permission scope: Creative Management > Creative tool.',
	},
	'creatives.feedbackSmartText': {
		riskLevel: 'write',
		description:
			'Use this endpoint to get Smart Text recommendations. Smart Text is an automatic ad text generation feature that provides you with ad title copy suggestions relevant to your industry and product on TikTok, saving your time and improving the effectiveness of your captions. Permission scope: Creative Management > Creative Recommendation > Smart Text.',
	},
	'creatives.generateSmartText': {
		riskLevel: 'read',
		description:
			'Use this endpoint to get Smart Text recommendations. Smart Text is an automatic ad text generation feature that provides you with ad title copy suggestions relevant to your industry and product on TikTok, saving your time and improving the effectiveness of your captions. Permission scope: Creative Management > Creative Recommendation > Smart Text.',
	},
	'creatives.getAutoMessage': {
		riskLevel: 'read',
		description:
			'Use this endpoint to retrieve the welcome messages within the welcome message library of your ad account. Permission scope: Creative Management > TikTok Message Management.',
	},
	'creatives.getPortfolio': {
		riskLevel: 'read',
		description:
			'Use this endpoint to get an existing creative portfolio or end card by its ID. Permission scope: Creative Management > Creative Recommendation > CTA Recommendation.',
	},
	'creatives.getReport': {
		riskLevel: 'read',
		description:
			'Use this endpoint to run a basic report on creative assets. Note: The creative basic reports include data on both undeleted and deleted creative assets. Permission scope: Creative Management > Get Creative Report.',
	},
	'creatives.listPortfolio': {
		riskLevel: 'read',
		description:
			'Use this endpoint to retrieve portfolios or end cards created within an ad account. You can filter the results based on the types or IDs of creative portfolios or end cards. Permission scope: Creative Management > Creative Recommendation > CTA Recommendation.',
	},
	'creatives.recommendCta': {
		riskLevel: 'read',
		description:
			'Use this endpoint to get recommended call-to-actions (CTAs) that you can use to create or update your ads. See CTA recommendations to find out the introduction of the two types of recommended CTAs (Standard Recommended CTAs and Dynamic CTAs). Permission scope: Creative Management > Creative Recommendation > CTA Recommendation.',
	},
	'crm.list': {
		riskLevel: 'read',
		description:
			'Use this endpoint to get a list of CRM (Customer relationship management) Event Sets within an advertiser account. You can filter results by CRM Event Set ID or name. Important By using Events API endpoints, you agree to the TikTok Business Products (Data) Terms and that you will not share sensitive data with TikTok. Permission scope: CRM Event Management > Read CRM Event Sets.',
	},
	'customConversions.create': {
		riskLevel: 'write',
		description:
			'Use this endpoint to create a Custom Conversion for a Pixel or an App. Note: - You can create a maximum of 1,000 Custom Conversions within an ad account. - For a Pixel or an App, you can create a maximum of 100 Custom Conversions. Permission scope: Custom Conversion Management > Create and Update Custom Conversion.',
	},
	'customConversions.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Use this endpoint to delete a Custom Conversion for a Pixel or an App. Permission scope: Custom Conversion Management > Create and Update Custom Conversion.',
	},
	'customConversions.list': {
		riskLevel: 'read',
		description:
			'Use this endpoint to retrieve the Custom Conversions associated with a Pixel or an App. Permission scope: Custom Conversion Management > Read Custom Conversion.',
	},
	'customConversions.listCustomConversion': {
		riskLevel: 'read',
		description:
			'Use this endpoint to retrieve the details of a Custom Conversion associated with a Pixel or an App. Permission scope: Custom Conversion Management > Read Custom Conversion.',
	},
	'customConversions.update': {
		riskLevel: 'write',
		description:
			'Use this endpoint to update a Custom Conversion for a Pixel or an App. Permission scope: Custom Conversion Management > Create and Update Custom Conversion.',
	},
	'diagnostics.createCatalogProductTask': {
		riskLevel: 'write',
		description:
			'Use this endpoint to create an asynchronous download task for catalog product diagnostic information. After the task is created, use /diagnostic/catalog/product/task/get/ to download the resulting CSV file. Permission scope: DPA Catalog Management > Diagnostic > Diagnostic.',
	},
	'diagnostics.getCatalog': {
		riskLevel: 'read',
		description:
			'Use this endpoint to retrieve diagnostic information synchronously for your catalog products. - If issues are detected in your catalog, the most recent diagnostic information may be generated for the previous day. This delay is because of the one-day delay in catalog diagnostic data, which is based on UTC+0 Time. Permission scope: DPA Catalog Management > Diagnostic > Diagnostic.',
	},
	'diagnostics.getCatalogEventsourceIssue': {
		riskLevel: 'read',
		description:
			'Use this endpoint to retrieve diagnostic information for the event sources that are bound to your catalog. Permission scope: DPA Catalog Management > Event Source Bind > Read Event Source Bind.',
	},
	'diagnostics.getCatalogEventsourceMetric': {
		riskLevel: 'read',
		description:
			'Use this endpoint to retrieve the trend of app events or pixel events received, identify the number of events available for retargeting, and obtain the catalog match rate of your catalog. Permission scope: DPA Catalog Management > Event Source Bind > Read Event Source Bind.',
	},
	'diagnostics.getCatalogProductTask': {
		riskLevel: 'read',
		description:
			'Use this endpoint to download a CSV file of catalog product diagnostic information. Note that the CSV file only returns the Product ID (`product_id`), SKU ID (`sku_id` / `hotel_id` / `flight_id` / `destination_id`), Item title (`title`), Issue title (`issue_title`), Severity (`issue_level`), and Source (feed name) for each issue. Permission scope: DPA Catalog Management > Diagnostic > Diagnostic.',
	},
	'discovery.detail': {
		riskLevel: 'read',
		description:
			'Use this endpoint to get detailed information about a popular hashtag, such as audience insights and hashtag status. If the returned `hashtag_status` is `ONLINE`, you can use the /adgroup/create/ endpoint and pass the returned `hashtag_id` to the `action_category_ids` field. This will set the hashtag as a targeting action category for the ad group. Permission scope: Creative Management > Discovery.',
	},
	'discovery.getCmlTrendingList': {
		riskLevel: 'read',
		description:
			'Use this endpoint to retrieve a list of up to 100 popular tracks that are pre-cleared for use in organic content and ad creation from the Commercial Music Library. Permission scope: Creative Management > Discovery.',
	},
	'discovery.getCmlVideoList': {
		riskLevel: 'read',
		description:
			'Use this endpoint to retrieve the top trending videos that use a popular track in a selected region. Permission scope: Creative Management > Discovery.',
	},
	'discovery.getTrendingList': {
		riskLevel: 'read',
		description:
			'Use this endpoint to get a list of the top 200 popular hashtags on TikTok. Permission scope: Creative Management > Discovery.',
	},
	'discovery.getTrendingSearchKeyword': {
		riskLevel: 'read',
		description:
			'Use this endpoint to retrieve a list of 20 recommended search keywords for a search query or to get recommended search keywords personalized for your TikTok account. Permission scope: Creative Management > Discovery.',
	},
	'discovery.getVideoList': {
		riskLevel: 'read',
		description:
			'Use this endpoint to retrieve the top 20 trending videos that use a popular hashtag in the selected top country of the hashtag and timeframe. These videos are ranked by a score that combines views, comments, likes, and shares. Permission scope: Creative Management > Discovery.',
	},
	'discovery.searchTrending': {
		riskLevel: 'read',
		description:
			'Use this endpoint to retrieve the top 20 search keywords trending on TikTok or search keywords personalized for your TikTok account. Permission scope: Creative Management > Discovery.',
	},
	'files.checkName': {
		riskLevel: 'read',
		description:
			'Use this endpoint to check whether one or more file names have been used for images or videos. Note: Images or videos under the same ad account (`advertiser_id`) cannot have duplicate file names. Permission scope: Creative Management > File Name Check.',
	},
	'files.finishUpload': {
		riskLevel: 'write',
		description: 'Use this endpoint to finish a chunk upload task.',
	},
	'files.getImageAd': {
		riskLevel: 'read',
		description:
			'Use this endpoint to obtain the information of images from the Asset Library. Permission scope: Creative Management > Image Management > Read Image Library.',
	},
	'files.getMusic': {
		riskLevel: 'read',
		description:
			'Use this endpoint to get the list of available music that can be used for video creation or Carousel Ads creation. The list will contain the music that the advertiser has uploaded as well as the music in the Audio Library (also known as Commercial Music Library). Permission scope: Creative Management > Music management > Read music library.',
	},
	'files.getVideoAd': {
		riskLevel: 'read',
		description:
			'Use this endpoint to get the information about a list of videos that can be used in ads from the Asset Library. Permission scope: Creative Management > Video Management > Read Video Library.',
	},
	'files.getVideoSuggestcover': {
		riskLevel: 'read',
		description:
			'Use this endpoint to get a list of suggested video thumbnails based on a video creative. You can preview the thumbnails using the URLs in the response, and then you can set one of the images as the thumbnail for your video ad. Permission scope: Creative Management > Video Management > Generate Thumbnails for Videos.',
	},
	'files.searchImageAd': {
		riskLevel: 'read',
		description:
			"Use this endpoint to search for image creatives in an advertising account's Asset Library. Only the first 10000 images (ordered by `modify_time`) will be returned. ## Comparing v1.2 and v1.3 The following table outlines the differences between v1.2 and v1.3 endpoints. Permission scope: Creative Management > Image Management >Read Image Library.",
	},
	'files.searchVideoAd': {
		riskLevel: 'read',
		description:
			'Use this endpoint to search for video creatives that can be used in ads in the Asset Library of an ad account. The response will only include the 10,000 most recently modified videos. ## Comparing v1.2 and v1.3 The following table outlines the differences between v1.2 and v1.3 endpoints. Permission scope: Creative Management > Video Management > Read Video Library.',
	},
	'files.startUpload': {
		riskLevel: 'write',
		description:
			'Use this endpoint to initiate a file chunk upload task. After the task is created, use /file/transfer/upload/ to upload one chunk at a time.',
	},
	'files.updateImageAd': {
		riskLevel: 'write',
		description:
			'Use this endpoint to update the name of an image. ## Comparing v1.2 and v1.3 The following table outlines the differences between v1.2 and v1.3 endpoints. Permission scope: Creative Management > Image Management > Create and Update Images.',
	},
	'files.updateVideoAd': {
		riskLevel: 'write',
		description:
			'Use this endpoint to update the name of a video. Permission scope: Creative Management > Video Management > Create and Update Videos.',
	},
	'files.uploadChunk': {
		riskLevel: 'write',
		description:
			'Use this endpoint to transfer a file chunk. You need to segment your file to chunks based on the `start_offset` and `end_offset` values in the response of the /file/start/upload/ endpoint. When the `start_offset` value is equal to the `end_offset` value returned in the response of this endpoint, the last chunk has been uploaded.',
	},
	'files.uploadImageAd': {
		riskLevel: 'write',
		description:
			'Use this endpoint to upload pictures to the Asset Library and use the obtained image ID for creating ads. Request timeout for this endpoint is 10s, and the transmission speed depends on network bandwidth. Please make sure that the file size is reasonable. To learn about the steps of creating single image ads, refer to Create single image ads. Permission scope: Creative Management > Image Management > Create and Update Images.',
	},
	'files.uploadMusic': {
		riskLevel: 'write',
		description:
			'Use this endpoint to upload music and get the music ID, to add music to the Liked list or History list, or to remove music from the Liked list. Copyright Notice Please make sure you have the right to use the music. If you infringe the copyright of the author, all responsibilities will be carried by you. Permission scope: Creative Management > Music management > Upload music file.',
	},
	'files.uploadTemporarily': {
		riskLevel: 'write',
		description:
			'Use this endpoint to upload a file. The transfer speed is limited by your network bandwidth. The maximum size of a file that you can upload is 100 MB. After you upload a file to TikTok’s file repository, a `file_id` will be returned in the response. You can use the `file_id` to retrieve the file in the repository and transfer it to the Asset Library.',
	},
	'files.uploadVideoAd': {
		riskLevel: 'write',
		description:
			'Use this endpoint to upload a video to the Asset Library and use the obtained video ID for creating ads. Request timeout for this interface is 10s, and the transmission speed depends on network bandwidth. Please make sure that the file size is reasonable. Permission scope: Creative Management > Video Management > Create and Update Videos.',
	},
	'gmvMax.createExclusiveAuthorization': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Use this endpoint to authorize an ad account to create GMV Max Campaigns for a specific TikTok Shop. For each TikTok Shop, only one ad account can be authorized to create GMV Max Campaigns using the TikTok Shop for optimized revenue and sales campaigns. Permission scope: Ads Management > GMV MAX > Exclusive Authorization.',
	},
	'gmvMax.getCampaign': {
		riskLevel: 'read',
		description:
			'Use this endpoint to retrieve the GMV Max Campaigns within an ad account. Permission scope: Ads Management > Campaign > Read Campaigns.',
	},
	'gmvMax.getCustomAnchorVideoList': {
		riskLevel: 'read',
		description:
			'Use this endpoint to retrieve the details of videos that have been used in the customized post collection for a Product GMV Max Campaign. Important This endpoint will be deprecated in the next API version. Permission scope: Ads Management > GMV MAX > Identity And Video.',
	},
	'gmvMax.getExclusiveAuthorization': {
		riskLevel: 'read',
		description:
			'Use this endpoint to check whether an ad account is exclusively authorized to create GMV Max Campaigns for a specific TikTok Shop. Permission scope: Ads Management > GMV MAX > Exclusive Authorization.',
	},
	'gmvMax.getIdentity': {
		riskLevel: 'read',
		description:
			'Use this endpoint to obtain a list of identities that are associated with a TikTok Shop and whether the identities are available for GMV Max Campaigns. Permission scope: Ads Management > GMV MAX > Identity And Video.',
	},
	'gmvMax.getReport': {
		riskLevel: 'read',
		description:
			'Use this endpoint to run a report on GMV Max Campaigns. Note: By default, the response only includes undeleted campaigns. Permission scope: Reporting > GMV MAX Report.',
	},
	'gmvMax.getStoreShopAdUsageCheck': {
		riskLevel: 'read',
		description:
			'Use this endpoint to check whether a TikTok Shop has been occupied by enabled Video Shopping Ads or Product Shopping Ads, and whether the TikTok Shop can be used to create Product GMV Max Campaigns by promoting all products in the TikTok Shop. Permission scope: Ads Management > GMV MAX > Store Management.',
	},
	'gmvMax.getVideo': {
		riskLevel: 'read',
		description:
			'Use this endpoint to retrieve the list of TikTok posts that are available for a Product GMV Max campaign using a specific TikTok Shop. Permission scope: Ads Management > GMV MAX > Identity And Video.',
	},
	'gmvMax.listOccupiedCustomShopAds': {
		riskLevel: 'read',
		description:
			'Use this endpoint to check whether an identity or a product has been occupied by enabled Shopping Ads (Video Shopping Ads, Product Shopping Ads or Live Shopping Ads). Permission scope: Ads Management > GMV MAX > Store Management.',
	},
	'gmvMax.listStore': {
		riskLevel: 'read',
		description:
			'Use this endpoint to obtain a list of TikTok Shops that an ad account has access to and whether the TikTok Shops can be used to create GMV Max Campaigns. Permission scope: Ads Management > GMV MAX > Store Management.',
	},
	'gmvMax.recommendBid': {
		riskLevel: 'read',
		description:
			'Use this endpoint to obtain the recommended ROI target and budget for a Product GMV Max or Live GMV Campaign that uses a specific TikTok Shop. Permission scope: Ads Management > Campaign > Read Campaigns.',
	},
	'identities.create': {
		riskLevel: 'write',
		description:
			'Use this endpoint to create a Custom User (`CUSTOMIZED_USER`) identity. Permission scope: Creative Management > TikTok Posts Management > Create Identity.',
	},
	'identities.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Use this endpoint to delete a customized user identity (`identity_type` = `CUSTOMIZED_USER`). If you want to edit an identity, you need to first delete the identity using this endpoint, and then create a new one using /v1.3/identity/create/. Permission scope: Creative Management > TikTok Posts Management > Delete Identity.',
	},
	'identities.getInfo': {
		riskLevel: 'read',
		description:
			'Use this endpoint to retrieve details about an identity. Permission scope: Creative Management > TikTok Posts Management > Query Identity.',
	},
	'identities.getLive': {
		riskLevel: 'read',
		description:
			'Use this endpoint to get live videos under an identity. Permission scope: Creative Management > TikTok Posts Management > Query Identity.',
	},
	'identities.getMusicAuthorization': {
		riskLevel: 'read',
		description:
			'Use this endpoint to get music authorization information for videos under an identity. Permission scope: Creative Management > TikTok Posts Management > Query Identity.',
	},
	'identities.getVideo': {
		riskLevel: 'read',
		description:
			'Use this endpoint to get all posts under an identity. Permission scope: Creative Management > TikTok Posts Management > Query Identity.',
	},
	'identities.getVideoIdentity': {
		riskLevel: 'read',
		description:
			'Use this endpoint to get the information about one or more TikTok posts that you published using the `AUTH_CODE`, `TT_USER` or `BC_AUTH_TT` identity. Permission scope: Creative Management > TikTok Posts Management > Query Identity.',
	},
	'identities.list': {
		riskLevel: 'read',
		description:
			'Use this endpoint to get a list of identities under an ad account. You can filter results by identity type or display name. Permission scope: Creative Management > TikTok Posts Management > Query Identity.',
	},
	'leads.getField': {
		riskLevel: 'read',
		description:
			'Use this endpoint to retrieve the fields of an Instant Form or direct message leads. Permission scope: Lead Management > Leads Retrieval.',
	},
	'leads.list': {
		riskLevel: 'read',
		description:
			'Use this endpoint to retrieve an Instant Form lead or a direct message lead. Permission scope: Lead Management > Leads Retrieval.',
	},
	'messageEvents.getMessageEventSet': {
		riskLevel: 'read',
		description:
			'Use this endpoint to obtain the message event sets that can be used to create TikTok Instant Messaging Ads. Permission scope: CTX Events Management > Create/Manage CTM event sets.',
	},
	'minis.list': {
		riskLevel: 'read',
		description:
			'Use this endpoint to retrieve the list of TikTok Minis within an ad account. To learn more about the campaign type where you can promote a TikTok Mini, see Create an Upgraded Smart+ TikTok Growth Max: Mini Games campaign and Create an Upgraded Smart+ TikTok Growth Max: Mini Dramas campaign. Permission scope: Minis Management > Read > Get Minis.',
	},
	'offlineEventSets.create': {
		riskLevel: 'write',
		description:
			'Use this endpoint to create a new Offline Event set. Important By using Events API endpoints, you agree to the TikTok Business Products (Data) Terms and that you will not share sensitive data with TikTok. Permission scope: Offline Events Management > Create/Manage Offline Events.',
	},
	'offlineEventSets.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Use this endpoint to delete an Offline Event set under an advertiser account. Important By using Events API endpoints, you agree to the TikTok Business Products (Data) Terms and that you will not share sensitive data with TikTok. Permission scope: Offline Events Management > Create/Manage Offline Events.',
	},
	'offlineEventSets.list': {
		riskLevel: 'read',
		description:
			'Use this endpoint to get a list of Offline Event sets under an advertiser account. You can filter results by Offline Event set ID or name. Important By using Events API endpoints, you agree to the TikTok Business Products (Data) Terms and that you will not share sensitive data with TikTok. Permission scope: Offline Events Management > Read Offline Events.',
	},
	'offlineEventSets.track': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Use this endpoint to report an offline event. Important By using Events API endpoints, you agree to the TikTok Business Products (Data) Terms and that you will not share sensitive data with TikTok. Permission scope: Offline Events Management > Report Offline Events One by One.',
	},
	'offlineEventSets.trackBatch': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Use this endpoint to report offline events in bulk to reduce traffic to the TikTok API for Business. We recommend that you report no more than 100 events in one request, with the total size less than 10 MBs. Important By using Events API endpoints, you agree to the TikTok Business Products (Data) Terms and that you will not share sensitive data with TikTok. Permission scope: Offline Events Management > Report Offline Events in Bulk.',
	},
	'offlineEventSets.update': {
		riskLevel: 'write',
		description:
			'Use this endpoint to update the name, the Auto Tracking setting, or both of an Offline Event set. Important By using Events API endpoints, you agree to the TikTok Business Products (Data) Terms and that you will not share sensitive data with TikTok. Permission scope: Offline Events Management > Create/Manage Offline Events.',
	},
	'pages.createLeadMock': {
		riskLevel: 'write',
		description:
			'Use this endpoint to perform end-to-end testing for lead generation. For each Instant Form, you can create one test lead. If you need to create a new test lead, you must delete the existing test lead using /page/lead/mock/delete/ first. If you want to fetch the Instant Form fields, you can use /page/field/get/ to get field info directly. Permission scope: Lead Management > Test Leads.',
	},
	'pages.deleteLeadMock': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Use this endpoint to delete an existing test lead. Permission scope: Lead Management > Test Leads.',
	},
	'pages.getField': {
		riskLevel: 'read',
		description:
			'Use this endpoint to get the fields of an Instant Form (or lead form). To retrieve the Instant Form fields, you can also choose to create a mock lead using /page/lead/mock/create/ and then extract the field names. However, we recommend you use this endpoint to get Instant Form fields directly. Permission scope: Lead Management > Test Leads.',
	},
	'pages.getLeadMock': {
		riskLevel: 'read',
		description:
			'Use this endpoint to get a test lead. Permission scope: Lead Management > Test Leads.',
	},
	'pages.getLibrary': {
		riskLevel: 'read',
		description:
			'Use this endpoint to get form libraries that you have access to. A form library is a container for leads under a Business Center. Permission scope: Creative Management > Instant Page Management.',
	},
	'pages.list': {
		riskLevel: 'read',
		description:
			'Use this endpoint to get the Page ID. After a page is created, you can get the page ID and then use the page ID in your ads. Permission scope: Creative Management > Instant Page Management > Instant Page Management.',
	},
	'pages.transferLibrary': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Use this endpoint to migrate leads from an ad account to a Business Center. During the migration, a form library will be created to hold the leads from the ad account.',
	},
	'paymentPortfolios.create': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Use this endpoint to create a Payment Portfolio. Permission scope: Payment Portfolio > Write.',
	},
	'paymentPortfolios.getAdvertiser': {
		riskLevel: 'read',
		description:
			'Use this endpoint to retrieve the list of ad accounts linked to a Payment Portfolio. Permission scope: Payment Portfolio > Read.',
	},
	'paymentPortfolios.getUser': {
		riskLevel: 'read',
		description:
			'Use this endpoint to retrieve the list of users that have access to a Payment Portfolio. Permission scope: Payment Portfolio > Read.',
	},
	'paymentPortfolios.list': {
		riskLevel: 'read',
		description:
			'Use this endpoint to retrieve the list of Payment Portfolios that belong to the same client as the Business Center. Permission scope: Payment Portfolio > Read.',
	},
	'paymentPortfolios.updateAdvertiser': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Use this endpoint to link an ad account to a Payment Portfolio. Permission scope: Payment Portfolio > Write.',
	},
	'paymentPortfolios.updateCreditLine': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Use this endpoint to allocate the credit line of a client to one or more Payment Portfolios. Permission scope: Payment Portfolio > Write.',
	},
	'pixels.create': {
		riskLevel: 'write',
		description:
			'Use this endpoint to create a Pixel and install it on your website. Please refer to Installing Pixel for help. > Important > By using Events API endpoints, you agree to the TikTok Business Products (Data) Terms and that you will not share sensitive data with TikTok. Preconditions： - You must own a business website. Permission scope: Pixel Management > Create and Update Pixels.',
	},
	'pixels.createEvent': {
		riskLevel: 'write',
		description:
			"Use this endpoint to create Pixel Events. Pixel events help you measure customer actions that happen on your website. Use Events Manager to add events relevant to your business and learn more about your website visitor's experience. After creating a pixel, you can choose either an industry or custom template to define your events. Permission scope: Pixel Management > Create and Update Pixels.",
	},
	'pixels.deleteEvent': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Use this endpoint to delete Pixel events. > Important > By using Events API endpoints, you agree to the TikTok Business Products (Data) Terms and that you will not share sensitive data with TikTok. `Note`: You cannot delete Pixel events bound to ad groups . Permission scope: Pixel Management > Create and Update Pixels.',
	},
	'pixels.getInstantPageEvent': {
		riskLevel: 'read',
		description:
			'Use this endpoint to get the supported events for Instant Pages based on your objective types and optimization goals. > Important > By using Events API endpoints, you agree to the TikTok Business Products (Data) Terms and that you will not share sensitive data with TikTok. Permission scope: Pixel Management > Create and Update Pixels.',
	},
	'pixels.list': {
		riskLevel: 'read',
		description:
			'Use this endpoint to obtain a list of Pixel information. The returned list contains Pixel Event list. > Important > By using Events API endpoints, you agree to the TikTok Business Products (Data) Terms and that you will not share sensitive data with TikTok. Permission scope: Pixel Management > Read Pixels.',
	},
	'pixels.statsEvent': {
		riskLevel: 'read',
		description:
			'Use this endpoint to view statistics of event data over a period of time. Statistics returned include the number of attributed events (the number of events attributed to your ads), the number of preview events (the number of events generated by the ad preview), and the total number of events received from all data sources. Permission scope: Pixel Management > Pixel Level Reporting.',
	},
	'pixels.track': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Use this endpoint to report a Web Event. > Important > By using Events API endpoints, you agree to the TikTok Business Products (Data) Terms and that you will not share sensitive data with TikTok. Permission scope: Measurement > Report Pixel Event.',
	},
	'pixels.trackBatch': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Use this endpoint to report Web Events in bulk to reduce traffic to the TikTok API for Business. You can report up to 1000 events in one request. If a request contains more than 1000 events, the entire request will be rejected. Permission scope: Measurement > Report Pixel Event.',
	},
	'pixels.update': {
		riskLevel: 'write',
		description:
			'Use this endpoint to update the Pixel name. Pixel name should correspond with your website/domain name, with length not exceeding 40 characters. Pixel name should not be duplicated. > Important > By using Events API endpoints, you agree to the TikTok Business Products (Data) Terms and that you will not share sensitive data with TikTok. Permission scope: Pixel Management > Create and Update Pixels.',
	},
	'pixels.updateEvent': {
		riskLevel: 'write',
		description:
			'Use this endpoint to update the name of a Pixel event and the conversion value. Important By using Events API endpoints, you agree to the TikTok Business Products (Data) Terms and that you will not share sensitive data with TikTok. Permission scope: Pixel Management > Create and Update Pixels.',
	},
	'playables.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Use this endpoint to delete a playable asset. Only saved playable assets can be deleted. You can use /playable/save/ to save a playable asset. Permission scope: Creative Management > Playable Ads > Create/Manage Playable Ads.',
	},
	'playables.list': {
		riskLevel: 'read',
		description:
			'Use this endpoint to get a list of playable assets. Permission scope: Creative Management > Playable Ads > Read Playable Ads.',
	},
	'playables.save': {
		riskLevel: 'write',
		description:
			'Use this endpoint to save a playable asset. Permission scope: Creative Management > Playable Ads > Create/Manage Playable Ads.',
	},
	'playables.upload': {
		riskLevel: 'write',
		description:
			'Use this endpoint to upload a playable asset. Permission scope: Creative Management > Playable Ads > Create/Manage Playable Ads.',
	},
	'playables.validate': {
		riskLevel: 'read',
		description:
			'Use this endpoint to check the validation and audit status of the uploaded playable asset. Permission scope: Creative Management > Playable Ads > Read Playable Ads.',
	},
	'reachFrequency.cancelOrder': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Use this endpoint to withdraw an R&F ad order to suspend its delivery. Once an order has been withdrawn, the status of the ad group will be changed to "Closed". Ads whose status is "Deliverying" cannot be withdrawn. Permission scope: Reach & Frequency > Inventory and Orders.',
	},
	'reachFrequency.estimateInventory': {
		riskLevel: 'read',
		description:
			'Use this endpoint to get inventory estimates for Reach & Frequency ads. See About Reach & Frequency - Inventory estimate for more details about inventory estimate and the mapping between the prediction results returned via this endpoint and the results on TikTok Ads Manager. Permission scope: Reach & Frequency > Inventory and Orders.',
	},
	'reachFrequency.getDeliveryTimezone': {
		riskLevel: 'read',
		description:
			'Use this endpoint to get the R&F delivery time zone according to location (country code)（for R&F advertising only). Permission scope: Reach & Frequency > Tools.',
	},
	'reachFrequency.queryContract': {
		riskLevel: 'read',
		description:
			'Use this endpoint to query contracts. Since commercial contracts are time-sensitive, you will need to specify a date to check the start and end date of valid contracts that cover that date. Permission scope: Reach & Frequency > Tools.',
	},
	'reports.cancelTask': {
		riskLevel: 'write',
		description:
			'Use this endpoint to cancel an asynchronous report task that is either queued or currently being processed. Canceling an incorrect or long-running task can help save you time by allowing other queued tasks to proceed to the processing stage. Permission scope: Reporting > Consolidated Report.',
	},
	'reports.checkTask': {
		riskLevel: 'read',
		description:
			'Use this endpoint to check the status of an asynchronous report task. Permission scope: Reporting > Consolidated Report.',
	},
	'reports.createTask': {
		riskLevel: 'write',
		description:
			'Use this endpoint to create an asynchronous report task. See Run an asynchronous report to learn about how to run an asynchronous report. You can use different endpoints to create a standard (synchronous) report and an asynchrounous report. To find out the supported dimensions, metrics, and use cases for different report types, see Report types. Permission scope: Reporting > Consolidated Report.',
	},
	'reports.downloadTask': {
		riskLevel: 'read',
		description:
			'Use this endpoint to download the output of the report after an asynchronous report task has completed. Permission scope: Reporting > Consolidated Report.',
	},
	'reports.getAdBenchmark': {
		riskLevel: 'read',
		description:
			'Use this endpoint to get the performance data of ads against benchmarks. Note: All data returned via this endpoint has a latency of 30-48 hours. Permission scope: Reporting > Ad Insight Report.',
	},
	'reports.getIntegrated': {
		riskLevel: 'read',
		description:
			'Use this endpoint to create a synchronous report task. This endpoint can currently return the reporting data of up to 20,000 advertisements. If your number of advertisements exceeds 20,000, please use `campaign_ids` / `adgroup_ids` / `ad_ids` as a filter to obtain the reporting data of all advertisements in batches. Permission scope: Reporting > Consolidated Report.',
	},
	'reports.getVideoPerformance': {
		riskLevel: 'read',
		description:
			'Use this endpoint to get in-second performance data about ads, or Video Insights data about a video. To find out about how Video Insights data can be used, see Creative insights-Video insights data. Permission scope: Reporting > Ad Insight Report.',
	},
	'search.getRegion': {
		riskLevel: 'read',
		description:
			'Use this endpoint to get available locations that your ads can be delivered to based on your advertiser IDs. If you want to get available locations that your ads can be delivered to based on your objectives, placements, and optionally targeting operating systems, and brand safety settings, use the /tool/region/ endpoint.',
	},
	'searchAds.addNegativeKeyword': {
		riskLevel: 'write',
		description:
			"Use this endpoint to create negative keywords for Search Ads Campaigns. If the user's search term matches a negative keyword, your ad won't be shown. You can configure negative keywords for an ad account, an ad group, or a campaign. Permission scope: Ads Management > Search Ads > Negative Keywords.",
	},
	'searchAds.deleteNegativeKeyword': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Use this endpoint to get the list of negative keywords for Search Ads Campaigns. Permission scope: Ads Management > Search Ads > Negative Keywords.',
	},
	'searchAds.downloadNegativeKeyword': {
		riskLevel: 'read',
		description:
			'Use this endpoint to download the list of negative keywords for Search Ads Campaigns. Permission scope: Ads Management > Search Ads > Negative Keywords.',
	},
	'searchAds.getNegativeKeyword': {
		riskLevel: 'read',
		description:
			'Use this endpoint to get the list of negative keywords for Search Ads Campaigns. Permission scope: Ads Management > Search Ads > Negative Keywords.',
	},
	'searchAds.updateNegativeKeyword': {
		riskLevel: 'write',
		description:
			'Use this endpoint to update a negative keyword for Search Ads Campaigns. Permission scope: Ads Management > Search Ads > Negative Keywords.',
	},
	'segments.addMapping': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Use this endpoint to add mappings to audience segments, or delete existing mappings from audience segments. The mapping can be single ID mapping (one audience ID per user or device) or multiple ID mapping (multiple audience IDs per user or device ). Permission scope: Audience Management > Create and Update Custom Audiences.',
	},
	'segments.manageAudience': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Use this endpoint to create or delete an audience segment. Please see About Streaming API - Important Notes for Streaming API to learn about the notes about Multiple Advertisers Associated with a Business Account and Mixed Segments with IDFA/AAID, and Guidelines for identifier normalization to learn about how to normalize your identifiers. Permission scope: Audience Management > Create and Update Custom Audiences.',
	},
	'showcase.getIdentity': {
		riskLevel: 'read',
		description:
			'Use this endpoint to get identities with Showcase permission under an ad account. Note that only identities with Showcase permission can be used to create Video Shopping Ads with products from Showcase. See here to learn more about the detailed steps. Permission scope: Ads Management > Ad > Read Ads.',
	},
	'showcase.getProduct': {
		riskLevel: 'read',
		description:
			'Use this endpoint to get the Showcase products that can be used to target the specified country or region. Permission scope: Ads Management > Ad > Read Ads.',
	},
	'showcase.getRegion': {
		riskLevel: 'read',
		description:
			'Use this endpoint to get the countries or regions that a Showcase can target by specifying the identity that is bound to the Showcase, and has permission of the Showcase. Permission scope: Ads Management > Ad > Read Ads.',
	},
	'smartPlus.appealAd': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Use this endpoint to appeal the rejection of an Upgraded Smart+ Ad, which allows you to request for the ad to be re-evaluated when it has been rejected during the review process. Permission scope: Ads Management > Ad > Create and Update Ads.',
	},
	'smartPlus.createAd': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Use this endpoint to create an Upgraded Smart+ Ad. Currently, you can only create a maximum of 30 ads within an Upgraded Smart+ Ad Group. Important Creating non-Spark Ads using Custom Identities in ad groups that deliver to Automatic Placement or Select Placement when TikTok is included is no longer supported for existing ad accounts. Permission scope: Ads Management > Ad > Create and Update Ads.',
	},
	'smartPlus.createAdgroup': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Use this endpoint to create an Upgraded Smart+ Ad Group. You can create up to 30 ad groups within an Upgraded Smart+ Campaign. Permission scope: Ads Management > Ad Group > Create and Update Ad Groups.',
	},
	'smartPlus.createCampaign': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Use this endpoint to create an Upgraded Smart+ Campaign. Important Starting at the end of September 2026, you can no longer create non-CBO (Campaign Budget Optimization) App Install VBO campaigns via the API. Permission scope: Ads Management > Create and Update Campaigns.',
	},
	'smartPlus.getAd': {
		riskLevel: 'read',
		description:
			'Use this endpoint to retrieve Upgraded Smart+ Ads within an ad account. Important This endpoint only returns creatives that you have explicitly selected. Automatically added creatives are not included in the response. Permission scope: Ads Management > Ad > Read Ads.',
	},
	'smartPlus.getAdReviewInfo': {
		riskLevel: 'read',
		description:
			'Use this endpoint to retrieve the review results of Upgraded Smart+ Ads, including creatives within the ads. An ad needs to be approved before it can be delivered, and it may get rejected due to various reasons, such as incorrect placement or targeting selections. Permission scope: Ads Management > Ad > Read Ads.',
	},
	'smartPlus.getAdgroup': {
		riskLevel: 'read',
		description:
			'Use this endpoint to retrieve Upgraded Smart+ Ad Groups within an ad account. Permission scope: Ads Management > Ad Group > Read Ad Groups.',
	},
	'smartPlus.getCampaign': {
		riskLevel: 'read',
		description:
			'Use this endpoint to retrieve Upgraded Smart+ Campaigns within an ad account. Permission scope: Ads Management > Read Campaigns.',
	},
	'smartPlus.getMaterialReportBreakdown': {
		riskLevel: 'read',
		description:
			'Use this endpoint to retrieve an Upgraded Smart+ Creative Breakdown Report, a breakdown of the reporting data on creatives within Upgraded Smart+ Ads. Upgraded Smart+ Creative Breakdown Reports support breakdown by time range (hour, day, week, or month). Permission scope: Reporting > Upgraded Smart+ Report.',
	},
	'smartPlus.getMaterialReportOverview': {
		riskLevel: 'read',
		description:
			"Use this endpoint to retrieve an Upgraded Smart+ Creative Overview Report, an overview of the reporting data on creatives within Upgraded Smart+ Ads. Upgraded Smart+ Creative Overview Reports doesn't support breakdown by time range (hour, day, week, or month). Permission scope: Reporting > Upgraded Smart+ Report.",
	},
	'smartPlus.getMaterialReviewInfo': {
		riskLevel: 'read',
		description:
			'Use this endpoint to retrieve the review results of creatives within Upgraded Smart+ Ads. A creative needs to be approved before it can be delivered, and it may get rejected due to various reasons, such as incorrect placement or targeting selections. Permission scope: Ads Management > Ad > Read Ads.',
	},
	'smartPlus.previewAd': {
		riskLevel: 'read',
		description:
			'Use this endpoint to preview an Upgraded Smart+ Ad that you want to create or an existing Upgraded Smart+ Ad. Permission scope: Creative Management > Creative tool.',
	},
	'smartPlus.updateAd': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Use this endpoint to update an Upgraded Smart+ Ad. This endpoint supports incremental updates. Important Creating non-Spark Ads using Custom Identities in ad groups that deliver to Automatic Placement or Select Placement when TikTok is included is no longer supported for existing ad accounts. Permission scope: Ads Management > Ad > Create and Update Ads.',
	},
	'smartPlus.updateAdMaterialStatus': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Use this endpoint to disable or enable one or more creatives in an Upgraded Smart+ Ad. Permission scope: Ads Management > Ad > Create and Update Ads.',
	},
	'smartPlus.updateAdStatus': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Use this endpoint to enable, pause, or delete Upgraded Smart+ Ads. Permission scope: Ads Management > Ad > Create and Update Ads.',
	},
	'smartPlus.updateAdgroup': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Use this endpoint to update an Upgraded Smart+ Ad Group. This endpoint supports incremental updates. Permission scope: Ads Management > Ad Group > Create and Update Ad Groups.',
	},
	'smartPlus.updateAdgroupBudget': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Use this endpoint to update the budgets of Upgraded Smart+ Ad Groups. Permission scope: Ads Management > Ad Group > Create and Update Ad Groups.',
	},
	'smartPlus.updateAdgroupStatus': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Use this endpoint to enable, pause, or delete Upgraded Smart+ Ad Groups. Permission scope: Ads Management > Ad Group > Create and Update Ad Groups.',
	},
	'smartPlus.updateCampaign': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Use this endpoint to update an Upgraded Smart+ Campaign. This endpoint supports incremental updates. Permission scope: Ads Management > Create and Update Campaigns.',
	},
	'smartPlus.updateCampaignStatus': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Use this endpoint to enable, pause, or delete Upgraded Smart+ Campaigns. Permission scope: Ads Management > Create and Update Campaigns.',
	},
	'splitTests.create': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Use this endpoint to create a split test group. Before you start, see here to find out the prerequisites of creating a split test and here to find out how to create a split test. Currently, we support split test at ad group level and campaign level. For ad group level split test, the total budget will be evenly distributed to each group. Permission scope: Ads Management >Split Test > Split Test.',
	},
	'splitTests.end': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Use this endpoint to stop an ad group level or campaign level split test. - In an ad group level split test, once the test is stopped, the status for both ad groups will be inactive. - In a campaign level split test, once the test is stopped, campaigns and ad groups will still follow their own schedule, which is independent from the split test schedule. Permission scope: Ads Management >Split Test > Split Test.',
	},
	'splitTests.getResult': {
		riskLevel: 'read',
		description:
			'Use this endpoint at least 24 hours after the test ends to get test results, including p-values for each metric. Permission scope: Ads Management >Split Test > Split Test.',
	},
	'splitTests.promote': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Use this endpoint to run the winning ad group in your ad group level split test. Once you make this call, the other ad group in your test will be paused and become inactive, while the budget of the winning ad group will be doubled. Before you start, use /split_test/result/get/ to get `metric` and its corresponding `p_value` . Permission scope: Ads Management >Split Test > Split Test.',
	},
	'splitTests.update': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Use this endpoint to update the start time and end time of a split test. Permission scope: Ads Management >Split Test > Split Test.',
	},
	'targeting.search': {
		riskLevel: 'read',
		description:
			'Use this endpoint to search for targeting categories and hashtags related to interests and behaviors based on seed keywords. You can also use it to list all available targeting categories and hashtags for interests and behaviors without specifying seed keywords.',
	},
	'terms.check': {
		riskLevel: 'read',
		description:
			'Use this endpoint to check the status of an agreement. If the agreement has been signed, you can get the agreement using /term/get/. Permission scope: Ad Account Management > Terms and Agreements > Terms and Agreements.',
	},
	'terms.confirm': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Use this endpoint to sign the agreement for the Lead Generation Ads feature. After signing an agreement, you can use /term/check/ to check the status of the agreement. Permission scope: Ad Account Management > Terms and Agreements > Terms and Agreements.',
	},
	'terms.list': {
		riskLevel: 'read',
		description:
			'Use this endpoint to get the agreement for the Lead Generation Ads feature. You must specify the feature that you want to request the agreement for using the `term_type` field. Permission scope: Ad Account Management > Terms and Agreements > Terms and Agreements.',
	},
	'tiktokInventoryFilters.list': {
		riskLevel: 'read',
		description:
			'Use this endpoint to retrieve the Brand Safety Hub settings of an ad account. The Brand Safety Hub allows you to define the default ad account-level first-party brand safety settings, including TikTok Inventory Filter and Suitability Controls such as Category Exclusion and Vertical Sensitivity. Permission scope: Brand Safety > TikTok Inventory Filters.',
	},
	'tiktokInventoryFilters.update': {
		riskLevel: 'write',
		description:
			'Use this endpoint to set or update the Brand Safety Hub settings of an ad account. Brand Safety Hub allows you to define the default ad account-level first-party brand safety settings, including TikTok Inventory Filter and Suitability Controls such as Category Exclusion and Vertical Sensitivity. Permission scope: Brand Safety > TikTok Inventory Filters.',
	},
	'tools.getActionCategory': {
		riskLevel: 'read',
		description:
			'Use this endpoint to get action category enumeration values. Action categories are also referred to as behavioral categories in our documentation. Action targeting provides advertisers with a way to serve relevant ads to users based on their recent in-app behaviors.',
	},
	'tools.getBrandSafetyPartnerAuthorizeStatus': {
		riskLevel: 'read',
		description:
			'Use this endpoint to get the authorization status of your Brand Safety partner. * For Zefr, please go to https://measurement.zefr.com/tiktok/connect to complete setup.',
	},
	'tools.getCarrier': {
		riskLevel: 'read',
		description:
			'Use this endpoint to get the carrier enumeration values that represents carriers in different countries or locations.',
	},
	'tools.getContentExclusion': {
		riskLevel: 'read',
		description:
			'Use this endpoint to get content categories or vertical sensitivity categories that can be excluded from appearing next to your ads.',
	},
	'tools.getContentExclusionTool': {
		riskLevel: 'read',
		description:
			'Use this endpoint to get the detailed information of content categories or vertical categories that can be excluded from appearing next to your ads.',
	},
	'tools.getContextualTag': {
		riskLevel: 'read',
		description:
			'Use this endpoint to get the contextual tags that you can target. You need to specify advertiser ID, advertising objective and region codes in your query to get the available tags. See here to find out how to use contextual targeting. > Note Contextual targeting is currently an allowlist-only feature.',
	},
	'tools.getContextualTagTool': {
		riskLevel: 'read',
		description:
			'Use this endpoint to get the detailed information of contextual tags. In your query, you need to specify the advertiser ID and contextual tag ID that you get from the response of /tool/contextual_tag/get/. See here to find out how to use contextual targeting. > Note Contextual targeting is currently an allowlist-only feature.',
	},
	'tools.getDeviceModel': {
		riskLevel: 'read',
		description: 'Use this endpoint to get device model enumeration values.',
	},
	'tools.getDiagnosis': {
		riskLevel: 'read',
		description:
			'Use this endpoint to get diagnoses, including possible issues and suggestions for corrections or improvements, for your active ad groups. Ad groups with no suggestions will not be returned. Permission scope: Ad Diagnosis > Get and Adopt Diagnosis Suggestion.',
	},
	'tools.getDiagnosisSearchHealth': {
		riskLevel: 'read',
		description:
			'Use this endpoint to retrieve health diagnoses for your ad groups or ads within a Search Ads Campaign. It provides insights on search volume, keyword relevance, as well as bid and budget recommendations.',
	},
	'tools.getHashtag': {
		riskLevel: 'read',
		description:
			'Use this endpoint to get the targeting hashtag names and statuses by ID.',
	},
	'tools.getInterestCategory': {
		riskLevel: 'read',
		description:
			'Use this endpoint to get general interest category enumeration values. Note: We recommend that you use the Consolidated Interest and Behavior API (/targeting/search/) to search for or list targeting categories and hashtags for interests and behaviors. This API provides a consolidated and efficient approach to access the necessary targeting information.',
	},
	'tools.getInterestKeyword': {
		riskLevel: 'read',
		description:
			'Use this endpoint to get additional interest categories by ID.',
	},
	'tools.getLanguage': {
		riskLevel: 'read',
		description:
			'Use this endpoint to get the enum values of language codes. After you obtain the language codes, you can pass them to `languages` in /adgroup/create/ for language targeting.',
	},
	'tools.getOpenUrl': {
		riskLevel: 'read',
		description:
			'Use this endpoint to get the corresponding TikTok in-app link for an open TikTok URL. The in-app link you get can be passed to the `deeplink` field when creating or updating a Reach & Frequency ad. Note: TikTok In-app links is currently an allowlist-only feature. If you would like to access it, please contact your TikTok representative.',
	},
	'tools.getOsVersion': {
		riskLevel: 'read',
		description:
			'Use this endpoint to get the enumeration values of operating system version.',
	},
	'tools.getPhoneRegionCode': {
		riskLevel: 'read',
		description:
			'Use this endpoint to retrieve the region codes, region names, and region calling codes for phone numbers.',
	},
	'tools.getRegion': {
		riskLevel: 'read',
		description:
			'Use this endpoint to get codes of locations that your ads can be delivered to based on your objectives, placements, and optionally targeting operating systems, and brand safety settings. If you want to get available locations that your ads can be delivered to based on your advertiser IDs, use the /search/region/ endpoint.',
	},
	'tools.getSearchKeywordKeywordIdea': {
		riskLevel: 'read',
		description:
			'Use this endpoint to discover new keywords and explore keyword ideas to reach people interested in your business.',
	},
	'tools.getTargeting': {
		riskLevel: 'read',
		description:
			'Use this endpoint to get information about location targeting tags by ID. You can get details about three types of targeting tags: zip code IDs (currently only supported for the US) or postal code IDs (currently only supported for Canada, Brazil, Indonesia, Thailand, and Vietnam), location IDs, and ISP IDs.',
	},
	'tools.getTimezone': {
		riskLevel: 'read',
		description:
			'Use this endpoint to get time zone enumeration values, and their offsets from GMT. Be aware that the returned offsets (`gmt_offset`) remain fixed and do not account for daylight saving time changes.',
	},
	'tools.getUrlValidate': {
		riskLevel: 'read',
		description:
			'Use this endpoint to check whether a URL is a custom URL scheme, Apple’s universal link, or Android App Link, and whether the URL is valid.',
	},
	'tools.getVboStatus': {
		riskLevel: 'read',
		description:
			'Use this endpoint to check whether certain settings are eligible for Value-Based Optimization (VBO), and to get the available VBO bidding strategies for the specified settings. To learn about how to enable VBO, refer to Enable Value-Based Optimization.',
	},
	'tools.listTargeting': {
		riskLevel: 'read',
		description:
			'Use this endpoint to get targeting tags. You can get one single type of targeting tag that is used to target ad audiences: ISP IDs. Then to apply ISP IDs to your ads, you can pass the returned ISP IDs to `isp_ids` when calling /adgroup/create/, /adgroup/update/ or /ad/audience_size/estimate/.',
	},
	'tools.recommendBid': {
		riskLevel: 'read',
		description:
			'Use this endpoint to get a suggested bid value for your ad group based on basic campaign and ad group settings like objectives, conversion events, and locations. Note that the suggested bid can only be used with Cost Cap bidding strategy (`bid_type = BID_TYPE_CUSTOM`).',
	},
	'tools.recommendHashtag': {
		riskLevel: 'read',
		description:
			'Use this endpoint to search for targeting hashtags based on seed keywords. The returned hashtag (`keyword_id`) can be passed on to the `action_category_ids` field in /adgroup/create/ to target users who watched TikTok videos with the hashtag. You need to set `action_scene` to `HASHTAG_RELATED` simultaneously.',
	},
	'tools.recommendInterestKeyword': {
		riskLevel: 'read',
		description:
			'Use this endpoint to search for additional interest categories. You need to specify one or more seed keywords and the seed keyword or keywords will be used to search for related additional interest categories.',
	},
	'tools.recommendSearchKeyword': {
		riskLevel: 'read',
		description:
			'Use this endpoint to obtain a list of recommended search keywords with predicted monthly searches for Search Ads Campaigns.',
	},
	'tools.recommendTargetingCategory': {
		riskLevel: 'read',
		description:
			'Use this endpoint to get recommended interest and action categories based on historical performance data in the same industries.',
	},
	'tools.searchTargeting': {
		riskLevel: 'read',
		description:
			'Use this endpoint to search for location targeting tags by keyword. You can search for two types of targeting tags that are used to target ad audiences: zip code IDs (currently only supported for the US) or postal code IDs (Canada, Brazil, Indonesia, Thailand, and Vietnam) and location IDs.',
	},
	'ttVideos.authorize': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Use this endpoint to apply an authorization code. After you get the authorization code from the post owner, the authorization is not automatically in effect. You need to apply the code to connect the ad account with the Spark Ads post. Permission scope: Creative Management > TikTok Posts Management > Authorize TikTok Posts.',
	},
	'ttVideos.getInfo': {
		riskLevel: 'read',
		description:
			'Use this endpoint to get information about the Spark Ads post that you have been authorized to use as an ad. You need to pass in the authorization code from the post owner. Permission scope: Creative Management > TikTok Posts Management > Query TikTok Posts.',
	},
	'ttVideos.list': {
		riskLevel: 'read',
		description:
			'Use this endpoint to get a list of Spark Ads posts that have been authorized to an ad account. Permission scope: Creative Management > TikTok Posts Management > Authorize TikTok Posts.',
	},
	'ttVideos.unbind': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Use this endpoint to unbind a Spark Ad post after the authorization has expired or has been revoked. To unbind a Spark Ad post is to remove the post from the list of authorized Spark Ad posts for the ad account. Permission scope: Creative Management > TikTok Posts Management > Authorize TikTok Posts.',
	},
	'users.getInfo': {
		riskLevel: 'read',
		description:
			'Use this endpoint to obtain information about users who are authorized to access the developer App.',
	},
	'videos.createFixTask': {
		riskLevel: 'write',
		description:
			'Use this endpoint to create a task to automatically detect and fix video issues. Permission scope: Creative Management > Smart Fix > Fix Task management.',
	},
	'videos.getFixTask': {
		riskLevel: 'read',
		description:
			'Use this endpoint to get the results of a Smart Fix task. Permission scope: Creative Management > Smart Fix Fix > Fix Task management.',
	},
} as const satisfies RequiredPluginEndpointMeta<
	typeof tiktokadsEndpointsNested
>;
