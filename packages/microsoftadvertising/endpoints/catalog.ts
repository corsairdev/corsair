// Generated with endpoints/operation-types.ts from MicrosoftAdvertising's OpenAPI spec:
// one entry per operation in microsoftadvertising-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { microsoftadvertisingSchemaEntry } from './openapi-schema';
import { createMicrosoftAdvertisingOperation as op } from './operations';

export const microsoftadvertisingEndpointsNested = {
	account: {
		getAnnotationOptOut: op('account.getAnnotationOptOut'),
		getGeoLocationsFileUrl: op('account.getGeoLocationsFileUrl'),
		getHealthCheck: op('account.getHealthCheck'),
		getProfileDataFileUrl: op('account.getProfileDataFileUrl'),
		listBmcStores: op('account.listBmcStores'),
		listBscCountries: op('account.listBscCountries'),
		listDiagnostics: op('account.listDiagnostics'),
		listMigrationStatuses: op('account.listMigrationStatuses'),
		listProperties: op('account.listProperties'),
		setProperties: op('account.setProperties'),
		updateAnnotationOptOut: op('account.updateAnnotationOptOut'),
	},
	adExtensions: {
		add: op('adExtensions.add'),
		deleteMany: op('adExtensions.deleteMany'),
		deleteManyAssociations: op('adExtensions.deleteManyAssociations'),
		listAssociations: op('adExtensions.listAssociations'),
		listByIds: op('adExtensions.listByIds'),
		listEditorialReasons: op('adExtensions.listEditorialReasons'),
		listIdsByAccountId: op('adExtensions.listIdsByAccountId'),
		setAssociations: op('adExtensions.setAssociations'),
		update: op('adExtensions.update'),
	},
	adGroupCriterions: {
		add: op('adGroupCriterions.add'),
		applyHotelGroupActions: op('adGroupCriterions.applyHotelGroupActions'),
		applyProductPartitionActions: op(
			'adGroupCriterions.applyProductPartitionActions',
		),
		deleteMany: op('adGroupCriterions.deleteMany'),
		listByIds: op('adGroupCriterions.listByIds'),
		update: op('adGroupCriterions.update'),
	},
	adGroups: {
		add: op('adGroups.add'),
		deleteMany: op('adGroups.deleteMany'),
		listByCampaignId: op('adGroups.listByCampaignId'),
		listByIds: op('adGroups.listByIds'),
		update: op('adGroups.update'),
	},
	adInsight: {
		applyRecommendations: op('adInsight.applyRecommendations'),
		dismissRecommendations: op('adInsight.dismissRecommendations'),
		getAuctionInsightData: op('adInsight.getAuctionInsightData'),
		getAudienceBreakdown: op('adInsight.getAudienceBreakdown'),
		getAudienceFullEstimation: op('adInsight.getAudienceFullEstimation'),
		getAutoApplyOptInStatus: op('adInsight.getAutoApplyOptInStatus'),
		getHistoricalKeywordPerformance: op(
			'adInsight.getHistoricalKeywordPerformance',
		),
		getHistoricalSearchCount: op('adInsight.getHistoricalSearchCount'),
		getPerformanceInsightsDetailDataByAccountId: op(
			'adInsight.getPerformanceInsightsDetailDataByAccountId',
		),
		listBidLandscapeByAdGroupIds: op('adInsight.listBidLandscapeByAdGroupIds'),
		listBidLandscapeByCampaignIds: op(
			'adInsight.listBidLandscapeByCampaignIds',
		),
		listBidLandscapeByKeywordIds: op('adInsight.listBidLandscapeByKeywordIds'),
		listBidOpportunities: op('adInsight.listBidOpportunities'),
		listBudgetOpportunities: op('adInsight.listBudgetOpportunities'),
		listDomainCategories: op('adInsight.listDomainCategories'),
		listEstimatedBidByKeywordIds: op('adInsight.listEstimatedBidByKeywordIds'),
		listEstimatedBidByKeywords: op('adInsight.listEstimatedBidByKeywords'),
		listEstimatedPositionByKeywordIds: op(
			'adInsight.listEstimatedPositionByKeywordIds',
		),
		listEstimatedPositionByKeywords: op(
			'adInsight.listEstimatedPositionByKeywords',
		),
		listKeywordCategories: op('adInsight.listKeywordCategories'),
		listKeywordDemographics: op('adInsight.listKeywordDemographics'),
		listKeywordIdeaCategories: op('adInsight.listKeywordIdeaCategories'),
		listKeywordIdeas: op('adInsight.listKeywordIdeas'),
		listKeywordLocations: op('adInsight.listKeywordLocations'),
		listKeywordOpportunities: op('adInsight.listKeywordOpportunities'),
		listKeywordTrafficEstimates: op('adInsight.listKeywordTrafficEstimates'),
		listRecommendations: op('adInsight.listRecommendations'),
		listTextAssetSuggestionsByFinalUrls: op(
			'adInsight.listTextAssetSuggestionsByFinalUrls',
		),
		retrieveRecommendations: op('adInsight.retrieveRecommendations'),
		setAutoApplyOptInStatus: op('adInsight.setAutoApplyOptInStatus'),
		suggestKeywordsForUrl: op('adInsight.suggestKeywordsForUrl'),
		suggestKeywordsFromExistingKeywords: op(
			'adInsight.suggestKeywordsFromExistingKeywords',
		),
		tagRecommendations: op('adInsight.tagRecommendations'),
	},
	adRecommendations: {
		createResponsive: op('adRecommendations.createResponsive'),
		createResponsiveSearch: op('adRecommendations.createResponsiveSearch'),
		getResponsiveJob: op('adRecommendations.getResponsiveJob'),
		refineResponsive: op('adRecommendations.refineResponsive'),
		refineResponsiveSearch: op('adRecommendations.refineResponsiveSearch'),
	},
	ads: {
		add: op('ads.add'),
		deleteMany: op('ads.deleteMany'),
		listByAdGroupId: op('ads.listByAdGroupId'),
		listByEditorialStatus: op('ads.listByEditorialStatus'),
		listByIds: op('ads.listByIds'),
		update: op('ads.update'),
	},
	assetGroups: {
		add: op('assetGroups.add'),
		applyListingGroupActions: op('assetGroups.applyListingGroupActions'),
		createRecommendation: op('assetGroups.createRecommendation'),
		deleteMany: op('assetGroups.deleteMany'),
		listByCampaignId: op('assetGroups.listByCampaignId'),
		listByIds: op('assetGroups.listByIds'),
		listEditorialReasons: op('assetGroups.listEditorialReasons'),
		listListingGroupsByIds: op('assetGroups.listListingGroupsByIds'),
		refineRecommendation: op('assetGroups.refineRecommendation'),
		update: op('assetGroups.update'),
	},
	audienceGroups: {
		add: op('audienceGroups.add'),
		deleteMany: op('audienceGroups.deleteMany'),
		deleteManyAssetGroupAssociations: op(
			'audienceGroups.deleteManyAssetGroupAssociations',
		),
		listAssetGroupAssociationsByAssetGroupIds: op(
			'audienceGroups.listAssetGroupAssociationsByAssetGroupIds',
		),
		listAssetGroupAssociationsByAudienceGroupIds: op(
			'audienceGroups.listAssetGroupAssociationsByAudienceGroupIds',
		),
		listByIds: op('audienceGroups.listByIds'),
		setAssetGroupAssociations: op('audienceGroups.setAssetGroupAssociations'),
		update: op('audienceGroups.update'),
	},
	audiences: {
		add: op('audiences.add'),
		addLinkedInSegments: op('audiences.addLinkedInSegments'),
		applyCustomerListItems: op('audiences.applyCustomerListItems'),
		applyCustomerListUserData: op('audiences.applyCustomerListUserData'),
		deleteMany: op('audiences.deleteMany'),
		deleteManyLinkedInSegments: op('audiences.deleteManyLinkedInSegments'),
		listByIds: op('audiences.listByIds'),
		listCompanyListDetails: op('audiences.listCompanyListDetails'),
		listLinkedInSegments: op('audiences.listLinkedInSegments'),
		searchCompanies: op('audiences.searchCompanies'),
		update: op('audiences.update'),
		updateLinkedInSegments: op('audiences.updateLinkedInSegments'),
	},
	bidStrategies: {
		add: op('bidStrategies.add'),
		deleteMany: op('bidStrategies.deleteMany'),
		listByIds: op('bidStrategies.listByIds'),
		update: op('bidStrategies.update'),
	},
	billing: {
		addInsertionOrder: op('billing.addInsertionOrder'),
		checkFeatureAdoptionCouponEligibility: op(
			'billing.checkFeatureAdoptionCouponEligibility',
		),
		claimFeatureAdoptionCoupons: op('billing.claimFeatureAdoptionCoupons'),
		dispatchCoupons: op('billing.dispatchCoupons'),
		distributeCoupons: op('billing.distributeCoupons'),
		getAccountMonthlySpend: op('billing.getAccountMonthlySpend'),
		getCouponInfo: op('billing.getCouponInfo'),
		getDocumentsInfo: op('billing.getDocumentsInfo'),
		listDocuments: op('billing.listDocuments'),
		listGroups: op('billing.listGroups'),
		listUngroupedAccounts: op('billing.listUngroupedAccounts'),
		redeemCoupon: op('billing.redeemCoupon'),
		searchCoupons: op('billing.searchCoupons'),
		searchInsertionOrders: op('billing.searchInsertionOrders'),
		updateGroupAccounts: op('billing.updateGroupAccounts'),
		updateInsertionOrder: op('billing.updateInsertionOrder'),
	},
	brandKits: {
		add: op('brandKits.add'),
		createRecommendation: op('brandKits.createRecommendation'),
		deleteMany: op('brandKits.deleteMany'),
		listByAccountId: op('brandKits.listByAccountId'),
		listByIds: op('brandKits.listByIds'),
		update: op('brandKits.update'),
	},
	budgets: {
		add: op('budgets.add'),
		deleteMany: op('budgets.deleteMany'),
		listByIds: op('budgets.listByIds'),
		update: op('budgets.update'),
	},
	bulk: {
		downloadCampaignsByAccountIds: op('bulk.downloadCampaignsByAccountIds'),
		downloadCampaignsByCampaignIds: op('bulk.downloadCampaignsByCampaignIds'),
		getDownloadStatus: op('bulk.getDownloadStatus'),
		getUploadStatus: op('bulk.getUploadStatus'),
		getUploadUrl: op('bulk.getUploadUrl'),
	},
	campaignCriterions: {
		add: op('campaignCriterions.add'),
		deleteMany: op('campaignCriterions.deleteMany'),
		listByIds: op('campaignCriterions.listByIds'),
		update: op('campaignCriterions.update'),
	},
	campaigns: {
		add: op('campaigns.add'),
		deleteMany: op('campaigns.deleteMany'),
		listByAccountId: op('campaigns.listByAccountId'),
		listByIds: op('campaigns.listByIds'),
		listIdsByBidStrategyIds: op('campaigns.listIdsByBidStrategyIds'),
		listIdsByBudgetIds: op('campaigns.listIdsByBudgetIds'),
		update: op('campaigns.update'),
	},
	conversionGoals: {
		add: op('conversionGoals.add'),
		addNewCustomerAcquisitionGoals: op(
			'conversionGoals.addNewCustomerAcquisitionGoals',
		),
		addToCampaigns: op('conversionGoals.addToCampaigns'),
		deleteFromCampaigns: op('conversionGoals.deleteFromCampaigns'),
		listByIds: op('conversionGoals.listByIds'),
		listByTagIds: op('conversionGoals.listByTagIds'),
		listNewCustomerAcquisitionGoals: op(
			'conversionGoals.listNewCustomerAcquisitionGoals',
		),
		update: op('conversionGoals.update'),
		updateNewCustomerAcquisitionGoals: op(
			'conversionGoals.updateNewCustomerAcquisitionGoals',
		),
	},
	conversionValueRules: {
		add: op('conversionValueRules.add'),
		listByAccountId: op('conversionValueRules.listByAccountId'),
		listByIds: op('conversionValueRules.listByIds'),
		update: op('conversionValueRules.update'),
		updateStatus: op('conversionValueRules.updateStatus'),
	},
	conversions: {
		applyOffline: op('conversions.applyOffline'),
		applyOfflineConversionAdjustments: op(
			'conversions.applyOfflineConversionAdjustments',
		),
		applyOnlineConversionAdjustments: op(
			'conversions.applyOnlineConversionAdjustments',
		),
		listOfflineConversionReportByGoalIds: op(
			'conversions.listOfflineConversionReportByGoalIds',
		),
		listOfflineConversionReports: op(
			'conversions.listOfflineConversionReports',
		),
	},
	customerManagement: {
		addAccount: op('customerManagement.addAccount'),
		addClientLinks: op('customerManagement.addClientLinks'),
		deleteAccount: op('customerManagement.deleteAccount'),
		deleteCustomer: op('customerManagement.deleteCustomer'),
		deleteUser: op('customerManagement.deleteUser'),
		dismissNotifications: op('customerManagement.dismissNotifications'),
		findAccounts: op('customerManagement.findAccounts'),
		findAccountsOrCustomersInfo: op(
			'customerManagement.findAccountsOrCustomersInfo',
		),
		getAccount: op('customerManagement.getAccount'),
		getAccountsInfo: op('customerManagement.getAccountsInfo'),
		getCustomer: op('customerManagement.getCustomer'),
		getCustomersInfo: op('customerManagement.getCustomersInfo'),
		getLinkedAccountsAndCustomersInfo: op(
			'customerManagement.getLinkedAccountsAndCustomersInfo',
		),
		getUser: op('customerManagement.getUser'),
		getUserMfaStatus: op('customerManagement.getUserMfaStatus'),
		getUsersInfo: op('customerManagement.getUsersInfo'),
		listAccountPilotFeatures: op('customerManagement.listAccountPilotFeatures'),
		listCustomerPilotFeatures: op(
			'customerManagement.listCustomerPilotFeatures',
		),
		listNotifications: op('customerManagement.listNotifications'),
		searchAccounts: op('customerManagement.searchAccounts'),
		searchClientLinks: op('customerManagement.searchClientLinks'),
		searchCustomers: op('customerManagement.searchCustomers'),
		searchUserInvitations: op('customerManagement.searchUserInvitations'),
		sendUserInvitation: op('customerManagement.sendUserInvitation'),
		signupCustomer: op('customerManagement.signupCustomer'),
		updateAccount: op('customerManagement.updateAccount'),
		updateClientLinks: op('customerManagement.updateClientLinks'),
		updateCustomer: op('customerManagement.updateCustomer'),
		updateUser: op('customerManagement.updateUser'),
		updateUserRoles: op('customerManagement.updateUserRoles'),
		validateAddress: op('customerManagement.validateAddress'),
	},
	dataExclusions: {
		add: op('dataExclusions.add'),
		deleteMany: op('dataExclusions.deleteMany'),
		listByAccountId: op('dataExclusions.listByAccountId'),
		listByIds: op('dataExclusions.listByIds'),
		update: op('dataExclusions.update'),
	},
	editorial: {
		appealRejections: op('editorial.appealRejections'),
		listReasonsByIds: op('editorial.listReasonsByIds'),
	},
	experiments: {
		add: op('experiments.add'),
		deleteMany: op('experiments.deleteMany'),
		listByIds: op('experiments.listByIds'),
		update: op('experiments.update'),
	},
	imports: {
		addJobs: op('imports.addJobs'),
		deleteManyJobs: op('imports.deleteManyJobs'),
		getEntityIdsMapping: op('imports.getEntityIdsMapping'),
		getUploadUrl: op('imports.getUploadUrl'),
		listJobsByIds: op('imports.listJobsByIds'),
		listResults: op('imports.listResults'),
		updateJobs: op('imports.updateJobs'),
	},
	keywords: {
		add: op('keywords.add'),
		deleteMany: op('keywords.deleteMany'),
		listByAdGroupId: op('keywords.listByAdGroupId'),
		listByAssetGroupId: op('keywords.listByAssetGroupId'),
		listByEditorialStatus: op('keywords.listByEditorialStatus'),
		listByIds: op('keywords.listByIds'),
		update: op('keywords.update'),
	},
	labels: {
		add: op('labels.add'),
		deleteMany: op('labels.deleteMany'),
		deleteManyAssociations: op('labels.deleteManyAssociations'),
		listAssociationsByEntityIds: op('labels.listAssociationsByEntityIds'),
		listAssociationsByLabelIds: op('labels.listAssociationsByLabelIds'),
		listByIds: op('labels.listByIds'),
		setAssociations: op('labels.setAssociations'),
		update: op('labels.update'),
	},
	media: {
		add: op('media.add'),
		addHtml5: op('media.addHtml5'),
		addVideos: op('media.addVideos'),
		deleteHtml5: op('media.deleteHtml5'),
		deleteMany: op('media.deleteMany'),
		deleteManyVideos: op('media.deleteManyVideos'),
		getSupportedClipchampAudio: op('media.getSupportedClipchampAudio'),
		listAssociations: op('media.listAssociations'),
		listClipchampTemplates: op('media.listClipchampTemplates'),
		listHtml5ByIds: op('media.listHtml5ByIds'),
		listMetaDataByAccountId: op('media.listMetaDataByAccountId'),
		listMetaDataByIds: op('media.listMetaDataByIds'),
		listSupportedFonts: op('media.listSupportedFonts'),
		listVideosByIds: op('media.listVideosByIds'),
		update: op('media.update'),
		updateVideos: op('media.updateVideos'),
	},
	negativeKeywords: {
		addToEntities: op('negativeKeywords.addToEntities'),
		deleteFromEntities: op('negativeKeywords.deleteFromEntities'),
		listByEntityIds: op('negativeKeywords.listByEntityIds'),
	},
	negativeSites: {
		listByAdGroupIds: op('negativeSites.listByAdGroupIds'),
		listByCampaignIds: op('negativeSites.listByCampaignIds'),
		setToAdGroups: op('negativeSites.setToAdGroups'),
		setToCampaigns: op('negativeSites.setToCampaigns'),
	},
	reports: {
		poll: op('reports.poll'),
		submit: op('reports.submit'),
	},
	seasonalityAdjustments: {
		add: op('seasonalityAdjustments.add'),
		deleteMany: op('seasonalityAdjustments.deleteMany'),
		listByAccountId: op('seasonalityAdjustments.listByAccountId'),
		listByIds: op('seasonalityAdjustments.listByIds'),
		update: op('seasonalityAdjustments.update'),
	},
	sharedEntities: {
		add: op('sharedEntities.add'),
		addListItems: op('sharedEntities.addListItems'),
		deleteListItems: op('sharedEntities.deleteListItems'),
		deleteMany: op('sharedEntities.deleteMany'),
		deleteManyAssociations: op('sharedEntities.deleteManyAssociations'),
		list: op('sharedEntities.list'),
		listAssociationsByEntityIds: op(
			'sharedEntities.listAssociationsByEntityIds',
		),
		listAssociationsBySharedEntityIds: op(
			'sharedEntities.listAssociationsBySharedEntityIds',
		),
		listByAccountId: op('sharedEntities.listByAccountId'),
		listListItems: op('sharedEntities.listListItems'),
		setAssociations: op('sharedEntities.setAssociations'),
		update: op('sharedEntities.update'),
	},
	uetTags: {
		add: op('uetTags.add'),
		getAuthKey: op('uetTags.getAuthKey'),
		listByIds: op('uetTags.listByIds'),
		update: op('uetTags.update'),
	},
} as const;

export const microsoftadvertisingEndpointSchemas = {
	'account.getAnnotationOptOut': microsoftadvertisingSchemaEntry(
		'account.getAnnotationOptOut',
	),
	'account.getGeoLocationsFileUrl': microsoftadvertisingSchemaEntry(
		'account.getGeoLocationsFileUrl',
	),
	'account.getHealthCheck': microsoftadvertisingSchemaEntry(
		'account.getHealthCheck',
	),
	'account.getProfileDataFileUrl': microsoftadvertisingSchemaEntry(
		'account.getProfileDataFileUrl',
	),
	'account.listBmcStores': microsoftadvertisingSchemaEntry(
		'account.listBmcStores',
	),
	'account.listBscCountries': microsoftadvertisingSchemaEntry(
		'account.listBscCountries',
	),
	'account.listDiagnostics': microsoftadvertisingSchemaEntry(
		'account.listDiagnostics',
	),
	'account.listMigrationStatuses': microsoftadvertisingSchemaEntry(
		'account.listMigrationStatuses',
	),
	'account.listProperties': microsoftadvertisingSchemaEntry(
		'account.listProperties',
	),
	'account.setProperties': microsoftadvertisingSchemaEntry(
		'account.setProperties',
	),
	'account.updateAnnotationOptOut': microsoftadvertisingSchemaEntry(
		'account.updateAnnotationOptOut',
	),
	'adExtensions.add': microsoftadvertisingSchemaEntry('adExtensions.add'),
	'adExtensions.deleteMany': microsoftadvertisingSchemaEntry(
		'adExtensions.deleteMany',
	),
	'adExtensions.deleteManyAssociations': microsoftadvertisingSchemaEntry(
		'adExtensions.deleteManyAssociations',
	),
	'adExtensions.listAssociations': microsoftadvertisingSchemaEntry(
		'adExtensions.listAssociations',
	),
	'adExtensions.listByIds': microsoftadvertisingSchemaEntry(
		'adExtensions.listByIds',
	),
	'adExtensions.listEditorialReasons': microsoftadvertisingSchemaEntry(
		'adExtensions.listEditorialReasons',
	),
	'adExtensions.listIdsByAccountId': microsoftadvertisingSchemaEntry(
		'adExtensions.listIdsByAccountId',
	),
	'adExtensions.setAssociations': microsoftadvertisingSchemaEntry(
		'adExtensions.setAssociations',
	),
	'adExtensions.update': microsoftadvertisingSchemaEntry('adExtensions.update'),
	'adGroupCriterions.add': microsoftadvertisingSchemaEntry(
		'adGroupCriterions.add',
	),
	'adGroupCriterions.applyHotelGroupActions': microsoftadvertisingSchemaEntry(
		'adGroupCriterions.applyHotelGroupActions',
	),
	'adGroupCriterions.applyProductPartitionActions':
		microsoftadvertisingSchemaEntry(
			'adGroupCriterions.applyProductPartitionActions',
		),
	'adGroupCriterions.deleteMany': microsoftadvertisingSchemaEntry(
		'adGroupCriterions.deleteMany',
	),
	'adGroupCriterions.listByIds': microsoftadvertisingSchemaEntry(
		'adGroupCriterions.listByIds',
	),
	'adGroupCriterions.update': microsoftadvertisingSchemaEntry(
		'adGroupCriterions.update',
	),
	'adGroups.add': microsoftadvertisingSchemaEntry('adGroups.add'),
	'adGroups.deleteMany': microsoftadvertisingSchemaEntry('adGroups.deleteMany'),
	'adGroups.listByCampaignId': microsoftadvertisingSchemaEntry(
		'adGroups.listByCampaignId',
	),
	'adGroups.listByIds': microsoftadvertisingSchemaEntry('adGroups.listByIds'),
	'adGroups.update': microsoftadvertisingSchemaEntry('adGroups.update'),
	'adInsight.applyRecommendations': microsoftadvertisingSchemaEntry(
		'adInsight.applyRecommendations',
	),
	'adInsight.dismissRecommendations': microsoftadvertisingSchemaEntry(
		'adInsight.dismissRecommendations',
	),
	'adInsight.getAuctionInsightData': microsoftadvertisingSchemaEntry(
		'adInsight.getAuctionInsightData',
	),
	'adInsight.getAudienceBreakdown': microsoftadvertisingSchemaEntry(
		'adInsight.getAudienceBreakdown',
	),
	'adInsight.getAudienceFullEstimation': microsoftadvertisingSchemaEntry(
		'adInsight.getAudienceFullEstimation',
	),
	'adInsight.getAutoApplyOptInStatus': microsoftadvertisingSchemaEntry(
		'adInsight.getAutoApplyOptInStatus',
	),
	'adInsight.getHistoricalKeywordPerformance': microsoftadvertisingSchemaEntry(
		'adInsight.getHistoricalKeywordPerformance',
	),
	'adInsight.getHistoricalSearchCount': microsoftadvertisingSchemaEntry(
		'adInsight.getHistoricalSearchCount',
	),
	'adInsight.getPerformanceInsightsDetailDataByAccountId':
		microsoftadvertisingSchemaEntry(
			'adInsight.getPerformanceInsightsDetailDataByAccountId',
		),
	'adInsight.listBidLandscapeByAdGroupIds': microsoftadvertisingSchemaEntry(
		'adInsight.listBidLandscapeByAdGroupIds',
	),
	'adInsight.listBidLandscapeByCampaignIds': microsoftadvertisingSchemaEntry(
		'adInsight.listBidLandscapeByCampaignIds',
	),
	'adInsight.listBidLandscapeByKeywordIds': microsoftadvertisingSchemaEntry(
		'adInsight.listBidLandscapeByKeywordIds',
	),
	'adInsight.listBidOpportunities': microsoftadvertisingSchemaEntry(
		'adInsight.listBidOpportunities',
	),
	'adInsight.listBudgetOpportunities': microsoftadvertisingSchemaEntry(
		'adInsight.listBudgetOpportunities',
	),
	'adInsight.listDomainCategories': microsoftadvertisingSchemaEntry(
		'adInsight.listDomainCategories',
	),
	'adInsight.listEstimatedBidByKeywordIds': microsoftadvertisingSchemaEntry(
		'adInsight.listEstimatedBidByKeywordIds',
	),
	'adInsight.listEstimatedBidByKeywords': microsoftadvertisingSchemaEntry(
		'adInsight.listEstimatedBidByKeywords',
	),
	'adInsight.listEstimatedPositionByKeywordIds':
		microsoftadvertisingSchemaEntry(
			'adInsight.listEstimatedPositionByKeywordIds',
		),
	'adInsight.listEstimatedPositionByKeywords': microsoftadvertisingSchemaEntry(
		'adInsight.listEstimatedPositionByKeywords',
	),
	'adInsight.listKeywordCategories': microsoftadvertisingSchemaEntry(
		'adInsight.listKeywordCategories',
	),
	'adInsight.listKeywordDemographics': microsoftadvertisingSchemaEntry(
		'adInsight.listKeywordDemographics',
	),
	'adInsight.listKeywordIdeaCategories': microsoftadvertisingSchemaEntry(
		'adInsight.listKeywordIdeaCategories',
	),
	'adInsight.listKeywordIdeas': microsoftadvertisingSchemaEntry(
		'adInsight.listKeywordIdeas',
	),
	'adInsight.listKeywordLocations': microsoftadvertisingSchemaEntry(
		'adInsight.listKeywordLocations',
	),
	'adInsight.listKeywordOpportunities': microsoftadvertisingSchemaEntry(
		'adInsight.listKeywordOpportunities',
	),
	'adInsight.listKeywordTrafficEstimates': microsoftadvertisingSchemaEntry(
		'adInsight.listKeywordTrafficEstimates',
	),
	'adInsight.listRecommendations': microsoftadvertisingSchemaEntry(
		'adInsight.listRecommendations',
	),
	'adInsight.listTextAssetSuggestionsByFinalUrls':
		microsoftadvertisingSchemaEntry(
			'adInsight.listTextAssetSuggestionsByFinalUrls',
		),
	'adInsight.retrieveRecommendations': microsoftadvertisingSchemaEntry(
		'adInsight.retrieveRecommendations',
	),
	'adInsight.setAutoApplyOptInStatus': microsoftadvertisingSchemaEntry(
		'adInsight.setAutoApplyOptInStatus',
	),
	'adInsight.suggestKeywordsForUrl': microsoftadvertisingSchemaEntry(
		'adInsight.suggestKeywordsForUrl',
	),
	'adInsight.suggestKeywordsFromExistingKeywords':
		microsoftadvertisingSchemaEntry(
			'adInsight.suggestKeywordsFromExistingKeywords',
		),
	'adInsight.tagRecommendations': microsoftadvertisingSchemaEntry(
		'adInsight.tagRecommendations',
	),
	'adRecommendations.createResponsive': microsoftadvertisingSchemaEntry(
		'adRecommendations.createResponsive',
	),
	'adRecommendations.createResponsiveSearch': microsoftadvertisingSchemaEntry(
		'adRecommendations.createResponsiveSearch',
	),
	'adRecommendations.getResponsiveJob': microsoftadvertisingSchemaEntry(
		'adRecommendations.getResponsiveJob',
	),
	'adRecommendations.refineResponsive': microsoftadvertisingSchemaEntry(
		'adRecommendations.refineResponsive',
	),
	'adRecommendations.refineResponsiveSearch': microsoftadvertisingSchemaEntry(
		'adRecommendations.refineResponsiveSearch',
	),
	'ads.add': microsoftadvertisingSchemaEntry('ads.add'),
	'ads.deleteMany': microsoftadvertisingSchemaEntry('ads.deleteMany'),
	'ads.listByAdGroupId': microsoftadvertisingSchemaEntry('ads.listByAdGroupId'),
	'ads.listByEditorialStatus': microsoftadvertisingSchemaEntry(
		'ads.listByEditorialStatus',
	),
	'ads.listByIds': microsoftadvertisingSchemaEntry('ads.listByIds'),
	'ads.update': microsoftadvertisingSchemaEntry('ads.update'),
	'assetGroups.add': microsoftadvertisingSchemaEntry('assetGroups.add'),
	'assetGroups.applyListingGroupActions': microsoftadvertisingSchemaEntry(
		'assetGroups.applyListingGroupActions',
	),
	'assetGroups.createRecommendation': microsoftadvertisingSchemaEntry(
		'assetGroups.createRecommendation',
	),
	'assetGroups.deleteMany': microsoftadvertisingSchemaEntry(
		'assetGroups.deleteMany',
	),
	'assetGroups.listByCampaignId': microsoftadvertisingSchemaEntry(
		'assetGroups.listByCampaignId',
	),
	'assetGroups.listByIds': microsoftadvertisingSchemaEntry(
		'assetGroups.listByIds',
	),
	'assetGroups.listEditorialReasons': microsoftadvertisingSchemaEntry(
		'assetGroups.listEditorialReasons',
	),
	'assetGroups.listListingGroupsByIds': microsoftadvertisingSchemaEntry(
		'assetGroups.listListingGroupsByIds',
	),
	'assetGroups.refineRecommendation': microsoftadvertisingSchemaEntry(
		'assetGroups.refineRecommendation',
	),
	'assetGroups.update': microsoftadvertisingSchemaEntry('assetGroups.update'),
	'audienceGroups.add': microsoftadvertisingSchemaEntry('audienceGroups.add'),
	'audienceGroups.deleteMany': microsoftadvertisingSchemaEntry(
		'audienceGroups.deleteMany',
	),
	'audienceGroups.deleteManyAssetGroupAssociations':
		microsoftadvertisingSchemaEntry(
			'audienceGroups.deleteManyAssetGroupAssociations',
		),
	'audienceGroups.listAssetGroupAssociationsByAssetGroupIds':
		microsoftadvertisingSchemaEntry(
			'audienceGroups.listAssetGroupAssociationsByAssetGroupIds',
		),
	'audienceGroups.listAssetGroupAssociationsByAudienceGroupIds':
		microsoftadvertisingSchemaEntry(
			'audienceGroups.listAssetGroupAssociationsByAudienceGroupIds',
		),
	'audienceGroups.listByIds': microsoftadvertisingSchemaEntry(
		'audienceGroups.listByIds',
	),
	'audienceGroups.setAssetGroupAssociations': microsoftadvertisingSchemaEntry(
		'audienceGroups.setAssetGroupAssociations',
	),
	'audienceGroups.update': microsoftadvertisingSchemaEntry(
		'audienceGroups.update',
	),
	'audiences.add': microsoftadvertisingSchemaEntry('audiences.add'),
	'audiences.addLinkedInSegments': microsoftadvertisingSchemaEntry(
		'audiences.addLinkedInSegments',
	),
	'audiences.applyCustomerListItems': microsoftadvertisingSchemaEntry(
		'audiences.applyCustomerListItems',
	),
	'audiences.applyCustomerListUserData': microsoftadvertisingSchemaEntry(
		'audiences.applyCustomerListUserData',
	),
	'audiences.deleteMany': microsoftadvertisingSchemaEntry(
		'audiences.deleteMany',
	),
	'audiences.deleteManyLinkedInSegments': microsoftadvertisingSchemaEntry(
		'audiences.deleteManyLinkedInSegments',
	),
	'audiences.listByIds': microsoftadvertisingSchemaEntry('audiences.listByIds'),
	'audiences.listCompanyListDetails': microsoftadvertisingSchemaEntry(
		'audiences.listCompanyListDetails',
	),
	'audiences.listLinkedInSegments': microsoftadvertisingSchemaEntry(
		'audiences.listLinkedInSegments',
	),
	'audiences.searchCompanies': microsoftadvertisingSchemaEntry(
		'audiences.searchCompanies',
	),
	'audiences.update': microsoftadvertisingSchemaEntry('audiences.update'),
	'audiences.updateLinkedInSegments': microsoftadvertisingSchemaEntry(
		'audiences.updateLinkedInSegments',
	),
	'bidStrategies.add': microsoftadvertisingSchemaEntry('bidStrategies.add'),
	'bidStrategies.deleteMany': microsoftadvertisingSchemaEntry(
		'bidStrategies.deleteMany',
	),
	'bidStrategies.listByIds': microsoftadvertisingSchemaEntry(
		'bidStrategies.listByIds',
	),
	'bidStrategies.update': microsoftadvertisingSchemaEntry(
		'bidStrategies.update',
	),
	'billing.addInsertionOrder': microsoftadvertisingSchemaEntry(
		'billing.addInsertionOrder',
	),
	'billing.checkFeatureAdoptionCouponEligibility':
		microsoftadvertisingSchemaEntry(
			'billing.checkFeatureAdoptionCouponEligibility',
		),
	'billing.claimFeatureAdoptionCoupons': microsoftadvertisingSchemaEntry(
		'billing.claimFeatureAdoptionCoupons',
	),
	'billing.dispatchCoupons': microsoftadvertisingSchemaEntry(
		'billing.dispatchCoupons',
	),
	'billing.distributeCoupons': microsoftadvertisingSchemaEntry(
		'billing.distributeCoupons',
	),
	'billing.getAccountMonthlySpend': microsoftadvertisingSchemaEntry(
		'billing.getAccountMonthlySpend',
	),
	'billing.getCouponInfo': microsoftadvertisingSchemaEntry(
		'billing.getCouponInfo',
	),
	'billing.getDocumentsInfo': microsoftadvertisingSchemaEntry(
		'billing.getDocumentsInfo',
	),
	'billing.listDocuments': microsoftadvertisingSchemaEntry(
		'billing.listDocuments',
	),
	'billing.listGroups': microsoftadvertisingSchemaEntry('billing.listGroups'),
	'billing.listUngroupedAccounts': microsoftadvertisingSchemaEntry(
		'billing.listUngroupedAccounts',
	),
	'billing.redeemCoupon': microsoftadvertisingSchemaEntry(
		'billing.redeemCoupon',
	),
	'billing.searchCoupons': microsoftadvertisingSchemaEntry(
		'billing.searchCoupons',
	),
	'billing.searchInsertionOrders': microsoftadvertisingSchemaEntry(
		'billing.searchInsertionOrders',
	),
	'billing.updateGroupAccounts': microsoftadvertisingSchemaEntry(
		'billing.updateGroupAccounts',
	),
	'billing.updateInsertionOrder': microsoftadvertisingSchemaEntry(
		'billing.updateInsertionOrder',
	),
	'brandKits.add': microsoftadvertisingSchemaEntry('brandKits.add'),
	'brandKits.createRecommendation': microsoftadvertisingSchemaEntry(
		'brandKits.createRecommendation',
	),
	'brandKits.deleteMany': microsoftadvertisingSchemaEntry(
		'brandKits.deleteMany',
	),
	'brandKits.listByAccountId': microsoftadvertisingSchemaEntry(
		'brandKits.listByAccountId',
	),
	'brandKits.listByIds': microsoftadvertisingSchemaEntry('brandKits.listByIds'),
	'brandKits.update': microsoftadvertisingSchemaEntry('brandKits.update'),
	'budgets.add': microsoftadvertisingSchemaEntry('budgets.add'),
	'budgets.deleteMany': microsoftadvertisingSchemaEntry('budgets.deleteMany'),
	'budgets.listByIds': microsoftadvertisingSchemaEntry('budgets.listByIds'),
	'budgets.update': microsoftadvertisingSchemaEntry('budgets.update'),
	'bulk.downloadCampaignsByAccountIds': microsoftadvertisingSchemaEntry(
		'bulk.downloadCampaignsByAccountIds',
	),
	'bulk.downloadCampaignsByCampaignIds': microsoftadvertisingSchemaEntry(
		'bulk.downloadCampaignsByCampaignIds',
	),
	'bulk.getDownloadStatus': microsoftadvertisingSchemaEntry(
		'bulk.getDownloadStatus',
	),
	'bulk.getUploadStatus': microsoftadvertisingSchemaEntry(
		'bulk.getUploadStatus',
	),
	'bulk.getUploadUrl': microsoftadvertisingSchemaEntry('bulk.getUploadUrl'),
	'campaignCriterions.add': microsoftadvertisingSchemaEntry(
		'campaignCriterions.add',
	),
	'campaignCriterions.deleteMany': microsoftadvertisingSchemaEntry(
		'campaignCriterions.deleteMany',
	),
	'campaignCriterions.listByIds': microsoftadvertisingSchemaEntry(
		'campaignCriterions.listByIds',
	),
	'campaignCriterions.update': microsoftadvertisingSchemaEntry(
		'campaignCriterions.update',
	),
	'campaigns.add': microsoftadvertisingSchemaEntry('campaigns.add'),
	'campaigns.deleteMany': microsoftadvertisingSchemaEntry(
		'campaigns.deleteMany',
	),
	'campaigns.listByAccountId': microsoftadvertisingSchemaEntry(
		'campaigns.listByAccountId',
	),
	'campaigns.listByIds': microsoftadvertisingSchemaEntry('campaigns.listByIds'),
	'campaigns.listIdsByBidStrategyIds': microsoftadvertisingSchemaEntry(
		'campaigns.listIdsByBidStrategyIds',
	),
	'campaigns.listIdsByBudgetIds': microsoftadvertisingSchemaEntry(
		'campaigns.listIdsByBudgetIds',
	),
	'campaigns.update': microsoftadvertisingSchemaEntry('campaigns.update'),
	'conversionGoals.add': microsoftadvertisingSchemaEntry('conversionGoals.add'),
	'conversionGoals.addNewCustomerAcquisitionGoals':
		microsoftadvertisingSchemaEntry(
			'conversionGoals.addNewCustomerAcquisitionGoals',
		),
	'conversionGoals.addToCampaigns': microsoftadvertisingSchemaEntry(
		'conversionGoals.addToCampaigns',
	),
	'conversionGoals.deleteFromCampaigns': microsoftadvertisingSchemaEntry(
		'conversionGoals.deleteFromCampaigns',
	),
	'conversionGoals.listByIds': microsoftadvertisingSchemaEntry(
		'conversionGoals.listByIds',
	),
	'conversionGoals.listByTagIds': microsoftadvertisingSchemaEntry(
		'conversionGoals.listByTagIds',
	),
	'conversionGoals.listNewCustomerAcquisitionGoals':
		microsoftadvertisingSchemaEntry(
			'conversionGoals.listNewCustomerAcquisitionGoals',
		),
	'conversionGoals.update': microsoftadvertisingSchemaEntry(
		'conversionGoals.update',
	),
	'conversionGoals.updateNewCustomerAcquisitionGoals':
		microsoftadvertisingSchemaEntry(
			'conversionGoals.updateNewCustomerAcquisitionGoals',
		),
	'conversionValueRules.add': microsoftadvertisingSchemaEntry(
		'conversionValueRules.add',
	),
	'conversionValueRules.listByAccountId': microsoftadvertisingSchemaEntry(
		'conversionValueRules.listByAccountId',
	),
	'conversionValueRules.listByIds': microsoftadvertisingSchemaEntry(
		'conversionValueRules.listByIds',
	),
	'conversionValueRules.update': microsoftadvertisingSchemaEntry(
		'conversionValueRules.update',
	),
	'conversionValueRules.updateStatus': microsoftadvertisingSchemaEntry(
		'conversionValueRules.updateStatus',
	),
	'conversions.applyOffline': microsoftadvertisingSchemaEntry(
		'conversions.applyOffline',
	),
	'conversions.applyOfflineConversionAdjustments':
		microsoftadvertisingSchemaEntry(
			'conversions.applyOfflineConversionAdjustments',
		),
	'conversions.applyOnlineConversionAdjustments':
		microsoftadvertisingSchemaEntry(
			'conversions.applyOnlineConversionAdjustments',
		),
	'conversions.listOfflineConversionReportByGoalIds':
		microsoftadvertisingSchemaEntry(
			'conversions.listOfflineConversionReportByGoalIds',
		),
	'conversions.listOfflineConversionReports': microsoftadvertisingSchemaEntry(
		'conversions.listOfflineConversionReports',
	),
	'customerManagement.addAccount': microsoftadvertisingSchemaEntry(
		'customerManagement.addAccount',
	),
	'customerManagement.addClientLinks': microsoftadvertisingSchemaEntry(
		'customerManagement.addClientLinks',
	),
	'customerManagement.deleteAccount': microsoftadvertisingSchemaEntry(
		'customerManagement.deleteAccount',
	),
	'customerManagement.deleteCustomer': microsoftadvertisingSchemaEntry(
		'customerManagement.deleteCustomer',
	),
	'customerManagement.deleteUser': microsoftadvertisingSchemaEntry(
		'customerManagement.deleteUser',
	),
	'customerManagement.dismissNotifications': microsoftadvertisingSchemaEntry(
		'customerManagement.dismissNotifications',
	),
	'customerManagement.findAccounts': microsoftadvertisingSchemaEntry(
		'customerManagement.findAccounts',
	),
	'customerManagement.findAccountsOrCustomersInfo':
		microsoftadvertisingSchemaEntry(
			'customerManagement.findAccountsOrCustomersInfo',
		),
	'customerManagement.getAccount': microsoftadvertisingSchemaEntry(
		'customerManagement.getAccount',
	),
	'customerManagement.getAccountsInfo': microsoftadvertisingSchemaEntry(
		'customerManagement.getAccountsInfo',
	),
	'customerManagement.getCustomer': microsoftadvertisingSchemaEntry(
		'customerManagement.getCustomer',
	),
	'customerManagement.getCustomersInfo': microsoftadvertisingSchemaEntry(
		'customerManagement.getCustomersInfo',
	),
	'customerManagement.getLinkedAccountsAndCustomersInfo':
		microsoftadvertisingSchemaEntry(
			'customerManagement.getLinkedAccountsAndCustomersInfo',
		),
	'customerManagement.getUser': microsoftadvertisingSchemaEntry(
		'customerManagement.getUser',
	),
	'customerManagement.getUserMfaStatus': microsoftadvertisingSchemaEntry(
		'customerManagement.getUserMfaStatus',
	),
	'customerManagement.getUsersInfo': microsoftadvertisingSchemaEntry(
		'customerManagement.getUsersInfo',
	),
	'customerManagement.listAccountPilotFeatures':
		microsoftadvertisingSchemaEntry(
			'customerManagement.listAccountPilotFeatures',
		),
	'customerManagement.listCustomerPilotFeatures':
		microsoftadvertisingSchemaEntry(
			'customerManagement.listCustomerPilotFeatures',
		),
	'customerManagement.listNotifications': microsoftadvertisingSchemaEntry(
		'customerManagement.listNotifications',
	),
	'customerManagement.searchAccounts': microsoftadvertisingSchemaEntry(
		'customerManagement.searchAccounts',
	),
	'customerManagement.searchClientLinks': microsoftadvertisingSchemaEntry(
		'customerManagement.searchClientLinks',
	),
	'customerManagement.searchCustomers': microsoftadvertisingSchemaEntry(
		'customerManagement.searchCustomers',
	),
	'customerManagement.searchUserInvitations': microsoftadvertisingSchemaEntry(
		'customerManagement.searchUserInvitations',
	),
	'customerManagement.sendUserInvitation': microsoftadvertisingSchemaEntry(
		'customerManagement.sendUserInvitation',
	),
	'customerManagement.signupCustomer': microsoftadvertisingSchemaEntry(
		'customerManagement.signupCustomer',
	),
	'customerManagement.updateAccount': microsoftadvertisingSchemaEntry(
		'customerManagement.updateAccount',
	),
	'customerManagement.updateClientLinks': microsoftadvertisingSchemaEntry(
		'customerManagement.updateClientLinks',
	),
	'customerManagement.updateCustomer': microsoftadvertisingSchemaEntry(
		'customerManagement.updateCustomer',
	),
	'customerManagement.updateUser': microsoftadvertisingSchemaEntry(
		'customerManagement.updateUser',
	),
	'customerManagement.updateUserRoles': microsoftadvertisingSchemaEntry(
		'customerManagement.updateUserRoles',
	),
	'customerManagement.validateAddress': microsoftadvertisingSchemaEntry(
		'customerManagement.validateAddress',
	),
	'dataExclusions.add': microsoftadvertisingSchemaEntry('dataExclusions.add'),
	'dataExclusions.deleteMany': microsoftadvertisingSchemaEntry(
		'dataExclusions.deleteMany',
	),
	'dataExclusions.listByAccountId': microsoftadvertisingSchemaEntry(
		'dataExclusions.listByAccountId',
	),
	'dataExclusions.listByIds': microsoftadvertisingSchemaEntry(
		'dataExclusions.listByIds',
	),
	'dataExclusions.update': microsoftadvertisingSchemaEntry(
		'dataExclusions.update',
	),
	'editorial.appealRejections': microsoftadvertisingSchemaEntry(
		'editorial.appealRejections',
	),
	'editorial.listReasonsByIds': microsoftadvertisingSchemaEntry(
		'editorial.listReasonsByIds',
	),
	'experiments.add': microsoftadvertisingSchemaEntry('experiments.add'),
	'experiments.deleteMany': microsoftadvertisingSchemaEntry(
		'experiments.deleteMany',
	),
	'experiments.listByIds': microsoftadvertisingSchemaEntry(
		'experiments.listByIds',
	),
	'experiments.update': microsoftadvertisingSchemaEntry('experiments.update'),
	'imports.addJobs': microsoftadvertisingSchemaEntry('imports.addJobs'),
	'imports.deleteManyJobs': microsoftadvertisingSchemaEntry(
		'imports.deleteManyJobs',
	),
	'imports.getEntityIdsMapping': microsoftadvertisingSchemaEntry(
		'imports.getEntityIdsMapping',
	),
	'imports.getUploadUrl': microsoftadvertisingSchemaEntry(
		'imports.getUploadUrl',
	),
	'imports.listJobsByIds': microsoftadvertisingSchemaEntry(
		'imports.listJobsByIds',
	),
	'imports.listResults': microsoftadvertisingSchemaEntry('imports.listResults'),
	'imports.updateJobs': microsoftadvertisingSchemaEntry('imports.updateJobs'),
	'keywords.add': microsoftadvertisingSchemaEntry('keywords.add'),
	'keywords.deleteMany': microsoftadvertisingSchemaEntry('keywords.deleteMany'),
	'keywords.listByAdGroupId': microsoftadvertisingSchemaEntry(
		'keywords.listByAdGroupId',
	),
	'keywords.listByAssetGroupId': microsoftadvertisingSchemaEntry(
		'keywords.listByAssetGroupId',
	),
	'keywords.listByEditorialStatus': microsoftadvertisingSchemaEntry(
		'keywords.listByEditorialStatus',
	),
	'keywords.listByIds': microsoftadvertisingSchemaEntry('keywords.listByIds'),
	'keywords.update': microsoftadvertisingSchemaEntry('keywords.update'),
	'labels.add': microsoftadvertisingSchemaEntry('labels.add'),
	'labels.deleteMany': microsoftadvertisingSchemaEntry('labels.deleteMany'),
	'labels.deleteManyAssociations': microsoftadvertisingSchemaEntry(
		'labels.deleteManyAssociations',
	),
	'labels.listAssociationsByEntityIds': microsoftadvertisingSchemaEntry(
		'labels.listAssociationsByEntityIds',
	),
	'labels.listAssociationsByLabelIds': microsoftadvertisingSchemaEntry(
		'labels.listAssociationsByLabelIds',
	),
	'labels.listByIds': microsoftadvertisingSchemaEntry('labels.listByIds'),
	'labels.setAssociations': microsoftadvertisingSchemaEntry(
		'labels.setAssociations',
	),
	'labels.update': microsoftadvertisingSchemaEntry('labels.update'),
	'media.add': microsoftadvertisingSchemaEntry('media.add'),
	'media.addHtml5': microsoftadvertisingSchemaEntry('media.addHtml5'),
	'media.addVideos': microsoftadvertisingSchemaEntry('media.addVideos'),
	'media.deleteHtml5': microsoftadvertisingSchemaEntry('media.deleteHtml5'),
	'media.deleteMany': microsoftadvertisingSchemaEntry('media.deleteMany'),
	'media.deleteManyVideos': microsoftadvertisingSchemaEntry(
		'media.deleteManyVideos',
	),
	'media.getSupportedClipchampAudio': microsoftadvertisingSchemaEntry(
		'media.getSupportedClipchampAudio',
	),
	'media.listAssociations': microsoftadvertisingSchemaEntry(
		'media.listAssociations',
	),
	'media.listClipchampTemplates': microsoftadvertisingSchemaEntry(
		'media.listClipchampTemplates',
	),
	'media.listHtml5ByIds': microsoftadvertisingSchemaEntry(
		'media.listHtml5ByIds',
	),
	'media.listMetaDataByAccountId': microsoftadvertisingSchemaEntry(
		'media.listMetaDataByAccountId',
	),
	'media.listMetaDataByIds': microsoftadvertisingSchemaEntry(
		'media.listMetaDataByIds',
	),
	'media.listSupportedFonts': microsoftadvertisingSchemaEntry(
		'media.listSupportedFonts',
	),
	'media.listVideosByIds': microsoftadvertisingSchemaEntry(
		'media.listVideosByIds',
	),
	'media.update': microsoftadvertisingSchemaEntry('media.update'),
	'media.updateVideos': microsoftadvertisingSchemaEntry('media.updateVideos'),
	'negativeKeywords.addToEntities': microsoftadvertisingSchemaEntry(
		'negativeKeywords.addToEntities',
	),
	'negativeKeywords.deleteFromEntities': microsoftadvertisingSchemaEntry(
		'negativeKeywords.deleteFromEntities',
	),
	'negativeKeywords.listByEntityIds': microsoftadvertisingSchemaEntry(
		'negativeKeywords.listByEntityIds',
	),
	'negativeSites.listByAdGroupIds': microsoftadvertisingSchemaEntry(
		'negativeSites.listByAdGroupIds',
	),
	'negativeSites.listByCampaignIds': microsoftadvertisingSchemaEntry(
		'negativeSites.listByCampaignIds',
	),
	'negativeSites.setToAdGroups': microsoftadvertisingSchemaEntry(
		'negativeSites.setToAdGroups',
	),
	'negativeSites.setToCampaigns': microsoftadvertisingSchemaEntry(
		'negativeSites.setToCampaigns',
	),
	'reports.poll': microsoftadvertisingSchemaEntry('reports.poll'),
	'reports.submit': microsoftadvertisingSchemaEntry('reports.submit'),
	'seasonalityAdjustments.add': microsoftadvertisingSchemaEntry(
		'seasonalityAdjustments.add',
	),
	'seasonalityAdjustments.deleteMany': microsoftadvertisingSchemaEntry(
		'seasonalityAdjustments.deleteMany',
	),
	'seasonalityAdjustments.listByAccountId': microsoftadvertisingSchemaEntry(
		'seasonalityAdjustments.listByAccountId',
	),
	'seasonalityAdjustments.listByIds': microsoftadvertisingSchemaEntry(
		'seasonalityAdjustments.listByIds',
	),
	'seasonalityAdjustments.update': microsoftadvertisingSchemaEntry(
		'seasonalityAdjustments.update',
	),
	'sharedEntities.add': microsoftadvertisingSchemaEntry('sharedEntities.add'),
	'sharedEntities.addListItems': microsoftadvertisingSchemaEntry(
		'sharedEntities.addListItems',
	),
	'sharedEntities.deleteListItems': microsoftadvertisingSchemaEntry(
		'sharedEntities.deleteListItems',
	),
	'sharedEntities.deleteMany': microsoftadvertisingSchemaEntry(
		'sharedEntities.deleteMany',
	),
	'sharedEntities.deleteManyAssociations': microsoftadvertisingSchemaEntry(
		'sharedEntities.deleteManyAssociations',
	),
	'sharedEntities.list': microsoftadvertisingSchemaEntry('sharedEntities.list'),
	'sharedEntities.listAssociationsByEntityIds': microsoftadvertisingSchemaEntry(
		'sharedEntities.listAssociationsByEntityIds',
	),
	'sharedEntities.listAssociationsBySharedEntityIds':
		microsoftadvertisingSchemaEntry(
			'sharedEntities.listAssociationsBySharedEntityIds',
		),
	'sharedEntities.listByAccountId': microsoftadvertisingSchemaEntry(
		'sharedEntities.listByAccountId',
	),
	'sharedEntities.listListItems': microsoftadvertisingSchemaEntry(
		'sharedEntities.listListItems',
	),
	'sharedEntities.setAssociations': microsoftadvertisingSchemaEntry(
		'sharedEntities.setAssociations',
	),
	'sharedEntities.update': microsoftadvertisingSchemaEntry(
		'sharedEntities.update',
	),
	'uetTags.add': microsoftadvertisingSchemaEntry('uetTags.add'),
	'uetTags.getAuthKey': microsoftadvertisingSchemaEntry('uetTags.getAuthKey'),
	'uetTags.listByIds': microsoftadvertisingSchemaEntry('uetTags.listByIds'),
	'uetTags.update': microsoftadvertisingSchemaEntry('uetTags.update'),
} satisfies RequiredPluginEndpointSchemas<
	typeof microsoftadvertisingEndpointsNested
>;

export const microsoftadvertisingEndpointMeta = {
	'account.getAnnotationOptOut': {
		riskLevel: 'read',
		description: 'Returns the current annotation opt-out configuration.',
	},
	'account.getGeoLocationsFileUrl': {
		riskLevel: 'read',
		description:
			'Gets a temporary URL that you can use to download a file that contains identifiers for the geographical locations that you can target or exclude. For details about the file contents, see Geographical Location Codes.',
	},
	'account.getHealthCheck': {
		riskLevel: 'read',
		description: 'Retrieves health check entities and types.',
	},
	'account.getProfileDataFileUrl': {
		riskLevel: 'read',
		description:
			'Gets a temporary URL that you can use to download industry or job function profile data. The downloaded CSV file includes profile identifiers that you can use with ProfileCriterion.',
	},
	'account.listBmcStores': {
		riskLevel: 'read',
		description:
			'Gets the Microsoft Merchant Center stores for the specified customer.',
	},
	'account.listBscCountries': {
		riskLevel: 'read',
		description:
			'Gets the list of supported sales country codes for Microsoft Shopping Campaigns.',
	},
	'account.listDiagnostics': {
		riskLevel: 'read',
		description: 'Defines the get diagnostics service operation.',
	},
	'account.listMigrationStatuses': {
		riskLevel: 'read',
		description:
			'Gets the migration status info for the specified accounts. Currently there are no applicable migrations in progress and this operation is reserved for future use.',
	},
	'account.listProperties': {
		riskLevel: 'read',
		description: 'Gets account level properties by name.',
	},
	'account.setProperties': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Sets account-level properties (`AccountProperties`, each a `Name` and `Value`), such as the tracking template (`TrackingUrlTemplate`, the default for every URL in the account unless a campaign, ad group or ad sets its own), `FinalUrlSuffix`, `MSCLKIDAutoTaggingEnabled` and `AutoApplyRecommendations`. Changes reach the account's live ads.",
	},
	'account.updateAnnotationOptOut': {
		riskLevel: 'write',
		description: 'Updates the annotation opt-out settings for an account.',
	},
	'adExtensions.add': {
		riskLevel: 'write',
		description:
			"Adds one or more ad extensions to an account's ad extension library.",
	},
	'adExtensions.deleteMany': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Deletes one or more ad extensions from the account's ad extension library.",
	},
	'adExtensions.deleteManyAssociations': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Removes the specified association from the respective campaigns or ad groups.',
	},
	'adExtensions.listAssociations': {
		riskLevel: 'read',
		description:
			'Gets the respective ad extension associations by the specified campaign and ad group identifiers. The maximum number of *EntityIds* per request is 100.',
	},
	'adExtensions.listByIds': {
		riskLevel: 'read',
		description:
			"Gets the specified ad extensions from the account's ad extension library.",
	},
	'adExtensions.listEditorialReasons': {
		riskLevel: 'read',
		description: 'Gets reasons for ad extension editorial issues.',
	},
	'adExtensions.listIdsByAccountId': {
		riskLevel: 'read',
		description:
			"Gets the ad extensions from the account's ad extension library.",
	},
	'adExtensions.setAssociations': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Associates the specified ad extensions with the respective campaigns or ad groups.',
	},
	'adExtensions.update': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Updates ad extensions (`AdExtensions`, each with its `Id`) in the account's ad extension library. An extension already associated with campaigns or ad groups changes on their live ads.",
	},
	'adGroupCriterions.add': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Adds one or more ad group criterions.',
	},
	'adGroupCriterions.applyHotelGroupActions': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Applies an add, update, or delete action to each of the specified BiddableAdGroupCriterion or NegativeAdGroupCriterion, which each contain a HotelGroup. Please note the following validation rules.',
	},
	'adGroupCriterions.applyProductPartitionActions': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Applies an add, update, or delete action to each of the specified BiddableAdGroupCriterion or NegativeAdGroupCriterion, which each contain a ProductPartition. Please note the following validation rules.',
	},
	'adGroupCriterions.deleteMany': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes up to 1,000 criterions (`AdGroupCriterionIds`) of one type (`CriterionType`, for example `Webpage` or `Targets`) from the ad group `AdGroupId`. Items that fail come back in `PartialErrors`.',
	},
	'adGroupCriterions.listByIds': {
		riskLevel: 'read',
		description: 'Gets ad group criterions by identifiers and types.',
	},
	'adGroupCriterions.update': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Updates one or more ad group criterions.',
	},
	'adGroups.add': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Adds new ad groups to a specified campaign.',
	},
	'adGroups.deleteMany': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Deletes one or more ad groups from the specified campaign.',
	},
	'adGroups.listByCampaignId': {
		riskLevel: 'read',
		description: 'Gets the ad groups within the specified campaign.',
	},
	'adGroups.listByIds': {
		riskLevel: 'read',
		description: 'Gets the specified ad groups within the specified campaign.',
	},
	'adGroups.update': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Updates the specified ad groups in a campaign.',
	},
	'adInsight.applyRecommendations': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Applies up to 100 recommendations (`Entities`, each naming the recommendation to apply) to the account in the `CustomerAccountId` header, changing the campaigns they refer to. Items that fail come back in `PartialErrors`.',
	},
	'adInsight.dismissRecommendations': {
		riskLevel: 'write',
		description:
			'Dismisses up to 100 recommendations (`Entities`) so they are no longer suggested for the account. Items that fail come back in `PartialErrors`.',
	},
	'adInsight.getAuctionInsightData': {
		riskLevel: 'read',
		description:
			'Gets auction insight data for an account, campaigns, ad groups, or keywords. By showing you where you are succeeding and where you might be missing opportunities for improved performance, the auction insight data can help you make strategic optimization decisions. If this is a new campaign or if you have too few impressions, the auction insight data will not be generated. The data retention period is 180 days.',
	},
	'adInsight.getAudienceBreakdown': {
		riskLevel: 'read',
		description:
			'Estimates how an audience splits across demographics, devices, locations and interests (`BreakdownReturnCategory`) for a targeting selection (age, gender, location, audience, LinkedIn company, industry and job function, placement, topic). Returns the `Breakdowns`, the estimated audience size and impressions, and a suggested bid.',
	},
	'adInsight.getAudienceFullEstimation': {
		riskLevel: 'read',
		description:
			'Estimates the monthly reach, impressions, clicks, CTR, CPC and spend of an audience campaign for a targeting selection, a bid strategy (`CampaignBiddingStrategy`), `Bid`, `DailyBudget` or `TotalBudget` and a date range, with a suggested bid and budget and the events lost to bid or budget.',
	},
	'adInsight.getAutoApplyOptInStatus': {
		riskLevel: 'read',
		description:
			'Get the auto-apply recommendations opt-in status for a single account.',
	},
	'adInsight.getHistoricalKeywordPerformance': {
		riskLevel: 'read',
		description:
			'Gets the historical performance of the normalized search term. The results are aggregated by device type.',
	},
	'adInsight.getHistoricalSearchCount': {
		riskLevel: 'read',
		description:
			'Gets the number of times the normalized term was used in a search during the specified time period. The results are aggregated by device type.',
	},
	'adInsight.getPerformanceInsightsDetailDataByAccountId': {
		riskLevel: 'read',
		description:
			'Reads the performance insights for the account in the `CustomerAccountId` header at account or campaign level (`EntityType`) between `StartDate` and `EndDate` (at most one month): what changed in performance and the likely causes.',
	},
	'adInsight.listBidLandscapeByAdGroupIds': {
		riskLevel: 'read',
		description:
			'Given a list of existing ad groups, this operation returns for each a list of suggested bids and estimated performance statistics. You can use the landscape view of multiple bid points with estimated traffic for the same ad group to help make decisions about how to adjust your ad group level default bid to optimize for clicks, impressions, and cost. For example you might use the resulting data to visualize a clicks to cost curve or a bid to impressions curve.',
	},
	'adInsight.listBidLandscapeByCampaignIds': {
		riskLevel: 'read',
		description:
			'Given a list of existing campaigns, this operation returns for each a list of suggested bids and estimated performance statistics. You can use the landscape view of multiple bid points with estimated traffic for the same campaign to help make decisions about how to adjust your campaign level default bid to optimize for clicks, impressions, and cost. For example you might use the resulting data to visualize a clicks to cost curve or a bid to impressions curve.',
	},
	'adInsight.listBidLandscapeByKeywordIds': {
		riskLevel: 'read',
		description:
			'Given a list of existing keywords, this operation returns for each a list of suggested bids and estimated performance statistics from 1 to 7 days. This operation is not based on target position, rather it returns multiple bid options that yield different estimated clicks, impressions, and cost.',
	},
	'adInsight.listBidOpportunities': {
		riskLevel: 'read',
		description:
			'Gets the keyword bid opportunities of the specified ad group. The estimates are based on the last 7 days of performance data, and not a prediction or guarantee of future performance.',
	},
	'adInsight.listBudgetOpportunities': {
		riskLevel: 'read',
		description:
			'Gets the campaign budget opportunities of the specified campaign.',
	},
	'adInsight.listDomainCategories': {
		riskLevel: 'read',
		description:
			'Gets the list of categories available for the website domain and language.',
	},
	'adInsight.listEstimatedBidByKeywordIds': {
		riskLevel: 'read',
		description:
			'Gets the estimated bid value of one or more keywords - specified by keyword identifier - that could have resulted in an ad appearing in the targeted position in the search results in the last 7 days. In addition, the operation provides estimates of clicks, average cost per click (CPC), and impressions that the keywords could have generated with the estimated bid.',
	},
	'adInsight.listEstimatedBidByKeywords': {
		riskLevel: 'read',
		description:
			'Gets the estimated bid value of one or more keywords that could result in an ad appearing in the targeted position in the search results. The estimates are not a prediction or guarantee of future performance.',
	},
	'adInsight.listEstimatedPositionByKeywordIds': {
		riskLevel: 'read',
		description:
			'Gets the estimated position in the search results if the specified bid value had been used for the keywords in the last 7 days. In addition, the operation provides estimates of clicks, average cost per click (CPC), and impressions that the keywords could have generated with the estimated bid. The estimates are based on the last 7 days of performance data, and not a prediction or guarantee of future performance.',
	},
	'adInsight.listEstimatedPositionByKeywords': {
		riskLevel: 'read',
		description:
			'Gets the estimated position in the search results if the specified bid value would be used for the specified keywords. In addition, the operation provides estimates of clicks, average cost per click (CPC), and impressions that the keywords could be generated with the estimated bid. The estimates are not a prediction or guarantee of future performance.',
	},
	'adInsight.listKeywordCategories': {
		riskLevel: 'read',
		description:
			'Gets the keyword categories to which the specified keywords belong.',
	},
	'adInsight.listKeywordDemographics': {
		riskLevel: 'read',
		description:
			'Gets the age and gender of users who have searched for the specified keywords.',
	},
	'adInsight.listKeywordIdeaCategories': {
		riskLevel: 'read',
		description:
			'Gets the list of keyword idea categories. You can use the *CategoryId* element of a KeywordCategory as a part of the CategorySearchParameter when calling the GetKeywordIdeas operation.',
	},
	'adInsight.listKeywordIdeas': {
		riskLevel: 'read',
		description:
			'Gets the list of keyword ideas. Suggests new ad groups and keywords based on your existing keywords, website, and product category. You can also request historical statistics for keywords e.g., monthly searches, competition, average CPC, and ad impression share. You can use the returned suggested keyword bids as input to the GetKeywordTrafficEstimates operation.',
	},
	'adInsight.listKeywordLocations': {
		riskLevel: 'read',
		description:
			'Gets the geographical locations of users who have searched for the specified keywords.',
	},
	'adInsight.listKeywordOpportunities': {
		riskLevel: 'read',
		description:
			'Gets a list of keyword suggestions that are relevant to the specified ad group. The keyword suggestion also includes a suggested bid value.',
	},
	'adInsight.listKeywordTrafficEstimates': {
		riskLevel: 'read',
		description:
			'Provides traffic estimates for keywords e.g., average CPC, average position, clicks, CTR, impressions, and total cost. As input you provide the bid, language, location, and network, with optional campaign budget and negative keyword filters.',
	},
	'adInsight.listRecommendations': {
		riskLevel: 'read',
		description:
			'Lists the opportunities of one `RecommendationType` (for example `ResponsiveSearchAdsOpportunity`) for a campaign (`CampaignId`) or one of its ad groups (`AdGroupId`); with neither, for the whole account. Returns up to 2,000 `Recommendations`.',
	},
	'adInsight.listTextAssetSuggestionsByFinalUrls': {
		riskLevel: 'read',
		description:
			'Suggests headline and description text assets for up to 5 landing pages (`FinalUrls`). Returns `TextAssetSuggestions` per URL; URLs that fail come back in `PartialErrors`.',
	},
	'adInsight.retrieveRecommendations': {
		riskLevel: 'read',
		description:
			"Retrieves the account's available recommendations of the given `RecommendationTypes` (ADD_BROAD_MATCH_KEYWORD, CAMPAIGN_BUDGET, KEYWORD, REMOVE_CONFLICTING_NEGATIVE_KEYWORD, RESPONSIVE_SEARCH_AD, RESPONSIVE_SEARCH_AD_ASSET), up to `MaxCount` (all when unset).",
	},
	'adInsight.setAutoApplyOptInStatus': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Set the auto-apply recommendations opt-in status for a single account.',
	},
	'adInsight.suggestKeywordsForUrl': {
		riskLevel: 'read',
		description:
			'Suggests the possible keywords for the content located at the specified URL.',
	},
	'adInsight.suggestKeywordsFromExistingKeywords': {
		riskLevel: 'read',
		description:
			'Suggests keywords that could perform better than the specified keywords.',
	},
	'adInsight.tagRecommendations': {
		riskLevel: 'write',
		description:
			"Notifies Microsoft Advertising that the specific recommendation to create responsive search ads should be tagged as *applied* or *dismissed*. The dismissed recommendations won't be surfaced to users when calling *GetRecommendations* in the next 30 days.",
	},
	'adRecommendations.createResponsive': {
		riskLevel: 'read',
		description:
			'Generates a responsive ad (audience or multimedia ad) from up to a few landing pages (`FinalUrls`), an optional `Prompt`, `TextTone`, `BrandKitId` and `AdSubType`: recommended text assets, `ImageSuggestions` and `VideoSuggestions`, or a `JobInfo` to poll for a video. Nothing is added to the account.',
	},
	'adRecommendations.createResponsiveSearch': {
		riskLevel: 'read',
		description:
			"Generates a responsive search ad's headlines and descriptions from landing pages (`FinalUrls`), an optional `Prompt` describing the product and a `TextTone`. Returns the suggested `ResponsiveSearchAd`; nothing is added to the account.",
	},
	'adRecommendations.getResponsiveJob': {
		riskLevel: 'read',
		description:
			'Reads a responsive ad recommendation job (`JobId`, from `adRecommendations.createResponsive` with a video type): its status in `JobInfo` and, when done, the recommended `ResponsiveAd`, `ImageSuggestions` and `VideoSuggestions`.',
	},
	'adRecommendations.refineResponsive': {
		riskLevel: 'read',
		description:
			"Refines a recommended responsive ad's text and images: applies `TextRefineOperations` and `ImageRefineOperations` to the given `ResponsiveAd` and `ImageSuggestions` and returns the `TextRefineResults` and `MediaRefineResults`. Nothing is saved to the account.",
	},
	'adRecommendations.refineResponsiveSearch': {
		riskLevel: 'read',
		description:
			'Refines a recommended responsive search ad: applies `TextRefineOperations` (for example shorten or rephrase) to the text assets of `ResponsiveSearchAd` and returns the `TextRefineResults`. Nothing is saved to the account.',
	},
	'ads.add': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Adds one or more ads to an ad group.',
	},
	'ads.deleteMany': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Deletes one or more ads from the specified ad group.',
	},
	'ads.listByAdGroupId': {
		riskLevel: 'read',
		description:
			'Lists the ads in the ad group `AdGroupId`, optionally only some `AdTypes` (for example `ResponsiveSearch`), with `ReturnAdditionalFields` for newer properties. Returns an empty `Ads` list when the ad group has none.',
	},
	'ads.listByEditorialStatus': {
		riskLevel: 'read',
		description:
			'Retrieves the ads that belong to the specified ad group and have the specified editorial review status.',
	},
	'ads.listByIds': {
		riskLevel: 'read',
		description: 'Retrieves the specified ads from the specified ad group.',
	},
	'ads.update': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Updates the specified ads within an ad group.',
	},
	'assetGroups.add': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Adds array of asset groups to a specified campaign.',
	},
	'assetGroups.applyListingGroupActions': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Applies an action to an asset group listing group. Please note the following validation rules:.',
	},
	'assetGroups.createRecommendation': {
		riskLevel: 'read',
		description:
			'Generates an asset group for a Performance Max campaign from landing pages (`FinalUrls`), an optional `Prompt` and `TextTone`: recommended text assets and `ImageSuggestions`. Nothing is added to the account.',
	},
	'assetGroups.deleteMany': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Deletes one or more AssetGroups.',
	},
	'assetGroups.listByCampaignId': {
		riskLevel: 'read',
		description: 'Retrieves the specified AssetGroups.',
	},
	'assetGroups.listByIds': {
		riskLevel: 'read',
		description: 'Retrieves specified AssetGroups.',
	},
	'assetGroups.listEditorialReasons': {
		riskLevel: 'read',
		description: 'Gets reasons for asset group editorial issues.',
	},
	'assetGroups.listListingGroupsByIds': {
		riskLevel: 'read',
		description: 'Retrieves the specified AssetGroupListingGroups.',
	},
	'assetGroups.refineRecommendation': {
		riskLevel: 'read',
		description:
			'Refines a recommended asset group: applies `TextRefineOperations` and `ImageRefineOperations` to its text assets and image suggestions and returns the `TextRefineResults` and `MediaRefineResults`. Nothing is saved to the account.',
	},
	'assetGroups.update': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Updates up to 100 asset groups (`AssetGroups`, each with its `Id`) of the Performance Max campaign `CampaignId`; only the properties you set change. Items that fail come back in `PartialErrors`.',
	},
	'audienceGroups.add': {
		riskLevel: 'write',
		description: 'Adds array of audience groups to the account.',
	},
	'audienceGroups.deleteMany': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Deletes one or more AudienceGroups.',
	},
	'audienceGroups.deleteManyAssetGroupAssociations': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Deletes one or more AudienceGroupAssetGroupAssociations.',
	},
	'audienceGroups.listAssetGroupAssociationsByAssetGroupIds': {
		riskLevel: 'read',
		description:
			'Retrieves the specified AudienceGroupAssetGroupAssociations by asset group IDs.',
	},
	'audienceGroups.listAssetGroupAssociationsByAudienceGroupIds': {
		riskLevel: 'read',
		description:
			'Retrieves the specified AudienceGroupAssetGroupAssociations by audience group IDs.',
	},
	'audienceGroups.listByIds': {
		riskLevel: 'read',
		description: 'Retrieves specified AudienceGroups.',
	},
	'audienceGroups.setAssetGroupAssociations': {
		riskLevel: 'write',
		description:
			'Associates audience groups with asset groups, up to 100 pairs per call (`AudienceGroupAssetGroupAssociations`). An asset group takes one audience group, so a new association replaces the existing one. Items that fail come back in `PartialErrors`.',
	},
	'audienceGroups.update': {
		riskLevel: 'write',
		description:
			'Updates up to 100 audience groups (`AudienceGroups`, each with its `Id`): name, description and audience dimensions. Items that fail come back in `PartialErrors`.',
	},
	'audiences.add': {
		riskLevel: 'write',
		description: 'Adds one or more audiences.',
	},
	'audiences.addLinkedInSegments': {
		riskLevel: 'write',
		description: 'Adds array of LinkedIn segments to a specified campaign.',
	},
	'audiences.applyCustomerListItems': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Defines the ApplyCustomerListItems service operation.',
	},
	'audiences.applyCustomerListUserData': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Defines the ApplyCustomerListUserData service operation.',
	},
	'audiences.deleteMany': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Deletes up to 100 audiences (`AudienceIds`): remarketing lists, custom, combined and customer lists. In-market audiences can't be deleted. Items that fail come back in `PartialErrors`.",
	},
	'audiences.deleteManyLinkedInSegments': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes array of LinkedIn segments from a specified campaign.',
	},
	'audiences.listByIds': {
		riskLevel: 'read',
		description:
			'Retrieves the specified audiences from the specified account.',
	},
	'audiences.listCompanyListDetails': {
		riskLevel: 'read',
		description:
			'Reads the companies in a company list audience (`CompanyListId`): the company names it targets.',
	},
	'audiences.listLinkedInSegments': {
		riskLevel: 'read',
		description:
			'Retrieves LinkedIn segments associated with the account. Use this operation to get the properties and configuration of existing LinkedIn segments.',
	},
	'audiences.searchCompanies': {
		riskLevel: 'read',
		description:
			'Search for profile data by company name. Each returned Company includes a profile identifier that you can use with ProfileCriterion.',
	},
	'audiences.update': {
		riskLevel: 'write',
		description:
			'Updates up to 100 audiences (`Audiences`, each with its `Id` and `Type`): remarketing lists and custom audiences only, not in-market or AI prompt audiences. Items that fail come back in `PartialErrors`.',
	},
	'audiences.updateLinkedInSegments': {
		riskLevel: 'write',
		description: 'Updates the specified LinkedIn segments.',
	},
	'bidStrategies.add': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Adds bid strategies to an account's portfolio bid strategy library. A portfolio bid strategy is an automated bidding feature that manages bidding across multiple campaigns that are all working toward the same goal. To include a campaign in the portfolio bid strategy, set the campaign's BidStrategyId to the bid strategy Id.",
	},
	'bidStrategies.deleteMany': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Deletes bid strategies from an account's portfolio bid strategy library.",
	},
	'bidStrategies.listByIds': {
		riskLevel: 'read',
		description:
			"Gets bid strategies in an account's portfolio bid strategy library. A portfolio bid strategy is an automated bidding feature that manages bidding across multiple campaigns that are all working toward the same goal. To include a campaign in the portfolio bid strategy, set the campaign's BidStrategyId to the bid strategy Id.",
	},
	'bidStrategies.update': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Updates bid strategies in an account's portfolio bid strategy library.",
	},
	'billing.addInsertionOrder': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Adds an insertion order to the specified account.',
	},
	'billing.checkFeatureAdoptionCouponEligibility': {
		riskLevel: 'read',
		description:
			'Checks which of the given ad accounts (`AccountIds`) are eligible for the feature adoption coupon of a feature (`FeatureId`). Returns the `EligibleAccountIds`.',
	},
	'billing.claimFeatureAdoptionCoupons': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Claims feature adoption coupons, one coupon code per account (`AccountCouponPairs`), adding the coupon's credit to each account. Returns the claim date per account and the pairs that failed.",
	},
	'billing.dispatchCoupons': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Dispatch coupons of the specified coupon class name owned by the specified customer. Coupons that are already redeemed or dispatched coupons won't be dispatched.",
	},
	'billing.distributeCoupons': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Distribute coupons of the specified coupon class name to the specified accounts.',
	},
	'billing.getAccountMonthlySpend': {
		riskLevel: 'read',
		description: 'Gets the amount spent by the account in the specified month.',
	},
	'billing.getCouponInfo': {
		riskLevel: 'read',
		description:
			'Gets information about coupons associated with a customer ID.',
	},
	'billing.getDocumentsInfo': {
		riskLevel: 'read',
		description:
			'Gets a list of objects that contains billing document identification information, for example the billing document identifier, amount, and account identifier.',
	},
	'billing.listDocuments': {
		riskLevel: 'read',
		description:
			'Downloads up to 25 billing documents (invoices), each named by `CustomerId` and `DocumentId` in `BillingDocumentsInfo` (from `billing.getDocumentsInfo`), in the format `Type` (for example `Pdf` or `Xml`). Returns the document data, base64-encoded.',
	},
	'billing.listGroups': {
		riskLevel: 'read',
		description:
			'Lists the billing groups of the customer `CustomerId`: the groups that consolidate several ad accounts on one invoice, with their ids and names.',
	},
	'billing.listUngroupedAccounts': {
		riskLevel: 'read',
		description:
			'Lists the ad accounts of the customer `CustomerId` that are not in a billing group.',
	},
	'billing.redeemCoupon': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Redeems a coupon to the specified account.',
	},
	'billing.searchCoupons': {
		riskLevel: 'read',
		description:
			'Searches for coupons that match a specified criteria from within the set of coupons where the supplied *customerID* is identified as the *ownerCustomer*. The *ownerCustomer* designation is assigned to coupons at the time of minting.',
	},
	'billing.searchInsertionOrders': {
		riskLevel: 'read',
		description:
			'Searches for insertion orders that match a specified criteria.',
	},
	'billing.updateGroupAccounts': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Adds ad accounts (`AccountsToAdd`) to the billing group `BillingGroupId` of customer `CustomerId`, so they are invoiced together. Accounts that could not be added come back in `PartialErrors`.',
	},
	'billing.updateInsertionOrder': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Updates an insertion order within the specified account.',
	},
	'brandKits.add': {
		riskLevel: 'write',
		description: 'Create new brand kit.',
	},
	'brandKits.createRecommendation': {
		riskLevel: 'read',
		description:
			'Generates a brand kit (brand name, colors, fonts, logos) for the account `AccountId` from a website (`FinalUrl`). Returns the suggested `BrandKit`; nothing is saved.',
	},
	'brandKits.deleteMany': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Deletes BrandKits from the account.',
	},
	'brandKits.listByAccountId': {
		riskLevel: 'read',
		description:
			'Retrieves all of the BrandKits associated with the specified account.',
	},
	'brandKits.listByIds': {
		riskLevel: 'read',
		description:
			'Retrieves the specified BrandKits from the specified account.',
	},
	'brandKits.update': {
		riskLevel: 'write',
		description: 'Updates the specified BrandKits in the account.',
	},
	'budgets.add': {
		riskLevel: 'destructive',
		irreversible: true,
		description: "Adds new budgets to the account's shared budget library.",
	},
	'budgets.deleteMany': {
		riskLevel: 'destructive',
		irreversible: true,
		description: "Deletes budgets from the account's shared budget library.",
	},
	'budgets.listByIds': {
		riskLevel: 'read',
		description:
			"Gets the specified budgets from the account's shared budget library.",
	},
	'budgets.update': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Updates the specified budgets in the account's shared budget library.",
	},
	'bulk.downloadCampaignsByAccountIds': {
		riskLevel: 'read',
		description:
			"Downloads settings and performance data for all of the account's campaigns. You can request all campaign data or only the data that has changed since the last time you downloaded the account. You must use the same user credentials for the download request operation (either DownloadCampaignsByAccountIds or DownloadCampaignsByCampaignIds) and the GetBulkDownloadStatus polling operation.",
	},
	'bulk.downloadCampaignsByCampaignIds': {
		riskLevel: 'read',
		description:
			'Downloads settings and performance data for the specified campaigns. You can request all campaign data or only the data that has changed since the last time you downloaded the campaign. You must use the same user credentials for the download request operation (either DownloadCampaignsByAccountIds or DownloadCampaignsByCampaignIds) and the GetBulkDownloadStatus polling operation.',
	},
	'bulk.getDownloadStatus': {
		riskLevel: 'read',
		description:
			'Reads the status of a bulk download (`RequestId`, the `DownloadRequestId` from a download call; valid for two days): `RequestStatus` (InProgress, Completed or Failed), `PercentComplete`, and when done a `ResultFileUrl` to fetch within five minutes.',
	},
	'bulk.getUploadStatus': {
		riskLevel: 'read',
		description:
			'Gets the status and completion progress of a bulk upload request.',
	},
	'bulk.getUploadUrl': {
		riskLevel: 'write',
		description:
			'Submits a request for a URL where a bulk upload file may be posted.',
	},
	'campaignCriterions.add': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Adds one or more campaign criterions that help determine whether ads in each campaign get served.',
	},
	'campaignCriterions.deleteMany': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Deletes one or more campaign criterions.',
	},
	'campaignCriterions.listByIds': {
		riskLevel: 'read',
		description:
			'Reads criterions of one type (`CriterionType`, for example `Webpage`, `Location` or `Age`) of the campaign `CampaignId`: up to 100 by id (`CampaignCriterionIds`), or all of that type when the ids are left out.',
	},
	'campaignCriterions.update': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Updates one or more campaign criterions.',
	},
	'campaigns.add': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Adds one or more campaigns to the specified account.',
	},
	'campaigns.deleteMany': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Deletes one or more campaigns in a specified account.',
	},
	'campaigns.listByAccountId': {
		riskLevel: 'read',
		description:
			'Lists the campaigns in the account `AccountId`, of one or more `CampaignType` values (`Search` by default; also `Shopping`, `Audience`, `DynamicSearchAds`, `PerformanceMax`), with `ReturnAdditionalFields` for newer properties.',
	},
	'campaigns.listByIds': {
		riskLevel: 'read',
		description: 'Gets the specified campaigns within an account.',
	},
	'campaigns.listIdsByBidStrategyIds': {
		riskLevel: 'read',
		description:
			'Gets the campaign identifiers that are associated with the specified portfolio bid strategies.',
	},
	'campaigns.listIdsByBudgetIds': {
		riskLevel: 'read',
		description:
			'Gets the campaign identifiers that share each specified budget.',
	},
	'campaigns.update': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Updates specified campaigns in a specified account.',
	},
	'conversionGoals.add': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Adds conversion goals (`ConversionGoals`) to the account's shared conversion goal library. Unless `ExcludeFromBidding` is true, a goal's conversions count in automated bidding calculations.",
	},
	'conversionGoals.addNewCustomerAcquisitionGoals': {
		riskLevel: 'write',
		description:
			"Adds new customer acquisition goals to the account's shared conversion goal library.",
	},
	'conversionGoals.addToCampaigns': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Adds new campaign conversion goals to the account's shared campaign conversion goal library.",
	},
	'conversionGoals.deleteFromCampaigns': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Removes conversion goals from campaigns: each `CampaignConversionGoal` names a `CampaignId` and a `GoalId`, and the campaign stops optimizing for that goal. Items that fail come back in `PartialErrors`.',
	},
	'conversionGoals.listByIds': {
		riskLevel: 'read',
		description:
			'Reads conversion goals of the given `ConversionGoalTypes` (for example `Url,Event`, comma-separated): up to 100 by id (`ConversionGoalIds`), or all goals of those types in the account when the ids are left out.',
	},
	'conversionGoals.listByTagIds': {
		riskLevel: 'read',
		description: 'Gets the conversion goals that use the specified UET tags.',
	},
	'conversionGoals.listNewCustomerAcquisitionGoals': {
		riskLevel: 'read',
		description:
			'Lists the new customer acquisition goals of the account `AccountId`: the audiences that define existing customers and the extra conversion value for a new one.',
	},
	'conversionGoals.update': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Updates conversion goals (`ConversionGoals`, each with its `Id`) in the account's shared library: name, status, revenue, windows, and `ExcludeFromBidding`, which decides whether the goal's conversions count in automated bidding.",
	},
	'conversionGoals.updateNewCustomerAcquisitionGoals': {
		riskLevel: 'write',
		description:
			'Updates new customer acquisition goals (`NewCustomerAcquisitionGoals`, each with its `Id`): the target audiences and the additional conversion value. Items that fail come back in `PartialErrors`.',
	},
	'conversionValueRules.add': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Creates conversion value rules (`ConversionValueRules`) that raise or lower a conversion's value by location, device or audience. `Lcid` sets the locale (1033, English US, by default). Returns the new `ConversionValueRuleIds`.",
	},
	'conversionValueRules.listByAccountId': {
		riskLevel: 'read',
		description:
			'Lists the conversion value rules of the account `AccountId`, with names in the locale `Lcid` (1033, English US, by default).',
	},
	'conversionValueRules.listByIds': {
		riskLevel: 'read',
		description:
			'Reads conversion value rules by id (`RuleIds`), with names in the locale `Lcid` (1033, English US, by default). Ids that fail come back in `PartialErrors`.',
	},
	'conversionValueRules.update': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Updates conversion value rules (`ConversionValueRules`, each with its `Id`): conditions, value adjustment and name. Items that fail come back in `PartialErrors`.',
	},
	'conversionValueRules.updateStatus': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Sets the status (`Status`: `Active`, `Paused` or `Deleted`) of the conversion value rules `RuleIds`. Items that fail come back in `PartialErrors`.',
	},
	'conversions.applyOffline': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Applies offline conversions for the account with Microsoft Click Id among other offline conversion data. Let's say a customer sees your ad, clicks on it, but ends up calling you, leading to a sale that was taken offline. How can you track when your search ad leads to a conversion offline and outside of your website? You can import offline conversions, to better measure what happens after your ad was clicked.",
	},
	'conversions.applyOfflineConversionAdjustments': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Applies offline conversion adjustments. This operation can be used to adjust the conversion time and value for offline conversions previously applied via the ApplyOfflineConversions operation.',
	},
	'conversions.applyOnlineConversionAdjustments': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Applies online conversion adjustments. This operation can be used to adjust the conversion time and value for online conversions.',
	},
	'conversions.listOfflineConversionReportByGoalIds': {
		riskLevel: 'read',
		description:
			'Retrieves offline conversion statistics and diagnostics for your accounts. Includes high-level summaries and detailed daily breakdowns to help you understand and troubleshoot unattributed offline conversions.',
	},
	'conversions.listOfflineConversionReports': {
		riskLevel: 'read',
		description:
			'Gets the offline conversion reports in the requested date range.',
	},
	'customerManagement.addAccount': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Creates a new account within an existing customer. A user with Super Admin credentials can add accounts under their own customer.',
	},
	'customerManagement.addClientLinks': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Initiates the client link process to manage the accounts of another customer. Sends a link request from one customer to another customer or account. There is no set limit to the amount of client accounts that can be linked to an agency. The client account must have a valid payment instrument set up for post-pay billing. Prepaid accounts are not supported for management by agencies.',
	},
	'customerManagement.deleteAccount': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Deletes an account. Because the delete operation requires the time stamp of the most recent account write operation, you must first call the GetAccount operation. The GetAccount operation returns the account's data, which includes the time stamp. The delete call will fail if you use an old time stamp e.g., the account data is updated by your application or another application after you obtained the time stamp.",
	},
	'customerManagement.deleteCustomer': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Deletes the customer (manager account) `CustomerId` and its accounts. Needs the customer's current `TimeStamp` from `customerManagement.getCustomer`; the call fails if the customer changed since.",
	},
	'customerManagement.deleteUser': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Deletes a user. Because the delete operation requires the time stamp of the most recent user write operation, you must first call the GetUser operation. The GetUser operation returns the user's data, which includes the time stamp. The delete call will fail if you use an old time stamp e.g., the user data is updated by your application or another application after you obtained the time stamp. You cannot delete a user who is the primary user of any accounts.",
	},
	'customerManagement.dismissNotifications': {
		riskLevel: 'write',
		description:
			'Dismisses notifications for the user `UserId`: each pair in `NotificationTypePairs` names a notification entity and its type.',
	},
	'customerManagement.findAccounts': {
		riskLevel: 'read',
		description:
			'Gets a list of accounts owned by the specified customer that match the specified filter criteria.',
	},
	'customerManagement.findAccountsOrCustomersInfo': {
		riskLevel: 'read',
		description:
			'Gets a list of the accounts and customers that match the specified filter criteria.',
	},
	'customerManagement.getAccount': {
		riskLevel: 'read',
		description:
			'Reads one ad account (`AccountId`): name, number, currency, time zone, payment method, account type, status, parent customer and `TimeStamp`, with `ReturnAdditionalFields` for newer properties.',
	},
	'customerManagement.getAccountsInfo': {
		riskLevel: 'read',
		description:
			'Gets the identifiers, names, and numbers of accounts that are accessible from the specified customer.',
	},
	'customerManagement.getCustomer': {
		riskLevel: 'read',
		description:
			'Reads one customer (manager account, `CustomerId`): name, number, industry, market, address, service level, status and `TimeStamp`.',
	},
	'customerManagement.getCustomersInfo': {
		riskLevel: 'read',
		description:
			'Gets the identifiers and names of customers that are accessible to the current authenticated user. The results are filtered by customer name.',
	},
	'customerManagement.getLinkedAccountsAndCustomersInfo': {
		riskLevel: 'read',
		description:
			'Gets the customer and account hierarchy under the specified customer.',
	},
	'customerManagement.getUser': {
		riskLevel: 'read',
		description:
			'Reads a user (`UserId`; leave it out for the signed-in user): name, email, contact details, language and `TimeStamp`, plus `CustomerRoles`, the role the user holds for each customer or set of accounts.',
	},
	'customerManagement.getUserMfaStatus': {
		riskLevel: 'read',
		description:
			'Used to estimate adoption of multi-factor authentication (MFA) by users of your application. The operation returns true if during calendar year 2021 the user passed through MFA via Microsoft Advertising online, Microsoft Advertising Editor, or Microsoft Advertising mobile. This is only directional and cannot guarantee they will pass through MFA while granting consent to your application.',
	},
	'customerManagement.getUsersInfo': {
		riskLevel: 'read',
		description:
			'Gets a list of objects that contains user identification information, for example the user name and identifier of the user.',
	},
	'customerManagement.listAccountPilotFeatures': {
		riskLevel: 'read',
		description:
			'Gets a list of the feature pilot IDs that are enabled for an ad account. Account level pilot flags remain in effect for the account, even if the account is transferred to a different customer that is not enabled for the pilot. For more information about account ownership transfers, please contact your account manager.',
	},
	'customerManagement.listCustomerPilotFeatures': {
		riskLevel: 'read',
		description:
			'Gets a list of the feature pilot IDs that are enabled for all ad accounts owned by a customer (manager account).',
	},
	'customerManagement.listNotifications': {
		riskLevel: 'read',
		description: 'Gets a list of notification objects.',
	},
	'customerManagement.searchAccounts': {
		riskLevel: 'read',
		description:
			'Searches for accounts that match the request criteria. For example you can search for accounts that the current authenticated user can access.',
	},
	'customerManagement.searchClientLinks': {
		riskLevel: 'read',
		description:
			'Searches for the client links for the customer of the current authenticated user, filtered by the search criteria. The operation returns the most recent link for each unique combination of agency customer and client account. If your user is within a client customer that has one or more accounts managed by an agency, then you may search one at a time for individual accounts that were or are eligible to be linked.',
	},
	'customerManagement.searchCustomers': {
		riskLevel: 'read',
		description: 'Searches for customers that match the request criteria.',
	},
	'customerManagement.searchUserInvitations': {
		riskLevel: 'read',
		description:
			'Searches for user invitations that match the request criteria. This operation returns all pending invitations, whether or not they have expired. Accepted invitations are not included in the response.',
	},
	'customerManagement.sendUserInvitation': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Sends an email invitation for a user to sign up for Microsoft Advertising. The invitation limits account access and permissions. It is possible to have multiple pending invitations sent to the same email address, which have not yet expired. It is also possible for those invitations to have specified different user roles, for example if you sent an invitation with an incorrect user role and then sent a second invitation with the correct user role.',
	},
	'customerManagement.signupCustomer': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Creates a new customer and account. Typically you must be a user with aggregator credentials to call this operation. In that case, the operation creates a new customer and account that roll up to your aggregator payment method. The AdvertiserAccount object must include the name of the account, the type of currency to use to settle the account, and the payment method identifier must be set to null.',
	},
	'customerManagement.updateAccount': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Updates an ad account (`Account`, with its `Id`). This is a full update, not a patch: the account is overwritten with the object you send, so read it first with customerManagement.getAccount, change what you need, and send back every field you can set (anything left out is cleared or reset), with the `TimeStamp` that read returned; Microsoft refuses the call if the account changed since. Read-only fields such as `CurrencyCode`, `Number` and `ParentCustomerId` can't change.",
	},
	'customerManagement.updateClientLinks': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Updates the status of the specified client links. If your user is within an agency, then the operation may be used to update the client link status of any account that you manage or have invited to manage. If your user is within a client customer that has one or more accounts managed or invited to be managed by an agency, then you may only use this operation to update the status as *LinkAccepted* or *LinkDeclined*.',
	},
	'customerManagement.updateCustomer': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Updates a customer (manager account, `Customer` with its `Id`): `Name`, `Industry` and `CustomerAddress`. This is a full update, not a patch: the customer is overwritten with the object you send, so read it first with customerManagement.getCustomer, change what you need, and send back every field you can set (anything left out is cleared or reset), with the `TimeStamp` that read returned; Microsoft refuses the call if the customer changed since.',
	},
	'customerManagement.updateUser': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Updates a user (`User`, with its `Id`): name, job title, language and `ContactInfo`. This is a full update, not a patch: the user is overwritten with the object you send, so read it first with customerManagement.getUser, change what you need, and send back every field you can set (anything left out is cleared or reset), with the `TimeStamp` that read returned; Microsoft refuses the call if the user changed since. `UserName` and `CustomerId` can't change.",
	},
	'customerManagement.updateUserRoles': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Updates the roles of the specified user. For users with an account role, you can add and delete the accounts that the user has access to. For users with a customer role, you can add and delete the customers that the user has access to. You can also change a user from having an account role to having a customer role or vice-versa.',
	},
	'customerManagement.validateAddress': {
		riskLevel: 'read',
		description:
			'Determines whether or not the submitted address is valid for Microsoft Advertising accounts. If the address is valid you can use it as the account BusinessAddress. For Australia (AU), Canada (CA), and The United States (US), the operation validates whether or not you could ship something to the address. For all other countries or regions basic address verification (AVS) is completed.',
	},
	'dataExclusions.add': {
		riskLevel: 'write',
		description:
			'Add a data exclusion to the specified account. You can have up to 1,000 data exclusions per account.',
	},
	'dataExclusions.deleteMany': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes the specified data exclusions from the specified account.',
	},
	'dataExclusions.listByAccountId': {
		riskLevel: 'read',
		description: 'Gets the data exclusions associated with an account.',
	},
	'dataExclusions.listByIds': {
		riskLevel: 'read',
		description:
			'Gets the specified data exclusions associated with an account.',
	},
	'dataExclusions.update': {
		riskLevel: 'write',
		description: 'Make updates to the specified data exclusions.',
	},
	'editorial.appealRejections': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Appeals ads or keywords that failed editorial review.',
	},
	'editorial.listReasonsByIds': {
		riskLevel: 'read',
		description:
			'Gets the reasons why the specified entities failed editorial review and whether the issue is appealable.',
	},
	'experiments.add': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Adds experiments and creates experiment campaigns based on existing campaigns in an account.',
	},
	'experiments.deleteMany': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes one or more experiments. If the experiment is not in a Graduated state, then the experiment campaign will also be deleted by this service operation.',
	},
	'experiments.listByIds': {
		riskLevel: 'read',
		description: 'Gets experiments by experiment identifiers.',
	},
	'experiments.update': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Updates up to 100 experiments (`Experiments`, each with its `Id`) in the account named by the `CustomerAccountId` header: name, traffic split, start and end dates, status. Items that fail come back in `PartialErrors`.',
	},
	'imports.addJobs': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Creates a new import job. A GoogleImportJob can be run once or scheduled on a recurring basis.',
	},
	'imports.deleteManyJobs': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes import jobs (`ImportJobIds`) of one `ImportType` (`GoogleImportJob` or `FileImportJob`), which stops their scheduled imports. Items that fail come back in `PartialErrors`.',
	},
	'imports.getEntityIdsMapping': {
		riskLevel: 'read',
		description:
			'Gets mappings of your source entity IDs to Microsoft Advertising entity IDs.',
	},
	'imports.getUploadUrl': {
		riskLevel: 'write',
		description: 'GetFileImportUploadUrl is reserved for future use.',
	},
	'imports.listJobsByIds': {
		riskLevel: 'read',
		description: 'Gets import jobs by their type and identifiers.',
	},
	'imports.listResults': {
		riskLevel: 'read',
		description:
			'Gets results for import jobs completed within the last 90 days. Multiple results can be returned for the same import job e.g., results for a scheduled GoogleImportJob that has run more than once.',
	},
	'imports.updateJobs': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Replaces the specified import jobs with new import jobs. The current import settings are looked up by the identifer of each import job. The operation only updates the properties that you explicitly set. If the operation is successful, new import job IDs are returned. You can still use the IDs that were replaced (deleted) to get results for previous import jobs.',
	},
	'keywords.add': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Adds one or more keywords to an ad group.',
	},
	'keywords.deleteMany': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Deletes one or more keywords in a specified ad group.',
	},
	'keywords.listByAdGroupId': {
		riskLevel: 'read',
		description:
			'Gets the keywords within an ad group. The Microsoft Advertising-managed *AIOptimized* keyword is excluded from the response. Use Reporting to retrieve AI-optimized matching performance.',
	},
	'keywords.listByAssetGroupId': {
		riskLevel: 'read',
		description:
			'Gets the keywords within an asset group. Microsoft Advertising-managed *AIOptimized* keywords are excluded from public keyword results.',
	},
	'keywords.listByEditorialStatus': {
		riskLevel: 'read',
		description:
			'Retrieves the keywords with the specified editorial review status. Microsoft Advertising-managed *AIOptimized* keywords are excluded from public keyword results.',
	},
	'keywords.listByIds': {
		riskLevel: 'read',
		description:
			'Retrieves the specified keywords. An internal *AIOptimized* system keyword is not returned as a public Keyword result.',
	},
	'keywords.update': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Updates the keywords within a specified ad group. The *AIOptimized* keyword used by AI Max search term matching is managed by Microsoft Advertising and cannot be updated. Attempts are rejected as *InvalidMatchTypes*.',
	},
	'labels.add': {
		riskLevel: 'write',
		description: 'Adds one or more labels to an account.',
	},
	'labels.deleteMany': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Deletes one or more labels from the account.',
	},
	'labels.deleteManyAssociations': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Removes labels from entities of one `EntityType` (`Campaign`, `AdGroup`, `Ad` or `Keyword`): up to 100 `LabelAssociations`, each a label id and an entity id. Items that fail come back in `PartialErrors`.',
	},
	'labels.listAssociationsByEntityIds': {
		riskLevel: 'read',
		description:
			'Lists the labels on up to 100 entities (`EntityIds`) of one `EntityType` (`Campaign`, `AdGroup`, `Ad` or `Keyword`), as label and entity id pairs in request order.',
	},
	'labels.listAssociationsByLabelIds': {
		riskLevel: 'read',
		description:
			'Lists the entities of one `EntityType` (`Campaign`, `AdGroup`, `Ad` or `Keyword`) that carry a label (exactly one id in `LabelIds`), up to 1,000 per page (`PageInfo` sets the page index and size).',
	},
	'labels.listByIds': {
		riskLevel: 'read',
		description: 'Gets labels by label identifiers.',
	},
	'labels.setAssociations': {
		riskLevel: 'write',
		description:
			'Puts labels on entities of one `EntityType` (`Campaign`, `AdGroup`, `Ad` or `Keyword`): up to 100 `LabelAssociations`, each a label id and an entity id; an entity takes at most 50 labels. Items that fail come back in `PartialErrors`.',
	},
	'labels.update': {
		riskLevel: 'write',
		description: 'Updates the labels within the account.',
	},
	'media.add': {
		riskLevel: 'write',
		description:
			"Adds the specified media to an account's asset library. Depending on the type of Media, you can then add the media to one or more ImageAdExtension or ResponsiveAd objects. For image media, set AdvertiserAILabel to declare whether the asset contains AI-generated content and request a visible AI watermark where supported. To update the declaration for an existing image, use UpdateMedia. For more information, see AI transparency.",
	},
	'media.addHtml5': {
		riskLevel: 'write',
		description: 'Adds array of HTML5 assets to a specified campaign.',
	},
	'media.addVideos': {
		riskLevel: 'write',
		description:
			'Adds one or more videos to an account. Set AdvertiserAILabel to declare whether a video contains AI-generated content and request a visible AI watermark where supported. Do not set SystemAIDetectionSignal; it is read-only. For more information, see AI transparency.',
	},
	'media.deleteHtml5': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Deletes array of HTML5 assets from a specified campaign.',
	},
	'media.deleteMany': {
		riskLevel: 'destructive',
		irreversible: true,
		description: "Deletes the specified media from an account's media library.",
	},
	'media.deleteManyVideos': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Deletes one or more videos from the account.',
	},
	'media.getSupportedClipchampAudio': {
		riskLevel: 'read',
		description: 'Gets the specified supported clip champ audio.',
	},
	'media.listAssociations': {
		riskLevel: 'read',
		description:
			"Gets the media associations of the specified entity type from an account's media library.",
	},
	'media.listClipchampTemplates': {
		riskLevel: 'read',
		description: 'Gets the specified clip champ templates.',
	},
	'media.listHtml5ByIds': {
		riskLevel: 'read',
		description: 'Retrieve HTML5 assets by their IDs.',
	},
	'media.listMetaDataByAccountId': {
		riskLevel: 'read',
		description:
			"Gets the media meta data of the specified entity type from an account's media library.",
	},
	'media.listMetaDataByIds': {
		riskLevel: 'read',
		description:
			"Gets the specified media meta data from an account's media library.",
	},
	'media.listSupportedFonts': {
		riskLevel: 'read',
		description:
			'Lists the fonts a responsive ad of the given `AdSubType` can use for its text.',
	},
	'media.listVideosByIds': {
		riskLevel: 'read',
		description: 'Gets videos by video identifiers.',
	},
	'media.update': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Updates advertiser-settable properties of existing image media in an account's asset library. Use this operation to update AdvertiserAILabel for an existing image. After the label has been set, it cannot be cleared. SystemAIDetectionSignal is read-only and cannot be set or modified. The operation supports partial success when multiple media items are submitted. Check *PartialErrors* for items that failed. To update video assets, use UpdateVideos.",
	},
	'media.updateVideos': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Updates the videos within the account. Use AdvertiserAILabel to update the AI-content declaration for an existing video. After the label has been set, it cannot be cleared. Do not set SystemAIDetectionSignal; it is read-only. For more information, see AI transparency.',
	},
	'negativeKeywords.addToEntities': {
		riskLevel: 'write',
		description:
			'Adds negative keywords to the specified campaign or ad group. The operation does not add negative keywords to a shared negative keyword list. See AddListItemsToSharedList for more information.',
	},
	'negativeKeywords.deleteFromEntities': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes negative keywords from the specified campaign or ad group. The operation does not delete negative keywords from a shared negative keyword list. See DeleteListItemsFromSharedList for more information.',
	},
	'negativeKeywords.listByEntityIds': {
		riskLevel: 'read',
		description:
			'Gets the negative keywords that are assigned directly to campaigns or ad groups. The operation does not return negative keywords of a shared negative keyword list. See GetListItemsBySharedList for more information.',
	},
	'negativeSites.listByAdGroupIds': {
		riskLevel: 'read',
		description:
			'Gets the negative sites URLs that are assigned directly to ad groups. The operation does not return negative sites of a shared website exclusion list. See GetListItemsBySharedList for more information.',
	},
	'negativeSites.listByCampaignIds': {
		riskLevel: 'read',
		description:
			'Gets the negative site URLs that are assigned directly to campaigns. The operation does not return negative sites of a shared website exclusion list. See GetListItemsBySharedList for more information.',
	},
	'negativeSites.setToAdGroups': {
		riskLevel: 'write',
		description:
			'Sets the negative site URLs directly to ad groups. This operation replaces any negative sites that were previously assigned directly to the ad groups. Negative site URLs specified at the ad group level are used instead of any negative site URLs specified at the campaign level. If you associate any website exclusion lists with an ad account, the list of negative sites are used in addition to the campaign negative sites or ad group negative sites.',
	},
	'negativeSites.setToCampaigns': {
		riskLevel: 'write',
		description:
			'Sets the negative site URLs directly to campaigns. This operation replaces any negative sites that were previously assigned directly to the campaigns. Negative site URLs specified at the ad group level are used instead of any negative site URLs specified at the campaign level. If you associate any website exclusion lists with an ad account, the list of negative sites are used in addition to the campaign negative sites or ad group negative sites.',
	},
	'reports.poll': {
		riskLevel: 'read',
		description:
			'Gets the status of a report request. Reporting is an asynchronous process. The following is the general flow for requesting a report. For more information, see the Request and Download a Report guide.',
	},
	'reports.submit': {
		riskLevel: 'read',
		description:
			'Submits a report request. Reporting is an asynchronous process. The following is the general flow for requesting a report. For more information, see the Request and Download a Report guide.',
	},
	'seasonalityAdjustments.add': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Add seasonality adjustments to the specified account. You can have up to 1,000 seasonality adjustments per account.',
	},
	'seasonalityAdjustments.deleteMany': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes the specified seasonality adjustments from the specified account.',
	},
	'seasonalityAdjustments.listByAccountId': {
		riskLevel: 'read',
		description: 'Gets the seasonality adjustments associated with an account.',
	},
	'seasonalityAdjustments.listByIds': {
		riskLevel: 'read',
		description:
			'Gets the specified seasonality adjustments associated with an account.',
	},
	'seasonalityAdjustments.update': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Make updates to the specified seasonality adjustments.',
	},
	'sharedEntities.add': {
		riskLevel: 'write',
		description:
			'Adds a negative keyword list to the ad account library, or adds a website exclusion list to the manager account (customer) library.',
	},
	'sharedEntities.addListItems': {
		riskLevel: 'write',
		description:
			'Adds negative keywords to a negative keyword list, or negative sites to a website exclusion list. The operation is only used for negative keywords and negative sites via shared lists. To add negative keywords directly to campaigns or ad groups, see AddNegativeKeywordsToEntities. To set or replace negative sites that are assigned directly to campaigns or ad groups, see SetNegativeSitesToCampaigns and SetNegativeSitesToAdGroups.',
	},
	'sharedEntities.deleteListItems': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes negative keywords from a negative keyword list, or negative sites from a website exclusion list. The operation is only used for negative keywords and negative sites via shared lists. To remove negative keywords that are assigned directly to campaigns or ad groups, see DeleteNegativeKeywordsFromEntities. To set or replace negative sites that are assigned directly to campaigns or ad groups, see SetNegativeSitesToCampaigns and SetNegativeSitesToAdGroups.',
	},
	'sharedEntities.deleteMany': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes negative keyword lists from the ad account library, or deletes website exclusion lists from the manager account (customer) library.',
	},
	'sharedEntities.deleteManyAssociations': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes the negative keyword list to campaign associations, or website exclusion list to ad account associations. For AI Max campaigns, brand list inclusion associations can be added or removed only when search term matching (STM) is enabled. If STM is disabled, the operation is rejected and an error is returned.',
	},
	'sharedEntities.list': {
		riskLevel: 'read',
		description: 'Gets negative keyword lists or website exclusion lists.',
	},
	'sharedEntities.listAssociationsByEntityIds': {
		riskLevel: 'read',
		description:
			'Gets the negative keyword list to campaign associations by campaign IDs, or website exclusion list to ad account associations by ad account IDs.',
	},
	'sharedEntities.listAssociationsBySharedEntityIds': {
		riskLevel: 'read',
		description:
			'Gets the negative keyword list to campaign associations by negative keyword list IDs, or website exclusion list to ad account associations by website exclusion list IDs.',
	},
	'sharedEntities.listByAccountId': {
		riskLevel: 'read',
		description: 'Gets negative keyword lists.',
	},
	'sharedEntities.listListItems': {
		riskLevel: 'read',
		description:
			'Gets the negative keywords of a negative keyword list, or negative sites of a website exclusion list. The operation is only used for negative keywords and negative sites via shared lists. To get negative keywords that are assigned directly to campaigns or ad groups, see GetNegativeKeywordsByEntityIds. To get negative sites that are assigned directly to campaigns or ad groups, see GetNegativeSitesByCampaignIds and GetNegativeSitesByAdGroupIds.',
	},
	'sharedEntities.setAssociations': {
		riskLevel: 'write',
		description:
			'Sets the negative keyword list to campaign associations, or website exclusion list to ad account associations. For AI Max brand inclusion, brand list inclusion associations can be added or removed only when search term matching (STM) is enabled. If STM is disabled, the operation is rejected and an error is returned.',
	},
	'sharedEntities.update': {
		riskLevel: 'write',
		description:
			'Updates the negative keyword lists or website exclusion lists.',
	},
	'uetTags.add': {
		riskLevel: 'write',
		description:
			'Adds new Universal Event Tracking (UET) tags that you can add to your website to allow Microsoft Advertising to collect actions people take on your website. After you create a UET tag, the next step is to add the UET tag tracking code to your website. We recommend that you, or your website administrator, add it to your entire website in either the head or body sections.',
	},
	'uetTags.getAuthKey': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Gets an authentication key for a UET (Universal Event Tracking) tag. The key is used to authenticate server-side UET events sent through the Conversions API (CAPI). If a key already exists for the tag, it's returned. If not, a new key is generated and stored.",
	},
	'uetTags.listByIds': {
		riskLevel: 'read',
		description: 'Gets the specified Universal Event Tracking (UET) tags.',
	},
	'uetTags.update': {
		riskLevel: 'write',
		description: 'Updates the specified Universal Event Tracking (UET) tags.',
	},
} as const satisfies RequiredPluginEndpointMeta<
	typeof microsoftadvertisingEndpointsNested
>;
