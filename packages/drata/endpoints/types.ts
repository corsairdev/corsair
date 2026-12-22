// Contracts from https://developers.drata.com/openapi/reference/v2/overview/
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

export const drataEndpointInputSchemas = {
	'accessReview.listApplications': z.strictObject({
		cursor: z.string().min(1).optional(),
		size: z.number().min(1).max(500).optional(),
		sort: z.enum(['createdAt', 'updatedAt']).optional(),
		sortDir: z.enum(['ASC', 'DESC']).optional(),
		includeTotalCount: z.boolean().optional(),
	}),
	'accessReview.getApplication': z.strictObject({
		applicationId: z.union([z.number(), z.string().regex(/^\d+$/)]),
	}),
	'accessReview.listApplicationUsers': z.strictObject({
		cursor: z.string().min(1).optional(),
		size: z.number().min(1).max(500).optional(),
		sort: z.enum(['createdAt', 'updatedAt']).optional(),
		sortDir: z.enum(['ASC', 'DESC']).optional(),
		includeTotalCount: z.boolean().optional(),
		applicationId: z.union([z.number(), z.string().regex(/^\d+$/)]),
	}),
	'accessReview.listPeriods': z.strictObject({
		cursor: z.string().min(1).optional(),
		size: z.number().min(1).max(500).optional(),
		sort: z.enum(['createdAt', 'updatedAt']).optional(),
		sortDir: z.enum(['ASC', 'DESC']).optional(),
		includeTotalCount: z.boolean().optional(),
		status: z.enum(['ACTIVE', 'COMPLETED']).optional(),
	}),
	'accessReview.getPeriod': z.strictObject({
		periodId: z.union([z.number(), z.string().regex(/^\d+$/)]),
	}),
	'accessReview.getPeriodApplication': z.strictObject({
		periodId: z.union([z.number(), z.string().regex(/^\d+$/)]),
		reviewAppId: z.union([z.number(), z.string().regex(/^\d+$/)]),
	}),
	'accessReview.listPeriodApplicationUsers': z.strictObject({
		cursor: z.string().min(1).optional(),
		size: z.number().min(1).max(500).optional(),
		sort: z.enum(['createdAt', 'updatedAt']).optional(),
		sortDir: z.enum(['ASC', 'DESC']).optional(),
		includeTotalCount: z.boolean().optional(),
		periodId: z.union([z.number(), z.string().regex(/^\d+$/)]),
		reviewAppId: z.union([z.number(), z.string().regex(/^\d+$/)]),
	}),
	'agentReviews.getObservationSuggestions': z.strictObject({
		vendorId: z.union([z.number(), z.string().regex(/^\d+$/)]),
		securityReviewId: z.union([z.number(), z.string().regex(/^\d+$/)]),
	}),
	'agentReviews.getFollowUpQuestionnaire': z.strictObject({
		vendorId: z.union([z.number(), z.string().regex(/^\d+$/)]),
		securityReviewId: z.union([z.number(), z.string().regex(/^\d+$/)]),
	}),
	'assessments.list': z.strictObject({
		cursor: z.string().min(1).optional(),
		size: z.number().min(1).max(500).optional(),
		sort: z.enum(['createdAt', 'updatedAt']).optional(),
		sortDir: z.enum(['ASC', 'DESC']).optional(),
		includeTotalCount: z.boolean().optional(),
		criteriaName: z.string().min(1).optional(),
		'statuses[]': z
			.array(z.enum(['MET', 'NOT_MET', 'INCONCLUSIVE', 'N_A', 'PARTIALLY_MET']))
			.optional(),
		'severities[]': z.array(z.enum(['LOW', 'MEDIUM', 'HIGH'])).optional(),
		vendorId: z.union([z.number(), z.string().regex(/^\d+$/)]),
		securityReviewId: z.union([z.number(), z.string().regex(/^\d+$/)]),
	}),
	'assessments.get': z.strictObject({
		vendorId: z.union([z.number(), z.string().regex(/^\d+$/)]),
		securityReviewId: z.union([z.number(), z.string().regex(/^\d+$/)]),
		assessmentId: z.union([z.number(), z.string().regex(/^\d+$/)]),
	}),
	'assessments.getStats': z.strictObject({
		vendorId: z.union([z.number(), z.string().regex(/^\d+$/)]),
		securityReviewId: z.union([z.number(), z.string().regex(/^\d+$/)]),
	}),
	'auditRequests.listControls': z.strictObject({
		cursor: z.string().min(1).optional(),
		size: z.number().min(1).max(50).optional(),
		sort: z.enum(['createdAt', 'updatedAt']).optional(),
		sortDir: z.enum(['ASC', 'DESC']).optional(),
		name: z.string().min(1).optional(),
		workspaceId: z.union([z.number(), z.string().regex(/^\d+$/)]),
		auditId: z.union([pathId, z.number().int().nonnegative()]),
		requestId: z.union([z.number(), z.string().regex(/^\d+$/)]),
	}),
	'auditRequestDcfSuggestions.listDcfSuggestions': z.strictObject({
		cursor: z.string().min(1).optional(),
		size: z.number().min(1).max(500).optional(),
		sort: z.enum(['createdAt', 'updatedAt']).optional(),
		sortDir: z.enum(['ASC', 'DESC']).optional(),
		'status[]': z.array(z.enum(['PENDING', 'ACCEPTED'])).optional(),
		'confidenceLevel[]': z.array(z.enum(['HIGH', 'MEDIUM', 'LOW'])).optional(),
		workspaceId: z.union([z.number(), z.string().regex(/^\d+$/)]),
		auditId: z.union([pathId, z.number().int().nonnegative()]),
		requestId: z.union([z.number(), z.string().regex(/^\d+$/)]),
	}),
	'auditRequestDcfSuggestions.getDcfSuggestion': z.strictObject({
		workspaceId: z.union([z.number(), z.string().regex(/^\d+$/)]),
		auditId: z.union([pathId, z.number().int().nonnegative()]),
		requestId: z.union([z.number(), z.string().regex(/^\d+$/)]),
		suggestionId: z.union([z.number(), z.string().regex(/^\d+$/)]),
	}),
	'auditRequestEvidenceAnalysis.getEvidenceAnalysis': z.strictObject({
		workspaceId: z.union([z.number(), z.string().regex(/^\d+$/)]),
		auditId: z.union([pathId, z.number().int().nonnegative()]),
		requestId: z.union([z.number(), z.string().regex(/^\d+$/)]),
	}),
	'auditRequests.list': z.strictObject({
		cursor: z.string().min(1).optional(),
		size: z.number().min(1).max(500).optional(),
		sort: z.enum(['createdAt', 'updatedAt']).optional(),
		sortDir: z.enum(['ASC', 'DESC']).optional(),
		'status[]': z
			.array(
				z.enum(['OUTSTANDING', 'IN_REVIEW', 'ACCEPTED', 'CHANGES_REQUESTED']),
			)
			.optional(),
		'userIds[]': z.array(z.number()).optional(),
		'expand[]': z
			.array(
				z.enum([
					'owners',
					'messages',
					'dcfSuggestionsSummary',
					'evidenceAnalysisSummary',
				]),
			)
			.optional(),
		workspaceId: z.union([z.number(), z.string().regex(/^\d+$/)]),
		auditId: z.union([pathId, z.number().int().nonnegative()]),
	}),
	'auditRequests.get': z.strictObject({
		'expand[]': z
			.array(
				z.enum([
					'owners',
					'messages',
					'controls',
					'dcfSuggestionsSummary',
					'evidenceAnalysisSummary',
				]),
			)
			.optional(),
		workspaceId: z.union([z.number(), z.string().regex(/^\d+$/)]),
		auditId: z.union([pathId, z.number().int().nonnegative()]),
		requestId: z.union([z.number(), z.string().regex(/^\d+$/)]),
	}),
	'auditRequests.listEvidence': z.strictObject({
		cursor: z.string().min(1).optional(),
		size: z.number().min(1).max(500).optional(),
		sort: z.enum(['createdAt']).optional(),
		sortDir: z.enum(['ASC', 'DESC']).optional(),
		name: z.string().min(1).optional(),
		'types[]': z
			.array(
				z.enum([
					'ASSETS',
					'BOARD_OF_DIRECTORS',
					'COMPANY_INFO',
					'CONTROL',
					'EVIDENCE_LIBRARY',
					'MISCELLANEOUS_EVIDENCE',
					'PERSONNEL',
					'POLICIES',
					'TEST_EVIDENCE',
					'VENDORS',
					'TERMS_OF_SERVICE_URL',
					'PRIVACY_POLICY_URL',
					'EMPLOYMENT_AGREEMENTS',
					'JOB_DESCRIPTION',
					'POLICY_ACKNOWLEDGEMENT',
				]),
			)
			.optional(),
		'expand[]': z.array(z.enum(['controls'])).optional(),
		workspaceId: z.union([z.number(), z.string().regex(/^\d+$/)]),
		auditId: z.union([pathId, z.number().int().nonnegative()]),
		requestId: z.union([z.number(), z.string().regex(/^\d+$/)]),
	}),
	'audits.list': z.strictObject({
		cursor: z.string().min(1).optional(),
		size: z.number().min(1).max(500).optional(),
		sort: z.enum(['createdAt', 'updatedAt']).optional(),
		sortDir: z.enum(['ASC', 'DESC']).optional(),
		'expand[]': z.array(z.enum(['auditors', 'internalAuditors'])).optional(),
		workspaceId: z.union([z.number(), z.string().regex(/^\d+$/)]),
	}),
	'audits.get': z.strictObject({
		'expand[]': z
			.array(
				z.enum([
					'auditors',
					'internalAuditors',
					'controls',
					'dcfSuggestionsSummary',
				]),
			)
			.optional(),
		workspaceId: z.union([z.number(), z.string().regex(/^\d+$/)]),
		auditId: z.union([pathId, z.number().int().nonnegative()]),
	}),
	'audits.listPersonnel': z.strictObject({
		cursor: z.string().min(1).optional(),
		size: z.number().min(1).max(500).optional(),
		sort: z.enum(['createdAt', 'updatedAt']).optional(),
		sortDir: z.enum(['ASC', 'DESC']).optional(),
		auditPersonnelType: z.enum([
			'HIRED_WITHIN_DATE_RANGE',
			'FIRED_WITHIN_DATE_RANGE',
			'CURRENT_WITHIN_DATE_RANGE',
		]),
		name: z.string().min(1).optional(),
		'expand[]': z.array(z.enum(['user'])).optional(),
		workspaceId: z.union([z.number(), z.string().regex(/^\d+$/)]),
		auditId: z.union([pathId, z.number().int().nonnegative()]),
	}),
	'audits.listRequestOwners': z.strictObject({
		cursor: z.string().min(1).optional(),
		size: z.number().min(1).max(500).optional(),
		sort: z.enum(['createdAt', 'updatedAt']).optional(),
		sortDir: z.enum(['ASC', 'DESC']).optional(),
		name: z.string().min(1).optional(),
		'excludeUserIds[]': z.array(z.number()).optional(),
		workspaceId: z.union([z.number(), z.string().regex(/^\d+$/)]),
		auditId: z.union([pathId, z.number().int().nonnegative()]),
	}),
	'assets.list': z.strictObject({
		cursor: z.string().min(1).optional(),
		size: z.number().min(1).max(500).optional(),
		sort: z.enum(['createdAt', 'updatedAt']).optional(),
		sortDir: z.enum(['ASC', 'DESC']).optional(),
		includeTotalCount: z.boolean().optional(),
		'expand[]': z
			.array(
				z.enum([
					'device',
					'assetClassTypes',
					'complianceChecks',
					'customFields',
					'identifiers',
					'owner',
				]),
			)
			.optional(),
		assetClassType: z
			.enum([
				'HARDWARE',
				'POLICY',
				'DOCUMENT',
				'PERSONNEL',
				'SOFTWARE',
				'CODE',
				'CONTAINER',
				'COMPUTE',
				'NETWORKING',
				'DATABASE',
				'STORAGE',
			])
			.optional(),
		assetType: z.enum(['PHYSICAL', 'VIRTUAL']).optional(),
		assetProvider: z
			.enum([
				'DRATA_DEV',
				'AGENT',
				'DRATA',
				'GOOGLE',
				'MICROSOFT_365',
				'JAMF',
				'INTUNE',
				'OKTA_IDENTITY',
				'KANDJI',
				'JUMPCLOUD',
				'HEXNODE_UEM',
				'RIPPLING',
				'AWS',
				'MERGEDEV_ONELOGIN',
				'MERGEDEV_JUMPCLOUD',
				'WORKSPACE_ONE',
				'CSV_IDP',
				'AWS_GOV_CLOUD',
				'AZURE',
				'GCP',
				'MICROSOFT_365_GCC_HIGH',
				'MERGEDEV_CYBERARK',
				'KOLIDE',
				'MERGEDEV_PINGONE',
				'AWS_ORG_UNITS',
				'INTUNE_GCC_HIGH',
				'CUSTOM_XFA',
				'NINJAONE',
			])
			.optional(),
		userId: z.number().max(1000000000).optional(),
		employmentStatus: z
			.enum([
				'CURRENT_EMPLOYEE',
				'FORMER_EMPLOYEE',
				'CURRENT_CONTRACTOR',
				'FORMER_CONTRACTOR',
				'OUT_OF_SCOPE',
				'UNKNOWN',
				'SPECIAL_FORMER_EMPLOYEE',
				'SPECIAL_FORMER_CONTRACTOR',
				'FUTURE_HIRE',
				'SERVICE_ACCOUNT',
			])
			.optional(),
	}),
	'assets.get': z.strictObject({
		assetId: z.union([z.number(), z.string().regex(/^\d+$/)]),
		'expand[]': z
			.array(
				z.enum([
					'device',
					'assetClassTypes',
					'complianceChecks',
					'customFields',
					'identifiers',
					'owner',
				]),
			)
			.optional(),
	}),
	'companies.get': z.strictObject({}),
	'complianceCheckExclusions.list': z.strictObject({
		workspaceId: z.union([z.number(), z.string().regex(/^\d+$/)]),
		cursor: z.string().min(1).optional(),
		size: z.number().min(1).max(500).optional(),
		sort: z.enum(['createdAt']).optional(),
		sortDir: z.enum(['ASC', 'DESC']).optional(),
		complianceCheck: z
			.enum([
				'FULL_COMPLIANCE',
				'ACCEPTED_POLICIES',
				'IDENTITY_MFA',
				'BG_CHECK',
				'AGENT_INSTALLED',
				'PASSWORD_MANAGER',
				'HDD_ENCRYPTION',
				'ANTIVIRUS',
				'AUTO_UPDATES',
				'LOCK_SCREEN',
				'SECURITY_TRAINING',
				'LOCATION_SERVICES',
				'HIPAA_TRAINING',
				'OFFBOARDING',
				'NIST_AI_TRAINING',
			])
			.optional(),
		'expand[]': z
			.array(z.enum(['complianceCheckTypes', 'createdBy']))
			.optional(),
	}),
	'controlNotes.list': z.strictObject({
		workspaceId: z.union([z.number(), z.string().regex(/^\d+$/)]),
		controlId: z.union([z.number(), z.string().regex(/^\d+$/)]),
		cursor: z.string().min(1).optional(),
		size: z.number().min(1).max(500).optional(),
		sort: z.enum(['createdAt', 'updatedAt']).optional(),
		sortDir: z.enum(['ASC', 'DESC']).optional(),
		includeTotalCount: z.boolean().optional(),
		excludeIds: z.array(z.string().min(1)).optional(),
		'expand[]': z.array(z.enum(['owner'])).optional(),
	}),
	'controlNotes.get': z.strictObject({
		workspaceId: z.union([z.number(), z.string().regex(/^\d+$/)]),
		controlId: z.union([z.number(), z.string().regex(/^\d+$/)]),
		noteId: z.union([pathId, z.number().int().nonnegative()]),
		'expand[]': z.array(z.enum(['owner'])).optional(),
	}),
	'controlTickets.list': z.strictObject({
		workspaceId: z.union([z.number(), z.string().regex(/^\d+$/)]),
		controlId: z.union([z.number(), z.string().regex(/^\d+$/)]),
		cursor: z.string().min(1).optional(),
		size: z.number().min(1).max(500).optional(),
		sort: z.enum(['createdAt', 'updatedAt']).optional(),
		sortDir: z.enum(['ASC', 'DESC']).optional(),
		includeTotalCount: z.boolean().optional(),
		isDone: z.boolean().optional(),
	}),
	'controlOwners.list': z.strictObject({
		controlId: z.union([z.number(), z.string().regex(/^\d+$/)]),
		workspaceId: z.union([z.number(), z.string().regex(/^\d+$/)]),
		cursor: z.string().min(1).optional(),
		size: z.number().min(1).max(500).optional(),
		sort: z.enum(['createdAt', 'updatedAt']).optional(),
		sortDir: z.enum(['ASC', 'DESC']).optional(),
		includeTotalCount: z.boolean().optional(),
		frameworkSlug: z.string().min(1).optional(),
		'includeUserIds[]': z.array(z.number()).optional(),
		excludeUserIds: z.array(z.number()).optional(),
	}),
	'controlWorkspaceGroups.get': z.strictObject({
		workspaceId: z.union([z.number(), z.string().regex(/^\d+$/)]),
		controlId: z.union([z.number(), z.string().regex(/^\d+$/)]),
	}),
	'controls.list': z.strictObject({
		workspaceId: z.union([z.number(), z.string().regex(/^\d+$/)]),
		cursor: z.string().min(1).optional(),
		size: z.number().min(1).max(500).optional(),
		sort: z.enum(['createdAt', 'updatedAt']).optional(),
		sortDir: z.enum(['ASC', 'DESC']).optional(),
		includeTotalCount: z.boolean().optional(),
		'expand[]': z
			.array(
				z.enum([
					'customFields',
					'evidenceIds',
					'flags',
					'frameworkTags',
					'owners',
					'requirements',
					'testIds',
					'topics',
				]),
			)
			.optional(),
		isMonitored: z.boolean().optional(),
		isReady: z.boolean().optional(),
		hasEvidence: z.boolean().optional(),
		hasPolicy: z.boolean().optional(),
		hasPassingTest: z.boolean().optional(),
		ticketStatus: z.enum(['IN_PROGRESS', 'ARCHIVED']).optional(),
		policyId: z.number().optional(),
		isEnabled: z.boolean().optional(),
		isArchived: z.boolean().optional(),
		requiredApprovals: z
			.enum([
				'PREPARE_FOR_APPROVERS',
				'NEEDS_APPROVAL',
				'APPROVED',
				'CHANGES_REQUESTED',
				'NO_REVIEW',
			])
			.optional(),
	}),
	'controls.get': z.strictObject({
		workspaceId: z.union([z.number(), z.string().regex(/^\d+$/)]),
		cursor: z.string().min(1).optional(),
		size: z.number().min(1).max(500).optional(),
		sort: z.enum(['createdAt', 'updatedAt']).optional(),
		sortDir: z.enum(['ASC', 'DESC']).optional(),
		'expand[]': z
			.array(
				z.enum([
					'customFields',
					'evidenceIds',
					'flags',
					'frameworkTags',
					'owners',
					'requirements',
					'testIds',
					'topics',
				]),
			)
			.optional(),
		controlId: z.union([z.number(), z.string().min(1)]),
	}),
	'controls.getMappedRequirements': z.strictObject({
		workspaceId: z.union([z.number(), z.string().regex(/^\d+$/)]),
		controlId: z.union([z.number(), z.string().regex(/^\d+$/)]),
		cursor: z.string().min(1).optional(),
		size: z.number().min(1).max(500).optional(),
		sort: z.enum(['createdAt', 'updatedAt']).optional(),
		sortDir: z.enum(['ASC', 'DESC']).optional(),
		includeTotalCount: z.boolean().optional(),
		frameworkTag: z
			.array(
				z.enum([
					'NONE',
					'SOC_2',
					'ISO27001',
					'CCPA',
					'GDPR',
					'HIPAA',
					'PCI',
					'SCF',
					'NIST80053',
					'NISTCSF',
					'CMMC',
					'NIST800171',
					'MSSSPA',
					'FFIEC',
					'ISO27701',
					'COBIT',
					'SOX_ITGC',
					'ISO270012022',
					'CCM',
					'CYBER_ESSENTIALS',
					'ISO270172015',
					'ISO270182019',
					'FEDRAMP',
					'NISTAI',
					'PCI4',
					'NISTCSF2',
					'NIS2',
					'DORA',
					'ISO420012023',
					'DRATA_ESSENTIALS',
					'NIST800171R3',
					'CIS8',
					'CYBER_ESSENTIALS_32',
					'FEDRAMP20X',
					'HITRUST',
					'MSSSPA11',
					'ESSENTIAL_EIGHT',
					'NYDFS',
					'TISAX',
					'ISO270182025',
					'CCPA2026',
					'ISO277012025',
					'CPS230',
					'CYFUN',
					'AIUC_1',
					'EU_CRA',
					'AIUC_1_26Q3',
					'AIUC_1_26Q4',
					'ISO270172026',
					'CUSTOM',
					'ALL',
				]),
			)
			.optional(),
		excludeIds: z.array(z.number()).optional(),
		frameworkSlug: z.string().min(1).optional(),
	}),
	'controls.compareControlRequirements': z.strictObject({
		workspaceId: z.union([z.number(), z.string().regex(/^\d+$/)]),
		'controlIds[]': z.array(z.number()).min(1),
	}),
	'customFieldDefinitions.list': z.strictObject({
		cursor: z.string().min(1).optional(),
		size: z.number().min(1).max(500).optional(),
		sort: z.enum(['createdAt', 'updatedAt']).optional(),
		sortDir: z.enum(['ASC', 'DESC']).optional(),
		entityType: z
			.enum([
				'RISK',
				'CONTROL',
				'ASSET',
				'PERSONNEL',
				'VENDOR',
				'FRAMEWORK_REQUIREMENTS',
				'POLICY',
				'EVIDENCE',
			])
			.optional(),
		isHidden: z.boolean().optional(),
	}),
	'customFieldDefinitions.get': z.strictObject({
		customFieldId: z.union([z.number(), z.string().min(1)]),
	}),
	'deviceDocuments.list': z.strictObject({
		deviceId: z.union([z.number(), z.string().regex(/^\d+$/)]),
		type: z
			.enum([
				'PASSWORD_MANAGER_EVIDENCE',
				'AUTO_UPDATES_EVIDENCE',
				'HARD_DRIVE_ENCRYPTION_EVIDENCE',
				'ANTIVIRUS_EVIDENCE',
				'LOCK_SCREEN_EVIDENCE',
			])
			.optional(),
		'expand[]': z.array(z.enum(['downloadUrl'])).optional(),
	}),
	'devices.list': z.strictObject({
		cursor: z.string().min(1).optional(),
		size: z.number().min(1).max(500).optional(),
		sort: z.enum(['createdAt', 'updatedAt']).optional(),
		sortDir: z.enum(['ASC', 'DESC']).optional(),
		includeTotalCount: z.boolean().optional(),
		externalId: z.string().min(1).optional(),
		'expand[]': z
			.array(z.enum(['asset', 'complianceChecks', 'documents', 'identifiers']))
			.optional(),
		macAddress: z.string().min(1).optional(),
		serialNumber: z.string().min(1).optional(),
		sourceType: z
			.enum([
				'AGENT',
				'JAMF',
				'INTUNE',
				'KANDJI',
				'JUMPCLOUD',
				'HEXNODE_UEM',
				'UNKNOWN',
				'RIPPLING',
				'WORKSPACE_ONE',
				'KOLIDE',
				'CUSTOM',
				'INTUNE_GCC_HIGH',
				'CUSTOM_XFA',
				'NINJAONE',
			])
			.optional(),
		personnelId: z.number().optional(),
	}),
	'devices.listForPerson': z.strictObject({
		personnelId: z.union([z.number(), z.string().regex(/^\d+$/)]),
		cursor: z.string().min(1).optional(),
		size: z.number().min(1).max(500).optional(),
		sort: z.enum(['createdAt', 'updatedAt']).optional(),
		sortDir: z.enum(['ASC', 'DESC']).optional(),
		includeTotalCount: z.boolean().optional(),
		externalId: z.string().min(1).optional(),
		'expand[]': z
			.array(z.enum(['asset', 'complianceChecks', 'documents', 'identifiers']))
			.optional(),
		macAddress: z.string().min(1).optional(),
		serialNumber: z.string().min(1).optional(),
		sourceType: z
			.enum([
				'AGENT',
				'JAMF',
				'INTUNE',
				'KANDJI',
				'JUMPCLOUD',
				'HEXNODE_UEM',
				'UNKNOWN',
				'RIPPLING',
				'WORKSPACE_ONE',
				'KOLIDE',
				'CUSTOM',
				'INTUNE_GCC_HIGH',
				'CUSTOM_XFA',
				'NINJAONE',
			])
			.optional(),
	}),
	'devices.get': z.strictObject({
		deviceId: z.union([z.number(), z.string().regex(/^\d+$/)]),
		'expand[]': z
			.array(
				z.enum([
					'asset',
					'complianceChecks',
					'documents',
					'identifiers',
					'deviceApps',
				]),
			)
			.optional(),
	}),
	'devices.listApps': z.strictObject({
		deviceId: z.union([z.number(), z.string().regex(/^\d+$/)]),
		cursor: z.string().min(1).optional(),
		size: z.number().min(1).max(500).optional(),
		sort: z.enum(['createdAt', 'updatedAt']).optional(),
		sortDir: z.enum(['ASC', 'DESC']).optional(),
		includeTotalCount: z.boolean().optional(),
	}),
	'events.list': z.strictObject({
		cursor: z.string().min(1).optional(),
		size: z.number().min(1).max(500).optional(),
		sort: z.enum(['createdAt']).optional(),
		sortDir: z.enum(['ASC', 'DESC']).optional(),
		includeTotalCount: z.boolean().optional(),
		'expand[]': z
			.array(
				z.enum([
					'connection',
					'issues',
					'metadata',
					'testId',
					'testName',
					'user',
				]),
			)
			.optional(),
		type: z
			.enum([
				'COMPANY_DATA_UPDATED',
				'COMPANY_LOGO_UPDATED',
				'COMPANY_KEY_PERSONNEL_UPDATED',
				'COMPANY_ROLES_UPDATED',
				'COMPANY_SECURITY_DATA_UPDATED',
				'COMPANY_DOCUMENT_UPLOADED',
				'COMPANY_DOCUMENT_DOWNLOADED',
				'COMPANY_DOCUMENT_DELETED',
				'COMPANY_HUMAN_RESOURCES_DATA_UPDATED',
				'EMPLOYMENT_STATUS_UPDATED',
				'REMINDER_EMAIL_SENT',
				'POLICIES_DOWNLOAD_ALL',
				'POLICY_DOWNLOADED',
				'POLICY_VERSION_UPLOADED',
				'POLICY_VERSION_ADDED',
				'POLICY_VERSION_UPDATED',
				'POLICY_OWNER_APPROVED',
				'USER_POLICY_ACCEPTED',
				'REPORTS_DOWNLOAD_ALL',
				'REPORT_DOWNLOADED',
				'REPORT_CREATED',
				'REPORT_UPDATED',
				'REPORT_DELETED',
				'VENDORS_DOWNLOAD_ALL',
				'VENDOR_CREATED',
				'VENDOR_UPDATED',
				'VENDOR_DELETED',
				'VENDOR_DOCUMENT_UPLOADED',
				'VENDOR_DOCUMENT_DELETED',
				'VENDOR_DOCUMENT_DOWNLOADED',
				'AUTOPILOT_FREQUENCY_UPDATED',
				'TERMS_AGREED',
				'AUTOPILOT_USER_CREATED',
				'AUTOPILOT_USER_UPDATED',
				'AUTOPILOT_PERSONNEL_SEPARATED',
				'AUTOPILOT_COMPLIANCE_CHECK_UPDATED',
				'AGENT_USER_DATA_UPDATED',
				'USER_DOCUMENT_UPLOADED',
				'USER_DOCUMENT_DELETED',
				'USER_DOCUMENT_DOWNLOADED',
				'BACKGROUND_CHECK_STARTED',
				'PROVIDER_CONNECTION_CREATED',
				'PROVIDER_CONNECTION_REMOVED',
				'USER_IDENTITY_VERSION_CONTROL_LINK_UPDATED',
				'USER_IDENTITY_VERSION_CONTROL_TOGGLE_UPDATED',
				'USER_IDENTITY_VERSION_CONTROL_SERVICE_ACCOUNT_UPDATED',
				'USER_IDENTITY_PERSONNEL_SYNCED',
				'USER_IDENTITY_VERSION_CONTROL_SYNCED',
				'USER_IDENTITY_VERSION_CONTROL_USER_UPDATED',
				'USER_IDENTITY_VERSION_CONTROL_USER_CREATED',
				'USER_IDENTITY_VERSION_CONTROL_USER_DISCONNECTED',
				'AP_IDENTITY_PROVIDER_MFA_ENABLED',
				'AP_IDENTITY_PROVIDER_UNKNOWN_EMAIL',
				'AP_INTERNAL_POLICY_INCIDENT_RESPONSE',
				'AP_INTERNAL_POLICY_INCIDENT_RESPONSE_FOLLOW_UPS',
				'AP_INTERNAL_POLICY_INCIDENT_RESPONSE_LESSONS_LEARNED',
				'AP_INTERNAL_POLICY_INCIDENT_RESPONSE_TEAM',
				'AP_INTERNAL_POLICY_DATA_CLASSIFICATION',
				'AP_INTERNAL_POLICY_SDLC',
				'AP_INTERNAL_POLICY_ACCEPTABLE_USE',
				'AP_INTERNAL_POLICY_ACCESS_CONTROL',
				'AP_INTERNAL_POLICY_INFORMATION_SECURITY',
				'AP_INTERNAL_POLICY_CODE_OF_CONDUCT',
				'AP_INTERNAL_POLICY_DATA_PROTECTION',
				'AP_INTERNAL_POLICY_PASSWORD',
				'AP_INTERNAL_POLICY_BACKUPS',
				'AP_INTERNAL_POLICY_PHYSICAL_SECURITY',
				'AP_INTERNAL_POLICY_RISK_ASSESSMENT',
				'AP_INTERNAL_POLICY_DISASTER_RECOVERY',
				'AP_INTERNAL_POLICY_ENCRYPTION',
				'AP_INTERNAL_POLICY_SYSTEM_ACCESS_CONTROL',
				'AP_INTERNAL_POLICY_RESPONSIBLE_DISCLOSURE',
				'AP_INTERNAL_POLICY_EMPLOYEE_CONFIDENTIALITY',
				'AP_INTERNAL_POLICY_EMPLOYEE_ACCESS_TO_CUSTOMER_DATA',
				'AP_INTERNAL_POLICY_RISK_REMEDIATION',
				'AP_INTERNAL_POLICY_VULNERABILITY_MANAGEMENT',
				'AP_INTERNAL_DOCUMENT_ORGANIZATIONAL_CHART',
				'AP_COMPANY_POLICIES_APPROVED',
				'AP_COMPANY_POLICIES_CREATED',
				'AP_COMPANY_BOD_UNIQUE',
				'AP_INTERNAL_REPORT_RISK_ASSESSMENT',
				'AP_INTERNAL_REPORT_RISK_REMEDIATION',
				'AP_INTERNAL_REPORT_VULNERABILITY',
				'AP_INTERNAL_REPORT_PENETRATION',
				'AP_INTERNAL_REPORT_DISASTER_RECOVERY',
				'AP_INTERNAL_REPORT_BACKUP_AND_COMPLETENESS',
				'AP_INTERNAL_REPORT_ARCHITECTURAL_DIAGRAM',
				'AP_INTERNAL_REPORT_NETWORK_DIAGRAM',
				'AP_INTERNAL_URL_SUPPORT',
				'AP_INTERNAL_URL_PRIVACY_POLICY',
				'AP_INTERNAL_URL_TERMS_OF_SERVICE',
				'AP_EMPLOYEES_POLICIES_APPROVED',
				'AP_EMPLOYEES_ACCEPTABLE_USE_POLICY',
				'AP_EMPLOYEES_CODE_OF_CONDUCT_POLICY',
				'AP_EMPLOYEES_DATA_PROTECTION_POLICY',
				'AP_AGENT_PASSWORD_MANAGER',
				'AP_AGENT_ANTI_VIRUS_APPLICATION',
				'AP_AGENT_AUTO_UPDATES_ENABLED',
				'AP_CONTRACTORS_CODE_OF_CONDUCT_POLICY',
				'AP_CONTRACTORS_ACCEPTABLE_USE_POLICY',
				'AP_COMPANY_INFRASTRUCTURE_MFA_ENABLED',
				'AP_COMPANY_INFRASTRUCTURE_SSL_ENABLED',
				'AP_COMPANY_WEBSITE_SSL_ENFORCED',
				'AP_COMPANY_WEBSITE_SSL_CERT_NOT_EXPIRED',
				'AP_COMPANY_WEBSITE_SSL_CERT_STRONG_CIPHERS',
				'AP_COMPANY_WEBSITE_SSL_HAS_KNOWN_ISSUES',
				'AP_COMPANY_PRIORITIZE_SECURITY_ISSUES',
				'AP_VERSION_CONTROL_ENABLED',
				'AP_VERSION_CONTROL_MFA_ENABLED',
				'AP_VERSION_CONTROL_CODE_REVIEW_PROCESS',
				'AP_INFRASTRUCTURE_AUTHORIZATION_DETAILS',
				'AP_INFRASTRUCTURE_PUBLIC_SSH_DENIED',
				'AP_INFRASTRUCTURE_DATA_ENCRYPTED',
				'AP_INFRASTRUCTURE_DATA_MULTI_AZ',
				'AP_INFRASTRUCTURE_STORAGE_ENCRYPTED',
				'AP_INFRASTRUCTURE_DATA_MONITOR_CPU',
				'AP_INFRASTRUCTURE_DATA_MONITOR_READ_IO',
				'AP_INFRASTRUCTURE_DATA_MONITOR_WRITE_IO',
				'AP_INFRASTRUCTURE_DATA_MONITOR_FREE_STORAGE',
				'AP_INFRASTRUCTURE_INSTANCE_MONITOR_CPU',
				'AP_INFRASTRUCTURE_DISALLOWS_TRAFFIC',
				'AP_INFRASTRUCTURE_HAS_WAF',
				'AP_INFRASTRUCTURE_HAS_BALANCERS',
				'AP_INFRASTRUCTURE_QUEUE_MONITOR_MESSAGE_AGE',
				'AP_INFRASTRUCTURE_CLOUD_DATA_FREE_STORAGE',
				'AP_INFRASTRUCTURE_CREDENTIAL_REPORT',
				'USER_IDENTITY_INFRASTRUCTURE_LINK_UPDATED',
				'USER_IDENTITY_INFRASTRUCTURE_TOGGLE_UPDATED',
				'USER_IDENTITY_INFRASTRUCTURE_SERVICE_ACCOUNT_UPDATED',
				'USER_IDENTITY_INFRASTRUCTURE_SYNCED',
				'USER_IDENTITY_INFRASTRUCTURE_USER_UPDATED',
				'USER_IDENTITY_INFRASTRUCTURE_USER_CREATED',
				'USER_IDENTITY_INFRASTRUCTURE_USER_DISCONNECTED',
				'AGENT_UNREGISTERED',
				'ASSETS_DOWNLOAD_ALL',
				'BACKGROUND_CHECK_MANUAL',
				'BACKGROUND_CHECK_DELETED',
				'AP_INFRASTRUCTURE_STORAGE_RESTRICTED',
				'AP_INFRASTRUCTURE_STORAGE_VERSIONING',
				'AP_INFRASTRUCTURE_DATA_BACKUPS',
				'AP_INTERNAL_INFRASTRUCTURE_IDENTITIES_REMOVED',
				'AP_INTERNAL_INFRASTRUCTURE_IDENTITIES_UNIQUE',
				'AP_INFRASTRUCTURE_STORAGE_WAF',
				'AP_INTERNAL_VERSION_CONTROL_IDENTITIES_UNIQUE',
				'AP_INTERNAL_VERSION_CONTROL_IDENTITIES_REMOVED',
				'AP_INTERNAL_INFRASTRUCTURE_LINKED',
				'AP_INTERNAL_VERSION_CONTROL_IDENTITIES_ONLY_AUTHORIZED_ACCESS',
				'AP_INTERNAL_POLICY_PASSWORD_MANAGER_REQUIRED',
				'AP_INTERNAL_POLICY_SECURITY_AWARENESS',
				'AP_INTERNAL_POLICY_SECURITY_ENCRYPTION',
				'AP_INTERNAL_URL_EXTERNAL_JOBS',
				'AP_EMPLOYEES_SECURITY_COMPLIANCE',
				'AP_EMPLOYEES_BACKGROUND_CHECK_COMPLIANCE',
				'AP_EMPLOYEES_LOCK_SCREEN_COMPLIANCE',
				'AP_EMPLOYEES_HARD_DRIVE_ENCRYPTED_COMPLIANCE',
				'AP_VERSION_CONTROL_WRITE_ACCESS_TO_REPOSITORY',
				'AP_VERSION_CONTROL_WRITE_ACCESS_TO_PRODUCTION_CODE',
				'AP_CONTRACTORS_BACKGROUND_CHECK_COMPLIANCE',
				'AP_COMPANY_SECURITY_COMMITTEE',
				'AP_INTERNAL_DOCUMENT_PERFORMANCE_EVALUATION',
				'AP_INTERNAL_DOCUMENT_EMPLOYEE_AGREEMENT',
				'AP_INTERNAL_DOCUMENT_ENGINEERING_JOB_DESCRIPTION',
				'AP_INTERNAL_DOCUMENT_MSA',
				'AP_INTERNAL_POLICY_DATA_RETENTION',
				'AP_INTERNAL_POLICY_CUSTOMER_DATA_RETENTION',
				'AP_INTERNAL_POLICY_CLEAN_DESK',
				'AP_INTERNAL_POLICY_SENSITIVE_DATA_DISPOSAL',
				'COMPANY_SECURITY_REPORT_SETTING_UPDATED',
				'COMPANY_SECURITY_REPORT_SHAREABLE_UPDATED',
				'COMPANY_SECURITY_REPORT_SHARE_TOKEN_UPDATED',
				'MONITOR_EXCLUSION_CREATED',
				'MONITOR_EXCLUSION_UPDATED',
				'MONITOR_EXCLUSION_DELETED',
				'AP_INFRASTRUCTURE_ROOT_ACCOUNT_UNUSED',
				'POLICY_ADDED',
				'POLICY_VERSION_DELETED',
				'COMPANY_ARCHIVED_DOWNLOADED',
				'PROVIDER_CONNECTION_UPDATED',
				'ARCHIVE_CONTROL',
				'UNARCHIVE_CONTROL',
				'EXTERNAL_EVIDENCE_DELETED',
				'REPORT_ASSOCIATED_TO_CONTROL',
				'REPORT_UNASSOCIATED_TO_CONTROL',
				'UPLOAD_EXTERNAL_EVIDENCE',
				'POLICY_ASSOCIATED_TO_CONTROL',
				'POLICY_UNASSOCIATED_TO_CONTROL',
				'REQUIREMENT_ASSOCIATED_TO_CONTROL',
				'REQUIREMENT_UNASSOCIATED_TO_CONTROL',
				'BACKGROUND_CHECK_COMPLETED',
				'MDM_USER_DATA_UPDATED',
				'CREATE_CONTROL',
				'MANUAL_ASSET_CREATED',
				'MANUAL_ASSET_UPDATED',
				'MANUAL_ASSET_DELETED',
				'ASSET_NOTES_UPDATED',
				'COMPANY_WORKSTATION_CONFIGURATION_UPDATED',
				'COMPANY_LINKS_DOWNLOADED',
				'COMPANY_PACKAGE_DOWNLOADED',
				'CONNECTIONS_AUDIT_PACKAGE_DOWNLOADED',
				'HUMAN_RESOURCES_AUDIT_PACKAGE_DOWNLOADED',
				'INFRASTRUCTURE_ACCESS_AUDIT_PACKAGE_DOWNLOADED',
				'VERSION_CONTROL_AUDIT_PACKAGE_DOWNLOADED',
				'EDIT_CONTROL_INFO',
				'FORCE_SYNC_ON_A_PERSON',
				'FORCE_SYNC_ON_ALL',
				'CONTROL_OWNER_ADDED',
				'CONTROL_OWNER_DELETED',
				'POLICY_REVERT_TO_LATEST_TEMPLATE',
				'POLICY_REVERT_TO_LATEST_VERSION',
				'CONTROL_EVIDENCE_PACKAGE_GENERATED',
				'AUDITOR_TOGGLE_READ_ONLY',
				'FRAMEWORK_AUDIT_DETAILS_EDITED',
				'VENDOR_MANUAL_UPLOAD',
				'QUESTIONNAIRE_ARCHIVE_DOWNLOADED',
				'VENDOR_QUESTIONNAIRE_RESPONSE_SAVED',
				'VENDOR_QUESTIONNAIRE_EMAIL_SENT',
				'GROUPS_IDENTITY_CREATED',
				'GROUPS_IDENTITY_DELETED',
				'GROUPS_PERSONNEL_IDENTITY_ADDED',
				'GROUPS_PERSONNEL_IDENTITY_REMOVED',
				'GROUPS_IDENTITY_UPDATED',
				'BACKGROUND_LINKED_TO_PERSONNEL',
				'BACKGROUND_UNLINKED_FROM_PERSONNEL',
				'SECURITY_AWARENESS_TRAINING_RESET',
				'POLICY_ASSIGNED_ALL',
				'POLICY_ASSIGNED_NONE',
				'POLICY_ASSIGNED_GROUPS',
				'GROUPS_PERSONNEL_DELETED',
				'GROUPS_PERSONNEL_ADDED',
				'GROUPS_DELETED',
				'POLICY_BECAME_ORPHAN',
				'AP_CONTRACTORS_POLICIES_APPROVED',
				'AP_CONTRACTORS_DATA_PROTECTION_POLICY',
				'COMPANY_HIPAA_TRAINING_DATA_UPDATED',
				'CONTROL_NOTE_ADDED',
				'CONTROL_NOTE_DELETED',
				'CONTROL_NOTE_EDITED',
				'AUDITOR_ADDED',
				'AUDITOR_REMOVED',
				'AUDITOR_HAS_ENTERED_TO_TENANT_DETAILS',
				'AUDITOR_DOES_A_READ_ONLY',
				'ACCOUNT_INFORMATION_PACKAGE_CREATION',
				'HIPAA_TRAINING_RESET',
				'SECURITY_AWARENESS_TRAINING_UPDATED',
				'AP_SECURITY_AWARENESS_TRAINING',
				'DEVICE_UNLINKED',
				'DEVICE_LINKED',
				'DEVICE_DOCUMENT_DELETED',
				'DEVICE_SWITCHED',
				'DEVICE_DOCUMENT_DOWNLOADED',
				'TRUST_PAGES_SAVED',
				'EXTERNAL_EVIDENCE_URL_EDITED',
				'REQUIREMENT_OUT_OF_SCOPE',
				'REQUIREMENT_IN_SCOPE',
				'CONTROLS_ASSOCIATED',
				'CONTROLS_UNASSOCIATED',
				'EXTERNAL_EVIDENCE_EDITED',
				'APPROVED_REQUEST',
				'DENIED_REQUEST',
				'NEW_REQUEST',
				'AUTO_APPROVE_REQUEST',
				'AP_INFRASTRUCTURE_ASSETS_SYNCED',
				'POLICY_ARCHIVED',
				'POLICY_REPLACED',
				'POLICY_RESTORE_ARCHIVED',
				'POLICY_RESTORE_REPLACED',
				'POLICY_RESTART_FROM_LATEST_TEMPLATE',
				'POLICY_RESTART_FROM_DRAFT',
				'AP_LOGS_ARE_CENTRALLY_STORED',
				'AP_LOGS_ARE_RETAINED_FOR_365_DAYS',
				'USER_IDENTITY_OBSERVABILITY_USER_CREATED',
				'USER_IDENTITY_OBSERVABILITY_USER_UPDATED',
				'USER_IDENTITY_OBSERVABILITY_SYNCED',
				'USER_IDENTITY_OBSERVABILITY_USER_DISCONNECTED',
				'USER_IDENTITY_OBSERVABILITY_LINK_UPDATED',
				'USER_IDENTITY_OBSERVABILITY_SERVICE_ACCOUNT_UPDATED',
				'OBSERVABILITY_ACCESS_AUDIT_PACKAGE_DOWNLOADED',
				'CONTROL_TEST_DELETED',
				'CONTROL_TEST_ADDED',
				'RISK_ADDED',
				'RISK_EDITED',
				'RISK_ASSESSMENT_REPORT_GENERATED',
				'RISK_TREATMENT_REPORT_GENERATED',
				'RISK_CATEGORY_CREATED',
				'RISK_CATEGORY_REMOVED',
				'RISK_OWNERS_ASSIGNED',
				'RISK_SET_APPLICABLE',
				'RISK_SET_NOT_APPLICABLE',
				'RISK_TREATMENT_SET',
				'RISK_SCORED',
				'RISK_ALL_REGISTERED_SCORED',
				'RISK_ALL_REGISTERED_TREATED',
				'COMPANY_NOTIFICATION_CREATED',
				'COMPANY_NOTIFICATION_DELETED',
				'COMPANY_NOTIFICATION_EDITED',
				'COMPANY_NOTIFICATION_DISABLED',
				'COMPANY_NOTIFICATION_ENABLED',
				'USER_IDENTITY_OBSERVABILITY_TOGGLE_UPDATED',
				'AP_CAPACITY_AND_USAGE_MONITORING',
				'AP_ONLY_AUTHORIZED_USERS_CAN_ACCESS_LOG_SINKS',
				'AP_LOGS_MONITORED_FOR_SUSPICIOUS_ACTIVITY',
				'CUSTOM_FRAMEWORK_CREATED',
				'CUSTOM_FRAMEWORK_DELETED',
				'CUSTOM_REQUIREMENTS_CREATED',
				'CUSTOM_REQUIREMENTS_DELETED',
				'BACKGROUND_CHECK_CANCELED',
				'TICKET_CREATED_CONTROL',
				'TICKET_CREATED_MONITOR_INSTANCE',
				'PRE_APPROVED_DOMAIN_REMOVED',
				'PRE_APPROVED_DOMAIN_ADDED',
				'TICKET_CREATED_RISK',
				'PERSONNEL_BG_CHECKS_REVOKED',
				'WORKSPACE_CREATED',
				'WORKSPACE_EDITED',
				'DRATA_SUPPORT_ACCESS_GRANTED',
				'DRATA_SUPPORT_ACCESS_REMOVED',
				'PUBLIC_API_KEY_CREATED',
				'PUBLIC_API_KEY_UPDATED',
				'PUBLIC_API_KEY_REVOKED',
				'VULNERABILITY_FINDINGS_SYNCED',
				'VULNERABILITY_FINDING_CREATED',
				'VULNERABILITY_FINDING_UPDATED',
				'VULNERABILITY_AUDIT_PACKAGE_DOWNLOAD',
				'POLICY_TEMPLATE_DOWNLOADED',
				'EXTERNAL_DOCUMENT_LINKED_TO_POLICY',
				'PUBLIC_API_KEY_ALLOW_LIST_IP_ADDRESSES_EDITED',
				'TICKET_UNLINKED_CONTROL',
				'TICKET_UNLINKED_MONITOR_INSTANCE',
				'TICKET_UNLINKED_RISK',
				'AP_FORMER_PERSONNEL_OFFBOARDED',
				'PERSONNEL_OFFBOARDING_TICKET_LINKED',
				'PERSONNEL_OFFBOARDING_TICKET_UNLINKED',
				'AUTOMATED_OFFBOARDING_TOGGLE',
				'AUTOMATED_OFFBOARDING_CONFIGURED',
				'AUTOMATED_OFFBOARDING_FAILED',
				'DEVICE_DOCUMENT_UPLOADED',
				'DEVICE_DELETED',
				'CUSTOM_REQUIREMENTS_UPDATED',
				'DEVICE_FAILED',
				'VENDOR_SECURITY_QUESTIONNAIRE_CREATED',
				'VENDOR_SECURITY_QUESTIONNAIRE_UPDATED',
				'VENDOR_SECURITY_QUESTIONNAIRE_DELETED',
				'RISK_DASHBOARD_DOWNLOADED',
				'NDA_UPLOADED',
				'NDA_DELETED',
				'RISK_NOTE_ADDED',
				'RISK_NOTE_UPDATED',
				'RISK_NOTE_DELETED',
				'ASSET_OWNER_UPDATED',
				'CONTROL_TEST_INSTANCE_NOTE_ADDED',
				'CONTROL_TEST_INSTANCE_NOTE_DELETED',
				'CONTROL_TEST_INSTANCE_NOTE_EDITED',
				'SERVICE_PROVIDER_DELETED',
				'SERVICE_PROVIDER_ADDED',
				'REVOKE_REQUEST',
				'WIZARD_STEP_SAVED',
				'NON_DISCLOSURE',
				'TASK_CREATED',
				'TASK_DELETED',
				'TASK_COMPLETED',
				'TASK_UNCOMPLETED',
				'TASK_UPDATED',
				'RISK_ASSESSMENT_OWNER_ASSIGNED',
				'RISK_ASSESSMENT_DUE_DATE_SET',
				'PERSONNEL_EXCLUSION_CREATED',
				'PERSONNEL_EXCLUSION_UPDATED',
				'PERSONNEL_EXCLUSION_ARCHIVED',
				'RISKS_DELETED',
				'RESYNC_DATA',
				'AUTOPILOT_SCHEDULE_CREATED',
				'AUTOPILOT_SCHEDULE_UPDATED',
				'AUTOPILOT_SCHEDULE_DELETED',
				'VULNERABILITY_DOWNLOAD_ALL',
				'AUTOPILOT_PERSONNEL_EXCLUSION_ARCHIVED',
				'PRE_APPROVED_EMAIL_REMOVED',
				'PRE_APPROVED_EMAIL_ADDED',
				'EVIDENCE_DELETED',
				'EVIDENCE_CREATED',
				'EVIDENCE_DOWNLOADED',
				'EVIDENCE_UPDATED',
				'EVIDENCE_ASSOCIATED_TO_CONTROL',
				'EVIDENCE_UNASSOCIATED_TO_CONTROL',
				'AUDITOR_ADDED_TO_AUDIT',
				'AUDITOR_REMOVED_FROM_AUDIT',
				'TRUST_CONTENT_SAVED',
				'EVIDENCE_DOWNLOAD_ALL',
				'AUDITHUB_REQUEST_MESSAGE_DELETED',
				'AUTOPILOT_SCHEDULE_REVERTED',
				'AUTOPILOT_RECIPE_CUSTOMIZED',
				'AUTOPILOT_RECIPE_REVERTED',
				'USER_ROLE_CREATED',
				'USER_ROLE_DELETED',
				'RESENT_EVIDENCE_SAMPLE_DOWNLOAD_EMAIL',
				'RESENT_EVIDENCE_SAMPLE_DOWNLOAD_EMAIL_MULTIPLE_WORKSPACE',
				'TICKET_CREATED_APPLICATION_USERS',
				'CUSTOMER_REQUEST_DETAILS_EDITED',
				'FILE_UPLOAD_REJECTED',
				'FILE_UPLOAD_UNSUPPORTED',
				'ACCESS_REVIEW_PERIOD_CREATED',
				'ACCESS_REVIEW_PERIOD_IN_PROGRESS',
				'ACCESS_REVIEW_PERIOD_COMPLETED',
				'ACCESS_REVIEW_APPLICATION_REVIEWER_UPDATED',
				'ACCESS_REVIEW_APPLICATION_REVIEWER_NOTIFIED',
				'PERSONNEL_REVIEW_STATUS_CHANGED',
				'ACCESS_REVIEW_TICKET_LINKED_TO_PERSONNEL',
				'ACCESS_REVIEW_MANUAL_EVIDENCE_UPLOADED',
				'ACCESS_REVIEW_APPLICATION_COMPLETED',
				'CONTROL_APPROVAL_ADDED',
				'CONTROL_APPROVAL_EDITED',
				'CONTROL_APPROVAL_REVIEW_ADDED',
				'CONTROL_APPROVAL_REVIEW_REMOVED',
				'CONTROL_APPROVAL_SENT_TO_APPROVERS',
				'CONTROL_APPROVAL_APPROVE',
				'CONTROL_APPROVAL_REQUEST_CHANGES',
				'CONTROL_APPROVAL_REMOVED',
				'CONTROL_APPROVAL_STATUS_CHANGED',
				'VENDOR_RISK_REPORT_GENERATED',
				'DEVICE_ASSIGNATION_AGENT',
				'DEVICE_ASSIGNATION_AGENT_DELETED',
				'GENERAL_TASK_CREATED',
				'GENERAL_TASK_DELETED',
				'GENERAL_TASK_COMPLETED',
				'GENERAL_TASK_UNCOMPLETED',
				'GENERAL_TASK_UPDATED',
				'CONTROL_TASK_CREATED',
				'CONTROL_TASK_DELETED',
				'CONTROL_TASK_COMPLETED',
				'CONTROL_TASK_UNCOMPLETED',
				'CONTROL_TASK_UPDATED',
				'RISK_TASK_CREATED',
				'RISK_TASK_DELETED',
				'RISK_TASK_COMPLETED',
				'RISK_TASK_UNCOMPLETED',
				'RISK_TASK_UPDATED',
				'CLOUD_FILE_USER_DISCONNECTED',
				'CLOUD_FILE_USER_CONNECTED',
				'DRATA_TO_DRATA_ENABLED',
				'DRATA_TO_DRATA_DISABLED',
				'AUTOPILOT_BACKGROUND_CHECK_LINKED_TO_PERSONNEL',
				'REQUIREMENT_INFO_EDITED',
				'FRAMEWORK_BASELINE_UPDATED',
				'COMPANY_NIST_AI_TRAINING_DATA_UPDATED',
				'NIST_AI_TRAINING_RESET',
				'CONTROL_APPROVAL_APPROVE_WITHOUT_DATELINE',
				'AP_INFRASTRUCTURE_FAILED_BACKUPS_ADDRESSED_IN_TIMELY_MANNER',
				'AP_AUTO_SCALE_SERVER_INSTANCES',
				'AP_INFRASTRUCTURE_CLOUD_DATA_MONITOR_CPU_LOAD',
				'AP_INFRASTRUCTURE_FAILED_BACKUP_ALERTS',
				'AP_INFRASTRUCTURE_CLOUDTRAIL_LOG_FILE_INTEGRITY',
				'POLICY_DETAILS_UPDATED',
				'RISK_SETTINGS_UPDATED',
				'AP_INFRASTRUCTURE_DAILY_BACKUP_JOB_STATUS_MONITORED',
				'AP_INFRASTRUCTURE_SQL_FREEABLE_MEMORY_MONITORED',
				'AP_CUSTOM_TEST',
				'AP_DRAFT_TEST',
				'USER_ROLE_RESTRICTED',
				'USER_ROLE_UNRESTRICTED',
				'CONTROL_APPROVAL_SCHEDULED',
				'CONTROL_APPROVAL_SCHEDULED_FAILED',
				'CONTROL_TEMPLATE_APPLIED',
				'CONTROL_INFORMATION_LINKED_ACROSS_OTHER_WORKSPACES',
				'CONTROL_INFORMATION_UNLINKED_FROM_OTHER_WORKSPACES',
				'FORCE_SYNC_ON_SOME',
				'USER_IDENTITY_ACCESS_REVIEW_LINK_UPDATED',
				'FRAMEWORK_SAQ_UPDATED',
				'SPECIAL_FORMER_PERSONNEL_ADDED',
				'AP_ENCRYPTION_IN_TRANSIT',
				'AP_EXCESSIVE_PRIVILEGES_ASSIGNED',
				'AP_EXTERNAL_EXPOSURE_OF_CLOUD_RESOURCES',
				'CONTROL_TEST_INSTANCE_DRAFT_TEST_CREATED',
				'CONTROL_TEST_INSTANCE_CUSTOM_TEST_EDITED',
				'CONTROL_TEST_INSTANCE_DRAFT_TEST_DELETED',
				'CONTROL_TEST_INSTANCE_DRAFT_TEST_PUBLISHED',
				'CONTROL_TEST_INSTANCE_DRAFT_TEST_LOGIC_EDITED',
				'HIPAA_TRAINING_UPDATED',
				'NIST_AI_TRAINING_UPDATED',
				'CONTROL_TEST_INSTANCE_PUBLISH_TEST_DELETED',
				'CODE_REPOSITORY_ADDED',
				'CODE_REPOSITORY_REMOVED',
				'CODE_REPOSITORY_SETTINGS_UPDATED',
				'AUTO_RESET_SETTING_UPDATED',
				'VENDOR_QUESTIONNAIRE_ANSWER_SAVED',
				'CUSTOM_FIELD_CREATED',
				'CUSTOM_FIELD_DELETED',
				'CUSTOM_FIELD_UPDATED',
				'CUSTOM_FIELD_PLACED',
				'CUSTOM_FIELD_UNPLACED',
				'CUSTOM_FIELD_SECTION_UPDATED',
				'CUSTOM_FORMULA_CALCULATED',
				'CUSTOM_FORMULA_CREATED',
				'CUSTOM_FORMULA_DELETED',
				'CUSTOM_FORMULA_UPDATED',
				'AP_INFRASTRUCTURE_IAM_PASSWORD_MINIMUM_LENGTH',
				'AP_INFRASTRUCTURE_BUCKET_ACCESS_LOGGING',
				'AP_INFRASTRUCTURE_RDS_MINIMUM_VERSION_UPGRADE',
				'AP_INFRASTRUCTURE_CMK_ROTATION',
				'AP_INFRASTRUCTURE_IAM_PASSWORD_REUSE',
				'VULNERABILITY_SLA_SETTING_CREATED',
				'VULNERABILITY_SLA_SETTING_UPDATED',
				'AP_VULNERABILITY_CRITICAL_ADDRESSED',
				'AP_VULNERABILITY_HIGH_ADDRESSED',
				'FINDING_EXCLUDED',
				'FINDING_INCLUDED',
				'PROVIDER_CONNECTION_ERROR',
				'RISKS_DOWNLOADED',
				'RISKS_FILTERED_VIEW_DOWNLOADED',
				'AP_INFRASTRUCTURE_IAM_ACCESS_KEY_ROTATION',
				'AP_INFRASTRUCTURE_MFA_FOR_ROOT_ACCOUNT',
				'AP_INFRASTRUCTURE_EBS_VOLUME_ENCRYPTION',
				'AP_INFRASTRUCTURE_HARDWARE_MFA_FOR_ROOT_ACCOUNT',
				'AP_INFRASTRUCTURE_VPC_FLOW_LOGGING',
				'AP_INFRASTRUCTURE_S3_HTTP_REQUEST_DENIED',
				'AP_INFRASTRUCTURE_IAM_GROUP_BASED_ACCESS_CONTROL',
				'AP_INFRASTRUCTURE_IAM_UNUSED_CREDENTIALS',
				'AP_INFRASTRUCTURE_CLOUD_TRAIL_LOGS_ENCRYPTED',
				'AP_INFRASTRUCTURE_IAM_PRINCIPLE_OF_LEAST_PRIVILEGE',
				'AP_INFRASTRUCTURE_SECURITY_GROUPS_RESTRICT_PUBLIC_RDP_ACCESS',
				'AP_INFRASTRUCTURE_S3_OBJECT_LEVEL_LOGGING_FOR_RW_EVENTS',
				'AP_INFRASTRUCTURE_EFS_ENCRYPTED_AT_REST',
				'AP_INFRASTRUCTURE_RDS_PUBLIC_ACCESS_RESTRICTED',
				'AP_INFRASTRUCTURE_VPC_DEFAULT_SECURITY_GROUPS_RESTRICT_ALL_TRAFFIC',
				'AP_INFRASTRUCTURE_ACLS_PUBLIC_REMOTE_ADMIN_ACCESS_RESTRICTED',
				'CUSTOMER_REQUEST_DETAILS_EDITED_MULTIPLE_WORKSPACES',
				'FRAMEWORK_AUDIT_DETAILS_EDITED_MULTIPLE_WORKSPACES',
				'AP_VULNERABILITY_CRITICAL_ADDRESSED_SNYK',
				'AP_VULNERABILITY_HIGH_ADDRESSED_SNYK',
				'AP_VULNERABILITY_CRITICAL_ADDRESSED_TENABLE_VULNERABILITY_MANAGEMENT',
				'AP_VULNERABILITY_HIGH_ADDRESSED_TENABLE_VULNERABILITY_MANAGEMENT',
				'AP_VULNERABILITY_CRITICAL_ADDRESSED_QUALYS',
				'AP_VULNERABILITY_HIGH_ADDRESSED_QUALYS',
				'AP_VULNERABILITY_CRITICAL_ADDRESSED_SEMGREP',
				'AP_VULNERABILITY_HIGH_ADDRESSED_SEMGREP',
				'AP_VULNERABILITY_CRITICAL_ADDRESSED_SENTINEL_ONE_VMS',
				'AP_VULNERABILITY_HIGH_ADDRESSED_SENTINEL_ONE_VMS',
				'AP_VULNERABILITY_CRITICAL_ADDRESSED_CROWDSTRIKE_FALCON_EXPOSURE_MANAGEMENT',
				'AP_VULNERABILITY_HIGH_ADDRESSED_CROWDSTRIKE_FALCON_EXPOSURE_MANAGEMENT',
				'AP_VULNERABILITY_CRITICAL_ADDRESSED_MS_DEFENDER',
				'AP_VULNERABILITY_HIGH_ADDRESSED_MS_DEFENDER',
				'EVIDENCE_BULK_DELETED',
				'CONTROL_EVIDENCE_DOWNLOADED',
				'AP_VULNERABILITY_CRITICAL_ADDRESSED_RAPID7_VMS',
				'AP_VULNERABILITY_HIGH_ADDRESSED_RAPID7_VMS',
				'AP_VULNERABILITY_CRITICAL_ADDRESSED_SENTINELONE_SINGULARITY_VULNERABILITY_MANAGEMENT',
				'AP_VULNERABILITY_HIGH_ADDRESSED_SENTINELONE_SINGULARITY_VULNERABILITY_MANAGEMENT',
				'AP_VULNERABILITY_CRITICAL_ADDRESSED_MS_DEFENDER_VMS',
				'AP_VULNERABILITY_HIGH_ADDRESSED_MS_DEFENDER_VMS',
				'AP_INFRASTRUCTURE_CLASSIC_LOAD_BALANCER_LATENCY_MONITORED',
				'AP_INFRASTRUCTURE_CLASSIC_LOAD_BALANCER_SERVER_ERRORS_MONITORED',
				'AP_INFRASTRUCTURE_APPLICATION_LOAD_BALANCER_UNHEALTHY_HOSTS_MONITORED',
				'AP_INFRASTRUCTURE_CLASSIC_LOAD_BALANCER_UNHEALTHY_HOSTS_MONITORED',
				'AP_INFRASTRUCTURE_APPLICATION_LOAD_BALANCER_SERVER_ERRORS_MONITORED',
				'AP_INFRASTRUCTURE_APPLICATION_LOAD_BALANCER_TARGET_RESPONSE_TIME_MONITORED',
				'AP_INFRASTRUCTURE_APPLICATION_LOAD_BALANCER_REDIRECTS_HTTP_TO_HTTPS',
				'AP_INFRASTRUCTURE_LAMBDA_ERROR_RATE_MONITORED',
				'AP_INFRASTRUCTURE_EC2_INSTANCES_IMDSV1_DISABLED',
				'AP_INFRASTRUCTURE_SECURITY_GROUPS_HTTP_ACCESS_RESTRICTED',
				'AP_INFRASTRUCTURE_DATABASE_WRITES_IO_MONITORED',
				'AP_INFRASTRUCTURE_DYNAMODB_POINT_IN_TIME_ENABLED',
				'CAC_CODE_REVIEW_REQUESTED',
				'EXCEPTION_WORKFLOW_CREATED',
				'EXCEPTION_WORKFLOW_DELETED',
				'EXCEPTION_WORKFLOW_UPDATED',
				'EXCEPTION_REQUEST_CREATED',
				'RISK_SET_ACTIVE',
				'RISK_ARCHIVED',
				'RISK_ADDED_FROM_LIBRARY',
				'NOTIFICATION_WORKFLOW_CREATED',
				'WORKFLOW_PUBLISHED',
				'WORKFLOW_UNPUBLISHED',
				'WORKFLOW_DELETED',
				'WORKFLOW_ARCHIVED',
				'WORKFLOW_RESTORED',
				'WORKFLOW_DRAFT_SAVED',
				'RISK_CLOSED',
				'ENTITLEMENT_ENABLED',
				'ENTITLEMENT_DISABLED',
				'PROVIDER_WORKSPACE_CONNECTION_CREATED',
				'PROVIDER_WORKSPACE_CONNECTION_REMOVED',
				'AP_INFRASTRUCTURE_LOG_ALERT_FOR_CREATE_POLICY_ASSIGNMENT',
				'AP_INFRASTRUCTURE_LOG_ALERT_FOR_DELETE_POLICY_ASSIGNMENT',
				'AP_INFRASTRUCTURE_NSG_SSH_PUBLIC_ACCESS_RESTRICTED',
				'AP_INFRASTRUCTURE_STORAGE_ACCOUNTS_ACCESSED_VIA_PRIVATE_ENDPOINTS',
				'AP_INFRASTRUCTURE_WEB_APP_REDIRECTS_HTTP_TRAFFIC_TO_HTTPS',
				'AP_INFRASTRUCTURE_LOG_ALERT_FOR_DELETE_PUBLIC_IP_ADDRESS',
				'AP_INFRASTRUCTURE_SQL_SERVERS_AUDITING',
				'AP_INFRASTRUCTURE_STORAGE_ACCOUNTS_SECURE_TLS_CONFIGURATION',
				'AP_INFRASTRUCTURE_LOG_ALERT_FOR_MANAGE_PUBLIC_IP_ADDRESS_RULE',
				'CUSTOM_DATA_RECORD_REMOVED',
				'AP_INFRASTRUCTURE_AUDIT_LOGS_ENABLED_FOR_EKS_CLUSTER',
				'AP_INFRASTRUCTURE_PUBLIC_ACCESS_TO_CLUSTERS_CONTROL_PLANE_IS_RESTRICTED',
				'AP_INFRASTRUCTURE_PRIVATE_ACCESS_TO_CLUSTERS_CONTROL_PLANE_IS_RESTRICTED',
				'AP_INFRASTRUCTURE_LOG_ALERT_FOR_MANAGE_NETWORK_SECURITY_GROUP',
				'AP_INFRASTRUCTURE_LOG_ALERT_FOR_DELETE_NETWORK_SECURITY_GROUP',
				'AP_INFRASTRUCTURE_LOG_ALERT_FOR_MANAGE_SECURITY_SOLUTION',
				'WORKFLOW_NOTIFICATION_SENT',
				'CUSTOM_RESOURCE_RECORD_CREATED',
				'RISK_MAPPED_TO_CONTROL',
				'RISK_UNMAPPED_FROM_CONTROL',
				'AP_VULNERABILITY_CRITICAL_ADDRESSED_ARNICA',
				'AP_VULNERABILITY_HIGH_ADDRESSED_ARNICA',
				'CUSTOM_RESOURCE_RECORD_UPDATED',
				'AP_INFRASTRUCTURE_LOG_ALERT_FOR_DELETE_SECURITY_SOLUTION',
				'AP_INFRASTRUCTURE_POSTGRESQL_DATABASE_SERVER_LOG_CHECKPOINTS',
				'NEW_REPORT',
				'MAPPED_TESTS_RESET_ON_CONTROL',
				'CUSTOM_RESOURCE_RECORD_REMOVED',
				'ARTIFACT_BULK_DELETED',
				'EVIDENCE_BULK_OWNER_UPDATE',
				'MAPPED_POLICIES_RESET_ON_CONTROL',
				'AP_VULNERABILITY_CRITICAL_ADDRESSED_AIKIDO',
				'AP_VULNERABILITY_HIGH_ADDRESSED_AIKIDO',
				'AP_VULNERABILITY_CRITICAL_ADDRESSED_WIZ_VMS',
				'AP_VULNERABILITY_HIGH_ADDRESSED_WIZ_VMS',
				'AP_VULNERABILITY_HIGH_ADDRESSED_WIZ_CODE',
				'AP_VULNERABILITY_CRITICAL_ADDRESSED_WIZ_CODE',
				'AP_INFRASTRUCTURE_LOG_ALERT_FOR_CREATE_OR_UPDATE_SQL_SERVER_FIREWALL_RULE',
				'AP_INFRASTRUCTURE_KEY_VAULTS_KEY_EXPIRATION',
				'AP_INFRASTRUCTURE_LOG_ALERT_FOR_DELETE_SQL_SERVER_FIREWALL_RULE',
				'AP_INFRASTRUCTURE_SQL_DATA_ENCRYPTION',
				'AP_VULNERABILITY_CRITICAL_ADDRESSED_MS_DEFENDER_VMS_GCC_HIGH',
				'AP_VULNERABILITY_HIGH_ADDRESSED_MS_DEFENDER_VMS_GCC_HIGH',
				'AP_VULNERABILITY_CRITICAL_ADDRESSED_ORCA_SECURITY',
				'AP_VULNERABILITY_HIGH_ADDRESSED_ORCA_SECURITY',
				'AP_VULNERABILITY_CRITICAL_ADDRESSED_UPWIND',
				'AP_VULNERABILITY_HIGH_ADDRESSED_UPWIND',
				'AP_VULNERABILITY_CRITICAL_ADDRESSED_GITLAB_VMS',
				'AP_VULNERABILITY_HIGH_ADDRESSED_GITLAB_VMS',
				'AP_MONGO_DB_ATLAS_SSL_CERTIFICATE_SSL_ENABLED',
				'POLICY_VERSION_STATUS_DRAFT_CREATED',
				'POLICY_VERSION_STATUS_DRAFT_FINALIZED',
				'POLICY_VERSION_APPROVED',
				'POLICY_VERSION_PUBLISHED',
				'POLICY_VERSION_MODIFIED_RESTARTED_APPROVAL',
				'POLICY_DELETED',
				'POLICY_VERSION_ALERT_CONFIGURED',
				'POLICY_VERSION_STATUS_DRAFT_DELETED',
				'POLICY_VERSION_AUTO_ACKNOWLEDGMENT',
				'POLICY_OWNER_UPDATED',
				'FRAMEWORK_ENABLED',
				'FRAMEWORK_DISABLED',
				'CONTROLS_DISABLED',
				'CONTROLS_ARCHIVED',
				'POLICY_RENEW_WITHOUT_UPDATE',
				'POLICY_VERSION_REQUEST_CHANGES',
				'POLICY_VERSION_MODIFIED_NO_REQUIRED_APPROVAL',
				'POLICY_VERSION_APPROVED_BY_APPROVER',
				'POLICY_VERSION_DRAFT_FINALIZED',
				'POLICY_VERSION_APPROVAL_SETTINGS_UPDATED',
				'FRAMEWORK_LEVEL_IMPACT_UPDATED',
				'POLICY_VERSION_APPROVED_BY_APPROVER_TIER',
				'POLICY_VERSION_APPROVAL_OVERRIDE',
				'REQUEST_MESSAGE_SENT',
				'REQUEST_STATUS_CHANGED',
				'POLICY_VERSION_STATUS_CANCEL_APPROVAL',
				'WORKSPACE_DELETED',
				'GENERAL_TASK_RECURRING_DELETED',
				'CONTROL_TASK_RECURRING_DELETED',
				'RISK_TASK_RECURRING_DELETED',
				'TASK_RECURRING_DELETED',
				'WORKFLOW_WEBHOOK_SENT',
				'VENDOR_SECURITY_REVIEW_STARTED',
				'VENDOR_SECURITY_REVIEW_COMPLETED',
				'VENDOR_SECURITY_REVIEW_APPROVAL_STATUS_CHANGED',
				'VENDOR_SOC_REPORT_REVIEW_STARTED',
				'VENDOR_SOC_REPORT_REVIEW_COMPLETED',
				'VENDOR_SOC_REPORT_REVIEW_APPROVAL_STATUS_CHANGED',
				'CONTROLS_UNARCHIVED',
				'SAFEBASE_SYNC_PENDING',
				'SAFEBASE_SYNC_ERROR',
				'SAFEBASE_SYNC_COMPLETE',
				'SAFEBASE_MIGRATION_PENDING',
				'SAFEBASE_MIGRATION_MIGRATED',
				'SAFEBASE_MIGRATION_ERROR',
				'SAFEBASE_MIGRATION_COMPLETE',
				'TRUST_CENTER_INGRESS_DENIED',
				'CONNECTION_IDP_RANKING_UPDATED',
				'MONITOR_FINDINGS_ZIP_GENERATED',
				'MONITOR_FINDINGS_CSV_GENERATED',
				'FILE_UPLOAD_SIZE_EXCEEDED',
				'PASSWORD_PROTECTED_FILE',
				'COMPANY_OPT_IN_AI',
				'RISK_REGISTER_CREATED',
				'RISK_REGISTER_UPDATED',
				'RISK_REGISTER_DELETED',
				'SAFEBASE_ONBOARDING_ERROR',
				'SAFEBASE_ONBOARDING_CONFLICT',
				'SAFEBASE_ONBOARDING_COMPLETED',
				'RISKS_MOVED_TO_REGISTER',
				'CONNECTION_HRIS_RANKING_UPDATED',
				'EVIDENCE_BULK_RENEWAL_DATE_UPDATE',
				'AGENTIC_INITIAL_ASSESSMENT_REVIEW_COMPLETED',
				'VENDOR_SECURITY_REVIEW_EXECUTIVE_SUMMARY_GENERATED',
				'VENDOR_RECURRING_SECURITY_REVIEW_STARTED',
				'AI_VERSION_COMPARISON_GENERATED',
				'BULK_IMPORTED_RISKS',
				'VENDOR_SECURITY_REVIEW_OBSERVATION_CREATED',
				'VENDOR_SECURITY_REVIEW_OBSERVATION_UPDATED',
				'VENDOR_SECURITY_REVIEW_OBSERVATION_DELETED',
				'VENDOR_SECURITY_REVIEW_INTERNAL_NOTE_CREATED',
				'VENDOR_SECURITY_REVIEW_INTERNAL_NOTE_UPDATED',
				'VENDOR_SECURITY_REVIEW_INTERNAL_NOTE_DELETED',
				'VENDOR_SECURITY_REVIEW_ASSESSMENT_AI_OVERRIDE',
				'VENDOR_SECURITY_REVIEW_TITLE_UPDATED',
				'BULK_IMPORTED_POLICY_ACKNOWLEDGMENTS',
				'VENDOR_FOLLOW_UP_QUESTIONNAIRE_SENT',
				'VENDOR_FOLLOW_UP_QUESTIONNAIRE_RESPONSE_RECEIVED',
				'ASSESSMENT_CRITERIA_CREATED',
				'ASSESSMENT_CRITERIA_UPDATED',
				'ASSESSMENT_CRITERIA_DELETED',
				'ASSESSMENT_CRITERIA_TRANSITIONED',
				'VENDOR_SECURITY_REVIEW_CREATED',
				'VENDOR_SECURITY_REVIEW_UPDATED',
				'VENDOR_SECURITY_REVIEW_DELETED',
				'VENDOR_SECURITY_REVIEW_TRANSITIONED',
				'VENDOR_SECURITY_REVIEW_QUESTIONNAIRE_CREATED',
				'VENDOR_SECURITY_REVIEW_QUESTIONNAIRE_UPDATED',
				'VENDOR_SECURITY_REVIEW_QUESTIONNAIRE_DELETED',
				'VENDOR_SECURITY_REVIEW_QUESTIONNAIRE_TRANSITIONED',
				'VENDOR_SECURITY_REVIEW_AGENT_WORKFLOW_CREATED',
				'VENDOR_SECURITY_REVIEW_AGENT_WORKFLOW_UPDATED',
				'VENDOR_SECURITY_REVIEW_AGENT_WORKFLOW_TRANSITIONED',
				'VENDOR_SECURITY_REVIEW_ASSESSMENT_CREATED',
				'VENDOR_SECURITY_REVIEW_ASSESSMENT_TRANSITIONED',
				'VENDOR_DOCUMENT_CREATED',
				'VENDOR_DOCUMENT_UPDATED',
				'EVIDENCE_EXCLUDED_FROM_REQUEST',
				'EVIDENCE_RE_INCLUDED_IN_REQUEST',
				'IDP_GROUP_ROLE_MAPPING_CREATED',
				'IDP_GROUP_ROLE_MAPPING_UPDATED',
				'AP_AWS_DB_CLUSTERS_INFRASTRUCTURE_DATA_ENCRYPTED',
				'AP_AWS_DB_INSTANCES_INFRASTRUCTURE_DATA_ENCRYPTED',
				'AP_AWS_ELASTICSEARCH_DOMAINS_INFRASTRUCTURE_DATA_ENCRYPTED',
				'AP_AWS_ELASTICACHE_CLUSTERS_INFRASTRUCTURE_DATA_ENCRYPTED',
				'AP_AWS_ELASTICACHE_REPLICATION_GROUPS_INFRASTRUCTURE_DATA_ENCRYPTED',
				'AP_GCP_SSL_CERTIFICATE_COMPANY_INFRASTRUCTURE_SSL_ENABLED',
				'AP_CLOUDFLARE_SSL_CERTIFICATE_COMPANY_INFRASTRUCTURE_SSL_ENABLED',
				'AP_AWS_SSL_CERTIFICATE_COMPANY_INFRASTRUCTURE_SSL_ENABLED',
				'AP_GCP_DB_INSTANCES_INFRASTRUCTURE_DATA_MULTI_AZ',
				'AP_GCP_REDIS_CACHES_INFRASTRUCTURE_DATA_MULTI_AZ',
				'AP_GCP_MEMCACHES_INFRASTRUCTURE_DATA_MULTI_AZ',
				'AP_AZURE_SSL_CERTIFICATE_COMPANY_INFRASTRUCTURE_SSL_ENABLED',
				'AP_AWS_DB_INSTANCES_INFRASTRUCTURE_DATA_MULTI_AZ',
				'AP_AWS_DB_CLUSTERS_INFRASTRUCTURE_DATA_MULTI_AZ',
				'AP_AWS_ELASTICACHE_CLUSTERS_INFRASTRUCTURE_DATA_MULTI_AZ',
				'AP_AWS_ELASTICACHE_REPLICATION_GROUPS_INFRASTRUCTURE_DATA_MULTI_AZ',
				'AP_AWS_ELASTICSEARCH_DOMAINS_INFRASTRUCTURE_DATA_MULTI_AZ',
				'CONTROL_PROVISIONED',
				'TEST_PROVISIONED',
				'VENDOR_QUESTIONNAIRE_REMINDER_SENT',
				'CONTROL_UNMAPPED_FROM_REQUEST',
				'AUDIT_CREATED',
				'AUDIT_STATUS_CHANGED',
				'AUDIT_DELETED',
				'AUDIT_PRE_AUDIT_PACKAGE_CONFIG_UPDATED',
				'WORKOS_CONNECTION_DELETED',
				'CONNECTION_SSO_DISABLED',
				'IDP_ADMIN_MISMATCH_RESOLVED',
				'IDP_ADMIN_MISMATCH_SELF_RESOLVED',
				'IDP_ADMIN_MISMATCH_STEP_COMPLETED',
				'IDP_DOMAINS_SYNC_STEP_COMPLETED',
				'IDP_GROUPS_SYNC_STEP_COMPLETED',
				'BACKGROUND_CHECK_OUT_OF_SCOPE',
				'BACKGROUND_CHECK_IN_SCOPE',
				'VENDOR_STATUS_UPDATED',
				'VENDOR_BULK_ACTION_PERFORMED',
				'VENDOR_CUSTOM_FIELDS_UPDATED',
				'VENDOR_DISCOVERED_DISMISSED',
				'VENDORS_DISCOVERED_BULK_DISMISSED',
				'VENDOR_SETTINGS_SSO_UPDATED',
				'VENDOR_REVIEW_PERIOD_UPDATED',
				'VENDOR_EMAIL_TEMPLATE_UPDATED',
				'VENDOR_CRITERIA_PREVIEW_UPDATED',
				'VENDOR_AGENTIC_RECURRING_REVIEWS_TOGGLED',
				'VENDOR_TYPES_UPDATED',
				'VENDOR_CRITERIA_RESET',
				'VENDOR_CRITERIA_BULK_DELETED',
				'VENDOR_SECURITY_REVIEW_DOCUMENT_ADDED',
				'VENDOR_SECURITY_REVIEW_DOCUMENT_DELETED',
				'VENDOR_SECURITY_REVIEW_ASSESSMENT_STATUS_CHANGED',
				'QUESTIONNAIRE_SENT_DELETED',
				'QUESTIONNAIRE_SUMMARY_GENERATION_REQUESTED',
				'QUESTIONNAIRE_SUMMARY_FEEDBACK_SUBMITTED',
				'MONITOR_TEST_STOPPED',
				'MONITOR_TEST_DETAILS_UPDATED',
				'MONITOR_TICKET_LINKED',
				'MONITOR_TEST_STATUS_UPDATED',
				'CONTROL_TEST_INSTANCE_EXCLUSION_REASON_UPDATED',
				'MONITOR_EXCLUSIONS_BULK_REINCLUDED',
				'MONITOR_CODEBASE_EXCLUSIONS_REASONS_BULK_UPDATED',
				'ACCESS_REVIEW_PERIOD_UPDATED',
				'ACCESS_REVIEW_APPLICATION_CHANGES_REQUESTED',
				'ACCESS_REVIEW_PERIOD_NOTE_CREATED',
				'ACCESS_REVIEW_PERIOD_NOTE_UPDATED',
				'ACCESS_REVIEW_PERIOD_NOTE_DELETED',
				'ACCESS_REVIEW_USER_NOTE_CREATED',
				'ACCESS_REVIEW_APPLICATION_CREATED_MANUAL',
				'ACCESS_REVIEW_APPLICATION_UPDATED',
				'ACCESS_REVIEW_APPLICATION_DELETED',
				'ACCESS_REVIEW_EVIDENCE_UNLINKED',
				'ACCESS_REVIEW_USERS_BULK_IMPORTED',
				'ACCESS_REVIEW_USER_TICKET_UNLINKED',
				'TICKET_AUTOMATION_RULE_CREATED',
				'TICKET_AUTOMATION_RULE_UPDATED',
				'TICKET_AUTOMATION_RULE_DELETED',
				'OSINT_REPORT_REQUESTED',
				'OSINT_REPORT_COMPLETED',
				'OSINT_REPORT_FAILED',
				'OSINT_REPORT_CANCELLED',
				'USER_LANGUAGE_UPDATED',
				'USER_FEATURE_GROUP_TOGGLED',
				'USER_FEATURE_VALUE_UPDATED',
				'COMPANY_LANGUAGE_UPDATED',
				'AUDIT_REQUEST_DCF_AUTO_MAPPED',
				'AUDIT_REQUEST_DCF_MAPPING_ACCEPTED',
				'AUDIT_REQUEST_DCF_MAPPINGS_BULK_ACCEPTED',
				'AUDIT_STARTED',
				'WORKSPACE_SCOPE_UPDATED',
				'WORKSPACE_SCOPE_ORPHANED_GROUPS_REMOVED',
				'AUDIT_REQUESTS_BULK_CREATED',
				'CONTROL_CUSTOM_FIELDS_SUBMITTED',
				'CONTROL_SUGGESTION_ACTIONED',
				'CONTROL_SUGGESTIONS_BULK_ACTIONED',
				'CONTROL_TICKET_LINKED',
				'REQUIREMENT_SUGGESTION_ACTIONED',
				'REQUIREMENT_SUGGESTIONS_BULK_ACTIONED',
				'MONITOR_ERRORED_ITEM_EXCLUSION_CREATED',
				'MONITOR_ERRORED_ITEM_EXCLUSION_REVOKED',
				'VENDOR_TYPE_CREATED',
				'VENDOR_TYPE_DELETED',
				'BULK_IMPORTED_EVIDENCE',
				'AP_VULNERABILITY_CRITICAL_ADDRESSED_SOCKET',
				'AP_VULNERABILITY_HIGH_ADDRESSED_SOCKET',
				'POLICY_LANGUAGE_SETTING_ENABLED',
				'POLICY_LANGUAGE_SETTING_DISABLED',
				'POLICY_LANGUAGE_ADDED',
				'POLICY_LANGUAGE_REMOVED',
				'POLICY_LANGUAGE_DEFAULT_UPDATED',
				'AUDIT_REQUEST_EVIDENCE_VERDICT_OVERRIDDEN',
				'AUDIT_REQUEST_EVIDENCE_ACCEPTED_RESULT_REPLACED',
				'AUDIT_REQUEST_EVIDENCE_ACCEPTED_RESULT_AUTO_REPLACED',
				'SELF_SERVICE_CHECKOUT_INITIATED',
				'FRAMEWORK_PURCHASED',
				'USER_IDENTITY_SOFT_DELETED',
				'USER_IDENTITY_RESTORED',
				'WEBHOOK_SUBSCRIPTION_CREATED',
				'WEBHOOK_SUBSCRIPTION_UPDATED',
				'WEBHOOK_SUBSCRIPTION_DELETED',
				'WEBHOOK_SUBSCRIPTION_SECRET_ROTATED',
				'DOMAIN_CHANGE_VERIFICATION_SENT',
				'DOMAIN_CHANGE_VERIFICATION_PASSED',
				'DOMAIN_CHANGE_VERIFICATION_FAILED',
				'DOMAIN_CHANGED',
				'DOMAIN_CHANGE_CONNECTIONS_DISCONNECTED',
				'DOMAIN_CHANGE_CONNECTIONS_RECONNECTED',
				'DOMAIN_CHANGE_FAILED',
				'DOMAIN_CHANGE_STARTED',
				'DOMAIN_CHANGE_CONNECTIONS_TORN_DOWN',
				'AUDIT_REQUEST_DELETED',
				'AUDITHUB_REQUEST_MESSAGE_UPDATED',
				'AUTOPILOT_USER_CREATED_ROLE',
				'AUDIT_REQUEST_DCF_MAPPING_REJECTED',
				'AUDIT_REQUEST_DCF_SUGGESTIONS_GENERATED',
				'AUDIT_REQUEST_DCF_MAPPINGS_BULK_REJECTED',
				'POLICY_CONTROL_SUGGESTION_IGNORED',
				'IDP_GROUP_ROLE_MAPPING_REMOVED',
				'TICKET_ROUTING_CREATED',
				'TICKET_ROUTING_UPDATED',
				'TICKET_ROUTING_DELETED',
				'AI_RECOMMENDATION_SETTINGS_UPDATED',
				'CONTROL_EFFECTIVENESS_WINDOW_UPDATED',
				'AUDIT_DOCUMENT_UPLOADED',
				'AUDIT_DOCUMENT_DELETED',
				'THOROPASS_LOGIN_LINK_MINTED',
				'AUDIT_DOCUMENTS_DOWNLOADED',
				'VENDOR_CATALOG_RECORD_MERGED',
				'COMPANY_OPT_IN_DRATA_AI_BETA',
				'AP_INFRASTRUCTURE_AUTO_SCALING',
				'AP_INFRASTRUCTURE_BACKUP_RETENTION',
				'AP_INFRASTRUCTURE_TDE_ENABLED',
				'AP_INFRASTRUCTURE_VERSIONING_ENABLED',
				'AP_INFRASTRUCTURE_ZONE_REDUNDANCY',
				'AP_INFRASTRUCTURE_LOGGING_ENABLED',
				'AP_INFRASTRUCTURE_TLS_VERSION',
				'AP_INFRASTRUCTURE_VPC_CONFIGURATION',
				'AP_INFRASTRUCTURE_ENCRYPTION_IN_TRANSIT',
				'AP_INFRASTRUCTURE_SECURITY_GROUPS',
				'AP_INFRASTRUCTURE_BROAD_NETWORK_ACCESS_PATTERNS',
				'AP_INFRASTRUCTURE_PUBLIC_ACCESS_RESTRICTED',
				'AP_INFRASTRUCTURE_DENY_BY_DEFAULT',
				'AP_INFRASTRUCTURE_AUTOMATIC_SOFTWARE_UPDATES',
				'AP_INFRASTRUCTURE_LOG_INTEGRITY',
				'AP_INFRASTRUCTURE_TLS_CIPHERS',
				'AP_INFRASTRUCTURE_WAF_ENABLED',
				'AP_INFRASTRUCTURE_AUTOMATED_BACKUPS',
				'AP_INFRASTRUCTURE_SECURE_API_VERSION',
				'AP_INFRASTRUCTURE_LOG_RETENTION',
				'AP_INFRASTRUCTURE_DISABLE_DEFAULT_ACCOUNTS',
				'FRAMEWORK_CONTROL_MAPPING_RESET',
				'MAPPED_CONTROLS_RESET_ON_REQUIREMENT',
				'MAPPED_REQUIREMENTS_RESET_ON_CONTROL',
				'AUTOPILOT_USER_DELETED_ROLE',
				'AP_INFRASTRUCTURE_BROAD_POLICY_ACCESS_PATTERNS',
				'AP_INFRASTRUCTURE_RBAC',
				'AP_INFRASTRUCTURE_RUNTIME_CONFIGURATION',
				'AP_INFRASTRUCTURE_TAGGING',
				'AP_INFRASTRUCTURE_DELETION_PROTECTION',
				'AP_INFRASTRUCTURE_DATA_RETENTION',
				'AP_INFRASTRUCTURE_KEY_ROTATION',
				'AP_INFRASTRUCTURE_SECRET_ROTATION',
				'TICKET_DOWNLOAD',
				'AP_INFRASTRUCTURE_AUTOMATIC_REPAIRS',
				'AP_INFRASTRUCTURE_CONNECTION_DRAINING',
				'AP_INFRASTRUCTURE_HIGH_AVAILABILITY',
				'AP_INFRASTRUCTURE_POLICY_BASED_ACCESS_CONTROL',
				'AP_AWS_IAM_USERS_COMPANY_INFRASTRUCTURE_MFA_ENABLED',
				'AP_SUPABASE_DATABASE_SSL_ENFORCED',
				'AP_SUPABASE_PUBLIC_TABLES_ROW_LEVEL_SECURITY_ENABLED',
				'AP_CLOUDFLARE_ZONES_STRONG_TLS_ENFORCED',
				'AP_VERCEL_PROJECTS_DEPLOYMENT_PROTECTION_ENABLED',
				'AP_VERCEL_PROJECTS_ENVIRONMENTS_SEPARATED',
				'AP_FLY_IO_VOLUMES_ENCRYPTED',
				'AP_FLY_IO_VOLUMES_DAILY_SNAPSHOTS_ENABLED',
				'AP_RAILWAY_DATABASE_VOLUMES_BACKUP_SCHEDULE_CONFIGURED',
				'AP_SENTRY_PROJECT_ALERTING',
				'AP_SENTRY_ORGANIZATION_2FA',
			])
			.optional(),
		source: z
			.enum([
				'APP',
				'AUTOPILOT',
				'PUBLIC_API',
				'VENDOR_QUESTIONNAIRE',
				'SCHEDULED',
				'WORKFLOW',
				'DRATA_POLICY',
				'AUDIT_AGENT',
				'DRATA_MIGRATION',
			])
			.optional(),
		category: z
			.enum([
				'AUTOPILOT',
				'AGENT',
				'POLICY',
				'PERSONNEL',
				'REPORT',
				'VENDOR',
				'ASSET',
				'COMPANY',
				'ASSESSMENT',
				'AUDIT',
				'MONITOR',
				'USER',
				'CONNECTION',
				'GRC',
				'MDM',
				'QUESTIONNAIRE',
				'DEVICE',
				'TRUST_PAGES',
				'TRUST_CENTER_PRIVATE_ACCESS',
				'RISK',
				'COMPANY_NOTIFICATION',
				'CUSTOM_FRAMEWORKS',
				'MULTIPLE_PRODUCT_SUPPORT',
				'PUBLIC_API_KEY',
				'SERVICE_PROVIDER',
				'TASK',
				'AUTOPILOT_RECIPE_SCHEDULE',
				'RESYNC',
				'EVIDENCE',
				'AUTOPILOT_RECIPE',
				'ACCESS_REVIEW',
				'DOCUMENT_SCANNED',
				'CLOUD_STORAGE',
				'VENDOR_PROFILE',
				'CODEBASE',
				'EXCEPTION_MANAGEMENT',
				'WORKFLOWS',
				'CUSTOM_CONNECTION',
				'TRUST_CENTER_REPORTS',
				'OUTBOUND_WEBHOOKS',
				'SAFEBASE_MIGRATION',
				'TRUST_ACCESS_REQUEST',
				'SAFEBASE_ONBOARDING',
			])
			.optional(),
		connectionId: z.number().optional(),
		userId: z.number().optional(),
		workspaceId: z.number().optional(),
		createdAtStartDate: z.string().min(1).optional(),
		createdAtEndDate: z.string().min(1).optional(),
	}),
	'events.get': z.strictObject({
		eventId: z.union([pathId, z.number().int().nonnegative()]),
		cursor: z.string().min(1).optional(),
		size: z.number().min(1).max(500).optional(),
		sort: z.enum(['createdAt', 'updatedAt']).optional(),
		sortDir: z.enum(['ASC', 'DESC']).optional(),
		'expand[]': z
			.array(
				z.enum([
					'connection',
					'issues',
					'metadata',
					'testId',
					'testName',
					'user',
				]),
			)
			.optional(),
	}),
	'evidenceLibrary.list': z.strictObject({
		workspaceId: z.union([z.number().min(1), z.string().regex(/^\d+$/)]),
		cursor: z.string().min(1).optional(),
		size: z.number().min(1).max(500).optional(),
		sort: z.enum(['createdAt', 'updatedAt']).optional(),
		sortDir: z.enum(['ASC', 'DESC']).optional(),
		includeTotalCount: z.boolean().optional(),
		'expand[]': z
			.array(z.enum(['user', 'controls', 'renewalSchemaAndVersions']))
			.optional(),
		name: z.string().min(1).optional(),
		'statuses[]': z
			.array(
				z.enum([
					'NEEDS_ARTIFACT',
					'ERROR',
					'READY',
					'EXPIRING_SOON',
					'EXPIRED',
					'NEEDS_SOURCE',
					'NEEDS_ATTENTION',
				]),
			)
			.optional(),
	}),
	'evidenceLibrary.get': z.strictObject({
		workspaceId: z.union([z.number().min(1), z.string().regex(/^\d+$/)]),
		evidenceLibraryId: z.union([z.number().min(1), z.string().regex(/^\d+$/)]),
		'expand[]': z
			.array(z.enum(['user', 'controls', 'renewalSchemaAndVersions']))
			.optional(),
	}),
	'evidence.list': z.strictObject({
		workspaceId: z.union([z.number().min(1), z.string().regex(/^\d+$/)]),
		cursor: z.string().min(1).optional(),
		size: z.number().min(1).max(500).optional(),
		sort: z.enum(['createdAt', 'updatedAt']).optional(),
		sortDir: z.enum(['ASC', 'DESC']).optional(),
		'expand[]': z.array(z.enum(['owners', 'artifacts', 'controls'])).optional(),
		name: z.string().min(1).optional(),
		'ownerIds[]': z.array(z.number()).optional(),
		'frameworkIds[]': z.array(z.number()).optional(),
		'evidenceStatuses[]': z
			.array(
				z.enum([
					'NEEDS_ARTIFACT',
					'EXPIRED',
					'EXPIRING_SOON',
					'TEST_ERROR',
					'TEST_FAILED',
					'READY',
					'TEST_PASSED',
					'TEST_UNUSED',
					'TEST_DISABLED',
					'TEST_DELETED',
				]),
			)
			.optional(),
		'artifactTypes[]': z
			.array(
				z.enum([
					'URL',
					'S3_FILE',
					'TICKET_PROVIDER',
					'NONE',
					'GOOGLE_DRIVE',
					'ONE_DRIVE',
					'BOX',
					'DROPBOX',
					'SHARE_POINT',
					'TEST_RESULT',
				]),
			)
			.optional(),
	}),
	'evidence.get': z.strictObject({
		workspaceId: z.union([z.number().min(1), z.string().regex(/^\d+$/)]),
		evidenceId: z.union([z.number().min(1), z.string().regex(/^\d+$/)]),
		'expand[]': z.array(z.enum(['owners', 'artifacts', 'controls'])).optional(),
	}),
	'frameworks.list': z.strictObject({
		workspaceId: z.union([z.number(), z.string().regex(/^\d+$/)]),
		cursor: z.string().min(1).optional(),
		size: z.number().min(1).max(500).optional(),
		sort: z.enum(['createdAt', 'updatedAt']).optional(),
		sortDir: z.enum(['ASC', 'DESC']).optional(),
		includeTotalCount: z.boolean().optional(),
		name: z.string().min(1).optional(),
		excludeIds: z.array(z.number()).optional(),
		isReady: z.boolean().optional(),
		isEnabled: z.boolean().optional(),
	}),
	'frameworks.listRequirements': z.strictObject({
		workspaceId: z.union([z.number(), z.string().regex(/^\d+$/)]),
		frameworkId: z.union([z.number(), z.string().regex(/^\d+$/)]),
		cursor: z.string().min(1).optional(),
		size: z.number().min(1).max(500).optional(),
		sort: z.enum(['createdAt', 'updatedAt']).optional(),
		sortDir: z.enum(['ASC', 'DESC']).optional(),
		includeTotalCount: z.boolean().optional(),
		'expand[]': z
			.array(z.enum(['controls', 'customFields', 'framework']))
			.optional(),
		isReady: z.boolean().optional(),
		isInScope: z.boolean().optional(),
		excludeIds: z.array(z.number()).optional(),
	}),
	'frameworks.listRequirementControls': z.strictObject({
		workspaceId: z.union([z.number(), z.string().regex(/^\d+$/)]),
		frameworkId: z.union([z.number(), z.string().regex(/^\d+$/)]),
		requirementId: z.union([z.number(), z.string().regex(/^\d+$/)]),
		cursor: z.string().min(1).optional(),
		size: z.number().min(1).max(500).optional(),
		sort: z.enum(['createdAt', 'updatedAt']).optional(),
		sortDir: z.enum(['ASC', 'DESC']).optional(),
		includeTotalCount: z.boolean().optional(),
	}),
	'groups.list': z.strictObject({
		cursor: z.string().min(1).optional(),
		size: z.number().min(1).max(500).optional(),
		sort: z.enum(['createdAt', 'updatedAt']).optional(),
		sortDir: z.enum(['ASC', 'DESC']).optional(),
		includeTotalCount: z.boolean().optional(),
		q: z.string().min(1).optional(),
	}),
	'infrastructureUserIdentities.list': z.strictObject({
		workspaceId: z.union([z.number(), z.string().regex(/^\d+$/)]),
		cursor: z.string().min(1).optional(),
		size: z.number().min(1).max(500).optional(),
		sort: z.enum(['createdAt', 'updatedAt']).optional(),
		sortDir: z.enum(['ASC', 'DESC']).optional(),
		includeTotalCount: z.boolean().optional(),
		'expand[]': z
			.array(z.enum(['user', 'serviceAccountDesignator', 'connection']))
			.optional(),
		identityId: z.string().min(1).optional(),
		username: z.string().min(1).optional(),
		email: z.string().min(1).optional(),
		clientType: z
			.enum([
				'GOOGLE',
				'OKTA',
				'MICROSOFT_365',
				'AWS',
				'GCP',
				'AZURE',
				'HEROKU',
				'GITHUB',
				'GITLAB',
				'BITBUCKET',
				'SHORTCUT',
				'JIRA',
				'ASANA',
				'GUSTO',
				'KARMACHECK',
				'GITHUB_ISSUES',
				'RIPPLING',
				'CERTN',
				'MERGEDEV_ADP_WORKFORCE_NOW',
				'MERGEDEV_BAMBOO_HR',
				'MERGEDEV_HR_PARTNER',
				'MERGEDEV_HI_BOB',
				'MERGEDEV_HUMAANS',
				'MERGEDEV_PERSONIO',
				'MERGEDEV_SAGE',
				'DIGITAL_OCEAN',
				'MERGEDEV_KALLIDUS',
				'MERGEDEV_TRINET',
				'MERGEDEV_TRINET_HR',
				'MERGEDEV_FRESHTEAM',
				'MERGEDEV_SAP_SUCCESSFACTORS',
				'TRELLO',
				'GITLAB_ISSUES',
				'MERGEDEV_JUSTWORKS',
				'LINEAR',
				'PIVOTAL_TRACKER',
				'WORK_OS',
				'MERGEDEV_PAYLOCITY',
				'MONGO_DB_ATLAS',
				'TARGET_PROCESS',
				'CLICKUP',
				'CHECKR',
				'MERGEDEV_WORKDAY',
				'ZOHO',
				'CLOUDFLARE',
				'JAMF',
				'AZURE_BOARDS',
				'AZURE_REPOS',
				'MERGEDEV_HR_CLOUD',
				'INTUNE',
				'OKTA_IDENTITY',
				'GOODHIRE',
				'KANDJI',
				'AWS_CODECOMMIT',
				'FIBERY',
				'CURRICULA',
				'JUMPCLOUD',
				'HEXNODE_UEM',
				'RIPPLING_MDM',
				'AWS_ORG_UNITS',
				'KNOWBE4',
				'MERGEDEV_UKG_PRO',
				'MERGEDEV_UKG_READY',
				'DATADOG',
				'SLACK',
				'DOCUSIGN',
				'MICROSOFT_TEAMS',
				'AWS_INSPECTOR',
				'MERGEDEV_ONELOGIN',
				'MERGEDEV_JUMPCLOUD',
				'CONFLUENCE',
				'WORKSPACE_ONE',
				'NEW_RELIC',
				'MERGEDEV_SERVICENOW',
				'RAPID7',
				'MERGEDEV_AHA',
				'MERGEDEV_BASECAMP',
				'MERGEDEV_BITBUCKET',
				'MERGEDEV_FRESHDESK',
				'MERGEDEV_FRESHSERVICE',
				'MERGEDEV_HEIGHT',
				'MERGEDEV_HIVE',
				'MERGEDEV_TEAMWORK',
				'MERGEDEV_WRIKE',
				'MERGEDEV_ZENDESK',
				'CSV_IDP',
				'APIDECK',
				'AWS_GOV_CLOUD',
				'SENTINEL_ONE',
				'MERGEDEV_NAMELY',
				'MERGEDEV_INSPERITY_PREMIER',
				'MERGEDEV_DAYFORCE',
				'MERGEDEV_ALEXISHR',
				'MERGEDEV_BREATHE',
				'MERGEDEV_CHARLIE',
				'MERGEDEV_CHARTHOP',
				'MERGEDEV_DEEL',
				'MERGEDEV_FACTORIAL',
				'MERGEDEV_INTELLIHR',
				'MERGEDEV_KEKA',
				'MERGEDEV_LUCCA',
				'MERGEDEV_OFFICIENT',
				'MERGEDEV_PAYCHEX',
				'MERGEDEV_PEOPLE_HR',
				'MERGEDEV_OYSTERHR',
				'MERGEDEV_PAYCOR',
				'HUBSPOT',
				'ZOOM',
				'AUTH0',
				'SENTRY',
				'ZAPIER',
				'SNOWFLAKE',
				'MIRO',
				'MERGEDEV_EMPLOYMENT_HERO',
				'SEGMENT',
				'WIZ',
				'XERO',
				'GITHUB_CODE',
				'ATLASSIAN',
				'PAGER_DUTY',
				'STACKONE_SMARTRECRUITERS',
				'STACKONE_TEAMTAILOR',
				'CROWDSTRIKE',
				'GITHUB_ENTERPRISE',
				'NOTION',
				'STACKONE_KLAVIYO',
				'STACKONE_LASTPASS',
				'STACKONE_LEAPSOME',
				'STACKONE_LEVER',
				'STACKONE_ORACLEHCM',
				'STACKONE_PINPOINT',
				'STACKONE_PIPEDRIVE',
				'STACKONE_RECRUITEE',
				'STACKONE_WEBEX',
				'STACKONE_WORKABLE',
				'STACKONE_ZELT',
				'STACKONE_BITWARDEN',
				'STACKONE_SALESLOFT',
				'STACKONE_DIXA',
				'STACKONE_FRESHSALES',
				'STACKONE_CANVA',
				'STACKONE_GREENHOUSE',
				'STACKONE_ASHBY',
				'STACKONE_ATTIO',
				'STACKONE_CONTENTFUL',
				'COVERDASH',
				'MERGEDEV_FRONT',
				'SALESFORCE',
				'STACKONE_ELASTIC',
				'STACKONE_RENDER',
				'STACKONE_TERRAFORM',
				'STACKONE_DOMO',
				'STACKONE_ENVOY',
				'STACKONE_SCALEWAY',
				'STACKONE_JETBRAINS',
				'STACKONE_FIVETRAN',
				'STACKONE_INTERCOM',
				'STACKONE_AUTODESK',
				'GITHUB_ACTIONS',
				'AZURE_ORG_UNITS',
				'MICROSOFT_365_GCC_HIGH',
				'STACKONE_AIRCALL',
				'STACKONE_15FIVE',
				'STACKONE_ROLLBAR',
				'STACKONE_EGNYTE',
				'STACKONE_QLIK',
				'STACKONE_BULLHORN',
				'STACKONE_OPENVPN',
				'STACKONE_SOPHOS',
				'STACKONE_MEISTERTASK',
				'STACKONE_TALENTLMS',
				'STACKONE_ONEFLOW',
				'STACKONE_RING_CENTRAL',
				'STACKONE_ARTICULATE',
				'STACKONE_DIALPAD',
				'STACKONE_TABLEAU',
				'AZURE_DEVOPS',
				'STACKONE_1PASSWORD',
				'STACKONE_MIXPANEL',
				'STACKONE_SONARCLOUD',
				'STACKONE_TWILIO',
				'STACKONE_ANSIBLE',
				'STACKONE_LATTICE',
				'STACKONE_WEBFLOW',
				'STACKONE_LACEWORK',
				'STACKONE_DATABRICKS',
				'STACKONE_IFS',
				'STACKONE_TRAVISCI',
				'STACKONE_MATILLIONETL',
				'STACKONE_OPTIMIZELY',
				'UAR_CSV',
				'STERLING',
				'HIRERIGHT',
				'VETTY',
				'MERGEDEV_CYBERARK',
				'SALESFORCE_UAR',
				'GOOGLE_ADMIN_CONSOLE',
				'VERCEL',
				'STACKONE_DUO',
				'STACKONE_GONG',
				'STACKONE_IRONCLAD',
				'STACKONE_SCORO',
				'STACKONE_TEAMVIEWER_REMOTE',
				'STACKONE_SPOTDRAFT',
				'STACKONE_SPENDESK',
				'STACKONE_SENDGRID',
				'STACKONE_SMARTSHEET',
				'STACKONE_CHECKMK',
				'LEEN_TENABLE',
				'LEEN_QUALYS',
				'LEEN_SEMGREP',
				'LEEN_SNYK',
				'LEEN_CROWDSTRIKE_VMS',
				'LEEN_MS_DEFENDER_VMS',
				'LEEN_SENTINELONE_VMS',
				'GITLAB_ON_PREM',
				'CUSTOM',
				'LEEN_RAPID7_VMS',
				'BAMBOO_HR',
				'GITLAB_ISSUES_ON_PREM',
				'GITHUB_ISSUES_ENTERPRISE',
				'BITBUCKET_CODE',
				'LEEN_ARNICA',
				'STACKONE_NETLIFY',
				'STACKONE_OPENAI',
				'KOLIDE',
				'MERGEDEV_JIRA_DATA_CENTER',
				'MERGEDEV_PINGONE',
				'GOOGLE_ADMIN_CONSOLE_OAUTH',
				'GOOGLE_OAUTH',
				'STACKONE_ANTHROPIC',
				'INTUNE_GCC_HIGH',
				'STACKONE_DROPBOX',
				'STACKONE_DROPBOX_SIGN',
				'STACKONE_HARVEST',
				'STACKONE_KAMELEOON',
				'STACKONE_MAKE',
				'STACKONE_RETOOL',
				'STACKONE_TOGGL',
				'STACKONE_BOX',
				'MERGEDEV_ZOHO_PEOPLE',
				'MERGEDEV_ZOHO_DESK',
				'LEEN_WIZ_VMS',
				'LEEN_WIZ_CODE',
				'LEEN_AIKIDO',
				'MERGEDEV_LATTICE_HRIS',
				'MERGEDEV_DARWINBOX',
				'MERGEDEV_PAYCOM',
				'AZURE_GCC_HIGH',
				'AZURE_MG_GCC_HIGH',
				'STACKONE_EASY_LLAMA',
				'MERGEDEV_LEAPSOME',
				'CUSTOM_XFA',
				'LEEN_MS_DEFENDER_VMS_GCC_HIGH',
				'STACKONE_CORNERSTONE',
				'STACKONE_DOCEBO',
				'STACKONE_GO1',
				'STACKONE_LINKEDIN_LEARNING',
				'STACKONE_SAP_LEARNING',
				'STACKONE_WORKDAY_LEARNING',
				'STACKONE_360LEARNING',
				'STACKONE_BRAINIER',
				'STACKONE_COURSERA',
				'STACKONE_XYLEME',
				'STACKONE_INFOSEC',
				'STACKONE_PEOPLE_FLUENT',
				'STACKONE_UDEMY',
				'AIKIDO',
				'AZURE_ENTRA_ID',
				'GOOGLE_CLOUD_IDENTITY',
				'HYPERCOMPLY',
				'INTRUDER',
				'IRIS_AI',
				'JIT',
				'TINES',
				'TORQ',
				'TRAY',
				'SWIF',
				'LEEN_ORCA_SECURITY',
				'ZIP',
				'CUSTOM_MDM',
				'LEEN_UPWIND',
				'WORK_OS_SCIM',
				'LEEN_GITLAB_VMS',
				'NINJAONE_MDM',
				'FIELDGUIDE',
				'OKTA_OAUTH',
				'IRONCLAD_VENDOR',
				'CUSTOM_HRIS',
				'RAMP',
				'TROPIC_VENDOR',
				'AZURE_BOARDS_ENTRA',
				'AZURE_REPOS_ENTRA',
				'AZURE_DEVOPS_ENTRA',
				'CERTN_CENTRIC',
				'ZINC',
				'DATAGRAIL',
				'LEEN_SOCKET',
				'VENDOR_CSV_UPLOAD',
				'VENDOR_PUBLIC_API',
				'X_ANALYTICS',
				'THOROPASS',
			])
			.optional(),
		connectionId: z.number().optional(),
	}),
	'infrastructureUserIdentities.get': z.strictObject({
		workspaceId: z.union([z.number(), z.string().regex(/^\d+$/)]),
		identityId: z.union([z.number(), z.string().regex(/^\d+$/)]),
		'expand[]': z
			.array(z.enum(['user', 'serviceAccountDesignator', 'connection']))
			.optional(),
	}),
	'infrastructureUserIdentities.listActions': z.strictObject({
		workspaceId: z.union([z.number(), z.string().regex(/^\d+$/)]),
		identityId: z.union([z.number(), z.string().regex(/^\d+$/)]),
	}),
	'inherentRisk.getClassification': z.strictObject({
		vendorId: z.union([z.number(), z.string().regex(/^\d+$/)]),
	}),
	'inherentRisk.getRules': z.strictObject({}),
	'versionControlUserIdentities.list': z.strictObject({
		workspaceId: z.union([z.number(), z.string().regex(/^\d+$/)]),
		cursor: z.string().min(1).optional(),
		size: z.number().min(1).max(500).optional(),
		sort: z.enum(['createdAt', 'updatedAt']).optional(),
		sortDir: z.enum(['ASC', 'DESC']).optional(),
		includeTotalCount: z.boolean().optional(),
		'expand[]': z
			.array(z.enum(['user', 'serviceAccountDesignator', 'connection']))
			.optional(),
		identityId: z.string().min(1).optional(),
		username: z.string().min(1).optional(),
		email: z.string().min(1).optional(),
		clientType: z
			.enum([
				'GOOGLE',
				'OKTA',
				'MICROSOFT_365',
				'AWS',
				'GCP',
				'AZURE',
				'HEROKU',
				'GITHUB',
				'GITLAB',
				'BITBUCKET',
				'SHORTCUT',
				'JIRA',
				'ASANA',
				'GUSTO',
				'KARMACHECK',
				'GITHUB_ISSUES',
				'RIPPLING',
				'CERTN',
				'MERGEDEV_ADP_WORKFORCE_NOW',
				'MERGEDEV_BAMBOO_HR',
				'MERGEDEV_HR_PARTNER',
				'MERGEDEV_HI_BOB',
				'MERGEDEV_HUMAANS',
				'MERGEDEV_PERSONIO',
				'MERGEDEV_SAGE',
				'DIGITAL_OCEAN',
				'MERGEDEV_KALLIDUS',
				'MERGEDEV_TRINET',
				'MERGEDEV_TRINET_HR',
				'MERGEDEV_FRESHTEAM',
				'MERGEDEV_SAP_SUCCESSFACTORS',
				'TRELLO',
				'GITLAB_ISSUES',
				'MERGEDEV_JUSTWORKS',
				'LINEAR',
				'PIVOTAL_TRACKER',
				'WORK_OS',
				'MERGEDEV_PAYLOCITY',
				'MONGO_DB_ATLAS',
				'TARGET_PROCESS',
				'CLICKUP',
				'CHECKR',
				'MERGEDEV_WORKDAY',
				'ZOHO',
				'CLOUDFLARE',
				'JAMF',
				'AZURE_BOARDS',
				'AZURE_REPOS',
				'MERGEDEV_HR_CLOUD',
				'INTUNE',
				'OKTA_IDENTITY',
				'GOODHIRE',
				'KANDJI',
				'AWS_CODECOMMIT',
				'FIBERY',
				'CURRICULA',
				'JUMPCLOUD',
				'HEXNODE_UEM',
				'RIPPLING_MDM',
				'AWS_ORG_UNITS',
				'KNOWBE4',
				'MERGEDEV_UKG_PRO',
				'MERGEDEV_UKG_READY',
				'DATADOG',
				'SLACK',
				'DOCUSIGN',
				'MICROSOFT_TEAMS',
				'AWS_INSPECTOR',
				'MERGEDEV_ONELOGIN',
				'MERGEDEV_JUMPCLOUD',
				'CONFLUENCE',
				'WORKSPACE_ONE',
				'NEW_RELIC',
				'MERGEDEV_SERVICENOW',
				'RAPID7',
				'MERGEDEV_AHA',
				'MERGEDEV_BASECAMP',
				'MERGEDEV_BITBUCKET',
				'MERGEDEV_FRESHDESK',
				'MERGEDEV_FRESHSERVICE',
				'MERGEDEV_HEIGHT',
				'MERGEDEV_HIVE',
				'MERGEDEV_TEAMWORK',
				'MERGEDEV_WRIKE',
				'MERGEDEV_ZENDESK',
				'CSV_IDP',
				'APIDECK',
				'AWS_GOV_CLOUD',
				'SENTINEL_ONE',
				'MERGEDEV_NAMELY',
				'MERGEDEV_INSPERITY_PREMIER',
				'MERGEDEV_DAYFORCE',
				'MERGEDEV_ALEXISHR',
				'MERGEDEV_BREATHE',
				'MERGEDEV_CHARLIE',
				'MERGEDEV_CHARTHOP',
				'MERGEDEV_DEEL',
				'MERGEDEV_FACTORIAL',
				'MERGEDEV_INTELLIHR',
				'MERGEDEV_KEKA',
				'MERGEDEV_LUCCA',
				'MERGEDEV_OFFICIENT',
				'MERGEDEV_PAYCHEX',
				'MERGEDEV_PEOPLE_HR',
				'MERGEDEV_OYSTERHR',
				'MERGEDEV_PAYCOR',
				'HUBSPOT',
				'ZOOM',
				'AUTH0',
				'SENTRY',
				'ZAPIER',
				'SNOWFLAKE',
				'MIRO',
				'MERGEDEV_EMPLOYMENT_HERO',
				'SEGMENT',
				'WIZ',
				'XERO',
				'GITHUB_CODE',
				'ATLASSIAN',
				'PAGER_DUTY',
				'STACKONE_SMARTRECRUITERS',
				'STACKONE_TEAMTAILOR',
				'CROWDSTRIKE',
				'GITHUB_ENTERPRISE',
				'NOTION',
				'STACKONE_KLAVIYO',
				'STACKONE_LASTPASS',
				'STACKONE_LEAPSOME',
				'STACKONE_LEVER',
				'STACKONE_ORACLEHCM',
				'STACKONE_PINPOINT',
				'STACKONE_PIPEDRIVE',
				'STACKONE_RECRUITEE',
				'STACKONE_WEBEX',
				'STACKONE_WORKABLE',
				'STACKONE_ZELT',
				'STACKONE_BITWARDEN',
				'STACKONE_SALESLOFT',
				'STACKONE_DIXA',
				'STACKONE_FRESHSALES',
				'STACKONE_CANVA',
				'STACKONE_GREENHOUSE',
				'STACKONE_ASHBY',
				'STACKONE_ATTIO',
				'STACKONE_CONTENTFUL',
				'COVERDASH',
				'MERGEDEV_FRONT',
				'SALESFORCE',
				'STACKONE_ELASTIC',
				'STACKONE_RENDER',
				'STACKONE_TERRAFORM',
				'STACKONE_DOMO',
				'STACKONE_ENVOY',
				'STACKONE_SCALEWAY',
				'STACKONE_JETBRAINS',
				'STACKONE_FIVETRAN',
				'STACKONE_INTERCOM',
				'STACKONE_AUTODESK',
				'GITHUB_ACTIONS',
				'AZURE_ORG_UNITS',
				'MICROSOFT_365_GCC_HIGH',
				'STACKONE_AIRCALL',
				'STACKONE_15FIVE',
				'STACKONE_ROLLBAR',
				'STACKONE_EGNYTE',
				'STACKONE_QLIK',
				'STACKONE_BULLHORN',
				'STACKONE_OPENVPN',
				'STACKONE_SOPHOS',
				'STACKONE_MEISTERTASK',
				'STACKONE_TALENTLMS',
				'STACKONE_ONEFLOW',
				'STACKONE_RING_CENTRAL',
				'STACKONE_ARTICULATE',
				'STACKONE_DIALPAD',
				'STACKONE_TABLEAU',
				'AZURE_DEVOPS',
				'STACKONE_1PASSWORD',
				'STACKONE_MIXPANEL',
				'STACKONE_SONARCLOUD',
				'STACKONE_TWILIO',
				'STACKONE_ANSIBLE',
				'STACKONE_LATTICE',
				'STACKONE_WEBFLOW',
				'STACKONE_LACEWORK',
				'STACKONE_DATABRICKS',
				'STACKONE_IFS',
				'STACKONE_TRAVISCI',
				'STACKONE_MATILLIONETL',
				'STACKONE_OPTIMIZELY',
				'UAR_CSV',
				'STERLING',
				'HIRERIGHT',
				'VETTY',
				'MERGEDEV_CYBERARK',
				'SALESFORCE_UAR',
				'GOOGLE_ADMIN_CONSOLE',
				'VERCEL',
				'STACKONE_DUO',
				'STACKONE_GONG',
				'STACKONE_IRONCLAD',
				'STACKONE_SCORO',
				'STACKONE_TEAMVIEWER_REMOTE',
				'STACKONE_SPOTDRAFT',
				'STACKONE_SPENDESK',
				'STACKONE_SENDGRID',
				'STACKONE_SMARTSHEET',
				'STACKONE_CHECKMK',
				'LEEN_TENABLE',
				'LEEN_QUALYS',
				'LEEN_SEMGREP',
				'LEEN_SNYK',
				'LEEN_CROWDSTRIKE_VMS',
				'LEEN_MS_DEFENDER_VMS',
				'LEEN_SENTINELONE_VMS',
				'GITLAB_ON_PREM',
				'CUSTOM',
				'LEEN_RAPID7_VMS',
				'BAMBOO_HR',
				'GITLAB_ISSUES_ON_PREM',
				'GITHUB_ISSUES_ENTERPRISE',
				'BITBUCKET_CODE',
				'LEEN_ARNICA',
				'STACKONE_NETLIFY',
				'STACKONE_OPENAI',
				'KOLIDE',
				'MERGEDEV_JIRA_DATA_CENTER',
				'MERGEDEV_PINGONE',
				'GOOGLE_ADMIN_CONSOLE_OAUTH',
				'GOOGLE_OAUTH',
				'STACKONE_ANTHROPIC',
				'INTUNE_GCC_HIGH',
				'STACKONE_DROPBOX',
				'STACKONE_DROPBOX_SIGN',
				'STACKONE_HARVEST',
				'STACKONE_KAMELEOON',
				'STACKONE_MAKE',
				'STACKONE_RETOOL',
				'STACKONE_TOGGL',
				'STACKONE_BOX',
				'MERGEDEV_ZOHO_PEOPLE',
				'MERGEDEV_ZOHO_DESK',
				'LEEN_WIZ_VMS',
				'LEEN_WIZ_CODE',
				'LEEN_AIKIDO',
				'MERGEDEV_LATTICE_HRIS',
				'MERGEDEV_DARWINBOX',
				'MERGEDEV_PAYCOM',
				'AZURE_GCC_HIGH',
				'AZURE_MG_GCC_HIGH',
				'STACKONE_EASY_LLAMA',
				'MERGEDEV_LEAPSOME',
				'CUSTOM_XFA',
				'LEEN_MS_DEFENDER_VMS_GCC_HIGH',
				'STACKONE_CORNERSTONE',
				'STACKONE_DOCEBO',
				'STACKONE_GO1',
				'STACKONE_LINKEDIN_LEARNING',
				'STACKONE_SAP_LEARNING',
				'STACKONE_WORKDAY_LEARNING',
				'STACKONE_360LEARNING',
				'STACKONE_BRAINIER',
				'STACKONE_COURSERA',
				'STACKONE_XYLEME',
				'STACKONE_INFOSEC',
				'STACKONE_PEOPLE_FLUENT',
				'STACKONE_UDEMY',
				'AIKIDO',
				'AZURE_ENTRA_ID',
				'GOOGLE_CLOUD_IDENTITY',
				'HYPERCOMPLY',
				'INTRUDER',
				'IRIS_AI',
				'JIT',
				'TINES',
				'TORQ',
				'TRAY',
				'SWIF',
				'LEEN_ORCA_SECURITY',
				'ZIP',
				'CUSTOM_MDM',
				'LEEN_UPWIND',
				'WORK_OS_SCIM',
				'LEEN_GITLAB_VMS',
				'NINJAONE_MDM',
				'FIELDGUIDE',
				'OKTA_OAUTH',
				'IRONCLAD_VENDOR',
				'CUSTOM_HRIS',
				'RAMP',
				'TROPIC_VENDOR',
				'AZURE_BOARDS_ENTRA',
				'AZURE_REPOS_ENTRA',
				'AZURE_DEVOPS_ENTRA',
				'CERTN_CENTRIC',
				'ZINC',
				'DATAGRAIL',
				'LEEN_SOCKET',
				'VENDOR_CSV_UPLOAD',
				'VENDOR_PUBLIC_API',
				'X_ANALYTICS',
				'THOROPASS',
			])
			.optional(),
		connectionId: z.number().optional(),
	}),
	'versionControlUserIdentities.get': z.strictObject({
		workspaceId: z.union([z.number(), z.string().regex(/^\d+$/)]),
		identityId: z.union([z.number(), z.string().regex(/^\d+$/)]),
		'expand[]': z
			.array(z.enum(['user', 'serviceAccountDesignator', 'connection']))
			.optional(),
	}),
	'versionControlUserIdentities.listActions': z.strictObject({
		workspaceId: z.union([z.number(), z.string().regex(/^\d+$/)]),
		identityId: z.union([z.number(), z.string().regex(/^\d+$/)]),
	}),
	'observations.list': z.strictObject({
		cursor: z.string().min(1).optional(),
		size: z.number().min(1).max(500).optional(),
		sort: z.enum(['createdAt', 'updatedAt']).optional(),
		sortDir: z.enum(['ASC', 'DESC']).optional(),
		includeTotalCount: z.boolean().optional(),
		vendorAssessmentId: z.number().min(1).optional(),
		'expand[]': z.array(z.enum(['user'])).optional(),
		vendorId: z.union([z.number(), z.string().regex(/^\d+$/)]),
		securityReviewId: z.union([z.number(), z.string().regex(/^\d+$/)]),
	}),
	'observations.get': z.strictObject({
		'expand[]': z.array(z.enum(['user'])).optional(),
		vendorId: z.union([z.number(), z.string().regex(/^\d+$/)]),
		securityReviewId: z.union([z.number(), z.string().regex(/^\d+$/)]),
		observationId: z.union([z.number(), z.string().regex(/^\d+$/)]),
	}),
	'personnel.list': z.strictObject({
		cursor: z.string().min(1).optional(),
		size: z.number().min(1).max(500).optional(),
		sort: z.enum(['createdAt', 'updatedAt']).optional(),
		sortDir: z.enum(['ASC', 'DESC']).optional(),
		includeTotalCount: z.boolean().optional(),
		'expand[]': z
			.array(
				z.enum(['customFields', 'complianceChecks', 'reasonProvider', 'user']),
			)
			.optional(),
		'employmentStatus[]': z
			.array(
				z.enum([
					'CURRENT_EMPLOYEE',
					'FORMER_EMPLOYEE',
					'CURRENT_CONTRACTOR',
					'FORMER_CONTRACTOR',
					'OUT_OF_SCOPE',
					'UNKNOWN',
					'SPECIAL_FORMER_EMPLOYEE',
					'SPECIAL_FORMER_CONTRACTOR',
					'FUTURE_HIRE',
					'SERVICE_ACCOUNT',
				]),
			)
			.optional(),
		'complianceStatus[]': z
			.array(
				z.enum(['MISCONFIGURED', 'PASS', 'FAIL', 'EXCLUDED', 'NOT_ASSESSED']),
			)
			.optional(),
	}),
	'personnel.searchAcrossWorkspaces': z.strictObject({
		cursor: z.string().min(1).optional(),
		size: z.number().min(1).max(500).optional(),
		sort: z.enum(['createdAt', 'updatedAt', 'name', 'startDate']).optional(),
		sortDir: z.enum(['ASC', 'DESC']).optional(),
		includeTotalCount: z.boolean().optional(),
		'expand[]': z
			.array(
				z.enum([
					'customFields',
					'complianceChecks',
					'reasonProvider',
					'user',
					'groups',
					'idpConnection',
					'hrisConnection',
				]),
			)
			.optional(),
		'facets[]': z
			.array(
				z.enum([
					'employmentStatus',
					'complianceStatus',
					'syncStatus',
					'groupIds',
					'acceptedPoliciesStatus',
					'bgCheckStatus',
					'identityMfaStatus',
					'securityTrainingStatus',
					'hipaaTrainingStatus',
					'aiAwarenessTrainingStatus',
					'offboardingStatus',
					'agentInstalledStatus',
					'passwordManagerStatus',
					'diskEncryptionStatus',
					'antivirusStatus',
					'autoUpdatesStatus',
					'lockScreenStatus',
				]),
			)
			.optional(),
		q: z.string().min(1).optional(),
		firstName: z.string().min(1).optional(),
		lastName: z.string().min(1).optional(),
		'employmentStatus[]': z
			.array(
				z.enum([
					'CURRENT_EMPLOYEE',
					'FORMER_EMPLOYEE',
					'CURRENT_CONTRACTOR',
					'FORMER_CONTRACTOR',
					'OUT_OF_SCOPE',
					'UNKNOWN',
					'SPECIAL_FORMER_EMPLOYEE',
					'SPECIAL_FORMER_CONTRACTOR',
					'FUTURE_HIRE',
					'SERVICE_ACCOUNT',
				]),
			)
			.optional(),
		'complianceStatus[]': z
			.array(
				z.enum([
					'PASS',
					'FAIL',
					'MISCONFIGURED',
					'EXCLUDED',
					'OUT_OF_SCOPE',
					'NOT_ASSESSED',
				]),
			)
			.optional(),
		'acceptedPoliciesStatus[]': z
			.array(
				z.enum([
					'PASS',
					'FAIL',
					'MISCONFIGURED',
					'EXCLUDED',
					'OUT_OF_SCOPE',
					'NOT_ASSESSED',
				]),
			)
			.optional(),
		'bgCheckStatus[]': z
			.array(
				z.enum([
					'PASS',
					'FAIL',
					'MISCONFIGURED',
					'EXCLUDED',
					'OUT_OF_SCOPE',
					'NOT_ASSESSED',
				]),
			)
			.optional(),
		'identityMfaStatus[]': z
			.array(
				z.enum([
					'PASS',
					'FAIL',
					'MISCONFIGURED',
					'EXCLUDED',
					'OUT_OF_SCOPE',
					'NOT_ASSESSED',
				]),
			)
			.optional(),
		'securityTrainingStatus[]': z
			.array(
				z.enum([
					'PASS',
					'FAIL',
					'MISCONFIGURED',
					'EXCLUDED',
					'OUT_OF_SCOPE',
					'NOT_ASSESSED',
				]),
			)
			.optional(),
		'hipaaTrainingStatus[]': z
			.array(
				z.enum([
					'PASS',
					'FAIL',
					'MISCONFIGURED',
					'EXCLUDED',
					'OUT_OF_SCOPE',
					'NOT_ASSESSED',
				]),
			)
			.optional(),
		'aiAwarenessTrainingStatus[]': z
			.array(
				z.enum([
					'PASS',
					'FAIL',
					'MISCONFIGURED',
					'EXCLUDED',
					'OUT_OF_SCOPE',
					'NOT_ASSESSED',
				]),
			)
			.optional(),
		'offboardingStatus[]': z
			.array(
				z.enum([
					'PASS',
					'FAIL',
					'MISCONFIGURED',
					'EXCLUDED',
					'OUT_OF_SCOPE',
					'NOT_ASSESSED',
				]),
			)
			.optional(),
		'agentInstalledStatus[]': z
			.array(
				z.enum([
					'PASS',
					'FAIL',
					'MISCONFIGURED',
					'EXCLUDED',
					'OUT_OF_SCOPE',
					'NOT_ASSESSED',
				]),
			)
			.optional(),
		'passwordManagerStatus[]': z
			.array(
				z.enum([
					'PASS',
					'FAIL',
					'MISCONFIGURED',
					'EXCLUDED',
					'OUT_OF_SCOPE',
					'NOT_ASSESSED',
				]),
			)
			.optional(),
		'diskEncryptionStatus[]': z
			.array(
				z.enum([
					'PASS',
					'FAIL',
					'MISCONFIGURED',
					'EXCLUDED',
					'OUT_OF_SCOPE',
					'NOT_ASSESSED',
				]),
			)
			.optional(),
		'antivirusStatus[]': z
			.array(
				z.enum([
					'PASS',
					'FAIL',
					'MISCONFIGURED',
					'EXCLUDED',
					'OUT_OF_SCOPE',
					'NOT_ASSESSED',
				]),
			)
			.optional(),
		'autoUpdatesStatus[]': z
			.array(
				z.enum([
					'PASS',
					'FAIL',
					'MISCONFIGURED',
					'EXCLUDED',
					'OUT_OF_SCOPE',
					'NOT_ASSESSED',
				]),
			)
			.optional(),
		'lockScreenStatus[]': z
			.array(
				z.enum([
					'PASS',
					'FAIL',
					'MISCONFIGURED',
					'EXCLUDED',
					'OUT_OF_SCOPE',
					'NOT_ASSESSED',
				]),
			)
			.optional(),
		'groupIds[]': z.array(z.number()).optional(),
		syncStatus: z.enum(['SYNCED', 'NOT_SYNCED']).optional(),
		'idpConnectionIds[]': z.array(z.number()).optional(),
		'hrisConnectionIds[]': z.array(z.number()).optional(),
		customFields: z
			.array(
				z.strictObject({
					customFieldId: z.number().optional(),
					name: z.string().min(1).optional(),
					value: z.string().min(1),
				}),
			)
			.optional(),
		customRangeFields: z
			.array(
				z.strictObject({
					customFieldId: z.number().optional(),
					name: z.string().min(1).optional(),
					gte: z.string().min(1).optional(),
					lte: z.string().min(1).optional(),
				}),
			)
			.optional(),
	}),
	'personnel.search': z.strictObject({
		workspaceId: z.union([z.number(), z.string().regex(/^\d+$/)]),
		cursor: z.string().min(1).optional(),
		size: z.number().min(1).max(500).optional(),
		sort: z.enum(['createdAt', 'updatedAt', 'name', 'startDate']).optional(),
		sortDir: z.enum(['ASC', 'DESC']).optional(),
		includeTotalCount: z.boolean().optional(),
		'expand[]': z
			.array(
				z.enum([
					'customFields',
					'complianceChecks',
					'reasonProvider',
					'user',
					'groups',
					'idpConnection',
					'hrisConnection',
				]),
			)
			.optional(),
		'facets[]': z
			.array(
				z.enum([
					'employmentStatus',
					'complianceStatus',
					'syncStatus',
					'groupIds',
					'acceptedPoliciesStatus',
					'bgCheckStatus',
					'identityMfaStatus',
					'securityTrainingStatus',
					'hipaaTrainingStatus',
					'aiAwarenessTrainingStatus',
					'offboardingStatus',
					'agentInstalledStatus',
					'passwordManagerStatus',
					'diskEncryptionStatus',
					'antivirusStatus',
					'autoUpdatesStatus',
					'lockScreenStatus',
				]),
			)
			.optional(),
		q: z.string().min(1).optional(),
		firstName: z.string().min(1).optional(),
		lastName: z.string().min(1).optional(),
		'employmentStatus[]': z
			.array(
				z.enum([
					'CURRENT_EMPLOYEE',
					'FORMER_EMPLOYEE',
					'CURRENT_CONTRACTOR',
					'FORMER_CONTRACTOR',
					'OUT_OF_SCOPE',
					'UNKNOWN',
					'SPECIAL_FORMER_EMPLOYEE',
					'SPECIAL_FORMER_CONTRACTOR',
					'FUTURE_HIRE',
					'SERVICE_ACCOUNT',
				]),
			)
			.optional(),
		'complianceStatus[]': z
			.array(
				z.enum([
					'PASS',
					'FAIL',
					'MISCONFIGURED',
					'EXCLUDED',
					'OUT_OF_SCOPE',
					'NOT_ASSESSED',
				]),
			)
			.optional(),
		'acceptedPoliciesStatus[]': z
			.array(
				z.enum([
					'PASS',
					'FAIL',
					'MISCONFIGURED',
					'EXCLUDED',
					'OUT_OF_SCOPE',
					'NOT_ASSESSED',
				]),
			)
			.optional(),
		'bgCheckStatus[]': z
			.array(
				z.enum([
					'PASS',
					'FAIL',
					'MISCONFIGURED',
					'EXCLUDED',
					'OUT_OF_SCOPE',
					'NOT_ASSESSED',
				]),
			)
			.optional(),
		'identityMfaStatus[]': z
			.array(
				z.enum([
					'PASS',
					'FAIL',
					'MISCONFIGURED',
					'EXCLUDED',
					'OUT_OF_SCOPE',
					'NOT_ASSESSED',
				]),
			)
			.optional(),
		'securityTrainingStatus[]': z
			.array(
				z.enum([
					'PASS',
					'FAIL',
					'MISCONFIGURED',
					'EXCLUDED',
					'OUT_OF_SCOPE',
					'NOT_ASSESSED',
				]),
			)
			.optional(),
		'hipaaTrainingStatus[]': z
			.array(
				z.enum([
					'PASS',
					'FAIL',
					'MISCONFIGURED',
					'EXCLUDED',
					'OUT_OF_SCOPE',
					'NOT_ASSESSED',
				]),
			)
			.optional(),
		'aiAwarenessTrainingStatus[]': z
			.array(
				z.enum([
					'PASS',
					'FAIL',
					'MISCONFIGURED',
					'EXCLUDED',
					'OUT_OF_SCOPE',
					'NOT_ASSESSED',
				]),
			)
			.optional(),
		'offboardingStatus[]': z
			.array(
				z.enum([
					'PASS',
					'FAIL',
					'MISCONFIGURED',
					'EXCLUDED',
					'OUT_OF_SCOPE',
					'NOT_ASSESSED',
				]),
			)
			.optional(),
		'agentInstalledStatus[]': z
			.array(
				z.enum([
					'PASS',
					'FAIL',
					'MISCONFIGURED',
					'EXCLUDED',
					'OUT_OF_SCOPE',
					'NOT_ASSESSED',
				]),
			)
			.optional(),
		'passwordManagerStatus[]': z
			.array(
				z.enum([
					'PASS',
					'FAIL',
					'MISCONFIGURED',
					'EXCLUDED',
					'OUT_OF_SCOPE',
					'NOT_ASSESSED',
				]),
			)
			.optional(),
		'diskEncryptionStatus[]': z
			.array(
				z.enum([
					'PASS',
					'FAIL',
					'MISCONFIGURED',
					'EXCLUDED',
					'OUT_OF_SCOPE',
					'NOT_ASSESSED',
				]),
			)
			.optional(),
		'antivirusStatus[]': z
			.array(
				z.enum([
					'PASS',
					'FAIL',
					'MISCONFIGURED',
					'EXCLUDED',
					'OUT_OF_SCOPE',
					'NOT_ASSESSED',
				]),
			)
			.optional(),
		'autoUpdatesStatus[]': z
			.array(
				z.enum([
					'PASS',
					'FAIL',
					'MISCONFIGURED',
					'EXCLUDED',
					'OUT_OF_SCOPE',
					'NOT_ASSESSED',
				]),
			)
			.optional(),
		'lockScreenStatus[]': z
			.array(
				z.enum([
					'PASS',
					'FAIL',
					'MISCONFIGURED',
					'EXCLUDED',
					'OUT_OF_SCOPE',
					'NOT_ASSESSED',
				]),
			)
			.optional(),
		'groupIds[]': z.array(z.number()).optional(),
		syncStatus: z.enum(['SYNCED', 'NOT_SYNCED']).optional(),
		'idpConnectionIds[]': z.array(z.number()).optional(),
		'hrisConnectionIds[]': z.array(z.number()).optional(),
		customFields: z
			.array(
				z.strictObject({
					customFieldId: z.number().optional(),
					name: z.string().min(1).optional(),
					value: z.string().min(1),
				}),
			)
			.optional(),
		customRangeFields: z
			.array(
				z.strictObject({
					customFieldId: z.number().optional(),
					name: z.string().min(1).optional(),
					gte: z.string().min(1).optional(),
					lte: z.string().min(1).optional(),
				}),
			)
			.optional(),
	}),
	'personnel.get': z.strictObject({
		'expand[]': z
			.array(
				z.enum(['customFields', 'complianceChecks', 'reasonProvider', 'user']),
			)
			.optional(),
		personnelId: z.union([z.number(), z.string().min(1)]),
	}),
	'policies.list': z.strictObject({
		cursor: z.string().min(1).optional(),
		size: z.number().min(1).max(500).optional(),
		sort: z.enum(['createdAt', 'updatedAt']).optional(),
		sortDir: z.enum(['ASC', 'DESC']).optional(),
		includeTotalCount: z.boolean().optional(),
		'expand[]': z
			.array(
				z.enum([
					'groups',
					'weekTimeFrameSlas',
					'gracePeriodSlas',
					'p3MatrixSlas',
					'owner',
					'customFields',
				]),
			)
			.optional(),
		name: z.string().min(1).optional(),
		'statuses[]': z
			.array(
				z.enum(['ACTIVE', 'ARCHIVED', 'REPLACED', 'UNACCEPTABLE', 'OUTDATED']),
			)
			.optional(),
		reviewerUserId: z.string().min(1).optional(),
		'reviewerStatus[]': z
			.array(
				z.enum([
					'READY_FOR_REVIEW',
					'APPROVED',
					'CHANGES_REQUESTED',
					'DEADLINE_EXCEEDED',
				]),
			)
			.optional(),
	}),
	'policies.listVersions': z.strictObject({
		policyId: z.union([z.number(), z.string().regex(/^\d+$/)]),
		cursor: z.string().min(1).optional(),
		size: z.number().min(1).max(500).optional(),
		sort: z.enum(['createdAt', 'updatedAt']).optional(),
		sortDir: z.enum(['ASC', 'DESC']).optional(),
		includeTotalCount: z.boolean().optional(),
		'expand[]': z
			.array(
				z.enum([
					'owner',
					'weekTimeFrameSlas',
					'p3MatrixSlas',
					'gracePeriodSlas',
					'downloadUrl',
					'downloadPdfUrl',
				]),
			)
			.optional(),
		version: z.number().optional(),
		current: z.boolean().optional(),
		'statuses[]': z
			.array(
				z.enum([
					'NEEDS_APPROVAL',
					'APPROVED',
					'PUBLISHED',
					'DRAFT',
					'DISCARDED',
				]),
			)
			.optional(),
	}),
	'policies.get': z.strictObject({
		policyId: z.union([z.number(), z.string().regex(/^\d+$/)]),
		'expand[]': z
			.array(
				z.enum([
					'groups',
					'controls',
					'weekTimeFrameSlas',
					'gracePeriodSlas',
					'p3MatrixSlas',
					'owner',
					'customFields',
				]),
			)
			.optional(),
	}),
	'policies.getApprovalConfiguration': z.strictObject({
		policyId: z.union([z.number(), z.string().regex(/^\d+$/)]),
	}),
	'policies.listActions': z.strictObject({
		policyId: z.union([z.number(), z.string().regex(/^\d+$/)]),
	}),
	'policies.getVersion': z.strictObject({
		policyId: z.union([z.number(), z.string().regex(/^\d+$/)]),
		policyVersionId: z.union([z.number(), z.string().regex(/^\d+$/)]),
		'expand[]': z
			.array(
				z.enum([
					'owner',
					'weekTimeFrameSlas',
					'p3MatrixSlas',
					'gracePeriodSlas',
					'downloadUrl',
					'downloadPdfUrl',
					'languages',
				]),
			)
			.optional(),
	}),
	'policyLanguages.listSettings': z.strictObject({}),
	'policyLanguages.listVersions': z.strictObject({
		cursor: z.string().min(1).optional(),
		size: z.number().min(1).max(500).optional(),
		sort: z.enum(['createdAt', 'updatedAt']).optional(),
		sortDir: z.enum(['ASC', 'DESC']).optional(),
		includeTotalCount: z.boolean().optional(),
		policyVersionId: z.number().optional(),
		policyId: z.number().optional(),
		'statuses[]': z
			.array(
				z.enum([
					'NEEDS_APPROVAL',
					'APPROVED',
					'PUBLISHED',
					'DRAFT',
					'DISCARDED',
				]),
			)
			.optional(),
		'expand[]': z.array(z.enum(['policyVersion', 'policy'])).optional(),
	}),
	'policyLanguages.listPolicyVersionLanguages': z.strictObject({
		cursor: z.string().min(1).optional(),
		size: z.number().min(1).max(500).optional(),
		sort: z.enum(['createdAt', 'updatedAt']).optional(),
		sortDir: z.enum(['ASC', 'DESC']).optional(),
		includeTotalCount: z.boolean().optional(),
		'statuses[]': z
			.array(
				z.enum([
					'NEEDS_APPROVAL',
					'APPROVED',
					'PUBLISHED',
					'DRAFT',
					'DISCARDED',
				]),
			)
			.optional(),
		policyId: z.union([z.number(), z.string().regex(/^\d+$/)]),
		policyVersionId: z.union([z.number(), z.string().regex(/^\d+$/)]),
	}),
	'policyLanguages.getVersion': z.strictObject({
		'expand[]': z
			.array(
				z.enum(['policyVersion', 'policy', 'downloadUrl', 'downloadPdfUrl']),
			)
			.optional(),
		policyLanguageVersionId: z.union([z.number(), z.string().regex(/^\d+$/)]),
	}),
	'residualRisk.get': z.strictObject({
		vendorId: z.union([z.number(), z.string().regex(/^\d+$/)]),
		securityReviewId: z.union([z.number(), z.string().regex(/^\d+$/)]),
	}),
	'riskDocuments.list': z.strictObject({
		riskRegisterId: z.union([z.number(), z.string().regex(/^\d+$/)]),
		riskId: z.union([z.number(), z.string().min(1)]),
		cursor: z.string().min(1).optional(),
		size: z.number().min(1).max(500).optional(),
		sort: z.enum(['createdAt', 'updatedAt']).optional(),
		sortDir: z.enum(['ASC', 'DESC']).optional(),
		includeTotalCount: z.boolean().optional(),
	}),
	'riskLibrary.list': z.strictObject({
		riskRegisterId: z.union([z.number(), z.string().regex(/^\d+$/)]),
		cursor: z.string().min(1).optional(),
		size: z.number().min(1).max(500).optional(),
		sort: z.enum(['createdAt', 'updatedAt']).optional(),
		sortDir: z.enum(['ASC', 'DESC']).optional(),
		includeTotalCount: z.boolean().optional(),
		riskId: z.string().min(1).optional(),
		title: z.string().min(1).optional(),
		description: z.string().min(1).optional(),
		'expand[]': z.array(z.enum(['controls', 'categories'])).optional(),
	}),
	'riskLibrary.get': z.strictObject({
		riskRegisterId: z.union([z.number(), z.string().regex(/^\d+$/)]),
		'expand[]': z.array(z.enum(['controls', 'categories'])).optional(),
		riskLibraryId: z.union([z.number(), z.string().min(1)]),
	}),
	'riskNotes.list': z.strictObject({
		riskRegisterId: z.union([z.number(), z.string().regex(/^\d+$/)]),
		riskId: z.union([z.number(), z.string().min(1)]),
		cursor: z.string().min(1).optional(),
		size: z.number().min(1).max(500).optional(),
		sort: z.enum(['createdAt', 'updatedAt']).optional(),
		sortDir: z.enum(['ASC', 'DESC']).optional(),
		includeTotalCount: z.boolean().optional(),
		'expand[]': z.array(z.enum(['owner'])).optional(),
	}),
	'riskNotes.get': z.strictObject({
		riskRegisterId: z.union([z.number(), z.string().regex(/^\d+$/)]),
		riskId: z.union([z.number(), z.string().min(1)]),
		noteId: z.union([z.number(), z.string().regex(/^\d+$/)]),
		'expand[]': z.array(z.enum(['owner'])).optional(),
	}),
	'riskTickets.list': z.strictObject({
		riskRegisterId: z.union([z.number(), z.string().regex(/^\d+$/)]),
		riskId: z.union([z.number(), z.string().min(1)]),
		cursor: z.string().min(1).optional(),
		size: z.number().min(1).max(500).optional(),
		sort: z.enum(['createdAt', 'updatedAt']).optional(),
		sortDir: z.enum(['ASC', 'DESC']).optional(),
		includeTotalCount: z.boolean().optional(),
		isDone: z.boolean().optional(),
	}),
	'securityReviewNotes.listNotes': z.strictObject({
		cursor: z.string().min(1).optional(),
		size: z.number().min(1).max(500).optional(),
		sort: z.enum(['createdAt', 'updatedAt']).optional(),
		sortDir: z.enum(['ASC', 'DESC']).optional(),
		includeTotalCount: z.boolean().optional(),
		vendorAssessmentId: z.number().min(1).optional(),
		'expand[]': z.array(z.enum(['user'])).optional(),
		vendorId: z.union([z.number(), z.string().regex(/^\d+$/)]),
		securityReviewId: z.union([z.number(), z.string().regex(/^\d+$/)]),
	}),
	'securityReviewNotes.getNote': z.strictObject({
		'expand[]': z.array(z.enum(['user'])).optional(),
		vendorId: z.union([z.number(), z.string().regex(/^\d+$/)]),
		securityReviewId: z.union([z.number(), z.string().regex(/^\d+$/)]),
		securityReviewNoteId: z.union([z.number(), z.string().regex(/^\d+$/)]),
	}),
	'riskRegister.list': z.strictObject({
		cursor: z.string().min(1).optional(),
		size: z.number().min(1).max(500).optional(),
		sort: z.enum(['createdAt', 'updatedAt']).optional(),
		sortDir: z.enum(['ASC', 'DESC']).optional(),
		includeTotalCount: z.boolean().optional(),
		name: z.string().min(1).optional(),
		'ownerIds[]': z.array(z.number()).optional(),
		'workspaceIds[]': z.array(z.number()).optional(),
		'expand[]': z.array(z.enum(['workspaces'])).optional(),
	}),
	'riskRegister.get': z.strictObject({
		riskRegisterId: z.union([z.number(), z.string().regex(/^\d+$/)]),
	}),
	'riskManagement.listRisks': z.strictObject({
		riskRegisterId: z.union([z.number(), z.string().regex(/^\d+$/)]),
		cursor: z.string().min(1).optional(),
		size: z.number().min(1).max(500).optional(),
		sort: z.enum(['createdAt', 'updatedAt']).optional(),
		sortDir: z.enum(['ASC', 'DESC']).optional(),
		includeTotalCount: z.boolean().optional(),
		'expand[]': z
			.array(
				z.enum([
					'owners',
					'reviewers',
					'controls',
					'categories',
					'documents',
					'notes',
					'tickets',
					'tasks',
					'customFields',
				]),
			)
			.optional(),
		title: z.string().min(1).optional(),
		status: z.enum(['ACTIVE', 'ARCHIVED', 'CLOSED']).optional(),
		treatmentPlan: z
			.enum(['UNTREATED', 'ACCEPT', 'TRANSFER', 'AVOID', 'MITIGATE'])
			.optional(),
		minScore: z.number().min(1).max(25).optional(),
		maxScore: z.number().min(1).max(25).optional(),
		vendorId: z.number().optional(),
	}),
	'riskManagement.searchRisks': z.strictObject({
		riskRegisterId: z.union([z.number(), z.string().regex(/^\d+$/)]),
		cursor: z.string().min(1).optional(),
		size: z.number().min(1).max(500).optional(),
		sort: z
			.enum([
				'residualScore',
				'inherentScore',
				'anticipatedCompletionDate',
				'completedDate',
				'title',
				'riskId',
				'status',
				'vendorName',
				'createdAt',
				'updatedAt',
			])
			.optional(),
		sortDir: z.enum(['ASC', 'DESC']).optional(),
		includeTotalCount: z.boolean().optional(),
		'expand[]': z
			.array(
				z.enum([
					'owners',
					'reviewers',
					'controls',
					'categories',
					'documents',
					'notes',
					'tickets',
					'tasks',
					'customFields',
				]),
			)
			.optional(),
		'facets[]': z
			.array(
				z.enum([
					'status',
					'treatmentPlan',
					'type',
					'categories',
					'controls',
					'ownerEmails',
					'reviewerEmails',
					'vendorNames',
				]),
			)
			.optional(),
		q: z.string().min(1).optional(),
		'status[]': z.array(z.enum(['ACTIVE', 'ARCHIVED', 'CLOSED'])).optional(),
		'treatmentPlan[]': z
			.array(z.enum(['UNTREATED', 'ACCEPT', 'TRANSFER', 'AVOID', 'MITIGATE']))
			.optional(),
		'type[]': z.array(z.enum(['INTERNAL', 'EXTERNAL'])).optional(),
		inherentScoreGte: z.number().optional(),
		inherentScoreLte: z.number().optional(),
		residualScoreGte: z.number().optional(),
		residualScoreLte: z.number().optional(),
		anticipatedCompletionDateGte: z.string().min(1).optional(),
		anticipatedCompletionDateLte: z.string().min(1).optional(),
		completedDateGte: z.string().min(1).optional(),
		completedDateLte: z.string().min(1).optional(),
		'categories[]': z.array(z.string().min(1)).optional(),
		'controls[]': z.array(z.string().min(1)).optional(),
		'ownerEmails[]': z.array(z.string().min(1)).optional(),
		'reviewerEmails[]': z.array(z.string().min(1)).optional(),
		'vendorNames[]': z.array(z.string().min(1)).optional(),
		vendorLinked: z.boolean().optional(),
		customFields: z
			.array(
				z.strictObject({
					customFieldId: z.number().optional(),
					name: z.string().min(1).optional(),
					value: z.string().min(1),
				}),
			)
			.optional(),
		customRangeFields: z
			.array(
				z.strictObject({
					customFieldId: z.number().optional(),
					name: z.string().min(1).optional(),
					gte: z.string().min(1).optional(),
					lte: z.string().min(1).optional(),
				}),
			)
			.optional(),
	}),
	'riskManagement.searchRisksAcrossRegisters': z.strictObject({
		cursor: z.string().min(1).optional(),
		size: z.number().min(1).max(500).optional(),
		sort: z
			.enum([
				'residualScore',
				'inherentScore',
				'anticipatedCompletionDate',
				'completedDate',
				'title',
				'riskId',
				'status',
				'vendorName',
				'createdAt',
				'updatedAt',
			])
			.optional(),
		sortDir: z.enum(['ASC', 'DESC']).optional(),
		includeTotalCount: z.boolean().optional(),
		'expand[]': z
			.array(
				z.enum([
					'owners',
					'reviewers',
					'controls',
					'categories',
					'documents',
					'notes',
					'tickets',
					'tasks',
					'customFields',
				]),
			)
			.optional(),
		'facets[]': z
			.array(
				z.enum([
					'status',
					'treatmentPlan',
					'type',
					'categories',
					'controls',
					'ownerEmails',
					'reviewerEmails',
					'vendorNames',
					'riskRegisterId',
				]),
			)
			.optional(),
		q: z.string().min(1).optional(),
		'status[]': z.array(z.enum(['ACTIVE', 'ARCHIVED', 'CLOSED'])).optional(),
		'treatmentPlan[]': z
			.array(z.enum(['UNTREATED', 'ACCEPT', 'TRANSFER', 'AVOID', 'MITIGATE']))
			.optional(),
		'type[]': z.array(z.enum(['INTERNAL', 'EXTERNAL'])).optional(),
		inherentScoreGte: z.number().optional(),
		inherentScoreLte: z.number().optional(),
		residualScoreGte: z.number().optional(),
		residualScoreLte: z.number().optional(),
		anticipatedCompletionDateGte: z.string().min(1).optional(),
		anticipatedCompletionDateLte: z.string().min(1).optional(),
		completedDateGte: z.string().min(1).optional(),
		completedDateLte: z.string().min(1).optional(),
		'categories[]': z.array(z.string().min(1)).optional(),
		'controls[]': z.array(z.string().min(1)).optional(),
		'ownerEmails[]': z.array(z.string().min(1)).optional(),
		'reviewerEmails[]': z.array(z.string().min(1)).optional(),
		'vendorNames[]': z.array(z.string().min(1)).optional(),
		vendorLinked: z.boolean().optional(),
		customFields: z
			.array(
				z.strictObject({
					customFieldId: z.number().optional(),
					name: z.string().min(1).optional(),
					value: z.string().min(1),
				}),
			)
			.optional(),
		customRangeFields: z
			.array(
				z.strictObject({
					customFieldId: z.number().optional(),
					name: z.string().min(1).optional(),
					gte: z.string().min(1).optional(),
					lte: z.string().min(1).optional(),
				}),
			)
			.optional(),
		'riskRegisterId[]': z.array(z.number()).optional(),
	}),
	'riskManagement.getRisk': z.strictObject({
		riskRegisterId: z.union([z.number(), z.string().regex(/^\d+$/)]),
		riskId: z.union([z.number(), z.string().min(1)]),
		'expand[]': z
			.array(
				z.enum([
					'owners',
					'reviewers',
					'controls',
					'categories',
					'documents',
					'notes',
					'tickets',
					'tasks',
					'customFields',
				]),
			)
			.optional(),
	}),
	'riskManagement.getRiskInsights': z.strictObject({
		riskRegisterId: z.union([z.number(), z.string().regex(/^\d+$/)]),
		'ownerIds[]': z.array(z.number()).optional(),
		'status[]': z.array(z.enum(['ACTIVE', 'ARCHIVED', 'CLOSED'])).optional(),
	}),
	'riskManagement.getRiskPostureOverTime': z.strictObject({
		'ownerIds[]': z.array(z.number()).optional(),
		'status[]': z.array(z.enum(['ACTIVE', 'ARCHIVED', 'CLOSED'])).optional(),
		scoreType: z.enum(['INHERENT', 'RESIDUAL']).optional(),
		months: numeric.optional(),
		riskRegisterId: z.union([z.number(), z.string().regex(/^\d+$/)]),
	}),
	'riskManagement.getRiskStatistics': z.strictObject({
		'classifications[]': z
			.array(
				z.enum([
					'GENERAL_RISK',
					'FINDINGS',
					'EXCEPTIONS',
					'ISSUES',
					'CONTRACTS',
					'REGULATIONS',
				]),
			)
			.optional(),
		vendorLinked: z.boolean().optional(),
		riskRegisterId: z.union([z.number(), z.string().regex(/^\d+$/)]),
	}),
	'riskManagement.getRiskReport': z.strictObject({
		vendorLinked: z.boolean().optional(),
		riskRegisterId: z.union([z.number(), z.string().regex(/^\d+$/)]),
	}),
	'riskManagement.listRiskCategories': z.strictObject({
		cursor: z.string().min(1).optional(),
		size: z.number().min(1).max(500).optional(),
		sort: z.enum(['createdAt', 'updatedAt']).optional(),
		sortDir: z.enum(['ASC', 'DESC']).optional(),
		includeTotalCount: z.boolean().optional(),
		source: z.enum(['DRATA', 'CUSTOM']).optional(),
	}),
	'riskManagement.getRiskSettings': z.strictObject({}),
	'roles.list': z.strictObject({
		cursor: z.string().min(1).optional(),
		size: z.number().min(1).max(500).optional(),
		sort: z.enum(['createdAt', 'updatedAt']).optional(),
		sortDir: z.enum(['ASC', 'DESC']).optional(),
		includeTotalCount: z.boolean().optional(),
		'expand[]': z.array(z.enum(['permissions'])).optional(),
	}),
	'roles.get': z.strictObject({
		'expand[]': z.array(z.enum(['permissions'])).optional(),
		roleId: z.union([z.number(), z.string().min(1)]),
	}),
	'roles.listUsers': z.strictObject({
		cursor: z.string().min(1).optional(),
		size: z.number().min(1).max(500).optional(),
		sort: z.enum(['createdAt', 'updatedAt']).optional(),
		sortDir: z.enum(['ASC', 'DESC']).optional(),
		includeTotalCount: z.boolean().optional(),
		'expand[]': z
			.array(
				z.enum([
					'backgroundChecks',
					'documents',
					'personnel',
					'identities',
					'roles',
				]),
			)
			.optional(),
		firstName: z.string().min(1).optional(),
		lastName: z.string().min(1).optional(),
		roleId: z.union([z.number(), z.string().min(1)]),
	}),
	'tasks.list': z.strictObject({
		workspaceId: z.union([z.number(), z.string().regex(/^\d+$/)]),
		cursor: z.string().min(1).optional(),
		size: z.number().min(1).max(500).optional(),
		sort: z.enum(['createdAt', 'updatedAt', 'dueDate']).optional(),
		sortDir: z.enum(['ASC', 'DESC']).optional(),
		includeTotalCount: z.boolean().optional(),
		'expand[]': z
			.array(
				z.enum([
					'assignee',
					'createdBy',
					'controls',
					'risks',
					'policies',
					'schedule',
				]),
			)
			.optional(),
		status: z.enum(['PAST_DUE', 'COMPLETED', 'INCOMPLETE']).optional(),
		assigneeId: z.number().optional(),
		createdById: z.number().optional(),
		dueDateFrom: z.string().min(1).optional(),
		dueDateTo: z.string().min(1).optional(),
		controlId: z.number().optional(),
		taskType: z
			.enum([
				'POLICY_RENEWALS',
				'EVIDENCE',
				'VENDOR',
				'EXTERNAL_EVIDENCE',
				'REPORT',
				'GENERAL',
				'CONTROL',
				'RISK',
				'CONTROL_APPROVALS',
				'POLICY_APPROVALS',
			])
			.optional(),
		title: z.string().min(1).optional(),
		description: z.string().min(1).optional(),
	}),
	'tasks.get': z.strictObject({
		workspaceId: z.union([z.number(), z.string().regex(/^\d+$/)]),
		taskId: z.union([z.number(), z.string().regex(/^\d+$/)]),
		'expand[]': z
			.array(
				z.enum([
					'assignee',
					'createdBy',
					'controls',
					'risks',
					'policies',
					'schedule',
				]),
			)
			.optional(),
	}),
	'upcomingTasks.list': z.strictObject({
		workspaceId: z.union([z.number(), z.string().regex(/^\d+$/)]),
		cursor: z.string().min(1).optional(),
		size: z.number().min(1).max(500).optional(),
		sort: z.enum(['dueDate']).optional(),
		sortDir: z.enum(['ASC', 'DESC']).optional(),
		includeTotalCount: z.boolean().optional(),
		status: z.enum(['PAST_DUE', 'COMPLETED', 'INCOMPLETE']).optional(),
		taskType: z
			.enum([
				'POLICY_RENEWALS',
				'EVIDENCE',
				'VENDOR',
				'EXTERNAL_EVIDENCE',
				'REPORT',
				'GENERAL',
				'CONTROL',
				'RISK',
				'CONTROL_APPROVALS',
				'POLICY_APPROVALS',
			])
			.optional(),
		dueDateFrom: z.string().min(1).optional(),
		dueDateTo: z.string().min(1).optional(),
	}),
	'userDocuments.list': z.strictObject({
		cursor: z.string().min(1).optional(),
		size: z.number().min(1).max(500).optional(),
		sort: z.enum(['createdAt', 'updatedAt']).optional(),
		sortDir: z.enum(['ASC', 'DESC']).optional(),
		includeTotalCount: z.boolean().optional(),
		'expand[]': z.array(z.enum(['downloadUrl'])).optional(),
		name: z.string().min(1).optional(),
		type: z
			.enum([
				'SEC_TRAINING',
				'PASSWORD_MANAGER_EVIDENCE',
				'AUTO_UPDATES_EVIDENCE',
				'HARD_DRIVE_ENCRYPTION_EVIDENCE',
				'ANTIVIRUS_EVIDENCE',
				'LOCK_SCREEN_EVIDENCE',
				'MFA_EVIDENCE',
				'HIPAA_TRAINING_EVIDENCE',
				'OFFBOARDING_EVIDENCE',
				'NIST_AI_TRAINING_EVIDENCE',
			])
			.optional(),
		userId: z.union([z.number(), z.string().regex(/^\d+$/)]),
	}),
	'usersPolicies.getPolicyVersionsForUser': z.strictObject({
		cursor: z.string().min(1).optional(),
		size: z.number().min(1).max(500).optional(),
		sort: z.enum(['createdAt', 'updatedAt']).optional(),
		sortDir: z.enum(['ASC', 'DESC']).optional(),
		includeTotalCount: z.boolean().optional(),
		'expand[]': z.array(z.enum(['policy', 'policyVersion'])).optional(),
		userId: z.union([z.number(), z.string().min(1)]),
	}),
	'users.list': z.strictObject({
		cursor: z.string().min(1).optional(),
		size: z.number().min(1).max(500).optional(),
		sort: z.enum(['createdAt', 'updatedAt']).optional(),
		sortDir: z.enum(['ASC', 'DESC']).optional(),
		includeTotalCount: z.boolean().optional(),
		'expand[]': z
			.array(
				z.enum([
					'backgroundChecks',
					'documents',
					'personnel',
					'identities',
					'roles',
				]),
			)
			.optional(),
		firstName: z.string().min(1).optional(),
		lastName: z.string().min(1).optional(),
	}),
	'users.get': z.strictObject({
		'expand[]': z
			.array(
				z.enum([
					'backgroundChecks',
					'documents',
					'personnel',
					'identities',
					'roles',
				]),
			)
			.optional(),
		userId: z.union([z.number(), z.string().min(1)]),
	}),
	'monitoringTestTickets.list': z.strictObject({
		workspaceId: z.union([z.number(), z.string().regex(/^\d+$/)]),
		testId: z.union([z.number(), z.string().regex(/^\d+$/)]),
		cursor: z.string().min(1).optional(),
		size: z.number().min(1).max(500).optional(),
		sort: z.enum(['createdAt', 'updatedAt']).optional(),
		sortDir: z.enum(['ASC', 'DESC']).optional(),
		includeTotalCount: z.boolean().optional(),
		isDone: z.boolean().optional(),
	}),
	'monitoringTestTickets.get': z.strictObject({
		workspaceId: z.union([z.number(), z.string().regex(/^\d+$/)]),
		testId: z.union([z.number(), z.string().regex(/^\d+$/)]),
		ticketId: z.union([z.number(), z.string().min(1)]),
	}),
	'monitors.list': z.strictObject({
		workspaceId: z.union([z.number(), z.string().regex(/^\d+$/)]),
		cursor: z.string().min(1).optional(),
		size: z.number().min(1).max(500).optional(),
		sort: z.enum(['createdAt', 'updatedAt']).optional(),
		sortDir: z.enum(['ASC', 'DESC']).optional(),
		includeTotalCount: z.boolean().optional(),
		'expand[]': z
			.array(z.enum(['controls', 'monitorInstances', 'disablingUser']))
			.optional(),
		checkResultStatus: z
			.enum(['READY', 'PASSED', 'FAILED', 'ERROR', 'PREAUDIT'])
			.optional(),
		checkStatus: z
			.enum(['UNUSED', 'NEW', 'ENABLED', 'DISABLED', 'TESTING'])
			.optional(),
		type: z
			.enum([
				'POLICY',
				'IN_DRATA',
				'AGENT',
				'INFRASTRUCTURE',
				'VERSION_CONTROL',
				'IDENTITY',
				'TICKETING',
				'HRIS',
				'OBSERVABILITY',
				'CUSTOM',
			])
			.optional(),
		testSource: z
			.enum(['DRATA', 'CUSTOM', 'EXTERNAL', 'ACORN', 'DRATA_LIBRARY'])
			.optional(),
		draft: z.boolean().optional(),
		name: z.string().min(1).optional(),
	}),
	'monitors.get': z.strictObject({
		workspaceId: z.union([z.number(), z.string().regex(/^\d+$/)]),
		testId: z.union([z.number(), z.string().regex(/^\d+$/)]),
		cursor: z.string().min(1).optional(),
		size: z.number().min(1).max(500).optional(),
		sort: z.enum(['createdAt', 'updatedAt']).optional(),
		sortDir: z.enum(['ASC', 'DESC']).optional(),
		'expand[]': z
			.array(z.enum(['controls', 'monitorInstances', 'disablingUser']))
			.optional(),
	}),
	'monitors.listExclusions': z.strictObject({
		workspaceId: z.union([z.number(), z.string().regex(/^\d+$/)]),
		testId: z.union([z.number(), z.string().regex(/^\d+$/)]),
		cursor: z.string().min(1).optional(),
		size: z.number().min(1).max(500).optional(),
		sort: z.enum(['createdAt', 'updatedAt']).optional(),
		sortDir: z.enum(['ASC', 'DESC']).optional(),
		includeTotalCount: z.boolean().optional(),
		'expand[]': z
			.array(z.enum(['connection', 'exclusionDesignator']))
			.optional(),
		targetId: z.string().min(1).optional(),
	}),
	'monitors.listCodebaseExclusions': z.strictObject({
		cursor: z.string().min(1).optional(),
		size: z.number().min(1).max(500).optional(),
		sort: z.enum(['createdAt', 'updatedAt']).optional(),
		sortDir: z.enum(['ASC', 'DESC']).optional(),
		includeTotalCount: z.boolean().optional(),
		'expand[]': z.array(z.enum(['exclusionDesignator'])).optional(),
		repositoryName: z.string().min(1).optional(),
		workspaceId: z.union([z.number(), z.string().regex(/^\d+$/)]),
		testId: z.union([z.number(), z.string().regex(/^\d+$/)]),
	}),
	'monitors.listTestFailures': z.strictObject({
		workspaceId: z.union([z.number(), z.string().regex(/^\d+$/)]),
		testId: z.union([z.number(), z.string().regex(/^\d+$/)]),
		cursor: z.string().min(1).optional(),
		size: z.number().min(1).max(500).optional(),
		sort: z.enum(['createdAt', 'updatedAt']).optional(),
		sortDir: z.enum(['ASC', 'DESC']).optional(),
		includeTotalCount: z.boolean().optional(),
		includeExclusions: z.boolean().optional(),
		'expand[]': z.array(z.enum(['tags'])).optional(),
	}),
	'monitors.listTestPasses': z.strictObject({
		workspaceId: z.union([z.number(), z.string().regex(/^\d+$/)]),
		testId: z.union([z.number(), z.string().regex(/^\d+$/)]),
		cursor: z.string().min(1).optional(),
		size: z.number().min(1).max(500).optional(),
		sort: z.enum(['createdAt', 'updatedAt']).optional(),
		sortDir: z.enum(['ASC', 'DESC']).optional(),
		includeTotalCount: z.boolean().optional(),
		'expand[]': z.array(z.enum(['tags'])).optional(),
	}),
	'vendorAssessmentSecurityReviews.getVendorSecurityReviewWorkflow':
		z.strictObject({
			vendorId: z.union([z.number(), z.string().regex(/^\d+$/)]),
			securityReviewId: z.union([z.number(), z.string().regex(/^\d+$/)]),
		}),
	'vendorCriteriaCreations.list': z.strictObject({
		workspaceId: z.union([z.number(), z.string().regex(/^\d+$/)]),
		cursor: z.string().min(1).optional(),
		size: z.number().min(1).max(500).optional(),
		sort: z.enum(['createdAt', 'updatedAt']).optional(),
		sortDir: z.enum(['ASC', 'DESC']).optional(),
		includeTotalCount: z.boolean().optional(),
		'statuses[]': z
			.array(
				z.enum(['PENDING', 'IN_PROGRESS', 'COMPLETED', 'FAILED', 'CANCELLED']),
			)
			.optional(),
	}),
	'vendorDocuments.list': z.strictObject({
		vendorId: z.union([z.number(), z.string().regex(/^\d+$/)]),
		cursor: z.string().min(1).optional(),
		size: z.number().min(1).max(500).optional(),
		sort: z.enum(['createdAt', 'updatedAt']).optional(),
		sortDir: z.enum(['ASC', 'DESC']).optional(),
		includeTotalCount: z.boolean().optional(),
		type: z
			.enum([
				'COMPLIANCE_REPORT',
				'COMPLIANCE_REPORT_REVIEW',
				'BRIDGE_LETTER',
				'UPLOADED_COMPLIANCE_REPORT_REVIEW',
				'QUESTIONNAIRE_ATTACHMENT',
				'SOC_DOCUMENT',
				'QUESTIONNAIRE_REPORT',
				'TRUST_CENTER_PAGE',
			])
			.optional(),
		'expand[]': z.array(z.enum(['downloadUrl'])).optional(),
	}),
	'vendorQuestionnaireTemplates.list': z.strictObject({
		cursor: z.string().min(1).optional(),
		size: z.number().min(1).max(500).optional(),
		sort: z.enum(['createdAt', 'updatedAt']).optional(),
		sortDir: z.enum(['ASC', 'DESC']).optional(),
		includeTotalCount: z.boolean().optional(),
		title: z.string().min(1).optional(),
		status: z.enum(['ACTIVE', 'DRAFT']).optional(),
		'riskLevels[]': z
			.array(z.enum(['NONE', 'LOW', 'MODERATE', 'HIGH']))
			.optional(),
		'categories[]': z
			.array(
				z.enum([
					'ENGINEERING',
					'PRODUCT',
					'MARKETING',
					'CS',
					'SALES',
					'FINANCE',
					'HR',
					'ADMINISTRATIVE',
					'SECURITY',
					'LEGAL',
					'INFORMATION_TECHNOLOGY',
				]),
			)
			.optional(),
	}),
	'vendorQuestionnaireTemplates.listQuestions': z.strictObject({
		cursor: z.string().min(1).optional(),
		size: z.number().min(1).max(500).optional(),
		sort: z.enum(['createdAt', 'updatedAt']).optional(),
		sortDir: z.enum(['ASC', 'DESC']).optional(),
		includeTotalCount: z.boolean().optional(),
		questionnaireId: z.union([z.number(), z.string().regex(/^\d+$/)]),
	}),
	'vendorQuestionnaires.list': z.strictObject({
		vendorId: z.union([z.number(), z.string().regex(/^\d+$/)]),
		cursor: z.string().min(1).optional(),
		size: z.number().min(1).max(500).optional(),
		sort: z.enum(['createdAt', 'updatedAt']).optional(),
		sortDir: z.enum(['ASC', 'DESC']).optional(),
		includeTotalCount: z.boolean().optional(),
	}),
	'vendorQuestionnaires.listQuestions': z.strictObject({
		cursor: z.string().min(1).optional(),
		size: z.number().min(1).max(500).optional(),
		sort: z.enum(['createdAt', 'updatedAt']).optional(),
		sortDir: z.enum(['ASC', 'DESC']).optional(),
		includeTotalCount: z.boolean().optional(),
		vendorId: z.union([z.number(), z.string().regex(/^\d+$/)]),
		questionnaireId: z.union([z.number(), z.string().regex(/^\d+$/)]),
	}),
	'vendorQuestionnaires.get': z.strictObject({
		vendorId: z.union([z.number(), z.string().regex(/^\d+$/)]),
		questionnaireId: z.union([z.number(), z.string().regex(/^\d+$/)]),
	}),
	'vendorRiskLevels.list': z.strictObject({
		cursor: z.string().min(1).optional(),
		size: z.number().min(1).max(500).optional(),
		sort: z.enum(['createdAt', 'updatedAt']).optional(),
		sortDir: z.enum(['ASC', 'DESC']).optional(),
		includeTotalCount: z.boolean().optional(),
	}),
	'vendorSecurityReviews.list': z.strictObject({
		vendorId: z.union([z.number(), z.string().regex(/^\d+$/)]),
		cursor: z.string().min(1).optional(),
		size: z.number().min(1).max(500).optional(),
		sort: z.enum(['createdAt', 'updatedAt']).optional(),
		sortDir: z.enum(['ASC', 'DESC']).optional(),
		includeTotalCount: z.boolean().optional(),
		'status[]': z
			.array(
				z.enum(['NOT_YET_STARTED', 'IN_PROGRESS', 'COMPLETED', 'NOT_REQUIRED']),
			)
			.optional(),
		'type[]': z
			.array(z.enum(['SECURITY', 'SOC_REPORT', 'UPLOAD_REPORT']))
			.optional(),
		'decision[]': z
			.array(
				z.enum(['PENDING', 'APPROVED', 'APPROVED_WITH_CONDITIONS', 'REJECTED']),
			)
			.optional(),
		'expand[]': z.array(z.enum(['user', 'requesterUser'])).optional(),
		createdAtFrom: z.string().min(1).optional(),
		createdAtTo: z.string().min(1).optional(),
		updatedAtFrom: z.string().min(1).optional(),
		updatedAtTo: z.string().min(1).optional(),
	}),
	'vendorSecurityReviews.listAcrossVendors': z.strictObject({
		cursor: z.string().min(1).optional(),
		size: z.number().min(1).max(500).optional(),
		sort: z.enum(['createdAt', 'updatedAt']).optional(),
		sortDir: z.enum(['ASC', 'DESC']).optional(),
		includeTotalCount: z.boolean().optional(),
		'status[]': z
			.array(
				z.enum(['NOT_YET_STARTED', 'IN_PROGRESS', 'COMPLETED', 'NOT_REQUIRED']),
			)
			.optional(),
		'type[]': z
			.array(z.enum(['SECURITY', 'SOC_REPORT', 'UPLOAD_REPORT']))
			.optional(),
		'decision[]': z
			.array(
				z.enum(['PENDING', 'APPROVED', 'APPROVED_WITH_CONDITIONS', 'REJECTED']),
			)
			.optional(),
		'expand[]': z.array(z.enum(['user', 'requesterUser', 'vendor'])).optional(),
		createdAtFrom: z.string().min(1).optional(),
		createdAtTo: z.string().min(1).optional(),
		updatedAtFrom: z.string().min(1).optional(),
		updatedAtTo: z.string().min(1).optional(),
		'vendorIds[]': z.array(z.number()).optional(),
	}),
	'vendorSecurityReviews.get': z.strictObject({
		vendorId: z.union([z.number(), z.string().regex(/^\d+$/)]),
		securityReviewId: z.union([z.number(), z.string().regex(/^\d+$/)]),
		'expand[]': z.array(z.enum(['user', 'requesterUser'])).optional(),
	}),
	'vendorSecurityReviews.getSummaryStatus': z.strictObject({
		vendorId: z.union([z.number(), z.string().regex(/^\d+$/)]),
		securityReviewId: z.union([z.number(), z.string().regex(/^\d+$/)]),
	}),
	'vendorSecurityReviews.listSecurityQuestionnaires': z.strictObject({
		vendorId: z.union([z.number(), z.string().regex(/^\d+$/)]),
		securityReviewId: z.union([z.number(), z.string().regex(/^\d+$/)]),
		cursor: z.string().min(1).optional(),
		size: z.number().min(1).max(500).optional(),
		sort: z.enum(['createdAt', 'updatedAt']).optional(),
		sortDir: z.enum(['ASC', 'DESC']).optional(),
		includeTotalCount: z.boolean().optional(),
	}),
	'vendorSecurityReviews.listSecurityReviewActions': z.strictObject({
		vendorId: z.union([z.number(), z.string().regex(/^\d+$/)]),
		securityReviewId: z.union([z.number(), z.string().regex(/^\d+$/)]),
	}),
	'vendorTypes.list': z.strictObject({
		cursor: z.string().min(1).optional(),
		size: z.number().min(1).max(500).optional(),
		sort: z.enum(['createdAt', 'updatedAt']).optional(),
		sortDir: z.enum(['ASC', 'DESC']).optional(),
		includeTotalCount: z.boolean().optional(),
	}),
	'vendorCriteria.list': z.strictObject({
		cursor: z.string().min(1).optional(),
		size: z.number().min(1).max(500).optional(),
		sort: z.enum(['createdAt', 'updatedAt']).optional(),
		sortDir: z.enum(['ASC', 'DESC']).optional(),
		includeTotalCount: z.boolean().optional(),
		name: z.string().min(1).optional(),
		'impactLevels[]': z
			.array(
				z.enum([
					'INSIGNIFICANT',
					'MINOR',
					'MODERATE',
					'MAJOR',
					'CRITICAL',
					'UNSCORED',
				]),
			)
			.optional(),
		'vendorRiskLevelIds[]': z.array(z.number()).optional(),
		'vendorTypeIds[]': z.array(z.number()).optional(),
		isDraft: z.boolean().optional(),
		securityReviewId: z.number().optional(),
		'criterionTypes[]': z
			.array(z.enum(['CUSTOM', 'DEFAULT', 'AI_GENERATED']))
			.optional(),
		'severities[]': z.array(z.enum(['LOW', 'MEDIUM', 'HIGH'])).optional(),
		'expand[]': z
			.array(z.enum(['vendorTypes', 'impactLevels', 'questionnaireFile']))
			.optional(),
	}),
	'vendorCriteria.get': z.strictObject({
		criterionId: z.union([z.number(), z.string().regex(/^\d+$/)]),
	}),
	'vendors.list': z.strictObject({
		cursor: z.string().min(1).optional(),
		size: z.number().min(1).max(500).optional(),
		sort: z.enum(['createdAt', 'updatedAt']).optional(),
		sortDir: z.enum(['ASC', 'DESC']).optional(),
		includeTotalCount: z.boolean().optional(),
		category: z
			.enum([
				'ENGINEERING',
				'PRODUCT',
				'MARKETING',
				'CS',
				'SALES',
				'FINANCE',
				'HR',
				'ADMINISTRATIVE',
				'SECURITY',
				'LEGAL',
				'INFORMATION_TECHNOLOGY',
				'NONE',
			])
			.optional(),
		'categories[]': z
			.array(
				z.enum([
					'ENGINEERING',
					'PRODUCT',
					'MARKETING',
					'CS',
					'SALES',
					'FINANCE',
					'HR',
					'ADMINISTRATIVE',
					'SECURITY',
					'LEGAL',
					'INFORMATION_TECHNOLOGY',
					'NONE',
				]),
			)
			.optional(),
		'expand[]': z
			.array(
				z.enum([
					'customFields',
					'documents',
					'integrations',
					'lastQuestionnaire',
					'latestSecurityReviews',
					'reviews',
					'vendorUser',
					'vendorRelationshipContact',
					'dataAccessedOrProcessed',
					'scheduleConfiguration',
					'customVendorType',
					'inherentRiskLevel',
					'residualRiskLevel',
				]),
			)
			.optional(),
		impactLevel: z
			.enum([
				'INSIGNIFICANT',
				'MINOR',
				'MODERATE',
				'MAJOR',
				'CRITICAL',
				'UNSCORED',
			])
			.optional(),
		renewalDate: z.string().min(1).optional(),
		renewalScheduleType: z
			.enum([
				'ONE_MONTH',
				'TWO_MONTHS',
				'THREE_MONTHS',
				'SIX_MONTHS',
				'ONE_YEAR',
				'CUSTOM',
				'NONE',
			])
			.optional(),
		risk: z.enum(['NONE', 'LOW', 'MODERATE', 'HIGH']).optional(),
		status: z
			.enum([
				'PROSPECTIVE',
				'ACTIVE',
				'ARCHIVED',
				'APPROVED',
				'REJECTED',
				'FLAGGED',
				'ON_HOLD',
				'OFFBOARDED',
				'UNDER_REVIEW',
				'NONE',
			])
			.optional(),
		'statuses[]': z
			.array(
				z.enum([
					'PROSPECTIVE',
					'ACTIVE',
					'ARCHIVED',
					'APPROVED',
					'REJECTED',
					'FLAGGED',
					'ON_HOLD',
					'OFFBOARDED',
					'UNDER_REVIEW',
					'NONE',
					'CURRENT',
				]),
			)
			.optional(),
		type: z
			.enum(['VENDOR', 'SUPPLIER', 'CONTRACTOR', 'PARTNER', 'OTHER', 'NONE'])
			.optional(),
		'types[]': z
			.array(
				z.enum([
					'VENDOR',
					'SUPPLIER',
					'CONTRACTOR',
					'PARTNER',
					'OTHER',
					'NONE',
				]),
			)
			.optional(),
		isSubProcessor: z.boolean().optional(),
		'vendorTypeIds[]': z.array(z.number()).optional(),
		'nextReviewDeadlineStatus[]': z
			.array(z.enum(['NO_RENEWAL', 'DUE_SOON', 'OVERDUE']))
			.optional(),
		actionRequired: z.boolean().optional(),
		'vendorUserIds[]': z.array(z.number()).optional(),
	}),
	'vendors.search': z.strictObject({
		cursor: z.string().min(1).optional(),
		size: z.number().min(1).max(500).optional(),
		sort: z.enum(['createdAt', 'updatedAt', 'name', 'renewalDate']).optional(),
		sortDir: z.enum(['ASC', 'DESC']).optional(),
		includeTotalCount: z.boolean().optional(),
		'expand[]': z
			.array(
				z.enum([
					'customFields',
					'documents',
					'latestSecurityReviews',
					'vendorUser',
					'lastQuestionnaire',
				]),
			)
			.optional(),
		'facets[]': z
			.array(
				z.enum([
					'status',
					'category',
					'vendorTypeId',
					'risk',
					'impactLevel',
					'isSubProcessor',
					'securityReviewStatus',
					'securityReviewDecision',
					'scheduledQuestionnaireStatus',
				]),
			)
			.optional(),
		q: z.string().min(1).optional(),
		'status[]': z
			.array(
				z.enum([
					'PROSPECTIVE',
					'ACTIVE',
					'ARCHIVED',
					'APPROVED',
					'REJECTED',
					'FLAGGED',
					'ON_HOLD',
					'OFFBOARDED',
					'UNDER_REVIEW',
					'NONE',
				]),
			)
			.optional(),
		'category[]': z
			.array(
				z.enum([
					'ENGINEERING',
					'PRODUCT',
					'MARKETING',
					'CS',
					'SALES',
					'FINANCE',
					'HR',
					'ADMINISTRATIVE',
					'SECURITY',
					'LEGAL',
					'INFORMATION_TECHNOLOGY',
					'NONE',
				]),
			)
			.optional(),
		'vendorTypeIds[]': z.array(z.number()).optional(),
		risk: z.enum(['NONE', 'LOW', 'MODERATE', 'HIGH']).optional(),
		impactLevel: z
			.enum([
				'INSIGNIFICANT',
				'MINOR',
				'MODERATE',
				'MAJOR',
				'CRITICAL',
				'UNSCORED',
			])
			.optional(),
		isSubProcessor: z.boolean().optional(),
		renewalDateGte: z.string().min(1).optional(),
		renewalDateLte: z.string().min(1).optional(),
		renewalScheduleType: z
			.enum([
				'ONE_MONTH',
				'TWO_MONTHS',
				'THREE_MONTHS',
				'SIX_MONTHS',
				'ONE_YEAR',
				'CUSTOM',
				'NONE',
			])
			.optional(),
		'nextReviewDeadlineStatus[]': z
			.array(z.enum(['NO_RENEWAL', 'DUE_SOON', 'OVERDUE']))
			.optional(),
		actionRequired: z.boolean().optional(),
		'vendorUserIds[]': z.array(z.number()).optional(),
		'securityReviewStatus[]': z
			.array(
				z.enum(['NOT_YET_STARTED', 'IN_PROGRESS', 'COMPLETED', 'NOT_REQUIRED']),
			)
			.optional(),
		'securityReviewDecision[]': z
			.array(
				z.enum(['PENDING', 'APPROVED', 'APPROVED_WITH_CONDITIONS', 'REJECTED']),
			)
			.optional(),
		'scheduledQuestionnaireStatus[]': z
			.array(z.enum(['ENABLED', 'DISABLED']))
			.optional(),
		customFields: z
			.array(
				z.strictObject({
					customFieldId: z.number().optional(),
					name: z.string().min(1).optional(),
					value: z.string().min(1),
				}),
			)
			.optional(),
		customRangeFields: z
			.array(
				z.strictObject({
					customFieldId: z.number().optional(),
					name: z.string().min(1).optional(),
					gte: z.string().min(1).optional(),
					lte: z.string().min(1).optional(),
				}),
			)
			.optional(),
	}),
	'vendors.getStats': z.strictObject({
		'expand[]': z.array(
			z.enum([
				'reminder',
				'hasPii',
				'businessUnits',
				'passwordPolicy',
				'status',
				'isCritical',
				'isSubProcessor',
				'type',
				'risk',
				'impactLevel',
			]),
		),
		includeArchived: z.boolean().optional(),
	}),
	'vendors.get': z.strictObject({
		vendorId: z.union([z.number(), z.string().regex(/^\d+$/)]),
		'expand[]': z
			.array(
				z.enum([
					'customFields',
					'documents',
					'integrations',
					'lastQuestionnaire',
					'latestSecurityReviews',
					'reviews',
					'vendorUser',
					'vendorRelationshipContact',
					'dataAccessedOrProcessed',
					'scheduleConfiguration',
					'customVendorType',
					'inherentRiskLevel',
					'residualRiskLevel',
				]),
			)
			.optional(),
	}),
	'discoveredVendors.list': z.strictObject({
		cursor: z.string().min(1).optional(),
		size: z.number().min(1).max(50).optional(),
		sort: z.enum(['createdAt', 'updatedAt']).optional(),
		sortDir: z.enum(['ASC', 'DESC']).optional(),
		includeTotalCount: z.boolean().optional(),
	}),
	'vendorCatalog.search': z.strictObject({ q: z.string().min(1).optional() }),
	'trustOverview.get': z.strictObject({
		vendorId: z.union([z.number(), z.string().regex(/^\d+$/)]),
	}),
	'scopedPersonnelGroups.list': z.strictObject({
		workspaceId: z.union([z.number(), z.string().regex(/^\d+$/)]),
		cursor: z.string().min(1).optional(),
		size: z.number().min(1).max(500).optional(),
		sort: z.enum(['createdAt', 'updatedAt']).optional(),
		sortDir: z.enum(['ASC', 'DESC']).optional(),
	}),
	'scopedPersonnelGroups.getScopedPersonnelCounts': z.strictObject({
		workspaceId: z.union([z.number(), z.string().regex(/^\d+$/)]),
	}),
	'workspaces.list': z.strictObject({
		cursor: z.string().min(1).optional(),
		size: z.number().min(1).max(500).optional(),
		sort: z.enum(['createdAt', 'updatedAt']).optional(),
		sortDir: z.enum(['ASC', 'DESC']).optional(),
		includeTotalCount: z.boolean().optional(),
		'expand[]': z.array(z.enum(['frameworks', 'personnelScope'])).optional(),
	}),
	'customConnections.list': z.strictObject({
		cursor: z.string().min(1).optional(),
		size: z.number().min(1).max(500).optional(),
		sort: z.enum(['createdAt', 'updatedAt']).optional(),
		sortDir: z.enum(['ASC', 'DESC']).optional(),
		includeTotalCount: z.boolean().optional(),
		'expand[]': z
			.array(z.enum(['createdByUser', 'customResources', 'workspaces']))
			.optional(),
		name: z.string().min(1).optional(),
		workspaceId: z.number().optional(),
	}),
	'customConnections.create': z.strictObject({
		body: z.strictObject({
			name: z.string().min(1),
			providerTypes: z.array(z.enum(['CUSTOM', 'MDM', 'HRIS'])),
			workspaceIds: z.array(z.number()).optional(),
			schema: z.record(z.string(), z.unknown()),
			sampleData: z.record(z.string(), z.unknown()),
			description: z.string().min(1).optional().nullable(),
			displayNameKey: z.string().min(1).optional(),
		}),
	}),
	'customConnections.get': z.strictObject({
		connectionId: z.union([z.number(), z.string().regex(/^\d+$/)]),
		'expand[]': z
			.array(z.enum(['createdByUser', 'customResources', 'workspaces']))
			.optional(),
	}),
	'customConnections.update': z.strictObject({
		connectionId: z.union([z.number(), z.string().regex(/^\d+$/)]),
		body: z.strictObject({
			clientAlias: z.string().min(1).optional().nullable(),
			description: z.string().min(1).optional(),
		}),
	}),
	'customConnections.delete': z.strictObject({
		connectionId: z.union([z.number(), z.string().regex(/^\d+$/)]),
	}),
	'customConnections.getResourceAttributes': z.strictObject({
		workspaceId: z.union([z.number(), z.string().regex(/^\d+$/)]),
		resourceId: z.union([z.number(), z.string().min(1)]),
		connectionId: z.union([z.number(), z.string().min(1)]),
	}),
	'accessReview.createApplication': z.strictObject({
		body: z.strictObject({
			name: z.string().min(1),
			websiteUrl: z.string().min(1).optional(),
			reviewersIds: z.array(z.number()),
		}),
	}),
	'accessReview.updateApplication': z.strictObject({
		applicationId: z.union([z.number(), z.string().regex(/^\d+$/)]),
		body: z.strictObject({
			name: z.string().min(1).optional(),
			websiteUrl: z.string().min(1).optional().nullable(),
			reviewersIds: z.array(z.number()).optional(),
		}),
	}),
	'accessReview.deleteApplication': z.strictObject({
		applicationId: z.union([z.number(), z.string().regex(/^\d+$/)]),
	}),
	'accessReview.loadApplicationUsers': z.strictObject({
		applicationId: z.union([z.number(), z.string().regex(/^\d+$/)]),
		body: z.strictObject({
			identities: z.array(
				z.strictObject({
					identityId: z.string().min(1),
					username: z.string().min(1),
					email: z.string().min(1),
					roles: z.array(z.string().min(1)).optional(),
				}),
			),
		}),
	}),
	'accessReview.conductReview': z.strictObject({
		body: z.strictObject({
			startingDate: z.iso.datetime({ offset: true }),
			endingDate: z.iso.datetime({ offset: true }),
			applications: z.array(
				z.strictObject({
					applicationId: z.number(),
					reviewersIds: z.array(z.number()),
				}),
			),
		}),
	}),
	'accessReview.updatePeriodApplication': z.strictObject({
		periodId: z.union([z.number(), z.string().regex(/^\d+$/)]),
		reviewAppId: z.union([z.number(), z.string().regex(/^\d+$/)]),
		body: z.strictObject({ reviewersIds: z.array(z.number()).optional() }),
	}),
	'accessReview.getPeriodEvidencePackage': z.strictObject({
		periodId: z.union([z.number(), z.string().regex(/^\d+$/)]),
	}),
	'accessReview.performPeriodApplicationAction': z.strictObject({
		periodId: z.union([z.number(), z.string().regex(/^\d+$/)]),
		reviewAppId: z.union([z.number(), z.string().regex(/^\d+$/)]),
		body: z.strictObject({
			action: z.enum(['complete']),
			markUnreviewedUsersOutOfScope: z.boolean().optional(),
		}),
	}),
	'accessReview.performPeriodAction': z.strictObject({
		periodId: z.union([z.number(), z.string().regex(/^\d+$/)]),
		body: z.strictObject({ action: z.enum(['complete']) }),
	}),
	'agentReviews.initiate': z.strictObject({
		vendorId: z.union([z.number(), z.string().regex(/^\d+$/)]),
		securityReviewId: z.union([z.number(), z.string().regex(/^\d+$/)]),
		body: z.record(z.string(), z.unknown()),
	}),
	'agentReviews.confirmCriteria': z.strictObject({
		vendorId: z.union([z.number(), z.string().regex(/^\d+$/)]),
		securityReviewId: z.union([z.number(), z.string().regex(/^\d+$/)]),
		body: z.strictObject({
			criterionIds: z
				.array(z.number().min(1).max(1000000000))
				.min(1)
				.optional(),
		}),
	}),
	'agentReviews.startAssessment': z.strictObject({
		vendorId: z.union([z.number(), z.string().regex(/^\d+$/)]),
		securityReviewId: z.union([z.number(), z.string().regex(/^\d+$/)]),
		body: z.record(z.string(), z.unknown()),
	}),
	'agentReviews.stopAssessment': z.strictObject({
		vendorId: z.union([z.number(), z.string().regex(/^\d+$/)]),
		securityReviewId: z.union([z.number(), z.string().regex(/^\d+$/)]),
		body: z.record(z.string(), z.unknown()),
	}),
	'agentReviews.generateFollowUpQuestionnaire': z.strictObject({
		vendorId: z.union([z.number(), z.string().regex(/^\d+$/)]),
		securityReviewId: z.union([z.number(), z.string().regex(/^\d+$/)]),
		body: z.record(z.string(), z.unknown()),
	}),
	'agentReviews.requestObservationSuggestions': z.strictObject({
		vendorId: z.union([z.number(), z.string().regex(/^\d+$/)]),
		securityReviewId: z.union([z.number(), z.string().regex(/^\d+$/)]),
		body: z.record(z.string(), z.unknown()),
	}),
	'agentReviews.sendFollowUpQuestionnaire': z.strictObject({
		vendorId: z.union([z.number(), z.string().regex(/^\d+$/)]),
		securityReviewId: z.union([z.number(), z.string().regex(/^\d+$/)]),
		body: z.strictObject({
			email: z.array(z.string().min(1)).min(1),
			cc: z.array(z.string().min(1)).optional(),
			bcc: z.array(z.string().min(1)).optional(),
			emailSubject: z.string().min(1).optional(),
			emailContent: z.string().min(1).optional(),
		}),
	}),
	'agentReviews.finalize': z.strictObject({
		vendorId: z.union([z.number(), z.string().regex(/^\d+$/)]),
		securityReviewId: z.union([z.number(), z.string().regex(/^\d+$/)]),
		body: z.strictObject({
			decision: z.enum([
				'PENDING',
				'APPROVED',
				'APPROVED_WITH_CONDITIONS',
				'REJECTED',
			]),
			note: z.string().min(1).optional(),
		}),
	}),
	'agentReviews.uploadDocuments': z.strictObject({
		vendorId: z.union([z.number(), z.string().regex(/^\d+$/)]),
		securityReviewId: z.union([z.number(), z.string().regex(/^\d+$/)]),
		body: z.strictObject({
			files: z.array(binaryFile).min(1),
			type: z
				.enum([
					'COMPLIANCE_REPORT',
					'COMPLIANCE_REPORT_REVIEW',
					'BRIDGE_LETTER',
					'UPLOADED_COMPLIANCE_REPORT_REVIEW',
					'QUESTIONNAIRE_ATTACHMENT',
					'SOC_DOCUMENT',
					'QUESTIONNAIRE_REPORT',
					'TRUST_CENTER_PAGE',
				])
				.optional(),
		}),
	}),
	'agentReviews.collectPublicDocuments': z.strictObject({
		vendorId: z.union([z.number(), z.string().regex(/^\d+$/)]),
		securityReviewId: z.union([z.number(), z.string().regex(/^\d+$/)]),
		body: z.record(z.string(), z.unknown()),
	}),
	'agentReviews.getAccessRequestRequirements': z.strictObject({
		vendorId: z.union([z.number(), z.string().regex(/^\d+$/)]),
		securityReviewId: z.union([z.number(), z.string().regex(/^\d+$/)]),
	}),
	'agentReviews.requestTrustCenterAccess': z.strictObject({
		vendorId: z.union([z.number(), z.string().regex(/^\d+$/)]),
		securityReviewId: z.union([z.number(), z.string().regex(/^\d+$/)]),
		body: z.strictObject({
			fields: z.record(z.string(), z.unknown()).optional(),
		}),
	}),
	'agentReviews.provideTrustCenterAccessLink': z.strictObject({
		vendorId: z.union([z.number(), z.string().regex(/^\d+$/)]),
		securityReviewId: z.union([z.number(), z.string().regex(/^\d+$/)]),
		body: z.strictObject({ accessLink: z.string().min(1) }),
	}),
	'agentReviews.skipTrustCenterAccessRequest': z.strictObject({
		vendorId: z.union([z.number(), z.string().regex(/^\d+$/)]),
		securityReviewId: z.union([z.number(), z.string().regex(/^\d+$/)]),
		body: z.record(z.string(), z.unknown()),
	}),
	'auditRequestControls.mapControls': z.strictObject({
		workspaceId: z.union([z.number(), z.string().regex(/^\d+$/)]),
		auditId: z.union([pathId, z.number().int().nonnegative()]),
		requestId: z.union([z.number(), z.string().regex(/^\d+$/)]),
		body: z.strictObject({ controlIds: z.array(z.number()).min(1) }),
	}),
	'auditRequestControls.unmapControls': z.strictObject({
		workspaceId: z.union([z.number(), z.string().regex(/^\d+$/)]),
		auditId: z.union([pathId, z.number().int().nonnegative()]),
		requestId: z.union([z.number(), z.string().regex(/^\d+$/)]),
		body: z.strictObject({ controlIds: z.array(z.number()).min(1) }),
	}),
	'auditRequestDcfSuggestions.decideDcfSuggestion': z.strictObject({
		workspaceId: z.union([z.number(), z.string().regex(/^\d+$/)]),
		auditId: z.union([pathId, z.number().int().nonnegative()]),
		requestId: z.union([z.number(), z.string().regex(/^\d+$/)]),
		suggestionId: z.union([z.number(), z.string().regex(/^\d+$/)]),
		body: z.strictObject({ action: z.enum(['ACCEPT', 'REJECT']) }),
	}),
	'auditRequestDcfSuggestions.acceptDcfSuggestions': z.strictObject({
		workspaceId: z.union([z.number(), z.string().regex(/^\d+$/)]),
		auditId: z.union([pathId, z.number().int().nonnegative()]),
		body: z.strictObject({
			requestIds: z.array(z.number()).min(1).optional(),
			allRequests: z.boolean().optional(),
			confidenceLevels: z
				.array(z.enum(['HIGH', 'MEDIUM', 'LOW']))
				.min(1)
				.optional(),
		}),
	}),
	'auditRequestDcfSuggestions.generateDcfSuggestions': z.strictObject({
		workspaceId: z.union([z.number(), z.string().regex(/^\d+$/)]),
		auditId: z.union([pathId, z.number().int().nonnegative()]),
		body: z.strictObject({ requestIds: z.array(z.number()).min(1) }),
	}),
	'auditRequestEvidenceAnalysis.decideEvidenceAnalysis': z.strictObject({
		workspaceId: z.union([z.number(), z.string().regex(/^\d+$/)]),
		auditId: z.union([pathId, z.number().int().nonnegative()]),
		requestId: z.union([z.number(), z.string().regex(/^\d+$/)]),
		body: z.strictObject({
			action: z.enum(['ACCEPT_AS_IS']),
			reason: z.string().min(1).optional().nullable(),
		}),
	}),
	'auditRequestEvidenceAnalysis.evaluateEvidence': z.strictObject({
		workspaceId: z.union([z.number(), z.string().regex(/^\d+$/)]),
		auditId: z.union([pathId, z.number().int().nonnegative()]),
		body: z.strictObject({
			requestIds: z.array(z.number()).min(1),
			replaceAcceptedResults: z.boolean().optional(),
		}),
	}),
	'audits.create': z.strictObject({
		workspaceId: z.union([z.number(), z.string().regex(/^\d+$/)]),
		body: z.strictObject({
			frameworkType: z.enum([
				'SOC_2_TYPE_1',
				'SOC_2_TYPE_2',
				'ISO_27001',
				'HIPAA',
				'PCI',
				'GDPR',
				'SCF',
				'NIST80053',
				'NISTCSF',
				'CMMC',
				'NIST800171',
				'MSSSPA',
				'FFIEC',
				'CCPA',
				'ISO_27701',
				'COBIT',
				'SOX_ITGC',
				'ISO_27001_2022',
				'CCM',
				'CYBER_ESSENTIALS',
				'ISO_27017_2015',
				'ISO_27018_2019',
				'NISTAI',
				'PCI4',
				'FEDRAMP',
				'NISTCSF2',
				'NIS2',
				'DORA',
				'ISO_42001_2023',
				'DRATA_ESSENTIALS',
				'NIST800171R3',
				'CIS8',
				'CYBER_ESSENTIALS_32',
				'FEDRAMP20X',
				'HITRUST',
				'MSSSPA11',
				'ESSENTIAL_EIGHT',
				'NYDFS',
				'TISAX',
				'ISO_27018_2025',
				'CCPA2026',
				'ISO_27701_2025',
				'CPS230',
				'CYFUN',
				'AIUC_1',
				'EU_CRA',
				'AIUC_1_26Q3',
				'AIUC_1_26Q4',
				'ISO_27017_2026',
				'CUSTOM',
			]),
			customFrameworkId: z.string().min(1).optional().nullable(),
			startDate: z.string().min(1),
			endDate: z.string().min(1),
			auditType: z
				.enum(['FULL_AUDIT', 'DOWNLOAD_ONLY_AUDIT'])
				.optional()
				.nullable(),
			isInternalAudit: z.boolean().optional(),
			config: z
				.strictObject({
					enablePreAuditPackage: z.boolean(),
					includeControlMapping: z.boolean(),
					includeConnections: z.boolean(),
					includeVendors: z.boolean(),
					includeAssets: z.boolean(),
					includeEvidenceLibrary: z.boolean(),
					includeInfrastructure: z.boolean(),
					includeVersionControl: z.boolean(),
					includeCompanyInfo: z.boolean(),
					includeLinks: z.boolean(),
					includePersonnel: z.boolean(),
					includePolicies: z.boolean(),
				})
				.optional(),
			connectionId: z.number().optional().nullable(),
			externalEngagementId: z.string().min(1).optional().nullable(),
		}),
	}),
	'assets.create': z.strictObject({
		body: z.strictObject({
			name: z.string().min(1),
			description: z.string().min(1),
			notes: z.string().min(1).optional(),
			assetClassTypes: z.array(
				z.enum([
					'HARDWARE',
					'POLICY',
					'DOCUMENT',
					'PERSONNEL',
					'SOFTWARE',
					'CODE',
					'CONTAINER',
					'COMPUTE',
					'NETWORKING',
					'DATABASE',
					'STORAGE',
				]),
			),
			assetType: z.enum(['PHYSICAL', 'VIRTUAL']),
			ownerId: z.number(),
			associatedId: z.string().min(1).optional(),
			removedAt: z.string().min(1).optional(),
			externalId: z.string().min(1).optional(),
			externalOwnerId: z.string().min(1).optional(),
			customFields: z
				.array(
					z.strictObject({
						id: z.number().optional(),
						name: z.string().min(1).optional(),
						value: z.union([z.string(), z.number(), z.boolean()]).nullable(),
					}),
				)
				.optional(),
		}),
	}),
	'assets.update': z.strictObject({
		assetId: z.union([z.number(), z.string().regex(/^\d+$/)]),
		body: z.strictObject({
			name: z.string().min(1).optional(),
			description: z.string().min(1).optional(),
			notes: z.string().min(1).optional(),
			ownerId: z.number().optional(),
			assetClassTypes: z
				.array(
					z.enum([
						'HARDWARE',
						'POLICY',
						'DOCUMENT',
						'PERSONNEL',
						'SOFTWARE',
						'CODE',
						'CONTAINER',
						'COMPUTE',
						'NETWORKING',
						'DATABASE',
						'STORAGE',
					]),
				)
				.optional(),
			assetType: z.enum(['PHYSICAL', 'VIRTUAL']).optional(),
			customFields: z
				.array(
					z.strictObject({
						id: z.number().optional(),
						name: z.string().min(1).optional(),
						value: z.union([z.string(), z.number(), z.boolean()]).nullable(),
					}),
				)
				.optional(),
		}),
	}),
	'assets.delete': z.strictObject({
		assetId: z.union([z.number(), z.string().regex(/^\d+$/)]),
	}),
	'backgroundChecks.create': z.strictObject({
		body: z.strictObject({
			userId: z.number(),
			url: z.string().min(1),
			filedAt: z.string().min(1),
		}),
	}),
	'complianceCheckExclusions.bulkExcludePersonnel': z.strictObject({
		workspaceId: z.union([z.number(), z.string().regex(/^\d+$/)]),
		body: z.strictObject({
			targetIds: z.array(z.string().min(1)).min(1),
			complianceCheckTypes: z.array(
				z.enum([
					'FULL_COMPLIANCE',
					'ACCEPTED_POLICIES',
					'IDENTITY_MFA',
					'BG_CHECK',
					'AGENT_INSTALLED',
					'PASSWORD_MANAGER',
					'HDD_ENCRYPTION',
					'ANTIVIRUS',
					'AUTO_UPDATES',
					'LOCK_SCREEN',
					'SECURITY_TRAINING',
					'LOCATION_SERVICES',
					'HIPAA_TRAINING',
					'OFFBOARDING',
					'NIST_AI_TRAINING',
				]),
			),
			reason: z.string().min(1),
			startDate: z.string().min(1),
			endDate: z.string().min(1).optional().nullable(),
		}),
	}),
	'complianceCheckExclusions.bulkDeleteExclusions': z.strictObject({
		workspaceId: z.union([z.number(), z.string().regex(/^\d+$/)]),
		body: z.strictObject({
			targetIds: z.array(z.string().min(1)).min(1),
			complianceCheckTypes: z.array(
				z.enum([
					'FULL_COMPLIANCE',
					'ACCEPTED_POLICIES',
					'IDENTITY_MFA',
					'BG_CHECK',
					'AGENT_INSTALLED',
					'PASSWORD_MANAGER',
					'HDD_ENCRYPTION',
					'ANTIVIRUS',
					'AUTO_UPDATES',
					'LOCK_SCREEN',
					'SECURITY_TRAINING',
					'LOCATION_SERVICES',
					'HIPAA_TRAINING',
					'OFFBOARDING',
					'NIST_AI_TRAINING',
				]),
			),
		}),
	}),
	'controlNotes.create': z.strictObject({
		workspaceId: z.union([z.number(), z.string().regex(/^\d+$/)]),
		controlId: z.union([z.number(), z.string().regex(/^\d+$/)]),
		body: z.strictObject({ comment: z.string().min(1) }),
	}),
	'controlNotes.updateNote': z.strictObject({
		workspaceId: z.union([z.number(), z.string().regex(/^\d+$/)]),
		controlId: z.union([z.number(), z.string().regex(/^\d+$/)]),
		noteId: z.union([pathId, z.number().int().nonnegative()]),
		body: z.strictObject({ comment: z.string().min(1) }),
	}),
	'controlNotes.deleteNote': z.strictObject({
		workspaceId: z.union([z.number(), z.string().regex(/^\d+$/)]),
		controlId: z.union([z.number(), z.string().regex(/^\d+$/)]),
		noteId: z.union([pathId, z.number().int().nonnegative()]),
	}),
	'controlTickets.create': z.strictObject({
		workspaceId: z.union([z.number(), z.string().regex(/^\d+$/)]),
		controlId: z.union([z.number(), z.string().regex(/^\d+$/)]),
		body: z.strictObject({
			connectionId: z.number(),
			projectId: z.string().min(1).optional(),
			issueTypeId: z.string().min(1).optional(),
			listId: z.string().min(1).optional(),
			teamId: z.string().min(1).optional(),
			fields: z.array(
				z.strictObject({
					field: z.string().min(1),
					type: z.enum([
						'datetime',
						'date',
						'label',
						'labels',
						'user',
						'priority',
						'string',
						'text',
						'textarea',
						'number',
						'boolean',
						'array',
						'multiple',
						'multiselect',
						'option',
						'dropdown',
					]),
					value: z.string().min(1),
				}),
			),
			useRichContent: z.boolean().optional(),
		}),
	}),
	'controlTickets.link': z.strictObject({
		workspaceId: z.union([z.number(), z.string().regex(/^\d+$/)]),
		controlId: z.union([z.number(), z.string().regex(/^\d+$/)]),
		body: z.strictObject({ ticketUrl: z.string().min(1) }),
	}),
	'controlTickets.unlink': z.strictObject({
		workspaceId: z.union([z.number(), z.string().regex(/^\d+$/)]),
		controlId: z.union([z.number(), z.string().regex(/^\d+$/)]),
		ticketId: z.union([z.number(), z.string().regex(/^\d+$/)]),
	}),
	'controlOwners.create': z.strictObject({
		workspaceId: z.union([z.number(), z.string().regex(/^\d+$/)]),
		controlId: z.union([z.number(), z.string().regex(/^\d+$/)]),
		body: z.strictObject({ ownerId: z.number() }),
	}),
	'controlOwners.replace': z.strictObject({
		workspaceId: z.union([z.number(), z.string().regex(/^\d+$/)]),
		controlId: z.union([z.number(), z.string().regex(/^\d+$/)]),
		body: z.strictObject({ ownerUserIds: z.array(z.number()) }),
	}),
	'controlOwners.delete': z.strictObject({
		workspaceId: z.union([z.number(), z.string().regex(/^\d+$/)]),
		controlId: z.union([z.number(), z.string().regex(/^\d+$/)]),
		ownerId: z.union([z.number(), z.string().regex(/^\d+$/)]),
	}),
	'controls.create': z.strictObject({
		workspaceId: z.union([z.number(), z.string().regex(/^\d+$/)]),
		body: z.strictObject({
			question: z.string().min(1).optional(),
			activity: z.string().min(1).optional(),
			reportIds: z.array(z.number()).optional(),
			policyIds: z.array(z.number()).optional(),
			requirementIds: z.array(z.number()).optional(),
			ownersIds: z.array(z.number()).optional(),
			testIds: z.array(z.number()).optional(),
			customFields: z
				.array(
					z.strictObject({
						id: z.number().optional(),
						name: z.string().min(1).optional(),
						value: z.union([z.string(), z.number(), z.boolean()]).nullable(),
					}),
				)
				.optional(),
			name: z.string().min(1),
			description: z.string().min(1),
			code: z.string().min(1),
			externalEvidence: z.array(binaryFile).min(1).optional(),
			externalEvidenceMetadata: z.string().min(1),
			base64Files: z.string().min(1),
		}),
	}),
	'controls.modify': z.strictObject({
		workspaceId: z.union([z.number(), z.string().regex(/^\d+$/)]),
		controlId: z.union([z.number(), z.string().min(1)]),
		body: z.strictObject({
			name: z.string().min(1).optional(),
			description: z.string().min(1).optional(),
			question: z.string().min(1).optional(),
			code: z.string().min(1).optional(),
			activity: z.string().min(1).optional(),
			reportIds: z.array(z.number()).optional(),
			policyIds: z.array(z.number()).optional(),
			requirementIds: z.array(z.number()).optional(),
			ownersIds: z.array(z.number()).optional(),
			testIds: z.array(z.number()).optional(),
			customFields: z
				.array(
					z.strictObject({
						id: z.number().optional(),
						name: z.string().min(1).optional(),
						value: z.union([z.string(), z.number(), z.boolean()]).nullable(),
					}),
				)
				.optional(),
		}),
	}),
	'controls.resetControlRequirementMappings': z.strictObject({
		workspaceId: z.union([z.number(), z.string().regex(/^\d+$/)]),
		body: z.strictObject({ controlIds: z.array(z.number()) }),
	}),
	'controls.performAction': z.strictObject({
		workspaceId: z.union([z.number(), z.string().regex(/^\d+$/)]),
		controlId: z.union([z.number(), z.string().regex(/^\d+$/)]),
		body: z.strictObject({
			action: z.enum(['markInScope', 'markOutOfScope']),
			rationale: z.string().min(1).optional(),
		}),
	}),
	'customDataRecords.list': z.strictObject({
		connectionId: z.union([z.number(), z.string().regex(/^\d+$/)]),
		resourceId: z.union([z.number(), z.string().regex(/^\d+$/)]),
		cursor: z.string().min(1).optional(),
		size: z.number().min(1).max(500).optional(),
		sort: z.enum(['createdAt', 'updatedAt']).optional(),
		sortDir: z.enum(['ASC', 'DESC']).optional(),
		includeTotalCount: z.boolean().optional(),
		sessionId: z.string().min(1).optional(),
	}),
	'customDataRecords.createCustomData': z.strictObject({
		resourceId: z.union([z.number(), z.string().min(1)]),
		connectionId: z.union([z.number(), z.string().min(1)]),
		body: z.strictObject({
			data: z.union([
				z.array(z.record(z.string(), z.unknown())),
				z.record(z.string(), z.unknown()),
			]),
		}),
	}),
	'customDataRecords.listSessions': z.strictObject({
		connectionId: z.union([z.number(), z.string().regex(/^\d+$/)]),
		resourceId: z.union([z.number(), z.string().regex(/^\d+$/)]),
		cursor: z.string().min(1).optional(),
		size: z.number().min(1).max(500).optional(),
		sort: z.enum(['createdAt', 'updatedAt']).optional(),
		sortDir: z.enum(['ASC', 'DESC']).optional(),
		includeTotalCount: z.boolean().optional(),
		status: z
			.enum(['IN_PROGRESS', 'ACTIVE', 'CANCELED', 'ARCHIVED'])
			.optional(),
	}),
	'customDataRecords.uploadSessionRecords': z.strictObject({
		connectionId: z.union([z.number(), z.string().regex(/^\d+$/)]),
		resourceId: z.union([z.number(), z.string().regex(/^\d+$/)]),
		sessionId: z.union([pathId, z.number().int().nonnegative()]),
		body: z.strictObject({
			data: z.union([
				z.array(z.record(z.string(), z.unknown())),
				z.record(z.string(), z.unknown()),
			]),
		}),
	}),
	'customDataRecords.performSessionAction': z.strictObject({
		connectionId: z.union([z.number(), z.string().regex(/^\d+$/)]),
		resourceId: z.union([z.number(), z.string().regex(/^\d+$/)]),
		sessionId: z.union([pathId, z.number().int().nonnegative()]),
		body: z.strictObject({ action: z.enum(['complete', 'cancel']) }),
	}),
	'customDataRecords.updateCustomData': z.strictObject({
		connectionId: z.union([z.number(), z.string().regex(/^\d+$/)]),
		resourceId: z.union([z.number(), z.string().regex(/^\d+$/)]),
		recordId: z.union([pathId, z.number().int().nonnegative()]),
		body: z.strictObject({ data: z.record(z.string(), z.unknown()) }),
	}),
	'customDataRecords.deleteCustomData': z.strictObject({
		connectionId: z.union([z.number(), z.string().regex(/^\d+$/)]),
		resourceId: z.union([z.number(), z.string().regex(/^\d+$/)]),
		recordId: z.union([pathId, z.number().int().nonnegative()]),
	}),
	'customFieldDefinitions.create': z.strictObject({
		body: z.strictObject({
			name: z.string().min(1),
			description: z.string().min(1).optional().nullable(),
			fieldType: z.enum([
				'TEXT',
				'NUMBER',
				'CURRENCY',
				'OPTIONS',
				'OPTIONS_NUMERIC',
				'LONG_TEXT',
				'URL',
				'DATE',
			]),
			isHidden: z.boolean(),
			isRequired: z.boolean(),
			location: z
				.array(
					z.strictObject({
						entity: z.enum([
							'RISK',
							'CONTROL',
							'ASSET',
							'PERSONNEL',
							'VENDOR',
							'FRAMEWORK_REQUIREMENTS',
							'POLICY',
							'EVIDENCE',
						]),
						section: z.enum([
							'RISK_DETAILS',
							'RISK_ASSESSMENT',
							'RISK_TREATMENT',
							'CONTROL_INFO',
							'ASSET_DETAILS',
							'PERSONNEL_DETAILS',
							'VENDOR_DETAILS',
							'VENDOR_INTERNAL_DETAILS',
							'CUSTOM_FIELDS_DETAILS',
							'REQUIREMENT_OVERVIEW',
							'POLICY_DETAILS',
							'EVIDENCE_DETAILS',
						]),
						frameworkIds: z.array(z.number()).optional().nullable(),
						frameworkTags: z
							.array(
								z.enum([
									'NONE',
									'SOC_2',
									'ISO27001',
									'CCPA',
									'GDPR',
									'HIPAA',
									'PCI',
									'SCF',
									'NIST80053',
									'NISTCSF',
									'CMMC',
									'NIST800171',
									'MSSSPA',
									'FFIEC',
									'ISO27701',
									'COBIT',
									'SOX_ITGC',
									'ISO270012022',
									'CCM',
									'CYBER_ESSENTIALS',
									'ISO270172015',
									'ISO270182019',
									'FEDRAMP',
									'NISTAI',
									'PCI4',
									'NISTCSF2',
									'NIS2',
									'DORA',
									'ISO420012023',
									'DRATA_ESSENTIALS',
									'NIST800171R3',
									'CIS8',
									'CYBER_ESSENTIALS_32',
									'FEDRAMP20X',
									'HITRUST',
									'MSSSPA11',
									'ESSENTIAL_EIGHT',
									'NYDFS',
									'TISAX',
									'ISO270182025',
									'CCPA2026',
									'ISO277012025',
									'CPS230',
									'CYFUN',
									'AIUC_1',
									'EU_CRA',
									'AIUC_1_26Q3',
									'AIUC_1_26Q4',
									'ISO270172026',
									'CUSTOM',
									'ALL',
								]),
							)
							.optional()
							.nullable(),
					}),
				)
				.optional()
				.nullable(),
			options: z
				.array(
					z.strictObject({
						value: z.string().min(1),
						position: z.number(),
						isHidden: z.boolean(),
					}),
				)
				.min(1)
				.optional()
				.nullable(),
			numericOptions: z
				.array(
					z.strictObject({
						value: z.number().min(-1000000000).max(1000000000),
						position: z.number(),
						isHidden: z.boolean(),
					}),
				)
				.min(1)
				.optional()
				.nullable(),
			currency: z
				.strictObject({
					code: z.enum([
						'BWP',
						'CAD',
						'CHF',
						'CLP',
						'CNY',
						'COP',
						'CRC',
						'CZK',
						'DKK',
						'DOP',
						'EEK',
						'EUR',
						'GBP',
						'GHS',
						'GTQ',
						'HKD',
						'HRK',
						'HUF',
						'IDR',
						'ILS',
						'IMP',
						'INR',
						'ISK',
						'JPY',
						'KES',
						'KRW',
						'KYD',
						'LKR',
						'LUF',
						'LVL',
						'MTL',
						'MUR',
						'MXN',
						'MYR',
						'NGN',
						'NOK',
						'NZD',
						'PAB',
						'PEN',
						'PHP',
						'PLN',
						'RON',
						'RUB',
						'SEK',
						'SGD',
						'SOS',
						'TOP',
						'TRY',
						'UAH',
						'USD',
						'UYU',
						'ZAR',
					]),
				})
				.optional()
				.nullable(),
		}),
	}),
	'customHrisUserIdentities.list': z.strictObject({
		connectionId: z.union([z.number(), z.string().regex(/^\d+$/)]),
		cursor: z.string().min(1).optional(),
		size: z.number().min(1).max(500).optional(),
		sort: z.enum(['createdAt', 'updatedAt']).optional(),
		sortDir: z.enum(['ASC', 'DESC']).optional(),
		includeTotalCount: z.boolean().optional(),
	}),
	'customHrisUserIdentities.create': z.strictObject({
		connectionId: z.union([z.number(), z.string().regex(/^\d+$/)]),
		body: z
			.array(
				z.strictObject({
					identityId: z.string().min(1),
					email: z.string().min(1).optional().nullable(),
					secondaryEmail: z.string().min(1).optional().nullable(),
					firstName: z.string().min(1).optional().nullable(),
					lastName: z.string().min(1).optional().nullable(),
					jobTitle: z.string().min(1).optional().nullable(),
					managerId: z.string().min(1).optional().nullable(),
					managerName: z.string().min(1).optional().nullable(),
					startedAt: z.string().min(1).optional().nullable(),
					separatedAt: z.string().min(1).optional().nullable(),
					isContractor: z.boolean().optional().nullable(),
				}),
			)
			.min(1),
	}),
	'customHrisUserIdentities.get': z.strictObject({
		connectionId: z.union([z.number(), z.string().regex(/^\d+$/)]),
		userIdentityId: z.union([z.number(), z.string().min(1)]),
	}),
	'customHrisUserIdentities.delete': z.strictObject({
		connectionId: z.union([z.number(), z.string().regex(/^\d+$/)]),
		userIdentityId: z.union([z.number(), z.string().min(1)]),
	}),
	'deviceDocuments.uploadDocumentForDevice': z.strictObject({
		deviceId: z.union([z.number(), z.string().regex(/^\d+$/)]),
		body: z.strictObject({
			type: z.enum([
				'PASSWORD_MANAGER_EVIDENCE',
				'AUTO_UPDATES_EVIDENCE',
				'HARD_DRIVE_ENCRYPTION_EVIDENCE',
				'ANTIVIRUS_EVIDENCE',
				'LOCK_SCREEN_EVIDENCE',
			]),
			file: binaryFile.optional(),
			base64File: z.string().min(1).optional(),
		}),
	}),
	'deviceDocuments.get': z.strictObject({
		deviceId: z.union([z.number(), z.string().regex(/^\d+$/)]),
		documentId: z.union([z.number(), z.string().regex(/^\d+$/)]),
		'expand[]': z.array(z.enum(['downloadUrl'])).optional(),
	}),
	'deviceDocuments.delete': z.strictObject({
		deviceId: z.union([z.number(), z.string().regex(/^\d+$/)]),
		documentId: z.union([z.number(), z.string().regex(/^\d+$/)]),
	}),
	'devices.listForConnection': z.strictObject({
		connectionId: z.union([z.number(), z.string().regex(/^\d+$/)]),
		cursor: z.string().min(1).optional(),
		size: z.number().min(1).max(500).optional(),
		sort: z.enum(['createdAt', 'updatedAt']).optional(),
		sortDir: z.enum(['ASC', 'DESC']).optional(),
		includeTotalCount: z.boolean().optional(),
		externalId: z.string().min(1).optional(),
		'expand[]': z
			.array(z.enum(['asset', 'complianceChecks', 'documents', 'identifiers']))
			.optional(),
		macAddress: z.string().min(1).optional(),
		serialNumber: z.string().min(1).optional(),
		personnelId: z.number().optional(),
	}),
	'devices.createForCustomConnection': z.strictObject({
		connectionId: z.union([z.number(), z.string().regex(/^\d+$/)]),
		body: z.strictObject({
			personnelId: z.union([z.number(), z.string().min(1)]),
			alias: z.string().min(1).optional(),
			antivirusEnabled: z.boolean().optional().nullable(),
			antivirusExplanation: z.record(z.string(), z.unknown()).optional(),
			appList: z
				.array(
					z.strictObject({
						name: z.string().min(1),
						version: z.string().min(1),
						description: z.string().min(1).optional().nullable(),
					}),
				)
				.optional(),
			autoUpdateEnabled: z.boolean().optional().nullable(),
			autoUpdateExplanation: z.record(z.string(), z.unknown()).optional(),
			browserExtensions: z
				.array(
					z.strictObject({
						name: z.string().min(1),
						version: z.string().min(1),
						description: z.string().min(1).optional().nullable(),
					}),
				)
				.optional(),
			externalId: z.string().min(1).optional(),
			firewallEnabled: z.boolean().optional().nullable(),
			firewallExplanation: z.record(z.string(), z.unknown()).optional(),
			passwordManagerEnabled: z.boolean().optional().nullable(),
			encryptionEnabled: z.boolean().optional().nullable(),
			encryptionExplanation: z.record(z.string(), z.unknown()).optional(),
			model: z.string().min(1).optional(),
			serialNumber: z.string().min(1).optional(),
			macAddress: z.string().min(1).optional().nullable(),
			passwordManagerExplanation: z.record(z.string(), z.unknown()).optional(),
			platformName: z.enum(['MACOS', 'WINDOWS', 'LINUX', 'UNIX', 'ANDROID']),
			platformVersion: z.string().min(1),
			screenLockEnabled: z.boolean().optional().nullable(),
			screenLockExplanation: z.record(z.string(), z.unknown()).optional(),
			screenLockTime: z.number().optional(),
			windowsServices: z
				.array(
					z.strictObject({
						description: z.string().min(1),
						name: z.string().min(1),
						startType: z.string().min(1),
						status: z.string().min(1),
					}),
				)
				.optional(),
		}),
	}),
	'devices.deleteFromCustomConnection': z.strictObject({
		connectionId: z.union([z.number(), z.string().regex(/^\d+$/)]),
		deviceId: z.union([z.number(), z.string().regex(/^\d+$/)]),
	}),
	'events.createDownloadJob': z.strictObject({
		eventId: z.union([pathId, z.number().int().nonnegative()]),
	}),
	'events.getDownloadJobStatus': z.strictObject({
		eventId: z.union([pathId, z.number().int().nonnegative()]),
		jobId: z.union([pathId, z.number().int().nonnegative()]),
	}),
	'evidenceLibrary.create': z.strictObject({
		workspaceId: z.union([z.number().min(1), z.string().regex(/^\d+$/)]),
		body: z.strictObject({
			name: z.string().min(1),
			base64File: z.string().min(1).optional(),
			controlIds: z.array(z.number()).optional(),
			description: z.string().min(1).optional(),
			filedAt: z.string().min(1).optional(),
			file: binaryFile.optional(),
			fileKey: z.string().min(1).optional(),
			implementationGuidance: z.string().min(1).optional(),
			ownerId: z.number().optional(),
			renewalDate: z.string().min(1).optional(),
			renewalScheduleType: z
				.enum([
					'ONE_MONTH',
					'TWO_MONTHS',
					'THREE_MONTHS',
					'SIX_MONTHS',
					'ONE_YEAR',
					'CUSTOM',
					'NONE',
				])
				.optional(),
			ticketUrl: z.string().min(1).optional(),
			url: z.string().min(1).optional(),
		}),
	}),
	'evidenceLibrary.update': z
		.strictObject({
			workspaceId: z.union([z.number().min(1), z.string().regex(/^\d+$/)]),
			evidenceLibraryId: z.union([
				z.number().min(1),
				z.string().regex(/^\d+$/),
			]),
			body: z.strictObject({
				base64File: z.string().min(1).optional(),
				controlIds: z.array(z.number()).optional(),
				description: z.string().min(1).nullish(),
				filedAt: z.string().min(1).optional(),
				file: binaryFile.optional(),
				implementationGuidance: z.string().min(1).nullish(),
				name: z.string().min(1).optional(),
				ownerId: z.number().optional(),
				renewalDate: z.string().min(1).nullish(),
				renewalScheduleType: z
					.enum([
						'ONE_MONTH',
						'TWO_MONTHS',
						'THREE_MONTHS',
						'SIX_MONTHS',
						'ONE_YEAR',
						'CUSTOM',
						'NONE',
					])
					.nullish(),
				ticketUrl: z.string().min(1).nullish(),
				url: z.string().min(1).nullish(),
			}),
		})
		.refine(
			({ body }) =>
				!body.file ||
				!Object.values(body).some(
					(value) => value === null || (Array.isArray(value) && !value.length),
				),
			'Clear fields in a separate JSON update without a file',
		),
	'evidenceLibrary.delete': z.strictObject({
		workspaceId: z.union([z.number().min(1), z.string().regex(/^\d+$/)]),
		evidenceLibraryId: z.union([z.number().min(1), z.string().regex(/^\d+$/)]),
	}),
	'evidenceLibrary.getVersion': z.strictObject({
		workspaceId: z.union([z.number().min(1), z.string().regex(/^\d+$/)]),
		evidenceLibraryId: z.union([z.number().min(1), z.string().regex(/^\d+$/)]),
		versionId: z.union([z.number().min(1), z.string().regex(/^\d+$/)]),
		'expand[]': z.array(z.enum(['downloadUrl'])).optional(),
	}),
	'evidence.create': z.strictObject({
		workspaceId: z.union([z.number().min(1), z.string().regex(/^\d+$/)]),
		body: z.strictObject({
			name: z.string().min(1),
			description: z.string().min(1).optional().nullable(),
			implementationGuidance: z.string().min(1).optional().nullable(),
			stepsToReproduce: z.string().min(1).optional().nullable(),
			artifacts: z.array(
				z.strictObject({
					type: z.enum([
						'URL',
						'S3_FILE',
						'TICKET_PROVIDER',
						'NONE',
						'GOOGLE_DRIVE',
						'ONE_DRIVE',
						'BOX',
						'DROPBOX',
						'SHARE_POINT',
						'TEST_RESULT',
					]),
					artifactName: z.string().min(1).optional().nullable(),
					url: z.string().min(1).optional().nullable(),
					fileKey: z.string().min(1).optional().nullable(),
					ticketUrl: z.string().min(1).optional().nullable(),
					filedAt: z.string().min(1),
				}),
			),
			ownerId: z.number().optional(),
			controlIds: z.array(z.number()).optional().nullable(),
			renewalDate: z.string().min(1).optional().nullable(),
			renewalScheduleType: z
				.enum([
					'ONE_MONTH',
					'TWO_MONTHS',
					'THREE_MONTHS',
					'SIX_MONTHS',
					'ONE_YEAR',
					'CUSTOM',
					'NONE',
				])
				.optional()
				.nullable(),
		}),
	}),
	'evidence.uploadArtifactFile': z.strictObject({
		workspaceId: z.union([z.number().min(1), z.string().regex(/^\d+$/)]),
		body: z.strictObject({
			file: binaryFile.optional(),
			base64File: z.string().min(1).optional(),
		}),
	}),
	'evidence.update': z.strictObject({
		workspaceId: z.union([z.number().min(1), z.string().regex(/^\d+$/)]),
		evidenceId: z.union([z.number().min(1), z.string().regex(/^\d+$/)]),
		body: z.strictObject({
			name: z.string().min(1).optional(),
			description: z.string().min(1).optional().nullable(),
			implementationGuidance: z.string().min(1).optional().nullable(),
			stepsToReproduce: z.string().min(1).optional().nullable(),
			renewalDate: z.string().min(1).optional().nullable(),
			renewalScheduleType: z
				.enum([
					'ONE_MONTH',
					'TWO_MONTHS',
					'THREE_MONTHS',
					'SIX_MONTHS',
					'ONE_YEAR',
					'CUSTOM',
					'NONE',
				])
				.optional()
				.nullable(),
			ownerId: z.number().optional(),
			controlIds: z.array(z.number()).optional().nullable(),
			newArtifacts: z
				.array(
					z.strictObject({
						artifactName: z.string().min(1).optional().nullable(),
						artifactType: z.enum([
							'URL',
							'S3_FILE',
							'TICKET_PROVIDER',
							'NONE',
							'GOOGLE_DRIVE',
							'ONE_DRIVE',
							'BOX',
							'DROPBOX',
							'SHARE_POINT',
							'TEST_RESULT',
						]),
						fileKey: z.string().min(1).optional().nullable(),
						url: z.string().min(1).optional().nullable(),
						ticketUrl: z.string().min(1).optional().nullable(),
						filedAt: z.string().min(1).nullable(),
					}),
				)
				.optional(),
			pastArtifacts: z.array(z.number()).optional().nullable(),
			currentArtifacts: z.array(z.number()).optional().nullable(),
			replaceArtifacts: z
				.array(
					z.strictObject({
						artifactName: z.string().min(1).optional().nullable(),
						artifactType: z.enum([
							'URL',
							'S3_FILE',
							'TICKET_PROVIDER',
							'NONE',
							'GOOGLE_DRIVE',
							'ONE_DRIVE',
							'BOX',
							'DROPBOX',
							'SHARE_POINT',
							'TEST_RESULT',
						]),
						fileKey: z.string().min(1).optional().nullable(),
						url: z.string().min(1).optional().nullable(),
						ticketUrl: z.string().min(1).optional().nullable(),
						filedAt: z.string().min(1).nullable(),
						existingArtifactId: z.number(),
					}),
				)
				.optional(),
		}),
	}),
	'evidence.delete': z.strictObject({
		workspaceId: z.union([z.number().min(1), z.string().regex(/^\d+$/)]),
		evidenceId: z.union([z.number().min(1), z.string().regex(/^\d+$/)]),
	}),
	'evidence.listArtifacts': z.strictObject({
		workspaceId: z.union([z.number().min(1), z.string().regex(/^\d+$/)]),
		evidenceId: z.union([z.number().min(1), z.string().regex(/^\d+$/)]),
		cursor: z.string().min(1).optional(),
		size: z.number().min(1).max(500).optional(),
		sort: z.enum(['createdAt', 'updatedAt']).optional(),
		sortDir: z.enum(['ASC', 'DESC']).optional(),
		name: z.string().min(1).optional(),
		'artifactTypes[]': z
			.array(
				z.enum([
					'URL',
					'S3_FILE',
					'TICKET_PROVIDER',
					'NONE',
					'GOOGLE_DRIVE',
					'ONE_DRIVE',
					'BOX',
					'DROPBOX',
					'SHARE_POINT',
					'TEST_RESULT',
				]),
			)
			.optional(),
		isArchived: z.boolean().optional(),
	}),
	'evidence.updateArtifact': z.strictObject({
		workspaceId: z.union([z.number().min(1), z.string().regex(/^\d+$/)]),
		evidenceId: z.union([z.number().min(1), z.string().regex(/^\d+$/)]),
		artifactId: z.union([z.number().min(1), z.string().regex(/^\d+$/)]),
		body: z.strictObject({
			artifactName: z.string().min(1).optional().nullable(),
			filedAt: z.string().min(1).optional().nullable(),
		}),
	}),
	'evidence.deleteArtifact': z.strictObject({
		workspaceId: z.union([z.number().min(1), z.string().regex(/^\d+$/)]),
		evidenceId: z.union([z.number().min(1), z.string().regex(/^\d+$/)]),
		artifactId: z.union([z.number().min(1), z.string().regex(/^\d+$/)]),
	}),
	'evidence.createArtifactAction': z.strictObject({
		workspaceId: z.union([z.number().min(1), z.string().regex(/^\d+$/)]),
		evidenceId: z.union([z.number().min(1), z.string().regex(/^\d+$/)]),
		artifactId: z.union([z.number().min(1), z.string().regex(/^\d+$/)]),
		body: z.strictObject({ action: z.enum(['archive', 'restore']) }),
	}),
	'frameworks.create': z.strictObject({
		workspaceId: z.union([z.number(), z.string().regex(/^\d+$/)]),
		body: z.strictObject({
			name: z.string().min(1),
			shortName: z.string().min(1),
			description: z.string().min(1),
		}),
	}),
	'frameworks.createRequirements': z.strictObject({
		workspaceId: z.union([z.number(), z.string().regex(/^\d+$/)]),
		frameworkId: z.union([z.number(), z.string().regex(/^\d+$/)]),
		body: z.strictObject({
			data: z.array(
				z.strictObject({
					code: z.string().min(1),
					name: z.string().min(1),
					description: z.string().min(1).optional(),
					category: z.string().min(1).optional(),
					additionalInfo: z.string().min(1).optional(),
					controlIds: z.array(z.number()).optional(),
				}),
			),
		}),
	}),
	'frameworks.updateRequirement': z.strictObject({
		workspaceId: z.union([z.number(), z.string().regex(/^\d+$/)]),
		frameworkId: z.union([z.number(), z.string().regex(/^\d+$/)]),
		requirementId: z.union([z.number(), z.string().regex(/^\d+$/)]),
		body: z.strictObject({
			code: z.string().min(1).optional(),
			name: z.string().min(1).optional(),
			description: z.string().min(1).optional(),
			category: z.string().min(1).optional(),
			additionalInfo: z.string().min(1).optional(),
			controlIds: z.array(z.number()).optional(),
			customFields: z
				.array(
					z.strictObject({
						id: z.number().optional(),
						name: z.string().min(1).optional(),
						value: z.union([z.string(), z.number(), z.boolean()]).nullable(),
					}),
				)
				.optional(),
		}),
	}),
	'frameworks.update': z.strictObject({
		workspaceId: z.union([z.number(), z.string().regex(/^\d+$/)]),
		frameworkId: z.union([z.number(), z.string().regex(/^\d+$/)]),
		body: z.strictObject({
			name: z.string().min(1).optional(),
			shortName: z.string().min(1).optional(),
			description: z.string().min(1).optional(),
		}),
	}),
	'infrastructureUserIdentities.performInfrastructureUserIdentityAction':
		z.strictObject({
			workspaceId: z.union([z.number(), z.string().regex(/^\d+$/)]),
			identityId: z.union([z.number(), z.string().regex(/^\d+$/)]),
			body: z.strictObject({
				action: z.enum([
					'linkUser',
					'unlinkUser',
					'markServiceAccount',
					'unmarkServiceAccount',
				]),
				userId: z.number().optional(),
				reason: z.string().min(1).optional(),
			}),
		}),
	'inherentRisk.classifyInherentRisk': z.strictObject({
		vendorId: z.union([z.number(), z.string().regex(/^\d+$/)]),
		body: z.strictObject({ applyToVendor: z.boolean().optional() }),
	}),
	'inherentRisk.update': z.strictObject({
		vendorId: z.union([z.number(), z.string().regex(/^\d+$/)]),
		body: z.strictObject({ inherentRiskLevelId: z.number() }),
	}),
	'inherentRisk.replaceInherentRiskRules': z.strictObject({
		body: z.strictObject({
			rules: z.array(
				z.strictObject({
					id: z.number().optional(),
					name: z.string().min(1),
					text: z.string().min(1),
					position: z.number().min(1),
				}),
			),
		}),
	}),
	'inherentRisk.resetInherentRiskRules': z.strictObject({}),
	'versionControlUserIdentities.performVersionControlUserIdentityAction':
		z.strictObject({
			workspaceId: z.union([z.number(), z.string().regex(/^\d+$/)]),
			identityId: z.union([z.number(), z.string().regex(/^\d+$/)]),
			body: z.strictObject({
				action: z.enum([
					'linkUser',
					'unlinkUser',
					'markServiceAccount',
					'unmarkServiceAccount',
					'acknowledgeWriteAccess',
					'retractWriteAccess',
					'acknowledgePushProductionCodeAccess',
					'retractPushProductionCodeAccess',
				]),
				userId: z.number().optional(),
				reason: z.string().min(1).optional(),
			}),
		}),
	'observations.create': z.strictObject({
		vendorId: z.union([z.number(), z.string().regex(/^\d+$/)]),
		securityReviewId: z.union([z.number(), z.string().regex(/^\d+$/)]),
		body: z.strictObject({
			observation: z.string().min(1),
			source: z.string().min(1).optional(),
			vendorAssessmentId: z.number().min(1).optional(),
		}),
	}),
	'observations.update': z.strictObject({
		vendorId: z.union([z.number(), z.string().regex(/^\d+$/)]),
		securityReviewId: z.union([z.number(), z.string().regex(/^\d+$/)]),
		observationId: z.union([z.number(), z.string().regex(/^\d+$/)]),
		body: z.strictObject({
			observation: z.string().min(1).optional(),
			source: z.string().min(1).optional().nullable(),
		}),
	}),
	'observations.delete': z.strictObject({
		vendorId: z.union([z.number(), z.string().regex(/^\d+$/)]),
		securityReviewId: z.union([z.number(), z.string().regex(/^\d+$/)]),
		observationId: z.union([z.number(), z.string().regex(/^\d+$/)]),
	}),
	'personnel.update': z.strictObject({
		personnelId: z.union([z.number(), z.string().min(1)]),
		body: z.strictObject({
			startedAt: z.string().min(1).optional(),
			separatedAt: z.string().min(1).optional(),
			employmentStatus: z
				.enum([
					'CURRENT_EMPLOYEE',
					'FORMER_EMPLOYEE',
					'CURRENT_CONTRACTOR',
					'FORMER_CONTRACTOR',
					'OUT_OF_SCOPE',
					'UNKNOWN',
					'SPECIAL_FORMER_EMPLOYEE',
					'SPECIAL_FORMER_CONTRACTOR',
					'FUTURE_HIRE',
					'SERVICE_ACCOUNT',
				])
				.optional(),
			notHumanReason: z.string().min(1).optional(),
			customFields: z
				.array(
					z.strictObject({
						id: z.number().optional(),
						name: z.string().min(1).optional(),
						value: z.union([z.string(), z.number(), z.boolean()]).nullable(),
					}),
				)
				.optional(),
		}),
	}),
	'personnel.performPersonnelAction': z.strictObject({
		body: z.strictObject({
			action: z.enum(['reset-sync', 'reset-sync-all']),
			personnelIds: z.array(z.number()).optional(),
		}),
	}),
	'policies.create': z.strictObject({
		body: z.strictObject({
			name: z.string().min(1),
			ownerId: z.number(),
			sourceType: z.enum(['UPLOADED', 'EXTERNAL']),
			renewalDate: z.string().min(1),
			description: z.string().min(1),
			disclaimer: z.string().min(1).optional(),
			externalFileId: z.number().optional(),
			fileName: z.string().min(1).optional(),
			file: binaryFile.optional(),
			requiresAcknowledgement: z.boolean().optional(),
			assignedTo: z.enum(['ALL', 'GROUP', 'NONE']).optional(),
			groupIds: z.array(z.number()).optional(),
			customFields: z
				.array(
					z.strictObject({
						id: z.number().optional(),
						name: z.string().min(1).optional(),
						value: z.union([z.string(), z.number(), z.boolean()]).nullable(),
					}),
				)
				.optional(),
		}),
	}),
	'policies.createVersion': z.strictObject({
		policyId: z.union([z.number(), z.string().regex(/^\d+$/)]),
		body: z.strictObject({
			sourceType: z.enum(['UPLOADED', 'EXTERNAL']),
			ownerId: z.number(),
			isMaterialChange: z.boolean(),
			requiresApproval: z.boolean().optional(),
			renewalDate: z.string().min(1),
			externalFileId: z.number().optional(),
			fileName: z.string().min(1).optional(),
			description: z.string().min(1).optional(),
			changeSummary: z.string().min(1).optional(),
			changesExplanation: z.string().min(1).optional(),
			requiresAcknowledgement: z.boolean().optional(),
			file: binaryFile.optional(),
		}),
	}),
	'policies.replacePolicyVersionFile': z.strictObject({
		policyId: z.union([z.number(), z.string().regex(/^\d+$/)]),
		policyVersionId: z.union([z.number(), z.string().regex(/^\d+$/)]),
		body: z.strictObject({
			language: z
				.enum([
					'en-US',
					'es-LA',
					'de-DE',
					'fr-FR',
					'it-IT',
					'nl',
					'af-ZA',
					'sq-AL',
					'ar-SA',
					'hy-AM',
					'as-IN',
					'az-AZ',
					'eu-ES',
					'bn-BD',
					'bs-BA',
					'bg-BG',
					'my-MM',
					'ca-ES',
					'ceb-PH',
					'zh-CN',
					'zh-TW',
					'hr-HR',
					'cs-CZ',
					'da-DK',
					'et-EE',
					'fi-FI',
					'ff-SN',
					'gl-ES',
					'ka-GE',
					'el-GR',
					'gu-IN',
					'ht-HT',
					'ha-NG',
					'he-IL',
					'hi-IN',
					'hu-HU',
					'is-IS',
					'ig-NG',
					'id-ID',
					'ja-JP',
					'jv-ID',
					'kn-IN',
					'kk-KZ',
					'km-KH',
					'ko-KR',
					'ku-TR',
					'ky-KG',
					'lv-LV',
					'lt-LT',
					'mk-MK',
					'mai-IN',
					'mg-MG',
					'ms-MY',
					'ml-IN',
					'mi-NZ',
					'mr-IN',
					'mn-MN',
					'ne-NP',
					'no-NO',
					'om-ET',
					'fa-IR',
					'pl-PL',
					'pt-PT',
					'pa-IN',
					'ro-RO',
					'ru-RU',
					'sr-RS',
					'sn-ZW',
					'sd-IN',
					'si-LK',
					'sk-SK',
					'sl-SI',
					'so-SO',
					'su-ID',
					'sw-KE',
					'sv-SE',
					'tl-PH',
					'ta-IN',
					'te-IN',
					'th-TH',
					'tr-TR',
					'uk-UA',
					'ur-PK',
					'uz-UZ',
					'vi-VN',
					'cy-GB',
					'wo-SN',
					'xh-ZA',
					'yo-NG',
					'zu-ZA',
					'xx-LS',
					'en-XA',
				])
				.optional(),
			file: binaryFile,
		}),
	}),
	'policies.modify': z.strictObject({
		policyId: z.union([z.number(), z.string().regex(/^\d+$/)]),
		body: z.strictObject({
			name: z.string().min(1).optional(),
			description: z.string().min(1).optional(),
			disclaimer: z.string().min(1).optional().nullable(),
			renewalDate: z.string().min(1).optional(),
			renewalSchedule: z
				.enum([
					'ONE_MONTH',
					'TWO_MONTHS',
					'THREE_MONTHS',
					'SIX_MONTHS',
					'ONE_YEAR',
				])
				.optional(),
			assignedTo: z.enum(['ALL', 'GROUP', 'NONE']).optional(),
			groupIds: z.array(z.number()).optional(),
			notifyGroups: z.boolean().optional(),
			controlIds: z.array(z.number()).optional(),
			customFields: z
				.array(
					z.strictObject({
						id: z.number().optional(),
						name: z.string().min(1).optional(),
						value: z.union([z.string(), z.number(), z.boolean()]).nullable(),
					}),
				)
				.optional(),
		}),
	}),
	'policies.assignOwner': z.strictObject({
		policyId: z.union([z.number(), z.string().regex(/^\d+$/)]),
		body: z.strictObject({ userId: z.number() }),
	}),
	'policies.addApprovalConfiguration': z.strictObject({
		policyId: z.union([z.number(), z.string().regex(/^\d+$/)]),
		body: z.strictObject({
			name: z.string().min(1),
			userIds: z.array(z.number()),
			consensusRule: z.enum(['ALL', 'ONE_OF']),
			timeline: z.number().min(1),
		}),
	}),
	'policies.updateApprovalConfiguration': z.strictObject({
		policyId: z.union([z.number(), z.string().regex(/^\d+$/)]),
		approvalConfigurationTier: z.number(),
		body: z.strictObject({
			name: z.string().min(1),
			userIds: z.array(z.number()),
			consensusRule: z.enum(['ALL', 'ONE_OF']),
			timeline: z.number().min(1),
		}),
	}),
	'policies.removeApprovalConfiguration': z.strictObject({
		policyId: z.union([z.number(), z.string().regex(/^\d+$/)]),
		approvalConfigurationTier: z.number(),
	}),
	'policies.performAction': z.strictObject({
		policyId: z.union([z.number(), z.string().regex(/^\d+$/)]),
		body: z.strictObject({
			action: z.enum([
				'SubmitForApproval',
				'Approve',
				'RequestChanges',
				'OverrideApprove',
				'Publish',
				'Discard',
				'ResetToTemplate',
			]),
			reason: z.string().min(1).optional(),
			overrideReason: z.string().min(1).optional(),
		}),
	}),
	'residualRisk.update': z.strictObject({
		vendorId: z.union([z.number(), z.string().regex(/^\d+$/)]),
		securityReviewId: z.union([z.number(), z.string().regex(/^\d+$/)]),
		body: z.strictObject({ residualRiskLevelId: z.number() }),
	}),
	'riskDocuments.upload': z.strictObject({
		riskRegisterId: z.union([z.number(), z.string().regex(/^\d+$/)]),
		riskId: z.union([z.number(), z.string().min(1)]),
		body: z.strictObject({ files: z.array(binaryFile).min(1) }),
	}),
	'riskDocuments.get': z.strictObject({
		riskRegisterId: z.union([z.number(), z.string().regex(/^\d+$/)]),
		riskId: z.union([z.number(), z.string().min(1)]),
		documentId: z.union([z.number(), z.string().regex(/^\d+$/)]),
	}),
	'riskDocuments.delete': z.strictObject({
		riskRegisterId: z.union([z.number(), z.string().regex(/^\d+$/)]),
		riskId: z.union([z.number(), z.string().min(1)]),
		documentId: z.union([z.number(), z.string().regex(/^\d+$/)]),
	}),
	'riskLibrary.copyRiskLibrary': z.strictObject({
		body: z.strictObject({
			bulkActionType: z.enum(['COPY_BY_IDS', 'COPY_BY_GROUPS']),
			riskIds: z.array(z.string().min(1)),
			riskGroups: z.array(
				z.enum([
					'WIZARD_CORE',
					'AI_DEVELOPMENT',
					'AI_USE',
					'PHYSICAL_SITE',
					'CLOUD_ENVIRONMENT',
					'UNSECURE_DEVICES',
					'DEVICE_DELIVERY',
					'SOFTWARE_DEVELOPMENT',
					'REGULATORY_REQUIREMENTS',
				]),
			),
			registerId: z.number(),
		}),
	}),
	'riskNotes.create': z.strictObject({
		riskRegisterId: z.union([z.number(), z.string().regex(/^\d+$/)]),
		riskId: z.union([z.number(), z.string().min(1)]),
		body: z.strictObject({ comment: z.string().min(1) }),
	}),
	'riskNotes.update': z.strictObject({
		riskRegisterId: z.union([z.number(), z.string().regex(/^\d+$/)]),
		riskId: z.union([z.number(), z.string().min(1)]),
		noteId: z.union([z.number(), z.string().regex(/^\d+$/)]),
		body: z.strictObject({ comment: z.string().min(1) }),
	}),
	'riskNotes.delete': z.strictObject({
		riskRegisterId: z.union([z.number(), z.string().regex(/^\d+$/)]),
		riskId: z.union([z.number(), z.string().min(1)]),
		noteId: z.union([z.number(), z.string().regex(/^\d+$/)]),
	}),
	'riskTickets.create': z.strictObject({
		riskRegisterId: z.union([z.number(), z.string().regex(/^\d+$/)]),
		riskId: z.union([z.number(), z.string().min(1)]),
		body: z.strictObject({
			connectionId: z.number(),
			projectId: z.string().min(1).optional(),
			issueTypeId: z.string().min(1).optional(),
			listId: z.string().min(1).optional(),
			teamId: z.string().min(1).optional(),
			fields: z.array(
				z.strictObject({
					field: z.string().min(1),
					type: z.enum([
						'datetime',
						'date',
						'label',
						'labels',
						'user',
						'priority',
						'string',
						'text',
						'textarea',
						'number',
						'boolean',
						'array',
						'multiple',
						'multiselect',
						'option',
						'dropdown',
					]),
					value: z.string().min(1),
				}),
			),
			useRichContent: z.boolean().optional(),
		}),
	}),
	'riskTickets.link': z.strictObject({
		riskRegisterId: z.union([z.number(), z.string().regex(/^\d+$/)]),
		riskId: z.union([z.number(), z.string().min(1)]),
		body: z.strictObject({ ticketUrl: z.string().min(1) }),
	}),
	'riskTickets.unlink': z.strictObject({
		riskRegisterId: z.union([z.number(), z.string().regex(/^\d+$/)]),
		riskId: z.union([z.number(), z.string().min(1)]),
		ticketId: z.union([z.number(), z.string().regex(/^\d+$/)]),
	}),
	'securityReviewNotes.createNote': z.strictObject({
		vendorId: z.union([z.number(), z.string().regex(/^\d+$/)]),
		securityReviewId: z.union([z.number(), z.string().regex(/^\d+$/)]),
		body: z.strictObject({
			note: z.string().min(1),
			source: z.string().min(1).optional(),
			vendorAssessmentId: z.number().min(1).optional(),
		}),
	}),
	'securityReviewNotes.updateNote': z.strictObject({
		vendorId: z.union([z.number(), z.string().regex(/^\d+$/)]),
		securityReviewId: z.union([z.number(), z.string().regex(/^\d+$/)]),
		securityReviewNoteId: z.union([z.number(), z.string().regex(/^\d+$/)]),
		body: z.strictObject({
			note: z.string().min(1).optional(),
			source: z.string().min(1).optional().nullable(),
		}),
	}),
	'securityReviewNotes.deleteNote': z.strictObject({
		vendorId: z.union([z.number(), z.string().regex(/^\d+$/)]),
		securityReviewId: z.union([z.number(), z.string().regex(/^\d+$/)]),
		securityReviewNoteId: z.union([z.number(), z.string().regex(/^\d+$/)]),
	}),
	'riskRegister.create': z.strictObject({
		body: z.strictObject({
			name: z.string().min(1),
			description: z.string().min(1).optional().nullable(),
			ownerIds: z.array(z.number()).optional(),
			workspaceIds: z.array(z.number()).optional(),
		}),
	}),
	'riskRegister.update': z.strictObject({
		riskRegisterId: z.union([z.number(), z.string().regex(/^\d+$/)]),
		body: z.strictObject({
			description: z.string().min(1).optional().nullable(),
			ownerIds: z.array(z.number()).optional(),
			workspaceIds: z.array(z.number()).optional(),
			name: z.string().min(1).optional(),
		}),
	}),
	'riskRegister.delete': z.strictObject({
		riskRegisterId: z.union([z.number(), z.string().regex(/^\d+$/)]),
	}),
	'riskManagement.createRisk': z.strictObject({
		riskRegisterId: z.union([z.number(), z.string().regex(/^\d+$/)]),
		body: z.strictObject({
			title: z.string().min(1),
			description: z.string().min(1),
			identifiedAt: z.string().min(1).optional().nullable(),
			impact: z.number().min(1).max(10).optional(),
			likelihood: z.number().min(1).max(10).optional(),
			treatmentPlan: z
				.enum(['UNTREATED', 'ACCEPT', 'TRANSFER', 'AVOID', 'MITIGATE'])
				.optional(),
			treatmentDetails: z.string().min(1).optional(),
			anticipatedCompletionDate: z.string().min(1).optional(),
			completionDate: z.string().min(1).optional(),
			residualImpact: z.number().min(1).max(10).optional(),
			residualLikelihood: z.number().min(1).max(10).optional(),
			status: z.enum(['ACTIVE', 'ARCHIVED', 'CLOSED']).optional(),
			vendorId: z.number().optional(),
			categories: z.array(z.strictObject({ id: z.number() })).optional(),
			owners: z.array(z.strictObject({ id: z.number() })).optional(),
			reviewers: z.array(z.strictObject({ id: z.number() })).optional(),
			controls: z.array(z.strictObject({ id: z.number() })).optional(),
			customFields: z
				.array(
					z.strictObject({
						id: z.number().optional(),
						name: z.string().min(1).optional(),
						value: z.union([z.string(), z.number(), z.boolean()]).nullable(),
					}),
				)
				.optional(),
		}),
	}),
	'riskManagement.updateRisk': z.strictObject({
		riskRegisterId: z.union([z.number(), z.string().regex(/^\d+$/)]),
		riskId: z.union([z.number(), z.string().min(1)]),
		body: z.strictObject({
			title: z.string().min(1).optional(),
			description: z.string().min(1).optional(),
			identifiedAt: z.string().min(1).optional().nullable(),
			impact: z.number().min(1).max(10).optional(),
			likelihood: z.number().min(1).max(10).optional(),
			treatmentPlan: z
				.enum(['UNTREATED', 'ACCEPT', 'TRANSFER', 'AVOID', 'MITIGATE'])
				.optional(),
			treatmentDetails: z.string().min(1).optional(),
			anticipatedCompletionDate: z.string().min(1).optional(),
			completionDate: z.string().min(1).optional(),
			residualImpact: z.number().min(1).max(10).optional(),
			residualLikelihood: z.number().min(1).max(10).optional(),
			status: z.enum(['ACTIVE', 'ARCHIVED', 'CLOSED']).optional(),
			vendorId: z.number().optional().nullable(),
			categories: z.array(z.strictObject({ id: z.number() })).optional(),
			owners: z.array(z.strictObject({ id: z.number() })).optional(),
			reviewers: z.array(z.strictObject({ id: z.number() })).optional(),
			controls: z.array(z.strictObject({ id: z.number() })).optional(),
			customFields: z
				.array(
					z.strictObject({
						id: z.number().optional(),
						name: z.string().min(1).optional(),
						value: z.union([z.string(), z.number(), z.boolean()]).nullable(),
					}),
				)
				.optional(),
		}),
	}),
	'riskManagement.deleteRisk': z.strictObject({
		riskRegisterId: z.union([z.number(), z.string().regex(/^\d+$/)]),
		riskId: z.union([z.number(), z.string().min(1)]),
	}),
	'riskManagement.deleteRisks': z.strictObject({
		riskRegisterId: z.union([z.number(), z.string().regex(/^\d+$/)]),
		body: z.strictObject({
			riskIds: z.array(z.union([z.number().int(), z.string().min(1)])),
		}),
	}),
	'riskManagement.createRiskCategory': z.strictObject({
		body: z.strictObject({ name: z.string().min(1) }),
	}),
	'riskManagement.deleteRiskCategories': z.strictObject({
		body: z.strictObject({ ids: z.array(z.number()) }),
	}),
	'tasks.create': z.strictObject({
		workspaceId: z.union([z.number(), z.string().regex(/^\d+$/)]),
		body: z.strictObject({
			configurationId: z.number().optional(),
			title: z.string().min(1).optional(),
			description: z.string().min(1).optional(),
			dueDate: z.string().min(1),
			assigneeId: z.number().optional(),
			taskType: z
				.enum([
					'POLICY_RENEWALS',
					'EVIDENCE',
					'VENDOR',
					'EXTERNAL_EVIDENCE',
					'REPORT',
					'GENERAL',
					'CONTROL',
					'RISK',
					'CONTROL_APPROVALS',
					'POLICY_APPROVALS',
				])
				.optional(),
			controlIds: z.array(z.number()).optional(),
			riskIds: z.array(z.number()).optional(),
			policyIds: z.array(z.number()).optional(),
		}),
	}),
	'tasks.update': z.strictObject({
		workspaceId: z.union([z.number(), z.string().regex(/^\d+$/)]),
		taskId: z.union([z.number(), z.string().regex(/^\d+$/)]),
		body: z.strictObject({
			title: z.string().min(1).optional(),
			description: z.string().min(1).optional().nullable(),
			dueDate: z.string().min(1).optional(),
			assigneeId: z.number().optional().nullable(),
			controlIds: z.array(z.number()).optional(),
			riskIds: z.array(z.number()).optional(),
			policyIds: z.array(z.number()).optional(),
		}),
	}),
	'tasks.performTaskAction': z.strictObject({
		workspaceId: z.union([z.number(), z.string().regex(/^\d+$/)]),
		taskId: z.union([z.number(), z.string().regex(/^\d+$/)]),
		body: z.strictObject({ action: z.enum(['complete', 'uncomplete']) }),
	}),
	'ticketingConnections.list': z.strictObject({}),
	'ticketingConnections.getProjects': z.strictObject({
		search: z.string().min(1).optional(),
		size: z.number().min(1).max(500).optional(),
		nextPage: z.string().min(1).optional(),
		externalWorkspaceId: z.string().min(1).optional(),
		connectionId: z.union([z.number(), z.string().regex(/^\d+$/)]),
	}),
	'ticketingConnections.getIssueTypes': z.strictObject({
		projectId: z.string().min(1).optional(),
		projectName: z.string().min(1).optional(),
		externalWorkspaceId: z.string().min(1).optional(),
		connectionId: z.union([z.number(), z.string().regex(/^\d+$/)]),
	}),
	'ticketingConnections.getIssueTypeFields': z.strictObject({
		projectId: z.string().min(1).optional(),
		projectName: z.string().min(1).optional(),
		listId: z.string().min(1).optional(),
		teamId: z.string().min(1).optional(),
		externalWorkspaceId: z.string().min(1).optional(),
		organization: z.string().min(1).optional(),
		connectionId: z.union([z.number(), z.string().regex(/^\d+$/)]),
		issueTypeId: z.union([pathId, z.number().int().nonnegative()]),
	}),
	'ticketingConnections.getLists': z.strictObject({
		search: z.string().min(1).optional(),
		size: z.number().min(1).max(500).optional(),
		nextPage: z.string().min(1).optional(),
		directoryId: z.string().min(1).optional(),
		directoryType: z.enum(['folderlessList', 'folderList']).optional(),
		connectionId: z.union([z.number(), z.string().regex(/^\d+$/)]),
	}),
	'ticketingConnections.getTeams': z.strictObject({
		search: z.string().min(1).optional(),
		size: z.number().min(1).max(500).optional(),
		nextPage: z.string().min(1).optional(),
		connectionId: z.union([z.number(), z.string().regex(/^\d+$/)]),
	}),
	'uploads.requestUploadUrl': z.strictObject({
		body: z.strictObject({
			purpose: z.enum(['evidence']),
			workspaceId: z.number().optional(),
			fileName: z.string().min(1).optional(),
			contentType: z.string().min(1).optional(),
			includeWebUploadUrl: z.boolean().optional(),
			existingArtifactId: z.number().optional(),
			addToEvidenceId: z.number().optional(),
			multiArtifact: z.boolean().optional(),
			createEvidence: z
				.strictObject({
					name: z.string().min(1),
					description: z.string().min(1).optional(),
					ownerId: z.number(),
					renewalScheduleType: z.enum([
						'ONE_MONTH',
						'TWO_MONTHS',
						'THREE_MONTHS',
						'SIX_MONTHS',
						'ONE_YEAR',
						'CUSTOM',
						'NONE',
					]),
					renewalDate: z.string().min(1).optional(),
					implementationGuidance: z.string().min(1).optional(),
					controlIds: z.array(z.number()).optional(),
				})
				.optional(),
		}),
	}),
	'userDocuments.upload': z.strictObject({
		userId: z.union([z.number(), z.string().regex(/^\d+$/)]),
		body: z.strictObject({
			type: z.enum([
				'MFA_EVIDENCE',
				'SEC_TRAINING',
				'HIPAA_TRAINING_EVIDENCE',
				'OFFBOARDING_EVIDENCE',
				'NIST_AI_TRAINING_EVIDENCE',
			]),
			file: binaryFile.optional(),
			base64File: z.string().min(1).optional(),
			completionDate: z.string().min(1).optional(),
			fileKey: z.string().min(1).optional(),
		}),
	}),
	'userDocuments.get': z.strictObject({
		'expand[]': z.array(z.enum(['downloadUrl'])).optional(),
		documentId: z.union([z.number(), z.string().regex(/^\d+$/)]),
		userId: z.union([z.number(), z.string().regex(/^\d+$/)]),
	}),
	'userDocuments.delete': z.strictObject({
		documentId: z.union([z.number(), z.string().regex(/^\d+$/)]),
		userId: z.union([z.number(), z.string().regex(/^\d+$/)]),
	}),
	'usersPolicies.acceptUserPolicyVersion': z.strictObject({
		policyId: z.union([z.number(), z.string().regex(/^\d+$/)]),
		userId: z.union([z.number(), z.string().min(1)]),
		body: z.strictObject({
			acceptedAt: z.string().min(1),
			details: z.string().min(1).optional(),
		}),
	}),
	'monitoringTestTickets.create': z.strictObject({
		workspaceId: z.union([z.number(), z.string().regex(/^\d+$/)]),
		testId: z.union([z.number(), z.string().regex(/^\d+$/)]),
		body: z.strictObject({
			connectionId: z.number(),
			projectId: z.string().min(1).optional(),
			issueTypeId: z.string().min(1).optional(),
			listId: z.string().min(1).optional(),
			teamId: z.string().min(1).optional(),
			fields: z.array(
				z.strictObject({
					field: z.string().min(1),
					type: z.enum([
						'datetime',
						'date',
						'label',
						'labels',
						'user',
						'priority',
						'string',
						'text',
						'textarea',
						'number',
						'boolean',
						'array',
						'multiple',
						'multiselect',
						'option',
						'dropdown',
					]),
					value: z.string().min(1),
				}),
			),
			useRichContent: z.boolean().optional(),
		}),
	}),
	'monitoringTestTickets.unlink': z.strictObject({
		workspaceId: z.union([z.number(), z.string().regex(/^\d+$/)]),
		testId: z.union([z.number(), z.string().regex(/^\d+$/)]),
		ticketId: z.union([z.number(), z.string().min(1)]),
	}),
	'monitoringTestTickets.link': z.strictObject({
		workspaceId: z.union([z.number(), z.string().regex(/^\d+$/)]),
		testId: z.union([z.number(), z.string().regex(/^\d+$/)]),
		body: z.strictObject({ ticketUrl: z.string().min(1) }),
	}),
	'monitors.createCustomMonitoringTest': z.strictObject({
		workspaceId: z.union([z.number(), z.string().regex(/^\d+$/)]),
		body: z.strictObject({
			connectionIds: z.array(z.number()).optional(),
			name: z.string().min(1),
			description: z.string().min(1).optional(),
			recipe: z.strictObject({
				assertion: z.enum(['nofail', 'failonce', 'hasonepass']),
				allConnections: z.boolean(),
				providers: z
					.array(
						z.strictObject({
							provider: z.string().min(1),
							resources: z
								.array(
									z.strictObject({
										resource: z.unknown(),
										evaluator: z.unknown(),
										filteringCriteria: z.unknown().optional(),
									}),
								)
								.min(1),
						}),
					)
					.min(1),
			}),
		}),
	}),
	'monitors.update': z.strictObject({
		workspaceId: z.union([z.number(), z.string().regex(/^\d+$/)]),
		testId: z.union([z.number(), z.string().regex(/^\d+$/)]),
		body: z.strictObject({
			name: z.string().min(1).optional(),
			enabled: z.boolean().optional(),
			description: z.string().min(1).optional().nullable(),
		}),
	}),
	'monitors.setPassRateTolerance': z.strictObject({
		workspaceId: z.union([z.number(), z.string().regex(/^\d+$/)]),
		testId: z.union([z.number(), z.string().regex(/^\d+$/)]),
		body: z.strictObject({
			passRateTolerance: z.number().min(50).max(100).nullable(),
			reason: z.string().min(1).optional().nullable(),
		}),
	}),
	'monitors.validateCustomTestRecipe': z.strictObject({
		workspaceId: z.union([z.number(), z.string().regex(/^\d+$/)]),
		body: z.strictObject({
			recipe: z.strictObject({
				assertion: z.enum(['nofail', 'failonce', 'hasonepass']),
				allConnections: z.boolean(),
				providers: z
					.array(
						z.strictObject({
							provider: z.string().min(1),
							resources: z
								.array(
									z.strictObject({
										resource: z.unknown(),
										evaluator: z.unknown(),
										filteringCriteria: z.unknown().optional(),
									}),
								)
								.min(1),
						}),
					)
					.min(1),
			}),
		}),
	}),
	'monitors.updateCustomMonitoringTestRecipe': z.strictObject({
		workspaceId: z.union([z.number(), z.string().regex(/^\d+$/)]),
		testId: z.union([z.number(), z.string().min(1)]),
		body: z.strictObject({
			connectionIds: z.array(z.number()).optional(),
			recipe: z.strictObject({
				assertion: z.enum(['nofail', 'failonce', 'hasonepass']),
				allConnections: z.boolean(),
				providers: z
					.array(
						z.strictObject({
							provider: z.string().min(1),
							resources: z
								.array(
									z.strictObject({
										resource: z.unknown(),
										evaluator: z.unknown(),
										filteringCriteria: z.unknown().optional(),
									}),
								)
								.min(1),
						}),
					)
					.min(1),
			}),
		}),
	}),
	'monitors.createExclusions': z.strictObject({
		workspaceId: z.union([z.number(), z.string().regex(/^\d+$/)]),
		testId: z.union([z.number(), z.string().regex(/^\d+$/)]),
		body: z.strictObject({
			reason: z.string().min(1),
			exclusions: z
				.array(
					z.strictObject({
						id: z.string().min(1),
						connectionId: z.number().nullable(),
					}),
				)
				.min(1),
		}),
	}),
	'monitors.deleteExclusions': z.strictObject({
		workspaceId: z.union([z.number(), z.string().regex(/^\d+$/)]),
		testId: z.union([z.number(), z.string().regex(/^\d+$/)]),
		body: z.strictObject({ exclusionIds: z.array(z.number()).min(1) }),
	}),
	'monitors.createCodebaseExclusions': z.strictObject({
		workspaceId: z.union([z.number(), z.string().regex(/^\d+$/)]),
		testId: z.union([z.number(), z.string().regex(/^\d+$/)]),
		body: z.strictObject({
			reason: z.string().min(1),
			findingIds: z.array(z.string().min(1)).min(1),
		}),
	}),
	'monitors.deleteCodebaseExclusions': z.strictObject({
		workspaceId: z.union([z.number(), z.string().regex(/^\d+$/)]),
		testId: z.union([z.number(), z.string().regex(/^\d+$/)]),
		body: z.strictObject({ exclusionIds: z.array(z.number()).min(1) }),
	}),
	'procurementConnectionMappings.getVendorMapping': z.strictObject({
		connectionId: z.union([z.number(), z.string().regex(/^\d+$/)]),
	}),
	'procurementConnectionMappings.updateVendorMapping': z.strictObject({
		connectionId: z.union([z.number(), z.string().regex(/^\d+$/)]),
		body: z.strictObject({
			vendorMapping: z.record(z.string(), z.unknown()).optional().nullable(),
			vendorTypes: z.array(z.string().min(1)).optional().nullable(),
			dryRun: z.boolean().optional(),
		}),
	}),
	'vendorDocuments.upload': z.strictObject({
		vendorId: z.union([z.number(), z.string().regex(/^\d+$/)]),
		body: z.strictObject({
			file: binaryFile,
			securityReviewId: z.number().optional(),
			type: z
				.enum([
					'COMPLIANCE_REPORT',
					'COMPLIANCE_REPORT_REVIEW',
					'BRIDGE_LETTER',
					'UPLOADED_COMPLIANCE_REPORT_REVIEW',
					'QUESTIONNAIRE_ATTACHMENT',
					'SOC_DOCUMENT',
					'QUESTIONNAIRE_REPORT',
					'TRUST_CENTER_PAGE',
				])
				.optional(),
		}),
	}),
	'vendorDocuments.get': z.strictObject({
		vendorId: z.union([z.number(), z.string().regex(/^\d+$/)]),
		documentId: z.union([z.number(), z.string().regex(/^\d+$/)]),
	}),
	'vendorQuestionnaires.sendQuestionnaireToVendor': z.strictObject({
		vendorId: z.union([z.number(), z.string().regex(/^\d+$/)]),
		body: z.strictObject({
			email: z.string().min(1),
			questionnaireId: z.number(),
			emailSubject: z.string().min(1).optional(),
			emailContent: z.string().min(1),
			securityReviewId: z.number(),
		}),
	}),
	'vendorSecurityReviews.create': z.strictObject({
		vendorId: z.union([z.number(), z.string().regex(/^\d+$/)]),
		body: z.strictObject({
			reviewDeadlineAt: z.string().min(1),
			securityReviewStatus: z.enum([
				'NOT_YET_STARTED',
				'IN_PROGRESS',
				'COMPLETED',
				'NOT_REQUIRED',
			]),
			securityReviewType: z.enum(['SECURITY', 'SOC_REPORT', 'UPLOAD_REPORT']),
			requestedAt: z.string().min(1).optional(),
			note: z.string().min(1).optional().nullable(),
			requesterUserId: z.number().max(1000000000).optional().nullable(),
			title: z.string().min(1).optional().nullable(),
		}),
	}),
	'vendorSecurityReviews.update': z.strictObject({
		vendorId: z.union([z.number(), z.string().regex(/^\d+$/)]),
		securityReviewId: z.union([z.number(), z.string().regex(/^\d+$/)]),
		body: z.strictObject({
			title: z.string().min(1).optional(),
			socForm: z
				.strictObject({
					reviewerInformation: z
						.strictObject({
							reviewerUserId: z.number().optional().nullable(),
							reportIssueDate: z.string().min(1).optional().nullable(),
						})
						.optional(),
					complianceScope: z
						.strictObject({
							certification: z
								.enum(['SOC_1', 'SOC_2', 'SOC_3'])
								.optional()
								.nullable(),
							scopeType: z.enum(['TYPE_1', 'TYPE_2']).optional().nullable(),
							auditPeriod: z.string().min(1).optional().nullable(),
							auditPeriodRange: z
								.strictObject({ start: z.unknown(), end: z.unknown() })
								.optional()
								.nullable(),
							trustServiceCriteria: z
								.array(
									z.enum([
										'AVAILABILITY',
										'CONFIDENTIALITY',
										'SECURITY',
										'PRIVACY',
										'PROCESSING_INTEGRITY',
									]),
								)
								.optional()
								.nullable(),
						})
						.optional(),
					reportOpinion: z
						.strictObject({
							reportOpinion: z
								.enum(['UNQUALIFIED', 'QUALIFIED', 'ADVERSE', 'DISCLAIMER'])
								.optional()
								.nullable(),
							encompassBusinessNeeds: z.boolean().optional().nullable(),
							followUpActivity: z.string().min(1).optional().nullable(),
						})
						.optional(),
					findings: z
						.strictObject({
							findings: z
								.array(z.strictObject({ description: z.unknown().optional() }))
								.optional(),
							hasMaterialImpact: z.boolean().optional().nullable(),
						})
						.optional(),
					endUserControls: z
						.strictObject({
							userControls: z
								.array(
									z.strictObject({
										description: z.unknown().optional(),
										inPlace: z.unknown().optional(),
									}),
								)
								.optional(),
						})
						.optional(),
					servicesAndLocations: z
						.strictObject({
							services: z
								.array(z.strictObject({ name: z.unknown().optional() }))
								.optional(),
							locations: z
								.array(
									z.strictObject({
										city: z.unknown().optional(),
										stateOrCountry: z.unknown().optional(),
									}),
								)
								.optional(),
						})
						.optional(),
					cpaFirm: z
						.strictObject({
							cpaFirm: z.string().min(1).optional().nullable(),
							cpaProcedurePerformed: z.string().min(1).optional().nullable(),
						})
						.optional(),
					subserviceOrganizations: z
						.strictObject({
							subserviceOrganization: z.string().min(1).optional().nullable(),
							subserviceOrganizationUsingInclusiveMethod: z
								.boolean()
								.optional()
								.nullable(),
							subserviceOrganizationProcedurePerformed: z
								.string()
								.min(1)
								.optional()
								.nullable(),
						})
						.optional(),
				})
				.optional()
				.nullable(),
			updatedAt: z.string().min(1).optional(),
		}),
	}),
	'vendorSecurityReviews.sendSecurityQuestionnaire': z.strictObject({
		vendorId: z.union([z.number(), z.string().regex(/^\d+$/)]),
		body: z.strictObject({ files: z.array(binaryFile).min(1) }),
	}),
	'vendorSecurityReviews.sendSecurityQuestionnaireForSecurityReview':
		z.strictObject({
			vendorId: z.union([z.number(), z.string().regex(/^\d+$/)]),
			securityReviewId: z.union([z.number(), z.string().regex(/^\d+$/)]),
			body: z.strictObject({ files: z.array(binaryFile).min(1) }),
		}),
	'vendorSecurityReviews.performSecurityReviewAction': z.strictObject({
		vendorId: z.union([z.number(), z.string().regex(/^\d+$/)]),
		securityReviewId: z.union([z.number(), z.string().regex(/^\d+$/)]),
		body: z.strictObject({
			action: z.enum(['finalize', 'reopen']),
			decision: z
				.enum(['PENDING', 'APPROVED', 'APPROVED_WITH_CONDITIONS', 'REJECTED'])
				.optional(),
			note: z.string().min(1).optional(),
			resetDecision: z.boolean().optional(),
		}),
	}),
	'vendorTypes.create': z.strictObject({
		body: z.strictObject({ name: z.string().min(1) }),
	}),
	'vendorTypes.update': z.strictObject({
		vendorTypeId: z.union([z.number(), z.string().regex(/^\d+$/)]),
		body: z.strictObject({ name: z.string().min(1) }),
	}),
	'vendorTypes.delete': z.strictObject({
		vendorTypeId: z.union([z.number(), z.string().regex(/^\d+$/)]),
	}),
	'vendorCriteria.create': z.strictObject({
		body: z.strictObject({
			name: z.string().min(1),
			description: z.string().min(1),
			vendorRiskLevelIds: z.array(z.number()),
			severity: z.enum(['LOW', 'MEDIUM', 'HIGH']).optional().nullable(),
			vendorTypeIds: z.array(z.number()).optional(),
			isDraft: z.boolean().optional(),
		}),
	}),
	'vendorCriteria.update': z.strictObject({
		criterionId: z.union([z.number(), z.string().regex(/^\d+$/)]),
		body: z.strictObject({
			name: z.string().min(1).optional(),
			description: z.string().min(1).optional(),
			vendorRiskLevelIds: z.array(z.number()).optional(),
			severity: z.enum(['LOW', 'MEDIUM', 'HIGH']).optional().nullable(),
			vendorTypeIds: z.array(z.number()).optional(),
		}),
	}),
	'vendorCriteria.delete': z.strictObject({
		criterionId: z.union([z.number(), z.string().regex(/^\d+$/)]),
	}),
	'vendors.create': z.strictObject({
		body: z.strictObject({
			name: z.string().min(1),
			hasPii: z.boolean().optional(),
			passwordRequiresNumber: z.boolean().optional(),
			passwordRequiresSymbol: z.boolean().optional(),
			passwordMfaEnabled: z.boolean().optional(),
			passwordRequiresMinLength: z.boolean().optional(),
			isSubProcessor: z.boolean().optional(),
			isSubProcessorActive: z.boolean().optional(),
			category: z
				.enum([
					'ENGINEERING',
					'PRODUCT',
					'MARKETING',
					'CS',
					'SALES',
					'FINANCE',
					'HR',
					'ADMINISTRATIVE',
					'SECURITY',
					'LEGAL',
					'INFORMATION_TECHNOLOGY',
					'NONE',
				])
				.optional()
				.nullable(),
			risk: z.enum(['NONE', 'LOW', 'MODERATE', 'HIGH']).optional(),
			status: z
				.enum([
					'PROSPECTIVE',
					'ACTIVE',
					'ARCHIVED',
					'APPROVED',
					'REJECTED',
					'FLAGGED',
					'ON_HOLD',
					'OFFBOARDED',
					'UNDER_REVIEW',
					'NONE',
				])
				.optional()
				.nullable(),
			critical: z.boolean().optional().nullable(),
			userId: z.number().max(1000000000).optional().nullable(),
			url: z.string().min(1).optional().nullable(),
			privacyUrl: z.string().min(1).optional(),
			termsUrl: z.string().min(1).optional(),
			trustCenterUrl: z.string().min(1).optional(),
			servicesProvided: z.string().min(1).optional().nullable(),
			dataStored: z.string().min(1).optional().nullable(),
			location: z.string().min(1).optional(),
			passwordPolicy: z
				.enum([
					'USERNAME_PASSWORD',
					'SSO',
					'LDAP',
					'NONE',
					'NOT_APPLICABLE',
					'SCIM',
					'OTHER',
				])
				.optional()
				.nullable(),
			passwordMinLength: z.number().min(6).max(12).optional().nullable(),
			contactAtVendor: z.string().min(1).optional().nullable(),
			contactEmail: z.string().min(1).optional().nullable(),
			notes: z.string().min(1).optional(),
			renewalDate: z.string().min(1).optional().nullable(),
			renewalScheduleType: z
				.enum([
					'ONE_MONTH',
					'TWO_MONTHS',
					'THREE_MONTHS',
					'SIX_MONTHS',
					'ONE_YEAR',
					'CUSTOM',
					'NONE',
				])
				.optional()
				.nullable(),
			confirmed: z.boolean().optional().nullable(),
			type: z
				.enum(['VENDOR', 'SUPPLIER', 'CONTRACTOR', 'PARTNER', 'OTHER', 'NONE'])
				.optional()
				.nullable(),
			accountId: z.string().min(1).optional(),
			operationalImpact: z
				.enum(['NONE', 'LOW', 'NORMAL', 'IMPORTANT', 'CRITICAL'])
				.optional()
				.nullable(),
			environmentAccess: z
				.enum(['NO', 'READ_ONLY', 'READ_WRITE'])
				.optional()
				.nullable(),
			impactLevel: z
				.enum([
					'INSIGNIFICANT',
					'MINOR',
					'MODERATE',
					'MAJOR',
					'CRITICAL',
					'UNSCORED',
				])
				.optional()
				.nullable(),
			residualRiskLevelId: z.number().max(1000000000).optional().nullable(),
			inherentRiskLevelId: z.number().max(1000000000).optional().nullable(),
			dataAccessedOrProcessedList: z
				.array(
					z.enum([
						'GENERAL',
						'PUBLIC',
						'CONTROLLED_UNCLASSIFIED',
						'FINANCIAL',
						'PROPRIETARY',
						'EMPLOYEE_PERSONNEL',
						'PERSONAL_IDENTIFIABLE_INFORMATION',
						'PROTECTED_HEALTH_INFORMATION',
						'OTHER_PERSONAL_OR_SENSITIVE',
						'CARDHOLDER_DATA',
					]),
				)
				.optional()
				.nullable(),
			integrations: z.array(z.number()).optional(),
			cost: z.string().min(1).optional().nullable(),
			customFields: z
				.array(
					z.strictObject({
						id: z.number().optional(),
						name: z.string().min(1).optional(),
						value: z.union([z.string(), z.number(), z.boolean()]).nullable(),
					}),
				)
				.optional(),
			vendorRelationshipContact: z
				.strictObject({ userId: z.number().min(1).max(1000000000) })
				.optional()
				.nullable(),
		}),
	}),
	'vendors.update': z.strictObject({
		vendorId: z.union([z.number(), z.string().regex(/^\d+$/)]),
		body: z.strictObject({
			name: z.string().min(1).optional(),
			hasPii: z.boolean().optional(),
			passwordRequiresNumber: z.boolean().optional(),
			passwordRequiresSymbol: z.boolean().optional(),
			passwordMfaEnabled: z.boolean().optional(),
			passwordRequiresMinLength: z.boolean().optional(),
			isSubProcessor: z.boolean().optional(),
			isSubProcessorActive: z.boolean().optional(),
			category: z
				.enum([
					'ENGINEERING',
					'PRODUCT',
					'MARKETING',
					'CS',
					'SALES',
					'FINANCE',
					'HR',
					'ADMINISTRATIVE',
					'SECURITY',
					'LEGAL',
					'INFORMATION_TECHNOLOGY',
					'NONE',
				])
				.optional()
				.nullable(),
			risk: z.enum(['NONE', 'LOW', 'MODERATE', 'HIGH']).optional(),
			status: z
				.enum([
					'PROSPECTIVE',
					'ACTIVE',
					'ARCHIVED',
					'APPROVED',
					'REJECTED',
					'FLAGGED',
					'ON_HOLD',
					'OFFBOARDED',
					'UNDER_REVIEW',
					'NONE',
				])
				.optional()
				.nullable(),
			critical: z.boolean().optional().nullable(),
			userId: z.number().max(1000000000).optional().nullable(),
			url: z.string().min(1).optional().nullable(),
			privacyUrl: z.string().min(1).optional(),
			termsUrl: z.string().min(1).optional(),
			trustCenterUrl: z.string().min(1).optional(),
			servicesProvided: z.string().min(1).optional().nullable(),
			dataStored: z.string().min(1).optional().nullable(),
			location: z.string().min(1).optional(),
			passwordPolicy: z
				.enum([
					'USERNAME_PASSWORD',
					'SSO',
					'LDAP',
					'NONE',
					'NOT_APPLICABLE',
					'SCIM',
					'OTHER',
				])
				.optional()
				.nullable(),
			passwordMinLength: z.number().min(6).max(12).optional().nullable(),
			contactAtVendor: z.string().min(1).optional().nullable(),
			contactsEmail: z.string().min(1).optional().nullable(),
			notes: z.string().min(1).optional(),
			renewalDate: z.string().min(1).optional().nullable(),
			renewalScheduleType: z
				.enum([
					'ONE_MONTH',
					'TWO_MONTHS',
					'THREE_MONTHS',
					'SIX_MONTHS',
					'ONE_YEAR',
					'CUSTOM',
					'NONE',
				])
				.optional()
				.nullable(),
			confirmed: z.boolean().optional().nullable(),
			type: z
				.enum(['VENDOR', 'SUPPLIER', 'CONTRACTOR', 'PARTNER', 'OTHER', 'NONE'])
				.optional()
				.nullable(),
			vendorTypeId: z.number().max(1000000000).optional().nullable(),
			accountId: z.string().min(1).optional(),
			operationalImpact: z
				.enum(['NONE', 'LOW', 'NORMAL', 'IMPORTANT', 'CRITICAL'])
				.optional()
				.nullable(),
			environmentAccess: z
				.enum(['NO', 'READ_ONLY', 'READ_WRITE'])
				.optional()
				.nullable(),
			impactLevel: z
				.enum([
					'INSIGNIFICANT',
					'MINOR',
					'MODERATE',
					'MAJOR',
					'CRITICAL',
					'UNSCORED',
				])
				.optional()
				.nullable(),
			residualRiskLevelId: z.number().max(1000000000).optional().nullable(),
			inherentRiskLevelId: z.number().max(1000000000).optional().nullable(),
			dataAccessedOrProcessedList: z
				.array(
					z.enum([
						'GENERAL',
						'PUBLIC',
						'CONTROLLED_UNCLASSIFIED',
						'FINANCIAL',
						'PROPRIETARY',
						'EMPLOYEE_PERSONNEL',
						'PERSONAL_IDENTIFIABLE_INFORMATION',
						'PROTECTED_HEALTH_INFORMATION',
						'OTHER_PERSONAL_OR_SENSITIVE',
						'CARDHOLDER_DATA',
					]),
				)
				.optional()
				.nullable(),
			integrations: z.array(z.number()).optional(),
			cost: z.string().min(1).optional().nullable(),
			customFields: z
				.array(
					z.strictObject({
						id: z.number().optional(),
						name: z.string().min(1).optional(),
						value: z.union([z.string(), z.number(), z.boolean()]).nullable(),
					}),
				)
				.optional(),
			vendorRelationshipContact: z
				.strictObject({ userId: z.number().min(1).max(1000000000) })
				.optional()
				.nullable(),
		}),
	}),
	'vendors.delete': z.strictObject({
		vendorId: z.union([z.number(), z.string().regex(/^\d+$/)]),
	}),
	'vendors.bulkUpdateVendors': z.strictObject({
		body: z.strictObject({
			action: z.enum([
				'ASSIGN_OWNER',
				'UPDATE_DEADLINE',
				'UPDATE_RISK',
				'UPDATE_VENDOR_TYPE',
				'ARCHIVE',
			]),
			vendorIds: z.array(z.number()),
			ownerId: z.number().optional(),
			renewalDate: z.string().min(1).optional(),
			renewalScheduleType: z
				.enum([
					'ONE_MONTH',
					'TWO_MONTHS',
					'THREE_MONTHS',
					'SIX_MONTHS',
					'ONE_YEAR',
					'CUSTOM',
					'NONE',
				])
				.optional(),
			risk: z.enum(['NONE', 'LOW', 'MODERATE', 'HIGH']).optional(),
			residualRiskLevelId: z.number().optional(),
			vendorTypeId: z.number().optional(),
		}),
	}),
	'discoveredVendors.delete': z.strictObject({
		discoveredVendorId: z.union([z.number(), z.string().regex(/^\d+$/)]),
	}),
	'discoveredVendors.convertDiscoveredVendor': z.strictObject({
		discoveredVendorId: z.union([z.number(), z.string().regex(/^\d+$/)]),
		body: z.strictObject({ action: z.enum(['ADD', 'ARCHIVE']) }),
	}),
	'discoveredVendors.convertDiscoveredVendors': z.strictObject({
		body: z.strictObject({
			ids: z.array(z.number()),
			action: z.enum(['ADD', 'ARCHIVE']),
		}),
	}),
	'discoveredVendors.deleteDiscoveredVendors': z.strictObject({
		body: z.strictObject({ ids: z.array(z.number()) }),
	}),
	'scopedPersonnelGroups.add': z.strictObject({
		workspaceId: z.union([z.number(), z.string().regex(/^\d+$/)]),
		body: z.strictObject({ groupId: z.number() }),
	}),
	'scopedPersonnelGroups.putScopedPersonnelGroups': z.strictObject({
		workspaceId: z.union([z.number(), z.string().regex(/^\d+$/)]),
		body: z.strictObject({ groupIds: z.array(z.number()) }),
	}),
	'scopedPersonnelGroups.remove': z.strictObject({
		workspaceId: z.union([z.number(), z.string().regex(/^\d+$/)]),
		groupId: z.union([z.number(), z.string().regex(/^\d+$/)]),
	}),
	'awsConnections.list': z.strictObject({
		cursor: z.string().min(1).optional(),
		size: z.number().min(1).max(500).optional(),
		sort: z.enum(['createdAt', 'updatedAt']).optional(),
		sortDir: z.enum(['ASC', 'DESC']).optional(),
		includeTotalCount: z.boolean().optional(),
		'expand[]': z.array(z.enum(['workspaces'])).optional(),
	}),
	'awsConnections.create': z.strictObject({
		body: z.strictObject({
			name: z.string().min(1),
			roleArn: z.string().min(1),
			workspaceIds: z.array(z.number()).optional(),
		}),
	}),
	'awsConnections.get': z.strictObject({
		'expand[]': z.array(z.enum(['workspaces'])).optional(),
		connectionId: z.union([z.number(), z.string().min(1)]),
	}),
	'awsConnections.update': z.strictObject({
		connectionId: z.union([z.number(), z.string().min(1)]),
		body: z.strictObject({
			name: z.string().min(1).optional(),
			roleArn: z.string().min(1).optional(),
			workspaceIds: z.array(z.number()).optional(),
		}),
	}),
	'awsConnections.delete': z.strictObject({
		connectionId: z.union([z.number(), z.string().min(1)]),
	}),
	'azureConnections.list': z.strictObject({
		cursor: z.string().min(1).optional(),
		size: z.number().min(1).max(500).optional(),
		sort: z.enum(['createdAt', 'updatedAt']).optional(),
		sortDir: z.enum(['ASC', 'DESC']).optional(),
		includeTotalCount: z.boolean().optional(),
		'expand[]': z.array(z.enum(['workspaces'])).optional(),
	}),
	'azureConnections.create': z.strictObject({
		body: z.strictObject({
			name: z.string().min(1),
			tenantId: z.string().min(1),
			applicationId: z.string().min(1),
			applicationSecret: z.string().min(1),
			subscriptionId: z.string().min(1),
			useMicrosoftPrimaryEmail: z.boolean().optional(),
			workspaceIds: z.array(z.number()).optional(),
		}),
	}),
	'azureConnections.get': z.strictObject({
		'expand[]': z.array(z.enum(['workspaces'])).optional(),
		connectionId: z.union([z.number(), z.string().min(1)]),
	}),
	'azureConnections.update': z.strictObject({
		connectionId: z.union([z.number(), z.string().min(1)]),
		body: z.strictObject({
			name: z.string().min(1).optional(),
			tenantId: z.string().min(1).optional(),
			applicationId: z.string().min(1).optional(),
			applicationSecret: z.string().min(1).optional(),
			subscriptionId: z.string().min(1).optional(),
			useMicrosoftPrimaryEmail: z.boolean().optional(),
			workspaceIds: z.array(z.number()).optional(),
		}),
	}),
	'azureConnections.delete': z.strictObject({
		connectionId: z.union([z.number(), z.string().min(1)]),
	}),
	'gcpConnections.list': z.strictObject({
		cursor: z.string().min(1).optional(),
		size: z.number().min(1).max(500).optional(),
		sort: z.enum(['createdAt', 'updatedAt']).optional(),
		sortDir: z.enum(['ASC', 'DESC']).optional(),
		includeTotalCount: z.boolean().optional(),
		'expand[]': z.array(z.enum(['workspaces'])).optional(),
	}),
	'gcpConnections.create': z.strictObject({
		body: z.strictObject({
			name: z.string().min(1),
			serviceAccountKey: z.string().min(1),
			workspaceIds: z.array(z.number()).optional(),
		}),
	}),
	'gcpConnections.get': z.strictObject({
		'expand[]': z.array(z.enum(['workspaces'])).optional(),
		connectionId: z.union([z.number(), z.string().min(1)]),
	}),
	'gcpConnections.update': z.strictObject({
		connectionId: z.union([z.number(), z.string().min(1)]),
		body: z.strictObject({
			name: z.string().min(1).optional(),
			serviceAccountKey: z.string().min(1).optional(),
			workspaceIds: z.array(z.number()).optional(),
		}),
	}),
	'gcpConnections.delete': z.strictObject({
		connectionId: z.union([z.number(), z.string().min(1)]),
	}),
	'gitlabConnections.list': z.strictObject({
		cursor: z.string().min(1).optional(),
		size: z.number().min(1).max(500).optional(),
		sort: z.enum(['createdAt', 'updatedAt']).optional(),
		sortDir: z.enum(['ASC', 'DESC']).optional(),
		includeTotalCount: z.boolean().optional(),
		'expand[]': z.array(z.enum(['workspaces'])).optional(),
	}),
	'gitlabConnections.create': z.strictObject({
		body: z.strictObject({
			name: z.string().min(1),
			personalAccessToken: z.string().min(1),
			workspaceIds: z.array(z.number()).optional(),
		}),
	}),
	'gitlabConnections.get': z.strictObject({
		connectionId: z.union([z.number(), z.string().regex(/^\d+$/)]),
		'expand[]': z.array(z.enum(['workspaces'])).optional(),
	}),
	'gitlabConnections.update': z.strictObject({
		connectionId: z.union([z.number(), z.string().regex(/^\d+$/)]),
		body: z.strictObject({
			name: z.string().min(1).optional(),
			personalAccessToken: z.string().min(1).optional(),
			workspaceIds: z.array(z.number()).optional(),
		}),
	}),
	'gitlabConnections.delete': z.strictObject({
		connectionId: z.union([z.number(), z.string().regex(/^\d+$/)]),
	}),
};
export const drataEndpointOutputSchemas = {
	'accessReview.listApplications': z.union([
		z.looseObject({
			data: z.array(
				z.looseObject({
					id: numeric,
					name: z.string(),
					websiteUrl: z.string().nullable(),
					source: z.string(),
					reviewers: z.array(
						z.looseObject({
							id: numeric,
							email: z.string(),
							firstName: z.string().nullable(),
							lastName: z.string().nullable(),
							createdAt: z.string(),
							updatedAt: z.string(),
						}),
					),
					createdAt: z.string(),
					updatedAt: z.string(),
				}),
			),
			pagination: z.looseObject({
				cursor: z.string().nullable(),
				totalCount: numeric.optional().nullable(),
			}),
		}),
		z.strictObject({}),
	]),
	'accessReview.getApplication': z.looseObject({
		id: numeric,
		name: z.string(),
		websiteUrl: z.string().nullable(),
		source: z.string(),
		reviewers: z.array(
			z.looseObject({
				id: numeric,
				email: z.string(),
				firstName: z.string().nullable(),
				lastName: z.string().nullable(),
				createdAt: z.string(),
				updatedAt: z.string(),
			}),
		),
		createdAt: z.string(),
		updatedAt: z.string(),
	}),
	'accessReview.listApplicationUsers': z.union([
		z.looseObject({
			data: z.array(
				z.looseObject({
					id: numeric,
					identityId: z.string().nullable(),
					username: z.string().nullable(),
					email: z.string().nullable(),
					roles: z.array(z.string()),
					hasAdminAccess: z.boolean(),
					createdAt: z.string(),
					updatedAt: z.string(),
				}),
			),
			pagination: z.looseObject({
				cursor: z.string().nullable(),
				totalCount: numeric.optional().nullable(),
			}),
		}),
		z.strictObject({}),
	]),
	'accessReview.listPeriods': z.union([
		z.looseObject({
			data: z.array(
				z.looseObject({
					id: numeric,
					startingDate: z.string(),
					endingDate: z.string(),
					completedAt: z.string().nullable(),
					applications: z.array(
						z.looseObject({
							id: numeric,
							applicationId: numeric,
							status: z.string(),
						}),
					),
				}),
			),
			pagination: z.looseObject({
				cursor: z.string().nullable(),
				totalCount: numeric.optional().nullable(),
			}),
		}),
		z.strictObject({}),
	]),
	'accessReview.getPeriod': z.looseObject({
		id: numeric,
		startingDate: z.string(),
		endingDate: z.string(),
		completedAt: z.string().nullable(),
		applications: z.array(
			z.looseObject({
				id: numeric,
				applicationId: numeric,
				status: z.string(),
			}),
		),
	}),
	'accessReview.getPeriodApplication': z.looseObject({
		id: numeric,
		applicationId: numeric,
		status: z.string(),
		completedAt: z.string().nullable(),
		reviewers: z.array(
			z.looseObject({
				id: numeric,
				email: z.string(),
				firstName: z.string().nullable(),
				lastName: z.string().nullable(),
				createdAt: z.string(),
				updatedAt: z.string(),
			}),
		),
		userCounts: z.looseObject({
			notReviewed: numeric,
			approved: numeric,
			rejected: numeric,
			outOfScope: numeric,
		}),
	}),
	'accessReview.listPeriodApplicationUsers': z.union([
		z.looseObject({
			data: z.array(
				z.looseObject({
					id: numeric,
					identityId: z.string().nullable(),
					username: z.string().nullable(),
					email: z.string().nullable(),
					roles: z.array(z.string()),
					status: z.string(),
					completedBy: z
						.looseObject({
							id: numeric,
							email: z.string(),
							firstName: z.string().nullable(),
							lastName: z.string().nullable(),
							createdAt: z.string(),
							updatedAt: z.string(),
						})
						.nullable(),
					lastRejectedAt: z.string().nullable(),
					createdAt: z.string(),
					updatedAt: z.string(),
				}),
			),
			pagination: z.looseObject({
				cursor: z.string().nullable(),
				totalCount: numeric.optional().nullable(),
			}),
		}),
		z.strictObject({}),
	]),
	'agentReviews.getObservationSuggestions': z.looseObject({
		securityReviewId: numeric,
		generationId: z.string().nullable(),
		status: z.string(),
		requestedAt: z.string().nullable(),
		generatedAt: z.string().nullable(),
		stale: z.boolean(),
		omittedGapCount: numeric,
		suggestions: z.array(
			z.looseObject({
				id: numeric,
				observation: z.string(),
				source: z.string(),
				vendorAssessmentId: numeric,
				criterionName: z.string(),
			}),
		),
	}),
	'agentReviews.getFollowUpQuestionnaire': z.looseObject({
		securityReviewId: numeric,
		workflowId: numeric,
		followUpQuestionnaire: z.looseObject({
			id: numeric,
			name: z.string().nullable(),
			status: z.string(),
		}),
		questions: z.array(
			z.looseObject({
				id: numeric,
				question: z.string(),
				type: z.string(),
				required: z.boolean(),
				criterionName: z.string().nullable(),
			}),
		),
	}),
	'assessments.list': z.union([
		z.looseObject({
			data: z.array(
				z.looseObject({
					id: numeric,
					vendorSecurityReviewId: numeric,
					vendorAssessmentCriteriaId: numeric.nullable(),
					criteriaName: z.string(),
					analysisSummary: z.string(),
					originalAgentStatus: z.string(),
					currentStatus: z.string(),
					severity: z.string().nullable(),
					createdAt: z.string(),
					updatedAt: z.string(),
				}),
			),
			pagination: z.looseObject({
				cursor: z.string().nullable(),
				totalCount: numeric.optional().nullable(),
			}),
		}),
		z.strictObject({}),
	]),
	'assessments.get': z.looseObject({
		id: numeric,
		vendorSecurityReviewId: numeric,
		vendorAssessmentCriteriaId: numeric.nullable(),
		criteriaName: z.string(),
		analysisSummary: z.string(),
		originalAgentStatus: z.string(),
		currentStatus: z.string(),
		severity: z.string().nullable(),
		createdAt: z.string(),
		updatedAt: z.string(),
		sources: z.array(
			z.looseObject({
				documentId: numeric.nullable(),
				documentName: z.string(),
				documentExcerpt: z.string(),
				pageNumber: numeric.nullable(),
				referencedOn: z.string(),
			}),
		),
		requirements: z.array(
			z.looseObject({
				question: z.string(),
				explanation: z.string(),
				status: z.string().nullable(),
				sources: z.array(
					z.looseObject({
						documentId: numeric.nullable(),
						documentName: z.string(),
						documentExcerpt: z.string(),
						pageNumber: numeric.nullable(),
						referencedOn: z.string(),
					}),
				),
			}),
		),
	}),
	'assessments.getStats': z.looseObject({
		met: numeric,
		notMet: numeric,
		partiallyMet: numeric,
		inconclusive: numeric,
		notApplicable: numeric,
		total: numeric,
	}),
	'auditRequests.listControls': z.union([
		z.looseObject({
			data: z.array(
				z.looseObject({
					id: numeric,
					code: z.string(),
					name: z.string(),
					controlNumber: numeric.nullable(),
					description: z.string().nullable(),
					regularEvidenceCount: numeric,
					specialEvidenceCount: numeric,
				}),
			),
			pagination: z.looseObject({ cursor: z.string().nullable() }),
		}),
		z.strictObject({}),
	]),
	'auditRequestDcfSuggestions.listDcfSuggestions': z.union([
		z.looseObject({
			data: z.array(
				z.looseObject({
					id: numeric,
					requestId: numeric,
					dcfCode: z.string(),
					controlName: z.string().nullable(),
					controlDescription: z.string().nullable(),
					controlId: numeric.nullable(),
					confidenceLevel: z.string(),
					rationale: z.string().nullable(),
					status: z.string(),
					acceptanceSource: z.string().nullable(),
					decidedById: numeric.nullable(),
					decidedAt: z.string().nullable(),
					createdAt: z.string(),
					updatedAt: z.string(),
				}),
			),
			pagination: z.looseObject({ cursor: z.string().nullable() }),
		}),
		z.strictObject({}),
	]),
	'auditRequestDcfSuggestions.getDcfSuggestion': z.looseObject({
		id: numeric,
		requestId: numeric,
		dcfCode: z.string(),
		controlName: z.string().nullable(),
		controlDescription: z.string().nullable(),
		controlId: numeric.nullable(),
		confidenceLevel: z.string(),
		rationale: z.string().nullable(),
		status: z.string(),
		acceptanceSource: z.string().nullable(),
		decidedById: numeric.nullable(),
		decidedAt: z.string().nullable(),
		createdAt: z.string(),
		updatedAt: z.string(),
	}),
	'auditRequestEvidenceAnalysis.getEvidenceAnalysis': z.looseObject({
		status: z.string(),
		analyzedAt: z.string().nullable(),
		fulfillment: z.string().nullable(),
		acceptedAsIs: z.boolean(),
		rationale: z.string().nullable(),
		evidence: z
			.array(z.looseObject({ relevance: z.string(), rationale: z.string() }))
			.nullable(),
		override: z
			.looseObject({
				decidedById: numeric,
				decidedAt: z.string(),
				reason: z.string().nullable(),
				judgeFulfillment: z.string(),
			})
			.nullable(),
		lastRun: z.looseObject({ startedAt: z.string() }).nullable(),
	}),
	'auditRequests.list': z.union([
		z.looseObject({
			data: z.array(
				z.looseObject({
					id: numeric,
					code: z.string(),
					title: z.string(),
					description: z.string().nullable(),
					status: z.string(),
					auditId: z.string(),
					createdAt: z.string(),
					updatedAt: z.string(),
				}),
			),
			pagination: z.looseObject({ cursor: z.string().nullable() }),
		}),
		z.strictObject({}),
	]),
	'auditRequests.get': z.looseObject({
		id: numeric,
		code: z.string(),
		title: z.string(),
		description: z.string().nullable(),
		status: z.string(),
		auditId: z.string(),
		createdAt: z.string(),
		updatedAt: z.string(),
		owners: z
			.array(
				z.looseObject({
					id: numeric,
					email: z.string(),
					firstName: z.string().nullable(),
					lastName: z.string().nullable(),
					createdAt: z.string(),
					updatedAt: z.string(),
				}),
			)
			.optional()
			.nullable(),
		messages: z
			.array(
				z.looseObject({
					id: numeric,
					message: z.string(),
					sentByEmail: z.string().nullable(),
					createdAt: z.string(),
					updatedAt: z.string(),
				}),
			)
			.optional()
			.nullable(),
		controls: z
			.array(
				z.looseObject({
					id: numeric,
					code: z.string(),
					name: z.string(),
					controlNumber: numeric.nullable(),
				}),
			)
			.optional()
			.nullable(),
		dcfSuggestionsSummary: z
			.looseObject({
				generationStatus: z.string(),
				totalCount: numeric,
				pendingCount: numeric,
				acceptedCount: numeric,
			})
			.optional()
			.nullable(),
		evidenceAnalysisSummary: z
			.looseObject({
				status: z.string(),
				fulfillment: z.string().nullable(),
				acceptedAsIs: z.boolean(),
				latestRunFailed: z.boolean(),
			})
			.optional()
			.nullable(),
	}),
	'auditRequests.listEvidence': z.union([
		z.looseObject({
			data: z.array(
				z.looseObject({
					name: z.string(),
					artifact: z.string(),
					type: z.string(),
					date: z.string(),
					sourceId: numeric.nullable(),
					excluded: z.boolean(),
					isDeletedFromLibrary: z.boolean(),
				}),
			),
			pagination: z.looseObject({ cursor: z.string().nullable() }),
		}),
		z.strictObject({}),
	]),
	'audits.list': z.union([
		z.looseObject({
			data: z.array(
				z.looseObject({
					id: z.string(),
					frameworkType: z.string(),
					auditType: z.string(),
					isInternalAudit: z.boolean(),
					status: z.string(),
					startDate: z.string(),
					endDate: z.string(),
					completedAt: z.string().nullable(),
					createdAt: z.string(),
					updatedAt: z.string(),
				}),
			),
			pagination: z.looseObject({ cursor: z.string().nullable() }),
		}),
		z.strictObject({}),
	]),
	'audits.get': z.looseObject({
		id: z.string(),
		frameworkType: z.string(),
		auditType: z.string(),
		isInternalAudit: z.boolean(),
		status: z.string(),
		startDate: z.string(),
		endDate: z.string(),
		completedAt: z.string().nullable(),
		createdAt: z.string(),
		updatedAt: z.string(),
		auditors: z
			.array(
				z.looseObject({ id: z.string(), name: z.string(), email: z.string() }),
			)
			.optional()
			.nullable(),
		internalAuditors: z
			.array(
				z.looseObject({
					id: numeric,
					email: z.string(),
					firstName: z.string().nullable(),
					lastName: z.string().nullable(),
					createdAt: z.string(),
					updatedAt: z.string(),
				}),
			)
			.optional()
			.nullable(),
		controls: z
			.array(
				z.looseObject({
					id: numeric,
					code: z.string(),
					name: z.string(),
					controlNumber: numeric.nullable(),
				}),
			)
			.optional()
			.nullable(),
		dcfSuggestionsSummary: z
			.looseObject({
				requestsNeedingReviewCount: numeric,
				autoAppliedCount: numeric,
				totalCount: numeric,
				requestsGeneratingCount: numeric,
			})
			.optional()
			.nullable(),
	}),
	'audits.listPersonnel': z.union([
		z.looseObject({
			data: z.array(
				z.looseObject({
					id: numeric,
					userId: numeric,
					employmentStatus: z.string(),
					separatedAt: z.string().nullable(),
					statusUpdatedAt: z.string().nullable(),
					createdAt: z.string(),
					updatedAt: z.string(),
				}),
			),
			pagination: z.looseObject({ cursor: z.string().nullable() }),
		}),
		z.strictObject({}),
	]),
	'audits.listRequestOwners': z.union([
		z.looseObject({
			data: z.array(
				z.looseObject({
					id: numeric,
					email: z.string(),
					firstName: z.string().nullable(),
					lastName: z.string().nullable(),
					createdAt: z.string(),
					updatedAt: z.string(),
				}),
			),
			pagination: z.looseObject({ cursor: z.string().nullable() }),
		}),
		z.strictObject({}),
	]),
	'assets.list': z.union([
		z.looseObject({
			data: z.array(
				z.looseObject({
					id: numeric,
					name: z.string(),
					description: z.string(),
					assetType: z.string(),
					assetProvider: z.string(),
					removedAt: z.string().nullable(),
					notes: z.string().nullable(),
					assetReferenceType: z.string().nullable(),
					associatedId: z.string().nullable(),
					createdAt: z.string(),
					updatedAt: z.string(),
					device: z
						.looseObject({
							id: numeric,
							assetId: numeric.nullable(),
							osVersion: z.string().nullable(),
							serialNumber: z.string().nullable(),
							model: z.string().nullable(),
							macAddress: z.string().nullable(),
							lastCheckedAt: z.string().nullable(),
							sourceType: z.string(),
							createdAt: z.string(),
							updatedAt: z.string(),
							deletedAt: z.string().nullable(),
							appsCount: numeric.nullable(),
							screenLockTime: numeric.nullable(),
							screenLockExplanation: z
								.record(z.string(), z.unknown())
								.nullable(),
							antivirusEnabled: z.boolean().nullable(),
							antivirusExplanation: z
								.union([z.string(), z.record(z.string(), z.unknown())])
								.nullable(),
							autoUpdateEnabled: z.boolean().nullable(),
							autoUpdateExplanation: z
								.union([z.string(), z.record(z.string(), z.unknown())])
								.nullable(),
							encryptionEnabled: z.boolean().nullable(),
							encryptionExplanation: z
								.union([z.string(), z.record(z.string(), z.unknown())])
								.nullable(),
							firewallEnabled: z.boolean().nullable(),
							firewallExplanation: z
								.union([z.string(), z.record(z.string(), z.unknown())])
								.nullable(),
							personnelId: numeric,
							externalId: z.string().nullable(),
						})
						.nullable(),
					externalId: z.string().nullable(),
				}),
			),
			pagination: z.looseObject({
				cursor: z.string().nullable(),
				totalCount: numeric.optional().nullable(),
			}),
		}),
		z.strictObject({}),
	]),
	'assets.get': z.looseObject({
		id: numeric,
		name: z.string(),
		description: z.string(),
		assetType: z.string(),
		assetProvider: z.string(),
		removedAt: z.string().nullable(),
		assetClassTypes: z
			.union([
				z.array(
					z.looseObject({
						id: numeric,
						assetClassType: z.string(),
						createdAt: z.string(),
						updatedAt: z.string(),
					}),
				),
				z.string(),
			])
			.optional()
			.nullable(),
		owner: z
			.looseObject({
				id: numeric,
				email: z.string(),
				createdAt: z.string(),
				updatedAt: z.string(),
			})
			.optional()
			.nullable(),
		notes: z.string().nullable(),
		assetReferenceType: z.string().nullable(),
		associatedId: z.string().nullable(),
		createdAt: z.string(),
		updatedAt: z.string(),
		device: z
			.looseObject({
				id: numeric,
				assetId: numeric.nullable(),
				osVersion: z.string().nullable(),
				serialNumber: z.string().nullable(),
				model: z.string().nullable(),
				macAddress: z.string().nullable(),
				lastCheckedAt: z.string().nullable(),
				sourceType: z.string(),
				createdAt: z.string(),
				updatedAt: z.string(),
				deletedAt: z.string().nullable(),
				appsCount: numeric.nullable(),
				screenLockTime: numeric.nullable(),
				screenLockExplanation: z.record(z.string(), z.unknown()).nullable(),
				antivirusEnabled: z.boolean().nullable(),
				antivirusExplanation: z
					.union([z.string(), z.record(z.string(), z.unknown())])
					.nullable(),
				autoUpdateEnabled: z.boolean().nullable(),
				autoUpdateExplanation: z
					.union([z.string(), z.record(z.string(), z.unknown())])
					.nullable(),
				encryptionEnabled: z.boolean().nullable(),
				encryptionExplanation: z
					.union([z.string(), z.record(z.string(), z.unknown())])
					.nullable(),
				firewallEnabled: z.boolean().nullable(),
				firewallExplanation: z
					.union([z.string(), z.record(z.string(), z.unknown())])
					.nullable(),
				personnelId: numeric,
				externalId: z.string().nullable(),
			})
			.nullable(),
		externalId: z.string().nullable(),
		externalOwnerId: z.string().optional().nullable(),
		customFields: z
			.array(z.looseObject({ customFieldId: numeric, name: z.string() }))
			.optional()
			.nullable(),
	}),
	'companies.get': z.looseObject({
		accountId: z.string(),
		domain: z.string(),
		name: z.string(),
		legalName: z.string().nullable(),
		description: z.string().nullable(),
		logoUrl: z.string().nullable(),
		securityTraining: z.string().nullable(),
		hipaaTraining: z.string().nullable(),
		backgroundCheck: z.string().nullable(),
		createdAt: z.string(),
		updatedAt: z.string(),
		agentEnabled: z.boolean(),
		manualUploadEnabled: z.boolean(),
		entitlements: z.array(z.record(z.string(), z.unknown())),
		language: z.string(),
	}),
	'complianceCheckExclusions.list': z.union([
		z.looseObject({
			data: z.array(
				z.looseObject({
					id: numeric,
					reason: z.string(),
					createdAt: z.string(),
					startDate: z.string(),
					endDate: z.string().nullable(),
					targetId: z.string(),
					targetType: z.string(),
				}),
			),
			pagination: z.looseObject({ cursor: z.string().nullable() }),
		}),
		z.strictObject({}),
	]),
	'controlNotes.list': z.union([
		z.looseObject({
			data: z.array(
				z.looseObject({
					id: z.string(),
					ownerId: numeric,
					comment: z.string(),
					createdAt: z.string(),
					updatedAt: z.string(),
				}),
			),
			pagination: z.looseObject({
				cursor: z.string().nullable(),
				totalCount: numeric.optional().nullable(),
			}),
		}),
		z.strictObject({}),
	]),
	'controlNotes.get': z.looseObject({
		id: z.string(),
		ownerId: numeric,
		comment: z.string(),
		createdAt: z.string(),
		updatedAt: z.string(),
		owner: z
			.looseObject({
				id: numeric,
				email: z.string(),
				firstName: z.string().nullable(),
				lastName: z.string().nullable(),
				createdAt: z.string(),
				updatedAt: z.string(),
			})
			.optional()
			.nullable(),
	}),
	'controlTickets.list': z.union([
		z.looseObject({
			data: z.array(
				z.looseObject({
					id: numeric,
					externalTicketId: z.string(),
					isDone: z.boolean(),
					createdAt: z.string(),
					updatedAt: z.string(),
					connectionId: numeric.nullable(),
					lastSyncedAt: z.string().nullable(),
					completionDate: z.string().nullable(),
				}),
			),
			pagination: z.looseObject({
				cursor: z.string().nullable(),
				totalCount: numeric.optional().nullable(),
			}),
		}),
		z.strictObject({}),
	]),
	'controlOwners.list': z.union([
		z.looseObject({
			data: z.array(
				z.looseObject({
					id: numeric,
					email: z.string(),
					firstName: z.string().nullable(),
					lastName: z.string().nullable(),
					createdAt: z.string(),
					updatedAt: z.string(),
				}),
			),
			pagination: z.looseObject({
				cursor: z.string().nullable(),
				totalCount: numeric.optional().nullable(),
			}),
		}),
		z.strictObject({}),
	]),
	'controlWorkspaceGroups.get': z.looseObject({
		id: numeric,
		linkedWorkspaces: z.array(
			z.looseObject({
				controlId: numeric,
				hasIndependentControlOwners: z.boolean(),
				workspaceId: numeric,
			}),
		),
	}),
	'controls.list': z.union([
		z.looseObject({
			data: z.array(
				z.looseObject({
					id: numeric,
					name: z.string(),
					code: z.string(),
					slug: z.string().nullable(),
					description: z.string().nullable(),
					question: z.string().nullable(),
					activity: z.string().nullable(),
					archivedAt: z.string().nullable(),
					rationale: z.string().nullable(),
					createdAt: z.string(),
					updatedAt: z.string(),
					controlTemplateId: numeric.nullable(),
				}),
			),
			pagination: z.looseObject({
				cursor: z.string().nullable(),
				totalCount: numeric.optional().nullable(),
			}),
		}),
		z.strictObject({}),
	]),
	'controls.get': z.looseObject({
		id: numeric,
		name: z.string(),
		code: z.string(),
		slug: z.string().nullable(),
		description: z.string().nullable(),
		question: z.string().nullable(),
		activity: z.string().nullable(),
		archivedAt: z.string().nullable(),
		rationale: z.string().nullable(),
		frameworkTags: z.array(z.string()).optional().nullable(),
		topics: z
			.array(z.union([z.string(), z.number()]))
			.optional()
			.nullable(),
		createdAt: z.string(),
		updatedAt: z.string(),
		controlTemplateId: numeric.nullable(),
		flags: z
			.looseObject({
				hasEvidence: z.boolean().nullable(),
				hasPolicy: z.boolean().nullable(),
				isReady: z.union([z.boolean(), z.enum(['true', 'false'])]).nullable(),
				hasTicket: z.union([z.boolean(), z.enum(['true', 'false'])]).nullable(),
				hasOwner: z.boolean(),
				isMonitored: z.boolean(),
			})
			.optional()
			.nullable(),
		owners: z
			.looseObject({
				data: z.array(
					z.looseObject({
						id: numeric,
						email: z.string(),
						firstName: z.string().nullable(),
						lastName: z.string().nullable(),
						createdAt: z.string(),
						updatedAt: z.string(),
					}),
				),
				totalCount: numeric,
			})
			.optional()
			.nullable(),
		requirements: z
			.array(
				z.looseObject({
					createdAt: z.string(),
					description: z.string(),
					frameworkName: z.string(),
					frameworkPill: z.string(),
					frameworkSlug: z.string(),
					frameworkTag: z.string(),
					id: numeric,
					name: z.string(),
					updatedAt: z.string(),
					additionalInfo: z.string().nullable(),
					additionalInfo2: z.string().nullable(),
					additionalInfo3: z.string().nullable(),
					archivedAt: z.string().nullable(),
					externalId: z.string().nullable(),
					longDescription: z.string().nullable(),
					rationale: z.string().nullable(),
				}),
			)
			.optional()
			.nullable(),
		customFields: z
			.array(z.looseObject({ customFieldId: numeric, name: z.string() }))
			.optional()
			.nullable(),
		testIds: z
			.looseObject({
				passing: z.array(numeric),
				failing: z.array(numeric),
				monitored: z.array(numeric),
			})
			.optional()
			.nullable(),
		evidenceIds: z
			.looseObject({
				validExternalEvidenceIds: z.array(numeric),
				invalidExternalEvidenceIds: z.array(numeric),
				validReportIds: z.array(numeric),
				invalidReportIds: z.array(numeric),
			})
			.optional()
			.nullable(),
		_links: z
			.looseObject({ self: z.looseObject({ href: z.string() }) })
			.optional()
			.nullable(),
	}),
	'controls.getMappedRequirements': z.looseObject({
		data: z.array(
			z.looseObject({
				createdAt: z.string(),
				description: z.string(),
				frameworkName: z.string(),
				frameworkPill: z.string(),
				frameworkSlug: z.string(),
				frameworkTag: z.string(),
				id: numeric,
				name: z.string(),
				updatedAt: z.string(),
				additionalInfo: z.string().nullable(),
				additionalInfo2: z.string().nullable(),
				additionalInfo3: z.string().nullable(),
				archivedAt: z.string().nullable(),
				externalId: z.string().nullable(),
				longDescription: z.string().nullable(),
				rationale: z.string().nullable(),
			}),
		),
		pagination: z.looseObject({
			cursor: z.string().nullable(),
			totalCount: numeric.optional().nullable(),
		}),
	}),
	'controls.compareControlRequirements': z.looseObject({
		data: z.array(
			z.looseObject({
				controlId: numeric,
				alignedRequirements: z.array(
					z.looseObject({
						id: numeric,
						name: z.string(),
						description: z.string(),
						frameworkTag: z.string(),
						isOutOfScope: z.boolean(),
					}),
				),
				userMappedRequirements: z.array(
					z.looseObject({
						id: numeric,
						name: z.string(),
						description: z.string(),
						frameworkTag: z.string(),
						isOutOfScope: z.boolean(),
					}),
				),
				templateMappedRequirements: z.array(
					z.looseObject({
						id: numeric,
						name: z.string(),
						description: z.string(),
						frameworkTag: z.string(),
						isOutOfScope: z.boolean(),
					}),
				),
			}),
		),
	}),
	'customFieldDefinitions.list': z.union([
		z.looseObject({
			data: z.array(
				z.looseObject({
					customFieldId: numeric,
					name: z.string(),
					description: z.string().nullable(),
					type: z.string(),
					isRequired: z.boolean(),
					isHidden: z.boolean(),
					readOnly: z.boolean(),
					entityTypes: z.array(z.string()),
				}),
			),
			pagination: z.looseObject({ cursor: z.string().nullable() }),
		}),
		z.strictObject({}),
	]),
	'customFieldDefinitions.get': z.looseObject({
		customFieldId: numeric,
		name: z.string(),
		description: z.string().nullable(),
		type: z.string(),
		isRequired: z.boolean(),
		isHidden: z.boolean(),
		readOnly: z.boolean(),
		entityTypes: z.array(z.string()),
		currencyCode: z.string().optional().nullable(),
		frameworkScope: z
			.looseObject({
				frameworkTags: z.array(z.string()),
				frameworkIds: z.array(numeric),
			})
			.optional()
			.nullable(),
		options: z
			.array(
				z.looseObject({
					customFieldOptionId: numeric,
					value: z.union([z.string(), numeric]),
				}),
			)
			.optional()
			.nullable(),
	}),
	'deviceDocuments.list': z.union([
		z.looseObject({
			documents: z.array(
				z.looseObject({
					id: numeric,
					type: z.string(),
					name: z.string(),
					fileUrl: z.string().nullable(),
					createdAt: z.string(),
					updatedAt: z.string(),
				}),
			),
		}),
		z.strictObject({}),
	]),
	'devices.list': z.union([
		z.looseObject({
			data: z.array(
				z.looseObject({
					id: numeric,
					assetId: numeric.nullable(),
					osVersion: z.string().nullable(),
					serialNumber: z.string().nullable(),
					model: z.string().nullable(),
					macAddress: z.string().nullable(),
					lastCheckedAt: z.string().nullable(),
					sourceType: z.string(),
					createdAt: z.string(),
					updatedAt: z.string(),
					deletedAt: z.string().nullable(),
					appsCount: numeric.nullable(),
					screenLockTime: numeric.nullable(),
					screenLockExplanation: z.record(z.string(), z.unknown()).nullable(),
					antivirusEnabled: z.boolean().nullable(),
					antivirusExplanation: z
						.union([z.string(), z.record(z.string(), z.unknown())])
						.nullable(),
					autoUpdateEnabled: z.boolean().nullable(),
					autoUpdateExplanation: z
						.union([z.string(), z.record(z.string(), z.unknown())])
						.nullable(),
					encryptionEnabled: z.boolean().nullable(),
					encryptionExplanation: z
						.union([z.string(), z.record(z.string(), z.unknown())])
						.nullable(),
					firewallEnabled: z.boolean().nullable(),
					firewallExplanation: z
						.union([z.string(), z.record(z.string(), z.unknown())])
						.nullable(),
					personnelId: numeric,
					externalId: z.string().nullable(),
				}),
			),
			pagination: z.looseObject({
				cursor: z.string().nullable(),
				totalCount: numeric.optional().nullable(),
			}),
		}),
		z.strictObject({}),
	]),
	'devices.listForPerson': z.union([
		z.looseObject({
			data: z.array(
				z.looseObject({
					id: numeric,
					assetId: numeric.nullable(),
					osVersion: z.string().nullable(),
					serialNumber: z.string().nullable(),
					model: z.string().nullable(),
					macAddress: z.string().nullable(),
					lastCheckedAt: z.string().nullable(),
					sourceType: z.string(),
					createdAt: z.string(),
					updatedAt: z.string(),
					deletedAt: z.string().nullable(),
					appsCount: numeric.nullable(),
					screenLockTime: numeric.nullable(),
					screenLockExplanation: z.record(z.string(), z.unknown()).nullable(),
					antivirusEnabled: z.boolean().nullable(),
					antivirusExplanation: z
						.union([z.string(), z.record(z.string(), z.unknown())])
						.nullable(),
					autoUpdateEnabled: z.boolean().nullable(),
					autoUpdateExplanation: z
						.union([z.string(), z.record(z.string(), z.unknown())])
						.nullable(),
					encryptionEnabled: z.boolean().nullable(),
					encryptionExplanation: z
						.union([z.string(), z.record(z.string(), z.unknown())])
						.nullable(),
					firewallEnabled: z.boolean().nullable(),
					firewallExplanation: z
						.union([z.string(), z.record(z.string(), z.unknown())])
						.nullable(),
					personnelId: numeric,
					externalId: z.string().nullable(),
				}),
			),
			pagination: z.looseObject({
				cursor: z.string().nullable(),
				totalCount: numeric.optional().nullable(),
			}),
		}),
		z.strictObject({}),
	]),
	'devices.get': z.looseObject({
		id: numeric,
		assetId: numeric.nullable(),
		osVersion: z.string().nullable(),
		serialNumber: z.string().nullable(),
		model: z.string().nullable(),
		macAddress: z.string().nullable(),
		lastCheckedAt: z.string().nullable(),
		sourceType: z.string(),
		createdAt: z.string(),
		updatedAt: z.string(),
		deletedAt: z.string().nullable(),
		appsCount: numeric.nullable(),
		isDeviceCompliant: z.boolean().optional().nullable(),
		complianceChecks: z
			.array(
				z.looseObject({
					checkFrequency: z.string(),
					completionDate: z.string().nullable(),
					createdAt: z.string(),
					expiresAt: z.string().nullable(),
					id: numeric,
					lastCheckedAt: z.string().nullable(),
					status: z.string(),
					type: z.string(),
					updatedAt: z.string(),
				}),
			)
			.optional()
			.nullable(),
		identifiers: z
			.array(
				z.looseObject({
					id: numeric,
					type: z.string(),
					identifier: z.string(),
					createdAt: z.string(),
					updatedAt: z.string(),
				}),
			)
			.optional()
			.nullable(),
		documents: z
			.array(
				z.looseObject({
					id: numeric,
					type: z.string(),
					name: z.string(),
					fileUrl: z.string().nullable(),
					createdAt: z.string(),
					updatedAt: z.string(),
				}),
			)
			.optional()
			.nullable(),
		screenLockTime: numeric.nullable(),
		screenLockExplanation: z.record(z.string(), z.unknown()).nullable(),
		antivirusEnabled: z.boolean().nullable(),
		antivirusExplanation: z
			.union([z.string(), z.record(z.string(), z.unknown())])
			.nullable(),
		autoUpdateEnabled: z.boolean().nullable(),
		autoUpdateExplanation: z
			.union([z.string(), z.record(z.string(), z.unknown())])
			.nullable(),
		encryptionEnabled: z.boolean().nullable(),
		encryptionExplanation: z
			.union([z.string(), z.record(z.string(), z.unknown())])
			.nullable(),
		firewallEnabled: z.boolean().nullable(),
		firewallExplanation: z
			.union([z.string(), z.record(z.string(), z.unknown())])
			.nullable(),
		asset: z
			.looseObject({
				id: numeric,
				name: z.string(),
				description: z.string(),
				assetType: z.string(),
				assetProvider: z.string(),
				approvedAt: z.string(),
				company: z.string(),
				assetReferenceType: z.string().nullable(),
				uniqueId: z.string(),
				createdAt: z.string(),
				updatedAt: z.string(),
			})
			.optional()
			.nullable(),
		userId: numeric.optional().nullable(),
		personnelId: numeric,
		externalId: z.string().nullable(),
		apps: z
			.array(z.looseObject({ id: numeric, installedApp: z.string() }))
			.optional()
			.nullable(),
	}),
	'devices.listApps': z.union([
		z.looseObject({
			data: z.array(z.looseObject({ id: numeric, installedApp: z.string() })),
			pagination: z.looseObject({
				cursor: z.string().nullable(),
				totalCount: numeric.optional().nullable(),
			}),
		}),
		z.strictObject({}),
	]),
	'events.list': z.union([
		z.looseObject({
			data: z.array(
				z.looseObject({
					id: z.string(),
					type: z.string(),
					category: z.string(),
					source: z.string(),
					description: z.string(),
					status: z.string().nullable(),
					createdAt: z.string(),
					userId: numeric.nullable(),
					connectionId: numeric.nullable(),
					requestDescription: z.string().nullable(),
				}),
			),
			pagination: z.looseObject({
				cursor: z.string().nullable(),
				totalCount: numeric.optional().nullable(),
			}),
		}),
		z.strictObject({}),
	]),
	'events.get': z.looseObject({
		id: z.string(),
		type: z.string(),
		category: z.string(),
		source: z.string(),
		description: z.string(),
		metadata: z
			.looseObject({
				dto: z.record(z.string(), z.unknown()).optional().nullable(),
				targetEntity: z.record(z.string(), z.unknown()).optional().nullable(),
				targetEntities: z
					.array(z.record(z.string(), z.unknown()).nullable())
					.optional()
					.nullable(),
				fileKey: z.string().optional().nullable(),
				sourceData: z.record(z.string(), z.unknown()).optional().nullable(),
				taskType: numeric.optional().nullable(),
				request: z.record(z.string(), z.unknown()).optional().nullable(),
				response: z.record(z.string(), z.unknown()).optional().nullable(),
			})
			.optional()
			.nullable(),
		status: z.string().nullable(),
		createdAt: z.string(),
		userId: numeric.nullable(),
		user: z
			.looseObject({
				id: numeric,
				email: z.string(),
				firstName: z.string().nullable(),
				lastName: z.string().nullable(),
				createdAt: z.string(),
				updatedAt: z.string(),
			})
			.optional()
			.nullable(),
		connectionId: numeric.nullable(),
		connection: z
			.looseObject({
				id: numeric,
				clientType: z.string(),
				clientId: z.string().nullable(),
				clientAlias: z.string().nullable(),
				state: z.string(),
				createdAt: z.string().nullable(),
				updatedAt: z.string().nullable(),
				connectedAt: z.string().nullable(),
				failedAt: z.string().nullable(),
				deletedAt: z.string().nullable(),
			})
			.optional()
			.nullable(),
		requestDescription: z.string().nullable(),
		testName: z.string().optional().nullable(),
		testId: z.string().optional().nullable(),
		issues: z.array(z.record(z.string(), z.unknown())).optional().nullable(),
	}),
	'evidenceLibrary.list': z.union([
		z.looseObject({
			data: z.array(
				z.looseObject({
					id: numeric,
					name: z.string(),
					description: z.string().nullable(),
					implementationGuidance: z.string().nullable(),
					evidenceTemplateCode: z.string().nullable(),
					createdAt: z.string(),
					updatedAt: z.string(),
				}),
			),
			pagination: z.looseObject({
				cursor: z.string().nullable(),
				totalCount: numeric.optional().nullable(),
			}),
		}),
		z.strictObject({}),
	]),
	'evidenceLibrary.get': z.looseObject({
		id: numeric,
		name: z.string(),
		description: z.string().nullable(),
		implementationGuidance: z.string().nullable(),
		evidenceTemplateCode: z.string().nullable(),
		createdAt: z.string(),
		updatedAt: z.string(),
		user: z
			.looseObject({
				id: numeric,
				email: z.string(),
				firstName: z.string().nullable(),
				lastName: z.string().nullable(),
				createdAt: z.string(),
				updatedAt: z.string(),
			})
			.optional()
			.nullable(),
		versions: z
			.array(
				z.looseObject({
					id: numeric,
					source: z.string(),
					type: z.string(),
					current: z.boolean(),
					createdAt: z.string().nullable(),
				}),
			)
			.optional()
			.nullable(),
		renewalSchema: z
			.looseObject({
				id: numeric,
				renewalDate: z.string().nullable(),
				renewalScheduleType: z.string(),
			})
			.optional()
			.nullable(),
		controls: z
			.array(
				z.looseObject({
					id: numeric,
					code: z.string(),
					name: z.string(),
					description: z.string().nullable(),
					createdAt: z.string(),
					updatedAt: z.string(),
				}),
			)
			.optional()
			.nullable(),
	}),
	'evidence.list': z.union([
		z.looseObject({
			data: z.array(
				z.looseObject({
					id: numeric,
					name: z.string(),
					description: z.string().nullable(),
					implementationGuidance: z.string().nullable(),
					evidenceTemplateCode: z.string().nullable(),
					createdAt: z.string(),
					updatedAt: z.string(),
					renewalDate: z.string().nullable(),
					renewalScheduleType: z.string().nullable(),
					status: z.string(),
				}),
			),
			pagination: z.looseObject({ cursor: z.string().nullable() }),
		}),
		z.strictObject({}),
	]),
	'evidence.get': z.looseObject({
		id: numeric,
		name: z.string(),
		description: z.string().nullable(),
		implementationGuidance: z.string().nullable(),
		evidenceTemplateCode: z.string().nullable(),
		createdAt: z.string(),
		updatedAt: z.string(),
		renewalDate: z.string().nullable(),
		renewalScheduleType: z.string().nullable(),
		status: z.string(),
		safeBaseSyncStatus: z.string().optional().nullable(),
		owners: z
			.looseObject({
				data: z.array(
					z.looseObject({
						id: numeric,
						email: z.string(),
						firstName: z.string().nullable(),
						lastName: z.string().nullable(),
						createdAt: z.string(),
						updatedAt: z.string(),
					}),
				),
				totalCount: numeric,
			})
			.optional()
			.nullable(),
		artifacts: z
			.looseObject({
				data: z.array(
					z.looseObject({
						id: numeric,
						artifactName: z.string().nullable(),
						extension: z.string().nullable(),
						artifactVersion: numeric,
						source: z.string(),
						artifactType: z.string(),
						filedAt: z.string().nullable(),
						archivedAt: z.string().nullable(),
						createdAt: z.string(),
					}),
				),
				totalCount: numeric,
			})
			.optional()
			.nullable(),
		controls: z
			.looseObject({
				data: z.array(
					z.looseObject({
						id: numeric,
						code: z.string(),
						name: z.string(),
						description: z.string().nullable(),
						createdAt: z.string(),
						updatedAt: z.string(),
					}),
				),
				totalCount: numeric,
			})
			.optional()
			.nullable(),
		_links: z
			.looseObject({ self: z.looseObject({ href: z.string() }) })
			.optional()
			.nullable(),
	}),
	'frameworks.list': z.union([
		z.looseObject({
			data: z.array(
				z.looseObject({
					id: numeric,
					name: z.string(),
					description: z.string(),
					slug: z.string(),
					tag: z.string(),
					pill: z.string(),
					numInScopeControls: numeric,
					numInScopeRequirements: numeric,
					numReadyInScopeRequirements: numeric,
					isReady: z.union([z.boolean(), z.enum(['true', 'false'])]),
					isEnabled: z.boolean(),
					color: z.string(),
					bgColor: z.string(),
					activeLogo: z.string().nullable(),
					inactiveLogo: z.string().nullable(),
					createdAt: z.string(),
					updatedAt: z.string(),
				}),
			),
			pagination: z.looseObject({
				cursor: z.string().nullable(),
				totalCount: numeric.optional().nullable(),
			}),
		}),
		z.strictObject({}),
	]),
	'frameworks.listRequirements': z.union([
		z.looseObject({
			data: z.array(
				z.looseObject({
					id: numeric,
					code: z.string(),
					name: z.string(),
					description: z.string().nullable(),
					category: z.string().nullable(),
					additionalInfo: z.string().nullable(),
					createdAt: z.string(),
					updatedAt: z.string(),
				}),
			),
			pagination: z.looseObject({
				cursor: z.string().nullable(),
				totalCount: numeric.optional().nullable(),
			}),
		}),
		z.strictObject({}),
	]),
	'frameworks.listRequirementControls': z.union([
		z.looseObject({
			data: z.array(
				z.looseObject({
					id: numeric,
					code: z.string(),
					isReady: z.union([z.boolean(), z.enum(['true', 'false'])]),
					controlNumber: numeric,
					archivedAt: z.string().nullable(),
				}),
			),
			pagination: z.looseObject({
				cursor: z.string().nullable(),
				totalCount: numeric.optional().nullable(),
			}),
		}),
		z.strictObject({}),
	]),
	'groups.list': z.union([
		z.looseObject({
			data: z.array(
				z.looseObject({
					id: numeric,
					name: z.string(),
					externalId: z.string(),
					source: z.string(),
					createdAt: z.string(),
					updatedAt: z.string(),
				}),
			),
			pagination: z.looseObject({
				cursor: z.string().nullable(),
				totalCount: numeric.optional().nullable(),
			}),
		}),
		z.strictObject({}),
	]),
	'infrastructureUserIdentities.list': z.union([
		z.looseObject({
			data: z.array(
				z.looseObject({
					id: numeric,
					identityId: z.string(),
					username: z.string().nullable(),
					email: z.string().nullable(),
					connectedAt: z.string().nullable(),
					disconnectedAt: z.string().nullable(),
					serviceAccount: z.string().nullable(),
					serviceAccountReason: z.string().nullable(),
					hasMfa: z.boolean().nullable(),
					lastCheckedAt: z.string(),
					userId: numeric.nullable(),
					connectionId: numeric,
					createdAt: z.string(),
					updatedAt: z.string(),
					adminAccess: z.string().nullable(),
					dbAccess: z.string().nullable(),
					resourceArn: z.string().nullable(),
				}),
			),
			pagination: z.looseObject({
				cursor: z.string().nullable(),
				totalCount: numeric.optional().nullable(),
			}),
		}),
		z.strictObject({}),
	]),
	'infrastructureUserIdentities.get': z.looseObject({
		id: numeric,
		identityId: z.string(),
		username: z.string().nullable(),
		email: z.string().nullable(),
		connectedAt: z.string().nullable(),
		disconnectedAt: z.string().nullable(),
		serviceAccount: z.string().nullable(),
		serviceAccountReason: z.string().nullable(),
		hasMfa: z.boolean().nullable(),
		lastCheckedAt: z.string(),
		userId: numeric.nullable(),
		connectionId: numeric,
		createdAt: z.string(),
		updatedAt: z.string(),
		user: z
			.looseObject({
				id: numeric,
				email: z.string(),
				firstName: z.string().nullable(),
				lastName: z.string().nullable(),
				createdAt: z.string(),
				updatedAt: z.string(),
			})
			.optional()
			.nullable(),
		serviceAccountDesignator: z
			.looseObject({
				id: numeric,
				email: z.string(),
				firstName: z.string().nullable(),
				lastName: z.string().nullable(),
				createdAt: z.string(),
				updatedAt: z.string(),
			})
			.optional()
			.nullable(),
		connection: z
			.looseObject({
				id: numeric,
				clientType: z.string(),
				clientId: z.string().nullable(),
				clientAlias: z.string().nullable(),
				state: z.string(),
				createdAt: z.string().nullable(),
				updatedAt: z.string().nullable(),
				connectedAt: z.string().nullable(),
				failedAt: z.string().nullable(),
				deletedAt: z.string().nullable(),
			})
			.optional()
			.nullable(),
		adminAccess: z.string().nullable(),
		dbAccess: z.string().nullable(),
		resourceArn: z.string().nullable(),
	}),
	'infrastructureUserIdentities.listActions': z.union([
		z.looseObject({
			data: z.array(
				z.looseObject({
					action: z.string(),
					label: z.string(),
					description: z.string(),
				}),
			),
		}),
		z.strictObject({}),
	]),
	'inherentRisk.getClassification': z.looseObject({
		status: z.string(),
		recommendedRiskLevelId: numeric.nullable(),
		recommendedRiskLevelName: z.string().nullable(),
		overallRationale: z.string().nullable(),
		generatedAt: z.string().nullable(),
		rules: z.array(
			z.looseObject({
				ruleId: numeric,
				name: z.string(),
				position: numeric,
				applied: z.boolean(),
				reason: z.string().nullable(),
			}),
		),
		availableRiskLevels: z.array(
			z.looseObject({ id: numeric, name: z.string(), position: numeric }),
		),
		recommendationSource: z.string().nullable(),
		publicSources: z.array(
			z.looseObject({ title: z.string(), url: z.string() }),
		),
	}),
	'inherentRisk.getRules': z.looseObject({
		rules: z.array(
			z.looseObject({
				id: numeric,
				name: z.string(),
				text: z.string(),
				position: numeric,
			}),
		),
	}),
	'versionControlUserIdentities.list': z.union([
		z.looseObject({
			data: z.array(
				z.looseObject({
					id: numeric,
					identityId: z.string(),
					username: z.string().nullable(),
					email: z.string().nullable(),
					connectedAt: z.string().nullable(),
					disconnectedAt: z.string().nullable(),
					serviceAccount: z.string().nullable(),
					serviceAccountReason: z.string().nullable(),
					hasMfa: z.boolean().nullable(),
					lastCheckedAt: z.string(),
					userId: numeric.nullable(),
					connectionId: numeric,
					createdAt: z.string(),
					updatedAt: z.string(),
					writeAccess: z.string().nullable(),
					pushProductionCodeAccess: z.string().nullable(),
				}),
			),
			pagination: z.looseObject({
				cursor: z.string().nullable(),
				totalCount: numeric.optional().nullable(),
			}),
		}),
		z.strictObject({}),
	]),
	'versionControlUserIdentities.get': z.looseObject({
		id: numeric,
		identityId: z.string(),
		username: z.string().nullable(),
		email: z.string().nullable(),
		connectedAt: z.string().nullable(),
		disconnectedAt: z.string().nullable(),
		serviceAccount: z.string().nullable(),
		serviceAccountReason: z.string().nullable(),
		hasMfa: z.boolean().nullable(),
		lastCheckedAt: z.string(),
		userId: numeric.nullable(),
		connectionId: numeric,
		createdAt: z.string(),
		updatedAt: z.string(),
		user: z
			.looseObject({
				id: numeric,
				email: z.string(),
				firstName: z.string().nullable(),
				lastName: z.string().nullable(),
				createdAt: z.string(),
				updatedAt: z.string(),
			})
			.optional()
			.nullable(),
		serviceAccountDesignator: z
			.looseObject({
				id: numeric,
				email: z.string(),
				firstName: z.string().nullable(),
				lastName: z.string().nullable(),
				createdAt: z.string(),
				updatedAt: z.string(),
			})
			.optional()
			.nullable(),
		connection: z
			.looseObject({
				id: numeric,
				clientType: z.string(),
				clientId: z.string().nullable(),
				clientAlias: z.string().nullable(),
				state: z.string(),
				createdAt: z.string().nullable(),
				updatedAt: z.string().nullable(),
				connectedAt: z.string().nullable(),
				failedAt: z.string().nullable(),
				deletedAt: z.string().nullable(),
			})
			.optional()
			.nullable(),
		writeAccess: z.string().nullable(),
		pushProductionCodeAccess: z.string().nullable(),
	}),
	'versionControlUserIdentities.listActions': z.union([
		z.looseObject({
			data: z.array(
				z.looseObject({
					action: z.string(),
					label: z.string(),
					description: z.string(),
				}),
			),
		}),
		z.strictObject({}),
	]),
	'observations.list': z.union([
		z.looseObject({
			data: z.array(
				z.looseObject({
					id: numeric,
					securityReviewId: numeric,
					observation: z.string().nullable(),
					source: z.string().nullable(),
					createdAt: z.string(),
					updatedAt: z.string(),
					userId: numeric.nullable(),
					vendorAssessmentId: numeric.nullable(),
				}),
			),
			pagination: z.looseObject({
				cursor: z.string().nullable(),
				totalCount: numeric.optional().nullable(),
			}),
		}),
		z.strictObject({}),
	]),
	'observations.get': z.looseObject({
		id: numeric,
		securityReviewId: numeric,
		observation: z.string().nullable(),
		source: z.string().nullable(),
		createdAt: z.string(),
		updatedAt: z.string(),
		userId: numeric.nullable(),
		vendorAssessmentId: numeric.nullable(),
		user: z
			.looseObject({
				id: numeric,
				email: z.string(),
				firstName: z.string().nullable(),
				lastName: z.string().nullable(),
				createdAt: z.string(),
				updatedAt: z.string(),
			})
			.optional()
			.nullable(),
	}),
	'personnel.list': z.union([
		z.looseObject({
			data: z.array(
				z.looseObject({
					id: numeric,
					userId: numeric,
					employmentStatus: z.string(),
					startedAt: z.string().nullable(),
					statusUpdatedAt: z.string().nullable(),
					createdAt: z.string(),
					updatedAt: z.string(),
				}),
			),
			pagination: z.looseObject({
				cursor: z.string().nullable(),
				totalCount: numeric.optional().nullable(),
			}),
		}),
		z.strictObject({}),
	]),
	'personnel.searchAcrossWorkspaces': z.union([
		z.looseObject({
			data: z.array(
				z.looseObject({
					id: numeric,
					userId: numeric,
					employmentStatus: z.string(),
					syncStatus: z.string(),
					idpConnectionId: numeric.nullable(),
					hrisConnectionId: numeric.nullable(),
					startedAt: z.string().nullable(),
					statusUpdatedAt: z.string().nullable(),
					createdAt: z.string(),
					updatedAt: z.string(),
				}),
			),
			pagination: z.looseObject({
				cursor: z.string().nullable(),
				totalCount: numeric.optional().nullable(),
			}),
			facets: z.record(z.string(), z.unknown()).optional().nullable(),
		}),
		z.strictObject({}),
	]),
	'personnel.search': z.union([
		z.looseObject({
			data: z.array(
				z.looseObject({
					id: numeric,
					userId: numeric,
					employmentStatus: z.string(),
					syncStatus: z.string(),
					idpConnectionId: numeric.nullable(),
					hrisConnectionId: numeric.nullable(),
					startedAt: z.string().nullable(),
					statusUpdatedAt: z.string().nullable(),
					createdAt: z.string(),
					updatedAt: z.string(),
				}),
			),
			pagination: z.looseObject({
				cursor: z.string().nullable(),
				totalCount: numeric.optional().nullable(),
			}),
			facets: z.record(z.string(), z.unknown()).optional().nullable(),
		}),
		z.strictObject({}),
	]),
	'personnel.get': z.looseObject({
		id: numeric,
		userId: numeric,
		user: z
			.looseObject({
				id: numeric,
				email: z.string(),
				firstName: z.string().nullable(),
				lastName: z.string().nullable(),
				createdAt: z.string(),
				updatedAt: z.string(),
			})
			.optional()
			.nullable(),
		employmentStatus: z.string(),
		notHumanReason: z.string().optional().nullable(),
		reasonProvider: z
			.looseObject({
				id: numeric,
				email: z.string(),
				firstName: z.string().nullable(),
				lastName: z.string().nullable(),
				createdAt: z.string(),
				updatedAt: z.string(),
			})
			.optional()
			.nullable(),
		complianceChecks: z
			.array(
				z.looseObject({
					id: numeric,
					type: z.string(),
					status: z.string(),
					checkFrequency: z.string(),
					createdAt: z.string(),
					updatedAt: z.string(),
				}),
			)
			.optional()
			.nullable(),
		startedAt: z.string().nullable(),
		separatedAt: z.string().optional().nullable(),
		statusUpdatedAt: z.string().nullable(),
		createdAt: z.string(),
		updatedAt: z.string(),
		customFields: z
			.array(z.looseObject({ customFieldId: numeric, name: z.string() }))
			.optional()
			.nullable(),
	}),
	'policies.list': z.union([
		z.looseObject({
			data: z.array(
				z.looseObject({
					id: numeric,
					name: z.string(),
					description: z.string().nullable(),
					disclaimer: z.string().nullable(),
					notifyGroups: z.boolean(),
					status: z.string(),
					createdAt: z.string(),
					currentVersionId: numeric.nullable(),
					version: z.string().nullable(),
					subVersion: z.string().nullable(),
					renewalDate: z.string().nullable(),
					publishedAt: z.string().nullable(),
					approvedAt: z.string().nullable(),
				}),
			),
			pagination: z.looseObject({
				cursor: z.string().nullable(),
				totalCount: numeric.optional().nullable(),
			}),
		}),
		z.strictObject({}),
	]),
	'policies.listVersions': z.union([
		z.looseObject({
			data: z.array(
				z.looseObject({
					id: numeric,
					approvedAt: z.string().nullable(),
					changeSummary: z.string().nullable(),
					changesExplanation: z.string().nullable(),
					createdAt: z.string(),
					current: z.boolean(),
					description: z.string().nullable(),
					policyVersionStatus: z.string().nullable(),
					publishedAt: z.string().nullable(),
					renewalDate: z.string(),
					subVersion: numeric,
					type: z.string(),
					updatedAt: z.string(),
					version: numeric,
				}),
			),
			pagination: z.looseObject({
				cursor: z.string().nullable(),
				totalCount: numeric.optional().nullable(),
			}),
		}),
		z.strictObject({}),
	]),
	'policies.get': z.looseObject({
		id: numeric,
		name: z.string(),
		description: z.string().nullable(),
		disclaimer: z.string().nullable(),
		scope: z.string().optional().nullable(),
		notifyGroups: z.boolean(),
		status: z.string(),
		createdAt: z.string(),
		currentVersionId: numeric.nullable(),
		version: z.string().nullable(),
		subVersion: z.string().nullable(),
		renewalDate: z.string().nullable(),
		publishedAt: z.string().nullable(),
		approvedAt: z.string().nullable(),
		owner: z
			.looseObject({
				id: numeric,
				email: z.string(),
				firstName: z.string().nullable(),
				lastName: z.string().nullable(),
				createdAt: z.string(),
				updatedAt: z.string(),
			})
			.optional()
			.nullable(),
		groups: z
			.array(
				z.looseObject({
					id: numeric,
					name: z.string(),
					externalId: z.string(),
					source: z.string(),
					createdAt: z.string(),
					updatedAt: z.string(),
				}),
			)
			.optional()
			.nullable(),
		controls: z
			.array(
				z.looseObject({
					id: numeric,
					code: z.string(),
					name: z.string(),
					description: z.string().nullable(),
					createdAt: z.string(),
					updatedAt: z.string(),
				}),
			)
			.optional()
			.nullable(),
		weekTimeFrameSlas: z
			.array(
				z.looseObject({
					id: numeric,
					timeFrame: z.string(),
					label: z.string(),
					createdAt: z.string(),
					updatedAt: z.string(),
				}),
			)
			.optional()
			.nullable(),
		gracePeriodSlas: z
			.array(
				z.looseObject({
					id: numeric,
					label: z.string(),
					gracePeriod: z.string(),
					createdAt: z.string(),
					updatedAt: z.string(),
				}),
			)
			.optional()
			.nullable(),
		p3MatrixSlas: z
			.array(
				z.looseObject({
					id: numeric,
					label: z.string(),
					timeFrame: z.string(),
					createdAt: z.string(),
					updatedAt: z.string(),
				}),
			)
			.optional()
			.nullable(),
		customFields: z
			.array(z.looseObject({ customFieldId: numeric, name: z.string() }))
			.optional()
			.nullable(),
	}),
	'policies.getApprovalConfiguration': z.looseObject({
		reviewGroups: z.array(
			z.looseObject({
				name: z.string(),
				tier: numeric,
				consensusRule: z.string(),
				timeline: numeric,
				approvers: z.array(
					z.looseObject({
						id: numeric,
						email: z.string(),
						firstName: z.string().nullable(),
						lastName: z.string().nullable(),
						createdAt: z.string(),
						updatedAt: z.string(),
					}),
				),
			}),
		),
	}),
	'policies.listActions': z.union([
		z.looseObject({
			data: z.array(
				z.looseObject({
					action: z.string(),
					label: z.string(),
					description: z.string(),
				}),
			),
		}),
		z.strictObject({}),
	]),
	'policies.getVersion': z.looseObject({
		id: numeric,
		approvedAt: z.string().nullable(),
		changeSummary: z.string().nullable(),
		changesExplanation: z.string().nullable(),
		createdAt: z.string(),
		current: z.boolean(),
		description: z.string().nullable(),
		policyVersionStatus: z.string().nullable(),
		publishedAt: z.string().nullable(),
		renewalDate: z.string(),
		subVersion: numeric,
		type: z.string(),
		updatedAt: z.string(),
		version: numeric,
		gracePeriodSlas: z
			.array(
				z.looseObject({
					id: numeric,
					label: z.string(),
					gracePeriod: z.string(),
					createdAt: z.string(),
					updatedAt: z.string(),
				}),
			)
			.optional()
			.nullable(),
		owner: z
			.looseObject({
				id: numeric,
				email: z.string(),
				firstName: z.string().nullable(),
				lastName: z.string().nullable(),
				createdAt: z.string(),
				updatedAt: z.string(),
			})
			.optional()
			.nullable(),
		p3MatrixSlas: z
			.array(
				z.looseObject({
					id: numeric,
					label: z.string(),
					timeFrame: z.string(),
					createdAt: z.string(),
					updatedAt: z.string(),
				}),
			)
			.optional()
			.nullable(),
		policy: z
			.looseObject({
				id: numeric,
				name: z.string(),
				description: z.string(),
				createdAt: z.string(),
				updatedAt: z.string(),
				policyStatus: z.string(),
				renewalDate: z.string().nullable(),
			})
			.optional()
			.nullable(),
		requiresAcknowledgment: z.boolean().optional().nullable(),
		weekTimeFrameSlas: z
			.array(
				z.looseObject({
					id: numeric,
					timeFrame: z.string(),
					label: z.string(),
					createdAt: z.string(),
					updatedAt: z.string(),
				}),
			)
			.optional()
			.nullable(),
		downloadUrl: z.string().optional().nullable(),
		downloadPdfUrl: z.string().optional().nullable(),
		languages: z
			.array(
				z.looseObject({
					id: numeric,
					language: z.string(),
					default: z.boolean(),
					hasFile: z.boolean(),
					hasPdf: z.boolean(),
					hasHtml: z.boolean(),
					originalFileName: z.string().nullable(),
					createdAt: z.string(),
					updatedAt: z.string(),
				}),
			)
			.optional()
			.nullable(),
	}),
	'policyLanguages.listSettings': z.union([
		z.looseObject({
			data: z.array(
				z.looseObject({ language: z.string(), default: z.boolean() }),
			),
		}),
		z.strictObject({}),
	]),
	'policyLanguages.listVersions': z.union([
		z.looseObject({
			data: z.array(
				z.looseObject({
					id: numeric,
					language: z.string(),
					default: z.boolean(),
					hasFile: z.boolean(),
					hasPdf: z.boolean(),
					hasHtml: z.boolean(),
					originalFileName: z.string().nullable(),
					createdAt: z.string(),
					updatedAt: z.string(),
				}),
			),
			pagination: z.looseObject({
				cursor: z.string().nullable(),
				totalCount: numeric.optional().nullable(),
			}),
		}),
		z.strictObject({}),
	]),
	'policyLanguages.listPolicyVersionLanguages': z.union([
		z.looseObject({
			data: z.array(
				z.looseObject({
					id: numeric,
					language: z.string(),
					default: z.boolean(),
					hasFile: z.boolean(),
					hasPdf: z.boolean(),
					hasHtml: z.boolean(),
					originalFileName: z.string().nullable(),
					createdAt: z.string(),
					updatedAt: z.string(),
				}),
			),
			pagination: z.looseObject({
				cursor: z.string().nullable(),
				totalCount: numeric.optional().nullable(),
			}),
		}),
		z.strictObject({}),
	]),
	'policyLanguages.getVersion': z.looseObject({
		id: numeric,
		language: z.string(),
		default: z.boolean(),
		hasFile: z.boolean(),
		hasPdf: z.boolean(),
		hasHtml: z.boolean(),
		originalFileName: z.string().nullable(),
		createdAt: z.string(),
		updatedAt: z.string(),
		policyVersion: z
			.looseObject({
				id: numeric,
				version: numeric,
				current: z.boolean(),
				type: z.string(),
				createdAt: z.string(),
				updatedAt: z.string(),
				renewalDate: z.string(),
				subVersion: numeric,
				description: z.string().nullable(),
				approvedAt: z.string().nullable(),
				changesExplanation: z.string().nullable(),
				publishedAt: z.string().nullable(),
				requiresAcknowledgment: z.boolean().nullable(),
			})
			.optional()
			.nullable(),
		policy: z
			.looseObject({
				id: numeric,
				name: z.string(),
				description: z.string(),
				createdAt: z.string(),
				updatedAt: z.string(),
				policyStatus: z.string(),
				renewalDate: z.string().nullable(),
			})
			.optional()
			.nullable(),
		downloadUrl: z.string().optional().nullable(),
		downloadPdfUrl: z.string().optional().nullable(),
	}),
	'residualRisk.get': z.looseObject({
		score: numeric.nullable(),
		recommendedRiskLevel: z
			.looseObject({ id: numeric, name: z.string(), position: numeric })
			.nullable(),
		confidence: z.string(),
		exceedsInherentRisk: z.boolean(),
		breakdown: z.looseObject({
			conclusiveCount: numeric,
			inconclusiveCount: numeric,
			notApplicableCount: numeric,
			scoredCount: numeric,
			totalApplicableCount: numeric,
			inconclusiveShare: numeric,
			thresholds: z.array(numeric),
			weightedGapTotal: numeric,
			totalPossiblePoints: numeric,
		}),
		reason: z.string().nullable(),
		confidenceCaveat: z.boolean(),
		reasonGeneratedAt: z.string().nullable(),
		stale: z.boolean(),
	}),
	'riskDocuments.list': z.union([
		z.looseObject({
			data: z.array(
				z.looseObject({
					id: numeric,
					name: z.string(),
					downloadUrl: z.string().nullable(),
					createdAt: z.string(),
				}),
			),
			pagination: z.looseObject({
				cursor: z.string().nullable(),
				totalCount: numeric.optional().nullable(),
			}),
		}),
		z.strictObject({}),
	]),
	'riskLibrary.list': z.union([
		z.looseObject({
			data: z.array(
				z.looseObject({
					id: numeric,
					riskId: z.string(),
					title: z.string(),
					description: z.string(),
				}),
			),
			pagination: z.looseObject({ cursor: z.string().nullable() }),
		}),
		z.strictObject({}),
	]),
	'riskLibrary.get': z.looseObject({
		id: numeric,
		riskId: z.string(),
		title: z.string(),
		description: z.string(),
		controls: z
			.array(
				z.looseObject({
					id: numeric,
					code: z.string(),
					name: z.string(),
					createdAt: z.string(),
					updatedAt: z.string(),
				}),
			)
			.optional()
			.nullable(),
		categories: z
			.array(
				z.looseObject({
					id: numeric,
					name: z.string(),
					createdAt: z.string(),
					updatedAt: z.string(),
				}),
			)
			.optional()
			.nullable(),
	}),
	'riskNotes.list': z.union([
		z.looseObject({
			data: z.array(
				z.looseObject({
					id: numeric,
					comment: z.string(),
					createdAt: z.string(),
					updatedAt: z.string(),
				}),
			),
			pagination: z.looseObject({
				cursor: z.string().nullable(),
				totalCount: numeric.optional().nullable(),
			}),
		}),
		z.strictObject({}),
	]),
	'riskNotes.get': z.looseObject({
		id: numeric,
		comment: z.string(),
		createdAt: z.string(),
		updatedAt: z.string(),
		owner: z
			.looseObject({
				id: numeric,
				email: z.string(),
				firstName: z.string().nullable(),
				lastName: z.string().nullable(),
				createdAt: z.string(),
				updatedAt: z.string(),
			})
			.optional()
			.nullable(),
	}),
	'riskTickets.list': z.union([
		z.looseObject({
			data: z.array(
				z.looseObject({
					id: numeric,
					externalTicketId: z.string(),
					isDone: z.boolean(),
					createdAt: z.string(),
					updatedAt: z.string(),
					connectionId: numeric.nullable(),
					lastSyncedAt: z.string().nullable(),
					completionDate: z.string().nullable(),
				}),
			),
			pagination: z.looseObject({
				cursor: z.string().nullable(),
				totalCount: numeric.optional().nullable(),
			}),
		}),
		z.strictObject({}),
	]),
	'securityReviewNotes.listNotes': z.union([
		z.looseObject({
			data: z.array(
				z.looseObject({
					id: numeric,
					securityReviewId: numeric,
					note: z.string().nullable(),
					source: z.string().nullable(),
					createdAt: z.string(),
					updatedAt: z.string(),
					userId: numeric.nullable(),
					vendorAssessmentId: numeric.nullable(),
				}),
			),
			pagination: z.looseObject({
				cursor: z.string().nullable(),
				totalCount: numeric.optional().nullable(),
			}),
		}),
		z.strictObject({}),
	]),
	'securityReviewNotes.getNote': z.looseObject({
		id: numeric,
		securityReviewId: numeric,
		note: z.string().nullable(),
		source: z.string().nullable(),
		createdAt: z.string(),
		updatedAt: z.string(),
		userId: numeric.nullable(),
		vendorAssessmentId: numeric.nullable(),
		user: z
			.looseObject({
				id: numeric,
				email: z.string(),
				firstName: z.string().nullable(),
				lastName: z.string().nullable(),
				createdAt: z.string(),
				updatedAt: z.string(),
			})
			.optional()
			.nullable(),
	}),
	'riskRegister.list': z.union([
		z.looseObject({
			data: z.array(
				z.looseObject({
					id: numeric,
					name: z.string(),
					description: z.string().nullable(),
					owners: z.array(
						z.looseObject({
							id: numeric,
							email: z.string(),
							firstName: z.string().nullable(),
							lastName: z.string().nullable(),
							createdAt: z.string(),
							updatedAt: z.string(),
						}),
					),
					workspaces: z.array(z.looseObject({ id: numeric, name: z.string() })),
					createdAt: z.string(),
					updatedAt: z.string(),
				}),
			),
			pagination: z.looseObject({
				cursor: z.string().nullable(),
				totalCount: numeric.optional().nullable(),
			}),
		}),
		z.strictObject({}),
	]),
	'riskRegister.get': z.looseObject({
		id: numeric,
		name: z.string(),
		description: z.string().nullable(),
		owners: z.array(
			z.looseObject({
				id: numeric,
				email: z.string(),
				firstName: z.string().nullable(),
				lastName: z.string().nullable(),
				createdAt: z.string(),
				updatedAt: z.string(),
			}),
		),
		workspaces: z.array(z.looseObject({ id: numeric, name: z.string() })),
		createdAt: z.string(),
		updatedAt: z.string(),
	}),
	'riskManagement.listRisks': z.union([
		z.looseObject({
			data: z.array(
				z.looseObject({
					id: numeric,
					riskId: z.string(),
					title: z.string(),
					description: z.string(),
					treatmentPlan: z.string(),
					identifiedAt: z.string().nullable(),
					impact: numeric.nullable(),
					likelihood: numeric.nullable(),
					score: numeric.nullable(),
					residualImpact: numeric.nullable(),
					residualLikelihood: numeric.nullable(),
					residualScore: numeric.nullable(),
					status: z.string(),
					type: z.string(),
					vendorId: numeric.nullable(),
					createdAt: z.string(),
					updatedAt: z.string(),
				}),
			),
			pagination: z.looseObject({
				cursor: z.string().nullable(),
				totalCount: numeric.optional().nullable(),
			}),
		}),
		z.strictObject({}),
	]),
	'riskManagement.searchRisks': z.union([
		z.looseObject({
			data: z.array(
				z.looseObject({
					id: numeric,
					riskRegisterId: numeric,
					riskId: z.string(),
					title: z.string(),
					description: z.string(),
					treatmentPlan: z.string(),
					treatmentDetails: z.string().nullable(),
					anticipatedCompletionDate: z.string().nullable(),
					completionDate: z.string().nullable(),
					identifiedAt: z.string().nullable(),
					impact: numeric.nullable(),
					likelihood: numeric.nullable(),
					score: numeric.nullable(),
					residualImpact: numeric.nullable(),
					residualLikelihood: numeric.nullable(),
					residualScore: numeric.nullable(),
					status: z.string(),
					createdAt: z.string(),
					updatedAt: z.string(),
				}),
			),
			pagination: z.looseObject({
				cursor: z.string().nullable(),
				totalCount: numeric.optional().nullable(),
			}),
			facets: z.record(z.string(), z.unknown()).optional().nullable(),
		}),
		z.strictObject({}),
	]),
	'riskManagement.searchRisksAcrossRegisters': z.union([
		z.looseObject({
			data: z.array(
				z.looseObject({
					id: numeric,
					riskRegisterId: numeric,
					riskId: z.string(),
					title: z.string(),
					description: z.string(),
					treatmentPlan: z.string(),
					treatmentDetails: z.string().nullable(),
					anticipatedCompletionDate: z.string().nullable(),
					completionDate: z.string().nullable(),
					identifiedAt: z.string().nullable(),
					impact: numeric.nullable(),
					likelihood: numeric.nullable(),
					score: numeric.nullable(),
					residualImpact: numeric.nullable(),
					residualLikelihood: numeric.nullable(),
					residualScore: numeric.nullable(),
					status: z.string(),
					createdAt: z.string(),
					updatedAt: z.string(),
				}),
			),
			pagination: z.looseObject({
				cursor: z.string().nullable(),
				totalCount: numeric.optional().nullable(),
			}),
			facets: z.record(z.string(), z.unknown()).optional().nullable(),
		}),
		z.strictObject({}),
	]),
	'riskManagement.getRisk': z.looseObject({
		id: numeric,
		riskId: z.string(),
		title: z.string(),
		description: z.string(),
		treatmentPlan: z.string(),
		treatmentDetails: z.string().optional().nullable(),
		anticipatedCompletionDate: z.string().optional().nullable(),
		completionDate: z.string().optional().nullable(),
		identifiedAt: z.string().nullable(),
		impact: numeric.nullable(),
		likelihood: numeric.nullable(),
		score: numeric.nullable(),
		residualImpact: numeric.nullable(),
		residualLikelihood: numeric.nullable(),
		residualScore: numeric.nullable(),
		status: z.string(),
		type: z.string(),
		vendorId: numeric.nullable(),
		createdAt: z.string(),
		updatedAt: z.string(),
		controls: z
			.array(
				z.looseObject({
					id: numeric,
					code: z.string(),
					name: z.string(),
					description: z.string().nullable(),
					createdAt: z.string(),
					updatedAt: z.string(),
				}),
			)
			.optional()
			.nullable(),
		categories: z
			.array(
				z.looseObject({
					id: numeric,
					name: z.string(),
					createdAt: z.string(),
					updatedAt: z.string(),
				}),
			)
			.optional()
			.nullable(),
		owners: z
			.array(
				z.looseObject({
					id: numeric,
					email: z.string(),
					firstName: z.string().nullable(),
					lastName: z.string().nullable(),
					createdAt: z.string(),
					updatedAt: z.string(),
				}),
			)
			.optional()
			.nullable(),
		reviewers: z
			.array(
				z.looseObject({
					id: numeric,
					email: z.string(),
					firstName: z.string().nullable(),
					lastName: z.string().nullable(),
					createdAt: z.string(),
					updatedAt: z.string(),
				}),
			)
			.optional()
			.nullable(),
		documents: z
			.array(
				z.looseObject({
					id: numeric,
					name: z.string(),
					downloadUrl: z.string(),
					createdAt: z.string(),
					updatedAt: z.string(),
				}),
			)
			.optional()
			.nullable(),
		notes: z
			.array(
				z.looseObject({
					id: numeric,
					comment: z.string(),
					createdAt: z.string(),
					updatedAt: z.string(),
				}),
			)
			.optional()
			.nullable(),
		tickets: z
			.array(
				z.looseObject({
					id: numeric,
					externalTicketId: z.string(),
					isDone: z.boolean(),
					createdAt: z.string(),
					updatedAt: z.string(),
				}),
			)
			.optional()
			.nullable(),
		tasks: z
			.array(
				z.looseObject({
					id: numeric,
					title: z.string(),
					dueDate: z.string(),
					createdAt: z.string(),
					updatedAt: z.string(),
				}),
			)
			.optional()
			.nullable(),
		riskRegister: z
			.looseObject({
				id: numeric,
				name: z.string(),
				description: z.string().nullable(),
			})
			.optional()
			.nullable(),
		customFields: z
			.array(z.looseObject({ customFieldId: numeric, name: z.string() }))
			.optional()
			.nullable(),
	}),
	'riskManagement.getRiskInsights': z.looseObject({
		riskPosture: z.array(
			z.looseObject({ id: numeric, title: z.string(), count: numeric }),
		),
		treatmentOverview: z.record(z.string(), z.unknown()),
		riskHeatmap: z.array(
			z.looseObject({ impact: numeric, likelihood: numeric, total: numeric }),
		),
		categoryBreakdown: z.array(
			z.looseObject({
				category: z.looseObject({
					id: numeric,
					name: z.string(),
					createdAt: z.string(),
					updatedAt: z.string(),
				}),
				severity: z.array(
					z.looseObject({ id: numeric, title: z.string(), count: numeric }),
				),
			}),
		),
		scored: numeric,
		remaining: numeric,
		riskOverTime: z.array(
			z.looseObject({
				period: z.string(),
				severityCounts: z.array(
					z.looseObject({ id: numeric, title: z.string(), count: numeric }),
				),
			}),
		),
	}),
	'riskManagement.getRiskPostureOverTime': z.looseObject({
		data: z.array(
			z.looseObject({
				period: z.string(),
				isPartial: z.boolean(),
				hasData: z.boolean(),
				severityCounts: z.array(
					z.looseObject({ id: numeric, title: z.string(), count: numeric }),
				),
			}),
		),
	}),
	'riskManagement.getRiskStatistics': z.looseObject({
		totalRisks: numeric,
		totalAssessedRisks: numeric,
		totalScoredAssessedRisks: numeric,
	}),
	'riskManagement.getRiskReport': z.looseObject({
		signedUrl: z.string(),
		fileBuffer: z.record(z.string(), z.unknown()).nullable(),
		fileName: z.string().nullable(),
	}),
	'riskManagement.listRiskCategories': z.union([
		z.looseObject({
			data: z.array(
				z.looseObject({
					id: numeric,
					name: z.string(),
					createdAt: z.string(),
					updatedAt: z.string(),
				}),
			),
			pagination: z.looseObject({
				cursor: z.string().nullable(),
				totalCount: numeric.optional().nullable(),
			}),
		}),
		z.strictObject({}),
	]),
	'riskManagement.getRiskSettings': z.looseObject({
		id: numeric,
		impact: numeric,
		likelihood: numeric,
		thresholds: z.array(
			z.looseObject({
				id: numeric,
				name: z.string(),
				description: z.string(),
				color: z.string(),
				minThreshold: numeric,
				maxThreshold: numeric,
			}),
		),
		levelDefinitions: z.array(
			z.looseObject({
				type: z.string(),
				level: numeric,
				description: z.string(),
			}),
		),
	}),
	'roles.list': z.union([
		z.looseObject({
			data: z.array(
				z.looseObject({
					id: numeric,
					role: z.string(),
					createdAt: z.string(),
					updatedAt: z.string(),
				}),
			),
			pagination: z.looseObject({
				cursor: z.string().nullable(),
				totalCount: numeric.optional().nullable(),
			}),
		}),
		z.strictObject({}),
	]),
	'roles.get': z.looseObject({
		id: numeric,
		role: z.string(),
		createdAt: z.string(),
		updatedAt: z.string(),
		permissions: z
			.array(z.looseObject({ action: z.string(), subject: z.string() }))
			.optional()
			.nullable(),
	}),
	'roles.listUsers': z.union([
		z.looseObject({
			data: z.array(
				z.looseObject({
					id: numeric,
					email: z.string(),
					createdAt: z.string(),
					updatedAt: z.string(),
					flags: z.array(z.string()),
				}),
			),
			pagination: z.looseObject({
				cursor: z.string().nullable(),
				totalCount: numeric.optional().nullable(),
			}),
		}),
		z.strictObject({}),
	]),
	'tasks.list': z.union([
		z.looseObject({
			data: z.array(
				z.looseObject({
					id: numeric,
					title: z.string(),
					description: z.string().nullable(),
					status: z.string(),
					taskType: z.string(),
					dueDate: z.string(),
					completedAt: z.string().nullable(),
					createdAt: z.string(),
					updatedAt: z.string(),
					assigneeId: numeric.nullable(),
					createdById: numeric.nullable(),
					isRecurring: z.boolean(),
				}),
			),
			pagination: z.looseObject({
				cursor: z.string().nullable(),
				totalCount: numeric.optional().nullable(),
			}),
		}),
		z.strictObject({}),
	]),
	'tasks.get': z.looseObject({
		id: numeric,
		title: z.string(),
		description: z.string().nullable(),
		status: z.string(),
		taskType: z.string(),
		dueDate: z.string(),
		completedAt: z.string().nullable(),
		createdAt: z.string(),
		updatedAt: z.string(),
		assigneeId: numeric.nullable(),
		createdById: numeric.nullable(),
		isRecurring: z.boolean(),
		assignee: z
			.looseObject({
				id: numeric,
				email: z.string(),
				firstName: z.string().nullable(),
				lastName: z.string().nullable(),
				createdAt: z.string(),
				updatedAt: z.string(),
			})
			.optional()
			.nullable(),
		createdBy: z
			.looseObject({
				id: numeric,
				email: z.string(),
				firstName: z.string().nullable(),
				lastName: z.string().nullable(),
				createdAt: z.string(),
				updatedAt: z.string(),
			})
			.optional()
			.nullable(),
		controls: z
			.looseObject({ data: z.array(z.array(z.unknown())), totalCount: numeric })
			.optional()
			.nullable(),
		risks: z
			.looseObject({ data: z.array(z.array(z.unknown())), totalCount: numeric })
			.optional()
			.nullable(),
		policies: z
			.looseObject({ data: z.array(z.array(z.unknown())), totalCount: numeric })
			.optional()
			.nullable(),
		schedule: z
			.looseObject({
				type: z.string(),
				interval: numeric,
				start: z.string(),
				end: z.string().nullable(),
			})
			.optional()
			.nullable(),
	}),
	'upcomingTasks.list': z.union([
		z.looseObject({
			data: z.array(
				z.looseObject({
					sourceId: numeric.nullable(),
					name: z.string(),
					taskType: z.string(),
					dueDate: z.string(),
					status: z.string(),
					completedAt: z.string().nullable(),
					assigneeIds: z.array(numeric),
					configurationId: numeric.nullable(),
				}),
			),
			pagination: z.looseObject({
				cursor: z.string().nullable(),
				totalCount: numeric.optional().nullable(),
			}),
		}),
		z.strictObject({}),
	]),
	'userDocuments.list': z.union([
		z.looseObject({
			data: z.array(
				z.looseObject({
					id: numeric,
					userId: numeric,
					name: z.string(),
					type: z.string(),
					fileUrl: z.string().nullable(),
					renewalDate: z.string(),
					createdAt: z.string(),
					updatedAt: z.string(),
				}),
			),
			pagination: z.looseObject({
				cursor: z.string().nullable(),
				totalCount: numeric.optional().nullable(),
			}),
		}),
		z.strictObject({}),
	]),
	'usersPolicies.getPolicyVersionsForUser': z.looseObject({
		data: z.array(
			z.looseObject({
				id: numeric,
				acceptedAt: z.string().nullable(),
				createdAt: z.string().nullable(),
				updatedAt: z.string().nullable(),
				sourceType: z.string(),
				details: z.string().nullable(),
				policyId: numeric,
				policyVersionId: numeric,
			}),
		),
		pagination: z.looseObject({
			cursor: z.string().nullable(),
			totalCount: numeric.optional().nullable(),
		}),
	}),
	'users.list': z.union([
		z.looseObject({
			data: z.array(
				z.looseObject({
					id: numeric,
					email: z.string(),
					createdAt: z.string(),
					updatedAt: z.string(),
					flags: z.array(z.string()),
				}),
			),
			pagination: z.looseObject({
				cursor: z.string().nullable(),
				totalCount: numeric.optional().nullable(),
			}),
		}),
		z.strictObject({}),
	]),
	'users.get': z.looseObject({
		id: numeric,
		email: z.string(),
		firstName: z.string().optional().nullable(),
		lastName: z.string().optional().nullable(),
		createdAt: z.string(),
		updatedAt: z.string(),
		jobTitle: z.string().optional().nullable(),
		avatarUrl: z.string().optional().nullable(),
		drataTermsAgreedAt: z.string().optional().nullable(),
		roles: z.array(z.string()).optional().nullable(),
		backgroundChecks: z
			.array(
				z.looseObject({
					id: numeric,
					userId: numeric.nullable(),
					status: z.string(),
					caseId: z.string().nullable(),
					caseInvitationId: z.string(),
					url: z.string(),
					manualCheckDate: z.string().nullable(),
					manuallyCheckUrl: z.string().nullable(),
					type: z.string(),
					source: z.string().nullable(),
					reportData: z.string(),
					outOfScopeReason: z.string().nullable(),
					outOfScopeAt: z.string().nullable(),
					invitationEmail: z.string().nullable(),
					linkedAt: z.string().nullable(),
					createdAt: z.string(),
					updatedAt: z.string(),
				}),
			)
			.optional()
			.nullable(),
		documents: z
			.array(
				z.looseObject({
					id: numeric,
					userId: numeric,
					name: z.string(),
					type: z.string(),
					fileUrl: z.string().nullable(),
					renewalDate: z.string(),
					createdAt: z.string(),
					updatedAt: z.string(),
				}),
			)
			.optional()
			.nullable(),
		identities: z
			.array(
				z.looseObject({
					id: numeric,
					identityId: z.string(),
					username: z.string().nullable(),
					connectedAt: z.string().nullable(),
					disconnectedAt: z.string().nullable(),
					hasMfa: z.boolean().nullable(),
					userId: numeric.nullable(),
					connectionId: numeric.nullable(),
					connection: z.looseObject({
						id: numeric,
						clientType: z.string(),
						clientId: z.string().nullable(),
						clientAlias: z.string().nullable(),
						state: z.string(),
						createdAt: z.string().nullable(),
						updatedAt: z.string().nullable(),
						connectedAt: z.string().nullable(),
						failedAt: z.string().nullable(),
						deletedAt: z.string().nullable(),
					}),
					email: z.string().nullable(),
					secondaryEmail: z.string().nullable(),
					firstName: z.string().nullable(),
					lastName: z.string().nullable(),
					startedAt: z.string().nullable(),
					separatedAt: z.string().nullable(),
					jobTitle: z.string().nullable(),
					managerId: z.string().nullable(),
					managerName: z.string().nullable(),
					createdAt: z.string(),
					updatedAt: z.string(),
				}),
			)
			.optional()
			.nullable(),
		flags: z.array(z.string()),
	}),
	'monitoringTestTickets.list': z.union([
		z.looseObject({
			data: z.array(
				z.looseObject({
					id: numeric,
					externalTicketId: z.string(),
					isDone: z.boolean(),
					createdAt: z.string(),
					updatedAt: z.string(),
					connectionId: numeric.nullable(),
					lastSyncedAt: z.string().nullable(),
					completionDate: z.string().nullable(),
				}),
			),
			pagination: z.looseObject({
				cursor: z.string().nullable(),
				totalCount: numeric.optional().nullable(),
			}),
		}),
		z.strictObject({}),
	]),
	'monitoringTestTickets.get': z.looseObject({
		id: numeric,
		externalTicketId: z.string(),
		isDone: z.boolean(),
		createdAt: z.string(),
		updatedAt: z.string(),
		connectionId: numeric.nullable(),
		lastSyncedAt: z.string().nullable(),
		completionDate: z.string().nullable(),
	}),
	'monitors.list': z.union([
		z.looseObject({
			data: z.array(
				z.looseObject({
					id: numeric,
					name: z.string(),
					description: z.string(),
					checkResultStatus: z.string(),
					checkStatus: z.string(),
					testSource: z.string(),
					draft: z.boolean(),
					testId: numeric,
					parentTestId: numeric.nullable(),
					createdAt: z.string(),
					updatedAt: z.string(),
					lastPassedAt: z.string().nullable(),
					failedSince: z.string().nullable(),
				}),
			),
			pagination: z.looseObject({
				cursor: z.string().nullable(),
				totalCount: numeric.optional().nullable(),
			}),
		}),
		z.strictObject({}),
	]),
	'monitors.get': z.looseObject({
		id: numeric,
		name: z.string(),
		description: z.string(),
		checkResultStatus: z.string(),
		checkStatus: z.string(),
		testSource: z.string(),
		draft: z.boolean(),
		testId: numeric,
		parentTestId: numeric.nullable(),
		createdAt: z.string(),
		updatedAt: z.string(),
		lastPassedAt: z.string().nullable(),
		failedSince: z.string().nullable(),
		toleranceEligible: z.boolean().optional().nullable(),
		passRateTolerance: numeric.optional().nullable(),
		passRate: numeric.optional().nullable(),
		passRatePassedCount: numeric.optional().nullable(),
		passRateEvaluatedCount: numeric.optional().nullable(),
		monitorInstances: z
			.array(
				z.looseObject({
					id: numeric,
					checkResultStatus: z.string(),
					collectionDescription: z.string().nullable(),
					createdAt: z.string(),
					updatedAt: z.string(),
					checkTypes: z.array(z.string()),
				}),
			)
			.optional()
			.nullable(),
		disabledByUser: z
			.looseObject({
				id: numeric,
				email: z.string(),
				firstName: z.string().nullable(),
				lastName: z.string().nullable(),
				createdAt: z.string(),
				updatedAt: z.string(),
			})
			.optional()
			.nullable(),
		controls: z
			.array(
				z.looseObject({
					id: numeric,
					code: z.string(),
					name: z.string(),
					description: z.string().nullable(),
					createdAt: z.string(),
					updatedAt: z.string(),
				}),
			)
			.optional()
			.nullable(),
	}),
	'monitors.listExclusions': z.union([
		z.looseObject({
			data: z.array(
				z.looseObject({
					id: numeric,
					targetId: z.string(),
					targetName: z.string(),
					exclusionReason: z.string(),
					createdAt: z.string(),
					updatedAt: z.string(),
				}),
			),
			pagination: z.looseObject({
				cursor: z.string().nullable(),
				totalCount: numeric.optional().nullable(),
			}),
		}),
		z.strictObject({}),
	]),
	'monitors.listCodebaseExclusions': z.union([
		z.looseObject({
			data: z.array(
				z.looseObject({
					id: numeric,
					findingId: z.string(),
					repositoryName: z.string(),
					reason: z.string(),
					exclusionDesignatorId: numeric,
					createdAt: z.string(),
					updatedAt: z.string(),
				}),
			),
			pagination: z.looseObject({
				cursor: z.string().nullable(),
				totalCount: numeric.optional().nullable(),
			}),
		}),
		z.strictObject({}),
	]),
	'monitors.listTestFailures': z.union([
		z.looseObject({
			data: z.array(
				z.looseObject({
					id: z.string(),
					status: z.string(),
					providerName: z.string(),
					resourceName: z.string(),
					accountName: z.string().nullable(),
					connectionId: numeric.nullable(),
				}),
			),
			pagination: z.looseObject({
				cursor: z.string().nullable(),
				totalCount: numeric.optional().nullable(),
			}),
			lastCheck: z.string().nullable(),
		}),
		z.strictObject({}),
	]),
	'monitors.listTestPasses': z.union([
		z.looseObject({
			data: z.array(
				z.looseObject({
					id: z.string(),
					providerName: z.string(),
					resourceName: z.string(),
					accountName: z.string().nullable(),
				}),
			),
			pagination: z.looseObject({
				cursor: z.string().nullable(),
				totalCount: numeric.optional().nullable(),
			}),
			lastCheck: z.string().nullable(),
		}),
		z.strictObject({}),
	]),
	'vendorAssessmentSecurityReviews.getVendorSecurityReviewWorkflow':
		z.looseObject({
			workflow: z
				.looseObject({
					id: numeric,
					workspaceId: numeric,
					vendorSecurityReviewId: numeric,
					status: z.string(),
					auditTrail: z.array(
						z.looseObject({ name: z.string(), status: z.string() }),
					),
					documents: z.looseObject({
						data: z.array(
							z.looseObject({
								id: z.unknown().optional(),
								name: z.unknown().optional(),
								type: z.unknown().optional(),
								status: z.unknown().optional(),
							}),
						),
						totalCount: numeric,
					}),
					runs: z.looseObject({
						data: z.array(
							z.looseObject({
								id: z.unknown().optional(),
								status: z.unknown().optional(),
								startedAt: z.unknown().optional(),
							}),
						),
						totalCount: numeric,
					}),
				})
				.nullable(),
			currentStep: z.string().nullable(),
			availableActions: z.array(z.string()),
		}),
	'vendorCriteriaCreations.list': z.union([
		z.looseObject({
			data: z.array(
				z.looseObject({
					id: numeric,
					workspaceId: numeric,
					status: z.string(),
					createdAt: z.string(),
				}),
			),
			pagination: z.looseObject({
				cursor: z.string().nullable(),
				totalCount: numeric.optional().nullable(),
			}),
		}),
		z.strictObject({}),
	]),
	'vendorDocuments.list': z.union([
		z.looseObject({
			data: z.array(
				z.looseObject({
					id: numeric,
					name: z.string(),
					createdAt: z.string(),
					updatedAt: z.string(),
					type: z.string(),
				}),
			),
			pagination: z.looseObject({
				cursor: z.string().nullable(),
				totalCount: numeric.optional().nullable(),
			}),
		}),
		z.strictObject({}),
	]),
	'vendorQuestionnaireTemplates.list': z.union([
		z.looseObject({
			data: z.array(
				z.looseObject({
					id: numeric,
					title: z.string(),
					status: z.string(),
					isDefault: z.boolean(),
					type: z.string(),
					riskLevels: z.array(z.string()),
					categories: z.array(z.string()),
					createdAt: z.string(),
					updatedAt: z.string(),
				}),
			),
			pagination: z.looseObject({
				cursor: z.string().nullable(),
				totalCount: numeric.optional().nullable(),
			}),
		}),
		z.strictObject({}),
	]),
	'vendorQuestionnaireTemplates.listQuestions': z.union([
		z.looseObject({
			data: z.array(
				z.looseObject({
					id: numeric,
					question: z.string(),
					type: z.string(),
					required: z.boolean(),
					choices: z.array(z.string()).nullable(),
					allowMultipleSelection: z.boolean(),
					allowOtherChoice: z.boolean(),
				}),
			),
			pagination: z.looseObject({
				cursor: z.string().nullable(),
				totalCount: numeric.optional().nullable(),
			}),
		}),
		z.strictObject({}),
	]),
	'vendorQuestionnaires.list': z.union([
		z.looseObject({
			data: z.array(
				z.looseObject({
					id: numeric,
					recipientEmail: z.string(),
					isCompleted: z.union([z.boolean(), z.enum(['true', 'false'])]),
					dateSent: z.string(),
					isManualUpload: z.union([z.boolean(), z.enum(['true', 'false'])]),
				}),
			),
			pagination: z.looseObject({
				cursor: z.string().nullable(),
				totalCount: numeric.optional().nullable(),
			}),
		}),
		z.strictObject({}),
	]),
	'vendorQuestionnaires.listQuestions': z.union([
		z.looseObject({
			data: z.array(
				z.looseObject({
					id: numeric,
					question: z.string(),
					type: z.string(),
					required: z.boolean(),
					allowMultipleSelection: z.boolean(),
					allowOtherChoice: z.boolean(),
					followUp: z.boolean(),
					answer: z.string().nullable(),
					choices: z.array(z.string()).nullable(),
					createdAt: z.string(),
					updatedAt: z.string(),
				}),
			),
			pagination: z.looseObject({
				cursor: z.string().nullable(),
				totalCount: numeric.optional().nullable(),
			}),
		}),
		z.strictObject({}),
	]),
	'vendorQuestionnaires.get': z.looseObject({
		id: numeric,
		title: z.string().optional().nullable(),
		recipientEmail: z.string(),
		isCompleted: z.union([z.boolean(), z.enum(['true', 'false'])]),
		completedBy: z.string().optional().nullable(),
		responseId: numeric.optional().nullable(),
		dateSent: z.string(),
		isManualUpload: z.union([z.boolean(), z.enum(['true', 'false'])]),
	}),
	'vendorRiskLevels.list': z.union([
		z.looseObject({
			data: z.array(
				z.looseObject({
					id: numeric,
					name: z.string(),
					position: numeric,
					isSystem: z.boolean(),
				}),
			),
			pagination: z.looseObject({
				cursor: z.string().nullable(),
				totalCount: numeric.optional().nullable(),
			}),
		}),
		z.strictObject({}),
	]),
	'vendorSecurityReviews.list': z.union([
		z.looseObject({
			data: z.array(
				z.looseObject({
					id: numeric,
					requestedAt: z.string(),
					reviewDeadlineAt: z.string(),
					decision: z.string().nullable(),
					title: z.string().nullable(),
					note: z.string().nullable(),
					status: z.string(),
					type: z.string(),
					createdAt: z.string(),
					updatedAt: z.string(),
					vendorId: numeric,
					userId: numeric.nullable(),
					requesterUserId: numeric.nullable(),
				}),
			),
			pagination: z.looseObject({
				cursor: z.string().nullable(),
				totalCount: numeric.optional().nullable(),
			}),
		}),
		z.strictObject({}),
	]),
	'vendorSecurityReviews.listAcrossVendors': z.union([
		z.looseObject({
			data: z.array(
				z.looseObject({
					id: numeric,
					requestedAt: z.string(),
					reviewDeadlineAt: z.string(),
					decision: z.string().nullable(),
					title: z.string().nullable(),
					note: z.string().nullable(),
					status: z.string(),
					type: z.string(),
					createdAt: z.string(),
					updatedAt: z.string(),
					vendorId: numeric,
					userId: numeric.nullable(),
					requesterUserId: numeric.nullable(),
				}),
			),
			pagination: z.looseObject({
				cursor: z.string().nullable(),
				totalCount: numeric.optional().nullable(),
			}),
		}),
		z.strictObject({}),
	]),
	'vendorSecurityReviews.get': z.looseObject({
		id: numeric,
		requestedAt: z.string(),
		reviewDeadlineAt: z.string(),
		decision: z.string().nullable(),
		title: z.string().nullable(),
		note: z.string().nullable(),
		status: z.string(),
		type: z.string(),
		createdAt: z.string(),
		updatedAt: z.string(),
		vendorId: numeric,
		vendor: z
			.looseObject({ id: numeric, name: z.string() })
			.optional()
			.nullable(),
		userId: numeric.nullable(),
		requesterUserId: numeric.nullable(),
		user: z
			.looseObject({
				id: numeric,
				email: z.string(),
				firstName: z.string().nullable(),
				lastName: z.string().nullable(),
				createdAt: z.string(),
				updatedAt: z.string(),
			})
			.optional()
			.nullable(),
		requesterUser: z
			.looseObject({
				id: numeric,
				email: z.string(),
				firstName: z.string().nullable(),
				lastName: z.string().nullable(),
				createdAt: z.string(),
				updatedAt: z.string(),
			})
			.optional()
			.nullable(),
		_links: z
			.looseObject({ self: z.looseObject({ href: z.string() }) })
			.optional()
			.nullable(),
		socReviewForm: z
			.looseObject({
				readyToFinalize: z.boolean(),
				reviewerInformation: z.looseObject({
					isComplete: z.boolean(),
					missingRequiredFields: z.array(z.string()),
					reviewer: z.string().nullable(),
					reportIssueDate: z.string().nullable(),
				}),
				complianceScope: z.looseObject({
					isComplete: z.boolean(),
					missingRequiredFields: z.array(z.string()),
					certification: z.string().nullable(),
					scopeType: z.string().nullable(),
					auditPeriod: z.string().nullable(),
					auditPeriodRange: z.record(z.string(), z.unknown()).nullable(),
					trustServiceCriteria: z.array(z.string()).nullable(),
				}),
				reportOpinion: z.looseObject({
					isComplete: z.boolean(),
					missingRequiredFields: z.array(z.string()),
					reportOpinion: z.string().nullable(),
					encompassBusinessNeeds: z.boolean().nullable(),
					followUpActivity: z.string().nullable(),
				}),
				findings: z.looseObject({
					isComplete: z.boolean(),
					missingRequiredFields: z.array(z.string()),
					findings: z.array(
						z.looseObject({ description: z.unknown().optional() }),
					),
					hasMaterialImpact: z.boolean().nullable(),
				}),
				endUserControls: z.looseObject({
					isComplete: z.boolean(),
					missingRequiredFields: z.array(z.string()),
					userControls: z.array(
						z.looseObject({
							description: z.unknown().optional(),
							inPlace: z.unknown().optional(),
						}),
					),
				}),
				servicesAndLocations: z.looseObject({
					isComplete: z.boolean(),
					missingRequiredFields: z.array(z.string()),
					services: z.array(z.looseObject({ name: z.unknown().optional() })),
					locations: z.array(
						z.looseObject({
							city: z.unknown().optional(),
							stateOrCountry: z.unknown().optional(),
						}),
					),
				}),
				cpaFirm: z.looseObject({
					isComplete: z.boolean(),
					missingRequiredFields: z.array(z.string()),
					cpaFirm: z.string().nullable(),
					cpaProcedurePerformed: z.string().nullable(),
				}),
				subserviceOrganizations: z.looseObject({
					isComplete: z.boolean(),
					missingRequiredFields: z.array(z.string()),
					subserviceOrganization: z.string().nullable(),
					subserviceOrganizationUsingInclusiveMethod: z.boolean().nullable(),
					subserviceOrganizationProcedurePerformed: z.string().nullable(),
				}),
			})
			.optional()
			.nullable(),
	}),
	'vendorSecurityReviews.getSummaryStatus': z.looseObject({
		status: z.string(),
		document: z
			.looseObject({
				id: numeric,
				name: z.string(),
				createdAt: z.string(),
				updatedAt: z.string(),
				type: z.string(),
			})
			.optional()
			.nullable(),
	}),
	'vendorSecurityReviews.listSecurityQuestionnaires': z.union([
		z.looseObject({
			data: z.array(
				z.looseObject({
					id: numeric,
					completedBy: z.string().nullable(),
					recipientEmail: z.string(),
					isCompleted: z.union([z.boolean(), z.enum(['true', 'false'])]),
					dateSent: z.string(),
					isManualUpload: z.union([z.boolean(), z.enum(['true', 'false'])]),
					responseId: numeric.nullable(),
					status: z.string(),
					completedAt: z.string().nullable(),
					totalQuestions: numeric.nullable(),
					totalQuestionsAnswered: numeric.nullable(),
					reminderDate: z.string().nullable(),
				}),
			),
			pagination: z.looseObject({
				cursor: z.string().nullable(),
				totalCount: numeric.optional().nullable(),
			}),
		}),
		z.strictObject({}),
	]),
	'vendorSecurityReviews.listSecurityReviewActions': z.union([
		z.looseObject({ data: z.array(z.looseObject({ action: z.string() })) }),
		z.strictObject({}),
	]),
	'vendorTypes.list': z.union([
		z.looseObject({
			data: z.array(z.looseObject({ id: numeric, name: z.string() })),
			pagination: z.looseObject({
				cursor: z.string().nullable(),
				totalCount: numeric.optional().nullable(),
			}),
		}),
		z.strictObject({}),
	]),
	'vendorCriteria.list': z.union([
		z.looseObject({
			data: z.array(
				z.looseObject({
					id: numeric,
					name: z.string(),
					description: z.array(z.string()),
					source: z.string().nullable(),
					type: z.string(),
					severity: z.string().nullable(),
					isDraft: z.boolean(),
					createdAt: z.string(),
					updatedAt: z.string(),
					questionnaireFileId: numeric.nullable(),
				}),
			),
			pagination: z.looseObject({
				cursor: z.string().nullable(),
				totalCount: numeric.optional().nullable(),
			}),
		}),
		z.strictObject({}),
	]),
	'vendorCriteria.get': z.looseObject({
		id: numeric,
		name: z.string(),
		description: z.array(z.string()),
		source: z.string().nullable(),
		type: z.string(),
		severity: z.string().nullable(),
		isDraft: z.boolean(),
		vendorTypes: z
			.array(z.looseObject({ id: numeric, name: z.string() }))
			.optional()
			.nullable(),
		impactLevels: z
			.array(
				z.looseObject({
					impactLevel: z.string(),
					vendorRiskLevelId: numeric.nullable(),
				}),
			)
			.optional()
			.nullable(),
		createdAt: z.string(),
		updatedAt: z.string(),
		questionnaireFile: z
			.looseObject({ id: numeric, name: z.string() })
			.optional()
			.nullable(),
		questionnaireFileId: numeric.nullable(),
	}),
	'vendors.list': z.union([
		z.looseObject({
			data: z.array(
				z.looseObject({
					id: numeric,
					name: z.string(),
					category: z.string().nullable(),
					risk: z.string().nullable(),
					type: z.string().nullable(),
					critical: z.boolean().nullable(),
					status: z.string().nullable(),
					location: z.string().nullable(),
					url: z.string().nullable(),
					privacyUrl: z.string().nullable(),
					termsUrl: z.string().nullable(),
					trustCenterUrl: z.string().nullable(),
					trustCenterProvider: z.string().nullable(),
					servicesProvided: z.string().nullable(),
					dataStored: z.string().nullable(),
					hasPii: z.boolean(),
					contactAtVendor: z.string().nullable(),
					contactsEmail: z.string().nullable(),
					notes: z.string().nullable(),
					logoUrl: z.string().nullable(),
					createdAt: z.string(),
					updatedAt: z.string(),
					isSubProcessor: z.boolean(),
					isSubProcessorActive: z.boolean(),
					archivedAt: z.string().nullable(),
					archivedAs: z.string().nullable(),
					renewalDate: z.string().nullable(),
					renewalScheduleType: z.string().nullable(),
					renewalDateStatus: z.string().nullable(),
					confirmedAt: z.string().nullable(),
					sharedAccountId: z.string().nullable(),
					isDrataUser: z.boolean().nullable(),
					events: numeric.nullable(),
					integrations: z
						.array(z.looseObject({ id: numeric, name: z.string() }))
						.nullable(),
					cost: z.string().nullable(),
					operationalImpact: z.string().nullable(),
					environmentAccess: z.string().nullable(),
					impactLevel: z.string().nullable(),
					dataAccessedOrProcessedList: z.array(z.string()).nullable(),
					inherentRiskLevelId: numeric.nullable(),
					residualRiskLevelId: numeric.nullable(),
					vendorTypeId: numeric.nullable(),
					catalogProductCandidateId: numeric.nullable(),
				}),
			),
			pagination: z.looseObject({
				cursor: z.string().nullable(),
				totalCount: numeric.optional().nullable(),
			}),
		}),
		z.strictObject({}),
	]),
	'vendors.search': z.union([
		z.looseObject({
			data: z.array(
				z.looseObject({
					id: numeric,
					name: z.string(),
					category: z.string().nullable(),
					risk: z.string().nullable(),
					type: z.string().nullable(),
					critical: z.boolean().nullable(),
					status: z.string().nullable(),
					location: z.string().nullable(),
					url: z.string().nullable(),
					privacyUrl: z.string().nullable(),
					termsUrl: z.string().nullable(),
					trustCenterUrl: z.string().nullable(),
					trustCenterProvider: z.string().nullable(),
					servicesProvided: z.string().nullable(),
					dataStored: z.string().nullable(),
					hasPii: z.boolean(),
					contactAtVendor: z.string().nullable(),
					contactsEmail: z.string().nullable(),
					notes: z.string().nullable(),
					logoUrl: z.string().nullable(),
					createdAt: z.string(),
					updatedAt: z.string(),
					isSubProcessor: z.boolean(),
					archivedAt: z.string().nullable(),
					renewalDate: z.string().nullable(),
					renewalScheduleType: z.string().nullable(),
					renewalDateStatus: z.string().nullable(),
					confirmedAt: z.string().nullable(),
					sharedAccountId: z.string().nullable(),
					isDrataUser: z.boolean().nullable(),
					cost: z.string().nullable(),
					operationalImpact: z.string().nullable(),
					environmentAccess: z.string().nullable(),
					impactLevel: z.string().nullable(),
				}),
			),
			pagination: z.looseObject({
				cursor: z.string().nullable(),
				totalCount: numeric.optional().nullable(),
			}),
			facets: z.record(z.string(), z.unknown()).optional().nullable(),
		}),
		z.strictObject({}),
	]),
	'vendors.getStats': z.looseObject({
		reminder: z
			.array(z.looseObject({ count: numeric, key: z.string() }))
			.optional()
			.nullable(),
		hasPii: z
			.array(z.looseObject({ count: numeric, key: z.boolean() }))
			.optional()
			.nullable(),
		businessUnits: z
			.array(z.looseObject({ count: numeric, key: z.string() }))
			.optional()
			.nullable(),
		status: z
			.array(z.looseObject({ count: numeric, key: z.string() }))
			.optional()
			.nullable(),
		isCritical: z
			.array(z.looseObject({ count: numeric, key: z.string() }))
			.optional()
			.nullable(),
		isSubProcessor: z
			.array(z.looseObject({ count: numeric, key: z.boolean() }))
			.optional()
			.nullable(),
		type: z
			.array(z.looseObject({ count: numeric, key: z.string() }))
			.optional()
			.nullable(),
		risk: z
			.array(z.looseObject({ count: numeric, key: z.string() }))
			.optional()
			.nullable(),
		impactLevel: z
			.array(z.looseObject({ count: numeric, key: z.string() }))
			.optional()
			.nullable(),
	}),
	'vendors.get': z.looseObject({
		id: numeric,
		name: z.string(),
		category: z.string().nullable(),
		risk: z.string().nullable(),
		type: z.string().nullable(),
		critical: z.boolean().nullable(),
		status: z.string().nullable(),
		location: z.string().nullable(),
		url: z.string().nullable(),
		privacyUrl: z.string().nullable(),
		termsUrl: z.string().nullable(),
		trustCenterUrl: z.string().nullable(),
		trustCenterProvider: z.string().nullable(),
		servicesProvided: z.string().nullable(),
		dataStored: z.string().nullable(),
		hasPii: z.boolean(),
		contactAtVendor: z.string().nullable(),
		contactsEmail: z.string().nullable(),
		notes: z.string().nullable(),
		logoUrl: z.string().nullable(),
		createdAt: z.string(),
		updatedAt: z.string(),
		isSubProcessor: z.boolean(),
		isSubProcessorActive: z.boolean(),
		archivedAt: z.string().nullable(),
		archivedAs: z.string().nullable(),
		renewalDate: z.string().nullable(),
		renewalScheduleType: z.string().nullable(),
		renewalDateStatus: z.string().nullable(),
		confirmedAt: z.string().nullable(),
		sharedAccountId: z.string().nullable(),
		isDrataUser: z.boolean().nullable(),
		events: numeric.nullable(),
		integrations: z
			.array(z.looseObject({ id: numeric, name: z.string() }))
			.nullable(),
		cost: z.string().nullable(),
		operationalImpact: z.string().nullable(),
		environmentAccess: z.string().nullable(),
		impactLevel: z.string().nullable(),
		dataAccessedOrProcessedList: z.array(z.string()).nullable(),
		inherentRiskLevelId: numeric.nullable(),
		residualRiskLevelId: numeric.nullable(),
		inherentRiskLevel: z
			.looseObject({
				id: numeric,
				name: z.string(),
				position: numeric,
				isSystem: z.boolean(),
			})
			.optional()
			.nullable(),
		residualRiskLevel: z
			.looseObject({
				id: numeric,
				name: z.string(),
				position: numeric,
				isSystem: z.boolean(),
			})
			.optional()
			.nullable(),
		vendorTypeId: numeric.nullable(),
		customVendorType: z
			.looseObject({ id: numeric, name: z.string() })
			.optional()
			.nullable(),
		user: z
			.looseObject({
				id: numeric,
				email: z.string(),
				firstName: z.string().nullable(),
				lastName: z.string().nullable(),
				createdAt: z.string(),
				updatedAt: z.string(),
			})
			.optional()
			.nullable(),
		documents: z
			.array(
				z.looseObject({
					id: numeric,
					name: z.string(),
					createdAt: z.string(),
					updatedAt: z.string(),
					type: z.string(),
				}),
			)
			.optional()
			.nullable(),
		lastQuestionnaire: z
			.looseObject({
				vendorId: numeric,
				sendAt: z.string(),
				sentEmail: z.string(),
				file: z.string(),
				respondedAt: z.string(),
				responseId: numeric,
				isManualUpload: z.union([z.boolean(), z.enum(['true', 'false'])]),
				completedBy: z.string(),
			})
			.optional()
			.nullable(),
		latestSecurityReviews: z
			.array(
				z.looseObject({
					id: numeric,
					requestedAt: z.string(),
					reviewDeadlineAt: z.string(),
					decision: z.string().nullable(),
					title: z.string().nullable(),
					note: z.string().nullable(),
					status: z.string(),
					type: z.string(),
					createdAt: z.string(),
					updatedAt: z.string(),
					vendorId: numeric,
				}),
			)
			.optional()
			.nullable(),
		vendorRelationshipContact: z
			.looseObject({
				id: numeric,
				email: z.string(),
				firstName: z.string().nullable(),
				lastName: z.string().nullable(),
				createdAt: z.string(),
				updatedAt: z.string(),
			})
			.optional()
			.nullable(),
		reviews: z
			.array(
				z.looseObject({
					id: numeric,
					updatedAt: z.string(),
					reviewer: z.string().nullable(),
					reviewDate: z.string().nullable(),
					reportIssueDate: z.string().nullable(),
					socReport: z.string().nullable(),
					socReportType1: z.boolean(),
					socReportType2: z.boolean(),
					socType1StartDate: z.string().nullable(),
					socType1EndDate: z.string().nullable(),
					socType2StartDate: z.string().nullable(),
					socType2EndDate: z.string().nullable(),
					reportOpinion: z.string().nullable(),
					encompassBusinessNeeds: z.boolean(),
					followUpActivity: z.string().nullable(),
					hasMaterialImpact: z.boolean(),
					cpaFirm: z.string().nullable(),
					cpaProcedurePerformed: z.string().nullable(),
					subserviceOrganization: z.string().nullable(),
					subserviceOrganizationUsingInclusiveMethod: z.boolean().nullable(),
					subserviceOrganizationProcedurePerformed: z.string().nullable(),
					trustServiceCategories: z.array(
						z.looseObject({
							id: numeric,
							category: z.union([z.string(), z.number()]).nullable(),
						}),
					),
					userControls: z.array(
						z.looseObject({
							id: numeric,
							name: z.string(),
							inPlace: z.boolean(),
						}),
					),
					services: z.array(z.looseObject({ id: numeric, name: z.string() })),
					locations: z.array(
						z.looseObject({
							id: numeric,
							city: z.string(),
							stateCountry: z.string(),
						}),
					),
					findings: z.array(
						z.looseObject({ id: numeric, description: z.string() }),
					),
				}),
			)
			.optional()
			.nullable(),
		customFields: z
			.array(z.looseObject({ customFieldId: numeric, name: z.string() }))
			.optional()
			.nullable(),
		_links: z
			.looseObject({ self: z.looseObject({ href: z.string() }) })
			.optional()
			.nullable(),
		catalogProductCandidateId: numeric.nullable(),
	}),
	'discoveredVendors.list': z.union([
		z.looseObject({
			data: z.array(
				z.looseObject({
					id: numeric,
					name: z.string(),
					url: z.string().nullable(),
					logo: z.string().nullable(),
					source: z.string(),
					isDrataUser: z.boolean(),
					vendorId: numeric.nullable(),
					addedAt: z.string().nullable(),
					archivedAt: z.string().nullable(),
					createdAt: z.string(),
				}),
			),
			pagination: z.looseObject({
				cursor: z.string().nullable(),
				totalCount: numeric.optional().nullable(),
			}),
		}),
		z.strictObject({}),
	]),
	'vendorCatalog.search': z.union([
		z.looseObject({
			data: z.array(
				z.looseObject({
					id: z.string(),
					name: z.string().nullable(),
					productName: z.string().nullable(),
					domain: z.string().nullable(),
					websiteUrl: z.string().nullable(),
					trustCenterUrl: z.string().nullable(),
					openTrustUrl: z.string().nullable(),
					logo: z.string().nullable(),
					favicon: z.string().nullable(),
					alreadyExists: z.boolean(),
				}),
			),
			pagination: z.looseObject({ cursor: z.string().nullable() }),
		}),
		z.strictObject({}),
	]),
	'trustOverview.get': z.looseObject({ overview: z.string() }),
	'scopedPersonnelGroups.list': z.union([
		z.looseObject({
			data: z.array(
				z.looseObject({
					id: numeric,
					name: z.string(),
					connectionProvider: z.string().nullable(),
				}),
			),
			pagination: z.looseObject({ cursor: z.string().nullable() }),
		}),
		z.strictObject({}),
	]),
	'scopedPersonnelGroups.getScopedPersonnelCounts': z.looseObject({
		scopedPersonnelCount: numeric,
		totalPersonnelCount: numeric,
	}),
	'workspaces.list': z.union([
		z.looseObject({
			data: z.array(
				z.looseObject({
					id: numeric,
					primary: z.boolean(),
					name: z.string(),
					description: z.string().nullable(),
					createdAt: z.string(),
					updatedAt: z.string(),
					howItWorks: z.string().nullable(),
					url: z.string().nullable(),
					logo: z.string().nullable(),
				}),
			),
			pagination: z.looseObject({
				cursor: z.string().nullable(),
				totalCount: numeric.optional().nullable(),
			}),
		}),
		z.strictObject({}),
	]),
	'customConnections.list': z.union([
		z.looseObject({
			data: z.array(
				z.looseObject({
					id: numeric,
					clientAlias: z.string().nullable(),
					description: z.string().nullable(),
					createdAt: z.string(),
					updatedAt: z.string(),
				}),
			),
			pagination: z.looseObject({
				cursor: z.string().nullable(),
				totalCount: numeric.optional().nullable(),
			}),
		}),
		z.strictObject({}),
	]),
	'customConnections.create': z.looseObject({
		id: numeric,
		clientAlias: z.string().nullable(),
		description: z.string().nullable(),
		providerTypes: z.array(z.string()).optional().nullable(),
		createdAt: z.string(),
		updatedAt: z.string(),
		createdById: numeric.optional().nullable(),
		customResources: z
			.array(
				z.looseObject({
					id: numeric,
					name: z.string(),
					schema: z.record(z.string(), z.unknown()),
					createdAt: z.string(),
					updatedAt: z.string(),
				}),
			)
			.optional()
			.nullable(),
		createdByUser: z
			.looseObject({
				id: numeric,
				email: z.string(),
				firstName: z.string().nullable(),
				lastName: z.string().nullable(),
				createdAt: z.string(),
				updatedAt: z.string(),
			})
			.optional()
			.nullable(),
		workspaces: z
			.array(
				z.looseObject({
					id: numeric,
					primary: z.boolean(),
					name: z.string(),
					description: z.string().nullable(),
					createdAt: z.string(),
					updatedAt: z.string(),
				}),
			)
			.optional()
			.nullable(),
	}),
	'customConnections.get': z.looseObject({
		id: numeric,
		clientAlias: z.string().nullable(),
		description: z.string().nullable(),
		providerTypes: z.array(z.string()).optional().nullable(),
		createdAt: z.string(),
		updatedAt: z.string(),
		createdById: numeric.optional().nullable(),
		customResources: z
			.array(
				z.looseObject({
					id: numeric,
					name: z.string(),
					schema: z.record(z.string(), z.unknown()),
					createdAt: z.string(),
					updatedAt: z.string(),
				}),
			)
			.optional()
			.nullable(),
		createdByUser: z
			.looseObject({
				id: numeric,
				email: z.string(),
				firstName: z.string().nullable(),
				lastName: z.string().nullable(),
				createdAt: z.string(),
				updatedAt: z.string(),
			})
			.optional()
			.nullable(),
		workspaces: z
			.array(
				z.looseObject({
					id: numeric,
					primary: z.boolean(),
					name: z.string(),
					description: z.string().nullable(),
					createdAt: z.string(),
					updatedAt: z.string(),
				}),
			)
			.optional()
			.nullable(),
	}),
	'customConnections.update': z.looseObject({
		id: numeric,
		clientAlias: z.string().nullable(),
		description: z.string().nullable(),
		providerTypes: z.array(z.string()).optional().nullable(),
		createdAt: z.string(),
		updatedAt: z.string(),
		createdById: numeric.optional().nullable(),
		customResources: z
			.array(
				z.looseObject({
					id: numeric,
					name: z.string(),
					schema: z.record(z.string(), z.unknown()),
					createdAt: z.string(),
					updatedAt: z.string(),
				}),
			)
			.optional()
			.nullable(),
		createdByUser: z
			.looseObject({
				id: numeric,
				email: z.string(),
				firstName: z.string().nullable(),
				lastName: z.string().nullable(),
				createdAt: z.string(),
				updatedAt: z.string(),
			})
			.optional()
			.nullable(),
		workspaces: z
			.array(
				z.looseObject({
					id: numeric,
					primary: z.boolean(),
					name: z.string(),
					description: z.string().nullable(),
					createdAt: z.string(),
					updatedAt: z.string(),
				}),
			)
			.optional()
			.nullable(),
	}),
	'customConnections.delete': z.null(),
	'customConnections.getResourceAttributes': z.looseObject({
		provider: z.string(),
		resource: z.string(),
		properties: z.array(
			z.looseObject({
				name: z.string(),
				types: z.array(z.string()),
				arrayTypes: z.array(z.string()).nullable(),
				operators: z.array(
					z.looseObject({
						operator: z.string(),
						valueTypes: z.array(z.string()),
					}),
				),
			}),
		),
		evaluatorSchema: z.record(z.string(), z.unknown()).nullable(),
	}),
	'accessReview.createApplication': z.looseObject({
		id: numeric,
		name: z.string(),
		websiteUrl: z.string().nullable(),
		source: z.string(),
		reviewers: z.array(
			z.looseObject({
				id: numeric,
				email: z.string(),
				firstName: z.string().nullable(),
				lastName: z.string().nullable(),
				createdAt: z.string(),
				updatedAt: z.string(),
			}),
		),
		createdAt: z.string(),
		updatedAt: z.string(),
	}),
	'accessReview.updateApplication': z
		.looseObject({
			id: numeric,
			name: z.string(),
			websiteUrl: z.string().nullable(),
			source: z.string(),
			reviewers: z.array(
				z.looseObject({
					id: numeric,
					email: z.string(),
					firstName: z.string().nullable(),
					lastName: z.string().nullable(),
					createdAt: z.string(),
					updatedAt: z.string(),
				}),
			),
			createdAt: z.string(),
			updatedAt: z.string(),
		})
		.nullable(),
	'accessReview.deleteApplication': z.null(),
	'accessReview.loadApplicationUsers': z.looseObject({ savedCount: numeric }),
	'accessReview.conductReview': z.looseObject({
		id: numeric,
		startingDate: z.string(),
		endingDate: z.string(),
		completedAt: z.string().nullable(),
		applications: z.array(
			z.looseObject({
				id: numeric,
				applicationId: numeric,
				status: z.string(),
			}),
		),
	}),
	'accessReview.updatePeriodApplication': z
		.looseObject({
			id: numeric,
			applicationId: numeric,
			status: z.string(),
			completedAt: z.string().nullable(),
			reviewers: z.array(
				z.looseObject({
					id: numeric,
					email: z.string(),
					firstName: z.string().nullable(),
					lastName: z.string().nullable(),
					createdAt: z.string(),
					updatedAt: z.string(),
				}),
			),
			userCounts: z.looseObject({
				notReviewed: numeric,
				approved: numeric,
				rejected: numeric,
				outOfScope: numeric,
			}),
		})
		.nullable(),
	'accessReview.getPeriodEvidencePackage': z.looseObject({
		signedUrl: z.string(),
		fileBuffer: z.record(z.string(), z.unknown()).nullable(),
		fileName: z.string().nullable(),
	}),
	'accessReview.performPeriodApplicationAction': z.looseObject({
		id: numeric,
		applicationId: numeric,
		status: z.string(),
	}),
	'accessReview.performPeriodAction': z.looseObject({
		id: numeric,
		startingDate: z.string(),
		endingDate: z.string(),
		completedAt: z.string().nullable(),
		applications: z.array(
			z.looseObject({
				id: numeric,
				applicationId: numeric,
				status: z.string(),
			}),
		),
	}),
	'agentReviews.initiate': z.looseObject({
		securityReviewId: numeric,
		workflowId: numeric,
	}),
	'agentReviews.confirmCriteria': z.looseObject({
		securityReviewId: numeric,
		criterionIds: z.array(numeric),
		source: z.string(),
	}),
	'agentReviews.startAssessment': z.looseObject({
		securityReviewId: numeric,
		workflowId: numeric,
		action: z.string(),
	}),
	'agentReviews.stopAssessment': z.looseObject({
		securityReviewId: numeric,
		workflowId: numeric,
		action: z.string(),
	}),
	'agentReviews.generateFollowUpQuestionnaire': z.looseObject({
		securityReviewId: numeric,
		workflowId: numeric,
		action: z.string(),
	}),
	'agentReviews.requestObservationSuggestions': z.looseObject({
		securityReviewId: numeric,
		generationId: z.string(),
		status: z.string(),
	}),
	'agentReviews.sendFollowUpQuestionnaire': z.looseObject({
		securityReviewId: numeric,
		workflowId: numeric,
		action: z.string(),
	}),
	'agentReviews.finalize': z.looseObject({
		securityReviewId: numeric,
		workflowId: numeric,
		action: z.string(),
		decision: z.string(),
	}),
	'agentReviews.uploadDocuments': z.looseObject({
		securityReviewId: numeric,
		workflowId: numeric,
		documents: z.array(
			z.looseObject({
				id: numeric,
				name: z.string(),
				createdAt: z.string(),
				updatedAt: z.string(),
				type: z.string(),
			}),
		),
	}),
	'agentReviews.collectPublicDocuments': z.looseObject({
		securityReviewId: numeric,
		workflowId: numeric,
		action: z.string(),
	}),
	'agentReviews.getAccessRequestRequirements': z.looseObject({
		securityReviewId: numeric,
		workflowId: numeric,
		memberLoginStatusCode: z.string().nullable(),
		fields: z.array(
			z.looseObject({
				name: z.string(),
				label: z.string(),
				type: z.string(),
				required: z.boolean(),
				minLength: numeric.nullable(),
				maxLength: numeric.nullable(),
				options: z.array(
					z.looseObject({ value: z.string(), label: z.string() }),
				),
				links: z.array(z.string()),
			}),
		),
	}),
	'agentReviews.requestTrustCenterAccess': z.looseObject({
		securityReviewId: numeric,
		workflowId: numeric,
		action: z.string(),
	}),
	'agentReviews.provideTrustCenterAccessLink': z.looseObject({
		securityReviewId: numeric,
		workflowId: numeric,
		action: z.string(),
	}),
	'agentReviews.skipTrustCenterAccessRequest': z.looseObject({
		securityReviewId: numeric,
		workflowId: numeric,
		action: z.string(),
	}),
	'auditRequestControls.mapControls': z.looseObject({
		attached: z.array(
			z.looseObject({
				id: numeric,
				code: z.string(),
				name: z.string(),
				controlNumber: numeric.nullable(),
			}),
		),
		skipped: z.array(z.looseObject({ controlId: numeric, reason: z.string() })),
	}),
	'auditRequestControls.unmapControls': z.looseObject({
		detached: z.array(numeric),
		skipped: z.array(numeric),
	}),
	'auditRequestDcfSuggestions.decideDcfSuggestion': z.looseObject({
		id: numeric,
		requestId: numeric,
		dcfCode: z.string(),
		controlName: z.string().nullable(),
		controlDescription: z.string().nullable(),
		controlId: numeric.nullable(),
		confidenceLevel: z.string(),
		rationale: z.string().nullable(),
		status: z.string(),
		acceptanceSource: z.string().nullable(),
		decidedById: numeric.nullable(),
		decidedAt: z.string().nullable(),
		createdAt: z.string(),
		updatedAt: z.string(),
	}),
	'auditRequestDcfSuggestions.acceptDcfSuggestions': z.looseObject({
		data: z.array(
			z.looseObject({
				requestId: numeric,
				acceptedCount: numeric,
				mappedCount: numeric,
				unresolvedCount: numeric,
				error: z.string().nullable(),
			}),
		),
	}),
	'auditRequestDcfSuggestions.generateDcfSuggestions': z.looseObject({
		data: z.array(
			z.looseObject({
				requestId: numeric,
				status: z.string(),
				error: z.string().nullable(),
			}),
		),
	}),
	'auditRequestEvidenceAnalysis.decideEvidenceAnalysis': z.looseObject({
		status: z.string(),
		analyzedAt: z.string().nullable(),
		fulfillment: z.string().nullable(),
		acceptedAsIs: z.boolean(),
		rationale: z.string().nullable(),
		evidence: z
			.array(z.looseObject({ relevance: z.string(), rationale: z.string() }))
			.nullable(),
		override: z
			.looseObject({
				decidedById: numeric,
				decidedAt: z.string(),
				reason: z.string().nullable(),
				judgeFulfillment: z.string(),
			})
			.nullable(),
		lastRun: z.looseObject({ startedAt: z.string() }).nullable(),
	}),
	'auditRequestEvidenceAnalysis.evaluateEvidence': z.looseObject({
		data: z.array(
			z.looseObject({
				requestId: numeric,
				status: z.string(),
				reason: z.string().nullable(),
				error: z.string().nullable(),
			}),
		),
	}),
	'audits.create': z.looseObject({
		id: z.string(),
		frameworkType: z.string(),
		auditType: z.string(),
		isInternalAudit: z.boolean(),
		status: z.string(),
		startDate: z.string(),
		endDate: z.string(),
		completedAt: z.string().nullable(),
		createdAt: z.string(),
		updatedAt: z.string(),
		auditors: z
			.array(
				z.looseObject({ id: z.string(), name: z.string(), email: z.string() }),
			)
			.optional()
			.nullable(),
		internalAuditors: z
			.array(
				z.looseObject({
					id: numeric,
					email: z.string(),
					firstName: z.string().nullable(),
					lastName: z.string().nullable(),
					createdAt: z.string(),
					updatedAt: z.string(),
				}),
			)
			.optional()
			.nullable(),
		controls: z
			.array(
				z.looseObject({
					id: numeric,
					code: z.string(),
					name: z.string(),
					controlNumber: numeric.nullable(),
				}),
			)
			.optional()
			.nullable(),
		dcfSuggestionsSummary: z
			.looseObject({
				requestsNeedingReviewCount: numeric,
				autoAppliedCount: numeric,
				totalCount: numeric,
				requestsGeneratingCount: numeric,
			})
			.optional()
			.nullable(),
	}),
	'assets.create': z.looseObject({
		id: numeric,
		name: z.string(),
		description: z.string(),
		assetType: z.string(),
		assetProvider: z.string(),
		removedAt: z.string().nullable(),
		assetClassTypes: z
			.union([
				z.array(
					z.looseObject({
						id: numeric,
						assetClassType: z.string(),
						createdAt: z.string(),
						updatedAt: z.string(),
					}),
				),
				z.string(),
			])
			.optional()
			.nullable(),
		owner: z
			.looseObject({
				id: numeric,
				email: z.string(),
				createdAt: z.string(),
				updatedAt: z.string(),
			})
			.optional()
			.nullable(),
		notes: z.string().nullable(),
		assetReferenceType: z.string().nullable(),
		associatedId: z.string().nullable(),
		createdAt: z.string(),
		updatedAt: z.string(),
		device: z
			.looseObject({
				id: numeric,
				assetId: numeric.nullable(),
				osVersion: z.string().nullable(),
				serialNumber: z.string().nullable(),
				model: z.string().nullable(),
				macAddress: z.string().nullable(),
				lastCheckedAt: z.string().nullable(),
				sourceType: z.string(),
				createdAt: z.string(),
				updatedAt: z.string(),
				deletedAt: z.string().nullable(),
				appsCount: numeric.nullable(),
				screenLockTime: numeric.nullable(),
				screenLockExplanation: z.record(z.string(), z.unknown()).nullable(),
				antivirusEnabled: z.boolean().nullable(),
				antivirusExplanation: z
					.union([z.string(), z.record(z.string(), z.unknown())])
					.nullable(),
				autoUpdateEnabled: z.boolean().nullable(),
				autoUpdateExplanation: z
					.union([z.string(), z.record(z.string(), z.unknown())])
					.nullable(),
				encryptionEnabled: z.boolean().nullable(),
				encryptionExplanation: z
					.union([z.string(), z.record(z.string(), z.unknown())])
					.nullable(),
				firewallEnabled: z.boolean().nullable(),
				firewallExplanation: z
					.union([z.string(), z.record(z.string(), z.unknown())])
					.nullable(),
				personnelId: numeric,
				externalId: z.string().nullable(),
			})
			.nullable(),
		externalId: z.string().nullable(),
		externalOwnerId: z.string().optional().nullable(),
		customFields: z
			.array(z.looseObject({ customFieldId: numeric, name: z.string() }))
			.optional()
			.nullable(),
	}),
	'assets.update': z
		.looseObject({
			id: numeric,
			name: z.string(),
			description: z.string(),
			assetType: z.string(),
			assetProvider: z.string(),
			removedAt: z.string().nullable(),
			assetClassTypes: z
				.union([
					z.array(
						z.looseObject({
							id: numeric,
							assetClassType: z.string(),
							createdAt: z.string(),
							updatedAt: z.string(),
						}),
					),
					z.string(),
				])
				.optional()
				.nullable(),
			owner: z
				.looseObject({
					id: numeric,
					email: z.string(),
					createdAt: z.string(),
					updatedAt: z.string(),
				})
				.optional()
				.nullable(),
			notes: z.string().nullable(),
			assetReferenceType: z.string().nullable(),
			associatedId: z.string().nullable(),
			createdAt: z.string(),
			updatedAt: z.string(),
			device: z
				.looseObject({
					id: numeric,
					assetId: numeric.nullable(),
					osVersion: z.string().nullable(),
					serialNumber: z.string().nullable(),
					model: z.string().nullable(),
					macAddress: z.string().nullable(),
					lastCheckedAt: z.string().nullable(),
					sourceType: z.string(),
					createdAt: z.string(),
					updatedAt: z.string(),
					deletedAt: z.string().nullable(),
					appsCount: numeric.nullable(),
					screenLockTime: numeric.nullable(),
					screenLockExplanation: z.record(z.string(), z.unknown()).nullable(),
					antivirusEnabled: z.boolean().nullable(),
					antivirusExplanation: z
						.union([z.string(), z.record(z.string(), z.unknown())])
						.nullable(),
					autoUpdateEnabled: z.boolean().nullable(),
					autoUpdateExplanation: z
						.union([z.string(), z.record(z.string(), z.unknown())])
						.nullable(),
					encryptionEnabled: z.boolean().nullable(),
					encryptionExplanation: z
						.union([z.string(), z.record(z.string(), z.unknown())])
						.nullable(),
					firewallEnabled: z.boolean().nullable(),
					firewallExplanation: z
						.union([z.string(), z.record(z.string(), z.unknown())])
						.nullable(),
					personnelId: numeric,
					externalId: z.string().nullable(),
				})
				.nullable(),
			externalId: z.string().nullable(),
			externalOwnerId: z.string().optional().nullable(),
			customFields: z
				.array(z.looseObject({ customFieldId: numeric, name: z.string() }))
				.optional()
				.nullable(),
		})
		.nullable(),
	'assets.delete': z.null(),
	'backgroundChecks.create': z.looseObject({
		id: numeric,
		employmentStatus: z.string(),
		userId: numeric,
		email: z.string(),
		createdAt: z.string(),
		updatedAt: z.string(),
	}),
	'complianceCheckExclusions.bulkExcludePersonnel': z.looseObject({
		results: z.array(
			z.looseObject({
				targetId: z.string(),
				outcome: z.string(),
				exclusionIds: z.array(numeric),
			}),
		),
		successCount: numeric,
		skippedCount: numeric,
	}),
	'complianceCheckExclusions.bulkDeleteExclusions': z.looseObject({
		results: z.array(
			z.looseObject({
				targetId: z.string(),
				outcome: z.string(),
				exclusionIds: z.array(numeric),
			}),
		),
		successCount: numeric,
		skippedCount: numeric,
	}),
	'controlNotes.create': z.looseObject({
		id: z.string(),
		ownerId: numeric,
		comment: z.string(),
		createdAt: z.string(),
		updatedAt: z.string(),
		owner: z
			.looseObject({
				id: numeric,
				email: z.string(),
				firstName: z.string().nullable(),
				lastName: z.string().nullable(),
				createdAt: z.string(),
				updatedAt: z.string(),
			})
			.optional()
			.nullable(),
	}),
	'controlNotes.updateNote': z.looseObject({
		id: z.string(),
		ownerId: numeric,
		comment: z.string(),
		createdAt: z.string(),
		updatedAt: z.string(),
		owner: z
			.looseObject({
				id: numeric,
				email: z.string(),
				firstName: z.string().nullable(),
				lastName: z.string().nullable(),
				createdAt: z.string(),
				updatedAt: z.string(),
			})
			.optional()
			.nullable(),
	}),
	'controlNotes.deleteNote': z.null(),
	'controlTickets.create': z.looseObject({
		id: numeric,
		externalTicketId: z.string(),
		isDone: z.boolean(),
		createdAt: z.string(),
		updatedAt: z.string(),
		connectionId: numeric.nullable(),
		lastSyncedAt: z.string().nullable(),
		completionDate: z.string().nullable(),
	}),
	'controlTickets.link': z.looseObject({
		id: numeric,
		externalTicketId: z.string(),
		isDone: z.boolean(),
		createdAt: z.string(),
		updatedAt: z.string(),
		connectionId: numeric.nullable(),
		lastSyncedAt: z.string().nullable(),
		completionDate: z.string().nullable(),
	}),
	'controlTickets.unlink': z.null(),
	'controlOwners.create': z.looseObject({
		id: numeric,
		email: z.string(),
		firstName: z.string().nullable(),
		lastName: z.string().nullable(),
		createdAt: z.string(),
		updatedAt: z.string(),
	}),
	'controlOwners.replace': z.looseObject({ ownerIds: z.array(numeric) }),
	'controlOwners.delete': z.looseObject({
		data: z.array(
			z.looseObject({
				id: numeric,
				email: z.string(),
				firstName: z.string().nullable(),
				lastName: z.string().nullable(),
				createdAt: z.string(),
				updatedAt: z.string(),
			}),
		),
		pagination: z.looseObject({
			cursor: z.string().nullable(),
			totalCount: numeric.optional().nullable(),
		}),
	}),
	'controls.create': z.looseObject({
		id: numeric,
		name: z.string(),
		code: z.string(),
		slug: z.string().nullable(),
		description: z.string().nullable(),
		question: z.string().nullable(),
		activity: z.string().nullable(),
		archivedAt: z.string().nullable(),
		rationale: z.string().nullable(),
		frameworkTags: z.array(z.string()).optional().nullable(),
		topics: z
			.array(z.union([z.string(), z.number()]))
			.optional()
			.nullable(),
		createdAt: z.string(),
		updatedAt: z.string(),
		controlTemplateId: numeric.nullable(),
		flags: z
			.looseObject({
				hasEvidence: z.boolean().nullable(),
				hasPolicy: z.boolean().nullable(),
				isReady: z.union([z.boolean(), z.enum(['true', 'false'])]).nullable(),
				hasTicket: z.union([z.boolean(), z.enum(['true', 'false'])]).nullable(),
				hasOwner: z.boolean(),
				isMonitored: z.boolean(),
			})
			.optional()
			.nullable(),
		owners: z
			.looseObject({
				data: z.array(
					z.looseObject({
						id: numeric,
						email: z.string(),
						firstName: z.string().nullable(),
						lastName: z.string().nullable(),
						createdAt: z.string(),
						updatedAt: z.string(),
					}),
				),
				totalCount: numeric,
			})
			.optional()
			.nullable(),
		requirements: z
			.array(
				z.looseObject({
					createdAt: z.string(),
					description: z.string(),
					frameworkName: z.string(),
					frameworkPill: z.string(),
					frameworkSlug: z.string(),
					frameworkTag: z.string(),
					id: numeric,
					name: z.string(),
					updatedAt: z.string(),
					additionalInfo: z.string().nullable(),
					additionalInfo2: z.string().nullable(),
					additionalInfo3: z.string().nullable(),
					archivedAt: z.string().nullable(),
					externalId: z.string().nullable(),
					longDescription: z.string().nullable(),
					rationale: z.string().nullable(),
				}),
			)
			.optional()
			.nullable(),
		customFields: z
			.array(z.looseObject({ customFieldId: numeric, name: z.string() }))
			.optional()
			.nullable(),
		testIds: z
			.looseObject({
				passing: z.array(numeric),
				failing: z.array(numeric),
				monitored: z.array(numeric),
			})
			.optional()
			.nullable(),
		evidenceIds: z
			.looseObject({
				validExternalEvidenceIds: z.array(numeric),
				invalidExternalEvidenceIds: z.array(numeric),
				validReportIds: z.array(numeric),
				invalidReportIds: z.array(numeric),
			})
			.optional()
			.nullable(),
		_links: z
			.looseObject({ self: z.looseObject({ href: z.string() }) })
			.optional()
			.nullable(),
	}),
	'controls.modify': z.looseObject({
		id: numeric,
		name: z.string(),
		code: z.string(),
		slug: z.string().nullable(),
		description: z.string().nullable(),
		question: z.string().nullable(),
		activity: z.string().nullable(),
		archivedAt: z.string().nullable(),
		rationale: z.string().nullable(),
		frameworkTags: z.array(z.string()).optional().nullable(),
		topics: z
			.array(z.union([z.string(), z.number()]))
			.optional()
			.nullable(),
		createdAt: z.string(),
		updatedAt: z.string(),
		controlTemplateId: numeric.nullable(),
		flags: z
			.looseObject({
				hasEvidence: z.boolean().nullable(),
				hasPolicy: z.boolean().nullable(),
				isReady: z.union([z.boolean(), z.enum(['true', 'false'])]).nullable(),
				hasTicket: z.union([z.boolean(), z.enum(['true', 'false'])]).nullable(),
				hasOwner: z.boolean(),
				isMonitored: z.boolean(),
			})
			.optional()
			.nullable(),
		owners: z
			.looseObject({
				data: z.array(
					z.looseObject({
						id: numeric,
						email: z.string(),
						firstName: z.string().nullable(),
						lastName: z.string().nullable(),
						createdAt: z.string(),
						updatedAt: z.string(),
					}),
				),
				totalCount: numeric,
			})
			.optional()
			.nullable(),
		requirements: z
			.array(
				z.looseObject({
					createdAt: z.string(),
					description: z.string(),
					frameworkName: z.string(),
					frameworkPill: z.string(),
					frameworkSlug: z.string(),
					frameworkTag: z.string(),
					id: numeric,
					name: z.string(),
					updatedAt: z.string(),
					additionalInfo: z.string().nullable(),
					additionalInfo2: z.string().nullable(),
					additionalInfo3: z.string().nullable(),
					archivedAt: z.string().nullable(),
					externalId: z.string().nullable(),
					longDescription: z.string().nullable(),
					rationale: z.string().nullable(),
				}),
			)
			.optional()
			.nullable(),
		customFields: z
			.array(z.looseObject({ customFieldId: numeric, name: z.string() }))
			.optional()
			.nullable(),
		testIds: z
			.looseObject({
				passing: z.array(numeric),
				failing: z.array(numeric),
				monitored: z.array(numeric),
			})
			.optional()
			.nullable(),
		evidenceIds: z
			.looseObject({
				validExternalEvidenceIds: z.array(numeric),
				invalidExternalEvidenceIds: z.array(numeric),
				validReportIds: z.array(numeric),
				invalidReportIds: z.array(numeric),
			})
			.optional()
			.nullable(),
		_links: z
			.looseObject({ self: z.looseObject({ href: z.string() }) })
			.optional()
			.nullable(),
	}),
	'controls.resetControlRequirementMappings': z.looseObject({
		results: z.array(
			z.looseObject({ controlId: numeric, success: z.boolean() }),
		),
	}),
	'controls.performAction': z
		.looseObject({
			id: numeric,
			name: z.string(),
			code: z.string(),
			slug: z.string().nullable(),
			description: z.string().nullable(),
			question: z.string().nullable(),
			activity: z.string().nullable(),
			archivedAt: z.string().nullable(),
			rationale: z.string().nullable(),
			frameworkTags: z.array(z.string()).optional().nullable(),
			topics: z
				.array(z.union([z.string(), z.number()]))
				.optional()
				.nullable(),
			createdAt: z.string(),
			updatedAt: z.string(),
			controlTemplateId: numeric.nullable(),
			flags: z
				.looseObject({
					hasEvidence: z.boolean().nullable(),
					hasPolicy: z.boolean().nullable(),
					isReady: z.union([z.boolean(), z.enum(['true', 'false'])]).nullable(),
					hasTicket: z
						.union([z.boolean(), z.enum(['true', 'false'])])
						.nullable(),
					hasOwner: z.boolean(),
					isMonitored: z.boolean(),
				})
				.optional()
				.nullable(),
			owners: z
				.looseObject({
					data: z.array(
						z.looseObject({
							id: numeric,
							email: z.string(),
							firstName: z.string().nullable(),
							lastName: z.string().nullable(),
							createdAt: z.string(),
							updatedAt: z.string(),
						}),
					),
					totalCount: numeric,
				})
				.optional()
				.nullable(),
			requirements: z
				.array(
					z.looseObject({
						createdAt: z.string(),
						description: z.string(),
						frameworkName: z.string(),
						frameworkPill: z.string(),
						frameworkSlug: z.string(),
						frameworkTag: z.string(),
						id: numeric,
						name: z.string(),
						updatedAt: z.string(),
						additionalInfo: z.string().nullable(),
						additionalInfo2: z.string().nullable(),
						additionalInfo3: z.string().nullable(),
						archivedAt: z.string().nullable(),
						externalId: z.string().nullable(),
						longDescription: z.string().nullable(),
						rationale: z.string().nullable(),
					}),
				)
				.optional()
				.nullable(),
			customFields: z
				.array(z.looseObject({ customFieldId: numeric, name: z.string() }))
				.optional()
				.nullable(),
			testIds: z
				.looseObject({
					passing: z.array(numeric),
					failing: z.array(numeric),
					monitored: z.array(numeric),
				})
				.optional()
				.nullable(),
			evidenceIds: z
				.looseObject({
					validExternalEvidenceIds: z.array(numeric),
					invalidExternalEvidenceIds: z.array(numeric),
					validReportIds: z.array(numeric),
					invalidReportIds: z.array(numeric),
				})
				.optional()
				.nullable(),
			_links: z
				.looseObject({ self: z.looseObject({ href: z.string() }) })
				.optional()
				.nullable(),
		})
		.nullable()
		.nullable(),
	'customDataRecords.list': z.union([
		z.looseObject({
			data: z.array(
				z.looseObject({
					id: z.string(),
					attributes: z.record(z.string(), z.unknown()),
					sessionId: z.string().nullable(),
					createdAt: z.string(),
					updatedAt: z.string(),
				}),
			),
			pagination: z.looseObject({
				cursor: z.string().nullable(),
				totalCount: numeric.optional().nullable(),
			}),
		}),
		z.strictObject({}),
	]),
	'customDataRecords.createCustomData': z.union([
		z.looseObject({
			id: z.string().optional().nullable(),
			createdAt: z.string().optional().nullable(),
			updatedAt: z.string().optional().nullable(),
			statusCode: numeric.optional().nullable(),
			data: z.record(z.string(), z.unknown()).optional().nullable(),
		}),
		z.array(z.record(z.string(), z.unknown())),
	]),
	'customDataRecords.listSessions': z.union([
		z.looseObject({
			data: z.array(
				z.looseObject({
					id: numeric,
					sessionId: z.string(),
					status: z.string(),
					createdAt: z.string(),
					updatedAt: z.string(),
					activatedAt: z.string().nullable(),
					canceledAt: z.string().nullable(),
				}),
			),
			pagination: z.looseObject({
				cursor: z.string().nullable(),
				totalCount: numeric.optional().nullable(),
			}),
		}),
		z.strictObject({}),
	]),
	'customDataRecords.uploadSessionRecords': z.union([
		z.looseObject({
			id: z.string().optional().nullable(),
			createdAt: z.string().optional().nullable(),
			updatedAt: z.string().optional().nullable(),
			statusCode: numeric.optional().nullable(),
			data: z.record(z.string(), z.unknown()).optional().nullable(),
		}),
		z.array(z.record(z.string(), z.unknown())),
	]),
	'customDataRecords.performSessionAction': z.looseObject({
		sessionId: z.string(),
		status: z.string(),
		action: z.string(),
		connectionId: numeric,
		resourceId: numeric,
	}),
	'customDataRecords.updateCustomData': z.looseObject({
		id: z.string(),
		attributes: z.record(z.string(), z.unknown()),
		sessionId: z.string().nullable(),
		createdAt: z.string(),
		updatedAt: z.string(),
	}),
	'customDataRecords.deleteCustomData': z.null(),
	'customFieldDefinitions.create': z.looseObject({
		customFieldId: numeric,
		name: z.string(),
		description: z.string().nullable(),
		type: z.string(),
		isRequired: z.boolean(),
		isHidden: z.boolean(),
		readOnly: z.boolean(),
		entityTypes: z.array(z.string()),
		currencyCode: z.string().optional().nullable(),
		frameworkScope: z
			.looseObject({
				frameworkTags: z.array(z.string()),
				frameworkIds: z.array(numeric),
			})
			.optional()
			.nullable(),
		options: z
			.array(
				z.looseObject({
					customFieldOptionId: numeric,
					value: z.union([z.string(), numeric]),
				}),
			)
			.optional()
			.nullable(),
	}),
	'customHrisUserIdentities.list': z.union([
		z.looseObject({
			data: z.array(
				z.looseObject({
					id: numeric,
					identityId: z.string(),
					email: z.string().nullable(),
					secondaryEmail: z.string().nullable(),
					firstName: z.string().nullable(),
					lastName: z.string().nullable(),
					jobTitle: z.string().nullable(),
					managerId: z.string().nullable(),
					managerName: z.string().nullable(),
					startedAt: z.string().nullable(),
					separatedAt: z.string().nullable(),
					isContractor: z.boolean().nullable(),
					createdAt: z.string(),
					updatedAt: z.string(),
				}),
			),
			pagination: z.looseObject({
				cursor: z.string().nullable(),
				totalCount: numeric.optional().nullable(),
			}),
		}),
		z.strictObject({}),
	]),
	'customHrisUserIdentities.create': z.array(
		z.looseObject({
			statusCode: numeric,
			data: z
				.looseObject({
					id: numeric,
					identityId: z.string(),
					email: z.string().nullable(),
					secondaryEmail: z.string().nullable(),
					firstName: z.string().nullable(),
					lastName: z.string().nullable(),
					jobTitle: z.string().nullable(),
					managerId: z.string().nullable(),
					managerName: z.string().nullable(),
					startedAt: z.string().nullable(),
					separatedAt: z.string().nullable(),
					isContractor: z.boolean().nullable(),
					createdAt: z.string(),
					updatedAt: z.string(),
				})
				.nullable(),
			error: z.record(z.string(), z.unknown()).optional().nullable(),
		}),
	),
	'customHrisUserIdentities.get': z.looseObject({
		id: numeric,
		identityId: z.string(),
		email: z.string().nullable(),
		secondaryEmail: z.string().nullable(),
		firstName: z.string().nullable(),
		lastName: z.string().nullable(),
		jobTitle: z.string().nullable(),
		managerId: z.string().nullable(),
		managerName: z.string().nullable(),
		startedAt: z.string().nullable(),
		separatedAt: z.string().nullable(),
		isContractor: z.boolean().nullable(),
		createdAt: z.string(),
		updatedAt: z.string(),
	}),
	'customHrisUserIdentities.delete': z.null(),
	'deviceDocuments.uploadDocumentForDevice': z.looseObject({
		id: numeric,
		type: z.string(),
		name: z.string(),
		fileUrl: z.string().nullable(),
		createdAt: z.string(),
		updatedAt: z.string(),
		downloadUrl: z
			.looseObject({
				signedUrl: z.string(),
				fileBuffer: z.record(z.string(), z.unknown()).nullable(),
				fileName: z.string().nullable(),
			})
			.optional()
			.nullable(),
	}),
	'deviceDocuments.get': z.looseObject({
		id: numeric,
		type: z.string(),
		name: z.string(),
		fileUrl: z.string().nullable(),
		createdAt: z.string(),
		updatedAt: z.string(),
		downloadUrl: z
			.looseObject({
				signedUrl: z.string(),
				fileBuffer: z.record(z.string(), z.unknown()).nullable(),
				fileName: z.string().nullable(),
			})
			.optional()
			.nullable(),
	}),
	'deviceDocuments.delete': z.null(),
	'devices.listForConnection': z.union([
		z.looseObject({
			data: z.array(
				z.looseObject({
					id: numeric,
					assetId: numeric.nullable(),
					osVersion: z.string().nullable(),
					serialNumber: z.string().nullable(),
					model: z.string().nullable(),
					macAddress: z.string().nullable(),
					lastCheckedAt: z.string().nullable(),
					sourceType: z.string(),
					createdAt: z.string(),
					updatedAt: z.string(),
					deletedAt: z.string().nullable(),
					appsCount: numeric.nullable(),
					screenLockTime: numeric.nullable(),
					screenLockExplanation: z.record(z.string(), z.unknown()).nullable(),
					antivirusEnabled: z.boolean().nullable(),
					antivirusExplanation: z
						.union([z.string(), z.record(z.string(), z.unknown())])
						.nullable(),
					autoUpdateEnabled: z.boolean().nullable(),
					autoUpdateExplanation: z
						.union([z.string(), z.record(z.string(), z.unknown())])
						.nullable(),
					encryptionEnabled: z.boolean().nullable(),
					encryptionExplanation: z
						.union([z.string(), z.record(z.string(), z.unknown())])
						.nullable(),
					firewallEnabled: z.boolean().nullable(),
					firewallExplanation: z
						.union([z.string(), z.record(z.string(), z.unknown())])
						.nullable(),
					personnelId: numeric,
					externalId: z.string().nullable(),
				}),
			),
			pagination: z.looseObject({
				cursor: z.string().nullable(),
				totalCount: numeric.optional().nullable(),
			}),
		}),
		z.strictObject({}),
	]),
	'devices.createForCustomConnection': z.looseObject({
		id: numeric,
		assetId: numeric.nullable(),
		osVersion: z.string().nullable(),
		serialNumber: z.string().nullable(),
		model: z.string().nullable(),
		macAddress: z.string().nullable(),
		lastCheckedAt: z.string().nullable(),
		sourceType: z.string(),
		createdAt: z.string(),
		updatedAt: z.string(),
		deletedAt: z.string().nullable(),
		appsCount: numeric.nullable(),
		isDeviceCompliant: z.boolean().optional().nullable(),
		complianceChecks: z
			.array(
				z.looseObject({
					checkFrequency: z.string(),
					completionDate: z.string().nullable(),
					createdAt: z.string(),
					expiresAt: z.string().nullable(),
					id: numeric,
					lastCheckedAt: z.string().nullable(),
					status: z.string(),
					type: z.string(),
					updatedAt: z.string(),
				}),
			)
			.optional()
			.nullable(),
		identifiers: z
			.array(
				z.looseObject({
					id: numeric,
					type: z.string(),
					identifier: z.string(),
					createdAt: z.string(),
					updatedAt: z.string(),
				}),
			)
			.optional()
			.nullable(),
		documents: z
			.array(
				z.looseObject({
					id: numeric,
					type: z.string(),
					name: z.string(),
					fileUrl: z.string().nullable(),
					createdAt: z.string(),
					updatedAt: z.string(),
				}),
			)
			.optional()
			.nullable(),
		screenLockTime: numeric.nullable(),
		screenLockExplanation: z.record(z.string(), z.unknown()).nullable(),
		antivirusEnabled: z.boolean().nullable(),
		antivirusExplanation: z
			.union([z.string(), z.record(z.string(), z.unknown())])
			.nullable(),
		autoUpdateEnabled: z.boolean().nullable(),
		autoUpdateExplanation: z
			.union([z.string(), z.record(z.string(), z.unknown())])
			.nullable(),
		encryptionEnabled: z.boolean().nullable(),
		encryptionExplanation: z
			.union([z.string(), z.record(z.string(), z.unknown())])
			.nullable(),
		firewallEnabled: z.boolean().nullable(),
		firewallExplanation: z
			.union([z.string(), z.record(z.string(), z.unknown())])
			.nullable(),
		asset: z
			.looseObject({
				id: numeric,
				name: z.string(),
				description: z.string(),
				assetType: z.string(),
				assetProvider: z.string(),
				approvedAt: z.string(),
				company: z.string(),
				assetReferenceType: z.string().nullable(),
				uniqueId: z.string(),
				createdAt: z.string(),
				updatedAt: z.string(),
			})
			.optional()
			.nullable(),
		userId: numeric.optional().nullable(),
		personnelId: numeric,
		externalId: z.string().nullable(),
	}),
	'devices.deleteFromCustomConnection': z.null(),
	'events.createDownloadJob': z.looseObject({
		jobId: z.string(),
		status: z.string(),
		result: z.string().nullable(),
		createdAt: z.string(),
		completedAt: z.string().nullable(),
		errorMessage: z.string().optional().nullable(),
	}),
	'events.getDownloadJobStatus': z.looseObject({
		jobId: z.string(),
		status: z.string(),
		result: z.string().nullable(),
		createdAt: z.string(),
		completedAt: z.string().nullable(),
		errorMessage: z.string().optional().nullable(),
	}),
	'evidenceLibrary.create': z.looseObject({
		id: numeric,
		name: z.string(),
		description: z.string().nullable(),
		implementationGuidance: z.string().nullable(),
		evidenceTemplateCode: z.string().nullable(),
		createdAt: z.string(),
		updatedAt: z.string(),
		user: z
			.looseObject({
				id: numeric,
				email: z.string(),
				firstName: z.string().nullable(),
				lastName: z.string().nullable(),
				createdAt: z.string(),
				updatedAt: z.string(),
			})
			.optional()
			.nullable(),
		versions: z
			.array(
				z.looseObject({
					id: numeric,
					source: z.string(),
					type: z.string(),
					current: z.boolean(),
					createdAt: z.string().nullable(),
				}),
			)
			.optional()
			.nullable(),
		renewalSchema: z
			.looseObject({
				id: numeric,
				renewalDate: z.string().nullable(),
				renewalScheduleType: z.string(),
			})
			.optional()
			.nullable(),
		controls: z
			.array(
				z.looseObject({
					id: numeric,
					code: z.string(),
					name: z.string(),
					description: z.string().nullable(),
					createdAt: z.string(),
					updatedAt: z.string(),
				}),
			)
			.optional()
			.nullable(),
	}),
	'evidenceLibrary.update': z.looseObject({
		id: numeric,
		name: z.string(),
		description: z.string().nullable(),
		implementationGuidance: z.string().nullable(),
		evidenceTemplateCode: z.string().nullable(),
		createdAt: z.string(),
		updatedAt: z.string(),
		user: z
			.looseObject({
				id: numeric,
				email: z.string(),
				firstName: z.string().nullable(),
				lastName: z.string().nullable(),
				createdAt: z.string(),
				updatedAt: z.string(),
			})
			.optional()
			.nullable(),
		versions: z
			.array(
				z.looseObject({
					id: numeric,
					source: z.string(),
					type: z.string(),
					current: z.boolean(),
					createdAt: z.string().nullable(),
				}),
			)
			.optional()
			.nullable(),
		renewalSchema: z
			.looseObject({
				id: numeric,
				renewalDate: z.string().nullable(),
				renewalScheduleType: z.string(),
			})
			.optional()
			.nullable(),
		controls: z
			.array(
				z.looseObject({
					id: numeric,
					code: z.string(),
					name: z.string(),
					description: z.string().nullable(),
					createdAt: z.string(),
					updatedAt: z.string(),
				}),
			)
			.optional()
			.nullable(),
	}),
	'evidenceLibrary.delete': z.null(),
	'evidenceLibrary.getVersion': z.looseObject({
		id: numeric,
		name: z.string().nullable(),
		version: numeric,
		current: z.boolean(),
		filedAt: z.string().nullable(),
		createdAt: z.string(),
		updatedAt: z.string(),
		downloadUrl: z.string().optional().nullable(),
	}),
	'evidence.create': z.looseObject({
		id: numeric,
		name: z.string(),
		description: z.string().nullable(),
		implementationGuidance: z.string().nullable(),
		evidenceTemplateCode: z.string().nullable(),
		renewalDate: z.string().nullable(),
		renewalScheduleType: z.string().nullable(),
		createdAt: z.string(),
		updatedAt: z.string(),
		artifactsRequested: numeric,
		artifactsCreated: numeric,
		controls: z.array(
			z.looseObject({
				id: numeric,
				code: z.string(),
				name: z.string(),
				description: z.string().nullable(),
				createdAt: z.string(),
				updatedAt: z.string(),
			}),
		),
		linkedWorkspaces: z.array(z.looseObject({ id: numeric, name: z.string() })),
		artifacts: z.array(
			z.looseObject({
				id: numeric,
				source: z.string(),
				artifactName: z.string().nullable(),
				type: z.string(),
				artifactVersion: numeric,
				filedAt: z.string().nullable(),
				createdAt: z.string(),
				updatedAt: z.string(),
			}),
		),
	}),
	'evidence.uploadArtifactFile': z.looseObject({
		fileKey: z.string(),
		originalFilename: z.string(),
		mimeType: z.string(),
		fileSize: numeric,
	}),
	'evidence.update': z.looseObject({
		id: numeric,
		name: z.string(),
		description: z.string().nullable(),
		implementationGuidance: z.string().nullable(),
		evidenceTemplateCode: z.string().nullable(),
		renewalDate: z.string().nullable(),
		renewalScheduleType: z.string().nullable(),
		createdAt: z.string(),
		updatedAt: z.string(),
		artifactsRequested: numeric,
		artifactsCreated: numeric,
		controls: z.array(
			z.looseObject({
				id: numeric,
				code: z.string(),
				name: z.string(),
				description: z.string().nullable(),
				createdAt: z.string(),
				updatedAt: z.string(),
			}),
		),
		linkedWorkspaces: z.array(z.looseObject({ id: numeric, name: z.string() })),
		artifacts: z.array(
			z.looseObject({
				id: numeric,
				source: z.string(),
				artifactName: z.string().nullable(),
				type: z.string(),
				artifactVersion: numeric,
				filedAt: z.string().nullable(),
				createdAt: z.string(),
				updatedAt: z.string(),
			}),
		),
	}),
	'evidence.delete': z.null(),
	'evidence.listArtifacts': z.union([
		z.looseObject({
			data: z.array(
				z.looseObject({
					id: numeric,
					artifactName: z.string().nullable(),
					extension: z.string().nullable(),
					artifactVersion: numeric,
					source: z.string(),
					artifactType: z.string(),
					filedAt: z.string().nullable(),
					archivedAt: z.string().nullable(),
					createdAt: z.string(),
				}),
			),
			pagination: z.looseObject({ cursor: z.string().nullable() }),
		}),
		z.strictObject({}),
	]),
	'evidence.updateArtifact': z.looseObject({
		id: numeric,
		artifactName: z.string().nullable(),
		extension: z.string().nullable(),
		artifactVersion: numeric,
		source: z.string(),
		artifactSafeBasesyncStatus: z.string().optional().nullable(),
		artifactType: z.string(),
		filedAt: z.string().nullable(),
		archivedAt: z.string().nullable(),
		createdAt: z.string(),
	}),
	'evidence.deleteArtifact': z.null(),
	'evidence.createArtifactAction': z.looseObject({
		id: numeric,
		artifactName: z.string().nullable(),
		extension: z.string().nullable(),
		artifactVersion: numeric,
		source: z.string(),
		artifactSafeBasesyncStatus: z.string().optional().nullable(),
		artifactType: z.string(),
		filedAt: z.string().nullable(),
		archivedAt: z.string().nullable(),
		createdAt: z.string(),
	}),
	'frameworks.create': z.looseObject({
		id: numeric,
		name: z.string(),
		description: z.string(),
		slug: z.string(),
		tag: z.string(),
		pill: z.string(),
		numInScopeControls: numeric,
		numInScopeRequirements: numeric,
		numReadyInScopeRequirements: numeric,
		isReady: z.union([z.boolean(), z.enum(['true', 'false'])]),
		isEnabled: z.boolean(),
		color: z.string(),
		bgColor: z.string(),
		activeLogo: z.string().nullable(),
		inactiveLogo: z.string().nullable(),
		createdAt: z.string(),
		updatedAt: z.string(),
	}),
	'frameworks.createRequirements': z.looseObject({
		data: z.array(
			z.looseObject({
				id: numeric,
				code: z.string(),
				name: z.string(),
				description: z.string().nullable(),
				category: z.string().nullable(),
				additionalInfo: z.string().nullable(),
				createdAt: z.string(),
				updatedAt: z.string(),
			}),
		),
	}),
	'frameworks.updateRequirement': z
		.looseObject({
			id: numeric,
			code: z.string(),
			name: z.string(),
			description: z.string().nullable(),
			category: z.string().nullable(),
			additionalInfo: z.string().nullable(),
			createdAt: z.string(),
			updatedAt: z.string(),
			framework: z
				.looseObject({
					id: numeric,
					name: z.string(),
					description: z.string(),
					createdAt: z.string(),
					updatedAt: z.string(),
					enabledAt: z.string().nullable(),
					shortName: z.string(),
					tag: z.string(),
					deletedAt: z.string().nullable(),
				})
				.optional()
				.nullable(),
			controls: z
				.array(
					z.looseObject({
						id: numeric,
						code: z.string(),
						isReady: z.union([z.boolean(), z.enum(['true', 'false'])]),
						controlNumber: numeric,
						archivedAt: z.string().nullable(),
					}),
				)
				.optional()
				.nullable(),
			customFields: z
				.array(z.looseObject({ customFieldId: numeric, name: z.string() }))
				.optional()
				.nullable(),
		})
		.nullable(),
	'frameworks.update': z.looseObject({
		id: numeric,
		name: z.string(),
		description: z.string(),
		slug: z.string(),
		tag: z.string(),
		pill: z.string(),
		numInScopeControls: numeric,
		numInScopeRequirements: numeric,
		numReadyInScopeRequirements: numeric,
		isReady: z.union([z.boolean(), z.enum(['true', 'false'])]),
		isEnabled: z.boolean(),
		color: z.string(),
		bgColor: z.string(),
		activeLogo: z.string().nullable(),
		inactiveLogo: z.string().nullable(),
		createdAt: z.string(),
		updatedAt: z.string(),
	}),
	'infrastructureUserIdentities.performInfrastructureUserIdentityAction':
		z.looseObject({
			id: numeric,
			identityId: z.string(),
			username: z.string().nullable(),
			email: z.string().nullable(),
			connectedAt: z.string().nullable(),
			disconnectedAt: z.string().nullable(),
			serviceAccount: z.string().nullable(),
			serviceAccountReason: z.string().nullable(),
			hasMfa: z.boolean().nullable(),
			lastCheckedAt: z.string(),
			userId: numeric.nullable(),
			connectionId: numeric,
			createdAt: z.string(),
			updatedAt: z.string(),
			user: z
				.looseObject({
					id: numeric,
					email: z.string(),
					firstName: z.string().nullable(),
					lastName: z.string().nullable(),
					createdAt: z.string(),
					updatedAt: z.string(),
				})
				.optional()
				.nullable(),
			serviceAccountDesignator: z
				.looseObject({
					id: numeric,
					email: z.string(),
					firstName: z.string().nullable(),
					lastName: z.string().nullable(),
					createdAt: z.string(),
					updatedAt: z.string(),
				})
				.optional()
				.nullable(),
			connection: z
				.looseObject({
					id: numeric,
					clientType: z.string(),
					clientId: z.string().nullable(),
					clientAlias: z.string().nullable(),
					state: z.string(),
					createdAt: z.string().nullable(),
					updatedAt: z.string().nullable(),
					connectedAt: z.string().nullable(),
					failedAt: z.string().nullable(),
					deletedAt: z.string().nullable(),
				})
				.optional()
				.nullable(),
			adminAccess: z.string().nullable(),
			dbAccess: z.string().nullable(),
			resourceArn: z.string().nullable(),
		}),
	'inherentRisk.classifyInherentRisk': z.looseObject({
		status: z.string(),
		recommendedRiskLevelId: numeric.nullable(),
		recommendedRiskLevelName: z.string().nullable(),
		overallRationale: z.string().nullable(),
		generatedAt: z.string().nullable(),
		rules: z.array(
			z.looseObject({
				ruleId: numeric,
				name: z.string(),
				position: numeric,
				applied: z.boolean(),
				reason: z.string().nullable(),
			}),
		),
		availableRiskLevels: z.array(
			z.looseObject({ id: numeric, name: z.string(), position: numeric }),
		),
		recommendationSource: z.string().nullable(),
		publicSources: z.array(
			z.looseObject({ title: z.string(), url: z.string() }),
		),
	}),
	'inherentRisk.update': z.null(),
	'inherentRisk.replaceInherentRiskRules': z.looseObject({
		rules: z.array(
			z.looseObject({
				id: numeric,
				name: z.string(),
				text: z.string(),
				position: numeric,
			}),
		),
	}),
	'inherentRisk.resetInherentRiskRules': z.looseObject({
		rules: z.array(
			z.looseObject({
				id: numeric,
				name: z.string(),
				text: z.string(),
				position: numeric,
			}),
		),
	}),
	'versionControlUserIdentities.performVersionControlUserIdentityAction':
		z.looseObject({
			id: numeric,
			identityId: z.string(),
			username: z.string().nullable(),
			email: z.string().nullable(),
			connectedAt: z.string().nullable(),
			disconnectedAt: z.string().nullable(),
			serviceAccount: z.string().nullable(),
			serviceAccountReason: z.string().nullable(),
			hasMfa: z.boolean().nullable(),
			lastCheckedAt: z.string(),
			userId: numeric.nullable(),
			connectionId: numeric,
			createdAt: z.string(),
			updatedAt: z.string(),
			user: z
				.looseObject({
					id: numeric,
					email: z.string(),
					firstName: z.string().nullable(),
					lastName: z.string().nullable(),
					createdAt: z.string(),
					updatedAt: z.string(),
				})
				.optional()
				.nullable(),
			serviceAccountDesignator: z
				.looseObject({
					id: numeric,
					email: z.string(),
					firstName: z.string().nullable(),
					lastName: z.string().nullable(),
					createdAt: z.string(),
					updatedAt: z.string(),
				})
				.optional()
				.nullable(),
			connection: z
				.looseObject({
					id: numeric,
					clientType: z.string(),
					clientId: z.string().nullable(),
					clientAlias: z.string().nullable(),
					state: z.string(),
					createdAt: z.string().nullable(),
					updatedAt: z.string().nullable(),
					connectedAt: z.string().nullable(),
					failedAt: z.string().nullable(),
					deletedAt: z.string().nullable(),
				})
				.optional()
				.nullable(),
			writeAccess: z.string().nullable(),
			pushProductionCodeAccess: z.string().nullable(),
		}),
	'observations.create': z.looseObject({
		id: numeric,
		securityReviewId: numeric,
		observation: z.string().nullable(),
		source: z.string().nullable(),
		createdAt: z.string(),
		updatedAt: z.string(),
		userId: numeric.nullable(),
		vendorAssessmentId: numeric.nullable(),
		user: z
			.looseObject({
				id: numeric,
				email: z.string(),
				firstName: z.string().nullable(),
				lastName: z.string().nullable(),
				createdAt: z.string(),
				updatedAt: z.string(),
			})
			.optional()
			.nullable(),
	}),
	'observations.update': z
		.looseObject({
			id: numeric,
			securityReviewId: numeric,
			observation: z.string().nullable(),
			source: z.string().nullable(),
			createdAt: z.string(),
			updatedAt: z.string(),
			userId: numeric.nullable(),
			vendorAssessmentId: numeric.nullable(),
			user: z
				.looseObject({
					id: numeric,
					email: z.string(),
					firstName: z.string().nullable(),
					lastName: z.string().nullable(),
					createdAt: z.string(),
					updatedAt: z.string(),
				})
				.optional()
				.nullable(),
		})
		.nullable(),
	'observations.delete': z.null(),
	'personnel.update': z.looseObject({
		id: numeric,
		userId: numeric,
		user: z
			.looseObject({
				id: numeric,
				email: z.string(),
				firstName: z.string().nullable(),
				lastName: z.string().nullable(),
				createdAt: z.string(),
				updatedAt: z.string(),
			})
			.optional()
			.nullable(),
		employmentStatus: z.string(),
		notHumanReason: z.string().optional().nullable(),
		reasonProvider: z
			.looseObject({
				id: numeric,
				email: z.string(),
				firstName: z.string().nullable(),
				lastName: z.string().nullable(),
				createdAt: z.string(),
				updatedAt: z.string(),
			})
			.optional()
			.nullable(),
		complianceChecks: z
			.array(
				z.looseObject({
					id: numeric,
					type: z.string(),
					status: z.string(),
					checkFrequency: z.string(),
					createdAt: z.string(),
					updatedAt: z.string(),
				}),
			)
			.optional()
			.nullable(),
		startedAt: z.string().nullable(),
		separatedAt: z.string().optional().nullable(),
		statusUpdatedAt: z.string().nullable(),
		createdAt: z.string(),
		updatedAt: z.string(),
		customFields: z
			.array(z.looseObject({ customFieldId: numeric, name: z.string() }))
			.optional()
			.nullable(),
	}),
	'personnel.performPersonnelAction': z.looseObject({ count: numeric }),
	'policies.create': z.looseObject({
		id: numeric,
		name: z.string(),
		description: z.string().nullable(),
		ownerId: numeric,
		status: z.string(),
		requiresAcknowledgement: z.boolean(),
		assignedTo: z.string().nullable(),
		renewalDate: z.string(),
		createdAt: z.string(),
		latestVersion: z.looseObject({
			id: numeric,
			version: numeric,
			subVersion: numeric,
			status: z.string(),
			sourceType: z.string(),
			externalFileId: numeric.nullable(),
			fileName: z.string().nullable(),
			createdAt: z.string(),
		}),
		customFields: z
			.array(z.looseObject({ customFieldId: numeric, name: z.string() }))
			.optional()
			.nullable(),
	}),
	'policies.createVersion': z.looseObject({
		id: numeric,
		approvedAt: z.string().nullable(),
		changeSummary: z.string().nullable(),
		changesExplanation: z.string().nullable(),
		createdAt: z.string(),
		current: z.boolean(),
		description: z.string().nullable(),
		policyVersionStatus: z.string().nullable(),
		publishedAt: z.string().nullable(),
		renewalDate: z.string(),
		subVersion: numeric,
		type: z.string(),
		updatedAt: z.string(),
		version: numeric,
		gracePeriodSlas: z
			.array(
				z.looseObject({
					id: numeric,
					label: z.string(),
					gracePeriod: z.string(),
					createdAt: z.string(),
					updatedAt: z.string(),
				}),
			)
			.optional()
			.nullable(),
		owner: z
			.looseObject({
				id: numeric,
				email: z.string(),
				firstName: z.string().nullable(),
				lastName: z.string().nullable(),
				createdAt: z.string(),
				updatedAt: z.string(),
			})
			.optional()
			.nullable(),
		p3MatrixSlas: z
			.array(
				z.looseObject({
					id: numeric,
					label: z.string(),
					timeFrame: z.string(),
					createdAt: z.string(),
					updatedAt: z.string(),
				}),
			)
			.optional()
			.nullable(),
		policy: z
			.looseObject({
				id: numeric,
				name: z.string(),
				description: z.string(),
				createdAt: z.string(),
				updatedAt: z.string(),
				policyStatus: z.string(),
				renewalDate: z.string().nullable(),
			})
			.optional()
			.nullable(),
		requiresAcknowledgment: z.boolean().optional().nullable(),
		weekTimeFrameSlas: z
			.array(
				z.looseObject({
					id: numeric,
					timeFrame: z.string(),
					label: z.string(),
					createdAt: z.string(),
					updatedAt: z.string(),
				}),
			)
			.optional()
			.nullable(),
		downloadUrl: z.string().optional().nullable(),
		downloadPdfUrl: z.string().optional().nullable(),
		languages: z
			.array(
				z.looseObject({
					id: numeric,
					language: z.string(),
					default: z.boolean(),
					hasFile: z.boolean(),
					hasPdf: z.boolean(),
					hasHtml: z.boolean(),
					originalFileName: z.string().nullable(),
					createdAt: z.string(),
					updatedAt: z.string(),
				}),
			)
			.optional()
			.nullable(),
	}),
	'policies.replacePolicyVersionFile': z.looseObject({
		id: numeric,
		approvedAt: z.string().nullable(),
		changeSummary: z.string().nullable(),
		changesExplanation: z.string().nullable(),
		createdAt: z.string(),
		current: z.boolean(),
		description: z.string().nullable(),
		policyVersionStatus: z.string().nullable(),
		publishedAt: z.string().nullable(),
		renewalDate: z.string(),
		subVersion: numeric,
		type: z.string(),
		updatedAt: z.string(),
		version: numeric,
		gracePeriodSlas: z
			.array(
				z.looseObject({
					id: numeric,
					label: z.string(),
					gracePeriod: z.string(),
					createdAt: z.string(),
					updatedAt: z.string(),
				}),
			)
			.optional()
			.nullable(),
		owner: z
			.looseObject({
				id: numeric,
				email: z.string(),
				firstName: z.string().nullable(),
				lastName: z.string().nullable(),
				createdAt: z.string(),
				updatedAt: z.string(),
			})
			.optional()
			.nullable(),
		p3MatrixSlas: z
			.array(
				z.looseObject({
					id: numeric,
					label: z.string(),
					timeFrame: z.string(),
					createdAt: z.string(),
					updatedAt: z.string(),
				}),
			)
			.optional()
			.nullable(),
		policy: z
			.looseObject({
				id: numeric,
				name: z.string(),
				description: z.string(),
				createdAt: z.string(),
				updatedAt: z.string(),
				policyStatus: z.string(),
				renewalDate: z.string().nullable(),
			})
			.optional()
			.nullable(),
		requiresAcknowledgment: z.boolean().optional().nullable(),
		weekTimeFrameSlas: z
			.array(
				z.looseObject({
					id: numeric,
					timeFrame: z.string(),
					label: z.string(),
					createdAt: z.string(),
					updatedAt: z.string(),
				}),
			)
			.optional()
			.nullable(),
		downloadUrl: z.string().optional().nullable(),
		downloadPdfUrl: z.string().optional().nullable(),
		languages: z
			.array(
				z.looseObject({
					id: numeric,
					language: z.string(),
					default: z.boolean(),
					hasFile: z.boolean(),
					hasPdf: z.boolean(),
					hasHtml: z.boolean(),
					originalFileName: z.string().nullable(),
					createdAt: z.string(),
					updatedAt: z.string(),
				}),
			)
			.optional()
			.nullable(),
	}),
	'policies.modify': z
		.looseObject({
			id: numeric,
			name: z.string(),
			description: z.string().nullable(),
			disclaimer: z.string().nullable(),
			scope: z.string().optional().nullable(),
			notifyGroups: z.boolean(),
			status: z.string(),
			createdAt: z.string(),
			currentVersionId: numeric.nullable(),
			version: z.string().nullable(),
			subVersion: z.string().nullable(),
			renewalDate: z.string().nullable(),
			publishedAt: z.string().nullable(),
			approvedAt: z.string().nullable(),
			owner: z
				.looseObject({
					id: numeric,
					email: z.string(),
					firstName: z.string().nullable(),
					lastName: z.string().nullable(),
					createdAt: z.string(),
					updatedAt: z.string(),
				})
				.optional()
				.nullable(),
			groups: z
				.array(
					z.looseObject({
						id: numeric,
						name: z.string(),
						externalId: z.string(),
						source: z.string(),
						createdAt: z.string(),
						updatedAt: z.string(),
					}),
				)
				.optional()
				.nullable(),
			controls: z
				.array(
					z.looseObject({
						id: numeric,
						code: z.string(),
						name: z.string(),
						description: z.string().nullable(),
						createdAt: z.string(),
						updatedAt: z.string(),
					}),
				)
				.optional()
				.nullable(),
			weekTimeFrameSlas: z
				.array(
					z.looseObject({
						id: numeric,
						timeFrame: z.string(),
						label: z.string(),
						createdAt: z.string(),
						updatedAt: z.string(),
					}),
				)
				.optional()
				.nullable(),
			gracePeriodSlas: z
				.array(
					z.looseObject({
						id: numeric,
						label: z.string(),
						gracePeriod: z.string(),
						createdAt: z.string(),
						updatedAt: z.string(),
					}),
				)
				.optional()
				.nullable(),
			p3MatrixSlas: z
				.array(
					z.looseObject({
						id: numeric,
						label: z.string(),
						timeFrame: z.string(),
						createdAt: z.string(),
						updatedAt: z.string(),
					}),
				)
				.optional()
				.nullable(),
			customFields: z
				.array(z.looseObject({ customFieldId: numeric, name: z.string() }))
				.optional()
				.nullable(),
		})
		.nullable(),
	'policies.assignOwner': z.null(),
	'policies.addApprovalConfiguration': z.looseObject({
		name: z.string(),
		tier: numeric,
		consensusRule: z.string(),
		timeline: numeric,
		approvers: z.array(
			z.looseObject({
				id: numeric,
				email: z.string(),
				firstName: z.string().nullable(),
				lastName: z.string().nullable(),
				createdAt: z.string(),
				updatedAt: z.string(),
			}),
		),
	}),
	'policies.updateApprovalConfiguration': z.looseObject({
		name: z.string(),
		tier: numeric,
		consensusRule: z.string(),
		timeline: numeric,
		approvers: z.array(
			z.looseObject({
				id: numeric,
				email: z.string(),
				firstName: z.string().nullable(),
				lastName: z.string().nullable(),
				createdAt: z.string(),
				updatedAt: z.string(),
			}),
		),
	}),
	'policies.removeApprovalConfiguration': z.null(),
	'policies.performAction': z.looseObject({
		success: z.boolean(),
		newStatus: z.string().optional().nullable(),
		message: z.string(),
	}),
	'residualRisk.update': z.looseObject({
		score: numeric.nullable(),
		recommendedRiskLevel: z
			.looseObject({ id: numeric, name: z.string(), position: numeric })
			.nullable(),
		confidence: z.string(),
		exceedsInherentRisk: z.boolean(),
		breakdown: z.looseObject({
			conclusiveCount: numeric,
			inconclusiveCount: numeric,
			notApplicableCount: numeric,
			scoredCount: numeric,
			totalApplicableCount: numeric,
			inconclusiveShare: numeric,
			thresholds: z.array(numeric),
			weightedGapTotal: numeric,
			totalPossiblePoints: numeric,
		}),
		reason: z.string().nullable(),
		confidenceCaveat: z.boolean(),
		reasonGeneratedAt: z.string().nullable(),
		stale: z.boolean(),
	}),
	'riskDocuments.upload': z.looseObject({
		documents: z.array(
			z.looseObject({
				id: numeric,
				name: z.string(),
				downloadUrl: z.string().nullable(),
				createdAt: z.string(),
			}),
		),
	}),
	'riskDocuments.get': z.looseObject({
		id: numeric,
		name: z.string(),
		downloadUrl: z.string().nullable(),
		createdAt: z.string(),
	}),
	'riskDocuments.delete': z.null(),
	'riskLibrary.copyRiskLibrary': z.looseObject({
		data: z.array(
			z.looseObject({
				id: numeric,
				riskId: z.string(),
				title: z.string(),
				description: z.string(),
				registerId: numeric,
			}),
		),
	}),
	'riskNotes.create': z.looseObject({
		id: numeric,
		comment: z.string(),
		createdAt: z.string(),
		updatedAt: z.string(),
		owner: z
			.looseObject({
				id: numeric,
				email: z.string(),
				firstName: z.string().nullable(),
				lastName: z.string().nullable(),
				createdAt: z.string(),
				updatedAt: z.string(),
			})
			.optional()
			.nullable(),
	}),
	'riskNotes.update': z.looseObject({
		id: numeric,
		comment: z.string(),
		createdAt: z.string(),
		updatedAt: z.string(),
		owner: z
			.looseObject({
				id: numeric,
				email: z.string(),
				firstName: z.string().nullable(),
				lastName: z.string().nullable(),
				createdAt: z.string(),
				updatedAt: z.string(),
			})
			.optional()
			.nullable(),
	}),
	'riskNotes.delete': z.null(),
	'riskTickets.create': z.looseObject({
		id: numeric,
		externalTicketId: z.string(),
		isDone: z.boolean(),
		createdAt: z.string(),
		updatedAt: z.string(),
		connectionId: numeric.nullable(),
		lastSyncedAt: z.string().nullable(),
		completionDate: z.string().nullable(),
	}),
	'riskTickets.link': z.looseObject({
		id: numeric,
		externalTicketId: z.string(),
		isDone: z.boolean(),
		createdAt: z.string(),
		updatedAt: z.string(),
		connectionId: numeric.nullable(),
		lastSyncedAt: z.string().nullable(),
		completionDate: z.string().nullable(),
	}),
	'riskTickets.unlink': z.null(),
	'securityReviewNotes.createNote': z.looseObject({
		id: numeric,
		securityReviewId: numeric,
		note: z.string().nullable(),
		source: z.string().nullable(),
		createdAt: z.string(),
		updatedAt: z.string(),
		userId: numeric.nullable(),
		vendorAssessmentId: numeric.nullable(),
		user: z
			.looseObject({
				id: numeric,
				email: z.string(),
				firstName: z.string().nullable(),
				lastName: z.string().nullable(),
				createdAt: z.string(),
				updatedAt: z.string(),
			})
			.optional()
			.nullable(),
	}),
	'securityReviewNotes.updateNote': z
		.looseObject({
			id: numeric,
			securityReviewId: numeric,
			note: z.string().nullable(),
			source: z.string().nullable(),
			createdAt: z.string(),
			updatedAt: z.string(),
			userId: numeric.nullable(),
			vendorAssessmentId: numeric.nullable(),
			user: z
				.looseObject({
					id: numeric,
					email: z.string(),
					firstName: z.string().nullable(),
					lastName: z.string().nullable(),
					createdAt: z.string(),
					updatedAt: z.string(),
				})
				.optional()
				.nullable(),
		})
		.nullable(),
	'securityReviewNotes.deleteNote': z.null(),
	'riskRegister.create': z.looseObject({
		id: numeric,
		name: z.string(),
		description: z.string().nullable(),
		owners: z.array(
			z.looseObject({
				id: numeric,
				email: z.string(),
				firstName: z.string().nullable(),
				lastName: z.string().nullable(),
				createdAt: z.string(),
				updatedAt: z.string(),
			}),
		),
		workspaces: z.array(z.looseObject({ id: numeric, name: z.string() })),
		createdAt: z.string(),
		updatedAt: z.string(),
	}),
	'riskRegister.update': z.looseObject({
		id: numeric,
		name: z.string(),
		description: z.string().nullable(),
		owners: z.array(
			z.looseObject({
				id: numeric,
				email: z.string(),
				firstName: z.string().nullable(),
				lastName: z.string().nullable(),
				createdAt: z.string(),
				updatedAt: z.string(),
			}),
		),
		workspaces: z.array(z.looseObject({ id: numeric, name: z.string() })),
		createdAt: z.string(),
		updatedAt: z.string(),
	}),
	'riskRegister.delete': z.null(),
	'riskManagement.createRisk': z.looseObject({
		id: numeric,
		riskId: z.string(),
		title: z.string(),
		description: z.string(),
		treatmentPlan: z.string(),
		treatmentDetails: z.string().optional().nullable(),
		anticipatedCompletionDate: z.string().optional().nullable(),
		completionDate: z.string().optional().nullable(),
		identifiedAt: z.string().nullable(),
		impact: numeric.nullable(),
		likelihood: numeric.nullable(),
		score: numeric.nullable(),
		residualImpact: numeric.nullable(),
		residualLikelihood: numeric.nullable(),
		residualScore: numeric.nullable(),
		status: z.string(),
		type: z.string(),
		vendorId: numeric.nullable(),
		createdAt: z.string(),
		updatedAt: z.string(),
		controls: z
			.array(
				z.looseObject({
					id: numeric,
					code: z.string(),
					name: z.string(),
					description: z.string().nullable(),
					createdAt: z.string(),
					updatedAt: z.string(),
				}),
			)
			.optional()
			.nullable(),
		categories: z
			.array(
				z.looseObject({
					id: numeric,
					name: z.string(),
					createdAt: z.string(),
					updatedAt: z.string(),
				}),
			)
			.optional()
			.nullable(),
		owners: z
			.array(
				z.looseObject({
					id: numeric,
					email: z.string(),
					firstName: z.string().nullable(),
					lastName: z.string().nullable(),
					createdAt: z.string(),
					updatedAt: z.string(),
				}),
			)
			.optional()
			.nullable(),
		reviewers: z
			.array(
				z.looseObject({
					id: numeric,
					email: z.string(),
					firstName: z.string().nullable(),
					lastName: z.string().nullable(),
					createdAt: z.string(),
					updatedAt: z.string(),
				}),
			)
			.optional()
			.nullable(),
		documents: z
			.array(
				z.looseObject({
					id: numeric,
					name: z.string(),
					downloadUrl: z.string(),
					createdAt: z.string(),
					updatedAt: z.string(),
				}),
			)
			.optional()
			.nullable(),
		notes: z
			.array(
				z.looseObject({
					id: numeric,
					comment: z.string(),
					createdAt: z.string(),
					updatedAt: z.string(),
				}),
			)
			.optional()
			.nullable(),
		tickets: z
			.array(
				z.looseObject({
					id: numeric,
					externalTicketId: z.string(),
					isDone: z.boolean(),
					createdAt: z.string(),
					updatedAt: z.string(),
				}),
			)
			.optional()
			.nullable(),
		tasks: z
			.array(
				z.looseObject({
					id: numeric,
					title: z.string(),
					dueDate: z.string(),
					createdAt: z.string(),
					updatedAt: z.string(),
				}),
			)
			.optional()
			.nullable(),
		riskRegister: z
			.looseObject({
				id: numeric,
				name: z.string(),
				description: z.string().nullable(),
			})
			.optional()
			.nullable(),
		customFields: z
			.array(z.looseObject({ customFieldId: numeric, name: z.string() }))
			.optional()
			.nullable(),
	}),
	'riskManagement.updateRisk': z.looseObject({
		id: numeric,
		riskId: z.string(),
		title: z.string(),
		description: z.string(),
		treatmentPlan: z.string(),
		treatmentDetails: z.string().optional().nullable(),
		anticipatedCompletionDate: z.string().optional().nullable(),
		completionDate: z.string().optional().nullable(),
		identifiedAt: z.string().nullable(),
		impact: numeric.nullable(),
		likelihood: numeric.nullable(),
		score: numeric.nullable(),
		residualImpact: numeric.nullable(),
		residualLikelihood: numeric.nullable(),
		residualScore: numeric.nullable(),
		status: z.string(),
		type: z.string(),
		vendorId: numeric.nullable(),
		createdAt: z.string(),
		updatedAt: z.string(),
		controls: z
			.array(
				z.looseObject({
					id: numeric,
					code: z.string(),
					name: z.string(),
					description: z.string().nullable(),
					createdAt: z.string(),
					updatedAt: z.string(),
				}),
			)
			.optional()
			.nullable(),
		categories: z
			.array(
				z.looseObject({
					id: numeric,
					name: z.string(),
					createdAt: z.string(),
					updatedAt: z.string(),
				}),
			)
			.optional()
			.nullable(),
		owners: z
			.array(
				z.looseObject({
					id: numeric,
					email: z.string(),
					firstName: z.string().nullable(),
					lastName: z.string().nullable(),
					createdAt: z.string(),
					updatedAt: z.string(),
				}),
			)
			.optional()
			.nullable(),
		reviewers: z
			.array(
				z.looseObject({
					id: numeric,
					email: z.string(),
					firstName: z.string().nullable(),
					lastName: z.string().nullable(),
					createdAt: z.string(),
					updatedAt: z.string(),
				}),
			)
			.optional()
			.nullable(),
		documents: z
			.array(
				z.looseObject({
					id: numeric,
					name: z.string(),
					downloadUrl: z.string(),
					createdAt: z.string(),
					updatedAt: z.string(),
				}),
			)
			.optional()
			.nullable(),
		notes: z
			.array(
				z.looseObject({
					id: numeric,
					comment: z.string(),
					createdAt: z.string(),
					updatedAt: z.string(),
				}),
			)
			.optional()
			.nullable(),
		tickets: z
			.array(
				z.looseObject({
					id: numeric,
					externalTicketId: z.string(),
					isDone: z.boolean(),
					createdAt: z.string(),
					updatedAt: z.string(),
				}),
			)
			.optional()
			.nullable(),
		tasks: z
			.array(
				z.looseObject({
					id: numeric,
					title: z.string(),
					dueDate: z.string(),
					createdAt: z.string(),
					updatedAt: z.string(),
				}),
			)
			.optional()
			.nullable(),
		riskRegister: z
			.looseObject({
				id: numeric,
				name: z.string(),
				description: z.string().nullable(),
			})
			.optional()
			.nullable(),
		customFields: z
			.array(z.looseObject({ customFieldId: numeric, name: z.string() }))
			.optional()
			.nullable(),
	}),
	'riskManagement.deleteRisk': z.null(),
	'riskManagement.deleteRisks': z.null(),
	'riskManagement.createRiskCategory': z.looseObject({
		id: numeric,
		name: z.string(),
		createdAt: z.string(),
		updatedAt: z.string(),
	}),
	'riskManagement.deleteRiskCategories': z.null(),
	'tasks.create': z.looseObject({
		id: numeric,
		title: z.string(),
		description: z.string().nullable(),
		status: z.string(),
		taskType: z.string(),
		dueDate: z.string(),
		completedAt: z.string().nullable(),
		createdAt: z.string(),
		updatedAt: z.string(),
		assigneeId: numeric.nullable(),
		createdById: numeric.nullable(),
		isRecurring: z.boolean(),
		assignee: z
			.looseObject({
				id: numeric,
				email: z.string(),
				firstName: z.string().nullable(),
				lastName: z.string().nullable(),
				createdAt: z.string(),
				updatedAt: z.string(),
			})
			.optional()
			.nullable(),
		createdBy: z
			.looseObject({
				id: numeric,
				email: z.string(),
				firstName: z.string().nullable(),
				lastName: z.string().nullable(),
				createdAt: z.string(),
				updatedAt: z.string(),
			})
			.optional()
			.nullable(),
		controls: z
			.looseObject({ data: z.array(z.array(z.unknown())), totalCount: numeric })
			.optional()
			.nullable(),
		risks: z
			.looseObject({ data: z.array(z.array(z.unknown())), totalCount: numeric })
			.optional()
			.nullable(),
		policies: z
			.looseObject({ data: z.array(z.array(z.unknown())), totalCount: numeric })
			.optional()
			.nullable(),
		schedule: z
			.looseObject({
				type: z.string(),
				interval: numeric,
				start: z.string(),
				end: z.string().nullable(),
			})
			.optional()
			.nullable(),
	}),
	'tasks.update': z
		.looseObject({
			id: numeric,
			title: z.string(),
			description: z.string().nullable(),
			status: z.string(),
			taskType: z.string(),
			dueDate: z.string(),
			completedAt: z.string().nullable(),
			createdAt: z.string(),
			updatedAt: z.string(),
			assigneeId: numeric.nullable(),
			createdById: numeric.nullable(),
			isRecurring: z.boolean(),
			assignee: z
				.looseObject({
					id: numeric,
					email: z.string(),
					firstName: z.string().nullable(),
					lastName: z.string().nullable(),
					createdAt: z.string(),
					updatedAt: z.string(),
				})
				.optional()
				.nullable(),
			createdBy: z
				.looseObject({
					id: numeric,
					email: z.string(),
					firstName: z.string().nullable(),
					lastName: z.string().nullable(),
					createdAt: z.string(),
					updatedAt: z.string(),
				})
				.optional()
				.nullable(),
			controls: z
				.looseObject({
					data: z.array(z.array(z.unknown())),
					totalCount: numeric,
				})
				.optional()
				.nullable(),
			risks: z
				.looseObject({
					data: z.array(z.array(z.unknown())),
					totalCount: numeric,
				})
				.optional()
				.nullable(),
			policies: z
				.looseObject({
					data: z.array(z.array(z.unknown())),
					totalCount: numeric,
				})
				.optional()
				.nullable(),
			schedule: z
				.looseObject({
					type: z.string(),
					interval: numeric,
					start: z.string(),
					end: z.string().nullable(),
				})
				.optional()
				.nullable(),
		})
		.nullable(),
	'tasks.performTaskAction': z.looseObject({
		id: numeric,
		title: z.string(),
		description: z.string().nullable(),
		status: z.string(),
		taskType: z.string(),
		dueDate: z.string(),
		completedAt: z.string().nullable(),
		createdAt: z.string(),
		updatedAt: z.string(),
		assigneeId: numeric.nullable(),
		createdById: numeric.nullable(),
		isRecurring: z.boolean(),
		assignee: z
			.looseObject({
				id: numeric,
				email: z.string(),
				firstName: z.string().nullable(),
				lastName: z.string().nullable(),
				createdAt: z.string(),
				updatedAt: z.string(),
			})
			.optional()
			.nullable(),
		createdBy: z
			.looseObject({
				id: numeric,
				email: z.string(),
				firstName: z.string().nullable(),
				lastName: z.string().nullable(),
				createdAt: z.string(),
				updatedAt: z.string(),
			})
			.optional()
			.nullable(),
		controls: z
			.looseObject({ data: z.array(z.array(z.unknown())), totalCount: numeric })
			.optional()
			.nullable(),
		risks: z
			.looseObject({ data: z.array(z.array(z.unknown())), totalCount: numeric })
			.optional()
			.nullable(),
		policies: z
			.looseObject({ data: z.array(z.array(z.unknown())), totalCount: numeric })
			.optional()
			.nullable(),
		schedule: z
			.looseObject({
				type: z.string(),
				interval: numeric,
				start: z.string(),
				end: z.string().nullable(),
			})
			.optional()
			.nullable(),
	}),
	'ticketingConnections.list': z.union([
		z.looseObject({
			data: z.array(
				z.looseObject({
					id: numeric,
					clientType: z.string(),
					clientId: z.string().nullable(),
					clientAlias: z.string().nullable(),
					state: z.string(),
					createdAt: z.string().nullable(),
					updatedAt: z.string().nullable(),
					connectedAt: z.string().nullable(),
					failedAt: z.string().nullable(),
					deletedAt: z.string().nullable(),
					workspaceIds: z.array(numeric),
				}),
			),
		}),
		z.strictObject({}),
	]),
	'ticketingConnections.getProjects': z.looseObject({
		data: z.array(z.looseObject({ id: z.string(), name: z.string() })),
		nextPage: z.string().nullable(),
	}),
	'ticketingConnections.getIssueTypes': z.looseObject({
		data: z.array(z.looseObject({ id: z.string(), name: z.string() })),
	}),
	'ticketingConnections.getIssueTypeFields': z.looseObject({
		projectId: z.string(),
		issueTypeId: z.string(),
		data: z.array(
			z.looseObject({
				key: z.string(),
				name: z.string(),
				required: z.boolean(),
				type: z.string(),
				typeOfItems: z.string().nullable(),
				allowedValues: z.array(z.record(z.string(), z.unknown())).nullable(),
			}),
		),
	}),
	'ticketingConnections.getLists': z.looseObject({
		data: z.array(z.looseObject({ id: z.string(), name: z.string() })),
		nextPage: z.string().nullable(),
	}),
	'ticketingConnections.getTeams': z.looseObject({
		data: z.array(z.looseObject({ id: z.string(), name: z.string() })),
		nextPage: z.string().nullable(),
	}),
	'uploads.requestUploadUrl': z.looseObject({
		presignedUrl: z.string(),
		objectKey: z.string(),
		expiresAt: z.string(),
		webUploadUrl: z.string().optional().nullable(),
	}),
	'userDocuments.upload': z.looseObject({
		id: numeric,
		userId: numeric,
		downloadUrl: z
			.looseObject({
				signedUrl: z.string(),
				fileBuffer: z.record(z.string(), z.unknown()).nullable(),
				fileName: z.string().nullable(),
			})
			.optional()
			.nullable(),
		name: z.string(),
		type: z.string(),
		fileUrl: z.string().nullable(),
		renewalDate: z.string(),
		createdAt: z.string(),
		updatedAt: z.string(),
	}),
	'userDocuments.get': z.looseObject({
		id: numeric,
		userId: numeric,
		downloadUrl: z
			.looseObject({
				signedUrl: z.string(),
				fileBuffer: z.record(z.string(), z.unknown()).nullable(),
				fileName: z.string().nullable(),
			})
			.optional()
			.nullable(),
		name: z.string(),
		type: z.string(),
		fileUrl: z.string().nullable(),
		renewalDate: z.string(),
		createdAt: z.string(),
		updatedAt: z.string(),
	}),
	'userDocuments.delete': z.null(),
	'usersPolicies.acceptUserPolicyVersion': z.looseObject({
		id: numeric,
		acceptedAt: z.string().nullable(),
		createdAt: z.string().nullable(),
		updatedAt: z.string().nullable(),
		sourceType: z.string(),
		details: z.string().nullable(),
		policyId: numeric,
		policyVersionId: numeric,
		policy: z
			.looseObject({
				id: numeric,
				name: z.string(),
				description: z.string(),
				createdAt: z.string(),
				updatedAt: z.string(),
				policyStatus: z.string(),
				renewalDate: z.string().nullable(),
			})
			.optional()
			.nullable(),
		policyVersion: z
			.looseObject({
				id: numeric,
				version: numeric,
				current: z.boolean(),
				type: z.string(),
				createdAt: z.string(),
				updatedAt: z.string(),
				renewalDate: z.string(),
				subVersion: numeric,
				description: z.string().nullable(),
				approvedAt: z.string().nullable(),
				changesExplanation: z.string().nullable(),
				publishedAt: z.string().nullable(),
				requiresAcknowledgment: z.boolean().nullable(),
			})
			.optional()
			.nullable(),
	}),
	'monitoringTestTickets.create': z.looseObject({
		id: numeric,
		externalTicketId: z.string(),
		isDone: z.boolean(),
		createdAt: z.string(),
		updatedAt: z.string(),
		connectionId: numeric.nullable(),
		lastSyncedAt: z.string().nullable(),
		completionDate: z.string().nullable(),
	}),
	'monitoringTestTickets.unlink': z.null(),
	'monitoringTestTickets.link': z.looseObject({
		id: numeric,
		externalTicketId: z.string(),
		isDone: z.boolean(),
		createdAt: z.string(),
		updatedAt: z.string(),
		connectionId: numeric.nullable(),
		lastSyncedAt: z.string().nullable(),
		completionDate: z.string().nullable(),
	}),
	'monitors.createCustomMonitoringTest': z.looseObject({
		id: numeric,
		name: z.string(),
		description: z.string(),
		checkResultStatus: z.string(),
		checkStatus: z.string(),
		testSource: z.string(),
		draft: z.boolean(),
		testId: numeric,
		parentTestId: numeric.nullable(),
		createdAt: z.string(),
		updatedAt: z.string(),
		lastPassedAt: z.string().nullable(),
		failedSince: z.string().nullable(),
		toleranceEligible: z.boolean().optional().nullable(),
		passRateTolerance: numeric.optional().nullable(),
		passRate: numeric.optional().nullable(),
		passRatePassedCount: numeric.optional().nullable(),
		passRateEvaluatedCount: numeric.optional().nullable(),
		monitorInstances: z
			.array(
				z.looseObject({
					id: numeric,
					checkResultStatus: z.string(),
					collectionDescription: z.string().nullable(),
					createdAt: z.string(),
					updatedAt: z.string(),
					checkTypes: z.array(z.string()),
				}),
			)
			.optional()
			.nullable(),
		disabledByUser: z
			.looseObject({
				id: numeric,
				email: z.string(),
				firstName: z.string().nullable(),
				lastName: z.string().nullable(),
				createdAt: z.string(),
				updatedAt: z.string(),
			})
			.optional()
			.nullable(),
		controls: z
			.array(
				z.looseObject({
					id: numeric,
					code: z.string(),
					name: z.string(),
					description: z.string().nullable(),
					createdAt: z.string(),
					updatedAt: z.string(),
				}),
			)
			.optional()
			.nullable(),
	}),
	'monitors.update': z
		.looseObject({
			id: numeric,
			name: z.string(),
			description: z.string(),
			checkResultStatus: z.string(),
			checkStatus: z.string(),
			testSource: z.string(),
			draft: z.boolean(),
			testId: numeric,
			parentTestId: numeric.nullable(),
			createdAt: z.string(),
			updatedAt: z.string(),
			lastPassedAt: z.string().nullable(),
			failedSince: z.string().nullable(),
			toleranceEligible: z.boolean().optional().nullable(),
			passRateTolerance: numeric.optional().nullable(),
			passRate: numeric.optional().nullable(),
			passRatePassedCount: numeric.optional().nullable(),
			passRateEvaluatedCount: numeric.optional().nullable(),
			monitorInstances: z
				.array(
					z.looseObject({
						id: numeric,
						checkResultStatus: z.string(),
						collectionDescription: z.string().nullable(),
						createdAt: z.string(),
						updatedAt: z.string(),
						checkTypes: z.array(z.string()),
					}),
				)
				.optional()
				.nullable(),
			disabledByUser: z
				.looseObject({
					id: numeric,
					email: z.string(),
					firstName: z.string().nullable(),
					lastName: z.string().nullable(),
					createdAt: z.string(),
					updatedAt: z.string(),
				})
				.optional()
				.nullable(),
			controls: z
				.array(
					z.looseObject({
						id: numeric,
						code: z.string(),
						name: z.string(),
						description: z.string().nullable(),
						createdAt: z.string(),
						updatedAt: z.string(),
					}),
				)
				.optional()
				.nullable(),
		})
		.nullable(),
	'monitors.setPassRateTolerance': z.looseObject({
		testId: numeric,
		updated: z.boolean(),
		skipReason: z.string().nullable(),
		previousPassRateTolerance: numeric.nullable(),
		passRateTolerance: numeric.nullable(),
	}),
	'monitors.validateCustomTestRecipe': z.looseObject({
		isValid: z.boolean(),
		errors: z.array(
			z.looseObject({
				type: z.string(),
				message: z.string(),
				location: z.string().nullable(),
				provider: z.string().nullable(),
				resource: z.string().nullable(),
			}),
		),
	}),
	'monitors.updateCustomMonitoringTestRecipe': z.looseObject({
		id: numeric,
		name: z.string(),
		description: z.string(),
		checkResultStatus: z.string(),
		checkStatus: z.string(),
		testSource: z.string(),
		draft: z.boolean(),
		testId: numeric,
		parentTestId: numeric.nullable(),
		createdAt: z.string(),
		updatedAt: z.string(),
		lastPassedAt: z.string().nullable(),
		failedSince: z.string().nullable(),
		toleranceEligible: z.boolean().optional().nullable(),
		passRateTolerance: numeric.optional().nullable(),
		passRate: numeric.optional().nullable(),
		passRatePassedCount: numeric.optional().nullable(),
		passRateEvaluatedCount: numeric.optional().nullable(),
		monitorInstances: z
			.array(
				z.looseObject({
					id: numeric,
					checkResultStatus: z.string(),
					collectionDescription: z.string().nullable(),
					createdAt: z.string(),
					updatedAt: z.string(),
					checkTypes: z.array(z.string()),
				}),
			)
			.optional()
			.nullable(),
		disabledByUser: z
			.looseObject({
				id: numeric,
				email: z.string(),
				firstName: z.string().nullable(),
				lastName: z.string().nullable(),
				createdAt: z.string(),
				updatedAt: z.string(),
			})
			.optional()
			.nullable(),
		controls: z
			.array(
				z.looseObject({
					id: numeric,
					code: z.string(),
					name: z.string(),
					description: z.string().nullable(),
					createdAt: z.string(),
					updatedAt: z.string(),
				}),
			)
			.optional()
			.nullable(),
	}),
	'monitors.createExclusions': z.looseObject({
		data: z.array(
			z.looseObject({
				statusCode: numeric,
				outcome: z.string(),
				data: z.looseObject({
					id: z.string(),
					connectionId: numeric.nullable(),
					exclusionIds: z.array(numeric),
				}),
			}),
		),
	}),
	'monitors.deleteExclusions': z.looseObject({
		data: z.array(
			z.looseObject({
				statusCode: numeric,
				outcome: z.string(),
				data: z.looseObject({ exclusionId: numeric }),
			}),
		),
	}),
	'monitors.createCodebaseExclusions': z.looseObject({
		data: z.array(
			z.looseObject({
				statusCode: numeric,
				outcome: z.string(),
				data: z.looseObject({
					findingId: z.string(),
					exclusionIds: z.array(numeric),
				}),
			}),
		),
	}),
	'monitors.deleteCodebaseExclusions': z.looseObject({
		data: z.array(
			z.looseObject({
				statusCode: numeric,
				outcome: z.string(),
				data: z.looseObject({ exclusionId: numeric }),
			}),
		),
	}),
	'procurementConnectionMappings.getVendorMapping': z.looseObject({
		connectionId: numeric,
		clientType: z.string(),
		vendorMapping: z.record(z.string(), z.unknown()).nullable(),
		vendorTypes: z.array(z.string()).nullable(),
		dryRun: z.boolean(),
		aiMappingSuggested: z.boolean(),
		credentialType: z.string().nullable(),
	}),
	'procurementConnectionMappings.updateVendorMapping': z.looseObject({
		connectionId: numeric,
		clientType: z.string(),
		vendorMapping: z.record(z.string(), z.unknown()).nullable(),
		vendorTypes: z.array(z.string()).nullable(),
		dryRun: z.boolean(),
		aiMappingSuggested: z.boolean(),
		credentialType: z.string().nullable(),
	}),
	'vendorDocuments.upload': z.looseObject({
		id: numeric,
		name: z.string(),
		createdAt: z.string(),
		updatedAt: z.string(),
		type: z.string(),
		downloadUrl: z
			.looseObject({
				signedUrl: z.string(),
				fileBuffer: z.record(z.string(), z.unknown()).nullable(),
				fileName: z.string().nullable(),
			})
			.optional()
			.nullable(),
	}),
	'vendorDocuments.get': z.looseObject({
		id: numeric,
		name: z.string(),
		createdAt: z.string(),
		updatedAt: z.string(),
		type: z.string(),
		downloadUrl: z
			.looseObject({
				signedUrl: z.string(),
				fileBuffer: z.record(z.string(), z.unknown()).nullable(),
				fileName: z.string().nullable(),
			})
			.optional()
			.nullable(),
	}),
	'vendorQuestionnaires.sendQuestionnaireToVendor': z.looseObject({
		id: numeric,
		title: z.string().optional().nullable(),
		recipientEmail: z.string(),
		isCompleted: z.union([z.boolean(), z.enum(['true', 'false'])]),
		completedBy: z.string().optional().nullable(),
		responseId: numeric.optional().nullable(),
		dateSent: z.string(),
		isManualUpload: z.union([z.boolean(), z.enum(['true', 'false'])]),
	}),
	'vendorSecurityReviews.create': z.looseObject({
		id: numeric,
		requestedAt: z.string(),
		reviewDeadlineAt: z.string(),
		decision: z.string().nullable(),
		title: z.string().nullable(),
		note: z.string().nullable(),
		status: z.string(),
		type: z.string(),
		createdAt: z.string(),
		updatedAt: z.string(),
		vendorId: numeric,
		vendor: z
			.looseObject({ id: numeric, name: z.string() })
			.optional()
			.nullable(),
		userId: numeric.nullable(),
		requesterUserId: numeric.nullable(),
		user: z
			.looseObject({
				id: numeric,
				email: z.string(),
				firstName: z.string().nullable(),
				lastName: z.string().nullable(),
				createdAt: z.string(),
				updatedAt: z.string(),
			})
			.optional()
			.nullable(),
		requesterUser: z
			.looseObject({
				id: numeric,
				email: z.string(),
				firstName: z.string().nullable(),
				lastName: z.string().nullable(),
				createdAt: z.string(),
				updatedAt: z.string(),
			})
			.optional()
			.nullable(),
		_links: z
			.looseObject({ self: z.looseObject({ href: z.string() }) })
			.optional()
			.nullable(),
		socReviewForm: z
			.looseObject({
				readyToFinalize: z.boolean(),
				reviewerInformation: z.looseObject({
					isComplete: z.boolean(),
					missingRequiredFields: z.array(z.string()),
					reviewer: z.string().nullable(),
					reportIssueDate: z.string().nullable(),
				}),
				complianceScope: z.looseObject({
					isComplete: z.boolean(),
					missingRequiredFields: z.array(z.string()),
					certification: z.string().nullable(),
					scopeType: z.string().nullable(),
					auditPeriod: z.string().nullable(),
					auditPeriodRange: z.record(z.string(), z.unknown()).nullable(),
					trustServiceCriteria: z.array(z.string()).nullable(),
				}),
				reportOpinion: z.looseObject({
					isComplete: z.boolean(),
					missingRequiredFields: z.array(z.string()),
					reportOpinion: z.string().nullable(),
					encompassBusinessNeeds: z.boolean().nullable(),
					followUpActivity: z.string().nullable(),
				}),
				findings: z.looseObject({
					isComplete: z.boolean(),
					missingRequiredFields: z.array(z.string()),
					findings: z.array(
						z.looseObject({ description: z.unknown().optional() }),
					),
					hasMaterialImpact: z.boolean().nullable(),
				}),
				endUserControls: z.looseObject({
					isComplete: z.boolean(),
					missingRequiredFields: z.array(z.string()),
					userControls: z.array(
						z.looseObject({
							description: z.unknown().optional(),
							inPlace: z.unknown().optional(),
						}),
					),
				}),
				servicesAndLocations: z.looseObject({
					isComplete: z.boolean(),
					missingRequiredFields: z.array(z.string()),
					services: z.array(z.looseObject({ name: z.unknown().optional() })),
					locations: z.array(
						z.looseObject({
							city: z.unknown().optional(),
							stateOrCountry: z.unknown().optional(),
						}),
					),
				}),
				cpaFirm: z.looseObject({
					isComplete: z.boolean(),
					missingRequiredFields: z.array(z.string()),
					cpaFirm: z.string().nullable(),
					cpaProcedurePerformed: z.string().nullable(),
				}),
				subserviceOrganizations: z.looseObject({
					isComplete: z.boolean(),
					missingRequiredFields: z.array(z.string()),
					subserviceOrganization: z.string().nullable(),
					subserviceOrganizationUsingInclusiveMethod: z.boolean().nullable(),
					subserviceOrganizationProcedurePerformed: z.string().nullable(),
				}),
			})
			.optional()
			.nullable(),
	}),
	'vendorSecurityReviews.update': z.looseObject({
		id: numeric,
		requestedAt: z.string(),
		reviewDeadlineAt: z.string(),
		decision: z.string().nullable(),
		title: z.string().nullable(),
		note: z.string().nullable(),
		status: z.string(),
		type: z.string(),
		createdAt: z.string(),
		updatedAt: z.string(),
		vendorId: numeric,
		vendor: z
			.looseObject({ id: numeric, name: z.string() })
			.optional()
			.nullable(),
		userId: numeric.nullable(),
		requesterUserId: numeric.nullable(),
		user: z
			.looseObject({
				id: numeric,
				email: z.string(),
				firstName: z.string().nullable(),
				lastName: z.string().nullable(),
				createdAt: z.string(),
				updatedAt: z.string(),
			})
			.optional()
			.nullable(),
		requesterUser: z
			.looseObject({
				id: numeric,
				email: z.string(),
				firstName: z.string().nullable(),
				lastName: z.string().nullable(),
				createdAt: z.string(),
				updatedAt: z.string(),
			})
			.optional()
			.nullable(),
		_links: z
			.looseObject({ self: z.looseObject({ href: z.string() }) })
			.optional()
			.nullable(),
		socReviewForm: z
			.looseObject({
				readyToFinalize: z.boolean(),
				reviewerInformation: z.looseObject({
					isComplete: z.boolean(),
					missingRequiredFields: z.array(z.string()),
					reviewer: z.string().nullable(),
					reportIssueDate: z.string().nullable(),
				}),
				complianceScope: z.looseObject({
					isComplete: z.boolean(),
					missingRequiredFields: z.array(z.string()),
					certification: z.string().nullable(),
					scopeType: z.string().nullable(),
					auditPeriod: z.string().nullable(),
					auditPeriodRange: z.record(z.string(), z.unknown()).nullable(),
					trustServiceCriteria: z.array(z.string()).nullable(),
				}),
				reportOpinion: z.looseObject({
					isComplete: z.boolean(),
					missingRequiredFields: z.array(z.string()),
					reportOpinion: z.string().nullable(),
					encompassBusinessNeeds: z.boolean().nullable(),
					followUpActivity: z.string().nullable(),
				}),
				findings: z.looseObject({
					isComplete: z.boolean(),
					missingRequiredFields: z.array(z.string()),
					findings: z.array(
						z.looseObject({ description: z.unknown().optional() }),
					),
					hasMaterialImpact: z.boolean().nullable(),
				}),
				endUserControls: z.looseObject({
					isComplete: z.boolean(),
					missingRequiredFields: z.array(z.string()),
					userControls: z.array(
						z.looseObject({
							description: z.unknown().optional(),
							inPlace: z.unknown().optional(),
						}),
					),
				}),
				servicesAndLocations: z.looseObject({
					isComplete: z.boolean(),
					missingRequiredFields: z.array(z.string()),
					services: z.array(z.looseObject({ name: z.unknown().optional() })),
					locations: z.array(
						z.looseObject({
							city: z.unknown().optional(),
							stateOrCountry: z.unknown().optional(),
						}),
					),
				}),
				cpaFirm: z.looseObject({
					isComplete: z.boolean(),
					missingRequiredFields: z.array(z.string()),
					cpaFirm: z.string().nullable(),
					cpaProcedurePerformed: z.string().nullable(),
				}),
				subserviceOrganizations: z.looseObject({
					isComplete: z.boolean(),
					missingRequiredFields: z.array(z.string()),
					subserviceOrganization: z.string().nullable(),
					subserviceOrganizationUsingInclusiveMethod: z.boolean().nullable(),
					subserviceOrganizationProcedurePerformed: z.string().nullable(),
				}),
			})
			.optional()
			.nullable(),
	}),
	'vendorSecurityReviews.sendSecurityQuestionnaire': z.looseObject({
		id: numeric,
		completedBy: z.string().nullable(),
		recipientEmail: z.string(),
		isCompleted: z.union([z.boolean(), z.enum(['true', 'false'])]),
		dateSent: z.string(),
		isManualUpload: z.union([z.boolean(), z.enum(['true', 'false'])]),
		responseId: numeric.nullable(),
		title: z.string().optional().nullable(),
		status: z.string(),
		completedAt: z.string().nullable(),
		totalQuestions: numeric.nullable(),
		totalQuestionsAnswered: numeric.nullable(),
		reminderDate: z.string().nullable(),
	}),
	'vendorSecurityReviews.sendSecurityQuestionnaireForSecurityReview':
		z.looseObject({
			id: numeric,
			completedBy: z.string().nullable(),
			recipientEmail: z.string(),
			isCompleted: z.union([z.boolean(), z.enum(['true', 'false'])]),
			dateSent: z.string(),
			isManualUpload: z.union([z.boolean(), z.enum(['true', 'false'])]),
			responseId: numeric.nullable(),
			title: z.string().optional().nullable(),
			status: z.string(),
			completedAt: z.string().nullable(),
			totalQuestions: numeric.nullable(),
			totalQuestionsAnswered: numeric.nullable(),
			reminderDate: z.string().nullable(),
		}),
	'vendorSecurityReviews.performSecurityReviewAction': z.looseObject({
		success: z.boolean(),
		newStatus: z.string().optional().nullable(),
		message: z.string(),
	}),
	'vendorTypes.create': z.looseObject({ id: numeric, name: z.string() }),
	'vendorTypes.update': z.looseObject({ id: numeric, name: z.string() }),
	'vendorTypes.delete': z.null(),
	'vendorCriteria.create': z.looseObject({
		id: numeric,
		name: z.string(),
		description: z.array(z.string()),
		source: z.string().nullable(),
		type: z.string(),
		severity: z.string().nullable(),
		isDraft: z.boolean(),
		vendorTypes: z
			.array(z.looseObject({ id: numeric, name: z.string() }))
			.optional()
			.nullable(),
		impactLevels: z
			.array(
				z.looseObject({
					impactLevel: z.string(),
					vendorRiskLevelId: numeric.nullable(),
				}),
			)
			.optional()
			.nullable(),
		createdAt: z.string(),
		updatedAt: z.string(),
		questionnaireFile: z
			.looseObject({ id: numeric, name: z.string() })
			.optional()
			.nullable(),
		questionnaireFileId: numeric.nullable(),
	}),
	'vendorCriteria.update': z
		.looseObject({
			id: numeric,
			name: z.string(),
			description: z.array(z.string()),
			source: z.string().nullable(),
			type: z.string(),
			severity: z.string().nullable(),
			isDraft: z.boolean(),
			vendorTypes: z
				.array(z.looseObject({ id: numeric, name: z.string() }))
				.optional()
				.nullable(),
			impactLevels: z
				.array(
					z.looseObject({
						impactLevel: z.string(),
						vendorRiskLevelId: numeric.nullable(),
					}),
				)
				.optional()
				.nullable(),
			createdAt: z.string(),
			updatedAt: z.string(),
			questionnaireFile: z
				.looseObject({ id: numeric, name: z.string() })
				.optional()
				.nullable(),
			questionnaireFileId: numeric.nullable(),
		})
		.nullable(),
	'vendorCriteria.delete': z.null(),
	'vendors.create': z.looseObject({
		id: numeric,
		name: z.string(),
		category: z.string().nullable(),
		risk: z.string().nullable(),
		type: z.string().nullable(),
		critical: z.boolean().nullable(),
		status: z.string().nullable(),
		location: z.string().nullable(),
		url: z.string().nullable(),
		privacyUrl: z.string().nullable(),
		termsUrl: z.string().nullable(),
		trustCenterUrl: z.string().nullable(),
		trustCenterProvider: z.string().nullable(),
		servicesProvided: z.string().nullable(),
		dataStored: z.string().nullable(),
		hasPii: z.boolean(),
		contactAtVendor: z.string().nullable(),
		contactsEmail: z.string().nullable(),
		notes: z.string().nullable(),
		logoUrl: z.string().nullable(),
		createdAt: z.string(),
		updatedAt: z.string(),
		isSubProcessor: z.boolean(),
		isSubProcessorActive: z.boolean(),
		archivedAt: z.string().nullable(),
		archivedAs: z.string().nullable(),
		renewalDate: z.string().nullable(),
		renewalScheduleType: z.string().nullable(),
		renewalDateStatus: z.string().nullable(),
		confirmedAt: z.string().nullable(),
		sharedAccountId: z.string().nullable(),
		isDrataUser: z.boolean().nullable(),
		events: numeric.nullable(),
		integrations: z
			.array(z.looseObject({ id: numeric, name: z.string() }))
			.nullable(),
		cost: z.string().nullable(),
		operationalImpact: z.string().nullable(),
		environmentAccess: z.string().nullable(),
		impactLevel: z.string().nullable(),
		dataAccessedOrProcessedList: z.array(z.string()).nullable(),
		inherentRiskLevelId: numeric.nullable(),
		residualRiskLevelId: numeric.nullable(),
		inherentRiskLevel: z
			.looseObject({
				id: numeric,
				name: z.string(),
				position: numeric,
				isSystem: z.boolean(),
			})
			.optional()
			.nullable(),
		residualRiskLevel: z
			.looseObject({
				id: numeric,
				name: z.string(),
				position: numeric,
				isSystem: z.boolean(),
			})
			.optional()
			.nullable(),
		vendorTypeId: numeric.nullable(),
		customVendorType: z
			.looseObject({ id: numeric, name: z.string() })
			.optional()
			.nullable(),
		user: z
			.looseObject({
				id: numeric,
				email: z.string(),
				firstName: z.string().nullable(),
				lastName: z.string().nullable(),
				createdAt: z.string(),
				updatedAt: z.string(),
			})
			.optional()
			.nullable(),
		documents: z
			.array(
				z.looseObject({
					id: numeric,
					name: z.string(),
					createdAt: z.string(),
					updatedAt: z.string(),
					type: z.string(),
				}),
			)
			.optional()
			.nullable(),
		lastQuestionnaire: z
			.looseObject({
				vendorId: numeric,
				sendAt: z.string(),
				sentEmail: z.string(),
				file: z.string(),
				respondedAt: z.string(),
				responseId: numeric,
				isManualUpload: z.union([z.boolean(), z.enum(['true', 'false'])]),
				completedBy: z.string(),
			})
			.optional()
			.nullable(),
		latestSecurityReviews: z
			.array(
				z.looseObject({
					id: numeric,
					requestedAt: z.string(),
					reviewDeadlineAt: z.string(),
					decision: z.string().nullable(),
					title: z.string().nullable(),
					note: z.string().nullable(),
					status: z.string(),
					type: z.string(),
					createdAt: z.string(),
					updatedAt: z.string(),
					vendorId: numeric,
				}),
			)
			.optional()
			.nullable(),
		vendorRelationshipContact: z
			.looseObject({
				id: numeric,
				email: z.string(),
				firstName: z.string().nullable(),
				lastName: z.string().nullable(),
				createdAt: z.string(),
				updatedAt: z.string(),
			})
			.optional()
			.nullable(),
		reviews: z
			.array(
				z.looseObject({
					id: numeric,
					updatedAt: z.string(),
					reviewer: z.string().nullable(),
					reviewDate: z.string().nullable(),
					reportIssueDate: z.string().nullable(),
					socReport: z.string().nullable(),
					socReportType1: z.boolean(),
					socReportType2: z.boolean(),
					socType1StartDate: z.string().nullable(),
					socType1EndDate: z.string().nullable(),
					socType2StartDate: z.string().nullable(),
					socType2EndDate: z.string().nullable(),
					reportOpinion: z.string().nullable(),
					encompassBusinessNeeds: z.boolean(),
					followUpActivity: z.string().nullable(),
					hasMaterialImpact: z.boolean(),
					cpaFirm: z.string().nullable(),
					cpaProcedurePerformed: z.string().nullable(),
					subserviceOrganization: z.string().nullable(),
					subserviceOrganizationUsingInclusiveMethod: z.boolean().nullable(),
					subserviceOrganizationProcedurePerformed: z.string().nullable(),
					trustServiceCategories: z.array(
						z.looseObject({
							id: numeric,
							category: z.union([z.string(), z.number()]).nullable(),
						}),
					),
					userControls: z.array(
						z.looseObject({
							id: numeric,
							name: z.string(),
							inPlace: z.boolean(),
						}),
					),
					services: z.array(z.looseObject({ id: numeric, name: z.string() })),
					locations: z.array(
						z.looseObject({
							id: numeric,
							city: z.string(),
							stateCountry: z.string(),
						}),
					),
					findings: z.array(
						z.looseObject({ id: numeric, description: z.string() }),
					),
				}),
			)
			.optional()
			.nullable(),
		customFields: z
			.array(z.looseObject({ customFieldId: numeric, name: z.string() }))
			.optional()
			.nullable(),
		_links: z
			.looseObject({ self: z.looseObject({ href: z.string() }) })
			.optional()
			.nullable(),
		catalogProductCandidateId: numeric.nullable(),
	}),
	'vendors.update': z.looseObject({
		id: numeric,
		name: z.string(),
		category: z.string().nullable(),
		risk: z.string().nullable(),
		type: z.string().nullable(),
		critical: z.boolean().nullable(),
		status: z.string().nullable(),
		location: z.string().nullable(),
		url: z.string().nullable(),
		privacyUrl: z.string().nullable(),
		termsUrl: z.string().nullable(),
		trustCenterUrl: z.string().nullable(),
		trustCenterProvider: z.string().nullable(),
		servicesProvided: z.string().nullable(),
		dataStored: z.string().nullable(),
		hasPii: z.boolean(),
		contactAtVendor: z.string().nullable(),
		contactsEmail: z.string().nullable(),
		notes: z.string().nullable(),
		logoUrl: z.string().nullable(),
		createdAt: z.string(),
		updatedAt: z.string(),
		isSubProcessor: z.boolean(),
		isSubProcessorActive: z.boolean(),
		archivedAt: z.string().nullable(),
		archivedAs: z.string().nullable(),
		renewalDate: z.string().nullable(),
		renewalScheduleType: z.string().nullable(),
		renewalDateStatus: z.string().nullable(),
		confirmedAt: z.string().nullable(),
		sharedAccountId: z.string().nullable(),
		isDrataUser: z.boolean().nullable(),
		events: numeric.nullable(),
		integrations: z
			.array(z.looseObject({ id: numeric, name: z.string() }))
			.nullable(),
		cost: z.string().nullable(),
		operationalImpact: z.string().nullable(),
		environmentAccess: z.string().nullable(),
		impactLevel: z.string().nullable(),
		dataAccessedOrProcessedList: z.array(z.string()).nullable(),
		inherentRiskLevelId: numeric.nullable(),
		residualRiskLevelId: numeric.nullable(),
		inherentRiskLevel: z
			.looseObject({
				id: numeric,
				name: z.string(),
				position: numeric,
				isSystem: z.boolean(),
			})
			.optional()
			.nullable(),
		residualRiskLevel: z
			.looseObject({
				id: numeric,
				name: z.string(),
				position: numeric,
				isSystem: z.boolean(),
			})
			.optional()
			.nullable(),
		vendorTypeId: numeric.nullable(),
		customVendorType: z
			.looseObject({ id: numeric, name: z.string() })
			.optional()
			.nullable(),
		user: z
			.looseObject({
				id: numeric,
				email: z.string(),
				firstName: z.string().nullable(),
				lastName: z.string().nullable(),
				createdAt: z.string(),
				updatedAt: z.string(),
			})
			.optional()
			.nullable(),
		documents: z
			.array(
				z.looseObject({
					id: numeric,
					name: z.string(),
					createdAt: z.string(),
					updatedAt: z.string(),
					type: z.string(),
				}),
			)
			.optional()
			.nullable(),
		lastQuestionnaire: z
			.looseObject({
				vendorId: numeric,
				sendAt: z.string(),
				sentEmail: z.string(),
				file: z.string(),
				respondedAt: z.string(),
				responseId: numeric,
				isManualUpload: z.union([z.boolean(), z.enum(['true', 'false'])]),
				completedBy: z.string(),
			})
			.optional()
			.nullable(),
		latestSecurityReviews: z
			.array(
				z.looseObject({
					id: numeric,
					requestedAt: z.string(),
					reviewDeadlineAt: z.string(),
					decision: z.string().nullable(),
					title: z.string().nullable(),
					note: z.string().nullable(),
					status: z.string(),
					type: z.string(),
					createdAt: z.string(),
					updatedAt: z.string(),
					vendorId: numeric,
				}),
			)
			.optional()
			.nullable(),
		vendorRelationshipContact: z
			.looseObject({
				id: numeric,
				email: z.string(),
				firstName: z.string().nullable(),
				lastName: z.string().nullable(),
				createdAt: z.string(),
				updatedAt: z.string(),
			})
			.optional()
			.nullable(),
		reviews: z
			.array(
				z.looseObject({
					id: numeric,
					updatedAt: z.string(),
					reviewer: z.string().nullable(),
					reviewDate: z.string().nullable(),
					reportIssueDate: z.string().nullable(),
					socReport: z.string().nullable(),
					socReportType1: z.boolean(),
					socReportType2: z.boolean(),
					socType1StartDate: z.string().nullable(),
					socType1EndDate: z.string().nullable(),
					socType2StartDate: z.string().nullable(),
					socType2EndDate: z.string().nullable(),
					reportOpinion: z.string().nullable(),
					encompassBusinessNeeds: z.boolean(),
					followUpActivity: z.string().nullable(),
					hasMaterialImpact: z.boolean(),
					cpaFirm: z.string().nullable(),
					cpaProcedurePerformed: z.string().nullable(),
					subserviceOrganization: z.string().nullable(),
					subserviceOrganizationUsingInclusiveMethod: z.boolean().nullable(),
					subserviceOrganizationProcedurePerformed: z.string().nullable(),
					trustServiceCategories: z.array(
						z.looseObject({
							id: numeric,
							category: z.union([z.string(), z.number()]).nullable(),
						}),
					),
					userControls: z.array(
						z.looseObject({
							id: numeric,
							name: z.string(),
							inPlace: z.boolean(),
						}),
					),
					services: z.array(z.looseObject({ id: numeric, name: z.string() })),
					locations: z.array(
						z.looseObject({
							id: numeric,
							city: z.string(),
							stateCountry: z.string(),
						}),
					),
					findings: z.array(
						z.looseObject({ id: numeric, description: z.string() }),
					),
				}),
			)
			.optional()
			.nullable(),
		customFields: z
			.array(z.looseObject({ customFieldId: numeric, name: z.string() }))
			.optional()
			.nullable(),
		_links: z
			.looseObject({ self: z.looseObject({ href: z.string() }) })
			.optional()
			.nullable(),
		catalogProductCandidateId: numeric.nullable(),
	}),
	'vendors.delete': z.null(),
	'vendors.bulkUpdateVendors': z.looseObject({
		successCount: numeric,
		failureCount: numeric,
		data: z.array(z.looseObject({ vendorId: numeric, statusCode: numeric })),
	}),
	'discoveredVendors.delete': z.null(),
	'discoveredVendors.convertDiscoveredVendor': z.looseObject({
		id: numeric,
		name: z.string(),
		url: z.string().nullable(),
		logo: z.string().nullable(),
		source: z.string(),
		isDrataUser: z.boolean(),
		vendorId: numeric.nullable(),
		addedAt: z.string().nullable(),
		archivedAt: z.string().nullable(),
		createdAt: z.string(),
	}),
	'discoveredVendors.convertDiscoveredVendors': z.looseObject({
		data: z.array(
			z.looseObject({
				statusCode: numeric,
				data: z
					.looseObject({
						id: numeric,
						name: z.string(),
						url: z.string().nullable(),
						logo: z.string().nullable(),
						source: z.string(),
						isDrataUser: z.boolean(),
						vendorId: numeric.nullable(),
						addedAt: z.string().nullable(),
						archivedAt: z.string().nullable(),
						createdAt: z.string(),
					})
					.nullable(),
			}),
		),
	}),
	'discoveredVendors.deleteDiscoveredVendors': z.null(),
	'scopedPersonnelGroups.add': z.looseObject({
		id: numeric,
		name: z.string(),
		connectionProvider: z.string().nullable(),
	}),
	'scopedPersonnelGroups.putScopedPersonnelGroups': z.null(),
	'scopedPersonnelGroups.remove': z.null(),
	'awsConnections.list': z.union([
		z.looseObject({
			data: z.array(
				z.looseObject({
					id: numeric,
					clientAlias: z.string().nullable(),
					roleArn: z.string(),
					externalId: z.string(),
					state: z.string(),
					createdAt: z.string(),
					updatedAt: z.string(),
				}),
			),
			pagination: z.looseObject({
				cursor: z.string().nullable(),
				totalCount: numeric.optional().nullable(),
			}),
		}),
		z.strictObject({}),
	]),
	'awsConnections.create': z.looseObject({
		id: numeric,
		clientAlias: z.string().nullable(),
		roleArn: z.string(),
		externalId: z.string(),
		state: z.string(),
		createdById: numeric.optional().nullable(),
		createdAt: z.string(),
		updatedAt: z.string(),
		workspaces: z
			.array(
				z.looseObject({
					id: numeric,
					primary: z.boolean(),
					name: z.string(),
					description: z.string().nullable(),
					createdAt: z.string(),
					updatedAt: z.string(),
				}),
			)
			.optional()
			.nullable(),
	}),
	'awsConnections.get': z.looseObject({
		id: numeric,
		clientAlias: z.string().nullable(),
		roleArn: z.string(),
		externalId: z.string(),
		state: z.string(),
		createdById: numeric.optional().nullable(),
		createdAt: z.string(),
		updatedAt: z.string(),
		workspaces: z
			.array(
				z.looseObject({
					id: numeric,
					primary: z.boolean(),
					name: z.string(),
					description: z.string().nullable(),
					createdAt: z.string(),
					updatedAt: z.string(),
				}),
			)
			.optional()
			.nullable(),
	}),
	'awsConnections.update': z.looseObject({
		id: numeric,
		clientAlias: z.string().nullable(),
		roleArn: z.string(),
		externalId: z.string(),
		state: z.string(),
		createdById: numeric.optional().nullable(),
		createdAt: z.string(),
		updatedAt: z.string(),
		workspaces: z
			.array(
				z.looseObject({
					id: numeric,
					primary: z.boolean(),
					name: z.string(),
					description: z.string().nullable(),
					createdAt: z.string(),
					updatedAt: z.string(),
				}),
			)
			.optional()
			.nullable(),
	}),
	'awsConnections.delete': z.null(),
	'azureConnections.list': z.union([
		z.looseObject({
			data: z.array(
				z.looseObject({
					id: numeric,
					clientAlias: z.string().nullable(),
					tenantId: z.string(),
					applicationId: z.string(),
					subscriptionId: z.string(),
					useMicrosoftPrimaryEmail: z.boolean().nullable(),
					state: z.string(),
					createdAt: z.string(),
					updatedAt: z.string(),
				}),
			),
			pagination: z.looseObject({
				cursor: z.string().nullable(),
				totalCount: numeric.optional().nullable(),
			}),
		}),
		z.strictObject({}),
	]),
	'azureConnections.create': z.looseObject({
		id: numeric,
		clientAlias: z.string().nullable(),
		tenantId: z.string(),
		applicationId: z.string(),
		subscriptionId: z.string(),
		useMicrosoftPrimaryEmail: z.boolean().nullable(),
		state: z.string(),
		createdById: numeric.optional().nullable(),
		createdAt: z.string(),
		updatedAt: z.string(),
		workspaces: z
			.array(
				z.looseObject({
					id: numeric,
					primary: z.boolean(),
					name: z.string(),
					description: z.string().nullable(),
					createdAt: z.string(),
					updatedAt: z.string(),
				}),
			)
			.optional()
			.nullable(),
	}),
	'azureConnections.get': z.looseObject({
		id: numeric,
		clientAlias: z.string().nullable(),
		tenantId: z.string(),
		applicationId: z.string(),
		subscriptionId: z.string(),
		useMicrosoftPrimaryEmail: z.boolean().nullable(),
		state: z.string(),
		createdById: numeric.optional().nullable(),
		createdAt: z.string(),
		updatedAt: z.string(),
		workspaces: z
			.array(
				z.looseObject({
					id: numeric,
					primary: z.boolean(),
					name: z.string(),
					description: z.string().nullable(),
					createdAt: z.string(),
					updatedAt: z.string(),
				}),
			)
			.optional()
			.nullable(),
	}),
	'azureConnections.update': z.looseObject({
		id: numeric,
		clientAlias: z.string().nullable(),
		tenantId: z.string(),
		applicationId: z.string(),
		subscriptionId: z.string(),
		useMicrosoftPrimaryEmail: z.boolean().nullable(),
		state: z.string(),
		createdById: numeric.optional().nullable(),
		createdAt: z.string(),
		updatedAt: z.string(),
		workspaces: z
			.array(
				z.looseObject({
					id: numeric,
					primary: z.boolean(),
					name: z.string(),
					description: z.string().nullable(),
					createdAt: z.string(),
					updatedAt: z.string(),
				}),
			)
			.optional()
			.nullable(),
	}),
	'azureConnections.delete': z.null(),
	'gcpConnections.list': z.union([
		z.looseObject({
			data: z.array(
				z.looseObject({
					id: numeric,
					clientAlias: z.string().nullable(),
					projectId: z.string().nullable(),
					state: z.string(),
					createdAt: z.string(),
					updatedAt: z.string(),
				}),
			),
			pagination: z.looseObject({
				cursor: z.string().nullable(),
				totalCount: numeric.optional().nullable(),
			}),
		}),
		z.strictObject({}),
	]),
	'gcpConnections.create': z.looseObject({
		id: numeric,
		clientAlias: z.string().nullable(),
		projectId: z.string().nullable(),
		state: z.string(),
		createdById: numeric.optional().nullable(),
		createdAt: z.string(),
		updatedAt: z.string(),
		workspaces: z
			.array(
				z.looseObject({
					id: numeric,
					primary: z.boolean(),
					name: z.string(),
					description: z.string().nullable(),
					createdAt: z.string(),
					updatedAt: z.string(),
				}),
			)
			.optional()
			.nullable(),
	}),
	'gcpConnections.get': z.looseObject({
		id: numeric,
		clientAlias: z.string().nullable(),
		projectId: z.string().nullable(),
		state: z.string(),
		createdById: numeric.optional().nullable(),
		createdAt: z.string(),
		updatedAt: z.string(),
		workspaces: z
			.array(
				z.looseObject({
					id: numeric,
					primary: z.boolean(),
					name: z.string(),
					description: z.string().nullable(),
					createdAt: z.string(),
					updatedAt: z.string(),
				}),
			)
			.optional()
			.nullable(),
	}),
	'gcpConnections.update': z.looseObject({
		id: numeric,
		clientAlias: z.string().nullable(),
		projectId: z.string().nullable(),
		state: z.string(),
		createdById: numeric.optional().nullable(),
		createdAt: z.string(),
		updatedAt: z.string(),
		workspaces: z
			.array(
				z.looseObject({
					id: numeric,
					primary: z.boolean(),
					name: z.string(),
					description: z.string().nullable(),
					createdAt: z.string(),
					updatedAt: z.string(),
				}),
			)
			.optional()
			.nullable(),
	}),
	'gcpConnections.delete': z.null(),
	'gitlabConnections.list': z.union([
		z.looseObject({
			data: z.array(
				z.looseObject({
					id: numeric,
					clientAlias: z.string().nullable(),
					state: z.string(),
					tokenExpiresAt: z.string().nullable(),
					createdAt: z.string(),
					updatedAt: z.string(),
				}),
			),
			pagination: z.looseObject({
				cursor: z.string().nullable(),
				totalCount: numeric.optional().nullable(),
			}),
		}),
		z.strictObject({}),
	]),
	'gitlabConnections.create': z.looseObject({
		id: numeric,
		clientAlias: z.string().nullable(),
		state: z.string(),
		tokenExpiresAt: z.string().nullable(),
		createdById: numeric.optional().nullable(),
		createdAt: z.string(),
		updatedAt: z.string(),
		workspaces: z
			.array(
				z.looseObject({
					id: numeric,
					primary: z.boolean(),
					name: z.string(),
					description: z.string().nullable(),
					createdAt: z.string(),
					updatedAt: z.string(),
				}),
			)
			.optional()
			.nullable(),
	}),
	'gitlabConnections.get': z.looseObject({
		id: numeric,
		clientAlias: z.string().nullable(),
		state: z.string(),
		tokenExpiresAt: z.string().nullable(),
		createdById: numeric.optional().nullable(),
		createdAt: z.string(),
		updatedAt: z.string(),
		workspaces: z
			.array(
				z.looseObject({
					id: numeric,
					primary: z.boolean(),
					name: z.string(),
					description: z.string().nullable(),
					createdAt: z.string(),
					updatedAt: z.string(),
				}),
			)
			.optional()
			.nullable(),
	}),
	'gitlabConnections.update': z
		.looseObject({
			id: numeric,
			clientAlias: z.string().nullable(),
			state: z.string(),
			tokenExpiresAt: z.string().nullable(),
			createdById: numeric.optional().nullable(),
			createdAt: z.string(),
			updatedAt: z.string(),
			workspaces: z
				.array(
					z.looseObject({
						id: numeric,
						primary: z.boolean(),
						name: z.string(),
						description: z.string().nullable(),
						createdAt: z.string(),
						updatedAt: z.string(),
					}),
				)
				.optional()
				.nullable(),
		})
		.nullable(),
	'gitlabConnections.delete': z.null(),
};
