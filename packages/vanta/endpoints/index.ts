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
		if (!input.success) throw new Error('Invalid Vanta ' + id + ' input');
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
		uploadContract: operation('contracts.uploadContract'),
		deleteContract: operation('contracts.deleteContract'),
	},
	controls: {
		list: operation('controls.list'),
		listDeactivatedControls: operation('controls.listDeactivatedControls'),
		get: operation('controls.get'),
		listDocumentsForControl: operation('controls.listDocumentsForControl'),
		listTestsForControl: operation('controls.listTestsForControl'),
		createCustomControl: operation('controls.createCustomControl'),
		addControlFromLibrary: operation('controls.addControlFromLibrary'),
		updateControlMetadata: operation('controls.updateControlMetadata'),
		deleteControl: operation('controls.deleteControl'),
		addDocumentToControl: operation('controls.addDocumentToControl'),
		addTestToControl: operation('controls.addTestToControl'),
		deleteDocumentForcontrol: operation('controls.deleteDocumentForcontrol'),
		setOwnerForControl: operation('controls.setOwnerForControl'),
		deleteTestForControl: operation('controls.deleteTestForControl'),
	},
	customAssets: { list: operation('customAssets.list') },
	customerTrust: {
		listCustomerTrustAccounts: operation(
			'customerTrust.listCustomerTrustAccounts',
		),
		getCustomerTrustAccount: operation('customerTrust.getCustomerTrustAccount'),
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
		createCustomerTrustAccount: operation(
			'customerTrust.createCustomerTrustAccount',
		),
		deleteCustomerTrustAccount: operation(
			'customerTrust.deleteCustomerTrustAccount',
		),
		updateCustomerTrustAccount: operation(
			'customerTrust.updateCustomerTrustAccount',
		),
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
		listDiscoveredVendorAccounts: operation(
			'discoveredVendors.listDiscoveredVendorAccounts',
		),
		addDiscoveredVendorToManaged: operation(
			'discoveredVendors.addDiscoveredVendorToManaged',
		),
	},
	documents: {
		list: operation('documents.list'),
		get: operation('documents.get'),
		listControlsForDocument: operation('documents.listControlsForDocument'),
		getDocumentDraftEvaluation: operation(
			'documents.getDocumentDraftEvaluation',
		),
		listLinksForDocument: operation('documents.listLinksForDocument'),
		listFilesForDocument: operation('documents.listFilesForDocument'),
		createDocument: operation('documents.createDocument'),
		deleteDocument: operation('documents.deleteDocument'),
		evaluateDocument: operation('documents.evaluateDocument'),
		createLinkForDocument: operation('documents.createLinkForDocument'),
		deleteLinkForDocument: operation('documents.deleteLinkForDocument'),
		setOwnerForDocument: operation('documents.setOwnerForDocument'),
		submitDocumentCollection: operation('documents.submitDocumentCollection'),
		uploadFileForDocument: operation('documents.uploadFileForDocument'),
		deleteFileForDocument: operation('documents.deleteFileForDocument'),
		getUploadedfileMedia: operation('documents.getUploadedfileMedia'),
	},
	fourthParties: {
		list: operation('fourthParties.list'),
		listFourthPartyVendors: operation('fourthParties.listFourthPartyVendors'),
	},
	frameworks: {
		list: operation('frameworks.list'),
		get: operation('frameworks.get'),
		listControlsForFramework: operation('frameworks.listControlsForFramework'),
		createFrameworkControlsExport: operation(
			'frameworks.createFrameworkControlsExport',
		),
		getFrameworkControlsExport: operation(
			'frameworks.getFrameworkControlsExport',
		),
		deleteCustomFramework: operation('frameworks.deleteCustomFramework'),
		reactivateFramework: operation('frameworks.reactivateFramework'),
		snoozeFramework: operation('frameworks.snoozeFramework'),
		setFrameworkVariant: operation('frameworks.setFrameworkVariant'),
	},
	groups: {
		list: operation('groups.list'),
		listImportableIdpGroups: operation('groups.listImportableIdpGroups'),
		get: operation('groups.get'),
		getGroupMembers: operation('groups.getGroupMembers'),
		getGroupTaskRequirementSet: operation('groups.getGroupTaskRequirementSet'),
		createGroup: operation('groups.createGroup'),
		importIdpGroups: operation('groups.importIdpGroups'),
		updateGroup: operation('groups.updateGroup'),
		deleteGroup: operation('groups.deleteGroup'),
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
		updateAnswerLibraryEntryRoute: operation(
			'knowledgeBase.updateAnswerLibraryEntryRoute',
		),
		deleteAnswerLibraryEntryRoute: operation(
			'knowledgeBase.deleteAnswerLibraryEntryRoute',
		),
		verifyAnswerLibraryEntryRoute: operation(
			'knowledgeBase.verifyAnswerLibraryEntryRoute',
		),
		listKnowledgeBaseResources: operation(
			'knowledgeBase.listKnowledgeBaseResources',
		),
		createDocumentResource: operation('knowledgeBase.createDocumentResource'),
		updateDocumentResource: operation('knowledgeBase.updateDocumentResource'),
		replaceDocumentResourceFile: operation(
			'knowledgeBase.replaceDocumentResourceFile',
		),
		createWebpageResource: operation('knowledgeBase.createWebpageResource'),
		updateWebpageResource: operation('knowledgeBase.updateWebpageResource'),
		getKnowledgeBaseResource: operation(
			'knowledgeBase.getKnowledgeBaseResource',
		),
		deleteKnowledgeBaseResource: operation(
			'knowledgeBase.deleteKnowledgeBaseResource',
		),
		verifyKnowledgeBaseResource: operation(
			'knowledgeBase.verifyKnowledgeBaseResource',
		),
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
		listRiskScenarioControls: operation(
			'riskScenarios.listRiskScenarioControls',
		),
		listAccountMappings: operation('riskScenarios.listAccountMappings'),
		listCustomAssetMappings: operation('riskScenarios.listCustomAssetMappings'),
		listEnterpriseRiskMappings: operation(
			'riskScenarios.listEnterpriseRiskMappings',
		),
		listIntegrationMappings: operation('riskScenarios.listIntegrationMappings'),
		listIssueMappings: operation('riskScenarios.listIssueMappings'),
		createRiskScenario: operation('riskScenarios.createRiskScenario'),
		updateRiskScenario: operation('riskScenarios.updateRiskScenario'),
		archiveRiskScenario: operation('riskScenarios.archiveRiskScenario'),
		cancelRiskScenarioApprovalRequest: operation(
			'riskScenarios.cancelRiskScenarioApprovalRequest',
		),
		createRiskScenarioControl: operation(
			'riskScenarios.createRiskScenarioControl',
		),
		updateRiskScenarioControl: operation(
			'riskScenarios.updateRiskScenarioControl',
		),
		deleteRiskScenarioControl: operation(
			'riskScenarios.deleteRiskScenarioControl',
		),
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
	riskSettings: { getRiskSettings: operation('riskSettings.getRiskSettings') },
	riskTasks: {
		list: operation('riskTasks.list'),
		get: operation('riskTasks.get'),
		updateRiskTask: operation('riskTasks.updateRiskTask'),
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
		createTaskRequirementSet: operation(
			'taskRequirementSets.createTaskRequirementSet',
		),
		createCustomRequirement: operation(
			'taskRequirementSets.createCustomRequirement',
		),
		updateCustomRequirement: operation(
			'taskRequirementSets.updateCustomRequirement',
		),
		updateTaskRequirementSetDetails: operation(
			'taskRequirementSets.updateTaskRequirementSetDetails',
		),
		updateTaskRequirementSetRequirements: operation(
			'taskRequirementSets.updateTaskRequirementSetRequirements',
		),
	},
	tests: {
		list: operation('tests.list'),
		get: operation('tests.get'),
		getTestEntities: operation('tests.getTestEntities'),
		deactivateTestEntity: operation('tests.deactivateTestEntity'),
		reactivateTestEntity: operation('tests.reactivateTestEntity'),
	},
	trustCenters: {
		get: operation('trustCenters.get'),
		listTrustCenterAccessRequests: operation(
			'trustCenters.listTrustCenterAccessRequests',
		),
		getTrustCenterAccessRequest: operation(
			'trustCenters.getTrustCenterAccessRequest',
		),
		listTrustCenterActivityEvents: operation(
			'trustCenters.listTrustCenterActivityEvents',
		),
		listComplianceFrameworks: operation(
			'trustCenters.listComplianceFrameworks',
		),
		getTrustCenterControlCategories: operation(
			'trustCenters.getTrustCenterControlCategories',
		),
		getTrustCenterControlCategory: operation(
			'trustCenters.getTrustCenterControlCategory',
		),
		listTrustCenterControls: operation('trustCenters.listTrustCenterControls'),
		getTrustCenterControl: operation('trustCenters.getTrustCenterControl'),
		listTrustCenterDataCollected: operation(
			'trustCenters.listTrustCenterDataCollected',
		),
		listTrustCenterFaqCategories: operation(
			'trustCenters.listTrustCenterFaqCategories',
		),
		listTrustCenterFaqs: operation('trustCenters.listTrustCenterFaqs'),
		getTrustCenterFaq: operation('trustCenters.getTrustCenterFaq'),
		listTrustCenterHistoricalAccessRequests: operation(
			'trustCenters.listTrustCenterHistoricalAccessRequests',
		),
		listTrustCenterResourceCategories: operation(
			'trustCenters.listTrustCenterResourceCategories',
		),
		listTrustCenterSubprocessors: operation(
			'trustCenters.listTrustCenterSubprocessors',
		),
		getTrustCenterSubprocessor: operation(
			'trustCenters.getTrustCenterSubprocessor',
		),
		listTrustCenterSubscriberGroups: operation(
			'trustCenters.listTrustCenterSubscriberGroups',
		),
		getTrustCenterSubscriberGroup: operation(
			'trustCenters.getTrustCenterSubscriberGroup',
		),
		listTrustCenterSubscribers: operation(
			'trustCenters.listTrustCenterSubscribers',
		),
		getTrustCenterSubscriber: operation(
			'trustCenters.getTrustCenterSubscriber',
		),
		listTrustCenterUpdates: operation('trustCenters.listTrustCenterUpdates'),
		getTrustCenterUpdate: operation('trustCenters.getTrustCenterUpdate'),
		listTrustCenterVideos: operation('trustCenters.listTrustCenterVideos'),
		listTrustCenterViewers: operation('trustCenters.listTrustCenterViewers'),
		getTrustCenterViewer: operation('trustCenters.getTrustCenterViewer'),
		updateTrustCenter: operation('trustCenters.updateTrustCenter'),
		approveTrustCenterAccessRequest: operation(
			'trustCenters.approveTrustCenterAccessRequest',
		),
		denyTrustCenterAccessRequest: operation(
			'trustCenters.denyTrustCenterAccessRequest',
		),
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
		addTrustCenterControlCategory: operation(
			'trustCenters.addTrustCenterControlCategory',
		),
		upsertTrustCenterControlCategoriesOrder: operation(
			'trustCenters.upsertTrustCenterControlCategoriesOrder',
		),
		updateTrustCenterControlCategory: operation(
			'trustCenters.updateTrustCenterControlCategory',
		),
		deleteTrustCenterControlCategory: operation(
			'trustCenters.deleteTrustCenterControlCategory',
		),
		updateTrustCenterControlsInCategory: operation(
			'trustCenters.updateTrustCenterControlsInCategory',
		),
		upsertTrustCenterControlsInCategoryOrder: operation(
			'trustCenters.upsertTrustCenterControlsInCategoryOrder',
		),
		addControlToTrustCenter: operation('trustCenters.addControlToTrustCenter'),
		bulkAddTagsToControls: operation('trustCenters.bulkAddTagsToControls'),
		bulkRemoveTagsFromControls: operation(
			'trustCenters.bulkRemoveTagsFromControls',
		),
		deleteTrustCenterControl: operation(
			'trustCenters.deleteTrustCenterControl',
		),
		upsertTrustCenterDataCollected: operation(
			'trustCenters.upsertTrustCenterDataCollected',
		),
		addTrustCenterFaqCategory: operation(
			'trustCenters.addTrustCenterFaqCategory',
		),
		updateTrustCenterFaqCategory: operation(
			'trustCenters.updateTrustCenterFaqCategory',
		),
		deleteTrustCenterFaqCategory: operation(
			'trustCenters.deleteTrustCenterFaqCategory',
		),
		createTrustCenterFaq: operation('trustCenters.createTrustCenterFaq'),
		updateTrustCenterFaq: operation('trustCenters.updateTrustCenterFaq'),
		deleteTrustCenterFaq: operation('trustCenters.deleteTrustCenterFaq'),
		uploadTrustCenterFavicon: operation(
			'trustCenters.uploadTrustCenterFavicon',
		),
		addTrustCenterResourceCategory: operation(
			'trustCenters.addTrustCenterResourceCategory',
		),
		upsertTrustCenterResourceCategoriesOrder: operation(
			'trustCenters.upsertTrustCenterResourceCategoriesOrder',
		),
		updateTrustCenterResourceCategory: operation(
			'trustCenters.updateTrustCenterResourceCategory',
		),
		deleteTrustCenterResourceCategory: operation(
			'trustCenters.deleteTrustCenterResourceCategory',
		),
		listTrustCenterResources: operation(
			'trustCenters.listTrustCenterResources',
		),
		createTrustCenterResource: operation(
			'trustCenters.createTrustCenterResource',
		),
		getTrustCenterResource: operation('trustCenters.getTrustCenterResource'),
		updateTrustCenterResource: operation(
			'trustCenters.updateTrustCenterResource',
		),
		deleteTrustCenterResource: operation(
			'trustCenters.deleteTrustCenterResource',
		),
		getTrustCenterResourceMedia: operation(
			'trustCenters.getTrustCenterResourceMedia',
		),
		createTrustCenterSubprocessor: operation(
			'trustCenters.createTrustCenterSubprocessor',
		),
		updateTrustCenterSubprocessor: operation(
			'trustCenters.updateTrustCenterSubprocessor',
		),
		deleteTrustCenterSubprocessor: operation(
			'trustCenters.deleteTrustCenterSubprocessor',
		),
		createTrustCenterSubscriberGroup: operation(
			'trustCenters.createTrustCenterSubscriberGroup',
		),
		updateTrustCenterSubscriberGroup: operation(
			'trustCenters.updateTrustCenterSubscriberGroup',
		),
		deleteTrustCenterSubscriberGroup: operation(
			'trustCenters.deleteTrustCenterSubscriberGroup',
		),
		createTrustCenterSubscriber: operation(
			'trustCenters.createTrustCenterSubscriber',
		),
		deleteTrustCenterSubscriber: operation(
			'trustCenters.deleteTrustCenterSubscriber',
		),
		upsertGroupsForTrustCenterSubscriber: operation(
			'trustCenters.upsertGroupsForTrustCenterSubscriber',
		),
		createTrustCenterUpdate: operation('trustCenters.createTrustCenterUpdate'),
		updateTrustCenterUpdate: operation('trustCenters.updateTrustCenterUpdate'),
		deleteTrustCenterUpdate: operation('trustCenters.deleteTrustCenterUpdate'),
		sendNotificationsToAllSubscribers: operation(
			'trustCenters.sendNotificationsToAllSubscribers',
		),
		sendTrustCenterUpdateNotifications: operation(
			'trustCenters.sendTrustCenterUpdateNotifications',
		),
		upsertTrustCenterVideos: operation('trustCenters.upsertTrustCenterVideos'),
		addTrustCenterViewer: operation('trustCenters.addTrustCenterViewer'),
		removeTrustCenterViewer: operation('trustCenters.removeTrustCenterViewer'),
		updateTrustCenterViewer: operation('trustCenters.updateTrustCenterViewer'),
		sendTrustCenterViewerInviteReminder: operation(
			'trustCenters.sendTrustCenterViewerInviteReminder',
		),
	},
	users: {
		list: operation('users.list'),
		get: operation('users.get'),
		deactivateUsers: operation('users.deactivateUsers'),
	},
	vendorAlertSettings: {
		getVendorAlertSettings: operation(
			'vendorAlertSettings.getVendorAlertSettings',
		),
		updateVendorAlertSettings: operation(
			'vendorAlertSettings.updateVendorAlertSettings',
		),
	},
	vendorAlerts: {
		list: operation('vendorAlerts.list'),
		get: operation('vendorAlerts.get'),
		updateVendorAlerts: operation('vendorAlerts.updateVendorAlerts'),
	},
	vendorAssessmentTypes: {
		list: operation('vendorAssessmentTypes.list'),
		get: operation('vendorAssessmentTypes.get'),
		getVendorAssessmentTypeRules: operation(
			'vendorAssessmentTypes.getVendorAssessmentTypeRules',
		),
	},
	vendorCategories: {
		list: operation('vendorCategories.list'),
		get: operation('vendorCategories.get'),
		createVendorCategory: operation('vendorCategories.createVendorCategory'),
		updateVendorCategory: operation('vendorCategories.updateVendorCategory'),
		deleteVendorCategory: operation('vendorCategories.deleteVendorCategory'),
	},
	vendorCustomFields: { list: operation('vendorCustomFields.list') },
	vendorDocumentTypes: { list: operation('vendorDocumentTypes.list') },
	vendorQuestionnaires: { list: operation('vendorQuestionnaires.list') },
	vendorRiskAttributes: { list: operation('vendorRiskAttributes.list') },
	vendorSecurityIncidentAlerts: {
		list: operation('vendorSecurityIncidentAlerts.list'),
		get: operation('vendorSecurityIncidentAlerts.get'),
		updateVendorSecurityIncidentAlerts: operation(
			'vendorSecurityIncidentAlerts.updateVendorSecurityIncidentAlerts',
		),
	},
	vendors: {
		list: operation('vendors.list'),
		get: operation('vendors.get'),
		getAssessmentsByVendorId: operation('vendors.getAssessmentsByVendorId'),
		getAssessmentById: operation('vendors.getAssessmentById'),
		listAssessmentQuestions: operation('vendors.listAssessmentQuestions'),
		listVendorDocuments: operation('vendors.listVendorDocuments'),
		listVendorFourthParties: operation('vendors.listVendorFourthParties'),
		getSecurityReviewsByVendorId: operation(
			'vendors.getSecurityReviewsByVendorId',
		),
		getSecurityReviewsById: operation('vendors.getSecurityReviewsById'),
		getSecurityReviewDocuments: operation('vendors.getSecurityReviewDocuments'),
		createVendor: operation('vendors.createVendor'),
		setEngagement: operation('vendors.setEngagement'),
		removeEngagement: operation('vendors.removeEngagement'),
		deleteById: operation('vendors.deleteById'),
		updateVendor: operation('vendors.updateVendor'),
		startAssessmentForVendor: operation('vendors.startAssessmentForVendor'),
		uploadDocumentForAssessment: operation(
			'vendors.uploadDocumentForAssessment',
		),
		inviteToAssessment: operation('vendors.inviteToAssessment'),
		uploadDocumentToVendor: operation('vendors.uploadDocumentToVendor'),
		listVendorExternalFindings: operation('vendors.listVendorExternalFindings'),
		getVendorExternalFinding: operation('vendors.getVendorExternalFinding'),
		listVendorFindings: operation('vendors.listVendorFindings'),
		createVendorFinding: operation('vendors.createVendorFinding'),
		updateVendorFinding: operation('vendors.updateVendorFinding'),
		deleteFindingById: operation('vendors.deleteFindingById'),
		uploadDocumentForSecurityReview: operation(
			'vendors.uploadDocumentForSecurityReview',
		),
		deleteSecurityReviewDocumentById: operation(
			'vendors.deleteSecurityReviewDocumentById',
		),
		setStatusForVendor: operation('vendors.setStatusForVendor'),
	},
	eventLogs: { listEventLogs: operation('eventLogs.listEventLogs') },
	vulnerabilities: {
		listVulnerabilities: operation('vulnerabilities.listVulnerabilities'),
		deactivateVulnerabilities: operation(
			'vulnerabilities.deactivateVulnerabilities',
		),
		reactivateVulnerabilities: operation(
			'vulnerabilities.reactivateVulnerabilities',
		),
		getVulnerability: operation('vulnerabilities.getVulnerability'),
	},
	vulnerabilityRemediations: {
		listVulnerabilityRemediations: operation(
			'vulnerabilityRemediations.listVulnerabilityRemediations',
		),
		acknowledgeSlaMissVulnerabilityRemediations: operation(
			'vulnerabilityRemediations.acknowledgeSlaMissVulnerabilityRemediations',
		),
	},
	vulnerableAssets: {
		listVulnerableAssets: operation('vulnerableAssets.listVulnerableAssets'),
		getVulnerableAsset: operation('vulnerableAssets.getVulnerableAsset'),
	},
};
