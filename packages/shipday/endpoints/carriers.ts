import { makeShipdayRequest } from '../client';
import type { ShipdayEndpoints } from '../index';
import { runEndpoint } from './helpers';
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
