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
			const numericOrderId = Number(orderId);
			return makeShipdayRequest(
				`/order/edit/${routeSegment(orderId)}`,
				ctx.key,
				{
					method: 'PUT',
					body: {
						...body,
						orderId: Number.isSafeInteger(numericOrderId)
							? numericOrderId
							: undefined,
					},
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

export const get: ShipdayEndpoints['ordersGet'] = (ctx, rawInput) =>
	runEndpoint(
		ctx,
		'shipday.orders.get',
		ShipdayEndpointInputSchemas.ordersGet,
		ShipdayEndpointOutputSchemas.ordersGet,
		rawInput,
		(input) =>
			makeShipdayRequest(
				`/orders/${encodeURIComponent(input.orderNumber)}`,
				ctx.key,
				{ method: 'GET' },
			),
	);

export const query: ShipdayEndpoints['ordersQuery'] = (ctx, rawInput) =>
	runEndpoint(
		ctx,
		'shipday.orders.query',
		ShipdayEndpointInputSchemas.ordersQuery,
		ShipdayEndpointOutputSchemas.ordersQuery,
		rawInput,
		(input) =>
			makeShipdayRequest('/orders/query', ctx.key, {
				method: 'POST',
				body: input,
			}),
	);

export const assign: ShipdayEndpoints['ordersAssign'] = (ctx, rawInput) =>
	runEndpoint(
		ctx,
		'shipday.orders.assign',
		ShipdayEndpointInputSchemas.ordersAssign,
		ShipdayEndpointOutputSchemas.ordersAssign,
		rawInput,
		async (input) =>
			(await makeShipdayRequest(
				`/orders/assign/${routeSegment(input.orderId)}/${routeSegment(input.carrierId)}`,
				ctx.key,
				{ method: 'PUT', body: {} },
			)) ?? { success: true },
	);

export const remove: ShipdayEndpoints['ordersDelete'] = (ctx, rawInput) =>
	runEndpoint(
		ctx,
		'shipday.orders.delete',
		ShipdayEndpointInputSchemas.ordersDelete,
		ShipdayEndpointOutputSchemas.ordersDelete,
		rawInput,
		async (input) =>
			(await makeShipdayRequest(
				`/orders/${routeSegment(input.orderId)}`,
				ctx.key,
				{ method: 'DELETE' },
			)) ?? { success: true },
	);

export const setStatus: ShipdayEndpoints['ordersSetStatus'] = (ctx, rawInput) =>
	runEndpoint(
		ctx,
		'shipday.orders.setStatus',
		ShipdayEndpointInputSchemas.ordersSetStatus,
		ShipdayEndpointOutputSchemas.ordersSetStatus,
		rawInput,
		(input) =>
			makeShipdayRequest(
				`/orders/${routeSegment(input.orderId)}/status`,
				ctx.key,
				{ method: 'PUT', body: { status: input.status } },
			),
	);

export const setReadyToPickup: ShipdayEndpoints['ordersSetReadyToPickup'] = (
	ctx,
	rawInput,
) =>
	runEndpoint(
		ctx,
		'shipday.orders.setReadyToPickup',
		ShipdayEndpointInputSchemas.ordersSetReadyToPickup,
		ShipdayEndpointOutputSchemas.ordersSetReadyToPickup,
		rawInput,
		async (input) =>
			(await makeShipdayRequest(
				`/orders/${routeSegment(input.orderId)}/meta`,
				ctx.key,
				{ method: 'PUT', body: { readyToPickup: input.readyToPickup } },
			)) ?? {},
	);
