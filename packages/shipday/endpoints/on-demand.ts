import { makeShipdayRequest } from '../client';
import type { ShipdayEndpoints } from '../index';
import { runEndpoint } from './helpers';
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
