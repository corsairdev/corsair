import { createProductlaneEndpoint } from './create';
import { ProductlaneEndpointContracts } from './types';

export const Agent = {
	acceptAnAgentRecommendation: createProductlaneEndpoint(
		ProductlaneEndpointContracts['agent.acceptAnAgentRecommendation'],
	),
	declineAnAgentRecommendation: createProductlaneEndpoint(
		ProductlaneEndpointContracts['agent.declineAnAgentRecommendation'],
	),
	getAnAgentRecommendation: createProductlaneEndpoint(
		ProductlaneEndpointContracts['agent.getAnAgentRecommendation'],
	),
	listAgentRecommendations: createProductlaneEndpoint(
		ProductlaneEndpointContracts['agent.listAgentRecommendations'],
	),
} as const;

export const Billing = {
	cancelTheSubscription: createProductlaneEndpoint(
		ProductlaneEndpointContracts['billing.cancelTheSubscription'],
	),
	getSubscription: createProductlaneEndpoint(
		ProductlaneEndpointContracts['billing.getSubscription'],
	),
	listInvoices: createProductlaneEndpoint(
		ProductlaneEndpointContracts['billing.listInvoices'],
	),
	resumeACancellingSubscription: createProductlaneEndpoint(
		ProductlaneEndpointContracts['billing.resumeACancellingSubscription'],
	),
} as const;

export const Changelogs = {
	createAChangelogTag: createProductlaneEndpoint(
		ProductlaneEndpointContracts['changelogs.createAChangelogTag'],
	),
	createChangelog: createProductlaneEndpoint(
		ProductlaneEndpointContracts['changelogs.createChangelog'],
	),
	deleteAChangelogTag: createProductlaneEndpoint(
		ProductlaneEndpointContracts['changelogs.deleteAChangelogTag'],
	),
	deleteChangelog: createProductlaneEndpoint(
		ProductlaneEndpointContracts['changelogs.deleteChangelog'],
	),
	getChangelog: createProductlaneEndpoint(
		ProductlaneEndpointContracts['changelogs.getChangelog'],
	),
	listChangelogTags: createProductlaneEndpoint(
		ProductlaneEndpointContracts['changelogs.listChangelogTags'],
	),
	listChangelogs: createProductlaneEndpoint(
		ProductlaneEndpointContracts['changelogs.listChangelogs'],
	),
	sendAChangelogBroadcast: createProductlaneEndpoint(
		ProductlaneEndpointContracts['changelogs.sendAChangelogBroadcast'],
	),
	translateAChangelog: createProductlaneEndpoint(
		ProductlaneEndpointContracts['changelogs.translateAChangelog'],
	),
	updateAChangelogTag: createProductlaneEndpoint(
		ProductlaneEndpointContracts['changelogs.updateAChangelogTag'],
	),
	updateChangelog: createProductlaneEndpoint(
		ProductlaneEndpointContracts['changelogs.updateChangelog'],
	),
} as const;

export const CodingAgent = {
	getCodingAgentRun: createProductlaneEndpoint(
		ProductlaneEndpointContracts['codingAgent.getCodingAgentRun'],
	),
	listCodingAgentRuns: createProductlaneEndpoint(
		ProductlaneEndpointContracts['codingAgent.listCodingAgentRuns'],
	),
	sendAFollowUpToACodingAgentRun: createProductlaneEndpoint(
		ProductlaneEndpointContracts['codingAgent.sendAFollowUpToACodingAgentRun'],
	),
	startACodingAgentRun: createProductlaneEndpoint(
		ProductlaneEndpointContracts['codingAgent.startACodingAgentRun'],
	),
	stopACodingAgentRun: createProductlaneEndpoint(
		ProductlaneEndpointContracts['codingAgent.stopACodingAgentRun'],
	),
} as const;

export const Companies = {
	createCompany: createProductlaneEndpoint(
		ProductlaneEndpointContracts['companies.createCompany'],
	),
	deleteCompany: createProductlaneEndpoint(
		ProductlaneEndpointContracts['companies.deleteCompany'],
	),
	getCompany: createProductlaneEndpoint(
		ProductlaneEndpointContracts['companies.getCompany'],
	),
	getLinearCustomerOptions: createProductlaneEndpoint(
		ProductlaneEndpointContracts['companies.getLinearCustomerOptions'],
	),
	listCompanies: createProductlaneEndpoint(
		ProductlaneEndpointContracts['companies.listCompanies'],
	),
	mergeACompanyIntoAnother: createProductlaneEndpoint(
		ProductlaneEndpointContracts['companies.mergeACompanyIntoAnother'],
	),
	updateCompany: createProductlaneEndpoint(
		ProductlaneEndpointContracts['companies.updateCompany'],
	),
} as const;

export const Contacts = {
	addAContactToACompany: createProductlaneEndpoint(
		ProductlaneEndpointContracts['contacts.addAContactToACompany'],
	),
	blockASender: createProductlaneEndpoint(
		ProductlaneEndpointContracts['contacts.blockASender'],
	),
	createContact: createProductlaneEndpoint(
		ProductlaneEndpointContracts['contacts.createContact'],
	),
	deleteContact: createProductlaneEndpoint(
		ProductlaneEndpointContracts['contacts.deleteContact'],
	),
	getContact: createProductlaneEndpoint(
		ProductlaneEndpointContracts['contacts.getContact'],
	),
	listBlockedSenders: createProductlaneEndpoint(
		ProductlaneEndpointContracts['contacts.listBlockedSenders'],
	),
	listContactCompanies: createProductlaneEndpoint(
		ProductlaneEndpointContracts['contacts.listContactCompanies'],
	),
	listContactIssues: createProductlaneEndpoint(
		ProductlaneEndpointContracts['contacts.listContactIssues'],
	),
	listContactProjects: createProductlaneEndpoint(
		ProductlaneEndpointContracts['contacts.listContactProjects'],
	),
	listContacts: createProductlaneEndpoint(
		ProductlaneEndpointContracts['contacts.listContacts'],
	),
	removeAContactFromACompany: createProductlaneEndpoint(
		ProductlaneEndpointContracts['contacts.removeAContactFromACompany'],
	),
	unblockASender: createProductlaneEndpoint(
		ProductlaneEndpointContracts['contacts.unblockASender'],
	),
	updateContact: createProductlaneEndpoint(
		ProductlaneEndpointContracts['contacts.updateContact'],
	),
} as const;

export const Docs = {
	acceptDocsDraft: createProductlaneEndpoint(
		ProductlaneEndpointContracts['docs.acceptDocsDraft'],
	),
	createDocsArticle: createProductlaneEndpoint(
		ProductlaneEndpointContracts['docs.createDocsArticle'],
	),
	createDocsDraft: createProductlaneEndpoint(
		ProductlaneEndpointContracts['docs.createDocsDraft'],
	),
	createDocsGroup: createProductlaneEndpoint(
		ProductlaneEndpointContracts['docs.createDocsGroup'],
	),
	createDocsTab: createProductlaneEndpoint(
		ProductlaneEndpointContracts['docs.createDocsTab'],
	),
	declineDocsDraft: createProductlaneEndpoint(
		ProductlaneEndpointContracts['docs.declineDocsDraft'],
	),
	deleteDocsArticle: createProductlaneEndpoint(
		ProductlaneEndpointContracts['docs.deleteDocsArticle'],
	),
	deleteDocsGroup: createProductlaneEndpoint(
		ProductlaneEndpointContracts['docs.deleteDocsGroup'],
	),
	deleteDocsTab: createProductlaneEndpoint(
		ProductlaneEndpointContracts['docs.deleteDocsTab'],
	),
	getDocsArticle: createProductlaneEndpoint(
		ProductlaneEndpointContracts['docs.getDocsArticle'],
	),
	getDocsDraft: createProductlaneEndpoint(
		ProductlaneEndpointContracts['docs.getDocsDraft'],
	),
	getDocsGroup: createProductlaneEndpoint(
		ProductlaneEndpointContracts['docs.getDocsGroup'],
	),
	getDocsTab: createProductlaneEndpoint(
		ProductlaneEndpointContracts['docs.getDocsTab'],
	),
	listDocsArticles: createProductlaneEndpoint(
		ProductlaneEndpointContracts['docs.listDocsArticles'],
	),
	listDocsDrafts: createProductlaneEndpoint(
		ProductlaneEndpointContracts['docs.listDocsDrafts'],
	),
	listDocsGroups: createProductlaneEndpoint(
		ProductlaneEndpointContracts['docs.listDocsGroups'],
	),
	listDocsTabs: createProductlaneEndpoint(
		ProductlaneEndpointContracts['docs.listDocsTabs'],
	),
	moveArticlesToAGroup: createProductlaneEndpoint(
		ProductlaneEndpointContracts['docs.moveArticlesToAGroup'],
	),
	searchDocsArticles: createProductlaneEndpoint(
		ProductlaneEndpointContracts['docs.searchDocsArticles'],
	),
	syncApiReference: createProductlaneEndpoint(
		ProductlaneEndpointContracts['docs.syncApiReference'],
	),
	translateAHelpCenterArticle: createProductlaneEndpoint(
		ProductlaneEndpointContracts['docs.translateAHelpCenterArticle'],
	),
	updateDocsArticle: createProductlaneEndpoint(
		ProductlaneEndpointContracts['docs.updateDocsArticle'],
	),
	updateDocsGroup: createProductlaneEndpoint(
		ProductlaneEndpointContracts['docs.updateDocsGroup'],
	),
	updateDocsTab: createProductlaneEndpoint(
		ProductlaneEndpointContracts['docs.updateDocsTab'],
	),
} as const;

export const Files = {
	importAFile: createProductlaneEndpoint(
		ProductlaneEndpointContracts['files.importAFile'],
	),
} as const;

export const Integrations = {
	disconnectAnIntegration: createProductlaneEndpoint(
		ProductlaneEndpointContracts['integrations.disconnectAnIntegration'],
	),
	getCursorCloudSettings: createProductlaneEndpoint(
		ProductlaneEndpointContracts['integrations.getCursorCloudSettings'],
	),
	getGithubConnection: createProductlaneEndpoint(
		ProductlaneEndpointContracts['integrations.getGithubConnection'],
	),
	getLinearConnection: createProductlaneEndpoint(
		ProductlaneEndpointContracts['integrations.getLinearConnection'],
	),
	listLinearTeamMembers: createProductlaneEndpoint(
		ProductlaneEndpointContracts['integrations.listLinearTeamMembers'],
	),
	listLinearTeams: createProductlaneEndpoint(
		ProductlaneEndpointContracts['integrations.listLinearTeams'],
	),
	updateCursorCloudSettings: createProductlaneEndpoint(
		ProductlaneEndpointContracts['integrations.updateCursorCloudSettings'],
	),
} as const;

export const Issues = {
	createIssue: createProductlaneEndpoint(
		ProductlaneEndpointContracts['issues.createIssue'],
	),
	deleteIssue: createProductlaneEndpoint(
		ProductlaneEndpointContracts['issues.deleteIssue'],
	),
	getIssue: createProductlaneEndpoint(
		ProductlaneEndpointContracts['issues.getIssue'],
	),
	listIssues: createProductlaneEndpoint(
		ProductlaneEndpointContracts['issues.listIssues'],
	),
	listWorkflows: createProductlaneEndpoint(
		ProductlaneEndpointContracts['issues.listWorkflows'],
	),
	updateIssue: createProductlaneEndpoint(
		ProductlaneEndpointContracts['issues.updateIssue'],
	),
} as const;

export const Members = {
	cancelAPendingInvite: createProductlaneEndpoint(
		ProductlaneEndpointContracts['members.cancelAPendingInvite'],
	),
	changeAMemberSRole: createProductlaneEndpoint(
		ProductlaneEndpointContracts['members.changeAMemberSRole'],
	),
	inviteAMember: createProductlaneEndpoint(
		ProductlaneEndpointContracts['members.inviteAMember'],
	),
	listMembers: createProductlaneEndpoint(
		ProductlaneEndpointContracts['members.listMembers'],
	),
	listPendingInvites: createProductlaneEndpoint(
		ProductlaneEndpointContracts['members.listPendingInvites'],
	),
	removeAMember: createProductlaneEndpoint(
		ProductlaneEndpointContracts['members.removeAMember'],
	),
} as const;

export const Meta = {
	getAuthenticatedIdentity: createProductlaneEndpoint(
		ProductlaneEndpointContracts['meta.getAuthenticatedIdentity'],
	),
} as const;

export const Portal = {
	createAPortalInstance: createProductlaneEndpoint(
		ProductlaneEndpointContracts['portal.createAPortalInstance'],
	),
	deleteAPortalInstance: createProductlaneEndpoint(
		ProductlaneEndpointContracts['portal.deleteAPortalInstance'],
	),
	getAPortalInstance: createProductlaneEndpoint(
		ProductlaneEndpointContracts['portal.getAPortalInstance'],
	),
	getTheCustomerPortalViewForAContact: createProductlaneEndpoint(
		ProductlaneEndpointContracts['portal.getTheCustomerPortalViewForAContact'],
	),
	getThePublicRoadmap: createProductlaneEndpoint(
		ProductlaneEndpointContracts['portal.getThePublicRoadmap'],
	),
	listPortalInstances: createProductlaneEndpoint(
		ProductlaneEndpointContracts['portal.listPortalInstances'],
	),
	moveRoadmapItemsToAnotherPortal: createProductlaneEndpoint(
		ProductlaneEndpointContracts['portal.moveRoadmapItemsToAnotherPortal'],
	),
	updateAPortalInstance: createProductlaneEndpoint(
		ProductlaneEndpointContracts['portal.updateAPortalInstance'],
	),
} as const;

export const Projects = {
	createProject: createProductlaneEndpoint(
		ProductlaneEndpointContracts['projects.createProject'],
	),
	deleteProject: createProductlaneEndpoint(
		ProductlaneEndpointContracts['projects.deleteProject'],
	),
	getProject: createProductlaneEndpoint(
		ProductlaneEndpointContracts['projects.getProject'],
	),
	listProjects: createProductlaneEndpoint(
		ProductlaneEndpointContracts['projects.listProjects'],
	),
	listStatuses: createProductlaneEndpoint(
		ProductlaneEndpointContracts['projects.listStatuses'],
	),
	updateProject: createProductlaneEndpoint(
		ProductlaneEndpointContracts['projects.updateProject'],
	),
} as const;

export const Reporting = {
	getAiParticipationAndResolutionRate: createProductlaneEndpoint(
		ProductlaneEndpointContracts[
			'reporting.getAiParticipationAndResolutionRate'
		],
	),
	getAiSpendAndLimits: createProductlaneEndpoint(
		ProductlaneEndpointContracts['reporting.getAiSpendAndLimits'],
	),
	getConversationCountsByTag: createProductlaneEndpoint(
		ProductlaneEndpointContracts['reporting.getConversationCountsByTag'],
	),
	getConversationVolume: createProductlaneEndpoint(
		ProductlaneEndpointContracts['reporting.getConversationVolume'],
	),
	getPerMemberConversationCounts: createProductlaneEndpoint(
		ProductlaneEndpointContracts['reporting.getPerMemberConversationCounts'],
	),
	getResponseAndResolutionTimes: createProductlaneEndpoint(
		ProductlaneEndpointContracts['reporting.getResponseAndResolutionTimes'],
	),
} as const;

export const Settings = {
	createApiKey: createProductlaneEndpoint(
		ProductlaneEndpointContracts['settings.createApiKey'],
	),
	createCustomConnector: createProductlaneEndpoint(
		ProductlaneEndpointContracts['settings.createCustomConnector'],
	),
	deleteAllowedEmailDomain: createProductlaneEndpoint(
		ProductlaneEndpointContracts['settings.deleteAllowedEmailDomain'],
	),
	deleteCustomConnector: createProductlaneEndpoint(
		ProductlaneEndpointContracts['settings.deleteCustomConnector'],
	),
	deleteWebhook: createProductlaneEndpoint(
		ProductlaneEndpointContracts['settings.deleteWebhook'],
	),
	getAiAgentSettings: createProductlaneEndpoint(
		ProductlaneEndpointContracts['settings.getAiAgentSettings'],
	),
	getCustomConnector: createProductlaneEndpoint(
		ProductlaneEndpointContracts['settings.getCustomConnector'],
	),
	getSsoSettings: createProductlaneEndpoint(
		ProductlaneEndpointContracts['settings.getSsoSettings'],
	),
	getWidgetSettings: createProductlaneEndpoint(
		ProductlaneEndpointContracts['settings.getWidgetSettings'],
	),
	getWorkspaceSettings: createProductlaneEndpoint(
		ProductlaneEndpointContracts['settings.getWorkspaceSettings'],
	),
	listAllowedEmailDomains: createProductlaneEndpoint(
		ProductlaneEndpointContracts['settings.listAllowedEmailDomains'],
	),
	listApiKeys: createProductlaneEndpoint(
		ProductlaneEndpointContracts['settings.listApiKeys'],
	),
	listCustomConnectorTools: createProductlaneEndpoint(
		ProductlaneEndpointContracts['settings.listCustomConnectorTools'],
	),
	listCustomConnectors: createProductlaneEndpoint(
		ProductlaneEndpointContracts['settings.listCustomConnectors'],
	),
	listEmailAddresses: createProductlaneEndpoint(
		ProductlaneEndpointContracts['settings.listEmailAddresses'],
	),
	listIntegrationConnections: createProductlaneEndpoint(
		ProductlaneEndpointContracts['settings.listIntegrationConnections'],
	),
	listWebhooks: createProductlaneEndpoint(
		ProductlaneEndpointContracts['settings.listWebhooks'],
	),
	removeTheCustomDomain: createProductlaneEndpoint(
		ProductlaneEndpointContracts['settings.removeTheCustomDomain'],
	),
	revokeApiKey: createProductlaneEndpoint(
		ProductlaneEndpointContracts['settings.revokeApiKey'],
	),
	rotateTheSsoSecret: createProductlaneEndpoint(
		ProductlaneEndpointContracts['settings.rotateTheSsoSecret'],
	),
	rotateWebhookSigningSecret: createProductlaneEndpoint(
		ProductlaneEndpointContracts['settings.rotateWebhookSigningSecret'],
	),
	setCustomConnectorToolPolicy: createProductlaneEndpoint(
		ProductlaneEndpointContracts['settings.setCustomConnectorToolPolicy'],
	),
	setTheCustomDomain: createProductlaneEndpoint(
		ProductlaneEndpointContracts['settings.setTheCustomDomain'],
	),
	updateAiAgentSettings: createProductlaneEndpoint(
		ProductlaneEndpointContracts['settings.updateAiAgentSettings'],
	),
	updateCustomConnector: createProductlaneEndpoint(
		ProductlaneEndpointContracts['settings.updateCustomConnector'],
	),
	updateEmailAddressSettings: createProductlaneEndpoint(
		ProductlaneEndpointContracts['settings.updateEmailAddressSettings'],
	),
	updateSsoSettings: createProductlaneEndpoint(
		ProductlaneEndpointContracts['settings.updateSsoSettings'],
	),
	updateWebhook: createProductlaneEndpoint(
		ProductlaneEndpointContracts['settings.updateWebhook'],
	),
	updateWidgetSettings: createProductlaneEndpoint(
		ProductlaneEndpointContracts['settings.updateWidgetSettings'],
	),
	updateWorkspaceSettings: createProductlaneEndpoint(
		ProductlaneEndpointContracts['settings.updateWorkspaceSettings'],
	),
} as const;

export const Snippets = {
	createSnippet: createProductlaneEndpoint(
		ProductlaneEndpointContracts['snippets.createSnippet'],
	),
	deleteSnippet: createProductlaneEndpoint(
		ProductlaneEndpointContracts['snippets.deleteSnippet'],
	),
	getSnippet: createProductlaneEndpoint(
		ProductlaneEndpointContracts['snippets.getSnippet'],
	),
	listSnippetFolders: createProductlaneEndpoint(
		ProductlaneEndpointContracts['snippets.listSnippetFolders'],
	),
	listSnippets: createProductlaneEndpoint(
		ProductlaneEndpointContracts['snippets.listSnippets'],
	),
	updateSnippet: createProductlaneEndpoint(
		ProductlaneEndpointContracts['snippets.updateSnippet'],
	),
} as const;

export const Tags = {
	createTagGroup: createProductlaneEndpoint(
		ProductlaneEndpointContracts['tags.createTagGroup'],
	),
	createTag: createProductlaneEndpoint(
		ProductlaneEndpointContracts['tags.createTag'],
	),
	deleteTagGroup: createProductlaneEndpoint(
		ProductlaneEndpointContracts['tags.deleteTagGroup'],
	),
	deleteTag: createProductlaneEndpoint(
		ProductlaneEndpointContracts['tags.deleteTag'],
	),
	getTagGroup: createProductlaneEndpoint(
		ProductlaneEndpointContracts['tags.getTagGroup'],
	),
	getTag: createProductlaneEndpoint(
		ProductlaneEndpointContracts['tags.getTag'],
	),
	listTagGroups: createProductlaneEndpoint(
		ProductlaneEndpointContracts['tags.listTagGroups'],
	),
	listTags: createProductlaneEndpoint(
		ProductlaneEndpointContracts['tags.listTags'],
	),
	updateTagGroup: createProductlaneEndpoint(
		ProductlaneEndpointContracts['tags.updateTagGroup'],
	),
	updateTag: createProductlaneEndpoint(
		ProductlaneEndpointContracts['tags.updateTag'],
	),
} as const;

export const Threads = {
	createATimelineEvent: createProductlaneEndpoint(
		ProductlaneEndpointContracts['threads.createATimelineEvent'],
	),
	createThread: createProductlaneEndpoint(
		ProductlaneEndpointContracts['threads.createThread'],
	),
	deleteAnInternalComment: createProductlaneEndpoint(
		ProductlaneEndpointContracts['threads.deleteAnInternalComment'],
	),
	deleteThread: createProductlaneEndpoint(
		ProductlaneEndpointContracts['threads.deleteThread'],
	),
	deleteThreadsInBulk: createProductlaneEndpoint(
		ProductlaneEndpointContracts['threads.deleteThreadsInBulk'],
	),
	getThreadContext: createProductlaneEndpoint(
		ProductlaneEndpointContracts['threads.getThreadContext'],
	),
	getThread: createProductlaneEndpoint(
		ProductlaneEndpointContracts['threads.getThread'],
	),
	linkThreadToIssuesOrProjects: createProductlaneEndpoint(
		ProductlaneEndpointContracts['threads.linkThreadToIssuesOrProjects'],
	),
	listInternalComments: createProductlaneEndpoint(
		ProductlaneEndpointContracts['threads.listInternalComments'],
	),
	listThreadMessages: createProductlaneEndpoint(
		ProductlaneEndpointContracts['threads.listThreadMessages'],
	),
	listThreads: createProductlaneEndpoint(
		ProductlaneEndpointContracts['threads.listThreads'],
	),
	listTimelineEvents: createProductlaneEndpoint(
		ProductlaneEndpointContracts['threads.listTimelineEvents'],
	),
	postAnInternalComment: createProductlaneEndpoint(
		ProductlaneEndpointContracts['threads.postAnInternalComment'],
	),
	sendAMessage: createProductlaneEndpoint(
		ProductlaneEndpointContracts['threads.sendAMessage'],
	),
	updateAnInternalComment: createProductlaneEndpoint(
		ProductlaneEndpointContracts['threads.updateAnInternalComment'],
	),
	updateThread: createProductlaneEndpoint(
		ProductlaneEndpointContracts['threads.updateThread'],
	),
	updateThreadsInBulk: createProductlaneEndpoint(
		ProductlaneEndpointContracts['threads.updateThreadsInBulk'],
	),
} as const;

export const ProductlaneEndpointOperations = {
	'agent.acceptAnAgentRecommendation': Agent.acceptAnAgentRecommendation,
	'agent.declineAnAgentRecommendation': Agent.declineAnAgentRecommendation,
	'agent.getAnAgentRecommendation': Agent.getAnAgentRecommendation,
	'agent.listAgentRecommendations': Agent.listAgentRecommendations,
	'billing.cancelTheSubscription': Billing.cancelTheSubscription,
	'billing.getSubscription': Billing.getSubscription,
	'billing.listInvoices': Billing.listInvoices,
	'billing.resumeACancellingSubscription':
		Billing.resumeACancellingSubscription,
	'changelogs.createAChangelogTag': Changelogs.createAChangelogTag,
	'changelogs.createChangelog': Changelogs.createChangelog,
	'changelogs.deleteAChangelogTag': Changelogs.deleteAChangelogTag,
	'changelogs.deleteChangelog': Changelogs.deleteChangelog,
	'changelogs.getChangelog': Changelogs.getChangelog,
	'changelogs.listChangelogTags': Changelogs.listChangelogTags,
	'changelogs.listChangelogs': Changelogs.listChangelogs,
	'changelogs.sendAChangelogBroadcast': Changelogs.sendAChangelogBroadcast,
	'changelogs.translateAChangelog': Changelogs.translateAChangelog,
	'changelogs.updateAChangelogTag': Changelogs.updateAChangelogTag,
	'changelogs.updateChangelog': Changelogs.updateChangelog,
	'codingAgent.getCodingAgentRun': CodingAgent.getCodingAgentRun,
	'codingAgent.listCodingAgentRuns': CodingAgent.listCodingAgentRuns,
	'codingAgent.sendAFollowUpToACodingAgentRun':
		CodingAgent.sendAFollowUpToACodingAgentRun,
	'codingAgent.startACodingAgentRun': CodingAgent.startACodingAgentRun,
	'codingAgent.stopACodingAgentRun': CodingAgent.stopACodingAgentRun,
	'companies.createCompany': Companies.createCompany,
	'companies.deleteCompany': Companies.deleteCompany,
	'companies.getCompany': Companies.getCompany,
	'companies.getLinearCustomerOptions': Companies.getLinearCustomerOptions,
	'companies.listCompanies': Companies.listCompanies,
	'companies.mergeACompanyIntoAnother': Companies.mergeACompanyIntoAnother,
	'companies.updateCompany': Companies.updateCompany,
	'contacts.addAContactToACompany': Contacts.addAContactToACompany,
	'contacts.blockASender': Contacts.blockASender,
	'contacts.createContact': Contacts.createContact,
	'contacts.deleteContact': Contacts.deleteContact,
	'contacts.getContact': Contacts.getContact,
	'contacts.listBlockedSenders': Contacts.listBlockedSenders,
	'contacts.listContactCompanies': Contacts.listContactCompanies,
	'contacts.listContactIssues': Contacts.listContactIssues,
	'contacts.listContactProjects': Contacts.listContactProjects,
	'contacts.listContacts': Contacts.listContacts,
	'contacts.removeAContactFromACompany': Contacts.removeAContactFromACompany,
	'contacts.unblockASender': Contacts.unblockASender,
	'contacts.updateContact': Contacts.updateContact,
	'docs.acceptDocsDraft': Docs.acceptDocsDraft,
	'docs.createDocsArticle': Docs.createDocsArticle,
	'docs.createDocsDraft': Docs.createDocsDraft,
	'docs.createDocsGroup': Docs.createDocsGroup,
	'docs.createDocsTab': Docs.createDocsTab,
	'docs.declineDocsDraft': Docs.declineDocsDraft,
	'docs.deleteDocsArticle': Docs.deleteDocsArticle,
	'docs.deleteDocsGroup': Docs.deleteDocsGroup,
	'docs.deleteDocsTab': Docs.deleteDocsTab,
	'docs.getDocsArticle': Docs.getDocsArticle,
	'docs.getDocsDraft': Docs.getDocsDraft,
	'docs.getDocsGroup': Docs.getDocsGroup,
	'docs.getDocsTab': Docs.getDocsTab,
	'docs.listDocsArticles': Docs.listDocsArticles,
	'docs.listDocsDrafts': Docs.listDocsDrafts,
	'docs.listDocsGroups': Docs.listDocsGroups,
	'docs.listDocsTabs': Docs.listDocsTabs,
	'docs.moveArticlesToAGroup': Docs.moveArticlesToAGroup,
	'docs.searchDocsArticles': Docs.searchDocsArticles,
	'docs.syncApiReference': Docs.syncApiReference,
	'docs.translateAHelpCenterArticle': Docs.translateAHelpCenterArticle,
	'docs.updateDocsArticle': Docs.updateDocsArticle,
	'docs.updateDocsGroup': Docs.updateDocsGroup,
	'docs.updateDocsTab': Docs.updateDocsTab,
	'files.importAFile': Files.importAFile,
	'integrations.disconnectAnIntegration': Integrations.disconnectAnIntegration,
	'integrations.getCursorCloudSettings': Integrations.getCursorCloudSettings,
	'integrations.getGithubConnection': Integrations.getGithubConnection,
	'integrations.getLinearConnection': Integrations.getLinearConnection,
	'integrations.listLinearTeamMembers': Integrations.listLinearTeamMembers,
	'integrations.listLinearTeams': Integrations.listLinearTeams,
	'integrations.updateCursorCloudSettings':
		Integrations.updateCursorCloudSettings,
	'issues.createIssue': Issues.createIssue,
	'issues.deleteIssue': Issues.deleteIssue,
	'issues.getIssue': Issues.getIssue,
	'issues.listIssues': Issues.listIssues,
	'issues.listWorkflows': Issues.listWorkflows,
	'issues.updateIssue': Issues.updateIssue,
	'members.cancelAPendingInvite': Members.cancelAPendingInvite,
	'members.changeAMemberSRole': Members.changeAMemberSRole,
	'members.inviteAMember': Members.inviteAMember,
	'members.listMembers': Members.listMembers,
	'members.listPendingInvites': Members.listPendingInvites,
	'members.removeAMember': Members.removeAMember,
	'meta.getAuthenticatedIdentity': Meta.getAuthenticatedIdentity,
	'portal.createAPortalInstance': Portal.createAPortalInstance,
	'portal.deleteAPortalInstance': Portal.deleteAPortalInstance,
	'portal.getAPortalInstance': Portal.getAPortalInstance,
	'portal.getTheCustomerPortalViewForAContact':
		Portal.getTheCustomerPortalViewForAContact,
	'portal.getThePublicRoadmap': Portal.getThePublicRoadmap,
	'portal.listPortalInstances': Portal.listPortalInstances,
	'portal.moveRoadmapItemsToAnotherPortal':
		Portal.moveRoadmapItemsToAnotherPortal,
	'portal.updateAPortalInstance': Portal.updateAPortalInstance,
	'projects.createProject': Projects.createProject,
	'projects.deleteProject': Projects.deleteProject,
	'projects.getProject': Projects.getProject,
	'projects.listProjects': Projects.listProjects,
	'projects.listStatuses': Projects.listStatuses,
	'projects.updateProject': Projects.updateProject,
	'reporting.getAiParticipationAndResolutionRate':
		Reporting.getAiParticipationAndResolutionRate,
	'reporting.getAiSpendAndLimits': Reporting.getAiSpendAndLimits,
	'reporting.getConversationCountsByTag': Reporting.getConversationCountsByTag,
	'reporting.getConversationVolume': Reporting.getConversationVolume,
	'reporting.getPerMemberConversationCounts':
		Reporting.getPerMemberConversationCounts,
	'reporting.getResponseAndResolutionTimes':
		Reporting.getResponseAndResolutionTimes,
	'settings.createApiKey': Settings.createApiKey,
	'settings.createCustomConnector': Settings.createCustomConnector,
	'settings.deleteAllowedEmailDomain': Settings.deleteAllowedEmailDomain,
	'settings.deleteCustomConnector': Settings.deleteCustomConnector,
	'settings.deleteWebhook': Settings.deleteWebhook,
	'settings.getAiAgentSettings': Settings.getAiAgentSettings,
	'settings.getCustomConnector': Settings.getCustomConnector,
	'settings.getSsoSettings': Settings.getSsoSettings,
	'settings.getWidgetSettings': Settings.getWidgetSettings,
	'settings.getWorkspaceSettings': Settings.getWorkspaceSettings,
	'settings.listAllowedEmailDomains': Settings.listAllowedEmailDomains,
	'settings.listApiKeys': Settings.listApiKeys,
	'settings.listCustomConnectorTools': Settings.listCustomConnectorTools,
	'settings.listCustomConnectors': Settings.listCustomConnectors,
	'settings.listEmailAddresses': Settings.listEmailAddresses,
	'settings.listIntegrationConnections': Settings.listIntegrationConnections,
	'settings.listWebhooks': Settings.listWebhooks,
	'settings.removeTheCustomDomain': Settings.removeTheCustomDomain,
	'settings.revokeApiKey': Settings.revokeApiKey,
	'settings.rotateTheSsoSecret': Settings.rotateTheSsoSecret,
	'settings.rotateWebhookSigningSecret': Settings.rotateWebhookSigningSecret,
	'settings.setCustomConnectorToolPolicy':
		Settings.setCustomConnectorToolPolicy,
	'settings.setTheCustomDomain': Settings.setTheCustomDomain,
	'settings.updateAiAgentSettings': Settings.updateAiAgentSettings,
	'settings.updateCustomConnector': Settings.updateCustomConnector,
	'settings.updateEmailAddressSettings': Settings.updateEmailAddressSettings,
	'settings.updateSsoSettings': Settings.updateSsoSettings,
	'settings.updateWebhook': Settings.updateWebhook,
	'settings.updateWidgetSettings': Settings.updateWidgetSettings,
	'settings.updateWorkspaceSettings': Settings.updateWorkspaceSettings,
	'snippets.createSnippet': Snippets.createSnippet,
	'snippets.deleteSnippet': Snippets.deleteSnippet,
	'snippets.getSnippet': Snippets.getSnippet,
	'snippets.listSnippetFolders': Snippets.listSnippetFolders,
	'snippets.listSnippets': Snippets.listSnippets,
	'snippets.updateSnippet': Snippets.updateSnippet,
	'tags.createTagGroup': Tags.createTagGroup,
	'tags.createTag': Tags.createTag,
	'tags.deleteTagGroup': Tags.deleteTagGroup,
	'tags.deleteTag': Tags.deleteTag,
	'tags.getTagGroup': Tags.getTagGroup,
	'tags.getTag': Tags.getTag,
	'tags.listTagGroups': Tags.listTagGroups,
	'tags.listTags': Tags.listTags,
	'tags.updateTagGroup': Tags.updateTagGroup,
	'tags.updateTag': Tags.updateTag,
	'threads.createATimelineEvent': Threads.createATimelineEvent,
	'threads.createThread': Threads.createThread,
	'threads.deleteAnInternalComment': Threads.deleteAnInternalComment,
	'threads.deleteThread': Threads.deleteThread,
	'threads.deleteThreadsInBulk': Threads.deleteThreadsInBulk,
	'threads.getThreadContext': Threads.getThreadContext,
	'threads.getThread': Threads.getThread,
	'threads.linkThreadToIssuesOrProjects': Threads.linkThreadToIssuesOrProjects,
	'threads.listInternalComments': Threads.listInternalComments,
	'threads.listThreadMessages': Threads.listThreadMessages,
	'threads.listThreads': Threads.listThreads,
	'threads.listTimelineEvents': Threads.listTimelineEvents,
	'threads.postAnInternalComment': Threads.postAnInternalComment,
	'threads.sendAMessage': Threads.sendAMessage,
	'threads.updateAnInternalComment': Threads.updateAnInternalComment,
	'threads.updateThread': Threads.updateThread,
	'threads.updateThreadsInBulk': Threads.updateThreadsInBulk,
} as const;
