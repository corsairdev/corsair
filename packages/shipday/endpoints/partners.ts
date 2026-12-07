import { makeShipdayRequest } from '../client';
import type { ShipdayEndpoints } from '../index';
import { routeSegment, runEndpoint } from './helpers';
import {
	ShipdayEndpointInputSchemas,
	ShipdayEndpointOutputSchemas,
} from './types';

export const queryOrders: ShipdayEndpoints['partnersQueryOrders'] = (
	ctx,
	rawInput,
) =>
	runEndpoint(
		ctx,
		'shipday.partners.queryOrders',
		ShipdayEndpointInputSchemas.partnersQueryOrders,
		ShipdayEndpointOutputSchemas.partnersQueryOrders,
		rawInput,
		(input) =>
			makeShipdayRequest('/partner/orders', ctx.key, {
				method: 'POST',
				body: {
					...input,
					companyId: String(input.companyId),
					carrierId:
						input.carrierId === undefined ? undefined : String(input.carrierId),
				},
				partner: true,
			}),
	);

export const listMembers: ShipdayEndpoints['partnersListMembers'] = (
	ctx,
	rawInput,
) =>
	runEndpoint(
		ctx,
		'shipday.partners.listMembers',
		ShipdayEndpointInputSchemas.partnersListMembers,
		ShipdayEndpointOutputSchemas.partnersListMembers,
		rawInput,
		() =>
			makeShipdayRequest('/partner/members', ctx.key, {
				method: 'GET',
				partner: true,
			}),
	);

export const listMemberOrders: ShipdayEndpoints['partnersListMemberOrders'] = (
	ctx,
	rawInput,
) =>
	runEndpoint(
		ctx,
		'shipday.partners.listMemberOrders',
		ShipdayEndpointInputSchemas.partnersListMemberOrders,
		ShipdayEndpointOutputSchemas.partnersListMemberOrders,
		rawInput,
		(input) =>
			makeShipdayRequest(
				`/partner/members/${routeSegment(input.companyId)}/completedOrders`,
				ctx.key,
				{ method: 'GET', partner: true },
			),
	);
