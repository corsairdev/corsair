import type { SemrushEndpoints } from '../index';
import { createSemrushGet } from './helpers';
import {
	SemrushEndpointInputSchemas,
	SemrushEndpointOutputSchemas,
} from './types';

export const supportedCountries: SemrushEndpoints['domainAnalyticsSupportedCountries'] =
	createSemrushGet(
		'semrush.domainAnalytics.supportedCountries',
		'/domain-analytics/v1/meta/countries',
		SemrushEndpointInputSchemas.domainAnalyticsSupportedCountries,
		SemrushEndpointOutputSchemas.domainAnalyticsSupportedCountries,
	);

export const domainRankingsMonthly: SemrushEndpoints['domainAnalyticsDomainRankingsMonthly'] =
	createSemrushGet(
		'semrush.domainAnalytics.domainRankingsMonthly',
		'/domain-analytics/v1/domain-rankings/monthly',
		SemrushEndpointInputSchemas.domainAnalyticsDomainRankingsMonthly,
		SemrushEndpointOutputSchemas.domainAnalyticsDomainRankingsMonthly,
	);

export const domainRankingsMonthlyTotal: SemrushEndpoints['domainAnalyticsDomainRankingsMonthlyTotal'] =
	createSemrushGet(
		'semrush.domainAnalytics.domainRankingsMonthlyTotal',
		'/domain-analytics/v1/domain-rankings/monthly/total',
		SemrushEndpointInputSchemas.domainAnalyticsDomainRankingsMonthlyTotal,
		SemrushEndpointOutputSchemas.domainAnalyticsDomainRankingsMonthlyTotal,
	);

export const domainSummariesMonthly: SemrushEndpoints['domainAnalyticsDomainSummariesMonthly'] =
	createSemrushGet(
		'semrush.domainAnalytics.domainSummariesMonthly',
		'/domain-analytics/v1/domain-summaries/monthly',
		SemrushEndpointInputSchemas.domainAnalyticsDomainSummariesMonthly,
		SemrushEndpointOutputSchemas.domainAnalyticsDomainSummariesMonthly,
	);

export const domainSummariesTrendMonthly: SemrushEndpoints['domainAnalyticsDomainSummariesTrendMonthly'] =
	createSemrushGet(
		'semrush.domainAnalytics.domainSummariesTrendMonthly',
		'/domain-analytics/v1/domain-summaries/trend/monthly',
		SemrushEndpointInputSchemas.domainAnalyticsDomainSummariesTrendMonthly,
		SemrushEndpointOutputSchemas.domainAnalyticsDomainSummariesTrendMonthly,
	);
