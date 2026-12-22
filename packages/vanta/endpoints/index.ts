import type { CorsairEndpoint } from 'corsair/core';
import type { z } from 'zod';
import { send } from '../client';
import type { VantaContext } from '../index';
import { routes } from './routes';
import {
	vantaEndpointInputSchemas as inputs,
	vantaEndpointOutputSchemas as outputs,
} from './types';

type Id = keyof typeof routes;
type Input<K extends Id> = z.input<(typeof inputs)[K]>;
type Output<K extends Id> = z.output<(typeof outputs)[K]>;

function operation<K extends Id>(
	id: K,
): CorsairEndpoint<VantaContext, Input<K>, Output<K>> {
	const { riskLevel } = routes[id];
	return async (ctx, args) => {
		const input = inputs[id].safeParse(args);
		if (!input.success)
			throw new Error(
				'Invalid Vanta ' +
					id +
					' input at ' +
					(input.error.issues[0]?.path.join('.') || 'request'),
			);
		// Every input schema yields an object. The transport enumerates route-specific keys after validation.
		const raw = await send(ctx.key, id, input.data as Record<string, unknown>);
		const output = outputs[id].safeParse(raw);
		if (!output.success)
			throw new Error(
				'Invalid or empty Vanta ' +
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
	businessUnits: {
		list: operation('businessUnits.list'),
		get: operation('businessUnits.get'),
	},
	contracts: {
		list: operation('contracts.list'),
		get: operation('contracts.get'),
		upload: operation('contracts.upload'),
		delete: operation('contracts.delete'),
	},
	controls: {
		list: operation('controls.list'),
		listDeactivatedControls: operation('controls.listDeactivatedControls'),
		get: operation('controls.get'),
		listDocuments: operation('controls.listDocuments'),
		listTests: operation('controls.listTests'),
		createCustomControl: operation('controls.createCustomControl'),
		addFromLibrary: operation('controls.addFromLibrary'),
		updateMetadata: operation('controls.updateMetadata'),
		delete: operation('controls.delete'),
		addDocumentToControl: operation('controls.addDocumentToControl'),
		addTestToControl: operation('controls.addTestToControl'),
		deleteDocument: operation('controls.deleteDocument'),
		setOwner: operation('controls.setOwner'),
		deleteTest: operation('controls.deleteTest'),
	},
	customAssets: { list: operation('customAssets.list') },
	customerTrust: {
		listAccounts: operation('customerTrust.listAccounts'),
		getAccount: operation('customerTrust.getAccount'),
		listQuestionnaires: operation('customerTrust.listQuestionnaires'),
		listAssignableUsers: operation('customerTrust.listAssignableUsers'),
		getQuestionnaire: operation('customerTrust.getQuestionnaire'),
		listQuestionnaireResponses: operation(
			'customerTrust.listQuestionnaireResponses',
		),
		getQuestionnaireResponse: operation(
			'customerTrust.getQuestionnaireResponse',
		),
		listTagCategories: operation('customerTrust.listTagCategories'),
		getTagsForCategory: operation('customerTrust.getTagsForCategory'),
		createAccount: operation('customerTrust.createAccount'),
		deleteAccount: operation('customerTrust.deleteAccount'),
		updateAccount: operation('customerTrust.updateAccount'),
		createDeletionRequest: operation('customerTrust.createDeletionRequest'),
		createQuestionnaireExport: operation(
			'customerTrust.createQuestionnaireExport',
		),
		getQuestionnaireExport: operation('customerTrust.getQuestionnaireExport'),
		createFileQuestionnaire: operation('customerTrust.createFileQuestionnaire'),
		createWebsiteQuestionnaire: operation(
			'customerTrust.createWebsiteQuestionnaire',
		),
		deleteQuestionnaire: operation('customerTrust.deleteQuestionnaire'),
		updateQuestionnaire: operation('customerTrust.updateQuestionnaire'),
		approveQuestionnaire: operation('customerTrust.approveQuestionnaire'),
		completeQuestionnaire: operation('customerTrust.completeQuestionnaire'),
		updateQuestionnaireResponseContent: operation(
			'customerTrust.updateQuestionnaireResponseContent',
		),
		updateQuestionnaireResponseOwner: operation(
			'customerTrust.updateQuestionnaireResponseOwner',
		),
		addTagCategoryProductContext: operation(
			'customerTrust.addTagCategoryProductContext',
		),
		removeTagCategoryProductContext: operation(
			'customerTrust.removeTagCategoryProductContext',
		),
	},
	discoveredVendors: {
		list: operation('discoveredVendors.list'),
		listAccounts: operation('discoveredVendors.listAccounts'),
		addToManaged: operation('discoveredVendors.addToManaged'),
	},
	documents: {
		list: operation('documents.list'),
		get: operation('documents.get'),
		listControls: operation('documents.listControls'),
		getDraftEvaluation: operation('documents.getDraftEvaluation'),
		listLinks: operation('documents.listLinks'),
		listFiles: operation('documents.listFiles'),
		create: operation('documents.create'),
		delete: operation('documents.delete'),
		evaluateDocument: operation('documents.evaluateDocument'),
		createLink: operation('documents.createLink'),
		deleteLink: operation('documents.deleteLink'),
		setOwner: operation('documents.setOwner'),
		submitCollection: operation('documents.submitCollection'),
		uploadFile: operation('documents.uploadFile'),
		deleteFile: operation('documents.deleteFile'),
		getUploadedFileMedia: operation('documents.getUploadedFileMedia'),
	},
	fourthParties: {
		list: operation('fourthParties.list'),
		listVendors: operation('fourthParties.listVendors'),
	},
	frameworks: {
		list: operation('frameworks.list'),
		get: operation('frameworks.get'),
		listControls: operation('frameworks.listControls'),
		createControlsExport: operation('frameworks.createControlsExport'),
		getControlsExport: operation('frameworks.getControlsExport'),
		deleteCustomFramework: operation('frameworks.deleteCustomFramework'),
		reactivateFramework: operation('frameworks.reactivateFramework'),
		snoozeFramework: operation('frameworks.snoozeFramework'),
		setVariant: operation('frameworks.setVariant'),
	},
	groups: {
		list: operation('groups.list'),
		listImportableIdpGroups: operation('groups.listImportableIdpGroups'),
		get: operation('groups.get'),
		getMembers: operation('groups.getMembers'),
		getTaskRequirementSet: operation('groups.getTaskRequirementSet'),
		create: operation('groups.create'),
		importIdpGroups: operation('groups.importIdpGroups'),
		update: operation('groups.update'),
		delete: operation('groups.delete'),
		addPeopleToGroup: operation('groups.addPeopleToGroup'),
		addPersonToGroup: operation('groups.addPersonToGroup'),
		removePersonFromGroup: operation('groups.removePersonFromGroup'),
		removePeopleFromGroup: operation('groups.removePeopleFromGroup'),
	},
	integrations: {
		list: operation('integrations.list'),
		get: operation('integrations.get'),
		listResourceKindSummaries: operation(
			'integrations.listResourceKindSummaries',
		),
		getResourceKindDetails: operation('integrations.getResourceKindDetails'),
		updateResources: operation('integrations.updateResources'),
		listResources: operation('integrations.listResources'),
		updateResource: operation('integrations.updateResource'),
		getResource: operation('integrations.getResource'),
	},
	issues: { list: operation('issues.list'), get: operation('issues.get') },
	knowledgeBase: {
		listAnswerLibraryEntries: operation(
			'knowledgeBase.listAnswerLibraryEntries',
		),
		getAnswerLibraryEntry: operation('knowledgeBase.getAnswerLibraryEntry'),
		createAnswerLibraryEntry: operation(
			'knowledgeBase.createAnswerLibraryEntry',
		),
		updateAnswerLibraryEntry: operation(
			'knowledgeBase.updateAnswerLibraryEntry',
		),
		deleteAnswerLibraryEntry: operation(
			'knowledgeBase.deleteAnswerLibraryEntry',
		),
		verifyAnswerLibraryEntry: operation(
			'knowledgeBase.verifyAnswerLibraryEntry',
		),
		listResources: operation('knowledgeBase.listResources'),
		createDocumentResource: operation('knowledgeBase.createDocumentResource'),
		updateDocumentResource: operation('knowledgeBase.updateDocumentResource'),
		replaceDocumentResourceFile: operation(
			'knowledgeBase.replaceDocumentResourceFile',
		),
		createWebpageResource: operation('knowledgeBase.createWebpageResource'),
		updateWebpageResource: operation('knowledgeBase.updateWebpageResource'),
		getResource: operation('knowledgeBase.getResource'),
		deleteResource: operation('knowledgeBase.deleteResource'),
		verifyResource: operation('knowledgeBase.verifyResource'),
	},
	monitoredComputers: {
		list: operation('monitoredComputers.list'),
		get: operation('monitoredComputers.get'),
	},
	organization: {
		get: operation('organization.get'),
		getCompanyProfile: operation('organization.getCompanyProfile'),
		updateCompanyProfile: operation('organization.updateCompanyProfile'),
	},
	people: {
		list: operation('people.list'),
		get: operation('people.get'),
		importReportingManagers: operation('people.importReportingManagers'),
		markAsNotPeople: operation('people.markAsNotPeople'),
		markAsPeople: operation('people.markAsPeople'),
		offboardPeople: operation('people.offboardPeople'),
		updatePerson: operation('people.updatePerson'),
		clearLeaveForPerson: operation('people.clearLeaveForPerson'),
		setLeaveForPerson: operation('people.setLeaveForPerson'),
	},
	personnelNotificationSettings: {
		getSettings: operation('personnelNotificationSettings.getSettings'),
		updateSettings: operation('personnelNotificationSettings.updateSettings'),
	},
	policies: {
		list: operation('policies.list'),
		get: operation('policies.get'),
	},
	programScopes: {
		list: operation('programScopes.list'),
		get: operation('programScopes.get'),
	},
	riskRegisters: {
		list: operation('riskRegisters.list'),
		get: operation('riskRegisters.get'),
	},
	riskScenarios: {
		list: operation('riskScenarios.list'),
		get: operation('riskScenarios.get'),
		listControls: operation('riskScenarios.listControls'),
		listAccountMappings: operation('riskScenarios.listAccountMappings'),
		listCustomAssetMappings: operation('riskScenarios.listCustomAssetMappings'),
		listEnterpriseRiskMappings: operation(
			'riskScenarios.listEnterpriseRiskMappings',
		),
		listIntegrationMappings: operation('riskScenarios.listIntegrationMappings'),
		listIssueMappings: operation('riskScenarios.listIssueMappings'),
		create: operation('riskScenarios.create'),
		update: operation('riskScenarios.update'),
		archive: operation('riskScenarios.archive'),
		cancelRiskScenarioApprovalRequest: operation(
			'riskScenarios.cancelRiskScenarioApprovalRequest',
		),
		createControl: operation('riskScenarios.createControl'),
		updateControl: operation('riskScenarios.updateControl'),
		deleteControl: operation('riskScenarios.deleteControl'),
		addAccountMappings: operation('riskScenarios.addAccountMappings'),
		removeAccountMappings: operation('riskScenarios.removeAccountMappings'),
		addCustomAssetMappings: operation('riskScenarios.addCustomAssetMappings'),
		removeCustomAssetMappings: operation(
			'riskScenarios.removeCustomAssetMappings',
		),
		addEnterpriseRiskMappings: operation(
			'riskScenarios.addEnterpriseRiskMappings',
		),
		removeEnterpriseRiskMappings: operation(
			'riskScenarios.removeEnterpriseRiskMappings',
		),
		addIntegrationMappings: operation('riskScenarios.addIntegrationMappings'),
		removeIntegrationMappings: operation(
			'riskScenarios.removeIntegrationMappings',
		),
		addIssueMappings: operation('riskScenarios.addIssueMappings'),
		removeIssueMappings: operation('riskScenarios.removeIssueMappings'),
		listVendorFindingMappings: operation(
			'riskScenarios.listVendorFindingMappings',
		),
		addVendorFindingMappings: operation(
			'riskScenarios.addVendorFindingMappings',
		),
		removeVendorFindingMappings: operation(
			'riskScenarios.removeVendorFindingMappings',
		),
		submitRiskForApproval: operation('riskScenarios.submitRiskForApproval'),
	},
	riskSettings: { list: operation('riskSettings.list') },
	riskTasks: {
		list: operation('riskTasks.list'),
		get: operation('riskTasks.get'),
		update: operation('riskTasks.update'),
		completeRiskTask: operation('riskTasks.completeRiskTask'),
		reopenRiskTask: operation('riskTasks.reopenRiskTask'),
	},
	slaSettings: { list: operation('slaSettings.list') },
	taskRequirementSets: {
		list: operation('taskRequirementSets.list'),
		listCustomRequirements: operation(
			'taskRequirementSets.listCustomRequirements',
		),
		get: operation('taskRequirementSets.get'),
		create: operation('taskRequirementSets.create'),
		createCustomRequirement: operation(
			'taskRequirementSets.createCustomRequirement',
		),
		updateCustomRequirement: operation(
			'taskRequirementSets.updateCustomRequirement',
		),
		updateDetails: operation('taskRequirementSets.updateDetails'),
		updateRequirements: operation('taskRequirementSets.updateRequirements'),
	},
	tests: {
		list: operation('tests.list'),
		get: operation('tests.get'),
		getEntities: operation('tests.getEntities'),
		deactivateTestEntity: operation('tests.deactivateTestEntity'),
		reactivateTestEntity: operation('tests.reactivateTestEntity'),
	},
	trustCenters: {
		get: operation('trustCenters.get'),
		listAccessRequests: operation('trustCenters.listAccessRequests'),
		getAccessRequest: operation('trustCenters.getAccessRequest'),
		listActivityEvents: operation('trustCenters.listActivityEvents'),
		listComplianceFrameworks: operation(
			'trustCenters.listComplianceFrameworks',
		),
		getControlCategories: operation('trustCenters.getControlCategories'),
		getControlCategory: operation('trustCenters.getControlCategory'),
		listControls: operation('trustCenters.listControls'),
		getControl: operation('trustCenters.getControl'),
		listDataCollected: operation('trustCenters.listDataCollected'),
		listFaqCategories: operation('trustCenters.listFaqCategories'),
		listFaqs: operation('trustCenters.listFaqs'),
		getFaq: operation('trustCenters.getFaq'),
		listHistoricalAccessRequests: operation(
			'trustCenters.listHistoricalAccessRequests',
		),
		listResourceCategories: operation('trustCenters.listResourceCategories'),
		listSubprocessors: operation('trustCenters.listSubprocessors'),
		getSubprocessor: operation('trustCenters.getSubprocessor'),
		listSubscriberGroups: operation('trustCenters.listSubscriberGroups'),
		getSubscriberGroup: operation('trustCenters.getSubscriberGroup'),
		listSubscribers: operation('trustCenters.listSubscribers'),
		getSubscriber: operation('trustCenters.getSubscriber'),
		listUpdates: operation('trustCenters.listUpdates'),
		getUpdate: operation('trustCenters.getUpdate'),
		listVideos: operation('trustCenters.listVideos'),
		listViewers: operation('trustCenters.listViewers'),
		getViewer: operation('trustCenters.getViewer'),
		update: operation('trustCenters.update'),
		approveAccessRequest: operation('trustCenters.approveAccessRequest'),
		denyAccessRequest: operation('trustCenters.denyAccessRequest'),
		listChatbotConversations: operation(
			'trustCenters.listChatbotConversations',
		),
		getChatbotConversationMessages: operation(
			'trustCenters.getChatbotConversationMessages',
		),
		createComplianceFramework: operation(
			'trustCenters.createComplianceFramework',
		),
		updateComplianceFramework: operation(
			'trustCenters.updateComplianceFramework',
		),
		deleteComplianceFramework: operation(
			'trustCenters.deleteComplianceFramework',
		),
		uploadComplianceFrameworkBadge: operation(
			'trustCenters.uploadComplianceFrameworkBadge',
		),
		addControlCategory: operation('trustCenters.addControlCategory'),
		upsertControlCategoriesOrder: operation(
			'trustCenters.upsertControlCategoriesOrder',
		),
		updateControlCategory: operation('trustCenters.updateControlCategory'),
		deleteControlCategory: operation('trustCenters.deleteControlCategory'),
		updateControlsInCategory: operation(
			'trustCenters.updateControlsInCategory',
		),
		upsertControlsInCategoryOrder: operation(
			'trustCenters.upsertControlsInCategoryOrder',
		),
		addControlTo: operation('trustCenters.addControlTo'),
		bulkAddTagsToControls: operation('trustCenters.bulkAddTagsToControls'),
		bulkRemoveTagsFromControls: operation(
			'trustCenters.bulkRemoveTagsFromControls',
		),
		deleteControl: operation('trustCenters.deleteControl'),
		upsertDataCollected: operation('trustCenters.upsertDataCollected'),
		addFaqCategory: operation('trustCenters.addFaqCategory'),
		updateFaqCategory: operation('trustCenters.updateFaqCategory'),
		deleteFaqCategory: operation('trustCenters.deleteFaqCategory'),
		createFaq: operation('trustCenters.createFaq'),
		updateFaq: operation('trustCenters.updateFaq'),
		deleteFaq: operation('trustCenters.deleteFaq'),
		uploadFavicon: operation('trustCenters.uploadFavicon'),
		addResourceCategory: operation('trustCenters.addResourceCategory'),
		upsertResourceCategoriesOrder: operation(
			'trustCenters.upsertResourceCategoriesOrder',
		),
		updateResourceCategory: operation('trustCenters.updateResourceCategory'),
		deleteResourceCategory: operation('trustCenters.deleteResourceCategory'),
		listResources: operation('trustCenters.listResources'),
		createResource: operation('trustCenters.createResource'),
		getResource: operation('trustCenters.getResource'),
		updateResource: operation('trustCenters.updateResource'),
		deleteResource: operation('trustCenters.deleteResource'),
		getResourceMedia: operation('trustCenters.getResourceMedia'),
		createSubprocessor: operation('trustCenters.createSubprocessor'),
		updateSubprocessor: operation('trustCenters.updateSubprocessor'),
		deleteSubprocessor: operation('trustCenters.deleteSubprocessor'),
		createSubscriberGroup: operation('trustCenters.createSubscriberGroup'),
		updateSubscriberGroup: operation('trustCenters.updateSubscriberGroup'),
		deleteSubscriberGroup: operation('trustCenters.deleteSubscriberGroup'),
		createSubscriber: operation('trustCenters.createSubscriber'),
		deleteSubscriber: operation('trustCenters.deleteSubscriber'),
		upsertGroupsForSubscriber: operation(
			'trustCenters.upsertGroupsForSubscriber',
		),
		createUpdate: operation('trustCenters.createUpdate'),
		updateUpdate: operation('trustCenters.updateUpdate'),
		deleteUpdate: operation('trustCenters.deleteUpdate'),
		sendNotificationsToAllSubscribers: operation(
			'trustCenters.sendNotificationsToAllSubscribers',
		),
		sendUpdateNotifications: operation('trustCenters.sendUpdateNotifications'),
		upsertVideos: operation('trustCenters.upsertVideos'),
		addViewer: operation('trustCenters.addViewer'),
		removeViewer: operation('trustCenters.removeViewer'),
		updateViewer: operation('trustCenters.updateViewer'),
		sendViewerInviteReminder: operation(
			'trustCenters.sendViewerInviteReminder',
		),
	},
	users: {
		list: operation('users.list'),
		get: operation('users.get'),
		deactivateUsers: operation('users.deactivateUsers'),
	},
	vendorAlertSettings: {
		list: operation('vendorAlertSettings.list'),
		update: operation('vendorAlertSettings.update'),
	},
	vendorAlerts: {
		list: operation('vendorAlerts.list'),
		get: operation('vendorAlerts.get'),
		update: operation('vendorAlerts.update'),
	},
	vendorAssessmentTypes: {
		list: operation('vendorAssessmentTypes.list'),
		get: operation('vendorAssessmentTypes.get'),
		getRules: operation('vendorAssessmentTypes.getRules'),
	},
	vendorCategories: {
		list: operation('vendorCategories.list'),
		get: operation('vendorCategories.get'),
		create: operation('vendorCategories.create'),
		update: operation('vendorCategories.update'),
		delete: operation('vendorCategories.delete'),
	},
	vendorCustomFields: { list: operation('vendorCustomFields.list') },
	vendorDocumentTypes: { list: operation('vendorDocumentTypes.list') },
	vendorQuestionnaires: { list: operation('vendorQuestionnaires.list') },
	vendorRiskAttributes: { list: operation('vendorRiskAttributes.list') },
	vendorSecurityIncidentAlerts: {
		list: operation('vendorSecurityIncidentAlerts.list'),
		get: operation('vendorSecurityIncidentAlerts.get'),
		update: operation('vendorSecurityIncidentAlerts.update'),
	},
	vendors: {
		list: operation('vendors.list'),
		get: operation('vendors.get'),
		listAssessments: operation('vendors.listAssessments'),
		getAssessment: operation('vendors.getAssessment'),
		listAssessmentQuestions: operation('vendors.listAssessmentQuestions'),
		listDocuments: operation('vendors.listDocuments'),
		listFourthParties: operation('vendors.listFourthParties'),
		listSecurityReviews: operation('vendors.listSecurityReviews'),
		getSecurityReview: operation('vendors.getSecurityReview'),
		getSecurityReviewDocuments: operation('vendors.getSecurityReviewDocuments'),
		create: operation('vendors.create'),
		setEngagement: operation('vendors.setEngagement'),
		removeEngagement: operation('vendors.removeEngagement'),
		delete: operation('vendors.delete'),
		update: operation('vendors.update'),
		startAssessment: operation('vendors.startAssessment'),
		uploadDocumentForAssessment: operation(
			'vendors.uploadDocumentForAssessment',
		),
		inviteToAssessment: operation('vendors.inviteToAssessment'),
		uploadDocumentToVendor: operation('vendors.uploadDocumentToVendor'),
		listExternalFindings: operation('vendors.listExternalFindings'),
		getExternalFinding: operation('vendors.getExternalFinding'),
		listFindings: operation('vendors.listFindings'),
		createFinding: operation('vendors.createFinding'),
		updateFinding: operation('vendors.updateFinding'),
		deleteFinding: operation('vendors.deleteFinding'),
		uploadDocumentForSecurityReview: operation(
			'vendors.uploadDocumentForSecurityReview',
		),
		deleteSecurityReviewDocument: operation(
			'vendors.deleteSecurityReviewDocument',
		),
		setStatus: operation('vendors.setStatus'),
		setAuditorVisibility: operation('vendors.setAuditorVisibility'),
	},
	eventLogs: { list: operation('eventLogs.list') },
	vulnerabilities: {
		list: operation('vulnerabilities.list'),
		deactivateVulnerabilities: operation(
			'vulnerabilities.deactivateVulnerabilities',
		),
		reactivateVulnerabilities: operation(
			'vulnerabilities.reactivateVulnerabilities',
		),
		get: operation('vulnerabilities.get'),
	},
	vulnerabilityRemediations: {
		list: operation('vulnerabilityRemediations.list'),
		acknowledgeSlaMissVulnerabilityRemediations: operation(
			'vulnerabilityRemediations.acknowledgeSlaMissVulnerabilityRemediations',
		),
	},
	vulnerableAssets: {
		list: operation('vulnerableAssets.list'),
		get: operation('vulnerableAssets.get'),
	},
};
