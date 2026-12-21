import type { CorsairEndpoint } from 'corsair/core';
import type { z } from 'zod';
import { send } from '../client';
import type { BugcrowdContext } from '../index';
import { routes } from './routes';
import {
	bugcrowdEndpointInputSchemas as inputs,
	bugcrowdEndpointOutputSchemas as outputs,
} from './types';

type Id = keyof typeof routes;
type Input<K extends Id> = z.input<(typeof inputs)[K]>;
type Output<K extends Id> = z.output<(typeof outputs)[K]>;

function operation<K extends Id>(
	id: K,
): CorsairEndpoint<BugcrowdContext, Input<K>, Output<K>> {
	const { riskLevel } = routes[id];
	return async (ctx, args) => {
		const input = inputs[id].safeParse(args);
		if (!input.success) throw new Error('Invalid Bugcrowd ' + id + ' input');
		// Every input schema yields an object. The transport enumerates route-specific keys after validation.
		const raw = await send(ctx.key, id, input.data as Record<string, unknown>);
		const output = outputs[id].safeParse(raw);
		if (!output.success)
			throw new Error(
				'Invalid or empty Bugcrowd ' +
					id +
					' response.' +
					(riskLevel === 'read' ? '' : ' Check the outcome before retrying.'),
			);
		// The schema selected by this ID validated the result, but indexing widened the union.
		return output.data as Output<K>;
	};
}

// Project the same ID into the public schema and metadata maps.
const ids = Object.keys(routes) as Id[];
export const endpointMeta = Object.fromEntries(
	ids.map((id) => {
		const { description, riskLevel } = routes[id];
		return [id, { description, riskLevel }];
	}),
) as { [K in Id]: Pick<(typeof routes)[K], 'description' | 'riskLevel'> };
export const endpointSchemas = Object.fromEntries(
	ids.map((id) => [id, { input: inputs[id], output: outputs[id] }]),
) as { [K in Id]: { input: (typeof inputs)[K]; output: (typeof outputs)[K] } };

export const endpoints = {
	organizations: {
		get: operation('organizations.get'),
		listOrganizationMembers: operation('organizations.listOrganizationMembers'),
		listProgramRoles: operation('organizations.listProgramRoles'),
		getOrganizationMember: operation('organizations.getOrganizationMember'),
		list: operation('organizations.list'),
	},
	teams: {
		list: operation('teams.list'),
		get: operation('teams.get'),
		getTeamMember: operation('teams.getTeamMember'),
		listTeamMembers: operation('teams.listTeamMembers'),
	},
	authorizationLogs: { list: operation('authorizationLogs.list') },
	disclosureRequests: { list: operation('disclosureRequests.list') },
	engagements: {
		list: operation('engagements.list'),
		get: operation('engagements.get'),
	},
	authenticationLogs: { list: operation('authenticationLogs.list') },
	programs: {
		list: operation('programs.list'),
		get: operation('programs.get'),
	},
	submissions: {
		getSubComments: operation('submissions.getSubComments'),
		getSubActivities: operation('submissions.getSubActivities'),
		get: operation('submissions.get'),
		list: operation('submissions.list'),
	},
	monetaryRewards: { get: operation('monetaryRewards.get') },
};
