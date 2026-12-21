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
	},
	controls: {
		list: operation('controls.list'),
		listDeactivatedControls: operation('controls.listDeactivatedControls'),
		get: operation('controls.get'),
		listDocumentsForControl: operation('controls.listDocumentsForControl'),
		listTestsForControl: operation('controls.listTestsForControl'),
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
	},
	discoveredVendors: {
		list: operation('discoveredVendors.list'),
		listDiscoveredVendorAccounts: operation(
			'discoveredVendors.listDiscoveredVendorAccounts',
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
	},
	fourthParties: {
		list: operation('fourthParties.list'),
		listFourthPartyVendors: operation('fourthParties.listFourthPartyVendors'),
	},
	frameworks: {
		list: operation('frameworks.list'),
		get: operation('frameworks.get'),
		listControlsForFramework: operation('frameworks.listControlsForFramework'),
	},
	groups: {
		list: operation('groups.list'),
		listImportableIdpGroups: operation('groups.listImportableIdpGroups'),
		get: operation('groups.get'),
		getGroupMembers: operation('groups.getGroupMembers'),
		getGroupTaskRequirementSet: operation('groups.getGroupTaskRequirementSet'),
	},
	integrations: {
		list: operation('integrations.list'),
		get: operation('integrations.get'),
		listResourceKindSummaries: operation(
			'integrations.listResourceKindSummaries',
		),
		getResourceKindDetails: operation('integrations.getResourceKindDetails'),
	},
	issues: { list: operation('issues.list'), get: operation('issues.get') },
	knowledgeBase: {
		listAnswerLibraryEntries: operation(
			'knowledgeBase.listAnswerLibraryEntries',
		),
		getAnswerLibraryEntry: operation('knowledgeBase.getAnswerLibraryEntry'),
	},
	monitoredComputers: {
		list: operation('monitoredComputers.list'),
		get: operation('monitoredComputers.get'),
	},
	organization: {
		get: operation('organization.get'),
		getCompanyProfile: operation('organization.getCompanyProfile'),
	},
	people: { list: operation('people.list'), get: operation('people.get') },
	personnelNotificationSettings: {
		getSettings: operation('personnelNotificationSettings.getSettings'),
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
	},
	riskSettings: { getRiskSettings: operation('riskSettings.getRiskSettings') },
	riskTasks: {
		list: operation('riskTasks.list'),
		get: operation('riskTasks.get'),
	},
	slaSettings: { list: operation('slaSettings.list') },
	taskRequirementSets: {
		list: operation('taskRequirementSets.list'),
		listCustomRequirements: operation(
			'taskRequirementSets.listCustomRequirements',
		),
		get: operation('taskRequirementSets.get'),
	},
	tests: {
		list: operation('tests.list'),
		get: operation('tests.get'),
		getTestEntities: operation('tests.getTestEntities'),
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
	},
	users: { list: operation('users.list'), get: operation('users.get') },
	vendorAlertSettings: {
		getVendorAlertSettings: operation(
			'vendorAlertSettings.getVendorAlertSettings',
		),
	},
	vendorAlerts: {
		list: operation('vendorAlerts.list'),
		get: operation('vendorAlerts.get'),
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
	},
	vendorCustomFields: { list: operation('vendorCustomFields.list') },
	vendorDocumentTypes: { list: operation('vendorDocumentTypes.list') },
	vendorQuestionnaires: { list: operation('vendorQuestionnaires.list') },
	vendorRiskAttributes: { list: operation('vendorRiskAttributes.list') },
	vendorSecurityIncidentAlerts: {
		list: operation('vendorSecurityIncidentAlerts.list'),
		get: operation('vendorSecurityIncidentAlerts.get'),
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
	},
};
