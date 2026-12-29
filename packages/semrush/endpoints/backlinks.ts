import type { SemrushEndpoints } from '../index';
import { createSemrushGet } from './helpers';
import {
	SemrushEndpointInputSchemas,
	SemrushEndpointOutputSchemas,
} from './types';

export const overview: SemrushEndpoints['backlinksOverview'] = createSemrushGet(
	'semrush.backlinks.overview',
	'/backlinks/v1/overview',
	SemrushEndpointInputSchemas.backlinksOverview,
	SemrushEndpointOutputSchemas.backlinksOverview,
);

export const summary: SemrushEndpoints['backlinksSummary'] = createSemrushGet(
	'semrush.backlinks.summary',
	'/backlinks/v1/summary',
	SemrushEndpointInputSchemas.backlinksSummary,
	SemrushEndpointOutputSchemas.backlinksSummary,
);

export const links: SemrushEndpoints['backlinksLinks'] = createSemrushGet(
	'semrush.backlinks.links',
	'/backlinks/v1/links',
	SemrushEndpointInputSchemas.backlinksLinks,
	SemrushEndpointOutputSchemas.backlinksLinks,
);

export const refDomains: SemrushEndpoints['backlinksRefDomains'] =
	createSemrushGet(
		'semrush.backlinks.refDomains',
		'/backlinks/v1/ref-domains',
		SemrushEndpointInputSchemas.backlinksRefDomains,
		SemrushEndpointOutputSchemas.backlinksRefDomains,
	);

export const refIps: SemrushEndpoints['backlinksRefIps'] = createSemrushGet(
	'semrush.backlinks.refIps',
	'/backlinks/v1/ref-ips',
	SemrushEndpointInputSchemas.backlinksRefIps,
	SemrushEndpointOutputSchemas.backlinksRefIps,
);

export const pages: SemrushEndpoints['backlinksPages'] = createSemrushGet(
	'semrush.backlinks.pages',
	'/backlinks/v1/pages',
	SemrushEndpointInputSchemas.backlinksPages,
	SemrushEndpointOutputSchemas.backlinksPages,
);

export const anchors: SemrushEndpoints['backlinksAnchors'] = createSemrushGet(
	'semrush.backlinks.anchors',
	'/backlinks/v1/anchors',
	SemrushEndpointInputSchemas.backlinksAnchors,
	SemrushEndpointOutputSchemas.backlinksAnchors,
);

export const scoreProfile: SemrushEndpoints['backlinksScoreProfile'] =
	createSemrushGet(
		'semrush.backlinks.scoreProfile',
		'/backlinks/v1/score-profile',
		SemrushEndpointInputSchemas.backlinksScoreProfile,
		SemrushEndpointOutputSchemas.backlinksScoreProfile,
	);

export const competitors: SemrushEndpoints['backlinksCompetitors'] =
	createSemrushGet(
		'semrush.backlinks.competitors',
		'/backlinks/v1/competitors',
		SemrushEndpointInputSchemas.backlinksCompetitors,
		SemrushEndpointOutputSchemas.backlinksCompetitors,
	);

export const comparison: SemrushEndpoints['backlinksComparison'] =
	createSemrushGet(
		'semrush.backlinks.comparison',
		'/backlinks/v1/comparison',
		SemrushEndpointInputSchemas.backlinksComparison,
		SemrushEndpointOutputSchemas.backlinksComparison,
	);

export const matrix: SemrushEndpoints['backlinksMatrix'] = createSemrushGet(
	'semrush.backlinks.matrix',
	'/backlinks/v1/matrix',
	SemrushEndpointInputSchemas.backlinksMatrix,
	SemrushEndpointOutputSchemas.backlinksMatrix,
);
