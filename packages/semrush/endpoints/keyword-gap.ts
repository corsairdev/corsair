import type { SemrushEndpoints } from '../index';
import { createSemrushGet } from './helpers';
import {
	SemrushEndpointInputSchemas,
	SemrushEndpointOutputSchemas,
} from './types';

export const monthly: SemrushEndpoints['keywordGapMonthly'] = createSemrushGet(
	'semrush.keywordGap.monthly',
	'/domain-analytics/v1/keywords/gap/monthly',
	SemrushEndpointInputSchemas.keywordGapMonthly,
	SemrushEndpointOutputSchemas.keywordGapMonthly,
);

export const monthlyCounts: SemrushEndpoints['keywordGapMonthlyCounts'] =
	createSemrushGet(
		'semrush.keywordGap.monthlyCounts',
		'/domain-analytics/v1/keywords/gap/monthly/counts',
		SemrushEndpointInputSchemas.keywordGapMonthlyCounts,
		SemrushEndpointOutputSchemas.keywordGapMonthlyCounts,
	);

export const overlapsMonthly: SemrushEndpoints['keywordGapOverlapsMonthly'] =
	createSemrushGet(
		'semrush.keywordGap.overlapsMonthly',
		'/domain-analytics/v1/keywords/gap/overlaps/monthly',
		SemrushEndpointInputSchemas.keywordGapOverlapsMonthly,
		SemrushEndpointOutputSchemas.keywordGapOverlapsMonthly,
	);
