import type { SemrushEndpoints } from '../index';
import { createSemrushGet } from './helpers';
import {
	SemrushEndpointInputSchemas,
	SemrushEndpointOutputSchemas,
} from './types';

export const metrics: SemrushEndpoints['keywordsMetrics'] = createSemrushGet(
	'semrush.keywords.metrics',
	'/keywords/v1/metrics',
	SemrushEndpointInputSchemas.keywordsMetrics,
	SemrushEndpointOutputSchemas.keywordsMetrics,
);

export const broadMatch: SemrushEndpoints['keywordsBroadMatch'] =
	createSemrushGet(
		'semrush.keywords.broadMatch',
		'/keywords/v1/ideas/broad-match',
		SemrushEndpointInputSchemas.keywordsBroadMatch,
		SemrushEndpointOutputSchemas.keywordsBroadMatch,
	);

export const related: SemrushEndpoints['keywordsRelated'] = createSemrushGet(
	'semrush.keywords.related',
	'/keywords/v1/ideas/related',
	SemrushEndpointInputSchemas.keywordsRelated,
	SemrushEndpointOutputSchemas.keywordsRelated,
);
