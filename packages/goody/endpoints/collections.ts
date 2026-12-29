import type { GoodyEndpoints } from '../index';
import { createGoodyGet, goodyPathSegment } from './helpers';
import { GoodyEndpointInputSchemas, GoodyEndpointOutputSchemas } from './types';

export const list: GoodyEndpoints['collectionsList'] = createGoodyGet(
	'goody.collections.list',
	'/v1/collections',
	GoodyEndpointInputSchemas.collectionsList,
	GoodyEndpointOutputSchemas.collectionsList,
);

export const get: GoodyEndpoints['collectionsGet'] = createGoodyGet(
	'goody.collections.get',
	({ id }) => `/v1/collections/${goodyPathSegment(id)}`,
	GoodyEndpointInputSchemas.collectionsGet,
	GoodyEndpointOutputSchemas.collectionsGet,
	() => undefined,
);
