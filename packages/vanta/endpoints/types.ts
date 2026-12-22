// Contracts from https://developer.vanta.com/reference/manage-vanta/overview
import { z } from 'zod';

const pathId = z
	.string()
	.trim()
	.min(1)
	.max(512)
	.refine(
		(s) => s !== '.' && s !== '..' && !/[\\/\u0000-\u001f\u007f]/.test(s),
	);
const numeric = z.union([
	z.number(),
	z.string().regex(/^-?\d+(?:\.\d+)?(?:e[+-]?\d+)?$/i),
]);

import { FileInputSchema, FileOutputSchema } from 'corsair/http';

const inlineFile = z.strictObject({
	fileName: z
		.string()
		.min(1)
		.max(255)
		.regex(/^[^\r\n/\\]+$/),
	contentType: z.string().regex(/^[\w.+-]+\/[\w.+-]+$/),
	contentBase64: z
		.string()
		.min(4)
		.max(32 * 1024 * 1024)
		.base64(),
});
const binaryFile = z.union([inlineFile, FileInputSchema]);
const download = FileOutputSchema;

export const vantaEndpointInputSchemas = {
	'businessUnits.list': z.strictObject({
		pageSize: z.number().int().min(1).max(100).optional(),
		pageCursor: z.string().min(1).optional(),
	}),
	'businessUnits.get': z.strictObject({
		businessUnitId: z.union([pathId, z.number().int().nonnegative()]),
	}),
	'contracts.list': z.strictObject({
		pageSize: z.number().int().min(1).max(100).optional(),
		pageCursor: z.string().min(1).optional(),
	}),
	'contracts.get': z.strictObject({
		contractId: z.union([pathId, z.number().int().nonnegative()]),
	}),
	'controls.list': z.strictObject({
		pageSize: z.number().int().min(1).max(100).optional(),
		pageCursor: z.string().min(1).optional(),
		frameworkMatchesAny: z.array(z.string().min(1)).optional(),
	}),
	'controls.listDeactivatedControls': z.strictObject({
		pageSize: z.number().int().min(1).max(100).optional(),
		pageCursor: z.string().min(1).optional(),
	}),
	'controls.get': z.strictObject({
		controlId: z.union([pathId, z.number().int().nonnegative()]),
	}),
	'controls.listDocuments': z.strictObject({
		controlId: z.union([pathId, z.number().int().nonnegative()]),
		pageSize: z.number().int().min(1).max(100).optional(),
		pageCursor: z.string().min(1).optional(),
	}),
	'controls.listTests': z.strictObject({
		controlId: z.union([pathId, z.number().int().nonnegative()]),
		pageSize: z.number().int().min(1).max(100).optional(),
		pageCursor: z.string().min(1).optional(),
	}),
	'customAssets.list': z.strictObject({
		pageSize: z.number().int().min(1).max(100).optional(),
		pageCursor: z.string().min(1).optional(),
	}),
	'customerTrust.listAccounts': z.strictObject({
		pageSize: z.number().int().min(1).max(100).optional(),
		pageCursor: z.string().min(1).optional(),
		searchString: z.string().min(1).optional(),
		isAutoApprovalEnabled: z.boolean().optional(),
		customFieldsFilter: z.string().min(1).optional(),
	}),
	'customerTrust.getAccount': z.strictObject({
		accountId: z.union([pathId, z.number().int().nonnegative()]),
	}),
	'customerTrust.listQuestionnaires': z.strictObject({
		pageSize: z.number().int().min(1).max(100).optional(),
		pageCursor: z.string().min(1).optional(),
		q: z.string().min(1).optional(),
		statusMatchesAny: z
			.array(
				z.enum([
					'IN_PROGRESS',
					'APPROVED',
					'IN_REVIEW',
					'READY_FOR_REVIEW',
					'WAITING_ON_ANSWERS',
					'ON_HOLD',
					'NO_LONGER_NEEDED',
					'COMPLETE',
					'ERROR',
					'EXTRACTING_QUESTIONS',
					'QUEUED_FOR_SECTION_EXTRACTION',
					'EXTRACTING_SECTIONS',
					'MAPPING_SECTIONS',
					'QUEUED_FOR_ANSWERING',
					'GENERATING_ANSWERS',
					'QUEUED_FOR_EXTRACTION',
					'PROCESSING',
					'QUEUED_FOR_PROCESSING',
					'WAITING_ON_COLUMN_SELECTION',
					'WAITING_ON_COLUMN_APPROVAL',
					'QUEUED_FOR_COLUMN_DETECTION',
					'DETECTING_COLUMNS',
				]),
			)
			.optional(),
		typeMatchesAny: z
			.array(z.enum(['SPREADSHEET', 'WEBSITE', 'DOCUMENT']))
			.optional(),
		createdAfter: z.string().min(1).optional(),
		createdBefore: z.string().min(1).optional(),
		ownerIdMatchesAny: z.array(z.string().min(1)).optional(),
		approverIdMatchesAny: z.array(z.string().min(1)).optional(),
	}),
	'customerTrust.listAssignableUsers': z.strictObject({
		role: z.enum(['owner', 'approver']).optional(),
		q: z.string().min(1).optional(),
	}),
	'customerTrust.getQuestionnaire': z.strictObject({
		questionnaireId: z.union([pathId, z.number().int().nonnegative()]),
	}),
	'customerTrust.listQuestionnaireResponses': z.strictObject({
		questionnaireId: z.union([pathId, z.number().int().nonnegative()]),
		pageSize: z.number().int().min(1).max(100).optional(),
		pageCursor: z.string().min(1).optional(),
		q: z.string().min(1).optional(),
	}),
	'customerTrust.getQuestionnaireResponse': z.strictObject({
		questionnaireId: z.union([pathId, z.number().int().nonnegative()]),
		responseId: z.union([pathId, z.number().int().nonnegative()]),
	}),
	'customerTrust.listTagCategories': z.strictObject({
		productContextIdsMatchesAny: z
			.array(
				z.enum([
					'EXTERNAL_TRUST_CENTER',
					'DOCUMENT_SHARING',
					'CONTROL_SHARING',
					'QUESTIONNAIRE',
				]),
			)
			.optional(),
	}),
	'customerTrust.getTagsForCategory': z.strictObject({
		tagCategoryId: z.union([pathId, z.number().int().nonnegative()]),
	}),
	'discoveredVendors.list': z.strictObject({
		scope: z.enum(['NEEDS_REVIEW', 'IGNORED', 'REJECTED']).optional(),
		pageSize: z.number().int().min(1).max(100).optional(),
		pageCursor: z.string().min(1).optional(),
	}),
	'discoveredVendors.listAccounts': z.strictObject({
		discoveredVendorId: z.union([pathId, z.number().int().nonnegative()]),
		pageSize: z.number().int().min(1).max(100).optional(),
		pageCursor: z.string().min(1).optional(),
	}),
	'documents.list': z.strictObject({
		pageSize: z.number().int().min(1).max(100).optional(),
		pageCursor: z.string().min(1).optional(),
		frameworkMatchesAny: z.array(z.string().min(1)).optional(),
		statusMatchesAny: z
			.array(z.enum(['Needs document', 'Needs update', 'Not relevant', 'OK']))
			.optional(),
	}),
	'documents.get': z.strictObject({
		documentId: z.union([pathId, z.number().int().nonnegative()]),
	}),
	'documents.listControls': z.strictObject({
		documentId: z.union([pathId, z.number().int().nonnegative()]),
		pageSize: z.number().int().min(1).max(100).optional(),
		pageCursor: z.string().min(1).optional(),
	}),
	'documents.getDraftEvaluation': z.strictObject({
		documentId: z.union([pathId, z.number().int().nonnegative()]),
	}),
	'documents.listLinks': z.strictObject({
		documentId: z.union([pathId, z.number().int().nonnegative()]),
		pageSize: z.number().int().min(1).max(100).optional(),
		pageCursor: z.string().min(1).optional(),
	}),
	'documents.listFiles': z.strictObject({
		documentId: z.union([pathId, z.number().int().nonnegative()]),
		pageSize: z.number().int().min(1).max(100).optional(),
		pageCursor: z.string().min(1).optional(),
	}),
	'fourthParties.list': z.strictObject({
		usedByVendorIdMatchesAny: z.array(z.string().min(1)).optional(),
		residualRiskLevelMatchesAny: z
			.array(z.enum(['CRITICAL', 'HIGH', 'LOW', 'MEDIUM', 'UNSCORED']))
			.optional(),
		inherentRiskLevelMatchesAny: z
			.array(z.enum(['CRITICAL', 'HIGH', 'LOW', 'MEDIUM', 'UNSCORED']))
			.optional(),
		pageCursor: z.string().min(1).optional(),
		pageSize: z.number().int().min(1).max(100).optional(),
	}),
	'fourthParties.listVendors': z.strictObject({
		fourthPartyId: z.union([pathId, z.number().int().nonnegative()]),
		residualRiskLevelMatchesAny: z
			.array(z.enum(['CRITICAL', 'HIGH', 'LOW', 'MEDIUM', 'UNSCORED']))
			.optional(),
		inherentRiskLevelMatchesAny: z
			.array(z.enum(['CRITICAL', 'HIGH', 'LOW', 'MEDIUM', 'UNSCORED']))
			.optional(),
		pageCursor: z.string().min(1).optional(),
		pageSize: z.number().int().min(1).max(100).optional(),
	}),
	'frameworks.list': z.strictObject({
		pageSize: z.number().int().min(1).max(100).optional(),
		pageCursor: z.string().min(1).optional(),
		includeStatus: z.boolean().optional(),
		purchasedOnly: z.boolean().optional(),
		includeProgress: z.boolean().optional(),
	}),
	'frameworks.get': z.strictObject({
		frameworkId: z.union([pathId, z.number().int().nonnegative()]),
		includeStatus: z.boolean().optional(),
		includeRequirements: z.boolean().optional(),
		requirementsScope: z.enum(['MY_PROGRAM', 'CATALOG']).optional(),
		variants: z.array(z.string().min(1)).optional(),
	}),
	'frameworks.listControls': z.strictObject({
		frameworkId: z.union([pathId, z.number().int().nonnegative()]),
		pageSize: z.number().int().min(1).max(100).optional(),
		pageCursor: z.string().min(1).optional(),
	}),
	'groups.list': z.strictObject({
		pageSize: z.number().int().min(1).max(100).optional(),
		pageCursor: z.string().min(1).optional(),
	}),
	'groups.listImportableIdpGroups': z.strictObject({
		pageSize: z.number().int().min(1).max(100).optional(),
		pageCursor: z.string().min(1).optional(),
		search: z.string().min(1).optional(),
		integrationId: z.array(z.string().min(1)).optional(),
	}),
	'groups.get': z.strictObject({
		groupId: z.union([pathId, z.number().int().nonnegative()]),
	}),
	'groups.getMembers': z.strictObject({
		groupId: z.union([pathId, z.number().int().nonnegative()]),
	}),
	'groups.getTaskRequirementSet': z.strictObject({
		groupId: z.union([pathId, z.number().int().nonnegative()]),
	}),
	'integrations.list': z.strictObject({
		pageSize: z.number().int().min(1).max(100).optional(),
		pageCursor: z.string().min(1).optional(),
	}),
	'integrations.get': z.strictObject({
		integrationId: z.union([pathId, z.number().int().nonnegative()]),
	}),
	'integrations.listResourceKindSummaries': z.strictObject({
		integrationId: z.union([pathId, z.number().int().nonnegative()]),
	}),
	'integrations.getResourceKindDetails': z.strictObject({
		integrationId: z.union([pathId, z.number().int().nonnegative()]),
		resourceKind: pathId,
		connectionId: z.string().min(1).optional(),
	}),
	'issues.list': z.strictObject({
		pageSize: z.number().int().min(1).max(100).optional(),
		pageCursor: z.string().min(1).optional(),
		search: z.string().min(1).optional(),
		readableIssueIdMatchesAny: z.array(z.string().min(1)).optional(),
		statusMatchesAny: z
			.array(z.enum(['NOT_STARTED', 'IN_PROGRESS', 'CLOSED']))
			.optional(),
		severityMatchesAny: z
			.array(z.enum(['CRITICAL', 'HIGH', 'MEDIUM', 'LOW', 'NO_SEVERITY']))
			.optional(),
		sourceMatchesAny: z
			.array(
				z.enum([
					'AUDIT',
					'AUDIT_EXTERNAL',
					'INCIDENT',
					'EXTERNAL_PARTY',
					'SELF_ASSESSMENT',
					'VULNERABILITY_SCANNER',
					'PENETRATION_TEST',
					'SECURITY_ASSESSMENT',
					'BUG_BOUNTY',
					'THREAT_INTELLIGENCE',
					'AUTOMATED_CONTROL_TESTING',
					'MANUAL_ANALYSIS',
					'SUPPLY_CHAIN_MONITORING',
					'OTHER',
				]),
			)
			.optional(),
		typeMatchesAny: z
			.array(
				z.enum([
					'AREA_OF_CONCERN',
					'MAJOR_NONCONFORMITY',
					'MINOR_NONCONFORMITY',
					'OPP_FOR_IMPROVEMENT',
					'EXCEPTION',
					'PROCESS_FOR_IMPROVEMENT',
				]),
			)
			.optional(),
		ownerIdMatchesAny: z.array(z.string().min(1)).optional(),
		templateMatchesAny: z
			.array(
				z.enum(['STANDARD_ISSUE', 'STANDARD_POAM', 'FEDRAMP_VULNERABILITY']),
			)
			.optional(),
		closeReasonMatchesAny: z
			.array(z.enum(['RESOLVED', 'DUPLICATE', 'ACCEPTED', 'OTHER']))
			.optional(),
		closedAfterDate: z.string().min(1).optional(),
		closedBeforeDate: z.string().min(1).optional(),
		includeIssuesWithoutDueDate: z.boolean().optional(),
		includeOnlyIssuesWithoutDueDate: z.boolean().optional(),
		dueAfterDate: z.string().min(1).optional(),
		dueBeforeDate: z.string().min(1).optional(),
		detectedAfterDate: z.string().min(1).optional(),
		detectedBeforeDate: z.string().min(1).optional(),
		createdAfterDate: z.string().min(1).optional(),
		createdBeforeDate: z.string().min(1).optional(),
		auditIdMatchesAny: z.array(z.string().min(1)).optional(),
		controlIdMatchesAny: z.array(z.string().min(1)).optional(),
		orderBy: z
			.enum([
				'dueDate',
				'createdDate',
				'detectedDate',
				'lastModifiedDate',
				'status',
				'severity',
			])
			.optional(),
		orderDirection: z.enum(['asc', 'desc']).optional(),
	}),
	'issues.get': z.strictObject({
		issueId: z.union([pathId, z.number().int().nonnegative()]),
	}),
	'knowledgeBase.listAnswerLibraryEntries': z.strictObject({
		pageSize: z.number().int().min(1).max(100).optional(),
		pageCursor: z.string().min(1).optional(),
		q: z.string().min(1).optional(),
		lastUpdatedAfter: z.string().min(1).optional(),
		lastUpdatedBefore: z.string().min(1).optional(),
		matchesTags: z.string().min(1).optional(),
		expiresBefore: z.string().min(1).optional(),
		expiresAfter: z.string().min(1).optional(),
	}),
	'knowledgeBase.getAnswerLibraryEntry': z.strictObject({
		id: z.union([pathId, z.number().int().nonnegative()]),
	}),
	'monitoredComputers.list': z.strictObject({
		pageSize: z.number().int().min(1).max(100).optional(),
		pageCursor: z.string().min(1).optional(),
		complianceStatusFilterMatchesAny: z
			.array(
				z.enum([
					'PWM_NOT_INSTALLED',
					'HD_NOT_ENCRYPTED',
					'AV_NOT_INSTALLED',
					'SCREENLOCK_NOT_CONFIGURED',
					'LAST_CHECK_OVER_14_DAYS',
				]),
			)
			.optional(),
	}),
	'monitoredComputers.get': z.strictObject({
		computerId: z.union([pathId, z.number().int().nonnegative()]),
	}),
	'organization.get': z.strictObject({}),
	'organization.getCompanyProfile': z.strictObject({}),
	'people.list': z.strictObject({
		pageSize: z.number().int().min(1).max(100).optional(),
		pageCursor: z.string().min(1).optional(),
		tasksSummaryStatusMatchesAny: z
			.array(
				z.enum([
					'COMPLETE',
					'DUE_SOON',
					'NONE',
					'OFFBOARDING_COMPLETE',
					'OFFBOARDING_DUE_SOON',
					'OFFBOARDING_OVERDUE',
					'OVERDUE',
					'PAUSED',
				]),
			)
			.optional(),
		taskTypeMatchesAny: z
			.array(
				z.enum([
					'COMPLETE_TRAININGS',
					'ACCEPT_POLICIES',
					'COMPLETE_CUSTOM_TASKS',
					'COMPLETE_CUSTOM_OFFBOARDING_TASKS',
					'INSTALL_DEVICE_MONITORING',
					'COMPLETE_BACKGROUND_CHECKS',
				]),
			)
			.optional(),
		taskStatusMatchesAny: z
			.array(z.enum(['COMPLETE', 'DUE_SOON', 'OVERDUE', 'NONE']))
			.optional(),
		emailAndNameFilter: z.string().min(1).optional(),
		groupIdsMatchesAny: z.array(z.string().min(1)).optional(),
		employmentStatus: z
			.enum(['UPCOMING', 'CURRENT', 'ON_LEAVE', 'INACTIVE', 'FORMER'])
			.optional(),
		frameworkIdMatchesAny: z.array(z.string().min(1)).optional(),
		programScopeIdMatchesAny: z.array(z.string().min(1)).optional(),
		businessUnitIdMatchesAny: z.array(z.string().min(1)).optional(),
	}),
	'people.get': z.strictObject({
		personId: z.union([pathId, z.number().int().nonnegative()]),
	}),
	'personnelNotificationSettings.getSettings': z.strictObject({}),
	'policies.list': z.strictObject({
		pageSize: z.number().int().min(1).max(100).optional(),
		pageCursor: z.string().min(1).optional(),
	}),
	'policies.get': z.strictObject({
		policyId: z.union([pathId, z.number().int().nonnegative()]),
	}),
	'programScopes.list': z.strictObject({
		pageSize: z.number().int().min(1).max(100).optional(),
		pageCursor: z.string().min(1).optional(),
		businessUnitIdMatchesAny: z.array(z.string().min(1)).optional(),
		frameworkIdMatchesAny: z.array(z.string().min(1)).optional(),
	}),
	'programScopes.get': z.strictObject({
		programScopeId: z.union([pathId, z.number().int().nonnegative()]),
	}),
	'riskRegisters.list': z.strictObject({
		pageSize: z.number().int().min(1).max(100).optional(),
		pageCursor: z.string().min(1).optional(),
	}),
	'riskRegisters.get': z.strictObject({
		riskRegisterId: z.union([pathId, z.number().int().nonnegative()]),
	}),
	'riskScenarios.list': z.strictObject({
		pageSize: z.number().int().min(1).max(100).optional(),
		pageCursor: z.string().min(1).optional(),
		includeIgnored: z.boolean().optional(),
		ownerMatchesAny: z.array(z.string().min(1)).optional(),
		searchString: z.string().min(1).optional(),
		categoryMatchesAny: z.array(z.string().min(1)).optional(),
		ciaCategoryMatchesAny: z
			.array(
				z.union([
					z.enum(['Confidentiality', 'Integrity', 'Availability']),
					z.enum(['Uncategorized']),
				]),
			)
			.optional(),
		treatmentTypeMatchesAny: z
			.array(
				z.union([
					z.enum(['Mitigate', 'Transfer', 'Avoid', 'Accept']),
					z.enum(['No treatment type']),
				]),
			)
			.optional(),
		inherentScoreGroupMatchesAny: z
			.array(z.enum(['Very low', 'Low', 'Med', 'High', 'Critical']))
			.optional(),
		residualScoreGroupMatchesAny: z
			.array(z.enum(['Very low', 'Low', 'Med', 'High', 'Critical']))
			.optional(),
		reviewStatusMatchesAny: z
			.array(
				z.enum([
					'APPROVED',
					'DRAFT',
					'NOT_REVIEWED',
					'AWAITING_SUBMISSION',
					'PENDING_APPROVAL',
					'REQUESTED_CHANGES',
				]),
			)
			.optional(),
		type: z.enum(['Risk Scenario', 'Enterprise Risk']).optional(),
		orderBy: z.enum(['description', 'createdAt']).optional(),
	}),
	'riskScenarios.get': z.strictObject({
		riskScenarioId: z.union([pathId, z.number().int().nonnegative()]),
	}),
	'riskScenarios.listControls': z.strictObject({
		riskScenarioId: z.union([pathId, z.number().int().nonnegative()]),
		pageSize: z.number().int().min(1).max(100).optional(),
		pageCursor: z.string().min(1).optional(),
	}),
	'riskScenarios.listAccountMappings': z.strictObject({
		riskScenarioId: z.union([pathId, z.number().int().nonnegative()]),
		pageSize: z.number().int().min(1).max(100).optional(),
		pageCursor: z.string().min(1).optional(),
	}),
	'riskScenarios.listCustomAssetMappings': z.strictObject({
		riskScenarioId: z.union([pathId, z.number().int().nonnegative()]),
		pageSize: z.number().int().min(1).max(100).optional(),
		pageCursor: z.string().min(1).optional(),
	}),
	'riskScenarios.listEnterpriseRiskMappings': z.strictObject({
		riskScenarioId: z.union([pathId, z.number().int().nonnegative()]),
	}),
	'riskScenarios.listIntegrationMappings': z.strictObject({
		riskScenarioId: z.union([pathId, z.number().int().nonnegative()]),
		pageSize: z.number().int().min(1).max(100).optional(),
		pageCursor: z.string().min(1).optional(),
	}),
	'riskScenarios.listIssueMappings': z.strictObject({
		riskScenarioId: z.union([pathId, z.number().int().nonnegative()]),
		pageSize: z.number().int().min(1).max(100).optional(),
		pageCursor: z.string().min(1).optional(),
	}),
	'riskSettings.list': z.strictObject({}),
	'riskTasks.list': z.strictObject({
		pageSize: z.number().int().min(1).max(100).optional(),
		pageCursor: z.string().min(1).optional(),
		riskScenarioIdMatchesAny: z.array(z.string().min(1)).optional(),
	}),
	'riskTasks.get': z.strictObject({
		riskTaskId: z.union([pathId, z.number().int().nonnegative()]),
	}),
	'slaSettings.list': z.strictObject({
		pageSize: z.number().int().min(1).max(100).optional(),
		pageCursor: z.string().min(1).optional(),
	}),
	'taskRequirementSets.list': z.strictObject({
		pageSize: z.number().int().min(1).max(100).optional(),
		pageCursor: z.string().min(1).optional(),
		reusable: z.boolean().optional(),
	}),
	'taskRequirementSets.listCustomRequirements': z.strictObject({
		pageSize: z.number().int().min(1).max(100).optional(),
		pageCursor: z.string().min(1).optional(),
		requirementType: z.enum(['ONBOARDING', 'OFFBOARDING']).optional(),
	}),
	'taskRequirementSets.get': z.strictObject({
		requirementSetId: z.union([pathId, z.number().int().nonnegative()]),
	}),
	'tests.list': z.strictObject({
		pageSize: z.number().int().min(1).max(100).optional(),
		pageCursor: z.string().min(1).optional(),
		statusFilter: z
			.enum([
				'OK',
				'DEACTIVATED',
				'NEEDS_ATTENTION',
				'IN_PROGRESS',
				'INVALID',
				'NOT_APPLICABLE',
			])
			.optional(),
		frameworkFilter: z.string().min(1).optional(),
		integrationFilter: z.string().min(1).optional(),
		controlFilter: z.string().min(1).optional(),
		ownerFilter: z.string().min(1).optional(),
		categoryFilter: z
			.enum([
				'ACCOUNTS_ACCESS',
				'ACCOUNT_SECURITY',
				'ACCOUNT_SETUP',
				'COMPUTERS',
				'CUSTOM',
				'DATA_STORAGE',
				'EMPLOYEES',
				'INFRASTRUCTURE',
				'IT',
				'LOGGING',
				'MONITORING_ALERTS',
				'PEOPLE',
				'POLICIES',
				'RISK_ANALYSIS',
				'SECURITY_ALERT_MANAGEMENT',
				'SOFTWARE_DEVELOPMENT',
				'VENDORS',
				'VULNERABILITY_MANAGEMENT',
			])
			.optional(),
		isInRollout: z.boolean().optional(),
	}),
	'tests.get': z.strictObject({
		testId: z.union([pathId, z.number().int().nonnegative()]),
	}),
	'tests.getEntities': z.strictObject({
		testId: z.union([pathId, z.number().int().nonnegative()]),
		entityStatus: z.enum(['FAILING', 'DEACTIVATED']).optional(),
		pageSize: z.number().int().min(1).max(100).optional(),
		pageCursor: z.string().min(1).optional(),
	}),
	'trustCenters.get': z.strictObject({
		slugId: z.union([pathId, z.number().int().nonnegative()]),
	}),
	'trustCenters.listAccessRequests': z.strictObject({
		slugId: z.union([pathId, z.number().int().nonnegative()]),
		pageSize: z.number().int().min(1).max(100).optional(),
		pageCursor: z.string().min(1).optional(),
	}),
	'trustCenters.getAccessRequest': z.strictObject({
		slugId: z.union([pathId, z.number().int().nonnegative()]),
		accessRequestId: z.union([pathId, z.number().int().nonnegative()]),
	}),
	'trustCenters.listActivityEvents': z.strictObject({
		slugId: z.union([pathId, z.number().int().nonnegative()]),
		pageSize: z.number().int().min(1).max(100).optional(),
		pageCursor: z.string().min(1).optional(),
		eventTypesMatchesAny: z
			.array(
				z.enum([
					'PAGE_VIEW',
					'RESOURCE_DOWNLOAD',
					'RESOURCE_VIEW',
					'VIDEO_PLAY',
				]),
			)
			.optional(),
		afterDate: z.string().min(1).optional(),
		beforeDate: z.string().min(1).optional(),
	}),
	'trustCenters.listComplianceFrameworks': z.strictObject({
		slugId: z.union([pathId, z.number().int().nonnegative()]),
	}),
	'trustCenters.getControlCategories': z.strictObject({
		slugId: z.union([pathId, z.number().int().nonnegative()]),
	}),
	'trustCenters.getControlCategory': z.strictObject({
		slugId: z.union([pathId, z.number().int().nonnegative()]),
		categoryId: z.union([pathId, z.number().int().nonnegative()]),
	}),
	'trustCenters.listControls': z.strictObject({
		slugId: z.union([pathId, z.number().int().nonnegative()]),
		pageSize: z.number().int().min(1).max(100).optional(),
		pageCursor: z.string().min(1).optional(),
	}),
	'trustCenters.getControl': z.strictObject({
		slugId: z.union([pathId, z.number().int().nonnegative()]),
		controlId: z.union([pathId, z.number().int().nonnegative()]),
	}),
	'trustCenters.listDataCollected': z.strictObject({
		slugId: z.union([pathId, z.number().int().nonnegative()]),
	}),
	'trustCenters.listFaqCategories': z.strictObject({
		slugId: z.union([pathId, z.number().int().nonnegative()]),
	}),
	'trustCenters.listFaqs': z.strictObject({
		slugId: z.union([pathId, z.number().int().nonnegative()]),
	}),
	'trustCenters.getFaq': z.strictObject({
		slugId: z.union([pathId, z.number().int().nonnegative()]),
		faqId: z.union([pathId, z.number().int().nonnegative()]),
	}),
	'trustCenters.listHistoricalAccessRequests': z.strictObject({
		slugId: z.union([pathId, z.number().int().nonnegative()]),
		pageSize: z.number().int().min(1).max(100).optional(),
		pageCursor: z.string().min(1).optional(),
	}),
	'trustCenters.listResourceCategories': z.strictObject({
		slugId: z.union([pathId, z.number().int().nonnegative()]),
	}),
	'trustCenters.listSubprocessors': z.strictObject({
		slugId: z.union([pathId, z.number().int().nonnegative()]),
	}),
	'trustCenters.getSubprocessor': z.strictObject({
		slugId: z.union([pathId, z.number().int().nonnegative()]),
		subprocessorId: z.union([pathId, z.number().int().nonnegative()]),
	}),
	'trustCenters.listSubscriberGroups': z.strictObject({
		slugId: z.union([pathId, z.number().int().nonnegative()]),
		pageSize: z.number().int().min(1).max(100).optional(),
		pageCursor: z.string().min(1).optional(),
	}),
	'trustCenters.getSubscriberGroup': z.strictObject({
		slugId: z.union([pathId, z.number().int().nonnegative()]),
		subscriberGroupId: z.union([pathId, z.number().int().nonnegative()]),
	}),
	'trustCenters.listSubscribers': z.strictObject({
		slugId: z.union([pathId, z.number().int().nonnegative()]),
		pageSize: z.number().int().min(1).max(100).optional(),
		pageCursor: z.string().min(1).optional(),
		customerTrustAccountId: z.string().min(1).optional(),
	}),
	'trustCenters.getSubscriber': z.strictObject({
		slugId: z.union([pathId, z.number().int().nonnegative()]),
		subscriberId: z.union([pathId, z.number().int().nonnegative()]),
	}),
	'trustCenters.listUpdates': z.strictObject({
		slugId: z.union([pathId, z.number().int().nonnegative()]),
		pageSize: z.number().int().min(1).max(100).optional(),
		pageCursor: z.string().min(1).optional(),
		matchesTags: z.string().min(1).optional(),
	}),
	'trustCenters.getUpdate': z.strictObject({
		slugId: z.union([pathId, z.number().int().nonnegative()]),
		updateId: z.union([pathId, z.number().int().nonnegative()]),
	}),
	'trustCenters.listVideos': z.strictObject({
		slugId: z.union([pathId, z.number().int().nonnegative()]),
	}),
	'trustCenters.listViewers': z.strictObject({
		slugId: z.union([pathId, z.number().int().nonnegative()]),
		pageSize: z.number().int().min(1).max(100).optional(),
		pageCursor: z.string().min(1).optional(),
		includeRemoved: z.boolean().optional(),
	}),
	'trustCenters.getViewer': z.strictObject({
		slugId: z.union([pathId, z.number().int().nonnegative()]),
		viewerId: z.union([pathId, z.number().int().nonnegative()]),
	}),
	'users.list': z.strictObject({
		pageSize: z.number().int().min(1).max(100).optional(),
		pageCursor: z.string().min(1).optional(),
	}),
	'users.get': z.strictObject({
		userId: z.union([pathId, z.number().int().nonnegative()]),
	}),
	'vendorAlertSettings.list': z.strictObject({}),
	'vendorAlerts.list': z.strictObject({
		pageSize: z.number().int().min(1).max(100).optional(),
		pageCursor: z.string().min(1).optional(),
		search: z.string().min(1).optional(),
		statusMatchesAny: z
			.array(
				z.enum([
					'OPEN',
					'ESCALATED',
					'RESOLVED',
					'NOT_RELEVANT',
					'AUTO_RESOLVED',
				]),
			)
			.optional(),
		severityMatchesAny: z
			.array(z.enum(['CRITICAL', 'HIGH', 'MEDIUM', 'LOW']))
			.optional(),
		categoryMatchesAny: z.array(z.string().min(1)).optional(),
		typeMatchesAny: z
			.array(z.enum(['GENERAL', 'CVE', 'LEAKED_CREDENTIALS']))
			.optional(),
		vendorRiskLevelMatchesAny: z
			.array(z.enum(['CRITICAL', 'HIGH', 'MEDIUM', 'LOW', 'UNSCORED']))
			.optional(),
		orderBy: z.enum(['severity', 'status', 'creationDate']).optional(),
		orderDirection: z.enum(['asc', 'desc']).optional(),
	}),
	'vendorAlerts.get': z.strictObject({
		alertId: z.union([pathId, z.number().int().nonnegative()]),
	}),
	'vendorAssessmentTypes.list': z.strictObject({
		pageSize: z.number().int().min(1).max(100).optional(),
		pageCursor: z.string().min(1).optional(),
		status: z.enum(['ACTIVE', 'ARCHIVED']).optional(),
	}),
	'vendorAssessmentTypes.get': z.strictObject({
		assessmentTypeId: z.union([pathId, z.number().int().nonnegative()]),
	}),
	'vendorAssessmentTypes.getRules': z.strictObject({
		assessmentTypeId: z.union([pathId, z.number().int().nonnegative()]),
	}),
	'vendorCategories.list': z.strictObject({
		pageSize: z.number().int().min(1).max(100).optional(),
		pageCursor: z.string().min(1).optional(),
	}),
	'vendorCategories.get': z.strictObject({
		categoryId: z.union([pathId, z.number().int().nonnegative()]),
	}),
	'vendorCustomFields.list': z.strictObject({
		pageSize: z.number().int().min(1).max(100).optional(),
		pageCursor: z.string().min(1).optional(),
	}),
	'vendorDocumentTypes.list': z.strictObject({
		pageSize: z.number().int().min(1).max(100).optional(),
		pageCursor: z.string().min(1).optional(),
	}),
	'vendorQuestionnaires.list': z.strictObject({
		pageSize: z.number().int().min(1).max(100).optional(),
		pageCursor: z.string().min(1).optional(),
	}),
	'vendorRiskAttributes.list': z.strictObject({
		pageSize: z.number().int().min(1).max(100).optional(),
		pageCursor: z.string().min(1).optional(),
	}),
	'vendorSecurityIncidentAlerts.list': z.strictObject({
		pageSize: z.number().int().min(1).max(100).optional(),
		pageCursor: z.string().min(1).optional(),
		q: z.string().min(1).optional(),
		vendorIdMatchesAny: z.array(z.string().min(1)).min(1).optional(),
		resolutionStateMatchesAny: z
			.array(z.enum(['OPEN', 'RESOLVED']))
			.min(1)
			.optional(),
		confirmationStatusMatchesAny: z
			.array(z.enum(['POTENTIAL', 'CONFIRMED', 'SUSPECTED']))
			.min(1)
			.optional(),
		impactSeverityMatchesAny: z
			.array(z.enum(['UNSPECIFIED', 'CRITICAL', 'HIGH', 'MEDIUM', 'LOW']))
			.min(1)
			.optional(),
		dataLeakSeverityMatchesAny: z
			.array(z.enum(['UNSPECIFIED', 'CRITICAL', 'HIGH', 'MEDIUM', 'LOW']))
			.min(1)
			.optional(),
		sort: z
			.enum([
				'creationDate',
				'impactSeverity',
				'resolutionState',
				'confirmationStatus',
			])
			.optional(),
		direction: z.enum(['asc', 'desc']).optional(),
	}),
	'vendorSecurityIncidentAlerts.get': z.strictObject({
		alertId: z.union([pathId, z.number().int().nonnegative()]),
	}),
	'vendors.list': z.strictObject({
		pageSize: z.number().int().min(1).max(100).optional(),
		pageCursor: z.string().min(1).optional(),
		name: z.string().min(1).optional(),
		websiteUrl: z.string().min(1).optional(),
		statusMatchesAny: z
			.array(z.enum(['MANAGED', 'ARCHIVED', 'IN_PROCUREMENT']))
			.optional(),
	}),
	'vendors.get': z.strictObject({
		vendorId: z.union([pathId, z.number().int().nonnegative()]),
	}),
	'vendors.listAssessments': z.strictObject({
		vendorId: z.union([pathId, z.number().int().nonnegative()]),
		pageSize: z.number().int().min(1).max(100).optional(),
		pageCursor: z.string().min(1).optional(),
		typeIdMatchesAny: z.array(z.string().min(1)).optional(),
		statusMatchesAny: z
			.array(z.enum(['NOT_STARTED', 'IN_PROGRESS', 'COMPLETED']))
			.optional(),
	}),
	'vendors.getAssessment': z.strictObject({
		vendorId: z.union([pathId, z.number().int().nonnegative()]),
		assessmentId: z.union([pathId, z.number().int().nonnegative()]),
	}),
	'vendors.listAssessmentQuestions': z.strictObject({
		vendorId: z.union([pathId, z.number().int().nonnegative()]),
		assessmentId: z.union([pathId, z.number().int().nonnegative()]),
		pageSize: z.number().int().min(1).max(100).optional(),
		pageCursor: z.string().min(1).optional(),
		onlyFlagged: z.boolean().optional(),
		searchQuery: z.string().min(1).optional(),
		questionId: z.string().min(1).optional(),
	}),
	'vendors.listDocuments': z.strictObject({
		vendorId: z.union([pathId, z.number().int().nonnegative()]),
		pageSize: z.number().int().min(1).max(100).optional(),
		pageCursor: z.string().min(1).optional(),
	}),
	'vendors.listFourthParties': z.strictObject({
		vendorId: z.union([pathId, z.number().int().nonnegative()]),
		pageSize: z.number().int().min(1).max(100).optional(),
		pageCursor: z.string().min(1).optional(),
	}),
	'vendors.listSecurityReviews': z.strictObject({
		vendorId: z.union([pathId, z.number().int().nonnegative()]),
		pageSize: z.number().int().min(1).max(100).optional(),
		pageCursor: z.string().min(1).optional(),
	}),
	'vendors.getSecurityReview': z.strictObject({
		vendorId: z.union([pathId, z.number().int().nonnegative()]),
		securityReviewId: z.union([pathId, z.number().int().nonnegative()]),
	}),
	'vendors.getSecurityReviewDocuments': z.strictObject({
		vendorId: z.union([pathId, z.number().int().nonnegative()]),
		securityReviewId: z.union([pathId, z.number().int().nonnegative()]),
		pageSize: z.number().int().min(1).max(100).optional(),
		pageCursor: z.string().min(1).optional(),
	}),
	'contracts.upload': z.strictObject({
		body: z.strictObject({
			file: binaryFile,
			executedDate: z.string().min(1).optional(),
			accountId: z.string().min(1).optional(),
			externalId: z.string().min(1).optional(),
		}),
	}),
	'contracts.delete': z.strictObject({
		contractId: z.union([pathId, z.number().int().nonnegative()]),
	}),
	'controls.createCustomControl': z.strictObject({
		body: z.strictObject({
			externalId: z.string().min(1),
			name: z.string().min(1).nullable(),
			description: z.string().min(1),
			effectiveDate: z.string().min(1),
			domain: z.enum([
				'ARTIFICIAL_&_AUTONOMOUS_TECHNOLOGY',
				'ASSET_MANAGEMENT',
				'BUSINESS_CONTINUITY_&_DISASTER_RECOVERY',
				'CAPACITY_&_PERFORMANCE_PLANNING',
				'CHANGE_MANAGEMENT',
				'CLOUD_SECURITY',
				'COMPLIANCE',
				'CONFIGURATION_MANAGEMENT',
				'CONTINUOUS_MONITORING',
				'CRYPTOGRAPHIC_PROTECTIONS',
				'DATA_CLASSIFICATION_&_HANDLING',
				'EMBEDDED_TECHNOLOGY',
				'ENDPOINT_SECURITY',
				'HUMAN_RESOURCES_SECURITY',
				'IDENTIFICATION_&_AUTHENTICATION',
				'INCIDENT_RESPONSE',
				'INFORMATION_ASSURANCE',
				'MAINTENANCE',
				'MOBILE_DEVICE_MANAGEMENT',
				'NETWORK SECURITY',
				'PHYSICAL_&_ENVIRONMENTAL_SECURITY',
				'PRIVACY',
				'PROJECT_&_RESOURCE MANAGEMENT',
				'RISK_MANAGEMENT',
				'SECURE_ENGINEERING_&_ARCHITECTURE',
				'SECURITY_AWARENESS_&_TRAINING',
				'SECURITY_OPERATIONS',
				'SECURITY_&_PRIVACY_GOVERNANCE',
				'TECHNOLOGY_DEVELOPMENT_&_ACQUISITION',
				'THIRD-PARTY_MANAGEMENT',
				'THREAT_MANAGEMENT',
				'VULNERABILITY_&_PATCH_MANAGEMENT',
				'WEB_SECURITY',
				'ADMINISTRATIVE',
				'PHYSICAL',
				'TECHNICAL',
				'BASIC',
				'DERIVED',
			]),
			sections: z
				.array(
					z.strictObject({
						frameworkId: z.union([
							z.enum([
								'AU_E_8',
								'AWS_FTR',
								'CCPA',
								'CIS_V8',
								'CPS_234',
								'DORA',
								'FEDRAMP',
								'GDPR',
								'HIPAA',
								'HITRUST_E1',
								'ISO_27001',
								'ISO_27001_2022',
								'ISO_27017',
								'ISO_27018',
								'ISO_27701',
								'ISO_42001',
								'ISO_9001',
								'MSFT_SSPA',
								'MVSP',
								'NIS_2D',
								'NIST_171',
								'NIST_171_R3',
								'NIST_53',
								'NIST_AI_RMF',
								'NIST_CSF',
								'NIST_CSF_2',
								'OFDSS',
								'PCI_SAQ_A',
								'PCI_SAQ_A_EP',
								'PCI_SAQ_D_MERCHANT',
								'PCI_SAQ_D_SP',
								'PCI_DDS_4',
								'SOC_2',
								'SOX_ITGC',
								'UK_CYBER_ESSENTIALS',
								'US_DATA_PRIVACY',
							]),
							z.string().min(1),
						]),
						sectionId: z.string().min(1),
					}),
				)
				.optional()
				.nullable(),
			role: z.enum(['BOTH', 'CONTROLLER', 'PROCESSOR']).optional().nullable(),
			customFields: z
				.array(
					z.strictObject({
						label: z.string().min(1),
						value: z.union([z.string(), z.array(z.string())]),
					}),
				)
				.optional(),
		}),
	}),
	'controls.addFromLibrary': z.strictObject({
		body: z.strictObject({ controlId: z.string().min(1) }),
	}),
	'controls.updateMetadata': z.strictObject({
		controlId: z.union([pathId, z.number().int().nonnegative()]),
		body: z.strictObject({
			implementationDetails: z.string().min(1).optional(),
			name: z.string().min(1).optional(),
			externalId: z.string().min(1).optional(),
			description: z.string().min(1).optional(),
			domain: z
				.enum([
					'ARTIFICIAL_&_AUTONOMOUS_TECHNOLOGY',
					'ASSET_MANAGEMENT',
					'BUSINESS_CONTINUITY_&_DISASTER_RECOVERY',
					'CAPACITY_&_PERFORMANCE_PLANNING',
					'CHANGE_MANAGEMENT',
					'CLOUD_SECURITY',
					'COMPLIANCE',
					'CONFIGURATION_MANAGEMENT',
					'CONTINUOUS_MONITORING',
					'CRYPTOGRAPHIC_PROTECTIONS',
					'DATA_CLASSIFICATION_&_HANDLING',
					'EMBEDDED_TECHNOLOGY',
					'ENDPOINT_SECURITY',
					'HUMAN_RESOURCES_SECURITY',
					'IDENTIFICATION_&_AUTHENTICATION',
					'INCIDENT_RESPONSE',
					'INFORMATION_ASSURANCE',
					'MAINTENANCE',
					'MOBILE_DEVICE_MANAGEMENT',
					'NETWORK SECURITY',
					'PHYSICAL_&_ENVIRONMENTAL_SECURITY',
					'PRIVACY',
					'PROJECT_&_RESOURCE MANAGEMENT',
					'RISK_MANAGEMENT',
					'SECURE_ENGINEERING_&_ARCHITECTURE',
					'SECURITY_AWARENESS_&_TRAINING',
					'SECURITY_OPERATIONS',
					'SECURITY_&_PRIVACY_GOVERNANCE',
					'TECHNOLOGY_DEVELOPMENT_&_ACQUISITION',
					'THIRD-PARTY_MANAGEMENT',
					'THREAT_MANAGEMENT',
					'VULNERABILITY_&_PATCH_MANAGEMENT',
					'WEB_SECURITY',
					'ADMINISTRATIVE',
					'PHYSICAL',
					'TECHNICAL',
					'BASIC',
					'DERIVED',
				])
				.optional(),
			note: z.string().min(1).optional(),
			customFields: z
				.array(
					z.strictObject({
						label: z.string().min(1),
						value: z.union([z.string(), z.array(z.string())]),
					}),
				)
				.optional(),
		}),
	}),
	'controls.delete': z.strictObject({
		controlId: z.union([pathId, z.number().int().nonnegative()]),
	}),
	'controls.addDocumentToControl': z.strictObject({
		controlId: z.union([pathId, z.number().int().nonnegative()]),
		body: z.strictObject({ documentId: z.string().min(1) }),
	}),
	'controls.addTestToControl': z.strictObject({
		controlId: z.union([pathId, z.number().int().nonnegative()]),
		body: z.strictObject({ testId: z.string().min(1) }),
	}),
	'controls.deleteDocument': z.strictObject({
		controlId: z.union([pathId, z.number().int().nonnegative()]),
		documentId: z.union([pathId, z.number().int().nonnegative()]),
	}),
	'controls.setOwner': z.strictObject({
		controlId: z.union([pathId, z.number().int().nonnegative()]),
		body: z.strictObject({ userId: z.string().min(1).nullable() }),
	}),
	'controls.deleteTest': z.strictObject({
		controlId: z.union([pathId, z.number().int().nonnegative()]),
		testId: z.union([pathId, z.number().int().nonnegative()]),
	}),
	'customerTrust.createAccount': z.strictObject({
		body: z.strictObject({
			name: z.string().min(1),
			emailDomain: z.string().min(1),
			ndaDetails: z
				.strictObject({ markNdaNotRequired: z.boolean() })
				.optional(),
			accessConfig: z
				.strictObject({
					autoApprovalEnabled: z.boolean(),
					grantAccessOption: z
						.enum(['INCLUDE_EVERYTHING_REQUESTED', 'INCLUDE_ONLY_CONFIGURED'])
						.optional()
						.nullable(),
					tagsByCategory: z
						.array(
							z.strictObject({
								categoryId: z.string().min(1),
								tagIds: z.array(z.string().min(1)),
							}),
						)
						.optional(),
				})
				.optional(),
			customFields: z
				.array(
					z.strictObject({
						label: z.string().min(1),
						value: z.union([z.string(), z.array(z.string())]),
					}),
				)
				.optional(),
			revenueOverrides: z
				.array(
					z.strictObject({
						fieldMappingId: z.string().min(1),
						value: z.number().nullable(),
					}),
				)
				.optional(),
			tagsByCategory: z
				.array(
					z.strictObject({
						categoryId: z.string().min(1),
						tagIds: z.array(z.string().min(1)),
					}),
				)
				.optional(),
		}),
	}),
	'customerTrust.deleteAccount': z.strictObject({
		accountId: z.union([pathId, z.number().int().nonnegative()]),
	}),
	'customerTrust.updateAccount': z.strictObject({
		accountId: z.union([pathId, z.number().int().nonnegative()]),
		body: z.strictObject({
			name: z.string().min(1).optional(),
			emailDomain: z.string().min(1).optional(),
			customFields: z
				.array(
					z.strictObject({
						label: z.string().min(1),
						value: z.union([z.string(), z.array(z.string())]),
					}),
				)
				.optional(),
			revenueOverrides: z
				.array(
					z.strictObject({
						fieldMappingId: z.string().min(1),
						value: z.number().nullable(),
					}),
				)
				.optional(),
			tagsByCategory: z
				.array(
					z.strictObject({
						categoryId: z.string().min(1),
						tagIds: z.array(z.string().min(1)),
					}),
				)
				.optional(),
		}),
	}),
	'customerTrust.createDeletionRequest': z.strictObject({
		body: z.strictObject({ email: z.string().min(1) }),
	}),
	'customerTrust.createQuestionnaireExport': z.strictObject({
		body: z.strictObject({
			questionnaireId: z.string().min(1),
			format: z.enum(['original', 'csv']),
		}),
	}),
	'customerTrust.getQuestionnaireExport': z.strictObject({
		id: z.union([pathId, z.number().int().nonnegative()]),
	}),
	'customerTrust.createFileQuestionnaire': z.strictObject({
		body: z.strictObject({
			file: binaryFile,
			displayName: z.string().min(1),
			ownerAssignment: z.string().min(1).optional(),
			approverAssignment: z.string().min(1).optional(),
			description: z.string().min(1).optional(),
			companyUrl: z.string().min(1).optional(),
			dueDate: z.string().min(1).optional(),
			customerTrustAccountId: z.string().min(1).optional(),
			includeUntaggedEntitiesForCategoryIds: z.string().min(1).optional(),
			metadata: z.string().min(1).optional(),
			tagAndCategoryIds: z.string().min(1).optional(),
		}),
	}),
	'customerTrust.createWebsiteQuestionnaire': z.strictObject({
		body: z.strictObject({
			displayName: z.string().min(1),
			url: z.string().min(1),
			ownerAssignment: z
				.strictObject({ type: z.enum(['User', 'Team']), id: z.string().min(1) })
				.optional(),
			approverAssignment: z
				.strictObject({ type: z.enum(['User', 'Team']), id: z.string().min(1) })
				.optional(),
			companyUrl: z.string().min(1).optional(),
			customerTrustAccountId: z.string().min(1).optional(),
			description: z.string().min(1).optional(),
			dueDate: z.string().min(1).optional(),
			metadata: z
				.array(
					z.strictObject({ key: z.string().min(1), value: z.string().min(1) }),
				)
				.optional(),
			includeUntaggedEntitiesForCategoryIds: z
				.array(z.string().min(1))
				.optional(),
			tagAndCategoryIds: z
				.array(
					z.strictObject({
						categoryId: z.string().min(1),
						tagId: z.string().min(1),
					}),
				)
				.optional(),
		}),
	}),
	'customerTrust.deleteQuestionnaire': z.strictObject({
		questionnaireId: z.union([pathId, z.number().int().nonnegative()]),
	}),
	'customerTrust.updateQuestionnaire': z.strictObject({
		questionnaireId: z.union([pathId, z.number().int().nonnegative()]),
		body: z.strictObject({
			displayName: z.string().min(1).optional(),
			dueDate: z.string().min(1).optional().nullable(),
			status: z
				.enum([
					'IN_PROGRESS',
					'IN_REVIEW',
					'READY_FOR_REVIEW',
					'WAITING_ON_ANSWERS',
					'ON_HOLD',
					'NO_LONGER_NEEDED',
				])
				.optional(),
			ownerAssignment: z
				.strictObject({ type: z.enum(['User', 'Team']), id: z.string().min(1) })
				.optional()
				.nullable(),
			approverAssignment: z
				.strictObject({ type: z.enum(['User', 'Team']), id: z.string().min(1) })
				.optional()
				.nullable(),
			metadata: z
				.array(
					z.strictObject({ key: z.string().min(1), value: z.string().min(1) }),
				)
				.optional(),
			tagAndCategoryIds: z
				.array(
					z.strictObject({
						categoryId: z.string().min(1),
						tagId: z.string().min(1),
					}),
				)
				.optional(),
		}),
	}),
	'customerTrust.approveQuestionnaire': z.strictObject({
		questionnaireId: z.union([pathId, z.number().int().nonnegative()]),
		body: z.strictObject({ statusChangeMessage: z.string().min(1).optional() }),
	}),
	'customerTrust.completeQuestionnaire': z.strictObject({
		questionnaireId: z.union([pathId, z.number().int().nonnegative()]),
		body: z.strictObject({
			shouldSyncApprovedToAnswerLibrary: z.boolean().optional(),
		}),
	}),
	'customerTrust.updateQuestionnaireResponseContent': z.strictObject({
		questionnaireId: z.union([pathId, z.number().int().nonnegative()]),
		responseId: z.union([pathId, z.number().int().nonnegative()]),
		body: z.strictObject({
			answerPartsValues: z.record(z.string(), z.unknown()),
		}),
	}),
	'customerTrust.updateQuestionnaireResponseOwner': z.strictObject({
		questionnaireId: z.union([pathId, z.number().int().nonnegative()]),
		responseId: z.union([pathId, z.number().int().nonnegative()]),
		body: z.strictObject({
			ownerAssignment: z
				.strictObject({ type: z.enum(['User', 'Team']), id: z.string().min(1) })
				.nullable(),
		}),
	}),
	'customerTrust.addTagCategoryProductContext': z.strictObject({
		tagCategoryId: z.union([pathId, z.number().int().nonnegative()]),
		body: z.strictObject({
			productContextId: z.enum([
				'EXTERNAL_TRUST_CENTER',
				'DOCUMENT_SHARING',
				'CONTROL_SHARING',
			]),
		}),
	}),
	'customerTrust.removeTagCategoryProductContext': z.strictObject({
		tagCategoryId: z.union([pathId, z.number().int().nonnegative()]),
		productContextId: z.enum([
			'EXTERNAL_TRUST_CENTER',
			'DOCUMENT_SHARING',
			'CONTROL_SHARING',
		]),
	}),
	'discoveredVendors.addToManaged': z.strictObject({
		discoveredVendorId: z.union([pathId, z.number().int().nonnegative()]),
	}),
	'documents.create': z.strictObject({
		body: z.strictObject({
			title: z.string().min(1),
			description: z.string().min(1),
			timeSensitivity: z.enum(['MOST_RECENT', 'DURING_AUDIT_WINDOW']),
			cadence: z.enum(['P0D', 'P1D', 'P1W', 'P1M', 'P3M', 'P6M', 'P1Y', 'P2Y']),
			reminderWindow: z.enum(['P0D', 'P1D', 'P1W', 'P1M', 'P3M']),
			isSensitive: z.boolean(),
		}),
	}),
	'documents.delete': z.strictObject({
		documentId: z.union([pathId, z.number().int().nonnegative()]),
	}),
	'documents.evaluateDocument': z.strictObject({
		documentId: z.union([pathId, z.number().int().nonnegative()]),
	}),
	'documents.createLink': z.strictObject({
		documentId: z.union([pathId, z.number().int().nonnegative()]),
		body: z.strictObject({
			url: z.string().min(1),
			title: z.string().min(1),
			description: z.string().min(1).optional().nullable(),
			effectiveDate: z.string().min(1).optional().nullable(),
		}),
	}),
	'documents.deleteLink': z.strictObject({
		documentId: z.union([pathId, z.number().int().nonnegative()]),
		linkId: z.union([pathId, z.number().int().nonnegative()]),
	}),
	'documents.setOwner': z.strictObject({
		documentId: z.union([pathId, z.number().int().nonnegative()]),
		body: z.strictObject({ userId: z.string().min(1).nullable() }),
	}),
	'documents.submitCollection': z.strictObject({
		documentId: z.union([pathId, z.number().int().nonnegative()]),
	}),
	'documents.uploadFile': z.strictObject({
		documentId: z.union([pathId, z.number().int().nonnegative()]),
		body: z.strictObject({
			file: binaryFile,
			effectiveAtDate: z.string().min(1).optional(),
			description: z.string().min(1).optional(),
		}),
	}),
	'documents.deleteFile': z.strictObject({
		documentId: z.union([pathId, z.number().int().nonnegative()]),
		uploadedFileId: z.union([pathId, z.number().int().nonnegative()]),
	}),
	'documents.getUploadedFileMedia': z.strictObject({
		documentId: z.union([pathId, z.number().int().nonnegative()]),
		uploadedFileId: z.union([pathId, z.number().int().nonnegative()]),
	}),
	'eventLogs.list': z.strictObject({
		pageSize: z.number().int().min(1).max(100).optional(),
		pageCursor: z.string().min(1).optional(),
		startDate: z.string().min(1).optional(),
	}),
	'frameworks.createControlsExport': z.strictObject({
		body: z.strictObject({
			frameworkId: z.string().min(1),
			includeEvidenceStatus: z.boolean().optional(),
		}),
	}),
	'frameworks.getControlsExport': z.strictObject({
		exportId: z.union([pathId, z.number().int().nonnegative()]),
	}),
	'frameworks.deleteCustomFramework': z.strictObject({
		frameworkId: z.union([pathId, z.number().int().nonnegative()]),
	}),
	'frameworks.reactivateFramework': z.strictObject({
		frameworkId: z.union([pathId, z.number().int().nonnegative()]),
	}),
	'frameworks.snoozeFramework': z.strictObject({
		frameworkId: z.union([pathId, z.number().int().nonnegative()]),
		body: z.strictObject({ snoozedUntilDate: z.string().min(1) }),
	}),
	'frameworks.setVariant': z.strictObject({
		frameworkId: z.union([pathId, z.number().int().nonnegative()]),
		body: z.strictObject({ variantIds: z.array(z.string().min(1)) }),
	}),
	'groups.create': z.strictObject({
		body: z.strictObject({
			pointOfContactEmail: z.string().min(1).optional().nullable(),
			description: z.string().min(1).optional().nullable(),
			name: z.string().min(1),
		}),
	}),
	'groups.importIdpGroups': z.strictObject({
		body: z.strictObject({ idpGroupIds: z.array(z.string().min(1)).min(1) }),
	}),
	'groups.update': z.strictObject({
		groupId: z.union([pathId, z.number().int().nonnegative()]),
		body: z.strictObject({
			pointOfContactEmail: z.string().min(1).optional().nullable(),
			description: z.string().min(1).optional().nullable(),
			name: z.string().min(1).optional(),
		}),
	}),
	'groups.delete': z.strictObject({
		groupId: z.union([pathId, z.number().int().nonnegative()]),
	}),
	'groups.addPeopleToGroup': z.strictObject({
		groupId: z.union([pathId, z.number().int().nonnegative()]),
		body: z.strictObject({
			updates: z.array(z.strictObject({ id: z.string().min(1) })).min(1),
		}),
	}),
	'groups.addPersonToGroup': z.strictObject({
		groupId: z.union([pathId, z.number().int().nonnegative()]),
		body: z.strictObject({ id: z.string().min(1) }),
	}),
	'groups.removePersonFromGroup': z.strictObject({
		groupId: z.union([pathId, z.number().int().nonnegative()]),
		personId: z.union([pathId, z.number().int().nonnegative()]),
	}),
	'groups.removePeopleFromGroup': z.strictObject({
		groupId: z.union([pathId, z.number().int().nonnegative()]),
		body: z.strictObject({
			updates: z.array(z.strictObject({ id: z.string().min(1) })).min(1),
		}),
	}),
	'integrations.updateResources': z.strictObject({
		integrationId: z.union([pathId, z.number().int().nonnegative()]),
		resourceKind: pathId,
		body: z.strictObject({
			updates: z
				.array(
					z.strictObject({
						id: z.string().min(1),
						ownerId: z.string().min(1).optional(),
						description: z.string().min(1).optional(),
						inScope: z.boolean().optional(),
					}),
				)
				.min(1),
		}),
	}),
	'integrations.listResources': z.strictObject({
		integrationId: z.union([pathId, z.number().int().nonnegative()]),
		resourceKind: pathId,
		connectionId: z.string().min(1).optional(),
		hasDescription: z.boolean().optional(),
		hasOwner: z.boolean().optional(),
		isInScope: z.boolean().optional(),
		pageSize: z.number().int().min(1).max(100).optional(),
		pageCursor: z.string().min(1).optional(),
	}),
	'integrations.updateResource': z.strictObject({
		integrationId: z.union([pathId, z.number().int().nonnegative()]),
		resourceKind: pathId,
		resourceId: z.union([pathId, z.number().int().nonnegative()]),
		body: z.strictObject({
			inScope: z.boolean().optional(),
			description: z.string().min(1).optional(),
			ownerId: z.string().min(1).optional(),
		}),
	}),
	'integrations.getResource': z.strictObject({
		integrationId: z.union([pathId, z.number().int().nonnegative()]),
		resourceKind: pathId,
		resourceId: z.union([pathId, z.number().int().nonnegative()]),
	}),
	'knowledgeBase.createAnswerLibraryEntry': z.strictObject({
		body: z.strictObject({
			question: z.string().min(1),
			answer: z.string().min(1),
			ownerAssignment: z
				.strictObject({ type: z.enum(['User']), id: z.string().min(1) })
				.optional(),
			expirationDate: z.string().min(1).optional(),
			tags: z
				.array(
					z.strictObject({
						categoryId: z.string().min(1),
						tagId: z.string().min(1),
					}),
				)
				.optional(),
		}),
	}),
	'knowledgeBase.updateAnswerLibraryEntry': z.strictObject({
		id: z.union([pathId, z.number().int().nonnegative()]),
		body: z.strictObject({
			question: z.string().min(1).optional(),
			answer: z.string().min(1).optional(),
			ownerAssignment: z
				.strictObject({ type: z.enum(['User']), id: z.string().min(1) })
				.optional()
				.nullable(),
			expirationDate: z.string().min(1).optional().nullable(),
			tags: z
				.array(
					z.strictObject({
						categoryId: z.string().min(1),
						tagId: z.string().min(1),
					}),
				)
				.optional(),
		}),
	}),
	'knowledgeBase.deleteAnswerLibraryEntry': z.strictObject({
		id: z.union([pathId, z.number().int().nonnegative()]),
	}),
	'knowledgeBase.verifyAnswerLibraryEntry': z.strictObject({
		id: z.union([pathId, z.number().int().nonnegative()]),
		body: z
			.strictObject({ expirationDate: z.string().min(1).optional() })
			.optional(),
	}),
	'knowledgeBase.listResources': z.strictObject({
		pageSize: z.number().int().min(1).max(100).optional(),
		pageCursor: z.string().min(1).optional(),
		q: z.string().min(1).optional(),
		typeMatchesAny: z.array(z.enum(['FILE', 'URL'])).optional(),
		lastUpdatedAfter: z.string().min(1).optional(),
		lastUpdatedBefore: z.string().min(1).optional(),
		matchesTags: z.string().min(1).optional(),
		expiresBefore: z.string().min(1).optional(),
		expiresAfter: z.string().min(1).optional(),
	}),
	'knowledgeBase.createDocumentResource': z.strictObject({
		body: z.strictObject({
			file: binaryFile,
			title: z.string().min(1),
			description: z.string().min(1).optional(),
			ownerAssignment: z.string().min(1).optional(),
			customerVisibility: z.string().min(1).optional(),
			downloadPermission: z.string().min(1).optional(),
			isUsedInQuestionnaires: z.string().min(1).optional(),
			expirationDate: z.string().min(1).optional(),
			tags: z.string().min(1).optional(),
			categoryId: z.string().min(1).optional(),
		}),
	}),
	'knowledgeBase.updateDocumentResource': z.strictObject({
		id: z.union([pathId, z.number().int().nonnegative()]),
		body: z.strictObject({
			title: z.string().min(1).optional(),
			description: z.string().min(1).optional().nullable(),
			ownerAssignment: z
				.strictObject({ type: z.enum(['User']), id: z.string().min(1) })
				.optional()
				.nullable(),
			customerVisibility: z
				.enum(['PRIVATE', 'SHAREABLE', 'REQUEST_ACCESS', 'PUBLIC'])
				.optional(),
			downloadPermission: z.enum(['VIEW_ONLY', 'VIEW_AND_DOWNLOAD']).optional(),
			isUsedInQuestionnaires: z.boolean().optional(),
			expirationDate: z.string().min(1).optional().nullable(),
			tags: z
				.array(
					z.strictObject({
						categoryId: z.string().min(1),
						tagId: z.string().min(1),
					}),
				)
				.optional(),
			categoryId: z.string().min(1).optional().nullable(),
		}),
	}),
	'knowledgeBase.replaceDocumentResourceFile': z.strictObject({
		id: z.union([pathId, z.number().int().nonnegative()]),
		body: z.strictObject({ file: binaryFile }),
	}),
	'knowledgeBase.createWebpageResource': z.strictObject({
		body: z.strictObject({
			title: z.string().min(1),
			url: z.string().min(1),
			description: z.string().min(1).optional(),
			ownerAssignment: z
				.strictObject({ type: z.enum(['User']), id: z.string().min(1) })
				.optional(),
			customerVisibility: z
				.enum(['PRIVATE', 'SHAREABLE', 'REQUEST_ACCESS', 'PUBLIC'])
				.optional(),
			includeSubPages: z.boolean().optional(),
			isUsedInQuestionnaires: z.boolean().optional(),
			expirationDate: z.string().min(1).optional(),
			tags: z
				.array(
					z.strictObject({
						categoryId: z.string().min(1),
						tagId: z.string().min(1),
					}),
				)
				.optional(),
			categoryId: z.string().min(1).optional().nullable(),
		}),
	}),
	'knowledgeBase.updateWebpageResource': z.strictObject({
		id: z.union([pathId, z.number().int().nonnegative()]),
		body: z.strictObject({
			title: z.string().min(1).optional(),
			description: z.string().min(1).optional().nullable(),
			ownerAssignment: z
				.strictObject({ type: z.enum(['User']), id: z.string().min(1) })
				.optional()
				.nullable(),
			customerVisibility: z
				.enum(['PRIVATE', 'SHAREABLE', 'REQUEST_ACCESS', 'PUBLIC'])
				.optional(),
			includeSubPages: z.boolean().optional(),
			isUsedInQuestionnaires: z.boolean().optional(),
			expirationDate: z.string().min(1).optional().nullable(),
			tags: z
				.array(
					z.strictObject({
						categoryId: z.string().min(1),
						tagId: z.string().min(1),
					}),
				)
				.optional(),
			categoryId: z.string().min(1).optional().nullable(),
		}),
	}),
	'knowledgeBase.getResource': z.strictObject({
		id: z.union([pathId, z.number().int().nonnegative()]),
	}),
	'knowledgeBase.deleteResource': z.strictObject({
		id: z.union([pathId, z.number().int().nonnegative()]),
	}),
	'knowledgeBase.verifyResource': z.strictObject({
		id: z.union([pathId, z.number().int().nonnegative()]),
		body: z
			.strictObject({ expirationDate: z.string().min(1).optional() })
			.optional(),
	}),
	'organization.updateCompanyProfile': z.strictObject({
		body: z.strictObject({
			displayName: z.string().min(1).optional(),
			legalName: z.string().min(1).optional(),
			mailingAddress: z.string().min(1).optional(),
			telephone: z.string().min(1).optional(),
			websiteUrl: z.string().min(1).optional(),
			USCompany: z.boolean().optional(),
			companySize: z
				.enum([
					'1-20',
					'21-50',
					'51-100',
					'101-200',
					'201-400',
					'401-750',
					'751-1000',
					'1001-2000',
					'2001-5000',
					'5001-10000',
					'10001-25000',
					'25001-50000',
					'50001+',
				])
				.optional(),
			operatingRegions: z
				.array(
					z.enum([
						'north-america',
						'europe',
						'apac',
						'latam',
						'mena',
						'africa',
					]),
				)
				.optional(),
			workplaceTypes: z
				.array(z.enum(['company-office', 'coworking', 'home']))
				.optional(),
			physicalDataCenters: z.boolean().optional(),
			boardOfDirectors: z.boolean().optional(),
			portableDevices: z.boolean().optional(),
			externalSupport: z.boolean().optional(),
			sensitiveDataTypes: z
				.array(z.enum(['pci', 'pii', 'phi', 'financial']))
				.optional(),
		}),
	}),
	'people.importReportingManagers': z.strictObject({
		body: z.strictObject({ file: binaryFile }),
	}),
	'people.markAsNotPeople': z.strictObject({
		body: z.strictObject({
			updates: z
				.array(
					z.strictObject({ reason: z.string().min(1), id: z.string().min(1) }),
				)
				.min(1),
		}),
	}),
	'people.markAsPeople': z.strictObject({
		body: z.strictObject({
			updates: z.array(z.strictObject({ id: z.string().min(1) })).min(1),
		}),
	}),
	'people.offboardPeople': z.strictObject({
		body: z.strictObject({
			updates: z
				.array(
					z.strictObject({
						acknowledgerId: z.string().min(1),
						id: z.string().min(1),
					}),
				)
				.min(1),
		}),
	}),
	'people.updatePerson': z.strictObject({
		personId: z.union([pathId, z.number().int().nonnegative()]),
		body: z.strictObject({
			name: z
				.strictObject({ last: z.string().min(1), first: z.string().min(1) })
				.optional(),
			employment: z
				.strictObject({ startDate: z.string().min(1).optional() })
				.optional(),
		}),
	}),
	'people.clearLeaveForPerson': z.strictObject({
		personId: z.union([pathId, z.number().int().nonnegative()]),
	}),
	'people.setLeaveForPerson': z.strictObject({
		personId: z.union([pathId, z.number().int().nonnegative()]),
		body: z.strictObject({
			endDate: z.string().min(1).nullable(),
			startDate: z.string().min(1),
		}),
	}),
	'personnelNotificationSettings.updateSettings': z.strictObject({
		body: z.strictObject({
			frequency: z.enum(['DAILY', 'NEVER', 'WEEKLY']).optional(),
			channels: z.array(z.enum(['EMAIL', 'SLACK'])).optional(),
		}),
	}),
	'riskScenarios.create': z.strictObject({
		body: z.strictObject({
			description: z.string().min(1),
			detailedDescription: z.string().min(1).optional(),
			riskId: z.string().min(1).optional(),
			isSensitive: z.boolean().optional(),
			likelihood: z.number().int().optional(),
			impact: z.number().int().optional(),
			residualLikelihood: z.number().int().optional(),
			residualImpact: z.number().int().optional(),
			categories: z.array(z.string().min(1)).optional(),
			ciaCategories: z
				.array(z.enum(['Confidentiality', 'Integrity', 'Availability']))
				.optional(),
			treatment: z.enum(['Mitigate', 'Transfer', 'Avoid', 'Accept']).optional(),
			owner: z.string().min(1).optional(),
			ownerAssignment: z
				.strictObject({ type: z.enum(['USER', 'TEAM']), id: z.string().min(1) })
				.optional(),
			note: z.string().min(1).optional(),
			riskRegister: z.string().min(1).optional(),
			customFields: z
				.array(
					z.strictObject({
						label: z.string().min(1),
						value: z.union([z.string(), z.array(z.string())]),
					}),
				)
				.optional(),
			type: z.enum(['Risk Scenario', 'Enterprise Risk']).optional(),
			identificationDate: z.string().min(1).optional(),
		}),
	}),
	'riskScenarios.update': z.strictObject({
		riskScenarioId: z.union([pathId, z.number().int().nonnegative()]),
		body: z.strictObject({
			description: z.string().min(1).optional(),
			detailedDescription: z.string().min(1).optional(),
			isSensitive: z.boolean().optional(),
			likelihood: z.number().int().optional(),
			impact: z.number().int().optional(),
			residualLikelihood: z.number().int().optional(),
			residualImpact: z.number().int().optional(),
			categories: z.array(z.string().min(1)).optional(),
			ciaCategories: z
				.array(z.enum(['Confidentiality', 'Integrity', 'Availability']))
				.optional(),
			treatment: z.enum(['Mitigate', 'Transfer', 'Avoid', 'Accept']).optional(),
			owner: z.string().min(1).optional().nullable(),
			ownerAssignment: z
				.strictObject({ type: z.enum(['USER', 'TEAM']), id: z.string().min(1) })
				.optional()
				.nullable(),
			note: z.string().min(1).optional(),
			riskRegister: z.string().min(1).optional(),
			customFields: z
				.array(
					z.strictObject({
						label: z.string().min(1),
						value: z.union([z.string(), z.array(z.string())]),
					}),
				)
				.optional(),
			type: z.enum(['Risk Scenario', 'Enterprise Risk']).optional(),
			identificationDate: z.string().min(1).optional(),
		}),
	}),
	'riskScenarios.archive': z.strictObject({
		riskScenarioId: z.union([pathId, z.number().int().nonnegative()]),
	}),
	'riskScenarios.cancelRiskScenarioApprovalRequest': z.strictObject({
		riskScenarioId: z.union([pathId, z.number().int().nonnegative()]),
	}),
	'riskScenarios.createControl': z.strictObject({
		riskScenarioId: z.union([pathId, z.number().int().nonnegative()]),
		body: z.strictObject({
			controlId: z.string().min(1),
			controlType: z.enum(['EXISTING', 'TREATMENT_PLAN']).optional(),
		}),
	}),
	'riskScenarios.updateControl': z.strictObject({
		riskScenarioId: z.union([pathId, z.number().int().nonnegative()]),
		controlId: z.union([pathId, z.number().int().nonnegative()]),
		body: z.strictObject({
			controlType: z.enum(['EXISTING', 'TREATMENT_PLAN']),
		}),
	}),
	'riskScenarios.deleteControl': z.strictObject({
		riskScenarioId: z.union([pathId, z.number().int().nonnegative()]),
		controlId: z.union([pathId, z.number().int().nonnegative()]),
	}),
	'riskScenarios.addAccountMappings': z.strictObject({
		riskScenarioId: z.union([pathId, z.number().int().nonnegative()]),
		body: z.strictObject({
			accountsToLink: z
				.array(
					z.strictObject({
						serviceId: z.string().min(1),
						accountId: z.string().min(1),
						subunitId: z.string().min(1).optional(),
					}),
				)
				.min(1),
		}),
	}),
	'riskScenarios.removeAccountMappings': z.strictObject({
		riskScenarioId: z.union([pathId, z.number().int().nonnegative()]),
		body: z.strictObject({
			accountsToUnlink: z
				.array(
					z.strictObject({
						serviceId: z.string().min(1),
						accountId: z.string().min(1),
						subunitId: z.string().min(1).optional(),
					}),
				)
				.min(1),
		}),
	}),
	'riskScenarios.addCustomAssetMappings': z.strictObject({
		riskScenarioId: z.union([pathId, z.number().int().nonnegative()]),
		body: z.strictObject({ customAssetIdsToLink: z.array(z.string().min(1)) }),
	}),
	'riskScenarios.removeCustomAssetMappings': z.strictObject({
		riskScenarioId: z.union([pathId, z.number().int().nonnegative()]),
		body: z.strictObject({
			customAssetIdsToUnlink: z.array(z.string().min(1)),
		}),
	}),
	'riskScenarios.addEnterpriseRiskMappings': z.strictObject({
		riskScenarioId: z.union([pathId, z.number().int().nonnegative()]),
		body: z.strictObject({
			enterpriseRiskIdsToLink: z.array(z.string().min(1)).min(1),
		}),
	}),
	'riskScenarios.removeEnterpriseRiskMappings': z.strictObject({
		riskScenarioId: z.union([pathId, z.number().int().nonnegative()]),
		body: z.strictObject({
			enterpriseRiskIdsToUnlink: z.array(z.string().min(1)).min(1),
		}),
	}),
	'riskScenarios.addIntegrationMappings': z.strictObject({
		riskScenarioId: z.union([pathId, z.number().int().nonnegative()]),
		body: z.strictObject({ integrationIdsToAdd: z.array(z.string().min(1)) }),
	}),
	'riskScenarios.removeIntegrationMappings': z.strictObject({
		riskScenarioId: z.union([pathId, z.number().int().nonnegative()]),
		body: z.strictObject({
			integrationIdsToRemove: z.array(z.string().min(1)),
		}),
	}),
	'riskScenarios.addIssueMappings': z.strictObject({
		riskScenarioId: z.union([pathId, z.number().int().nonnegative()]),
		body: z.strictObject({ issueIdsToLink: z.array(z.string().min(1)) }),
	}),
	'riskScenarios.removeIssueMappings': z.strictObject({
		riskScenarioId: z.union([pathId, z.number().int().nonnegative()]),
		body: z.strictObject({ issueIdsToUnlink: z.array(z.string().min(1)) }),
	}),
	'riskScenarios.listVendorFindingMappings': z.strictObject({
		riskScenarioId: z.union([pathId, z.number().int().nonnegative()]),
		pageSize: z.number().int().min(1).max(100).optional(),
		pageCursor: z.string().min(1).optional(),
	}),
	'riskScenarios.addVendorFindingMappings': z.strictObject({
		riskScenarioId: z.union([pathId, z.number().int().nonnegative()]),
		body: z.strictObject({
			vendorFindingIdsToLink: z.array(z.string().min(1)),
		}),
	}),
	'riskScenarios.removeVendorFindingMappings': z.strictObject({
		riskScenarioId: z.union([pathId, z.number().int().nonnegative()]),
		body: z.strictObject({
			vendorFindingIdsToUnlink: z.array(z.string().min(1)),
		}),
	}),
	'riskScenarios.submitRiskForApproval': z.strictObject({
		riskScenarioId: z.union([pathId, z.number().int().nonnegative()]),
		body: z.strictObject({ comment: z.string().min(1).optional() }),
	}),
	'riskTasks.update': z.strictObject({
		riskTaskId: z.union([pathId, z.number().int().nonnegative()]),
		body: z.strictObject({ dueDate: z.string().min(1) }),
	}),
	'riskTasks.completeRiskTask': z.strictObject({
		riskTaskId: z.union([pathId, z.number().int().nonnegative()]),
		body: z
			.strictObject({ completionDate: z.string().min(1).optional() })
			.optional(),
	}),
	'riskTasks.reopenRiskTask': z.strictObject({
		riskTaskId: z.union([pathId, z.number().int().nonnegative()]),
	}),
	'taskRequirementSets.create': z.strictObject({
		body: z.strictObject({
			name: z.string().min(1),
			description: z.string().min(1).optional().nullable(),
			isReusable: z.boolean(),
			onboarding: z
				.strictObject({
					policyAcceptance: z
						.union([
							z.strictObject({ required: z.boolean() }),
							z.strictObject({ required: z.boolean(), acceptAll: z.boolean() }),
							z.strictObject({
								required: z.boolean(),
								acceptAll: z.boolean(),
								policyTypes: z.array(z.string().min(1)),
							}),
						])
						.optional(),
					backgroundCheck: z
						.union([
							z.strictObject({ required: z.boolean() }),
							z.strictObject({
								required: z.boolean(),
								cutoffDate: z.string().min(1).nullable(),
							}),
						])
						.optional(),
					securityTraining: z
						.union([
							z.strictObject({ required: z.boolean() }),
							z.strictObject({
								required: z.boolean(),
								trainings: z.array(
									z.union([
										z.strictObject({
											type: z.unknown(),
											category: z.unknown(),
											instructions: z.unknown().nullable(),
											url: z.unknown().nullable(),
										}),
										z.strictObject({
											type: z.unknown(),
											category: z.unknown(),
											instructions: z.unknown().nullable(),
											url: z.unknown().nullable(),
										}),
										z.strictObject({
											type: z.unknown(),
											category: z.unknown(),
											instructions: z.unknown().nullable(),
											url: z.unknown().nullable(),
										}),
									]),
								),
							}),
						])
						.optional(),
					deviceMonitoring: z
						.union([
							z.strictObject({ required: z.boolean() }),
							z.strictObject({
								required: z.boolean(),
								preferredPasswordManagerId: z
									.enum([
										'BITWARDEN',
										'DASHLANE',
										'ENPASS',
										'KEEPER',
										'LASTPASS',
										'NORDPASS',
										'ONEPASSWORD',
										'PROTON',
										'ROBOFORM',
										'SAFEINCLOUD',
										'TRENDMICRO',
									])
									.nullable(),
								installPrompt: z.enum(['INSTALL_VANTA_AGENT', 'NONE']),
							}),
						])
						.optional(),
					custom: z
						.union([
							z.strictObject({ required: z.boolean() }),
							z.strictObject({
								required: z.boolean(),
								requirements: z.array(
									z.strictObject({
										id: z.string().min(1),
										effectiveDate: z.string().min(1).nullable(),
									}),
								),
							}),
						])
						.optional(),
				})
				.optional(),
			offboarding: z
				.strictObject({
					accountDeactivation: z
						.union([
							z.strictObject({ required: z.boolean() }),
							z.strictObject({
								required: z.boolean(),
								accounts: z.union([
									z.strictObject({ deactivateAll: z.boolean() }),
									z.strictObject({
										deactivateAll: z.boolean(),
										accountIds: z.array(z.unknown()),
									}),
								]),
							}),
						])
						.optional(),
					custom: z
						.union([
							z.strictObject({ required: z.boolean() }),
							z.strictObject({
								required: z.boolean(),
								requirements: z.array(
									z.strictObject({
										id: z.string().min(1),
										effectiveDate: z.string().min(1).nullable(),
									}),
								),
							}),
						])
						.optional(),
				})
				.optional(),
			groupId: z.string().min(1),
		}),
	}),
	'taskRequirementSets.createCustomRequirement': z.strictObject({
		body: z.union([
			z.strictObject({
				requirementType: z.enum(['OFFBOARDING']),
				title: z.string().min(1),
				instructions: z.string().min(1).optional().nullable(),
			}),
			z.strictObject({
				requirementType: z.enum(['ONBOARDING']),
				title: z.string().min(1),
				instructions: z.string().min(1).optional().nullable(),
				ownerType: z.enum(['ADMIN', 'EMPLOYEE']),
				textInputLabel: z.string().min(1).optional().nullable(),
				fileInputLabel: z.string().min(1).optional().nullable(),
			}),
		]),
	}),
	'taskRequirementSets.updateCustomRequirement': z.strictObject({
		customRequirementId: z.union([pathId, z.number().int().nonnegative()]),
		body: z.union([
			z.strictObject({
				requirementType: z.enum(['OFFBOARDING']),
				title: z.string().min(1).optional(),
				instructions: z.string().min(1).optional().nullable(),
			}),
			z.strictObject({
				requirementType: z.enum(['ONBOARDING']),
				title: z.string().min(1).optional(),
				instructions: z.string().min(1).optional().nullable(),
				ownerType: z.enum(['ADMIN', 'EMPLOYEE']).optional(),
				textInputLabel: z.string().min(1).optional().nullable(),
				fileInputLabel: z.string().min(1).optional().nullable(),
			}),
		]),
	}),
	'taskRequirementSets.updateDetails': z.strictObject({
		requirementSetId: z.union([pathId, z.number().int().nonnegative()]),
		body: z.strictObject({
			description: z.string().min(1).optional(),
			name: z.string().min(1).optional(),
		}),
	}),
	'taskRequirementSets.updateRequirements': z.strictObject({
		requirementSetId: z.union([pathId, z.number().int().nonnegative()]),
		body: z.strictObject({
			onboarding: z
				.strictObject({
					policyAcceptance: z
						.union([
							z.strictObject({ required: z.boolean() }),
							z.strictObject({ required: z.boolean(), acceptAll: z.boolean() }),
							z.strictObject({
								required: z.boolean(),
								acceptAll: z.boolean(),
								policyTypes: z.array(z.string().min(1)),
							}),
						])
						.optional(),
					backgroundCheck: z
						.union([
							z.strictObject({ required: z.boolean() }),
							z.strictObject({
								required: z.boolean(),
								cutoffDate: z.string().min(1).nullable(),
							}),
						])
						.optional(),
					securityTraining: z
						.union([
							z.strictObject({ required: z.boolean() }),
							z.strictObject({
								required: z.boolean(),
								trainings: z.array(
									z.union([
										z.strictObject({
											type: z.unknown(),
											category: z.unknown(),
											instructions: z.unknown().nullable(),
											url: z.unknown().nullable(),
										}),
										z.strictObject({
											type: z.unknown(),
											category: z.unknown(),
											instructions: z.unknown().nullable(),
											url: z.unknown().nullable(),
										}),
										z.strictObject({
											type: z.unknown(),
											category: z.unknown(),
											instructions: z.unknown().nullable(),
											url: z.unknown().nullable(),
										}),
									]),
								),
							}),
						])
						.optional(),
					deviceMonitoring: z
						.union([
							z.strictObject({ required: z.boolean() }),
							z.strictObject({
								required: z.boolean(),
								preferredPasswordManagerId: z
									.enum([
										'BITWARDEN',
										'DASHLANE',
										'ENPASS',
										'KEEPER',
										'LASTPASS',
										'NORDPASS',
										'ONEPASSWORD',
										'PROTON',
										'ROBOFORM',
										'SAFEINCLOUD',
										'TRENDMICRO',
									])
									.nullable(),
								installPrompt: z.enum(['INSTALL_VANTA_AGENT', 'NONE']),
							}),
						])
						.optional(),
					custom: z
						.union([
							z.strictObject({ required: z.boolean() }),
							z.strictObject({
								required: z.boolean(),
								requirements: z.array(
									z.strictObject({
										id: z.string().min(1),
										effectiveDate: z.string().min(1).nullable(),
									}),
								),
							}),
						])
						.optional(),
				})
				.optional(),
			offboarding: z
				.strictObject({
					accountDeactivation: z
						.union([
							z.strictObject({ required: z.boolean() }),
							z.strictObject({
								required: z.boolean(),
								accounts: z.union([
									z.strictObject({ deactivateAll: z.boolean() }),
									z.strictObject({
										deactivateAll: z.boolean(),
										accountIds: z.array(z.unknown()),
									}),
								]),
							}),
						])
						.optional(),
					custom: z
						.union([
							z.strictObject({ required: z.boolean() }),
							z.strictObject({
								required: z.boolean(),
								requirements: z.array(
									z.strictObject({
										id: z.string().min(1),
										effectiveDate: z.string().min(1).nullable(),
									}),
								),
							}),
						])
						.optional(),
				})
				.optional(),
		}),
	}),
	'tests.deactivateTestEntity': z.strictObject({
		testId: z.union([pathId, z.number().int().nonnegative()]),
		entityId: z.union([pathId, z.number().int().nonnegative()]),
		body: z.strictObject({
			deactivateReason: z.string().min(1),
			deactivateUntilDate: z.string().min(1).optional(),
		}),
	}),
	'tests.reactivateTestEntity': z.strictObject({
		testId: z.union([pathId, z.number().int().nonnegative()]),
		entityId: z.union([pathId, z.number().int().nonnegative()]),
	}),
	'trustCenters.update': z.strictObject({
		slugId: z.union([pathId, z.number().int().nonnegative()]),
		body: z.strictObject({
			title: z.string().min(1).optional().nullable(),
			companyDescription: z.string().min(1).optional().nullable(),
			bannerSetting: z
				.strictObject({
					endColor: z.string().min(1).optional(),
					startColor: z.string().min(1).optional(),
					setting: z.union([z.enum(['GRADIENT']), z.enum(['MINIMAL'])]),
				})
				.optional(),
			customTheme: z
				.strictObject({
					secondary: z.string().min(1).optional().nullable(),
					primary: z.string().min(1).optional().nullable(),
				})
				.optional(),
			privacyPolicy: z.string().min(1).optional().nullable(),
			awsMarketplaceListing: z.string().min(1).optional().nullable(),
			isPublic: z.boolean().optional(),
			contactEmail: z.string().min(1).optional().nullable(),
			customHeading: z.string().min(1).optional().nullable(),
			controlVisibilityMode: z
				.enum([
					'SHOW_OK_ONLY',
					'SHOW_OK_AND_UNMAPPED',
					'SHOW_ALL_WITHOUT_STATUS',
					'SHOW_ALL_WITH_STATUS',
				])
				.optional(),
		}),
	}),
	'trustCenters.approveAccessRequest': z.strictObject({
		slugId: z.union([pathId, z.number().int().nonnegative()]),
		accessRequestId: z.union([pathId, z.number().int().nonnegative()]),
		body: z.strictObject({
			expirationDate: z.string().min(1).optional(),
			isNdaRequired: z.boolean().optional(),
			resourceIds: z.array(z.string().min(1)).optional(),
			accessLevel: z.enum(['FULL_ACCESS', 'PARTIAL_ACCESS']).optional(),
		}),
	}),
	'trustCenters.denyAccessRequest': z.strictObject({
		slugId: z.union([pathId, z.number().int().nonnegative()]),
		accessRequestId: z.union([pathId, z.number().int().nonnegative()]),
		body: z
			.strictObject({
				reason: z.string().min(1).optional(),
				sendEmail: z.boolean().optional(),
			})
			.optional(),
	}),
	'trustCenters.listChatbotConversations': z.strictObject({
		slugId: z.union([pathId, z.number().int().nonnegative()]),
		pageSize: z.number().int().min(1).max(100).optional(),
		pageCursor: z.string().min(1).optional(),
		searchString: z.string().min(1).optional(),
	}),
	'trustCenters.getChatbotConversationMessages': z.strictObject({
		slugId: z.union([pathId, z.number().int().nonnegative()]),
		conversationId: z.union([pathId, z.number().int().nonnegative()]),
	}),
	'trustCenters.createComplianceFramework': z.strictObject({
		slugId: z.union([pathId, z.number().int().nonnegative()]),
		body: z.strictObject({
			name: z.string().min(1),
			standard: z
				.enum([
					'aescsf',
					'aiact',
					'aiuc1',
					'aiuc1_26q3',
					'aiuc1_26q4',
					'atc',
					'aue8',
					'awsFTR',
					'bsic5',
					'ccpa',
					'cisv8',
					'cjis',
					'cmmc2',
					'cps230',
					'cps234',
					'cri',
					'dora',
					'fedRAMPr5',
					'fedramp',
					'fedramp20x',
					'fedramp20x_2026',
					'fedramp20x_classA',
					'fedramp20x_classBC',
					'gdpr',
					'hipaa',
					'hitruste1',
					'iso9001',
					'iso9001_2026',
					'iso27001',
					'iso27001_2022',
					'iso27017',
					'iso27017_2026',
					'iso27018',
					'iso27018_2025',
					'iso27701',
					'iso27701_2025',
					'iso42001',
					'msftSSPA',
					'mvsp',
					'nis2d',
					'nist53',
					'nist171',
					'nist171r3',
					'nistAiRmf',
					'nistCSF',
					'nistcsf2',
					'nydfs500_2023',
					'ofdss',
					'pciDss4',
					'pciSaqA',
					'pciSaqAEP',
					'pciSaqDMerchant',
					'pciSaqDSP',
					'soc2',
					'soxITGC',
					't23nycrr500',
					'tisax',
					'tisax2027',
					'iso22301',
					'trust',
					'ukCyberEssentials',
					'ukCyberEssentials33',
					'usDataPrivacy',
					'fedrampKSI',
				])
				.optional()
				.nullable(),
			description: z.string().min(1).optional(),
		}),
	}),
	'trustCenters.updateComplianceFramework': z.strictObject({
		slugId: z.union([pathId, z.number().int().nonnegative()]),
		frameworkId: z.union([pathId, z.number().int().nonnegative()]),
		body: z.strictObject({
			name: z.string().min(1).optional(),
			standard: z
				.enum([
					'aescsf',
					'aiact',
					'aiuc1',
					'aiuc1_26q3',
					'aiuc1_26q4',
					'atc',
					'aue8',
					'awsFTR',
					'bsic5',
					'ccpa',
					'cisv8',
					'cjis',
					'cmmc2',
					'cps230',
					'cps234',
					'cri',
					'dora',
					'fedRAMPr5',
					'fedramp',
					'fedramp20x',
					'fedramp20x_2026',
					'fedramp20x_classA',
					'fedramp20x_classBC',
					'gdpr',
					'hipaa',
					'hitruste1',
					'iso9001',
					'iso9001_2026',
					'iso27001',
					'iso27001_2022',
					'iso27017',
					'iso27017_2026',
					'iso27018',
					'iso27018_2025',
					'iso27701',
					'iso27701_2025',
					'iso42001',
					'msftSSPA',
					'mvsp',
					'nis2d',
					'nist53',
					'nist171',
					'nist171r3',
					'nistAiRmf',
					'nistCSF',
					'nistcsf2',
					'nydfs500_2023',
					'ofdss',
					'pciDss4',
					'pciSaqA',
					'pciSaqAEP',
					'pciSaqDMerchant',
					'pciSaqDSP',
					'soc2',
					'soxITGC',
					't23nycrr500',
					'tisax',
					'tisax2027',
					'iso22301',
					'trust',
					'ukCyberEssentials',
					'ukCyberEssentials33',
					'usDataPrivacy',
					'fedrampKSI',
				])
				.optional()
				.nullable(),
			description: z.string().min(1).optional().nullable(),
		}),
	}),
	'trustCenters.deleteComplianceFramework': z.strictObject({
		slugId: z.union([pathId, z.number().int().nonnegative()]),
		frameworkId: z.union([pathId, z.number().int().nonnegative()]),
	}),
	'trustCenters.uploadComplianceFrameworkBadge': z.strictObject({
		slugId: z.union([pathId, z.number().int().nonnegative()]),
		frameworkId: z.union([pathId, z.number().int().nonnegative()]),
		body: z.strictObject({ file: binaryFile }),
	}),
	'trustCenters.addControlCategory': z.strictObject({
		slugId: z.union([pathId, z.number().int().nonnegative()]),
		body: z.strictObject({ name: z.string().min(1) }),
	}),
	'trustCenters.upsertControlCategoriesOrder': z.strictObject({
		slugId: z.union([pathId, z.number().int().nonnegative()]),
		body: z.strictObject({ orderedCategoryIds: z.array(z.string().min(1)) }),
	}),
	'trustCenters.updateControlCategory': z.strictObject({
		slugId: z.union([pathId, z.number().int().nonnegative()]),
		categoryId: z.union([pathId, z.number().int().nonnegative()]),
		body: z.strictObject({
			name: z.string().min(1).optional(),
			visibility: z.enum(['PUBLIC', 'SHAREABLE']).optional(),
			statusVisibilityOverride: z
				.enum([
					'SHOW_OK_ONLY',
					'SHOW_OK_AND_UNMAPPED',
					'SHOW_ALL_WITHOUT_STATUS',
					'SHOW_ALL_WITH_STATUS',
				])
				.optional()
				.nullable(),
		}),
	}),
	'trustCenters.deleteControlCategory': z.strictObject({
		slugId: z.union([pathId, z.number().int().nonnegative()]),
		categoryId: z.union([pathId, z.number().int().nonnegative()]),
	}),
	'trustCenters.updateControlsInCategory': z.strictObject({
		slugId: z.union([pathId, z.number().int().nonnegative()]),
		categoryId: z.union([pathId, z.number().int().nonnegative()]),
		body: z.strictObject({
			controlsToAdd: z.array(z.string().min(1)),
			controlsToRemove: z.array(z.string().min(1)),
		}),
	}),
	'trustCenters.upsertControlsInCategoryOrder': z.strictObject({
		slugId: z.union([pathId, z.number().int().nonnegative()]),
		categoryId: z.union([pathId, z.number().int().nonnegative()]),
		body: z.strictObject({ orderedControlIds: z.array(z.string().min(1)) }),
	}),
	'trustCenters.addControlTo': z.strictObject({
		slugId: z.union([pathId, z.number().int().nonnegative()]),
		body: z.strictObject({
			controlId: z.string().min(1),
			categoryIds: z.array(z.string().min(1)).min(1),
		}),
	}),
	'trustCenters.bulkAddTagsToControls': z.strictObject({
		slugId: z.union([pathId, z.number().int().nonnegative()]),
		body: z.strictObject({
			controlIds: z.array(z.string().min(1)),
			tagCategory: z.string().min(1),
			tags: z.array(z.string().min(1)),
		}),
	}),
	'trustCenters.bulkRemoveTagsFromControls': z.strictObject({
		slugId: z.union([pathId, z.number().int().nonnegative()]),
		body: z.strictObject({
			controlIds: z.array(z.string().min(1)),
			tagCategory: z.string().min(1),
			tags: z.array(z.string().min(1)),
		}),
	}),
	'trustCenters.deleteControl': z.strictObject({
		slugId: z.union([pathId, z.number().int().nonnegative()]),
		controlId: z.union([pathId, z.number().int().nonnegative()]),
	}),
	'trustCenters.upsertDataCollected': z.strictObject({
		slugId: z.union([pathId, z.number().int().nonnegative()]),
		body: z.strictObject({
			dataCollected: z.array(
				z.strictObject({
					dataCollected: z.string().min(1),
					status: z.enum(['COLLECTED', 'HIDDEN', 'NOT_COLLECTED']),
				}),
			),
			dataCollectedHeading: z.string().min(1).optional().nullable(),
		}),
	}),
	'trustCenters.addFaqCategory': z.strictObject({
		slugId: z.union([pathId, z.number().int().nonnegative()]),
		body: z.strictObject({ name: z.string().min(1) }),
	}),
	'trustCenters.updateFaqCategory': z.strictObject({
		slugId: z.union([pathId, z.number().int().nonnegative()]),
		categoryId: z.union([pathId, z.number().int().nonnegative()]),
		body: z.strictObject({ name: z.string().min(1) }),
	}),
	'trustCenters.deleteFaqCategory': z.strictObject({
		slugId: z.union([pathId, z.number().int().nonnegative()]),
		categoryId: z.union([pathId, z.number().int().nonnegative()]),
	}),
	'trustCenters.createFaq': z.strictObject({
		slugId: z.union([pathId, z.number().int().nonnegative()]),
		body: z.strictObject({
			question: z.string().min(1),
			answer: z.string().min(1),
			categoryId: z.string().min(1).optional().nullable(),
		}),
	}),
	'trustCenters.updateFaq': z.strictObject({
		slugId: z.union([pathId, z.number().int().nonnegative()]),
		faqId: z.union([pathId, z.number().int().nonnegative()]),
		body: z.strictObject({
			question: z.string().min(1),
			answer: z.string().min(1),
			categoryId: z.string().min(1).optional().nullable(),
		}),
	}),
	'trustCenters.deleteFaq': z.strictObject({
		slugId: z.union([pathId, z.number().int().nonnegative()]),
		faqId: z.union([pathId, z.number().int().nonnegative()]),
	}),
	'trustCenters.uploadFavicon': z.strictObject({
		slugId: z.union([pathId, z.number().int().nonnegative()]),
		body: z.strictObject({ favicon: binaryFile }),
	}),
	'trustCenters.addResourceCategory': z.strictObject({
		slugId: z.union([pathId, z.number().int().nonnegative()]),
		body: z.strictObject({ name: z.string().min(1) }),
	}),
	'trustCenters.upsertResourceCategoriesOrder': z.strictObject({
		slugId: z.union([pathId, z.number().int().nonnegative()]),
		body: z.strictObject({ categoryIds: z.array(z.string().min(1)) }),
	}),
	'trustCenters.updateResourceCategory': z.strictObject({
		slugId: z.union([pathId, z.number().int().nonnegative()]),
		categoryId: z.union([pathId, z.number().int().nonnegative()]),
		body: z.strictObject({ name: z.string().min(1) }),
	}),
	'trustCenters.deleteResourceCategory': z.strictObject({
		slugId: z.union([pathId, z.number().int().nonnegative()]),
		categoryId: z.union([pathId, z.number().int().nonnegative()]),
	}),
	'trustCenters.listResources': z.strictObject({
		slugId: z.union([pathId, z.number().int().nonnegative()]),
	}),
	'trustCenters.createResource': z.strictObject({
		slugId: z.union([pathId, z.number().int().nonnegative()]),
		body: z.strictObject({
			file: binaryFile,
			title: z.string().min(1),
			isPublic: z.string().min(1),
			description: z.string().min(1).optional(),
		}),
	}),
	'trustCenters.getResource': z.strictObject({
		slugId: z.union([pathId, z.number().int().nonnegative()]),
		resourceId: z.union([pathId, z.number().int().nonnegative()]),
	}),
	'trustCenters.updateResource': z.strictObject({
		slugId: z.union([pathId, z.number().int().nonnegative()]),
		resourceId: z.union([pathId, z.number().int().nonnegative()]),
		body: z.strictObject({
			title: z.string().min(1).optional(),
			isPublic: z.boolean().optional(),
			description: z.string().min(1).optional(),
		}),
	}),
	'trustCenters.deleteResource': z.strictObject({
		slugId: z.union([pathId, z.number().int().nonnegative()]),
		resourceId: z.union([pathId, z.number().int().nonnegative()]),
	}),
	'trustCenters.getResourceMedia': z.strictObject({
		slugId: z.union([pathId, z.number().int().nonnegative()]),
		resourceId: z.union([pathId, z.number().int().nonnegative()]),
	}),
	'trustCenters.createSubprocessor': z.strictObject({
		slugId: z.union([pathId, z.number().int().nonnegative()]),
		body: z.strictObject({
			name: z.string().min(1),
			url: z.string().min(1).optional(),
			description: z.string().min(1).optional(),
			location: z.string().min(1).optional(),
			purpose: z.string().min(1).optional(),
		}),
	}),
	'trustCenters.updateSubprocessor': z.strictObject({
		slugId: z.union([pathId, z.number().int().nonnegative()]),
		subprocessorId: z.union([pathId, z.number().int().nonnegative()]),
		body: z.strictObject({
			description: z.string().min(1).optional().nullable(),
			location: z.string().min(1).optional().nullable(),
			purpose: z.string().min(1).optional().nullable(),
		}),
	}),
	'trustCenters.deleteSubprocessor': z.strictObject({
		slugId: z.union([pathId, z.number().int().nonnegative()]),
		subprocessorId: z.union([pathId, z.number().int().nonnegative()]),
	}),
	'trustCenters.createSubscriberGroup': z.strictObject({
		slugId: z.union([pathId, z.number().int().nonnegative()]),
		body: z.strictObject({
			name: z.string().min(1),
			subscriberIds: z.array(z.string().min(1)),
		}),
	}),
	'trustCenters.updateSubscriberGroup': z.strictObject({
		slugId: z.union([pathId, z.number().int().nonnegative()]),
		subscriberGroupId: z.union([pathId, z.number().int().nonnegative()]),
		body: z.strictObject({ name: z.string().min(1) }),
	}),
	'trustCenters.deleteSubscriberGroup': z.strictObject({
		slugId: z.union([pathId, z.number().int().nonnegative()]),
		subscriberGroupId: z.union([pathId, z.number().int().nonnegative()]),
	}),
	'trustCenters.createSubscriber': z.strictObject({
		slugId: z.union([pathId, z.number().int().nonnegative()]),
		body: z.strictObject({
			email: z.string().min(1),
			customerTrustAccountId: z.string().min(1).optional(),
			shouldSkipEmailVerification: z.boolean().optional(),
		}),
	}),
	'trustCenters.deleteSubscriber': z.strictObject({
		slugId: z.union([pathId, z.number().int().nonnegative()]),
		subscriberId: z.union([pathId, z.number().int().nonnegative()]),
	}),
	'trustCenters.upsertGroupsForSubscriber': z.strictObject({
		slugId: z.union([pathId, z.number().int().nonnegative()]),
		subscriberId: z.union([pathId, z.number().int().nonnegative()]),
		body: z.strictObject({ groupIds: z.array(z.string().min(1)) }),
	}),
	'trustCenters.createUpdate': z.strictObject({
		slugId: z.union([pathId, z.number().int().nonnegative()]),
		body: z.strictObject({
			title: z.string().min(1),
			description: z.string().min(1),
			category: z.enum([
				'GENERAL',
				'COMPLIANCE',
				'SECURITY',
				'PRIVACY',
				'INCIDENT',
				'ROADMAP',
			]),
			visibilityType: z.enum(['PUBLIC', 'PRIVATE']).optional(),
			notifiedEmails: z.array(z.string().min(1)).optional(),
			notificationTarget: z.enum(['ALL', 'GROUPS', 'NONE']).optional(),
			subscriberGroupIds: z.array(z.string().min(1)).optional(),
			tags: z
				.array(
					z.strictObject({
						categoryId: z.string().min(1),
						tagId: z.string().min(1),
					}),
				)
				.optional(),
		}),
	}),
	'trustCenters.updateUpdate': z.strictObject({
		slugId: z.union([pathId, z.number().int().nonnegative()]),
		updateId: z.union([pathId, z.number().int().nonnegative()]),
		body: z.strictObject({
			title: z.string().min(1),
			description: z.string().min(1),
			category: z.enum([
				'GENERAL',
				'COMPLIANCE',
				'SECURITY',
				'PRIVACY',
				'INCIDENT',
				'ROADMAP',
			]),
			visibilityType: z.enum(['PUBLIC', 'PRIVATE']).optional(),
			tags: z
				.array(
					z.strictObject({
						categoryId: z.string().min(1),
						tagId: z.string().min(1),
					}),
				)
				.optional(),
		}),
	}),
	'trustCenters.deleteUpdate': z.strictObject({
		slugId: z.union([pathId, z.number().int().nonnegative()]),
		updateId: z.union([pathId, z.number().int().nonnegative()]),
	}),
	'trustCenters.sendNotificationsToAllSubscribers': z.strictObject({
		slugId: z.union([pathId, z.number().int().nonnegative()]),
		updateId: z.union([pathId, z.number().int().nonnegative()]),
	}),
	'trustCenters.sendUpdateNotifications': z.strictObject({
		slugId: z.union([pathId, z.number().int().nonnegative()]),
		updateId: z.union([pathId, z.number().int().nonnegative()]),
		body: z.strictObject({
			emails: z.array(z.string().min(1)),
			subscriberGroupIds: z.array(z.string().min(1)),
			customerTrustAccounts: z
				.strictObject({
					customFieldsFilter: z
						.array(
							z.strictObject({
								label: z.string().min(1),
								value: z.union([z.string(), z.array(z.string())]),
							}),
						)
						.optional(),
					tagsByCategory: z
						.array(
							z.strictObject({
								categoryId: z.string().min(1),
								tagIds: z.array(z.string().min(1)),
							}),
						)
						.optional(),
				})
				.optional(),
		}),
	}),
	'trustCenters.upsertVideos': z.strictObject({
		slugId: z.union([pathId, z.number().int().nonnegative()]),
		body: z.strictObject({
			videos: z.array(
				z.strictObject({
					id: z.string().min(1).optional(),
					url: z.string().min(1),
					title: z.string().min(1),
					description: z.string().min(1).optional(),
				}),
			),
		}),
	}),
	'trustCenters.addViewer': z.strictObject({
		slugId: z.union([pathId, z.number().int().nonnegative()]),
		body: z.strictObject({
			email: z.string().min(1),
			name: z.string().min(1),
			companyName: z.string().min(1),
			isNdaRequired: z.boolean(),
			expirationDate: z.string().min(1).optional(),
			resourceIds: z.array(z.string().min(1)).optional(),
			accessLevel: z.enum(['FULL_ACCESS', 'PARTIAL_ACCESS']),
			customerTrustAccountId: z.string().min(1).optional(),
		}),
	}),
	'trustCenters.removeViewer': z.strictObject({
		slugId: z.union([pathId, z.number().int().nonnegative()]),
		viewerId: z.union([pathId, z.number().int().nonnegative()]),
	}),
	'trustCenters.updateViewer': z.strictObject({
		slugId: z.union([pathId, z.number().int().nonnegative()]),
		viewerId: z.union([pathId, z.number().int().nonnegative()]),
		body: z.strictObject({
			accessLevel: z.enum(['FULL_ACCESS', 'PARTIAL_ACCESS']).optional(),
			resourceIds: z.array(z.string().min(1)).optional(),
			expirationDate: z.string().min(1).optional().nullable(),
			isNdaRequired: z.boolean().optional(),
			customerTrustAccountId: z.string().min(1).optional().nullable(),
		}),
	}),
	'trustCenters.sendViewerInviteReminder': z.strictObject({
		slugId: z.union([pathId, z.number().int().nonnegative()]),
		viewerId: z.union([pathId, z.number().int().nonnegative()]),
	}),
	'users.deactivateUsers': z.strictObject({
		body: z.strictObject({
			updates: z.array(z.strictObject({ id: z.string().min(1) })).min(1),
		}),
	}),
	'vendorAlertSettings.update': z.strictObject({
		body: z.strictObject({
			changes: z.array(
				z.strictObject({
					category: z.enum([
						'Application security',
						'Exposed application user interfaces',
						'Exposed services',
						'Exposed & leaked sensitive information',
						'End of life & outdated applications',
						'Sensitive interfaces exposure',
						'Threat intelligence',
						'Trust',
						'Vulnerabilities',
						'Vulnerable misconfigurations',
						'Security incidents',
					]),
					isEnabled: z.boolean().optional(),
					riskLevelSetting: z
						.enum([
							'ANY',
							'LOW_MEDIUM_HIGH_CRITICAL',
							'MEDIUM_HIGH_CRITICAL',
							'HIGH_CRITICAL',
							'CRITICAL',
						])
						.optional(),
					severitySetting: z
						.enum(['ANY', 'MEDIUM_HIGH_CRITICAL', 'HIGH_CRITICAL', 'CRITICAL'])
						.optional(),
				}),
			),
		}),
	}),
	'vendorAlerts.update': z.strictObject({
		body: z.strictObject({
			alertIds: z.array(z.string().min(1)).min(1),
			status: z.enum(['OPEN', 'ESCALATED', 'RESOLVED', 'NOT_RELEVANT']),
		}),
	}),
	'vendorCategories.create': z.strictObject({
		body: z.strictObject({
			label: z.string().min(1),
			description: z.string().min(1).optional().nullable(),
		}),
	}),
	'vendorCategories.update': z.strictObject({
		categoryId: z.union([pathId, z.number().int().nonnegative()]),
		body: z.strictObject({
			label: z.string().min(1).optional(),
			description: z.string().min(1).optional().nullable(),
		}),
	}),
	'vendorCategories.delete': z.strictObject({
		categoryId: z.union([pathId, z.number().int().nonnegative()]),
		body: z.strictObject({
			replacementCategoryId: z.string().min(1).nullable(),
		}),
	}),
	'vendorSecurityIncidentAlerts.update': z.strictObject({
		body: z.strictObject({
			alertIds: z.array(z.string().min(1)).min(1),
			resolutionState: z.enum(['OPEN', 'RESOLVED']),
		}),
	}),
	'vendors.create': z.strictObject({
		body: z.strictObject({
			name: z.string().min(1),
			websiteUrl: z.string().min(1).optional(),
			accountManagerName: z.string().min(1).optional(),
			accountManagerEmail: z.string().min(1).optional(),
			securityOwnerUserId: z.string().min(1).optional(),
			servicesProvided: z.string().min(1).optional(),
			additionalNotes: z.string().min(1).optional(),
			businessOwnerUserId: z.string().min(1).optional(),
			contractStartDate: z.string().min(1).optional(),
			contractRenewalDate: z.string().min(1).optional(),
			contractTerminationDate: z.string().min(1).optional(),
			authDetails: z
				.strictObject({
					passwordMinimumLength: z.number().optional(),
					passwordRequiresSymbol: z.boolean().optional(),
					passwordRequiresNumber: z.boolean().optional(),
					passwordMFA: z.boolean().optional(),
					method: z
						.enum([
							'AUTH_0',
							'AZURE_AD',
							'GOOGLE_WORKSPACE',
							'O_AUTH',
							'O365',
							'OKTA',
							'ONE_LOGIN',
							'OWA',
							'SSO',
							'USERNAME_PASSWORD',
							'OTHER',
						])
						.optional(),
				})
				.optional(),
			status: z.enum(['MANAGED', 'ARCHIVED', 'IN_PROCUREMENT']).optional(),
			category: z.string().min(1).optional(),
			categoryId: z.string().min(1).optional().nullable(),
			inherentRiskLevel: z
				.enum(['CRITICAL', 'HIGH', 'LOW', 'MEDIUM', 'UNSCORED'])
				.optional(),
			residualRiskLevel: z
				.enum(['CRITICAL', 'HIGH', 'LOW', 'MEDIUM', 'UNSCORED'])
				.optional(),
			vendorHeadquarters: z
				.enum([
					'EUE',
					'AND',
					'ARE',
					'AFG',
					'ATG',
					'AIA',
					'ALB',
					'ARM',
					'AGO',
					'ATA',
					'ARG',
					'ASM',
					'AUT',
					'AUS',
					'ABW',
					'ALA',
					'AZE',
					'BIH',
					'BRB',
					'BGD',
					'BEL',
					'BFA',
					'BGR',
					'BHR',
					'BDI',
					'BEN',
					'BLM',
					'BMU',
					'BRN',
					'BOL',
					'BES',
					'BRA',
					'BHS',
					'BTN',
					'BVT',
					'BWA',
					'BLR',
					'BLZ',
					'CAN',
					'CCK',
					'COD',
					'CAF',
					'COG',
					'CHE',
					'CIV',
					'COK',
					'CHL',
					'CMR',
					'CHN',
					'COL',
					'CRI',
					'CUB',
					'CPV',
					'CUW',
					'CXR',
					'CYP',
					'CZE',
					'DEU',
					'DJI',
					'DNK',
					'DMA',
					'DOM',
					'DZA',
					'ECU',
					'EST',
					'EGY',
					'ESH',
					'ERI',
					'ESP',
					'ETH',
					'FIN',
					'FJI',
					'FLK',
					'FSM',
					'FRO',
					'FRA',
					'GAB',
					'ENG',
					'SCT',
					'GBR',
					'WAL',
					'NIR',
					'GRD',
					'GEO',
					'GUF',
					'GGY',
					'GHA',
					'GIB',
					'GRL',
					'GMB',
					'GIN',
					'GLP',
					'GNQ',
					'GRC',
					'SGS',
					'GTM',
					'GUM',
					'GNB',
					'GUY',
					'HKG',
					'HMD',
					'HND',
					'HRV',
					'HTI',
					'HUN',
					'IDN',
					'IRL',
					'ISR',
					'IMN',
					'IND',
					'IOT',
					'IRQ',
					'IRN',
					'ISL',
					'ITA',
					'JEY',
					'JAM',
					'JOR',
					'JPN',
					'KEN',
					'KGZ',
					'KHM',
					'KIR',
					'COM',
					'KNA',
					'PRK',
					'KOR',
					'KWT',
					'CYM',
					'KAZ',
					'LAO',
					'LBN',
					'LCA',
					'LIE',
					'LKA',
					'LBR',
					'LSO',
					'LTU',
					'LUX',
					'LVA',
					'LBY',
					'MAR',
					'MCO',
					'MDA',
					'MNE',
					'MAF',
					'MDG',
					'MHL',
					'MKD',
					'MLI',
					'MMR',
					'MNG',
					'MAC',
					'MNP',
					'MTQ',
					'MRT',
					'MSR',
					'MLT',
					'MUS',
					'MDV',
					'MWI',
					'MEX',
					'MYS',
					'MOZ',
					'NAM',
					'NCL',
					'NER',
					'NFK',
					'NGA',
					'NIC',
					'NLD',
					'NOR',
					'NPL',
					'NRU',
					'NIU',
					'NZL',
					'OMN',
					'PAN',
					'PER',
					'PYF',
					'PNG',
					'PHL',
					'PAK',
					'POL',
					'SPM',
					'PCN',
					'PRI',
					'PSE',
					'PRT',
					'PLW',
					'PRY',
					'QAT',
					'REU',
					'ROU',
					'SRB',
					'RUS',
					'RWA',
					'SAU',
					'SLB',
					'SYC',
					'SDN',
					'SWE',
					'SGP',
					'SHN',
					'SVN',
					'SJM',
					'SVK',
					'SLE',
					'SMR',
					'SEN',
					'SOM',
					'SUR',
					'SSD',
					'STP',
					'SLV',
					'SXM',
					'SYR',
					'SWZ',
					'TCA',
					'TCD',
					'ATF',
					'TGO',
					'THA',
					'TJK',
					'TKL',
					'TLS',
					'TKM',
					'TUN',
					'TON',
					'TUR',
					'TTO',
					'TUV',
					'TWN',
					'TZA',
					'UKR',
					'UGA',
					'UMI',
					'USA',
					'URY',
					'UZB',
					'VAT',
					'VCT',
					'VEN',
					'VGB',
					'VIR',
					'VNM',
					'VUT',
					'WLF',
					'WSM',
					'YEM',
					'MYT',
					'ZAF',
					'ZMB',
					'ZWE',
				])
				.optional(),
			contractAmount: z
				.strictObject({
					amount: z.number(),
					currency: z.enum([
						'ARS',
						'AUD',
						'BRL',
						'CAD',
						'COP',
						'CZK',
						'DKK',
						'EUR',
						'GBP',
						'ILS',
						'INR',
						'JPY',
						'MXN',
						'NOK',
						'NZD',
						'PHP',
						'PKR',
						'PLN',
						'RSD',
						'SEK',
						'SGD',
						'UAH',
						'USD',
						'ZAR',
					]),
				})
				.optional(),
			customFields: z
				.array(
					z.strictObject({
						label: z.string().min(1),
						value: z.union([z.string(), z.array(z.string())]),
					}),
				)
				.optional(),
			frameworkScope: z
				.strictObject({
					scopeType: z.enum(['ALL', 'PARTIAL', 'NONE']),
					frameworkIds: z.array(z.string().min(1)).optional(),
				})
				.optional(),
		}),
	}),
	'vendors.setEngagement': z.strictObject({
		parentVendorId: z.union([pathId, z.number().int().nonnegative()]),
		engagementVendorId: z.union([pathId, z.number().int().nonnegative()]),
	}),
	'vendors.removeEngagement': z.strictObject({
		parentVendorId: z.union([pathId, z.number().int().nonnegative()]),
		engagementVendorId: z.union([pathId, z.number().int().nonnegative()]),
	}),
	'vendors.delete': z.strictObject({
		vendorId: z.union([pathId, z.number().int().nonnegative()]),
	}),
	'vendors.update': z.strictObject({
		vendorId: z.union([pathId, z.number().int().nonnegative()]),
		body: z.strictObject({
			name: z.string().min(1).optional(),
			websiteUrl: z.string().min(1).optional().nullable(),
			accountManagerName: z.string().min(1).optional().nullable(),
			accountManagerEmail: z.string().min(1).optional(),
			securityOwnerUserId: z.string().min(1).optional().nullable(),
			servicesProvided: z.string().min(1).optional().nullable(),
			additionalNotes: z.string().min(1).optional().nullable(),
			businessOwnerUserId: z.string().min(1).optional().nullable(),
			contractStartDate: z.string().min(1).optional().nullable(),
			contractRenewalDate: z.string().min(1).optional().nullable(),
			contractTerminationDate: z.string().min(1).optional().nullable(),
			authDetails: z
				.strictObject({
					passwordMinimumLength: z.number().optional(),
					passwordRequiresSymbol: z.boolean().optional(),
					passwordRequiresNumber: z.boolean().optional(),
					passwordMFA: z.boolean().optional(),
					method: z
						.enum([
							'AUTH_0',
							'AZURE_AD',
							'GOOGLE_WORKSPACE',
							'O_AUTH',
							'O365',
							'OKTA',
							'ONE_LOGIN',
							'OWA',
							'SSO',
							'USERNAME_PASSWORD',
							'OTHER',
						])
						.optional()
						.nullable(),
				})
				.optional(),
			status: z.enum(['MANAGED', 'ARCHIVED', 'IN_PROCUREMENT']).optional(),
			category: z.string().min(1).optional(),
			categoryId: z.string().min(1).optional().nullable(),
			inherentRiskLevel: z
				.enum(['CRITICAL', 'HIGH', 'LOW', 'MEDIUM', 'UNSCORED'])
				.optional()
				.nullable(),
			residualRiskLevel: z
				.enum(['CRITICAL', 'HIGH', 'LOW', 'MEDIUM', 'UNSCORED'])
				.optional(),
			riskAttributeIds: z.array(z.string().min(1)).optional(),
			vendorHeadquarters: z
				.enum([
					'EUE',
					'AND',
					'ARE',
					'AFG',
					'ATG',
					'AIA',
					'ALB',
					'ARM',
					'AGO',
					'ATA',
					'ARG',
					'ASM',
					'AUT',
					'AUS',
					'ABW',
					'ALA',
					'AZE',
					'BIH',
					'BRB',
					'BGD',
					'BEL',
					'BFA',
					'BGR',
					'BHR',
					'BDI',
					'BEN',
					'BLM',
					'BMU',
					'BRN',
					'BOL',
					'BES',
					'BRA',
					'BHS',
					'BTN',
					'BVT',
					'BWA',
					'BLR',
					'BLZ',
					'CAN',
					'CCK',
					'COD',
					'CAF',
					'COG',
					'CHE',
					'CIV',
					'COK',
					'CHL',
					'CMR',
					'CHN',
					'COL',
					'CRI',
					'CUB',
					'CPV',
					'CUW',
					'CXR',
					'CYP',
					'CZE',
					'DEU',
					'DJI',
					'DNK',
					'DMA',
					'DOM',
					'DZA',
					'ECU',
					'EST',
					'EGY',
					'ESH',
					'ERI',
					'ESP',
					'ETH',
					'FIN',
					'FJI',
					'FLK',
					'FSM',
					'FRO',
					'FRA',
					'GAB',
					'ENG',
					'SCT',
					'GBR',
					'WAL',
					'NIR',
					'GRD',
					'GEO',
					'GUF',
					'GGY',
					'GHA',
					'GIB',
					'GRL',
					'GMB',
					'GIN',
					'GLP',
					'GNQ',
					'GRC',
					'SGS',
					'GTM',
					'GUM',
					'GNB',
					'GUY',
					'HKG',
					'HMD',
					'HND',
					'HRV',
					'HTI',
					'HUN',
					'IDN',
					'IRL',
					'ISR',
					'IMN',
					'IND',
					'IOT',
					'IRQ',
					'IRN',
					'ISL',
					'ITA',
					'JEY',
					'JAM',
					'JOR',
					'JPN',
					'KEN',
					'KGZ',
					'KHM',
					'KIR',
					'COM',
					'KNA',
					'PRK',
					'KOR',
					'KWT',
					'CYM',
					'KAZ',
					'LAO',
					'LBN',
					'LCA',
					'LIE',
					'LKA',
					'LBR',
					'LSO',
					'LTU',
					'LUX',
					'LVA',
					'LBY',
					'MAR',
					'MCO',
					'MDA',
					'MNE',
					'MAF',
					'MDG',
					'MHL',
					'MKD',
					'MLI',
					'MMR',
					'MNG',
					'MAC',
					'MNP',
					'MTQ',
					'MRT',
					'MSR',
					'MLT',
					'MUS',
					'MDV',
					'MWI',
					'MEX',
					'MYS',
					'MOZ',
					'NAM',
					'NCL',
					'NER',
					'NFK',
					'NGA',
					'NIC',
					'NLD',
					'NOR',
					'NPL',
					'NRU',
					'NIU',
					'NZL',
					'OMN',
					'PAN',
					'PER',
					'PYF',
					'PNG',
					'PHL',
					'PAK',
					'POL',
					'SPM',
					'PCN',
					'PRI',
					'PSE',
					'PRT',
					'PLW',
					'PRY',
					'QAT',
					'REU',
					'ROU',
					'SRB',
					'RUS',
					'RWA',
					'SAU',
					'SLB',
					'SYC',
					'SDN',
					'SWE',
					'SGP',
					'SHN',
					'SVN',
					'SJM',
					'SVK',
					'SLE',
					'SMR',
					'SEN',
					'SOM',
					'SUR',
					'SSD',
					'STP',
					'SLV',
					'SXM',
					'SYR',
					'SWZ',
					'TCA',
					'TCD',
					'ATF',
					'TGO',
					'THA',
					'TJK',
					'TKL',
					'TLS',
					'TKM',
					'TUN',
					'TON',
					'TUR',
					'TTO',
					'TUV',
					'TWN',
					'TZA',
					'UKR',
					'UGA',
					'UMI',
					'USA',
					'URY',
					'UZB',
					'VAT',
					'VCT',
					'VEN',
					'VGB',
					'VIR',
					'VNM',
					'VUT',
					'WLF',
					'WSM',
					'YEM',
					'MYT',
					'ZAF',
					'ZMB',
					'ZWE',
				])
				.optional()
				.nullable(),
			contractAmount: z
				.strictObject({
					amount: z.number(),
					currency: z.enum([
						'ARS',
						'AUD',
						'BRL',
						'CAD',
						'COP',
						'CZK',
						'DKK',
						'EUR',
						'GBP',
						'ILS',
						'INR',
						'JPY',
						'MXN',
						'NOK',
						'NZD',
						'PHP',
						'PKR',
						'PLN',
						'RSD',
						'SEK',
						'SGD',
						'UAH',
						'USD',
						'ZAR',
					]),
				})
				.optional()
				.nullable(),
			customFields: z
				.array(
					z.strictObject({
						label: z.string().min(1),
						value: z.union([z.string(), z.array(z.string())]),
					}),
				)
				.optional(),
			frameworkScope: z
				.strictObject({
					scopeType: z.enum(['ALL', 'PARTIAL', 'NONE']),
					frameworkIds: z.array(z.string().min(1)).optional(),
				})
				.optional(),
		}),
	}),
	'vendors.startAssessment': z.strictObject({
		vendorId: z.union([pathId, z.number().int().nonnegative()]),
		body: z.strictObject({ assessmentTypeId: z.string().min(1) }),
	}),
	'vendors.uploadDocumentForAssessment': z.strictObject({
		vendorId: z.union([pathId, z.number().int().nonnegative()]),
		assessmentId: z.union([pathId, z.number().int().nonnegative()]),
		body: z.strictObject({
			file: binaryFile,
			type: z.string().min(1),
			title: z.string().min(1).optional(),
			description: z.string().min(1).optional(),
		}),
	}),
	'vendors.inviteToAssessment': z.strictObject({
		vendorId: z.union([pathId, z.number().int().nonnegative()]),
		assessmentId: z.union([pathId, z.number().int().nonnegative()]),
		body: z.strictObject({
			emailRecipients: z
				.array(
					z.strictObject({
						email: z.string().min(1),
						accessScope: z.enum(['EMAIL', 'DOMAIN']),
					}),
				)
				.min(1),
			message: z.string().min(1).optional(),
		}),
	}),
	'vendors.uploadDocumentToVendor': z.strictObject({
		vendorId: z.union([pathId, z.number().int().nonnegative()]),
		body: z.strictObject({
			file: binaryFile,
			type: z.string().min(1),
			title: z.string().min(1).optional(),
			description: z.string().min(1).optional(),
		}),
	}),
	'vendors.listExternalFindings': z.strictObject({
		vendorId: z.union([pathId, z.number().int().nonnegative()]),
		pageSize: z.number().int().min(1).max(100).optional(),
		pageCursor: z.string().min(1).optional(),
		q: z.string().min(1).optional(),
		severityMatchesAny: z
			.array(z.enum(['CRITICAL', 'HIGH', 'MEDIUM', 'LOW', 'INFO']))
			.min(1)
			.optional(),
		statusMatchesAny: z
			.array(z.enum(['ACTIVE', 'RESOLVED']))
			.min(1)
			.optional(),
		categoryMatchesAny: z
			.array(
				z.enum([
					'Application security',
					'Exposed application user interfaces',
					'Exposed services',
					'Exposed & leaked sensitive information',
					'End of life & outdated applications',
					'Sensitive interfaces exposure',
					'Threat intelligence',
					'Trust',
					'Vulnerabilities',
					'Vulnerable misconfigurations',
				]),
			)
			.min(1)
			.optional(),
		firstSeenStartDate: z.string().min(1).optional(),
		firstSeenEndDate: z.string().min(1).optional(),
		sort: z.enum(['firstSeenDate', 'severity', 'title']).optional(),
		direction: z.enum(['asc', 'desc']).optional(),
	}),
	'vendors.getExternalFinding': z.strictObject({
		vendorId: z.union([pathId, z.number().int().nonnegative()]),
		findingId: z.union([pathId, z.number().int().nonnegative()]),
	}),
	'vendors.listFindings': z.strictObject({
		vendorId: z.union([pathId, z.number().int().nonnegative()]),
		pageSize: z.number().int().min(1).max(100).optional(),
		pageCursor: z.string().min(1).optional(),
		securityReviewId: z.string().min(1).optional(),
		documentId: z.string().min(1).optional(),
	}),
	'vendors.createFinding': z.strictObject({
		vendorId: z.union([pathId, z.number().int().nonnegative()]),
		body: z.strictObject({
			content: z.string().min(1),
			riskStatus: z.enum(['ACCEPT', 'REMEDIATE', 'NONE']),
			remediation: z
				.strictObject({
					state: z.enum(['OPEN', 'CLOSED']).optional(),
					requirementNotes: z.string().min(1).optional(),
				})
				.optional(),
			securityReviewId: z.string().min(1).optional(),
			documentId: z.string().min(1).optional(),
		}),
	}),
	'vendors.updateFinding': z.strictObject({
		vendorId: z.union([pathId, z.number().int().nonnegative()]),
		findingId: z.union([pathId, z.number().int().nonnegative()]),
		body: z.strictObject({
			content: z.string().min(1).optional(),
			riskStatus: z.enum(['ACCEPT', 'REMEDIATE', 'NONE']).optional(),
			remediation: z
				.strictObject({
					state: z.enum(['OPEN', 'CLOSED']).optional(),
					requirementNotes: z.string().min(1).optional(),
				})
				.optional(),
		}),
	}),
	'vendors.deleteFinding': z.strictObject({
		vendorId: z.union([pathId, z.number().int().nonnegative()]),
		findingId: z.union([pathId, z.number().int().nonnegative()]),
	}),
	'vendors.uploadDocumentForSecurityReview': z.strictObject({
		vendorId: z.union([pathId, z.number().int().nonnegative()]),
		securityReviewId: z.union([pathId, z.number().int().nonnegative()]),
		body: z.strictObject({
			file: binaryFile,
			type: z.string().min(1),
			title: z.string().min(1).optional(),
			description: z.string().min(1).optional(),
		}),
	}),
	'vendors.deleteSecurityReviewDocument': z.strictObject({
		vendorId: z.union([pathId, z.number().int().nonnegative()]),
		securityReviewId: z.union([pathId, z.number().int().nonnegative()]),
		documentId: z.union([pathId, z.number().int().nonnegative()]),
	}),
	'vendors.setStatus': z.strictObject({
		vendorId: z.union([pathId, z.number().int().nonnegative()]),
		body: z.strictObject({ status: z.string().min(1) }),
	}),
	'vulnerabilities.list': z.strictObject({
		pageSize: z.number().int().min(1).max(100).optional(),
		pageCursor: z.string().min(1).optional(),
		isDeactivated: z.boolean().optional(),
		externalVulnerabilityId: z.string().min(1).optional(),
		isFixAvailable: z.boolean().optional(),
		packageIdentifier: z.string().min(1).optional(),
		slaDeadlineAfterDate: z.string().min(1).optional(),
		slaDeadlineBeforeDate: z.string().min(1).optional(),
		severity: z.enum(['CRITICAL', 'HIGH', 'LOW', 'MEDIUM']).optional(),
		integrationId: z.string().min(1).optional(),
		includeVulnerabilitiesWithoutSlas: z.boolean().optional(),
		vulnerableAssetId: z.string().min(1).optional(),
		q: z.string().min(1).optional(),
	}),
	'vulnerabilities.deactivateVulnerabilities': z.strictObject({
		body: z.strictObject({
			updates: z
				.array(
					z.strictObject({
						id: z.string().min(1),
						deactivateUntilDate: z.string().min(1).optional(),
						deactivateReason: z.string().min(1),
						shouldReactivateWhenFixable: z.boolean(),
					}),
				)
				.min(1),
		}),
	}),
	'vulnerabilities.reactivateVulnerabilities': z.strictObject({
		body: z.strictObject({
			updates: z.array(z.strictObject({ id: z.string().min(1) })).min(1),
		}),
	}),
	'vulnerabilities.get': z.strictObject({
		vulnerabilityId: z.union([pathId, z.number().int().nonnegative()]),
	}),
	'vulnerabilityRemediations.list': z.strictObject({
		pageSize: z.number().int().min(1).max(100).optional(),
		pageCursor: z.string().min(1).optional(),
		integrationId: z.string().min(1).optional(),
		severity: z.enum(['CRITICAL', 'HIGH', 'LOW', 'MEDIUM']).optional(),
		isRemediatedOnTime: z.boolean().optional(),
		remediatedAfterDate: z.string().min(1).optional(),
		remediatedBeforeDate: z.string().min(1).optional(),
	}),
	'vulnerabilityRemediations.acknowledgeSlaMissVulnerabilityRemediations':
		z.strictObject({
			body: z.strictObject({
				updates: z
					.array(
						z.strictObject({
							slaViolationComment: z.string().min(1),
							id: z.string().min(1),
						}),
					)
					.min(1),
			}),
		}),
	'vulnerableAssets.list': z.strictObject({
		q: z.string().min(1).optional(),
		pageSize: z.number().int().min(1).max(100).optional(),
		pageCursor: z.string().min(1).optional(),
		integrationId: z.string().min(1).optional(),
		assetType: z
			.enum([
				'SERVER',
				'SERVERLESS_FUNCTION',
				'CONTAINER',
				'CONTAINER_REPOSITORY',
				'CONTAINER_REPOSITORY_IMAGE',
				'CODE_REPOSITORY',
				'MANIFEST_FILE',
				'WORKSTATION',
				'OTHER',
			])
			.optional(),
		assetExternalAccountId: z.string().min(1).optional(),
	}),
	'vulnerableAssets.get': z.strictObject({
		vulnerableAssetId: z.union([pathId, z.number().int().nonnegative()]),
	}),
	'vendors.setAuditorVisibility': z.strictObject({
		vendorId: z.union([pathId, z.number().int().nonnegative()]),
		body: z.strictObject({ isVisibleToAuditors: z.boolean() }),
	}),
};
export const vantaEndpointOutputSchemas = {
	'businessUnits.list': z.union([
		z.looseObject({
			results: z.looseObject({
				data: z.array(
					z.looseObject({ id: z.string(), displayName: z.string() }),
				),
				pageInfo: z.looseObject({
					endCursor: z.string().nullish(),
					hasNextPage: z.boolean(),
					hasPreviousPage: z.boolean(),
					startCursor: z.string().nullish(),
				}),
			}),
		}),
		z.strictObject({}),
	]),
	'businessUnits.get': z.looseObject({
		id: z.string(),
		displayName: z.string(),
	}),
	'contracts.list': z.union([
		z.looseObject({
			results: z.looseObject({
				data: z.array(
					z.looseObject({
						id: z.string(),
						externalId: z.string().nullable(),
						name: z.string(),
						customerTrustAccountId: z.string().nullable(),
						executedDate: z.string().nullable(),
						creationDate: z.string(),
					}),
				),
				pageInfo: z.looseObject({
					endCursor: z.string().nullish(),
					hasNextPage: z.boolean(),
					hasPreviousPage: z.boolean(),
					startCursor: z.string().nullish(),
				}),
			}),
		}),
		z.strictObject({}),
	]),
	'contracts.get': z.looseObject({
		id: z.string(),
		externalId: z.string().nullable(),
		name: z.string(),
		customerTrustAccountId: z.string().nullable(),
		executedDate: z.string().nullable(),
		creationDate: z.string(),
	}),
	'controls.list': z.union([
		z.looseObject({
			results: z.looseObject({
				data: z.array(
					z.looseObject({
						id: z.string(),
						externalId: z.string().nullable(),
						name: z.string(),
						description: z.string(),
						source: z.string(),
						domains: z.array(z.string()),
						owner: z
							.looseObject({
								id: z.string(),
								displayName: z.string(),
								emailAddress: z.string(),
							})
							.nullable(),
						customFields: z.array(
							z.looseObject({
								label: z.string(),
								value: z.union([z.unknown(), z.unknown()]),
							}),
						),
						creationDate: z.string().nullable(),
						modificationDate: z.string().nullable(),
					}),
				),
				pageInfo: z.looseObject({
					endCursor: z.string().nullish(),
					hasNextPage: z.boolean(),
					hasPreviousPage: z.boolean(),
					startCursor: z.string().nullish(),
				}),
			}),
		}),
		z.strictObject({}),
	]),
	'controls.listDeactivatedControls': z.union([
		z.looseObject({
			results: z.looseObject({
				data: z.array(
					z.looseObject({
						id: z.string(),
						externalId: z.string().nullable(),
						name: z.string(),
						description: z.string(),
						source: z.string(),
						domains: z.array(z.string()),
						owner: z
							.looseObject({
								id: z.string(),
								displayName: z.string(),
								emailAddress: z.string(),
							})
							.nullable(),
						customFields: z.array(
							z.looseObject({
								label: z.string(),
								value: z.union([z.unknown(), z.unknown()]),
							}),
						),
						creationDate: z.string().nullable(),
						modificationDate: z.string().nullable(),
						frameworks: z.array(
							z.looseObject({
								id: z.string(),
								displayName: z.string(),
								shorthandName: z.string(),
								sections: z.array(z.unknown()),
							}),
						),
						deactivationReason: z.string().nullable(),
					}),
				),
				pageInfo: z.looseObject({
					endCursor: z.string().nullish(),
					hasNextPage: z.boolean(),
					hasPreviousPage: z.boolean(),
					startCursor: z.string().nullish(),
				}),
			}),
		}),
		z.strictObject({}),
	]),
	'controls.get': z.looseObject({
		id: z.string(),
		externalId: z.string().nullable(),
		name: z.string(),
		description: z.string(),
		source: z.string(),
		domains: z.array(z.string()),
		owner: z
			.looseObject({
				id: z.string(),
				displayName: z.string(),
				emailAddress: z.string(),
			})
			.nullable(),
		role: z.string().optional().nullable(),
		customFields: z.array(
			z.looseObject({
				label: z.string(),
				value: z.union([z.string(), z.array(z.string())]),
			}),
		),
		creationDate: z.string().nullable(),
		modificationDate: z.string().nullable(),
		implementationDetails: z.string().optional().nullable(),
		numDocumentsPassing: numeric,
		numDocumentsTotal: numeric,
		numTestsPassing: numeric,
		numTestsTotal: numeric,
		status: z.string(),
		note: z.string().nullable(),
	}),
	'controls.listDocuments': z.union([
		z.looseObject({
			results: z.looseObject({
				data: z.array(
					z.looseObject({
						id: z.string(),
						ownerId: z.string().nullable(),
						category: z.string(),
						description: z.string(),
						isSensitive: z.boolean(),
						title: z.string(),
						uploadStatus: z.string(),
						uploadStatusDate: z.string().nullable(),
						url: z.string().nullable(),
					}),
				),
				pageInfo: z.looseObject({
					endCursor: z.string().nullish(),
					hasNextPage: z.boolean(),
					hasPreviousPage: z.boolean(),
					startCursor: z.string().nullish(),
				}),
			}),
		}),
		z.strictObject({}),
	]),
	'controls.listTests': z.union([
		z.looseObject({
			results: z.looseObject({
				data: z.array(
					z.looseObject({
						id: z.string(),
						name: z.string(),
						lastTestRunDate: z.string(),
						latestFlipDate: z.string().nullable(),
						description: z.string(),
						failureDescription: z.string(),
						remediationDescription: z.string(),
						version: z.looseObject({ minor: numeric, major: numeric }),
						category: z.string(),
						integrations: z.array(z.string()),
						status: z.string(),
						deactivatedStatusInfo: z.looseObject({
							isDeactivated: z.boolean(),
							deactivatedReason: z.string().nullable(),
							lastUpdatedDate: z.string().nullable(),
						}),
						remediationStatusInfo: z.looseObject({
							status: z.string(),
							soonestRemediateByDate: z.string().nullable(),
							itemCount: numeric,
						}),
						owner: z
							.looseObject({
								id: z.string(),
								displayName: z.string(),
								emailAddress: z.string(),
							})
							.nullable(),
					}),
				),
				pageInfo: z.looseObject({
					endCursor: z.string().nullish(),
					hasNextPage: z.boolean(),
					hasPreviousPage: z.boolean(),
					startCursor: z.string().nullish(),
				}),
			}),
		}),
		z.strictObject({}),
	]),
	'customAssets.list': z.union([
		z.looseObject({
			results: z.looseObject({
				data: z.array(
					z.looseObject({
						id: z.string(),
						name: z.string().nullable(),
						description: z.string().nullable(),
					}),
				),
				pageInfo: z.looseObject({
					endCursor: z.string().nullish(),
					hasNextPage: z.boolean(),
					hasPreviousPage: z.boolean(),
					startCursor: z.string().nullish(),
				}),
			}),
		}),
		z.strictObject({}),
	]),
	'customerTrust.listAccounts': z.union([
		z.looseObject({
			results: z.looseObject({
				data: z.array(
					z.looseObject({
						id: z.string(),
						name: z.string(),
						emailDomain: z.string(),
						createdDate: z.string(),
						updatedDate: z.string(),
						ndaDetails: z.looseObject({
							ndaStatus: z.string(),
							ndaSatisfiedDate: z.string().nullable(),
						}),
						accessConfig: z
							.looseObject({
								autoApprovalEnabled: z.boolean(),
								grantAccessOption: z.unknown().nullable(),
							})
							.nullable(),
						customFields: z.array(
							z.looseObject({
								label: z.string(),
								value: z.union([z.unknown(), z.unknown()]),
							}),
						),
						tagsByCategory: z.array(
							z.looseObject({
								categoryId: z.string(),
								tagIds: z.array(z.unknown()),
							}),
						),
						customRevenueMetrics: z.array(
							z.looseObject({
								metricId: z.string(),
								displayName: z.string(),
								fieldName: z.string().nullable(),
								syncedAmount: numeric.nullable(),
								overrideAmount: numeric.nullable(),
								currency: z.string(),
							}),
						),
					}),
				),
				pageInfo: z.looseObject({
					endCursor: z.string().nullish(),
					hasNextPage: z.boolean(),
					hasPreviousPage: z.boolean(),
					startCursor: z.string().nullish(),
				}),
			}),
		}),
		z.strictObject({}),
	]),
	'customerTrust.getAccount': z.looseObject({
		id: z.string(),
		name: z.string(),
		emailDomain: z.string(),
		createdDate: z.string(),
		updatedDate: z.string(),
		ndaDetails: z.looseObject({
			ndaStatus: z.string(),
			ndaSatisfiedDate: z.string().nullable(),
		}),
		accessConfig: z
			.looseObject({
				autoApprovalEnabled: z.boolean(),
				grantAccessOption: z.string().nullable(),
			})
			.nullable(),
		customFields: z.array(
			z.looseObject({
				label: z.string(),
				value: z.union([z.string(), z.array(z.string())]),
			}),
		),
		tagsByCategory: z.array(
			z.looseObject({ categoryId: z.string(), tagIds: z.array(z.string()) }),
		),
		customRevenueMetrics: z.array(
			z.looseObject({
				metricId: z.string(),
				displayName: z.string(),
				fieldName: z.string().nullable(),
				syncedAmount: numeric.nullable(),
				overrideAmount: numeric.nullable(),
				currency: z.string(),
			}),
		),
	}),
	'customerTrust.listQuestionnaires': z.union([
		z.looseObject({
			results: z.looseObject({
				data: z.array(
					z.looseObject({
						id: z.string(),
						displayName: z.string(),
						type: z.string(),
						status: z.string(),
						statusLog: z.array(
							z.looseObject({
								updatedBy: z.looseObject({
									id: z.unknown(),
									displayName: z.unknown().nullable(),
									email: z.unknown().nullable(),
								}),
								updatedAt: z.string(),
								status: z.string(),
								message: z.string().nullable(),
							}),
						),
						tagAndCategoryIds: z.array(
							z.looseObject({ categoryId: z.string(), tagId: z.string() }),
						),
						createdDate: z.string(),
						updatedDate: z.string(),
					}),
				),
				pageInfo: z.looseObject({
					endCursor: z.string().nullish(),
					hasNextPage: z.boolean(),
					hasPreviousPage: z.boolean(),
					startCursor: z.string().nullish(),
				}),
			}),
		}),
		z.strictObject({}),
	]),
	'customerTrust.listAssignableUsers': z.union([
		z.looseObject({
			results: z.looseObject({
				data: z.array(
					z.looseObject({ id: z.string(), displayName: z.string() }),
				),
			}),
		}),
		z.strictObject({}),
	]),
	'customerTrust.getQuestionnaire': z.looseObject({
		id: z.string(),
		displayName: z.string(),
		url: z.string().optional().nullable(),
		type: z.string(),
		status: z.string(),
		statusLog: z.array(
			z.looseObject({
				updatedBy: z.looseObject({
					id: z.string(),
					displayName: z.string().nullable(),
					email: z.string().nullable(),
				}),
				updatedAt: z.string(),
				status: z.string(),
				message: z.string().nullable(),
			}),
		),
		ownerAssignment: z
			.looseObject({
				type: z.string(),
				id: z.string(),
				displayName: z.string().nullable(),
			})
			.optional()
			.nullable(),
		approverAssignment: z
			.looseObject({
				type: z.string(),
				id: z.string(),
				displayName: z.string().nullable(),
			})
			.optional()
			.nullable(),
		customerTrustAccountId: z.string().optional().nullable(),
		dueDate: z.string().optional().nullable(),
		metadata: z
			.array(z.looseObject({ value: z.string(), key: z.string() }))
			.optional()
			.nullable(),
		tagAndCategoryIds: z.array(
			z.looseObject({ categoryId: z.string(), tagId: z.string() }),
		),
		createdDate: z.string(),
		updatedDate: z.string(),
		completedDate: z.string().optional().nullable(),
	}),
	'customerTrust.listQuestionnaireResponses': z.union([
		z.looseObject({
			results: z.looseObject({
				data: z.array(
					z.looseObject({
						id: z.string(),
						question: z.string(),
						isPendingAnswerGeneration: z.boolean(),
						ownerAssignment: z
							.looseObject({
								type: z.string(),
								id: z.string(),
								displayName: z.string().nullable(),
							})
							.nullable(),
					}),
				),
				pageInfo: z.looseObject({
					endCursor: z.string().nullish(),
					hasNextPage: z.boolean(),
					hasPreviousPage: z.boolean(),
					startCursor: z.string().nullish(),
				}),
			}),
		}),
		z.strictObject({}),
	]),
	'customerTrust.getQuestionnaireResponse': z.looseObject({
		id: z.string(),
		sectionId: z.string().optional().nullable(),
		sequenceLabel: z.string().optional().nullable(),
		question: z.string(),
		editedBy: z
			.looseObject({
				id: z.string(),
				organizationId: z.string(),
				email: z.string(),
				givenName: z.string().nullable(),
				familyName: z.string().nullable(),
			})
			.optional()
			.nullable(),
		approvedBy: z
			.looseObject({
				id: z.string(),
				organizationId: z.string(),
				email: z.string(),
				givenName: z.string().nullable(),
				familyName: z.string().nullable(),
			})
			.optional()
			.nullable(),
		isPendingAnswerGeneration: z.boolean(),
		originType: z.string().optional().nullable(),
		answerSchema: z.string().optional().nullable(),
		answerPartsSchema: z
			.looseObject({
				$id: z.string().optional().nullable(),
				$ref: z.string().optional().nullable(),
				$schema: z.string().optional().nullable(),
				$comment: z.string().optional().nullable(),
				$defs: z.record(z.string(), z.unknown()).optional().nullable(),
				type: z
					.union([z.string(), z.array(z.string())])
					.optional()
					.nullable(),
				enum: z
					.array(
						z.union([
							z.string(),
							numeric,
							z.boolean(),
							z.record(z.string(), z.unknown()),
							z.array(z.unknown()),
							z.null(),
						]),
					)
					.optional()
					.nullable(),
				const: z
					.union([
						z.string(),
						numeric,
						z.boolean(),
						z.record(z.string(), z.unknown()),
						z.array(z.unknown()),
					])
					.optional()
					.nullable(),
				multipleOf: numeric.optional().nullable(),
				maximum: numeric.optional().nullable(),
				exclusiveMaximum: numeric.optional().nullable(),
				minimum: numeric.optional().nullable(),
				exclusiveMinimum: numeric.optional().nullable(),
				maxLength: numeric.optional().nullable(),
				minLength: numeric.optional().nullable(),
				pattern: z.string().optional().nullable(),
				items: z
					.union([
						z.union([z.record(z.string(), z.unknown()), z.boolean()]),
						z.array(z.union([z.record(z.string(), z.unknown()), z.boolean()])),
					])
					.optional()
					.nullable(),
				additionalItems: z
					.union([z.record(z.string(), z.unknown()), z.boolean()])
					.optional()
					.nullable(),
				maxItems: numeric.optional().nullable(),
				minItems: numeric.optional().nullable(),
				uniqueItems: z.boolean().optional().nullable(),
				contains: z
					.union([z.record(z.string(), z.unknown()), z.boolean()])
					.optional()
					.nullable(),
				maxProperties: numeric.optional().nullable(),
				minProperties: numeric.optional().nullable(),
				required: z.array(z.string()).optional().nullable(),
				properties: z.record(z.string(), z.unknown()).optional().nullable(),
				patternProperties: z
					.record(z.string(), z.unknown())
					.optional()
					.nullable(),
				additionalProperties: z
					.union([z.record(z.string(), z.unknown()), z.boolean()])
					.optional()
					.nullable(),
				dependencies: z.record(z.string(), z.unknown()).optional().nullable(),
				propertyNames: z
					.union([z.record(z.string(), z.unknown()), z.boolean()])
					.optional()
					.nullable(),
				if: z
					.union([z.record(z.string(), z.unknown()), z.boolean()])
					.optional()
					.nullable(),
				then: z
					.union([z.record(z.string(), z.unknown()), z.boolean()])
					.optional()
					.nullable(),
				else: z
					.union([z.record(z.string(), z.unknown()), z.boolean()])
					.optional()
					.nullable(),
				allOf: z
					.array(z.union([z.record(z.string(), z.unknown()), z.boolean()]))
					.optional()
					.nullable(),
				anyOf: z
					.array(z.union([z.record(z.string(), z.unknown()), z.boolean()]))
					.optional()
					.nullable(),
				oneOf: z
					.array(z.union([z.record(z.string(), z.unknown()), z.boolean()]))
					.optional()
					.nullable(),
				not: z
					.union([z.record(z.string(), z.unknown()), z.boolean()])
					.optional()
					.nullable(),
				format: z.string().optional().nullable(),
				contentMediaType: z.string().optional().nullable(),
				contentEncoding: z.string().optional().nullable(),
				definitions: z.record(z.string(), z.unknown()).optional().nullable(),
				title: z.string().optional().nullable(),
				description: z.string().optional().nullable(),
				default: z
					.union([
						z.string(),
						numeric,
						z.boolean(),
						z.record(z.string(), z.unknown()),
						z.array(z.unknown()),
					])
					.optional()
					.nullable(),
				readOnly: z.boolean().optional().nullable(),
				writeOnly: z.boolean().optional().nullable(),
				examples: z
					.union([
						z.string(),
						numeric,
						z.boolean(),
						z.record(z.string(), z.unknown()),
						z.array(z.unknown()),
					])
					.optional()
					.nullable(),
			})
			.optional()
			.nullable(),
		answerPartsValues: z.record(z.string(), z.unknown()).optional().nullable(),
		attachedEvidence: z
			.array(
				z.looseObject({ uploadedDocument: z.looseObject({ id: z.string() }) }),
			)
			.optional()
			.nullable(),
		generatedAnswerLogId: z.string().optional().nullable(),
		ownerAssignment: z
			.looseObject({
				type: z.string(),
				id: z.string(),
				displayName: z.string().nullable(),
			})
			.nullable(),
	}),
	'customerTrust.listTagCategories': z.union([
		z.looseObject({
			results: z.array(
				z.looseObject({ id: z.string(), displayName: z.string() }),
			),
		}),
		z.strictObject({}),
	]),
	'customerTrust.getTagsForCategory': z.looseObject({
		category: z.looseObject({ id: z.string(), displayName: z.string() }),
		tags: z.array(
			z.looseObject({
				id: z.string(),
				category: z.string(),
				displayName: z.string(),
			}),
		),
	}),
	'discoveredVendors.list': z.union([
		z.looseObject({
			results: z.looseObject({
				data: z.array(
					z.looseObject({
						id: z.string(),
						name: z.string(),
						normalizedName: z.string(),
						category: z.looseObject({ name: z.string() }).nullable(),
						source: z.string(),
						discoveredDate: z.string(),
						numberOfAccounts: numeric,
						ignored: z
							.looseObject({
								ignoredAtDate: z.string().nullable(),
								ignoredReason: z.string().nullable(),
								ignoredByUserId: z.string().nullable(),
							})
							.nullable(),
						rejected: z
							.looseObject({
								rejectedByUserId: z.string().nullable(),
								rejectedReason: z.string().nullable(),
								rejectedAtDate: z.string().nullable(),
							})
							.nullable(),
					}),
				),
				pageInfo: z.looseObject({
					endCursor: z.string().nullish(),
					hasNextPage: z.boolean(),
					hasPreviousPage: z.boolean(),
					startCursor: z.string().nullish(),
				}),
			}),
		}),
		z.strictObject({}),
	]),
	'discoveredVendors.listAccounts': z.union([
		z.looseObject({
			results: z.looseObject({
				data: z.array(
					z.union([
						z.looseObject({
							id: z.string(),
							email: z.string(),
							displayName: z.string(),
							type: z.string(),
						}),
						z.looseObject({
							id: z.string(),
							owner: z
								.looseObject({
									id: z.unknown(),
									email: z.unknown(),
									displayName: z.unknown(),
									type: z.unknown(),
								})
								.nullable(),
							type: z.string(),
						}),
					]),
				),
				pageInfo: z.looseObject({
					endCursor: z.string().nullish(),
					hasNextPage: z.boolean(),
					hasPreviousPage: z.boolean(),
					startCursor: z.string().nullish(),
				}),
			}),
		}),
		z.strictObject({}),
	]),
	'documents.list': z.union([
		z.looseObject({
			results: z.looseObject({
				data: z.array(
					z.looseObject({
						id: z.string(),
						ownerId: z.string().nullable(),
						category: z.string(),
						description: z.string(),
						isSensitive: z.boolean(),
						title: z.string(),
						uploadStatus: z.string(),
						uploadStatusDate: z.string().nullable(),
						url: z.string().nullable(),
					}),
				),
				pageInfo: z.looseObject({
					endCursor: z.string().nullish(),
					hasNextPage: z.boolean(),
					hasPreviousPage: z.boolean(),
					startCursor: z.string().nullish(),
				}),
			}),
		}),
		z.strictObject({}),
	]),
	'documents.get': z.looseObject({
		id: z.string(),
		ownerId: z.string().nullable(),
		category: z.string(),
		description: z.string(),
		isSensitive: z.boolean(),
		title: z.string(),
		uploadStatus: z.string(),
		uploadStatusDate: z.string().nullable(),
		url: z.string().nullable(),
		deactivatedStatus: z.looseObject({
			creationDate: z.string(),
			expiration: z.string().nullable(),
			reason: z.string().nullable(),
			isDeactivated: z.boolean(),
		}),
		note: z.string().nullable(),
		nextRenewalDate: z.string().nullable(),
		renewalCadence: z.string(),
		reminderWindow: z.string().nullable(),
		subscribers: z.array(z.string()),
	}),
	'documents.listControls': z.union([
		z.looseObject({
			results: z.looseObject({
				data: z.array(
					z.looseObject({
						id: z.string(),
						name: z.string().nullish(),
						title: z.string().nullish(),
						description: z.string().nullish(),
					}),
				),
				pageInfo: z.looseObject({
					hasNextPage: z.boolean(),
					endCursor: z.string().nullish(),
				}),
			}),
		}),
		z.strictObject({}),
	]),
	'documents.getDraftEvaluation': z.looseObject({ summary: z.string() }),
	'documents.listLinks': z.union([
		z.looseObject({
			results: z.looseObject({
				data: z.array(
					z.looseObject({
						id: z.string(),
						creationDate: z.string(),
						effectiveDate: z.string().nullable(),
						title: z.string(),
						url: z.string(),
						description: z.string(),
					}),
				),
				pageInfo: z.looseObject({
					endCursor: z.string().nullish(),
					hasNextPage: z.boolean(),
					hasPreviousPage: z.boolean(),
					startCursor: z.string().nullish(),
				}),
			}),
		}),
		z.strictObject({}),
	]),
	'documents.listFiles': z.union([
		z.looseObject({
			results: z.looseObject({
				data: z.array(
					z.looseObject({
						id: z.string(),
						fileName: z.string().nullable(),
						title: z.string(),
						description: z.string().nullable(),
						mimeType: z.string(),
						uploadedBy: z
							.looseObject({ type: z.string(), id: z.string() })
							.nullable(),
						creationDate: z.string(),
						updatedDate: z.string(),
						deletionDate: z.string().nullable(),
						effectiveDate: z.string().nullable(),
						url: z.string(),
					}),
				),
				pageInfo: z.looseObject({
					endCursor: z.string().nullish(),
					hasNextPage: z.boolean(),
					hasPreviousPage: z.boolean(),
					startCursor: z.string().nullish(),
				}),
			}),
		}),
		z.strictObject({}),
	]),
	'fourthParties.list': z.union([
		z.looseObject({
			results: z.looseObject({
				data: z.array(
					z.looseObject({
						id: z.string(),
						name: z.string(),
						url: z.string().nullable(),
						isMatched: z.boolean(),
						category: z.string().nullable(),
						locations: z.array(z.string()),
						sources: z.array(
							z.looseObject({ ingestionMethod: z.string(), url: z.string() }),
						),
						dependentVendorCount: numeric,
					}),
				),
				pageInfo: z.looseObject({
					endCursor: z.string().nullish(),
					hasNextPage: z.boolean(),
					hasPreviousPage: z.boolean(),
					startCursor: z.string().nullish(),
				}),
			}),
		}),
		z.strictObject({}),
	]),
	'fourthParties.listVendors': z.union([
		z.looseObject({
			results: z.looseObject({
				data: z.array(
					z.looseObject({
						vendorId: z.string(),
						name: z.string(),
						usage: z.looseObject({
							sources: z.array(
								z.looseObject({
									ingestionMethod: z.unknown(),
									url: z.unknown(),
								}),
							),
							locations: z.array(z.string()),
							category: z.string().nullable(),
							purpose: z.string().nullable(),
						}),
					}),
				),
				pageInfo: z.looseObject({
					endCursor: z.string().nullish(),
					hasNextPage: z.boolean(),
					hasPreviousPage: z.boolean(),
					startCursor: z.string().nullish(),
				}),
			}),
		}),
		z.strictObject({}),
	]),
	'frameworks.list': z.union([
		z.looseObject({
			results: z.looseObject({
				data: z.array(
					z.looseObject({
						id: z.string(),
						displayName: z.string(),
						shorthandName: z.string(),
						description: z.string(),
						numControlsCompleted: numeric,
						numControlsTotal: numeric,
						numDocumentsPassing: numeric,
						numDocumentsTotal: numeric,
						numTestsPassing: numeric,
						numTestsTotal: numeric,
						isPurchased: z.boolean(),
					}),
				),
				pageInfo: z.looseObject({
					endCursor: z.string().nullish(),
					hasNextPage: z.boolean(),
					hasPreviousPage: z.boolean(),
					startCursor: z.string().nullish(),
				}),
			}),
		}),
		z.strictObject({}),
	]),
	'frameworks.get': z.looseObject({
		id: z.string(),
		displayName: z.string(),
		shorthandName: z.string(),
		description: z.string(),
		status: z.string().optional().nullable(),
		numControlsCompleted: numeric,
		numControlsTotal: numeric,
		numDocumentsPassing: numeric,
		numDocumentsTotal: numeric,
		numTestsPassing: numeric,
		numTestsTotal: numeric,
		requirementCategories: z.array(
			z.looseObject({
				id: z.string(),
				name: z.string(),
				shorthand: z.string().nullable(),
				requirements: z.array(
					z.looseObject({
						controls: z.array(
							z.looseObject({
								description: z.unknown(),
								name: z.unknown(),
								externalId: z.unknown().nullable(),
								id: z.unknown(),
							}),
						),
						description: z.string().nullable(),
						shorthand: z.string().nullable(),
						name: z.string(),
						id: z.string(),
					}),
				),
			}),
		),
		activeVariants: z
			.array(z.looseObject({ id: z.string(), label: z.string() }))
			.optional()
			.nullable(),
		requirements: z
			.looseObject({
				scope: z.string(),
				variants: z.array(z.string()),
				items: z.array(
					z.looseObject({
						id: z.string(),
						name: z.string(),
						shorthand: z.string().nullable(),
						description: z.string().nullable(),
						parentRequirementId: z.string().nullable(),
						category: z
							.looseObject({ name: z.string(), id: z.string() })
							.nullable(),
						controlIds: z.array(z.string()),
					}),
				),
			})
			.optional()
			.nullable(),
	}),
	'frameworks.listControls': z.union([
		z.looseObject({
			results: z.looseObject({
				data: z.array(
					z.looseObject({
						id: z.string(),
						externalId: z.string().nullable(),
						name: z.string(),
						description: z.string(),
						source: z.string(),
						domains: z.array(z.string()),
						owner: z
							.looseObject({
								id: z.string(),
								displayName: z.string(),
								emailAddress: z.string(),
							})
							.nullable(),
						customFields: z.array(
							z.looseObject({
								label: z.string(),
								value: z.union([z.unknown(), z.unknown()]),
							}),
						),
						creationDate: z.string().nullable(),
						modificationDate: z.string().nullable(),
					}),
				),
				pageInfo: z.looseObject({
					endCursor: z.string().nullish(),
					hasNextPage: z.boolean(),
					hasPreviousPage: z.boolean(),
					startCursor: z.string().nullish(),
				}),
			}),
		}),
		z.strictObject({}),
	]),
	'groups.list': z.union([
		z.looseObject({
			results: z.looseObject({
				data: z.array(
					z.looseObject({
						id: z.string(),
						name: z.string(),
						creationDate: z.string().nullable(),
						description: z.string().nullable(),
						source: z.string(),
						personnelCount: numeric,
						pointOfContact: z
							.looseObject({ email: z.string(), displayName: z.string() })
							.nullable(),
					}),
				),
				pageInfo: z.looseObject({
					endCursor: z.string().nullish(),
					hasNextPage: z.boolean(),
					hasPreviousPage: z.boolean(),
					startCursor: z.string().nullish(),
				}),
			}),
		}),
		z.strictObject({}),
	]),
	'groups.listImportableIdpGroups': z.union([
		z.looseObject({
			results: z.looseObject({
				data: z.array(
					z.looseObject({
						id: z.string(),
						name: z.string(),
						integrationId: z.string(),
						externalAccountId: z.string().nullable(),
					}),
				),
				pageInfo: z.looseObject({
					endCursor: z.string().nullish(),
					hasNextPage: z.boolean(),
					hasPreviousPage: z.boolean(),
					startCursor: z.string().nullish(),
				}),
			}),
		}),
		z.strictObject({}),
	]),
	'groups.get': z.looseObject({
		id: z.string(),
		name: z.string(),
		creationDate: z.string().nullable(),
		description: z.string().nullable(),
		source: z.string(),
		personnelCount: numeric,
		pointOfContact: z
			.looseObject({ email: z.string(), displayName: z.string() })
			.nullable(),
	}),
	'groups.getMembers': z.array(
		z.looseObject({
			id: z.string(),
			userId: z.string().nullable(),
			emailAddress: z.string(),
			employment: z.looseObject({
				status: z.string(),
				startDate: z.string(),
				jobTitle: z.string().nullable(),
				endDate: z.string().nullable(),
			}),
			leaveInfo: z
				.looseObject({
					startDate: z.string(),
					endDate: z.string().nullable(),
					status: z.string(),
				})
				.nullable(),
			groupIds: z.array(z.string()),
			name: z.looseObject({
				first: z.string().nullable(),
				last: z.string().nullable(),
				display: z.string(),
			}),
			sources: z.looseObject({
				employment: z.looseObject({
					endDate: z.union([
						z.looseObject({ type: z.string() }),
						z.looseObject({ type: z.string() }),
						z.looseObject({
							integrationId: z.string(),
							resourceId: z.string().nullable(),
							type: z.string(),
						}),
					]),
					startDate: z.union([
						z.looseObject({ type: z.string() }),
						z.looseObject({ type: z.string() }),
						z.looseObject({
							integrationId: z.string(),
							resourceId: z.string().nullable(),
							type: z.string(),
						}),
					]),
				}),
				emailAddress: z.union([
					z.looseObject({ type: z.string() }),
					z.looseObject({ type: z.string() }),
					z.looseObject({
						integrationId: z.string(),
						resourceId: z.string().nullable(),
						type: z.string(),
					}),
				]),
			}),
			tasksSummary: z.looseObject({
				details: z.looseObject({
					completeTrainings: z.looseObject({
						taskType: z.string(),
						status: z.string(),
						dueDate: z.string().nullable(),
						completionDate: z.string().nullable(),
						disabled: z
							.looseObject({ date: z.string(), reason: z.string().nullable() })
							.nullable(),
						incompleteTrainings: z.array(z.looseObject({ name: z.unknown() })),
						completedTrainings: z.array(z.looseObject({ name: z.unknown() })),
					}),
					acceptPolicies: z.looseObject({
						taskType: z.string(),
						status: z.string(),
						dueDate: z.string().nullable(),
						completionDate: z.string().nullable(),
						disabled: z
							.looseObject({ date: z.string(), reason: z.string().nullable() })
							.nullable(),
						unacceptedPolicies: z.array(z.looseObject({ name: z.unknown() })),
						acceptedPolicies: z.array(z.looseObject({ name: z.unknown() })),
					}),
					completeCustomTasks: z.looseObject({
						taskType: z.string(),
						status: z.string(),
						dueDate: z.string().nullable(),
						completionDate: z.string().nullable(),
						disabled: z
							.looseObject({ date: z.string(), reason: z.string().nullable() })
							.nullable(),
						incompleteCustomTasks: z.array(
							z.looseObject({ name: z.unknown() }),
						),
						completedCustomTasks: z.array(z.looseObject({ name: z.unknown() })),
					}),
					completeOffboardingCustomTasks: z.looseObject({
						taskType: z.string(),
						status: z.string(),
						dueDate: z.string().nullable(),
						completionDate: z.string().nullable(),
						disabled: z
							.looseObject({ date: z.string(), reason: z.string().nullable() })
							.nullable(),
						incompleteCustomOffboardingTasks: z.array(
							z.looseObject({ name: z.unknown() }),
						),
						completedCustomOffboardingTasks: z.array(
							z.looseObject({ name: z.unknown() }),
						),
					}),
					installDeviceMonitoring: z.looseObject({
						taskType: z.string(),
						status: z.string(),
						dueDate: z.string().nullable(),
						completionDate: z.string().nullable(),
						disabled: z
							.looseObject({ date: z.string(), reason: z.string().nullable() })
							.nullable(),
					}),
					completeBackgroundChecks: z.looseObject({
						taskType: z.string(),
						status: z.string(),
						dueDate: z.string().nullable(),
						completionDate: z.string().nullable(),
						disabled: z
							.looseObject({ date: z.string(), reason: z.string().nullable() })
							.nullable(),
					}),
				}),
				status: z.string(),
				dueDate: z.string().nullable(),
				completionDate: z.string().nullable(),
			}),
			programScopeIds: z.array(z.string()).optional().nullable(),
		}),
	),
	'groups.getTaskRequirementSet': z
		.looseObject({
			id: z.string(),
			name: z.string(),
			description: z.string().nullable(),
			isReusable: z.boolean(),
			createdAt: z.string(),
			updatedAt: z.string(),
			taskRequirements: z.looseObject({
				onboarding: z.looseObject({
					policyAcceptance: z.union([
						z.looseObject({ required: z.boolean() }),
						z.looseObject({ required: z.boolean(), acceptAll: z.boolean() }),
						z.looseObject({
							required: z.boolean(),
							acceptAll: z.boolean(),
							policyTypes: z.array(z.unknown()),
						}),
					]),
					backgroundCheck: z.union([
						z.looseObject({ required: z.boolean() }),
						z.looseObject({
							required: z.boolean(),
							cutoffDate: z.string().nullable(),
						}),
					]),
					securityTraining: z.union([
						z.looseObject({ required: z.boolean() }),
						z.looseObject({
							required: z.boolean(),
							requiredCategories: z.array(z.unknown()),
							requirementIds: z.array(z.unknown()),
						}),
					]),
					deviceMonitoring: z.union([
						z.looseObject({ required: z.boolean() }),
						z.looseObject({ required: z.boolean(), installPrompt: z.string() }),
					]),
					custom: z.union([
						z.looseObject({ required: z.boolean() }),
						z.looseObject({
							required: z.boolean(),
							requirements: z.array(z.unknown()),
						}),
					]),
				}),
				offboarding: z.looseObject({
					accountDeactivation: z.union([
						z.looseObject({ required: z.boolean() }),
						z.looseObject({
							required: z.boolean(),
							accounts: z.union([z.unknown(), z.unknown()]),
						}),
					]),
					custom: z.union([
						z.looseObject({ required: z.boolean() }),
						z.looseObject({
							required: z.boolean(),
							requirements: z.array(z.unknown()),
						}),
					]),
				}),
			}),
		})
		.nullable(),
	'integrations.list': z.union([
		z.looseObject({
			results: z.looseObject({
				data: z.array(
					z.looseObject({
						integrationId: z.string(),
						displayName: z.string(),
						resourceKinds: z.array(z.string()),
						connections: z.array(
							z.looseObject({
								connectionId: z.string(),
								isDisabled: z.boolean(),
								connectionErrorMessage: z.string().nullable(),
							}),
						),
					}),
				),
				pageInfo: z.looseObject({
					endCursor: z.string().nullish(),
					hasNextPage: z.boolean(),
					hasPreviousPage: z.boolean(),
					startCursor: z.string().nullish(),
				}),
			}),
		}),
		z.strictObject({}),
	]),
	'integrations.get': z.looseObject({
		integrationId: z.string(),
		displayName: z.string(),
		resourceKinds: z.array(z.string()),
		connections: z.array(
			z.looseObject({
				connectionId: z.string(),
				isDisabled: z.boolean(),
				connectionErrorMessage: z.string().nullable(),
			}),
		),
	}),
	'integrations.listResourceKindSummaries': z.union([
		z.array(
			z.looseObject({
				integrationId: z.string(),
				resourceKind: z.string(),
				isScopable: z.boolean(),
				canUpdateDescription: z.boolean(),
				canUpdateOwner: z.boolean(),
			}),
		),
		z.strictObject({}).transform(() => []),
	]),
	'integrations.getResourceKindDetails': z.looseObject({
		integrationId: z.string(),
		resourceKind: z.string(),
		isScopable: z.boolean(),
		canUpdateDescription: z.boolean(),
		canUpdateOwner: z.boolean(),
		numResources: numeric,
		numInScope: numeric,
		numOwned: numeric,
		numWithDescription: numeric,
	}),
	'issues.list': z.union([
		z.looseObject({
			results: z.looseObject({
				data: z.array(
					z.union([
						z.looseObject({
							id: z.string(),
							readableIssueId: z.string(),
							createdDate: z.string(),
							createdBy: z.looseObject({
								actorType: z.string(),
								actorId: z.string(),
							}),
							lastModifiedBy: z.looseObject({
								actorType: z.string(),
								actorId: z.string(),
							}),
							lastModifiedDate: z.string(),
							title: z.string(),
							description: z.string(),
							owners: z.array(
								z.looseObject({ ownerType: z.unknown(), ownerId: z.unknown() }),
							),
							severity: z.string(),
							status: z.string(),
							rootCause: z.string().nullable(),
							correctiveAction: z.string().nullable(),
							dueDate: z.string().nullable(),
							source: z.looseObject({ sourceType: z.unknown() }).nullable(),
							controlDomain: z.string().nullable(),
							closedMetadata: z
								.looseObject({
									reason: z.unknown(),
									comment: z.unknown(),
									closedAt: z.unknown(),
								})
								.nullable(),
							detectedDate: z.string(),
							mappedControlIds: z.array(z.string()),
							mappedRiskScenarioIds: z.array(z.string()),
							mappedPolicyIds: z.array(z.string()),
							customFields: z.array(
								z.looseObject({ label: z.unknown(), value: z.unknown() }),
							),
							template: z.string(),
							type: z.string().nullable(),
						}),
						z.looseObject({
							id: z.string(),
							readableIssueId: z.string(),
							createdDate: z.string(),
							createdBy: z.looseObject({
								actorType: z.string(),
								actorId: z.string(),
							}),
							lastModifiedBy: z.looseObject({
								actorType: z.string(),
								actorId: z.string(),
							}),
							lastModifiedDate: z.string(),
							title: z.string(),
							description: z.string(),
							owners: z.array(
								z.looseObject({ ownerType: z.unknown(), ownerId: z.unknown() }),
							),
							severity: z.string(),
							status: z.string(),
							rootCause: z.string().nullable(),
							correctiveAction: z.string().nullable(),
							dueDate: z.string().nullable(),
							source: z.looseObject({ sourceType: z.unknown() }).nullable(),
							controlDomain: z.string().nullable(),
							closedMetadata: z
								.looseObject({
									reason: z.unknown(),
									comment: z.unknown(),
									closedAt: z.unknown(),
								})
								.nullable(),
							detectedDate: z.string(),
							mappedControlIds: z.array(z.string()),
							mappedRiskScenarioIds: z.array(z.string()),
							mappedPolicyIds: z.array(z.string()),
							customFields: z.array(
								z.looseObject({ label: z.unknown(), value: z.unknown() }),
							),
							template: z.string(),
							requiredResources: z.string().nullable(),
							systemsDescription: z.string().nullable(),
						}),
						z.looseObject({
							id: z.string(),
							readableIssueId: z.string(),
							createdDate: z.string(),
							createdBy: z.looseObject({
								actorType: z.string(),
								actorId: z.string(),
							}),
							lastModifiedBy: z.looseObject({
								actorType: z.string(),
								actorId: z.string(),
							}),
							lastModifiedDate: z.string(),
							title: z.string(),
							description: z.string(),
							owners: z.array(
								z.looseObject({ ownerType: z.unknown(), ownerId: z.unknown() }),
							),
							severity: z.string(),
							status: z.string(),
							rootCause: z.string().nullable(),
							correctiveAction: z.string().nullable(),
							dueDate: z.string().nullable(),
							source: z.looseObject({ sourceType: z.unknown() }).nullable(),
							controlDomain: z.string().nullable(),
							closedMetadata: z
								.looseObject({
									reason: z.unknown(),
									comment: z.unknown(),
									closedAt: z.unknown(),
								})
								.nullable(),
							detectedDate: z.string(),
							mappedControlIds: z.array(z.string()),
							mappedRiskScenarioIds: z.array(z.string()),
							mappedPolicyIds: z.array(z.string()),
							customFields: z.array(
								z.looseObject({ label: z.unknown(), value: z.unknown() }),
							),
							template: z.string(),
							vulnerabilityType: z.string().nullable(),
							lastDetectedDate: z.string().nullable(),
							initialEvaluationDate: z.string().nullable(),
							initialPainRating: z.string().nullable(),
							initialPainDueDate: z.string().nullable(),
							latestEvaluationDate: z.string().nullable(),
							latestPainRating: z.string().nullable(),
							latestPainDueDate: z.string().nullable(),
							latestTargetPainRating: z.string().nullable(),
							latestTargetPainDueDate: z.string().nullable(),
							painDueDateUpdatedDate: z.string().nullable(),
							impact: z.string().nullable(),
							additionalDetails: z.string().nullable(),
							isKnownExploitedVulnerability: z.boolean().nullable(),
							isInternetReachable: z.boolean().nullable(),
							isLikelyExploitable: z.boolean().nullable(),
							finalDisposition: z.string().nullable(),
							acceptanceRationale: z.string().nullable(),
							overdueReason: z.string().nullable(),
							detectability: z.string().nullable(),
							impactToOffering: z.string().nullable(),
							chainingRisk: z.string().nullable(),
							privilegeImpact: z.string().nullable(),
						}),
					]),
				),
				pageInfo: z.looseObject({
					endCursor: z.string().nullish(),
					hasNextPage: z.boolean(),
					hasPreviousPage: z.boolean(),
					startCursor: z.string().nullish(),
				}),
			}),
		}),
		z.strictObject({}),
	]),
	'issues.get': z.union([
		z.looseObject({
			id: z.string(),
			readableIssueId: z.string(),
			createdDate: z.string(),
			createdBy: z.looseObject({ actorType: z.string(), actorId: z.string() }),
			lastModifiedBy: z.looseObject({
				actorType: z.string(),
				actorId: z.string(),
			}),
			lastModifiedDate: z.string(),
			title: z.string(),
			description: z.string(),
			owners: z.array(
				z.looseObject({ ownerType: z.string(), ownerId: z.string() }),
			),
			severity: z.string(),
			status: z.string(),
			rootCause: z.string().nullable(),
			correctiveAction: z.string().nullable(),
			dueDate: z.string().nullable(),
			source: z.looseObject({ sourceType: z.string() }).nullable(),
			controlDomain: z.string().nullable(),
			closedMetadata: z
				.looseObject({
					reason: z.string(),
					comment: z.string(),
					closedAt: z.string(),
				})
				.nullable(),
			detectedDate: z.string(),
			mappedControlIds: z.array(z.string()),
			mappedRiskScenarioIds: z.array(z.string()),
			mappedPolicyIds: z.array(z.string()),
			customFields: z.array(
				z.looseObject({
					label: z.string(),
					value: z.union([z.string(), z.array(z.string())]),
				}),
			),
			template: z.string(),
			type: z.string().nullable(),
		}),
		z.looseObject({
			id: z.string(),
			readableIssueId: z.string(),
			createdDate: z.string(),
			createdBy: z.looseObject({ actorType: z.string(), actorId: z.string() }),
			lastModifiedBy: z.looseObject({
				actorType: z.string(),
				actorId: z.string(),
			}),
			lastModifiedDate: z.string(),
			title: z.string(),
			description: z.string(),
			owners: z.array(
				z.looseObject({ ownerType: z.string(), ownerId: z.string() }),
			),
			severity: z.string(),
			status: z.string(),
			rootCause: z.string().nullable(),
			correctiveAction: z.string().nullable(),
			dueDate: z.string().nullable(),
			source: z.looseObject({ sourceType: z.string() }).nullable(),
			controlDomain: z.string().nullable(),
			closedMetadata: z
				.looseObject({
					reason: z.string(),
					comment: z.string(),
					closedAt: z.string(),
				})
				.nullable(),
			detectedDate: z.string(),
			mappedControlIds: z.array(z.string()),
			mappedRiskScenarioIds: z.array(z.string()),
			mappedPolicyIds: z.array(z.string()),
			customFields: z.array(
				z.looseObject({
					label: z.string(),
					value: z.union([z.string(), z.array(z.string())]),
				}),
			),
			template: z.string(),
			requiredResources: z.string().nullable(),
			systemsDescription: z.string().nullable(),
		}),
		z.looseObject({
			id: z.string(),
			readableIssueId: z.string(),
			createdDate: z.string(),
			createdBy: z.looseObject({ actorType: z.string(), actorId: z.string() }),
			lastModifiedBy: z.looseObject({
				actorType: z.string(),
				actorId: z.string(),
			}),
			lastModifiedDate: z.string(),
			title: z.string(),
			description: z.string(),
			owners: z.array(
				z.looseObject({ ownerType: z.string(), ownerId: z.string() }),
			),
			severity: z.string(),
			status: z.string(),
			rootCause: z.string().nullable(),
			correctiveAction: z.string().nullable(),
			dueDate: z.string().nullable(),
			source: z.looseObject({ sourceType: z.string() }).nullable(),
			controlDomain: z.string().nullable(),
			closedMetadata: z
				.looseObject({
					reason: z.string(),
					comment: z.string(),
					closedAt: z.string(),
				})
				.nullable(),
			detectedDate: z.string(),
			mappedControlIds: z.array(z.string()),
			mappedRiskScenarioIds: z.array(z.string()),
			mappedPolicyIds: z.array(z.string()),
			customFields: z.array(
				z.looseObject({
					label: z.string(),
					value: z.union([z.string(), z.array(z.string())]),
				}),
			),
			template: z.string(),
			vulnerabilityType: z.string().nullable(),
			lastDetectedDate: z.string().nullable(),
			initialEvaluationDate: z.string().nullable(),
			initialPainRating: z.string().nullable(),
			initialPainDueDate: z.string().nullable(),
			latestEvaluationDate: z.string().nullable(),
			latestPainRating: z.string().nullable(),
			latestPainDueDate: z.string().nullable(),
			latestTargetPainRating: z.string().nullable(),
			latestTargetPainDueDate: z.string().nullable(),
			painDueDateUpdatedDate: z.string().nullable(),
			impact: z.string().nullable(),
			additionalDetails: z.string().nullable(),
			isKnownExploitedVulnerability: z.boolean().nullable(),
			isInternetReachable: z.boolean().nullable(),
			isLikelyExploitable: z.boolean().nullable(),
			finalDisposition: z.string().nullable(),
			acceptanceRationale: z.string().nullable(),
			overdueReason: z.string().nullable(),
			detectability: z.string().nullable(),
			impactToOffering: z.string().nullable(),
			chainingRisk: z.string().nullable(),
			privilegeImpact: z.string().nullable(),
		}),
	]),
	'knowledgeBase.listAnswerLibraryEntries': z.union([
		z.looseObject({
			results: z.looseObject({
				data: z.array(
					z.looseObject({
						id: z.string(),
						question: z.string(),
						answer: z.string(),
						expirationStatus: z.string(),
						ownerAssignment: z
							.looseObject({
								type: z.string(),
								id: z.string(),
								displayName: z.string().nullable(),
							})
							.nullable(),
						expirationDate: z.string().nullable(),
						createdAt: z.string(),
						lastUpdated: z.string(),
						lastVerified: z.string().nullable(),
						tags: z.array(
							z.looseObject({ categoryId: z.string(), tagId: z.string() }),
						),
					}),
				),
				pageInfo: z.looseObject({
					endCursor: z.string().nullish(),
					hasNextPage: z.boolean(),
					hasPreviousPage: z.boolean(),
					startCursor: z.string().nullish(),
				}),
			}),
		}),
		z.strictObject({}),
	]),
	'knowledgeBase.getAnswerLibraryEntry': z.looseObject({
		id: z.string(),
		question: z.string(),
		answer: z.string(),
		expirationStatus: z.string(),
		ownerAssignment: z
			.looseObject({
				type: z.string(),
				id: z.string(),
				displayName: z.string().nullable(),
			})
			.nullable(),
		expirationDate: z.string().nullable(),
		createdAt: z.string(),
		lastUpdated: z.string(),
		lastVerified: z.string().nullable(),
		tags: z.array(z.looseObject({ categoryId: z.string(), tagId: z.string() })),
	}),
	'monitoredComputers.list': z.union([
		z.looseObject({
			results: z.looseObject({
				data: z.array(
					z.looseObject({
						id: z.string(),
						integrationId: z.string(),
						lastCheckDate: z.string().nullable(),
						screenlock: z.looseObject({ outcome: z.string() }),
						diskEncryption: z.looseObject({ outcome: z.string() }),
						antivirusInstallation: z.looseObject({ outcome: z.string() }),
						operatingSystem: z
							.looseObject({ type: z.string(), version: z.string().nullable() })
							.nullable(),
						owner: z
							.looseObject({
								id: z.string(),
								displayName: z.string(),
								emailAddress: z.string(),
							})
							.nullable(),
						serialNumber: z.string().nullable(),
						udid: z.string().nullable(),
					}),
				),
				pageInfo: z.looseObject({
					endCursor: z.string().nullish(),
					hasNextPage: z.boolean(),
					hasPreviousPage: z.boolean(),
					startCursor: z.string().nullish(),
				}),
			}),
		}),
		z.strictObject({}),
	]),
	'monitoredComputers.get': z.looseObject({
		id: z.string(),
		integrationId: z.string(),
		lastCheckDate: z.string().nullable(),
		screenlock: z.looseObject({ outcome: z.string() }),
		diskEncryption: z.looseObject({ outcome: z.string() }),
		antivirusInstallation: z.looseObject({ outcome: z.string() }),
		operatingSystem: z
			.looseObject({ type: z.string(), version: z.string().nullable() })
			.nullable(),
		owner: z
			.looseObject({
				id: z.string(),
				displayName: z.string(),
				emailAddress: z.string(),
			})
			.nullable(),
		serialNumber: z.string().nullable(),
		udid: z.string().nullable(),
	}),
	'organization.get': z.looseObject({
		id: z.string(),
		displayName: z.string(),
		region: z.string(),
	}),
	'organization.getCompanyProfile': z.looseObject({
		displayName: z.string().nullable(),
		legalName: z.string().nullable(),
		mailingAddress: z.string().nullable(),
		telephone: z.string().nullable(),
		websiteUrl: z.string().nullable(),
		urls: z.array(z.string()),
		USCompany: z.boolean().nullable(),
		emailDomain: z.string().nullable(),
		companySize: z.string().nullable(),
		operatingRegions: z.array(z.string()),
		workplaceTypes: z.array(z.string()),
		physicalDataCenters: z.boolean().nullable(),
		boardOfDirectors: z.boolean().nullable(),
		portableDevices: z.boolean().nullable(),
		externalSupport: z.boolean().nullable(),
		sensitiveDataTypes: z.array(z.string()),
	}),
	'people.list': z.union([
		z.looseObject({
			results: z.looseObject({
				data: z.array(
					z.looseObject({
						id: z.string(),
						userId: z.string().nullable(),
						emailAddress: z.string(),
						employment: z.looseObject({
							status: z.string(),
							startDate: z.string(),
							jobTitle: z.string().nullable(),
							endDate: z.string().nullable(),
						}),
						leaveInfo: z
							.looseObject({
								startDate: z.string(),
								endDate: z.string().nullable(),
								status: z.string(),
							})
							.nullable(),
						groupIds: z.array(z.string()),
						name: z.looseObject({
							first: z.string().nullable(),
							last: z.string().nullable(),
							display: z.string(),
						}),
						sources: z.looseObject({
							employment: z.looseObject({
								endDate: z.union([z.unknown(), z.unknown(), z.unknown()]),
								startDate: z.union([z.unknown(), z.unknown(), z.unknown()]),
							}),
							emailAddress: z.union([
								z.looseObject({ type: z.unknown() }),
								z.looseObject({ type: z.unknown() }),
								z.looseObject({
									integrationId: z.unknown(),
									resourceId: z.unknown().nullable(),
									type: z.unknown(),
								}),
							]),
						}),
						tasksSummary: z.looseObject({
							details: z.looseObject({
								completeTrainings: z.looseObject({
									taskType: z.unknown(),
									status: z.unknown(),
									dueDate: z.unknown().nullable(),
									completionDate: z.unknown().nullable(),
									disabled: z.unknown().nullable(),
									incompleteTrainings: z.unknown(),
									completedTrainings: z.unknown(),
								}),
								acceptPolicies: z.looseObject({
									taskType: z.unknown(),
									status: z.unknown(),
									dueDate: z.unknown().nullable(),
									completionDate: z.unknown().nullable(),
									disabled: z.unknown().nullable(),
									unacceptedPolicies: z.unknown(),
									acceptedPolicies: z.unknown(),
								}),
								completeCustomTasks: z.looseObject({
									taskType: z.unknown(),
									status: z.unknown(),
									dueDate: z.unknown().nullable(),
									completionDate: z.unknown().nullable(),
									disabled: z.unknown().nullable(),
									incompleteCustomTasks: z.unknown(),
									completedCustomTasks: z.unknown(),
								}),
								completeOffboardingCustomTasks: z.looseObject({
									taskType: z.unknown(),
									status: z.unknown(),
									dueDate: z.unknown().nullable(),
									completionDate: z.unknown().nullable(),
									disabled: z.unknown().nullable(),
									incompleteCustomOffboardingTasks: z.unknown(),
									completedCustomOffboardingTasks: z.unknown(),
								}),
								installDeviceMonitoring: z.looseObject({
									taskType: z.unknown(),
									status: z.unknown(),
									dueDate: z.unknown().nullable(),
									completionDate: z.unknown().nullable(),
									disabled: z.unknown().nullable(),
								}),
								completeBackgroundChecks: z.looseObject({
									taskType: z.unknown(),
									status: z.unknown(),
									dueDate: z.unknown().nullable(),
									completionDate: z.unknown().nullable(),
									disabled: z.unknown().nullable(),
								}),
							}),
							status: z.string(),
							dueDate: z.string().nullable(),
							completionDate: z.string().nullable(),
						}),
					}),
				),
				pageInfo: z.looseObject({
					endCursor: z.string().nullish(),
					hasNextPage: z.boolean(),
					hasPreviousPage: z.boolean(),
					startCursor: z.string().nullish(),
				}),
			}),
		}),
		z.strictObject({}),
	]),
	'people.get': z.looseObject({
		id: z.string(),
		userId: z.string().nullable(),
		emailAddress: z.string(),
		employment: z.looseObject({
			status: z.string(),
			startDate: z.string(),
			jobTitle: z.string().nullable(),
			endDate: z.string().nullable(),
		}),
		leaveInfo: z
			.looseObject({
				startDate: z.string(),
				endDate: z.string().nullable(),
				status: z.string(),
			})
			.nullable(),
		groupIds: z.array(z.string()),
		name: z.looseObject({
			first: z.string().nullable(),
			last: z.string().nullable(),
			display: z.string(),
		}),
		sources: z.looseObject({
			employment: z.looseObject({
				endDate: z.union([
					z.looseObject({ type: z.string() }),
					z.looseObject({ type: z.string() }),
					z.looseObject({
						integrationId: z.string(),
						resourceId: z.string().nullable(),
						type: z.string(),
					}),
				]),
				startDate: z.union([
					z.looseObject({ type: z.string() }),
					z.looseObject({ type: z.string() }),
					z.looseObject({
						integrationId: z.string(),
						resourceId: z.string().nullable(),
						type: z.string(),
					}),
				]),
			}),
			emailAddress: z.union([
				z.looseObject({ type: z.string() }),
				z.looseObject({ type: z.string() }),
				z.looseObject({
					integrationId: z.string(),
					resourceId: z.string().nullable(),
					type: z.string(),
				}),
			]),
		}),
		tasksSummary: z.looseObject({
			details: z.looseObject({
				completeTrainings: z.looseObject({
					taskType: z.string(),
					status: z.string(),
					dueDate: z.string().nullable(),
					completionDate: z.string().nullable(),
					disabled: z
						.looseObject({ date: z.string(), reason: z.string().nullable() })
						.nullable(),
					incompleteTrainings: z.array(z.looseObject({ name: z.string() })),
					completedTrainings: z.array(z.looseObject({ name: z.string() })),
				}),
				acceptPolicies: z.looseObject({
					taskType: z.string(),
					status: z.string(),
					dueDate: z.string().nullable(),
					completionDate: z.string().nullable(),
					disabled: z
						.looseObject({ date: z.string(), reason: z.string().nullable() })
						.nullable(),
					unacceptedPolicies: z.array(z.looseObject({ name: z.string() })),
					acceptedPolicies: z.array(z.looseObject({ name: z.string() })),
				}),
				completeCustomTasks: z.looseObject({
					taskType: z.string(),
					status: z.string(),
					dueDate: z.string().nullable(),
					completionDate: z.string().nullable(),
					disabled: z
						.looseObject({ date: z.string(), reason: z.string().nullable() })
						.nullable(),
					incompleteCustomTasks: z.array(z.looseObject({ name: z.string() })),
					completedCustomTasks: z.array(z.looseObject({ name: z.string() })),
				}),
				completeOffboardingCustomTasks: z.looseObject({
					taskType: z.string(),
					status: z.string(),
					dueDate: z.string().nullable(),
					completionDate: z.string().nullable(),
					disabled: z
						.looseObject({ date: z.string(), reason: z.string().nullable() })
						.nullable(),
					incompleteCustomOffboardingTasks: z.array(
						z.looseObject({ name: z.string() }),
					),
					completedCustomOffboardingTasks: z.array(
						z.looseObject({ name: z.string() }),
					),
				}),
				installDeviceMonitoring: z.looseObject({
					taskType: z.string(),
					status: z.string(),
					dueDate: z.string().nullable(),
					completionDate: z.string().nullable(),
					disabled: z
						.looseObject({ date: z.string(), reason: z.string().nullable() })
						.nullable(),
				}),
				completeBackgroundChecks: z.looseObject({
					taskType: z.string(),
					status: z.string(),
					dueDate: z.string().nullable(),
					completionDate: z.string().nullable(),
					disabled: z
						.looseObject({ date: z.string(), reason: z.string().nullable() })
						.nullable(),
				}),
			}),
			status: z.string(),
			dueDate: z.string().nullable(),
			completionDate: z.string().nullable(),
		}),
		programScopeIds: z.array(z.string()).optional().nullable(),
	}),
	'personnelNotificationSettings.getSettings': z.union([
		z.looseObject({
			enabled: z.boolean(),
			employeeDigestFrequency: z.union([z.string(), z.string()]),
			enabledChannels: z.array(z.string()),
			nextReminderAt: z.string(),
		}),
		z.looseObject({ enabled: z.boolean() }),
	]),
	'policies.list': z.union([
		z.looseObject({
			results: z.looseObject({
				data: z.array(
					z.looseObject({
						id: z.string(),
						name: z.string(),
						description: z.string(),
						status: z.string(),
						approvedAtDate: z.string().nullable(),
						latestVersion: z.looseObject({ status: z.string() }),
						latestApprovedVersion: z
							.looseObject({
								versionId: z.string(),
								documents: z.array(z.unknown()),
							})
							.nullable(),
					}),
				),
				pageInfo: z.looseObject({
					endCursor: z.string().nullish(),
					hasNextPage: z.boolean(),
					hasPreviousPage: z.boolean(),
					startCursor: z.string().nullish(),
				}),
			}),
		}),
		z.strictObject({}),
	]),
	'policies.get': z.looseObject({
		id: z.string(),
		name: z.string(),
		description: z.string(),
		status: z.string(),
		approvedAtDate: z.string().nullable(),
		latestVersion: z.looseObject({ status: z.string() }),
		latestApprovedVersion: z
			.looseObject({
				versionId: z.string(),
				documents: z.array(
					z.looseObject({
						language: z.string().nullable(),
						slugId: z.string(),
						url: z.string(),
					}),
				),
			})
			.nullable(),
	}),
	'programScopes.list': z.union([
		z.looseObject({
			results: z.looseObject({
				data: z.array(
					z.looseObject({
						id: z.string(),
						businessUnitId: z.string().nullable(),
						frameworkId: z.string(),
					}),
				),
				pageInfo: z.looseObject({
					endCursor: z.string().nullish(),
					hasNextPage: z.boolean(),
					hasPreviousPage: z.boolean(),
					startCursor: z.string().nullish(),
				}),
			}),
		}),
		z.strictObject({}),
	]),
	'programScopes.get': z.looseObject({
		id: z.string(),
		businessUnitId: z.string().nullable(),
		frameworkId: z.string(),
	}),
	'riskRegisters.list': z.union([
		z.looseObject({
			results: z.looseObject({
				data: z.array(
					z.looseObject({
						id: z.string(),
						name: z.string(),
						description: z.string().nullable(),
						registerType: z.string(),
						creationDate: z.string(),
						settings: z.looseObject({
							applicableCustomFields: z.array(z.string()),
						}),
					}),
				),
				pageInfo: z.looseObject({
					endCursor: z.string().nullish(),
					hasNextPage: z.boolean(),
					hasPreviousPage: z.boolean(),
					startCursor: z.string().nullish(),
				}),
			}),
		}),
		z.strictObject({}),
	]),
	'riskRegisters.get': z.looseObject({
		id: z.string(),
		name: z.string(),
		description: z.string().nullable(),
		registerType: z.string(),
		creationDate: z.string(),
		settings: z.looseObject({ applicableCustomFields: z.array(z.string()) }),
	}),
	'riskScenarios.list': z.union([
		z.looseObject({
			results: z.looseObject({
				data: z.array(
					z.looseObject({
						id: z.string(),
						riskId: z.string(),
						description: z.string(),
						isSensitive: z.boolean().nullable(),
						likelihood: numeric.nullable(),
						impact: numeric.nullable(),
						residualLikelihood: numeric.nullable(),
						residualImpact: numeric.nullable(),
						categories: z.array(z.string()),
						ciaCategories: z.array(z.string()),
						treatment: z.string().nullable(),
						owner: z.string().nullable(),
						ownerAssignment: z
							.looseObject({
								type: z.string(),
								id: z.string(),
								displayName: z.string().nullable(),
							})
							.nullable(),
						note: z.string().nullable(),
						riskRegister: z.string().nullable(),
						customFields: z.array(
							z.looseObject({
								label: z.string(),
								value: z.union([z.unknown(), z.unknown()]),
							}),
						),
						isArchived: z.boolean(),
						reviewStatus: z.string(),
						requiredApprovers: z.array(z.string()),
						type: z.string(),
						identificationDate: z.string(),
						scoreBreakdown: z
							.array(
								z.looseObject({
									id: z.string(),
									kind: z.string(),
									name: z.string(),
									score: numeric.nullable(),
									status: z.unknown().nullable(),
									scoreLabel: z.string().nullable(),
									parentId: z.string().nullable(),
								}),
							)
							.nullable(),
					}),
				),
				pageInfo: z.looseObject({
					endCursor: z.string().nullish(),
					hasNextPage: z.boolean(),
					hasPreviousPage: z.boolean(),
					startCursor: z.string().nullish(),
				}),
			}),
		}),
		z.strictObject({}),
	]),
	'riskScenarios.get': z.looseObject({
		id: z.string(),
		riskId: z.string(),
		description: z.string(),
		detailedDescription: z.string().optional().nullable(),
		isSensitive: z.boolean().nullable(),
		likelihood: numeric.nullable(),
		impact: numeric.nullable(),
		residualLikelihood: numeric.nullable(),
		residualImpact: numeric.nullable(),
		categories: z.array(z.string()),
		ciaCategories: z.array(z.string()),
		treatment: z.string().nullable(),
		owner: z.string().nullable(),
		ownerAssignment: z
			.looseObject({
				type: z.string(),
				id: z.string(),
				displayName: z.string().nullable(),
			})
			.nullable(),
		note: z.string().nullable(),
		riskRegister: z.string().nullable(),
		customFields: z.array(
			z.looseObject({
				label: z.string(),
				value: z.union([z.string(), z.array(z.string())]),
			}),
		),
		isArchived: z.boolean(),
		reviewStatus: z.string(),
		requiredApprovers: z.array(z.string()),
		type: z.string(),
		identificationDate: z.string(),
		scoreBreakdown: z
			.array(
				z.looseObject({
					id: z.string(),
					kind: z.string(),
					name: z.string(),
					score: numeric.nullable(),
					status: z.string().nullable(),
					scoreLabel: z.string().nullable(),
					parentId: z.string().nullable(),
				}),
			)
			.nullable(),
	}),
	'riskScenarios.listControls': z.union([
		z.looseObject({
			results: z.looseObject({
				data: z.array(
					z.looseObject({ controlId: z.string(), controlType: z.string() }),
				),
				pageInfo: z.looseObject({
					endCursor: z.string().nullish(),
					hasNextPage: z.boolean(),
					hasPreviousPage: z.boolean(),
					startCursor: z.string().nullish(),
				}),
			}),
		}),
		z.strictObject({}),
	]),
	'riskScenarios.listAccountMappings': z.union([
		z.looseObject({
			results: z.looseObject({
				data: z.array(
					z.looseObject({ serviceId: z.string(), accountId: z.string() }),
				),
				pageInfo: z.looseObject({
					endCursor: z.string().nullish(),
					hasNextPage: z.boolean(),
					hasPreviousPage: z.boolean(),
					startCursor: z.string().nullish(),
				}),
			}),
		}),
		z.strictObject({}),
	]),
	'riskScenarios.listCustomAssetMappings': z.union([
		z.looseObject({
			results: z.looseObject({
				data: z.array(z.looseObject({ customAssetId: z.string() })),
				pageInfo: z.looseObject({
					endCursor: z.string().nullish(),
					hasNextPage: z.boolean(),
					hasPreviousPage: z.boolean(),
					startCursor: z.string().nullish(),
				}),
			}),
		}),
		z.strictObject({}),
	]),
	'riskScenarios.listEnterpriseRiskMappings': z.union([
		z.looseObject({
			results: z.looseObject({
				data: z.array(z.looseObject({ riskId: z.string() })),
				pageInfo: z.looseObject({
					endCursor: z.string().nullish(),
					hasNextPage: z.boolean(),
					hasPreviousPage: z.boolean(),
					startCursor: z.string().nullish(),
				}),
			}),
		}),
		z.strictObject({}),
	]),
	'riskScenarios.listIntegrationMappings': z.union([
		z.looseObject({
			results: z.looseObject({
				data: z.array(z.looseObject({ integrationId: z.string() })),
				pageInfo: z.looseObject({
					endCursor: z.string().nullish(),
					hasNextPage: z.boolean(),
					hasPreviousPage: z.boolean(),
					startCursor: z.string().nullish(),
				}),
			}),
		}),
		z.strictObject({}),
	]),
	'riskScenarios.listIssueMappings': z.union([
		z.looseObject({
			results: z.looseObject({
				data: z.array(z.looseObject({ issueId: z.string() })),
				pageInfo: z.looseObject({
					endCursor: z.string().nullish(),
					hasNextPage: z.boolean(),
					hasPreviousPage: z.boolean(),
					startCursor: z.string().nullish(),
				}),
			}),
		}),
		z.strictObject({}),
	]),
	'riskSettings.list': z.union([
		z.looseObject({
			scoreProfile: z
				.looseObject({
					profileType: z.string(),
					scoreStages: z.array(
						z.looseObject({
							stageKey: z.string(),
							label: z.string(),
							description: z.string().nullable(),
						}),
					),
				})
				.nullable(),
			categories: z.array(
				z.looseObject({ name: z.string(), type: z.string() }),
			),
			customFields: z.array(
				z.looseObject({
					label: z.string(),
					description: z.string().nullable(),
					dataType: z.string(),
					picklistOptions: z.array(z.string()).nullable(),
					decimalPlaces: numeric.nullable(),
					currency: z
						.looseObject({ code: z.string(), unit: z.string() })
						.nullable(),
				}),
			),
		}),
		z.strictObject({}),
	]),
	'riskTasks.list': z.union([
		z.looseObject({
			results: z.looseObject({
				data: z.array(
					z.looseObject({
						id: z.string(),
						title: z.string(),
						description: z.string().nullable(),
						status: z.string(),
						dueDate: z.string().nullable(),
						completionDate: z.string().nullable(),
						owner: z.string().nullable(),
						riskScenarioIds: z.array(z.string()),
						externalTicket: z
							.looseObject({ integrationId: z.string(), url: z.string() })
							.nullable(),
						note: z.string().nullable(),
						creationDate: z.string(),
						modificationDate: z.string(),
					}),
				),
				pageInfo: z.looseObject({
					endCursor: z.string().nullish(),
					hasNextPage: z.boolean(),
					hasPreviousPage: z.boolean(),
					startCursor: z.string().nullish(),
				}),
			}),
		}),
		z.strictObject({}),
	]),
	'riskTasks.get': z.looseObject({
		id: z.string(),
		title: z.string(),
		description: z.string().nullable(),
		status: z.string(),
		dueDate: z.string().nullable(),
		completionDate: z.string().nullable(),
		owner: z.string().nullable(),
		riskScenarioIds: z.array(z.string()),
		externalTicket: z
			.looseObject({ integrationId: z.string(), url: z.string() })
			.nullable(),
		note: z.string().nullable(),
		creationDate: z.string(),
		modificationDate: z.string(),
	}),
	'slaSettings.list': z.union([
		z.looseObject({
			results: z.looseObject({
				data: z.array(
					z.looseObject({
						id: z.string(),
						name: z.string(),
						duration: numeric,
						durationUnit: z.string(),
					}),
				),
				pageInfo: z.looseObject({
					endCursor: z.string().nullish(),
					hasNextPage: z.boolean(),
					hasPreviousPage: z.boolean(),
					startCursor: z.string().nullish(),
				}),
			}),
		}),
		z.strictObject({}),
	]),
	'taskRequirementSets.list': z.union([
		z.looseObject({
			results: z.looseObject({
				data: z.array(
					z.looseObject({
						id: z.string(),
						name: z.string(),
						description: z.string().nullable(),
						isReusable: z.boolean(),
						createdAt: z.string(),
						updatedAt: z.string(),
						taskRequirements: z.looseObject({
							onboarding: z.looseObject({
								policyAcceptance: z.union([
									z.unknown(),
									z.unknown(),
									z.unknown(),
								]),
								backgroundCheck: z.union([z.unknown(), z.unknown()]),
								securityTraining: z.union([z.unknown(), z.unknown()]),
								deviceMonitoring: z.union([z.unknown(), z.unknown()]),
								custom: z.union([z.unknown(), z.unknown()]),
							}),
							offboarding: z.looseObject({
								accountDeactivation: z.union([z.unknown(), z.unknown()]),
								custom: z.union([z.unknown(), z.unknown()]),
							}),
						}),
					}),
				),
				pageInfo: z.looseObject({
					endCursor: z.string().nullish(),
					hasNextPage: z.boolean(),
					hasPreviousPage: z.boolean(),
					startCursor: z.string().nullish(),
				}),
			}),
		}),
		z.strictObject({}),
	]),
	'taskRequirementSets.listCustomRequirements': z.union([
		z.looseObject({
			results: z.looseObject({
				data: z.array(
					z.looseObject({
						id: z.string(),
						title: z.string(),
						requirementType: z.string(),
						ownerType: z.string(),
						textInputLabel: z.string().nullable(),
						fileInputLabel: z.string().nullable(),
						instructions: z.string().nullable(),
						createdAt: z.string(),
						updatedAt: z.string(),
					}),
				),
				pageInfo: z.looseObject({
					endCursor: z.string().nullish(),
					hasNextPage: z.boolean(),
					hasPreviousPage: z.boolean(),
					startCursor: z.string().nullish(),
				}),
			}),
		}),
		z.strictObject({}),
	]),
	'taskRequirementSets.get': z.looseObject({
		id: z.string(),
		name: z.string(),
		description: z.string().nullable(),
		isReusable: z.boolean(),
		createdAt: z.string(),
		updatedAt: z.string(),
		taskRequirements: z.looseObject({
			onboarding: z.looseObject({
				policyAcceptance: z.union([
					z.looseObject({ required: z.boolean() }),
					z.looseObject({ required: z.boolean(), acceptAll: z.boolean() }),
					z.looseObject({
						required: z.boolean(),
						acceptAll: z.boolean(),
						policyTypes: z.array(z.string()),
					}),
				]),
				backgroundCheck: z.union([
					z.looseObject({ required: z.boolean() }),
					z.looseObject({
						required: z.boolean(),
						cutoffDate: z.string().nullable(),
					}),
				]),
				securityTraining: z.union([
					z.looseObject({ required: z.boolean() }),
					z.looseObject({
						required: z.boolean(),
						requiredCategories: z.array(z.string()),
						requirementIds: z.array(z.string()),
					}),
				]),
				deviceMonitoring: z.union([
					z.looseObject({ required: z.boolean() }),
					z.looseObject({ required: z.boolean(), installPrompt: z.string() }),
				]),
				custom: z.union([
					z.looseObject({ required: z.boolean() }),
					z.looseObject({
						required: z.boolean(),
						requirements: z.array(
							z.looseObject({
								id: z.unknown(),
								effectiveDate: z.unknown().nullable(),
							}),
						),
					}),
				]),
			}),
			offboarding: z.looseObject({
				accountDeactivation: z.union([
					z.looseObject({ required: z.boolean() }),
					z.looseObject({
						required: z.boolean(),
						accounts: z.union([
							z.looseObject({ deactivateAll: z.unknown() }),
							z.looseObject({
								deactivateAll: z.unknown(),
								accountIds: z.unknown(),
							}),
						]),
					}),
				]),
				custom: z.union([
					z.looseObject({ required: z.boolean() }),
					z.looseObject({
						required: z.boolean(),
						requirements: z.array(
							z.looseObject({
								id: z.unknown(),
								effectiveDate: z.unknown().nullable(),
							}),
						),
					}),
				]),
			}),
		}),
	}),
	'tests.list': z.union([
		z.looseObject({
			results: z.looseObject({
				data: z.array(
					z.looseObject({
						id: z.string(),
						name: z.string(),
						lastTestRunDate: z.string(),
						latestFlipDate: z.string().nullable(),
						description: z.string(),
						failureDescription: z.string(),
						remediationDescription: z.string(),
						version: z.looseObject({ minor: numeric, major: numeric }),
						category: z.string(),
						integrations: z.array(z.string()),
						status: z.string(),
						deactivatedStatusInfo: z.looseObject({
							isDeactivated: z.boolean(),
							deactivatedReason: z.string().nullable(),
							lastUpdatedDate: z.string().nullable(),
						}),
						remediationStatusInfo: z.looseObject({
							status: z.string(),
							soonestRemediateByDate: z.string().nullable(),
							itemCount: numeric,
						}),
						owner: z
							.looseObject({
								id: z.string(),
								displayName: z.string(),
								emailAddress: z.string(),
							})
							.nullable(),
					}),
				),
				pageInfo: z.looseObject({
					endCursor: z.string().nullish(),
					hasNextPage: z.boolean(),
					hasPreviousPage: z.boolean(),
					startCursor: z.string().nullish(),
				}),
			}),
		}),
		z.strictObject({}),
	]),
	'tests.get': z.looseObject({
		id: z.string(),
		name: z.string(),
		lastTestRunDate: z.string(),
		latestFlipDate: z.string().nullable(),
		description: z.string(),
		failureDescription: z.string(),
		remediationDescription: z.string(),
		version: z.looseObject({ minor: numeric, major: numeric }),
		category: z.string(),
		integrations: z.array(z.string()),
		status: z.string(),
		deactivatedStatusInfo: z.looseObject({
			isDeactivated: z.boolean(),
			deactivatedReason: z.string().nullable(),
			lastUpdatedDate: z.string().nullable(),
		}),
		remediationStatusInfo: z.looseObject({
			status: z.string(),
			soonestRemediateByDate: z.string().nullable(),
			itemCount: numeric,
		}),
		owner: z
			.looseObject({
				id: z.string(),
				displayName: z.string(),
				emailAddress: z.string(),
			})
			.nullable(),
	}),
	'tests.getEntities': z.looseObject({
		results: z.looseObject({
			data: z.array(
				z.looseObject({
					id: z.string(),
					entityStatus: z.string(),
					displayName: z.string(),
					responseType: z.string(),
					deactivatedReason: z.string().nullable(),
					lastUpdatedDate: z.string(),
					createdDate: z.string(),
				}),
			),
			pageInfo: z.looseObject({
				endCursor: z.string().nullish(),
				hasNextPage: z.boolean(),
				hasPreviousPage: z.boolean(),
				startCursor: z.string().nullish(),
			}),
		}),
	}),
	'trustCenters.get': z.looseObject({
		id: z.string(),
		title: z.string().nullable(),
		companyDescription: z.string().nullable(),
		privacyPolicy: z.string().nullable(),
		awsMarketplaceListing: z.string().nullable(),
		customDomain: z.string().nullable(),
		isPublic: z.boolean(),
		bannerSetting: z.looseObject({
			endColor: z.string().nullable(),
			startColor: z.string().nullable(),
			setting: z.string().nullable(),
		}),
		customTheme: z.looseObject({
			secondary: z.string().nullable(),
			primary: z.string().nullable(),
		}),
		contactEmail: z.string().nullable(),
		customHeading: z.string().nullable(),
		controlVisibilityMode: z.string(),
		creationDate: z.string(),
		updatedDate: z.string(),
	}),
	'trustCenters.listAccessRequests': z.union([
		z.looseObject({
			results: z.looseObject({
				data: z.array(
					z.looseObject({
						id: z.string(),
						email: z.string(),
						name: z.string(),
						companyName: z.string(),
						reason: z.string(),
						requestedResources: z.array(z.string()).nullable(),
						accessLevel: z.string(),
						creationDate: z.string(),
						updatedDate: z.string(),
					}),
				),
				pageInfo: z.looseObject({
					endCursor: z.string().nullish(),
					hasNextPage: z.boolean(),
					hasPreviousPage: z.boolean(),
					startCursor: z.string().nullish(),
				}),
			}),
		}),
		z.strictObject({}),
	]),
	'trustCenters.getAccessRequest': z.looseObject({
		id: z.string(),
		email: z.string(),
		name: z.string(),
		companyName: z.string(),
		reason: z.string(),
		requestedResources: z.array(z.string()).nullable(),
		accessLevel: z.string(),
		creationDate: z.string(),
		updatedDate: z.string(),
	}),
	'trustCenters.listActivityEvents': z.union([
		z.looseObject({
			results: z.looseObject({
				data: z.array(
					z.looseObject({
						id: z.string(),
						date: z.string(),
						eventType: z.string(),
						details: z
							.union([
								z.looseObject({ page: z.string() }),
								z.looseObject({
									resourceName: z.string(),
									resourceId: z.string(),
								}),
								z.looseObject({ videoTitle: z.string() }),
							])
							.nullable(),
						viewerId: z.string().nullable(),
						viewerEmail: z.string().nullable(),
						city: z.string().nullable(),
						countryCode: z.string().nullable(),
					}),
				),
				pageInfo: z.looseObject({
					endCursor: z.string().nullish(),
					hasNextPage: z.boolean(),
					hasPreviousPage: z.boolean(),
					startCursor: z.string().nullish(),
				}),
			}),
		}),
		z.strictObject({}),
	]),
	'trustCenters.listComplianceFrameworks': z.union([
		z.looseObject({
			results: z.array(
				z.looseObject({
					id: z.string(),
					name: z.string(),
					standard: z.string().nullable(),
					description: z.string().nullable(),
				}),
			),
			isSectionVisible: z.boolean(),
		}),
		z.strictObject({}),
	]),
	'trustCenters.getControlCategories': z.looseObject({
		results: z.array(
			z.looseObject({
				id: z.string(),
				name: z.string(),
				visibility: z.string(),
				statusVisibilityOverride: z.string().nullable(),
			}),
		),
	}),
	'trustCenters.getControlCategory': z.looseObject({
		id: z.string(),
		name: z.string(),
		visibility: z.string(),
		statusVisibilityOverride: z.string().nullable(),
	}),
	'trustCenters.listControls': z.union([
		z.looseObject({
			results: z.looseObject({
				data: z.array(
					z.looseObject({
						id: z.string(),
						name: z.string(),
						description: z.string(),
						categories: z
							.array(
								z.looseObject({
									id: z.string(),
									name: z.string(),
									visibility: z.string(),
									statusVisibilityOverride: z.unknown().nullable(),
								}),
							)
							.nullable(),
					}),
				),
				pageInfo: z.looseObject({
					endCursor: z.string().nullish(),
					hasNextPage: z.boolean(),
					hasPreviousPage: z.boolean(),
					startCursor: z.string().nullish(),
				}),
			}),
		}),
		z.strictObject({}),
	]),
	'trustCenters.getControl': z.looseObject({
		id: z.string(),
		name: z.string(),
		description: z.string(),
		categories: z
			.array(
				z.looseObject({
					id: z.string(),
					name: z.string(),
					visibility: z.string(),
					statusVisibilityOverride: z.string().nullable(),
				}),
			)
			.nullable(),
	}),
	'trustCenters.listDataCollected': z.union([
		z.looseObject({
			results: z.array(
				z.looseObject({ dataCollected: z.string(), status: z.string() }),
			),
		}),
		z.strictObject({}),
	]),
	'trustCenters.listFaqCategories': z.union([
		z.looseObject({
			results: z.array(z.looseObject({ id: z.string(), name: z.string() })),
		}),
		z.strictObject({}),
	]),
	'trustCenters.listFaqs': z.union([
		z.looseObject({
			results: z.array(
				z.looseObject({
					id: z.string(),
					question: z.string(),
					answer: z.string(),
					category: z
						.looseObject({ id: z.string(), name: z.string() })
						.nullable(),
				}),
			),
		}),
		z.strictObject({}),
	]),
	'trustCenters.getFaq': z.looseObject({
		id: z.string(),
		question: z.string(),
		answer: z.string(),
		category: z.looseObject({ id: z.string(), name: z.string() }).nullable(),
	}),
	'trustCenters.listHistoricalAccessRequests': z.union([
		z.looseObject({
			results: z.looseObject({
				data: z.array(
					z.looseObject({
						id: z.string(),
						email: z.string(),
						name: z.string(),
						companyName: z.string(),
						reason: z.string(),
						requestedResources: z.array(z.string()).nullable(),
						accessLevel: z.string(),
						creationDate: z.string(),
						updatedDate: z.string(),
						outcome: z.string(),
						manualDenialReason: z.string().nullable(),
					}),
				),
				pageInfo: z.looseObject({
					endCursor: z.string().nullish(),
					hasNextPage: z.boolean(),
					hasPreviousPage: z.boolean(),
					startCursor: z.string().nullish(),
				}),
			}),
		}),
		z.strictObject({}),
	]),
	'trustCenters.listResourceCategories': z.union([
		z.looseObject({
			results: z.array(z.looseObject({ id: z.string(), name: z.string() })),
		}),
		z.strictObject({}),
	]),
	'trustCenters.listSubprocessors': z.union([
		z.looseObject({
			results: z.array(
				z.looseObject({
					id: z.string(),
					name: z.string(),
					description: z.string().nullable(),
					location: z.string().nullable(),
					purpose: z.string().nullable(),
					url: z.string().nullable(),
					categoryId: z.string().nullable(),
					categoryName: z.string().nullable(),
				}),
			),
		}),
		z.strictObject({}),
	]),
	'trustCenters.getSubprocessor': z.looseObject({
		id: z.string(),
		name: z.string(),
		description: z.string().nullable(),
		location: z.string().nullable(),
		purpose: z.string().nullable(),
		url: z.string().nullable(),
		categoryId: z.string().nullable(),
		categoryName: z.string().nullable(),
	}),
	'trustCenters.listSubscriberGroups': z.union([
		z.looseObject({
			results: z.looseObject({
				data: z.array(
					z.looseObject({
						id: z.string(),
						name: z.string(),
						subscriberIds: z.array(z.string()),
						creationDate: z.string(),
					}),
				),
				pageInfo: z.looseObject({
					endCursor: z.string().nullish(),
					hasNextPage: z.boolean(),
					hasPreviousPage: z.boolean(),
					startCursor: z.string().nullish(),
				}),
			}),
		}),
		z.strictObject({}),
	]),
	'trustCenters.getSubscriberGroup': z.looseObject({
		id: z.string(),
		name: z.string(),
		subscriberIds: z.array(z.string()),
		creationDate: z.string(),
	}),
	'trustCenters.listSubscribers': z.union([
		z.looseObject({
			results: z.looseObject({
				data: z.array(
					z.looseObject({
						id: z.string(),
						email: z.string(),
						isEmailVerified: z.boolean(),
						creationDate: z.string(),
						customerTrustAccountId: z.string().nullable(),
						groups: z.array(
							z.looseObject({ id: z.string(), name: z.string() }),
						),
					}),
				),
				pageInfo: z.looseObject({
					endCursor: z.string().nullish(),
					hasNextPage: z.boolean(),
					hasPreviousPage: z.boolean(),
					startCursor: z.string().nullish(),
				}),
			}),
		}),
		z.strictObject({}),
	]),
	'trustCenters.getSubscriber': z.looseObject({
		id: z.string(),
		email: z.string(),
		isEmailVerified: z.boolean(),
		creationDate: z.string(),
		customerTrustAccountId: z.string().nullable(),
		groups: z.array(z.looseObject({ id: z.string(), name: z.string() })),
	}),
	'trustCenters.listUpdates': z.union([
		z.looseObject({
			results: z.looseObject({
				data: z.array(
					z.looseObject({
						id: z.string(),
						title: z.string(),
						description: z.string(),
						category: z.string(),
						creationDate: z.string(),
						updatedDate: z.string(),
						visibilityType: z.string(),
						tags: z.array(
							z.looseObject({ categoryId: z.string(), tagId: z.string() }),
						),
					}),
				),
				pageInfo: z.looseObject({
					endCursor: z.string().nullish(),
					hasNextPage: z.boolean(),
					hasPreviousPage: z.boolean(),
					startCursor: z.string().nullish(),
				}),
			}),
		}),
		z.strictObject({}),
	]),
	'trustCenters.getUpdate': z.looseObject({
		id: z.string(),
		title: z.string(),
		description: z.string(),
		category: z.string(),
		creationDate: z.string(),
		updatedDate: z.string(),
		visibilityType: z.string(),
		notifiedEmails: z.array(z.string()).optional().nullable(),
		tags: z.array(z.looseObject({ categoryId: z.string(), tagId: z.string() })),
	}),
	'trustCenters.listVideos': z.union([
		z.looseObject({
			results: z.array(
				z.looseObject({ id: z.string(), url: z.string(), title: z.string() }),
			),
		}),
		z.strictObject({}),
	]),
	'trustCenters.listViewers': z.union([
		z.looseObject({
			results: z.looseObject({
				data: z.array(
					z.looseObject({
						id: z.string(),
						email: z.string(),
						name: z.string().nullable(),
						companyName: z.string().nullable(),
						resourceIds: z.array(z.string()).nullable(),
						accessLevel: z.string(),
						ndaInfo: z
							.looseObject({
								docuSign: z
									.looseObject({
										envelopeId: z.string(),
										accountId: z.string(),
										accountBaseUrl: z.string(),
									})
									.nullable(),
								oneClick: z
									.looseObject({
										ndaUploadedDocumentId: z.string().nullable(),
										name: z.string(),
										date: z.string(),
									})
									.nullable(),
								provider: z.string(),
								satisfiedDate: z.string().nullable(),
							})
							.nullable(),
						externalServiceAssociations: z
							.array(
								z.looseObject({
									objectType: z.string(),
									id: z.string(),
									service: z.string(),
								}),
							)
							.nullable(),
						creationDate: z.string(),
						updatedDate: z.string(),
						expirationDate: z.string().nullable(),
						addedByUser: z
							.looseObject({
								id: z.string(),
								organizationId: z.string(),
								email: z.string(),
								givenName: z.string().nullable(),
								familyName: z.string().nullable(),
							})
							.nullable(),
						customerTrustAccountId: z.string().nullable(),
					}),
				),
				pageInfo: z.looseObject({
					endCursor: z.string().nullish(),
					hasNextPage: z.boolean(),
					hasPreviousPage: z.boolean(),
					startCursor: z.string().nullish(),
				}),
			}),
		}),
		z.strictObject({}),
	]),
	'trustCenters.getViewer': z.looseObject({
		id: z.string(),
		email: z.string(),
		name: z.string().nullable(),
		companyName: z.string().nullable(),
		resourceIds: z.array(z.string()).nullable(),
		accessLevel: z.string(),
		ndaInfo: z
			.looseObject({
				docuSign: z
					.looseObject({
						envelopeId: z.string(),
						accountId: z.string(),
						accountBaseUrl: z.string(),
					})
					.nullable(),
				oneClick: z
					.looseObject({
						ndaUploadedDocumentId: z.string().nullable(),
						name: z.string(),
						date: z.string(),
					})
					.nullable(),
				provider: z.string(),
				satisfiedDate: z.string().nullable(),
			})
			.nullable(),
		externalServiceAssociations: z
			.array(
				z.looseObject({
					objectType: z.string(),
					id: z.string(),
					service: z.string(),
				}),
			)
			.nullable(),
		creationDate: z.string(),
		updatedDate: z.string(),
		expirationDate: z.string().nullable(),
		addedByUser: z
			.looseObject({
				id: z.string(),
				organizationId: z.string(),
				email: z.string(),
				givenName: z.string().nullable(),
				familyName: z.string().nullable(),
			})
			.nullable(),
		customerTrustAccountId: z.string().nullable(),
	}),
	'users.list': z.union([
		z.looseObject({
			results: z.looseObject({
				data: z.array(
					z.looseObject({
						id: z.string(),
						email: z.string(),
						displayName: z.string(),
						isActive: z.boolean(),
					}),
				),
				pageInfo: z.looseObject({
					endCursor: z.string().nullish(),
					hasNextPage: z.boolean(),
					hasPreviousPage: z.boolean(),
					startCursor: z.string().nullish(),
				}),
			}),
		}),
		z.strictObject({}),
	]),
	'users.get': z.looseObject({
		id: z.string(),
		email: z.string(),
		displayName: z.string(),
		isActive: z.boolean(),
	}),
	'vendorAlertSettings.list': z.union([
		z.looseObject({
			items: z.array(
				z.looseObject({
					category: z.string(),
					isEnabled: z.boolean(),
					riskLevelSetting: z.string(),
					severitySetting: z.string(),
				}),
			),
		}),
		z.strictObject({}),
	]),
	'vendorAlerts.list': z.union([
		z.looseObject({
			results: z.looseObject({
				data: z.array(
					z.looseObject({
						id: z.string(),
						vendorId: z.string(),
						title: z.string(),
						description: z.string(),
						severity: z.string(),
						status: z.string(),
						category: z.string(),
						type: z.string(),
						source: z.string().nullable(),
						creationDate: z.string(),
						updatedDate: z.string(),
					}),
				),
				pageInfo: z.looseObject({
					endCursor: z.string().nullish(),
					hasNextPage: z.boolean(),
					hasPreviousPage: z.boolean(),
					startCursor: z.string().nullish(),
				}),
			}),
		}),
		z.strictObject({}),
	]),
	'vendorAlerts.get': z.looseObject({
		id: z.string(),
		vendorId: z.string(),
		title: z.string(),
		description: z.string(),
		severity: z.string(),
		status: z.string(),
		category: z.string(),
		type: z.string(),
		source: z.string().nullable(),
		creationDate: z.string(),
		updatedDate: z.string(),
	}),
	'vendorAssessmentTypes.list': z.union([
		z.looseObject({
			results: z.looseObject({
				data: z.array(
					z.looseObject({
						id: z.string(),
						name: z.string(),
						description: z.string().nullable(),
						status: z.string(),
						audience: z.string(),
					}),
				),
				pageInfo: z.looseObject({
					endCursor: z.string().nullish(),
					hasNextPage: z.boolean(),
					hasPreviousPage: z.boolean(),
					startCursor: z.string().nullish(),
				}),
			}),
		}),
		z.strictObject({}),
	]),
	'vendorAssessmentTypes.get': z.looseObject({
		id: z.string(),
		name: z.string(),
		description: z.string().nullable(),
		status: z.string(),
		audience: z.string(),
	}),
	'vendorAssessmentTypes.getRules': z.looseObject({
		assessmentTypeId: z.string(),
		rules: z.array(
			z.looseObject({
				riskLevel: z.string(),
				preferredEvidenceTypes: z.array(z.string()),
				preferredQuestionnaireIds: z.array(z.string()),
				cadence: z.string().nullable(),
			}),
		),
	}),
	'vendorCategories.list': z.union([
		z.looseObject({
			results: z.looseObject({
				data: z.array(
					z.looseObject({
						id: z.string(),
						label: z.string(),
						description: z.string().nullable(),
						isSystem: z.boolean(),
					}),
				),
				pageInfo: z.looseObject({
					endCursor: z.string().nullish(),
					hasNextPage: z.boolean(),
					hasPreviousPage: z.boolean(),
					startCursor: z.string().nullish(),
				}),
			}),
		}),
		z.strictObject({}),
	]),
	'vendorCategories.get': z.looseObject({
		id: z.string(),
		label: z.string(),
		description: z.string().nullable(),
		isSystem: z.boolean(),
	}),
	'vendorCustomFields.list': z.union([
		z.looseObject({
			results: z.looseObject({
				data: z.array(
					z.looseObject({
						id: z.string(),
						label: z.string(),
						description: z.string().nullable(),
						type: z.string(),
					}),
				),
				pageInfo: z.looseObject({
					endCursor: z.string().nullish(),
					hasNextPage: z.boolean(),
					hasPreviousPage: z.boolean(),
					startCursor: z.string().nullish(),
				}),
			}),
		}),
		z.strictObject({}),
	]),
	'vendorDocumentTypes.list': z.union([
		z.looseObject({
			results: z.looseObject({
				data: z.array(
					z.looseObject({
						id: z.string(),
						name: z.string(),
						type: z.string(),
						isCustom: z.boolean(),
					}),
				),
				pageInfo: z.looseObject({
					endCursor: z.string().nullish(),
					hasNextPage: z.boolean(),
					hasPreviousPage: z.boolean(),
					startCursor: z.string().nullish(),
				}),
			}),
		}),
		z.strictObject({}),
	]),
	'vendorQuestionnaires.list': z.union([
		z.looseObject({
			results: z.looseObject({
				data: z.array(
					z.looseObject({
						id: z.string(),
						name: z.string(),
						description: z.string().nullable(),
						questionCount: numeric,
						createdAt: z.string(),
					}),
				),
				pageInfo: z.looseObject({
					endCursor: z.string().nullish(),
					hasNextPage: z.boolean(),
					hasPreviousPage: z.boolean(),
					startCursor: z.string().nullish(),
				}),
			}),
		}),
		z.strictObject({}),
	]),
	'vendorRiskAttributes.list': z.union([
		z.looseObject({
			results: z.looseObject({
				data: z.array(
					z.looseObject({
						id: z.string(),
						name: z.string(),
						description: z.string(),
						vendorCategoryIds: z.array(z.string()),
						vendorCategories: z.array(z.string()),
						enabled: z.boolean(),
						riskLevel: z.string(),
						riskSection: z.looseObject({ id: z.string(), name: z.string() }),
					}),
				),
				pageInfo: z.looseObject({
					endCursor: z.string().nullish(),
					hasNextPage: z.boolean(),
					hasPreviousPage: z.boolean(),
					startCursor: z.string().nullish(),
				}),
			}),
		}),
		z.strictObject({}),
	]),
	'vendorSecurityIncidentAlerts.list': z.union([
		z.looseObject({
			results: z.looseObject({
				data: z.array(
					z.looseObject({
						id: z.string(),
						resolutionState: z.string(),
						createdAt: z.string(),
						updatedAt: z.string(),
						affectedVendorIds: z.array(z.string()),
						relatedVendorIds: z.array(z.string()),
						status: z.string(),
						title: z.string(),
						rootCause: z.string(),
						threatActor: z.looseObject({ name: z.string() }),
						evidence: z.array(
							z.looseObject({
								id: z.string(),
								type: z.string(),
								contentCategory: z.string(),
								url: z.string(),
							}),
						),
						impact: z.looseObject({
							severity: z.string(),
							context: z.string(),
							affectedParties: z.array(z.string()),
							dataLeakStatus: z.string(),
							consequences: z.array(
								z.union([z.unknown(), z.unknown(), z.unknown()]),
							),
						}),
						timeline: z.array(
							z.looseObject({ type: z.string(), occurredAt: z.string() }),
						),
					}),
				),
				pageInfo: z.looseObject({
					endCursor: z.string().nullish(),
					hasNextPage: z.boolean(),
					hasPreviousPage: z.boolean(),
					startCursor: z.string().nullish(),
				}),
			}),
		}),
		z.strictObject({}),
	]),
	'vendorSecurityIncidentAlerts.get': z.looseObject({
		id: z.string(),
		resolutionState: z.string(),
		createdAt: z.string(),
		updatedAt: z.string(),
		affectedVendorIds: z.array(z.string()),
		relatedVendorIds: z.array(z.string()),
		status: z.string(),
		title: z.string(),
		rootCause: z.string(),
		threatActor: z.looseObject({ name: z.string() }),
		evidence: z.array(
			z.looseObject({
				id: z.string(),
				type: z.string(),
				contentCategory: z.string(),
				url: z.string(),
			}),
		),
		impact: z.looseObject({
			severity: z.string(),
			context: z.string(),
			affectedParties: z.array(z.string()),
			dataLeakStatus: z.string(),
			consequences: z.array(
				z.union([
					z.looseObject({ type: z.string() }),
					z.looseObject({ type: z.string() }),
					z.looseObject({
						type: z.string(),
						dataCategories: z.array(z.string()),
						severity: z.string(),
					}),
				]),
			),
		}),
		timeline: z.array(
			z.looseObject({ type: z.string(), occurredAt: z.string() }),
		),
	}),
	'vendors.list': z.union([
		z.looseObject({
			results: z.looseObject({
				data: z.array(
					z.looseObject({
						id: z.string(),
						name: z.string(),
						websiteUrl: z.string().nullable(),
						accountManagerName: z.string().nullable(),
						accountManagerEmail: z.string().nullable(),
						servicesProvided: z.string().nullable(),
						additionalNotes: z.string().nullable(),
						securityOwnerUserId: z.string().nullable(),
						businessOwnerUserId: z.string().nullable(),
						contractStartDate: z.string().nullable(),
						contractRenewalDate: z.string().nullable(),
						contractTerminationDate: z.string().nullable(),
						nextSecurityReviewDueDate: z.string().nullable(),
						lastSecurityReviewCompletionDate: z.string().nullable(),
						isVisibleToAuditors: z.boolean().nullable(),
						isRiskAutoScored: z.boolean().nullable(),
						riskAttributeIds: z.array(z.string()),
						categoryId: z.string().nullable(),
						category: z.looseObject({ displayName: z.string() }).nullable(),
						authDetails: z.looseObject({ method: z.string().nullable() }),
						status: z.string(),
						inherentRiskLevel: z.string(),
						residualRiskLevel: z.string(),
						vendorHeadquarters: z.string().nullable(),
						contractAmount: z
							.looseObject({ amount: numeric, currency: z.string() })
							.nullable(),
						customFields: z
							.array(
								z.looseObject({
									label: z.string(),
									value: z.union([z.unknown(), z.unknown()]),
								}),
							)
							.nullable(),
						latestDecision: z
							.looseObject({ status: z.string(), lastUpdatedAt: z.string() })
							.nullable(),
						linkedTaskTrackerTaskProcurementRequest: z
							.looseObject({ url: z.string(), service: z.string() })
							.nullable(),
					}),
				),
				pageInfo: z.looseObject({
					endCursor: z.string().nullish(),
					hasNextPage: z.boolean(),
					hasPreviousPage: z.boolean(),
					startCursor: z.string().nullish(),
				}),
			}),
		}),
		z.strictObject({}),
	]),
	'vendors.get': z.looseObject({
		id: z.string(),
		name: z.string(),
		websiteUrl: z.string().nullable(),
		accountManagerName: z.string().nullable(),
		accountManagerEmail: z.string().nullable(),
		servicesProvided: z.string().nullable(),
		additionalNotes: z.string().nullable(),
		securityOwnerUserId: z.string().nullable(),
		businessOwnerUserId: z.string().nullable(),
		contractStartDate: z.string().nullable(),
		contractRenewalDate: z.string().nullable(),
		contractTerminationDate: z.string().nullable(),
		nextSecurityReviewDueDate: z.string().nullable(),
		lastSecurityReviewCompletionDate: z.string().nullable(),
		isVisibleToAuditors: z.boolean().nullable(),
		isRiskAutoScored: z.boolean().nullable(),
		riskAttributeIds: z.array(z.string()),
		categoryId: z.string().nullable(),
		category: z.looseObject({ displayName: z.string() }).nullable(),
		authDetails: z.looseObject({ method: z.string().nullable() }),
		status: z.string(),
		inherentRiskLevel: z.string(),
		residualRiskLevel: z.string(),
		vendorHeadquarters: z.string().nullable(),
		contractAmount: z
			.looseObject({ amount: numeric, currency: z.string() })
			.nullable(),
		customFields: z
			.array(
				z.looseObject({
					label: z.string(),
					value: z.union([z.string(), z.array(z.string())]),
				}),
			)
			.nullable(),
		latestDecision: z
			.looseObject({ status: z.string(), lastUpdatedAt: z.string() })
			.nullable(),
		linkedTaskTrackerTaskProcurementRequest: z
			.looseObject({ url: z.string(), service: z.string() })
			.nullable(),
		engagements: z
			.array(
				z.looseObject({
					id: z.string(),
					name: z.string(),
					status: z.string(),
					websiteUrl: z.string().nullable(),
				}),
			)
			.optional()
			.nullable(),
		parentVendor: z
			.looseObject({
				id: z.string(),
				name: z.string(),
				status: z.string(),
				websiteUrl: z.string().nullable(),
			})
			.optional()
			.nullable(),
	}),
	'vendors.listAssessments': z.union([
		z.looseObject({
			results: z.looseObject({
				data: z.array(
					z.looseObject({
						id: z.string(),
						vendorId: z.string(),
						status: z.string(),
						audience: z.string(),
						completedByUserId: z.string().nullable(),
						startDate: z.string().nullable(),
						dueDate: z.string().nullable(),
						overrideDueDate: z.string().nullable(),
						completionDate: z.string().nullable(),
						createdDate: z.string(),
						decision: z
							.looseObject({
								comments: z.string().nullable(),
								lastUpdatedAt: z.string(),
								status: z.string(),
							})
							.nullable(),
						assessmentType: z.looseObject({
							id: z.string(),
							name: z.string(),
							description: z.string().nullable(),
						}),
						owner: z
							.looseObject({
								id: z.string(),
								type: z.string(),
								displayName: z.string().nullable(),
								email: z.string().nullable(),
							})
							.nullable(),
					}),
				),
				pageInfo: z.looseObject({
					endCursor: z.string().nullish(),
					hasNextPage: z.boolean(),
					hasPreviousPage: z.boolean(),
					startCursor: z.string().nullish(),
				}),
			}),
		}),
		z.strictObject({}),
	]),
	'vendors.getAssessment': z.looseObject({
		id: z.string(),
		vendorId: z.string(),
		status: z.string(),
		audience: z.string(),
		completedByUserId: z.string().nullable(),
		startDate: z.string().nullable(),
		dueDate: z.string().nullable(),
		overrideDueDate: z.string().nullable(),
		completionDate: z.string().nullable(),
		createdDate: z.string(),
		decision: z
			.looseObject({
				comments: z.string().nullable(),
				lastUpdatedAt: z.string(),
				status: z.string(),
			})
			.nullable(),
		assessmentType: z.looseObject({
			id: z.string(),
			name: z.string(),
			description: z.string().nullable(),
		}),
		owner: z
			.looseObject({
				id: z.string(),
				type: z.string(),
				displayName: z.string().nullable(),
				email: z.string().nullable(),
			})
			.nullable(),
	}),
	'vendors.listAssessmentQuestions': z.union([
		z.looseObject({
			results: z.looseObject({
				data: z.array(
					z.looseObject({
						id: z.string(),
						questionnaireId: z.string(),
						question: z.string(),
						questionType: z.string(),
						aiAnswer: z
							.looseObject({
								value: z.unknown().nullable(),
								rationale: z.string().nullable(),
								isValid: z.boolean(),
								sources: z.array(z.unknown()),
								flaggedAsFinding: z.boolean(),
								activeFindingText: z.string().nullable(),
								createdDate: z.string(),
							})
							.nullable(),
						vendorAnswer: z
							.looseObject({
								value: z.unknown().nullable(),
								state: z.string(),
								endorsesCurrentAiAnswer: z.boolean(),
								updatedDate: z.string().nullable(),
							})
							.nullable(),
						userAnswer: z
							.looseObject({
								value: z.unknown().nullable(),
								originType: z.string().nullable(),
								updatedDate: z.string(),
							})
							.nullable(),
						selectedSource: z.string().nullable(),
						selectedAnswer: z
							.union([
								z.looseObject({ type: z.unknown(), value: z.unknown() }),
								z.looseObject({
									type: z.unknown(),
									value: z.unknown().nullable(),
								}),
								z.looseObject({
									type: z.unknown(),
									value: z.unknown().nullable(),
								}),
								z.looseObject({ type: z.unknown(), value: z.unknown() }),
							])
							.nullable(),
					}),
				),
				pageInfo: z.looseObject({
					endCursor: z.string().nullish(),
					hasNextPage: z.boolean(),
					hasPreviousPage: z.boolean(),
					startCursor: z.string().nullish(),
				}),
			}),
		}),
		z.strictObject({}),
	]),
	'vendors.listDocuments': z.union([
		z.looseObject({
			results: z.looseObject({
				data: z.array(
					z.looseObject({
						id: z.string(),
						fileName: z.string().nullable(),
						title: z.string(),
						description: z.string().nullable(),
						mimeType: z.string(),
						uploadedBy: z
							.looseObject({ type: z.string(), id: z.string() })
							.nullable(),
						creationDate: z.string(),
						updatedDate: z.string(),
						deletionDate: z.string().nullable(),
						type: z.string(),
						url: z.string(),
					}),
				),
				pageInfo: z.looseObject({
					endCursor: z.string().nullish(),
					hasNextPage: z.boolean(),
					hasPreviousPage: z.boolean(),
					startCursor: z.string().nullish(),
				}),
			}),
		}),
		z.strictObject({}),
	]),
	'vendors.listFourthParties': z.union([
		z.looseObject({
			results: z.looseObject({
				data: z.array(
					z.looseObject({
						id: z.string(),
						name: z.string(),
						url: z.string().nullable(),
						isMatched: z.boolean(),
						category: z.string().nullable(),
						locations: z.array(z.string()),
						sources: z.array(
							z.looseObject({ ingestionMethod: z.string(), url: z.string() }),
						),
						dependentVendorCount: numeric,
					}),
				),
				pageInfo: z.looseObject({
					endCursor: z.string().nullish(),
					hasNextPage: z.boolean(),
					hasPreviousPage: z.boolean(),
					startCursor: z.string().nullish(),
				}),
			}),
		}),
		z.strictObject({}),
	]),
	'vendors.listSecurityReviews': z.union([
		z.looseObject({
			results: z.looseObject({
				data: z.array(
					z.looseObject({
						id: z.string(),
						vendorId: z.string(),
						decisionNotes: z.string().nullable(),
						comments: z.string().nullable(),
						completedByUserId: z.string().nullable(),
						startDate: z.string().nullable(),
						dueDate: z.string().nullable(),
						overrideDueDate: z.string().nullable(),
						completionDate: z.string().nullable(),
						decision: z
							.looseObject({ lastUpdatedAt: z.string(), status: z.string() })
							.nullable(),
						assessmentType: z.looseObject({
							id: z.string(),
							name: z.string(),
							description: z.string().nullable(),
						}),
						owner: z
							.looseObject({
								id: z.string(),
								type: z.string(),
								displayName: z.string().nullable(),
								email: z.string().nullable(),
							})
							.nullable(),
					}),
				),
				pageInfo: z.looseObject({
					endCursor: z.string().nullish(),
					hasNextPage: z.boolean(),
					hasPreviousPage: z.boolean(),
					startCursor: z.string().nullish(),
				}),
			}),
		}),
		z.strictObject({}),
	]),
	'vendors.getSecurityReview': z.looseObject({
		id: z.string(),
		vendorId: z.string(),
		decisionNotes: z.string().nullable(),
		comments: z.string().nullable(),
		completedByUserId: z.string().nullable(),
		startDate: z.string().nullable(),
		dueDate: z.string().nullable(),
		overrideDueDate: z.string().nullable(),
		completionDate: z.string().nullable(),
		decision: z
			.looseObject({ lastUpdatedAt: z.string(), status: z.string() })
			.nullable(),
		assessmentType: z.looseObject({
			id: z.string(),
			name: z.string(),
			description: z.string().nullable(),
		}),
		owner: z
			.looseObject({
				id: z.string(),
				type: z.string(),
				displayName: z.string().nullable(),
				email: z.string().nullable(),
			})
			.nullable(),
	}),
	'vendors.getSecurityReviewDocuments': z.looseObject({
		results: z.looseObject({
			data: z.array(
				z.looseObject({
					id: z.string(),
					fileName: z.string().nullable(),
					title: z.string(),
					description: z.string().nullable(),
					mimeType: z.string(),
					uploadedBy: z
						.looseObject({ type: z.string(), id: z.string() })
						.nullable(),
					creationDate: z.string(),
					updatedDate: z.string(),
					deletionDate: z.string().nullable(),
					type: z.string(),
					url: z.string(),
				}),
			),
			pageInfo: z.looseObject({
				endCursor: z.string().nullish(),
				hasNextPage: z.boolean(),
				hasPreviousPage: z.boolean(),
				startCursor: z.string().nullish(),
			}),
		}),
	}),
	'contracts.upload': z.looseObject({
		id: z.string(),
		externalId: z.string().nullable(),
		name: z.string(),
		customerTrustAccountId: z.string().nullable(),
		executedDate: z.string().nullable(),
		creationDate: z.string(),
	}),
	'contracts.delete': z.null(),
	'controls.createCustomControl': z.looseObject({
		id: z.string(),
		externalId: z.string().nullable(),
		name: z.string(),
		description: z.string(),
		source: z.string(),
		domains: z.array(z.string()),
		owner: z
			.looseObject({
				id: z.string(),
				displayName: z.string(),
				emailAddress: z.string(),
			})
			.nullable(),
		role: z.string().optional().nullable(),
		customFields: z.array(
			z.looseObject({
				label: z.string(),
				value: z.union([z.string(), z.array(z.string())]),
			}),
		),
		creationDate: z.string().nullable(),
		modificationDate: z.string().nullable(),
		implementationDetails: z.string().optional().nullable(),
	}),
	'controls.addFromLibrary': z.looseObject({
		id: z.string(),
		externalId: z.string().nullable(),
		name: z.string(),
		description: z.string(),
		source: z.string(),
		domains: z.array(z.string()),
		owner: z
			.looseObject({
				id: z.string(),
				displayName: z.string(),
				emailAddress: z.string(),
			})
			.nullable(),
		role: z.string().optional().nullable(),
		customFields: z.array(
			z.looseObject({
				label: z.string(),
				value: z.union([z.string(), z.array(z.string())]),
			}),
		),
		creationDate: z.string().nullable(),
		modificationDate: z.string().nullable(),
		implementationDetails: z.string().optional().nullable(),
	}),
	'controls.updateMetadata': z.looseObject({
		id: z.string(),
		externalId: z.string().nullable(),
		name: z.string(),
		description: z.string(),
		source: z.string(),
		domains: z.array(z.string()),
		owner: z
			.looseObject({
				id: z.string(),
				displayName: z.string(),
				emailAddress: z.string(),
			})
			.nullable(),
		role: z.string().optional().nullable(),
		customFields: z.array(
			z.looseObject({
				label: z.string(),
				value: z.union([z.string(), z.array(z.string())]),
			}),
		),
		creationDate: z.string().nullable(),
		modificationDate: z.string().nullable(),
		implementationDetails: z.string().optional().nullable(),
		numDocumentsPassing: numeric,
		numDocumentsTotal: numeric,
		numTestsPassing: numeric,
		numTestsTotal: numeric,
		status: z.string(),
		note: z.string().nullable(),
	}),
	'controls.delete': z.null(),
	'controls.addDocumentToControl': z.looseObject({
		document: z.looseObject({
			id: z.string(),
			ownerId: z.string().nullable(),
			category: z.string(),
			description: z.string(),
			isSensitive: z.boolean(),
			title: z.string(),
			uploadStatus: z.string(),
			uploadStatusDate: z.string().nullable(),
			url: z.string().nullable(),
		}),
		control: z.looseObject({
			id: z.string(),
			externalId: z.string().nullable(),
			name: z.string(),
			description: z.string(),
			source: z.string(),
			domains: z.array(z.string()),
			owner: z
				.looseObject({
					id: z.string(),
					displayName: z.string(),
					emailAddress: z.string(),
				})
				.nullable(),
			role: z.string().optional().nullable(),
			customFields: z.array(
				z.looseObject({
					label: z.string(),
					value: z.union([z.string(), z.array(z.string())]),
				}),
			),
			creationDate: z.string().nullable(),
			modificationDate: z.string().nullable(),
			implementationDetails: z.string().optional().nullable(),
		}),
	}),
	'controls.addTestToControl': z.looseObject({
		test: z.looseObject({
			id: z.string(),
			name: z.string(),
			lastTestRunDate: z.string(),
			latestFlipDate: z.string().nullable(),
			description: z.string(),
			failureDescription: z.string(),
			remediationDescription: z.string(),
			version: z.looseObject({ minor: numeric, major: numeric }),
			category: z.string(),
			integrations: z.array(z.string()),
			status: z.string(),
			deactivatedStatusInfo: z.looseObject({
				isDeactivated: z.boolean(),
				deactivatedReason: z.string().nullable(),
				lastUpdatedDate: z.string().nullable(),
			}),
			remediationStatusInfo: z.looseObject({
				status: z.string(),
				soonestRemediateByDate: z.string().nullable(),
				itemCount: numeric,
			}),
			owner: z
				.looseObject({
					id: z.string(),
					displayName: z.string(),
					emailAddress: z.string(),
				})
				.nullable(),
		}),
		control: z.looseObject({
			id: z.string(),
			externalId: z.string().nullable(),
			name: z.string(),
			description: z.string(),
			source: z.string(),
			domains: z.array(z.string()),
			owner: z
				.looseObject({
					id: z.string(),
					displayName: z.string(),
					emailAddress: z.string(),
				})
				.nullable(),
			role: z.string().optional().nullable(),
			customFields: z.array(
				z.looseObject({
					label: z.string(),
					value: z.union([z.string(), z.array(z.string())]),
				}),
			),
			creationDate: z.string().nullable(),
			modificationDate: z.string().nullable(),
			implementationDetails: z.string().optional().nullable(),
		}),
	}),
	'controls.deleteDocument': z.null(),
	'controls.setOwner': z.looseObject({
		id: z.string(),
		externalId: z.string().nullable(),
		name: z.string(),
		description: z.string(),
		source: z.string(),
		domains: z.array(z.string()),
		owner: z
			.looseObject({
				id: z.string(),
				displayName: z.string(),
				emailAddress: z.string(),
			})
			.nullable(),
		role: z.string().optional().nullable(),
		customFields: z.array(
			z.looseObject({
				label: z.string(),
				value: z.union([z.string(), z.array(z.string())]),
			}),
		),
		creationDate: z.string().nullable(),
		modificationDate: z.string().nullable(),
		implementationDetails: z.string().optional().nullable(),
	}),
	'controls.deleteTest': z.null(),
	'customerTrust.createAccount': z.looseObject({
		id: z.string(),
		name: z.string(),
		emailDomain: z.string(),
		createdDate: z.string(),
		updatedDate: z.string(),
		ndaDetails: z.looseObject({
			ndaStatus: z.string(),
			ndaSatisfiedDate: z.string().nullable(),
		}),
		accessConfig: z
			.looseObject({
				autoApprovalEnabled: z.boolean(),
				grantAccessOption: z.string().nullable(),
			})
			.nullable(),
		customFields: z.array(
			z.looseObject({
				label: z.string(),
				value: z.union([z.string(), z.array(z.string())]),
			}),
		),
		tagsByCategory: z.array(
			z.looseObject({ categoryId: z.string(), tagIds: z.array(z.string()) }),
		),
		customRevenueMetrics: z.array(
			z.looseObject({
				metricId: z.string(),
				displayName: z.string(),
				fieldName: z.string().nullable(),
				syncedAmount: numeric.nullable(),
				overrideAmount: numeric.nullable(),
				currency: z.string(),
			}),
		),
	}),
	'customerTrust.deleteAccount': z.null(),
	'customerTrust.updateAccount': z.looseObject({
		id: z.string(),
		name: z.string(),
		emailDomain: z.string(),
		createdDate: z.string(),
		updatedDate: z.string(),
		ndaDetails: z.looseObject({
			ndaStatus: z.string(),
			ndaSatisfiedDate: z.string().nullable(),
		}),
		accessConfig: z
			.looseObject({
				autoApprovalEnabled: z.boolean(),
				grantAccessOption: z.string().nullable(),
			})
			.nullable(),
		customFields: z.array(
			z.looseObject({
				label: z.string(),
				value: z.union([z.string(), z.array(z.string())]),
			}),
		),
		tagsByCategory: z.array(
			z.looseObject({ categoryId: z.string(), tagIds: z.array(z.string()) }),
		),
		customRevenueMetrics: z.array(
			z.looseObject({
				metricId: z.string(),
				displayName: z.string(),
				fieldName: z.string().nullable(),
				syncedAmount: numeric.nullable(),
				overrideAmount: numeric.nullable(),
				currency: z.string(),
			}),
		),
	}),
	'customerTrust.createDeletionRequest': z.looseObject({
		isSuccessful: z.boolean(),
	}),
	'customerTrust.createQuestionnaireExport': z.looseObject({
		id: z.string(),
		status: z.string(),
		format: z.string(),
		requestedAt: z.string(),
	}),
	'customerTrust.getQuestionnaireExport': z.looseObject({
		id: z.string(),
		status: z.string(),
		format: z.string(),
		requestedAt: z.string(),
		completedAt: z.string().optional().nullable(),
		downloadUrl: z.string().optional().nullable(),
		expiresAt: z.string().optional().nullable(),
		failedAt: z.string().optional().nullable(),
		errorMessage: z.string().optional().nullable(),
	}),
	'customerTrust.createFileQuestionnaire': z.looseObject({
		id: z.string(),
		displayName: z.string(),
		url: z.string().optional().nullable(),
		type: z.string(),
		status: z.string(),
		statusLog: z.array(
			z.looseObject({
				updatedBy: z.looseObject({
					id: z.string(),
					displayName: z.string().nullable(),
					email: z.string().nullable(),
				}),
				updatedAt: z.string(),
				status: z.string(),
				message: z.string().nullable(),
			}),
		),
		ownerAssignment: z
			.looseObject({
				type: z.string(),
				id: z.string(),
				displayName: z.string().nullable(),
			})
			.optional()
			.nullable(),
		approverAssignment: z
			.looseObject({
				type: z.string(),
				id: z.string(),
				displayName: z.string().nullable(),
			})
			.optional()
			.nullable(),
		customerTrustAccountId: z.string().optional().nullable(),
		dueDate: z.string().optional().nullable(),
		metadata: z
			.array(z.looseObject({ value: z.string(), key: z.string() }))
			.optional()
			.nullable(),
		tagAndCategoryIds: z.array(
			z.looseObject({ categoryId: z.string(), tagId: z.string() }),
		),
		createdDate: z.string(),
		updatedDate: z.string(),
		completedDate: z.string().optional().nullable(),
	}),
	'customerTrust.createWebsiteQuestionnaire': z.looseObject({
		id: z.string(),
		displayName: z.string(),
		url: z.string().optional().nullable(),
		type: z.string(),
		status: z.string(),
		statusLog: z.array(
			z.looseObject({
				updatedBy: z.looseObject({
					id: z.string(),
					displayName: z.string().nullable(),
					email: z.string().nullable(),
				}),
				updatedAt: z.string(),
				status: z.string(),
				message: z.string().nullable(),
			}),
		),
		ownerAssignment: z
			.looseObject({
				type: z.string(),
				id: z.string(),
				displayName: z.string().nullable(),
			})
			.optional()
			.nullable(),
		approverAssignment: z
			.looseObject({
				type: z.string(),
				id: z.string(),
				displayName: z.string().nullable(),
			})
			.optional()
			.nullable(),
		customerTrustAccountId: z.string().optional().nullable(),
		dueDate: z.string().optional().nullable(),
		metadata: z
			.array(z.looseObject({ value: z.string(), key: z.string() }))
			.optional()
			.nullable(),
		tagAndCategoryIds: z.array(
			z.looseObject({ categoryId: z.string(), tagId: z.string() }),
		),
		createdDate: z.string(),
		updatedDate: z.string(),
		completedDate: z.string().optional().nullable(),
	}),
	'customerTrust.deleteQuestionnaire': z.null(),
	'customerTrust.updateQuestionnaire': z.looseObject({
		id: z.string(),
		displayName: z.string(),
		url: z.string().optional().nullable(),
		type: z.string(),
		status: z.string(),
		statusLog: z.array(
			z.looseObject({
				updatedBy: z.looseObject({
					id: z.string(),
					displayName: z.string().nullable(),
					email: z.string().nullable(),
				}),
				updatedAt: z.string(),
				status: z.string(),
				message: z.string().nullable(),
			}),
		),
		ownerAssignment: z
			.looseObject({
				type: z.string(),
				id: z.string(),
				displayName: z.string().nullable(),
			})
			.optional()
			.nullable(),
		approverAssignment: z
			.looseObject({
				type: z.string(),
				id: z.string(),
				displayName: z.string().nullable(),
			})
			.optional()
			.nullable(),
		customerTrustAccountId: z.string().optional().nullable(),
		dueDate: z.string().optional().nullable(),
		metadata: z
			.array(z.looseObject({ value: z.string(), key: z.string() }))
			.optional()
			.nullable(),
		tagAndCategoryIds: z.array(
			z.looseObject({ categoryId: z.string(), tagId: z.string() }),
		),
		createdDate: z.string(),
		updatedDate: z.string(),
		completedDate: z.string().optional().nullable(),
	}),
	'customerTrust.approveQuestionnaire': z.looseObject({
		id: z.string(),
		displayName: z.string(),
		url: z.string().optional().nullable(),
		type: z.string(),
		status: z.string(),
		statusLog: z.array(
			z.looseObject({
				updatedBy: z.looseObject({
					id: z.string(),
					displayName: z.string().nullable(),
					email: z.string().nullable(),
				}),
				updatedAt: z.string(),
				status: z.string(),
				message: z.string().nullable(),
			}),
		),
		ownerAssignment: z
			.looseObject({
				type: z.string(),
				id: z.string(),
				displayName: z.string().nullable(),
			})
			.optional()
			.nullable(),
		approverAssignment: z
			.looseObject({
				type: z.string(),
				id: z.string(),
				displayName: z.string().nullable(),
			})
			.optional()
			.nullable(),
		customerTrustAccountId: z.string().optional().nullable(),
		dueDate: z.string().optional().nullable(),
		metadata: z
			.array(z.looseObject({ value: z.string(), key: z.string() }))
			.optional()
			.nullable(),
		tagAndCategoryIds: z.array(
			z.looseObject({ categoryId: z.string(), tagId: z.string() }),
		),
		createdDate: z.string(),
		updatedDate: z.string(),
		completedDate: z.string().optional().nullable(),
	}),
	'customerTrust.completeQuestionnaire': z.looseObject({
		id: z.string(),
		displayName: z.string(),
		url: z.string().optional().nullable(),
		type: z.string(),
		status: z.string(),
		statusLog: z.array(
			z.looseObject({
				updatedBy: z.looseObject({
					id: z.string(),
					displayName: z.string().nullable(),
					email: z.string().nullable(),
				}),
				updatedAt: z.string(),
				status: z.string(),
				message: z.string().nullable(),
			}),
		),
		ownerAssignment: z
			.looseObject({
				type: z.string(),
				id: z.string(),
				displayName: z.string().nullable(),
			})
			.optional()
			.nullable(),
		approverAssignment: z
			.looseObject({
				type: z.string(),
				id: z.string(),
				displayName: z.string().nullable(),
			})
			.optional()
			.nullable(),
		customerTrustAccountId: z.string().optional().nullable(),
		dueDate: z.string().optional().nullable(),
		metadata: z
			.array(z.looseObject({ value: z.string(), key: z.string() }))
			.optional()
			.nullable(),
		tagAndCategoryIds: z.array(
			z.looseObject({ categoryId: z.string(), tagId: z.string() }),
		),
		createdDate: z.string(),
		updatedDate: z.string(),
		completedDate: z.string().optional().nullable(),
	}),
	'customerTrust.updateQuestionnaireResponseContent': z.looseObject({
		id: z.string(),
		sectionId: z.string().optional().nullable(),
		sequenceLabel: z.string().optional().nullable(),
		question: z.string(),
		editedBy: z
			.looseObject({
				id: z.string(),
				organizationId: z.string(),
				email: z.string(),
				givenName: z.string().nullable(),
				familyName: z.string().nullable(),
			})
			.optional()
			.nullable(),
		approvedBy: z
			.looseObject({
				id: z.string(),
				organizationId: z.string(),
				email: z.string(),
				givenName: z.string().nullable(),
				familyName: z.string().nullable(),
			})
			.optional()
			.nullable(),
		isPendingAnswerGeneration: z.boolean(),
		originType: z.string().optional().nullable(),
		answerSchema: z.string().optional().nullable(),
		answerPartsSchema: z
			.looseObject({
				$id: z.string().optional().nullable(),
				$ref: z.string().optional().nullable(),
				$schema: z.string().optional().nullable(),
				$comment: z.string().optional().nullable(),
				$defs: z.record(z.string(), z.unknown()).optional().nullable(),
				type: z
					.union([z.string(), z.array(z.string())])
					.optional()
					.nullable(),
				enum: z
					.array(
						z.union([
							z.string(),
							numeric,
							z.boolean(),
							z.record(z.string(), z.unknown()),
							z.array(z.unknown()),
							z.null(),
						]),
					)
					.optional()
					.nullable(),
				const: z
					.union([
						z.string(),
						numeric,
						z.boolean(),
						z.record(z.string(), z.unknown()),
						z.array(z.unknown()),
					])
					.optional()
					.nullable(),
				multipleOf: numeric.optional().nullable(),
				maximum: numeric.optional().nullable(),
				exclusiveMaximum: numeric.optional().nullable(),
				minimum: numeric.optional().nullable(),
				exclusiveMinimum: numeric.optional().nullable(),
				maxLength: numeric.optional().nullable(),
				minLength: numeric.optional().nullable(),
				pattern: z.string().optional().nullable(),
				items: z
					.union([
						z.union([z.record(z.string(), z.unknown()), z.boolean()]),
						z.array(z.union([z.record(z.string(), z.unknown()), z.boolean()])),
					])
					.optional()
					.nullable(),
				additionalItems: z
					.union([z.record(z.string(), z.unknown()), z.boolean()])
					.optional()
					.nullable(),
				maxItems: numeric.optional().nullable(),
				minItems: numeric.optional().nullable(),
				uniqueItems: z.boolean().optional().nullable(),
				contains: z
					.union([z.record(z.string(), z.unknown()), z.boolean()])
					.optional()
					.nullable(),
				maxProperties: numeric.optional().nullable(),
				minProperties: numeric.optional().nullable(),
				required: z.array(z.string()).optional().nullable(),
				properties: z.record(z.string(), z.unknown()).optional().nullable(),
				patternProperties: z
					.record(z.string(), z.unknown())
					.optional()
					.nullable(),
				additionalProperties: z
					.union([z.record(z.string(), z.unknown()), z.boolean()])
					.optional()
					.nullable(),
				dependencies: z.record(z.string(), z.unknown()).optional().nullable(),
				propertyNames: z
					.union([z.record(z.string(), z.unknown()), z.boolean()])
					.optional()
					.nullable(),
				if: z
					.union([z.record(z.string(), z.unknown()), z.boolean()])
					.optional()
					.nullable(),
				then: z
					.union([z.record(z.string(), z.unknown()), z.boolean()])
					.optional()
					.nullable(),
				else: z
					.union([z.record(z.string(), z.unknown()), z.boolean()])
					.optional()
					.nullable(),
				allOf: z
					.array(z.union([z.record(z.string(), z.unknown()), z.boolean()]))
					.optional()
					.nullable(),
				anyOf: z
					.array(z.union([z.record(z.string(), z.unknown()), z.boolean()]))
					.optional()
					.nullable(),
				oneOf: z
					.array(z.union([z.record(z.string(), z.unknown()), z.boolean()]))
					.optional()
					.nullable(),
				not: z
					.union([z.record(z.string(), z.unknown()), z.boolean()])
					.optional()
					.nullable(),
				format: z.string().optional().nullable(),
				contentMediaType: z.string().optional().nullable(),
				contentEncoding: z.string().optional().nullable(),
				definitions: z.record(z.string(), z.unknown()).optional().nullable(),
				title: z.string().optional().nullable(),
				description: z.string().optional().nullable(),
				default: z
					.union([
						z.string(),
						numeric,
						z.boolean(),
						z.record(z.string(), z.unknown()),
						z.array(z.unknown()),
					])
					.optional()
					.nullable(),
				readOnly: z.boolean().optional().nullable(),
				writeOnly: z.boolean().optional().nullable(),
				examples: z
					.union([
						z.string(),
						numeric,
						z.boolean(),
						z.record(z.string(), z.unknown()),
						z.array(z.unknown()),
					])
					.optional()
					.nullable(),
			})
			.optional()
			.nullable(),
		answerPartsValues: z.record(z.string(), z.unknown()).optional().nullable(),
		attachedEvidence: z
			.array(
				z.looseObject({ uploadedDocument: z.looseObject({ id: z.string() }) }),
			)
			.optional()
			.nullable(),
		generatedAnswerLogId: z.string().optional().nullable(),
		ownerAssignment: z
			.looseObject({
				type: z.string(),
				id: z.string(),
				displayName: z.string().nullable(),
			})
			.nullable(),
	}),
	'customerTrust.updateQuestionnaireResponseOwner': z.looseObject({
		id: z.string(),
		sectionId: z.string().optional().nullable(),
		sequenceLabel: z.string().optional().nullable(),
		question: z.string(),
		editedBy: z
			.looseObject({
				id: z.string(),
				organizationId: z.string(),
				email: z.string(),
				givenName: z.string().nullable(),
				familyName: z.string().nullable(),
			})
			.optional()
			.nullable(),
		approvedBy: z
			.looseObject({
				id: z.string(),
				organizationId: z.string(),
				email: z.string(),
				givenName: z.string().nullable(),
				familyName: z.string().nullable(),
			})
			.optional()
			.nullable(),
		isPendingAnswerGeneration: z.boolean(),
		originType: z.string().optional().nullable(),
		answerSchema: z.string().optional().nullable(),
		answerPartsSchema: z
			.looseObject({
				$id: z.string().optional().nullable(),
				$ref: z.string().optional().nullable(),
				$schema: z.string().optional().nullable(),
				$comment: z.string().optional().nullable(),
				$defs: z.record(z.string(), z.unknown()).optional().nullable(),
				type: z
					.union([z.string(), z.array(z.string())])
					.optional()
					.nullable(),
				enum: z
					.array(
						z.union([
							z.string(),
							numeric,
							z.boolean(),
							z.record(z.string(), z.unknown()),
							z.array(z.unknown()),
							z.null(),
						]),
					)
					.optional()
					.nullable(),
				const: z
					.union([
						z.string(),
						numeric,
						z.boolean(),
						z.record(z.string(), z.unknown()),
						z.array(z.unknown()),
					])
					.optional()
					.nullable(),
				multipleOf: numeric.optional().nullable(),
				maximum: numeric.optional().nullable(),
				exclusiveMaximum: numeric.optional().nullable(),
				minimum: numeric.optional().nullable(),
				exclusiveMinimum: numeric.optional().nullable(),
				maxLength: numeric.optional().nullable(),
				minLength: numeric.optional().nullable(),
				pattern: z.string().optional().nullable(),
				items: z
					.union([
						z.union([z.record(z.string(), z.unknown()), z.boolean()]),
						z.array(z.union([z.record(z.string(), z.unknown()), z.boolean()])),
					])
					.optional()
					.nullable(),
				additionalItems: z
					.union([z.record(z.string(), z.unknown()), z.boolean()])
					.optional()
					.nullable(),
				maxItems: numeric.optional().nullable(),
				minItems: numeric.optional().nullable(),
				uniqueItems: z.boolean().optional().nullable(),
				contains: z
					.union([z.record(z.string(), z.unknown()), z.boolean()])
					.optional()
					.nullable(),
				maxProperties: numeric.optional().nullable(),
				minProperties: numeric.optional().nullable(),
				required: z.array(z.string()).optional().nullable(),
				properties: z.record(z.string(), z.unknown()).optional().nullable(),
				patternProperties: z
					.record(z.string(), z.unknown())
					.optional()
					.nullable(),
				additionalProperties: z
					.union([z.record(z.string(), z.unknown()), z.boolean()])
					.optional()
					.nullable(),
				dependencies: z.record(z.string(), z.unknown()).optional().nullable(),
				propertyNames: z
					.union([z.record(z.string(), z.unknown()), z.boolean()])
					.optional()
					.nullable(),
				if: z
					.union([z.record(z.string(), z.unknown()), z.boolean()])
					.optional()
					.nullable(),
				then: z
					.union([z.record(z.string(), z.unknown()), z.boolean()])
					.optional()
					.nullable(),
				else: z
					.union([z.record(z.string(), z.unknown()), z.boolean()])
					.optional()
					.nullable(),
				allOf: z
					.array(z.union([z.record(z.string(), z.unknown()), z.boolean()]))
					.optional()
					.nullable(),
				anyOf: z
					.array(z.union([z.record(z.string(), z.unknown()), z.boolean()]))
					.optional()
					.nullable(),
				oneOf: z
					.array(z.union([z.record(z.string(), z.unknown()), z.boolean()]))
					.optional()
					.nullable(),
				not: z
					.union([z.record(z.string(), z.unknown()), z.boolean()])
					.optional()
					.nullable(),
				format: z.string().optional().nullable(),
				contentMediaType: z.string().optional().nullable(),
				contentEncoding: z.string().optional().nullable(),
				definitions: z.record(z.string(), z.unknown()).optional().nullable(),
				title: z.string().optional().nullable(),
				description: z.string().optional().nullable(),
				default: z
					.union([
						z.string(),
						numeric,
						z.boolean(),
						z.record(z.string(), z.unknown()),
						z.array(z.unknown()),
					])
					.optional()
					.nullable(),
				readOnly: z.boolean().optional().nullable(),
				writeOnly: z.boolean().optional().nullable(),
				examples: z
					.union([
						z.string(),
						numeric,
						z.boolean(),
						z.record(z.string(), z.unknown()),
						z.array(z.unknown()),
					])
					.optional()
					.nullable(),
			})
			.optional()
			.nullable(),
		answerPartsValues: z.record(z.string(), z.unknown()).optional().nullable(),
		attachedEvidence: z
			.array(
				z.looseObject({ uploadedDocument: z.looseObject({ id: z.string() }) }),
			)
			.optional()
			.nullable(),
		generatedAnswerLogId: z.string().optional().nullable(),
		ownerAssignment: z
			.looseObject({
				type: z.string(),
				id: z.string(),
				displayName: z.string().nullable(),
			})
			.nullable(),
	}),
	'customerTrust.addTagCategoryProductContext': z.null(),
	'customerTrust.removeTagCategoryProductContext': z.null(),
	'discoveredVendors.addToManaged': z.looseObject({
		id: z.string(),
		name: z.string(),
		websiteUrl: z.string().nullable(),
		accountManagerName: z.string().nullable(),
		accountManagerEmail: z.string().nullable(),
		servicesProvided: z.string().nullable(),
		additionalNotes: z.string().nullable(),
		securityOwnerUserId: z.string().nullable(),
		businessOwnerUserId: z.string().nullable(),
		contractStartDate: z.string().nullable(),
		contractRenewalDate: z.string().nullable(),
		contractTerminationDate: z.string().nullable(),
		nextSecurityReviewDueDate: z.string().nullable(),
		lastSecurityReviewCompletionDate: z.string().nullable(),
		isVisibleToAuditors: z.boolean().nullable(),
		isRiskAutoScored: z.boolean().nullable(),
		riskAttributeIds: z.array(z.string()),
		categoryId: z.string().nullable(),
		category: z.looseObject({ displayName: z.string() }).nullable(),
		authDetails: z.looseObject({ method: z.string().nullable() }),
		status: z.string(),
		inherentRiskLevel: z.string(),
		residualRiskLevel: z.string(),
		vendorHeadquarters: z.string().nullable(),
		contractAmount: z
			.looseObject({ amount: numeric, currency: z.string() })
			.nullable(),
		customFields: z
			.array(
				z.looseObject({
					label: z.string(),
					value: z.union([z.string(), z.array(z.string())]),
				}),
			)
			.nullable(),
		latestDecision: z
			.looseObject({ status: z.string(), lastUpdatedAt: z.string() })
			.nullable(),
		linkedTaskTrackerTaskProcurementRequest: z
			.looseObject({ url: z.string(), service: z.string() })
			.nullable(),
		engagements: z
			.array(
				z.looseObject({
					id: z.string(),
					name: z.string(),
					status: z.string(),
					websiteUrl: z.string().nullable(),
				}),
			)
			.optional()
			.nullable(),
		parentVendor: z
			.looseObject({
				id: z.string(),
				name: z.string(),
				status: z.string(),
				websiteUrl: z.string().nullable(),
			})
			.optional()
			.nullable(),
	}),
	'documents.create': z.looseObject({
		id: z.string(),
		ownerId: z.string().nullable(),
		category: z.string(),
		description: z.string(),
		isSensitive: z.boolean(),
		title: z.string(),
		uploadStatus: z.string(),
		uploadStatusDate: z.string().nullable(),
		url: z.string().nullable(),
	}),
	'documents.delete': z.null(),
	'documents.evaluateDocument': z.null(),
	'documents.createLink': z.looseObject({
		id: z.string(),
		creationDate: z.string(),
		effectiveDate: z.string().nullable(),
		title: z.string(),
		url: z.string(),
		description: z.string(),
	}),
	'documents.deleteLink': z.null(),
	'documents.setOwner': z.looseObject({
		id: z.string(),
		ownerId: z.string().nullable(),
		category: z.string(),
		description: z.string(),
		isSensitive: z.boolean(),
		title: z.string(),
		uploadStatus: z.string(),
		uploadStatusDate: z.string().nullable(),
		url: z.string().nullable(),
	}),
	'documents.submitCollection': z.null(),
	'documents.uploadFile': z.looseObject({
		id: z.string(),
		fileName: z.string().nullable(),
		title: z.string(),
		description: z.string().nullable(),
		mimeType: z.string(),
		uploadedBy: z.looseObject({ type: z.string(), id: z.string() }).nullable(),
		creationDate: z.string(),
		updatedDate: z.string(),
		deletionDate: z.string().nullable(),
		effectiveDate: z.string().nullable(),
		url: z.string(),
	}),
	'documents.deleteFile': z.null(),
	'documents.getUploadedFileMedia': download,
	'eventLogs.list': z.union([
		z.looseObject({
			results: z.looseObject({
				data: z.array(
					z.looseObject({
						id: z.string(),
						actor: z.looseObject({ type: z.string(), id: z.string() }),
						date: z.string(),
						action: z.string(),
						targets: z.array(
							z.looseObject({ type: z.string(), id: z.string() }),
						),
					}),
				),
				pageInfo: z.looseObject({
					endCursor: z.string().nullish(),
					hasNextPage: z.boolean(),
					hasPreviousPage: z.boolean(),
					startCursor: z.string().nullish(),
				}),
			}),
		}),
		z.strictObject({}),
	]),
	'frameworks.createControlsExport': z.looseObject({
		exportId: z.string(),
		status: z.string(),
	}),
	'frameworks.getControlsExport': z.union([
		z.looseObject({ exportId: z.string(), status: z.string() }),
		z.looseObject({
			exportId: z.string(),
			status: z.string(),
			downloadUrl: z.string(),
		}),
	]),
	'frameworks.deleteCustomFramework': z.null(),
	'frameworks.reactivateFramework': z.looseObject({
		frameworkId: z.string(),
		status: z.string(),
		snoozedUntilDate: z.string().nullable(),
		hasChanged: z.boolean(),
	}),
	'frameworks.snoozeFramework': z.looseObject({
		frameworkId: z.string(),
		status: z.string(),
		snoozedUntilDate: z.string().nullable(),
		hasChanged: z.boolean(),
	}),
	'frameworks.setVariant': z.looseObject({
		frameworkId: z.string(),
		variantIds: z.array(z.string()),
	}),
	'groups.create': z.looseObject({
		id: z.string(),
		name: z.string(),
		creationDate: z.string().nullable(),
		description: z.string().nullable(),
		source: z.string(),
		personnelCount: numeric,
		pointOfContact: z
			.looseObject({ email: z.string(), displayName: z.string() })
			.nullable(),
	}),
	'groups.importIdpGroups': z.looseObject({
		results: z.array(
			z.union([
				z.looseObject({
					idpGroupId: z.string(),
					status: z.string(),
					groupId: z.string(),
				}),
				z.looseObject({
					idpGroupId: z.string(),
					status: z.string(),
					reason: z.string(),
					message: z.string(),
				}),
			]),
		),
	}),
	'groups.update': z.looseObject({
		id: z.string(),
		name: z.string(),
		creationDate: z.string().nullable(),
		description: z.string().nullable(),
		source: z.string(),
		personnelCount: numeric,
		pointOfContact: z
			.looseObject({ email: z.string(), displayName: z.string() })
			.nullable(),
	}),
	'groups.delete': z.null(),
	'groups.addPeopleToGroup': z.looseObject({
		results: z.array(
			z.union([
				z.looseObject({ id: z.string(), status: z.string() }),
				z.looseObject({
					id: z.string(),
					status: z.string(),
					message: z.string(),
				}),
			]),
		),
	}),
	'groups.addPersonToGroup': z.looseObject({
		id: z.string(),
		userId: z.string().nullable(),
		emailAddress: z.string(),
		employment: z.looseObject({
			status: z.string(),
			startDate: z.string(),
			jobTitle: z.string().nullable(),
			endDate: z.string().nullable(),
		}),
		leaveInfo: z
			.looseObject({
				startDate: z.string(),
				endDate: z.string().nullable(),
				status: z.string(),
			})
			.nullable(),
		groupIds: z.array(z.string()),
		name: z.looseObject({
			first: z.string().nullable(),
			last: z.string().nullable(),
			display: z.string(),
		}),
		sources: z.looseObject({
			employment: z.looseObject({
				endDate: z.union([
					z.looseObject({ type: z.string() }),
					z.looseObject({ type: z.string() }),
					z.looseObject({
						integrationId: z.string(),
						resourceId: z.string().nullable(),
						type: z.string(),
					}),
				]),
				startDate: z.union([
					z.looseObject({ type: z.string() }),
					z.looseObject({ type: z.string() }),
					z.looseObject({
						integrationId: z.string(),
						resourceId: z.string().nullable(),
						type: z.string(),
					}),
				]),
			}),
			emailAddress: z.union([
				z.looseObject({ type: z.string() }),
				z.looseObject({ type: z.string() }),
				z.looseObject({
					integrationId: z.string(),
					resourceId: z.string().nullable(),
					type: z.string(),
				}),
			]),
		}),
		tasksSummary: z.looseObject({
			details: z.looseObject({
				completeTrainings: z.looseObject({
					taskType: z.string(),
					status: z.string(),
					dueDate: z.string().nullable(),
					completionDate: z.string().nullable(),
					disabled: z
						.looseObject({ date: z.string(), reason: z.string().nullable() })
						.nullable(),
					incompleteTrainings: z.array(z.looseObject({ name: z.string() })),
					completedTrainings: z.array(z.looseObject({ name: z.string() })),
				}),
				acceptPolicies: z.looseObject({
					taskType: z.string(),
					status: z.string(),
					dueDate: z.string().nullable(),
					completionDate: z.string().nullable(),
					disabled: z
						.looseObject({ date: z.string(), reason: z.string().nullable() })
						.nullable(),
					unacceptedPolicies: z.array(z.looseObject({ name: z.string() })),
					acceptedPolicies: z.array(z.looseObject({ name: z.string() })),
				}),
				completeCustomTasks: z.looseObject({
					taskType: z.string(),
					status: z.string(),
					dueDate: z.string().nullable(),
					completionDate: z.string().nullable(),
					disabled: z
						.looseObject({ date: z.string(), reason: z.string().nullable() })
						.nullable(),
					incompleteCustomTasks: z.array(z.looseObject({ name: z.string() })),
					completedCustomTasks: z.array(z.looseObject({ name: z.string() })),
				}),
				completeOffboardingCustomTasks: z.looseObject({
					taskType: z.string(),
					status: z.string(),
					dueDate: z.string().nullable(),
					completionDate: z.string().nullable(),
					disabled: z
						.looseObject({ date: z.string(), reason: z.string().nullable() })
						.nullable(),
					incompleteCustomOffboardingTasks: z.array(
						z.looseObject({ name: z.string() }),
					),
					completedCustomOffboardingTasks: z.array(
						z.looseObject({ name: z.string() }),
					),
				}),
				installDeviceMonitoring: z.looseObject({
					taskType: z.string(),
					status: z.string(),
					dueDate: z.string().nullable(),
					completionDate: z.string().nullable(),
					disabled: z
						.looseObject({ date: z.string(), reason: z.string().nullable() })
						.nullable(),
				}),
				completeBackgroundChecks: z.looseObject({
					taskType: z.string(),
					status: z.string(),
					dueDate: z.string().nullable(),
					completionDate: z.string().nullable(),
					disabled: z
						.looseObject({ date: z.string(), reason: z.string().nullable() })
						.nullable(),
				}),
			}),
			status: z.string(),
			dueDate: z.string().nullable(),
			completionDate: z.string().nullable(),
		}),
		programScopeIds: z.array(z.string()).optional().nullable(),
	}),
	'groups.removePersonFromGroup': z.looseObject({
		id: z.string(),
		userId: z.string().nullable(),
		emailAddress: z.string(),
		employment: z.looseObject({
			status: z.string(),
			startDate: z.string(),
			jobTitle: z.string().nullable(),
			endDate: z.string().nullable(),
		}),
		leaveInfo: z
			.looseObject({
				startDate: z.string(),
				endDate: z.string().nullable(),
				status: z.string(),
			})
			.nullable(),
		groupIds: z.array(z.string()),
		name: z.looseObject({
			first: z.string().nullable(),
			last: z.string().nullable(),
			display: z.string(),
		}),
		sources: z.looseObject({
			employment: z.looseObject({
				endDate: z.union([
					z.looseObject({ type: z.string() }),
					z.looseObject({ type: z.string() }),
					z.looseObject({
						integrationId: z.string(),
						resourceId: z.string().nullable(),
						type: z.string(),
					}),
				]),
				startDate: z.union([
					z.looseObject({ type: z.string() }),
					z.looseObject({ type: z.string() }),
					z.looseObject({
						integrationId: z.string(),
						resourceId: z.string().nullable(),
						type: z.string(),
					}),
				]),
			}),
			emailAddress: z.union([
				z.looseObject({ type: z.string() }),
				z.looseObject({ type: z.string() }),
				z.looseObject({
					integrationId: z.string(),
					resourceId: z.string().nullable(),
					type: z.string(),
				}),
			]),
		}),
		tasksSummary: z.looseObject({
			details: z.looseObject({
				completeTrainings: z.looseObject({
					taskType: z.string(),
					status: z.string(),
					dueDate: z.string().nullable(),
					completionDate: z.string().nullable(),
					disabled: z
						.looseObject({ date: z.string(), reason: z.string().nullable() })
						.nullable(),
					incompleteTrainings: z.array(z.looseObject({ name: z.string() })),
					completedTrainings: z.array(z.looseObject({ name: z.string() })),
				}),
				acceptPolicies: z.looseObject({
					taskType: z.string(),
					status: z.string(),
					dueDate: z.string().nullable(),
					completionDate: z.string().nullable(),
					disabled: z
						.looseObject({ date: z.string(), reason: z.string().nullable() })
						.nullable(),
					unacceptedPolicies: z.array(z.looseObject({ name: z.string() })),
					acceptedPolicies: z.array(z.looseObject({ name: z.string() })),
				}),
				completeCustomTasks: z.looseObject({
					taskType: z.string(),
					status: z.string(),
					dueDate: z.string().nullable(),
					completionDate: z.string().nullable(),
					disabled: z
						.looseObject({ date: z.string(), reason: z.string().nullable() })
						.nullable(),
					incompleteCustomTasks: z.array(z.looseObject({ name: z.string() })),
					completedCustomTasks: z.array(z.looseObject({ name: z.string() })),
				}),
				completeOffboardingCustomTasks: z.looseObject({
					taskType: z.string(),
					status: z.string(),
					dueDate: z.string().nullable(),
					completionDate: z.string().nullable(),
					disabled: z
						.looseObject({ date: z.string(), reason: z.string().nullable() })
						.nullable(),
					incompleteCustomOffboardingTasks: z.array(
						z.looseObject({ name: z.string() }),
					),
					completedCustomOffboardingTasks: z.array(
						z.looseObject({ name: z.string() }),
					),
				}),
				installDeviceMonitoring: z.looseObject({
					taskType: z.string(),
					status: z.string(),
					dueDate: z.string().nullable(),
					completionDate: z.string().nullable(),
					disabled: z
						.looseObject({ date: z.string(), reason: z.string().nullable() })
						.nullable(),
				}),
				completeBackgroundChecks: z.looseObject({
					taskType: z.string(),
					status: z.string(),
					dueDate: z.string().nullable(),
					completionDate: z.string().nullable(),
					disabled: z
						.looseObject({ date: z.string(), reason: z.string().nullable() })
						.nullable(),
				}),
			}),
			status: z.string(),
			dueDate: z.string().nullable(),
			completionDate: z.string().nullable(),
		}),
		programScopeIds: z.array(z.string()).optional().nullable(),
	}),
	'groups.removePeopleFromGroup': z.looseObject({
		results: z.array(
			z.union([
				z.looseObject({ id: z.string(), status: z.string() }),
				z.looseObject({
					id: z.string(),
					status: z.string(),
					message: z.string(),
				}),
			]),
		),
	}),
	'integrations.updateResources': z.looseObject({
		results: z.array(
			z.union([
				z.looseObject({ id: z.string(), status: z.string() }),
				z.looseObject({
					id: z.string(),
					status: z.string(),
					message: z.string(),
				}),
			]),
		),
	}),
	'integrations.listResources': z.union([
		z.looseObject({
			results: z.looseObject({
				data: z.array(
					z.union([
						z.looseObject({
							responseType: z.string(),
							resourceKind: z.string(),
							resourceId: z.string(),
							connectionId: z.string().nullable(),
							displayName: z.string(),
							owner: z.string().nullable(),
							inScope: z.boolean(),
							description: z.string().nullable(),
							creationDate: z.string(),
						}),
						z.looseObject({
							responseType: z.string(),
							resourceKind: z.string(),
							resourceId: z.string(),
							connectionId: z.string().nullable(),
							displayName: z.string(),
							owner: z.string().nullable(),
							inScope: z.boolean(),
							description: z.string().nullable(),
							creationDate: z.string(),
							packageType: z.string(),
							repository: z.string(),
							repositoryClass: z.string(),
							path: z.string().nullable(),
							sizeBytes: numeric.nullable(),
							sha256: z.string().nullable(),
							sha1: z.string().nullable(),
							sha1Original: z.string().nullable(),
							md5: z.string().nullable(),
							md5Original: z.string().nullable(),
							fileCreationDate: z.string().nullable(),
							uploadDate: z.string().nullable(),
							lastModifiedDate: z.string().nullable(),
							createdBy: z.string().nullable(),
							modifiedBy: z.string().nullable(),
							downloadCount: numeric.nullable(),
							remoteDownloadCount: numeric.nullable(),
							lastDownloadDate: z.string().nullable(),
							lastDownloadedBy: z.string().nullable(),
						}),
						z.looseObject({
							responseType: z.string(),
							resourceKind: z.string(),
							resourceId: z.string(),
							connectionId: z.string().nullable(),
							displayName: z.string(),
							owner: z.string().nullable(),
							inScope: z.boolean(),
							description: z.string().nullable(),
							creationDate: z.string(),
							account: z.string(),
							region: z.string(),
						}),
						z.looseObject({
							responseType: z.string(),
							resourceKind: z.string(),
							resourceId: z.string(),
							connectionId: z.string().nullable(),
							displayName: z.string(),
							owner: z.string().nullable(),
							inScope: z.boolean(),
							description: z.string().nullable(),
							creationDate: z.string(),
							account: z.string(),
							region: z.string(),
							isAutoscanEnabled: z.boolean().nullable(),
							packageType: z.string().nullable(),
							repositoryClass: z.string().nullable(),
						}),
						z.looseObject({
							responseType: z.string(),
							resourceKind: z.string(),
							resourceId: z.string(),
							connectionId: z.string().nullable(),
							displayName: z.string(),
							owner: z.string().nullable(),
							inScope: z.boolean(),
							description: z.string().nullable(),
							creationDate: z.string(),
							account: z.string(),
							areBackupsEnabled: z.boolean().nullable(),
							isEncrypted: z.boolean(),
							containsEphi: z.boolean().nullable(),
							containsUserData: z.boolean().nullable(),
						}),
						z.looseObject({
							responseType: z.string(),
							resourceKind: z.string(),
							resourceId: z.string(),
							connectionId: z.string().nullable(),
							displayName: z.string(),
							owner: z.string().nullable(),
							inScope: z.boolean(),
							description: z.string().nullable(),
							creationDate: z.string(),
							operatingSystemName: z.string(),
							isEncrypted: z.boolean().nullable(),
							containsEphi: z.boolean().nullable(),
							containsUserData: z.boolean().nullable(),
						}),
						z.looseObject({
							responseType: z.string(),
							resourceKind: z.string(),
							resourceId: z.string(),
							connectionId: z.string().nullable(),
							displayName: z.string(),
							owner: z.string().nullable(),
							inScope: z.boolean(),
							description: z.string().nullable(),
							creationDate: z.string(),
							containsEphi: z.boolean().nullable(),
							containsUserData: z.boolean().nullable(),
						}),
						z.looseObject({
							responseType: z.string(),
							resourceKind: z.string(),
							resourceId: z.string(),
							connectionId: z.string().nullable(),
							displayName: z.string(),
							owner: z.string().nullable(),
							inScope: z.boolean(),
							description: z.string().nullable(),
							creationDate: z.string(),
							account: z.string(),
							region: z.string(),
							containsEphi: z.boolean().nullable(),
							containsUserData: z.boolean().nullable(),
						}),
						z.looseObject({
							responseType: z.string(),
							resourceKind: z.string(),
							resourceId: z.string(),
							connectionId: z.string().nullable(),
							displayName: z.string(),
							owner: z.string().nullable(),
							inScope: z.boolean(),
							description: z.string().nullable(),
							creationDate: z.string(),
							account: z.string(),
							region: z.string(),
							isEncrypted: z.boolean(),
							containsEphi: z.boolean().nullable(),
							containsUserData: z.boolean().nullable(),
							isVersioned: z.boolean().nullable(),
						}),
						z.looseObject({
							responseType: z.string(),
							resourceKind: z.string(),
							resourceId: z.string(),
							connectionId: z.string().nullable(),
							displayName: z.string(),
							owner: z.string().nullable(),
							inScope: z.boolean(),
							description: z.string().nullable(),
							creationDate: z.string(),
							accountName: z.string(),
							roles: z.array(z.string()),
							groups: z.array(z.string()),
							isDeactivated: z.boolean(),
							isMfaEnabled: z.boolean().nullable(),
						}),
						z.looseObject({
							responseType: z.string(),
							resourceKind: z.string(),
							resourceId: z.string(),
							connectionId: z.string().nullable(),
							displayName: z.string(),
							owner: z.string().nullable(),
							inScope: z.boolean(),
							description: z.string().nullable(),
							creationDate: z.string(),
							accountName: z.string(),
							roles: z.array(z.string()),
							groups: z.array(z.string()),
							isDeactivated: z.boolean(),
							isMfaEnabled: z.boolean().nullable(),
							awsUserAccountId: z.string(),
							awsAccountNumber: z.string(),
							accessKeys: z.array(
								z.looseObject({
									accessKeyId: z.unknown(),
									status: z.unknown(),
								}),
							),
						}),
						z.looseObject({
							responseType: z.string(),
							resourceKind: z.string(),
							resourceId: z.string(),
							connectionId: z.string().nullable(),
							displayName: z.string(),
							owner: z.string().nullable(),
							inScope: z.boolean(),
							description: z.string().nullable(),
							creationDate: z.string(),
							accountId: z.string().nullable(),
						}),
					]),
				),
				pageInfo: z.looseObject({
					endCursor: z.string().nullish(),
					hasNextPage: z.boolean(),
					hasPreviousPage: z.boolean(),
					startCursor: z.string().nullish(),
				}),
			}),
		}),
		z.strictObject({}),
	]),
	'integrations.updateResource': z.null(),
	'integrations.getResource': z.union([
		z.looseObject({
			responseType: z.string(),
			resourceKind: z.string(),
			resourceId: z.string(),
			connectionId: z.string().nullable(),
			displayName: z.string(),
			owner: z.string().nullable(),
			inScope: z.boolean(),
			description: z.string().nullable(),
			creationDate: z.string(),
			deletedDate: z.string().optional().nullable(),
		}),
		z.looseObject({
			responseType: z.string(),
			resourceKind: z.string(),
			resourceId: z.string(),
			connectionId: z.string().nullable(),
			displayName: z.string(),
			owner: z.string().nullable(),
			inScope: z.boolean(),
			description: z.string().nullable(),
			creationDate: z.string(),
			deletedDate: z.string().optional().nullable(),
			packageType: z.string(),
			repository: z.string(),
			repositoryClass: z.string(),
			path: z.string().nullable(),
			sizeBytes: numeric.nullable(),
			sha256: z.string().nullable(),
			sha1: z.string().nullable(),
			sha1Original: z.string().nullable(),
			md5: z.string().nullable(),
			md5Original: z.string().nullable(),
			fileCreationDate: z.string().nullable(),
			uploadDate: z.string().nullable(),
			lastModifiedDate: z.string().nullable(),
			createdBy: z.string().nullable(),
			modifiedBy: z.string().nullable(),
			downloadCount: numeric.nullable(),
			remoteDownloadCount: numeric.nullable(),
			lastDownloadDate: z.string().nullable(),
			lastDownloadedBy: z.string().nullable(),
		}),
		z.looseObject({
			responseType: z.string(),
			resourceKind: z.string(),
			resourceId: z.string(),
			connectionId: z.string().nullable(),
			displayName: z.string(),
			owner: z.string().nullable(),
			inScope: z.boolean(),
			description: z.string().nullable(),
			creationDate: z.string(),
			deletedDate: z.string().optional().nullable(),
			account: z.string(),
			region: z.string(),
		}),
		z.looseObject({
			responseType: z.string(),
			resourceKind: z.string(),
			resourceId: z.string(),
			connectionId: z.string().nullable(),
			displayName: z.string(),
			owner: z.string().nullable(),
			inScope: z.boolean(),
			description: z.string().nullable(),
			creationDate: z.string(),
			deletedDate: z.string().optional().nullable(),
			account: z.string(),
			region: z.string(),
			isAutoscanEnabled: z.boolean().nullable(),
			packageType: z.string().nullable(),
			repositoryClass: z.string().nullable(),
		}),
		z.looseObject({
			responseType: z.string(),
			resourceKind: z.string(),
			resourceId: z.string(),
			connectionId: z.string().nullable(),
			displayName: z.string(),
			owner: z.string().nullable(),
			inScope: z.boolean(),
			description: z.string().nullable(),
			creationDate: z.string(),
			deletedDate: z.string().optional().nullable(),
			account: z.string(),
			areBackupsEnabled: z.boolean().nullable(),
			isEncrypted: z.boolean(),
			containsEphi: z.boolean().nullable(),
			containsUserData: z.boolean().nullable(),
		}),
		z.looseObject({
			responseType: z.string(),
			resourceKind: z.string(),
			resourceId: z.string(),
			connectionId: z.string().nullable(),
			displayName: z.string(),
			owner: z.string().nullable(),
			inScope: z.boolean(),
			description: z.string().nullable(),
			creationDate: z.string(),
			deletedDate: z.string().optional().nullable(),
			operatingSystemName: z.string(),
			isEncrypted: z.boolean().nullable(),
			containsEphi: z.boolean().nullable(),
			containsUserData: z.boolean().nullable(),
		}),
		z.looseObject({
			responseType: z.string(),
			resourceKind: z.string(),
			resourceId: z.string(),
			connectionId: z.string().nullable(),
			displayName: z.string(),
			owner: z.string().nullable(),
			inScope: z.boolean(),
			description: z.string().nullable(),
			creationDate: z.string(),
			deletedDate: z.string().optional().nullable(),
			containsEphi: z.boolean().nullable(),
			containsUserData: z.boolean().nullable(),
		}),
		z.looseObject({
			responseType: z.string(),
			resourceKind: z.string(),
			resourceId: z.string(),
			connectionId: z.string().nullable(),
			displayName: z.string(),
			owner: z.string().nullable(),
			inScope: z.boolean(),
			description: z.string().nullable(),
			creationDate: z.string(),
			deletedDate: z.string().optional().nullable(),
			account: z.string(),
			region: z.string(),
			containsEphi: z.boolean().nullable(),
			containsUserData: z.boolean().nullable(),
		}),
		z.looseObject({
			responseType: z.string(),
			resourceKind: z.string(),
			resourceId: z.string(),
			connectionId: z.string().nullable(),
			displayName: z.string(),
			owner: z.string().nullable(),
			inScope: z.boolean(),
			description: z.string().nullable(),
			creationDate: z.string(),
			deletedDate: z.string().optional().nullable(),
			account: z.string(),
			region: z.string(),
			isEncrypted: z.boolean(),
			containsEphi: z.boolean().nullable(),
			containsUserData: z.boolean().nullable(),
			isVersioned: z.boolean().nullable(),
		}),
		z.looseObject({
			responseType: z.string(),
			resourceKind: z.string(),
			resourceId: z.string(),
			connectionId: z.string().nullable(),
			displayName: z.string(),
			owner: z.string().nullable(),
			inScope: z.boolean(),
			description: z.string().nullable(),
			creationDate: z.string(),
			deletedDate: z.string().optional().nullable(),
			accountName: z.string(),
			roles: z.array(z.string()),
			groups: z.array(z.string()),
			isDeactivated: z.boolean(),
			isMfaEnabled: z.boolean().nullable(),
		}),
		z.looseObject({
			responseType: z.string(),
			resourceKind: z.string(),
			resourceId: z.string(),
			connectionId: z.string().nullable(),
			displayName: z.string(),
			owner: z.string().nullable(),
			inScope: z.boolean(),
			description: z.string().nullable(),
			creationDate: z.string(),
			deletedDate: z.string().optional().nullable(),
			accountName: z.string(),
			roles: z.array(z.string()),
			groups: z.array(z.string()),
			isDeactivated: z.boolean(),
			isMfaEnabled: z.boolean().nullable(),
			awsUserAccountId: z.string(),
			awsAccountNumber: z.string(),
			accessKeys: z.array(
				z.looseObject({ accessKeyId: z.string(), status: z.string() }),
			),
		}),
		z.looseObject({
			responseType: z.string(),
			resourceKind: z.string(),
			resourceId: z.string(),
			connectionId: z.string().nullable(),
			displayName: z.string(),
			owner: z.string().nullable(),
			inScope: z.boolean(),
			description: z.string().nullable(),
			creationDate: z.string(),
			deletedDate: z.string().optional().nullable(),
			accountId: z.string().nullable(),
		}),
	]),
	'knowledgeBase.createAnswerLibraryEntry': z.looseObject({
		id: z.string(),
		question: z.string(),
		answer: z.string(),
		expirationStatus: z.string(),
		ownerAssignment: z
			.looseObject({
				type: z.string(),
				id: z.string(),
				displayName: z.string().nullable(),
			})
			.nullable(),
		expirationDate: z.string().nullable(),
		createdAt: z.string(),
		lastUpdated: z.string(),
		lastVerified: z.string().nullable(),
		tags: z.array(z.looseObject({ categoryId: z.string(), tagId: z.string() })),
	}),
	'knowledgeBase.updateAnswerLibraryEntry': z.looseObject({
		id: z.string(),
		question: z.string(),
		answer: z.string(),
		expirationStatus: z.string(),
		ownerAssignment: z
			.looseObject({
				type: z.string(),
				id: z.string(),
				displayName: z.string().nullable(),
			})
			.nullable(),
		expirationDate: z.string().nullable(),
		createdAt: z.string(),
		lastUpdated: z.string(),
		lastVerified: z.string().nullable(),
		tags: z.array(z.looseObject({ categoryId: z.string(), tagId: z.string() })),
	}),
	'knowledgeBase.deleteAnswerLibraryEntry': z.null(),
	'knowledgeBase.verifyAnswerLibraryEntry': z.looseObject({
		id: z.string(),
		question: z.string(),
		answer: z.string(),
		expirationStatus: z.string(),
		ownerAssignment: z
			.looseObject({
				type: z.string(),
				id: z.string(),
				displayName: z.string().nullable(),
			})
			.nullable(),
		expirationDate: z.string().nullable(),
		createdAt: z.string(),
		lastUpdated: z.string(),
		lastVerified: z.string().nullable(),
		tags: z.array(z.looseObject({ categoryId: z.string(), tagId: z.string() })),
	}),
	'knowledgeBase.listResources': z.union([
		z.looseObject({
			results: z.looseObject({
				data: z.array(
					z.union([
						z.looseObject({
							id: z.string(),
							type: z.string(),
							title: z.string(),
							description: z.string().nullable(),
							externalUrl: z.string().nullable(),
							fileUrl: z.string(),
							customerVisibility: z.string().nullable(),
							downloadPermission: z.string().nullable(),
							isUsedInQuestionnaires: z.boolean().nullable(),
							ownerAssignment: z
								.looseObject({
									type: z.unknown(),
									id: z.unknown(),
									displayName: z.unknown().nullable(),
								})
								.nullable(),
							expirationStatus: z.string(),
							expirationDate: z.string().nullable(),
							lastUpdated: z.string(),
							lastVerified: z.string().nullable(),
							tags: z.array(
								z.looseObject({ categoryId: z.unknown(), tagId: z.unknown() }),
							),
							categoryId: z.string().nullable(),
						}),
						z.looseObject({
							id: z.string(),
							type: z.string(),
							title: z.string(),
							description: z.string().nullable(),
							externalUrl: z.string().nullable(),
							url: z.string(),
							customerVisibility: z.string().nullable(),
							includeSubPages: z.boolean().nullable(),
							isUsedInQuestionnaires: z.boolean().nullable(),
							ownerAssignment: z
								.looseObject({
									type: z.unknown(),
									id: z.unknown(),
									displayName: z.unknown().nullable(),
								})
								.nullable(),
							expirationStatus: z.string(),
							expirationDate: z.string().nullable(),
							lastUpdated: z.string(),
							lastVerified: z.string().nullable(),
							tags: z.array(
								z.looseObject({ categoryId: z.unknown(), tagId: z.unknown() }),
							),
							categoryId: z.string().nullable(),
						}),
					]),
				),
				pageInfo: z.looseObject({
					endCursor: z.string().nullish(),
					hasNextPage: z.boolean(),
					hasPreviousPage: z.boolean(),
					startCursor: z.string().nullish(),
				}),
			}),
		}),
		z.strictObject({}),
	]),
	'knowledgeBase.createDocumentResource': z.looseObject({
		id: z.string(),
		type: z.string(),
		title: z.string(),
		description: z.string().nullable(),
		externalUrl: z.string().nullable(),
		fileUrl: z.string(),
		customerVisibility: z.string().nullable(),
		downloadPermission: z.string().nullable(),
		isUsedInQuestionnaires: z.boolean().nullable(),
		ownerAssignment: z
			.looseObject({
				type: z.string(),
				id: z.string(),
				displayName: z.string().nullable(),
			})
			.nullable(),
		expirationStatus: z.string(),
		expirationDate: z.string().nullable(),
		lastUpdated: z.string(),
		lastVerified: z.string().nullable(),
		tags: z.array(z.looseObject({ categoryId: z.string(), tagId: z.string() })),
		categoryId: z.string().nullable(),
	}),
	'knowledgeBase.updateDocumentResource': z.looseObject({
		id: z.string(),
		type: z.string(),
		title: z.string(),
		description: z.string().nullable(),
		externalUrl: z.string().nullable(),
		fileUrl: z.string(),
		customerVisibility: z.string().nullable(),
		downloadPermission: z.string().nullable(),
		isUsedInQuestionnaires: z.boolean().nullable(),
		ownerAssignment: z
			.looseObject({
				type: z.string(),
				id: z.string(),
				displayName: z.string().nullable(),
			})
			.nullable(),
		expirationStatus: z.string(),
		expirationDate: z.string().nullable(),
		lastUpdated: z.string(),
		lastVerified: z.string().nullable(),
		tags: z.array(z.looseObject({ categoryId: z.string(), tagId: z.string() })),
		categoryId: z.string().nullable(),
	}),
	'knowledgeBase.replaceDocumentResourceFile': z.looseObject({
		id: z.string(),
		type: z.string(),
		title: z.string(),
		description: z.string().nullable(),
		externalUrl: z.string().nullable(),
		fileUrl: z.string(),
		customerVisibility: z.string().nullable(),
		downloadPermission: z.string().nullable(),
		isUsedInQuestionnaires: z.boolean().nullable(),
		ownerAssignment: z
			.looseObject({
				type: z.string(),
				id: z.string(),
				displayName: z.string().nullable(),
			})
			.nullable(),
		expirationStatus: z.string(),
		expirationDate: z.string().nullable(),
		lastUpdated: z.string(),
		lastVerified: z.string().nullable(),
		tags: z.array(z.looseObject({ categoryId: z.string(), tagId: z.string() })),
		categoryId: z.string().nullable(),
	}),
	'knowledgeBase.createWebpageResource': z.looseObject({
		id: z.string(),
		type: z.string(),
		title: z.string(),
		description: z.string().nullable(),
		externalUrl: z.string().nullable(),
		url: z.string(),
		customerVisibility: z.string().nullable(),
		includeSubPages: z.boolean().nullable(),
		isUsedInQuestionnaires: z.boolean().nullable(),
		ownerAssignment: z
			.looseObject({
				type: z.string(),
				id: z.string(),
				displayName: z.string().nullable(),
			})
			.nullable(),
		expirationStatus: z.string(),
		expirationDate: z.string().nullable(),
		lastUpdated: z.string(),
		lastVerified: z.string().nullable(),
		tags: z.array(z.looseObject({ categoryId: z.string(), tagId: z.string() })),
		categoryId: z.string().nullable(),
	}),
	'knowledgeBase.updateWebpageResource': z.looseObject({
		id: z.string(),
		type: z.string(),
		title: z.string(),
		description: z.string().nullable(),
		externalUrl: z.string().nullable(),
		url: z.string(),
		customerVisibility: z.string().nullable(),
		includeSubPages: z.boolean().nullable(),
		isUsedInQuestionnaires: z.boolean().nullable(),
		ownerAssignment: z
			.looseObject({
				type: z.string(),
				id: z.string(),
				displayName: z.string().nullable(),
			})
			.nullable(),
		expirationStatus: z.string(),
		expirationDate: z.string().nullable(),
		lastUpdated: z.string(),
		lastVerified: z.string().nullable(),
		tags: z.array(z.looseObject({ categoryId: z.string(), tagId: z.string() })),
		categoryId: z.string().nullable(),
	}),
	'knowledgeBase.getResource': z.union([
		z.looseObject({
			id: z.string(),
			type: z.string(),
			title: z.string(),
			description: z.string().nullable(),
			externalUrl: z.string().nullable(),
			fileUrl: z.string(),
			customerVisibility: z.string().nullable(),
			downloadPermission: z.string().nullable(),
			isUsedInQuestionnaires: z.boolean().nullable(),
			ownerAssignment: z
				.looseObject({
					type: z.string(),
					id: z.string(),
					displayName: z.string().nullable(),
				})
				.nullable(),
			expirationStatus: z.string(),
			expirationDate: z.string().nullable(),
			lastUpdated: z.string(),
			lastVerified: z.string().nullable(),
			tags: z.array(
				z.looseObject({ categoryId: z.string(), tagId: z.string() }),
			),
			categoryId: z.string().nullable(),
		}),
		z.looseObject({
			id: z.string(),
			type: z.string(),
			title: z.string(),
			description: z.string().nullable(),
			externalUrl: z.string().nullable(),
			url: z.string(),
			customerVisibility: z.string().nullable(),
			includeSubPages: z.boolean().nullable(),
			isUsedInQuestionnaires: z.boolean().nullable(),
			ownerAssignment: z
				.looseObject({
					type: z.string(),
					id: z.string(),
					displayName: z.string().nullable(),
				})
				.nullable(),
			expirationStatus: z.string(),
			expirationDate: z.string().nullable(),
			lastUpdated: z.string(),
			lastVerified: z.string().nullable(),
			tags: z.array(
				z.looseObject({ categoryId: z.string(), tagId: z.string() }),
			),
			categoryId: z.string().nullable(),
		}),
	]),
	'knowledgeBase.deleteResource': z.null(),
	'knowledgeBase.verifyResource': z.union([
		z.looseObject({
			id: z.string(),
			type: z.string(),
			title: z.string(),
			description: z.string().nullable(),
			externalUrl: z.string().nullable(),
			fileUrl: z.string(),
			customerVisibility: z.string().nullable(),
			downloadPermission: z.string().nullable(),
			isUsedInQuestionnaires: z.boolean().nullable(),
			ownerAssignment: z
				.looseObject({
					type: z.string(),
					id: z.string(),
					displayName: z.string().nullable(),
				})
				.nullable(),
			expirationStatus: z.string(),
			expirationDate: z.string().nullable(),
			lastUpdated: z.string(),
			lastVerified: z.string().nullable(),
			tags: z.array(
				z.looseObject({ categoryId: z.string(), tagId: z.string() }),
			),
			categoryId: z.string().nullable(),
		}),
		z.looseObject({
			id: z.string(),
			type: z.string(),
			title: z.string(),
			description: z.string().nullable(),
			externalUrl: z.string().nullable(),
			url: z.string(),
			customerVisibility: z.string().nullable(),
			includeSubPages: z.boolean().nullable(),
			isUsedInQuestionnaires: z.boolean().nullable(),
			ownerAssignment: z
				.looseObject({
					type: z.string(),
					id: z.string(),
					displayName: z.string().nullable(),
				})
				.nullable(),
			expirationStatus: z.string(),
			expirationDate: z.string().nullable(),
			lastUpdated: z.string(),
			lastVerified: z.string().nullable(),
			tags: z.array(
				z.looseObject({ categoryId: z.string(), tagId: z.string() }),
			),
			categoryId: z.string().nullable(),
		}),
	]),
	'organization.updateCompanyProfile': z.looseObject({
		displayName: z.string().nullable(),
		legalName: z.string().nullable(),
		mailingAddress: z.string().nullable(),
		telephone: z.string().nullable(),
		websiteUrl: z.string().nullable(),
		urls: z.array(z.string()),
		USCompany: z.boolean().nullable(),
		emailDomain: z.string().nullable(),
		companySize: z.string().nullable(),
		operatingRegions: z.array(z.string()),
		workplaceTypes: z.array(z.string()),
		physicalDataCenters: z.boolean().nullable(),
		boardOfDirectors: z.boolean().nullable(),
		portableDevices: z.boolean().nullable(),
		externalSupport: z.boolean().nullable(),
		sensitiveDataTypes: z.array(z.string()),
	}),
	'people.importReportingManagers': z.looseObject({
		status: z.string(),
		totalRows: numeric,
		counts: z.looseObject({
			notProcessed: numeric,
			unknown: numeric,
			rejected: numeric,
			unchanged: numeric,
			cleared: numeric,
			updated: numeric,
		}),
		rejectedByReason: z.looseObject({
			EMPLOYEE_EMAIL_REQUIRED: numeric,
			MANAGER_EMAIL_REQUIRED: numeric,
			MALFORMED_ROW: numeric,
			EMPLOYEE_NOT_FOUND: numeric,
			MANAGER_NOT_FOUND: numeric,
			EMPLOYEE_AMBIGUOUS: numeric,
			MANAGER_AMBIGUOUS: numeric,
			CONFLICTING_MANAGERS_FOR_EMPLOYEE: numeric,
			DUPLICATE_ASSIGNMENT: numeric,
			SELF_MANAGER: numeric,
			UPDATE_FAILED: numeric,
		}),
		problemRows: z.array(
			z.union([
				z.looseObject({
					employeeEmail: z.string(),
					managerEmail: z.string(),
					status: z.string(),
				}),
				z.looseObject({
					employeeEmail: z.string(),
					managerEmail: z.string(),
					status: z.string(),
					reasonCode: z.string(),
				}),
			]),
		),
		hasTruncatedProblemRows: z.boolean(),
	}),
	'people.markAsNotPeople': z.looseObject({
		results: z.array(
			z.union([
				z.looseObject({ id: z.string(), status: z.string() }),
				z.looseObject({
					id: z.string(),
					status: z.string(),
					message: z.string(),
				}),
			]),
		),
	}),
	'people.markAsPeople': z.looseObject({
		results: z.array(
			z.union([
				z.looseObject({ id: z.string(), status: z.string() }),
				z.looseObject({
					id: z.string(),
					status: z.string(),
					message: z.string(),
				}),
			]),
		),
	}),
	'people.offboardPeople': z.looseObject({
		results: z.array(
			z.union([
				z.looseObject({ id: z.string(), status: z.string() }),
				z.looseObject({
					id: z.string(),
					status: z.string(),
					message: z.string(),
				}),
			]),
		),
	}),
	'people.updatePerson': z.looseObject({
		id: z.string(),
		userId: z.string().nullable(),
		emailAddress: z.string(),
		employment: z.looseObject({
			status: z.string(),
			startDate: z.string(),
			jobTitle: z.string().nullable(),
			endDate: z.string().nullable(),
		}),
		leaveInfo: z
			.looseObject({
				startDate: z.string(),
				endDate: z.string().nullable(),
				status: z.string(),
			})
			.nullable(),
		groupIds: z.array(z.string()),
		name: z.looseObject({
			first: z.string().nullable(),
			last: z.string().nullable(),
			display: z.string(),
		}),
		sources: z.looseObject({
			employment: z.looseObject({
				endDate: z.union([
					z.looseObject({ type: z.string() }),
					z.looseObject({ type: z.string() }),
					z.looseObject({
						integrationId: z.string(),
						resourceId: z.string().nullable(),
						type: z.string(),
					}),
				]),
				startDate: z.union([
					z.looseObject({ type: z.string() }),
					z.looseObject({ type: z.string() }),
					z.looseObject({
						integrationId: z.string(),
						resourceId: z.string().nullable(),
						type: z.string(),
					}),
				]),
			}),
			emailAddress: z.union([
				z.looseObject({ type: z.string() }),
				z.looseObject({ type: z.string() }),
				z.looseObject({
					integrationId: z.string(),
					resourceId: z.string().nullable(),
					type: z.string(),
				}),
			]),
		}),
		tasksSummary: z.looseObject({
			details: z.looseObject({
				completeTrainings: z.looseObject({
					taskType: z.string(),
					status: z.string(),
					dueDate: z.string().nullable(),
					completionDate: z.string().nullable(),
					disabled: z
						.looseObject({ date: z.string(), reason: z.string().nullable() })
						.nullable(),
					incompleteTrainings: z.array(z.looseObject({ name: z.string() })),
					completedTrainings: z.array(z.looseObject({ name: z.string() })),
				}),
				acceptPolicies: z.looseObject({
					taskType: z.string(),
					status: z.string(),
					dueDate: z.string().nullable(),
					completionDate: z.string().nullable(),
					disabled: z
						.looseObject({ date: z.string(), reason: z.string().nullable() })
						.nullable(),
					unacceptedPolicies: z.array(z.looseObject({ name: z.string() })),
					acceptedPolicies: z.array(z.looseObject({ name: z.string() })),
				}),
				completeCustomTasks: z.looseObject({
					taskType: z.string(),
					status: z.string(),
					dueDate: z.string().nullable(),
					completionDate: z.string().nullable(),
					disabled: z
						.looseObject({ date: z.string(), reason: z.string().nullable() })
						.nullable(),
					incompleteCustomTasks: z.array(z.looseObject({ name: z.string() })),
					completedCustomTasks: z.array(z.looseObject({ name: z.string() })),
				}),
				completeOffboardingCustomTasks: z.looseObject({
					taskType: z.string(),
					status: z.string(),
					dueDate: z.string().nullable(),
					completionDate: z.string().nullable(),
					disabled: z
						.looseObject({ date: z.string(), reason: z.string().nullable() })
						.nullable(),
					incompleteCustomOffboardingTasks: z.array(
						z.looseObject({ name: z.string() }),
					),
					completedCustomOffboardingTasks: z.array(
						z.looseObject({ name: z.string() }),
					),
				}),
				installDeviceMonitoring: z.looseObject({
					taskType: z.string(),
					status: z.string(),
					dueDate: z.string().nullable(),
					completionDate: z.string().nullable(),
					disabled: z
						.looseObject({ date: z.string(), reason: z.string().nullable() })
						.nullable(),
				}),
				completeBackgroundChecks: z.looseObject({
					taskType: z.string(),
					status: z.string(),
					dueDate: z.string().nullable(),
					completionDate: z.string().nullable(),
					disabled: z
						.looseObject({ date: z.string(), reason: z.string().nullable() })
						.nullable(),
				}),
			}),
			status: z.string(),
			dueDate: z.string().nullable(),
			completionDate: z.string().nullable(),
		}),
		programScopeIds: z.array(z.string()).optional().nullable(),
	}),
	'people.clearLeaveForPerson': z.looseObject({
		id: z.string(),
		userId: z.string().nullable(),
		emailAddress: z.string(),
		employment: z.looseObject({
			status: z.string(),
			startDate: z.string(),
			jobTitle: z.string().nullable(),
			endDate: z.string().nullable(),
		}),
		leaveInfo: z
			.looseObject({
				startDate: z.string(),
				endDate: z.string().nullable(),
				status: z.string(),
			})
			.nullable(),
		groupIds: z.array(z.string()),
		name: z.looseObject({
			first: z.string().nullable(),
			last: z.string().nullable(),
			display: z.string(),
		}),
		sources: z.looseObject({
			employment: z.looseObject({
				endDate: z.union([
					z.looseObject({ type: z.string() }),
					z.looseObject({ type: z.string() }),
					z.looseObject({
						integrationId: z.string(),
						resourceId: z.string().nullable(),
						type: z.string(),
					}),
				]),
				startDate: z.union([
					z.looseObject({ type: z.string() }),
					z.looseObject({ type: z.string() }),
					z.looseObject({
						integrationId: z.string(),
						resourceId: z.string().nullable(),
						type: z.string(),
					}),
				]),
			}),
			emailAddress: z.union([
				z.looseObject({ type: z.string() }),
				z.looseObject({ type: z.string() }),
				z.looseObject({
					integrationId: z.string(),
					resourceId: z.string().nullable(),
					type: z.string(),
				}),
			]),
		}),
		tasksSummary: z.looseObject({
			details: z.looseObject({
				completeTrainings: z.looseObject({
					taskType: z.string(),
					status: z.string(),
					dueDate: z.string().nullable(),
					completionDate: z.string().nullable(),
					disabled: z
						.looseObject({ date: z.string(), reason: z.string().nullable() })
						.nullable(),
					incompleteTrainings: z.array(z.looseObject({ name: z.string() })),
					completedTrainings: z.array(z.looseObject({ name: z.string() })),
				}),
				acceptPolicies: z.looseObject({
					taskType: z.string(),
					status: z.string(),
					dueDate: z.string().nullable(),
					completionDate: z.string().nullable(),
					disabled: z
						.looseObject({ date: z.string(), reason: z.string().nullable() })
						.nullable(),
					unacceptedPolicies: z.array(z.looseObject({ name: z.string() })),
					acceptedPolicies: z.array(z.looseObject({ name: z.string() })),
				}),
				completeCustomTasks: z.looseObject({
					taskType: z.string(),
					status: z.string(),
					dueDate: z.string().nullable(),
					completionDate: z.string().nullable(),
					disabled: z
						.looseObject({ date: z.string(), reason: z.string().nullable() })
						.nullable(),
					incompleteCustomTasks: z.array(z.looseObject({ name: z.string() })),
					completedCustomTasks: z.array(z.looseObject({ name: z.string() })),
				}),
				completeOffboardingCustomTasks: z.looseObject({
					taskType: z.string(),
					status: z.string(),
					dueDate: z.string().nullable(),
					completionDate: z.string().nullable(),
					disabled: z
						.looseObject({ date: z.string(), reason: z.string().nullable() })
						.nullable(),
					incompleteCustomOffboardingTasks: z.array(
						z.looseObject({ name: z.string() }),
					),
					completedCustomOffboardingTasks: z.array(
						z.looseObject({ name: z.string() }),
					),
				}),
				installDeviceMonitoring: z.looseObject({
					taskType: z.string(),
					status: z.string(),
					dueDate: z.string().nullable(),
					completionDate: z.string().nullable(),
					disabled: z
						.looseObject({ date: z.string(), reason: z.string().nullable() })
						.nullable(),
				}),
				completeBackgroundChecks: z.looseObject({
					taskType: z.string(),
					status: z.string(),
					dueDate: z.string().nullable(),
					completionDate: z.string().nullable(),
					disabled: z
						.looseObject({ date: z.string(), reason: z.string().nullable() })
						.nullable(),
				}),
			}),
			status: z.string(),
			dueDate: z.string().nullable(),
			completionDate: z.string().nullable(),
		}),
		programScopeIds: z.array(z.string()).optional().nullable(),
	}),
	'people.setLeaveForPerson': z.looseObject({
		id: z.string(),
		userId: z.string().nullable(),
		emailAddress: z.string(),
		employment: z.looseObject({
			status: z.string(),
			startDate: z.string(),
			jobTitle: z.string().nullable(),
			endDate: z.string().nullable(),
		}),
		leaveInfo: z
			.looseObject({
				startDate: z.string(),
				endDate: z.string().nullable(),
				status: z.string(),
			})
			.nullable(),
		groupIds: z.array(z.string()),
		name: z.looseObject({
			first: z.string().nullable(),
			last: z.string().nullable(),
			display: z.string(),
		}),
		sources: z.looseObject({
			employment: z.looseObject({
				endDate: z.union([
					z.looseObject({ type: z.string() }),
					z.looseObject({ type: z.string() }),
					z.looseObject({
						integrationId: z.string(),
						resourceId: z.string().nullable(),
						type: z.string(),
					}),
				]),
				startDate: z.union([
					z.looseObject({ type: z.string() }),
					z.looseObject({ type: z.string() }),
					z.looseObject({
						integrationId: z.string(),
						resourceId: z.string().nullable(),
						type: z.string(),
					}),
				]),
			}),
			emailAddress: z.union([
				z.looseObject({ type: z.string() }),
				z.looseObject({ type: z.string() }),
				z.looseObject({
					integrationId: z.string(),
					resourceId: z.string().nullable(),
					type: z.string(),
				}),
			]),
		}),
		tasksSummary: z.looseObject({
			details: z.looseObject({
				completeTrainings: z.looseObject({
					taskType: z.string(),
					status: z.string(),
					dueDate: z.string().nullable(),
					completionDate: z.string().nullable(),
					disabled: z
						.looseObject({ date: z.string(), reason: z.string().nullable() })
						.nullable(),
					incompleteTrainings: z.array(z.looseObject({ name: z.string() })),
					completedTrainings: z.array(z.looseObject({ name: z.string() })),
				}),
				acceptPolicies: z.looseObject({
					taskType: z.string(),
					status: z.string(),
					dueDate: z.string().nullable(),
					completionDate: z.string().nullable(),
					disabled: z
						.looseObject({ date: z.string(), reason: z.string().nullable() })
						.nullable(),
					unacceptedPolicies: z.array(z.looseObject({ name: z.string() })),
					acceptedPolicies: z.array(z.looseObject({ name: z.string() })),
				}),
				completeCustomTasks: z.looseObject({
					taskType: z.string(),
					status: z.string(),
					dueDate: z.string().nullable(),
					completionDate: z.string().nullable(),
					disabled: z
						.looseObject({ date: z.string(), reason: z.string().nullable() })
						.nullable(),
					incompleteCustomTasks: z.array(z.looseObject({ name: z.string() })),
					completedCustomTasks: z.array(z.looseObject({ name: z.string() })),
				}),
				completeOffboardingCustomTasks: z.looseObject({
					taskType: z.string(),
					status: z.string(),
					dueDate: z.string().nullable(),
					completionDate: z.string().nullable(),
					disabled: z
						.looseObject({ date: z.string(), reason: z.string().nullable() })
						.nullable(),
					incompleteCustomOffboardingTasks: z.array(
						z.looseObject({ name: z.string() }),
					),
					completedCustomOffboardingTasks: z.array(
						z.looseObject({ name: z.string() }),
					),
				}),
				installDeviceMonitoring: z.looseObject({
					taskType: z.string(),
					status: z.string(),
					dueDate: z.string().nullable(),
					completionDate: z.string().nullable(),
					disabled: z
						.looseObject({ date: z.string(), reason: z.string().nullable() })
						.nullable(),
				}),
				completeBackgroundChecks: z.looseObject({
					taskType: z.string(),
					status: z.string(),
					dueDate: z.string().nullable(),
					completionDate: z.string().nullable(),
					disabled: z
						.looseObject({ date: z.string(), reason: z.string().nullable() })
						.nullable(),
				}),
			}),
			status: z.string(),
			dueDate: z.string().nullable(),
			completionDate: z.string().nullable(),
		}),
		programScopeIds: z.array(z.string()).optional().nullable(),
	}),
	'personnelNotificationSettings.updateSettings': z.union([
		z.looseObject({
			enabled: z.boolean(),
			employeeDigestFrequency: z.union([z.string(), z.string()]),
			enabledChannels: z.array(z.string()),
			nextReminderAt: z.string(),
		}),
		z.looseObject({ enabled: z.boolean() }),
	]),
	'riskScenarios.create': z.looseObject({
		id: z.string(),
		riskId: z.string(),
		description: z.string(),
		detailedDescription: z.string().optional().nullable(),
		isSensitive: z.boolean().nullable(),
		likelihood: numeric.nullable(),
		impact: numeric.nullable(),
		residualLikelihood: numeric.nullable(),
		residualImpact: numeric.nullable(),
		categories: z.array(z.string()),
		ciaCategories: z.array(z.string()),
		treatment: z.string().nullable(),
		owner: z.string().nullable(),
		ownerAssignment: z
			.looseObject({
				type: z.string(),
				id: z.string(),
				displayName: z.string().nullable(),
			})
			.nullable(),
		note: z.string().nullable(),
		riskRegister: z.string().nullable(),
		customFields: z.array(
			z.looseObject({
				label: z.string(),
				value: z.union([z.string(), z.array(z.string())]),
			}),
		),
		isArchived: z.boolean(),
		reviewStatus: z.string(),
		requiredApprovers: z.array(z.string()),
		type: z.string(),
		identificationDate: z.string(),
		scoreBreakdown: z
			.array(
				z.looseObject({
					id: z.string(),
					kind: z.string(),
					name: z.string(),
					score: numeric.nullable(),
					status: z.string().nullable(),
					scoreLabel: z.string().nullable(),
					parentId: z.string().nullable(),
				}),
			)
			.nullable(),
	}),
	'riskScenarios.update': z.looseObject({
		id: z.string(),
		riskId: z.string(),
		description: z.string(),
		detailedDescription: z.string().optional().nullable(),
		isSensitive: z.boolean().nullable(),
		likelihood: numeric.nullable(),
		impact: numeric.nullable(),
		residualLikelihood: numeric.nullable(),
		residualImpact: numeric.nullable(),
		categories: z.array(z.string()),
		ciaCategories: z.array(z.string()),
		treatment: z.string().nullable(),
		owner: z.string().nullable(),
		ownerAssignment: z
			.looseObject({
				type: z.string(),
				id: z.string(),
				displayName: z.string().nullable(),
			})
			.nullable(),
		note: z.string().nullable(),
		riskRegister: z.string().nullable(),
		customFields: z.array(
			z.looseObject({
				label: z.string(),
				value: z.union([z.string(), z.array(z.string())]),
			}),
		),
		isArchived: z.boolean(),
		reviewStatus: z.string(),
		requiredApprovers: z.array(z.string()),
		type: z.string(),
		identificationDate: z.string(),
		scoreBreakdown: z
			.array(
				z.looseObject({
					id: z.string(),
					kind: z.string(),
					name: z.string(),
					score: numeric.nullable(),
					status: z.string().nullable(),
					scoreLabel: z.string().nullable(),
					parentId: z.string().nullable(),
				}),
			)
			.nullable(),
	}),
	'riskScenarios.archive': z.null(),
	'riskScenarios.cancelRiskScenarioApprovalRequest': z.looseObject({
		id: z.string(),
		riskId: z.string(),
		description: z.string(),
		detailedDescription: z.string().optional().nullable(),
		isSensitive: z.boolean().nullable(),
		likelihood: numeric.nullable(),
		impact: numeric.nullable(),
		residualLikelihood: numeric.nullable(),
		residualImpact: numeric.nullable(),
		categories: z.array(z.string()),
		ciaCategories: z.array(z.string()),
		treatment: z.string().nullable(),
		owner: z.string().nullable(),
		ownerAssignment: z
			.looseObject({
				type: z.string(),
				id: z.string(),
				displayName: z.string().nullable(),
			})
			.nullable(),
		note: z.string().nullable(),
		riskRegister: z.string().nullable(),
		customFields: z.array(
			z.looseObject({
				label: z.string(),
				value: z.union([z.string(), z.array(z.string())]),
			}),
		),
		isArchived: z.boolean(),
		reviewStatus: z.string(),
		requiredApprovers: z.array(z.string()),
		type: z.string(),
		identificationDate: z.string(),
		scoreBreakdown: z
			.array(
				z.looseObject({
					id: z.string(),
					kind: z.string(),
					name: z.string(),
					score: numeric.nullable(),
					status: z.string().nullable(),
					scoreLabel: z.string().nullable(),
					parentId: z.string().nullable(),
				}),
			)
			.nullable(),
	}),
	'riskScenarios.createControl': z.looseObject({
		controlId: z.string(),
		controlType: z.string(),
	}),
	'riskScenarios.updateControl': z.looseObject({
		controlId: z.string(),
		controlType: z.string(),
	}),
	'riskScenarios.deleteControl': z.null(),
	'riskScenarios.addAccountMappings': z.null(),
	'riskScenarios.removeAccountMappings': z.null(),
	'riskScenarios.addCustomAssetMappings': z.null(),
	'riskScenarios.removeCustomAssetMappings': z.null(),
	'riskScenarios.addEnterpriseRiskMappings': z.null(),
	'riskScenarios.removeEnterpriseRiskMappings': z.null(),
	'riskScenarios.addIntegrationMappings': z.null(),
	'riskScenarios.removeIntegrationMappings': z.null(),
	'riskScenarios.addIssueMappings': z.null(),
	'riskScenarios.removeIssueMappings': z.null(),
	'riskScenarios.listVendorFindingMappings': z.union([
		z.looseObject({
			results: z.looseObject({
				data: z.array(z.looseObject({ vendorFindingId: z.string() })),
				pageInfo: z.looseObject({
					endCursor: z.string().nullish(),
					hasNextPage: z.boolean(),
					hasPreviousPage: z.boolean(),
					startCursor: z.string().nullish(),
				}),
			}),
		}),
		z.strictObject({}),
	]),
	'riskScenarios.addVendorFindingMappings': z.null(),
	'riskScenarios.removeVendorFindingMappings': z.null(),
	'riskScenarios.submitRiskForApproval': z.looseObject({
		id: z.string(),
		riskId: z.string(),
		description: z.string(),
		detailedDescription: z.string().optional().nullable(),
		isSensitive: z.boolean().nullable(),
		likelihood: numeric.nullable(),
		impact: numeric.nullable(),
		residualLikelihood: numeric.nullable(),
		residualImpact: numeric.nullable(),
		categories: z.array(z.string()),
		ciaCategories: z.array(z.string()),
		treatment: z.string().nullable(),
		owner: z.string().nullable(),
		ownerAssignment: z
			.looseObject({
				type: z.string(),
				id: z.string(),
				displayName: z.string().nullable(),
			})
			.nullable(),
		note: z.string().nullable(),
		riskRegister: z.string().nullable(),
		customFields: z.array(
			z.looseObject({
				label: z.string(),
				value: z.union([z.string(), z.array(z.string())]),
			}),
		),
		isArchived: z.boolean(),
		reviewStatus: z.string(),
		requiredApprovers: z.array(z.string()),
		type: z.string(),
		identificationDate: z.string(),
		scoreBreakdown: z
			.array(
				z.looseObject({
					id: z.string(),
					kind: z.string(),
					name: z.string(),
					score: numeric.nullable(),
					status: z.string().nullable(),
					scoreLabel: z.string().nullable(),
					parentId: z.string().nullable(),
				}),
			)
			.nullable(),
	}),
	'riskTasks.update': z.looseObject({
		id: z.string(),
		title: z.string(),
		description: z.string().nullable(),
		status: z.string(),
		dueDate: z.string().nullable(),
		completionDate: z.string().nullable(),
		owner: z.string().nullable(),
		riskScenarioIds: z.array(z.string()),
		externalTicket: z
			.looseObject({ integrationId: z.string(), url: z.string() })
			.nullable(),
		note: z.string().nullable(),
		creationDate: z.string(),
		modificationDate: z.string(),
	}),
	'riskTasks.completeRiskTask': z.looseObject({
		id: z.string(),
		title: z.string(),
		description: z.string().nullable(),
		status: z.string(),
		dueDate: z.string().nullable(),
		completionDate: z.string().nullable(),
		owner: z.string().nullable(),
		riskScenarioIds: z.array(z.string()),
		externalTicket: z
			.looseObject({ integrationId: z.string(), url: z.string() })
			.nullable(),
		note: z.string().nullable(),
		creationDate: z.string(),
		modificationDate: z.string(),
	}),
	'riskTasks.reopenRiskTask': z.looseObject({
		id: z.string(),
		title: z.string(),
		description: z.string().nullable(),
		status: z.string(),
		dueDate: z.string().nullable(),
		completionDate: z.string().nullable(),
		owner: z.string().nullable(),
		riskScenarioIds: z.array(z.string()),
		externalTicket: z
			.looseObject({ integrationId: z.string(), url: z.string() })
			.nullable(),
		note: z.string().nullable(),
		creationDate: z.string(),
		modificationDate: z.string(),
	}),
	'taskRequirementSets.create': z.looseObject({
		id: z.string(),
		name: z.string(),
		description: z.string().nullable(),
		isReusable: z.boolean(),
		createdAt: z.string(),
		updatedAt: z.string(),
		taskRequirements: z.looseObject({
			onboarding: z.looseObject({
				policyAcceptance: z.union([
					z.looseObject({ required: z.boolean() }),
					z.looseObject({ required: z.boolean(), acceptAll: z.boolean() }),
					z.looseObject({
						required: z.boolean(),
						acceptAll: z.boolean(),
						policyTypes: z.array(z.string()),
					}),
				]),
				backgroundCheck: z.union([
					z.looseObject({ required: z.boolean() }),
					z.looseObject({
						required: z.boolean(),
						cutoffDate: z.string().nullable(),
					}),
				]),
				securityTraining: z.union([
					z.looseObject({ required: z.boolean() }),
					z.looseObject({
						required: z.boolean(),
						requiredCategories: z.array(z.string()),
						requirementIds: z.array(z.string()),
					}),
				]),
				deviceMonitoring: z.union([
					z.looseObject({ required: z.boolean() }),
					z.looseObject({ required: z.boolean(), installPrompt: z.string() }),
				]),
				custom: z.union([
					z.looseObject({ required: z.boolean() }),
					z.looseObject({
						required: z.boolean(),
						requirements: z.array(
							z.looseObject({
								id: z.unknown(),
								effectiveDate: z.unknown().nullable(),
							}),
						),
					}),
				]),
			}),
			offboarding: z.looseObject({
				accountDeactivation: z.union([
					z.looseObject({ required: z.boolean() }),
					z.looseObject({
						required: z.boolean(),
						accounts: z.union([
							z.looseObject({ deactivateAll: z.unknown() }),
							z.looseObject({
								deactivateAll: z.unknown(),
								accountIds: z.unknown(),
							}),
						]),
					}),
				]),
				custom: z.union([
					z.looseObject({ required: z.boolean() }),
					z.looseObject({
						required: z.boolean(),
						requirements: z.array(
							z.looseObject({
								id: z.unknown(),
								effectiveDate: z.unknown().nullable(),
							}),
						),
					}),
				]),
			}),
		}),
	}),
	'taskRequirementSets.createCustomRequirement': z.looseObject({
		id: z.string(),
		title: z.string(),
		requirementType: z.string(),
		ownerType: z.string(),
		textInputLabel: z.string().nullable(),
		fileInputLabel: z.string().nullable(),
		instructions: z.string().nullable(),
		createdAt: z.string(),
		updatedAt: z.string(),
	}),
	'taskRequirementSets.updateCustomRequirement': z.looseObject({
		id: z.string(),
		title: z.string(),
		requirementType: z.string(),
		ownerType: z.string(),
		textInputLabel: z.string().nullable(),
		fileInputLabel: z.string().nullable(),
		instructions: z.string().nullable(),
		createdAt: z.string(),
		updatedAt: z.string(),
	}),
	'taskRequirementSets.updateDetails': z.looseObject({
		id: z.string(),
		name: z.string(),
		description: z.string().nullable(),
		isReusable: z.boolean(),
		createdAt: z.string(),
		updatedAt: z.string(),
		taskRequirements: z.looseObject({
			onboarding: z.looseObject({
				policyAcceptance: z.union([
					z.looseObject({ required: z.boolean() }),
					z.looseObject({ required: z.boolean(), acceptAll: z.boolean() }),
					z.looseObject({
						required: z.boolean(),
						acceptAll: z.boolean(),
						policyTypes: z.array(z.string()),
					}),
				]),
				backgroundCheck: z.union([
					z.looseObject({ required: z.boolean() }),
					z.looseObject({
						required: z.boolean(),
						cutoffDate: z.string().nullable(),
					}),
				]),
				securityTraining: z.union([
					z.looseObject({ required: z.boolean() }),
					z.looseObject({
						required: z.boolean(),
						requiredCategories: z.array(z.string()),
						requirementIds: z.array(z.string()),
					}),
				]),
				deviceMonitoring: z.union([
					z.looseObject({ required: z.boolean() }),
					z.looseObject({ required: z.boolean(), installPrompt: z.string() }),
				]),
				custom: z.union([
					z.looseObject({ required: z.boolean() }),
					z.looseObject({
						required: z.boolean(),
						requirements: z.array(
							z.looseObject({
								id: z.unknown(),
								effectiveDate: z.unknown().nullable(),
							}),
						),
					}),
				]),
			}),
			offboarding: z.looseObject({
				accountDeactivation: z.union([
					z.looseObject({ required: z.boolean() }),
					z.looseObject({
						required: z.boolean(),
						accounts: z.union([
							z.looseObject({ deactivateAll: z.unknown() }),
							z.looseObject({
								deactivateAll: z.unknown(),
								accountIds: z.unknown(),
							}),
						]),
					}),
				]),
				custom: z.union([
					z.looseObject({ required: z.boolean() }),
					z.looseObject({
						required: z.boolean(),
						requirements: z.array(
							z.looseObject({
								id: z.unknown(),
								effectiveDate: z.unknown().nullable(),
							}),
						),
					}),
				]),
			}),
		}),
	}),
	'taskRequirementSets.updateRequirements': z.looseObject({
		id: z.string(),
		name: z.string(),
		description: z.string().nullable(),
		isReusable: z.boolean(),
		createdAt: z.string(),
		updatedAt: z.string(),
		taskRequirements: z.looseObject({
			onboarding: z.looseObject({
				policyAcceptance: z.union([
					z.looseObject({ required: z.boolean() }),
					z.looseObject({ required: z.boolean(), acceptAll: z.boolean() }),
					z.looseObject({
						required: z.boolean(),
						acceptAll: z.boolean(),
						policyTypes: z.array(z.string()),
					}),
				]),
				backgroundCheck: z.union([
					z.looseObject({ required: z.boolean() }),
					z.looseObject({
						required: z.boolean(),
						cutoffDate: z.string().nullable(),
					}),
				]),
				securityTraining: z.union([
					z.looseObject({ required: z.boolean() }),
					z.looseObject({
						required: z.boolean(),
						requiredCategories: z.array(z.string()),
						requirementIds: z.array(z.string()),
					}),
				]),
				deviceMonitoring: z.union([
					z.looseObject({ required: z.boolean() }),
					z.looseObject({ required: z.boolean(), installPrompt: z.string() }),
				]),
				custom: z.union([
					z.looseObject({ required: z.boolean() }),
					z.looseObject({
						required: z.boolean(),
						requirements: z.array(
							z.looseObject({
								id: z.unknown(),
								effectiveDate: z.unknown().nullable(),
							}),
						),
					}),
				]),
			}),
			offboarding: z.looseObject({
				accountDeactivation: z.union([
					z.looseObject({ required: z.boolean() }),
					z.looseObject({
						required: z.boolean(),
						accounts: z.union([
							z.looseObject({ deactivateAll: z.unknown() }),
							z.looseObject({
								deactivateAll: z.unknown(),
								accountIds: z.unknown(),
							}),
						]),
					}),
				]),
				custom: z.union([
					z.looseObject({ required: z.boolean() }),
					z.looseObject({
						required: z.boolean(),
						requirements: z.array(
							z.looseObject({
								id: z.unknown(),
								effectiveDate: z.unknown().nullable(),
							}),
						),
					}),
				]),
			}),
		}),
	}),
	'tests.deactivateTestEntity': z.null(),
	'tests.reactivateTestEntity': z.null(),
	'trustCenters.update': z.looseObject({
		id: z.string(),
		title: z.string().nullable(),
		companyDescription: z.string().nullable(),
		privacyPolicy: z.string().nullable(),
		awsMarketplaceListing: z.string().nullable(),
		customDomain: z.string().nullable(),
		isPublic: z.boolean(),
		bannerSetting: z.looseObject({
			endColor: z.string().nullable(),
			startColor: z.string().nullable(),
			setting: z.string().nullable(),
		}),
		customTheme: z.looseObject({
			secondary: z.string().nullable(),
			primary: z.string().nullable(),
		}),
		contactEmail: z.string().nullable(),
		customHeading: z.string().nullable(),
		controlVisibilityMode: z.string(),
		creationDate: z.string(),
		updatedDate: z.string(),
	}),
	'trustCenters.approveAccessRequest': z.null(),
	'trustCenters.denyAccessRequest': z.null(),
	'trustCenters.listChatbotConversations': z.union([
		z.looseObject({
			results: z.looseObject({
				data: z.array(
					z.looseObject({
						id: z.string(),
						firstMessage: z.string(),
						numMessages: numeric,
						userEmail: z.string().nullable(),
						isPublicConversation: z.boolean(),
						createdAt: z.string(),
					}),
				),
				pageInfo: z.looseObject({
					endCursor: z.string().nullish(),
					hasNextPage: z.boolean(),
					hasPreviousPage: z.boolean(),
					startCursor: z.string().nullish(),
				}),
			}),
		}),
		z.strictObject({}),
	]),
	'trustCenters.getChatbotConversationMessages': z.looseObject({
		results: z.array(
			z.looseObject({
				id: z.string(),
				role: z.string(),
				message: z.string(),
				createdAt: z.string(),
				references: z.array(z.string()),
			}),
		),
	}),
	'trustCenters.createComplianceFramework': z.looseObject({
		id: z.string(),
		name: z.string(),
		standard: z.string().nullable(),
		description: z.string().nullable(),
	}),
	'trustCenters.updateComplianceFramework': z.looseObject({
		id: z.string(),
		name: z.string(),
		standard: z.string().nullable(),
		description: z.string().nullable(),
	}),
	'trustCenters.deleteComplianceFramework': z.null(),
	'trustCenters.uploadComplianceFrameworkBadge': z.looseObject({
		isSuccessful: z.boolean(),
	}),
	'trustCenters.addControlCategory': z.looseObject({
		id: z.string(),
		name: z.string(),
		visibility: z.string(),
		statusVisibilityOverride: z.string().nullable(),
	}),
	'trustCenters.upsertControlCategoriesOrder': z.looseObject({
		results: z.array(
			z.looseObject({
				id: z.string(),
				name: z.string(),
				visibility: z.string(),
				statusVisibilityOverride: z.string().nullable(),
			}),
		),
	}),
	'trustCenters.updateControlCategory': z.looseObject({
		id: z.string(),
		name: z.string(),
		visibility: z.string(),
		statusVisibilityOverride: z.string().nullable(),
	}),
	'trustCenters.deleteControlCategory': z.null(),
	'trustCenters.updateControlsInCategory': z.looseObject({
		id: z.string(),
		name: z.string(),
		visibility: z.string(),
		statusVisibilityOverride: z.string().nullable(),
	}),
	'trustCenters.upsertControlsInCategoryOrder': z.looseObject({
		id: z.string(),
		name: z.string(),
		visibility: z.string(),
		statusVisibilityOverride: z.string().nullable(),
	}),
	'trustCenters.addControlTo': z.looseObject({
		id: z.string(),
		name: z.string(),
		description: z.string(),
		categories: z
			.array(
				z.looseObject({
					id: z.string(),
					name: z.string(),
					visibility: z.string(),
					statusVisibilityOverride: z.string().nullable(),
				}),
			)
			.nullable(),
	}),
	'trustCenters.bulkAddTagsToControls': z.looseObject({
		results: z.array(
			z.looseObject({
				id: z.string(),
				name: z.string(),
				description: z.string(),
				categories: z
					.array(
						z.looseObject({
							id: z.string(),
							name: z.string(),
							visibility: z.string(),
							statusVisibilityOverride: z.string().nullable(),
						}),
					)
					.nullable(),
			}),
		),
	}),
	'trustCenters.bulkRemoveTagsFromControls': z.looseObject({
		results: z.array(
			z.looseObject({
				id: z.string(),
				name: z.string(),
				description: z.string(),
				categories: z
					.array(
						z.looseObject({
							id: z.string(),
							name: z.string(),
							visibility: z.string(),
							statusVisibilityOverride: z.string().nullable(),
						}),
					)
					.nullable(),
			}),
		),
	}),
	'trustCenters.deleteControl': z.null(),
	'trustCenters.upsertDataCollected': z.looseObject({
		results: z.array(
			z.looseObject({ dataCollected: z.string(), status: z.string() }),
		),
	}),
	'trustCenters.addFaqCategory': z.looseObject({
		id: z.string(),
		name: z.string(),
	}),
	'trustCenters.updateFaqCategory': z.looseObject({
		id: z.string(),
		name: z.string(),
	}),
	'trustCenters.deleteFaqCategory': z.null(),
	'trustCenters.createFaq': z.looseObject({
		id: z.string(),
		question: z.string(),
		answer: z.string(),
		category: z.looseObject({ id: z.string(), name: z.string() }).nullable(),
	}),
	'trustCenters.updateFaq': z.looseObject({
		id: z.string(),
		question: z.string(),
		answer: z.string(),
		category: z.looseObject({ id: z.string(), name: z.string() }).nullable(),
	}),
	'trustCenters.deleteFaq': z.null(),
	'trustCenters.uploadFavicon': z.looseObject({ isSuccessful: z.boolean() }),
	'trustCenters.addResourceCategory': z.looseObject({
		id: z.string(),
		name: z.string(),
	}),
	'trustCenters.upsertResourceCategoriesOrder': z.looseObject({
		results: z.array(z.looseObject({ id: z.string(), name: z.string() })),
	}),
	'trustCenters.updateResourceCategory': z.looseObject({
		id: z.string(),
		name: z.string(),
	}),
	'trustCenters.deleteResourceCategory': z.null(),
	'trustCenters.listResources': z.union([
		z.looseObject({
			results: z.array(
				z.looseObject({
					id: z.string(),
					fileName: z.string().nullable(),
					title: z.string(),
					description: z.string().nullable(),
					mimeType: z.string(),
					creationDate: z.string(),
					updatedDate: z.string(),
					isPublic: z.boolean(),
				}),
			),
		}),
		z.strictObject({}),
	]),
	'trustCenters.createResource': z.looseObject({
		id: z.string(),
		fileName: z.string().nullable(),
		title: z.string(),
		description: z.string().nullable(),
		mimeType: z.string(),
		creationDate: z.string(),
		updatedDate: z.string(),
		isPublic: z.boolean(),
	}),
	'trustCenters.getResource': z.looseObject({
		id: z.string(),
		fileName: z.string().nullable(),
		title: z.string(),
		description: z.string().nullable(),
		mimeType: z.string(),
		creationDate: z.string(),
		updatedDate: z.string(),
		isPublic: z.boolean(),
	}),
	'trustCenters.updateResource': z.looseObject({
		id: z.string(),
		fileName: z.string().nullable(),
		title: z.string(),
		description: z.string().nullable(),
		mimeType: z.string(),
		creationDate: z.string(),
		updatedDate: z.string(),
		isPublic: z.boolean(),
	}),
	'trustCenters.deleteResource': z.null(),
	'trustCenters.getResourceMedia': download,
	'trustCenters.createSubprocessor': z
		.looseObject({
			id: z.string(),
			name: z.string(),
			description: z.string().nullable(),
			location: z.string().nullable(),
			purpose: z.string().nullable(),
			url: z.string().nullable(),
			categoryId: z.string().nullable(),
			categoryName: z.string().nullable(),
		})
		.nullable(),
	'trustCenters.updateSubprocessor': z.looseObject({
		id: z.string(),
		name: z.string(),
		description: z.string().nullable(),
		location: z.string().nullable(),
		purpose: z.string().nullable(),
		url: z.string().nullable(),
		categoryId: z.string().nullable(),
		categoryName: z.string().nullable(),
	}),
	'trustCenters.deleteSubprocessor': z.null(),
	'trustCenters.createSubscriberGroup': z.looseObject({
		id: z.string(),
		name: z.string(),
		subscriberIds: z.array(z.string()),
		creationDate: z.string(),
	}),
	'trustCenters.updateSubscriberGroup': z.looseObject({
		id: z.string(),
		name: z.string(),
		subscriberIds: z.array(z.string()),
		creationDate: z.string(),
	}),
	'trustCenters.deleteSubscriberGroup': z.null(),
	'trustCenters.createSubscriber': z.looseObject({
		id: z.string(),
		email: z.string(),
		isEmailVerified: z.boolean(),
		creationDate: z.string(),
		customerTrustAccountId: z.string().nullable(),
		groups: z.array(z.looseObject({ id: z.string(), name: z.string() })),
	}),
	'trustCenters.deleteSubscriber': z.null(),
	'trustCenters.upsertGroupsForSubscriber': z.looseObject({
		id: z.string(),
		email: z.string(),
		isEmailVerified: z.boolean(),
		creationDate: z.string(),
		customerTrustAccountId: z.string().nullable(),
		groups: z.array(z.looseObject({ id: z.string(), name: z.string() })),
	}),
	'trustCenters.createUpdate': z.looseObject({
		id: z.string(),
		title: z.string(),
		description: z.string(),
		category: z.string(),
		creationDate: z.string(),
		updatedDate: z.string(),
		visibilityType: z.string(),
		notifiedEmails: z.array(z.string()).optional().nullable(),
		tags: z.array(z.looseObject({ categoryId: z.string(), tagId: z.string() })),
	}),
	'trustCenters.updateUpdate': z.looseObject({
		id: z.string(),
		title: z.string(),
		description: z.string(),
		category: z.string(),
		creationDate: z.string(),
		updatedDate: z.string(),
		visibilityType: z.string(),
		notifiedEmails: z.array(z.string()).optional().nullable(),
		tags: z.array(z.looseObject({ categoryId: z.string(), tagId: z.string() })),
	}),
	'trustCenters.deleteUpdate': z.null(),
	'trustCenters.sendNotificationsToAllSubscribers': z.null(),
	'trustCenters.sendUpdateNotifications': z.looseObject({
		recipientCount: numeric,
	}),
	'trustCenters.upsertVideos': z.looseObject({
		results: z.array(
			z.looseObject({ id: z.string(), url: z.string(), title: z.string() }),
		),
	}),
	'trustCenters.addViewer': z.looseObject({
		id: z.string(),
		email: z.string(),
		name: z.string().nullable(),
		companyName: z.string().nullable(),
		resourceIds: z.array(z.string()).nullable(),
		accessLevel: z.string(),
		ndaInfo: z
			.looseObject({
				docuSign: z
					.looseObject({
						envelopeId: z.string(),
						accountId: z.string(),
						accountBaseUrl: z.string(),
					})
					.nullable(),
				oneClick: z
					.looseObject({
						ndaUploadedDocumentId: z.string().nullable(),
						name: z.string(),
						date: z.string(),
					})
					.nullable(),
				provider: z.string(),
				satisfiedDate: z.string().nullable(),
			})
			.nullable(),
		externalServiceAssociations: z
			.array(
				z.looseObject({
					objectType: z.string(),
					id: z.string(),
					service: z.string(),
				}),
			)
			.nullable(),
		creationDate: z.string(),
		updatedDate: z.string(),
		expirationDate: z.string().nullable(),
		addedByUser: z
			.looseObject({
				id: z.string(),
				organizationId: z.string(),
				email: z.string(),
				givenName: z.string().nullable(),
				familyName: z.string().nullable(),
			})
			.nullable(),
		customerTrustAccountId: z.string().nullable(),
	}),
	'trustCenters.removeViewer': z.null(),
	'trustCenters.updateViewer': z.looseObject({
		id: z.string(),
		email: z.string(),
		name: z.string().nullable(),
		companyName: z.string().nullable(),
		resourceIds: z.array(z.string()).nullable(),
		accessLevel: z.string(),
		ndaInfo: z
			.looseObject({
				docuSign: z
					.looseObject({
						envelopeId: z.string(),
						accountId: z.string(),
						accountBaseUrl: z.string(),
					})
					.nullable(),
				oneClick: z
					.looseObject({
						ndaUploadedDocumentId: z.string().nullable(),
						name: z.string(),
						date: z.string(),
					})
					.nullable(),
				provider: z.string(),
				satisfiedDate: z.string().nullable(),
			})
			.nullable(),
		externalServiceAssociations: z
			.array(
				z.looseObject({
					objectType: z.string(),
					id: z.string(),
					service: z.string(),
				}),
			)
			.nullable(),
		creationDate: z.string(),
		updatedDate: z.string(),
		expirationDate: z.string().nullable(),
		addedByUser: z
			.looseObject({
				id: z.string(),
				organizationId: z.string(),
				email: z.string(),
				givenName: z.string().nullable(),
				familyName: z.string().nullable(),
			})
			.nullable(),
		customerTrustAccountId: z.string().nullable(),
	}),
	'trustCenters.sendViewerInviteReminder': z.looseObject({
		isSuccessful: z.boolean(),
	}),
	'users.deactivateUsers': z.looseObject({
		results: z.array(
			z.union([
				z.looseObject({ id: z.string(), status: z.string() }),
				z.looseObject({
					id: z.string(),
					status: z.string(),
					message: z.string(),
				}),
			]),
		),
	}),
	'vendorAlertSettings.update': z.looseObject({
		items: z.array(
			z.looseObject({
				category: z.string(),
				isEnabled: z.boolean(),
				riskLevelSetting: z.string(),
				severitySetting: z.string(),
			}),
		),
	}),
	'vendorAlerts.update': z.looseObject({
		results: z.array(
			z.looseObject({
				id: z.string(),
				vendorId: z.string(),
				title: z.string(),
				description: z.string(),
				severity: z.string(),
				status: z.string(),
				category: z.string(),
				type: z.string(),
				source: z.string().nullable(),
				creationDate: z.string(),
				updatedDate: z.string(),
			}),
		),
	}),
	'vendorCategories.create': z.looseObject({
		id: z.string(),
		label: z.string(),
		description: z.string().nullable(),
		isSystem: z.boolean(),
	}),
	'vendorCategories.update': z.looseObject({
		id: z.string(),
		label: z.string(),
		description: z.string().nullable(),
		isSystem: z.boolean(),
	}),
	'vendorCategories.delete': z.null(),
	'vendorSecurityIncidentAlerts.update': z.looseObject({
		results: z.array(
			z.looseObject({
				id: z.string(),
				resolutionState: z.string(),
				createdAt: z.string(),
				updatedAt: z.string(),
				affectedVendorIds: z.array(z.string()),
				relatedVendorIds: z.array(z.string()),
				status: z.string(),
				title: z.string(),
				rootCause: z.string(),
				threatActor: z.looseObject({ name: z.string() }),
				evidence: z.array(
					z.looseObject({
						id: z.string(),
						type: z.string(),
						contentCategory: z.string(),
						url: z.string(),
					}),
				),
				impact: z.looseObject({
					severity: z.string(),
					context: z.string(),
					affectedParties: z.array(z.string()),
					dataLeakStatus: z.string(),
					consequences: z.array(
						z.union([
							z.looseObject({ type: z.unknown() }),
							z.looseObject({ type: z.unknown() }),
							z.looseObject({
								type: z.unknown(),
								dataCategories: z.unknown(),
								severity: z.unknown(),
							}),
						]),
					),
				}),
				timeline: z.array(
					z.looseObject({ type: z.string(), occurredAt: z.string() }),
				),
			}),
		),
	}),
	'vendors.create': z.looseObject({
		id: z.string(),
		name: z.string(),
		websiteUrl: z.string().nullable(),
		accountManagerName: z.string().nullable(),
		accountManagerEmail: z.string().nullable(),
		servicesProvided: z.string().nullable(),
		additionalNotes: z.string().nullable(),
		securityOwnerUserId: z.string().nullable(),
		businessOwnerUserId: z.string().nullable(),
		contractStartDate: z.string().nullable(),
		contractRenewalDate: z.string().nullable(),
		contractTerminationDate: z.string().nullable(),
		nextSecurityReviewDueDate: z.string().nullable(),
		lastSecurityReviewCompletionDate: z.string().nullable(),
		isVisibleToAuditors: z.boolean().nullable(),
		isRiskAutoScored: z.boolean().nullable(),
		riskAttributeIds: z.array(z.string()),
		categoryId: z.string().nullable(),
		category: z.looseObject({ displayName: z.string() }).nullable(),
		authDetails: z.looseObject({ method: z.string().nullable() }),
		status: z.string(),
		inherentRiskLevel: z.string(),
		residualRiskLevel: z.string(),
		vendorHeadquarters: z.string().nullable(),
		contractAmount: z
			.looseObject({ amount: numeric, currency: z.string() })
			.nullable(),
		customFields: z
			.array(
				z.looseObject({
					label: z.string(),
					value: z.union([z.string(), z.array(z.string())]),
				}),
			)
			.nullable(),
		latestDecision: z
			.looseObject({ status: z.string(), lastUpdatedAt: z.string() })
			.nullable(),
		linkedTaskTrackerTaskProcurementRequest: z
			.looseObject({ url: z.string(), service: z.string() })
			.nullable(),
		engagements: z
			.array(
				z.looseObject({
					id: z.string(),
					name: z.string(),
					status: z.string(),
					websiteUrl: z.string().nullable(),
				}),
			)
			.optional()
			.nullable(),
		parentVendor: z
			.looseObject({
				id: z.string(),
				name: z.string(),
				status: z.string(),
				websiteUrl: z.string().nullable(),
			})
			.optional()
			.nullable(),
	}),
	'vendors.setEngagement': z.looseObject({
		engagementVendorId: z.string(),
		parentVendorId: z.string(),
	}),
	'vendors.removeEngagement': z.null(),
	'vendors.delete': z.null(),
	'vendors.update': z.looseObject({
		id: z.string(),
		name: z.string(),
		websiteUrl: z.string().nullable(),
		accountManagerName: z.string().nullable(),
		accountManagerEmail: z.string().nullable(),
		servicesProvided: z.string().nullable(),
		additionalNotes: z.string().nullable(),
		securityOwnerUserId: z.string().nullable(),
		businessOwnerUserId: z.string().nullable(),
		contractStartDate: z.string().nullable(),
		contractRenewalDate: z.string().nullable(),
		contractTerminationDate: z.string().nullable(),
		nextSecurityReviewDueDate: z.string().nullable(),
		lastSecurityReviewCompletionDate: z.string().nullable(),
		isVisibleToAuditors: z.boolean().nullable(),
		isRiskAutoScored: z.boolean().nullable(),
		riskAttributeIds: z.array(z.string()),
		categoryId: z.string().nullable(),
		category: z.looseObject({ displayName: z.string() }).nullable(),
		authDetails: z.looseObject({ method: z.string().nullable() }),
		status: z.string(),
		inherentRiskLevel: z.string(),
		residualRiskLevel: z.string(),
		vendorHeadquarters: z.string().nullable(),
		contractAmount: z
			.looseObject({ amount: numeric, currency: z.string() })
			.nullable(),
		customFields: z
			.array(
				z.looseObject({
					label: z.string(),
					value: z.union([z.string(), z.array(z.string())]),
				}),
			)
			.nullable(),
		latestDecision: z
			.looseObject({ status: z.string(), lastUpdatedAt: z.string() })
			.nullable(),
		linkedTaskTrackerTaskProcurementRequest: z
			.looseObject({ url: z.string(), service: z.string() })
			.nullable(),
		engagements: z
			.array(
				z.looseObject({
					id: z.string(),
					name: z.string(),
					status: z.string(),
					websiteUrl: z.string().nullable(),
				}),
			)
			.optional()
			.nullable(),
		parentVendor: z
			.looseObject({
				id: z.string(),
				name: z.string(),
				status: z.string(),
				websiteUrl: z.string().nullable(),
			})
			.optional()
			.nullable(),
	}),
	'vendors.startAssessment': z.looseObject({
		id: z.string(),
		vendorId: z.string(),
		status: z.string(),
		audience: z.string(),
		completedByUserId: z.string().nullable(),
		startDate: z.string().nullable(),
		dueDate: z.string().nullable(),
		overrideDueDate: z.string().nullable(),
		completionDate: z.string().nullable(),
		createdDate: z.string(),
		decision: z
			.looseObject({
				comments: z.string().nullable(),
				lastUpdatedAt: z.string(),
				status: z.string(),
			})
			.nullable(),
		assessmentType: z.looseObject({
			id: z.string(),
			name: z.string(),
			description: z.string().nullable(),
		}),
		owner: z
			.looseObject({
				id: z.string(),
				type: z.string(),
				displayName: z.string().nullable(),
				email: z.string().nullable(),
			})
			.nullable(),
	}),
	'vendors.uploadDocumentForAssessment': z.looseObject({
		id: z.string(),
		fileName: z.string().nullable(),
		title: z.string(),
		description: z.string().nullable(),
		mimeType: z.string(),
		uploadedBy: z.looseObject({ type: z.string(), id: z.string() }).nullable(),
		creationDate: z.string(),
		updatedDate: z.string(),
		deletionDate: z.string().nullable(),
		type: z.string(),
		url: z.string(),
	}),
	'vendors.inviteToAssessment': z.looseObject({
		assessmentId: z.string(),
		emailAllowList: z.array(z.string()),
		domainAllowList: z.array(z.string()),
		recipientResults: z.array(
			z.looseObject({ email: z.string(), queueStatus: z.string() }),
		),
	}),
	'vendors.uploadDocumentToVendor': z.looseObject({
		id: z.string(),
		fileName: z.string().nullable(),
		title: z.string(),
		description: z.string().nullable(),
		mimeType: z.string(),
		uploadedBy: z.looseObject({ type: z.string(), id: z.string() }).nullable(),
		creationDate: z.string(),
		updatedDate: z.string(),
		deletionDate: z.string().nullable(),
		type: z.string(),
		url: z.string(),
	}),
	'vendors.listExternalFindings': z.union([
		z.looseObject({
			results: z.looseObject({
				data: z.array(
					z.looseObject({
						id: z.string(),
						vendorId: z.string(),
						title: z.string(),
						description: z.string(),
						severity: z.string(),
						severityReason: z.string().nullable(),
						status: z.string(),
						category: z.string(),
						type: z.string(),
						source: z.string().nullable(),
						firstSeenDate: z.string(),
						lastSeenDate: z.string(),
						appearances: numeric,
						remediationGuidance: z.string().nullable(),
						riskContext: z.string().nullable(),
						cveMetadata: z
							.looseObject({
								cvssScore: numeric.nullable(),
								epssScore: z.string().nullable(),
								publishedDate: z.string().nullable(),
								nvdUrl: z.string().nullable(),
							})
							.nullable(),
					}),
				),
				pageInfo: z.looseObject({
					endCursor: z.string().nullish(),
					hasNextPage: z.boolean(),
					hasPreviousPage: z.boolean(),
					startCursor: z.string().nullish(),
				}),
			}),
		}),
		z.strictObject({}),
	]),
	'vendors.getExternalFinding': z.looseObject({
		id: z.string(),
		vendorId: z.string(),
		title: z.string(),
		description: z.string(),
		severity: z.string(),
		severityReason: z.string().nullable(),
		status: z.string(),
		category: z.string(),
		type: z.string(),
		source: z.string().nullable(),
		firstSeenDate: z.string(),
		lastSeenDate: z.string(),
		appearances: numeric,
		remediationGuidance: z.string().nullable(),
		riskContext: z.string().nullable(),
		cveMetadata: z
			.looseObject({
				cvssScore: numeric.nullable(),
				epssScore: z.string().nullable(),
				publishedDate: z.string().nullable(),
				nvdUrl: z.string().nullable(),
			})
			.nullable(),
	}),
	'vendors.listFindings': z.union([
		z.looseObject({
			results: z.looseObject({
				data: z.array(
					z.looseObject({
						id: z.string(),
						vendorId: z.string(),
						securityReviewId: z.string().nullable(),
						documentId: z.string().nullable(),
						content: z.string(),
						riskStatus: z.string(),
						remediation: z
							.looseObject({
								state: z.string(),
								requirementNotes: z.string().nullable(),
							})
							.nullable(),
					}),
				),
				pageInfo: z.looseObject({
					endCursor: z.string().nullish(),
					hasNextPage: z.boolean(),
					hasPreviousPage: z.boolean(),
					startCursor: z.string().nullish(),
				}),
			}),
		}),
		z.strictObject({}),
	]),
	'vendors.createFinding': z.looseObject({
		id: z.string(),
		vendorId: z.string(),
		securityReviewId: z.string().nullable(),
		documentId: z.string().nullable(),
		content: z.string(),
		riskStatus: z.string(),
		remediation: z
			.looseObject({
				state: z.string(),
				requirementNotes: z.string().nullable(),
			})
			.nullable(),
	}),
	'vendors.updateFinding': z.looseObject({
		id: z.string(),
		vendorId: z.string(),
		securityReviewId: z.string().nullable(),
		documentId: z.string().nullable(),
		content: z.string(),
		riskStatus: z.string(),
		remediation: z
			.looseObject({
				state: z.string(),
				requirementNotes: z.string().nullable(),
			})
			.nullable(),
	}),
	'vendors.deleteFinding': z.null(),
	'vendors.uploadDocumentForSecurityReview': z.looseObject({
		id: z.string(),
		fileName: z.string().nullable(),
		title: z.string(),
		description: z.string().nullable(),
		mimeType: z.string(),
		uploadedBy: z.looseObject({ type: z.string(), id: z.string() }).nullable(),
		creationDate: z.string(),
		updatedDate: z.string(),
		deletionDate: z.string().nullable(),
		type: z.string(),
		url: z.string(),
	}),
	'vendors.deleteSecurityReviewDocument': z.null(),
	'vendors.setStatus': z.looseObject({
		id: z.string(),
		name: z.string(),
		websiteUrl: z.string().nullable(),
		accountManagerName: z.string().nullable(),
		accountManagerEmail: z.string().nullable(),
		servicesProvided: z.string().nullable(),
		additionalNotes: z.string().nullable(),
		securityOwnerUserId: z.string().nullable(),
		businessOwnerUserId: z.string().nullable(),
		contractStartDate: z.string().nullable(),
		contractRenewalDate: z.string().nullable(),
		contractTerminationDate: z.string().nullable(),
		nextSecurityReviewDueDate: z.string().nullable(),
		lastSecurityReviewCompletionDate: z.string().nullable(),
		isVisibleToAuditors: z.boolean().nullable(),
		isRiskAutoScored: z.boolean().nullable(),
		riskAttributeIds: z.array(z.string()),
		categoryId: z.string().nullable(),
		category: z.looseObject({ displayName: z.string() }).nullable(),
		authDetails: z.looseObject({ method: z.string().nullable() }),
		status: z.string(),
		inherentRiskLevel: z.string(),
		residualRiskLevel: z.string(),
		vendorHeadquarters: z.string().nullable(),
		contractAmount: z
			.looseObject({ amount: numeric, currency: z.string() })
			.nullable(),
		customFields: z
			.array(
				z.looseObject({
					label: z.string(),
					value: z.union([z.string(), z.array(z.string())]),
				}),
			)
			.nullable(),
		latestDecision: z
			.looseObject({ status: z.string(), lastUpdatedAt: z.string() })
			.nullable(),
		linkedTaskTrackerTaskProcurementRequest: z
			.looseObject({ url: z.string(), service: z.string() })
			.nullable(),
		engagements: z
			.array(
				z.looseObject({
					id: z.string(),
					name: z.string(),
					status: z.string(),
					websiteUrl: z.string().nullable(),
				}),
			)
			.optional()
			.nullable(),
		parentVendor: z
			.looseObject({
				id: z.string(),
				name: z.string(),
				status: z.string(),
				websiteUrl: z.string().nullable(),
			})
			.optional()
			.nullable(),
	}),
	'vulnerabilities.list': z.union([
		z.looseObject({
			results: z.looseObject({
				data: z.array(
					z.looseObject({
						id: z.string(),
						name: z.string(),
						description: z.string(),
						integrationId: z.string(),
						packageIdentifier: z.string().nullable(),
						vulnerabilityType: z.string(),
						targetId: z.string(),
						firstDetectedDate: z.string(),
						sourceDetectedDate: z.string().nullable(),
						lastDetectedDate: z.string().nullable(),
						severity: z.string(),
						cvssSeverityScore: numeric.nullable(),
						scannerScore: numeric.nullable(),
						isFixable: z.boolean(),
						remediateByDate: z.string().nullable(),
						relatedVulns: z.array(z.string()),
						relatedUrls: z.array(z.string()),
						externalURL: z.string(),
						deactivateMetadata: z
							.looseObject({
								isVulnDeactivatedIndefinitely: z.boolean(),
								deactivatedUntilDate: z.string().nullable(),
								deactivationReason: z.string(),
								deactivatedOnDate: z.string(),
								deactivatedBy: z.string(),
							})
							.nullable(),
						fixedVersion: z.string().nullable(),
						externalId: z.string().nullable(),
					}),
				),
				pageInfo: z.looseObject({
					endCursor: z.string().nullish(),
					hasNextPage: z.boolean(),
					hasPreviousPage: z.boolean(),
					startCursor: z.string().nullish(),
				}),
			}),
		}),
		z.strictObject({}),
	]),
	'vulnerabilities.deactivateVulnerabilities': z.looseObject({
		results: z.array(
			z.union([
				z.looseObject({ id: z.string(), status: z.string() }),
				z.looseObject({
					id: z.string(),
					status: z.string(),
					message: z.string(),
				}),
			]),
		),
	}),
	'vulnerabilities.reactivateVulnerabilities': z.looseObject({
		results: z.array(
			z.union([
				z.looseObject({ id: z.string(), status: z.string() }),
				z.looseObject({
					id: z.string(),
					status: z.string(),
					message: z.string(),
				}),
			]),
		),
	}),
	'vulnerabilities.get': z.looseObject({
		id: z.string(),
		name: z.string(),
		description: z.string(),
		integrationId: z.string(),
		packageIdentifier: z.string().nullable(),
		vulnerabilityType: z.string(),
		targetId: z.string(),
		firstDetectedDate: z.string(),
		sourceDetectedDate: z.string().nullable(),
		lastDetectedDate: z.string().nullable(),
		severity: z.string(),
		cvssSeverityScore: numeric.nullable(),
		scannerScore: numeric.nullable(),
		isFixable: z.boolean(),
		remediateByDate: z.string().nullable(),
		relatedVulns: z.array(z.string()),
		relatedUrls: z.array(z.string()),
		externalURL: z.string(),
		scanSource: z.string().optional().nullable(),
		deactivateMetadata: z
			.looseObject({
				isVulnDeactivatedIndefinitely: z.boolean(),
				deactivatedUntilDate: z.string().nullable(),
				deactivationReason: z.string(),
				deactivatedOnDate: z.string(),
				deactivatedBy: z.string(),
			})
			.nullable(),
		fixedVersion: z.string().nullable(),
		externalId: z.string().nullable(),
	}),
	'vulnerabilityRemediations.list': z.union([
		z.looseObject({
			results: z.looseObject({
				data: z.array(
					z.looseObject({
						id: z.string(),
						vulnerabilityId: z.string(),
						vulnerableAssetId: z.string(),
						severity: z.string(),
						detectedDate: z.string().nullable(),
						slaDeadlineDate: z.string().nullable(),
						remediationDate: z.string().nullable(),
					}),
				),
				pageInfo: z.looseObject({
					endCursor: z.string().nullish(),
					hasNextPage: z.boolean(),
					hasPreviousPage: z.boolean(),
					startCursor: z.string().nullish(),
				}),
			}),
		}),
		z.strictObject({}),
	]),
	'vulnerabilityRemediations.acknowledgeSlaMissVulnerabilityRemediations':
		z.looseObject({
			results: z.array(
				z.union([
					z.looseObject({ id: z.string(), status: z.string() }),
					z.looseObject({
						id: z.string(),
						status: z.string(),
						message: z.string(),
					}),
				]),
			),
		}),
	'vulnerableAssets.list': z.union([
		z.looseObject({
			results: z.looseObject({
				data: z.array(
					z.looseObject({
						id: z.string(),
						name: z.string(),
						assetType: z.string(),
						hasBeenScanned: z.boolean(),
						imageScanTag: z.string().nullable(),
						scanners: z.array(
							z.looseObject({
								resourceId: z.string(),
								integrationId: z.string(),
								imageDigest: z.string().nullable(),
								imagePushedAtDate: z.string().nullable(),
								imageTags: z.array(z.unknown()).nullable(),
								assetTags: z.array(z.unknown()).nullable(),
								parentAccountOrOrganization: z.string().nullable(),
								biosUuid: z.string().nullable(),
								ipv4s: z.array(z.unknown()).nullable(),
								ipv6s: z.array(z.unknown()).nullable(),
								macAddresses: z.array(z.unknown()).nullable(),
								hostnames: z.array(z.unknown()).nullable(),
								fqdns: z.array(z.unknown()).nullable(),
								operatingSystems: z.array(z.unknown()).nullable(),
								targetId: z.string().nullable(),
							}),
						),
					}),
				),
				pageInfo: z.looseObject({
					endCursor: z.string().nullish(),
					hasNextPage: z.boolean(),
					hasPreviousPage: z.boolean(),
					startCursor: z.string().nullish(),
				}),
			}),
		}),
		z.strictObject({}),
	]),
	'vulnerableAssets.get': z.looseObject({
		id: z.string(),
		name: z.string(),
		assetType: z.string(),
		hasBeenScanned: z.boolean(),
		imageScanTag: z.string().nullable(),
		scanners: z.array(
			z.looseObject({
				resourceId: z.string(),
				integrationId: z.string(),
				imageDigest: z.string().nullable(),
				imagePushedAtDate: z.string().nullable(),
				imageTags: z.array(z.string()).nullable(),
				assetTags: z
					.array(z.looseObject({ key: z.string(), value: z.string() }))
					.nullable(),
				parentAccountOrOrganization: z.string().nullable(),
				biosUuid: z.string().nullable(),
				ipv4s: z.array(z.string()).nullable(),
				ipv6s: z.array(z.string()).nullable(),
				macAddresses: z.array(z.string()).nullable(),
				hostnames: z.array(z.string()).nullable(),
				fqdns: z.array(z.string()).nullable(),
				operatingSystems: z.array(z.string()).nullable(),
				targetId: z.string().nullable(),
			}),
		),
	}),
	'vendors.setAuditorVisibility': z.looseObject({
		id: z.string(),
		name: z.string(),
		websiteUrl: z.string().nullable(),
		accountManagerName: z.string().nullable(),
		accountManagerEmail: z.string().nullable(),
		servicesProvided: z.string().nullable(),
		additionalNotes: z.string().nullable(),
		securityOwnerUserId: z.string().nullable(),
		businessOwnerUserId: z.string().nullable(),
		contractStartDate: z.string().nullable(),
		contractRenewalDate: z.string().nullable(),
		contractTerminationDate: z.string().nullable(),
		nextSecurityReviewDueDate: z.string().nullable(),
		lastSecurityReviewCompletionDate: z.string().nullable(),
		isVisibleToAuditors: z.boolean().nullable(),
		isRiskAutoScored: z.boolean().nullable(),
		riskAttributeIds: z.array(z.string()),
		categoryId: z.string().nullable(),
		category: z.looseObject({ displayName: z.string() }).nullable(),
		authDetails: z.looseObject({ method: z.string().nullable() }),
		status: z.string(),
		inherentRiskLevel: z.string(),
		residualRiskLevel: z.string(),
		vendorHeadquarters: z.string().nullable(),
		contractAmount: z
			.looseObject({ amount: numeric, currency: z.string() })
			.nullable(),
		customFields: z
			.array(
				z.looseObject({
					label: z.string(),
					value: z.union([z.string(), z.array(z.string())]),
				}),
			)
			.nullable(),
		latestDecision: z
			.looseObject({ status: z.string(), lastUpdatedAt: z.string() })
			.nullable(),
		linkedTaskTrackerTaskProcurementRequest: z
			.looseObject({ url: z.string(), service: z.string() })
			.nullable(),
		engagements: z
			.array(
				z.looseObject({
					id: z.string(),
					name: z.string(),
					status: z.string(),
					websiteUrl: z.string().nullable(),
				}),
			)
			.optional()
			.nullable(),
		parentVendor: z
			.looseObject({
				id: z.string(),
				name: z.string(),
				status: z.string(),
				websiteUrl: z.string().nullable(),
			})
			.optional()
			.nullable(),
	}),
};
