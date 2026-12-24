import type { CorsairEndpoint } from 'corsair/core';
import { ApiError } from 'corsair/http';
import type { z } from 'zod';
import { send } from '../client';
import type { ClozeContext } from '../index';
import { routes } from './routes';
import {
	clozeEndpointInputSchemas as inputs,
	clozeEndpointOutputSchemas as outputs,
} from './types';

type Id = keyof typeof routes;
type Input<K extends Id> = z.input<(typeof inputs)[K]>;
type Output<K extends Id> = z.output<(typeof outputs)[K]>;

// Corsair renews a refused sign-in for reads. A 401 means nothing ran, so a change is sent once more here.
async function authorized(
	ctx: ClozeContext & { _refreshAuth?: () => Promise<string> },
	id: Id,
	args: Parameters<typeof send>[2],
) {
	try {
		return await send(ctx.key, id, args);
	} catch (error) {
		if (
			!(error instanceof ApiError) ||
			error.status !== 401 ||
			!ctx._refreshAuth ||
			routes[id].riskLevel === 'read'
		)
			throw error;
		return send(await ctx._refreshAuth(), id, args);
	}
}

function operation<K extends Id>(
	id: K,
): CorsairEndpoint<ClozeContext, Input<K>, Output<K>> {
	const { riskLevel } = routes[id];
	return async (ctx, args) => {
		const input = inputs[id].safeParse(args);
		if (!input.success)
			throw new Error(
				'Invalid Cloze ' +
					id +
					' input at ' +
					(input.error.issues[0]?.path.join('.') || 'request'),
			);
		// Every input schema yields an object. The transport enumerates route-specific keys after validation.
		const raw = await authorized(
			ctx,
			id,
			input.data as Record<string, unknown>,
		);
		const output = outputs[id].safeParse(raw);
		if (!output.success)
			throw new Error(
				riskLevel === 'read'
					? 'Invalid or empty Cloze ' + id + ' response.'
					: 'Cloze ' +
							id +
							': Cloze accepted the change, but its reply was not the documented one. Check the outcome before retrying.',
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
	account: {
		getProfile: operation('account.getProfile'),
		listCustomFields: operation('account.listCustomFields'),
		listPeopleStages: operation('account.listPeopleStages'),
		listProjectStages: operation('account.listProjectStages'),
		listPeopleSegments: operation('account.listPeopleSegments'),
		listProjectSegments: operation('account.listProjectSegments'),
		listSteps: operation('account.listSteps'),
		listViews: operation('account.listViews'),
		listKeywords: operation('account.listKeywords'),
		listRecipientLists: operation('account.listRecipientLists'),
	},
	people: {
		find: operation('people.find'),
		get: operation('people.get'),
		getMany: operation('people.getMany'),
		listChanges: operation('people.listChanges'),
		listTimeline: operation('people.listTimeline'),
		create: operation('people.create'),
		update: operation('people.update'),
		submitForm: operation('people.submitForm'),
		delete: operation('people.delete'),
		submitFormToAccounts: operation('people.submitFormToAccounts'),
		share: operation('people.share'),
		startCampaign: operation('people.startCampaign'),
	},
	companies: {
		find: operation('companies.find'),
		get: operation('companies.get'),
		getMany: operation('companies.getMany'),
		listChanges: operation('companies.listChanges'),
		listTimeline: operation('companies.listTimeline'),
		create: operation('companies.create'),
		update: operation('companies.update'),
		delete: operation('companies.delete'),
		share: operation('companies.share'),
	},
	projects: {
		find: operation('projects.find'),
		get: operation('projects.get'),
		getMany: operation('projects.getMany'),
		listChanges: operation('projects.listChanges'),
		listTimeline: operation('projects.listTimeline'),
		findSimilar: operation('projects.findSimilar'),
		getHistogram: operation('projects.getHistogram'),
		create: operation('projects.create'),
		update: operation('projects.update'),
		delete: operation('projects.delete'),
		share: operation('projects.share'),
		startCampaign: operation('projects.startCampaign'),
	},
	timeline: {
		createTodo: operation('timeline.createTodo'),
		logCommunication: operation('timeline.logCommunication'),
		addContent: operation('timeline.addContent'),
	},
	messages: {
		getMany: operation('messages.getMany'),
		getBody: operation('messages.getBody'),
		listOpens: operation('messages.listOpens'),
	},
	team: {
		listMembers: operation('team.listMembers'),
		listRoles: operation('team.listRoles'),
		listNodes: operation('team.listNodes'),
		updateMember: operation('team.updateMember'),
	},
	analytics: {
		queryMyActivity: operation('analytics.queryMyActivity'),
		queryTeamActivity: operation('analytics.queryTeamActivity'),
		refreshTeamActivity: operation('analytics.refreshTeamActivity'),
		queryProjects: operation('analytics.queryProjects'),
		queryLeads: operation('analytics.queryLeads'),
		queryFunnel: operation('analytics.queryFunnel'),
	},
	webhookSubscriptions: {
		list: operation('webhookSubscriptions.list'),
		create: operation('webhookSubscriptions.create'),
		delete: operation('webhookSubscriptions.delete'),
	},
} as const;
