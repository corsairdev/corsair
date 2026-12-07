import type { SemrushEndpoints } from '../index';
import { createSemrushGet } from './helpers';
import {
	SemrushEndpointInputSchemas,
	SemrushEndpointOutputSchemas,
} from './types';

export const monthly: SemrushEndpoints['shoppingAdsMonthly'] = createSemrushGet(
	'semrush.shoppingAds.monthly',
	'/domain-analytics/v1/shopping-advertisements/monthly',
	SemrushEndpointInputSchemas.shoppingAdsMonthly,
	SemrushEndpointOutputSchemas.shoppingAdsMonthly,
);

export const monthlyTotal: SemrushEndpoints['shoppingAdsMonthlyTotal'] =
	createSemrushGet(
		'semrush.shoppingAds.monthlyTotal',
		'/domain-analytics/v1/shopping-advertisements/monthly/total',
		SemrushEndpointInputSchemas.shoppingAdsMonthlyTotal,
		SemrushEndpointOutputSchemas.shoppingAdsMonthlyTotal,
	);

export const competitorsMonthly: SemrushEndpoints['shoppingAdsCompetitorsMonthly'] =
	createSemrushGet(
		'semrush.shoppingAds.competitorsMonthly',
		'/domain-analytics/v1/shopping-advertisements/competitors/monthly',
		SemrushEndpointInputSchemas.shoppingAdsCompetitorsMonthly,
		SemrushEndpointOutputSchemas.shoppingAdsCompetitorsMonthly,
	);

export const competitorsMonthlyTotal: SemrushEndpoints['shoppingAdsCompetitorsMonthlyTotal'] =
	createSemrushGet(
		'semrush.shoppingAds.competitorsMonthlyTotal',
		'/domain-analytics/v1/shopping-advertisements/competitors/monthly/total',
		SemrushEndpointInputSchemas.shoppingAdsCompetitorsMonthlyTotal,
		SemrushEndpointOutputSchemas.shoppingAdsCompetitorsMonthlyTotal,
	);

export const keywordsMonthly: SemrushEndpoints['shoppingAdsKeywordsMonthly'] =
	createSemrushGet(
		'semrush.shoppingAds.keywordsMonthly',
		'/domain-analytics/v1/shopping-advertisements/keywords/monthly',
		SemrushEndpointInputSchemas.shoppingAdsKeywordsMonthly,
		SemrushEndpointOutputSchemas.shoppingAdsKeywordsMonthly,
	);

export const keywordsMonthlyTotal: SemrushEndpoints['shoppingAdsKeywordsMonthlyTotal'] =
	createSemrushGet(
		'semrush.shoppingAds.keywordsMonthlyTotal',
		'/domain-analytics/v1/shopping-advertisements/keywords/monthly/total',
		SemrushEndpointInputSchemas.shoppingAdsKeywordsMonthlyTotal,
		SemrushEndpointOutputSchemas.shoppingAdsKeywordsMonthlyTotal,
	);

export const overviewTrendMonthly: SemrushEndpoints['shoppingAdsOverviewTrendMonthly'] =
	createSemrushGet(
		'semrush.shoppingAds.overviewTrendMonthly',
		'/domain-analytics/v1/shopping-advertisements/overview/trend/monthly',
		SemrushEndpointInputSchemas.shoppingAdsOverviewTrendMonthly,
		SemrushEndpointOutputSchemas.shoppingAdsOverviewTrendMonthly,
	);

export const keywordMonthly: SemrushEndpoints['shoppingAdsKeywordMonthly'] =
	createSemrushGet(
		'semrush.shoppingAds.keywordMonthly',
		'/domain-analytics/v1/keywords/shopping-advertisements/monthly',
		SemrushEndpointInputSchemas.shoppingAdsKeywordMonthly,
		SemrushEndpointOutputSchemas.shoppingAdsKeywordMonthly,
	);

export const keywordMonthlyTotal: SemrushEndpoints['shoppingAdsKeywordMonthlyTotal'] =
	createSemrushGet(
		'semrush.shoppingAds.keywordMonthlyTotal',
		'/domain-analytics/v1/keywords/shopping-advertisements/monthly/total',
		SemrushEndpointInputSchemas.shoppingAdsKeywordMonthlyTotal,
		SemrushEndpointOutputSchemas.shoppingAdsKeywordMonthlyTotal,
	);
