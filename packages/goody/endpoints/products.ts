import type { GoodyEndpoints } from '../index';
import { createGoodyGet, goodyPathSegment } from './helpers';
import { GoodyEndpointInputSchemas, GoodyEndpointOutputSchemas } from './types';

export const list: GoodyEndpoints['productsList'] = createGoodyGet(
	'goody.products.list',
	'/v1/products',
	GoodyEndpointInputSchemas.productsList,
	GoodyEndpointOutputSchemas.productsList,
);

export const get: GoodyEndpoints['productsGet'] = createGoodyGet(
	'goody.products.get',
	({ id }) => `/v1/products/${goodyPathSegment(id)}`,
	GoodyEndpointInputSchemas.productsGet,
	GoodyEndpointOutputSchemas.productsGet,
	({ use_custom_catalog }) => ({ use_custom_catalog }),
);
