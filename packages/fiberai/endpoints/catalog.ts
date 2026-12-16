// Generated with endpoints/operation-types.ts from FiberAi's OpenAPI spec:
// one entry per operation in fiberai-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { fiberaiSchemaEntry } from './openapi-schema';
import { createFiberAiOperation as op } from './operations';

export const fiberaiEndpointsNested = {
	account: {
		buyCredits: op('account.buyCredits'),
		getAutoTopupSettings: op('account.getAutoTopupSettings'),
		getBillingHistory: op('account.getBillingHistory'),
		getOrgCredits: op('account.getOrgCredits'),
		getRateLimits: op('account.getRateLimits'),
		getUsageStats: op('account.getUsageStats'),
		updateAutoTopupSettings: op('account.updateAutoTopupSettings'),
	},
	agenticSearch: {
		multiSourceSearch: op('agenticSearch.multiSourceSearch'),
		nlpSearchParse: op('agenticSearch.nlpSearchParse'),
		slushieRun: op('agenticSearch.slushieRun'),
	},
	aiResearch: {
		domainLookupPolling: op('aiResearch.domainLookupPolling'),
		domainLookupTrigger: op('aiResearch.domainLookupTrigger'),
		pollLocalBusinessSearch: op('aiResearch.pollLocalBusinessSearch'),
		startLocalBusinessSearch: op('aiResearch.startLocalBusinessSearch'),
	},
	apiKey: {
		getAllApiKeys: op('apiKey.getAllApiKeys'),
		getCurrentApiKey: op('apiKey.getCurrentApiKey'),
		resetApiKeyUsage: op('apiKey.resetApiKeyUsage'),
		revokeCurrentApiKey: op('apiKey.revokeCurrentApiKey'),
		updateApiKeyExpiration: op('apiKey.updateApiKeyExpiration'),
		updateApiKeyLimit: op('apiKey.updateApiKeyLimit'),
	},
	apiRequests: {
		listApiRequests: op('apiRequests.listApiRequests'),
	},
	audiences: {
		buildAudience: op('audiences.buildAudience'),
		createAudience: op('audiences.createAudience'),
		deleteAudience: op('audiences.deleteAudience'),
		estimateEnrichmentCost: op('audiences.estimateEnrichmentCost'),
		exportCompanies: op('audiences.exportCompanies'),
		exportProspects: op('audiences.exportProspects'),
		getAudienceCompanies: op('audiences.getAudienceCompanies'),
		getAudienceProspects: op('audiences.getAudienceProspects'),
		getAudienceStatus: op('audiences.getAudienceStatus'),
		getEnrichmentStatus: op('audiences.getEnrichmentStatus'),
		listAudiences: op('audiences.listAudiences'),
		triggerEnrichment: op('audiences.triggerEnrichment'),
		updateAudience: op('audiences.updateAudience'),
		updateAudienceSearchParams: op('audiences.updateAudienceSearchParams'),
	},
	blueCollarJobs: {
		blueCollarJobsSearch: op('blueCollarJobs.blueCollarJobsSearch'),
		blueCollarResolveCompany: op('blueCollarJobs.blueCollarResolveCompany'),
	},
	companyInfo: {
		bulkCompanyLogos: op('companyInfo.bulkCompanyLogos'),
		companyLogo: op('companyInfo.companyLogo'),
		getCompanyRevenue: op('companyInfo.getCompanyRevenue'),
		getDepartmentSize: op('companyInfo.getDepartmentSize'),
		getScoutingReport: op('companyInfo.getScoutingReport'),
		getTalentFlow: op('companyInfo.getTalentFlow'),
		getTalentFlowRivals: op('companyInfo.getTalentFlowRivals'),
		listCompanyRankings: op('companyInfo.listCompanyRankings'),
		pollDepthChart: op('companyInfo.pollDepthChart'),
		startDepthChart: op('companyInfo.startDepthChart'),
	},
	contactDetails: {
		basicWorkEmailReveal: op('contactDetails.basicWorkEmailReveal'),
		cancelBatchContactDetails: op('contactDetails.cancelBatchContactDetails'),
		instantContactReveal: op('contactDetails.instantContactReveal'),
		liteContactReveal: op('contactDetails.liteContactReveal'),
		pollBatchContactDetails: op('contactDetails.pollBatchContactDetails'),
		pollExhaustiveContactEnrichmentResult: op(
			'contactDetails.pollExhaustiveContactEnrichmentResult',
		),
		premiumPhoneReveal: op('contactDetails.premiumPhoneReveal'),
		startBatchContactDetails: op('contactDetails.startBatchContactDetails'),
		syncBudgetedContactReveal: op('contactDetails.syncBudgetedContactReveal'),
		syncQuickContactReveal: op('contactDetails.syncQuickContactReveal'),
		syncTurboContactEnrichment: op('contactDetails.syncTurboContactEnrichment'),
		triggerExhaustiveContactEnrichment: op(
			'contactDetails.triggerExhaustiveContactEnrichment',
		),
	},
	enums: {
		getAccelerators: op('enums.getAccelerators'),
		getFlightRegions: op('enums.getFlightRegions'),
		getHotelAmenities: op('enums.getHotelAmenities'),
		getHotelBrands: op('enums.getHotelBrands'),
		getHotelPropertyTypes: op('enums.getHotelPropertyTypes'),
		getIndustries: op('enums.getIndustries'),
		getJobCategories: op('enums.getJobCategories'),
		getLanguages: op('enums.getLanguages'),
		getMetroAreas: op('enums.getMetroAreas'),
		getNaicsCodes: op('enums.getNaicsCodes'),
		getRegions: op('enums.getRegions'),
		getSkills: op('enums.getSkills'),
		getSubdivisions: op('enums.getSubdivisions'),
		getTags: op('enums.getTags'),
		getTechnologies: op('enums.getTechnologies'),
		getTimeZones: op('enums.getTimeZones'),
	},
	exclusions: {
		addCompaniesToExclusionList: op('exclusions.addCompaniesToExclusionList'),
		addProspectsToExclusionList: op('exclusions.addProspectsToExclusionList'),
		createCompanyExclusionList: op('exclusions.createCompanyExclusionList'),
		createCompanyExclusionListFromAudience: op(
			'exclusions.createCompanyExclusionListFromAudience',
		),
		createProspectExclusionList: op('exclusions.createProspectExclusionList'),
		createProspectExclusionListFromAudience: op(
			'exclusions.createProspectExclusionListFromAudience',
		),
		deleteCompanyExclusionList: op('exclusions.deleteCompanyExclusionList'),
		deleteProspectExclusionList: op('exclusions.deleteProspectExclusionList'),
		getCompanyExclusionLists: op('exclusions.getCompanyExclusionLists'),
		getExcludedCompaniesForExclusionList: op(
			'exclusions.getExcludedCompaniesForExclusionList',
		),
		getExcludedProspectsForExclusionList: op(
			'exclusions.getExcludedProspectsForExclusionList',
		),
		getProspectExclusionLists: op('exclusions.getProspectExclusionLists'),
		removeCompanyFromExclusionList: op(
			'exclusions.removeCompanyFromExclusionList',
		),
		removeProspectFromExclusionList: op(
			'exclusions.removeProspectFromExclusionList',
		),
	},
	facebook: {
		facebookCommentReplies: op('facebook.facebookCommentReplies'),
		facebookGroupDetails: op('facebook.facebookGroupDetails'),
		facebookGroupPosts: op('facebook.facebookGroupPosts'),
		facebookPostComments: op('facebook.facebookPostComments'),
		facebookPostDetails: op('facebook.facebookPostDetails'),
		facebookPostTranscript: op('facebook.facebookPostTranscript'),
		facebookProfile: op('facebook.facebookProfile'),
		facebookProfileEvents: op('facebook.facebookProfileEvents'),
		facebookProfilePhotos: op('facebook.facebookProfilePhotos'),
		facebookProfilePosts: op('facebook.facebookProfilePosts'),
		facebookProfileReels: op('facebook.facebookProfileReels'),
		facebookVideoSearch: op('facebook.facebookVideoSearch'),
	},
	github: {
		githubLookupPoll: op('github.githubLookupPoll'),
		githubLookupTrigger: op('github.githubLookupTrigger'),
		githubOrgContributors: op('github.githubOrgContributors'),
		githubOrgContributorsPoll: op('github.githubOrgContributorsPoll'),
		githubRepoContributors: op('github.githubRepoContributors'),
		githubRepoForkers: op('github.githubRepoForkers'),
		githubRepoSearch: op('github.githubRepoSearch'),
		githubToLinkedInPolling: op('github.githubToLinkedInPolling'),
		githubToLinkedInTrigger: op('github.githubToLinkedInTrigger'),
		githubToLinkedinSingle: op('github.githubToLinkedinSingle'),
		githubUserProfile: op('github.githubUserProfile'),
		githubUserRepoActivity: op('github.githubUserRepoActivity'),
	},
	googleMaps: {
		checkSearch: op('googleMaps.checkSearch'),
		startSearch: op('googleMaps.startSearch'),
		googleMapsPlace: op('googleMaps.googleMapsPlace'),
		googleMapsReviews: op('googleMaps.googleMapsReviews'),
		googleMapsSearch: op('googleMaps.googleMapsSearch'),
		pollSearch: op('googleMaps.pollSearch'),
	},
	instagram: {
		instagramPostComments: op('instagram.instagramPostComments'),
		instagramPostDetails: op('instagram.instagramPostDetails'),
		instagramProfile: op('instagram.instagramProfile'),
		instagramUserPosts: op('instagram.instagramUserPosts'),
		instagramUserReels: op('instagram.instagramUserReels'),
	},
	jobChanges: {
		addProfilesToList: op('jobChanges.addProfilesToList'),
		createJobChangeList: op('jobChanges.createJobChangeList'),
		deleteJobChangeList: op('jobChanges.deleteJobChangeList'),
		deleteProfilesFromJobChangeList: op(
			'jobChanges.deleteProfilesFromJobChangeList',
		),
		getJobChangeList: op('jobChanges.getJobChangeList'),
		listAllJobChangeLists: op('jobChanges.listAllJobChangeLists'),
		listAllProfilesFromJobChangeList: op(
			'jobChanges.listAllProfilesFromJobChangeList',
		),
		updateJobChangeList: op('jobChanges.updateJobChangeList'),
	},
	kitchenSink: {
		kitchenSinkBulkCompany: op('kitchenSink.kitchenSinkBulkCompany'),
		kitchenSinkBulkProfile: op('kitchenSink.kitchenSinkBulkProfile'),
		kitchenSinkCompany: op('kitchenSink.kitchenSinkCompany'),
		kitchenSinkProfile: op('kitchenSink.kitchenSinkProfile'),
	},
	linkedinActivity: {
		companyPostsLiveFetch: op('linkedinActivity.companyPostsLiveFetch'),
		postCommentsLiveFetch: op('linkedinActivity.postCommentsLiveFetch'),
		postReactionsLiveFetch: op('linkedinActivity.postReactionsLiveFetch'),
		postSearchByKeywords: op('linkedinActivity.postSearchByKeywords'),
		profileCommentsLiveFetch: op('linkedinActivity.profileCommentsLiveFetch'),
		profilePostsLiveFetch: op('linkedinActivity.profilePostsLiveFetch'),
		profileReactionsLiveFetch: op('linkedinActivity.profileReactionsLiveFetch'),
	},
	liveFetch: {
		companyLiveEnrich: op('liveFetch.companyLiveEnrich'),
		pollBatchLiveEnrich: op('liveFetch.pollBatchLiveEnrich'),
		profileLiveEnrich: op('liveFetch.profileLiveEnrich'),
		startBatchLiveEnrich: op('liveFetch.startBatchLiveEnrich'),
	},
	lookalikes: {
		lookalikesBulkExportCsv: op('lookalikes.lookalikesBulkExportCsv'),
		lookalikesBulkPoll: op('lookalikes.lookalikesBulkPoll'),
		lookalikesBulkStart: op('lookalikes.lookalikesBulkStart'),
		lookalikesSingle: op('lookalikes.lookalikesSingle'),
	},
	marketIntelligence: {
		bookingProperty: op('marketIntelligence.bookingProperty'),
		bookingSearch: op('marketIntelligence.bookingSearch'),
		fetchRealEstateListings: op('marketIntelligence.fetchRealEstateListings'),
		financialInstrumentLookup: op(
			'marketIntelligence.financialInstrumentLookup',
		),
		flightBookingOptions: op('marketIntelligence.flightBookingOptions'),
		flightDeals: op('marketIntelligence.flightDeals'),
		flightSearch: op('marketIntelligence.flightSearch'),
		hotelProperty: op('marketIntelligence.hotelProperty'),
		hotelSearch: op('marketIntelligence.hotelSearch'),
	},
	profileInfo: {
		bulkProfilePic: op('profileInfo.bulkProfilePic'),
	},
	reddit: {
		redditPostComments: op('reddit.redditPostComments'),
		redditSearch: op('reddit.redditSearch'),
		redditSubredditPosts: op('reddit.redditSubredditPosts'),
		redditSubredditSearch: op('reddit.redditSubredditSearch'),
	},
	repairData: {
		startMosaic: op('repairData.startMosaic'),
		pollMosaic: op('repairData.pollMosaic'),
		downloadMosaic: op('repairData.downloadMosaic'),

		standardizeCompany: op('repairData.standardizeCompany'),
		standardizeCompanyBulk: op('repairData.standardizeCompanyBulk'),
		standardizeProfile: op('repairData.standardizeProfile'),
	},
	reverseLookup: {
		hemLookup: op('reverseLookup.hemLookup'),
		liteReverseEmailLookup: op('reverseLookup.liteReverseEmailLookup'),
		reverseEmailLookup: op('reverseLookup.reverseEmailLookup'),
		reversePhoneLookup: op('reverseLookup.reversePhoneLookup'),
	},
	savedSearch: {
		createSavedSearch: op('savedSearch.createSavedSearch'),
		getCurrentCompaniesInSavedSearch: op(
			'savedSearch.getCurrentCompaniesInSavedSearch',
		),
		getCurrentProfilesInSavedSearch: op(
			'savedSearch.getCurrentProfilesInSavedSearch',
		),
		getLatestSavedSearchRun: op('savedSearch.getLatestSavedSearchRun'),
		getSavedSearch: op('savedSearch.getSavedSearch'),
		getSavedSearchRun: op('savedSearch.getSavedSearchRun'),
		getSavedSearchRunCompanies: op('savedSearch.getSavedSearchRunCompanies'),
		getSavedSearchRunProfiles: op('savedSearch.getSavedSearchRunProfiles'),
		getSavedSearchRunStatus: op('savedSearch.getSavedSearchRunStatus'),
		listSavedSearch: op('savedSearch.listSavedSearch'),
		listSavedSearchRuns: op('savedSearch.listSavedSearchRuns'),
		manuallySpawnSavedSearchRun: op('savedSearch.manuallySpawnSavedSearchRun'),
		skipNextSavedSearchRun: op('savedSearch.skipNextSavedSearchRun'),
		undoSkipNextSavedSearchRun: op('savedSearch.undoSkipNextSavedSearchRun'),
		updateSavedSearch: op('savedSearch.updateSavedSearch'),
	},
	search: {
		combinedSearchCount: op('search.combinedSearchCount'),
		companyCount: op('search.companyCount'),
		companySearch: op('search.companySearch'),
		jobPostingSearch: op('search.jobPostingSearch'),
		jobPostingSearchCount: op('search.jobPostingSearchCount'),
		paginatedCombinedSearch: op('search.paginatedCombinedSearch'),
		peopleSearch: op('search.peopleSearch'),
		peopleSearchCount: op('search.peopleSearchCount'),
		quickCompanyResolve: op('search.quickCompanyResolve'),
		quickPersonResolve: op('search.quickPersonResolve'),
	},
	socialMediaLookup: {
		socialMediaLookupBatchPolling: op(
			'socialMediaLookup.socialMediaLookupBatchPolling',
		),
		socialMediaLookupBatchTrigger: op(
			'socialMediaLookup.socialMediaLookupBatchTrigger',
		),
		socialMediaLookupPolling: op('socialMediaLookup.socialMediaLookupPolling'),
		socialMediaLookupTrigger: op('socialMediaLookup.socialMediaLookupTrigger'),
		twitterHandleToLinkedinUrl: op(
			'socialMediaLookup.twitterHandleToLinkedinUrl',
		),
	},
	stealth: {
		stealthFoundersCount: op('stealth.stealthFoundersCount'),
		stealthFoundersSearch: op('stealth.stealthFoundersSearch'),
	},
	tiktok: {
		tiktokCommentReplies: op('tiktok.tiktokCommentReplies'),
		tiktokPopularSongs: op('tiktok.tiktokPopularSongs'),
		tiktokProfile: op('tiktok.tiktokProfile'),
		tiktokSearchHashtag: op('tiktok.tiktokSearchHashtag'),
		tiktokSearchKeyword: op('tiktok.tiktokSearchKeyword'),
		tiktokSearchUsers: op('tiktok.tiktokSearchUsers'),
		tiktokSongDetails: op('tiktok.tiktokSongDetails'),
		tiktokSongVideos: op('tiktok.tiktokSongVideos'),
		tiktokTrendingFeed: op('tiktok.tiktokTrendingFeed'),
		tiktokUnifiedSearch: op('tiktok.tiktokUnifiedSearch'),
		tiktokUserFollowers: op('tiktok.tiktokUserFollowers'),
		tiktokUserFollowing: op('tiktok.tiktokUserFollowing'),
		tiktokUserVideos: op('tiktok.tiktokUserVideos'),
		tiktokVideoComments: op('tiktok.tiktokVideoComments'),
		tiktokVideoDetails: op('tiktok.tiktokVideoDetails'),
		tiktokVideoTranscript: op('tiktok.tiktokVideoTranscript'),
	},
	tracker: {
		addTrackerCompanies: op('tracker.addTrackerCompanies'),
		addTrackerPeople: op('tracker.addTrackerPeople'),
		createTrackerCompanyList: op('tracker.createTrackerCompanyList'),
		createTrackerPersonList: op('tracker.createTrackerPersonList'),
		deleteTrackerCompanyList: op('tracker.deleteTrackerCompanyList'),
		deleteTrackerPersonList: op('tracker.deleteTrackerPersonList'),
		fireTrackerDummy: op('tracker.fireTrackerDummy'),
		getTrackerCompanyList: op('tracker.getTrackerCompanyList'),
		getTrackerOverview: op('tracker.getTrackerOverview'),
		getTrackerPersonList: op('tracker.getTrackerPersonList'),
		getTrackerPricingTiers: op('tracker.getTrackerPricingTiers'),
		listAvailableTrackerRules: op('tracker.listAvailableTrackerRules'),
		listTrackerCompanyLists: op('tracker.listTrackerCompanyLists'),
		listTrackerPersonLists: op('tracker.listTrackerPersonLists'),
		listTrackerSignals: op('tracker.listTrackerSignals'),
		listTrackerUnresolvedIdentifiers: op(
			'tracker.listTrackerUnresolvedIdentifiers',
		),
		previewTrackerSignal: op('tracker.previewTrackerSignal'),
		refreshTrackerCompanyList: op('tracker.refreshTrackerCompanyList'),
		refreshTrackerPersonList: op('tracker.refreshTrackerPersonList'),
		removeTrackerCompanies: op('tracker.removeTrackerCompanies'),
		removeTrackerPeople: op('tracker.removeTrackerPeople'),
		rescheduleTrackerCompanyList: op('tracker.rescheduleTrackerCompanyList'),
		rescheduleTrackerPersonList: op('tracker.rescheduleTrackerPersonList'),
		updateTrackerCompanyList: op('tracker.updateTrackerCompanyList'),
		updateTrackerEntityLimit: op('tracker.updateTrackerEntityLimit'),
		updateTrackerPersonList: op('tracker.updateTrackerPersonList'),
	},
	typeaheads: {
		companyTypeahead: op('typeaheads.companyTypeahead'),
		jobTitleRewrite: op('typeaheads.jobTitleRewrite'),
		locationTypeahead: op('typeaheads.locationTypeahead'),
		skillsTypeahead: op('typeaheads.skillsTypeahead'),
	},
	validation: {
		emailBounceDetection: op('validation.emailBounceDetection'),
		validatePhoneNumber: op('validation.validatePhoneNumber'),
	},
	webResearch: {
		webpageScreenshot: op('webResearch.webpageScreenshot'),
	},
	webhooks: {
		deleteWebhookEndpoint: op('webhooks.deleteWebhookEndpoint'),
		getWebhookEndpoint: op('webhooks.getWebhookEndpoint'),
		listWebhookEndpoints: op('webhooks.listWebhookEndpoints'),
		listWebhookEventTypes: op('webhooks.listWebhookEventTypes'),
		sendTestWebhookEvent: op('webhooks.sendTestWebhookEvent'),
		updateWebhookEndpoint: op('webhooks.updateWebhookEndpoint'),
	},
	x: {
		twitterProfile: op('x.twitterProfile'),
		twitterSearch: op('x.twitterSearch'),
		twitterTweetDetails: op('x.twitterTweetDetails'),
		twitterTweetQuotes: op('x.twitterTweetQuotes'),
		twitterTweetReplies: op('x.twitterTweetReplies'),
		twitterTweetRetweeters: op('x.twitterTweetRetweeters'),
		twitterUserFollowers: op('x.twitterUserFollowers'),
		twitterUserFollowing: op('x.twitterUserFollowing'),
		twitterUserMentions: op('x.twitterUserMentions'),
		twitterUserTweets: op('x.twitterUserTweets'),
	},
	yelp: {
		yelpPlace: op('yelp.yelpPlace'),
		yelpReviews: op('yelp.yelpReviews'),
		yelpSearch: op('yelp.yelpSearch'),
	},
	youtube: {
		youtubeChannel: op('youtube.youtubeChannel'),
		youtubeSearch: op('youtube.youtubeSearch'),
		youtubeTranscript: op('youtube.youtubeTranscript'),
		youtubeVideoComments: op('youtube.youtubeVideoComments'),
		youtubeVideoDetails: op('youtube.youtubeVideoDetails'),
	},
} as const;

export const fiberaiEndpointSchemas = {
	'repairData.startMosaic': fiberaiSchemaEntry('repairData.startMosaic'),
	'repairData.pollMosaic': fiberaiSchemaEntry('repairData.pollMosaic'),
	'repairData.downloadMosaic': fiberaiSchemaEntry('repairData.downloadMosaic'),
	'account.buyCredits': fiberaiSchemaEntry('account.buyCredits'),
	'account.getAutoTopupSettings': fiberaiSchemaEntry(
		'account.getAutoTopupSettings',
	),
	'account.getBillingHistory': fiberaiSchemaEntry('account.getBillingHistory'),
	'account.getOrgCredits': fiberaiSchemaEntry('account.getOrgCredits'),
	'account.getRateLimits': fiberaiSchemaEntry('account.getRateLimits'),
	'account.getUsageStats': fiberaiSchemaEntry('account.getUsageStats'),
	'account.updateAutoTopupSettings': fiberaiSchemaEntry(
		'account.updateAutoTopupSettings',
	),
	'agenticSearch.multiSourceSearch': fiberaiSchemaEntry(
		'agenticSearch.multiSourceSearch',
	),
	'agenticSearch.nlpSearchParse': fiberaiSchemaEntry(
		'agenticSearch.nlpSearchParse',
	),
	'agenticSearch.slushieRun': fiberaiSchemaEntry('agenticSearch.slushieRun'),
	'aiResearch.domainLookupPolling': fiberaiSchemaEntry(
		'aiResearch.domainLookupPolling',
	),
	'aiResearch.domainLookupTrigger': fiberaiSchemaEntry(
		'aiResearch.domainLookupTrigger',
	),
	'aiResearch.pollLocalBusinessSearch': fiberaiSchemaEntry(
		'aiResearch.pollLocalBusinessSearch',
	),
	'aiResearch.startLocalBusinessSearch': fiberaiSchemaEntry(
		'aiResearch.startLocalBusinessSearch',
	),
	'apiKey.getAllApiKeys': fiberaiSchemaEntry('apiKey.getAllApiKeys'),
	'apiKey.getCurrentApiKey': fiberaiSchemaEntry('apiKey.getCurrentApiKey'),
	'apiKey.resetApiKeyUsage': fiberaiSchemaEntry('apiKey.resetApiKeyUsage'),
	'apiKey.revokeCurrentApiKey': fiberaiSchemaEntry(
		'apiKey.revokeCurrentApiKey',
	),
	'apiKey.updateApiKeyExpiration': fiberaiSchemaEntry(
		'apiKey.updateApiKeyExpiration',
	),
	'apiKey.updateApiKeyLimit': fiberaiSchemaEntry('apiKey.updateApiKeyLimit'),
	'apiRequests.listApiRequests': fiberaiSchemaEntry(
		'apiRequests.listApiRequests',
	),
	'audiences.buildAudience': fiberaiSchemaEntry('audiences.buildAudience'),
	'audiences.createAudience': fiberaiSchemaEntry('audiences.createAudience'),
	'audiences.deleteAudience': fiberaiSchemaEntry('audiences.deleteAudience'),
	'audiences.estimateEnrichmentCost': fiberaiSchemaEntry(
		'audiences.estimateEnrichmentCost',
	),
	'audiences.exportCompanies': fiberaiSchemaEntry('audiences.exportCompanies'),
	'audiences.exportProspects': fiberaiSchemaEntry('audiences.exportProspects'),
	'audiences.getAudienceCompanies': fiberaiSchemaEntry(
		'audiences.getAudienceCompanies',
	),
	'audiences.getAudienceProspects': fiberaiSchemaEntry(
		'audiences.getAudienceProspects',
	),
	'audiences.getAudienceStatus': fiberaiSchemaEntry(
		'audiences.getAudienceStatus',
	),
	'audiences.getEnrichmentStatus': fiberaiSchemaEntry(
		'audiences.getEnrichmentStatus',
	),
	'audiences.listAudiences': fiberaiSchemaEntry('audiences.listAudiences'),
	'audiences.triggerEnrichment': fiberaiSchemaEntry(
		'audiences.triggerEnrichment',
	),
	'audiences.updateAudience': fiberaiSchemaEntry('audiences.updateAudience'),
	'audiences.updateAudienceSearchParams': fiberaiSchemaEntry(
		'audiences.updateAudienceSearchParams',
	),
	'blueCollarJobs.blueCollarJobsSearch': fiberaiSchemaEntry(
		'blueCollarJobs.blueCollarJobsSearch',
	),
	'blueCollarJobs.blueCollarResolveCompany': fiberaiSchemaEntry(
		'blueCollarJobs.blueCollarResolveCompany',
	),
	'companyInfo.bulkCompanyLogos': fiberaiSchemaEntry(
		'companyInfo.bulkCompanyLogos',
	),
	'companyInfo.companyLogo': fiberaiSchemaEntry('companyInfo.companyLogo'),
	'companyInfo.getCompanyRevenue': fiberaiSchemaEntry(
		'companyInfo.getCompanyRevenue',
	),
	'companyInfo.getDepartmentSize': fiberaiSchemaEntry(
		'companyInfo.getDepartmentSize',
	),
	'companyInfo.getScoutingReport': fiberaiSchemaEntry(
		'companyInfo.getScoutingReport',
	),
	'companyInfo.getTalentFlow': fiberaiSchemaEntry('companyInfo.getTalentFlow'),
	'companyInfo.getTalentFlowRivals': fiberaiSchemaEntry(
		'companyInfo.getTalentFlowRivals',
	),
	'companyInfo.listCompanyRankings': fiberaiSchemaEntry(
		'companyInfo.listCompanyRankings',
	),
	'companyInfo.pollDepthChart': fiberaiSchemaEntry(
		'companyInfo.pollDepthChart',
	),
	'companyInfo.startDepthChart': fiberaiSchemaEntry(
		'companyInfo.startDepthChart',
	),
	'contactDetails.basicWorkEmailReveal': fiberaiSchemaEntry(
		'contactDetails.basicWorkEmailReveal',
	),
	'contactDetails.cancelBatchContactDetails': fiberaiSchemaEntry(
		'contactDetails.cancelBatchContactDetails',
	),
	'contactDetails.instantContactReveal': fiberaiSchemaEntry(
		'contactDetails.instantContactReveal',
	),
	'contactDetails.liteContactReveal': fiberaiSchemaEntry(
		'contactDetails.liteContactReveal',
	),
	'contactDetails.pollBatchContactDetails': fiberaiSchemaEntry(
		'contactDetails.pollBatchContactDetails',
	),
	'contactDetails.pollExhaustiveContactEnrichmentResult': fiberaiSchemaEntry(
		'contactDetails.pollExhaustiveContactEnrichmentResult',
	),
	'contactDetails.premiumPhoneReveal': fiberaiSchemaEntry(
		'contactDetails.premiumPhoneReveal',
	),
	'contactDetails.startBatchContactDetails': fiberaiSchemaEntry(
		'contactDetails.startBatchContactDetails',
	),
	'contactDetails.syncBudgetedContactReveal': fiberaiSchemaEntry(
		'contactDetails.syncBudgetedContactReveal',
	),
	'contactDetails.syncQuickContactReveal': fiberaiSchemaEntry(
		'contactDetails.syncQuickContactReveal',
	),
	'contactDetails.syncTurboContactEnrichment': fiberaiSchemaEntry(
		'contactDetails.syncTurboContactEnrichment',
	),
	'contactDetails.triggerExhaustiveContactEnrichment': fiberaiSchemaEntry(
		'contactDetails.triggerExhaustiveContactEnrichment',
	),
	'enums.getAccelerators': fiberaiSchemaEntry('enums.getAccelerators'),
	'enums.getFlightRegions': fiberaiSchemaEntry('enums.getFlightRegions'),
	'enums.getHotelAmenities': fiberaiSchemaEntry('enums.getHotelAmenities'),
	'enums.getHotelBrands': fiberaiSchemaEntry('enums.getHotelBrands'),
	'enums.getHotelPropertyTypes': fiberaiSchemaEntry(
		'enums.getHotelPropertyTypes',
	),
	'enums.getIndustries': fiberaiSchemaEntry('enums.getIndustries'),
	'enums.getJobCategories': fiberaiSchemaEntry('enums.getJobCategories'),
	'enums.getLanguages': fiberaiSchemaEntry('enums.getLanguages'),
	'enums.getMetroAreas': fiberaiSchemaEntry('enums.getMetroAreas'),
	'enums.getNaicsCodes': fiberaiSchemaEntry('enums.getNaicsCodes'),
	'enums.getRegions': fiberaiSchemaEntry('enums.getRegions'),
	'enums.getSkills': fiberaiSchemaEntry('enums.getSkills'),
	'enums.getSubdivisions': fiberaiSchemaEntry('enums.getSubdivisions'),
	'enums.getTags': fiberaiSchemaEntry('enums.getTags'),
	'enums.getTechnologies': fiberaiSchemaEntry('enums.getTechnologies'),
	'enums.getTimeZones': fiberaiSchemaEntry('enums.getTimeZones'),
	'exclusions.addCompaniesToExclusionList': fiberaiSchemaEntry(
		'exclusions.addCompaniesToExclusionList',
	),
	'exclusions.addProspectsToExclusionList': fiberaiSchemaEntry(
		'exclusions.addProspectsToExclusionList',
	),
	'exclusions.createCompanyExclusionList': fiberaiSchemaEntry(
		'exclusions.createCompanyExclusionList',
	),
	'exclusions.createCompanyExclusionListFromAudience': fiberaiSchemaEntry(
		'exclusions.createCompanyExclusionListFromAudience',
	),
	'exclusions.createProspectExclusionList': fiberaiSchemaEntry(
		'exclusions.createProspectExclusionList',
	),
	'exclusions.createProspectExclusionListFromAudience': fiberaiSchemaEntry(
		'exclusions.createProspectExclusionListFromAudience',
	),
	'exclusions.deleteCompanyExclusionList': fiberaiSchemaEntry(
		'exclusions.deleteCompanyExclusionList',
	),
	'exclusions.deleteProspectExclusionList': fiberaiSchemaEntry(
		'exclusions.deleteProspectExclusionList',
	),
	'exclusions.getCompanyExclusionLists': fiberaiSchemaEntry(
		'exclusions.getCompanyExclusionLists',
	),
	'exclusions.getExcludedCompaniesForExclusionList': fiberaiSchemaEntry(
		'exclusions.getExcludedCompaniesForExclusionList',
	),
	'exclusions.getExcludedProspectsForExclusionList': fiberaiSchemaEntry(
		'exclusions.getExcludedProspectsForExclusionList',
	),
	'exclusions.getProspectExclusionLists': fiberaiSchemaEntry(
		'exclusions.getProspectExclusionLists',
	),
	'exclusions.removeCompanyFromExclusionList': fiberaiSchemaEntry(
		'exclusions.removeCompanyFromExclusionList',
	),
	'exclusions.removeProspectFromExclusionList': fiberaiSchemaEntry(
		'exclusions.removeProspectFromExclusionList',
	),
	'facebook.facebookCommentReplies': fiberaiSchemaEntry(
		'facebook.facebookCommentReplies',
	),
	'facebook.facebookGroupDetails': fiberaiSchemaEntry(
		'facebook.facebookGroupDetails',
	),
	'facebook.facebookGroupPosts': fiberaiSchemaEntry(
		'facebook.facebookGroupPosts',
	),
	'facebook.facebookPostComments': fiberaiSchemaEntry(
		'facebook.facebookPostComments',
	),
	'facebook.facebookPostDetails': fiberaiSchemaEntry(
		'facebook.facebookPostDetails',
	),
	'facebook.facebookPostTranscript': fiberaiSchemaEntry(
		'facebook.facebookPostTranscript',
	),
	'facebook.facebookProfile': fiberaiSchemaEntry('facebook.facebookProfile'),
	'facebook.facebookProfileEvents': fiberaiSchemaEntry(
		'facebook.facebookProfileEvents',
	),
	'facebook.facebookProfilePhotos': fiberaiSchemaEntry(
		'facebook.facebookProfilePhotos',
	),
	'facebook.facebookProfilePosts': fiberaiSchemaEntry(
		'facebook.facebookProfilePosts',
	),
	'facebook.facebookProfileReels': fiberaiSchemaEntry(
		'facebook.facebookProfileReels',
	),
	'facebook.facebookVideoSearch': fiberaiSchemaEntry(
		'facebook.facebookVideoSearch',
	),
	'github.githubLookupPoll': fiberaiSchemaEntry('github.githubLookupPoll'),
	'github.githubLookupTrigger': fiberaiSchemaEntry(
		'github.githubLookupTrigger',
	),
	'github.githubOrgContributors': fiberaiSchemaEntry(
		'github.githubOrgContributors',
	),
	'github.githubOrgContributorsPoll': fiberaiSchemaEntry(
		'github.githubOrgContributorsPoll',
	),
	'github.githubRepoContributors': fiberaiSchemaEntry(
		'github.githubRepoContributors',
	),
	'github.githubRepoForkers': fiberaiSchemaEntry('github.githubRepoForkers'),
	'github.githubRepoSearch': fiberaiSchemaEntry('github.githubRepoSearch'),
	'github.githubToLinkedInPolling': fiberaiSchemaEntry(
		'github.githubToLinkedInPolling',
	),
	'github.githubToLinkedInTrigger': fiberaiSchemaEntry(
		'github.githubToLinkedInTrigger',
	),
	'github.githubToLinkedinSingle': fiberaiSchemaEntry(
		'github.githubToLinkedinSingle',
	),
	'github.githubUserProfile': fiberaiSchemaEntry('github.githubUserProfile'),
	'github.githubUserRepoActivity': fiberaiSchemaEntry(
		'github.githubUserRepoActivity',
	),
	'googleMaps.checkSearch': fiberaiSchemaEntry('googleMaps.checkSearch'),
	'googleMaps.startSearch': fiberaiSchemaEntry('googleMaps.startSearch'),
	'googleMaps.googleMapsPlace': fiberaiSchemaEntry(
		'googleMaps.googleMapsPlace',
	),
	'googleMaps.googleMapsReviews': fiberaiSchemaEntry(
		'googleMaps.googleMapsReviews',
	),
	'googleMaps.googleMapsSearch': fiberaiSchemaEntry(
		'googleMaps.googleMapsSearch',
	),
	'googleMaps.pollSearch': fiberaiSchemaEntry('googleMaps.pollSearch'),
	'instagram.instagramPostComments': fiberaiSchemaEntry(
		'instagram.instagramPostComments',
	),
	'instagram.instagramPostDetails': fiberaiSchemaEntry(
		'instagram.instagramPostDetails',
	),
	'instagram.instagramProfile': fiberaiSchemaEntry(
		'instagram.instagramProfile',
	),
	'instagram.instagramUserPosts': fiberaiSchemaEntry(
		'instagram.instagramUserPosts',
	),
	'instagram.instagramUserReels': fiberaiSchemaEntry(
		'instagram.instagramUserReels',
	),
	'jobChanges.addProfilesToList': fiberaiSchemaEntry(
		'jobChanges.addProfilesToList',
	),
	'jobChanges.createJobChangeList': fiberaiSchemaEntry(
		'jobChanges.createJobChangeList',
	),
	'jobChanges.deleteJobChangeList': fiberaiSchemaEntry(
		'jobChanges.deleteJobChangeList',
	),
	'jobChanges.deleteProfilesFromJobChangeList': fiberaiSchemaEntry(
		'jobChanges.deleteProfilesFromJobChangeList',
	),
	'jobChanges.getJobChangeList': fiberaiSchemaEntry(
		'jobChanges.getJobChangeList',
	),
	'jobChanges.listAllJobChangeLists': fiberaiSchemaEntry(
		'jobChanges.listAllJobChangeLists',
	),
	'jobChanges.listAllProfilesFromJobChangeList': fiberaiSchemaEntry(
		'jobChanges.listAllProfilesFromJobChangeList',
	),
	'jobChanges.updateJobChangeList': fiberaiSchemaEntry(
		'jobChanges.updateJobChangeList',
	),
	'kitchenSink.kitchenSinkBulkCompany': fiberaiSchemaEntry(
		'kitchenSink.kitchenSinkBulkCompany',
	),
	'kitchenSink.kitchenSinkBulkProfile': fiberaiSchemaEntry(
		'kitchenSink.kitchenSinkBulkProfile',
	),
	'kitchenSink.kitchenSinkCompany': fiberaiSchemaEntry(
		'kitchenSink.kitchenSinkCompany',
	),
	'kitchenSink.kitchenSinkProfile': fiberaiSchemaEntry(
		'kitchenSink.kitchenSinkProfile',
	),
	'linkedinActivity.companyPostsLiveFetch': fiberaiSchemaEntry(
		'linkedinActivity.companyPostsLiveFetch',
	),
	'linkedinActivity.postCommentsLiveFetch': fiberaiSchemaEntry(
		'linkedinActivity.postCommentsLiveFetch',
	),
	'linkedinActivity.postReactionsLiveFetch': fiberaiSchemaEntry(
		'linkedinActivity.postReactionsLiveFetch',
	),
	'linkedinActivity.postSearchByKeywords': fiberaiSchemaEntry(
		'linkedinActivity.postSearchByKeywords',
	),
	'linkedinActivity.profileCommentsLiveFetch': fiberaiSchemaEntry(
		'linkedinActivity.profileCommentsLiveFetch',
	),
	'linkedinActivity.profilePostsLiveFetch': fiberaiSchemaEntry(
		'linkedinActivity.profilePostsLiveFetch',
	),
	'linkedinActivity.profileReactionsLiveFetch': fiberaiSchemaEntry(
		'linkedinActivity.profileReactionsLiveFetch',
	),
	'liveFetch.companyLiveEnrich': fiberaiSchemaEntry(
		'liveFetch.companyLiveEnrich',
	),
	'liveFetch.pollBatchLiveEnrich': fiberaiSchemaEntry(
		'liveFetch.pollBatchLiveEnrich',
	),
	'liveFetch.profileLiveEnrich': fiberaiSchemaEntry(
		'liveFetch.profileLiveEnrich',
	),
	'liveFetch.startBatchLiveEnrich': fiberaiSchemaEntry(
		'liveFetch.startBatchLiveEnrich',
	),
	'lookalikes.lookalikesBulkExportCsv': fiberaiSchemaEntry(
		'lookalikes.lookalikesBulkExportCsv',
	),
	'lookalikes.lookalikesBulkPoll': fiberaiSchemaEntry(
		'lookalikes.lookalikesBulkPoll',
	),
	'lookalikes.lookalikesBulkStart': fiberaiSchemaEntry(
		'lookalikes.lookalikesBulkStart',
	),
	'lookalikes.lookalikesSingle': fiberaiSchemaEntry(
		'lookalikes.lookalikesSingle',
	),
	'marketIntelligence.bookingProperty': fiberaiSchemaEntry(
		'marketIntelligence.bookingProperty',
	),
	'marketIntelligence.bookingSearch': fiberaiSchemaEntry(
		'marketIntelligence.bookingSearch',
	),
	'marketIntelligence.fetchRealEstateListings': fiberaiSchemaEntry(
		'marketIntelligence.fetchRealEstateListings',
	),
	'marketIntelligence.financialInstrumentLookup': fiberaiSchemaEntry(
		'marketIntelligence.financialInstrumentLookup',
	),
	'marketIntelligence.flightBookingOptions': fiberaiSchemaEntry(
		'marketIntelligence.flightBookingOptions',
	),
	'marketIntelligence.flightDeals': fiberaiSchemaEntry(
		'marketIntelligence.flightDeals',
	),
	'marketIntelligence.flightSearch': fiberaiSchemaEntry(
		'marketIntelligence.flightSearch',
	),
	'marketIntelligence.hotelProperty': fiberaiSchemaEntry(
		'marketIntelligence.hotelProperty',
	),
	'marketIntelligence.hotelSearch': fiberaiSchemaEntry(
		'marketIntelligence.hotelSearch',
	),
	'profileInfo.bulkProfilePic': fiberaiSchemaEntry(
		'profileInfo.bulkProfilePic',
	),
	'reddit.redditPostComments': fiberaiSchemaEntry('reddit.redditPostComments'),
	'reddit.redditSearch': fiberaiSchemaEntry('reddit.redditSearch'),
	'reddit.redditSubredditPosts': fiberaiSchemaEntry(
		'reddit.redditSubredditPosts',
	),
	'reddit.redditSubredditSearch': fiberaiSchemaEntry(
		'reddit.redditSubredditSearch',
	),
	'repairData.standardizeCompany': fiberaiSchemaEntry(
		'repairData.standardizeCompany',
	),
	'repairData.standardizeCompanyBulk': fiberaiSchemaEntry(
		'repairData.standardizeCompanyBulk',
	),
	'repairData.standardizeProfile': fiberaiSchemaEntry(
		'repairData.standardizeProfile',
	),
	'reverseLookup.hemLookup': fiberaiSchemaEntry('reverseLookup.hemLookup'),
	'reverseLookup.liteReverseEmailLookup': fiberaiSchemaEntry(
		'reverseLookup.liteReverseEmailLookup',
	),
	'reverseLookup.reverseEmailLookup': fiberaiSchemaEntry(
		'reverseLookup.reverseEmailLookup',
	),
	'reverseLookup.reversePhoneLookup': fiberaiSchemaEntry(
		'reverseLookup.reversePhoneLookup',
	),
	'savedSearch.createSavedSearch': fiberaiSchemaEntry(
		'savedSearch.createSavedSearch',
	),
	'savedSearch.getCurrentCompaniesInSavedSearch': fiberaiSchemaEntry(
		'savedSearch.getCurrentCompaniesInSavedSearch',
	),
	'savedSearch.getCurrentProfilesInSavedSearch': fiberaiSchemaEntry(
		'savedSearch.getCurrentProfilesInSavedSearch',
	),
	'savedSearch.getLatestSavedSearchRun': fiberaiSchemaEntry(
		'savedSearch.getLatestSavedSearchRun',
	),
	'savedSearch.getSavedSearch': fiberaiSchemaEntry(
		'savedSearch.getSavedSearch',
	),
	'savedSearch.getSavedSearchRun': fiberaiSchemaEntry(
		'savedSearch.getSavedSearchRun',
	),
	'savedSearch.getSavedSearchRunCompanies': fiberaiSchemaEntry(
		'savedSearch.getSavedSearchRunCompanies',
	),
	'savedSearch.getSavedSearchRunProfiles': fiberaiSchemaEntry(
		'savedSearch.getSavedSearchRunProfiles',
	),
	'savedSearch.getSavedSearchRunStatus': fiberaiSchemaEntry(
		'savedSearch.getSavedSearchRunStatus',
	),
	'savedSearch.listSavedSearch': fiberaiSchemaEntry(
		'savedSearch.listSavedSearch',
	),
	'savedSearch.listSavedSearchRuns': fiberaiSchemaEntry(
		'savedSearch.listSavedSearchRuns',
	),
	'savedSearch.manuallySpawnSavedSearchRun': fiberaiSchemaEntry(
		'savedSearch.manuallySpawnSavedSearchRun',
	),
	'savedSearch.skipNextSavedSearchRun': fiberaiSchemaEntry(
		'savedSearch.skipNextSavedSearchRun',
	),
	'savedSearch.undoSkipNextSavedSearchRun': fiberaiSchemaEntry(
		'savedSearch.undoSkipNextSavedSearchRun',
	),
	'savedSearch.updateSavedSearch': fiberaiSchemaEntry(
		'savedSearch.updateSavedSearch',
	),
	'search.combinedSearchCount': fiberaiSchemaEntry(
		'search.combinedSearchCount',
	),
	'search.companyCount': fiberaiSchemaEntry('search.companyCount'),
	'search.companySearch': fiberaiSchemaEntry('search.companySearch'),
	'search.jobPostingSearch': fiberaiSchemaEntry('search.jobPostingSearch'),
	'search.jobPostingSearchCount': fiberaiSchemaEntry(
		'search.jobPostingSearchCount',
	),
	'search.paginatedCombinedSearch': fiberaiSchemaEntry(
		'search.paginatedCombinedSearch',
	),
	'search.peopleSearch': fiberaiSchemaEntry('search.peopleSearch'),
	'search.peopleSearchCount': fiberaiSchemaEntry('search.peopleSearchCount'),
	'search.quickCompanyResolve': fiberaiSchemaEntry(
		'search.quickCompanyResolve',
	),
	'search.quickPersonResolve': fiberaiSchemaEntry('search.quickPersonResolve'),
	'socialMediaLookup.socialMediaLookupBatchPolling': fiberaiSchemaEntry(
		'socialMediaLookup.socialMediaLookupBatchPolling',
	),
	'socialMediaLookup.socialMediaLookupBatchTrigger': fiberaiSchemaEntry(
		'socialMediaLookup.socialMediaLookupBatchTrigger',
	),
	'socialMediaLookup.socialMediaLookupPolling': fiberaiSchemaEntry(
		'socialMediaLookup.socialMediaLookupPolling',
	),
	'socialMediaLookup.socialMediaLookupTrigger': fiberaiSchemaEntry(
		'socialMediaLookup.socialMediaLookupTrigger',
	),
	'socialMediaLookup.twitterHandleToLinkedinUrl': fiberaiSchemaEntry(
		'socialMediaLookup.twitterHandleToLinkedinUrl',
	),
	'stealth.stealthFoundersCount': fiberaiSchemaEntry(
		'stealth.stealthFoundersCount',
	),
	'stealth.stealthFoundersSearch': fiberaiSchemaEntry(
		'stealth.stealthFoundersSearch',
	),
	'tiktok.tiktokCommentReplies': fiberaiSchemaEntry(
		'tiktok.tiktokCommentReplies',
	),
	'tiktok.tiktokPopularSongs': fiberaiSchemaEntry('tiktok.tiktokPopularSongs'),
	'tiktok.tiktokProfile': fiberaiSchemaEntry('tiktok.tiktokProfile'),
	'tiktok.tiktokSearchHashtag': fiberaiSchemaEntry(
		'tiktok.tiktokSearchHashtag',
	),
	'tiktok.tiktokSearchKeyword': fiberaiSchemaEntry(
		'tiktok.tiktokSearchKeyword',
	),
	'tiktok.tiktokSearchUsers': fiberaiSchemaEntry('tiktok.tiktokSearchUsers'),
	'tiktok.tiktokSongDetails': fiberaiSchemaEntry('tiktok.tiktokSongDetails'),
	'tiktok.tiktokSongVideos': fiberaiSchemaEntry('tiktok.tiktokSongVideos'),
	'tiktok.tiktokTrendingFeed': fiberaiSchemaEntry('tiktok.tiktokTrendingFeed'),
	'tiktok.tiktokUnifiedSearch': fiberaiSchemaEntry(
		'tiktok.tiktokUnifiedSearch',
	),
	'tiktok.tiktokUserFollowers': fiberaiSchemaEntry(
		'tiktok.tiktokUserFollowers',
	),
	'tiktok.tiktokUserFollowing': fiberaiSchemaEntry(
		'tiktok.tiktokUserFollowing',
	),
	'tiktok.tiktokUserVideos': fiberaiSchemaEntry('tiktok.tiktokUserVideos'),
	'tiktok.tiktokVideoComments': fiberaiSchemaEntry(
		'tiktok.tiktokVideoComments',
	),
	'tiktok.tiktokVideoDetails': fiberaiSchemaEntry('tiktok.tiktokVideoDetails'),
	'tiktok.tiktokVideoTranscript': fiberaiSchemaEntry(
		'tiktok.tiktokVideoTranscript',
	),
	'tracker.addTrackerCompanies': fiberaiSchemaEntry(
		'tracker.addTrackerCompanies',
	),
	'tracker.addTrackerPeople': fiberaiSchemaEntry('tracker.addTrackerPeople'),
	'tracker.createTrackerCompanyList': fiberaiSchemaEntry(
		'tracker.createTrackerCompanyList',
	),
	'tracker.createTrackerPersonList': fiberaiSchemaEntry(
		'tracker.createTrackerPersonList',
	),
	'tracker.deleteTrackerCompanyList': fiberaiSchemaEntry(
		'tracker.deleteTrackerCompanyList',
	),
	'tracker.deleteTrackerPersonList': fiberaiSchemaEntry(
		'tracker.deleteTrackerPersonList',
	),
	'tracker.fireTrackerDummy': fiberaiSchemaEntry('tracker.fireTrackerDummy'),
	'tracker.getTrackerCompanyList': fiberaiSchemaEntry(
		'tracker.getTrackerCompanyList',
	),
	'tracker.getTrackerOverview': fiberaiSchemaEntry(
		'tracker.getTrackerOverview',
	),
	'tracker.getTrackerPersonList': fiberaiSchemaEntry(
		'tracker.getTrackerPersonList',
	),
	'tracker.getTrackerPricingTiers': fiberaiSchemaEntry(
		'tracker.getTrackerPricingTiers',
	),
	'tracker.listAvailableTrackerRules': fiberaiSchemaEntry(
		'tracker.listAvailableTrackerRules',
	),
	'tracker.listTrackerCompanyLists': fiberaiSchemaEntry(
		'tracker.listTrackerCompanyLists',
	),
	'tracker.listTrackerPersonLists': fiberaiSchemaEntry(
		'tracker.listTrackerPersonLists',
	),
	'tracker.listTrackerSignals': fiberaiSchemaEntry(
		'tracker.listTrackerSignals',
	),
	'tracker.listTrackerUnresolvedIdentifiers': fiberaiSchemaEntry(
		'tracker.listTrackerUnresolvedIdentifiers',
	),
	'tracker.previewTrackerSignal': fiberaiSchemaEntry(
		'tracker.previewTrackerSignal',
	),
	'tracker.refreshTrackerCompanyList': fiberaiSchemaEntry(
		'tracker.refreshTrackerCompanyList',
	),
	'tracker.refreshTrackerPersonList': fiberaiSchemaEntry(
		'tracker.refreshTrackerPersonList',
	),
	'tracker.removeTrackerCompanies': fiberaiSchemaEntry(
		'tracker.removeTrackerCompanies',
	),
	'tracker.removeTrackerPeople': fiberaiSchemaEntry(
		'tracker.removeTrackerPeople',
	),
	'tracker.rescheduleTrackerCompanyList': fiberaiSchemaEntry(
		'tracker.rescheduleTrackerCompanyList',
	),
	'tracker.rescheduleTrackerPersonList': fiberaiSchemaEntry(
		'tracker.rescheduleTrackerPersonList',
	),
	'tracker.updateTrackerCompanyList': fiberaiSchemaEntry(
		'tracker.updateTrackerCompanyList',
	),
	'tracker.updateTrackerEntityLimit': fiberaiSchemaEntry(
		'tracker.updateTrackerEntityLimit',
	),
	'tracker.updateTrackerPersonList': fiberaiSchemaEntry(
		'tracker.updateTrackerPersonList',
	),
	'typeaheads.companyTypeahead': fiberaiSchemaEntry(
		'typeaheads.companyTypeahead',
	),
	'typeaheads.jobTitleRewrite': fiberaiSchemaEntry(
		'typeaheads.jobTitleRewrite',
	),
	'typeaheads.locationTypeahead': fiberaiSchemaEntry(
		'typeaheads.locationTypeahead',
	),
	'typeaheads.skillsTypeahead': fiberaiSchemaEntry(
		'typeaheads.skillsTypeahead',
	),
	'validation.emailBounceDetection': fiberaiSchemaEntry(
		'validation.emailBounceDetection',
	),
	'validation.validatePhoneNumber': fiberaiSchemaEntry(
		'validation.validatePhoneNumber',
	),
	'webResearch.webpageScreenshot': fiberaiSchemaEntry(
		'webResearch.webpageScreenshot',
	),
	'webhooks.deleteWebhookEndpoint': fiberaiSchemaEntry(
		'webhooks.deleteWebhookEndpoint',
	),
	'webhooks.getWebhookEndpoint': fiberaiSchemaEntry(
		'webhooks.getWebhookEndpoint',
	),
	'webhooks.listWebhookEndpoints': fiberaiSchemaEntry(
		'webhooks.listWebhookEndpoints',
	),
	'webhooks.listWebhookEventTypes': fiberaiSchemaEntry(
		'webhooks.listWebhookEventTypes',
	),
	'webhooks.sendTestWebhookEvent': fiberaiSchemaEntry(
		'webhooks.sendTestWebhookEvent',
	),
	'webhooks.updateWebhookEndpoint': fiberaiSchemaEntry(
		'webhooks.updateWebhookEndpoint',
	),
	'x.twitterProfile': fiberaiSchemaEntry('x.twitterProfile'),
	'x.twitterSearch': fiberaiSchemaEntry('x.twitterSearch'),
	'x.twitterTweetDetails': fiberaiSchemaEntry('x.twitterTweetDetails'),
	'x.twitterTweetQuotes': fiberaiSchemaEntry('x.twitterTweetQuotes'),
	'x.twitterTweetReplies': fiberaiSchemaEntry('x.twitterTweetReplies'),
	'x.twitterTweetRetweeters': fiberaiSchemaEntry('x.twitterTweetRetweeters'),
	'x.twitterUserFollowers': fiberaiSchemaEntry('x.twitterUserFollowers'),
	'x.twitterUserFollowing': fiberaiSchemaEntry('x.twitterUserFollowing'),
	'x.twitterUserMentions': fiberaiSchemaEntry('x.twitterUserMentions'),
	'x.twitterUserTweets': fiberaiSchemaEntry('x.twitterUserTweets'),
	'yelp.yelpPlace': fiberaiSchemaEntry('yelp.yelpPlace'),
	'yelp.yelpReviews': fiberaiSchemaEntry('yelp.yelpReviews'),
	'yelp.yelpSearch': fiberaiSchemaEntry('yelp.yelpSearch'),
	'youtube.youtubeChannel': fiberaiSchemaEntry('youtube.youtubeChannel'),
	'youtube.youtubeSearch': fiberaiSchemaEntry('youtube.youtubeSearch'),
	'youtube.youtubeTranscript': fiberaiSchemaEntry('youtube.youtubeTranscript'),
	'youtube.youtubeVideoComments': fiberaiSchemaEntry(
		'youtube.youtubeVideoComments',
	),
	'youtube.youtubeVideoDetails': fiberaiSchemaEntry(
		'youtube.youtubeVideoDetails',
	),
} satisfies RequiredPluginEndpointSchemas<typeof fiberaiEndpointsNested>;

export const fiberaiEndpointMeta = {
	'repairData.downloadMosaic': {
		riskLevel: 'read',
		description:
			'Download a completed Mosaic run\u2019s CSV or summary report by run ID. Free. The temporary URL stays server-side. Returns at most 25 MiB.',
	},
	'repairData.pollMosaic': {
		riskLevel: 'read',
		description:
			'Read a Mosaic run\u2019s status and counts by run ID. Free. Retrieve a completed file via repairData.downloadMosaic.',
	},
	'repairData.startMosaic': {
		riskLevel: 'destructive',
		description:
			'Start file repair with a public HTTPS source of at most 50 MiB. Corsair sends a maximum of 25 billable rows. At published rates each row costs 10 credits plus up to 5 for contact channels and 1 for company details, up to 400 credits. The org\u2019s one-time 1,000-row free trial applies to its first run whatever the size, so a 25-row first run uses it up. Poll repairData.pollMosaic.',
	},
	'account.buyCredits': {
		riskLevel: 'destructive',
		description:
			'Purchase additional credits for your organization. Saved-card purchases cost $20.00 per 1,000 credits on a subscription, or $30.00 per 1,000 credits on a pay-as-you-go plan. A one-time payment authorization charges the pay-as-you-go rate. This endpoint immediately charges real money. Confirm with a human operator before calling it from an agent. No credits charged.',
	},
	'account.getAutoTopupSettings': {
		riskLevel: 'read',
		description:
			"Get the organization's auto top-up configuration. When configured is false, no auto top-up settings exist yet. No credits charged.",
	},
	'account.getBillingHistory': {
		riskLevel: 'read',
		description:
			'Returns your purchase history — top-ups, auto top-ups, and subscription billing cycles — newest first. Each entry reports whether the purchase succeeded: completed entries include the credits added, the amount paid where available, and the payment IDs so you can reconcile against your own billing records; failed entries include the amount they attempted to charge and the failure reason. Use the optional date range to bound long histories; ranges are capped at two years per call. No credits charged.',
	},
	'account.getOrgCredits': {
		riskLevel: 'read',
		description: 'Get credits for an organization. No credits charged.',
	},
	'account.getRateLimits': {
		riskLevel: 'read',
		description:
			'Returns the effective rate limits for all API endpoints for your organization. If your organization has custom rate limits on any endpoint, those are reflected here. No credits charged.',
	},
	'account.getUsageStats': {
		riskLevel: 'read',
		description:
			'Returns your credit usage broken down into time buckets, in ascending order, with the credits charged, the credits refunded, and the number of API calls in each bucket. Split each bucket per API key with `groupBy`, or scope to one key with `apiKeyHash`. All timestamps and bucket boundaries are UTC. No credits charged.',
	},
	'account.updateAutoTopupSettings': {
		riskLevel: 'destructive',
		description:
			"Update the organization's auto top-up configuration. Enabling auto top-up will automatically charge your organization's saved payment method via Stripe when your credit balance falls below the configured threshold. AI agents should confirm with a human operator before enabling this feature. No credits charged.",
	},
	'agenticSearch.multiSourceSearch': {
		riskLevel: 'read',
		description:
			'AI-powered natural language search across multiple sources (LinkedIn, Google Maps, web, and more). Ideal for local business search where companies/employees have spotty web or LinkedIn presence.\n\n**Pagination flow:**\n\n1. **First page** — send `{ search: { request: "initial", query: "...", pageSize: 10 } }`. The `pageSize` you choose here is locked for the entire session.\n2. **Subsequent pages** — send `{ search: { request: "subsequent", cursor: "<nextCursor>" } }`.\n3. When `nextCursor` is `null` in the response, there are no more results. Credits are charged after the search completes based on results: 2 credits per company found and 2 credits per prospect found. Each query resolves to either companies or prospects, so only one rate applies per page.',
	},
	'agenticSearch.nlpSearchParse': {
		riskLevel: 'read',
		description:
			'Parses a natural language query into structured search parameters without executing the search.\n\nUse the returned `suggestedAction` to determine your next step:\n- `combinedSearch`: pass `parsedParams.companySearchParams` and `parsedParams.profileSearchParams` to POST /v1/combined-search/paginated\n- `companySearch`: pass `parsedParams.companySearchParams` to POST /v1/company-search\n- `profileSearch`: pass `parsedParams.profileSearchParams` to POST /v1/combined-search/paginated (with only profileConfig)\n- `personLookup`: use the `parsedParams.persons` array with POST /v1/person-lookup/enrich (one call per person)\n- `companyLookup`: use the `parsedParams.companies` array with POST /v1/company-lookup/enrich (one call per company)\n- `none`: query could not be interpreted\n\nAlternatively, use POST /v1/nlp-search/run to parse and execute in a single call. 2 credits per request.',
	},
	'agenticSearch.slushieRun': {
		riskLevel: 'read',
		description:
			"Takes free-form text (e.g., 'Senior Product Managers at Series A FinTech startups in New York') and returns matching companies or people. The API determines the result type based on query interpretation — company-specific queries return companies, everything else returns people. Supports cursor-based pagination via a single pageToken. Fixed costs per request (first page only):\n• 2 credits for AI search interpretation\n\nVariable costs per result:\n• 1 credits per company returned\n• 1 credits per profile returned.",
	},
	'aiResearch.domainLookupPolling': {
		riskLevel: 'read',
		description: 'Poll for the results of a domain lookup task.',
	},
	'aiResearch.domainLookupTrigger': {
		riskLevel: 'destructive',
		description:
			"Find a company's domain and email domains using a variety of parameters such as company name, country, state, city, address, other context, and description. NOTE: Estimated time to complete 150 companies is an hour. 3 credits per company. The plugin caps each call at 25 entries. Cost: up to 75 credits.",
	},
	'aiResearch.pollLocalBusinessSearch': {
		riskLevel: 'read',
		description:
			'Poll Local Business Agent search results for a given researchRunId.',
	},
	'aiResearch.startLocalBusinessSearch': {
		riskLevel: 'destructive',
		description:
			'Search for local businesses and grab contact details. Results are polled asynchronously via the returned researchRunId.  Estimated completion: 1800 seconds. 4 credits per company. The plugin caps each call at 25 entries. Cost: up to 100 credits.',
	},
	'apiKey.getAllApiKeys': {
		riskLevel: 'read',
		description:
			"List all API keys for your organization, including each key's name, prefix, expiration, and per-key credit usage. The secret value of a key is only shown once at creation and is never returned here. First-time users: create your initial API key at https://app.fiber.ai or via POST /v1/account/send-otp + verify-otp. This endpoint manages keys once you have one. No credits charged.",
	},
	'apiKey.getCurrentApiKey': {
		riskLevel: 'read',
		description:
			'Return details about an API key, including its name, prefix, expiration, and per-key credit usage. Acts on the key that authenticates this request unless target is OTHER. First-time users: create your initial API key at https://app.fiber.ai or via POST /v1/account/send-otp + verify-otp. This endpoint manages keys once you have one. No credits charged.',
	},
	'apiKey.resetApiKeyUsage': {
		riskLevel: 'destructive',
		description:
			"Reset an API key's lifetime usage back to zero. Acts on the key that authenticates this request unless target is OTHER. Use this after raising a key's limit, or to give a key a fresh allowance without changing its ceiling. First-time users: create your initial API key at https://app.fiber.ai or via POST /v1/account/send-otp + verify-otp. This endpoint manages keys once you have one. No credits charged.",
	},
	'apiKey.revokeCurrentApiKey': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Permanently revoke an API key. Acts on the key that authenticates this request unless target is OTHER. The key stops working immediately and cannot be restored. Create a replacement sandbox key via POST /v1/api-keys/create-sandbox, or a live key from the dashboard, before revoking a key that is still in use. First-time users: create your initial API key at https://app.fiber.ai or via POST /v1/account/send-otp + verify-otp. This endpoint manages keys once you have one. No credits charged.',
	},
	'apiKey.updateApiKeyExpiration': {
		riskLevel: 'destructive',
		description:
			'Change the expiration of an API key. Acts on the key that authenticates this request unless target is OTHER. Choose set to pin an absolute date, extend or prepone to move the date by a number of days, or remove to make the key never expire. Once a key expires it can no longer authenticate. First-time users: create your initial API key at https://app.fiber.ai or via POST /v1/account/send-otp + verify-otp. This endpoint manages keys once you have one. No credits charged.',
	},
	'apiKey.updateApiKeyLimit': {
		riskLevel: 'destructive',
		description:
			"Change a credit limit of an API key: its lifetime limit (default), its daily limit (resets at midnight UTC), or its weekly limit (resets Monday at midnight UTC), chosen with window. Acts on the key that authenticates this request unless target is OTHER. Use set to pin an absolute limit, increase or decrease to adjust it by a number of credits, multiply or divide to scale it, or remove to drop the limit. Once a key's usage reaches a limit, charged requests are rejected until that limit resets, is raised, or is removed. A daily or weekly limit change can take up to 30 seconds to apply everywhere. First-time users: create your initial API key at https://app.fiber.ai or via POST /v1/account/send-otp + verify-otp. This endpoint manages keys once you have one. No credits charged.",
	},
	'apiRequests.listApiRequests': {
		riskLevel: 'read',
		description:
			"List the API requests your organization has made, newest first, with the parameters you sent and how each call turned out. Use it to answer 'what did my agent actually run?' — debugging a failed run, auditing usage, or quoting an `errorCode` in a support request. Each entry also carries the credits that call charged or refunded and the API key that made it, so you can reconcile individual requests against your credit balance. Filter by time range, route, method, status code, or error code, and page through results with `cursor`. History is retained for 14 days; anything older has been purged. Response bodies are not returned — only the request side of each call. No credits charged. Results can include logged request inputs such as contact details submitted in prior calls. Credits charged is null for requests without a billing record. API key information is null when a call was rejected before authentication.",
	},
	'audiences.buildAudience': {
		riskLevel: 'destructive',
		description:
			'Triggers the audience building process. This runs a company and prospect search based on the configured search parameters and saves results to the database. The build runs asynchronously - use the get-audience-status endpoint to poll for completion. Status transitions: DRAFT → BUILDING → NORMAL (success) or FAILED (error). Credits are charged after the build completes based on results: 1 credit per company and 1 credit per profile found, and the plugin can send no cap, so the worst case is every match. Count the matches with search.combinedSearchCount (2 credits) before starting.',
	},
	'audiences.createAudience': {
		riskLevel: 'write',
		description:
			'Creates a new audience in DRAFT status. After creation, use the update-search-params endpoint to set filters, then use the build endpoint to populate the audience with companies and prospects. No credits charged.',
	},
	'audiences.deleteAudience': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Archives an audience by hiding it from the user. The audience and its data are preserved for audit trail and enrichment history. Audiences that are currently BUILDING cannot be archived. No credits charged.',
	},
	'audiences.estimateEnrichmentCost': {
		riskLevel: 'read',
		description:
			'Estimates the credit cost for an audience enrichment run before triggering it. Returns detailed breakdown by operation type (Sales Navigator, live enrichment, contact enrichment, validation) and estimated completion time. This endpoint is free and does not charge any credits. No credits charged.',
	},
	'audiences.exportCompanies': {
		riskLevel: 'destructive',
		description:
			'Triggers CSV export of companies in an audience. Fiber sends the CSV export links to the required userEmail when the export completes. Export quota limits apply per usage period. No credits charged.',
	},
	'audiences.exportProspects': {
		riskLevel: 'destructive',
		description:
			'Triggers CSV export of prospects (people) in an audience. Fiber sends the CSV export links to the required userEmail when the export completes. Export quota limits apply per usage period. Optionally filter to only export prospects with verified emails or phones. No credits charged.',
	},
	'audiences.getAudienceCompanies': {
		riskLevel: 'read',
		description:
			'Gets the companies in an audience with pagination. Use the nextCursor from the response to fetch the next page. No credits charged.',
	},
	'audiences.getAudienceProspects': {
		riskLevel: 'read',
		description:
			'Gets the prospects (people) in an audience with pagination. Use the nextCursor from the response to fetch the next page. No credits charged.',
	},
	'audiences.getAudienceStatus': {
		riskLevel: 'read',
		description:
			'Gets the status and basic statistics of an audience. Use this to poll for build completion after triggering a build. Status values: DRAFT (waiting for configuration), BUILDING (search in progress), NORMAL (ready to use), FAILED (build failed). No credits charged.',
	},
	'audiences.getEnrichmentStatus': {
		riskLevel: 'read',
		description:
			'Gets the current status of an audience enrichment run. Returns progress information including current stage, progress percentage, completed steps, and remaining steps. Use this endpoint to poll for enrichment completion. No credits charged.',
	},
	'audiences.listAudiences': {
		riskLevel: 'read',
		description:
			'Lists all audiences for your organization. Returns basic info and counts for each audience. Only visible audiences are returned (hidden system audiences are excluded). No credits charged.',
	},
	'audiences.triggerEnrichment': {
		riskLevel: 'destructive',
		description:
			'Triggers the audience enrichment process. This runs company and prospect enrichment (live data, Sales Navigator, contact details) based on the configured enrichment types. The enrichment runs asynchronously - use the get-enrichment-status endpoint to poll for completion. Credits are charged immediately based on the estimated cost. Credits are charged immediately: 2 per work email, 2 per personal email, 3 per phone number, 1 per prospect live enrichment.',
	},
	'audiences.updateAudience': {
		riskLevel: 'write',
		description:
			'Renames an audience. The audience can be renamed in any status, and renaming does not change its search parameters, companies, or prospects. Returns the audience ID, its new name, and when it was updated. No credits charged.',
	},
	'audiences.updateAudienceSearchParams': {
		riskLevel: 'write',
		description:
			'Updates the search parameters (filters) for an audience. You can set company filters (e.g., industry, headcount) and prospect filters (e.g., job title, location). This endpoint converts the API-friendly search parameters into the internal format used by the search engine. The audience must be in DRAFT status. The plugin refuses empty filters, which would match the whole database at build time. No credits charged.',
	},
	'blueCollarJobs.blueCollarJobsSearch': {
		riskLevel: 'read',
		description:
			'Search blue collar and trade job postings. Ideal for finding service, manufacturing, trades, and other non-desk positions. Currently US-only. Supports search by company, job title/keyword, and location. Supports pagination via nextPageToken. 2 credits per search.',
	},
	'blueCollarJobs.blueCollarResolveCompany': {
		riskLevel: 'read',
		description:
			'Resolve a company to the identifier used for searching their blue collar job listings on boards such as Indeed. Provide a company name, a website domain or URL, or both for best results. Use the returned slug in the companySlug field of the blue collar jobs search endpoint. 2 credits per resolution attempt.',
	},
	'companyInfo.bulkCompanyLogos': {
		riskLevel: 'read',
		description:
			'Look up logos for up to 25 companies by domain, LinkedIn URL or organization ID. The maximum is 8.25 credits at 0.33 credits per logo found.',
	},
	'companyInfo.companyLogo': {
		riskLevel: 'read',
		description:
			'Get the logo for a single company. Accepts a LinkedIn company URL, slug, numeric organization ID, or domain — the format is auto-detected. You are charged only when a logo is found. 0.33 credits per company logo found.',
	},
	'companyInfo.getCompanyRevenue': {
		riskLevel: 'read',
		description:
			"Fetches the most recent annual revenue estimate for a company. Identify the company by its LinkedIn company URL or organization ID; at least one is required. You aren't charged when the company or its revenue estimate isn't found. 4 credits per company lookup.",
	},
	'companyInfo.getDepartmentSize': {
		riskLevel: 'read',
		description:
			'Counts how many current employees at a company fall into each department you define. Unlike the depth-chart endpoint, this Synchronous endpoint provides immediate results without waiting for background job generation. You supply the job titles that define each department (no seniority is considered), and every current employee is counted — not just a sample. This endpoint performs a headcount snapshot for direct, actionable data. 2 credits per company.',
	},
	'companyInfo.getScoutingReport': {
		riskLevel: 'read',
		description:
			'Generates a comprehensive scouting report for a company including news, founders, funding, media links, and historical headcount. This endpoint may take 1-2 minutes to respond as it gathers data from multiple sources — please set a generous client timeout (at least 120 seconds). 6 credits per scouting report.',
	},
	'companyInfo.getTalentFlow': {
		riskLevel: 'read',
		description:
			"Visualizes talent movement at a company. Use 'joiners' to see where a company is hiring from — which competitors, universities, and regions it pulls talent from during the time window. Use 'leavers' to see where a company's alumni are going — which companies or startups are attracting its former employees. Set renderImage.enabled to also generate a shareable talent-flow graphic image covering both joiners and leavers, hosted at the URL returned in the graphic field. Processes up to 10,000 profiles per request. Large companies may take up to two minutes to analyze. 5 credits per talent flow report.",
	},
	'companyInfo.getTalentFlowRivals': {
		riskLevel: 'read',
		description:
			'Given a company, find the companies where most of its talent is heading to or coming from, in both directions. For instance, company A might have gained N people from company X but lost M people to them in a given window. Reports the two-way head-to-head flow for the most important sources and destinations of the chosen firm. Processes up to 10,000 profiles per direction. Large companies may take up to four minutes to analyze. 5 credits per talent flow report.',
	},
	'companyInfo.listCompanyRankings': {
		riskLevel: 'read',
		description:
			'Download a ranked company list edition (for example the most recent Fortune 500), including rank, domain, financials, and headcount for every company. Optionally restrict the download to an inclusive rank range. 1 credit per company returned.',
	},
	'companyInfo.pollDepthChart': {
		riskLevel: 'read',
		description:
			'Retrieves the employee breakdown started by the `depth-chart/start` endpoint. Pass the report ID you received when you started the report. Returns the current status and, once complete, numerical counts of employees grouped by department, seniority, or both, plus a printable markdown summary in tabular format — useful for CLI output or for LLMs building reports. Returns summary stats per bucket, not the individual people in each bucket. No credits charged.',
	},
	'companyInfo.startDepthChart': {
		riskLevel: 'destructive',
		description:
			"Generates a breakdown of the number of employees at a given company by department/function (Engineering, Sales, Marketing, etc.), seniority (Junior through Executive), or both. This helps answer questions like, 'how many senior engineers does this company have?'. Asynchronous; use the polling endpoint to get your results. Processes up to 10,000 employees per report. This is a more thorough alternative to guessing a company's internal org chart. 8 credits per depth chart report.",
	},
	'contactDetails.basicWorkEmailReveal': {
		riskLevel: 'read',
		description:
			"Finds a work email from a person's name and company information without requiring a LinkedIn profile. Useful when the person is not on LinkedIn. 1 credit per lite email reveal.",
	},
	'contactDetails.cancelBatchContactDetails': {
		riskLevel: 'destructive',
		description:
			'Cancels a batch contact details job that is in progress. Profiles not yet delivered — queued or in-flight — are cancelled and refunded immediately at the requested bundle price. Profiles already delivered before the cancel are charged for and remain available via the poll endpoint.',
	},
	'contactDetails.instantContactReveal': {
		riskLevel: 'read',
		description:
			'Fast contact lookup that returns emails and phone numbers already on file for the person. Does not perform additional discovery or re-verify addresses at request time, so yield is lower than other contact-reveal endpoints and validationStatus may be unknown. Accepts a LinkedIn profile identifier or a name plus company domain. 1 credit per instant email reveal + 1 credit per instant phone reveal.',
	},
	'contactDetails.liteContactReveal': {
		riskLevel: 'read',
		description:
			'Low-cost contact reveal path that searches for emails and phone numbers. Compared with other contact reveal endpoints, this endpoint is priced lower but has lower yield (it may miss contacts that other endpoints can find). 1 credit per lite email reveal + 2 credits per lite phone reveal.',
	},
	'contactDetails.pollBatchContactDetails': {
		riskLevel: 'read',
		description:
			"Polls a batch contact details task. Returns partial results as they complete. Call this endpoint repeatedly until the 'done' field is true. Use the task ID returned from the 'Start batch contact details' endpoint.",
	},
	'contactDetails.pollExhaustiveContactEnrichmentResult': {
		riskLevel: 'read',
		description:
			'Polls the status of an exhaustive contact reveal task. Pass the task ID returned by /contact-details/exhaustive/start. Exhaustive reveal is our slowest, maximum-coverage endpoint — expect the full run to take roughly 2–3 minutes (most tasks finish sooner). Poll every 15–30 seconds until done is true. If you need fast results, use /contact-details/turbo/sync, /contact-details/single, or /contact-details/lite instead. Returns the current status and, once complete, the full set of discovered emails and phone numbers. Includes both high-quality emails and low-quality emails (risky/undeliverable). Low-quality emails failed our internal validation checks and should be filtered out before use, but are included for transparency.',
	},
	'contactDetails.premiumPhoneReveal': {
		riskLevel: 'read',
		description:
			'Find and verify phone numbers for a LinkedIn profile using multiple data sources. 5 credits per request.',
	},
	'contactDetails.startBatchContactDetails': {
		riskLevel: 'destructive',
		description:
			'Starts fetching contact details for multiple people in batch. This is an asynchronous task; use the polling endpoint to check progress and get results. Pay only for the data you request:\n• 5 credits for all phone numbers AND all emails\n• 2 credits for work email only\n• 2 credits for personal email only\n• 3 credits for phone only. The plugin caps each call at 25 entries. Cost: up to 125 credits for 25 people using all contact types.',
	},
	'contactDetails.syncBudgetedContactReveal': {
		riskLevel: 'read',
		description:
			"Return a person's work email, personal email, and/or phone number, guaranteed to finish within your specified time window. You can pick how deep in our 'waterfall' we go; higher depths increase yield but will cost more. This is a beta endpoint, but we recommend trying it over the other contact reveal endpoints. Only delivered items are billed — nothing delivered means nothing charged. Prices by depth:\n• instant — 1 credit(s) per email type, 1 if phone numbers are delivered.\n• quick — 1 credit(s) per email type, 2 if phone numbers are delivered.\n• medium — flat bundle: 5 credit(s) for emails + phone, 3 all emails, 2 work email only, 2 personal email only, 3 phone only, 5 work email + phone, 5 personal email + phone.\n• thorough — flat bundle: 7 credit(s) for emails + phone, 5 all emails, 3 work email only, 3 personal email only, 5 phone only, 8 work email + phone, 8 personal email + phone.\n• intensive — flat bundle: 12 credit(s) for emails + phone, 8 all emails, 5 work email only, 5 personal email only, 7 phone only, 12 work email + phone, 12 personal email + phone.\n• ultimate — flat bundle: 28 credit(s) for emails + phone, 12 all emails, 8 work email only, 8 personal email only, 20 phone only, 28 work email + phone, 28 personal email + phone.",
	},
	'contactDetails.syncQuickContactReveal': {
		riskLevel: 'read',
		description:
			'Standard synchronous contact reveal — the best balance of speed, cost, and coverage. Accepts a LinkedIn profile URL, slug, Sales Navigator URN, or numeric LinkedIn user ID; profile details are resolved automatically. For faster results at a higher credit cost, use the /contact-details/turbo/sync endpoint. For maximum coverage (async, slower, higher cost), use the /contact-details/exhaustive/start endpoint. Pay only for the data you request:\n• 5 credits for all phone numbers AND all emails\n• 2 credits for work email only\n• 2 credits for personal email only\n• 3 credits for phone only\n• 3 credits for all emails.',
	},
	'contactDetails.syncTurboContactEnrichment': {
		riskLevel: 'read',
		description:
			'Fastest synchronous contact reveal — optimized for speed at a higher credit cost. Uses a premium enrichment stack for the lowest possible latency. For a cheaper option with slightly longer response times, use the standard /contact-details/single endpoint. For maximum coverage (async, slower), use the /contact-details/exhaustive/start endpoint. Pay only for the data you request:\n• 7 credits for all phone numbers AND all emails\n• 3 credits for work email only\n• 3 credits for personal email only\n• 5 credits for phone only\n• 5 credits for all emails.',
	},
	'contactDetails.triggerExhaustiveContactEnrichment': {
		riskLevel: 'destructive',
		description:
			'Maximum-coverage contact reveal — runs multiple enrichment sources in parallel for the highest yield. This is our SLOWEST endpoint by design: expect to wait roughly 2–3 minutes for results. This is an asynchronous operation — call it to start the task, then poll /contact-details/exhaustive/poll with the returned task ID every 15–30 seconds. Do NOT use this endpoint in time-sensitive flows. If speed matters, use /contact-details/turbo/sync (fastest), /contact-details/single (balanced), or /contact-details/lite (cheapest) instead — exhaustive is for when maximum coverage is worth the wait. Pay only for the data you request (exhaustive mode):\n• 12 credits for all phone numbers AND all emails\n• 5 credits for work email only\n• 5 credits for personal email only\n• 4 credits for phone only\n• 9 credits for all emails.',
	},
	'enums.getAccelerators': {
		riskLevel: 'read',
		description:
			'Get a list of all accelerators with their metadata, total company counts, and statistics broken down by batch and year. Useful for filtering accelerator data in search APIs. No credits charged.',
	},
	'enums.getFlightRegions': {
		riskLevel: 'read',
		description:
			'List every supported `X-` flight region alias along with its metro name and the IATA airport codes it covers. Pass `apiCode` as `departureAirports` / `arrivalAirports` in `marketIntelligence.flightSearch` to search across an entire metro area in one call. No credits charged.',
	},
	'enums.getHotelAmenities': {
		riskLevel: 'read',
		description:
			'List supported hotel amenity filter identifiers for use in `amenities` on POST /v1/hotels/search. No credits charged.',
	},
	'enums.getHotelBrands': {
		riskLevel: 'read',
		description:
			'List supported hotel brand filter identifiers for use in `brands` on POST /v1/hotels/search. No credits charged.',
	},
	'enums.getHotelPropertyTypes': {
		riskLevel: 'read',
		description:
			'List supported hotel property type filter identifiers for use in `propertyTypes` on POST /v1/hotels/search. No credits charged.',
	},
	'enums.getIndustries': {
		riskLevel: 'read',
		description:
			'Get lists of various industry categorizations. Useful for our company search API. No credits charged.',
	},
	'enums.getJobCategories': {
		riskLevel: 'read',
		description:
			'Get the job-function and specialty taxonomy behind the `jobCategories` people-search filter, plus every value the `seniority` filter accepts. Each function lists the specialties nested under it, and either tier can be used in `jobCategories.anyOf` and `jobCategories.noneOf`. No credits charged.',
	},
	'enums.getLanguages': {
		riskLevel: 'read',
		description:
			'Get a list of all languages that you can pass to our API. No credits charged.',
	},
	'enums.getMetroAreas': {
		riskLevel: 'read',
		description:
			'List all preset metro area regions available for geographic filtering. Each region includes a slug (usable with the `preset-region` strategy in location-based search endpoints), geometry (center + radius for circles, vertices for polygons), major cities, and synonyms for fuzzy matching. No credits charged.',
	},
	'enums.getNaicsCodes': {
		riskLevel: 'read',
		description:
			'Get all NAICS (North American Industry Classification System) codes from the 2022 version. Returns each code and its corresponding title. No credits charged.',
	},
	'enums.getRegions': {
		riskLevel: 'read',
		description:
			'Get a list of all countries and regions supported by the API, along with their names, codes, and additional metadata. No credits charged.',
	},
	'enums.getSkills': {
		riskLevel: 'read',
		description:
			'Get the most common professional skills across profiles. Returns up to 1,000 skill names sorted by popularity. Useful for building skill-based search filters. No credits charged.',
	},
	'enums.getSubdivisions': {
		riskLevel: 'read',
		description:
			'Get a list of subdivisions (states, provinces, Länder, etc.) for a given country, identified by ISO 3166-1 alpha-2 or alpha-3 code. No credits charged.',
	},
	'enums.getTags': {
		riskLevel: 'read',
		description:
			'Get a list of all profile and company tags that you can use to filter searches in our API, along with their descriptions. No credits charged.',
	},
	'enums.getTechnologies': {
		riskLevel: 'read',
		description:
			'Get all searchable technologies and platforms with their synonyms. Useful for the technology search API. No credits charged.',
	},
	'enums.getTimeZones': {
		riskLevel: 'read',
		description:
			'Get a comprehensive list of all available time zones with geographic information, current time data, and UTC offset ranges. Useful for populating time zone filters in search requests. No credits charged.',
	},
	'exclusions.addCompaniesToExclusionList': {
		riskLevel: 'write',
		description:
			'Add companies to a company exclusion list. No credits charged.',
	},
	'exclusions.addProspectsToExclusionList': {
		riskLevel: 'write',
		description:
			'Add prospects to a prospect exclusion list. No credits charged.',
	},
	'exclusions.createCompanyExclusionList': {
		riskLevel: 'write',
		description: 'Create a company exclusion list. No credits charged.',
	},
	'exclusions.createCompanyExclusionListFromAudience': {
		riskLevel: 'write',
		description:
			'This endpoint creates a new company exclusion list by extracting all companies from a specified audience. No credits charged.',
	},
	'exclusions.createProspectExclusionList': {
		riskLevel: 'write',
		description: 'Create a prospect exclusion list. No credits charged.',
	},
	'exclusions.createProspectExclusionListFromAudience': {
		riskLevel: 'write',
		description:
			"Create a prospect exclusion list from an audience's prospects. No credits charged.",
	},
	'exclusions.deleteCompanyExclusionList': {
		riskLevel: 'destructive',
		description: 'Delete a company exclusion list. No credits charged.',
	},
	'exclusions.deleteProspectExclusionList': {
		riskLevel: 'destructive',
		description: 'Delete a prospect exclusion list. No credits charged.',
	},
	'exclusions.getCompanyExclusionLists': {
		riskLevel: 'read',
		description: 'Get company exclusion list. No credits charged.',
	},
	'exclusions.getExcludedCompaniesForExclusionList': {
		riskLevel: 'read',
		description:
			'Get excluded companies for a specific exclusion list with pagination. No credits charged.',
	},
	'exclusions.getExcludedProspectsForExclusionList': {
		riskLevel: 'read',
		description:
			'Get excluded prospects for a specific exclusion list with pagination. No credits charged.',
	},
	'exclusions.getProspectExclusionLists': {
		riskLevel: 'read',
		description: 'Get prospect exclusion lists. No credits charged.',
	},
	'exclusions.removeCompanyFromExclusionList': {
		riskLevel: 'write',
		description:
			'Remove a company from a company exclusion list. No credits charged.',
	},
	'exclusions.removeProspectFromExclusionList': {
		riskLevel: 'write',
		description:
			'Remove a prospect from a prospect exclusion list. No credits charged.',
	},
	'facebook.facebookCommentReplies': {
		riskLevel: 'read',
		description:
			"Fetches a page of replies to a comment on a Facebook post. Use the feedback ID and expansion token from the post comments response. Use the response's `nextPageToken` to retrieve subsequent pages. 2 credits per page of results.",
	},
	'facebook.facebookGroupDetails': {
		riskLevel: 'read',
		description:
			'Fetches the public About-page info for a Facebook group, such as its name, description, privacy, and member count. 2 credits per request.',
	},
	'facebook.facebookGroupPosts': {
		riskLevel: 'read',
		description:
			"Fetches a page of posts from a public Facebook group. Returns a few posts per page; use the response's `nextPageToken` to retrieve subsequent pages. 2 credits per page of results.",
	},
	'facebook.facebookPostComments': {
		riskLevel: 'read',
		description:
			"Fetches a page of comments on a public Facebook post or Reel. Each comment includes the feedback ID and expansion token needed to fetch its replies. Use the response's `nextPageToken` to retrieve subsequent pages. 2 credits per page of results.",
	},
	'facebook.facebookPostDetails': {
		riskLevel: 'read',
		description:
			'Fetches a single public Facebook post or Reel, including its text, media, engagement counts, and the feedback ID used to fetch its comments quickly. 2 credits per request.',
	},
	'facebook.facebookPostTranscript': {
		riskLevel: 'read',
		description:
			'Fetches the transcript of a public Facebook video or Reel. Videos longer than 2 minutes are not transcribed; those requests return 404 and are not charged. 2 credits per request.',
	},
	'facebook.facebookProfile': {
		riskLevel: 'read',
		description:
			'Fetches public info for a Facebook page or profile, including business and organization pages: name, category, follower and like counts, intro text, and any public contact details (email, phone, website, address) the page lists. 2 credits per request.',
	},
	'facebook.facebookProfileEvents': {
		riskLevel: 'read',
		description:
			"Fetches a page of the events listed on a public Facebook page. Use the response's `nextPageToken` to retrieve subsequent pages. 2 credits per page of results.",
	},
	'facebook.facebookProfilePhotos': {
		riskLevel: 'read',
		description:
			"Fetches a page of photos from a public Facebook page or profile. Use the response's `nextPageToken` to retrieve subsequent pages. 2 credits per page of results.",
	},
	'facebook.facebookProfilePosts': {
		riskLevel: 'read',
		description:
			"Fetches a page of public posts from a Facebook page or profile, with link previews and video details. Returns a few posts per page; use the response's `nextPageToken` to retrieve subsequent pages. 2 credits per page of results.",
	},
	'facebook.facebookProfileReels': {
		riskLevel: 'read',
		description:
			"Fetches a page of Reels from a public Facebook page or profile. Use the response's `nextPageToken` to retrieve subsequent pages. 2 credits per page of results.",
	},
	'facebook.facebookVideoSearch': {
		riskLevel: 'read',
		description:
			"Searches public Facebook videos and Reels by keyword (text and photo posts are not included). Use the response's `nextPageToken` to retrieve subsequent pages. 2 credits per page of results.",
	},
	'github.githubLookupPoll': {
		riskLevel: 'read',
		description:
			'Poll for the results of a GitHub lookup task. Returns progress breakdown and all completed results in a single response (no pagination).',
	},
	'github.githubLookupTrigger': {
		riskLevel: 'destructive',
		description:
			'Use Fiber’s AI agent to find GitHub profiles for a list of people using name and optional context like LinkedIn URL, work email, company, and job title. 3 credits per person. This plugin accepts up to 25 people, for at most 75 credits.',
	},
	'github.githubOrgContributors': {
		riskLevel: 'destructive',
		description:
			"Scans an organization's public repositories and collects their contributors. Forks are skipped. At most 500 repositories are scanned, and at most the top 500 contributors of each repository are kept. Poll with the returned run id. 1 credit per repository scanned. This plugin scans at most 25 repositories per call, for at most 25 credits.",
	},
	'github.githubOrgContributorsPoll': {
		riskLevel: 'read',
		description:
			'Returns the status of an organization contributor scan, the contributors found so far, and repositories that could not be scanned. No credits charged.',
	},
	'github.githubRepoContributors': {
		riskLevel: 'read',
		description:
			'Returns one page of contributors for a repository, up to 100 per page. Only the top 500 contributors are available. Bot accounts are omitted. A repository whose contributor list cannot be retrieved responds with 422. 2 credits per page of contributors.',
	},
	'github.githubRepoForkers': {
		riskLevel: 'read',
		description:
			'Returns one page of people who forked a repository, up to 100 per page, newest first. Organization and bot accounts are omitted. Pass nextPageToken until it is null to continue. Paging is not capped; a large repository can run to hundreds of pages. 2 credits per page of forkers.',
	},
	'github.githubRepoSearch': {
		riskLevel: 'read',
		description:
			'Returns one page of repositories matching a search query, up to 100 per page. At most 1,000 results can be paged through. 2 credits per page of results.',
	},
	'github.githubToLinkedInPolling': {
		riskLevel: 'read',
		description: 'Poll for the results of a GitHub to LinkedIn lookup task.',
	},
	'github.githubToLinkedInTrigger': {
		riskLevel: 'destructive',
		description:
			"Convert GitHub usernames to LinkedIn profiles or get emailIds. Use outputType flag to specify what to retrieve. Charged per person, based on outputType:\n• 5 credits for outputType='linkedin'\n• 3 credits for outputType='email'\n• 8 credits for outputType='both'. This plugin caps the batch at 25 people, for at most 200 credits when both outputs are requested.",
	},
	'github.githubToLinkedinSingle': {
		riskLevel: 'read',
		description:
			"Given a GitHub username, find the person's LinkedIn profile and extract work emails.\nUse `outputType` to control what data is returned and charged for.\nFor outputType=linkedin we only return LinkedIn fields, for outputType=email we only return emails, for outputType=both we return both.\nTo avoid 429 errors, spread requests evenly instead of sending a burst. 5 credits per person (LinkedIn lookup) + 3 credits per person (email extraction).",
	},
	'github.githubUserProfile': {
		riskLevel: 'read',
		description:
			"Returns a user's public profile plus the languages used in their own non-fork repositories (the 100 most recently pushed). Organization and bot accounts are not returned. 2 credits per request.",
	},
	'github.githubUserRepoActivity': {
		riskLevel: 'read',
		description:
			'Returns recent commits, pull requests, and issues by one user in one repository. A list that cannot be loaded is named in unavailableSections; the other lists are still returned. 2 credits per request.',
	},
	'googleMaps.checkSearch': {
		riskLevel: 'read',
		description: 'Check progress for Google Maps results.',
	},
	'googleMaps.startSearch': {
		riskLevel: 'destructive',
		description:
			"Start a background search for local businesses or other places of interest on Google Maps, polled for results and able to collect far more than one page. Describe the search either with 'query' plus 'strategy', or with a 'googleMapsUrl' copied from the address bar of a Google Maps search. For a single page of results returned immediately, use googleMaps.googleMapsSearch instead. 3 credits per business found. Corsair caps the paid search at 100 businesses, for at most 300 credits. Poll googleMaps.checkSearch and googleMaps.pollSearch.",
	},
	'googleMaps.googleMapsPlace': {
		riskLevel: 'read',
		description:
			'Get detailed information about a Google Maps place, including hours, contact details, ratings, and attributes. Search for places via `googleMaps.googleMapsSearch`. 2 credits per place lookup.',
	},
	'googleMaps.googleMapsReviews': {
		riskLevel: 'read',
		description:
			'Get reviews of a Google Maps place, paginated, with reviewer details, ratings, and full review text. Obtain the place ID via `googleMaps.googleMapsSearch`. 2 credits per reviews page.',
	},
	'googleMaps.googleMapsSearch': {
		riskLevel: 'read',
		description:
			'Searches Google Maps for places matching a query, and returns them with ratings, review counts, and contact details. Responds synchronously with one page of up to 20 results. For bulk collection across a region, use POST /v1/google-maps-search/start instead, which runs in the background and is polled for results. 2 credits per search.',
	},
	'googleMaps.pollSearch': {
		riskLevel: 'read',
		description: 'Poll for Google Maps results.',
	},
	'instagram.instagramPostComments': {
		riskLevel: 'read',
		description:
			"Fetches comments for an Instagram post. Returns a paginated list. Use the `nextPageToken` field from the response to retrieve subsequent pages. Accepts a full post URL (e.g. 'https://www.instagram.com/p/DVoDVg5DkXM/') or a bare shortcode (e.g. 'DVoDVg5DkXM'). 2 credits per page of results.",
	},
	'instagram.instagramPostDetails': {
		riskLevel: 'read',
		description:
			"Fetches details for a single Instagram post including caption, like count, and media URL. Accepts a full post URL (e.g. 'https://www.instagram.com/p/DVoDVg5DkXM/') or a bare shortcode (e.g. 'DVoDVg5DkXM'). 2 credits per request.",
	},
	'instagram.instagramProfile': {
		riskLevel: 'read',
		description:
			'Fetches profile information for an Instagram user including follower counts, bio, and account type. 2 credits per request.',
	},
	'instagram.instagramUserPosts': {
		riskLevel: 'read',
		description:
			'Fetches the latest posts for an Instagram user. Returns a paginated list of posts with engagement metrics. Use the `nextPageToken` field from the response to retrieve subsequent pages. 2 credits per page of results.',
	},
	'instagram.instagramUserReels': {
		riskLevel: 'read',
		description:
			'Fetches the latest reels for an Instagram user. Returns a paginated list of reels with engagement metrics. Use the `nextPageToken` field from the response to retrieve subsequent pages. 2 credits per page of results.',
	},
	'jobChanges.addProfilesToList': {
		riskLevel: 'destructive',
		description:
			'Add up to 25 profiles to a job-change list for one credit per tracked profile, up to 25 credits per call. Fiber removes missing profiles. Poll jobChanges.getList for the upload status.',
	},
	'jobChanges.createJobChangeList': {
		riskLevel: 'write',
		description:
			'Create a new job changes list to monitor when tracked prospects change jobs. No credits charged.',
	},
	'jobChanges.deleteJobChangeList': {
		riskLevel: 'destructive',
		description:
			'Deletes a job changes list. This will remove the list and stop tracking job changes for prospects in this list. No credits charged.',
	},
	'jobChanges.deleteProfilesFromJobChangeList': {
		riskLevel: 'write',
		description:
			'Remove profiles from a job changes tracking list. No credits charged.',
	},
	'jobChanges.getJobChangeList': {
		riskLevel: 'read',
		description: 'Get a job changes list. No credits charged.',
	},
	'jobChanges.listAllJobChangeLists': {
		riskLevel: 'read',
		description:
			'Lists all job changes lists for your organization. Returns basic info for each list. No credits charged.',
	},
	'jobChanges.listAllProfilesFromJobChangeList': {
		riskLevel: 'read',
		description:
			'Get current state of all profiles from the list. Returns basic info for each profile. No credits charged.',
	},
	'jobChanges.updateJobChangeList': {
		riskLevel: 'destructive',
		description:
			'Update the name or active status of a job changes list. No credits charged.',
	},
	'kitchenSink.kitchenSinkBulkCompany': {
		riskLevel: 'read',
		description:
			'Search for many companies using a variety of parameters such as LinkedIn slug, LinkedIn URL, name, etc. Returns complete company data if found. 2 credits per company lookup. The plugin caps each call at 25 entries. Cost: up to 50 credits.',
	},
	'kitchenSink.kitchenSinkBulkProfile': {
		riskLevel: 'read',
		description:
			'Search for many people using a variety of parameters such as LinkedIn slug, LinkedIn URL, or current company information. Returns profile data for each person if found. Providing more information per person (e.g. name + company + LinkedIn) improves match accuracy. Pay per person: 2 credits per lookup, plus 2 additional credits when the liveFetch flag is set. The plugin caps each call at 25 entries. Cost: up to 100 credits with liveFetch.',
	},
	'kitchenSink.kitchenSinkCompany': {
		riskLevel: 'read',
		description:
			'Search for a company using a variety of parameters such as LinkedIn slug, LinkedIn URL, name, etc. Returns complete company data if found. 2 credits per company lookup.',
	},
	'kitchenSink.kitchenSinkProfile': {
		riskLevel: 'read',
		description:
			'Search for a person using a variety of parameters such as LinkedIn slug, LinkedIn URL, email, or current company information. Returns profile data for the person if found. Providing more information (e.g. name + company + LinkedIn) improves match accuracy. Pay per person: 2 credits per lookup, plus 2 additional credits when the liveFetch flag is set.',
	},
	'linkedinActivity.companyPostsLiveFetch': {
		riskLevel: 'read',
		description:
			'Fetches recent posts from a LinkedIn company page. Returns a paginated feed of company posts. Each page contains up to 50 posts. 2 credits per page of results.',
	},
	'linkedinActivity.postCommentsLiveFetch': {
		riskLevel: 'read',
		description:
			'Fetches paginated comments for a LinkedIn post. Each page contains up to 10 comments. 2 credits per page of results.',
	},
	'linkedinActivity.postReactionsLiveFetch': {
		riskLevel: 'read',
		description:
			'Fetches paginated reactions of a specific type for a LinkedIn post. Each page contains up to 10 reactions. 2 credits per page of results.',
	},
	'linkedinActivity.postSearchByKeywords': {
		riskLevel: 'read',
		description:
			'Search LinkedIn posts using keyword-based queries. Returns a paginated list of matching posts. A page contains at most 50 posts and may contain fewer.\n\n**Keyword Search Syntax:**\n- **Quoted phrase:** Wrap keywords in quotes to search for a phrase rather than the individual words, e.g. "head of sales".\n- **AND:** Use **AND** between keywords to look for both terms. sales **AND** engineering looks for posts containing both words.\n- **OR:** Use **OR** between keywords to match posts containing any of the terms. sales **OR** marketing matches posts with either word.\n- **NOT:** Use **NOT** before a keyword to exclude posts containing that term. sales **NOT** recruiter matches posts with "sales" but without "recruiter".\n- **Parentheses:** Group terms to control operator precedence. (sales **OR** marketing) **AND** "series A" finds posts about either sales or marketing that also mention "series A".\n- **Operator limit:** A query can contain at most 5 **AND**/**OR**/**NOT** operators in total. A query with more is rejected with a 400; split it into several searches instead.\n\n**Order of precedence:**\n1. **Quotes (" "):** Phrase matching occurs before any Boolean logic is applied.\n2. **Parentheses (()):** Used to explicitly group Boolean logic. Grouped expressions are evaluated before ungrouped logic.\n3. **NOT:** Applied after any parentheses or quoted phrases are resolved.\n4. **AND:** Evaluated after **NOT** but before **OR**.\n5. **OR:** Lowest precedence among Boolean operators.\n\n**Note:** Quoted phrases and AND are applied loosely, so a post can match only part of a phrase or only one side of an AND. Check each post\'s `content` and `publishedAt`. 2 credits per page of results.',
	},
	'linkedinActivity.profileCommentsLiveFetch': {
		riskLevel: 'read',
		description:
			'Fetches comments made by a LinkedIn profile. Returns a paginated feed of comments with optional cursor for pagination. Each page returns up to 10 comments. 2 credits per page of results.',
	},
	'linkedinActivity.profilePostsLiveFetch': {
		riskLevel: 'read',
		description:
			'Fetches recent posts from a LinkedIn profile. Returns a paginated feed of posts with optional cursor for pagination. Each page returns up to 50 posts. 2 credits per page of results.',
	},
	'linkedinActivity.profileReactionsLiveFetch': {
		riskLevel: 'read',
		description:
			'Fetches reactions made by a LinkedIn profile. Returns a paginated feed of reactions with optional cursor for pagination. Each page returns up to 10 reactions. 2 credits per page of results.',
	},
	'liveFetch.companyLiveEnrich': {
		riskLevel: 'read',
		description:
			'Returns an enriched company with details for a given LinkedIn company identifier. 2 credits per company live fetch.',
	},
	'liveFetch.pollBatchLiveEnrich': {
		riskLevel: 'read',
		description:
			"Polls a batch live enrichment task for progress and results. Returns paginated enrichment results as they complete. Call repeatedly until status is 'completed' or 'failed'. For profile batches, pass `getDetailedEducation`/`getDetailedWorkExperience` on a given poll call to include deep education/work-experience details in that page's results; this slows the call down, so only enable it if you need it.",
	},
	'liveFetch.profileLiveEnrich': {
		riskLevel: 'read',
		description:
			"Returns an enriched profile with details (work experience, education, skills, location, etc.) for a given LinkedIn profile identifier. **Note:** This endpoint does NOT return emails or phone numbers. To retrieve a person's contact details (emails and phone numbers), use the `POST /contact-details/single` endpoint (synchronous). These can be found under the **Contact details** section. 2 credits per profile live fetch.",
	},
	'liveFetch.startBatchLiveEnrich': {
		riskLevel: 'destructive',
		description:
			'Starts a batch live enrichment job for multiple LinkedIn profiles or companies. This is an asynchronous task; use the polling endpoint to check progress and get results. 2 credits per live fetch. The plugin caps each call at 25 entries. Cost: up to 50 credits.',
	},
	'lookalikes.lookalikesBulkExportCsv': {
		riskLevel: 'destructive',
		description:
			"Export a finished lookalike run's results as CSV text, ready to save as a file and share with a sales team. The run must have finished — poll until its status is 'done'. No credits charged.",
	},
	'lookalikes.lookalikesBulkPoll': {
		riskLevel: 'read',
		description:
			"Poll a lookalike run for progress. Results appear as the run completes; poll until status is 'done' or 'failed'. No credits charged.",
	},
	'lookalikes.lookalikesBulkStart': {
		riskLevel: 'destructive',
		description:
			'Find companies similar to the ones you list, grouped by the patterns in it. Runs take a few minutes — poll /lookalikes/bulk/poll for progress and results. 0.2 credits per lookalike found. The plugin caps each call at 25 entries. Cost: 0.2 credits per result, with no published maximum number of results.',
	},
	'lookalikes.lookalikesSingle': {
		riskLevel: 'read',
		description:
			'Find companies similar to one company, in a single request: give it a domain and get back similar companies, best first. Built for per-row use, such as an enrichment column in a spreadsheet tool: send `{"domain": "example.com"}` and read `output.results`, or pass `limit` for fewer companies. The best matches come first, with scores and a reason. You are charged only for the companies returned. For a whole list of companies, grouped by the patterns in it, start a lookalike run instead. 0.2 credits per lookalike found.',
	},
	'marketIntelligence.bookingProperty': {
		riskLevel: 'read',
		description:
			'Retrieves full details for a single Booking.com property, including amenities, photos, scores, and house rules. 2 credits per property lookup.',
	},
	'marketIntelligence.bookingSearch': {
		riskLevel: 'read',
		description:
			'Searches Booking.com stays for a destination and returns matching properties with rates, ratings, and availability. 2 credits per search.',
	},
	'marketIntelligence.fetchRealEstateListings': {
		riskLevel: 'read',
		description:
			'Fetches real estate listings by location and optional filters such as listing status, price ranges, home types, and property features. Data is available for all 50 US states, D.C., Puerto Rico, and all 13 Canadian provinces and territories. 2 credits per page of results.',
	},
	'marketIntelligence.financialInstrumentLookup': {
		riskLevel: 'read',
		description:
			'Returns live market data for a stock, index, currency pair, or fund, including the headline quote, price movement, company facts, financial statements, related news, and a price history series. 2 credits per financial instrument lookup.',
	},
	'marketIntelligence.flightBookingOptions': {
		riskLevel: 'read',
		description:
			'Retrieves booking options (providers, fares, booking links, and available cabin classes) for a single itinerary selected from a flight search. Pass the `bookingToken` returned on an itinerary from `marketIntelligence.flightSearch` along with the same trip configuration. 2 credits per lookup.',
	},
	'marketIntelligence.flightDeals': {
		riskLevel: 'read',
		description:
			'Returns cheap round-trip flight deals from a given departure location, ranked by how much cheaper they are than usual. Dates and destinations are chosen per deal; use flight search when you already know the route and dates. 2 credits per request.',
	},
	'marketIntelligence.flightSearch': {
		riskLevel: 'read',
		description:
			'Searches flight itineraries between cities of interest and returns trips, fares, timing, etc. 2 credits per search.',
	},
	'marketIntelligence.hotelProperty': {
		riskLevel: 'read',
		description:
			'Retrieves full details for a single hotel or vacation rental, including amenities, images, and booking offers. 2 credits per property lookup.',
	},
	'marketIntelligence.hotelSearch': {
		riskLevel: 'read',
		description:
			'Searches hotels and vacation rentals for a destination and returns matching properties with rates, ratings, and amenities. 2 credits per search.',
	},
	'profileInfo.bulkProfilePic': {
		riskLevel: 'read',
		description:
			'Get profile pics for a list of profiles. You are charged only for profile pics found. 0.33 credits per profile pic found. The plugin caps each call at 25 entries. Cost: up to 8.25 credits for 25 matches.',
	},
	'reddit.redditPostComments': {
		riskLevel: 'read',
		description:
			"Fetch comments for a Reddit post by URL or `t3_<id>` identifier. Returns the parent post (when available) and a paginated, depth-first flat list of comments that includes nested replies. Each entry's `parentCommentId` is null for top-level comments or points at the parent comment for replies; group on `parentCommentId` to rebuild the thread tree. Use the `nextPageToken` field from the response to retrieve subsequent pages of top-level comments (their nested replies come along automatically). 2 credits per page of results.",
	},
	'reddit.redditSearch': {
		riskLevel: 'read',
		description:
			'Search Reddit posts across all subreddits by query, optionally filtered by sort order and timeframe. Returns a paginated list of posts. Use the `nextPageToken` field from the response to retrieve subsequent pages. A query with no matching posts returns an empty list and is still charged. 2 credits per page of results.',
	},
	'reddit.redditSubredditPosts': {
		riskLevel: 'read',
		description:
			'List posts from a subreddit, optionally filtered by sort order and timeframe. Returns a paginated list of posts. Use the `nextPageToken` field from the response to retrieve subsequent pages. 2 credits per page of results.',
	},
	'reddit.redditSubredditSearch': {
		riskLevel: 'read',
		description:
			'Search posts within a subreddit by query, optionally filtered by sort order and timeframe. Returns a paginated list of posts. Use the `nextPageToken` field from the response to retrieve subsequent pages. 2 credits per page of results.',
	},
	'repairData.standardizeCompany': {
		riskLevel: 'read',
		description:
			'Resolves a company LinkedIn identifier (slug, organization ID, or URL) to a standardized LinkedIn company URL with metadata. Useful for normalizing company identifiers from different sources. 1 credit per company standardized.',
	},
	'repairData.standardizeCompanyBulk': {
		riskLevel: 'read',
		description:
			'Resolves many company LinkedIn identifiers (slug, organization ID, or URL) to standardized LinkedIn company URLs with metadata. Unresolved identifiers are listed separately and are not charged. If you have company names or domains instead of LinkedIn identifiers, use the bulk kitchen sink endpoint (kitchenSink.kitchenSinkBulkCompany) instead. 1 credit per company standardized.',
	},
	'repairData.standardizeProfile': {
		riskLevel: 'read',
		description:
			"Resolves a LinkedIn entity URN to a proper LinkedIn profile URL. Supports a variety of URN formats from different LinkedIn sources (including ACoAA... and ACwAA... prefixes). Accepts either a raw entity URN or a full LinkedIn URL containing an entity URN in the slug position (e.g., 'https://www.linkedin.com/in/ACoAADVMtbkB...'). 1 credit per profile standardization.",
	},
	'reverseLookup.hemLookup': {
		riskLevel: 'read',
		description:
			'Given up to 100 hashed email addresses (HEMs), return the address each one belongs to, plus the LinkedIn identifiers we have for that person.\n\nThe response is one result per supplied hash, in the same order. 2 credits per resolved hash.',
	},
	'reverseLookup.liteReverseEmailLookup': {
		riskLevel: 'read',
		description:
			"Given an email address, find the person's LinkedIn profile.\nLite version optimized for high-volume usage at lower cost. Skips expensive yield increasing operations. 1 credit per email lookup (lite).",
	},
	'reverseLookup.reverseEmailLookup': {
		riskLevel: 'read',
		description:
			"Given an email address, find the person's LinkedIn profile and personal details.\nIf the person's name, company, or other identifiers are also available, use the Kitchen Sink endpoint instead — it accepts all available signals and produces better matches.\nTo avoid 429 errors, space requests evenly (such as 1/60th the rate limit per second) rather than bursting them all at once.\n\nBilling: you are charged for one lookup operation per request — a hit bills `emailToLinkedinUrl`, a completed miss bills `emailToLinkedinMiss` (including a not-found served from cache). Inputs rejected as invalid or flagged are not billed. 2 credits per email lookup.",
	},
	'reverseLookup.reversePhoneLookup': {
		riskLevel: 'read',
		description:
			'Given a phone number, find the associated LinkedIn profile or company.\n\nMobile and home phones typically resolve to people, while front desk or business phones may resolve to companies.\n\nCredits are charged only when a result is found. No charge for invalid numbers or misses.\n\nIf you have additional identifiers (name, company, email) beyond just the phone number, use the Kitchen Sink endpoint instead for better match quality. 3 credits per phone lookup.',
	},
	'savedSearch.createSavedSearch': {
		riskLevel: 'destructive',
		description:
			'Create a recurring search. Fiber charges two credits per new company or prospect. Each run can charge up to twice the sum of maxNewCompaniesPerRun and maxNewProfilesPerRun, up to 400 credits for a combined search created here. Runs repeat every spawnFrequencyDays.',
	},
	'savedSearch.getCurrentCompaniesInSavedSearch': {
		riskLevel: 'read',
		description:
			'Get current companies found for a specific saved search. No credits charged.',
	},
	'savedSearch.getCurrentProfilesInSavedSearch': {
		riskLevel: 'read',
		description:
			'Get current profiles found for a specific saved search. No credits charged.',
	},
	'savedSearch.getLatestSavedSearchRun': {
		riskLevel: 'read',
		description:
			'Get the latest saved search run for a specific saved search. No credits charged.',
	},
	'savedSearch.getSavedSearch': {
		riskLevel: 'read',
		description:
			'Get all details for a specific saved search. No credits charged.',
	},
	'savedSearch.getSavedSearchRun': {
		riskLevel: 'read',
		description:
			'Get all details for a specific saved search run. No credits charged.',
	},
	'savedSearch.getSavedSearchRunCompanies': {
		riskLevel: 'read',
		description:
			'Get the companies found for a specific saved search run. No credits charged.',
	},
	'savedSearch.getSavedSearchRunProfiles': {
		riskLevel: 'read',
		description:
			'Get the profiles found for a specific saved search run. No credits charged.',
	},
	'savedSearch.getSavedSearchRunStatus': {
		riskLevel: 'read',
		description:
			'Returns the execution status and metadata for a saved search run, including start time, completion time (if finished), and current status (NOT_STARTED, PROCESSING, COMPLETED, or FAILED). No credits charged.',
	},
	'savedSearch.listSavedSearch': {
		riskLevel: 'read',
		description: 'List saved searches. No credits charged.',
	},
	'savedSearch.listSavedSearchRuns': {
		riskLevel: 'read',
		description: 'List saved search runs. No credits charged.',
	},
	'savedSearch.manuallySpawnSavedSearchRun': {
		riskLevel: 'destructive',
		description:
			'Start one run of a saved search. It costs two credits per new company or prospect, up to 400 credits with the caps set by Corsair. Vendor searches created elsewhere can allow up to 10,000 new results per entity type.',
	},
	'savedSearch.skipNextSavedSearchRun': {
		riskLevel: 'destructive',
		description:
			'Skip the next scheduled auto-run for a saved search. The search will resume its normal schedule after one skipped cycle. Manual runs are not affected. No credits charged.',
	},
	'savedSearch.undoSkipNextSavedSearchRun': {
		riskLevel: 'destructive',
		description:
			'Undo a pending skip-next-run on a saved search. The auto-spawn cron will resume considering this search for automatic runs. Idempotent: calling this when no skip is active succeeds. No credits charged.',
	},
	'savedSearch.updateSavedSearch': {
		riskLevel: 'destructive',
		description: 'Update a saved search. No credits charged.',
	},
	'search.combinedSearchCount': {
		riskLevel: 'read',
		description:
			'Get the total count of companies and people matching the provided search filters. People counts are scoped to those currently or previously working (based on the job status filter) at companies that satisfy the company search filters. Flat charge for the company count (1 credit) and profile count (1 credit).',
	},
	'search.companyCount': {
		riskLevel: 'read',
		description:
			'Get count of companies matching search filters. 1 credit per request.',
	},
	'search.companySearch': {
		riskLevel: 'read',
		description:
			'Search for companies using filters. 1 credit per company found, plus 1 credit when includeCount=true.',
	},
	'search.jobPostingSearch': {
		riskLevel: 'read',
		description:
			'Search for job postings with flexible filtering capabilities. 1 credit per job posting found.',
	},
	'search.jobPostingSearchCount': {
		riskLevel: 'read',
		description:
			'Get count of job postings matching search filters. 1 credit per request.',
	},
	'search.paginatedCombinedSearch': {
		riskLevel: 'read',
		description:
			'Search for companies and profiles together. Returns results page by page using cursor-based pagination. Each entity type (companies, profiles) has its own cursor, so you can paginate them independently. Credits are charged per page based on results: 1 credits per company found and 1 credits per profile found.',
	},
	'search.peopleSearch': {
		riskLevel: 'read',
		description:
			'Search for people using filters. 1 credit per profile found, plus 1 credit when includeCount=true.',
	},
	'search.peopleSearchCount': {
		riskLevel: 'read',
		description:
			'Get count of profiles matching search filters. 1 credit per request.',
	},
	'search.quickCompanyResolve': {
		riskLevel: 'read',
		description:
			'Resolves many company identifiers — LinkedIn slug, LinkedIn organization ID, LinkedIn company URL, or domain — to full company records in a single request. 1 credit per company resolved. The plugin caps each call at 25 entries. Cost: up to 25 credits.',
	},
	'search.quickPersonResolve': {
		riskLevel: 'read',
		description:
			'Resolves many person identifiers — LinkedIn slug, numeric LinkedIn user ID, LinkedIn profile URL, LinkedIn entity URN, or Crunchbase person slug — to full profile records in a single request. The response is one result per supplied person, in the same order. 1 credit per person resolved. The plugin caps each call at 25 entries. Cost: up to 25 credits.',
	},
	'socialMediaLookup.socialMediaLookupBatchPolling': {
		riskLevel: 'read',
		description:
			'Poll for the results of a batch social media lookup. Returns partial results as they become available, with overall progress statistics.',
	},
	'socialMediaLookup.socialMediaLookupBatchTrigger': {
		riskLevel: 'destructive',
		description:
			'Start a batch social media lookup for multiple people. Find X (Twitter) and Instagram profiles using LinkedIn URLs, user IDs, or manual name+context. Results are available via the batch polling endpoint. 3 credits per platform searched per person. The plugin caps each call at 25 entries. Cost: up to 150 credits searching both platforms for 25 people.',
	},
	'socialMediaLookup.socialMediaLookupPolling': {
		riskLevel: 'read',
		description: 'Poll for the results of a social media lookup task.',
	},
	'socialMediaLookup.socialMediaLookupTrigger': {
		riskLevel: 'destructive',
		description:
			'Find social media profiles (Twitter, Instagram) for a person using name and optional context like LinkedIn URL, work email, company, and job title. 3 credits per platform searched.',
	},
	'socialMediaLookup.twitterHandleToLinkedinUrl': {
		riskLevel: 'read',
		description:
			"Given an X (Twitter) handle, find the person's LinkedIn profile URL. Accepts bare handles (with or without '@') and full X / Twitter profile URLs. 3 credits per X→LinkedIn lookup.",
	},
	'stealth.stealthFoundersCount': {
		riskLevel: 'read',
		description:
			'Count profiles matching stealth founder filters. Uses the same filters as the stealth founders search endpoint but returns only the total count. 1 credit per request.',
	},
	'stealth.stealthFoundersSearch': {
		riskLevel: 'read',
		description:
			'Find stealth founders — people currently at stealth-mode companies, or who recently left stealth (launched). Supports profile search filters to narrow results by location, keywords, job history, education, and more. 1 credit per profile found.',
	},
	'tiktok.tiktokCommentReplies': {
		riskLevel: 'read',
		description:
			'Fetches replies to a TikTok comment. Returns a paginated list of replies. Use the `nextPageToken` field from the response to retrieve subsequent pages. 2 credits per page of results.',
	},
	'tiktok.tiktokPopularSongs': {
		riskLevel: 'read',
		description:
			'Fetches a list of currently popular songs/sounds on TikTok. 2 credits per request.',
	},
	'tiktok.tiktokProfile': {
		riskLevel: 'read',
		description:
			'Fetches profile information for a TikTok user including follower counts, bio, and account type. 2 credits per request.',
	},
	'tiktok.tiktokSearchHashtag': {
		riskLevel: 'read',
		description:
			'Fetches videos for a TikTok hashtag along with hashtag metadata. Returns a paginated list of videos. Use the `nextPageToken` field from the response to retrieve subsequent pages. 2 credits per page of results.',
	},
	'tiktok.tiktokSearchKeyword': {
		riskLevel: 'read',
		description:
			'Searches for TikTok videos by keyword or phrase. Returns a paginated list of matching videos. Use the `nextPageToken` field from the response to retrieve subsequent pages. 2 credits per page of results.',
	},
	'tiktok.tiktokSearchUsers': {
		riskLevel: 'read',
		description:
			'Searches for TikTok users by name or keyword. Returns a paginated list of matching accounts. Use the `nextPageToken` field from the response to retrieve subsequent pages. 2 credits per page of results.',
	},
	'tiktok.tiktokSongDetails': {
		riskLevel: 'read',
		description:
			'Fetches details about a TikTok song/sound including title, artist, and usage statistics. 2 credits per request.',
	},
	'tiktok.tiktokSongVideos': {
		riskLevel: 'read',
		description:
			'Fetches TikTok videos that use a specific song/sound. Returns a paginated list. Use the `nextPageToken` field from the response to retrieve subsequent pages. 2 credits per page of results.',
	},
	'tiktok.tiktokTrendingFeed': {
		riskLevel: 'read',
		description:
			'Fetches the current TikTok trending feed. Returns a paginated list of trending videos. Use the `nextPageToken` field from the response to retrieve subsequent pages. 2 credits per request.',
	},
	'tiktok.tiktokUnifiedSearch': {
		riskLevel: 'read',
		description:
			'Searches TikTok and returns both matching videos and user accounts for a query in a single response. Use the `nextPageToken` field from the response to retrieve subsequent pages. 2 credits per page of results.',
	},
	'tiktok.tiktokUserFollowers': {
		riskLevel: 'read',
		description:
			'Fetches the followers of a TikTok user. Returns a paginated list. Use the `nextPageToken` field from the response to retrieve subsequent pages. 2 credits per page of results.',
	},
	'tiktok.tiktokUserFollowing': {
		riskLevel: 'read',
		description:
			'Fetches the accounts that a TikTok user follows. Returns a paginated list. Use the `nextPageToken` field from the response to retrieve subsequent pages. 2 credits per page of results.',
	},
	'tiktok.tiktokUserVideos': {
		riskLevel: 'read',
		description:
			'Fetches the latest videos for a TikTok user. Returns a paginated list of videos with engagement metrics. Use the `nextPageToken` field from the response to retrieve subsequent pages. 2 credits per page of results.',
	},
	'tiktok.tiktokVideoComments': {
		riskLevel: 'read',
		description:
			'Fetches comments for a TikTok video. Returns a paginated list of comments. Use the `nextPageToken` field from the response to retrieve subsequent pages. 2 credits per page of results.',
	},
	'tiktok.tiktokVideoDetails': {
		riskLevel: 'read',
		description:
			'Fetches detailed information about a TikTok video including engagement metrics and video metadata. 2 credits per request.',
	},
	'tiktok.tiktokVideoTranscript': {
		riskLevel: 'read',
		description:
			'Fetches the spoken word transcript for a TikTok video, broken into timed segments. 2 credits per request.',
	},
	'tracker.addTrackerCompanies': {
		riskLevel: 'destructive',
		description:
			'Add companies to a company tracker list. Identify companies by LinkedIn URL, organization ID, slug, or website domain. At least one identifier is required per company. No credits charged.',
	},
	'tracker.addTrackerPeople': {
		riskLevel: 'destructive',
		description:
			'Add people to a person tracker list. Identify each person by LinkedIn URL, user ID or slug, or by Crunchbase person slug. At least one identifier is required per person. No credits charged.',
	},
	'tracker.createTrackerCompanyList': {
		riskLevel: 'destructive',
		description:
			"Create a new company tracker list. By default you add companies manually and Fiber periodically checks them for changes matching your tracking rules. Provide `companySearchParams` to instead create a DYNAMIC list that auto-populates with companies matching a query and refreshes over time. Credits are charged per entity per refresh cycle; lists containing premium rules (marked `isPremium` in GET /tracker/rules) bill at a minimum per-entity rate (see your plan's pricing for exact rates). Creating the list itself is free. A dynamic list holds at most 100 members in this plugin. Fiber charges each member per refresh, so a full list bills 100 times the account’s per-member refresh rate.",
	},
	'tracker.createTrackerPersonList': {
		riskLevel: 'destructive',
		description:
			"Create a new person tracker list. By default you add people manually and Fiber periodically checks them for changes matching your tracking rules. Provide `prospectSearchParams` to instead create a DYNAMIC list that auto-populates with people matching a query and refreshes over time. Credits are charged per entity per refresh cycle; lists containing premium rules (marked `isPremium` in GET /tracker/rules) bill at a minimum per-entity rate (see your plan's pricing for exact rates). Creating the list itself is free. A dynamic list holds at most 100 members in this plugin. Fiber charges each member per refresh, so a full list bills 100 times the account’s per-member refresh rate.",
	},
	'tracker.deleteTrackerCompanyList': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Archive a company tracker list. Stops all monitoring and deactivates all tracked companies and rules on the list. Signal history is preserved for audit purposes. No credits charged.',
	},
	'tracker.deleteTrackerPersonList': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Archive a person tracker list. Stops all monitoring and deactivates all tracked people and rules on the list. Signal history is preserved for audit purposes. No credits charged.',
	},
	'tracker.fireTrackerDummy': {
		riskLevel: 'destructive',
		description:
			'Send test signals to validate your integration end-to-end. Add rules with `isDummy: true` to your list, then call this endpoint. Each dummy rule produces a synthetic signal and persists it to your account. If the list has no entities, a well-known example (Google for company lists, Bill Gates for person lists) is added automatically.\n\n**Via webhooks** — If you have a webhook endpoint configured, test signals are delivered immediately with `isDummy: true` in the payload so you can distinguish them from real signals.\n\n**Via API polling** — If you consume signals by polling the API, retrieve your test signals with `GET /v1/tracker/signals/:listId?filter=dummy`. This returns the same response format as production signals, so you can validate your parsing logic without needing a webhook endpoint.\n\nCompletely free, re-triggerable with no cooldown, and has no effect on real monitoring. Dummy rules are never evaluated during normal scheduled runs. No credits charged.',
	},
	'tracker.getTrackerCompanyList': {
		riskLevel: 'read',
		description: 'Get a single company tracker list by ID. No credits charged.',
	},
	'tracker.getTrackerOverview': {
		riskLevel: 'read',
		description:
			'Returns every tracker list you own in a single call, with entity counts and a forecast of upcoming refresh costs. Use the individual GET endpoints for full rule details. No credits charged.',
	},
	'tracker.getTrackerPersonList': {
		riskLevel: 'read',
		description: 'Get a single person tracker list by ID. No credits charged.',
	},
	'tracker.getTrackerPricingTiers': {
		riskLevel: 'read',
		description:
			"Returns the pricing tier each of your tracker lists will be billed at on its next scheduled refresh, with the per-entity cost, the two criteria that decided the tier, and the one change that would move each list to a cheaper tier. Tiers depend on how many companies and people your organization tracks in total and on each list's refresh cadence. No credits charged.",
	},
	'tracker.listAvailableTrackerRules': {
		riskLevel: 'read',
		description:
			'Returns the tracker rule types available to your organization, with descriptions, configuration schemas, example configs, and example signal payloads. Use this to discover what rules exist before creating tracker lists. Rules flagged `isPremium` monitor additional sources (news coverage and LinkedIn activity) — a list containing at least one bills at a minimum per-entity rate per refresh. No credits charged.',
	},
	'tracker.listTrackerCompanyLists': {
		riskLevel: 'read',
		description:
			'List all company tracker lists for your organization. No credits charged.',
	},
	'tracker.listTrackerPersonLists': {
		riskLevel: 'read',
		description:
			'List all person tracker lists for your organization. No credits charged.',
	},
	'tracker.listTrackerSignals': {
		riskLevel: 'read',
		description:
			"Retrieve signals for a tracker list. Each signal represents a detected change that matched one of your tracking rules (e.g., a person changed jobs, a company raised funding). Use the `filter` query parameter to control which signals are returned: 'real' (default) for production signals only, 'dummy' for test signals generated via the fire-dummy endpoint, or 'all' for both. Pass `filter=dummy` to validate your integration by consuming test signals through the same polling flow you use in production. No credits charged.",
	},
	'tracker.listTrackerUnresolvedIdentifiers': {
		riskLevel: 'read',
		description:
			'List the person identifiers on a tracker list that failed to resolve to a profile, plus the number of identifiers still being resolved in the background. personCount on the list response only reflects identifiers that resolved — use this endpoint to reconcile the identifiers you sent against that count. No credits charged.',
	},
	'tracker.previewTrackerSignal': {
		riskLevel: 'read',
		description:
			'Returns an example signal payload for a given rule configuration. No side effects — nothing is created or dispatched. Free to call. Useful for understanding signal shapes before creating rules. No credits charged.',
	},
	'tracker.refreshTrackerCompanyList': {
		riskLevel: 'destructive',
		description:
			"Initiate an immediate refresh of all tracked companies in this list. Each entity is checked for changes against its current monitoring rules. Credits are charged per entity processed. Credits charged per entity processed, tiered by organization volume. Lists containing premium rules bill at a minimum per-entity rate — see your plan's pricing for rates.",
	},
	'tracker.refreshTrackerPersonList': {
		riskLevel: 'destructive',
		description:
			"Initiate an immediate refresh of all tracked people in this list. Each entity is checked for changes against its current monitoring rules. Credits are charged per entity processed. Credits charged per entity processed, tiered by organization volume. Lists containing premium rules bill at a minimum per-entity rate — see your plan's pricing for rates.",
	},
	'tracker.removeTrackerCompanies': {
		riskLevel: 'write',
		description:
			'Remove companies from a company tracker list. Deactivates them so they are no longer monitored, but preserves their signal history. Uses the same identifier format as add-companies. No credits charged.',
	},
	'tracker.removeTrackerPeople': {
		riskLevel: 'write',
		description:
			'Remove people from a person tracker list. Deactivates them so they are no longer monitored, but preserves their signal history. Uses the same identifier format as add-people. No credits charged.',
	},
	'tracker.rescheduleTrackerCompanyList': {
		riskLevel: 'destructive',
		description:
			"Move this list's next scheduled refresh to a chosen date (UTC) — later (for example to skip a cycle or align with a billing period) or earlier, as long as the date is tomorrow or later. The refresh runs on the chosen date and checks all tracked companies in the list, with credits charged per entity as usual. Future refreshes continue at the list's regular interval, counted from the rescheduled run. Changing the list's refresh interval later resets the schedule from that moment. To refresh a list immediately, use the refresh endpoint instead. No credits charged.",
	},
	'tracker.rescheduleTrackerPersonList': {
		riskLevel: 'destructive',
		description:
			"Move this list's next scheduled refresh to a chosen date (UTC) — later (for example to skip a cycle or align with a billing period) or earlier, as long as the date is tomorrow or later. The refresh runs on the chosen date and checks all tracked people in the list, with credits charged per entity as usual. Future refreshes continue at the list's regular interval, counted from the rescheduled run. Changing the list's refresh interval later resets the schedule from that moment. To refresh a list immediately, use the refresh endpoint instead. No credits charged.",
	},
	'tracker.updateTrackerCompanyList': {
		riskLevel: 'destructive',
		description:
			"Update a company tracker list. Supports replace-all (`trackingRules`) or granular (`addRules`/`removeRuleIds`) rule management — but not both in one request. Adding a premium rule (marked `isPremium` in GET /tracker/rules) makes the list bill at a minimum per-entity rate — see your plan's pricing for rates. No credits charged.",
	},
	'tracker.updateTrackerEntityLimit': {
		riskLevel: 'destructive',
		description:
			"Set, raise, lower or remove your organization's limit on how many companies or how many people it tracks across its active tracker lists (paused lists don't count). Once a limit is reached, adding entities and resuming a paused list are rejected until you raise the limit or remove entities, and dynamic lists stop adding new matches. Lowering a limit below the current count removes nothing. Returns both limits with current usage; GET /v1/tracker/overview returns the same block. No credits charged.",
	},
	'tracker.updateTrackerPersonList': {
		riskLevel: 'destructive',
		description:
			"Update a person tracker list. Supports replace-all (`trackingRules`) or granular (`addRules`/`removeRuleIds`) rule management — but not both in one request. Adding a premium rule (marked `isPremium` in GET /tracker/rules) makes the list bill at a minimum per-entity rate — see your plan's pricing for rates. No credits charged.",
	},
	'typeaheads.companyTypeahead': {
		riskLevel: 'read',
		description:
			'Search for companies, schools/universities, and investors by name. Supports partial inputs, which can enable typeaheads in your UI. 1 credit per request.',
	},
	'typeaheads.jobTitleRewrite': {
		riskLevel: 'read',
		description:
			'Expand a job title into synonyms and related variations. Useful for broadening job title searches to improve yield. 1 credit per request.',
	},
	'typeaheads.locationTypeahead': {
		riskLevel: 'read',
		description:
			"Get the latitude/longitude of a given city, including prefixes (e.g. 'san fr'). This makes it good for typeaheads in your UI. 1 credit per request.",
	},
	'typeaheads.skillsTypeahead': {
		riskLevel: 'read',
		description:
			'Search for professional skills by name. Supports prefix and partial matches with relevance-based ranking. Useful for building autocomplete in search UIs. No credits charged.',
	},
	'validation.emailBounceDetection': {
		riskLevel: 'read',
		description:
			'Checks if a given email is likely to bounce using a waterfall of strategies. Works for catch-all email addresses, which are increasingly common yet hard for other APIs to validate. 1 credit per email validation.',
	},
	'validation.validatePhoneNumber': {
		riskLevel: 'read',
		description:
			"Validates a phone number and returns detailed information including whether it's valid, reachable (active/alive), carrier information, and the caller ID name associated with the number. 3 credits per phone validation.",
	},
	'webResearch.webpageScreenshot': {
		riskLevel: 'read',
		description:
			'Captures a screenshot of a public webpage and returns a hosted image URL. Supports both viewport-only and full-page captures. The returned URL is permanent and does not expire. 2 credits per screenshot.',
	},
	'webhooks.deleteWebhookEndpoint': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a webhook endpoint. All future event deliveries to its URL stop immediately. Deleting webhooks is free. No credits charged.',
	},
	'webhooks.getWebhookEndpoint': {
		riskLevel: 'read',
		description:
			"Return a single webhook endpoint's configuration: its delivery URL, the event types it is subscribed to, and whether delivery is currently paused. Reading webhook endpoints is free. No credits charged.",
	},
	'webhooks.listWebhookEndpoints': {
		riskLevel: 'read',
		description:
			"List every webhook endpoint configured for your organization, including each endpoint's delivery URL, subscribed event types, and paused state. Reading webhook endpoints is free. No credits charged.",
	},
	'webhooks.listWebhookEventTypes': {
		riskLevel: 'read',
		description:
			'List every event type you can subscribe a webhook endpoint to. Each entry includes a description of when the event fires and an example payload so you can build and test your receiver before creating an endpoint. No credits charged.',
	},
	'webhooks.sendTestWebhookEvent': {
		riskLevel: 'destructive',
		description:
			'Send an example payload of the given event type to a single webhook endpoint. Use this to verify your receiver accepts deliveries and parses payloads correctly before relying on real events. Sending test events is free. No credits charged.',
	},
	'webhooks.updateWebhookEndpoint': {
		riskLevel: 'destructive',
		description:
			'Update a webhook endpoint. Change its URL, replace the event types it is subscribed to, update its description, or pause and resume delivery. Only the fields you provide are changed. Updating webhooks is free. No credits charged.',
	},
	'x.twitterProfile': {
		riskLevel: 'read',
		description:
			'Fetches the public profile for a Twitter/X user by handle. Returns follower/following counts, bio, verification status, and account metadata. 2 credits per request.',
	},
	'x.twitterSearch': {
		riskLevel: 'read',
		description:
			"Searches for tweets matching a query. Returns a paginated list of matching tweets. Pass `output.nextCursor` as the next request’s `cursor`. Stop when it is null.\n\n**Query behavior:**\n- The query is run as written and supports X search operators, e.g. `lang:en`, `from:handle`, `since:2026-01-01`, `-filter:retweets`.\n- A broad OR term matches any tweet that contains it, so prefer specific phrases.\n- Very long exact phrases rarely match.\n\nA page with no matching tweets is still charged. To narrow results, check each tweet's `lang`, `isRetweet`, `isReply`, `createdAt`, and engagement counts. 2 credits per page of results.",
	},
	'x.twitterTweetDetails': {
		riskLevel: 'read',
		description:
			'Fetches details for a single tweet by its numeric ID. Returns full text, engagement metrics (likes, retweets, replies, views), and metadata. 2 credits per request.',
	},
	'x.twitterTweetQuotes': {
		riskLevel: 'read',
		description:
			'Fetches a page of quote tweets for a tweet. Pass `output.nextCursor` as the next request’s `cursor`. Stop when it is null. 2 credits per page of results.',
	},
	'x.twitterTweetReplies': {
		riskLevel: 'read',
		description:
			'Fetches a page of replies to a tweet. Pass `output.nextCursor` as the next request’s `cursor`. Stop when it is null. 2 credits per page of results.',
	},
	'x.twitterTweetRetweeters': {
		riskLevel: 'read',
		description:
			'Fetches a page of users who retweeted a tweet. Pass `output.nextCursor` as the next request’s `cursor`. Stop when it is null. 2 credits per page of results.',
	},
	'x.twitterUserFollowers': {
		riskLevel: 'read',
		description:
			'Fetches a page of followers for a Twitter/X user. Pass `output.nextCursor` as the next request’s `cursor`. Stop when it is null. 2 credits per page of results.',
	},
	'x.twitterUserFollowing': {
		riskLevel: 'read',
		description:
			'Fetches a page of accounts a Twitter/X user follows. Pass `output.nextCursor` as the next request’s `cursor`. Stop when it is null. 2 credits per page of results.',
	},
	'x.twitterUserMentions': {
		riskLevel: 'read',
		description:
			'Fetches a page of tweets that mention a Twitter/X user. Pass `output.nextCursor` as the next request’s `cursor`. Stop when it is null. 2 credits per page of results.',
	},
	'x.twitterUserTweets': {
		riskLevel: 'read',
		description:
			'Fetches the latest tweets for a Twitter/X user. Returns a paginated list of tweets with engagement metrics. Pass `output.nextCursor` as the next request’s `cursor`. Stop when it is null. 2 credits per page of results.',
	},
	'yelp.yelpPlace': {
		riskLevel: 'read',
		description:
			'Get detailed information about a Yelp Place. Search for Yelp places via /yelp/search endpoint. Business details can be up to 7 days old. 2 credits per business page.',
	},
	'yelp.yelpReviews': {
		riskLevel: 'read',
		description:
			'Get reviews of a Yelp business, paginated, with reviewer details, ratings, and full review text. Obtain the business ID via the /yelp/search endpoint. Reviews can be up to 7 days old. 2 credits per reviews page.',
	},
	'yelp.yelpSearch': {
		riskLevel: 'read',
		description:
			'Searches Yelp for businesses matching a query in a location, and returns matching businesses with ratings, review counts, and contact details. 2 credits per search.',
	},
	'youtube.youtubeChannel': {
		riskLevel: 'read',
		description:
			'Fetches metadata and videos for a YouTube channel. Returns subscriber count, description, video count, total views, and a paginated list of videos. Use `nextPageToken` from the response to paginate through additional video pages. 2 credits per page of results.',
	},
	'youtube.youtubeSearch': {
		riskLevel: 'read',
		description:
			'Searches YouTube for videos matching a query. Returns video titles, links, channel information, view counts, and durations. 2 credits per page of results.',
	},
	'youtube.youtubeTranscript': {
		riskLevel: 'read',
		description:
			'Fetches the timestamped transcript for a YouTube video. Returns all transcript segments and the list of languages available. Provide a full YouTube URL or a bare 11-character video ID. 2 credits per request.',
	},
	'youtube.youtubeVideoComments': {
		riskLevel: 'read',
		description:
			'Fetches a page of comments for a YouTube video. Returns comment text, author, like count, and reply count. Use `nextPageToken` from the response to paginate through additional pages. 2 credits per page of results.',
	},
	'youtube.youtubeVideoDetails': {
		riskLevel: 'read',
		description:
			'Fetches detailed metadata for a YouTube video including title, view count, like count, channel information, chapters, key moments, and available transcript languages. 2 credits per request.',
	},
} as const satisfies RequiredPluginEndpointMeta<typeof fiberaiEndpointsNested>;
