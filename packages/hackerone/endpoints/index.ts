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
		if (!input.success) throw new Error('Invalid HackerOne ' + id + ' input');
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
		eligibilitySettings: operation('organizations.eligibilitySettings'),
		eligibilitySettingsDetail: operation(
			'organizations.eligibilitySettingsDetail',
		),
		inboxes: operation('organizations.inboxes'),
		groupsDetail: operation('organizations.groupsDetail'),
		groups: operation('organizations.groups'),
		members: operation('organizations.members'),
		membersDetail: operation('organizations.membersDetail'),
		programs: operation('organizations.programs'),
		getAuditLog: operation('organizations.getAuditLog'),
		getPendingInvitations: operation('organizations.getPendingInvitations'),
		createAnInvitation: operation('organizations.createAnInvitation'),
		updateGroup: operation('organizations.updateGroup'),
		createGroup: operation('organizations.createGroup'),
		removeMember: operation('organizations.removeMember'),
		updateMember: operation('organizations.updateMember'),
	},
	programs: {
		list: operation('programs.list'),
		allowedReporters: operation('programs.allowedReporters'),
		bountyTable: operation('programs.bountyTable'),
		campaigns: operation('programs.campaigns'),
		commonResponses: operation('programs.commonResponses'),
		members: operation('programs.members'),
		reporters: operation('programs.reporters'),
		swag: operation('programs.swag'),
		thanks: operation('programs.thanks'),
		triageReviews: operation('programs.triageReviews'),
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
		getYourProgramsBalance: operation('programs.getYourProgramsBalance'),
		getPaymentTransactions: operation('programs.getPaymentTransactions'),
		awardBounty: operation('programs.awardBounty'),
		createCampaign: operation('programs.createCampaign'),
		getCampaign: operation('programs.getCampaign'),
		updateCampaign: operation('programs.updateCampaign'),
		launchCampaign: operation('programs.launchCampaign'),
		endCampaignPrematurely: operation('programs.endCampaignPrematurely'),
		createACveRequest: operation('programs.createACveRequest'),
		getAllCveRequests: operation('programs.getAllCveRequests'),
		getHackerInvitations: operation('programs.getHackerInvitations'),
		inviteHackersToProgram: operation('programs.inviteHackersToProgram'),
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
		updateReportTags: operation('reports.updateReportTags'),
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
		createReport: operation('reports.createReport'),
		updateReference: operation('reports.updateReference'),
	},
	activities: {
		getActivity: operation('activities.getActivity'),
		queryActivities: operation('activities.queryActivities'),
	},
	analytics: { getAnalyticsData: operation('analytics.getAnalyticsData') },
	email: { sendEmail: operation('email.sendEmail') },
	assets: {
		importAssetsWithCsvFile: operation('assets.importAssetsWithCsvFile'),
		retrieveAnAssetsImport: operation('assets.retrieveAnAssetsImport'),
		attachScreenshotToAsset: operation('assets.attachScreenshotToAsset'),
		getAllAssetTagCategories: operation('assets.getAllAssetTagCategories'),
		createAssetTagCategory: operation('assets.createAssetTagCategory'),
		getAllAssetTags: operation('assets.getAllAssetTags'),
		createAssetTag: operation('assets.createAssetTag'),
		listAssetPorts: operation('assets.listAssetPorts'),
		createAssetPort: operation('assets.createAssetPort'),
		addAssetToScope: operation('assets.addAssetToScope'),
		updateAssetScope: operation('assets.updateAssetScope'),
		archiveAssetScopes: operation('assets.archiveAssetScopes'),
		getAsset: operation('assets.getAsset'),
		updateAsset: operation('assets.updateAsset'),
		getAllAssets: operation('assets.getAllAssets'),
		createAsset: operation('assets.createAsset'),
		archiveAssets: operation('assets.archiveAssets'),
	},
	automations: {
		getAllAutomations: operation('automations.getAllAutomations'),
		getAutomation: operation('automations.getAutomation'),
		getAllAutomationRuns: operation('automations.getAllAutomationRuns'),
		getAutomationRun: operation('automations.getAutomationRun'),
	},
	findings: {
		getAllWorkboards: operation('findings.getAllWorkboards'),
		createWorkboard: operation('findings.createWorkboard'),
		getWorkboard: operation('findings.getWorkboard'),
		updateWorkboard: operation('findings.updateWorkboard'),
		deleteWorkboard: operation('findings.deleteWorkboard'),
		getAllViews: operation('findings.getAllViews'),
		createView: operation('findings.createView'),
		getView: operation('findings.getView'),
		updateView: operation('findings.updateView'),
		deleteView: operation('findings.deleteView'),
		getViewReports: operation('findings.getViewReports'),
	},
	users: {
		getUser: operation('users.getUser'),
		getUserById: operation('users.getUserById'),
	},
};
