import type { GoodyEndpoints } from '../index';
import { createGoodyGet, createGoodyPost, goodyPathSegment } from './helpers';
import { GoodyEndpointInputSchemas, GoodyEndpointOutputSchemas } from './types';

export const list: GoodyEndpoints['orderBatchesList'] = createGoodyGet(
	'goody.orderBatches.list',
	'/v1/order_batches',
	GoodyEndpointInputSchemas.orderBatchesList,
	GoodyEndpointOutputSchemas.orderBatchesList,
);

export const get: GoodyEndpoints['orderBatchesGet'] = createGoodyGet(
	'goody.orderBatches.get',
	({ id }) => `/v1/order_batches/${goodyPathSegment(id)}`,
	GoodyEndpointInputSchemas.orderBatchesGet,
	GoodyEndpointOutputSchemas.orderBatchesGet,
	() => undefined,
);

export const create: GoodyEndpoints['orderBatchesCreate'] = createGoodyPost(
	'goody.orderBatches.create',
	'/v1/order_batches',
	GoodyEndpointInputSchemas.orderBatchesCreate,
	GoodyEndpointOutputSchemas.orderBatchesCreate,
);

export const calculatePrice: GoodyEndpoints['orderBatchesCalculatePrice'] =
	createGoodyPost(
		'goody.orderBatches.calculatePrice',
		'/v1/order_batches/price',
		GoodyEndpointInputSchemas.orderBatchesCalculatePrice,
		GoodyEndpointOutputSchemas.orderBatchesCalculatePrice,
	);

export const getOrders: GoodyEndpoints['orderBatchesGetOrders'] =
	createGoodyGet(
		'goody.orderBatches.getOrders',
		({ id }) => `/v1/order_batches/${goodyPathSegment(id)}/orders`,
		GoodyEndpointInputSchemas.orderBatchesGetOrders,
		GoodyEndpointOutputSchemas.orderBatchesGetOrders,
		({ page, per_page }) => ({ page, per_page }),
	);

export const getRecipients: GoodyEndpoints['orderBatchesGetRecipients'] =
	createGoodyGet(
		'goody.orderBatches.getRecipients',
		({ id }) => `/v1/order_batches/${goodyPathSegment(id)}/recipients`,
		GoodyEndpointInputSchemas.orderBatchesGetRecipients,
		GoodyEndpointOutputSchemas.orderBatchesGetRecipients,
		({ page, per_page }) => ({ page, per_page }),
	);
