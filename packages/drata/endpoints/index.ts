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
		if (!input.success)
			throw new Error(
				'Invalid Drata ' +
					id +
					' input at ' +
					(input.error.issues[0]?.path.join('.') || 'request'),
			);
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
		getObservationSuggestions: operation(
			'agentReviews.getObservationSuggestions',
		),
		getFollowUpQuestionnaire: operation(
			'agentReviews.getFollowUpQuestionnaire',
		),
		initiate: operation('agentReviews.initiate'),
		confirmCriteria: operation('agentReviews.confirmCriteria'),
		startAssessment: operation('agentReviews.startAssessment'),
		stopAssessment: operation('agentReviews.stopAssessment'),
		generateFollowUpQuestionnaire: operation(
			'agentReviews.generateFollowUpQuestionnaire',
		),
		requestObservationSuggestions: operation(
			'agentReviews.requestObservationSuggestions',
		),
		sendFollowUpQuestionnaire: operation(
			'agentReviews.sendFollowUpQuestionnaire',
		),
		finalize: operation('agentReviews.finalize'),
		uploadDocuments: operation('agentReviews.uploadDocuments'),
		collectPublicDocuments: operation('agentReviews.collectPublicDocuments'),
		getAccessRequestRequirements: operation(
			'agentReviews.getAccessRequestRequirements',
		),
		requestTrustCenterAccess: operation(
			'agentReviews.requestTrustCenterAccess',
		),
		provideTrustCenterAccessLink: operation(
			'agentReviews.provideTrustCenterAccessLink',
		),
		skipTrustCenterAccessRequest: operation(
			'agentReviews.skipTrustCenterAccessRequest',
		),
	},
	assessments: {
		list: operation('assessments.list'),
		get: operation('assessments.get'),
		getStats: operation('assessments.getStats'),
	},
	auditRequests: {
		listControls: operation('auditRequests.listControls'),
		list: operation('auditRequests.list'),
		get: operation('auditRequests.get'),
		listEvidence: operation('auditRequests.listEvidence'),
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
		listPersonnel: operation('audits.listPersonnel'),
		listRequestOwners: operation('audits.listRequestOwners'),
		create: operation('audits.create'),
	},
	assets: {
		list: operation('assets.list'),
		get: operation('assets.get'),
		create: operation('assets.create'),
		update: operation('assets.update'),
		delete: operation('assets.delete'),
	},
	companies: { get: operation('companies.get') },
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
		list: operation('controlNotes.list'),
		get: operation('controlNotes.get'),
		create: operation('controlNotes.create'),
		updateNote: operation('controlNotes.updateNote'),
		deleteNote: operation('controlNotes.deleteNote'),
	},
	controlTickets: {
		list: operation('controlTickets.list'),
		create: operation('controlTickets.create'),
		link: operation('controlTickets.link'),
		unlink: operation('controlTickets.unlink'),
	},
	controlOwners: {
		list: operation('controlOwners.list'),
		create: operation('controlOwners.create'),
		replace: operation('controlOwners.replace'),
		delete: operation('controlOwners.delete'),
	},
	controlWorkspaceGroups: { get: operation('controlWorkspaceGroups.get') },
	controls: {
		list: operation('controls.list'),
		get: operation('controls.get'),
		getMappedRequirements: operation('controls.getMappedRequirements'),
		compareControlRequirements: operation(
			'controls.compareControlRequirements',
		),
		create: operation('controls.create'),
		modify: operation('controls.modify'),
		resetControlRequirementMappings: operation(
			'controls.resetControlRequirementMappings',
		),
		performAction: operation('controls.performAction'),
	},
	customFieldDefinitions: {
		list: operation('customFieldDefinitions.list'),
		get: operation('customFieldDefinitions.get'),
		create: operation('customFieldDefinitions.create'),
	},
	deviceDocuments: {
		list: operation('deviceDocuments.list'),
		uploadDocumentForDevice: operation(
			'deviceDocuments.uploadDocumentForDevice',
		),
		get: operation('deviceDocuments.get'),
		delete: operation('deviceDocuments.delete'),
	},
	devices: {
		list: operation('devices.list'),
		listForPerson: operation('devices.listForPerson'),
		get: operation('devices.get'),
		listApps: operation('devices.listApps'),
		listForConnection: operation('devices.listForConnection'),
		createForCustomConnection: operation('devices.createForCustomConnection'),
		deleteFromCustomConnection: operation('devices.deleteFromCustomConnection'),
	},
	events: {
		list: operation('events.list'),
		get: operation('events.get'),
		createDownloadJob: operation('events.createDownloadJob'),
		getDownloadJobStatus: operation('events.getDownloadJobStatus'),
	},
	evidenceLibrary: {
		list: operation('evidenceLibrary.list'),
		get: operation('evidenceLibrary.get'),
		create: operation('evidenceLibrary.create'),
		update: operation('evidenceLibrary.update'),
		delete: operation('evidenceLibrary.delete'),
		getVersion: operation('evidenceLibrary.getVersion'),
	},
	evidence: {
		list: operation('evidence.list'),
		get: operation('evidence.get'),
		create: operation('evidence.create'),
		uploadArtifactFile: operation('evidence.uploadArtifactFile'),
		update: operation('evidence.update'),
		delete: operation('evidence.delete'),
		listArtifacts: operation('evidence.listArtifacts'),
		updateArtifact: operation('evidence.updateArtifact'),
		deleteArtifact: operation('evidence.deleteArtifact'),
		createArtifactAction: operation('evidence.createArtifactAction'),
	},
	frameworks: {
		list: operation('frameworks.list'),
		listRequirements: operation('frameworks.listRequirements'),
		listRequirementControls: operation('frameworks.listRequirementControls'),
		create: operation('frameworks.create'),
		createRequirements: operation('frameworks.createRequirements'),
		updateRequirement: operation('frameworks.updateRequirement'),
		update: operation('frameworks.update'),
	},
	groups: { list: operation('groups.list') },
	infrastructureUserIdentities: {
		list: operation('infrastructureUserIdentities.list'),
		get: operation('infrastructureUserIdentities.get'),
		listActions: operation('infrastructureUserIdentities.listActions'),
		performInfrastructureUserIdentityAction: operation(
			'infrastructureUserIdentities.performInfrastructureUserIdentityAction',
		),
	},
	inherentRisk: {
		getClassification: operation('inherentRisk.getClassification'),
		getRules: operation('inherentRisk.getRules'),
		classifyInherentRisk: operation('inherentRisk.classifyInherentRisk'),
		update: operation('inherentRisk.update'),
		replaceInherentRiskRules: operation(
			'inherentRisk.replaceInherentRiskRules',
		),
		resetInherentRiskRules: operation('inherentRisk.resetInherentRiskRules'),
	},
	versionControlUserIdentities: {
		list: operation('versionControlUserIdentities.list'),
		get: operation('versionControlUserIdentities.get'),
		listActions: operation('versionControlUserIdentities.listActions'),
		performVersionControlUserIdentityAction: operation(
			'versionControlUserIdentities.performVersionControlUserIdentityAction',
		),
	},
	observations: {
		list: operation('observations.list'),
		get: operation('observations.get'),
		create: operation('observations.create'),
		update: operation('observations.update'),
		delete: operation('observations.delete'),
	},
	personnel: {
		list: operation('personnel.list'),
		searchAcrossWorkspaces: operation('personnel.searchAcrossWorkspaces'),
		search: operation('personnel.search'),
		get: operation('personnel.get'),
		update: operation('personnel.update'),
		performPersonnelAction: operation('personnel.performPersonnelAction'),
	},
	policies: {
		list: operation('policies.list'),
		listVersions: operation('policies.listVersions'),
		get: operation('policies.get'),
		getApprovalConfiguration: operation('policies.getApprovalConfiguration'),
		listActions: operation('policies.listActions'),
		getVersion: operation('policies.getVersion'),
		create: operation('policies.create'),
		createVersion: operation('policies.createVersion'),
		replacePolicyVersionFile: operation('policies.replacePolicyVersionFile'),
		modify: operation('policies.modify'),
		assignOwner: operation('policies.assignOwner'),
		addApprovalConfiguration: operation('policies.addApprovalConfiguration'),
		updateApprovalConfiguration: operation(
			'policies.updateApprovalConfiguration',
		),
		removeApprovalConfiguration: operation(
			'policies.removeApprovalConfiguration',
		),
		performAction: operation('policies.performAction'),
	},
	policyLanguages: {
		listSettings: operation('policyLanguages.listSettings'),
		listVersions: operation('policyLanguages.listVersions'),
		listPolicyVersionLanguages: operation(
			'policyLanguages.listPolicyVersionLanguages',
		),
		getVersion: operation('policyLanguages.getVersion'),
	},
	residualRisk: {
		get: operation('residualRisk.get'),
		update: operation('residualRisk.update'),
	},
	riskDocuments: {
		list: operation('riskDocuments.list'),
		upload: operation('riskDocuments.upload'),
		get: operation('riskDocuments.get'),
		delete: operation('riskDocuments.delete'),
	},
	riskLibrary: {
		list: operation('riskLibrary.list'),
		get: operation('riskLibrary.get'),
		copyRiskLibrary: operation('riskLibrary.copyRiskLibrary'),
	},
	riskNotes: {
		list: operation('riskNotes.list'),
		get: operation('riskNotes.get'),
		create: operation('riskNotes.create'),
		update: operation('riskNotes.update'),
		delete: operation('riskNotes.delete'),
	},
	riskTickets: {
		list: operation('riskTickets.list'),
		create: operation('riskTickets.create'),
		link: operation('riskTickets.link'),
		unlink: operation('riskTickets.unlink'),
	},
	securityReviewNotes: {
		listNotes: operation('securityReviewNotes.listNotes'),
		getNote: operation('securityReviewNotes.getNote'),
		createNote: operation('securityReviewNotes.createNote'),
		updateNote: operation('securityReviewNotes.updateNote'),
		deleteNote: operation('securityReviewNotes.deleteNote'),
	},
	riskRegister: {
		list: operation('riskRegister.list'),
		get: operation('riskRegister.get'),
		create: operation('riskRegister.create'),
		update: operation('riskRegister.update'),
		delete: operation('riskRegister.delete'),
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
		create: operation('tasks.create'),
		update: operation('tasks.update'),
		performTaskAction: operation('tasks.performTaskAction'),
	},
	upcomingTasks: { list: operation('upcomingTasks.list') },
	userDocuments: {
		list: operation('userDocuments.list'),
		upload: operation('userDocuments.upload'),
		get: operation('userDocuments.get'),
		delete: operation('userDocuments.delete'),
	},
	usersPolicies: {
		getPolicyVersionsForUser: operation(
			'usersPolicies.getPolicyVersionsForUser',
		),
		acceptUserPolicyVersion: operation('usersPolicies.acceptUserPolicyVersion'),
	},
	users: { list: operation('users.list'), get: operation('users.get') },
	monitoringTestTickets: {
		list: operation('monitoringTestTickets.list'),
		get: operation('monitoringTestTickets.get'),
		create: operation('monitoringTestTickets.create'),
		unlink: operation('monitoringTestTickets.unlink'),
		link: operation('monitoringTestTickets.link'),
	},
	monitors: {
		list: operation('monitors.list'),
		get: operation('monitors.get'),
		listExclusions: operation('monitors.listExclusions'),
		listCodebaseExclusions: operation('monitors.listCodebaseExclusions'),
		listTestFailures: operation('monitors.listTestFailures'),
		listTestPasses: operation('monitors.listTestPasses'),
		createCustomMonitoringTest: operation(
			'monitors.createCustomMonitoringTest',
		),
		update: operation('monitors.update'),
		setPassRateTolerance: operation('monitors.setPassRateTolerance'),
		validateCustomTestRecipe: operation('monitors.validateCustomTestRecipe'),
		updateCustomMonitoringTestRecipe: operation(
			'monitors.updateCustomMonitoringTestRecipe',
		),
		createExclusions: operation('monitors.createExclusions'),
		deleteExclusions: operation('monitors.deleteExclusions'),
		createCodebaseExclusions: operation('monitors.createCodebaseExclusions'),
		deleteCodebaseExclusions: operation('monitors.deleteCodebaseExclusions'),
	},
	vendorAssessmentSecurityReviews: {
		getVendorSecurityReviewWorkflow: operation(
			'vendorAssessmentSecurityReviews.getVendorSecurityReviewWorkflow',
		),
	},
	vendorCriteriaCreations: { list: operation('vendorCriteriaCreations.list') },
	vendorDocuments: {
		list: operation('vendorDocuments.list'),
		upload: operation('vendorDocuments.upload'),
		get: operation('vendorDocuments.get'),
	},
	vendorQuestionnaireTemplates: {
		list: operation('vendorQuestionnaireTemplates.list'),
		listQuestions: operation('vendorQuestionnaireTemplates.listQuestions'),
	},
	vendorQuestionnaires: {
		list: operation('vendorQuestionnaires.list'),
		listQuestions: operation('vendorQuestionnaires.listQuestions'),
		get: operation('vendorQuestionnaires.get'),
		sendQuestionnaireToVendor: operation(
			'vendorQuestionnaires.sendQuestionnaireToVendor',
		),
	},
	vendorRiskLevels: { list: operation('vendorRiskLevels.list') },
	vendorSecurityReviews: {
		list: operation('vendorSecurityReviews.list'),
		listAcrossVendors: operation('vendorSecurityReviews.listAcrossVendors'),
		get: operation('vendorSecurityReviews.get'),
		getSummaryStatus: operation('vendorSecurityReviews.getSummaryStatus'),
		listSecurityQuestionnaires: operation(
			'vendorSecurityReviews.listSecurityQuestionnaires',
		),
		listSecurityReviewActions: operation(
			'vendorSecurityReviews.listSecurityReviewActions',
		),
		create: operation('vendorSecurityReviews.create'),
		update: operation('vendorSecurityReviews.update'),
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
		create: operation('vendorTypes.create'),
		update: operation('vendorTypes.update'),
		delete: operation('vendorTypes.delete'),
	},
	vendorCriteria: {
		list: operation('vendorCriteria.list'),
		get: operation('vendorCriteria.get'),
		create: operation('vendorCriteria.create'),
		update: operation('vendorCriteria.update'),
		delete: operation('vendorCriteria.delete'),
	},
	vendors: {
		list: operation('vendors.list'),
		search: operation('vendors.search'),
		getStats: operation('vendors.getStats'),
		get: operation('vendors.get'),
		create: operation('vendors.create'),
		update: operation('vendors.update'),
		delete: operation('vendors.delete'),
		bulkUpdateVendors: operation('vendors.bulkUpdateVendors'),
	},
	discoveredVendors: {
		list: operation('discoveredVendors.list'),
		delete: operation('discoveredVendors.delete'),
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
	vendorCatalog: { search: operation('vendorCatalog.search') },
	trustOverview: { get: operation('trustOverview.get') },
	scopedPersonnelGroups: {
		list: operation('scopedPersonnelGroups.list'),
		getScopedPersonnelCounts: operation(
			'scopedPersonnelGroups.getScopedPersonnelCounts',
		),
		add: operation('scopedPersonnelGroups.add'),
		putScopedPersonnelGroups: operation(
			'scopedPersonnelGroups.putScopedPersonnelGroups',
		),
		remove: operation('scopedPersonnelGroups.remove'),
	},
	workspaces: { list: operation('workspaces.list') },
	customConnections: {
		list: operation('customConnections.list'),
		create: operation('customConnections.create'),
		get: operation('customConnections.get'),
		update: operation('customConnections.update'),
		delete: operation('customConnections.delete'),
		getResourceAttributes: operation('customConnections.getResourceAttributes'),
	},
	auditRequestControls: {
		mapControls: operation('auditRequestControls.mapControls'),
		unmapControls: operation('auditRequestControls.unmapControls'),
	},
	backgroundChecks: { create: operation('backgroundChecks.create') },
	customDataRecords: {
		list: operation('customDataRecords.list'),
		createCustomData: operation('customDataRecords.createCustomData'),
		listSessions: operation('customDataRecords.listSessions'),
		uploadSessionRecords: operation('customDataRecords.uploadSessionRecords'),
		performSessionAction: operation('customDataRecords.performSessionAction'),
		updateCustomData: operation('customDataRecords.updateCustomData'),
		deleteCustomData: operation('customDataRecords.deleteCustomData'),
	},
	customHrisUserIdentities: {
		list: operation('customHrisUserIdentities.list'),
		create: operation('customHrisUserIdentities.create'),
		get: operation('customHrisUserIdentities.get'),
		delete: operation('customHrisUserIdentities.delete'),
	},
	ticketingConnections: {
		list: operation('ticketingConnections.list'),
		getProjects: operation('ticketingConnections.getProjects'),
		getIssueTypes: operation('ticketingConnections.getIssueTypes'),
		getIssueTypeFields: operation('ticketingConnections.getIssueTypeFields'),
		getLists: operation('ticketingConnections.getLists'),
		getTeams: operation('ticketingConnections.getTeams'),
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
		list: operation('awsConnections.list'),
		create: operation('awsConnections.create'),
		get: operation('awsConnections.get'),
		update: operation('awsConnections.update'),
		delete: operation('awsConnections.delete'),
	},
	azureConnections: {
		list: operation('azureConnections.list'),
		create: operation('azureConnections.create'),
		get: operation('azureConnections.get'),
		update: operation('azureConnections.update'),
		delete: operation('azureConnections.delete'),
	},
	gcpConnections: {
		list: operation('gcpConnections.list'),
		create: operation('gcpConnections.create'),
		get: operation('gcpConnections.get'),
		update: operation('gcpConnections.update'),
		delete: operation('gcpConnections.delete'),
	},
	gitlabConnections: {
		list: operation('gitlabConnections.list'),
		create: operation('gitlabConnections.create'),
		get: operation('gitlabConnections.get'),
		update: operation('gitlabConnections.update'),
		delete: operation('gitlabConnections.delete'),
	},
};
