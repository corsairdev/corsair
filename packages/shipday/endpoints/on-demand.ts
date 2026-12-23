import { makeShipdayRequest } from '../client';
import type { ShipdayEndpoints } from '../index';
import { routeSegment, runEndpoint } from './helpers';
import {
	ShipdayEndpointInputSchemas,
	ShipdayEndpointOutputSchemas,
} from './types';

export const availability: ShipdayEndpoints['onDemandAvailability'] = (
	ctx,
	rawInput,
) =>
	runEndpoint(
		ctx,
		'shipday.onDemand.availability',
		ShipdayEndpointInputSchemas.onDemandAvailability,
		ShipdayEndpointOutputSchemas.onDemandAvailability,
		rawInput,
		(parsed) =>
			makeShipdayRequest('/on-demand/availability', ctx.key, {
				method: 'POST',
				body: parsed,
			}),
	);

export const assign: ShipdayEndpoints['onDemandAssign'] = (ctx, rawInput) =>
	runEndpoint(
		ctx,
		'shipday.onDemand.assign',
		ShipdayEndpointInputSchemas.onDemandAssign,
		ShipdayEndpointOutputSchemas.onDemandAssign,
		rawInput,
		(parsed) =>
			makeShipdayRequest('/on-demand/assign', ctx.key, {
				method: 'POST',
				body: parsed,
			}),
	);

export const listServices: ShipdayEndpoints['onDemandListServices'] = (
	ctx,
	rawInput,
) =>
	runEndpoint(
		ctx,
		'shipday.onDemand.listServices',
		ShipdayEndpointInputSchemas.onDemandListServices,
		ShipdayEndpointOutputSchemas.onDemandListServices,
		rawInput,
		() => makeShipdayRequest('/on-demand/services', ctx.key, { method: 'GET' }),
	);

export const estimate: ShipdayEndpoints['onDemandEstimate'] = (ctx, rawInput) =>
	runEndpoint(
		ctx,
		'shipday.onDemand.estimate',
		ShipdayEndpointInputSchemas.onDemandEstimate,
		ShipdayEndpointOutputSchemas.onDemandEstimate,
		rawInput,
		(input) =>
			makeShipdayRequest(
				`/on-demand/estimate/${routeSegment(input.orderId)}`,
				ctx.key,
				{ method: 'GET' },
			),
	);

export const getDetails: ShipdayEndpoints['onDemandGetDetails'] = (
	ctx,
	rawInput,
) =>
	runEndpoint(
		ctx,
		'shipday.onDemand.getDetails',
		ShipdayEndpointInputSchemas.onDemandGetDetails,
		ShipdayEndpointOutputSchemas.onDemandGetDetails,
		rawInput,
		(input) =>
			makeShipdayRequest(
				`/on-demand/details/${routeSegment(input.orderId)}`,
				ctx.key,
				{ method: 'GET' },
			),
	);

export const cancel: ShipdayEndpoints['onDemandCancel'] = (ctx, rawInput) =>
	runEndpoint(
		ctx,
		'shipday.onDemand.cancel',
		ShipdayEndpointInputSchemas.onDemandCancel,
		ShipdayEndpointOutputSchemas.onDemandCancel,
		rawInput,
		(input) =>
			makeShipdayRequest(
				`/on-demand/cancel/${routeSegment(input.orderId)}`,
				ctx.key,
				{ method: 'POST', body: {} },
			),
	);
