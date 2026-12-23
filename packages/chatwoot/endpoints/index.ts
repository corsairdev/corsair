import type { CorsairEndpoint } from 'corsair/core';
import type { z } from 'zod';
import { send } from '../client';
import type { ChatwootContext } from '../index';
import { routes } from './routes';
import {
	chatwootEndpointInputSchemas as inputs,
	chatwootEndpointOutputSchemas as outputs,
} from './types';

type Id = keyof typeof routes;
type Input<K extends Id> = z.input<(typeof inputs)[K]>;
type Output<K extends Id> = z.output<(typeof outputs)[K]>;

function operation<K extends Id>(
	id: K,
): CorsairEndpoint<ChatwootContext, Input<K>, Output<K>> {
	const { riskLevel } = routes[id];
	return async (ctx, args) => {
		const input = inputs[id].safeParse(args);
		if (!input.success)
			throw new Error(
				'Invalid Chatwoot ' +
					id +
					' input at ' +
					(input.error.issues[0]?.path.join('.') || 'request'),
			);
		// Every input schema yields an object. The transport enumerates route-specific keys after validation.
		const raw = await send(ctx.key, id, input.data as Record<string, unknown>);
		const output = outputs[id].safeParse(raw);
		if (!output.success)
			throw new Error(
				'Invalid or empty Chatwoot ' +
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
	accounts: {
		get: operation('accounts.get'),
		update: operation('accounts.update'),
	},
	auditLogs: { list: operation('auditLogs.list') },
	agentBots: {
		list: operation('agentBots.list'),
		create: operation('agentBots.create'),
		get: operation('agentBots.get'),
		update: operation('agentBots.update'),
		remove: operation('agentBots.remove'),
	},
	agents: {
		list: operation('agents.list'),
		create: operation('agents.create'),
		update: operation('agents.update'),
		remove: operation('agents.remove'),
	},
	cannedResponses: {
		list: operation('cannedResponses.list'),
		create: operation('cannedResponses.create'),
		update: operation('cannedResponses.update'),
		remove: operation('cannedResponses.remove'),
		createPersonal: operation('cannedResponses.createPersonal'),
	},
	customAttributeDefinitions: {
		list: operation('customAttributeDefinitions.list'),
		create: operation('customAttributeDefinitions.create'),
		get: operation('customAttributeDefinitions.get'),
		update: operation('customAttributeDefinitions.update'),
		remove: operation('customAttributeDefinitions.remove'),
	},
	contacts: {
		list: operation('contacts.list'),
		create: operation('contacts.create'),
		get: operation('contacts.get'),
		update: operation('contacts.update'),
		remove: operation('contacts.remove'),
		listConversations: operation('contacts.listConversations'),
		listLabels: operation('contacts.listLabels'),
		setLabels: operation('contacts.setLabels'),
		search: operation('contacts.search'),
		filter: operation('contacts.filter'),
		addInbox: operation('contacts.addInbox'),
		listContactableInboxes: operation('contacts.listContactableInboxes'),
		createWithBlocking: operation('contacts.createWithBlocking'),
		updateWithBlocking: operation('contacts.updateWithBlocking'),
	},
	dataExports: {
		create: operation('dataExports.create'),
		list: operation('dataExports.list'),
		preview: operation('dataExports.preview'),
		get: operation('dataExports.get'),
		retry: operation('dataExports.retry'),
		rerun: operation('dataExports.rerun'),
		getDownloadLink: operation('dataExports.getDownloadLink'),
	},
	actions: { mergeContacts: operation('actions.mergeContacts') },
	automationRules: {
		list: operation('automationRules.list'),
		create: operation('automationRules.create'),
		get: operation('automationRules.get'),
		update: operation('automationRules.update'),
		remove: operation('automationRules.remove'),
	},
	portals: {
		create: operation('portals.create'),
		list: operation('portals.list'),
		get: operation('portals.get'),
		update: operation('portals.update'),
		createCategory: operation('portals.createCategory'),
		createArticle: operation('portals.createArticle'),
		createDraft: operation('portals.createDraft'),
	},
	conversations: {
		getCounts: operation('conversations.getCounts'),
		list: operation('conversations.list'),
		create: operation('conversations.create'),
		filter: operation('conversations.filter'),
		get: operation('conversations.get'),
		update: operation('conversations.update'),
		toggleStatus: operation('conversations.toggleStatus'),
		togglePriority: operation('conversations.togglePriority'),
		toggleTypingStatus: operation('conversations.toggleTypingStatus'),
		markSeen: operation('conversations.markSeen'),
		setCustomAttributes: operation('conversations.setCustomAttributes'),
		removeCustomAttributes: operation('conversations.removeCustomAttributes'),
		assign: operation('conversations.assign'),
		listLabels: operation('conversations.listLabels'),
		setLabels: operation('conversations.setLabels'),
		listReportingEvents: operation('conversations.listReportingEvents'),
		replaceCustomAttributes: operation('conversations.replaceCustomAttributes'),
	},
	brandedEmailLayout: {
		get: operation('brandedEmailLayout.get'),
		update: operation('brandedEmailLayout.update'),
	},
	inboxes: {
		list: operation('inboxes.list'),
		create: operation('inboxes.create'),
		get: operation('inboxes.get'),
		update: operation('inboxes.update'),
		listMessageTemplates: operation('inboxes.listMessageTemplates'),
		getAgentBot: operation('inboxes.getAgentBot'),
		setAgentBot: operation('inboxes.setAgentBot'),
	},
	inboxMembers: {
		list: operation('inboxMembers.list'),
		add: operation('inboxMembers.add'),
		update: operation('inboxMembers.update'),
		remove: operation('inboxMembers.remove'),
	},
	labels: {
		list: operation('labels.list'),
		create: operation('labels.create'),
		get: operation('labels.get'),
		update: operation('labels.update'),
		remove: operation('labels.remove'),
	},
	messages: {
		list: operation('messages.list'),
		send: operation('messages.send'),
		updateStatus: operation('messages.updateStatus'),
		remove: operation('messages.remove'),
		addPrivateNote: operation('messages.addPrivateNote'),
	},
	integrations: {
		listApps: operation('integrations.listApps'),
		createHook: operation('integrations.createHook'),
		update: operation('integrations.update'),
		remove: operation('integrations.remove'),
	},
	profile: {
		get: operation('profile.get'),
		update: operation('profile.update'),
	},
	teams: {
		list: operation('teams.list'),
		create: operation('teams.create'),
		get: operation('teams.get'),
		update: operation('teams.update'),
		remove: operation('teams.remove'),
	},
	teamMembers: {
		list: operation('teamMembers.list'),
		add: operation('teamMembers.add'),
		update: operation('teamMembers.update'),
		remove: operation('teamMembers.remove'),
	},
	customFilters: {
		list: operation('customFilters.list'),
		create: operation('customFilters.create'),
		get: operation('customFilters.get'),
		update: operation('customFilters.update'),
		remove: operation('customFilters.remove'),
	},
	webhooks: {
		list: operation('webhooks.list'),
		create: operation('webhooks.create'),
		update: operation('webhooks.update'),
		remove: operation('webhooks.remove'),
	},
	reportingEvents: { list: operation('reportingEvents.list') },
	reports: {
		list: operation('reports.list'),
		listSummary: operation('reports.listSummary'),
		downloadSummary: operation('reports.downloadSummary'),
		listConversations: operation('reports.listConversations'),
		listFirstResponseTimeDistribution: operation(
			'reports.listFirstResponseTimeDistribution',
		),
		listInboxLabelMatrix: operation('reports.listInboxLabelMatrix'),
		listOutgoingMessagesCount: operation('reports.listOutgoingMessagesCount'),
	},
	summaryReports: {
		listChannel: operation('summaryReports.listChannel'),
		listInbox: operation('summaryReports.listInbox'),
		listAgent: operation('summaryReports.listAgent'),
		listTeam: operation('summaryReports.listTeam'),
	},
	campaigns: {
		list: operation('campaigns.list'),
		create: operation('campaigns.create'),
		get: operation('campaigns.get'),
		update: operation('campaigns.update'),
		remove: operation('campaigns.remove'),
	},
};
