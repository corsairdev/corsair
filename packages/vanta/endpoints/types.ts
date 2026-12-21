// Contracts from https://developer.vanta.com/reference/manage-vanta/overview
import { z } from 'zod';

const pathId = z
	.string()
	.trim()
	.min(1)
	.max(512)
	.refine((s) => s !== '.' && s !== '..' && !/[\\/?#%\u0000-\u001f]/.test(s));
const numeric = z.union([
	z.number(),
	z.string().regex(/^-?\d+(?:\.\d+)?(?:e[+-]?\d+)?$/i),
]);

export const vantaEndpointInputSchemas = {
	'businessUnits.list': z.strictObject({
		pageSize: z.number().int().min(1).max(100).optional(),
		pageCursor: z.string().min(1).optional(),
	}),
	'businessUnits.get': z.strictObject({ businessUnitId: pathId }),
	'contracts.list': z.strictObject({
		pageSize: z.number().int().min(1).max(100).optional(),
		pageCursor: z.string().min(1).optional(),
	}),
	'contracts.get': z.strictObject({ contractId: pathId }),
	'controls.list': z.strictObject({
		pageSize: z.number().int().min(1).max(100).optional(),
		pageCursor: z.string().min(1).optional(),
		frameworkMatchesAny: z.array(z.string().min(1)).optional(),
	}),
	'controls.listDeactivatedControls': z.strictObject({
		pageSize: z.number().int().min(1).max(100).optional(),
		pageCursor: z.string().min(1).optional(),
	}),
	'controls.get': z.strictObject({ controlId: pathId }),
	'controls.listDocumentsForControl': z.strictObject({
		controlId: pathId,
		pageSize: z.number().int().min(1).max(100).optional(),
		pageCursor: z.string().min(1).optional(),
	}),
	'controls.listTestsForControl': z.strictObject({
		controlId: pathId,
		pageSize: z.number().int().min(1).max(100).optional(),
		pageCursor: z.string().min(1).optional(),
	}),
	'customAssets.list': z.strictObject({
		pageSize: z.number().int().min(1).max(100).optional(),
		pageCursor: z.string().min(1).optional(),
	}),
	'customerTrust.listCustomerTrustAccounts': z.strictObject({
		pageSize: z.number().int().min(1).max(100).optional(),
		pageCursor: z.string().min(1).optional(),
		searchString: z.string().min(1).optional(),
		isAutoApprovalEnabled: z.boolean().optional(),
		customFieldsFilter: z.string().min(1).optional(),
	}),
	'customerTrust.getCustomerTrustAccount': z.strictObject({
		accountId: pathId,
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
	'customerTrust.getQuestionnaire': z.strictObject({ questionnaireId: pathId }),
	'customerTrust.listQuestionnaireResponses': z.strictObject({
		questionnaireId: pathId,
		pageSize: z.number().int().min(1).max(100).optional(),
		pageCursor: z.string().min(1).optional(),
		q: z.string().min(1).optional(),
	}),
	'customerTrust.getQuestionnaireResponse': z.strictObject({
		questionnaireId: pathId,
		responseId: pathId,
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
	'customerTrust.getTagsForCategory': z.strictObject({ tagCategoryId: pathId }),
	'discoveredVendors.list': z.strictObject({
		scope: z.enum(['NEEDS_REVIEW', 'IGNORED', 'REJECTED']).optional(),
		pageSize: z.number().int().min(1).max(100).optional(),
		pageCursor: z.string().min(1).optional(),
	}),
	'discoveredVendors.listDiscoveredVendorAccounts': z.strictObject({
		discoveredVendorId: pathId,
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
	'documents.get': z.strictObject({ documentId: pathId }),
	'documents.listControlsForDocument': z.strictObject({
		documentId: pathId,
		pageSize: z.number().int().min(1).max(100).optional(),
		pageCursor: z.string().min(1).optional(),
	}),
	'documents.getDocumentDraftEvaluation': z.strictObject({
		documentId: pathId,
	}),
	'documents.listLinksForDocument': z.strictObject({
		documentId: pathId,
		pageSize: z.number().int().min(1).max(100).optional(),
		pageCursor: z.string().min(1).optional(),
	}),
	'documents.listFilesForDocument': z.strictObject({
		documentId: pathId,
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
	'fourthParties.listFourthPartyVendors': z.strictObject({
		fourthPartyId: pathId,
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
		frameworkId: pathId,
		includeStatus: z.boolean().optional(),
		includeRequirements: z.boolean().optional(),
		requirementsScope: z.enum(['MY_PROGRAM', 'CATALOG']).optional(),
		variants: z.array(z.string().min(1)).optional(),
	}),
	'frameworks.listControlsForFramework': z.strictObject({
		frameworkId: pathId,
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
	'groups.get': z.strictObject({ groupId: pathId }),
	'groups.getGroupMembers': z.strictObject({ groupId: pathId }),
	'groups.getGroupTaskRequirementSet': z.strictObject({ groupId: pathId }),
	'integrations.list': z.strictObject({
		pageSize: z.number().int().min(1).max(100).optional(),
		pageCursor: z.string().min(1).optional(),
	}),
	'integrations.get': z.strictObject({ integrationId: pathId }),
	'integrations.listResourceKindSummaries': z.strictObject({
		integrationId: pathId,
	}),
	'integrations.getResourceKindDetails': z.strictObject({
		integrationId: pathId,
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
	'issues.get': z.strictObject({ issueId: pathId }),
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
	'knowledgeBase.getAnswerLibraryEntry': z.strictObject({ id: pathId }),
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
	'monitoredComputers.get': z.strictObject({ computerId: pathId }),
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
	'people.get': z.strictObject({ personId: pathId }),
	'personnelNotificationSettings.getSettings': z.strictObject({}),
	'policies.list': z.strictObject({
		pageSize: z.number().int().min(1).max(100).optional(),
		pageCursor: z.string().min(1).optional(),
	}),
	'policies.get': z.strictObject({ policyId: pathId }),
	'programScopes.list': z.strictObject({
		pageSize: z.number().int().min(1).max(100).optional(),
		pageCursor: z.string().min(1).optional(),
		businessUnitIdMatchesAny: z.array(z.string().min(1)).optional(),
		frameworkIdMatchesAny: z.array(z.string().min(1)).optional(),
	}),
	'programScopes.get': z.strictObject({ programScopeId: pathId }),
	'riskRegisters.list': z.strictObject({
		pageSize: z.number().int().min(1).max(100).optional(),
		pageCursor: z.string().min(1).optional(),
	}),
	'riskRegisters.get': z.strictObject({ riskRegisterId: pathId }),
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
	'riskScenarios.get': z.strictObject({ riskScenarioId: pathId }),
	'riskScenarios.listRiskScenarioControls': z.strictObject({
		riskScenarioId: pathId,
		pageSize: z.number().int().min(1).max(100).optional(),
		pageCursor: z.string().min(1).optional(),
	}),
	'riskScenarios.listAccountMappings': z.strictObject({
		riskScenarioId: pathId,
		pageSize: z.number().int().min(1).max(100).optional(),
		pageCursor: z.string().min(1).optional(),
	}),
	'riskScenarios.listCustomAssetMappings': z.strictObject({
		riskScenarioId: pathId,
		pageSize: z.number().int().min(1).max(100).optional(),
		pageCursor: z.string().min(1).optional(),
	}),
	'riskScenarios.listEnterpriseRiskMappings': z.strictObject({
		riskScenarioId: pathId,
	}),
	'riskScenarios.listIntegrationMappings': z.strictObject({
		riskScenarioId: pathId,
		pageSize: z.number().int().min(1).max(100).optional(),
		pageCursor: z.string().min(1).optional(),
	}),
	'riskScenarios.listIssueMappings': z.strictObject({
		riskScenarioId: pathId,
		pageSize: z.number().int().min(1).max(100).optional(),
		pageCursor: z.string().min(1).optional(),
	}),
	'riskSettings.getRiskSettings': z.strictObject({}),
	'riskTasks.list': z.strictObject({
		pageSize: z.number().int().min(1).max(100).optional(),
		pageCursor: z.string().min(1).optional(),
		riskScenarioIdMatchesAny: z.array(z.string().min(1)).optional(),
	}),
	'riskTasks.get': z.strictObject({ riskTaskId: pathId }),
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
	'taskRequirementSets.get': z.strictObject({ requirementSetId: pathId }),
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
	'tests.get': z.strictObject({ testId: pathId }),
	'tests.getTestEntities': z.strictObject({
		testId: pathId,
		entityStatus: z.enum(['FAILING', 'DEACTIVATED']).optional(),
		pageSize: z.number().int().min(1).max(100).optional(),
		pageCursor: z.string().min(1).optional(),
	}),
	'trustCenters.get': z.strictObject({ slugId: pathId }),
	'trustCenters.listTrustCenterAccessRequests': z.strictObject({
		slugId: pathId,
		pageSize: z.number().int().min(1).max(100).optional(),
		pageCursor: z.string().min(1).optional(),
	}),
	'trustCenters.getTrustCenterAccessRequest': z.strictObject({
		slugId: pathId,
		accessRequestId: pathId,
	}),
	'trustCenters.listTrustCenterActivityEvents': z.strictObject({
		slugId: pathId,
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
	'trustCenters.listComplianceFrameworks': z.strictObject({ slugId: pathId }),
	'trustCenters.getTrustCenterControlCategories': z.strictObject({
		slugId: pathId,
	}),
	'trustCenters.getTrustCenterControlCategory': z.strictObject({
		slugId: pathId,
		categoryId: pathId,
	}),
	'trustCenters.listTrustCenterControls': z.strictObject({
		slugId: pathId,
		pageSize: z.number().int().min(1).max(100).optional(),
		pageCursor: z.string().min(1).optional(),
	}),
	'trustCenters.getTrustCenterControl': z.strictObject({
		slugId: pathId,
		controlId: pathId,
	}),
	'trustCenters.listTrustCenterDataCollected': z.strictObject({
		slugId: pathId,
	}),
	'trustCenters.listTrustCenterFaqCategories': z.strictObject({
		slugId: pathId,
	}),
	'trustCenters.listTrustCenterFaqs': z.strictObject({ slugId: pathId }),
	'trustCenters.getTrustCenterFaq': z.strictObject({
		slugId: pathId,
		faqId: pathId,
	}),
	'trustCenters.listTrustCenterHistoricalAccessRequests': z.strictObject({
		slugId: pathId,
		pageSize: z.number().int().min(1).max(100).optional(),
		pageCursor: z.string().min(1).optional(),
	}),
	'trustCenters.listTrustCenterResourceCategories': z.strictObject({
		slugId: pathId,
	}),
	'trustCenters.listTrustCenterSubprocessors': z.strictObject({
		slugId: pathId,
	}),
	'trustCenters.getTrustCenterSubprocessor': z.strictObject({
		slugId: pathId,
		subprocessorId: pathId,
	}),
	'trustCenters.listTrustCenterSubscriberGroups': z.strictObject({
		slugId: pathId,
		pageSize: z.number().int().min(1).max(100).optional(),
		pageCursor: z.string().min(1).optional(),
	}),
	'trustCenters.getTrustCenterSubscriberGroup': z.strictObject({
		slugId: pathId,
		subscriberGroupId: pathId,
	}),
	'trustCenters.listTrustCenterSubscribers': z.strictObject({
		slugId: pathId,
		pageSize: z.number().int().min(1).max(100).optional(),
		pageCursor: z.string().min(1).optional(),
		customerTrustAccountId: z.string().min(1).optional(),
	}),
	'trustCenters.getTrustCenterSubscriber': z.strictObject({
		slugId: pathId,
		subscriberId: pathId,
	}),
	'trustCenters.listTrustCenterUpdates': z.strictObject({
		slugId: pathId,
		pageSize: z.number().int().min(1).max(100).optional(),
		pageCursor: z.string().min(1).optional(),
		matchesTags: z.string().min(1).optional(),
	}),
	'trustCenters.getTrustCenterUpdate': z.strictObject({
		slugId: pathId,
		updateId: pathId,
	}),
	'trustCenters.listTrustCenterVideos': z.strictObject({ slugId: pathId }),
	'trustCenters.listTrustCenterViewers': z.strictObject({
		slugId: pathId,
		pageSize: z.number().int().min(1).max(100).optional(),
		pageCursor: z.string().min(1).optional(),
		includeRemoved: z.boolean().optional(),
	}),
	'trustCenters.getTrustCenterViewer': z.strictObject({
		slugId: pathId,
		viewerId: pathId,
	}),
	'users.list': z.strictObject({
		pageSize: z.number().int().min(1).max(100).optional(),
		pageCursor: z.string().min(1).optional(),
	}),
	'users.get': z.strictObject({ userId: pathId }),
	'vendorAlertSettings.getVendorAlertSettings': z.strictObject({}),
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
	'vendorAlerts.get': z.strictObject({ alertId: pathId }),
	'vendorAssessmentTypes.list': z.strictObject({
		pageSize: z.number().int().min(1).max(100).optional(),
		pageCursor: z.string().min(1).optional(),
		status: z.enum(['ACTIVE', 'ARCHIVED']).optional(),
	}),
	'vendorAssessmentTypes.get': z.strictObject({ assessmentTypeId: pathId }),
	'vendorAssessmentTypes.getVendorAssessmentTypeRules': z.strictObject({
		assessmentTypeId: pathId,
	}),
	'vendorCategories.list': z.strictObject({
		pageSize: z.number().int().min(1).max(100).optional(),
		pageCursor: z.string().min(1).optional(),
	}),
	'vendorCategories.get': z.strictObject({ categoryId: pathId }),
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
	'vendorSecurityIncidentAlerts.get': z.strictObject({ alertId: pathId }),
	'vendors.list': z.strictObject({
		pageSize: z.number().int().min(1).max(100).optional(),
		pageCursor: z.string().min(1).optional(),
		name: z.string().min(1).optional(),
		websiteUrl: z.string().min(1).optional(),
		statusMatchesAny: z
			.array(z.enum(['MANAGED', 'ARCHIVED', 'IN_PROCUREMENT']))
			.optional(),
	}),
	'vendors.get': z.strictObject({ vendorId: pathId }),
	'vendors.getAssessmentsByVendorId': z.strictObject({
		vendorId: pathId,
		pageSize: z.number().int().min(1).max(100).optional(),
		pageCursor: z.string().min(1).optional(),
		typeIdMatchesAny: z.array(z.string().min(1)).optional(),
		statusMatchesAny: z
			.array(z.enum(['NOT_STARTED', 'IN_PROGRESS', 'COMPLETED']))
			.optional(),
	}),
	'vendors.getAssessmentById': z.strictObject({
		vendorId: pathId,
		assessmentId: pathId,
	}),
	'vendors.listAssessmentQuestions': z.strictObject({
		vendorId: pathId,
		assessmentId: pathId,
		pageSize: z.number().int().min(1).max(100).optional(),
		pageCursor: z.string().min(1).optional(),
		onlyFlagged: z.boolean().optional(),
		searchQuery: z.string().min(1).optional(),
		questionId: z.string().min(1).optional(),
	}),
	'vendors.listVendorDocuments': z.strictObject({
		vendorId: pathId,
		pageSize: z.number().int().min(1).max(100).optional(),
		pageCursor: z.string().min(1).optional(),
	}),
	'vendors.listVendorFourthParties': z.strictObject({
		vendorId: pathId,
		pageSize: z.number().int().min(1).max(100).optional(),
		pageCursor: z.string().min(1).optional(),
	}),
	'vendors.getSecurityReviewsByVendorId': z.strictObject({
		vendorId: pathId,
		pageSize: z.number().int().min(1).max(100).optional(),
		pageCursor: z.string().min(1).optional(),
	}),
	'vendors.getSecurityReviewsById': z.strictObject({
		vendorId: pathId,
		securityReviewId: pathId,
	}),
	'vendors.getSecurityReviewDocuments': z.strictObject({
		vendorId: pathId,
		securityReviewId: pathId,
		pageSize: z.number().int().min(1).max(100).optional(),
		pageCursor: z.string().min(1).optional(),
	}),
};
export const vantaEndpointOutputSchemas = {
	'businessUnits.list': z.looseObject({
		results: z.looseObject({
			data: z.array(z.looseObject({ id: z.string(), displayName: z.string() })),
			pageInfo: z.looseObject({
				endCursor: z.string().nullable(),
				hasNextPage: z.boolean(),
				hasPreviousPage: z.boolean(),
				startCursor: z.string().nullable(),
			}),
		}),
	}),
	'businessUnits.get': z.looseObject({
		id: z.string(),
		displayName: z.string(),
	}),
	'contracts.list': z.looseObject({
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
				endCursor: z.string().nullable(),
				hasNextPage: z.boolean(),
				hasPreviousPage: z.boolean(),
				startCursor: z.string().nullable(),
			}),
		}),
	}),
	'contracts.get': z.looseObject({
		id: z.string(),
		externalId: z.string().nullable(),
		name: z.string(),
		customerTrustAccountId: z.string().nullable(),
		executedDate: z.string().nullable(),
		creationDate: z.string(),
	}),
	'controls.list': z.looseObject({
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
				endCursor: z.string().nullable(),
				hasNextPage: z.boolean(),
				hasPreviousPage: z.boolean(),
				startCursor: z.string().nullable(),
			}),
		}),
	}),
	'controls.listDeactivatedControls': z.looseObject({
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
				endCursor: z.string().nullable(),
				hasNextPage: z.boolean(),
				hasPreviousPage: z.boolean(),
				startCursor: z.string().nullable(),
			}),
		}),
	}),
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
	'controls.listDocumentsForControl': z.looseObject({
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
				endCursor: z.string().nullable(),
				hasNextPage: z.boolean(),
				hasPreviousPage: z.boolean(),
				startCursor: z.string().nullable(),
			}),
		}),
	}),
	'controls.listTestsForControl': z.looseObject({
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
				endCursor: z.string().nullable(),
				hasNextPage: z.boolean(),
				hasPreviousPage: z.boolean(),
				startCursor: z.string().nullable(),
			}),
		}),
	}),
	'customAssets.list': z.looseObject({
		results: z.looseObject({
			data: z.array(
				z.looseObject({
					id: z.string(),
					name: z.string().nullable(),
					description: z.string().nullable(),
				}),
			),
			pageInfo: z.looseObject({
				endCursor: z.string().nullable(),
				hasNextPage: z.boolean(),
				hasPreviousPage: z.boolean(),
				startCursor: z.string().nullable(),
			}),
		}),
	}),
	'customerTrust.listCustomerTrustAccounts': z.looseObject({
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
				endCursor: z.string().nullable(),
				hasNextPage: z.boolean(),
				hasPreviousPage: z.boolean(),
				startCursor: z.string().nullable(),
			}),
		}),
	}),
	'customerTrust.getCustomerTrustAccount': z.looseObject({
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
	'customerTrust.listQuestionnaires': z.looseObject({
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
				endCursor: z.string().nullable(),
				hasNextPage: z.boolean(),
				hasPreviousPage: z.boolean(),
				startCursor: z.string().nullable(),
			}),
		}),
	}),
	'customerTrust.listAssignableUsers': z.looseObject({
		results: z.looseObject({
			data: z.array(z.looseObject({ id: z.string(), displayName: z.string() })),
		}),
	}),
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
	'customerTrust.listQuestionnaireResponses': z.looseObject({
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
				endCursor: z.string().nullable(),
				hasNextPage: z.boolean(),
				hasPreviousPage: z.boolean(),
				startCursor: z.string().nullable(),
			}),
		}),
	}),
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
							z.record(z.string(), z.unknown()),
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
						z.record(z.string(), z.unknown()),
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
						z.record(z.string(), z.unknown()),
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
						z.record(z.string(), z.unknown()),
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
	'customerTrust.listTagCategories': z.looseObject({
		results: z.array(
			z.looseObject({ id: z.string(), displayName: z.string() }),
		),
	}),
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
	'discoveredVendors.list': z.looseObject({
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
				endCursor: z.string().nullable(),
				hasNextPage: z.boolean(),
				hasPreviousPage: z.boolean(),
				startCursor: z.string().nullable(),
			}),
		}),
	}),
	'discoveredVendors.listDiscoveredVendorAccounts': z.looseObject({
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
				endCursor: z.string().nullable(),
				hasNextPage: z.boolean(),
				hasPreviousPage: z.boolean(),
				startCursor: z.string().nullable(),
			}),
		}),
	}),
	'documents.list': z.looseObject({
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
				endCursor: z.string().nullable(),
				hasNextPage: z.boolean(),
				hasPreviousPage: z.boolean(),
				startCursor: z.string().nullable(),
			}),
		}),
	}),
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
	'documents.listControlsForDocument': z.looseObject({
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
	'documents.getDocumentDraftEvaluation': z.looseObject({
		summary: z.string(),
	}),
	'documents.listLinksForDocument': z.looseObject({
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
				endCursor: z.string().nullable(),
				hasNextPage: z.boolean(),
				hasPreviousPage: z.boolean(),
				startCursor: z.string().nullable(),
			}),
		}),
	}),
	'documents.listFilesForDocument': z.looseObject({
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
				endCursor: z.string().nullable(),
				hasNextPage: z.boolean(),
				hasPreviousPage: z.boolean(),
				startCursor: z.string().nullable(),
			}),
		}),
	}),
	'fourthParties.list': z.looseObject({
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
				endCursor: z.string().nullable(),
				hasNextPage: z.boolean(),
				hasPreviousPage: z.boolean(),
				startCursor: z.string().nullable(),
			}),
		}),
	}),
	'fourthParties.listFourthPartyVendors': z.looseObject({
		results: z.looseObject({
			data: z.array(
				z.looseObject({
					vendorId: z.string(),
					name: z.string(),
					usage: z.looseObject({
						sources: z.array(
							z.looseObject({ ingestionMethod: z.unknown(), url: z.unknown() }),
						),
						locations: z.array(z.string()),
						category: z.string().nullable(),
						purpose: z.string().nullable(),
					}),
				}),
			),
			pageInfo: z.looseObject({
				endCursor: z.string().nullable(),
				hasNextPage: z.boolean(),
				hasPreviousPage: z.boolean(),
				startCursor: z.string().nullable(),
			}),
		}),
	}),
	'frameworks.list': z.looseObject({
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
				endCursor: z.string().nullable(),
				hasNextPage: z.boolean(),
				hasPreviousPage: z.boolean(),
				startCursor: z.string().nullable(),
			}),
		}),
	}),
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
	'frameworks.listControlsForFramework': z.looseObject({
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
				endCursor: z.string().nullable(),
				hasNextPage: z.boolean(),
				hasPreviousPage: z.boolean(),
				startCursor: z.string().nullable(),
			}),
		}),
	}),
	'groups.list': z.looseObject({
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
				endCursor: z.string().nullable(),
				hasNextPage: z.boolean(),
				hasPreviousPage: z.boolean(),
				startCursor: z.string().nullable(),
			}),
		}),
	}),
	'groups.listImportableIdpGroups': z.looseObject({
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
				endCursor: z.string().nullable(),
				hasNextPage: z.boolean(),
				hasPreviousPage: z.boolean(),
				startCursor: z.string().nullable(),
			}),
		}),
	}),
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
	'groups.getGroupMembers': z.array(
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
	'groups.getGroupTaskRequirementSet': z.looseObject({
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
	}),
	'integrations.list': z.looseObject({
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
				endCursor: z.string().nullable(),
				hasNextPage: z.boolean(),
				hasPreviousPage: z.boolean(),
				startCursor: z.string().nullable(),
			}),
		}),
	}),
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
	'integrations.listResourceKindSummaries': z.array(
		z.looseObject({
			integrationId: z.string(),
			resourceKind: z.string(),
			isScopable: z.boolean(),
			canUpdateDescription: z.boolean(),
			canUpdateOwner: z.boolean(),
		}),
	),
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
	'issues.list': z.looseObject({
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
				endCursor: z.string().nullable(),
				hasNextPage: z.boolean(),
				hasPreviousPage: z.boolean(),
				startCursor: z.string().nullable(),
			}),
		}),
	}),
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
	'knowledgeBase.listAnswerLibraryEntries': z.looseObject({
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
	'monitoredComputers.list': z.looseObject({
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
				endCursor: z.string().nullable(),
				hasNextPage: z.boolean(),
				hasPreviousPage: z.boolean(),
				startCursor: z.string().nullable(),
			}),
		}),
	}),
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
	'people.list': z.looseObject({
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
				endCursor: z.string().nullable(),
				hasNextPage: z.boolean(),
				hasPreviousPage: z.boolean(),
				startCursor: z.string().nullable(),
			}),
		}),
	}),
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
	'policies.list': z.looseObject({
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
				endCursor: z.string().nullable(),
				hasNextPage: z.boolean(),
				hasPreviousPage: z.boolean(),
				startCursor: z.string().nullable(),
			}),
		}),
	}),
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
	'programScopes.list': z.looseObject({
		results: z.looseObject({
			data: z.array(
				z.looseObject({
					id: z.string(),
					businessUnitId: z.string().nullable(),
					frameworkId: z.string(),
				}),
			),
			pageInfo: z.looseObject({
				endCursor: z.string().nullable(),
				hasNextPage: z.boolean(),
				hasPreviousPage: z.boolean(),
				startCursor: z.string().nullable(),
			}),
		}),
	}),
	'programScopes.get': z.looseObject({
		id: z.string(),
		businessUnitId: z.string().nullable(),
		frameworkId: z.string(),
	}),
	'riskRegisters.list': z.looseObject({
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
				endCursor: z.string().nullable(),
				hasNextPage: z.boolean(),
				hasPreviousPage: z.boolean(),
				startCursor: z.string().nullable(),
			}),
		}),
	}),
	'riskRegisters.get': z.looseObject({
		id: z.string(),
		name: z.string(),
		description: z.string().nullable(),
		registerType: z.string(),
		creationDate: z.string(),
		settings: z.looseObject({ applicableCustomFields: z.array(z.string()) }),
	}),
	'riskScenarios.list': z.looseObject({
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
				endCursor: z.string().nullable(),
				hasNextPage: z.boolean(),
				hasPreviousPage: z.boolean(),
				startCursor: z.string().nullable(),
			}),
		}),
	}),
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
	'riskScenarios.listRiskScenarioControls': z.looseObject({
		results: z.looseObject({
			data: z.array(
				z.looseObject({ controlId: z.string(), controlType: z.string() }),
			),
			pageInfo: z.looseObject({
				endCursor: z.string().nullable(),
				hasNextPage: z.boolean(),
				hasPreviousPage: z.boolean(),
				startCursor: z.string().nullable(),
			}),
		}),
	}),
	'riskScenarios.listAccountMappings': z.looseObject({
		results: z.looseObject({
			data: z.array(
				z.looseObject({ serviceId: z.string(), accountId: z.string() }),
			),
			pageInfo: z.looseObject({
				endCursor: z.string().nullable(),
				hasNextPage: z.boolean(),
				hasPreviousPage: z.boolean(),
				startCursor: z.string().nullable(),
			}),
		}),
	}),
	'riskScenarios.listCustomAssetMappings': z.looseObject({
		results: z.looseObject({
			data: z.array(z.looseObject({ customAssetId: z.string() })),
			pageInfo: z.looseObject({
				endCursor: z.string().nullable(),
				hasNextPage: z.boolean(),
				hasPreviousPage: z.boolean(),
				startCursor: z.string().nullable(),
			}),
		}),
	}),
	'riskScenarios.listEnterpriseRiskMappings': z.looseObject({
		results: z.looseObject({
			data: z.array(z.looseObject({ riskId: z.string() })),
			pageInfo: z.looseObject({
				endCursor: z.string().nullable(),
				hasNextPage: z.boolean(),
				hasPreviousPage: z.boolean(),
				startCursor: z.string().nullable(),
			}),
		}),
	}),
	'riskScenarios.listIntegrationMappings': z.looseObject({
		results: z.looseObject({
			data: z.array(z.looseObject({ integrationId: z.string() })),
			pageInfo: z.looseObject({
				endCursor: z.string().nullable(),
				hasNextPage: z.boolean(),
				hasPreviousPage: z.boolean(),
				startCursor: z.string().nullable(),
			}),
		}),
	}),
	'riskScenarios.listIssueMappings': z.looseObject({
		results: z.looseObject({
			data: z.array(z.looseObject({ issueId: z.string() })),
			pageInfo: z.looseObject({
				endCursor: z.string().nullable(),
				hasNextPage: z.boolean(),
				hasPreviousPage: z.boolean(),
				startCursor: z.string().nullable(),
			}),
		}),
	}),
	'riskSettings.getRiskSettings': z.looseObject({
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
		categories: z.array(z.looseObject({ name: z.string(), type: z.string() })),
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
	'riskTasks.list': z.looseObject({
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
				endCursor: z.string().nullable(),
				hasNextPage: z.boolean(),
				hasPreviousPage: z.boolean(),
				startCursor: z.string().nullable(),
			}),
		}),
	}),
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
	'slaSettings.list': z.looseObject({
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
				endCursor: z.string().nullable(),
				hasNextPage: z.boolean(),
				hasPreviousPage: z.boolean(),
				startCursor: z.string().nullable(),
			}),
		}),
	}),
	'taskRequirementSets.list': z.looseObject({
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
				endCursor: z.string().nullable(),
				hasNextPage: z.boolean(),
				hasPreviousPage: z.boolean(),
				startCursor: z.string().nullable(),
			}),
		}),
	}),
	'taskRequirementSets.listCustomRequirements': z.looseObject({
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
				endCursor: z.string().nullable(),
				hasNextPage: z.boolean(),
				hasPreviousPage: z.boolean(),
				startCursor: z.string().nullable(),
			}),
		}),
	}),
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
	'tests.list': z.looseObject({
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
				endCursor: z.string().nullable(),
				hasNextPage: z.boolean(),
				hasPreviousPage: z.boolean(),
				startCursor: z.string().nullable(),
			}),
		}),
	}),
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
	'tests.getTestEntities': z.looseObject({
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
				endCursor: z.string().nullable(),
				hasNextPage: z.boolean(),
				hasPreviousPage: z.boolean(),
				startCursor: z.string().nullable(),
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
	'trustCenters.listTrustCenterAccessRequests': z.looseObject({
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
				endCursor: z.string().nullable(),
				hasNextPage: z.boolean(),
				hasPreviousPage: z.boolean(),
				startCursor: z.string().nullable(),
			}),
		}),
	}),
	'trustCenters.getTrustCenterAccessRequest': z.looseObject({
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
	'trustCenters.listTrustCenterActivityEvents': z.looseObject({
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
				endCursor: z.string().nullable(),
				hasNextPage: z.boolean(),
				hasPreviousPage: z.boolean(),
				startCursor: z.string().nullable(),
			}),
		}),
	}),
	'trustCenters.listComplianceFrameworks': z.looseObject({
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
	'trustCenters.getTrustCenterControlCategories': z.looseObject({
		results: z.array(
			z.looseObject({
				id: z.string(),
				name: z.string(),
				visibility: z.string(),
				statusVisibilityOverride: z.string().nullable(),
			}),
		),
	}),
	'trustCenters.getTrustCenterControlCategory': z.looseObject({
		id: z.string(),
		name: z.string(),
		visibility: z.string(),
		statusVisibilityOverride: z.string().nullable(),
	}),
	'trustCenters.listTrustCenterControls': z.looseObject({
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
				endCursor: z.string().nullable(),
				hasNextPage: z.boolean(),
				hasPreviousPage: z.boolean(),
				startCursor: z.string().nullable(),
			}),
		}),
	}),
	'trustCenters.getTrustCenterControl': z.looseObject({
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
	'trustCenters.listTrustCenterDataCollected': z.looseObject({
		results: z.array(
			z.looseObject({ dataCollected: z.string(), status: z.string() }),
		),
	}),
	'trustCenters.listTrustCenterFaqCategories': z.looseObject({
		results: z.array(z.looseObject({ id: z.string(), name: z.string() })),
	}),
	'trustCenters.listTrustCenterFaqs': z.looseObject({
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
	'trustCenters.getTrustCenterFaq': z.looseObject({
		id: z.string(),
		question: z.string(),
		answer: z.string(),
		category: z.looseObject({ id: z.string(), name: z.string() }).nullable(),
	}),
	'trustCenters.listTrustCenterHistoricalAccessRequests': z.looseObject({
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
				endCursor: z.string().nullable(),
				hasNextPage: z.boolean(),
				hasPreviousPage: z.boolean(),
				startCursor: z.string().nullable(),
			}),
		}),
	}),
	'trustCenters.listTrustCenterResourceCategories': z.looseObject({
		results: z.array(z.looseObject({ id: z.string(), name: z.string() })),
	}),
	'trustCenters.listTrustCenterSubprocessors': z.looseObject({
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
	'trustCenters.getTrustCenterSubprocessor': z.looseObject({
		id: z.string(),
		name: z.string(),
		description: z.string().nullable(),
		location: z.string().nullable(),
		purpose: z.string().nullable(),
		url: z.string().nullable(),
		categoryId: z.string().nullable(),
		categoryName: z.string().nullable(),
	}),
	'trustCenters.listTrustCenterSubscriberGroups': z.looseObject({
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
				endCursor: z.string().nullable(),
				hasNextPage: z.boolean(),
				hasPreviousPage: z.boolean(),
				startCursor: z.string().nullable(),
			}),
		}),
	}),
	'trustCenters.getTrustCenterSubscriberGroup': z.looseObject({
		id: z.string(),
		name: z.string(),
		subscriberIds: z.array(z.string()),
		creationDate: z.string(),
	}),
	'trustCenters.listTrustCenterSubscribers': z.looseObject({
		results: z.looseObject({
			data: z.array(
				z.looseObject({
					id: z.string(),
					email: z.string(),
					isEmailVerified: z.boolean(),
					creationDate: z.string(),
					customerTrustAccountId: z.string().nullable(),
					groups: z.array(z.looseObject({ id: z.string(), name: z.string() })),
				}),
			),
			pageInfo: z.looseObject({
				endCursor: z.string().nullable(),
				hasNextPage: z.boolean(),
				hasPreviousPage: z.boolean(),
				startCursor: z.string().nullable(),
			}),
		}),
	}),
	'trustCenters.getTrustCenterSubscriber': z.looseObject({
		id: z.string(),
		email: z.string(),
		isEmailVerified: z.boolean(),
		creationDate: z.string(),
		customerTrustAccountId: z.string().nullable(),
		groups: z.array(z.looseObject({ id: z.string(), name: z.string() })),
	}),
	'trustCenters.listTrustCenterUpdates': z.looseObject({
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
				endCursor: z.string().nullable(),
				hasNextPage: z.boolean(),
				hasPreviousPage: z.boolean(),
				startCursor: z.string().nullable(),
			}),
		}),
	}),
	'trustCenters.getTrustCenterUpdate': z.looseObject({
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
	'trustCenters.listTrustCenterVideos': z.looseObject({
		results: z.array(
			z.looseObject({ id: z.string(), url: z.string(), title: z.string() }),
		),
	}),
	'trustCenters.listTrustCenterViewers': z.looseObject({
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
				endCursor: z.string().nullable(),
				hasNextPage: z.boolean(),
				hasPreviousPage: z.boolean(),
				startCursor: z.string().nullable(),
			}),
		}),
	}),
	'trustCenters.getTrustCenterViewer': z.looseObject({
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
	'users.list': z.looseObject({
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
				endCursor: z.string().nullable(),
				hasNextPage: z.boolean(),
				hasPreviousPage: z.boolean(),
				startCursor: z.string().nullable(),
			}),
		}),
	}),
	'users.get': z.looseObject({
		id: z.string(),
		email: z.string(),
		displayName: z.string(),
		isActive: z.boolean(),
	}),
	'vendorAlertSettings.getVendorAlertSettings': z.looseObject({
		items: z.array(
			z.looseObject({
				category: z.string(),
				isEnabled: z.boolean(),
				riskLevelSetting: z.string(),
				severitySetting: z.string(),
			}),
		),
	}),
	'vendorAlerts.list': z.looseObject({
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
				endCursor: z.string().nullable(),
				hasNextPage: z.boolean(),
				hasPreviousPage: z.boolean(),
				startCursor: z.string().nullable(),
			}),
		}),
	}),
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
	'vendorAssessmentTypes.list': z.looseObject({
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
				endCursor: z.string().nullable(),
				hasNextPage: z.boolean(),
				hasPreviousPage: z.boolean(),
				startCursor: z.string().nullable(),
			}),
		}),
	}),
	'vendorAssessmentTypes.get': z.looseObject({
		id: z.string(),
		name: z.string(),
		description: z.string().nullable(),
		status: z.string(),
		audience: z.string(),
	}),
	'vendorAssessmentTypes.getVendorAssessmentTypeRules': z.looseObject({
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
	'vendorCategories.list': z.looseObject({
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
				endCursor: z.string().nullable(),
				hasNextPage: z.boolean(),
				hasPreviousPage: z.boolean(),
				startCursor: z.string().nullable(),
			}),
		}),
	}),
	'vendorCategories.get': z.looseObject({
		id: z.string(),
		label: z.string(),
		description: z.string().nullable(),
		isSystem: z.boolean(),
	}),
	'vendorCustomFields.list': z.looseObject({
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
				endCursor: z.string().nullable(),
				hasNextPage: z.boolean(),
				hasPreviousPage: z.boolean(),
				startCursor: z.string().nullable(),
			}),
		}),
	}),
	'vendorDocumentTypes.list': z.looseObject({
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
				endCursor: z.string().nullable(),
				hasNextPage: z.boolean(),
				hasPreviousPage: z.boolean(),
				startCursor: z.string().nullable(),
			}),
		}),
	}),
	'vendorQuestionnaires.list': z.looseObject({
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
				endCursor: z.string().nullable(),
				hasNextPage: z.boolean(),
				hasPreviousPage: z.boolean(),
				startCursor: z.string().nullable(),
			}),
		}),
	}),
	'vendorRiskAttributes.list': z.looseObject({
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
				endCursor: z.string().nullable(),
				hasNextPage: z.boolean(),
				hasPreviousPage: z.boolean(),
				startCursor: z.string().nullable(),
			}),
		}),
	}),
	'vendorSecurityIncidentAlerts.list': z.looseObject({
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
				endCursor: z.string().nullable(),
				hasNextPage: z.boolean(),
				hasPreviousPage: z.boolean(),
				startCursor: z.string().nullable(),
			}),
		}),
	}),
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
	'vendors.list': z.looseObject({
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
				endCursor: z.string().nullable(),
				hasNextPage: z.boolean(),
				hasPreviousPage: z.boolean(),
				startCursor: z.string().nullable(),
			}),
		}),
	}),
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
	'vendors.getAssessmentsByVendorId': z.looseObject({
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
				endCursor: z.string().nullable(),
				hasNextPage: z.boolean(),
				hasPreviousPage: z.boolean(),
				startCursor: z.string().nullable(),
			}),
		}),
	}),
	'vendors.getAssessmentById': z.looseObject({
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
	'vendors.listAssessmentQuestions': z.looseObject({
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
				endCursor: z.string().nullable(),
				hasNextPage: z.boolean(),
				hasPreviousPage: z.boolean(),
				startCursor: z.string().nullable(),
			}),
		}),
	}),
	'vendors.listVendorDocuments': z.looseObject({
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
				endCursor: z.string().nullable(),
				hasNextPage: z.boolean(),
				hasPreviousPage: z.boolean(),
				startCursor: z.string().nullable(),
			}),
		}),
	}),
	'vendors.listVendorFourthParties': z.looseObject({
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
				endCursor: z.string().nullable(),
				hasNextPage: z.boolean(),
				hasPreviousPage: z.boolean(),
				startCursor: z.string().nullable(),
			}),
		}),
	}),
	'vendors.getSecurityReviewsByVendorId': z.looseObject({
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
				endCursor: z.string().nullable(),
				hasNextPage: z.boolean(),
				hasPreviousPage: z.boolean(),
				startCursor: z.string().nullable(),
			}),
		}),
	}),
	'vendors.getSecurityReviewsById': z.looseObject({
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
				endCursor: z.string().nullable(),
				hasNextPage: z.boolean(),
				hasPreviousPage: z.boolean(),
				startCursor: z.string().nullable(),
			}),
		}),
	}),
};
