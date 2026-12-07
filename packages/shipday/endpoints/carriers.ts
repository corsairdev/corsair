import { makeShipdayRequest } from '../client';
import type { ShipdayEndpoints } from '../index';
import { routeSegment, runEndpoint } from './helpers';
import {
	ShipdayEndpointInputSchemas,
	ShipdayEndpointOutputSchemas,
} from './types';

export const list: ShipdayEndpoints['carriersList'] = (ctx, rawInput) =>
	runEndpoint(
		ctx,
		'shipday.carriers.list',
		ShipdayEndpointInputSchemas.carriersList,
		ShipdayEndpointOutputSchemas.carriersList,
		rawInput,
		() => makeShipdayRequest('/carriers', ctx.key, { method: 'GET' }),
	);

export const create: ShipdayEndpoints['carriersCreate'] = (ctx, rawInput) =>
	runEndpoint(
		ctx,
		'shipday.carriers.create',
		ShipdayEndpointInputSchemas.carriersCreate,
		ShipdayEndpointOutputSchemas.carriersCreate,
		rawInput,
		(parsed) =>
			makeShipdayRequest('/carriers', ctx.key, {
				method: 'POST',
				body: parsed,
			}),
	);

export const remove: ShipdayEndpoints['carriersDelete'] = (ctx, rawInput) =>
	runEndpoint(
		ctx,
		'shipday.carriers.delete',
		ShipdayEndpointInputSchemas.carriersDelete,
		ShipdayEndpointOutputSchemas.carriersDelete,
		rawInput,
		(input) =>
			makeShipdayRequest(
				`/carriers/${routeSegment(input.carrierId)}`,
				ctx.key,
				{ method: 'DELETE' },
			),
	);
