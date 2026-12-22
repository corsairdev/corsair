import type { z } from 'zod';
import {
	SemrushExtendedInputSchemas,
	SemrushExtendedOutputSchemas,
} from './extended-types';
import * as backlinks from './schemas/backlinks';
import * as common from './schemas/common';
import * as domainAnalytics from './schemas/domain-analytics';
import * as keywords from './schemas/keywords';
import * as organicSearch from './schemas/organic-search';
import * as paidSearch from './schemas/paid-search';
import * as projects from './schemas/projects';
import * as shoppingAds from './schemas/shopping-ads';

export * from './schemas/backlinks';
export * from './schemas/common';
export * from './schemas/domain-analytics';
export * from './schemas/domain-analytics-shared';
export * from './schemas/keywords';
export * from './schemas/organic-search';
export * from './schemas/paid-search';
export * from './schemas/projects';
export * from './schemas/shopping-ads';

export const SemrushEndpointInputSchemas = {
	// Projects (5)
	projectsList: projects.ProjectsListInputSchema,
	projectsGet: projects.ProjectsGetInputSchema,
	projectsCreate: projects.ProjectsCreateInputSchema,
	projectsUpdate: projects.ProjectsUpdateInputSchema,
	projectsDelete: projects.ProjectsDeleteInputSchema,

	// Keyword Reports (3)
	keywordsMetrics: keywords.KeywordsMetricsInputSchema,
	keywordsBroadMatch: keywords.KeywordsBroadMatchInputSchema,
	keywordsRelated: keywords.KeywordsRelatedInputSchema,

	// Backlinks (11)
	backlinksOverview: backlinks.BacklinksOverviewInputSchema,
	backlinksSummary: backlinks.BacklinksSummaryInputSchema,
	backlinksLinks: backlinks.BacklinksLinksInputSchema,
	backlinksRefDomains: backlinks.BacklinksRefDomainsInputSchema,
	backlinksRefIps: backlinks.BacklinksRefIpsInputSchema,
	backlinksPages: backlinks.BacklinksPagesInputSchema,
	backlinksAnchors: backlinks.BacklinksAnchorsInputSchema,
	backlinksScoreProfile: backlinks.BacklinksScoreProfileInputSchema,
	backlinksCompetitors: backlinks.BacklinksCompetitorsInputSchema,
	backlinksComparison: backlinks.BacklinksComparisonInputSchema,
	backlinksMatrix: backlinks.BacklinksMatrixInputSchema,

	// Domain Analytics Overview & Rankings (5)
	domainAnalyticsSupportedCountries:
		domainAnalytics.DomainAnalyticsSupportedCountriesInputSchema,
	domainAnalyticsDomainRankingsMonthly:
		domainAnalytics.DomainRankingsMonthlyInputSchema,
	domainAnalyticsDomainRankingsMonthlyTotal:
		domainAnalytics.DomainRankingsMonthlyTotalInputSchema,
	domainAnalyticsDomainSummariesMonthly:
		domainAnalytics.DomainSummariesMonthlyInputSchema,
	domainAnalyticsDomainSummariesTrendMonthly:
		domainAnalytics.DomainSummariesTrendMonthlyInputSchema,

	// Organic Search (14)
	organicSearchKeywordsMonthly: organicSearch.OrganicKeywordsMonthlyInputSchema,
	organicSearchKeywordsMonthlyTotal:
		organicSearch.OrganicKeywordsMonthlyTotalInputSchema,
	organicSearchKeywordsChangesMonthly:
		organicSearch.OrganicKeywordsChangesMonthlyInputSchema,
	organicSearchKeywordsChangesMonthlyTotal:
		organicSearch.OrganicKeywordsChangesMonthlyTotalInputSchema,
	organicSearchPagesMonthly: organicSearch.OrganicPagesMonthlyInputSchema,
	organicSearchPagesMonthlyTotal:
		organicSearch.OrganicPagesMonthlyTotalInputSchema,
	organicSearchPagesChangesMonthly:
		organicSearch.OrganicPagesChangesMonthlyInputSchema,
	organicSearchPagesChangesMonthlyTotal:
		organicSearch.OrganicPagesChangesMonthlyTotalInputSchema,
	organicSearchCompetitorsMonthly:
		organicSearch.OrganicCompetitorsMonthlyInputSchema,
	organicSearchCompetitorsMonthlyTotal:
		organicSearch.OrganicCompetitorsMonthlyTotalInputSchema,
	organicSearchSubdomainsMonthly:
		organicSearch.OrganicSubdomainsMonthlyInputSchema,
	organicSearchSubdomainsMonthlyTotal:
		organicSearch.OrganicSubdomainsMonthlyTotalInputSchema,
	organicSearchRankingsTrendMonthly:
		organicSearch.OrganicRankingsTrendMonthlyInputSchema,
	organicSearchSerpResultsMonthly:
		organicSearch.OrganicSerpResultsMonthlyInputSchema,

	// Keyword Gap (3)
	keywordGapMonthly: domainAnalytics.KeywordGapMonthlyInputSchema,
	keywordGapMonthlyCounts: domainAnalytics.KeywordGapMonthlyCountsInputSchema,
	keywordGapOverlapsMonthly:
		domainAnalytics.KeywordGapOverlapsMonthlyInputSchema,

	// Paid Search (19)
	paidSearchAdvertisementsMonthly:
		paidSearch.PaidSearchAdvertisementsMonthlyInputSchema,
	paidSearchAdvertisementsMonthlyTotal:
		paidSearch.PaidSearchAdvertisementsMonthlyTotalInputSchema,
	paidSearchKeywordsMonthly: paidSearch.PaidSearchKeywordsMonthlyInputSchema,
	paidSearchKeywordsMonthlyTotal:
		paidSearch.PaidSearchKeywordsMonthlyTotalInputSchema,
	paidSearchKeywordsChangesMonthly:
		paidSearch.PaidSearchKeywordsChangesMonthlyInputSchema,
	paidSearchKeywordsChangesMonthlyTotal:
		paidSearch.PaidSearchKeywordsChangesMonthlyTotalInputSchema,
	paidSearchPagesMonthly: paidSearch.PaidSearchPagesMonthlyInputSchema,
	paidSearchPagesMonthlyTotal:
		paidSearch.PaidSearchPagesMonthlyTotalInputSchema,
	paidSearchCompetitorsMonthly:
		paidSearch.PaidSearchCompetitorsMonthlyInputSchema,
	paidSearchCompetitorsMonthlyTotal:
		paidSearch.PaidSearchCompetitorsMonthlyTotalInputSchema,
	paidSearchSubdomainsMonthly:
		paidSearch.PaidSearchSubdomainsMonthlyInputSchema,
	paidSearchSubdomainsMonthlyTotal:
		paidSearch.PaidSearchSubdomainsMonthlyTotalInputSchema,
	paidSearchCoverage12Month: paidSearch.PaidSearchCoverage12MonthInputSchema,
	paidSearchCoverage12MonthTotal:
		paidSearch.PaidSearchCoverage12MonthTotalInputSchema,
	paidSearchRankingsTrendMonthly:
		paidSearch.PaidSearchRankingsTrendMonthlyInputSchema,
	paidSearchKeywordAdvertisementsMonthly:
		paidSearch.PaidSearchKeywordAdvertisementsMonthlyInputSchema,
	paidSearchKeywordAdvertisementsMonthlyTotal:
		paidSearch.PaidSearchKeywordAdvertisementsMonthlyTotalInputSchema,
	paidSearchKeywordAdvertisersMonthly:
		paidSearch.PaidSearchKeywordAdvertisersMonthlyInputSchema,
	paidSearchKeywordAdvertisersMonthlyTotal:
		paidSearch.PaidSearchKeywordAdvertisersMonthlyTotalInputSchema,

	// Shopping Ads (9)
	shoppingAdsMonthly: shoppingAds.ShoppingAdsMonthlyInputSchema,
	shoppingAdsMonthlyTotal: shoppingAds.ShoppingAdsMonthlyTotalInputSchema,
	shoppingAdsCompetitorsMonthly:
		shoppingAds.ShoppingAdsCompetitorsMonthlyInputSchema,
	shoppingAdsCompetitorsMonthlyTotal:
		shoppingAds.ShoppingAdsCompetitorsMonthlyTotalInputSchema,
	shoppingAdsKeywordsMonthly: shoppingAds.ShoppingAdsKeywordsMonthlyInputSchema,
	shoppingAdsKeywordsMonthlyTotal:
		shoppingAds.ShoppingAdsKeywordsMonthlyTotalInputSchema,
	shoppingAdsOverviewTrendMonthly:
		shoppingAds.ShoppingAdsOverviewTrendMonthlyInputSchema,
	shoppingAdsKeywordMonthly: shoppingAds.ShoppingAdsKeywordMonthlyInputSchema,
	shoppingAdsKeywordMonthlyTotal:
		shoppingAds.ShoppingAdsKeywordMonthlyTotalInputSchema,

	// Position Tracking, Site Audit, Traffic & Market, Local, Map Rank Tracker, Enterprise (142)
	...SemrushExtendedInputSchemas,
} as const;

export const SemrushEndpointOutputSchemas = {
	// Projects (5)
	projectsList: projects.ProjectsListOutputSchema,
	projectsGet: projects.ProjectsGetOutputSchema,
	projectsCreate: projects.ProjectsCreateOutputSchema,
	projectsUpdate: projects.ProjectsUpdateOutputSchema,
	projectsDelete: projects.ProjectsDeleteOutputSchema,

	// Keyword Reports (3)
	keywordsMetrics: keywords.KeywordsMetricsOutputSchema,
	keywordsBroadMatch: keywords.KeywordsBroadMatchOutputSchema,
	keywordsRelated: keywords.KeywordsRelatedOutputSchema,

	// Backlinks (11)
	backlinksOverview: backlinks.BacklinksOverviewOutputSchema,
	backlinksSummary: backlinks.BacklinksSummaryOutputSchema,
	backlinksLinks: backlinks.BacklinksLinksOutputSchema,
	backlinksRefDomains: backlinks.BacklinksRefDomainsOutputSchema,
	backlinksRefIps: backlinks.BacklinksRefIpsOutputSchema,
	backlinksPages: backlinks.BacklinksPagesOutputSchema,
	backlinksAnchors: backlinks.BacklinksAnchorsOutputSchema,
	backlinksScoreProfile: backlinks.BacklinksScoreProfileOutputSchema,
	backlinksCompetitors: backlinks.BacklinksCompetitorsOutputSchema,
	backlinksComparison: backlinks.BacklinksComparisonOutputSchema,
	backlinksMatrix: backlinks.BacklinksMatrixOutputSchema,

	// Domain Analytics Overview & Rankings (5)
	domainAnalyticsSupportedCountries:
		domainAnalytics.DomainAnalyticsSupportedCountriesOutputSchema,
	domainAnalyticsDomainRankingsMonthly:
		domainAnalytics.DomainRankingsMonthlyOutputSchema,
	domainAnalyticsDomainRankingsMonthlyTotal: common.SemrushTotalOutputSchema,
	domainAnalyticsDomainSummariesMonthly:
		domainAnalytics.DomainSummariesMonthlyOutputSchema,
	domainAnalyticsDomainSummariesTrendMonthly:
		domainAnalytics.DomainSummariesTrendMonthlyOutputSchema,

	// Organic Search (14)
	organicSearchKeywordsMonthly:
		organicSearch.OrganicKeywordsMonthlyOutputSchema,
	organicSearchKeywordsMonthlyTotal: common.SemrushTotalOutputSchema,
	organicSearchKeywordsChangesMonthly:
		organicSearch.OrganicKeywordsChangesMonthlyOutputSchema,
	organicSearchKeywordsChangesMonthlyTotal: common.SemrushTotalOutputSchema,
	organicSearchPagesMonthly: organicSearch.OrganicPagesMonthlyOutputSchema,
	organicSearchPagesMonthlyTotal: common.SemrushTotalOutputSchema,
	organicSearchPagesChangesMonthly:
		organicSearch.OrganicPagesChangesMonthlyOutputSchema,
	organicSearchPagesChangesMonthlyTotal: common.SemrushTotalOutputSchema,
	organicSearchCompetitorsMonthly:
		organicSearch.OrganicCompetitorsMonthlyOutputSchema,
	organicSearchCompetitorsMonthlyTotal: common.SemrushTotalOutputSchema,
	organicSearchSubdomainsMonthly:
		organicSearch.OrganicSubdomainsMonthlyOutputSchema,
	organicSearchSubdomainsMonthlyTotal: common.SemrushTotalOutputSchema,
	organicSearchRankingsTrendMonthly:
		organicSearch.OrganicRankingsTrendMonthlyOutputSchema,
	organicSearchSerpResultsMonthly:
		organicSearch.OrganicSerpResultsMonthlyOutputSchema,

	// Keyword Gap (3)
	keywordGapMonthly: domainAnalytics.KeywordGapMonthlyOutputSchema,
	keywordGapMonthlyCounts: domainAnalytics.KeywordGapMonthlyCountsOutputSchema,
	keywordGapOverlapsMonthly:
		domainAnalytics.KeywordGapOverlapsMonthlyOutputSchema,

	// Paid Search (19)
	paidSearchAdvertisementsMonthly:
		paidSearch.PaidSearchAdvertisementsMonthlyOutputSchema,
	paidSearchAdvertisementsMonthlyTotal: common.SemrushTotalOutputSchema,
	paidSearchKeywordsMonthly: paidSearch.PaidSearchKeywordsMonthlyOutputSchema,
	paidSearchKeywordsMonthlyTotal: common.SemrushTotalOutputSchema,
	paidSearchKeywordsChangesMonthly:
		paidSearch.PaidSearchKeywordsChangesMonthlyOutputSchema,
	paidSearchKeywordsChangesMonthlyTotal: common.SemrushTotalOutputSchema,
	paidSearchPagesMonthly: paidSearch.PaidSearchPagesMonthlyOutputSchema,
	paidSearchPagesMonthlyTotal: common.SemrushTotalOutputSchema,
	paidSearchCompetitorsMonthly:
		paidSearch.PaidSearchCompetitorsMonthlyOutputSchema,
	paidSearchCompetitorsMonthlyTotal: common.SemrushTotalOutputSchema,
	paidSearchSubdomainsMonthly:
		paidSearch.PaidSearchSubdomainsMonthlyOutputSchema,
	paidSearchSubdomainsMonthlyTotal: common.SemrushTotalOutputSchema,
	paidSearchCoverage12Month: paidSearch.PaidSearchCoverage12MonthOutputSchema,
	paidSearchCoverage12MonthTotal: common.SemrushTotalOutputSchema,
	paidSearchRankingsTrendMonthly:
		paidSearch.PaidSearchRankingsTrendMonthlyOutputSchema,
	paidSearchKeywordAdvertisementsMonthly:
		paidSearch.PaidSearchKeywordAdvertisementsMonthlyOutputSchema,
	paidSearchKeywordAdvertisementsMonthlyTotal: common.SemrushTotalOutputSchema,
	paidSearchKeywordAdvertisersMonthly:
		paidSearch.PaidSearchKeywordAdvertisersMonthlyOutputSchema,
	paidSearchKeywordAdvertisersMonthlyTotal: common.SemrushTotalOutputSchema,

	// Shopping Ads (9)
	shoppingAdsMonthly: shoppingAds.ShoppingAdsMonthlyOutputSchema,
	shoppingAdsMonthlyTotal: common.SemrushTotalOutputSchema,
	shoppingAdsCompetitorsMonthly:
		shoppingAds.ShoppingAdsCompetitorsMonthlyOutputSchema,
	shoppingAdsCompetitorsMonthlyTotal: common.SemrushTotalOutputSchema,
	shoppingAdsKeywordsMonthly:
		shoppingAds.ShoppingAdsKeywordsMonthlyOutputSchema,
	shoppingAdsKeywordsMonthlyTotal: common.SemrushTotalOutputSchema,
	shoppingAdsOverviewTrendMonthly:
		shoppingAds.ShoppingAdsOverviewTrendMonthlyOutputSchema,
	shoppingAdsKeywordMonthly: shoppingAds.ShoppingAdsKeywordMonthlyOutputSchema,
	shoppingAdsKeywordMonthlyTotal: common.SemrushTotalOutputSchema,

	...SemrushExtendedOutputSchemas,
} as const;

export type SemrushEndpointKey = keyof typeof SemrushEndpointInputSchemas;

export type SemrushEndpointInputs = {
	[K in SemrushEndpointKey]: z.infer<(typeof SemrushEndpointInputSchemas)[K]>;
};

export type SemrushEndpointOutputs = {
	[K in SemrushEndpointKey]: z.infer<(typeof SemrushEndpointOutputSchemas)[K]>;
};
