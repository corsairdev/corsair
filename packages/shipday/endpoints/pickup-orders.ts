import { makeShipdayRequest } from '../client';
import type { ShipdayEndpoints } from '../index';
import { routeSegment, runEndpoint } from './helpers';
import {
	ShipdayEndpointInputSchemas,
	ShipdayEndpointOutputSchemas,
} from './types';

function isEmptyRecord(value: unknown): boolean {
	return (
		typeof value === 'object' &&
		value !== null &&
		!Array.isArray(value) &&
		Object.keys(value).length === 0
	);
}

export const create: ShipdayEndpoints['pickupOrdersCreate'] = (ctx, rawInput) =>
	runEndpoint(
		ctx,
		'shipday.pickupOrders.create',
		ShipdayEndpointInputSchemas.pickupOrdersCreate,
		ShipdayEndpointOutputSchemas.pickupOrdersCreate,
		rawInput,
		(parsed) =>
			makeShipdayRequest('/pickup-orders', ctx.key, {
				method: 'POST',
				body: parsed,
			}),
	);

export const get: ShipdayEndpoints['pickupOrdersGet'] = (ctx, rawInput) =>
	runEndpoint(
		ctx,
		'shipday.pickupOrders.get',
		ShipdayEndpointInputSchemas.pickupOrdersGet,
		ShipdayEndpointOutputSchemas.pickupOrdersGet,
		rawInput,
		(parsed) =>
			makeShipdayRequest(
				`/pickup-orders/${routeSegment(parsed.orderId)}`,
				ctx.key,
				{ method: 'GET' },
			),
	);

export const update: ShipdayEndpoints['pickupOrdersUpdate'] = (ctx, rawInput) =>
	runEndpoint(
		ctx,
		'shipday.pickupOrders.update',
		ShipdayEndpointInputSchemas.pickupOrdersUpdate,
		ShipdayEndpointOutputSchemas.pickupOrdersUpdate,
		rawInput,
		(parsed) => {
			const { orderId, ...body } = parsed;
			return makeShipdayRequest(
				`/pickup-orders/${routeSegment(orderId)}`,
				ctx.key,
				{
					method: 'PUT',
					body,
				},
			);
		},
	);

export const remove: ShipdayEndpoints['pickupOrdersDelete'] = (ctx, rawInput) =>
	runEndpoint(
		ctx,
		'shipday.pickupOrders.delete',
		ShipdayEndpointInputSchemas.pickupOrdersDelete,
		ShipdayEndpointOutputSchemas.pickupOrdersDelete,
		rawInput,
		async (parsed) => {
			const res: unknown = await makeShipdayRequest(
				`/pickup-orders/${routeSegment(parsed.orderId)}`,
				ctx.key,
				{ method: 'DELETE' },
			);
			// Shipday documents HTTP 204 No Content (and `{}` in example payload).
			if (
				res === undefined ||
				res === null ||
				res === '' ||
				isEmptyRecord(res)
			) {
				return { success: true };
			}
			return res;
		},
	);
