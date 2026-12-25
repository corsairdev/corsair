import type { CorsairEndpoint } from 'corsair/core';
import { ApiError } from 'corsair/http';
import type { z } from 'zod';
import { send } from '../client';
import type { LoftyContext } from '../index';
import { routes } from './routes';
import {
	loftyEndpointInputSchemas as inputs,
	loftyEndpointOutputSchemas as outputs,
} from './types';

type Id = keyof typeof routes;
type Input<K extends Id> = z.input<(typeof inputs)[K]>;
type Output<K extends Id> = z.output<(typeof outputs)[K]>;

// Corsair renews a refused sign-in for reads. A 401 means nothing ran, so a change is sent once more here.
async function authorized(
	ctx: LoftyContext & { _refreshAuth?: () => Promise<string> },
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
): CorsairEndpoint<LoftyContext, Input<K>, Output<K>> {
	const { riskLevel } = routes[id];
	return async (ctx, args) => {
		const input = inputs[id].safeParse(args);
		if (!input.success)
			throw new Error(
				'Invalid Lofty ' +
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
					? 'Invalid or empty Lofty ' + id + ' response.'
					: 'Lofty ' +
							id +
							': Lofty accepted the change, but its reply was not the documented one. Check the outcome before retrying.',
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
	users: { current: operation('users.current') },
	members: {
		list: operation('members.list'),
		getByEmail: operation('members.getByEmail'),
	},
	organization: {
		get: operation('organization.get'),
		listPermissionProfiles: operation('organization.listPermissionProfiles'),
		updateCompany: operation('organization.updateCompany'),
	},
	offices: {
		create: operation('offices.create'),
		update: operation('offices.update'),
	},
	agents: {
		create: operation('agents.create'),
		reactivate: operation('agents.reactivate'),
		deactivate: operation('agents.deactivate'),
		addTags: operation('agents.addTags'),
	},
	leads: {
		list: operation('leads.list'),
		get: operation('leads.get'),
		create: operation('leads.create'),
		update: operation('leads.update'),
		trash: operation('leads.trash'),
		addProperty: operation('leads.addProperty'),
		setInquiry: operation('leads.setInquiry'),
		assign: operation('leads.assign'),
		previewRouting: operation('leads.previewRouting'),
		logWebsiteActivity: operation('leads.logWebsiteActivity'),
		listWebsiteActivities: operation('leads.listWebsiteActivities'),
		listTimeline: operation('leads.listTimeline'),
		listChangeLog: operation('leads.listChangeLog'),
		createAndWelcome: operation('leads.createAndWelcome'),
		replaceTags: operation('leads.replaceTags'),
		updateAndMerge: operation('leads.updateAndMerge'),
		setVisibility: operation('leads.setVisibility'),
	},
	leadSettings: {
		listTags: operation('leadSettings.listTags'),
		listCustomFields: operation('leadSettings.listCustomFields'),
		createCustomField: operation('leadSettings.createCustomField'),
		listPipelines: operation('leadSettings.listPipelines'),
	},
	leadPonds: {
		list: operation('leadPonds.list'),
		get: operation('leadPonds.get'),
	},
	notes: {
		list: operation('notes.list'),
		get: operation('notes.get'),
		create: operation('notes.create'),
		update: operation('notes.update'),
		delete: operation('notes.delete'),
	},
	tasks: {
		listForLead: operation('tasks.listForLead'),
		listMine: operation('tasks.listMine'),
		get: operation('tasks.get'),
		create: operation('tasks.create'),
		update: operation('tasks.update'),
		finish: operation('tasks.finish'),
		reopen: operation('tasks.reopen'),
		delete: operation('tasks.delete'),
	},
	calendar: {
		list: operation('calendar.list'),
		get: operation('calendar.get'),
		create: operation('calendar.create'),
		update: operation('calendar.update'),
		finish: operation('calendar.finish'),
		reopen: operation('calendar.reopen'),
		delete: operation('calendar.delete'),
		listAvailableSlots: operation('calendar.listAvailableSlots'),
	},
	showings: {
		list: operation('showings.list'),
		get: operation('showings.get'),
		create: operation('showings.create'),
		update: operation('showings.update'),
		cancel: operation('showings.cancel'),
		listFeedback: operation('showings.listFeedback'),
		addFeedback: operation('showings.addFeedback'),
	},
	messages: {
		sendSms: operation('messages.sendSms'),
		sendEmail: operation('messages.sendEmail'),
		sendTaskReminder: operation('messages.sendTaskReminder'),
		sendSmsToAgent: operation('messages.sendSmsToAgent'),
		sendEmailToAgent: operation('messages.sendEmailToAgent'),
		sendOpportunityAlert: operation('messages.sendOpportunityAlert'),
	},
	communications: {
		searchByAgent: operation('communications.searchByAgent'),
		getText: operation('communications.getText'),
		getEmail: operation('communications.getEmail'),
		getCall: operation('communications.getCall'),
		listTexts: operation('communications.listTexts'),
		listEmails: operation('communications.listEmails'),
		listCalls: operation('communications.listCalls'),
	},
	calls: {
		list: operation('calls.list'),
		get: operation('calls.get'),
		getRecordingUrl: operation('calls.getRecordingUrl'),
	},
	manualLogs: {
		list: operation('manualLogs.list'),
		get: operation('manualLogs.get'),
		create: operation('manualLogs.create'),
		delete: operation('manualLogs.delete'),
	},
	transactions: {
		search: operation('transactions.search'),
		listPipelines: operation('transactions.listPipelines'),
		listForLead: operation('transactions.listForLead'),
		get: operation('transactions.get'),
		create: operation('transactions.create'),
		update: operation('transactions.update'),
		getAddress: operation('transactions.getAddress'),
		replaceAddress: operation('transactions.replaceAddress'),
		listCustomFields: operation('transactions.listCustomFields'),
		createCustomField: operation('transactions.createCustomField'),
		listFieldGroups: operation('transactions.listFieldGroups'),
	},
	listings: { search: operation('listings.search') },
	savedSearches: {
		list: operation('savedSearches.list'),
		create: operation('savedSearches.create'),
		update: operation('savedSearches.update'),
		delete: operation('savedSearches.delete'),
		pause: operation('savedSearches.pause'),
		resume: operation('savedSearches.resume'),
	},
	routing: {
		listRules: operation('routing.listRules'),
		updateRule: operation('routing.updateRule'),
		getDefaultRule: operation('routing.getDefaultRule'),
		updateDefaultRule: operation('routing.updateDefaultRule'),
		listRoles: operation('routing.listRoles'),
		listMembers: operation('routing.listMembers'),
	},
	massActions: {
		create: operation('massActions.create'),
		get: operation('massActions.get'),
	},
	salesAgents: {
		list: operation('salesAgents.list'),
		getQuota: operation('salesAgents.getQuota'),
		getForLead: operation('salesAgents.getForLead'),
		listWorkingLeads: operation('salesAgents.listWorkingLeads'),
		assignLeads: operation('salesAgents.assignLeads'),
		stopLead: operation('salesAgents.stopLead'),
	},
	ai: {
		prepareInsight: operation('ai.prepareInsight'),
		listLeadAnalyses: operation('ai.listLeadAnalyses'),
		analyzeLeads: operation('ai.analyzeLeads'),
		getCallSummary: operation('ai.getCallSummary'),
		generateCallSummary: operation('ai.generateCallSummary'),
		generateCallScript: operation('ai.generateCallScript'),
	},
	vendors: { list: operation('vendors.list') },
	webhookSubscriptions: {
		list: operation('webhookSubscriptions.list'),
		create: operation('webhookSubscriptions.create'),
		rotateSecret: operation('webhookSubscriptions.rotateSecret'),
		delete: operation('webhookSubscriptions.delete'),
	},
	websiteAudit: {
		getOverview: operation('websiteAudit.getOverview'),
		listPages: operation('websiteAudit.listPages'),
		getPage: operation('websiteAudit.getPage'),
		getSeoSettings: operation('websiteAudit.getSeoSettings'),
		getStructure: operation('websiteAudit.getStructure'),
		getTechnicalFiles: operation('websiteAudit.getTechnicalFiles'),
		getIntegrations: operation('websiteAudit.getIntegrations'),
	},
	websitePages: {
		updateSeo: operation('websitePages.updateSeo'),
		get: operation('websitePages.get'),
		getModule: operation('websitePages.getModule'),
		create: operation('websitePages.create'),
		edit: operation('websitePages.edit'),
		rename: operation('websitePages.rename'),
		duplicate: operation('websitePages.duplicate'),
		delete: operation('websitePages.delete'),
		updateCode: operation('websitePages.updateCode'),
		createLandingPage: operation('websitePages.createLandingPage'),
	},
	featureAreas: {
		list: operation('featureAreas.list'),
		create: operation('featureAreas.create'),
		get: operation('featureAreas.get'),
		listPages: operation('featureAreas.listPages'),
	},
	websiteAnalytics: {
		getTraffic: operation('websiteAnalytics.getTraffic'),
		getTrafficTrend: operation('websiteAnalytics.getTrafficTrend'),
		getTrafficByPageType: operation('websiteAnalytics.getTrafficByPageType'),
		getPageViewsByDevice: operation('websiteAnalytics.getPageViewsByDevice'),
		getVisitorTypes: operation('websiteAnalytics.getVisitorTypes'),
		getVisitorsBySource: operation('websiteAnalytics.getVisitorsBySource'),
		getActivityBySource: operation('websiteAnalytics.getActivityBySource'),
		getActivityByHour: operation('websiteAnalytics.getActivityByHour'),
	},
	websiteLeads: {
		list: operation('websiteLeads.list'),
		listActivities: operation('websiteLeads.listActivities'),
	},
	websiteDraft: {
		listTemplates: operation('websiteDraft.listTemplates'),
		listGuides: operation('websiteDraft.listGuides'),
		getGuide: operation('websiteDraft.getGuide'),
		get: operation('websiteDraft.get'),
		publish: operation('websiteDraft.publish'),
		discard: operation('websiteDraft.discard'),
		getTheme: operation('websiteDraft.getTheme'),
		updateTheme: operation('websiteDraft.updateTheme'),
		listFonts: operation('websiteDraft.listFonts'),
		getPart: operation('websiteDraft.getPart'),
		editPart: operation('websiteDraft.editPart'),
		editMenu: operation('websiteDraft.editMenu'),
		getCode: operation('websiteDraft.getCode'),
		replaceCode: operation('websiteDraft.replaceCode'),
	},
	blogPosts: {
		list: operation('blogPosts.list'),
		get: operation('blogPosts.get'),
		listCategories: operation('blogPosts.listCategories'),
		saveDraft: operation('blogPosts.saveDraft'),
		unpublish: operation('blogPosts.unpublish'),
		delete: operation('blogPosts.delete'),
		edit: operation('blogPosts.edit'),
		publish: operation('blogPosts.publish'),
	},
	websiteBuild: {
		getStatus: operation('websiteBuild.getStatus'),
		listTemplates: operation('websiteBuild.listTemplates'),
		getUpgrade: operation('websiteBuild.getUpgrade'),
		preview: operation('websiteBuild.preview'),
		collectProfile: operation('websiteBuild.collectProfile'),
		updateProfile: operation('websiteBuild.updateProfile'),
		start: operation('websiteBuild.start'),
	},
} as const;
