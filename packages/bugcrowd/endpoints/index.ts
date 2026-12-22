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
		if (!input.success)
			throw new Error(
				'Invalid Bugcrowd ' +
					id +
					' input at ' +
					(input.error.issues[0]?.path.join('.') || 'request'),
			);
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
		listMembers: operation('organizations.listMembers'),
		listProgramRoles: operation('organizations.listProgramRoles'),
		createProgramRole: operation('organizations.createProgramRole'),
		deleteProgramRole: operation('organizations.deleteProgramRole'),
		getMember: operation('organizations.getMember'),
		deleteMember: operation('organizations.deleteMember'),
		updateMemberRole: operation('organizations.updateMemberRole'),
		list: operation('organizations.list'),
	},
	teams: {
		create: operation('teams.create'),
		list: operation('teams.list'),
		get: operation('teams.get'),
		delete: operation('teams.delete'),
		getMember: operation('teams.getMember'),
		deleteMember: operation('teams.deleteMember'),
		listMembers: operation('teams.listMembers'),
		createMember: operation('teams.createMember'),
		createRole: operation('teams.createRole'),
		deleteRole: operation('teams.deleteRole'),
	},
	authorizationLogs: { list: operation('authorizationLogs.list') },
	disclosureRequests: { list: operation('disclosureRequests.list') },
	engagements: {
		list: operation('engagements.list'),
		get: operation('engagements.get'),
		listBriefs: operation('engagements.listBriefs'),
		listTargets: operation('engagements.listTargets'),
	},
	engagementBriefs: { get: operation('engagementBriefs.get') },
	authenticationLogs: { list: operation('authenticationLogs.list') },
	programs: {
		list: operation('programs.list'),
		get: operation('programs.get'),
		archiveTarget: operation('programs.archiveTarget'),
		unarchiveTarget: operation('programs.unarchiveTarget'),
		updateTarget: operation('programs.updateTarget'),
		listTargets: operation('programs.listTargets'),
		createTarget: operation('programs.createTarget'),
	},
	submissions: {
		listComments: operation('submissions.listComments'),
		listActivities: operation('submissions.listActivities'),
		get: operation('submissions.get'),
		update: operation('submissions.update'),
		search: operation('submissions.search'),
		list: operation('submissions.list'),
		create: operation('submissions.create'),
	},
	accessInvitations: {
		list: operation('accessInvitations.list'),
		create: operation('accessInvitations.create'),
		delete: operation('accessInvitations.delete'),
	},
	targetGroups: {
		create: operation('targetGroups.create'),
		update: operation('targetGroups.update'),
		delete: operation('targetGroups.delete'),
		createTarget: operation('targetGroups.createTarget'),
		updateTarget: operation('targetGroups.updateTarget'),
		deleteTarget: operation('targetGroups.deleteTarget'),
	},
	targets: {
		create: operation('targets.create'),
		list: operation('targets.list'),
		get: operation('targets.get'),
		delete: operation('targets.delete'),
		update: operation('targets.update'),
	},
	monetaryRewards: {
		get: operation('monetaryRewards.get'),
		update: operation('monetaryRewards.update'),
		create: operation('monetaryRewards.create'),
	},
	comments: { create: operation('comments.create') },
	claimTickets: { create: operation('claimTickets.create') },
};
