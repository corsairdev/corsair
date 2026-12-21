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
		createApplication: operation('accessReview.createApplication'),
		updateApplication: operation('accessReview.updateApplication'),
		deleteApplication: operation('accessReview.deleteApplication'),
		loadApplicationUsers: operation('accessReview.loadApplicationUsers'),
		conductReview: operation('accessReview.conductReview'),
		updatePeriodApplication: operation('accessReview.updatePeriodApplication'),
		getPeriodEvidencePackage: operation(
			'accessReview.getPeriodEvidencePackage',
		),
		performPeriodApplicationAction: operation(
			'accessReview.performPeriodApplicationAction',
		),
		performPeriodAction: operation('accessReview.performPeriodAction'),
	},
	agentReviews: {
		getAgentReviewObservationSuggestions: operation(
			'agentReviews.getAgentReviewObservationSuggestions',
		),
		getAgentReviewFollowUpQuestionnaire: operation(
			'agentReviews.getAgentReviewFollowUpQuestionnaire',
		),
		initiateAgentReviewOnSecurityReview: operation(
			'agentReviews.initiateAgentReviewOnSecurityReview',
		),
		confirmAgentReviewCriteria: operation(
			'agentReviews.confirmAgentReviewCriteria',
		),
		startAgentReviewAssessment: operation(
			'agentReviews.startAgentReviewAssessment',
		),
		stopAgentReviewAssessment: operation(
			'agentReviews.stopAgentReviewAssessment',
		),
		generateAgentReviewFollowUpQuestionnaire: operation(
			'agentReviews.generateAgentReviewFollowUpQuestionnaire',
		),
		requestAgentReviewObservationSuggestions: operation(
			'agentReviews.requestAgentReviewObservationSuggestions',
		),
		sendAgentReviewFollowUpQuestionnaire: operation(
			'agentReviews.sendAgentReviewFollowUpQuestionnaire',
		),
		finalizeAgentReview: operation('agentReviews.finalizeAgentReview'),
		uploadAgentReviewDocuments: operation(
			'agentReviews.uploadAgentReviewDocuments',
		),
		collectAgentReviewPublicDocuments: operation(
			'agentReviews.collectAgentReviewPublicDocuments',
		),
		getAgentReviewAccessRequestRequirements: operation(
			'agentReviews.getAgentReviewAccessRequestRequirements',
		),
		requestAgentReviewTrustCenterAccess: operation(
			'agentReviews.requestAgentReviewTrustCenterAccess',
		),
		provideAgentReviewTrustCenterAccessLink: operation(
			'agentReviews.provideAgentReviewTrustCenterAccessLink',
		),
		skipAgentReviewTrustCenterAccessRequest: operation(
			'agentReviews.skipAgentReviewTrustCenterAccessRequest',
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
		decideDcfSuggestion: operation(
			'auditRequestDcfSuggestions.decideDcfSuggestion',
		),
		acceptDcfSuggestions: operation(
			'auditRequestDcfSuggestions.acceptDcfSuggestions',
		),
		generateDcfSuggestions: operation(
			'auditRequestDcfSuggestions.generateDcfSuggestions',
		),
	},
	auditRequestEvidenceAnalysis: {
		getEvidenceAnalysis: operation(
			'auditRequestEvidenceAnalysis.getEvidenceAnalysis',
		),
		decideEvidenceAnalysis: operation(
			'auditRequestEvidenceAnalysis.decideEvidenceAnalysis',
		),
		evaluateEvidence: operation(
			'auditRequestEvidenceAnalysis.evaluateEvidence',
		),
	},
	audits: {
		list: operation('audits.list'),
		get: operation('audits.get'),
		listAuditPersonnel: operation('audits.listAuditPersonnel'),
		listAuditRequestOwners: operation('audits.listAuditRequestOwners'),
		createAudit: operation('audits.createAudit'),
	},
	assets: {
		list: operation('assets.list'),
		get: operation('assets.get'),
		createAsset: operation('assets.createAsset'),
		updateAsset: operation('assets.updateAsset'),
		deleteAsset: operation('assets.deleteAsset'),
	},
	companies: { getCompany: operation('companies.getCompany') },
	complianceCheckExclusions: {
		list: operation('complianceCheckExclusions.list'),
		bulkExcludePersonnel: operation(
			'complianceCheckExclusions.bulkExcludePersonnel',
		),
		bulkDeleteExclusions: operation(
			'complianceCheckExclusions.bulkDeleteExclusions',
		),
	},
	controlNotes: {
		getControlNotes: operation('controlNotes.getControlNotes'),
		get: operation('controlNotes.get'),
		createControlNote: operation('controlNotes.createControlNote'),
		updateNote: operation('controlNotes.updateNote'),
		deleteNote: operation('controlNotes.deleteNote'),
	},
	controlTickets: {
		getControlTickets: operation('controlTickets.getControlTickets'),
		createControlTicket: operation('controlTickets.createControlTicket'),
		linkControlTicket: operation('controlTickets.linkControlTicket'),
		unlinkControlTicket: operation('controlTickets.unlinkControlTicket'),
	},
	controlOwners: {
		getControlOwnersForAControl: operation(
			'controlOwners.getControlOwnersForAControl',
		),
		createControlOwner: operation('controlOwners.createControlOwner'),
		modifyControlOwners: operation('controlOwners.modifyControlOwners'),
		deleteControlOwner: operation('controlOwners.deleteControlOwner'),
	},
	controlWorkspaceGroups: { get: operation('controlWorkspaceGroups.get') },
	controls: {
		getControls: operation('controls.getControls'),
		getControlById: operation('controls.getControlById'),
		getMappedRequirements: operation('controls.getMappedRequirements'),
		compareControlRequirements: operation(
			'controls.compareControlRequirements',
		),
		createControl: operation('controls.createControl'),
		modifyControl: operation('controls.modifyControl'),
		resetControlRequirementMappings: operation(
			'controls.resetControlRequirementMappings',
		),
		performControlAction: operation('controls.performControlAction'),
	},
	customFieldDefinitions: {
		list: operation('customFieldDefinitions.list'),
		get: operation('customFieldDefinitions.get'),
		createCustomFieldDefinition: operation(
			'customFieldDefinitions.createCustomFieldDefinition',
		),
	},
	deviceDocuments: {
		getDeviceDocuments: operation('deviceDocuments.getDeviceDocuments'),
		uploadDocumentForDevice: operation(
			'deviceDocuments.uploadDocumentForDevice',
		),
		getDeviceDocument: operation('deviceDocuments.getDeviceDocument'),
		deleteDeviceDocument: operation('deviceDocuments.deleteDeviceDocument'),
	},
	devices: {
		getDevices: operation('devices.getDevices'),
		getDevicesForPersonnel: operation('devices.getDevicesForPersonnel'),
		get: operation('devices.get'),
		getDeviceApps: operation('devices.getDeviceApps'),
		getDevicesForCustomConnection: operation(
			'devices.getDevicesForCustomConnection',
		),
		createDeviceForCustomConnection: operation(
			'devices.createDeviceForCustomConnection',
		),
		deleteDeviceFromCustomConnection: operation(
			'devices.deleteDeviceFromCustomConnection',
		),
	},
	events: {
		list: operation('events.list'),
		get: operation('events.get'),
		createEventDownloadJob: operation('events.createEventDownloadJob'),
		getEventDownloadJobStatus: operation('events.getEventDownloadJobStatus'),
	},
	evidenceLibrary: {
		list: operation('evidenceLibrary.list'),
		get: operation('evidenceLibrary.get'),
		createEvidenceLibrary: operation('evidenceLibrary.createEvidenceLibrary'),
		updateEvidenceLibrary: operation('evidenceLibrary.updateEvidenceLibrary'),
		deleteEvidenceLibrary: operation('evidenceLibrary.deleteEvidenceLibrary'),
		getEvidenceLibraryVersion: operation(
			'evidenceLibrary.getEvidenceLibraryVersion',
		),
	},
	evidence: {
		list: operation('evidence.list'),
		get: operation('evidence.get'),
		createEvidence: operation('evidence.createEvidence'),
		uploadArtifactFile: operation('evidence.uploadArtifactFile'),
		updateEvidence: operation('evidence.updateEvidence'),
		deleteEvidence: operation('evidence.deleteEvidence'),
		listEvidenceArtifacts: operation('evidence.listEvidenceArtifacts'),
		updateEvidenceArtifact: operation('evidence.updateEvidenceArtifact'),
		deleteEvidenceArtifact: operation('evidence.deleteEvidenceArtifact'),
		createEvidenceArtifactAction: operation(
			'evidence.createEvidenceArtifactAction',
		),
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
		createFramework: operation('frameworks.createFramework'),
		updateFrameworkRequirementLegacy: operation(
			'frameworks.updateFrameworkRequirementLegacy',
		),
		createFrameworkRequirements: operation(
			'frameworks.createFrameworkRequirements',
		),
		updateFrameworkRequirement: operation(
			'frameworks.updateFrameworkRequirement',
		),
		updateFramework: operation('frameworks.updateFramework'),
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
		performInfrastructureUserIdentityAction: operation(
			'infrastructureUserIdentities.performInfrastructureUserIdentityAction',
		),
	},
	inherentRisk: {
		getInherentRiskClassification: operation(
			'inherentRisk.getInherentRiskClassification',
		),
		getInherentRiskRules: operation('inherentRisk.getInherentRiskRules'),
		classifyInherentRisk: operation('inherentRisk.classifyInherentRisk'),
		updateInherentRisk: operation('inherentRisk.updateInherentRisk'),
		replaceInherentRiskRules: operation(
			'inherentRisk.replaceInherentRiskRules',
		),
		resetInherentRiskRules: operation('inherentRisk.resetInherentRiskRules'),
	},
	versionControlUserIdentities: {
		list: operation('versionControlUserIdentities.list'),
		getVersionControlUserIdentity: operation(
			'versionControlUserIdentities.getVersionControlUserIdentity',
		),
		listVersionControlUserIdentityActions: operation(
			'versionControlUserIdentities.listVersionControlUserIdentityActions',
		),
		performVersionControlUserIdentityAction: operation(
			'versionControlUserIdentities.performVersionControlUserIdentityAction',
		),
	},
	observations: {
		list: operation('observations.list'),
		get: operation('observations.get'),
		createObservation: operation('observations.createObservation'),
		updateObservation: operation('observations.updateObservation'),
		deleteObservation: operation('observations.deleteObservation'),
	},
	personnel: {
		list: operation('personnel.list'),
		searchPersonnelAcrossWorkspaces: operation(
			'personnel.searchPersonnelAcrossWorkspaces',
		),
		searchPersonnel: operation('personnel.searchPersonnel'),
		getPerson: operation('personnel.getPerson'),
		modifyPerson: operation('personnel.modifyPerson'),
		performPersonnelAction: operation('personnel.performPersonnelAction'),
	},
	policies: {
		list: operation('policies.list'),
		listPolicyVersions: operation('policies.listPolicyVersions'),
		getPolicy: operation('policies.getPolicy'),
		getApprovalConfiguration: operation('policies.getApprovalConfiguration'),
		listPolicyActions: operation('policies.listPolicyActions'),
		getPolicyVersion: operation('policies.getPolicyVersion'),
		createPolicy: operation('policies.createPolicy'),
		createPolicyVersion: operation('policies.createPolicyVersion'),
		replacePolicyVersionFile: operation('policies.replacePolicyVersionFile'),
		modifyPolicy: operation('policies.modifyPolicy'),
		assignPolicyOwner: operation('policies.assignPolicyOwner'),
		addPolicyApprovalConfiguration: operation(
			'policies.addPolicyApprovalConfiguration',
		),
		updatePolicyApprovalConfiguration: operation(
			'policies.updatePolicyApprovalConfiguration',
		),
		removePolicyApprovalConfiguration: operation(
			'policies.removePolicyApprovalConfiguration',
		),
		performPolicyAction: operation('policies.performPolicyAction'),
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
	residualRisk: {
		get: operation('residualRisk.get'),
		updateResidualRisk: operation('residualRisk.updateResidualRisk'),
	},
	riskDocuments: {
		list: operation('riskDocuments.list'),
		uploadRiskDocuments: operation('riskDocuments.uploadRiskDocuments'),
		getRiskDocument: operation('riskDocuments.getRiskDocument'),
		deleteRiskDocument: operation('riskDocuments.deleteRiskDocument'),
	},
	riskLibrary: {
		list: operation('riskLibrary.list'),
		getRiskLibraryItem: operation('riskLibrary.getRiskLibraryItem'),
		copyRiskLibrary: operation('riskLibrary.copyRiskLibrary'),
	},
	riskNotes: {
		getRiskNotes: operation('riskNotes.getRiskNotes'),
		get: operation('riskNotes.get'),
		createRiskNote: operation('riskNotes.createRiskNote'),
		updateRiskNote: operation('riskNotes.updateRiskNote'),
		deleteRiskNote: operation('riskNotes.deleteRiskNote'),
	},
	riskTickets: {
		getRiskTickets: operation('riskTickets.getRiskTickets'),
		createRiskTicket: operation('riskTickets.createRiskTicket'),
		linkRiskTicket: operation('riskTickets.linkRiskTicket'),
		unlinkRiskTicket: operation('riskTickets.unlinkRiskTicket'),
	},
	securityReviewNotes: {
		listNotes: operation('securityReviewNotes.listNotes'),
		getNote: operation('securityReviewNotes.getNote'),
		createNote: operation('securityReviewNotes.createNote'),
		updateNote: operation('securityReviewNotes.updateNote'),
		deleteNote: operation('securityReviewNotes.deleteNote'),
	},
	riskRegister: {
		listRiskRegisters: operation('riskRegister.listRiskRegisters'),
		get: operation('riskRegister.get'),
		createRiskRegister: operation('riskRegister.createRiskRegister'),
		updateRiskRegister: operation('riskRegister.updateRiskRegister'),
		deleteRiskRegister: operation('riskRegister.deleteRiskRegister'),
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
		createRisk: operation('riskManagement.createRisk'),
		updateRisk: operation('riskManagement.updateRisk'),
		deleteRisk: operation('riskManagement.deleteRisk'),
		deleteRisks: operation('riskManagement.deleteRisks'),
		createRiskCategory: operation('riskManagement.createRiskCategory'),
		deleteRiskCategories: operation('riskManagement.deleteRiskCategories'),
	},
	roles: {
		list: operation('roles.list'),
		get: operation('roles.get'),
		listUsers: operation('roles.listUsers'),
	},
	tasks: {
		list: operation('tasks.list'),
		get: operation('tasks.get'),
		createTask: operation('tasks.createTask'),
		updateTask: operation('tasks.updateTask'),
		performTaskAction: operation('tasks.performTaskAction'),
	},
	upcomingTasks: { list: operation('upcomingTasks.list') },
	userDocuments: {
		list: operation('userDocuments.list'),
		uploadUserDocument: operation('userDocuments.uploadUserDocument'),
		getUserDocument: operation('userDocuments.getUserDocument'),
		deleteUserDocument: operation('userDocuments.deleteUserDocument'),
	},
	usersPolicies: {
		getPolicyVersionsForUser: operation(
			'usersPolicies.getPolicyVersionsForUser',
		),
		acceptUserPolicyVersion: operation('usersPolicies.acceptUserPolicyVersion'),
	},
	users: { list: operation('users.list'), get: operation('users.get') },
	monitoringTestTickets: {
		getMonitoringTestTickets: operation(
			'monitoringTestTickets.getMonitoringTestTickets',
		),
		get: operation('monitoringTestTickets.get'),
		createMonitoringTestTicket: operation(
			'monitoringTestTickets.createMonitoringTestTicket',
		),
		unlinkMonitoringTestTicket: operation(
			'monitoringTestTickets.unlinkMonitoringTestTicket',
		),
		linkMonitoringTestTicket: operation(
			'monitoringTestTickets.linkMonitoringTestTicket',
		),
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
		createCustomMonitoringTest: operation(
			'monitors.createCustomMonitoringTest',
		),
		updateMonitor: operation('monitors.updateMonitor'),
		setMonitorPassRateTolerance: operation(
			'monitors.setMonitorPassRateTolerance',
		),
		validateCustomTestRecipe: operation('monitors.validateCustomTestRecipe'),
		updateCustomMonitoringTestRecipe: operation(
			'monitors.updateCustomMonitoringTestRecipe',
		),
		createMonitorExclusions: operation('monitors.createMonitorExclusions'),
		deleteMonitorExclusions: operation('monitors.deleteMonitorExclusions'),
		createMonitorCodebaseExclusions: operation(
			'monitors.createMonitorCodebaseExclusions',
		),
		deleteMonitorCodebaseExclusions: operation(
			'monitors.deleteMonitorCodebaseExclusions',
		),
	},
	vendorAssessmentSecurityReviews: {
		getVendorSecurityReviewWorkflow: operation(
			'vendorAssessmentSecurityReviews.getVendorSecurityReviewWorkflow',
		),
	},
	vendorCriteriaCreations: { list: operation('vendorCriteriaCreations.list') },
	vendorDocuments: {
		getVendorDocuments: operation('vendorDocuments.getVendorDocuments'),
		uploadVendorDocument: operation('vendorDocuments.uploadVendorDocument'),
		getVendorDocument: operation('vendorDocuments.getVendorDocument'),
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
		sendQuestionnaireToVendor: operation(
			'vendorQuestionnaires.sendQuestionnaireToVendor',
		),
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
		createVendorSecurityReview: operation(
			'vendorSecurityReviews.createVendorSecurityReview',
		),
		createVendorSecurityReviewWithFile: operation(
			'vendorSecurityReviews.createVendorSecurityReviewWithFile',
		),
		updateVendorSecurityReview: operation(
			'vendorSecurityReviews.updateVendorSecurityReview',
		),
		sendSecurityQuestionnaire: operation(
			'vendorSecurityReviews.sendSecurityQuestionnaire',
		),
		sendSecurityQuestionnaireForSecurityReview: operation(
			'vendorSecurityReviews.sendSecurityQuestionnaireForSecurityReview',
		),
		performSecurityReviewAction: operation(
			'vendorSecurityReviews.performSecurityReviewAction',
		),
	},
	vendorTypes: {
		list: operation('vendorTypes.list'),
		createVendorType: operation('vendorTypes.createVendorType'),
		updateVendorType: operation('vendorTypes.updateVendorType'),
		deleteVendorType: operation('vendorTypes.deleteVendorType'),
	},
	vendorCriteria: {
		list: operation('vendorCriteria.list'),
		getVendorCriterion: operation('vendorCriteria.getVendorCriterion'),
		createVendorCriterion: operation('vendorCriteria.createVendorCriterion'),
		updateVendorCriterion: operation('vendorCriteria.updateVendorCriterion'),
		deleteVendorCriterion: operation('vendorCriteria.deleteVendorCriterion'),
	},
	vendors: {
		list: operation('vendors.list'),
		searchVendors: operation('vendors.searchVendors'),
		getVendorStats: operation('vendors.getVendorStats'),
		get: operation('vendors.get'),
		createVendor: operation('vendors.createVendor'),
		updateVendor: operation('vendors.updateVendor'),
		deleteVendor: operation('vendors.deleteVendor'),
		bulkUpdateVendors: operation('vendors.bulkUpdateVendors'),
	},
	discoveredVendors: {
		list: operation('discoveredVendors.list'),
		deleteDiscoveredVendor: operation(
			'discoveredVendors.deleteDiscoveredVendor',
		),
		convertDiscoveredVendor: operation(
			'discoveredVendors.convertDiscoveredVendor',
		),
		convertDiscoveredVendors: operation(
			'discoveredVendors.convertDiscoveredVendors',
		),
		deleteDiscoveredVendors: operation(
			'discoveredVendors.deleteDiscoveredVendors',
		),
	},
	vendorCatalog: {
		searchVendorCatalog: operation('vendorCatalog.searchVendorCatalog'),
	},
	trustOverview: { get: operation('trustOverview.get') },
	scopedPersonnelGroups: {
		list: operation('scopedPersonnelGroups.list'),
		getScopedPersonnelCounts: operation(
			'scopedPersonnelGroups.getScopedPersonnelCounts',
		),
		addScopedPersonnelGroup: operation(
			'scopedPersonnelGroups.addScopedPersonnelGroup',
		),
		putScopedPersonnelGroups: operation(
			'scopedPersonnelGroups.putScopedPersonnelGroups',
		),
		removeScopedPersonnelGroup: operation(
			'scopedPersonnelGroups.removeScopedPersonnelGroup',
		),
	},
	workspaces: { list: operation('workspaces.list') },
	customConnections: {
		listCustomConnections: operation('customConnections.listCustomConnections'),
		createCustomConnection: operation(
			'customConnections.createCustomConnection',
		),
		getCustomConnection: operation('customConnections.getCustomConnection'),
		updateCustomConnection: operation(
			'customConnections.updateCustomConnection',
		),
		deleteCustomConnection: operation(
			'customConnections.deleteCustomConnection',
		),
		getCustomConnectionResourceAttributes: operation(
			'customConnections.getCustomConnectionResourceAttributes',
		),
	},
	auditRequestControls: {
		mapControls: operation('auditRequestControls.mapControls'),
		unmapControls: operation('auditRequestControls.unmapControls'),
	},
	backgroundChecks: {
		createBackgroundCheck: operation('backgroundChecks.createBackgroundCheck'),
	},
	customDataRecords: {
		listCustomDataRecords: operation('customDataRecords.listCustomDataRecords'),
		createCustomData: operation('customDataRecords.createCustomData'),
		listSessions: operation('customDataRecords.listSessions'),
		uploadSessionRecords: operation('customDataRecords.uploadSessionRecords'),
		performSessionAction: operation('customDataRecords.performSessionAction'),
		updateCustomData: operation('customDataRecords.updateCustomData'),
		deleteCustomData: operation('customDataRecords.deleteCustomData'),
	},
	customHrisUserIdentities: {
		listCustomHrisUserIdentities: operation(
			'customHrisUserIdentities.listCustomHrisUserIdentities',
		),
		createCustomHrisUserIdentities: operation(
			'customHrisUserIdentities.createCustomHrisUserIdentities',
		),
		getCustomHrisUserIdentity: operation(
			'customHrisUserIdentities.getCustomHrisUserIdentity',
		),
		deleteCustomHrisUserIdentity: operation(
			'customHrisUserIdentities.deleteCustomHrisUserIdentity',
		),
	},
	ticketingConnections: {
		getTicketingConnections: operation(
			'ticketingConnections.getTicketingConnections',
		),
		getTicketingConnectionProjects: operation(
			'ticketingConnections.getTicketingConnectionProjects',
		),
		getTicketingConnectionIssueTypes: operation(
			'ticketingConnections.getTicketingConnectionIssueTypes',
		),
		getTicketingConnectionIssueTypeFields: operation(
			'ticketingConnections.getTicketingConnectionIssueTypeFields',
		),
		getTicketingConnectionLists: operation(
			'ticketingConnections.getTicketingConnectionLists',
		),
		getTicketingConnectionTeams: operation(
			'ticketingConnections.getTicketingConnectionTeams',
		),
	},
	uploads: { requestUploadUrl: operation('uploads.requestUploadUrl') },
	procurementConnectionMappings: {
		getVendorMapping: operation(
			'procurementConnectionMappings.getVendorMapping',
		),
		updateVendorMapping: operation(
			'procurementConnectionMappings.updateVendorMapping',
		),
	},
	awsConnections: {
		listAwsConnections: operation('awsConnections.listAwsConnections'),
		createAwsConnection: operation('awsConnections.createAwsConnection'),
		getAwsConnection: operation('awsConnections.getAwsConnection'),
		updateAwsConnection: operation('awsConnections.updateAwsConnection'),
		deleteAwsConnection: operation('awsConnections.deleteAwsConnection'),
	},
	azureConnections: {
		listAzureConnections: operation('azureConnections.listAzureConnections'),
		createAzureConnection: operation('azureConnections.createAzureConnection'),
		getAzureConnection: operation('azureConnections.getAzureConnection'),
		updateAzureConnection: operation('azureConnections.updateAzureConnection'),
		deleteAzureConnection: operation('azureConnections.deleteAzureConnection'),
	},
	gcpConnections: {
		listGcpConnections: operation('gcpConnections.listGcpConnections'),
		createGcpConnection: operation('gcpConnections.createGcpConnection'),
		getGcpConnection: operation('gcpConnections.getGcpConnection'),
		updateGcpConnection: operation('gcpConnections.updateGcpConnection'),
		deleteGcpConnection: operation('gcpConnections.deleteGcpConnection'),
	},
	gitlabConnections: {
		listGitlabConnections: operation('gitlabConnections.listGitlabConnections'),
		createGitlabConnection: operation(
			'gitlabConnections.createGitlabConnection',
		),
		getGitlabConnection: operation('gitlabConnections.getGitlabConnection'),
		updateGitlabConnection: operation(
			'gitlabConnections.updateGitlabConnection',
		),
		deleteGitlabConnection: operation(
			'gitlabConnections.deleteGitlabConnection',
		),
	},
};
