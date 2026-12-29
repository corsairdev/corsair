import type {
	AuthTypes,
	BindEndpoints,
	CorsairEndpoint,
	CorsairErrorHandler,
	CorsairPlugin,
	CorsairPluginContext,
	KeyBuilderContext,
	PickAuth,
	PluginAuthConfig,
	PluginPermissionsConfig,
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
	RequiredPluginWebhookSchemas,
} from 'corsair/core';
import { AuthMissingError } from 'corsair/core';
import {
	Backlinks,
	DomainAnalytics,
	KeywordGap,
	Keywords,
	OrganicSearch,
	PaidSearch,
	Projects,
	ShoppingAds,
} from './endpoints';
import {
	semrushExtendedEndpointMeta,
	semrushExtendedEndpointSchemas,
	semrushExtendedEndpointsNested,
} from './endpoints/extended-registry';
import type {
	SemrushEndpointInputs,
	SemrushEndpointKey,
	SemrushEndpointOutputs,
} from './endpoints/types';
import {
	SemrushEndpointInputSchemas,
	SemrushEndpointOutputSchemas,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { SemrushSchema } from './schema';

export type SemrushPluginOptions = {
	authType?: PickAuth<'api_key'>;
	key?: string;
	hooks?: InternalSemrushPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof semrushEndpointsNested>;
};

export type SemrushContext = CorsairPluginContext<
	typeof SemrushSchema,
	SemrushPluginOptions
>;

export type SemrushKeyBuilderContext = KeyBuilderContext<SemrushPluginOptions>;

export type SemrushBoundEndpoints = BindEndpoints<
	typeof semrushEndpointsNested
>;

type SemrushEndpoint<K extends keyof SemrushEndpointOutputs> = CorsairEndpoint<
	SemrushContext,
	SemrushEndpointInputs[K],
	SemrushEndpointOutputs[K]
>;

export type SemrushEndpoints = {
	[K in SemrushEndpointKey]: SemrushEndpoint<K>;
};

const semrushEndpointsNested = {
	projects: {
		list: Projects.list,
		get: Projects.get,
		create: Projects.create,
		update: Projects.update,
		delete: Projects.remove,
	},
	keywords: {
		metrics: Keywords.metrics,
		broadMatch: Keywords.broadMatch,
		related: Keywords.related,
	},
	backlinks: {
		overview: Backlinks.overview,
		summary: Backlinks.summary,
		links: Backlinks.links,
		refDomains: Backlinks.refDomains,
		refIps: Backlinks.refIps,
		pages: Backlinks.pages,
		anchors: Backlinks.anchors,
		scoreProfile: Backlinks.scoreProfile,
		competitors: Backlinks.competitors,
		comparison: Backlinks.comparison,
		matrix: Backlinks.matrix,
	},
	domainAnalytics: {
		supportedCountries: DomainAnalytics.supportedCountries,
		domainRankingsMonthly: DomainAnalytics.domainRankingsMonthly,
		domainRankingsMonthlyTotal: DomainAnalytics.domainRankingsMonthlyTotal,
		domainSummariesMonthly: DomainAnalytics.domainSummariesMonthly,
		domainSummariesTrendMonthly: DomainAnalytics.domainSummariesTrendMonthly,
	},
	organicSearch: {
		keywordsMonthly: OrganicSearch.keywordsMonthly,
		keywordsMonthlyTotal: OrganicSearch.keywordsMonthlyTotal,
		keywordsChangesMonthly: OrganicSearch.keywordsChangesMonthly,
		keywordsChangesMonthlyTotal: OrganicSearch.keywordsChangesMonthlyTotal,
		pagesMonthly: OrganicSearch.pagesMonthly,
		pagesMonthlyTotal: OrganicSearch.pagesMonthlyTotal,
		pagesChangesMonthly: OrganicSearch.pagesChangesMonthly,
		pagesChangesMonthlyTotal: OrganicSearch.pagesChangesMonthlyTotal,
		competitorsMonthly: OrganicSearch.competitorsMonthly,
		competitorsMonthlyTotal: OrganicSearch.competitorsMonthlyTotal,
		subdomainsMonthly: OrganicSearch.subdomainsMonthly,
		subdomainsMonthlyTotal: OrganicSearch.subdomainsMonthlyTotal,
		rankingsTrendMonthly: OrganicSearch.rankingsTrendMonthly,
		serpResultsMonthly: OrganicSearch.serpResultsMonthly,
	},
	keywordGap: {
		monthly: KeywordGap.monthly,
		monthlyCounts: KeywordGap.monthlyCounts,
		overlapsMonthly: KeywordGap.overlapsMonthly,
	},
	paidSearch: {
		advertisementsMonthly: PaidSearch.advertisementsMonthly,
		advertisementsMonthlyTotal: PaidSearch.advertisementsMonthlyTotal,
		keywordsMonthly: PaidSearch.keywordsMonthly,
		keywordsMonthlyTotal: PaidSearch.keywordsMonthlyTotal,
		keywordsChangesMonthly: PaidSearch.keywordsChangesMonthly,
		keywordsChangesMonthlyTotal: PaidSearch.keywordsChangesMonthlyTotal,
		pagesMonthly: PaidSearch.pagesMonthly,
		pagesMonthlyTotal: PaidSearch.pagesMonthlyTotal,
		competitorsMonthly: PaidSearch.competitorsMonthly,
		competitorsMonthlyTotal: PaidSearch.competitorsMonthlyTotal,
		subdomainsMonthly: PaidSearch.subdomainsMonthly,
		subdomainsMonthlyTotal: PaidSearch.subdomainsMonthlyTotal,
		coverage12Month: PaidSearch.coverage12Month,
		coverage12MonthTotal: PaidSearch.coverage12MonthTotal,
		rankingsTrendMonthly: PaidSearch.rankingsTrendMonthly,
		keywordAdvertisementsMonthly: PaidSearch.keywordAdvertisementsMonthly,
		keywordAdvertisementsMonthlyTotal:
			PaidSearch.keywordAdvertisementsMonthlyTotal,
		keywordAdvertisersMonthly: PaidSearch.keywordAdvertisersMonthly,
		keywordAdvertisersMonthlyTotal: PaidSearch.keywordAdvertisersMonthlyTotal,
	},
	shoppingAds: {
		monthly: ShoppingAds.monthly,
		monthlyTotal: ShoppingAds.monthlyTotal,
		competitorsMonthly: ShoppingAds.competitorsMonthly,
		competitorsMonthlyTotal: ShoppingAds.competitorsMonthlyTotal,
		keywordsMonthly: ShoppingAds.keywordsMonthly,
		keywordsMonthlyTotal: ShoppingAds.keywordsMonthlyTotal,
		overviewTrendMonthly: ShoppingAds.overviewTrendMonthly,
		keywordMonthly: ShoppingAds.keywordMonthly,
		keywordMonthlyTotal: ShoppingAds.keywordMonthlyTotal,
	},
	...semrushExtendedEndpointsNested,
} as const;

const semrushWebhooksNested = {} as const;

export const semrushEndpointSchemas = {
	// Projects (5)
	'projects.list': {
		input: SemrushEndpointInputSchemas.projectsList,
		output: SemrushEndpointOutputSchemas.projectsList,
	},
	'projects.get': {
		input: SemrushEndpointInputSchemas.projectsGet,
		output: SemrushEndpointOutputSchemas.projectsGet,
	},
	'projects.create': {
		input: SemrushEndpointInputSchemas.projectsCreate,
		output: SemrushEndpointOutputSchemas.projectsCreate,
	},
	'projects.update': {
		input: SemrushEndpointInputSchemas.projectsUpdate,
		output: SemrushEndpointOutputSchemas.projectsUpdate,
	},
	'projects.delete': {
		input: SemrushEndpointInputSchemas.projectsDelete,
		output: SemrushEndpointOutputSchemas.projectsDelete,
	},

	// Keyword Reports (3)
	'keywords.metrics': {
		input: SemrushEndpointInputSchemas.keywordsMetrics,
		output: SemrushEndpointOutputSchemas.keywordsMetrics,
	},
	'keywords.broadMatch': {
		input: SemrushEndpointInputSchemas.keywordsBroadMatch,
		output: SemrushEndpointOutputSchemas.keywordsBroadMatch,
	},
	'keywords.related': {
		input: SemrushEndpointInputSchemas.keywordsRelated,
		output: SemrushEndpointOutputSchemas.keywordsRelated,
	},

	// Backlinks (11)
	'backlinks.overview': {
		input: SemrushEndpointInputSchemas.backlinksOverview,
		output: SemrushEndpointOutputSchemas.backlinksOverview,
	},
	'backlinks.summary': {
		input: SemrushEndpointInputSchemas.backlinksSummary,
		output: SemrushEndpointOutputSchemas.backlinksSummary,
	},
	'backlinks.links': {
		input: SemrushEndpointInputSchemas.backlinksLinks,
		output: SemrushEndpointOutputSchemas.backlinksLinks,
	},
	'backlinks.refDomains': {
		input: SemrushEndpointInputSchemas.backlinksRefDomains,
		output: SemrushEndpointOutputSchemas.backlinksRefDomains,
	},
	'backlinks.refIps': {
		input: SemrushEndpointInputSchemas.backlinksRefIps,
		output: SemrushEndpointOutputSchemas.backlinksRefIps,
	},
	'backlinks.pages': {
		input: SemrushEndpointInputSchemas.backlinksPages,
		output: SemrushEndpointOutputSchemas.backlinksPages,
	},
	'backlinks.anchors': {
		input: SemrushEndpointInputSchemas.backlinksAnchors,
		output: SemrushEndpointOutputSchemas.backlinksAnchors,
	},
	'backlinks.scoreProfile': {
		input: SemrushEndpointInputSchemas.backlinksScoreProfile,
		output: SemrushEndpointOutputSchemas.backlinksScoreProfile,
	},
	'backlinks.competitors': {
		input: SemrushEndpointInputSchemas.backlinksCompetitors,
		output: SemrushEndpointOutputSchemas.backlinksCompetitors,
	},
	'backlinks.comparison': {
		input: SemrushEndpointInputSchemas.backlinksComparison,
		output: SemrushEndpointOutputSchemas.backlinksComparison,
	},
	'backlinks.matrix': {
		input: SemrushEndpointInputSchemas.backlinksMatrix,
		output: SemrushEndpointOutputSchemas.backlinksMatrix,
	},

	// Domain Analytics Overview & Rankings (5)
	'domainAnalytics.supportedCountries': {
		input: SemrushEndpointInputSchemas.domainAnalyticsSupportedCountries,
		output: SemrushEndpointOutputSchemas.domainAnalyticsSupportedCountries,
	},
	'domainAnalytics.domainRankingsMonthly': {
		input: SemrushEndpointInputSchemas.domainAnalyticsDomainRankingsMonthly,
		output: SemrushEndpointOutputSchemas.domainAnalyticsDomainRankingsMonthly,
	},
	'domainAnalytics.domainRankingsMonthlyTotal': {
		input:
			SemrushEndpointInputSchemas.domainAnalyticsDomainRankingsMonthlyTotal,
		output:
			SemrushEndpointOutputSchemas.domainAnalyticsDomainRankingsMonthlyTotal,
	},
	'domainAnalytics.domainSummariesMonthly': {
		input: SemrushEndpointInputSchemas.domainAnalyticsDomainSummariesMonthly,
		output: SemrushEndpointOutputSchemas.domainAnalyticsDomainSummariesMonthly,
	},
	'domainAnalytics.domainSummariesTrendMonthly': {
		input:
			SemrushEndpointInputSchemas.domainAnalyticsDomainSummariesTrendMonthly,
		output:
			SemrushEndpointOutputSchemas.domainAnalyticsDomainSummariesTrendMonthly,
	},

	// Organic Search (14)
	'organicSearch.keywordsMonthly': {
		input: SemrushEndpointInputSchemas.organicSearchKeywordsMonthly,
		output: SemrushEndpointOutputSchemas.organicSearchKeywordsMonthly,
	},
	'organicSearch.keywordsMonthlyTotal': {
		input: SemrushEndpointInputSchemas.organicSearchKeywordsMonthlyTotal,
		output: SemrushEndpointOutputSchemas.organicSearchKeywordsMonthlyTotal,
	},
	'organicSearch.keywordsChangesMonthly': {
		input: SemrushEndpointInputSchemas.organicSearchKeywordsChangesMonthly,
		output: SemrushEndpointOutputSchemas.organicSearchKeywordsChangesMonthly,
	},
	'organicSearch.keywordsChangesMonthlyTotal': {
		input: SemrushEndpointInputSchemas.organicSearchKeywordsChangesMonthlyTotal,
		output:
			SemrushEndpointOutputSchemas.organicSearchKeywordsChangesMonthlyTotal,
	},
	'organicSearch.pagesMonthly': {
		input: SemrushEndpointInputSchemas.organicSearchPagesMonthly,
		output: SemrushEndpointOutputSchemas.organicSearchPagesMonthly,
	},
	'organicSearch.pagesMonthlyTotal': {
		input: SemrushEndpointInputSchemas.organicSearchPagesMonthlyTotal,
		output: SemrushEndpointOutputSchemas.organicSearchPagesMonthlyTotal,
	},
	'organicSearch.pagesChangesMonthly': {
		input: SemrushEndpointInputSchemas.organicSearchPagesChangesMonthly,
		output: SemrushEndpointOutputSchemas.organicSearchPagesChangesMonthly,
	},
	'organicSearch.pagesChangesMonthlyTotal': {
		input: SemrushEndpointInputSchemas.organicSearchPagesChangesMonthlyTotal,
		output: SemrushEndpointOutputSchemas.organicSearchPagesChangesMonthlyTotal,
	},
	'organicSearch.competitorsMonthly': {
		input: SemrushEndpointInputSchemas.organicSearchCompetitorsMonthly,
		output: SemrushEndpointOutputSchemas.organicSearchCompetitorsMonthly,
	},
	'organicSearch.competitorsMonthlyTotal': {
		input: SemrushEndpointInputSchemas.organicSearchCompetitorsMonthlyTotal,
		output: SemrushEndpointOutputSchemas.organicSearchCompetitorsMonthlyTotal,
	},
	'organicSearch.subdomainsMonthly': {
		input: SemrushEndpointInputSchemas.organicSearchSubdomainsMonthly,
		output: SemrushEndpointOutputSchemas.organicSearchSubdomainsMonthly,
	},
	'organicSearch.subdomainsMonthlyTotal': {
		input: SemrushEndpointInputSchemas.organicSearchSubdomainsMonthlyTotal,
		output: SemrushEndpointOutputSchemas.organicSearchSubdomainsMonthlyTotal,
	},
	'organicSearch.rankingsTrendMonthly': {
		input: SemrushEndpointInputSchemas.organicSearchRankingsTrendMonthly,
		output: SemrushEndpointOutputSchemas.organicSearchRankingsTrendMonthly,
	},
	'organicSearch.serpResultsMonthly': {
		input: SemrushEndpointInputSchemas.organicSearchSerpResultsMonthly,
		output: SemrushEndpointOutputSchemas.organicSearchSerpResultsMonthly,
	},

	// Keyword Gap (3)
	'keywordGap.monthly': {
		input: SemrushEndpointInputSchemas.keywordGapMonthly,
		output: SemrushEndpointOutputSchemas.keywordGapMonthly,
	},
	'keywordGap.monthlyCounts': {
		input: SemrushEndpointInputSchemas.keywordGapMonthlyCounts,
		output: SemrushEndpointOutputSchemas.keywordGapMonthlyCounts,
	},
	'keywordGap.overlapsMonthly': {
		input: SemrushEndpointInputSchemas.keywordGapOverlapsMonthly,
		output: SemrushEndpointOutputSchemas.keywordGapOverlapsMonthly,
	},

	// Paid Search (19)
	'paidSearch.advertisementsMonthly': {
		input: SemrushEndpointInputSchemas.paidSearchAdvertisementsMonthly,
		output: SemrushEndpointOutputSchemas.paidSearchAdvertisementsMonthly,
	},
	'paidSearch.advertisementsMonthlyTotal': {
		input: SemrushEndpointInputSchemas.paidSearchAdvertisementsMonthlyTotal,
		output: SemrushEndpointOutputSchemas.paidSearchAdvertisementsMonthlyTotal,
	},
	'paidSearch.keywordsMonthly': {
		input: SemrushEndpointInputSchemas.paidSearchKeywordsMonthly,
		output: SemrushEndpointOutputSchemas.paidSearchKeywordsMonthly,
	},
	'paidSearch.keywordsMonthlyTotal': {
		input: SemrushEndpointInputSchemas.paidSearchKeywordsMonthlyTotal,
		output: SemrushEndpointOutputSchemas.paidSearchKeywordsMonthlyTotal,
	},
	'paidSearch.keywordsChangesMonthly': {
		input: SemrushEndpointInputSchemas.paidSearchKeywordsChangesMonthly,
		output: SemrushEndpointOutputSchemas.paidSearchKeywordsChangesMonthly,
	},
	'paidSearch.keywordsChangesMonthlyTotal': {
		input: SemrushEndpointInputSchemas.paidSearchKeywordsChangesMonthlyTotal,
		output: SemrushEndpointOutputSchemas.paidSearchKeywordsChangesMonthlyTotal,
	},
	'paidSearch.pagesMonthly': {
		input: SemrushEndpointInputSchemas.paidSearchPagesMonthly,
		output: SemrushEndpointOutputSchemas.paidSearchPagesMonthly,
	},
	'paidSearch.pagesMonthlyTotal': {
		input: SemrushEndpointInputSchemas.paidSearchPagesMonthlyTotal,
		output: SemrushEndpointOutputSchemas.paidSearchPagesMonthlyTotal,
	},
	'paidSearch.competitorsMonthly': {
		input: SemrushEndpointInputSchemas.paidSearchCompetitorsMonthly,
		output: SemrushEndpointOutputSchemas.paidSearchCompetitorsMonthly,
	},
	'paidSearch.competitorsMonthlyTotal': {
		input: SemrushEndpointInputSchemas.paidSearchCompetitorsMonthlyTotal,
		output: SemrushEndpointOutputSchemas.paidSearchCompetitorsMonthlyTotal,
	},
	'paidSearch.subdomainsMonthly': {
		input: SemrushEndpointInputSchemas.paidSearchSubdomainsMonthly,
		output: SemrushEndpointOutputSchemas.paidSearchSubdomainsMonthly,
	},
	'paidSearch.subdomainsMonthlyTotal': {
		input: SemrushEndpointInputSchemas.paidSearchSubdomainsMonthlyTotal,
		output: SemrushEndpointOutputSchemas.paidSearchSubdomainsMonthlyTotal,
	},
	'paidSearch.coverage12Month': {
		input: SemrushEndpointInputSchemas.paidSearchCoverage12Month,
		output: SemrushEndpointOutputSchemas.paidSearchCoverage12Month,
	},
	'paidSearch.coverage12MonthTotal': {
		input: SemrushEndpointInputSchemas.paidSearchCoverage12MonthTotal,
		output: SemrushEndpointOutputSchemas.paidSearchCoverage12MonthTotal,
	},
	'paidSearch.rankingsTrendMonthly': {
		input: SemrushEndpointInputSchemas.paidSearchRankingsTrendMonthly,
		output: SemrushEndpointOutputSchemas.paidSearchRankingsTrendMonthly,
	},
	'paidSearch.keywordAdvertisementsMonthly': {
		input: SemrushEndpointInputSchemas.paidSearchKeywordAdvertisementsMonthly,
		output: SemrushEndpointOutputSchemas.paidSearchKeywordAdvertisementsMonthly,
	},
	'paidSearch.keywordAdvertisementsMonthlyTotal': {
		input:
			SemrushEndpointInputSchemas.paidSearchKeywordAdvertisementsMonthlyTotal,
		output:
			SemrushEndpointOutputSchemas.paidSearchKeywordAdvertisementsMonthlyTotal,
	},
	'paidSearch.keywordAdvertisersMonthly': {
		input: SemrushEndpointInputSchemas.paidSearchKeywordAdvertisersMonthly,
		output: SemrushEndpointOutputSchemas.paidSearchKeywordAdvertisersMonthly,
	},
	'paidSearch.keywordAdvertisersMonthlyTotal': {
		input: SemrushEndpointInputSchemas.paidSearchKeywordAdvertisersMonthlyTotal,
		output:
			SemrushEndpointOutputSchemas.paidSearchKeywordAdvertisersMonthlyTotal,
	},

	// Shopping Ads (9)
	'shoppingAds.monthly': {
		input: SemrushEndpointInputSchemas.shoppingAdsMonthly,
		output: SemrushEndpointOutputSchemas.shoppingAdsMonthly,
	},
	'shoppingAds.monthlyTotal': {
		input: SemrushEndpointInputSchemas.shoppingAdsMonthlyTotal,
		output: SemrushEndpointOutputSchemas.shoppingAdsMonthlyTotal,
	},
	'shoppingAds.competitorsMonthly': {
		input: SemrushEndpointInputSchemas.shoppingAdsCompetitorsMonthly,
		output: SemrushEndpointOutputSchemas.shoppingAdsCompetitorsMonthly,
	},
	'shoppingAds.competitorsMonthlyTotal': {
		input: SemrushEndpointInputSchemas.shoppingAdsCompetitorsMonthlyTotal,
		output: SemrushEndpointOutputSchemas.shoppingAdsCompetitorsMonthlyTotal,
	},
	'shoppingAds.keywordsMonthly': {
		input: SemrushEndpointInputSchemas.shoppingAdsKeywordsMonthly,
		output: SemrushEndpointOutputSchemas.shoppingAdsKeywordsMonthly,
	},
	'shoppingAds.keywordsMonthlyTotal': {
		input: SemrushEndpointInputSchemas.shoppingAdsKeywordsMonthlyTotal,
		output: SemrushEndpointOutputSchemas.shoppingAdsKeywordsMonthlyTotal,
	},
	'shoppingAds.overviewTrendMonthly': {
		input: SemrushEndpointInputSchemas.shoppingAdsOverviewTrendMonthly,
		output: SemrushEndpointOutputSchemas.shoppingAdsOverviewTrendMonthly,
	},
	'shoppingAds.keywordMonthly': {
		input: SemrushEndpointInputSchemas.shoppingAdsKeywordMonthly,
		output: SemrushEndpointOutputSchemas.shoppingAdsKeywordMonthly,
	},
	'shoppingAds.keywordMonthlyTotal': {
		input: SemrushEndpointInputSchemas.shoppingAdsKeywordMonthlyTotal,
		output: SemrushEndpointOutputSchemas.shoppingAdsKeywordMonthlyTotal,
	},

	...semrushExtendedEndpointSchemas,
} as const satisfies RequiredPluginEndpointSchemas<
	typeof semrushEndpointsNested
>;

const semrushWebhookSchemas =
	{} as const satisfies RequiredPluginWebhookSchemas<
		typeof semrushWebhooksNested
	>;

const semrushEndpointMeta = {
	// Projects (5)
	'projects.list': {
		riskLevel: 'read',
		description:
			'List accessible Semrush projects with optional scope, limit, and offset pagination',
	},
	'projects.get': {
		riskLevel: 'read',
		description: 'Get details for a single Semrush project by project ID',
	},
	'projects.create': {
		riskLevel: 'write',
		description: 'Create a new Semrush project for a domain',
	},
	'projects.update': {
		riskLevel: 'write',
		description: 'Rename an existing Semrush project by project ID',
	},
	'projects.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Permanently delete a Semrush project and all associated tools, settings, and history',
	},

	// Keyword Reports (3)
	'keywords.metrics': {
		riskLevel: 'read',
		description:
			'Get monthly search volume, CPC, keyword difficulty, intent, trends, and SERP features for a keyword',
	},
	'keywords.broadMatch': {
		riskLevel: 'read',
		description:
			'List broad match keyword ideas and SEO/PPC metrics for a seed keyword',
	},
	'keywords.related': {
		riskLevel: 'read',
		description:
			'List semantically related keyword ideas, relevance scores, and SEO/PPC metrics',
	},

	// Backlinks (11)
	'backlinks.overview': {
		riskLevel: 'read',
		description:
			'Get a high-level backlink profile summary (authority score, referring domains, follow/nofollow counts) for a target',
	},
	'backlinks.summary': {
		riskLevel: 'read',
		description:
			'Get historical monthly backlink metrics across a date range for a domain, subdomain, or page',
	},
	'backlinks.links': {
		riskLevel: 'read',
		description:
			'List individual inbound backlinks pointing to a target URL with anchor text and link attributes',
	},
	'backlinks.refDomains': {
		riskLevel: 'read',
		description:
			'List referring domains linking to a target URL with authority score and backlink counts',
	},
	'backlinks.refIps': {
		riskLevel: 'read',
		description:
			'List referring IP addresses and Class C subnets linking to a target URL',
	},
	'backlinks.pages': {
		riskLevel: 'read',
		description:
			'List indexed pages for the target URL with backlinks, referring domains, and HTTP status metadata',
	},
	'backlinks.anchors': {
		riskLevel: 'read',
		description:
			'List anchor texts used in inbound links to a target URL with domain and backlink counts',
	},
	'backlinks.scoreProfile': {
		riskLevel: 'read',
		description:
			'Get the Authority Score distribution across referring domains for a target URL',
	},
	'backlinks.competitors': {
		riskLevel: 'read',
		description:
			'List competing domains sharing referring domains with the target domain',
	},
	'backlinks.comparison': {
		riskLevel: 'read',
		description:
			'Compare high-level backlink metrics side-by-side for up to 10 target URLs or domains',
	},
	'backlinks.matrix': {
		riskLevel: 'read',
		description:
			'Compare overlapping referring domains across up to 6 target URLs in a link matrix',
	},

	// Domain Analytics Overview & Rankings (5)
	'domainAnalytics.supportedCountries': {
		riskLevel: 'read',
		description:
			'List supported Semrush Domain Analytics country and device databases',
	},
	'domainAnalytics.domainRankingsMonthly': {
		riskLevel: 'read',
		description:
			'Get monthly domain rankings for the selected country and device type with organic and paid traffic estimates',
	},
	'domainAnalytics.domainRankingsMonthlyTotal': {
		riskLevel: 'read',
		description:
			'Get the total count of ranked domains matching Domain Rankings filter criteria',
	},
	'domainAnalytics.domainSummariesMonthly': {
		riskLevel: 'read',
		description:
			'Get monthly domain summary rank and organic/paid traffic metrics for a target',
	},
	'domainAnalytics.domainSummariesTrendMonthly': {
		riskLevel: 'read',
		description:
			'Get historical monthly rank, organic traffic, and keyword count trends for a target',
	},

	// Organic Search (14)
	'organicSearch.keywordsMonthly': {
		riskLevel: 'read',
		description:
			'List monthly organic keyword rankings, positions, traffic, and SERP features for a target',
	},
	'organicSearch.keywordsMonthlyTotal': {
		riskLevel: 'read',
		description:
			'Get the total count of organic keyword positions for a target in a country and month',
	},
	'organicSearch.keywordsChangesMonthly': {
		riskLevel: 'read',
		description:
			'Compare monthly organic keyword position changes (new, lost, improved, declined) between two months',
	},
	'organicSearch.keywordsChangesMonthlyTotal': {
		riskLevel: 'read',
		description:
			'Get the total count of organic keyword position changes between two months',
	},
	'organicSearch.pagesMonthly': {
		riskLevel: 'read',
		description:
			'List monthly organic top-performing pages for a target with traffic share and intent breakdown',
	},
	'organicSearch.pagesMonthlyTotal': {
		riskLevel: 'read',
		description: 'Get the total count of organically ranked pages for a target',
	},
	'organicSearch.pagesChangesMonthly': {
		riskLevel: 'read',
		description:
			'Compare monthly organic traffic and keyword changes per URL between two months',
	},
	'organicSearch.pagesChangesMonthlyTotal': {
		riskLevel: 'read',
		description:
			'Get the total count of changed organic pages between two months',
	},
	'organicSearch.competitorsMonthly': {
		riskLevel: 'read',
		description:
			'List monthly organic search competitors with common keywords and competition density',
	},
	'organicSearch.competitorsMonthlyTotal': {
		riskLevel: 'read',
		description:
			'Get the total count of organic search competitors for a domain',
	},
	'organicSearch.subdomainsMonthly': {
		riskLevel: 'read',
		description:
			'List monthly organic keyword and traffic breakdown across subdomains of a root domain',
	},
	'organicSearch.subdomainsMonthlyTotal': {
		riskLevel: 'read',
		description:
			'Get the total count of subdomains with organic rankings for a domain',
	},
	'organicSearch.rankingsTrendMonthly': {
		riskLevel: 'read',
		description:
			'Get historical monthly organic position and traffic trends across a date range',
	},
	'organicSearch.serpResultsMonthly': {
		riskLevel: 'read',
		description:
			'Get monthly top organic SERP results and traffic estimates for a keyword',
	},

	// Keyword Gap (3)
	'keywordGap.monthly': {
		riskLevel: 'read',
		description:
			'Analyze keyword overlap, unique, missing, strong, or weak opportunities between two targets',
	},
	'keywordGap.monthlyCounts': {
		riskLevel: 'read',
		description:
			'Get monthly keyword gap counts across intersection categories for two targets',
	},
	'keywordGap.overlapsMonthly': {
		riskLevel: 'read',
		description:
			'Get monthly keyword overlap breakdown counts between target and competitor',
	},

	// Paid Search (19)
	'paidSearch.advertisementsMonthly': {
		riskLevel: 'read',
		description:
			'List monthly Google Ads text advertisements and landing pages for a target',
	},
	'paidSearch.advertisementsMonthlyTotal': {
		riskLevel: 'read',
		description:
			'Get the total count of monthly paid search advertisements for a target',
	},
	'paidSearch.keywordsMonthly': {
		riskLevel: 'read',
		description:
			'List monthly paid search keywords, ad positions, CPC, and traffic for a target',
	},
	'paidSearch.keywordsMonthlyTotal': {
		riskLevel: 'read',
		description:
			'Get the total count of monthly paid search keyword positions for a target',
	},
	'paidSearch.keywordsChangesMonthly': {
		riskLevel: 'read',
		description:
			'List monthly paid search keyword position changes for a target',
	},
	'paidSearch.keywordsChangesMonthlyTotal': {
		riskLevel: 'read',
		description:
			'Get the total count of monthly paid search keyword position changes for a target',
	},
	'paidSearch.pagesMonthly': {
		riskLevel: 'read',
		description:
			'List monthly paid search landing pages with ad positions and traffic metrics',
	},
	'paidSearch.pagesMonthlyTotal': {
		riskLevel: 'read',
		description:
			'Get the total count of monthly paid search landing pages for a target',
	},
	'paidSearch.competitorsMonthly': {
		riskLevel: 'read',
		description:
			'List monthly paid search competitors bidding on overlapping keywords',
	},
	'paidSearch.competitorsMonthlyTotal': {
		riskLevel: 'read',
		description: 'Get the total count of monthly paid search competitors',
	},
	'paidSearch.subdomainsMonthly': {
		riskLevel: 'read',
		description:
			'List monthly paid search ad positions and traffic across subdomains of a domain',
	},
	'paidSearch.subdomainsMonthlyTotal': {
		riskLevel: 'read',
		description:
			'Get the total count of subdomains running paid search ads for a domain',
	},
	'paidSearch.coverage12Month': {
		riskLevel: 'read',
		description:
			'Get 12-month paid search keyword coverage history and best monthly ad positions',
	},
	'paidSearch.coverage12MonthTotal': {
		riskLevel: 'read',
		description:
			'Get the total count of keywords in 12-month paid search coverage',
	},
	'paidSearch.rankingsTrendMonthly': {
		riskLevel: 'read',
		description:
			'Get historical monthly paid search position distribution and traffic trends',
	},
	'paidSearch.keywordAdvertisementsMonthly': {
		riskLevel: 'read',
		description:
			'List monthly Google Ads copy creatives triggered by a specific keyword',
	},
	'paidSearch.keywordAdvertisementsMonthlyTotal': {
		riskLevel: 'read',
		description:
			'Get the total count of monthly paid advertisements for a keyword',
	},
	'paidSearch.keywordAdvertisersMonthly': {
		riskLevel: 'read',
		description:
			'List monthly advertisers bidding on a specific keyword with estimated ad traffic',
	},
	'paidSearch.keywordAdvertisersMonthlyTotal': {
		riskLevel: 'read',
		description:
			'Get the total count of monthly advertisers bidding on a keyword',
	},

	// Shopping Ads (9)
	'shoppingAds.monthly': {
		riskLevel: 'read',
		description:
			'List monthly Google Shopping (PLA) advertisements, prices, and merchant titles for a target',
	},
	'shoppingAds.monthlyTotal': {
		riskLevel: 'read',
		description:
			'Get the total count of monthly Shopping advertisements for a target',
	},
	'shoppingAds.competitorsMonthly': {
		riskLevel: 'read',
		description:
			'List monthly Google Shopping competitors sharing PLA keyword auctions with a domain',
	},
	'shoppingAds.competitorsMonthlyTotal': {
		riskLevel: 'read',
		description: 'Get the total count of monthly Shopping Ads competitors',
	},
	'shoppingAds.keywordsMonthly': {
		riskLevel: 'read',
		description:
			'List monthly Shopping Ads keyword positions, product prices, and merchants for a target',
	},
	'shoppingAds.keywordsMonthlyTotal': {
		riskLevel: 'read',
		description:
			'Get the total count of monthly Shopping Ads keyword positions for a target',
	},
	'shoppingAds.overviewTrendMonthly': {
		riskLevel: 'read',
		description:
			'Get historical monthly Shopping Ads positions and ad count trends for a target',
	},
	'shoppingAds.keywordMonthly': {
		riskLevel: 'read',
		description:
			'List monthly Google Shopping product ads triggered by a specific keyword',
	},
	'shoppingAds.keywordMonthlyTotal': {
		riskLevel: 'read',
		description:
			'Get the total count of monthly Shopping product ads for a keyword',
	},

	...semrushExtendedEndpointMeta,
} as const satisfies RequiredPluginEndpointMeta<typeof semrushEndpointsNested>;

const defaultAuthType = 'api_key' satisfies AuthTypes;

export const semrushAuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;

export type BaseSemrushPlugin<T extends SemrushPluginOptions> = CorsairPlugin<
	'semrush',
	typeof SemrushSchema,
	typeof semrushEndpointsNested,
	typeof semrushWebhooksNested,
	T,
	typeof defaultAuthType
>;

export type InternalSemrushPlugin = BaseSemrushPlugin<SemrushPluginOptions>;

export type ExternalSemrushPlugin<T extends SemrushPluginOptions> =
	BaseSemrushPlugin<T>;

export function semrush(): ExternalSemrushPlugin<SemrushPluginOptions>;
export function semrush<const T extends SemrushPluginOptions>(
	incomingOptions: T,
): ExternalSemrushPlugin<T>;
export function semrush(
	incomingOptions: SemrushPluginOptions = {},
): InternalSemrushPlugin {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'semrush',
		authConfig: semrushAuthConfig,
		schema: SemrushSchema,
		options,
		hooks: options.hooks,
		webhookHooks: undefined,
		endpoints: semrushEndpointsNested,
		webhooks: semrushWebhooksNested,
		endpointMeta: semrushEndpointMeta,
		endpointSchemas: semrushEndpointSchemas,
		webhookSchemas: semrushWebhookSchemas,
		pluginWebhookMatcher: undefined,
		errorHandlers: {
			...errorHandlers,
			...options.errorHandlers,
		},
		keyBuilder: async (ctx: SemrushKeyBuilderContext, source) => {
			if (source === 'endpoint' && options.key) {
				return options.key;
			}
			if (source === 'endpoint') {
				if (!ctx.keys) {
					throw new AuthMissingError('semrush', 'api_key');
				}
				try {
					const key = await ctx.keys.get_api_key();
					if (key) return key;
				} catch (error) {
					if (
						error instanceof AuthMissingError ||
						(error instanceof Error && /no dek found/i.test(error.message))
					) {
						throw new AuthMissingError('semrush', 'api_key');
					}
					throw error;
				}
			}
			throw new AuthMissingError('semrush', 'api_key');
		},
	} satisfies InternalSemrushPlugin;
}

export type {
	SemrushEndpointInputs,
	SemrushEndpointOutputs,
} from './endpoints/types';
export { SemrushSchema } from './schema';
