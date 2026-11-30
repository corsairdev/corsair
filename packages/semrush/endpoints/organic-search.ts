import type { SemrushEndpoints } from '../index';
import { createSemrushGet } from './helpers';
import {
	SemrushEndpointInputSchemas,
	SemrushEndpointOutputSchemas,
} from './types';

export const keywordsMonthly: SemrushEndpoints['organicSearchKeywordsMonthly'] =
	createSemrushGet(
		'semrush.organicSearch.keywordsMonthly',
		'/domain-analytics/v1/organic-search/keywords/monthly',
		SemrushEndpointInputSchemas.organicSearchKeywordsMonthly,
		SemrushEndpointOutputSchemas.organicSearchKeywordsMonthly,
	);

export const keywordsMonthlyTotal: SemrushEndpoints['organicSearchKeywordsMonthlyTotal'] =
	createSemrushGet(
		'semrush.organicSearch.keywordsMonthlyTotal',
		'/domain-analytics/v1/organic-search/keywords/monthly/total',
		SemrushEndpointInputSchemas.organicSearchKeywordsMonthlyTotal,
		SemrushEndpointOutputSchemas.organicSearchKeywordsMonthlyTotal,
	);

export const keywordsChangesMonthly: SemrushEndpoints['organicSearchKeywordsChangesMonthly'] =
	createSemrushGet(
		'semrush.organicSearch.keywordsChangesMonthly',
		'/domain-analytics/v1/organic-search/keywords/changes/monthly',
		SemrushEndpointInputSchemas.organicSearchKeywordsChangesMonthly,
		SemrushEndpointOutputSchemas.organicSearchKeywordsChangesMonthly,
	);

export const keywordsChangesMonthlyTotal: SemrushEndpoints['organicSearchKeywordsChangesMonthlyTotal'] =
	createSemrushGet(
		'semrush.organicSearch.keywordsChangesMonthlyTotal',
		'/domain-analytics/v1/organic-search/keywords/changes/monthly/total',
		SemrushEndpointInputSchemas.organicSearchKeywordsChangesMonthlyTotal,
		SemrushEndpointOutputSchemas.organicSearchKeywordsChangesMonthlyTotal,
	);

export const pagesMonthly: SemrushEndpoints['organicSearchPagesMonthly'] =
	createSemrushGet(
		'semrush.organicSearch.pagesMonthly',
		'/domain-analytics/v1/organic-search/pages/monthly',
		SemrushEndpointInputSchemas.organicSearchPagesMonthly,
		SemrushEndpointOutputSchemas.organicSearchPagesMonthly,
	);

export const pagesMonthlyTotal: SemrushEndpoints['organicSearchPagesMonthlyTotal'] =
	createSemrushGet(
		'semrush.organicSearch.pagesMonthlyTotal',
		'/domain-analytics/v1/organic-search/pages/monthly/total',
		SemrushEndpointInputSchemas.organicSearchPagesMonthlyTotal,
		SemrushEndpointOutputSchemas.organicSearchPagesMonthlyTotal,
	);

export const pagesChangesMonthly: SemrushEndpoints['organicSearchPagesChangesMonthly'] =
	createSemrushGet(
		'semrush.organicSearch.pagesChangesMonthly',
		'/domain-analytics/v1/organic-search/pages/changes/monthly',
		SemrushEndpointInputSchemas.organicSearchPagesChangesMonthly,
		SemrushEndpointOutputSchemas.organicSearchPagesChangesMonthly,
	);

export const pagesChangesMonthlyTotal: SemrushEndpoints['organicSearchPagesChangesMonthlyTotal'] =
	createSemrushGet(
		'semrush.organicSearch.pagesChangesMonthlyTotal',
		'/domain-analytics/v1/organic-search/pages/changes/monthly/total',
		SemrushEndpointInputSchemas.organicSearchPagesChangesMonthlyTotal,
		SemrushEndpointOutputSchemas.organicSearchPagesChangesMonthlyTotal,
	);

export const competitorsMonthly: SemrushEndpoints['organicSearchCompetitorsMonthly'] =
	createSemrushGet(
		'semrush.organicSearch.competitorsMonthly',
		'/domain-analytics/v1/organic-search/competitors/monthly',
		SemrushEndpointInputSchemas.organicSearchCompetitorsMonthly,
		SemrushEndpointOutputSchemas.organicSearchCompetitorsMonthly,
	);

export const competitorsMonthlyTotal: SemrushEndpoints['organicSearchCompetitorsMonthlyTotal'] =
	createSemrushGet(
		'semrush.organicSearch.competitorsMonthlyTotal',
		'/domain-analytics/v1/organic-search/competitors/monthly/total',
		SemrushEndpointInputSchemas.organicSearchCompetitorsMonthlyTotal,
		SemrushEndpointOutputSchemas.organicSearchCompetitorsMonthlyTotal,
	);

export const subdomainsMonthly: SemrushEndpoints['organicSearchSubdomainsMonthly'] =
	createSemrushGet(
		'semrush.organicSearch.subdomainsMonthly',
		'/domain-analytics/v1/organic-search/subdomains/monthly',
		SemrushEndpointInputSchemas.organicSearchSubdomainsMonthly,
		SemrushEndpointOutputSchemas.organicSearchSubdomainsMonthly,
	);

export const subdomainsMonthlyTotal: SemrushEndpoints['organicSearchSubdomainsMonthlyTotal'] =
	createSemrushGet(
		'semrush.organicSearch.subdomainsMonthlyTotal',
		'/domain-analytics/v1/organic-search/subdomains/monthly/total',
		SemrushEndpointInputSchemas.organicSearchSubdomainsMonthlyTotal,
		SemrushEndpointOutputSchemas.organicSearchSubdomainsMonthlyTotal,
	);

export const rankingsTrendMonthly: SemrushEndpoints['organicSearchRankingsTrendMonthly'] =
	createSemrushGet(
		'semrush.organicSearch.rankingsTrendMonthly',
		'/domain-analytics/v1/organic-search/rankings/trend/monthly',
		SemrushEndpointInputSchemas.organicSearchRankingsTrendMonthly,
		SemrushEndpointOutputSchemas.organicSearchRankingsTrendMonthly,
	);

export const serpResultsMonthly: SemrushEndpoints['organicSearchSerpResultsMonthly'] =
	createSemrushGet(
		'semrush.organicSearch.serpResultsMonthly',
		'/domain-analytics/v1/keywords/organic-search/serp-results/monthly',
		SemrushEndpointInputSchemas.organicSearchSerpResultsMonthly,
		SemrushEndpointOutputSchemas.organicSearchSerpResultsMonthly,
	);
