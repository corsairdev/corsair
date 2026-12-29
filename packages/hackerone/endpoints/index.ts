import type { CorsairEndpoint } from 'corsair/core';
import type { z } from 'zod';
import { send } from '../client';
import type { HackerOneContext } from '../index';
import { routes } from './routes';
import {
	hackeroneEndpointInputSchemas as inputs,
	hackeroneEndpointOutputSchemas as outputs,
} from './types';

type Id = keyof typeof routes;
type Input<K extends Id> = z.input<(typeof inputs)[K]>;
type Output<K extends Id> = z.output<(typeof outputs)[K]>;

function operation<K extends Id>(
	id: K,
): CorsairEndpoint<HackerOneContext, Input<K>, Output<K>> {
	const { riskLevel } = routes[id];
	return async (ctx, args) => {
		const input = inputs[id].safeParse(args);
		if (!input.success)
			throw new Error(
				'Invalid HackerOne ' +
					id +
					' input at ' +
					(input.error.issues[0]?.path.join('.') || 'request'),
			);
		// Every input schema yields an object. The transport enumerates route-specific keys after validation.
		const raw = await send(ctx.key, id, input.data as Record<string, unknown>);
		const output = outputs[id].safeParse(raw);
		if (!output.success)
			throw new Error(
				'Invalid or empty HackerOne ' +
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
		list: operation('organizations.list'),
		listEligibilitySettings: operation('organizations.listEligibilitySettings'),
		getEligibilitySetting: operation('organizations.getEligibilitySetting'),
		listInboxes: operation('organizations.listInboxes'),
		getGroup: operation('organizations.getGroup'),
		listGroups: operation('organizations.listGroups'),
		listMembers: operation('organizations.listMembers'),
		getMember: operation('organizations.getMember'),
		listPrograms: operation('organizations.listPrograms'),
		getAuditLog: operation('organizations.getAuditLog'),
		getPendingInvitations: operation('organizations.getPendingInvitations'),
		invite: operation('organizations.invite'),
		updateGroup: operation('organizations.updateGroup'),
		createGroup: operation('organizations.createGroup'),
		removeMember: operation('organizations.removeMember'),
		updateMember: operation('organizations.updateMember'),
	},
	programs: {
		list: operation('programs.list'),
		listAllowedReporters: operation('programs.listAllowedReporters'),
		getBountyTable: operation('programs.getBountyTable'),
		listCampaigns: operation('programs.listCampaigns'),
		listCommonResponses: operation('programs.listCommonResponses'),
		listMembers: operation('programs.listMembers'),
		listReporters: operation('programs.listReporters'),
		listSwag: operation('programs.listSwag'),
		listThanks: operation('programs.listThanks'),
		listTriageReviews: operation('programs.listTriageReviews'),
		get: operation('programs.get'),
		getAllowedReporterActivities: operation(
			'programs.getAllowedReporterActivities',
		),
		getAllowedReporterUsernameHistory: operation(
			'programs.getAllowedReporterUsernameHistory',
		),
		getAllowedReportersHistory: operation(
			'programs.getAllowedReportersHistory',
		),
		getAuditLog: operation('programs.getAuditLog'),
		getBalance: operation('programs.getBalance'),
		getPaymentTransactions: operation('programs.getPaymentTransactions'),
		awardBounty: operation('programs.awardBounty'),
		createCampaign: operation('programs.createCampaign'),
		getCampaign: operation('programs.getCampaign'),
		updateCampaign: operation('programs.updateCampaign'),
		launchCampaign: operation('programs.launchCampaign'),
		endCampaignPrematurely: operation('programs.endCampaignPrematurely'),
		createCveRequest: operation('programs.createCveRequest'),
		listCveRequests: operation('programs.listCveRequests'),
		getHackerInvitations: operation('programs.getHackerInvitations'),
		inviteHackers: operation('programs.inviteHackers'),
		notifyExternalPlatform: operation('programs.notifyExternalPlatform'),
		uploadPolicyAttachments: operation('programs.uploadPolicyAttachments'),
		updatePolicy: operation('programs.updatePolicy'),
		getScopeExclusions: operation('programs.getScopeExclusions'),
		createScopeExclusion: operation('programs.createScopeExclusion'),
		updateScopeExclusion: operation('programs.updateScopeExclusion'),
		getStructuredScopes: operation('programs.getStructuredScopes'),
		markSwagAsSent: operation('programs.markSwagAsSent'),
		sendMessagesToHackers: operation('programs.sendMessagesToHackers'),
		getIntegrations: operation('programs.getIntegrations'),
		getWeaknesses: operation('programs.getWeaknesses'),
		deleteScopeExclusion: operation('programs.deleteScopeExclusion'),
	},
	reports: {
		list: operation('reports.list'),
		get: operation('reports.get'),
		createComment: operation('reports.createComment'),
		updateAssignee: operation('reports.updateAssignee'),
		uploadAttachments: operation('reports.uploadAttachments'),
		awardBounty: operation('reports.awardBounty'),
		markAsIneligibleForBounty: operation('reports.markAsIneligibleForBounty'),
		listBountySuggestions: operation('reports.listBountySuggestions'),
		createBountySuggestion: operation('reports.createBountySuggestion'),
		closeComments: operation('reports.closeComments'),
		manageCustomFieldValues: operation('reports.manageCustomFieldValues'),
		updateCves: operation('reports.updateCves'),
		updateDisclosureRequest: operation('reports.updateDisclosureRequest'),
		cancelDisclosureRequest: operation('reports.cancelDisclosureRequest'),
		updateInboxes: operation('reports.updateInboxes'),
		addParticipant: operation('reports.addParticipant'),
		generatePdf: operation('reports.generatePdf'),
		redactReport: operation('reports.redactReport'),
		escalateReport: operation('reports.escalateReport'),
		removeEscalation: operation('reports.removeEscalation'),
		updateTags: operation('reports.updateTags'),
		requestRetest: operation('reports.requestRetest'),
		approveRetest: operation('reports.approveRetest'),
		rejectRetest: operation('reports.rejectRetest'),
		cancelRetest: operation('reports.cancelRetest'),
		updateSeverity: operation('reports.updateSeverity'),
		changeState: operation('reports.changeState'),
		updateStructuredScope: operation('reports.updateStructuredScope'),
		addSummary: operation('reports.addSummary'),
		awardSwag: operation('reports.awardSwag'),
		updateTitle: operation('reports.updateTitle'),
		transferReport: operation('reports.transferReport'),
		updateWeakness: operation('reports.updateWeakness'),
		create: operation('reports.create'),
		updateReference: operation('reports.updateReference'),
		deleteAttachments: operation('reports.deleteAttachments'),
	},
	activities: {
		get: operation('activities.get'),
		query: operation('activities.query'),
	},
	analytics: { get: operation('analytics.get') },
	email: { send: operation('email.send') },
	assets: {
		importCsv: operation('assets.importCsv'),
		getImport: operation('assets.getImport'),
		attachScreenshot: operation('assets.attachScreenshot'),
		listTagCategories: operation('assets.listTagCategories'),
		createTagCategory: operation('assets.createTagCategory'),
		listTags: operation('assets.listTags'),
		createTag: operation('assets.createTag'),
		listPorts: operation('assets.listPorts'),
		createPort: operation('assets.createPort'),
		addToScope: operation('assets.addToScope'),
		updateScope: operation('assets.updateScope'),
		archiveScopes: operation('assets.archiveScopes'),
		get: operation('assets.get'),
		update: operation('assets.update'),
		list: operation('assets.list'),
		create: operation('assets.create'),
		archive: operation('assets.archive'),
		deletePort: operation('assets.deletePort'),
		getScannerSettings: operation('assets.getScannerSettings'),
		disableScanner: operation('assets.disableScanner'),
		getReachability: operation('assets.getReachability'),
	},
	automations: {
		list: operation('automations.list'),
		get: operation('automations.get'),
		listRuns: operation('automations.listRuns'),
		getRun: operation('automations.getRun'),
		create: operation('automations.create'),
		update: operation('automations.update'),
		run: operation('automations.run'),
		getRunLogs: operation('automations.getRunLogs'),
	},
	findings: {
		listWorkboards: operation('findings.listWorkboards'),
		createWorkboard: operation('findings.createWorkboard'),
		getWorkboard: operation('findings.getWorkboard'),
		updateWorkboard: operation('findings.updateWorkboard'),
		deleteWorkboard: operation('findings.deleteWorkboard'),
		listViews: operation('findings.listViews'),
		createView: operation('findings.createView'),
		getView: operation('findings.getView'),
		updateView: operation('findings.updateView'),
		deleteView: operation('findings.deleteView'),
		getViewReports: operation('findings.getViewReports'),
	},
	users: {
		getByUsername: operation('users.getByUsername'),
		getById: operation('users.getById'),
	},
};
