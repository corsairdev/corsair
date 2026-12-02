import type { GoodyEndpoints } from '../index';
import { createGoodyGet, createGoodyPost, goodyPathSegment } from './helpers';
import { GoodyEndpointInputSchemas, GoodyEndpointOutputSchemas } from './types';

export const list: GoodyEndpoints['ordersList'] = createGoodyGet(
	'goody.orders.list',
	'/v1/orders',
	GoodyEndpointInputSchemas.ordersList,
	GoodyEndpointOutputSchemas.ordersList,
);

export const get: GoodyEndpoints['ordersGet'] = createGoodyGet(
	'goody.orders.get',
	({ id }) => `/v1/orders/${goodyPathSegment(id)}`,
	GoodyEndpointInputSchemas.ordersGet,
	GoodyEndpointOutputSchemas.ordersGet,
	() => undefined,
);

export const cancel: GoodyEndpoints['ordersCancel'] = createGoodyPost(
	'goody.orders.cancel',
	({ id }) => `/v1/orders/${goodyPathSegment(id)}/cancel`,
	GoodyEndpointInputSchemas.ordersCancel,
	GoodyEndpointOutputSchemas.ordersCancel,
	() => undefined,
);

export const updateExpiration: GoodyEndpoints['ordersUpdateExpiration'] =
	createGoodyPost(
		'goody.orders.updateExpiration',
		({ id }) => `/v1/orders/${goodyPathSegment(id)}/update_expiration`,
		GoodyEndpointInputSchemas.ordersUpdateExpiration,
		GoodyEndpointOutputSchemas.ordersUpdateExpiration,
		({ expiration }) => ({ expiration }),
	);
