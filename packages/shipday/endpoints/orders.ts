import { makeShipdayRequest } from '../client';
import type { ShipdayEndpoints } from '../index';
import { routeSegment, runEndpoint } from './helpers';
import {
	ShipdayEndpointInputSchemas,
	ShipdayEndpointOutputSchemas,
} from './types';

export const list: ShipdayEndpoints['ordersList'] = (ctx, rawInput) =>
	runEndpoint(
		ctx,
		'shipday.orders.list',
		ShipdayEndpointInputSchemas.ordersList,
		ShipdayEndpointOutputSchemas.ordersList,
		rawInput,
		() => makeShipdayRequest('/orders', ctx.key, { method: 'GET' }),
	);

export const create: ShipdayEndpoints['ordersCreate'] = (ctx, rawInput) =>
	runEndpoint(
		ctx,
		'shipday.orders.create',
		ShipdayEndpointInputSchemas.ordersCreate,
		ShipdayEndpointOutputSchemas.ordersCreate,
		rawInput,
		(parsed) =>
			makeShipdayRequest('/orders', ctx.key, {
				method: 'POST',
				body: parsed,
			}),
	);

export const update: ShipdayEndpoints['ordersUpdate'] = (ctx, rawInput) =>
	runEndpoint(
		ctx,
		'shipday.orders.update',
		ShipdayEndpointInputSchemas.ordersUpdate,
		ShipdayEndpointOutputSchemas.ordersUpdate,
		rawInput,
		(parsed) => {
			const { orderId, ...body } = parsed;
			return makeShipdayRequest(
				`/order/edit/${routeSegment(orderId)}`,
				ctx.key,
				{
					method: 'PUT',
					body,
				},
			);
		},
	);

export const progress: ShipdayEndpoints['ordersProgress'] = (ctx, rawInput) =>
	runEndpoint(
		ctx,
		'shipday.orders.progress',
		ShipdayEndpointInputSchemas.ordersProgress,
		ShipdayEndpointOutputSchemas.ordersProgress,
		rawInput,
		(parsed) =>
			makeShipdayRequest(
				`/order/progress/${routeSegment(parsed.trackingId)}`,
				ctx.key,
				{
					method: 'GET',
					query: {
						isStaticDataRequired: parsed.isStaticDataRequired,
					},
				},
			),
	);

export const unassign: ShipdayEndpoints['ordersUnassign'] = (ctx, rawInput) =>
	runEndpoint(
		ctx,
		'shipday.orders.unassign',
		ShipdayEndpointInputSchemas.ordersUnassign,
		ShipdayEndpointOutputSchemas.ordersUnassign,
		rawInput,
		(parsed) =>
			makeShipdayRequest(
				`/orders/unassign/${routeSegment(parsed.orderId)}`,
				ctx.key,
				{ method: 'PUT' },
			),
	);
