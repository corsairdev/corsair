import type {
	AuthTypes,
	BindEndpoints,
	CorsairPlugin,
	CorsairPluginContext,
	KeyBuilderContext,
	PickAuth,
	PluginAuthConfig,
	PluginPermissionsConfig,
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { AuthMissingError } from 'corsair/core';
import * as EndpointGroups from './endpoints';
import {
	ProductlaneEndpointContracts,
	ProductlaneEndpointInputSchemas,
	ProductlaneEndpointOutputSchemas,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { ProductlaneSchema } from './schema';

export type ProductlanePluginOptions = {
	authType?: PickAuth<'api_key'>;
	key?: string;
	hooks?: InternalProductlanePlugin['hooks'];
	errorHandlers?: import('corsair/core').CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof productlaneEndpointsNested>;
};
export type ProductlaneContext = CorsairPluginContext<
	typeof ProductlaneSchema,
	ProductlanePluginOptions
>;
export type ProductlaneKeyBuilderContext =
	KeyBuilderContext<ProductlanePluginOptions>;
export type ProductlaneBoundEndpoints = BindEndpoints<
	typeof productlaneEndpointsNested
>;
export type ProductlaneEndpoints = typeof productlaneEndpointsNested;

const productlaneEndpointsNested = {
	agent: {
		acceptAnAgentRecommendation:
			EndpointGroups.Agent.acceptAnAgentRecommendation,
		declineAnAgentRecommendation:
			EndpointGroups.Agent.declineAnAgentRecommendation,
		getAnAgentRecommendation: EndpointGroups.Agent.getAnAgentRecommendation,
		listAgentRecommendations: EndpointGroups.Agent.listAgentRecommendations,
	},
	billing: {
		cancelTheSubscription: EndpointGroups.Billing.cancelTheSubscription,
		getSubscription: EndpointGroups.Billing.getSubscription,
		listInvoices: EndpointGroups.Billing.listInvoices,
		resumeACancellingSubscription:
			EndpointGroups.Billing.resumeACancellingSubscription,
	},
	changelogs: {
		createAChangelogTag: EndpointGroups.Changelogs.createAChangelogTag,
		createChangelog: EndpointGroups.Changelogs.createChangelog,
		deleteAChangelogTag: EndpointGroups.Changelogs.deleteAChangelogTag,
		deleteChangelog: EndpointGroups.Changelogs.deleteChangelog,
		getChangelog: EndpointGroups.Changelogs.getChangelog,
		listChangelogTags: EndpointGroups.Changelogs.listChangelogTags,
		listChangelogs: EndpointGroups.Changelogs.listChangelogs,
		sendAChangelogBroadcast: EndpointGroups.Changelogs.sendAChangelogBroadcast,
		translateAChangelog: EndpointGroups.Changelogs.translateAChangelog,
		updateAChangelogTag: EndpointGroups.Changelogs.updateAChangelogTag,
		updateChangelog: EndpointGroups.Changelogs.updateChangelog,
	},
	codingAgent: {
		getCodingAgentRun: EndpointGroups.CodingAgent.getCodingAgentRun,
		listCodingAgentRuns: EndpointGroups.CodingAgent.listCodingAgentRuns,
		sendAFollowUpToACodingAgentRun:
			EndpointGroups.CodingAgent.sendAFollowUpToACodingAgentRun,
		startACodingAgentRun: EndpointGroups.CodingAgent.startACodingAgentRun,
		stopACodingAgentRun: EndpointGroups.CodingAgent.stopACodingAgentRun,
	},
	companies: {
		createCompany: EndpointGroups.Companies.createCompany,
		deleteCompany: EndpointGroups.Companies.deleteCompany,
		getCompany: EndpointGroups.Companies.getCompany,
		getLinearCustomerOptions: EndpointGroups.Companies.getLinearCustomerOptions,
		listCompanies: EndpointGroups.Companies.listCompanies,
		mergeACompanyIntoAnother: EndpointGroups.Companies.mergeACompanyIntoAnother,
		updateCompany: EndpointGroups.Companies.updateCompany,
	},
	contacts: {
		addAContactToACompany: EndpointGroups.Contacts.addAContactToACompany,
		blockASender: EndpointGroups.Contacts.blockASender,
		createContact: EndpointGroups.Contacts.createContact,
		deleteContact: EndpointGroups.Contacts.deleteContact,
		getContact: EndpointGroups.Contacts.getContact,
		listBlockedSenders: EndpointGroups.Contacts.listBlockedSenders,
		listContactCompanies: EndpointGroups.Contacts.listContactCompanies,
		listContactIssues: EndpointGroups.Contacts.listContactIssues,
		listContactProjects: EndpointGroups.Contacts.listContactProjects,
		listContacts: EndpointGroups.Contacts.listContacts,
		removeAContactFromACompany:
			EndpointGroups.Contacts.removeAContactFromACompany,
		unblockASender: EndpointGroups.Contacts.unblockASender,
		updateContact: EndpointGroups.Contacts.updateContact,
	},
	docs: {
		acceptDocsDraft: EndpointGroups.Docs.acceptDocsDraft,
		createDocsArticle: EndpointGroups.Docs.createDocsArticle,
		createDocsDraft: EndpointGroups.Docs.createDocsDraft,
		createDocsGroup: EndpointGroups.Docs.createDocsGroup,
		createDocsTab: EndpointGroups.Docs.createDocsTab,
		declineDocsDraft: EndpointGroups.Docs.declineDocsDraft,
		deleteDocsArticle: EndpointGroups.Docs.deleteDocsArticle,
		deleteDocsGroup: EndpointGroups.Docs.deleteDocsGroup,
		deleteDocsTab: EndpointGroups.Docs.deleteDocsTab,
		getDocsArticle: EndpointGroups.Docs.getDocsArticle,
		getDocsDraft: EndpointGroups.Docs.getDocsDraft,
		getDocsGroup: EndpointGroups.Docs.getDocsGroup,
		getDocsTab: EndpointGroups.Docs.getDocsTab,
		listDocsArticles: EndpointGroups.Docs.listDocsArticles,
		listDocsDrafts: EndpointGroups.Docs.listDocsDrafts,
		listDocsGroups: EndpointGroups.Docs.listDocsGroups,
		listDocsTabs: EndpointGroups.Docs.listDocsTabs,
		moveArticlesToAGroup: EndpointGroups.Docs.moveArticlesToAGroup,
		searchDocsArticles: EndpointGroups.Docs.searchDocsArticles,
		syncApiReference: EndpointGroups.Docs.syncApiReference,
		translateAHelpCenterArticle:
			EndpointGroups.Docs.translateAHelpCenterArticle,
		updateDocsArticle: EndpointGroups.Docs.updateDocsArticle,
		updateDocsGroup: EndpointGroups.Docs.updateDocsGroup,
		updateDocsTab: EndpointGroups.Docs.updateDocsTab,
	},
	files: {
		importAFile: EndpointGroups.Files.importAFile,
	},
	integrations: {
		disconnectAnIntegration:
			EndpointGroups.Integrations.disconnectAnIntegration,
		getCursorCloudSettings: EndpointGroups.Integrations.getCursorCloudSettings,
		getGithubConnection: EndpointGroups.Integrations.getGithubConnection,
		getLinearConnection: EndpointGroups.Integrations.getLinearConnection,
		listLinearTeamMembers: EndpointGroups.Integrations.listLinearTeamMembers,
		listLinearTeams: EndpointGroups.Integrations.listLinearTeams,
		updateCursorCloudSettings:
			EndpointGroups.Integrations.updateCursorCloudSettings,
	},
	issues: {
		createIssue: EndpointGroups.Issues.createIssue,
		deleteIssue: EndpointGroups.Issues.deleteIssue,
		getIssue: EndpointGroups.Issues.getIssue,
		listIssues: EndpointGroups.Issues.listIssues,
		listWorkflows: EndpointGroups.Issues.listWorkflows,
		updateIssue: EndpointGroups.Issues.updateIssue,
	},
	members: {
		cancelAPendingInvite: EndpointGroups.Members.cancelAPendingInvite,
		changeAMemberSRole: EndpointGroups.Members.changeAMemberSRole,
		inviteAMember: EndpointGroups.Members.inviteAMember,
		listMembers: EndpointGroups.Members.listMembers,
		listPendingInvites: EndpointGroups.Members.listPendingInvites,
		removeAMember: EndpointGroups.Members.removeAMember,
	},
	meta: {
		getAuthenticatedIdentity: EndpointGroups.Meta.getAuthenticatedIdentity,
	},
	portal: {
		createAPortalInstance: EndpointGroups.Portal.createAPortalInstance,
		deleteAPortalInstance: EndpointGroups.Portal.deleteAPortalInstance,
		getAPortalInstance: EndpointGroups.Portal.getAPortalInstance,
		getTheCustomerPortalViewForAContact:
			EndpointGroups.Portal.getTheCustomerPortalViewForAContact,
		getThePublicRoadmap: EndpointGroups.Portal.getThePublicRoadmap,
		listPortalInstances: EndpointGroups.Portal.listPortalInstances,
		moveRoadmapItemsToAnotherPortal:
			EndpointGroups.Portal.moveRoadmapItemsToAnotherPortal,
		updateAPortalInstance: EndpointGroups.Portal.updateAPortalInstance,
	},
	projects: {
		createProject: EndpointGroups.Projects.createProject,
		deleteProject: EndpointGroups.Projects.deleteProject,
		getProject: EndpointGroups.Projects.getProject,
		listProjects: EndpointGroups.Projects.listProjects,
		listStatuses: EndpointGroups.Projects.listStatuses,
		updateProject: EndpointGroups.Projects.updateProject,
	},
	reporting: {
		getAiParticipationAndResolutionRate:
			EndpointGroups.Reporting.getAiParticipationAndResolutionRate,
		getAiSpendAndLimits: EndpointGroups.Reporting.getAiSpendAndLimits,
		getConversationCountsByTag:
			EndpointGroups.Reporting.getConversationCountsByTag,
		getConversationVolume: EndpointGroups.Reporting.getConversationVolume,
		getPerMemberConversationCounts:
			EndpointGroups.Reporting.getPerMemberConversationCounts,
		getResponseAndResolutionTimes:
			EndpointGroups.Reporting.getResponseAndResolutionTimes,
	},
	settings: {
		createApiKey: EndpointGroups.Settings.createApiKey,
		createCustomConnector: EndpointGroups.Settings.createCustomConnector,
		deleteAllowedEmailDomain: EndpointGroups.Settings.deleteAllowedEmailDomain,
		deleteCustomConnector: EndpointGroups.Settings.deleteCustomConnector,
		deleteWebhook: EndpointGroups.Settings.deleteWebhook,
		getAiAgentSettings: EndpointGroups.Settings.getAiAgentSettings,
		getCustomConnector: EndpointGroups.Settings.getCustomConnector,
		getSsoSettings: EndpointGroups.Settings.getSsoSettings,
		getWidgetSettings: EndpointGroups.Settings.getWidgetSettings,
		getWorkspaceSettings: EndpointGroups.Settings.getWorkspaceSettings,
		listAllowedEmailDomains: EndpointGroups.Settings.listAllowedEmailDomains,
		listApiKeys: EndpointGroups.Settings.listApiKeys,
		listCustomConnectorTools: EndpointGroups.Settings.listCustomConnectorTools,
		listCustomConnectors: EndpointGroups.Settings.listCustomConnectors,
		listEmailAddresses: EndpointGroups.Settings.listEmailAddresses,
		listIntegrationConnections:
			EndpointGroups.Settings.listIntegrationConnections,
		listWebhooks: EndpointGroups.Settings.listWebhooks,
		removeTheCustomDomain: EndpointGroups.Settings.removeTheCustomDomain,
		revokeApiKey: EndpointGroups.Settings.revokeApiKey,
		rotateTheSsoSecret: EndpointGroups.Settings.rotateTheSsoSecret,
		rotateWebhookSigningSecret:
			EndpointGroups.Settings.rotateWebhookSigningSecret,
		setCustomConnectorToolPolicy:
			EndpointGroups.Settings.setCustomConnectorToolPolicy,
		setTheCustomDomain: EndpointGroups.Settings.setTheCustomDomain,
		updateAiAgentSettings: EndpointGroups.Settings.updateAiAgentSettings,
		updateCustomConnector: EndpointGroups.Settings.updateCustomConnector,
		updateEmailAddressSettings:
			EndpointGroups.Settings.updateEmailAddressSettings,
		updateSsoSettings: EndpointGroups.Settings.updateSsoSettings,
		updateWebhook: EndpointGroups.Settings.updateWebhook,
		updateWidgetSettings: EndpointGroups.Settings.updateWidgetSettings,
		updateWorkspaceSettings: EndpointGroups.Settings.updateWorkspaceSettings,
	},
	snippets: {
		createSnippet: EndpointGroups.Snippets.createSnippet,
		deleteSnippet: EndpointGroups.Snippets.deleteSnippet,
		getSnippet: EndpointGroups.Snippets.getSnippet,
		listSnippetFolders: EndpointGroups.Snippets.listSnippetFolders,
		listSnippets: EndpointGroups.Snippets.listSnippets,
		updateSnippet: EndpointGroups.Snippets.updateSnippet,
	},
	tags: {
		createTagGroup: EndpointGroups.Tags.createTagGroup,
		createTag: EndpointGroups.Tags.createTag,
		deleteTagGroup: EndpointGroups.Tags.deleteTagGroup,
		deleteTag: EndpointGroups.Tags.deleteTag,
		getTagGroup: EndpointGroups.Tags.getTagGroup,
		getTag: EndpointGroups.Tags.getTag,
		listTagGroups: EndpointGroups.Tags.listTagGroups,
		listTags: EndpointGroups.Tags.listTags,
		updateTagGroup: EndpointGroups.Tags.updateTagGroup,
		updateTag: EndpointGroups.Tags.updateTag,
	},
	threads: {
		createATimelineEvent: EndpointGroups.Threads.createATimelineEvent,
		createThread: EndpointGroups.Threads.createThread,
		deleteAnInternalComment: EndpointGroups.Threads.deleteAnInternalComment,
		deleteThread: EndpointGroups.Threads.deleteThread,
		deleteThreadsInBulk: EndpointGroups.Threads.deleteThreadsInBulk,
		getThreadContext: EndpointGroups.Threads.getThreadContext,
		getThread: EndpointGroups.Threads.getThread,
		linkThreadToIssuesOrProjects:
			EndpointGroups.Threads.linkThreadToIssuesOrProjects,
		listInternalComments: EndpointGroups.Threads.listInternalComments,
		listThreadMessages: EndpointGroups.Threads.listThreadMessages,
		listThreads: EndpointGroups.Threads.listThreads,
		listTimelineEvents: EndpointGroups.Threads.listTimelineEvents,
		postAnInternalComment: EndpointGroups.Threads.postAnInternalComment,
		sendAMessage: EndpointGroups.Threads.sendAMessage,
		updateAnInternalComment: EndpointGroups.Threads.updateAnInternalComment,
		updateThread: EndpointGroups.Threads.updateThread,
		updateThreadsInBulk: EndpointGroups.Threads.updateThreadsInBulk,
	},
} as const;

export const productlaneEndpointSchemas = {
	'agent.acceptAnAgentRecommendation': {
		input: ProductlaneEndpointInputSchemas['agent.acceptAnAgentRecommendation'],
		output:
			ProductlaneEndpointOutputSchemas['agent.acceptAnAgentRecommendation'],
	},
	'agent.declineAnAgentRecommendation': {
		input:
			ProductlaneEndpointInputSchemas['agent.declineAnAgentRecommendation'],
		output:
			ProductlaneEndpointOutputSchemas['agent.declineAnAgentRecommendation'],
	},
	'agent.getAnAgentRecommendation': {
		input: ProductlaneEndpointInputSchemas['agent.getAnAgentRecommendation'],
		output: ProductlaneEndpointOutputSchemas['agent.getAnAgentRecommendation'],
	},
	'agent.listAgentRecommendations': {
		input: ProductlaneEndpointInputSchemas['agent.listAgentRecommendations'],
		output: ProductlaneEndpointOutputSchemas['agent.listAgentRecommendations'],
	},
	'billing.cancelTheSubscription': {
		input: ProductlaneEndpointInputSchemas['billing.cancelTheSubscription'],
		output: ProductlaneEndpointOutputSchemas['billing.cancelTheSubscription'],
	},
	'billing.getSubscription': {
		input: ProductlaneEndpointInputSchemas['billing.getSubscription'],
		output: ProductlaneEndpointOutputSchemas['billing.getSubscription'],
	},
	'billing.listInvoices': {
		input: ProductlaneEndpointInputSchemas['billing.listInvoices'],
		output: ProductlaneEndpointOutputSchemas['billing.listInvoices'],
	},
	'billing.resumeACancellingSubscription': {
		input:
			ProductlaneEndpointInputSchemas['billing.resumeACancellingSubscription'],
		output:
			ProductlaneEndpointOutputSchemas['billing.resumeACancellingSubscription'],
	},
	'changelogs.createAChangelogTag': {
		input: ProductlaneEndpointInputSchemas['changelogs.createAChangelogTag'],
		output: ProductlaneEndpointOutputSchemas['changelogs.createAChangelogTag'],
	},
	'changelogs.createChangelog': {
		input: ProductlaneEndpointInputSchemas['changelogs.createChangelog'],
		output: ProductlaneEndpointOutputSchemas['changelogs.createChangelog'],
	},
	'changelogs.deleteAChangelogTag': {
		input: ProductlaneEndpointInputSchemas['changelogs.deleteAChangelogTag'],
		output: ProductlaneEndpointOutputSchemas['changelogs.deleteAChangelogTag'],
	},
	'changelogs.deleteChangelog': {
		input: ProductlaneEndpointInputSchemas['changelogs.deleteChangelog'],
		output: ProductlaneEndpointOutputSchemas['changelogs.deleteChangelog'],
	},
	'changelogs.getChangelog': {
		input: ProductlaneEndpointInputSchemas['changelogs.getChangelog'],
		output: ProductlaneEndpointOutputSchemas['changelogs.getChangelog'],
	},
	'changelogs.listChangelogTags': {
		input: ProductlaneEndpointInputSchemas['changelogs.listChangelogTags'],
		output: ProductlaneEndpointOutputSchemas['changelogs.listChangelogTags'],
	},
	'changelogs.listChangelogs': {
		input: ProductlaneEndpointInputSchemas['changelogs.listChangelogs'],
		output: ProductlaneEndpointOutputSchemas['changelogs.listChangelogs'],
	},
	'changelogs.sendAChangelogBroadcast': {
		input:
			ProductlaneEndpointInputSchemas['changelogs.sendAChangelogBroadcast'],
		output:
			ProductlaneEndpointOutputSchemas['changelogs.sendAChangelogBroadcast'],
	},
	'changelogs.translateAChangelog': {
		input: ProductlaneEndpointInputSchemas['changelogs.translateAChangelog'],
		output: ProductlaneEndpointOutputSchemas['changelogs.translateAChangelog'],
	},
	'changelogs.updateAChangelogTag': {
		input: ProductlaneEndpointInputSchemas['changelogs.updateAChangelogTag'],
		output: ProductlaneEndpointOutputSchemas['changelogs.updateAChangelogTag'],
	},
	'changelogs.updateChangelog': {
		input: ProductlaneEndpointInputSchemas['changelogs.updateChangelog'],
		output: ProductlaneEndpointOutputSchemas['changelogs.updateChangelog'],
	},
	'codingAgent.getCodingAgentRun': {
		input: ProductlaneEndpointInputSchemas['codingAgent.getCodingAgentRun'],
		output: ProductlaneEndpointOutputSchemas['codingAgent.getCodingAgentRun'],
	},
	'codingAgent.listCodingAgentRuns': {
		input: ProductlaneEndpointInputSchemas['codingAgent.listCodingAgentRuns'],
		output: ProductlaneEndpointOutputSchemas['codingAgent.listCodingAgentRuns'],
	},
	'codingAgent.sendAFollowUpToACodingAgentRun': {
		input:
			ProductlaneEndpointInputSchemas[
				'codingAgent.sendAFollowUpToACodingAgentRun'
			],
		output:
			ProductlaneEndpointOutputSchemas[
				'codingAgent.sendAFollowUpToACodingAgentRun'
			],
	},
	'codingAgent.startACodingAgentRun': {
		input: ProductlaneEndpointInputSchemas['codingAgent.startACodingAgentRun'],
		output:
			ProductlaneEndpointOutputSchemas['codingAgent.startACodingAgentRun'],
	},
	'codingAgent.stopACodingAgentRun': {
		input: ProductlaneEndpointInputSchemas['codingAgent.stopACodingAgentRun'],
		output: ProductlaneEndpointOutputSchemas['codingAgent.stopACodingAgentRun'],
	},
	'companies.createCompany': {
		input: ProductlaneEndpointInputSchemas['companies.createCompany'],
		output: ProductlaneEndpointOutputSchemas['companies.createCompany'],
	},
	'companies.deleteCompany': {
		input: ProductlaneEndpointInputSchemas['companies.deleteCompany'],
		output: ProductlaneEndpointOutputSchemas['companies.deleteCompany'],
	},
	'companies.getCompany': {
		input: ProductlaneEndpointInputSchemas['companies.getCompany'],
		output: ProductlaneEndpointOutputSchemas['companies.getCompany'],
	},
	'companies.getLinearCustomerOptions': {
		input:
			ProductlaneEndpointInputSchemas['companies.getLinearCustomerOptions'],
		output:
			ProductlaneEndpointOutputSchemas['companies.getLinearCustomerOptions'],
	},
	'companies.listCompanies': {
		input: ProductlaneEndpointInputSchemas['companies.listCompanies'],
		output: ProductlaneEndpointOutputSchemas['companies.listCompanies'],
	},
	'companies.mergeACompanyIntoAnother': {
		input:
			ProductlaneEndpointInputSchemas['companies.mergeACompanyIntoAnother'],
		output:
			ProductlaneEndpointOutputSchemas['companies.mergeACompanyIntoAnother'],
	},
	'companies.updateCompany': {
		input: ProductlaneEndpointInputSchemas['companies.updateCompany'],
		output: ProductlaneEndpointOutputSchemas['companies.updateCompany'],
	},
	'contacts.addAContactToACompany': {
		input: ProductlaneEndpointInputSchemas['contacts.addAContactToACompany'],
		output: ProductlaneEndpointOutputSchemas['contacts.addAContactToACompany'],
	},
	'contacts.blockASender': {
		input: ProductlaneEndpointInputSchemas['contacts.blockASender'],
		output: ProductlaneEndpointOutputSchemas['contacts.blockASender'],
	},
	'contacts.createContact': {
		input: ProductlaneEndpointInputSchemas['contacts.createContact'],
		output: ProductlaneEndpointOutputSchemas['contacts.createContact'],
	},
	'contacts.deleteContact': {
		input: ProductlaneEndpointInputSchemas['contacts.deleteContact'],
		output: ProductlaneEndpointOutputSchemas['contacts.deleteContact'],
	},
	'contacts.getContact': {
		input: ProductlaneEndpointInputSchemas['contacts.getContact'],
		output: ProductlaneEndpointOutputSchemas['contacts.getContact'],
	},
	'contacts.listBlockedSenders': {
		input: ProductlaneEndpointInputSchemas['contacts.listBlockedSenders'],
		output: ProductlaneEndpointOutputSchemas['contacts.listBlockedSenders'],
	},
	'contacts.listContactCompanies': {
		input: ProductlaneEndpointInputSchemas['contacts.listContactCompanies'],
		output: ProductlaneEndpointOutputSchemas['contacts.listContactCompanies'],
	},
	'contacts.listContactIssues': {
		input: ProductlaneEndpointInputSchemas['contacts.listContactIssues'],
		output: ProductlaneEndpointOutputSchemas['contacts.listContactIssues'],
	},
	'contacts.listContactProjects': {
		input: ProductlaneEndpointInputSchemas['contacts.listContactProjects'],
		output: ProductlaneEndpointOutputSchemas['contacts.listContactProjects'],
	},
	'contacts.listContacts': {
		input: ProductlaneEndpointInputSchemas['contacts.listContacts'],
		output: ProductlaneEndpointOutputSchemas['contacts.listContacts'],
	},
	'contacts.removeAContactFromACompany': {
		input:
			ProductlaneEndpointInputSchemas['contacts.removeAContactFromACompany'],
		output:
			ProductlaneEndpointOutputSchemas['contacts.removeAContactFromACompany'],
	},
	'contacts.unblockASender': {
		input: ProductlaneEndpointInputSchemas['contacts.unblockASender'],
		output: ProductlaneEndpointOutputSchemas['contacts.unblockASender'],
	},
	'contacts.updateContact': {
		input: ProductlaneEndpointInputSchemas['contacts.updateContact'],
		output: ProductlaneEndpointOutputSchemas['contacts.updateContact'],
	},
	'docs.acceptDocsDraft': {
		input: ProductlaneEndpointInputSchemas['docs.acceptDocsDraft'],
		output: ProductlaneEndpointOutputSchemas['docs.acceptDocsDraft'],
	},
	'docs.createDocsArticle': {
		input: ProductlaneEndpointInputSchemas['docs.createDocsArticle'],
		output: ProductlaneEndpointOutputSchemas['docs.createDocsArticle'],
	},
	'docs.createDocsDraft': {
		input: ProductlaneEndpointInputSchemas['docs.createDocsDraft'],
		output: ProductlaneEndpointOutputSchemas['docs.createDocsDraft'],
	},
	'docs.createDocsGroup': {
		input: ProductlaneEndpointInputSchemas['docs.createDocsGroup'],
		output: ProductlaneEndpointOutputSchemas['docs.createDocsGroup'],
	},
	'docs.createDocsTab': {
		input: ProductlaneEndpointInputSchemas['docs.createDocsTab'],
		output: ProductlaneEndpointOutputSchemas['docs.createDocsTab'],
	},
	'docs.declineDocsDraft': {
		input: ProductlaneEndpointInputSchemas['docs.declineDocsDraft'],
		output: ProductlaneEndpointOutputSchemas['docs.declineDocsDraft'],
	},
	'docs.deleteDocsArticle': {
		input: ProductlaneEndpointInputSchemas['docs.deleteDocsArticle'],
		output: ProductlaneEndpointOutputSchemas['docs.deleteDocsArticle'],
	},
	'docs.deleteDocsGroup': {
		input: ProductlaneEndpointInputSchemas['docs.deleteDocsGroup'],
		output: ProductlaneEndpointOutputSchemas['docs.deleteDocsGroup'],
	},
	'docs.deleteDocsTab': {
		input: ProductlaneEndpointInputSchemas['docs.deleteDocsTab'],
		output: ProductlaneEndpointOutputSchemas['docs.deleteDocsTab'],
	},
	'docs.getDocsArticle': {
		input: ProductlaneEndpointInputSchemas['docs.getDocsArticle'],
		output: ProductlaneEndpointOutputSchemas['docs.getDocsArticle'],
	},
	'docs.getDocsDraft': {
		input: ProductlaneEndpointInputSchemas['docs.getDocsDraft'],
		output: ProductlaneEndpointOutputSchemas['docs.getDocsDraft'],
	},
	'docs.getDocsGroup': {
		input: ProductlaneEndpointInputSchemas['docs.getDocsGroup'],
		output: ProductlaneEndpointOutputSchemas['docs.getDocsGroup'],
	},
	'docs.getDocsTab': {
		input: ProductlaneEndpointInputSchemas['docs.getDocsTab'],
		output: ProductlaneEndpointOutputSchemas['docs.getDocsTab'],
	},
	'docs.listDocsArticles': {
		input: ProductlaneEndpointInputSchemas['docs.listDocsArticles'],
		output: ProductlaneEndpointOutputSchemas['docs.listDocsArticles'],
	},
	'docs.listDocsDrafts': {
		input: ProductlaneEndpointInputSchemas['docs.listDocsDrafts'],
		output: ProductlaneEndpointOutputSchemas['docs.listDocsDrafts'],
	},
	'docs.listDocsGroups': {
		input: ProductlaneEndpointInputSchemas['docs.listDocsGroups'],
		output: ProductlaneEndpointOutputSchemas['docs.listDocsGroups'],
	},
	'docs.listDocsTabs': {
		input: ProductlaneEndpointInputSchemas['docs.listDocsTabs'],
		output: ProductlaneEndpointOutputSchemas['docs.listDocsTabs'],
	},
	'docs.moveArticlesToAGroup': {
		input: ProductlaneEndpointInputSchemas['docs.moveArticlesToAGroup'],
		output: ProductlaneEndpointOutputSchemas['docs.moveArticlesToAGroup'],
	},
	'docs.searchDocsArticles': {
		input: ProductlaneEndpointInputSchemas['docs.searchDocsArticles'],
		output: ProductlaneEndpointOutputSchemas['docs.searchDocsArticles'],
	},
	'docs.syncApiReference': {
		input: ProductlaneEndpointInputSchemas['docs.syncApiReference'],
		output: ProductlaneEndpointOutputSchemas['docs.syncApiReference'],
	},
	'docs.translateAHelpCenterArticle': {
		input: ProductlaneEndpointInputSchemas['docs.translateAHelpCenterArticle'],
		output:
			ProductlaneEndpointOutputSchemas['docs.translateAHelpCenterArticle'],
	},
	'docs.updateDocsArticle': {
		input: ProductlaneEndpointInputSchemas['docs.updateDocsArticle'],
		output: ProductlaneEndpointOutputSchemas['docs.updateDocsArticle'],
	},
	'docs.updateDocsGroup': {
		input: ProductlaneEndpointInputSchemas['docs.updateDocsGroup'],
		output: ProductlaneEndpointOutputSchemas['docs.updateDocsGroup'],
	},
	'docs.updateDocsTab': {
		input: ProductlaneEndpointInputSchemas['docs.updateDocsTab'],
		output: ProductlaneEndpointOutputSchemas['docs.updateDocsTab'],
	},
	'files.importAFile': {
		input: ProductlaneEndpointInputSchemas['files.importAFile'],
		output: ProductlaneEndpointOutputSchemas['files.importAFile'],
	},
	'integrations.disconnectAnIntegration': {
		input:
			ProductlaneEndpointInputSchemas['integrations.disconnectAnIntegration'],
		output:
			ProductlaneEndpointOutputSchemas['integrations.disconnectAnIntegration'],
	},
	'integrations.getCursorCloudSettings': {
		input:
			ProductlaneEndpointInputSchemas['integrations.getCursorCloudSettings'],
		output:
			ProductlaneEndpointOutputSchemas['integrations.getCursorCloudSettings'],
	},
	'integrations.getGithubConnection': {
		input: ProductlaneEndpointInputSchemas['integrations.getGithubConnection'],
		output:
			ProductlaneEndpointOutputSchemas['integrations.getGithubConnection'],
	},
	'integrations.getLinearConnection': {
		input: ProductlaneEndpointInputSchemas['integrations.getLinearConnection'],
		output:
			ProductlaneEndpointOutputSchemas['integrations.getLinearConnection'],
	},
	'integrations.listLinearTeamMembers': {
		input:
			ProductlaneEndpointInputSchemas['integrations.listLinearTeamMembers'],
		output:
			ProductlaneEndpointOutputSchemas['integrations.listLinearTeamMembers'],
	},
	'integrations.listLinearTeams': {
		input: ProductlaneEndpointInputSchemas['integrations.listLinearTeams'],
		output: ProductlaneEndpointOutputSchemas['integrations.listLinearTeams'],
	},
	'integrations.updateCursorCloudSettings': {
		input:
			ProductlaneEndpointInputSchemas['integrations.updateCursorCloudSettings'],
		output:
			ProductlaneEndpointOutputSchemas[
				'integrations.updateCursorCloudSettings'
			],
	},
	'issues.createIssue': {
		input: ProductlaneEndpointInputSchemas['issues.createIssue'],
		output: ProductlaneEndpointOutputSchemas['issues.createIssue'],
	},
	'issues.deleteIssue': {
		input: ProductlaneEndpointInputSchemas['issues.deleteIssue'],
		output: ProductlaneEndpointOutputSchemas['issues.deleteIssue'],
	},
	'issues.getIssue': {
		input: ProductlaneEndpointInputSchemas['issues.getIssue'],
		output: ProductlaneEndpointOutputSchemas['issues.getIssue'],
	},
	'issues.listIssues': {
		input: ProductlaneEndpointInputSchemas['issues.listIssues'],
		output: ProductlaneEndpointOutputSchemas['issues.listIssues'],
	},
	'issues.listWorkflows': {
		input: ProductlaneEndpointInputSchemas['issues.listWorkflows'],
		output: ProductlaneEndpointOutputSchemas['issues.listWorkflows'],
	},
	'issues.updateIssue': {
		input: ProductlaneEndpointInputSchemas['issues.updateIssue'],
		output: ProductlaneEndpointOutputSchemas['issues.updateIssue'],
	},
	'members.cancelAPendingInvite': {
		input: ProductlaneEndpointInputSchemas['members.cancelAPendingInvite'],
		output: ProductlaneEndpointOutputSchemas['members.cancelAPendingInvite'],
	},
	'members.changeAMemberSRole': {
		input: ProductlaneEndpointInputSchemas['members.changeAMemberSRole'],
		output: ProductlaneEndpointOutputSchemas['members.changeAMemberSRole'],
	},
	'members.inviteAMember': {
		input: ProductlaneEndpointInputSchemas['members.inviteAMember'],
		output: ProductlaneEndpointOutputSchemas['members.inviteAMember'],
	},
	'members.listMembers': {
		input: ProductlaneEndpointInputSchemas['members.listMembers'],
		output: ProductlaneEndpointOutputSchemas['members.listMembers'],
	},
	'members.listPendingInvites': {
		input: ProductlaneEndpointInputSchemas['members.listPendingInvites'],
		output: ProductlaneEndpointOutputSchemas['members.listPendingInvites'],
	},
	'members.removeAMember': {
		input: ProductlaneEndpointInputSchemas['members.removeAMember'],
		output: ProductlaneEndpointOutputSchemas['members.removeAMember'],
	},
	'meta.getAuthenticatedIdentity': {
		input: ProductlaneEndpointInputSchemas['meta.getAuthenticatedIdentity'],
		output: ProductlaneEndpointOutputSchemas['meta.getAuthenticatedIdentity'],
	},
	'portal.createAPortalInstance': {
		input: ProductlaneEndpointInputSchemas['portal.createAPortalInstance'],
		output: ProductlaneEndpointOutputSchemas['portal.createAPortalInstance'],
	},
	'portal.deleteAPortalInstance': {
		input: ProductlaneEndpointInputSchemas['portal.deleteAPortalInstance'],
		output: ProductlaneEndpointOutputSchemas['portal.deleteAPortalInstance'],
	},
	'portal.getAPortalInstance': {
		input: ProductlaneEndpointInputSchemas['portal.getAPortalInstance'],
		output: ProductlaneEndpointOutputSchemas['portal.getAPortalInstance'],
	},
	'portal.getTheCustomerPortalViewForAContact': {
		input:
			ProductlaneEndpointInputSchemas[
				'portal.getTheCustomerPortalViewForAContact'
			],
		output:
			ProductlaneEndpointOutputSchemas[
				'portal.getTheCustomerPortalViewForAContact'
			],
	},
	'portal.getThePublicRoadmap': {
		input: ProductlaneEndpointInputSchemas['portal.getThePublicRoadmap'],
		output: ProductlaneEndpointOutputSchemas['portal.getThePublicRoadmap'],
	},
	'portal.listPortalInstances': {
		input: ProductlaneEndpointInputSchemas['portal.listPortalInstances'],
		output: ProductlaneEndpointOutputSchemas['portal.listPortalInstances'],
	},
	'portal.moveRoadmapItemsToAnotherPortal': {
		input:
			ProductlaneEndpointInputSchemas['portal.moveRoadmapItemsToAnotherPortal'],
		output:
			ProductlaneEndpointOutputSchemas[
				'portal.moveRoadmapItemsToAnotherPortal'
			],
	},
	'portal.updateAPortalInstance': {
		input: ProductlaneEndpointInputSchemas['portal.updateAPortalInstance'],
		output: ProductlaneEndpointOutputSchemas['portal.updateAPortalInstance'],
	},
	'projects.createProject': {
		input: ProductlaneEndpointInputSchemas['projects.createProject'],
		output: ProductlaneEndpointOutputSchemas['projects.createProject'],
	},
	'projects.deleteProject': {
		input: ProductlaneEndpointInputSchemas['projects.deleteProject'],
		output: ProductlaneEndpointOutputSchemas['projects.deleteProject'],
	},
	'projects.getProject': {
		input: ProductlaneEndpointInputSchemas['projects.getProject'],
		output: ProductlaneEndpointOutputSchemas['projects.getProject'],
	},
	'projects.listProjects': {
		input: ProductlaneEndpointInputSchemas['projects.listProjects'],
		output: ProductlaneEndpointOutputSchemas['projects.listProjects'],
	},
	'projects.listStatuses': {
		input: ProductlaneEndpointInputSchemas['projects.listStatuses'],
		output: ProductlaneEndpointOutputSchemas['projects.listStatuses'],
	},
	'projects.updateProject': {
		input: ProductlaneEndpointInputSchemas['projects.updateProject'],
		output: ProductlaneEndpointOutputSchemas['projects.updateProject'],
	},
	'reporting.getAiParticipationAndResolutionRate': {
		input:
			ProductlaneEndpointInputSchemas[
				'reporting.getAiParticipationAndResolutionRate'
			],
		output:
			ProductlaneEndpointOutputSchemas[
				'reporting.getAiParticipationAndResolutionRate'
			],
	},
	'reporting.getAiSpendAndLimits': {
		input: ProductlaneEndpointInputSchemas['reporting.getAiSpendAndLimits'],
		output: ProductlaneEndpointOutputSchemas['reporting.getAiSpendAndLimits'],
	},
	'reporting.getConversationCountsByTag': {
		input:
			ProductlaneEndpointInputSchemas['reporting.getConversationCountsByTag'],
		output:
			ProductlaneEndpointOutputSchemas['reporting.getConversationCountsByTag'],
	},
	'reporting.getConversationVolume': {
		input: ProductlaneEndpointInputSchemas['reporting.getConversationVolume'],
		output: ProductlaneEndpointOutputSchemas['reporting.getConversationVolume'],
	},
	'reporting.getPerMemberConversationCounts': {
		input:
			ProductlaneEndpointInputSchemas[
				'reporting.getPerMemberConversationCounts'
			],
		output:
			ProductlaneEndpointOutputSchemas[
				'reporting.getPerMemberConversationCounts'
			],
	},
	'reporting.getResponseAndResolutionTimes': {
		input:
			ProductlaneEndpointInputSchemas[
				'reporting.getResponseAndResolutionTimes'
			],
		output:
			ProductlaneEndpointOutputSchemas[
				'reporting.getResponseAndResolutionTimes'
			],
	},
	'settings.createApiKey': {
		input: ProductlaneEndpointInputSchemas['settings.createApiKey'],
		output: ProductlaneEndpointOutputSchemas['settings.createApiKey'],
	},
	'settings.createCustomConnector': {
		input: ProductlaneEndpointInputSchemas['settings.createCustomConnector'],
		output: ProductlaneEndpointOutputSchemas['settings.createCustomConnector'],
	},
	'settings.deleteAllowedEmailDomain': {
		input: ProductlaneEndpointInputSchemas['settings.deleteAllowedEmailDomain'],
		output:
			ProductlaneEndpointOutputSchemas['settings.deleteAllowedEmailDomain'],
	},
	'settings.deleteCustomConnector': {
		input: ProductlaneEndpointInputSchemas['settings.deleteCustomConnector'],
		output: ProductlaneEndpointOutputSchemas['settings.deleteCustomConnector'],
	},
	'settings.deleteWebhook': {
		input: ProductlaneEndpointInputSchemas['settings.deleteWebhook'],
		output: ProductlaneEndpointOutputSchemas['settings.deleteWebhook'],
	},
	'settings.getAiAgentSettings': {
		input: ProductlaneEndpointInputSchemas['settings.getAiAgentSettings'],
		output: ProductlaneEndpointOutputSchemas['settings.getAiAgentSettings'],
	},
	'settings.getCustomConnector': {
		input: ProductlaneEndpointInputSchemas['settings.getCustomConnector'],
		output: ProductlaneEndpointOutputSchemas['settings.getCustomConnector'],
	},
	'settings.getSsoSettings': {
		input: ProductlaneEndpointInputSchemas['settings.getSsoSettings'],
		output: ProductlaneEndpointOutputSchemas['settings.getSsoSettings'],
	},
	'settings.getWidgetSettings': {
		input: ProductlaneEndpointInputSchemas['settings.getWidgetSettings'],
		output: ProductlaneEndpointOutputSchemas['settings.getWidgetSettings'],
	},
	'settings.getWorkspaceSettings': {
		input: ProductlaneEndpointInputSchemas['settings.getWorkspaceSettings'],
		output: ProductlaneEndpointOutputSchemas['settings.getWorkspaceSettings'],
	},
	'settings.listAllowedEmailDomains': {
		input: ProductlaneEndpointInputSchemas['settings.listAllowedEmailDomains'],
		output:
			ProductlaneEndpointOutputSchemas['settings.listAllowedEmailDomains'],
	},
	'settings.listApiKeys': {
		input: ProductlaneEndpointInputSchemas['settings.listApiKeys'],
		output: ProductlaneEndpointOutputSchemas['settings.listApiKeys'],
	},
	'settings.listCustomConnectorTools': {
		input: ProductlaneEndpointInputSchemas['settings.listCustomConnectorTools'],
		output:
			ProductlaneEndpointOutputSchemas['settings.listCustomConnectorTools'],
	},
	'settings.listCustomConnectors': {
		input: ProductlaneEndpointInputSchemas['settings.listCustomConnectors'],
		output: ProductlaneEndpointOutputSchemas['settings.listCustomConnectors'],
	},
	'settings.listEmailAddresses': {
		input: ProductlaneEndpointInputSchemas['settings.listEmailAddresses'],
		output: ProductlaneEndpointOutputSchemas['settings.listEmailAddresses'],
	},
	'settings.listIntegrationConnections': {
		input:
			ProductlaneEndpointInputSchemas['settings.listIntegrationConnections'],
		output:
			ProductlaneEndpointOutputSchemas['settings.listIntegrationConnections'],
	},
	'settings.listWebhooks': {
		input: ProductlaneEndpointInputSchemas['settings.listWebhooks'],
		output: ProductlaneEndpointOutputSchemas['settings.listWebhooks'],
	},
	'settings.removeTheCustomDomain': {
		input: ProductlaneEndpointInputSchemas['settings.removeTheCustomDomain'],
		output: ProductlaneEndpointOutputSchemas['settings.removeTheCustomDomain'],
	},
	'settings.revokeApiKey': {
		input: ProductlaneEndpointInputSchemas['settings.revokeApiKey'],
		output: ProductlaneEndpointOutputSchemas['settings.revokeApiKey'],
	},
	'settings.rotateTheSsoSecret': {
		input: ProductlaneEndpointInputSchemas['settings.rotateTheSsoSecret'],
		output: ProductlaneEndpointOutputSchemas['settings.rotateTheSsoSecret'],
	},
	'settings.rotateWebhookSigningSecret': {
		input:
			ProductlaneEndpointInputSchemas['settings.rotateWebhookSigningSecret'],
		output:
			ProductlaneEndpointOutputSchemas['settings.rotateWebhookSigningSecret'],
	},
	'settings.setCustomConnectorToolPolicy': {
		input:
			ProductlaneEndpointInputSchemas['settings.setCustomConnectorToolPolicy'],
		output:
			ProductlaneEndpointOutputSchemas['settings.setCustomConnectorToolPolicy'],
	},
	'settings.setTheCustomDomain': {
		input: ProductlaneEndpointInputSchemas['settings.setTheCustomDomain'],
		output: ProductlaneEndpointOutputSchemas['settings.setTheCustomDomain'],
	},
	'settings.updateAiAgentSettings': {
		input: ProductlaneEndpointInputSchemas['settings.updateAiAgentSettings'],
		output: ProductlaneEndpointOutputSchemas['settings.updateAiAgentSettings'],
	},
	'settings.updateCustomConnector': {
		input: ProductlaneEndpointInputSchemas['settings.updateCustomConnector'],
		output: ProductlaneEndpointOutputSchemas['settings.updateCustomConnector'],
	},
	'settings.updateEmailAddressSettings': {
		input:
			ProductlaneEndpointInputSchemas['settings.updateEmailAddressSettings'],
		output:
			ProductlaneEndpointOutputSchemas['settings.updateEmailAddressSettings'],
	},
	'settings.updateSsoSettings': {
		input: ProductlaneEndpointInputSchemas['settings.updateSsoSettings'],
		output: ProductlaneEndpointOutputSchemas['settings.updateSsoSettings'],
	},
	'settings.updateWebhook': {
		input: ProductlaneEndpointInputSchemas['settings.updateWebhook'],
		output: ProductlaneEndpointOutputSchemas['settings.updateWebhook'],
	},
	'settings.updateWidgetSettings': {
		input: ProductlaneEndpointInputSchemas['settings.updateWidgetSettings'],
		output: ProductlaneEndpointOutputSchemas['settings.updateWidgetSettings'],
	},
	'settings.updateWorkspaceSettings': {
		input: ProductlaneEndpointInputSchemas['settings.updateWorkspaceSettings'],
		output:
			ProductlaneEndpointOutputSchemas['settings.updateWorkspaceSettings'],
	},
	'snippets.createSnippet': {
		input: ProductlaneEndpointInputSchemas['snippets.createSnippet'],
		output: ProductlaneEndpointOutputSchemas['snippets.createSnippet'],
	},
	'snippets.deleteSnippet': {
		input: ProductlaneEndpointInputSchemas['snippets.deleteSnippet'],
		output: ProductlaneEndpointOutputSchemas['snippets.deleteSnippet'],
	},
	'snippets.getSnippet': {
		input: ProductlaneEndpointInputSchemas['snippets.getSnippet'],
		output: ProductlaneEndpointOutputSchemas['snippets.getSnippet'],
	},
	'snippets.listSnippetFolders': {
		input: ProductlaneEndpointInputSchemas['snippets.listSnippetFolders'],
		output: ProductlaneEndpointOutputSchemas['snippets.listSnippetFolders'],
	},
	'snippets.listSnippets': {
		input: ProductlaneEndpointInputSchemas['snippets.listSnippets'],
		output: ProductlaneEndpointOutputSchemas['snippets.listSnippets'],
	},
	'snippets.updateSnippet': {
		input: ProductlaneEndpointInputSchemas['snippets.updateSnippet'],
		output: ProductlaneEndpointOutputSchemas['snippets.updateSnippet'],
	},
	'tags.createTagGroup': {
		input: ProductlaneEndpointInputSchemas['tags.createTagGroup'],
		output: ProductlaneEndpointOutputSchemas['tags.createTagGroup'],
	},
	'tags.createTag': {
		input: ProductlaneEndpointInputSchemas['tags.createTag'],
		output: ProductlaneEndpointOutputSchemas['tags.createTag'],
	},
	'tags.deleteTagGroup': {
		input: ProductlaneEndpointInputSchemas['tags.deleteTagGroup'],
		output: ProductlaneEndpointOutputSchemas['tags.deleteTagGroup'],
	},
	'tags.deleteTag': {
		input: ProductlaneEndpointInputSchemas['tags.deleteTag'],
		output: ProductlaneEndpointOutputSchemas['tags.deleteTag'],
	},
	'tags.getTagGroup': {
		input: ProductlaneEndpointInputSchemas['tags.getTagGroup'],
		output: ProductlaneEndpointOutputSchemas['tags.getTagGroup'],
	},
	'tags.getTag': {
		input: ProductlaneEndpointInputSchemas['tags.getTag'],
		output: ProductlaneEndpointOutputSchemas['tags.getTag'],
	},
	'tags.listTagGroups': {
		input: ProductlaneEndpointInputSchemas['tags.listTagGroups'],
		output: ProductlaneEndpointOutputSchemas['tags.listTagGroups'],
	},
	'tags.listTags': {
		input: ProductlaneEndpointInputSchemas['tags.listTags'],
		output: ProductlaneEndpointOutputSchemas['tags.listTags'],
	},
	'tags.updateTagGroup': {
		input: ProductlaneEndpointInputSchemas['tags.updateTagGroup'],
		output: ProductlaneEndpointOutputSchemas['tags.updateTagGroup'],
	},
	'tags.updateTag': {
		input: ProductlaneEndpointInputSchemas['tags.updateTag'],
		output: ProductlaneEndpointOutputSchemas['tags.updateTag'],
	},
	'threads.createATimelineEvent': {
		input: ProductlaneEndpointInputSchemas['threads.createATimelineEvent'],
		output: ProductlaneEndpointOutputSchemas['threads.createATimelineEvent'],
	},
	'threads.createThread': {
		input: ProductlaneEndpointInputSchemas['threads.createThread'],
		output: ProductlaneEndpointOutputSchemas['threads.createThread'],
	},
	'threads.deleteAnInternalComment': {
		input: ProductlaneEndpointInputSchemas['threads.deleteAnInternalComment'],
		output: ProductlaneEndpointOutputSchemas['threads.deleteAnInternalComment'],
	},
	'threads.deleteThread': {
		input: ProductlaneEndpointInputSchemas['threads.deleteThread'],
		output: ProductlaneEndpointOutputSchemas['threads.deleteThread'],
	},
	'threads.deleteThreadsInBulk': {
		input: ProductlaneEndpointInputSchemas['threads.deleteThreadsInBulk'],
		output: ProductlaneEndpointOutputSchemas['threads.deleteThreadsInBulk'],
	},
	'threads.getThreadContext': {
		input: ProductlaneEndpointInputSchemas['threads.getThreadContext'],
		output: ProductlaneEndpointOutputSchemas['threads.getThreadContext'],
	},
	'threads.getThread': {
		input: ProductlaneEndpointInputSchemas['threads.getThread'],
		output: ProductlaneEndpointOutputSchemas['threads.getThread'],
	},
	'threads.linkThreadToIssuesOrProjects': {
		input:
			ProductlaneEndpointInputSchemas['threads.linkThreadToIssuesOrProjects'],
		output:
			ProductlaneEndpointOutputSchemas['threads.linkThreadToIssuesOrProjects'],
	},
	'threads.listInternalComments': {
		input: ProductlaneEndpointInputSchemas['threads.listInternalComments'],
		output: ProductlaneEndpointOutputSchemas['threads.listInternalComments'],
	},
	'threads.listThreadMessages': {
		input: ProductlaneEndpointInputSchemas['threads.listThreadMessages'],
		output: ProductlaneEndpointOutputSchemas['threads.listThreadMessages'],
	},
	'threads.listThreads': {
		input: ProductlaneEndpointInputSchemas['threads.listThreads'],
		output: ProductlaneEndpointOutputSchemas['threads.listThreads'],
	},
	'threads.listTimelineEvents': {
		input: ProductlaneEndpointInputSchemas['threads.listTimelineEvents'],
		output: ProductlaneEndpointOutputSchemas['threads.listTimelineEvents'],
	},
	'threads.postAnInternalComment': {
		input: ProductlaneEndpointInputSchemas['threads.postAnInternalComment'],
		output: ProductlaneEndpointOutputSchemas['threads.postAnInternalComment'],
	},
	'threads.sendAMessage': {
		input: ProductlaneEndpointInputSchemas['threads.sendAMessage'],
		output: ProductlaneEndpointOutputSchemas['threads.sendAMessage'],
	},
	'threads.updateAnInternalComment': {
		input: ProductlaneEndpointInputSchemas['threads.updateAnInternalComment'],
		output: ProductlaneEndpointOutputSchemas['threads.updateAnInternalComment'],
	},
	'threads.updateThread': {
		input: ProductlaneEndpointInputSchemas['threads.updateThread'],
		output: ProductlaneEndpointOutputSchemas['threads.updateThread'],
	},
	'threads.updateThreadsInBulk': {
		input: ProductlaneEndpointInputSchemas['threads.updateThreadsInBulk'],
		output: ProductlaneEndpointOutputSchemas['threads.updateThreadsInBulk'],
	},
} as const satisfies RequiredPluginEndpointSchemas<
	typeof productlaneEndpointsNested
>;

const productlaneEndpointMeta = {
	'agent.acceptAnAgentRecommendation': {
		riskLevel:
			ProductlaneEndpointContracts['agent.acceptAnAgentRecommendation']
				.riskLevel,
		description:
			ProductlaneEndpointContracts['agent.acceptAnAgentRecommendation']
				.description,
	},
	'agent.declineAnAgentRecommendation': {
		riskLevel:
			ProductlaneEndpointContracts['agent.declineAnAgentRecommendation']
				.riskLevel,
		description:
			ProductlaneEndpointContracts['agent.declineAnAgentRecommendation']
				.description,
	},
	'agent.getAnAgentRecommendation': {
		riskLevel:
			ProductlaneEndpointContracts['agent.getAnAgentRecommendation'].riskLevel,
		description:
			ProductlaneEndpointContracts['agent.getAnAgentRecommendation']
				.description,
	},
	'agent.listAgentRecommendations': {
		riskLevel:
			ProductlaneEndpointContracts['agent.listAgentRecommendations'].riskLevel,
		description:
			ProductlaneEndpointContracts['agent.listAgentRecommendations']
				.description,
	},
	'billing.cancelTheSubscription': {
		riskLevel:
			ProductlaneEndpointContracts['billing.cancelTheSubscription'].riskLevel,
		description:
			ProductlaneEndpointContracts['billing.cancelTheSubscription'].description,
	},
	'billing.getSubscription': {
		riskLevel:
			ProductlaneEndpointContracts['billing.getSubscription'].riskLevel,
		description:
			ProductlaneEndpointContracts['billing.getSubscription'].description,
	},
	'billing.listInvoices': {
		riskLevel: ProductlaneEndpointContracts['billing.listInvoices'].riskLevel,
		description:
			ProductlaneEndpointContracts['billing.listInvoices'].description,
	},
	'billing.resumeACancellingSubscription': {
		riskLevel:
			ProductlaneEndpointContracts['billing.resumeACancellingSubscription']
				.riskLevel,
		description:
			ProductlaneEndpointContracts['billing.resumeACancellingSubscription']
				.description,
	},
	'changelogs.createAChangelogTag': {
		riskLevel:
			ProductlaneEndpointContracts['changelogs.createAChangelogTag'].riskLevel,
		description:
			ProductlaneEndpointContracts['changelogs.createAChangelogTag']
				.description,
	},
	'changelogs.createChangelog': {
		riskLevel:
			ProductlaneEndpointContracts['changelogs.createChangelog'].riskLevel,
		description:
			ProductlaneEndpointContracts['changelogs.createChangelog'].description,
	},
	'changelogs.deleteAChangelogTag': {
		riskLevel:
			ProductlaneEndpointContracts['changelogs.deleteAChangelogTag'].riskLevel,
		description:
			ProductlaneEndpointContracts['changelogs.deleteAChangelogTag']
				.description,
	},
	'changelogs.deleteChangelog': {
		riskLevel:
			ProductlaneEndpointContracts['changelogs.deleteChangelog'].riskLevel,
		description:
			ProductlaneEndpointContracts['changelogs.deleteChangelog'].description,
	},
	'changelogs.getChangelog': {
		riskLevel:
			ProductlaneEndpointContracts['changelogs.getChangelog'].riskLevel,
		description:
			ProductlaneEndpointContracts['changelogs.getChangelog'].description,
	},
	'changelogs.listChangelogTags': {
		riskLevel:
			ProductlaneEndpointContracts['changelogs.listChangelogTags'].riskLevel,
		description:
			ProductlaneEndpointContracts['changelogs.listChangelogTags'].description,
	},
	'changelogs.listChangelogs': {
		riskLevel:
			ProductlaneEndpointContracts['changelogs.listChangelogs'].riskLevel,
		description:
			ProductlaneEndpointContracts['changelogs.listChangelogs'].description,
	},
	'changelogs.sendAChangelogBroadcast': {
		riskLevel:
			ProductlaneEndpointContracts['changelogs.sendAChangelogBroadcast']
				.riskLevel,
		description:
			ProductlaneEndpointContracts['changelogs.sendAChangelogBroadcast']
				.description,
	},
	'changelogs.translateAChangelog': {
		riskLevel:
			ProductlaneEndpointContracts['changelogs.translateAChangelog'].riskLevel,
		description:
			ProductlaneEndpointContracts['changelogs.translateAChangelog']
				.description,
	},
	'changelogs.updateAChangelogTag': {
		riskLevel:
			ProductlaneEndpointContracts['changelogs.updateAChangelogTag'].riskLevel,
		description:
			ProductlaneEndpointContracts['changelogs.updateAChangelogTag']
				.description,
	},
	'changelogs.updateChangelog': {
		riskLevel:
			ProductlaneEndpointContracts['changelogs.updateChangelog'].riskLevel,
		description:
			ProductlaneEndpointContracts['changelogs.updateChangelog'].description,
	},
	'codingAgent.getCodingAgentRun': {
		riskLevel:
			ProductlaneEndpointContracts['codingAgent.getCodingAgentRun'].riskLevel,
		description:
			ProductlaneEndpointContracts['codingAgent.getCodingAgentRun'].description,
	},
	'codingAgent.listCodingAgentRuns': {
		riskLevel:
			ProductlaneEndpointContracts['codingAgent.listCodingAgentRuns'].riskLevel,
		description:
			ProductlaneEndpointContracts['codingAgent.listCodingAgentRuns']
				.description,
	},
	'codingAgent.sendAFollowUpToACodingAgentRun': {
		riskLevel:
			ProductlaneEndpointContracts['codingAgent.sendAFollowUpToACodingAgentRun']
				.riskLevel,
		description:
			ProductlaneEndpointContracts['codingAgent.sendAFollowUpToACodingAgentRun']
				.description,
	},
	'codingAgent.startACodingAgentRun': {
		riskLevel:
			ProductlaneEndpointContracts['codingAgent.startACodingAgentRun']
				.riskLevel,
		description:
			ProductlaneEndpointContracts['codingAgent.startACodingAgentRun']
				.description,
	},
	'codingAgent.stopACodingAgentRun': {
		riskLevel:
			ProductlaneEndpointContracts['codingAgent.stopACodingAgentRun'].riskLevel,
		description:
			ProductlaneEndpointContracts['codingAgent.stopACodingAgentRun']
				.description,
	},
	'companies.createCompany': {
		riskLevel:
			ProductlaneEndpointContracts['companies.createCompany'].riskLevel,
		description:
			ProductlaneEndpointContracts['companies.createCompany'].description,
	},
	'companies.deleteCompany': {
		riskLevel:
			ProductlaneEndpointContracts['companies.deleteCompany'].riskLevel,
		description:
			ProductlaneEndpointContracts['companies.deleteCompany'].description,
	},
	'companies.getCompany': {
		riskLevel: ProductlaneEndpointContracts['companies.getCompany'].riskLevel,
		description:
			ProductlaneEndpointContracts['companies.getCompany'].description,
	},
	'companies.getLinearCustomerOptions': {
		riskLevel:
			ProductlaneEndpointContracts['companies.getLinearCustomerOptions']
				.riskLevel,
		description:
			ProductlaneEndpointContracts['companies.getLinearCustomerOptions']
				.description,
	},
	'companies.listCompanies': {
		riskLevel:
			ProductlaneEndpointContracts['companies.listCompanies'].riskLevel,
		description:
			ProductlaneEndpointContracts['companies.listCompanies'].description,
	},
	'companies.mergeACompanyIntoAnother': {
		riskLevel:
			ProductlaneEndpointContracts['companies.mergeACompanyIntoAnother']
				.riskLevel,
		description:
			ProductlaneEndpointContracts['companies.mergeACompanyIntoAnother']
				.description,
	},
	'companies.updateCompany': {
		riskLevel:
			ProductlaneEndpointContracts['companies.updateCompany'].riskLevel,
		description:
			ProductlaneEndpointContracts['companies.updateCompany'].description,
	},
	'contacts.addAContactToACompany': {
		riskLevel:
			ProductlaneEndpointContracts['contacts.addAContactToACompany'].riskLevel,
		description:
			ProductlaneEndpointContracts['contacts.addAContactToACompany']
				.description,
	},
	'contacts.blockASender': {
		riskLevel: ProductlaneEndpointContracts['contacts.blockASender'].riskLevel,
		description:
			ProductlaneEndpointContracts['contacts.blockASender'].description,
	},
	'contacts.createContact': {
		riskLevel: ProductlaneEndpointContracts['contacts.createContact'].riskLevel,
		description:
			ProductlaneEndpointContracts['contacts.createContact'].description,
	},
	'contacts.deleteContact': {
		riskLevel: ProductlaneEndpointContracts['contacts.deleteContact'].riskLevel,
		description:
			ProductlaneEndpointContracts['contacts.deleteContact'].description,
	},
	'contacts.getContact': {
		riskLevel: ProductlaneEndpointContracts['contacts.getContact'].riskLevel,
		description:
			ProductlaneEndpointContracts['contacts.getContact'].description,
	},
	'contacts.listBlockedSenders': {
		riskLevel:
			ProductlaneEndpointContracts['contacts.listBlockedSenders'].riskLevel,
		description:
			ProductlaneEndpointContracts['contacts.listBlockedSenders'].description,
	},
	'contacts.listContactCompanies': {
		riskLevel:
			ProductlaneEndpointContracts['contacts.listContactCompanies'].riskLevel,
		description:
			ProductlaneEndpointContracts['contacts.listContactCompanies'].description,
	},
	'contacts.listContactIssues': {
		riskLevel:
			ProductlaneEndpointContracts['contacts.listContactIssues'].riskLevel,
		description:
			ProductlaneEndpointContracts['contacts.listContactIssues'].description,
	},
	'contacts.listContactProjects': {
		riskLevel:
			ProductlaneEndpointContracts['contacts.listContactProjects'].riskLevel,
		description:
			ProductlaneEndpointContracts['contacts.listContactProjects'].description,
	},
	'contacts.listContacts': {
		riskLevel: ProductlaneEndpointContracts['contacts.listContacts'].riskLevel,
		description:
			ProductlaneEndpointContracts['contacts.listContacts'].description,
	},
	'contacts.removeAContactFromACompany': {
		riskLevel:
			ProductlaneEndpointContracts['contacts.removeAContactFromACompany']
				.riskLevel,
		description:
			ProductlaneEndpointContracts['contacts.removeAContactFromACompany']
				.description,
	},
	'contacts.unblockASender': {
		riskLevel:
			ProductlaneEndpointContracts['contacts.unblockASender'].riskLevel,
		description:
			ProductlaneEndpointContracts['contacts.unblockASender'].description,
	},
	'contacts.updateContact': {
		riskLevel: ProductlaneEndpointContracts['contacts.updateContact'].riskLevel,
		description:
			ProductlaneEndpointContracts['contacts.updateContact'].description,
	},
	'docs.acceptDocsDraft': {
		riskLevel: ProductlaneEndpointContracts['docs.acceptDocsDraft'].riskLevel,
		description:
			ProductlaneEndpointContracts['docs.acceptDocsDraft'].description,
	},
	'docs.createDocsArticle': {
		riskLevel: ProductlaneEndpointContracts['docs.createDocsArticle'].riskLevel,
		description:
			ProductlaneEndpointContracts['docs.createDocsArticle'].description,
	},
	'docs.createDocsDraft': {
		riskLevel: ProductlaneEndpointContracts['docs.createDocsDraft'].riskLevel,
		description:
			ProductlaneEndpointContracts['docs.createDocsDraft'].description,
	},
	'docs.createDocsGroup': {
		riskLevel: ProductlaneEndpointContracts['docs.createDocsGroup'].riskLevel,
		description:
			ProductlaneEndpointContracts['docs.createDocsGroup'].description,
	},
	'docs.createDocsTab': {
		riskLevel: ProductlaneEndpointContracts['docs.createDocsTab'].riskLevel,
		description: ProductlaneEndpointContracts['docs.createDocsTab'].description,
	},
	'docs.declineDocsDraft': {
		riskLevel: ProductlaneEndpointContracts['docs.declineDocsDraft'].riskLevel,
		description:
			ProductlaneEndpointContracts['docs.declineDocsDraft'].description,
	},
	'docs.deleteDocsArticle': {
		riskLevel: ProductlaneEndpointContracts['docs.deleteDocsArticle'].riskLevel,
		description:
			ProductlaneEndpointContracts['docs.deleteDocsArticle'].description,
	},
	'docs.deleteDocsGroup': {
		riskLevel: ProductlaneEndpointContracts['docs.deleteDocsGroup'].riskLevel,
		description:
			ProductlaneEndpointContracts['docs.deleteDocsGroup'].description,
	},
	'docs.deleteDocsTab': {
		riskLevel: ProductlaneEndpointContracts['docs.deleteDocsTab'].riskLevel,
		description: ProductlaneEndpointContracts['docs.deleteDocsTab'].description,
	},
	'docs.getDocsArticle': {
		riskLevel: ProductlaneEndpointContracts['docs.getDocsArticle'].riskLevel,
		description:
			ProductlaneEndpointContracts['docs.getDocsArticle'].description,
	},
	'docs.getDocsDraft': {
		riskLevel: ProductlaneEndpointContracts['docs.getDocsDraft'].riskLevel,
		description: ProductlaneEndpointContracts['docs.getDocsDraft'].description,
	},
	'docs.getDocsGroup': {
		riskLevel: ProductlaneEndpointContracts['docs.getDocsGroup'].riskLevel,
		description: ProductlaneEndpointContracts['docs.getDocsGroup'].description,
	},
	'docs.getDocsTab': {
		riskLevel: ProductlaneEndpointContracts['docs.getDocsTab'].riskLevel,
		description: ProductlaneEndpointContracts['docs.getDocsTab'].description,
	},
	'docs.listDocsArticles': {
		riskLevel: ProductlaneEndpointContracts['docs.listDocsArticles'].riskLevel,
		description:
			ProductlaneEndpointContracts['docs.listDocsArticles'].description,
	},
	'docs.listDocsDrafts': {
		riskLevel: ProductlaneEndpointContracts['docs.listDocsDrafts'].riskLevel,
		description:
			ProductlaneEndpointContracts['docs.listDocsDrafts'].description,
	},
	'docs.listDocsGroups': {
		riskLevel: ProductlaneEndpointContracts['docs.listDocsGroups'].riskLevel,
		description:
			ProductlaneEndpointContracts['docs.listDocsGroups'].description,
	},
	'docs.listDocsTabs': {
		riskLevel: ProductlaneEndpointContracts['docs.listDocsTabs'].riskLevel,
		description: ProductlaneEndpointContracts['docs.listDocsTabs'].description,
	},
	'docs.moveArticlesToAGroup': {
		riskLevel:
			ProductlaneEndpointContracts['docs.moveArticlesToAGroup'].riskLevel,
		description:
			ProductlaneEndpointContracts['docs.moveArticlesToAGroup'].description,
	},
	'docs.searchDocsArticles': {
		riskLevel:
			ProductlaneEndpointContracts['docs.searchDocsArticles'].riskLevel,
		description:
			ProductlaneEndpointContracts['docs.searchDocsArticles'].description,
	},
	'docs.syncApiReference': {
		riskLevel: ProductlaneEndpointContracts['docs.syncApiReference'].riskLevel,
		description:
			ProductlaneEndpointContracts['docs.syncApiReference'].description,
	},
	'docs.translateAHelpCenterArticle': {
		riskLevel:
			ProductlaneEndpointContracts['docs.translateAHelpCenterArticle']
				.riskLevel,
		description:
			ProductlaneEndpointContracts['docs.translateAHelpCenterArticle']
				.description,
	},
	'docs.updateDocsArticle': {
		riskLevel: ProductlaneEndpointContracts['docs.updateDocsArticle'].riskLevel,
		description:
			ProductlaneEndpointContracts['docs.updateDocsArticle'].description,
	},
	'docs.updateDocsGroup': {
		riskLevel: ProductlaneEndpointContracts['docs.updateDocsGroup'].riskLevel,
		description:
			ProductlaneEndpointContracts['docs.updateDocsGroup'].description,
	},
	'docs.updateDocsTab': {
		riskLevel: ProductlaneEndpointContracts['docs.updateDocsTab'].riskLevel,
		description: ProductlaneEndpointContracts['docs.updateDocsTab'].description,
	},
	'files.importAFile': {
		riskLevel: ProductlaneEndpointContracts['files.importAFile'].riskLevel,
		description: ProductlaneEndpointContracts['files.importAFile'].description,
	},
	'integrations.disconnectAnIntegration': {
		riskLevel:
			ProductlaneEndpointContracts['integrations.disconnectAnIntegration']
				.riskLevel,
		description:
			ProductlaneEndpointContracts['integrations.disconnectAnIntegration']
				.description,
	},
	'integrations.getCursorCloudSettings': {
		riskLevel:
			ProductlaneEndpointContracts['integrations.getCursorCloudSettings']
				.riskLevel,
		description:
			ProductlaneEndpointContracts['integrations.getCursorCloudSettings']
				.description,
	},
	'integrations.getGithubConnection': {
		riskLevel:
			ProductlaneEndpointContracts['integrations.getGithubConnection']
				.riskLevel,
		description:
			ProductlaneEndpointContracts['integrations.getGithubConnection']
				.description,
	},
	'integrations.getLinearConnection': {
		riskLevel:
			ProductlaneEndpointContracts['integrations.getLinearConnection']
				.riskLevel,
		description:
			ProductlaneEndpointContracts['integrations.getLinearConnection']
				.description,
	},
	'integrations.listLinearTeamMembers': {
		riskLevel:
			ProductlaneEndpointContracts['integrations.listLinearTeamMembers']
				.riskLevel,
		description:
			ProductlaneEndpointContracts['integrations.listLinearTeamMembers']
				.description,
	},
	'integrations.listLinearTeams': {
		riskLevel:
			ProductlaneEndpointContracts['integrations.listLinearTeams'].riskLevel,
		description:
			ProductlaneEndpointContracts['integrations.listLinearTeams'].description,
	},
	'integrations.updateCursorCloudSettings': {
		riskLevel:
			ProductlaneEndpointContracts['integrations.updateCursorCloudSettings']
				.riskLevel,
		description:
			ProductlaneEndpointContracts['integrations.updateCursorCloudSettings']
				.description,
	},
	'issues.createIssue': {
		riskLevel: ProductlaneEndpointContracts['issues.createIssue'].riskLevel,
		description: ProductlaneEndpointContracts['issues.createIssue'].description,
	},
	'issues.deleteIssue': {
		riskLevel: ProductlaneEndpointContracts['issues.deleteIssue'].riskLevel,
		description: ProductlaneEndpointContracts['issues.deleteIssue'].description,
	},
	'issues.getIssue': {
		riskLevel: ProductlaneEndpointContracts['issues.getIssue'].riskLevel,
		description: ProductlaneEndpointContracts['issues.getIssue'].description,
	},
	'issues.listIssues': {
		riskLevel: ProductlaneEndpointContracts['issues.listIssues'].riskLevel,
		description: ProductlaneEndpointContracts['issues.listIssues'].description,
	},
	'issues.listWorkflows': {
		riskLevel: ProductlaneEndpointContracts['issues.listWorkflows'].riskLevel,
		description:
			ProductlaneEndpointContracts['issues.listWorkflows'].description,
	},
	'issues.updateIssue': {
		riskLevel: ProductlaneEndpointContracts['issues.updateIssue'].riskLevel,
		description: ProductlaneEndpointContracts['issues.updateIssue'].description,
	},
	'members.cancelAPendingInvite': {
		riskLevel:
			ProductlaneEndpointContracts['members.cancelAPendingInvite'].riskLevel,
		description:
			ProductlaneEndpointContracts['members.cancelAPendingInvite'].description,
	},
	'members.changeAMemberSRole': {
		riskLevel:
			ProductlaneEndpointContracts['members.changeAMemberSRole'].riskLevel,
		description:
			ProductlaneEndpointContracts['members.changeAMemberSRole'].description,
	},
	'members.inviteAMember': {
		riskLevel: ProductlaneEndpointContracts['members.inviteAMember'].riskLevel,
		description:
			ProductlaneEndpointContracts['members.inviteAMember'].description,
	},
	'members.listMembers': {
		riskLevel: ProductlaneEndpointContracts['members.listMembers'].riskLevel,
		description:
			ProductlaneEndpointContracts['members.listMembers'].description,
	},
	'members.listPendingInvites': {
		riskLevel:
			ProductlaneEndpointContracts['members.listPendingInvites'].riskLevel,
		description:
			ProductlaneEndpointContracts['members.listPendingInvites'].description,
	},
	'members.removeAMember': {
		riskLevel: ProductlaneEndpointContracts['members.removeAMember'].riskLevel,
		description:
			ProductlaneEndpointContracts['members.removeAMember'].description,
	},
	'meta.getAuthenticatedIdentity': {
		riskLevel:
			ProductlaneEndpointContracts['meta.getAuthenticatedIdentity'].riskLevel,
		description:
			ProductlaneEndpointContracts['meta.getAuthenticatedIdentity'].description,
	},
	'portal.createAPortalInstance': {
		riskLevel:
			ProductlaneEndpointContracts['portal.createAPortalInstance'].riskLevel,
		description:
			ProductlaneEndpointContracts['portal.createAPortalInstance'].description,
	},
	'portal.deleteAPortalInstance': {
		riskLevel:
			ProductlaneEndpointContracts['portal.deleteAPortalInstance'].riskLevel,
		description:
			ProductlaneEndpointContracts['portal.deleteAPortalInstance'].description,
	},
	'portal.getAPortalInstance': {
		riskLevel:
			ProductlaneEndpointContracts['portal.getAPortalInstance'].riskLevel,
		description:
			ProductlaneEndpointContracts['portal.getAPortalInstance'].description,
	},
	'portal.getTheCustomerPortalViewForAContact': {
		riskLevel:
			ProductlaneEndpointContracts['portal.getTheCustomerPortalViewForAContact']
				.riskLevel,
		description:
			ProductlaneEndpointContracts['portal.getTheCustomerPortalViewForAContact']
				.description,
	},
	'portal.getThePublicRoadmap': {
		riskLevel:
			ProductlaneEndpointContracts['portal.getThePublicRoadmap'].riskLevel,
		description:
			ProductlaneEndpointContracts['portal.getThePublicRoadmap'].description,
	},
	'portal.listPortalInstances': {
		riskLevel:
			ProductlaneEndpointContracts['portal.listPortalInstances'].riskLevel,
		description:
			ProductlaneEndpointContracts['portal.listPortalInstances'].description,
	},
	'portal.moveRoadmapItemsToAnotherPortal': {
		riskLevel:
			ProductlaneEndpointContracts['portal.moveRoadmapItemsToAnotherPortal']
				.riskLevel,
		description:
			ProductlaneEndpointContracts['portal.moveRoadmapItemsToAnotherPortal']
				.description,
	},
	'portal.updateAPortalInstance': {
		riskLevel:
			ProductlaneEndpointContracts['portal.updateAPortalInstance'].riskLevel,
		description:
			ProductlaneEndpointContracts['portal.updateAPortalInstance'].description,
	},
	'projects.createProject': {
		riskLevel: ProductlaneEndpointContracts['projects.createProject'].riskLevel,
		description:
			ProductlaneEndpointContracts['projects.createProject'].description,
	},
	'projects.deleteProject': {
		riskLevel: ProductlaneEndpointContracts['projects.deleteProject'].riskLevel,
		description:
			ProductlaneEndpointContracts['projects.deleteProject'].description,
	},
	'projects.getProject': {
		riskLevel: ProductlaneEndpointContracts['projects.getProject'].riskLevel,
		description:
			ProductlaneEndpointContracts['projects.getProject'].description,
	},
	'projects.listProjects': {
		riskLevel: ProductlaneEndpointContracts['projects.listProjects'].riskLevel,
		description:
			ProductlaneEndpointContracts['projects.listProjects'].description,
	},
	'projects.listStatuses': {
		riskLevel: ProductlaneEndpointContracts['projects.listStatuses'].riskLevel,
		description:
			ProductlaneEndpointContracts['projects.listStatuses'].description,
	},
	'projects.updateProject': {
		riskLevel: ProductlaneEndpointContracts['projects.updateProject'].riskLevel,
		description:
			ProductlaneEndpointContracts['projects.updateProject'].description,
	},
	'reporting.getAiParticipationAndResolutionRate': {
		riskLevel:
			ProductlaneEndpointContracts[
				'reporting.getAiParticipationAndResolutionRate'
			].riskLevel,
		description:
			ProductlaneEndpointContracts[
				'reporting.getAiParticipationAndResolutionRate'
			].description,
	},
	'reporting.getAiSpendAndLimits': {
		riskLevel:
			ProductlaneEndpointContracts['reporting.getAiSpendAndLimits'].riskLevel,
		description:
			ProductlaneEndpointContracts['reporting.getAiSpendAndLimits'].description,
	},
	'reporting.getConversationCountsByTag': {
		riskLevel:
			ProductlaneEndpointContracts['reporting.getConversationCountsByTag']
				.riskLevel,
		description:
			ProductlaneEndpointContracts['reporting.getConversationCountsByTag']
				.description,
	},
	'reporting.getConversationVolume': {
		riskLevel:
			ProductlaneEndpointContracts['reporting.getConversationVolume'].riskLevel,
		description:
			ProductlaneEndpointContracts['reporting.getConversationVolume']
				.description,
	},
	'reporting.getPerMemberConversationCounts': {
		riskLevel:
			ProductlaneEndpointContracts['reporting.getPerMemberConversationCounts']
				.riskLevel,
		description:
			ProductlaneEndpointContracts['reporting.getPerMemberConversationCounts']
				.description,
	},
	'reporting.getResponseAndResolutionTimes': {
		riskLevel:
			ProductlaneEndpointContracts['reporting.getResponseAndResolutionTimes']
				.riskLevel,
		description:
			ProductlaneEndpointContracts['reporting.getResponseAndResolutionTimes']
				.description,
	},
	'settings.createApiKey': {
		riskLevel: ProductlaneEndpointContracts['settings.createApiKey'].riskLevel,
		description:
			ProductlaneEndpointContracts['settings.createApiKey'].description,
	},
	'settings.createCustomConnector': {
		riskLevel:
			ProductlaneEndpointContracts['settings.createCustomConnector'].riskLevel,
		description:
			ProductlaneEndpointContracts['settings.createCustomConnector']
				.description,
	},
	'settings.deleteAllowedEmailDomain': {
		riskLevel:
			ProductlaneEndpointContracts['settings.deleteAllowedEmailDomain']
				.riskLevel,
		description:
			ProductlaneEndpointContracts['settings.deleteAllowedEmailDomain']
				.description,
	},
	'settings.deleteCustomConnector': {
		riskLevel:
			ProductlaneEndpointContracts['settings.deleteCustomConnector'].riskLevel,
		description:
			ProductlaneEndpointContracts['settings.deleteCustomConnector']
				.description,
	},
	'settings.deleteWebhook': {
		riskLevel: ProductlaneEndpointContracts['settings.deleteWebhook'].riskLevel,
		description:
			ProductlaneEndpointContracts['settings.deleteWebhook'].description,
	},
	'settings.getAiAgentSettings': {
		riskLevel:
			ProductlaneEndpointContracts['settings.getAiAgentSettings'].riskLevel,
		description:
			ProductlaneEndpointContracts['settings.getAiAgentSettings'].description,
	},
	'settings.getCustomConnector': {
		riskLevel:
			ProductlaneEndpointContracts['settings.getCustomConnector'].riskLevel,
		description:
			ProductlaneEndpointContracts['settings.getCustomConnector'].description,
	},
	'settings.getSsoSettings': {
		riskLevel:
			ProductlaneEndpointContracts['settings.getSsoSettings'].riskLevel,
		description:
			ProductlaneEndpointContracts['settings.getSsoSettings'].description,
	},
	'settings.getWidgetSettings': {
		riskLevel:
			ProductlaneEndpointContracts['settings.getWidgetSettings'].riskLevel,
		description:
			ProductlaneEndpointContracts['settings.getWidgetSettings'].description,
	},
	'settings.getWorkspaceSettings': {
		riskLevel:
			ProductlaneEndpointContracts['settings.getWorkspaceSettings'].riskLevel,
		description:
			ProductlaneEndpointContracts['settings.getWorkspaceSettings'].description,
	},
	'settings.listAllowedEmailDomains': {
		riskLevel:
			ProductlaneEndpointContracts['settings.listAllowedEmailDomains']
				.riskLevel,
		description:
			ProductlaneEndpointContracts['settings.listAllowedEmailDomains']
				.description,
	},
	'settings.listApiKeys': {
		riskLevel: ProductlaneEndpointContracts['settings.listApiKeys'].riskLevel,
		description:
			ProductlaneEndpointContracts['settings.listApiKeys'].description,
	},
	'settings.listCustomConnectorTools': {
		riskLevel:
			ProductlaneEndpointContracts['settings.listCustomConnectorTools']
				.riskLevel,
		description:
			ProductlaneEndpointContracts['settings.listCustomConnectorTools']
				.description,
	},
	'settings.listCustomConnectors': {
		riskLevel:
			ProductlaneEndpointContracts['settings.listCustomConnectors'].riskLevel,
		description:
			ProductlaneEndpointContracts['settings.listCustomConnectors'].description,
	},
	'settings.listEmailAddresses': {
		riskLevel:
			ProductlaneEndpointContracts['settings.listEmailAddresses'].riskLevel,
		description:
			ProductlaneEndpointContracts['settings.listEmailAddresses'].description,
	},
	'settings.listIntegrationConnections': {
		riskLevel:
			ProductlaneEndpointContracts['settings.listIntegrationConnections']
				.riskLevel,
		description:
			ProductlaneEndpointContracts['settings.listIntegrationConnections']
				.description,
	},
	'settings.listWebhooks': {
		riskLevel: ProductlaneEndpointContracts['settings.listWebhooks'].riskLevel,
		description:
			ProductlaneEndpointContracts['settings.listWebhooks'].description,
	},
	'settings.removeTheCustomDomain': {
		riskLevel:
			ProductlaneEndpointContracts['settings.removeTheCustomDomain'].riskLevel,
		description:
			ProductlaneEndpointContracts['settings.removeTheCustomDomain']
				.description,
	},
	'settings.revokeApiKey': {
		riskLevel: ProductlaneEndpointContracts['settings.revokeApiKey'].riskLevel,
		description:
			ProductlaneEndpointContracts['settings.revokeApiKey'].description,
	},
	'settings.rotateTheSsoSecret': {
		riskLevel:
			ProductlaneEndpointContracts['settings.rotateTheSsoSecret'].riskLevel,
		description:
			ProductlaneEndpointContracts['settings.rotateTheSsoSecret'].description,
	},
	'settings.rotateWebhookSigningSecret': {
		riskLevel:
			ProductlaneEndpointContracts['settings.rotateWebhookSigningSecret']
				.riskLevel,
		description:
			ProductlaneEndpointContracts['settings.rotateWebhookSigningSecret']
				.description,
	},
	'settings.setCustomConnectorToolPolicy': {
		riskLevel:
			ProductlaneEndpointContracts['settings.setCustomConnectorToolPolicy']
				.riskLevel,
		description:
			ProductlaneEndpointContracts['settings.setCustomConnectorToolPolicy']
				.description,
	},
	'settings.setTheCustomDomain': {
		riskLevel:
			ProductlaneEndpointContracts['settings.setTheCustomDomain'].riskLevel,
		description:
			ProductlaneEndpointContracts['settings.setTheCustomDomain'].description,
	},
	'settings.updateAiAgentSettings': {
		riskLevel:
			ProductlaneEndpointContracts['settings.updateAiAgentSettings'].riskLevel,
		description:
			ProductlaneEndpointContracts['settings.updateAiAgentSettings']
				.description,
	},
	'settings.updateCustomConnector': {
		riskLevel:
			ProductlaneEndpointContracts['settings.updateCustomConnector'].riskLevel,
		description:
			ProductlaneEndpointContracts['settings.updateCustomConnector']
				.description,
	},
	'settings.updateEmailAddressSettings': {
		riskLevel:
			ProductlaneEndpointContracts['settings.updateEmailAddressSettings']
				.riskLevel,
		description:
			ProductlaneEndpointContracts['settings.updateEmailAddressSettings']
				.description,
	},
	'settings.updateSsoSettings': {
		riskLevel:
			ProductlaneEndpointContracts['settings.updateSsoSettings'].riskLevel,
		description:
			ProductlaneEndpointContracts['settings.updateSsoSettings'].description,
	},
	'settings.updateWebhook': {
		riskLevel: ProductlaneEndpointContracts['settings.updateWebhook'].riskLevel,
		description:
			ProductlaneEndpointContracts['settings.updateWebhook'].description,
	},
	'settings.updateWidgetSettings': {
		riskLevel:
			ProductlaneEndpointContracts['settings.updateWidgetSettings'].riskLevel,
		description:
			ProductlaneEndpointContracts['settings.updateWidgetSettings'].description,
	},
	'settings.updateWorkspaceSettings': {
		riskLevel:
			ProductlaneEndpointContracts['settings.updateWorkspaceSettings']
				.riskLevel,
		description:
			ProductlaneEndpointContracts['settings.updateWorkspaceSettings']
				.description,
	},
	'snippets.createSnippet': {
		riskLevel: ProductlaneEndpointContracts['snippets.createSnippet'].riskLevel,
		description:
			ProductlaneEndpointContracts['snippets.createSnippet'].description,
	},
	'snippets.deleteSnippet': {
		riskLevel: ProductlaneEndpointContracts['snippets.deleteSnippet'].riskLevel,
		description:
			ProductlaneEndpointContracts['snippets.deleteSnippet'].description,
	},
	'snippets.getSnippet': {
		riskLevel: ProductlaneEndpointContracts['snippets.getSnippet'].riskLevel,
		description:
			ProductlaneEndpointContracts['snippets.getSnippet'].description,
	},
	'snippets.listSnippetFolders': {
		riskLevel:
			ProductlaneEndpointContracts['snippets.listSnippetFolders'].riskLevel,
		description:
			ProductlaneEndpointContracts['snippets.listSnippetFolders'].description,
	},
	'snippets.listSnippets': {
		riskLevel: ProductlaneEndpointContracts['snippets.listSnippets'].riskLevel,
		description:
			ProductlaneEndpointContracts['snippets.listSnippets'].description,
	},
	'snippets.updateSnippet': {
		riskLevel: ProductlaneEndpointContracts['snippets.updateSnippet'].riskLevel,
		description:
			ProductlaneEndpointContracts['snippets.updateSnippet'].description,
	},
	'tags.createTagGroup': {
		riskLevel: ProductlaneEndpointContracts['tags.createTagGroup'].riskLevel,
		description:
			ProductlaneEndpointContracts['tags.createTagGroup'].description,
	},
	'tags.createTag': {
		riskLevel: ProductlaneEndpointContracts['tags.createTag'].riskLevel,
		description: ProductlaneEndpointContracts['tags.createTag'].description,
	},
	'tags.deleteTagGroup': {
		riskLevel: ProductlaneEndpointContracts['tags.deleteTagGroup'].riskLevel,
		description:
			ProductlaneEndpointContracts['tags.deleteTagGroup'].description,
	},
	'tags.deleteTag': {
		riskLevel: ProductlaneEndpointContracts['tags.deleteTag'].riskLevel,
		description: ProductlaneEndpointContracts['tags.deleteTag'].description,
	},
	'tags.getTagGroup': {
		riskLevel: ProductlaneEndpointContracts['tags.getTagGroup'].riskLevel,
		description: ProductlaneEndpointContracts['tags.getTagGroup'].description,
	},
	'tags.getTag': {
		riskLevel: ProductlaneEndpointContracts['tags.getTag'].riskLevel,
		description: ProductlaneEndpointContracts['tags.getTag'].description,
	},
	'tags.listTagGroups': {
		riskLevel: ProductlaneEndpointContracts['tags.listTagGroups'].riskLevel,
		description: ProductlaneEndpointContracts['tags.listTagGroups'].description,
	},
	'tags.listTags': {
		riskLevel: ProductlaneEndpointContracts['tags.listTags'].riskLevel,
		description: ProductlaneEndpointContracts['tags.listTags'].description,
	},
	'tags.updateTagGroup': {
		riskLevel: ProductlaneEndpointContracts['tags.updateTagGroup'].riskLevel,
		description:
			ProductlaneEndpointContracts['tags.updateTagGroup'].description,
	},
	'tags.updateTag': {
		riskLevel: ProductlaneEndpointContracts['tags.updateTag'].riskLevel,
		description: ProductlaneEndpointContracts['tags.updateTag'].description,
	},
	'threads.createATimelineEvent': {
		riskLevel:
			ProductlaneEndpointContracts['threads.createATimelineEvent'].riskLevel,
		description:
			ProductlaneEndpointContracts['threads.createATimelineEvent'].description,
	},
	'threads.createThread': {
		riskLevel: ProductlaneEndpointContracts['threads.createThread'].riskLevel,
		description:
			ProductlaneEndpointContracts['threads.createThread'].description,
	},
	'threads.deleteAnInternalComment': {
		riskLevel:
			ProductlaneEndpointContracts['threads.deleteAnInternalComment'].riskLevel,
		description:
			ProductlaneEndpointContracts['threads.deleteAnInternalComment']
				.description,
	},
	'threads.deleteThread': {
		riskLevel: ProductlaneEndpointContracts['threads.deleteThread'].riskLevel,
		description:
			ProductlaneEndpointContracts['threads.deleteThread'].description,
	},
	'threads.deleteThreadsInBulk': {
		riskLevel:
			ProductlaneEndpointContracts['threads.deleteThreadsInBulk'].riskLevel,
		description:
			ProductlaneEndpointContracts['threads.deleteThreadsInBulk'].description,
	},
	'threads.getThreadContext': {
		riskLevel:
			ProductlaneEndpointContracts['threads.getThreadContext'].riskLevel,
		description:
			ProductlaneEndpointContracts['threads.getThreadContext'].description,
	},
	'threads.getThread': {
		riskLevel: ProductlaneEndpointContracts['threads.getThread'].riskLevel,
		description: ProductlaneEndpointContracts['threads.getThread'].description,
	},
	'threads.linkThreadToIssuesOrProjects': {
		riskLevel:
			ProductlaneEndpointContracts['threads.linkThreadToIssuesOrProjects']
				.riskLevel,
		description:
			ProductlaneEndpointContracts['threads.linkThreadToIssuesOrProjects']
				.description,
	},
	'threads.listInternalComments': {
		riskLevel:
			ProductlaneEndpointContracts['threads.listInternalComments'].riskLevel,
		description:
			ProductlaneEndpointContracts['threads.listInternalComments'].description,
	},
	'threads.listThreadMessages': {
		riskLevel:
			ProductlaneEndpointContracts['threads.listThreadMessages'].riskLevel,
		description:
			ProductlaneEndpointContracts['threads.listThreadMessages'].description,
	},
	'threads.listThreads': {
		riskLevel: ProductlaneEndpointContracts['threads.listThreads'].riskLevel,
		description:
			ProductlaneEndpointContracts['threads.listThreads'].description,
	},
	'threads.listTimelineEvents': {
		riskLevel:
			ProductlaneEndpointContracts['threads.listTimelineEvents'].riskLevel,
		description:
			ProductlaneEndpointContracts['threads.listTimelineEvents'].description,
	},
	'threads.postAnInternalComment': {
		riskLevel:
			ProductlaneEndpointContracts['threads.postAnInternalComment'].riskLevel,
		description:
			ProductlaneEndpointContracts['threads.postAnInternalComment'].description,
	},
	'threads.sendAMessage': {
		riskLevel: ProductlaneEndpointContracts['threads.sendAMessage'].riskLevel,
		description:
			ProductlaneEndpointContracts['threads.sendAMessage'].description,
	},
	'threads.updateAnInternalComment': {
		riskLevel:
			ProductlaneEndpointContracts['threads.updateAnInternalComment'].riskLevel,
		description:
			ProductlaneEndpointContracts['threads.updateAnInternalComment']
				.description,
	},
	'threads.updateThread': {
		riskLevel: ProductlaneEndpointContracts['threads.updateThread'].riskLevel,
		description:
			ProductlaneEndpointContracts['threads.updateThread'].description,
	},
	'threads.updateThreadsInBulk': {
		riskLevel:
			ProductlaneEndpointContracts['threads.updateThreadsInBulk'].riskLevel,
		description:
			ProductlaneEndpointContracts['threads.updateThreadsInBulk'].description,
	},
} as const satisfies RequiredPluginEndpointMeta<
	typeof productlaneEndpointsNested
>;

const defaultAuthType: AuthTypes = 'api_key';
export const productlaneAuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;

export type BaseProductlanePlugin<T extends ProductlanePluginOptions> =
	CorsairPlugin<
		'productlane',
		typeof ProductlaneSchema,
		typeof productlaneEndpointsNested,
		Record<string, never>,
		T,
		typeof defaultAuthType
	>;
export type InternalProductlanePlugin =
	BaseProductlanePlugin<ProductlanePluginOptions>;
export type ExternalProductlanePlugin<T extends ProductlanePluginOptions> =
	BaseProductlanePlugin<T>;

export function productlane<const T extends ProductlanePluginOptions>(
	incomingOptions: ProductlanePluginOptions &
		T = {} as ProductlanePluginOptions & T,
): ExternalProductlanePlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	const { DEFAULT: builtInDefault, ...builtIns } = errorHandlers;
	const { DEFAULT: callerDefault, ...callers } = options.errorHandlers ?? {};
	return {
		id: 'productlane',
		authConfig: productlaneAuthConfig,
		schema: ProductlaneSchema,
		options,
		hooks: options.hooks,
		endpoints: productlaneEndpointsNested,
		webhooks: {},
		endpointMeta: productlaneEndpointMeta,
		endpointSchemas: productlaneEndpointSchemas,
		errorHandlers: {
			...callers,
			...builtIns,
			...callers,
			DEFAULT: callerDefault ?? builtInDefault,
		},
		keyBuilder: async (ctx: ProductlaneKeyBuilderContext, source) => {
			if (source !== 'endpoint') return '';
			if (options.key) return options.key;
			if (!ctx.keys) throw new AuthMissingError('productlane', 'api_key');
			const apiKey = await ctx.keys.get_api_key();
			if (!apiKey) throw new AuthMissingError('productlane', 'api_key');
			return apiKey;
		},
	} satisfies InternalProductlanePlugin;
}

export type {
	ProductlaneEndpointInputs,
	ProductlaneEndpointOutputs,
	ProductlaneOperation,
} from './endpoints/types';
