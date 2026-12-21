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
		createProgramRole: operation('organizations.createProgramRole'),
		deleteProgramRole: operation('organizations.deleteProgramRole'),
		getOrganizationMember: operation('organizations.getOrganizationMember'),
		deleteOrgMember: operation('organizations.deleteOrgMember'),
		updateOrganizationMemberRole: operation(
			'organizations.updateOrganizationMemberRole',
		),
		list: operation('organizations.list'),
	},
	teams: {
		createTeam: operation('teams.createTeam'),
		list: operation('teams.list'),
		get: operation('teams.get'),
		deleteTeam: operation('teams.deleteTeam'),
		getTeamMember: operation('teams.getTeamMember'),
		deleteTeamMember: operation('teams.deleteTeamMember'),
		listTeamMembers: operation('teams.listTeamMembers'),
		createTeamMember: operation('teams.createTeamMember'),
		createTeamRole: operation('teams.createTeamRole'),
		deleteTeamRole: operation('teams.deleteTeamRole'),
	},
	authorizationLogs: { list: operation('authorizationLogs.list') },
	disclosureRequests: { list: operation('disclosureRequests.list') },
	engagements: {
		list: operation('engagements.list'),
		get: operation('engagements.get'),
		indexEngagementBriefs: operation('engagements.indexEngagementBriefs'),
		listEngagementTargets: operation('engagements.listEngagementTargets'),
	},
	engagementBriefs: {
		getEngagementBrief: operation('engagementBriefs.getEngagementBrief'),
	},
	authenticationLogs: { list: operation('authenticationLogs.list') },
	programs: {
		list: operation('programs.list'),
		get: operation('programs.get'),
		archiveProgramTarget: operation('programs.archiveProgramTarget'),
		unarchiveProgramTarget: operation('programs.unarchiveProgramTarget'),
		updateProgramTarget: operation('programs.updateProgramTarget'),
		listProgramTargets: operation('programs.listProgramTargets'),
		createProgramTarget: operation('programs.createProgramTarget'),
	},
	submissions: {
		getSubComments: operation('submissions.getSubComments'),
		getSubActivities: operation('submissions.getSubActivities'),
		get: operation('submissions.get'),
		updateSubmission: operation('submissions.updateSubmission'),
		searchSubmissions: operation('submissions.searchSubmissions'),
		list: operation('submissions.list'),
		createSubmission: operation('submissions.createSubmission'),
	},
	accessInvitations: {
		listAccessInvitations: operation('accessInvitations.listAccessInvitations'),
		createAccessInvitation: operation(
			'accessInvitations.createAccessInvitation',
		),
		deleteAccessInvitation: operation(
			'accessInvitations.deleteAccessInvitation',
		),
	},
	targetGroups: {
		createTargetGroup: operation('targetGroups.createTargetGroup'),
		updateTargetGroup: operation('targetGroups.updateTargetGroup'),
		deleteTargetGroup: operation('targetGroups.deleteTargetGroup'),
		createTargetGroupTarget: operation('targetGroups.createTargetGroupTarget'),
		updateTargetGroupTarget: operation('targetGroups.updateTargetGroupTarget'),
		deleteTargetGroupTarget: operation('targetGroups.deleteTargetGroupTarget'),
	},
	targets: {
		createTarget: operation('targets.createTarget'),
		listTargets: operation('targets.listTargets'),
		getTarget: operation('targets.getTarget'),
		deleteTarget: operation('targets.deleteTarget'),
		updateTarget: operation('targets.updateTarget'),
	},
	monetaryRewards: {
		get: operation('monetaryRewards.get'),
		updateMonetaryReward: operation('monetaryRewards.updateMonetaryReward'),
		createMonetaryReward: operation('monetaryRewards.createMonetaryReward'),
	},
	comments: { createComment: operation('comments.createComment') },
};
