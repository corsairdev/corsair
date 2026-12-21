import type { CorsairEndpoint } from 'corsair/core';
import type { z } from 'zod';
import { send } from '../client';
import type { DrataContext } from '../index';
import { routes } from './routes';
import {
	drataEndpointInputSchemas as inputs,
	drataEndpointOutputSchemas as outputs,
} from './types';

type Id = keyof typeof routes;
type Input<K extends Id> = z.input<(typeof inputs)[K]>;
type Output<K extends Id> = z.output<(typeof outputs)[K]>;

function operation<K extends Id>(
	id: K,
): CorsairEndpoint<DrataContext, Input<K>, Output<K>> {
	const { riskLevel } = routes[id];
	return async (ctx, args) => {
		const input = inputs[id].safeParse(args);
		if (!input.success) throw new Error('Invalid Drata ' + id + ' input');
		// Every input schema yields an object. The transport enumerates route-specific keys after validation.
		const raw = await send(ctx.key, id, input.data as Record<string, unknown>);
		const output = outputs[id].safeParse(raw);
		if (!output.success)
			throw new Error(
				'Invalid or empty Drata ' +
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
	accessReview: {
		listApplications: operation('accessReview.listApplications'),
		getApplication: operation('accessReview.getApplication'),
		listApplicationUsers: operation('accessReview.listApplicationUsers'),
		listPeriods: operation('accessReview.listPeriods'),
		getPeriod: operation('accessReview.getPeriod'),
		getPeriodApplication: operation('accessReview.getPeriodApplication'),
		listPeriodApplicationUsers: operation(
			'accessReview.listPeriodApplicationUsers',
		),
	},
	agentReviews: {
		getAgentReviewObservationSuggestions: operation(
			'agentReviews.getAgentReviewObservationSuggestions',
		),
		getAgentReviewFollowUpQuestionnaire: operation(
			'agentReviews.getAgentReviewFollowUpQuestionnaire',
		),
	},
	assessments: {
		list: operation('assessments.list'),
		get: operation('assessments.get'),
		getAssessmentsStats: operation('assessments.getAssessmentsStats'),
	},
	auditRequests: {
		listAuditRequestControls: operation(
			'auditRequests.listAuditRequestControls',
		),
		list: operation('auditRequests.list'),
		get: operation('auditRequests.get'),
		listAuditRequestEvidence: operation(
			'auditRequests.listAuditRequestEvidence',
		),
	},
	auditRequestDcfSuggestions: {
		listDcfSuggestions: operation(
			'auditRequestDcfSuggestions.listDcfSuggestions',
		),
		getDcfSuggestion: operation('auditRequestDcfSuggestions.getDcfSuggestion'),
	},
	auditRequestEvidenceAnalysis: {
		getEvidenceAnalysis: operation(
			'auditRequestEvidenceAnalysis.getEvidenceAnalysis',
		),
	},
	audits: {
		list: operation('audits.list'),
		get: operation('audits.get'),
		listAuditPersonnel: operation('audits.listAuditPersonnel'),
		listAuditRequestOwners: operation('audits.listAuditRequestOwners'),
	},
	assets: { list: operation('assets.list'), get: operation('assets.get') },
	companies: { getCompany: operation('companies.getCompany') },
	complianceCheckExclusions: {
		list: operation('complianceCheckExclusions.list'),
	},
	controlNotes: {
		getControlNotes: operation('controlNotes.getControlNotes'),
		get: operation('controlNotes.get'),
	},
	controlTickets: {
		getControlTickets: operation('controlTickets.getControlTickets'),
	},
	controlOwners: {
		getControlOwnersForAControl: operation(
			'controlOwners.getControlOwnersForAControl',
		),
	},
	controlWorkspaceGroups: { get: operation('controlWorkspaceGroups.get') },
	controls: {
		getControls: operation('controls.getControls'),
		getControlById: operation('controls.getControlById'),
		getMappedRequirements: operation('controls.getMappedRequirements'),
		compareControlRequirements: operation(
			'controls.compareControlRequirements',
		),
	},
	customFieldDefinitions: {
		list: operation('customFieldDefinitions.list'),
		get: operation('customFieldDefinitions.get'),
	},
	deviceDocuments: {
		getDeviceDocuments: operation('deviceDocuments.getDeviceDocuments'),
	},
	devices: {
		getDevices: operation('devices.getDevices'),
		getDevicesForPersonnel: operation('devices.getDevicesForPersonnel'),
		get: operation('devices.get'),
		getDeviceApps: operation('devices.getDeviceApps'),
	},
	events: { list: operation('events.list'), get: operation('events.get') },
	evidenceLibrary: {
		list: operation('evidenceLibrary.list'),
		get: operation('evidenceLibrary.get'),
	},
	evidence: {
		list: operation('evidence.list'),
		get: operation('evidence.get'),
	},
	frameworks: {
		getFrameworks: operation('frameworks.getFrameworks'),
		getFrameworkRequirementsLegacy: operation(
			'frameworks.getFrameworkRequirementsLegacy',
		),
		listFrameworkRequirements: operation(
			'frameworks.listFrameworkRequirements',
		),
		listFrameworkRequirementControls: operation(
			'frameworks.listFrameworkRequirementControls',
		),
	},
	groups: { list: operation('groups.list') },
	infrastructureUserIdentities: {
		list: operation('infrastructureUserIdentities.list'),
		getInfrastructureUserIdentity: operation(
			'infrastructureUserIdentities.getInfrastructureUserIdentity',
		),
		listInfrastructureUserIdentityActions: operation(
			'infrastructureUserIdentities.listInfrastructureUserIdentityActions',
		),
	},
	inherentRisk: {
		getInherentRiskClassification: operation(
			'inherentRisk.getInherentRiskClassification',
		),
		getInherentRiskRules: operation('inherentRisk.getInherentRiskRules'),
	},
	versionControlUserIdentities: {
		list: operation('versionControlUserIdentities.list'),
		getVersionControlUserIdentity: operation(
			'versionControlUserIdentities.getVersionControlUserIdentity',
		),
		listVersionControlUserIdentityActions: operation(
			'versionControlUserIdentities.listVersionControlUserIdentityActions',
		),
	},
	observations: {
		list: operation('observations.list'),
		get: operation('observations.get'),
	},
	personnel: {
		list: operation('personnel.list'),
		searchPersonnelAcrossWorkspaces: operation(
			'personnel.searchPersonnelAcrossWorkspaces',
		),
		searchPersonnel: operation('personnel.searchPersonnel'),
		getPerson: operation('personnel.getPerson'),
	},
	policies: {
		list: operation('policies.list'),
		listPolicyVersions: operation('policies.listPolicyVersions'),
		getPolicy: operation('policies.getPolicy'),
		getApprovalConfiguration: operation('policies.getApprovalConfiguration'),
		listPolicyActions: operation('policies.listPolicyActions'),
		getPolicyVersion: operation('policies.getPolicyVersion'),
	},
	policyLanguages: {
		listPolicyLanguageSettings: operation(
			'policyLanguages.listPolicyLanguageSettings',
		),
		listPolicyLanguageVersions: operation(
			'policyLanguages.listPolicyLanguageVersions',
		),
		listPolicyVersionLanguages: operation(
			'policyLanguages.listPolicyVersionLanguages',
		),
		getPolicyLanguageVersion: operation(
			'policyLanguages.getPolicyLanguageVersion',
		),
	},
	residualRisk: { get: operation('residualRisk.get') },
	riskDocuments: { list: operation('riskDocuments.list') },
	riskLibrary: {
		list: operation('riskLibrary.list'),
		getRiskLibraryItem: operation('riskLibrary.getRiskLibraryItem'),
	},
	riskNotes: {
		getRiskNotes: operation('riskNotes.getRiskNotes'),
		get: operation('riskNotes.get'),
	},
	riskTickets: { getRiskTickets: operation('riskTickets.getRiskTickets') },
	securityReviewNotes: {
		listNotes: operation('securityReviewNotes.listNotes'),
		getNote: operation('securityReviewNotes.getNote'),
	},
	riskRegister: {
		listRiskRegisters: operation('riskRegister.listRiskRegisters'),
		get: operation('riskRegister.get'),
	},
	riskManagement: {
		listRisks: operation('riskManagement.listRisks'),
		searchRisks: operation('riskManagement.searchRisks'),
		searchRisksAcrossRegisters: operation(
			'riskManagement.searchRisksAcrossRegisters',
		),
		getRisk: operation('riskManagement.getRisk'),
		getRiskInsights: operation('riskManagement.getRiskInsights'),
		getRiskPostureOverTime: operation('riskManagement.getRiskPostureOverTime'),
		getRiskStatistics: operation('riskManagement.getRiskStatistics'),
		getRiskReport: operation('riskManagement.getRiskReport'),
		listRiskCategories: operation('riskManagement.listRiskCategories'),
		getRiskSettings: operation('riskManagement.getRiskSettings'),
	},
	roles: {
		list: operation('roles.list'),
		get: operation('roles.get'),
		listUsers: operation('roles.listUsers'),
	},
	tasks: { list: operation('tasks.list'), get: operation('tasks.get') },
	upcomingTasks: { list: operation('upcomingTasks.list') },
	userDocuments: { list: operation('userDocuments.list') },
	usersPolicies: {
		getPolicyVersionsForUser: operation(
			'usersPolicies.getPolicyVersionsForUser',
		),
	},
	users: { list: operation('users.list'), get: operation('users.get') },
	monitoringTestTickets: {
		getMonitoringTestTickets: operation(
			'monitoringTestTickets.getMonitoringTestTickets',
		),
		get: operation('monitoringTestTickets.get'),
	},
	monitors: {
		list: operation('monitors.list'),
		get: operation('monitors.get'),
		listMonitorExclusions: operation('monitors.listMonitorExclusions'),
		listMonitorCodebaseExclusions: operation(
			'monitors.listMonitorCodebaseExclusions',
		),
		listMonitorTestFailures: operation('monitors.listMonitorTestFailures'),
		listMonitorTestPasses: operation('monitors.listMonitorTestPasses'),
	},
	vendorAssessmentSecurityReviews: {
		getVendorSecurityReviewWorkflow: operation(
			'vendorAssessmentSecurityReviews.getVendorSecurityReviewWorkflow',
		),
	},
	vendorCriteriaCreations: { list: operation('vendorCriteriaCreations.list') },
	vendorDocuments: {
		getVendorDocuments: operation('vendorDocuments.getVendorDocuments'),
	},
	vendorQuestionnaireTemplates: {
		list: operation('vendorQuestionnaireTemplates.list'),
		listVendorQuestionnaireTemplateQuestions: operation(
			'vendorQuestionnaireTemplates.listVendorQuestionnaireTemplateQuestions',
		),
	},
	vendorQuestionnaires: {
		list: operation('vendorQuestionnaires.list'),
		listVendorQuestionnaireQuestions: operation(
			'vendorQuestionnaires.listVendorQuestionnaireQuestions',
		),
		get: operation('vendorQuestionnaires.get'),
	},
	vendorRiskLevels: { list: operation('vendorRiskLevels.list') },
	vendorSecurityReviews: {
		list: operation('vendorSecurityReviews.list'),
		listVendorSecurityReviewsAcrossVendors: operation(
			'vendorSecurityReviews.listVendorSecurityReviewsAcrossVendors',
		),
		get: operation('vendorSecurityReviews.get'),
		getVendorSecurityReviewSummaryStatus: operation(
			'vendorSecurityReviews.getVendorSecurityReviewSummaryStatus',
		),
		listVendorSecurityReviewSecurityQuestionnaires: operation(
			'vendorSecurityReviews.listVendorSecurityReviewSecurityQuestionnaires',
		),
		listSecurityReviewActions: operation(
			'vendorSecurityReviews.listSecurityReviewActions',
		),
	},
	vendorTypes: { list: operation('vendorTypes.list') },
	vendorCriteria: {
		list: operation('vendorCriteria.list'),
		getVendorCriterion: operation('vendorCriteria.getVendorCriterion'),
	},
	vendors: {
		list: operation('vendors.list'),
		searchVendors: operation('vendors.searchVendors'),
		getVendorStats: operation('vendors.getVendorStats'),
		get: operation('vendors.get'),
	},
	discoveredVendors: { list: operation('discoveredVendors.list') },
	vendorCatalog: {
		searchVendorCatalog: operation('vendorCatalog.searchVendorCatalog'),
	},
	trustOverview: { get: operation('trustOverview.get') },
	scopedPersonnelGroups: {
		list: operation('scopedPersonnelGroups.list'),
		getScopedPersonnelCounts: operation(
			'scopedPersonnelGroups.getScopedPersonnelCounts',
		),
	},
	workspaces: { list: operation('workspaces.list') },
};
