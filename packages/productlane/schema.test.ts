import { z } from 'zod';
import type { ProductlaneOperationDefinition } from './endpoints/types';
import {
	ProductlaneEndpointContracts,
	ProductlaneEndpointInputSchemas,
	ProductlaneEndpointOutputSchemas,
} from './endpoints/types';
import { productlane, productlaneEndpointSchemas } from './index';

// `unknown` because schemas must narrow synthetic JSON values in the same way they narrow provider responses.
function sampleValue(schema: z.ZodType): unknown {
	if (schema instanceof z.ZodOptional) return undefined;
	if (schema instanceof z.ZodNullable) return null;
	if (schema instanceof z.ZodObject) {
		// `unknown` because this object is built from runtime-selected Zod properties.
		const value: Record<string, unknown> = {};
		for (const key of schema.keyof().options) {
			const field = schema.shape[key];
			if (field.isOptional()) continue;
			const item = sampleValue(field);
			if (item !== undefined) value[key] = item;
		}
		return value;
	}
	if (schema instanceof z.ZodArray) return [];
	if (schema instanceof z.ZodUnion) {
		for (const candidate of [null, 'contact', 0, true, {}])
			if (schema.safeParse(candidate).success) return candidate;
		return null;
	}
	if (schema instanceof z.ZodEnum) return schema.options[0];
	if (schema instanceof z.ZodLiteral) return schema.value;
	if (schema instanceof z.ZodString) {
		for (const candidate of [
			'https://productlane.com',
			'agent@acme.invalid',
			'2025-01-01T00:00:00.000Z',
			'sample-id',
			'content',
		]) {
			if (schema.safeParse(candidate).success) return candidate;
		}
		return 'content';
	}
	if (schema instanceof z.ZodNumber) return 1;
	if (schema instanceof z.ZodBoolean) return true;
	if (schema instanceof z.ZodRecord) return {};
	if (schema instanceof z.ZodUnknown) return null;
	return null;
}

// `unknown` because the returned input fixture is assembled from a dynamic schema then parsed before use.
function inputFixture(operation: string, schema: z.ZodType): unknown {
	const base = sampleValue(schema);
	if (typeof base !== 'object' || base === null || Array.isArray(base))
		return base;
	// `unknown` because properties are assembled from the dynamic input schema.
	const input: Record<string, unknown> = { ...base };
	if (operation === 'threads.createThread')
		Object.assign(input, {
			text: 'Imported support request',
			contact_email: 'agent@acme.invalid',
		});
	if (operation === 'changelogs.createAChangelogTag') input.color = '#667788';
	if (operation === 'changelogs.sendAChangelogBroadcast') input.email = true;
	if (operation === 'tags.createTag' || operation === 'tags.createTagGroup')
		input.color = '#667788';
	if (operation === 'threads.linkThreadToIssuesOrProjects')
		input.issue_ids = ['issue_sample'];
	if (operation === 'files.importAFile') input.url = 'https://productlane.com';
	if (operation === 'docs.createDocsArticle') input.group_id = 'group_sample';
	return input;
}

// `unknown` in schema object constraints models untrusted API JSON before the operation contract narrows it.
function verifySchema<
	I extends z.ZodType<Record<string, unknown>>,
	O extends z.ZodType,
>(definition: ProductlaneOperationDefinition<I, O>): void {
	const operation = definition.operationId.slice('productlane.'.length);
	const input = definition.input.parse(
		inputFixture(operation, definition.input),
	);
	const output = definition.output.parse(sampleValue(definition.output));
	expect(input).toBeDefined();
	expect(output).toBeDefined();
	expect(
		definition.input.safeParse({ ...input, undocumented_field: true }).success,
	).toBe(false);
	expect(definition.output.safeParse(null).success).toBe(false);
}

describe('Productlane endpoint schemas', () => {
	it('validates agent.acceptAnAgentRecommendation', () =>
		verifySchema(
			ProductlaneEndpointContracts['agent.acceptAnAgentRecommendation'],
		));
	it('validates agent.declineAnAgentRecommendation', () =>
		verifySchema(
			ProductlaneEndpointContracts['agent.declineAnAgentRecommendation'],
		));
	it('validates agent.getAnAgentRecommendation', () =>
		verifySchema(
			ProductlaneEndpointContracts['agent.getAnAgentRecommendation'],
		));
	it('validates agent.listAgentRecommendations', () =>
		verifySchema(
			ProductlaneEndpointContracts['agent.listAgentRecommendations'],
		));
	it('validates billing.cancelTheSubscription', () =>
		verifySchema(
			ProductlaneEndpointContracts['billing.cancelTheSubscription'],
		));
	it('validates billing.getSubscription', () =>
		verifySchema(ProductlaneEndpointContracts['billing.getSubscription']));
	it('validates billing.listInvoices', () =>
		verifySchema(ProductlaneEndpointContracts['billing.listInvoices']));
	it('validates billing.resumeACancellingSubscription', () =>
		verifySchema(
			ProductlaneEndpointContracts['billing.resumeACancellingSubscription'],
		));
	it('validates changelogs.createAChangelogTag', () =>
		verifySchema(
			ProductlaneEndpointContracts['changelogs.createAChangelogTag'],
		));
	it('validates changelogs.createChangelog', () =>
		verifySchema(ProductlaneEndpointContracts['changelogs.createChangelog']));
	it('validates changelogs.deleteAChangelogTag', () =>
		verifySchema(
			ProductlaneEndpointContracts['changelogs.deleteAChangelogTag'],
		));
	it('validates changelogs.deleteChangelog', () =>
		verifySchema(ProductlaneEndpointContracts['changelogs.deleteChangelog']));
	it('validates changelogs.getChangelog', () =>
		verifySchema(ProductlaneEndpointContracts['changelogs.getChangelog']));
	it('validates changelogs.listChangelogTags', () =>
		verifySchema(ProductlaneEndpointContracts['changelogs.listChangelogTags']));
	it('validates changelogs.listChangelogs', () =>
		verifySchema(ProductlaneEndpointContracts['changelogs.listChangelogs']));
	it('validates changelogs.sendAChangelogBroadcast', () =>
		verifySchema(
			ProductlaneEndpointContracts['changelogs.sendAChangelogBroadcast'],
		));
	it('validates changelogs.translateAChangelog', () =>
		verifySchema(
			ProductlaneEndpointContracts['changelogs.translateAChangelog'],
		));
	it('validates changelogs.updateAChangelogTag', () =>
		verifySchema(
			ProductlaneEndpointContracts['changelogs.updateAChangelogTag'],
		));
	it('validates changelogs.updateChangelog', () =>
		verifySchema(ProductlaneEndpointContracts['changelogs.updateChangelog']));
	it('validates codingAgent.getCodingAgentRun', () =>
		verifySchema(
			ProductlaneEndpointContracts['codingAgent.getCodingAgentRun'],
		));
	it('validates codingAgent.listCodingAgentRuns', () =>
		verifySchema(
			ProductlaneEndpointContracts['codingAgent.listCodingAgentRuns'],
		));
	it('validates codingAgent.sendAFollowUpToACodingAgentRun', () =>
		verifySchema(
			ProductlaneEndpointContracts[
				'codingAgent.sendAFollowUpToACodingAgentRun'
			],
		));
	it('validates codingAgent.startACodingAgentRun', () =>
		verifySchema(
			ProductlaneEndpointContracts['codingAgent.startACodingAgentRun'],
		));
	it('validates codingAgent.stopACodingAgentRun', () =>
		verifySchema(
			ProductlaneEndpointContracts['codingAgent.stopACodingAgentRun'],
		));
	it('validates companies.createCompany', () =>
		verifySchema(ProductlaneEndpointContracts['companies.createCompany']));
	it('validates companies.deleteCompany', () =>
		verifySchema(ProductlaneEndpointContracts['companies.deleteCompany']));
	it('validates companies.getCompany', () =>
		verifySchema(ProductlaneEndpointContracts['companies.getCompany']));
	it('validates companies.getLinearCustomerOptions', () =>
		verifySchema(
			ProductlaneEndpointContracts['companies.getLinearCustomerOptions'],
		));
	it('validates companies.listCompanies', () =>
		verifySchema(ProductlaneEndpointContracts['companies.listCompanies']));
	it('validates companies.mergeACompanyIntoAnother', () =>
		verifySchema(
			ProductlaneEndpointContracts['companies.mergeACompanyIntoAnother'],
		));
	it('validates companies.updateCompany', () =>
		verifySchema(ProductlaneEndpointContracts['companies.updateCompany']));
	it('validates contacts.addAContactToACompany', () =>
		verifySchema(
			ProductlaneEndpointContracts['contacts.addAContactToACompany'],
		));
	it('validates contacts.blockASender', () =>
		verifySchema(ProductlaneEndpointContracts['contacts.blockASender']));
	it('validates contacts.createContact', () =>
		verifySchema(ProductlaneEndpointContracts['contacts.createContact']));
	it('validates contacts.deleteContact', () =>
		verifySchema(ProductlaneEndpointContracts['contacts.deleteContact']));
	it('validates contacts.getContact', () =>
		verifySchema(ProductlaneEndpointContracts['contacts.getContact']));
	it('validates contacts.listBlockedSenders', () =>
		verifySchema(ProductlaneEndpointContracts['contacts.listBlockedSenders']));
	it('validates contacts.listContactCompanies', () =>
		verifySchema(
			ProductlaneEndpointContracts['contacts.listContactCompanies'],
		));
	it('validates contacts.listContactIssues', () =>
		verifySchema(ProductlaneEndpointContracts['contacts.listContactIssues']));
	it('validates contacts.listContactProjects', () =>
		verifySchema(ProductlaneEndpointContracts['contacts.listContactProjects']));
	it('validates contacts.listContacts', () =>
		verifySchema(ProductlaneEndpointContracts['contacts.listContacts']));
	it('validates contacts.removeAContactFromACompany', () =>
		verifySchema(
			ProductlaneEndpointContracts['contacts.removeAContactFromACompany'],
		));
	it('validates contacts.unblockASender', () =>
		verifySchema(ProductlaneEndpointContracts['contacts.unblockASender']));
	it('validates contacts.updateContact', () =>
		verifySchema(ProductlaneEndpointContracts['contacts.updateContact']));
	it('validates docs.acceptDocsDraft', () =>
		verifySchema(ProductlaneEndpointContracts['docs.acceptDocsDraft']));
	it('validates docs.createDocsArticle', () =>
		verifySchema(ProductlaneEndpointContracts['docs.createDocsArticle']));
	it('validates docs.createDocsDraft', () =>
		verifySchema(ProductlaneEndpointContracts['docs.createDocsDraft']));
	it('validates docs.createDocsGroup', () =>
		verifySchema(ProductlaneEndpointContracts['docs.createDocsGroup']));
	it('validates docs.createDocsTab', () =>
		verifySchema(ProductlaneEndpointContracts['docs.createDocsTab']));
	it('validates docs.declineDocsDraft', () =>
		verifySchema(ProductlaneEndpointContracts['docs.declineDocsDraft']));
	it('validates docs.deleteDocsArticle', () =>
		verifySchema(ProductlaneEndpointContracts['docs.deleteDocsArticle']));
	it('validates docs.deleteDocsGroup', () =>
		verifySchema(ProductlaneEndpointContracts['docs.deleteDocsGroup']));
	it('validates docs.deleteDocsTab', () =>
		verifySchema(ProductlaneEndpointContracts['docs.deleteDocsTab']));
	it('validates docs.getDocsArticle', () =>
		verifySchema(ProductlaneEndpointContracts['docs.getDocsArticle']));
	it('validates docs.getDocsDraft', () =>
		verifySchema(ProductlaneEndpointContracts['docs.getDocsDraft']));
	it('validates docs.getDocsGroup', () =>
		verifySchema(ProductlaneEndpointContracts['docs.getDocsGroup']));
	it('validates docs.getDocsTab', () =>
		verifySchema(ProductlaneEndpointContracts['docs.getDocsTab']));
	it('validates docs.listDocsArticles', () =>
		verifySchema(ProductlaneEndpointContracts['docs.listDocsArticles']));
	it('validates docs.listDocsDrafts', () =>
		verifySchema(ProductlaneEndpointContracts['docs.listDocsDrafts']));
	it('validates docs.listDocsGroups', () =>
		verifySchema(ProductlaneEndpointContracts['docs.listDocsGroups']));
	it('validates docs.listDocsTabs', () =>
		verifySchema(ProductlaneEndpointContracts['docs.listDocsTabs']));
	it('validates docs.moveArticlesToAGroup', () =>
		verifySchema(ProductlaneEndpointContracts['docs.moveArticlesToAGroup']));
	it('validates docs.searchDocsArticles', () =>
		verifySchema(ProductlaneEndpointContracts['docs.searchDocsArticles']));
	it('validates docs.syncApiReference', () =>
		verifySchema(ProductlaneEndpointContracts['docs.syncApiReference']));
	it('validates docs.translateAHelpCenterArticle', () =>
		verifySchema(
			ProductlaneEndpointContracts['docs.translateAHelpCenterArticle'],
		));
	it('validates docs.updateDocsArticle', () =>
		verifySchema(ProductlaneEndpointContracts['docs.updateDocsArticle']));
	it('validates docs.updateDocsGroup', () =>
		verifySchema(ProductlaneEndpointContracts['docs.updateDocsGroup']));
	it('validates docs.updateDocsTab', () =>
		verifySchema(ProductlaneEndpointContracts['docs.updateDocsTab']));
	it('validates files.importAFile', () =>
		verifySchema(ProductlaneEndpointContracts['files.importAFile']));
	it('validates integrations.disconnectAnIntegration', () =>
		verifySchema(
			ProductlaneEndpointContracts['integrations.disconnectAnIntegration'],
		));
	it('validates integrations.getCursorCloudSettings', () =>
		verifySchema(
			ProductlaneEndpointContracts['integrations.getCursorCloudSettings'],
		));
	it('validates integrations.getGithubConnection', () =>
		verifySchema(
			ProductlaneEndpointContracts['integrations.getGithubConnection'],
		));
	it('validates integrations.getLinearConnection', () =>
		verifySchema(
			ProductlaneEndpointContracts['integrations.getLinearConnection'],
		));
	it('validates integrations.listLinearTeamMembers', () =>
		verifySchema(
			ProductlaneEndpointContracts['integrations.listLinearTeamMembers'],
		));
	it('validates integrations.listLinearTeams', () =>
		verifySchema(ProductlaneEndpointContracts['integrations.listLinearTeams']));
	it('validates integrations.updateCursorCloudSettings', () =>
		verifySchema(
			ProductlaneEndpointContracts['integrations.updateCursorCloudSettings'],
		));
	it('validates issues.createIssue', () =>
		verifySchema(ProductlaneEndpointContracts['issues.createIssue']));
	it('validates issues.deleteIssue', () =>
		verifySchema(ProductlaneEndpointContracts['issues.deleteIssue']));
	it('validates issues.getIssue', () =>
		verifySchema(ProductlaneEndpointContracts['issues.getIssue']));
	it('validates issues.listIssues', () =>
		verifySchema(ProductlaneEndpointContracts['issues.listIssues']));
	it('validates issues.listWorkflows', () =>
		verifySchema(ProductlaneEndpointContracts['issues.listWorkflows']));
	it('validates issues.updateIssue', () =>
		verifySchema(ProductlaneEndpointContracts['issues.updateIssue']));
	it('validates members.cancelAPendingInvite', () =>
		verifySchema(ProductlaneEndpointContracts['members.cancelAPendingInvite']));
	it('validates members.changeAMemberSRole', () =>
		verifySchema(ProductlaneEndpointContracts['members.changeAMemberSRole']));
	it('validates members.inviteAMember', () =>
		verifySchema(ProductlaneEndpointContracts['members.inviteAMember']));
	it('validates members.listMembers', () =>
		verifySchema(ProductlaneEndpointContracts['members.listMembers']));
	it('validates members.listPendingInvites', () =>
		verifySchema(ProductlaneEndpointContracts['members.listPendingInvites']));
	it('validates members.removeAMember', () =>
		verifySchema(ProductlaneEndpointContracts['members.removeAMember']));
	it('validates meta.getAuthenticatedIdentity', () =>
		verifySchema(
			ProductlaneEndpointContracts['meta.getAuthenticatedIdentity'],
		));
	it('validates portal.createAPortalInstance', () =>
		verifySchema(ProductlaneEndpointContracts['portal.createAPortalInstance']));
	it('validates portal.deleteAPortalInstance', () =>
		verifySchema(ProductlaneEndpointContracts['portal.deleteAPortalInstance']));
	it('validates portal.getAPortalInstance', () =>
		verifySchema(ProductlaneEndpointContracts['portal.getAPortalInstance']));
	it('validates portal.getTheCustomerPortalViewForAContact', () =>
		verifySchema(
			ProductlaneEndpointContracts[
				'portal.getTheCustomerPortalViewForAContact'
			],
		));
	it('validates portal.getThePublicRoadmap', () =>
		verifySchema(ProductlaneEndpointContracts['portal.getThePublicRoadmap']));
	it('validates portal.listPortalInstances', () =>
		verifySchema(ProductlaneEndpointContracts['portal.listPortalInstances']));
	it('validates portal.moveRoadmapItemsToAnotherPortal', () =>
		verifySchema(
			ProductlaneEndpointContracts['portal.moveRoadmapItemsToAnotherPortal'],
		));
	it('validates portal.updateAPortalInstance', () =>
		verifySchema(ProductlaneEndpointContracts['portal.updateAPortalInstance']));
	it('validates projects.createProject', () =>
		verifySchema(ProductlaneEndpointContracts['projects.createProject']));
	it('validates projects.deleteProject', () =>
		verifySchema(ProductlaneEndpointContracts['projects.deleteProject']));
	it('validates projects.getProject', () =>
		verifySchema(ProductlaneEndpointContracts['projects.getProject']));
	it('validates projects.listProjects', () =>
		verifySchema(ProductlaneEndpointContracts['projects.listProjects']));
	it('validates projects.listStatuses', () =>
		verifySchema(ProductlaneEndpointContracts['projects.listStatuses']));
	it('validates projects.updateProject', () =>
		verifySchema(ProductlaneEndpointContracts['projects.updateProject']));
	it('validates reporting.getAiParticipationAndResolutionRate', () =>
		verifySchema(
			ProductlaneEndpointContracts[
				'reporting.getAiParticipationAndResolutionRate'
			],
		));
	it('validates reporting.getAiSpendAndLimits', () =>
		verifySchema(
			ProductlaneEndpointContracts['reporting.getAiSpendAndLimits'],
		));
	it('validates reporting.getConversationCountsByTag', () =>
		verifySchema(
			ProductlaneEndpointContracts['reporting.getConversationCountsByTag'],
		));
	it('validates reporting.getConversationVolume', () =>
		verifySchema(
			ProductlaneEndpointContracts['reporting.getConversationVolume'],
		));
	it('validates reporting.getPerMemberConversationCounts', () =>
		verifySchema(
			ProductlaneEndpointContracts['reporting.getPerMemberConversationCounts'],
		));
	it('validates reporting.getResponseAndResolutionTimes', () =>
		verifySchema(
			ProductlaneEndpointContracts['reporting.getResponseAndResolutionTimes'],
		));
	it('validates settings.createApiKey', () =>
		verifySchema(ProductlaneEndpointContracts['settings.createApiKey']));
	it('validates settings.createCustomConnector', () =>
		verifySchema(
			ProductlaneEndpointContracts['settings.createCustomConnector'],
		));
	it('validates settings.deleteAllowedEmailDomain', () =>
		verifySchema(
			ProductlaneEndpointContracts['settings.deleteAllowedEmailDomain'],
		));
	it('validates settings.deleteCustomConnector', () =>
		verifySchema(
			ProductlaneEndpointContracts['settings.deleteCustomConnector'],
		));
	it('validates settings.deleteWebhook', () =>
		verifySchema(ProductlaneEndpointContracts['settings.deleteWebhook']));
	it('validates settings.getAiAgentSettings', () =>
		verifySchema(ProductlaneEndpointContracts['settings.getAiAgentSettings']));
	it('validates settings.getCustomConnector', () =>
		verifySchema(ProductlaneEndpointContracts['settings.getCustomConnector']));
	it('validates settings.getSsoSettings', () =>
		verifySchema(ProductlaneEndpointContracts['settings.getSsoSettings']));
	it('validates settings.getWidgetSettings', () =>
		verifySchema(ProductlaneEndpointContracts['settings.getWidgetSettings']));
	it('validates settings.getWorkspaceSettings', () =>
		verifySchema(
			ProductlaneEndpointContracts['settings.getWorkspaceSettings'],
		));
	it('validates settings.listAllowedEmailDomains', () =>
		verifySchema(
			ProductlaneEndpointContracts['settings.listAllowedEmailDomains'],
		));
	it('validates settings.listApiKeys', () =>
		verifySchema(ProductlaneEndpointContracts['settings.listApiKeys']));
	it('validates settings.listCustomConnectorTools', () =>
		verifySchema(
			ProductlaneEndpointContracts['settings.listCustomConnectorTools'],
		));
	it('validates settings.listCustomConnectors', () =>
		verifySchema(
			ProductlaneEndpointContracts['settings.listCustomConnectors'],
		));
	it('validates settings.listEmailAddresses', () =>
		verifySchema(ProductlaneEndpointContracts['settings.listEmailAddresses']));
	it('validates settings.listIntegrationConnections', () =>
		verifySchema(
			ProductlaneEndpointContracts['settings.listIntegrationConnections'],
		));
	it('validates settings.listWebhooks', () =>
		verifySchema(ProductlaneEndpointContracts['settings.listWebhooks']));
	it('validates settings.removeTheCustomDomain', () =>
		verifySchema(
			ProductlaneEndpointContracts['settings.removeTheCustomDomain'],
		));
	it('validates settings.revokeApiKey', () =>
		verifySchema(ProductlaneEndpointContracts['settings.revokeApiKey']));
	it('validates settings.rotateTheSsoSecret', () =>
		verifySchema(ProductlaneEndpointContracts['settings.rotateTheSsoSecret']));
	it('validates settings.rotateWebhookSigningSecret', () =>
		verifySchema(
			ProductlaneEndpointContracts['settings.rotateWebhookSigningSecret'],
		));
	it('validates settings.setCustomConnectorToolPolicy', () =>
		verifySchema(
			ProductlaneEndpointContracts['settings.setCustomConnectorToolPolicy'],
		));
	it('validates settings.setTheCustomDomain', () =>
		verifySchema(ProductlaneEndpointContracts['settings.setTheCustomDomain']));
	it('validates settings.updateAiAgentSettings', () =>
		verifySchema(
			ProductlaneEndpointContracts['settings.updateAiAgentSettings'],
		));
	it('validates settings.updateCustomConnector', () =>
		verifySchema(
			ProductlaneEndpointContracts['settings.updateCustomConnector'],
		));
	it('validates settings.updateEmailAddressSettings', () =>
		verifySchema(
			ProductlaneEndpointContracts['settings.updateEmailAddressSettings'],
		));
	it('validates settings.updateSsoSettings', () =>
		verifySchema(ProductlaneEndpointContracts['settings.updateSsoSettings']));
	it('validates settings.updateWebhook', () =>
		verifySchema(ProductlaneEndpointContracts['settings.updateWebhook']));
	it('validates settings.updateWidgetSettings', () =>
		verifySchema(
			ProductlaneEndpointContracts['settings.updateWidgetSettings'],
		));
	it('validates settings.updateWorkspaceSettings', () =>
		verifySchema(
			ProductlaneEndpointContracts['settings.updateWorkspaceSettings'],
		));
	it('validates snippets.createSnippet', () =>
		verifySchema(ProductlaneEndpointContracts['snippets.createSnippet']));
	it('validates snippets.deleteSnippet', () =>
		verifySchema(ProductlaneEndpointContracts['snippets.deleteSnippet']));
	it('validates snippets.getSnippet', () =>
		verifySchema(ProductlaneEndpointContracts['snippets.getSnippet']));
	it('validates snippets.listSnippetFolders', () =>
		verifySchema(ProductlaneEndpointContracts['snippets.listSnippetFolders']));
	it('validates snippets.listSnippets', () =>
		verifySchema(ProductlaneEndpointContracts['snippets.listSnippets']));
	it('validates snippets.updateSnippet', () =>
		verifySchema(ProductlaneEndpointContracts['snippets.updateSnippet']));
	it('validates tags.createTagGroup', () =>
		verifySchema(ProductlaneEndpointContracts['tags.createTagGroup']));
	it('validates tags.createTag', () =>
		verifySchema(ProductlaneEndpointContracts['tags.createTag']));
	it('validates tags.deleteTagGroup', () =>
		verifySchema(ProductlaneEndpointContracts['tags.deleteTagGroup']));
	it('validates tags.deleteTag', () =>
		verifySchema(ProductlaneEndpointContracts['tags.deleteTag']));
	it('validates tags.getTagGroup', () =>
		verifySchema(ProductlaneEndpointContracts['tags.getTagGroup']));
	it('validates tags.getTag', () =>
		verifySchema(ProductlaneEndpointContracts['tags.getTag']));
	it('validates tags.listTagGroups', () =>
		verifySchema(ProductlaneEndpointContracts['tags.listTagGroups']));
	it('validates tags.listTags', () =>
		verifySchema(ProductlaneEndpointContracts['tags.listTags']));
	it('validates tags.updateTagGroup', () =>
		verifySchema(ProductlaneEndpointContracts['tags.updateTagGroup']));
	it('validates tags.updateTag', () =>
		verifySchema(ProductlaneEndpointContracts['tags.updateTag']));
	it('validates threads.createATimelineEvent', () =>
		verifySchema(ProductlaneEndpointContracts['threads.createATimelineEvent']));
	it('validates threads.createThread', () =>
		verifySchema(ProductlaneEndpointContracts['threads.createThread']));
	it('validates threads.deleteAnInternalComment', () =>
		verifySchema(
			ProductlaneEndpointContracts['threads.deleteAnInternalComment'],
		));
	it('validates threads.deleteThread', () =>
		verifySchema(ProductlaneEndpointContracts['threads.deleteThread']));
	it('validates threads.deleteThreadsInBulk', () =>
		verifySchema(ProductlaneEndpointContracts['threads.deleteThreadsInBulk']));
	it('validates threads.getThreadContext', () =>
		verifySchema(ProductlaneEndpointContracts['threads.getThreadContext']));
	it('validates threads.getThread', () =>
		verifySchema(ProductlaneEndpointContracts['threads.getThread']));
	it('validates threads.linkThreadToIssuesOrProjects', () =>
		verifySchema(
			ProductlaneEndpointContracts['threads.linkThreadToIssuesOrProjects'],
		));
	it('validates threads.listInternalComments', () =>
		verifySchema(ProductlaneEndpointContracts['threads.listInternalComments']));
	it('validates threads.listThreadMessages', () =>
		verifySchema(ProductlaneEndpointContracts['threads.listThreadMessages']));
	it('validates threads.listThreads', () =>
		verifySchema(ProductlaneEndpointContracts['threads.listThreads']));
	it('validates threads.listTimelineEvents', () =>
		verifySchema(ProductlaneEndpointContracts['threads.listTimelineEvents']));
	it('validates threads.postAnInternalComment', () =>
		verifySchema(
			ProductlaneEndpointContracts['threads.postAnInternalComment'],
		));
	it('validates threads.sendAMessage', () =>
		verifySchema(ProductlaneEndpointContracts['threads.sendAMessage']));
	it('validates threads.updateAnInternalComment', () =>
		verifySchema(
			ProductlaneEndpointContracts['threads.updateAnInternalComment'],
		));
	it('validates threads.updateThread', () =>
		verifySchema(ProductlaneEndpointContracts['threads.updateThread']));
	it('validates threads.updateThreadsInBulk', () =>
		verifySchema(ProductlaneEndpointContracts['threads.updateThreadsInBulk']));
	it('rejects undocumented thread filters and limits above the documented maximum', () => {
		const input = ProductlaneEndpointContracts['threads.listThreads'].input;
		expect(input.safeParse({ status: 'not-a-status' }).success).toBe(false);
		expect(input.safeParse({ limit: 201 }).success).toBe(false);
		expect(input.safeParse({ limit: 200 }).success).toBe(true);
	});
	it('enforces documented mutually dependent request fields', () => {
		expect(
			ProductlaneEndpointContracts['files.importAFile'].input.safeParse({
				url: 'https://productlane.com',
				content_base64: 'YQ==',
			}).success,
		).toBe(false);
		expect(
			ProductlaneEndpointContracts['threads.createThread'].input.safeParse({
				pain_level: 'UNKNOWN',
				text: 'Support request',
			}).success,
		).toBe(false);
		expect(
			ProductlaneEndpointContracts[
				'threads.linkThreadToIssuesOrProjects'
			].input.safeParse({ thread_id: 'thread_sample' }).success,
		).toBe(false);
	});
	it('keeps the endpoint, input-schema, and output-schema registries in sync', () => {
		const keys = Object.keys(ProductlaneEndpointContracts).sort();
		expect(keys).toHaveLength(172);
		expect(Object.keys(ProductlaneEndpointInputSchemas).sort()).toEqual(keys);
		expect(Object.keys(ProductlaneEndpointOutputSchemas).sort()).toEqual(keys);
		expect(Object.keys(productlaneEndpointSchemas).sort()).toEqual(keys);
		expect(productlane().webhooks).toEqual({});
		expect(productlane().authConfig).toEqual({ api_key: {} });
	});
	it('enforces documented enum, size, URL, and dependent-field constraints', () => {
		expect(
			ProductlaneEndpointContracts['files.importAFile'].input.safeParse({
				url: 'file://local',
				content_type: 'text/plain',
			}).success,
		).toBe(false);
		expect(
			ProductlaneEndpointContracts['files.importAFile'].input.safeParse({
				content_base64: 'YQ==',
				content_type: 'application/json',
			}).success,
		).toBe(false);
		expect(
			ProductlaneEndpointContracts[
				'changelogs.createAChangelogTag'
			].input.safeParse({ name: 'Updates' }).success,
		).toBe(false);
		expect(
			ProductlaneEndpointContracts[
				'changelogs.sendAChangelogBroadcast'
			].input.safeParse({ id: 'changelog_sample' }).success,
		).toBe(false);
		expect(
			ProductlaneEndpointContracts['threads.updateThread'].input.safeParse({
				id: 'thread_sample',
				status: 'snoozed',
			}).success,
		).toBe(false);
		expect(
			ProductlaneEndpointContracts[
				'threads.deleteThreadsInBulk'
			].input.safeParse({
				ids: Array.from({ length: 101 }, (_, index) => `thread_${index}`),
			}).success,
		).toBe(false);
		expect(
			ProductlaneEndpointContracts[
				'portal.createAPortalInstance'
			].input.safeParse({ slug: 'main', name: 'Support' }).success,
		).toBe(false);
		expect(
			ProductlaneEndpointContracts['projects.createProject'].input.safeParse({
				name: 'Product',
				team_id: 'team_sample',
				description: 'x'.repeat(256),
			}).success,
		).toBe(false);
	});
});
