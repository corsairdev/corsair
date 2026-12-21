import type { CorsairEndpoint } from 'corsair/core';
import type { z } from 'zod';
import { send } from '../client';
import type { MimecastContext } from '../index';
import { routes } from './routes';
import {
	mimecastEndpointInputSchemas as inputs,
	mimecastEndpointOutputSchemas as outputs,
} from './types';

type Id = keyof typeof routes;
type Input<K extends Id> = z.input<(typeof inputs)[K]>;
type Output<K extends Id> = z.output<(typeof outputs)[K]>;

function operation<K extends Id>(
	id: K,
): CorsairEndpoint<MimecastContext, Input<K>, Output<K>> {
	const { riskLevel } = routes[id];
	return async (ctx, args) => {
		const input = inputs[id].safeParse(args);
		if (!input.success) throw new Error('Invalid Mimecast ' + id + ' input');
		// Every input schema yields an object. The transport enumerates route-specific keys after validation.
		const raw = await send(ctx.key, id, input.data as Record<string, unknown>);
		const output = outputs[id].safeParse(raw);
		if (!output.success)
			throw new Error(
				'Invalid or empty Mimecast ' +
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
	account: {
		getAccount: operation('account.getAccount'),
		getDashboardNotifications: operation('account.getDashboardNotifications'),
	},
	audit: {
		getAuditEvents: operation('audit.getAuditEvents'),
		getCategories: operation('audit.getCategories'),
	},
	gateway: {
		getHeldReleaseLogs: operation('gateway.getHeldReleaseLogs'),
		getRejections: operation('gateway.getRejections'),
		getHoldSummaryList: operation('gateway.getHoldSummaryList'),
	},
	domain: {
		getInternalDomain: operation('domain.getInternalDomain'),
		getPendingDomain: operation('domain.getPendingDomain'),
		getProvisionStatus: operation('domain.getProvisionStatus'),
	},
	directory: {
		findGroups: operation('directory.findGroups'),
		getGroupMembers: operation('directory.getGroupMembers'),
	},
	user: {
		findDelegateUsers: operation('user.findDelegateUsers'),
		getAliases: operation('user.getAliases'),
		getImportStatus: operation('user.getImportStatus'),
		getInternalUsers: operation('user.getInternalUsers'),
		getTrainingDetails: operation('user.getTrainingDetails'),
	},
	company: {
		getPerformanceDetails: operation('company.getPerformanceDetails'),
		getPerformanceSummary: operation('company.getPerformanceSummary'),
		getSafeScoreDetails: operation('company.getSafeScoreDetails'),
		getSafeScoreSummary: operation('company.getSafeScoreSummary'),
	},
	campaign: { getCampaign: operation('campaign.getCampaign') },
	queue: { getQueue: operation('queue.getQueue') },
	email: { getEmailQueues: operation('email.getEmailQueues') },
	byoThreatIntelligence: {
		getBatches: operation('byoThreatIntelligence.getBatches'),
		getQuota: operation('byoThreatIntelligence.getQuota'),
	},
	remediation: {
		findIncidents: operation('remediation.findIncidents'),
		getIncident: operation('remediation.getIncident'),
	},
};
