import type { SemrushEndpoints } from '../index';
import { createSemrushGet } from './helpers';
import {
	SemrushEndpointInputSchemas,
	SemrushEndpointOutputSchemas,
} from './types';

export const advertisementsMonthly: SemrushEndpoints['paidSearchAdvertisementsMonthly'] =
	createSemrushGet(
		'semrush.paidSearch.advertisementsMonthly',
		'/domain-analytics/v1/paid-search/advertisements/monthly',
		SemrushEndpointInputSchemas.paidSearchAdvertisementsMonthly,
		SemrushEndpointOutputSchemas.paidSearchAdvertisementsMonthly,
	);

export const advertisementsMonthlyTotal: SemrushEndpoints['paidSearchAdvertisementsMonthlyTotal'] =
	createSemrushGet(
		'semrush.paidSearch.advertisementsMonthlyTotal',
		'/domain-analytics/v1/paid-search/advertisements/monthly/total',
		SemrushEndpointInputSchemas.paidSearchAdvertisementsMonthlyTotal,
		SemrushEndpointOutputSchemas.paidSearchAdvertisementsMonthlyTotal,
	);

export const keywordsMonthly: SemrushEndpoints['paidSearchKeywordsMonthly'] =
	createSemrushGet(
		'semrush.paidSearch.keywordsMonthly',
		'/domain-analytics/v1/paid-search/keywords/monthly',
		SemrushEndpointInputSchemas.paidSearchKeywordsMonthly,
		SemrushEndpointOutputSchemas.paidSearchKeywordsMonthly,
	);

export const keywordsMonthlyTotal: SemrushEndpoints['paidSearchKeywordsMonthlyTotal'] =
	createSemrushGet(
		'semrush.paidSearch.keywordsMonthlyTotal',
		'/domain-analytics/v1/paid-search/keywords/monthly/total',
		SemrushEndpointInputSchemas.paidSearchKeywordsMonthlyTotal,
		SemrushEndpointOutputSchemas.paidSearchKeywordsMonthlyTotal,
	);

export const keywordsChangesMonthly: SemrushEndpoints['paidSearchKeywordsChangesMonthly'] =
	createSemrushGet(
		'semrush.paidSearch.keywordsChangesMonthly',
		'/domain-analytics/v1/paid-search/keywords/changes/monthly',
		SemrushEndpointInputSchemas.paidSearchKeywordsChangesMonthly,
		SemrushEndpointOutputSchemas.paidSearchKeywordsChangesMonthly,
	);

export const keywordsChangesMonthlyTotal: SemrushEndpoints['paidSearchKeywordsChangesMonthlyTotal'] =
	createSemrushGet(
		'semrush.paidSearch.keywordsChangesMonthlyTotal',
		'/domain-analytics/v1/paid-search/keywords/changes/monthly/total',
		SemrushEndpointInputSchemas.paidSearchKeywordsChangesMonthlyTotal,
		SemrushEndpointOutputSchemas.paidSearchKeywordsChangesMonthlyTotal,
	);

export const pagesMonthly: SemrushEndpoints['paidSearchPagesMonthly'] =
	createSemrushGet(
		'semrush.paidSearch.pagesMonthly',
		'/domain-analytics/v1/paid-search/pages/monthly',
		SemrushEndpointInputSchemas.paidSearchPagesMonthly,
		SemrushEndpointOutputSchemas.paidSearchPagesMonthly,
	);

export const pagesMonthlyTotal: SemrushEndpoints['paidSearchPagesMonthlyTotal'] =
	createSemrushGet(
		'semrush.paidSearch.pagesMonthlyTotal',
		'/domain-analytics/v1/paid-search/pages/monthly/total',
		SemrushEndpointInputSchemas.paidSearchPagesMonthlyTotal,
		SemrushEndpointOutputSchemas.paidSearchPagesMonthlyTotal,
	);

export const competitorsMonthly: SemrushEndpoints['paidSearchCompetitorsMonthly'] =
	createSemrushGet(
		'semrush.paidSearch.competitorsMonthly',
		'/domain-analytics/v1/paid-search/competitors/monthly',
		SemrushEndpointInputSchemas.paidSearchCompetitorsMonthly,
		SemrushEndpointOutputSchemas.paidSearchCompetitorsMonthly,
	);

export const competitorsMonthlyTotal: SemrushEndpoints['paidSearchCompetitorsMonthlyTotal'] =
	createSemrushGet(
		'semrush.paidSearch.competitorsMonthlyTotal',
		'/domain-analytics/v1/paid-search/competitors/monthly/total',
		SemrushEndpointInputSchemas.paidSearchCompetitorsMonthlyTotal,
		SemrushEndpointOutputSchemas.paidSearchCompetitorsMonthlyTotal,
	);

export const subdomainsMonthly: SemrushEndpoints['paidSearchSubdomainsMonthly'] =
	createSemrushGet(
		'semrush.paidSearch.subdomainsMonthly',
		'/domain-analytics/v1/paid-search/subdomains/monthly',
		SemrushEndpointInputSchemas.paidSearchSubdomainsMonthly,
		SemrushEndpointOutputSchemas.paidSearchSubdomainsMonthly,
	);

export const subdomainsMonthlyTotal: SemrushEndpoints['paidSearchSubdomainsMonthlyTotal'] =
	createSemrushGet(
		'semrush.paidSearch.subdomainsMonthlyTotal',
		'/domain-analytics/v1/paid-search/subdomains/monthly/total',
		SemrushEndpointInputSchemas.paidSearchSubdomainsMonthlyTotal,
		SemrushEndpointOutputSchemas.paidSearchSubdomainsMonthlyTotal,
	);

export const coverage12Month: SemrushEndpoints['paidSearchCoverage12Month'] =
	createSemrushGet(
		'semrush.paidSearch.coverage12Month',
		'/domain-analytics/v1/paid-search/coverage/12-month',
		SemrushEndpointInputSchemas.paidSearchCoverage12Month,
		SemrushEndpointOutputSchemas.paidSearchCoverage12Month,
	);

export const coverage12MonthTotal: SemrushEndpoints['paidSearchCoverage12MonthTotal'] =
	createSemrushGet(
		'semrush.paidSearch.coverage12MonthTotal',
		'/domain-analytics/v1/paid-search/coverage/12-month/total',
		SemrushEndpointInputSchemas.paidSearchCoverage12MonthTotal,
		SemrushEndpointOutputSchemas.paidSearchCoverage12MonthTotal,
	);

export const rankingsTrendMonthly: SemrushEndpoints['paidSearchRankingsTrendMonthly'] =
	createSemrushGet(
		'semrush.paidSearch.rankingsTrendMonthly',
		'/domain-analytics/v1/paid-search/rankings/trend/monthly',
		SemrushEndpointInputSchemas.paidSearchRankingsTrendMonthly,
		SemrushEndpointOutputSchemas.paidSearchRankingsTrendMonthly,
	);

export const keywordAdvertisementsMonthly: SemrushEndpoints['paidSearchKeywordAdvertisementsMonthly'] =
	createSemrushGet(
		'semrush.paidSearch.keywordAdvertisementsMonthly',
		'/domain-analytics/v1/keywords/advertisements/monthly',
		SemrushEndpointInputSchemas.paidSearchKeywordAdvertisementsMonthly,
		SemrushEndpointOutputSchemas.paidSearchKeywordAdvertisementsMonthly,
	);

export const keywordAdvertisementsMonthlyTotal: SemrushEndpoints['paidSearchKeywordAdvertisementsMonthlyTotal'] =
	createSemrushGet(
		'semrush.paidSearch.keywordAdvertisementsMonthlyTotal',
		'/domain-analytics/v1/keywords/advertisements/monthly/total',
		SemrushEndpointInputSchemas.paidSearchKeywordAdvertisementsMonthlyTotal,
		SemrushEndpointOutputSchemas.paidSearchKeywordAdvertisementsMonthlyTotal,
	);

export const keywordAdvertisersMonthly: SemrushEndpoints['paidSearchKeywordAdvertisersMonthly'] =
	createSemrushGet(
		'semrush.paidSearch.keywordAdvertisersMonthly',
		'/domain-analytics/v1/keywords/advertisers/monthly',
		SemrushEndpointInputSchemas.paidSearchKeywordAdvertisersMonthly,
		SemrushEndpointOutputSchemas.paidSearchKeywordAdvertisersMonthly,
	);

export const keywordAdvertisersMonthlyTotal: SemrushEndpoints['paidSearchKeywordAdvertisersMonthlyTotal'] =
	createSemrushGet(
		'semrush.paidSearch.keywordAdvertisersMonthlyTotal',
		'/domain-analytics/v1/keywords/advertisers/monthly/total',
		SemrushEndpointInputSchemas.paidSearchKeywordAdvertisersMonthlyTotal,
		SemrushEndpointOutputSchemas.paidSearchKeywordAdvertisersMonthlyTotal,
	);
