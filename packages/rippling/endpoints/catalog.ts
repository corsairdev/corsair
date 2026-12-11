// Generated with endpoints/operation-types.ts from Rippling's OpenAPI spec:
// one entry per operation in rippling-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { ripplingSchemaEntry } from './openapi-schema';
import { createRipplingOperation as op } from './operations';

export const ripplingEndpointsNested = {
	activityLog: {
		get: op('activityLog.get'),
		list: op('activityLog.list'),
	},
	appUsers: {
		get: op('appUsers.get'),
		list: op('appUsers.list'),
	},
	bills: {
		downloadFile: op('bills.downloadFile'),
		get: op('bills.get'),
		list: op('bills.list'),
		update: op('bills.update'),
	},
	breakPolicies: {
		get: op('breakPolicies.get'),
		list: op('breakPolicies.list'),
	},
	breakTypes: {
		get: op('breakTypes.get'),
		list: op('breakTypes.list'),
	},
	businessPartnerGroups: {
		create: op('businessPartnerGroups.create'),
		delete: op('businessPartnerGroups.delete'),
		get: op('businessPartnerGroups.get'),
		list: op('businessPartnerGroups.list'),
	},
	businessPartners: {
		create: op('businessPartners.create'),
		delete: op('businessPartners.delete'),
		get: op('businessPartners.get'),
		list: op('businessPartners.list'),
	},
	businessStructurePaths: {
		create: op('businessStructurePaths.create'),
		delete: op('businessStructurePaths.delete'),
		get: op('businessStructurePaths.get'),
		list: op('businessStructurePaths.list'),
	},
	candidateApplications: {
		list: op('candidateApplications.list'),
	},
	candidates: {
		list: op('candidates.list'),
	},
	cardTransactions: {
		downloadFile: op('cardTransactions.downloadFile'),
		get: op('cardTransactions.get'),
		list: op('cardTransactions.list'),
		update: op('cardTransactions.update'),
		uploadAttachment: op('cardTransactions.uploadAttachment'),
		uploadReceipt: op('cardTransactions.uploadReceipt'),
	},
	companies: {
		list: op('companies.list'),
	},
	companyLegalEntities: {
		get: op('companyLegalEntities.get'),
		list: op('companyLegalEntities.list'),
	},
	companyLegalEntityWorkers: {
		get: op('companyLegalEntityWorkers.get'),
		list: op('companyLegalEntityWorkers.list'),
	},
	compensationBandsDetails: {
		get: op('compensationBandsDetails.get'),
		list: op('compensationBandsDetails.list'),
	},
	compensations: {
		get: op('compensations.get'),
		list: op('compensations.list'),
	},
	customFields: {
		list: op('customFields.list'),
	},
	customObjectComments: {
		checkMentionAccess: op('customObjectComments.checkMentionAccess'),
		create: op('customObjectComments.create'),
		delete: op('customObjectComments.delete'),
		get: op('customObjectComments.get'),
		getReadState: op('customObjectComments.getReadState'),
		list: op('customObjectComments.list'),
		markRead: op('customObjectComments.markRead'),
		update: op('customObjectComments.update'),
	},
	customObjectFields: {
		create: op('customObjectFields.create'),
		delete: op('customObjectFields.delete'),
		get: op('customObjectFields.get'),
		list: op('customObjectFields.list'),
		update: op('customObjectFields.update'),
	},
	customObjectRecords: {
		bulkDelete: op('customObjectRecords.bulkDelete'),
		bulkUpdate: op('customObjectRecords.bulkUpdate'),
		bulkUpsert: op('customObjectRecords.bulkUpsert'),
		delete: op('customObjectRecords.delete'),
		get: op('customObjectRecords.get'),
		getByExternalId: op('customObjectRecords.getByExternalId'),
		list: op('customObjectRecords.list'),
		listHistory: op('customObjectRecords.listHistory'),
		query: op('customObjectRecords.query'),
		update: op('customObjectRecords.update'),
		upsert: op('customObjectRecords.upsert'),
	},
	customObjects: {
		create: op('customObjects.create'),
		delete: op('customObjects.delete'),
		get: op('customObjects.get'),
		list: op('customObjects.list'),
		update: op('customObjects.update'),
	},
	customSettings: {
		create: op('customSettings.create'),
		delete: op('customSettings.delete'),
		get: op('customSettings.get'),
		list: op('customSettings.list'),
		update: op('customSettings.update'),
	},
	departments: {
		create: op('departments.create'),
		get: op('departments.get'),
		list: op('departments.list'),
		update: op('departments.update'),
	},
	deviceOrders: {
		get: op('deviceOrders.get'),
		list: op('deviceOrders.list'),
	},
	devices: {
		get: op('devices.get'),
		list: op('devices.list'),
	},
	draftHires: {
		create: op('draftHires.create'),
	},
	draftTransitions: {
		create: op('draftTransitions.create'),
		get: op('draftTransitions.get'),
	},
	employeeDocuments: {
		create: op('employeeDocuments.create'),
	},
	employmentTypes: {
		get: op('employmentTypes.get'),
		list: op('employmentTypes.list'),
	},
	entitlements: {
		list: op('entitlements.list'),
	},
	files: {
		download: op('files.download'),
		get: op('files.get'),
		upload: op('files.upload'),
	},
	financeCategories: {
		get: op('financeCategories.get'),
		list: op('financeCategories.list'),
	},
	financeVendors: {
		get: op('financeVendors.get'),
		list: op('financeVendors.list'),
	},
	functionDeployments: {
		create: op('functionDeployments.create'),
		get: op('functionDeployments.get'),
		list: op('functionDeployments.list'),
		listLogs: op('functionDeployments.listLogs'),
	},
	functionExecutions: {
		create: op('functionExecutions.create'),
		get: op('functionExecutions.get'),
		list: op('functionExecutions.list'),
		listLogs: op('functionExecutions.listLogs'),
	},
	functions: {
		create: op('functions.create'),
		createDevBundle: op('functions.createDevBundle'),
		delete: op('functions.delete'),
		get: op('functions.get'),
		list: op('functions.list'),
		update: op('functions.update'),
	},
	headcountPositions: {
		get: op('headcountPositions.get'),
		list: op('headcountPositions.list'),
	},
	headcountPriorities: {
		get: op('headcountPriorities.get'),
		list: op('headcountPriorities.list'),
	},
	jobAssignments: {
		create: op('jobAssignments.create'),
		delete: op('jobAssignments.delete'),
		get: op('jobAssignments.get'),
		list: op('jobAssignments.list'),
		listChangeLog: op('jobAssignments.listChangeLog'),
		update: op('jobAssignments.update'),
	},
	jobCodes: {
		create: op('jobCodes.create'),
		delete: op('jobCodes.delete'),
		get: op('jobCodes.get'),
		list: op('jobCodes.list'),
		listChangeLog: op('jobCodes.listChangeLog'),
		update: op('jobCodes.update'),
	},
	jobDimensions: {
		create: op('jobDimensions.create'),
		delete: op('jobDimensions.delete'),
		get: op('jobDimensions.get'),
		list: op('jobDimensions.list'),
		update: op('jobDimensions.update'),
	},
	jobFunctions: {
		get: op('jobFunctions.get'),
		list: op('jobFunctions.list'),
	},
	jobPayRateExceptions: {
		get: op('jobPayRateExceptions.get'),
		list: op('jobPayRateExceptions.list'),
		listChangeLog: op('jobPayRateExceptions.listChangeLog'),
	},
	jobRequisitions: {
		create: op('jobRequisitions.create'),
		get: op('jobRequisitions.get'),
		list: op('jobRequisitions.list'),
	},
	kioskBadges: {
		create: op('kioskBadges.create'),
		delete: op('kioskBadges.delete'),
		get: op('kioskBadges.get'),
		list: op('kioskBadges.list'),
		update: op('kioskBadges.update'),
	},
	leaveAccruals: {
		create: op('leaveAccruals.create'),
		get: op('leaveAccruals.get'),
		list: op('leaveAccruals.list'),
	},
	leaveBalances: {
		get: op('leaveBalances.get'),
		list: op('leaveBalances.list'),
	},
	leaveRequests: {
		create: op('leaveRequests.create'),
		get: op('leaveRequests.get'),
		list: op('leaveRequests.list'),
		update: op('leaveRequests.update'),
	},
	leaveTypes: {
		get: op('leaveTypes.get'),
		list: op('leaveTypes.list'),
	},
	legalEntities: {
		get: op('legalEntities.get'),
		list: op('legalEntities.list'),
	},
	levels: {
		create: op('levels.create'),
		delete: op('levels.delete'),
		get: op('levels.get'),
		list: op('levels.list'),
		update: op('levels.update'),
	},
	locationFactors: {
		get: op('locationFactors.get'),
		list: op('locationFactors.list'),
	},
	mcpListings: {
		createLogoUpload: op('mcpListings.createLogoUpload'),
		deleteDraft: op('mcpListings.deleteDraft'),
		updateConfiguration: op('mcpListings.updateConfiguration'),
		verifyDomain: op('mcpListings.verifyDomain'),
	},
	objectCategories: {
		create: op('objectCategories.create'),
		delete: op('objectCategories.delete'),
		get: op('objectCategories.get'),
		list: op('objectCategories.list'),
		update: op('objectCategories.update'),
	},
	objectSchemas: {
		describe: op('objectSchemas.describe'),
		getRecord: op('objectSchemas.getRecord'),
		list: op('objectSchemas.list'),
		listRecords: op('objectSchemas.listRecords'),
	},
	reimbursements: {
		downloadFile: op('reimbursements.downloadFile'),
		get: op('reimbursements.get'),
		list: op('reimbursements.list'),
		update: op('reimbursements.update'),
		uploadAttachment: op('reimbursements.uploadAttachment'),
		uploadReceipt: op('reimbursements.uploadReceipt'),
	},
	scheduledJobAssignments: {
		delete: op('scheduledJobAssignments.delete'),
		get: op('scheduledJobAssignments.get'),
		list: op('scheduledJobAssignments.list'),
	},
	schedules: {
		create: op('schedules.create'),
		get: op('schedules.get'),
		list: op('schedules.list'),
		update: op('schedules.update'),
	},
	shiftAssignments: {
		create: op('shiftAssignments.create'),
		get: op('shiftAssignments.get'),
		list: op('shiftAssignments.list'),
		update: op('shiftAssignments.update'),
		updateCustomFields: op('shiftAssignments.updateCustomFields'),
	},
	shiftInputs: {
		create: op('shiftInputs.create'),
		delete: op('shiftInputs.delete'),
		get: op('shiftInputs.get'),
		list: op('shiftInputs.list'),
		update: op('shiftInputs.update'),
	},
	sites: {
		applyFileOperations: op('sites.applyFileOperations'),
		create: op('sites.create'),
		delete: op('sites.delete'),
		downloadFile: op('sites.downloadFile'),
		get: op('sites.get'),
		list: op('sites.list'),
		listFiles: op('sites.listFiles'),
		presignUploadBatch: op('sites.presignUploadBatch'),
		update: op('sites.update'),
	},
	softwareDeployments: {
		create: op('softwareDeployments.create'),
		delete: op('softwareDeployments.delete'),
		get: op('softwareDeployments.get'),
		list: op('softwareDeployments.list'),
		update: op('softwareDeployments.update'),
	},
	ssoMe: {
		get: op('ssoMe.get'),
	},
	supergroupExclusionMembers: {
		list: op('supergroupExclusionMembers.list'),
		update: op('supergroupExclusionMembers.update'),
	},
	supergroupInclusionMembers: {
		list: op('supergroupInclusionMembers.list'),
		update: op('supergroupInclusionMembers.update'),
	},
	supergroupMembers: {
		list: op('supergroupMembers.list'),
	},
	supergroups: {
		get: op('supergroups.get'),
		list: op('supergroups.list'),
	},
	teams: {
		create: op('teams.create'),
		delete: op('teams.delete'),
		get: op('teams.get'),
		list: op('teams.list'),
		update: op('teams.update'),
	},
	timeCards: {
		get: op('timeCards.get'),
		list: op('timeCards.list'),
	},
	timeEntries: {
		create: op('timeEntries.create'),
		delete: op('timeEntries.delete'),
		get: op('timeEntries.get'),
		list: op('timeEntries.list'),
		update: op('timeEntries.update'),
	},
	titles: {
		create: op('titles.create'),
		delete: op('titles.delete'),
		get: op('titles.get'),
		list: op('titles.list'),
		update: op('titles.update'),
	},
	tracks: {
		create: op('tracks.create'),
		delete: op('tracks.delete'),
		get: op('tracks.get'),
		list: op('tracks.list'),
		update: op('tracks.update'),
	},
	unassignedShifts: {
		assign: op('unassignedShifts.assign'),
		create: op('unassignedShifts.create'),
		get: op('unassignedShifts.get'),
		list: op('unassignedShifts.list'),
		update: op('unassignedShifts.update'),
		updateCustomFields: op('unassignedShifts.updateCustomFields'),
	},
	users: {
		get: op('users.get'),
		list: op('users.list'),
	},
	workLocations: {
		create: op('workLocations.create'),
		delete: op('workLocations.delete'),
		get: op('workLocations.get'),
		list: op('workLocations.list'),
		update: op('workLocations.update'),
	},
	workerTimeSplits: {
		create: op('workerTimeSplits.create'),
		delete: op('workerTimeSplits.delete'),
		get: op('workerTimeSplits.get'),
		list: op('workerTimeSplits.list'),
		update: op('workerTimeSplits.update'),
	},
	workers: {
		get: op('workers.get'),
		list: op('workers.list'),
		search: op('workers.search'),
	},
	workflowExecutions: {
		create: op('workflowExecutions.create'),
		get: op('workflowExecutions.get'),
	},
	workflows: {
		create: op('workflows.create'),
		delete: op('workflows.delete'),
		get: op('workflows.get'),
		list: op('workflows.list'),
		update: op('workflows.update'),
	},
} as const;

export const ripplingEndpointSchemas = {
	'activityLog.get': ripplingSchemaEntry('activityLog.get'),
	'activityLog.list': ripplingSchemaEntry('activityLog.list'),
	'appUsers.get': ripplingSchemaEntry('appUsers.get'),
	'appUsers.list': ripplingSchemaEntry('appUsers.list'),
	'bills.downloadFile': ripplingSchemaEntry('bills.downloadFile'),
	'bills.get': ripplingSchemaEntry('bills.get'),
	'bills.list': ripplingSchemaEntry('bills.list'),
	'bills.update': ripplingSchemaEntry('bills.update'),
	'breakPolicies.get': ripplingSchemaEntry('breakPolicies.get'),
	'breakPolicies.list': ripplingSchemaEntry('breakPolicies.list'),
	'breakTypes.get': ripplingSchemaEntry('breakTypes.get'),
	'breakTypes.list': ripplingSchemaEntry('breakTypes.list'),
	'businessPartnerGroups.create': ripplingSchemaEntry(
		'businessPartnerGroups.create',
	),
	'businessPartnerGroups.delete': ripplingSchemaEntry(
		'businessPartnerGroups.delete',
	),
	'businessPartnerGroups.get': ripplingSchemaEntry('businessPartnerGroups.get'),
	'businessPartnerGroups.list': ripplingSchemaEntry(
		'businessPartnerGroups.list',
	),
	'businessPartners.create': ripplingSchemaEntry('businessPartners.create'),
	'businessPartners.delete': ripplingSchemaEntry('businessPartners.delete'),
	'businessPartners.get': ripplingSchemaEntry('businessPartners.get'),
	'businessPartners.list': ripplingSchemaEntry('businessPartners.list'),
	'businessStructurePaths.create': ripplingSchemaEntry(
		'businessStructurePaths.create',
	),
	'businessStructurePaths.delete': ripplingSchemaEntry(
		'businessStructurePaths.delete',
	),
	'businessStructurePaths.get': ripplingSchemaEntry(
		'businessStructurePaths.get',
	),
	'businessStructurePaths.list': ripplingSchemaEntry(
		'businessStructurePaths.list',
	),
	'candidateApplications.list': ripplingSchemaEntry(
		'candidateApplications.list',
	),
	'candidates.list': ripplingSchemaEntry('candidates.list'),
	'cardTransactions.downloadFile': ripplingSchemaEntry(
		'cardTransactions.downloadFile',
	),
	'cardTransactions.get': ripplingSchemaEntry('cardTransactions.get'),
	'cardTransactions.list': ripplingSchemaEntry('cardTransactions.list'),
	'cardTransactions.update': ripplingSchemaEntry('cardTransactions.update'),
	'cardTransactions.uploadAttachment': ripplingSchemaEntry(
		'cardTransactions.uploadAttachment',
	),
	'cardTransactions.uploadReceipt': ripplingSchemaEntry(
		'cardTransactions.uploadReceipt',
	),
	'companies.list': ripplingSchemaEntry('companies.list'),
	'companyLegalEntities.get': ripplingSchemaEntry('companyLegalEntities.get'),
	'companyLegalEntities.list': ripplingSchemaEntry('companyLegalEntities.list'),
	'companyLegalEntityWorkers.get': ripplingSchemaEntry(
		'companyLegalEntityWorkers.get',
	),
	'companyLegalEntityWorkers.list': ripplingSchemaEntry(
		'companyLegalEntityWorkers.list',
	),
	'compensationBandsDetails.get': ripplingSchemaEntry(
		'compensationBandsDetails.get',
	),
	'compensationBandsDetails.list': ripplingSchemaEntry(
		'compensationBandsDetails.list',
	),
	'compensations.get': ripplingSchemaEntry('compensations.get'),
	'compensations.list': ripplingSchemaEntry('compensations.list'),
	'customFields.list': ripplingSchemaEntry('customFields.list'),
	'customObjectComments.checkMentionAccess': ripplingSchemaEntry(
		'customObjectComments.checkMentionAccess',
	),
	'customObjectComments.create': ripplingSchemaEntry(
		'customObjectComments.create',
	),
	'customObjectComments.delete': ripplingSchemaEntry(
		'customObjectComments.delete',
	),
	'customObjectComments.get': ripplingSchemaEntry('customObjectComments.get'),
	'customObjectComments.getReadState': ripplingSchemaEntry(
		'customObjectComments.getReadState',
	),
	'customObjectComments.list': ripplingSchemaEntry('customObjectComments.list'),
	'customObjectComments.markRead': ripplingSchemaEntry(
		'customObjectComments.markRead',
	),
	'customObjectComments.update': ripplingSchemaEntry(
		'customObjectComments.update',
	),
	'customObjectFields.create': ripplingSchemaEntry('customObjectFields.create'),
	'customObjectFields.delete': ripplingSchemaEntry('customObjectFields.delete'),
	'customObjectFields.get': ripplingSchemaEntry('customObjectFields.get'),
	'customObjectFields.list': ripplingSchemaEntry('customObjectFields.list'),
	'customObjectFields.update': ripplingSchemaEntry('customObjectFields.update'),
	'customObjectRecords.bulkDelete': ripplingSchemaEntry(
		'customObjectRecords.bulkDelete',
	),
	'customObjectRecords.bulkUpdate': ripplingSchemaEntry(
		'customObjectRecords.bulkUpdate',
	),
	'customObjectRecords.bulkUpsert': ripplingSchemaEntry(
		'customObjectRecords.bulkUpsert',
	),
	'customObjectRecords.delete': ripplingSchemaEntry(
		'customObjectRecords.delete',
	),
	'customObjectRecords.get': ripplingSchemaEntry('customObjectRecords.get'),
	'customObjectRecords.getByExternalId': ripplingSchemaEntry(
		'customObjectRecords.getByExternalId',
	),
	'customObjectRecords.list': ripplingSchemaEntry('customObjectRecords.list'),
	'customObjectRecords.listHistory': ripplingSchemaEntry(
		'customObjectRecords.listHistory',
	),
	'customObjectRecords.query': ripplingSchemaEntry('customObjectRecords.query'),
	'customObjectRecords.update': ripplingSchemaEntry(
		'customObjectRecords.update',
	),
	'customObjectRecords.upsert': ripplingSchemaEntry(
		'customObjectRecords.upsert',
	),
	'customObjects.create': ripplingSchemaEntry('customObjects.create'),
	'customObjects.delete': ripplingSchemaEntry('customObjects.delete'),
	'customObjects.get': ripplingSchemaEntry('customObjects.get'),
	'customObjects.list': ripplingSchemaEntry('customObjects.list'),
	'customObjects.update': ripplingSchemaEntry('customObjects.update'),
	'customSettings.create': ripplingSchemaEntry('customSettings.create'),
	'customSettings.delete': ripplingSchemaEntry('customSettings.delete'),
	'customSettings.get': ripplingSchemaEntry('customSettings.get'),
	'customSettings.list': ripplingSchemaEntry('customSettings.list'),
	'customSettings.update': ripplingSchemaEntry('customSettings.update'),
	'departments.create': ripplingSchemaEntry('departments.create'),
	'departments.get': ripplingSchemaEntry('departments.get'),
	'departments.list': ripplingSchemaEntry('departments.list'),
	'departments.update': ripplingSchemaEntry('departments.update'),
	'deviceOrders.get': ripplingSchemaEntry('deviceOrders.get'),
	'deviceOrders.list': ripplingSchemaEntry('deviceOrders.list'),
	'devices.get': ripplingSchemaEntry('devices.get'),
	'devices.list': ripplingSchemaEntry('devices.list'),
	'draftHires.create': ripplingSchemaEntry('draftHires.create'),
	'draftTransitions.create': ripplingSchemaEntry('draftTransitions.create'),
	'draftTransitions.get': ripplingSchemaEntry('draftTransitions.get'),
	'employeeDocuments.create': ripplingSchemaEntry('employeeDocuments.create'),
	'employmentTypes.get': ripplingSchemaEntry('employmentTypes.get'),
	'employmentTypes.list': ripplingSchemaEntry('employmentTypes.list'),
	'entitlements.list': ripplingSchemaEntry('entitlements.list'),
	'files.download': ripplingSchemaEntry('files.download'),
	'files.get': ripplingSchemaEntry('files.get'),
	'files.upload': ripplingSchemaEntry('files.upload'),
	'financeCategories.get': ripplingSchemaEntry('financeCategories.get'),
	'financeCategories.list': ripplingSchemaEntry('financeCategories.list'),
	'financeVendors.get': ripplingSchemaEntry('financeVendors.get'),
	'financeVendors.list': ripplingSchemaEntry('financeVendors.list'),
	'functionDeployments.create': ripplingSchemaEntry(
		'functionDeployments.create',
	),
	'functionDeployments.get': ripplingSchemaEntry('functionDeployments.get'),
	'functionDeployments.list': ripplingSchemaEntry('functionDeployments.list'),
	'functionDeployments.listLogs': ripplingSchemaEntry(
		'functionDeployments.listLogs',
	),
	'functionExecutions.create': ripplingSchemaEntry('functionExecutions.create'),
	'functionExecutions.get': ripplingSchemaEntry('functionExecutions.get'),
	'functionExecutions.list': ripplingSchemaEntry('functionExecutions.list'),
	'functionExecutions.listLogs': ripplingSchemaEntry(
		'functionExecutions.listLogs',
	),
	'functions.create': ripplingSchemaEntry('functions.create'),
	'functions.createDevBundle': ripplingSchemaEntry('functions.createDevBundle'),
	'functions.delete': ripplingSchemaEntry('functions.delete'),
	'functions.get': ripplingSchemaEntry('functions.get'),
	'functions.list': ripplingSchemaEntry('functions.list'),
	'functions.update': ripplingSchemaEntry('functions.update'),
	'headcountPositions.get': ripplingSchemaEntry('headcountPositions.get'),
	'headcountPositions.list': ripplingSchemaEntry('headcountPositions.list'),
	'headcountPriorities.get': ripplingSchemaEntry('headcountPriorities.get'),
	'headcountPriorities.list': ripplingSchemaEntry('headcountPriorities.list'),
	'jobAssignments.create': ripplingSchemaEntry('jobAssignments.create'),
	'jobAssignments.delete': ripplingSchemaEntry('jobAssignments.delete'),
	'jobAssignments.get': ripplingSchemaEntry('jobAssignments.get'),
	'jobAssignments.list': ripplingSchemaEntry('jobAssignments.list'),
	'jobAssignments.listChangeLog': ripplingSchemaEntry(
		'jobAssignments.listChangeLog',
	),
	'jobAssignments.update': ripplingSchemaEntry('jobAssignments.update'),
	'jobCodes.create': ripplingSchemaEntry('jobCodes.create'),
	'jobCodes.delete': ripplingSchemaEntry('jobCodes.delete'),
	'jobCodes.get': ripplingSchemaEntry('jobCodes.get'),
	'jobCodes.list': ripplingSchemaEntry('jobCodes.list'),
	'jobCodes.listChangeLog': ripplingSchemaEntry('jobCodes.listChangeLog'),
	'jobCodes.update': ripplingSchemaEntry('jobCodes.update'),
	'jobDimensions.create': ripplingSchemaEntry('jobDimensions.create'),
	'jobDimensions.delete': ripplingSchemaEntry('jobDimensions.delete'),
	'jobDimensions.get': ripplingSchemaEntry('jobDimensions.get'),
	'jobDimensions.list': ripplingSchemaEntry('jobDimensions.list'),
	'jobDimensions.update': ripplingSchemaEntry('jobDimensions.update'),
	'jobFunctions.get': ripplingSchemaEntry('jobFunctions.get'),
	'jobFunctions.list': ripplingSchemaEntry('jobFunctions.list'),
	'jobPayRateExceptions.get': ripplingSchemaEntry('jobPayRateExceptions.get'),
	'jobPayRateExceptions.list': ripplingSchemaEntry('jobPayRateExceptions.list'),
	'jobPayRateExceptions.listChangeLog': ripplingSchemaEntry(
		'jobPayRateExceptions.listChangeLog',
	),
	'jobRequisitions.create': ripplingSchemaEntry('jobRequisitions.create'),
	'jobRequisitions.get': ripplingSchemaEntry('jobRequisitions.get'),
	'jobRequisitions.list': ripplingSchemaEntry('jobRequisitions.list'),
	'kioskBadges.create': ripplingSchemaEntry('kioskBadges.create'),
	'kioskBadges.delete': ripplingSchemaEntry('kioskBadges.delete'),
	'kioskBadges.get': ripplingSchemaEntry('kioskBadges.get'),
	'kioskBadges.list': ripplingSchemaEntry('kioskBadges.list'),
	'kioskBadges.update': ripplingSchemaEntry('kioskBadges.update'),
	'leaveAccruals.create': ripplingSchemaEntry('leaveAccruals.create'),
	'leaveAccruals.get': ripplingSchemaEntry('leaveAccruals.get'),
	'leaveAccruals.list': ripplingSchemaEntry('leaveAccruals.list'),
	'leaveBalances.get': ripplingSchemaEntry('leaveBalances.get'),
	'leaveBalances.list': ripplingSchemaEntry('leaveBalances.list'),
	'leaveRequests.create': ripplingSchemaEntry('leaveRequests.create'),
	'leaveRequests.get': ripplingSchemaEntry('leaveRequests.get'),
	'leaveRequests.list': ripplingSchemaEntry('leaveRequests.list'),
	'leaveRequests.update': ripplingSchemaEntry('leaveRequests.update'),
	'leaveTypes.get': ripplingSchemaEntry('leaveTypes.get'),
	'leaveTypes.list': ripplingSchemaEntry('leaveTypes.list'),
	'legalEntities.get': ripplingSchemaEntry('legalEntities.get'),
	'legalEntities.list': ripplingSchemaEntry('legalEntities.list'),
	'levels.create': ripplingSchemaEntry('levels.create'),
	'levels.delete': ripplingSchemaEntry('levels.delete'),
	'levels.get': ripplingSchemaEntry('levels.get'),
	'levels.list': ripplingSchemaEntry('levels.list'),
	'levels.update': ripplingSchemaEntry('levels.update'),
	'locationFactors.get': ripplingSchemaEntry('locationFactors.get'),
	'locationFactors.list': ripplingSchemaEntry('locationFactors.list'),
	'mcpListings.createLogoUpload': ripplingSchemaEntry(
		'mcpListings.createLogoUpload',
	),
	'mcpListings.deleteDraft': ripplingSchemaEntry('mcpListings.deleteDraft'),
	'mcpListings.updateConfiguration': ripplingSchemaEntry(
		'mcpListings.updateConfiguration',
	),
	'mcpListings.verifyDomain': ripplingSchemaEntry('mcpListings.verifyDomain'),
	'objectCategories.create': ripplingSchemaEntry('objectCategories.create'),
	'objectCategories.delete': ripplingSchemaEntry('objectCategories.delete'),
	'objectCategories.get': ripplingSchemaEntry('objectCategories.get'),
	'objectCategories.list': ripplingSchemaEntry('objectCategories.list'),
	'objectCategories.update': ripplingSchemaEntry('objectCategories.update'),
	'objectSchemas.describe': ripplingSchemaEntry('objectSchemas.describe'),
	'objectSchemas.getRecord': ripplingSchemaEntry('objectSchemas.getRecord'),
	'objectSchemas.list': ripplingSchemaEntry('objectSchemas.list'),
	'objectSchemas.listRecords': ripplingSchemaEntry('objectSchemas.listRecords'),
	'reimbursements.downloadFile': ripplingSchemaEntry(
		'reimbursements.downloadFile',
	),
	'reimbursements.get': ripplingSchemaEntry('reimbursements.get'),
	'reimbursements.list': ripplingSchemaEntry('reimbursements.list'),
	'reimbursements.update': ripplingSchemaEntry('reimbursements.update'),
	'reimbursements.uploadAttachment': ripplingSchemaEntry(
		'reimbursements.uploadAttachment',
	),
	'reimbursements.uploadReceipt': ripplingSchemaEntry(
		'reimbursements.uploadReceipt',
	),
	'scheduledJobAssignments.delete': ripplingSchemaEntry(
		'scheduledJobAssignments.delete',
	),
	'scheduledJobAssignments.get': ripplingSchemaEntry(
		'scheduledJobAssignments.get',
	),
	'scheduledJobAssignments.list': ripplingSchemaEntry(
		'scheduledJobAssignments.list',
	),
	'schedules.create': ripplingSchemaEntry('schedules.create'),
	'schedules.get': ripplingSchemaEntry('schedules.get'),
	'schedules.list': ripplingSchemaEntry('schedules.list'),
	'schedules.update': ripplingSchemaEntry('schedules.update'),
	'shiftAssignments.create': ripplingSchemaEntry('shiftAssignments.create'),
	'shiftAssignments.get': ripplingSchemaEntry('shiftAssignments.get'),
	'shiftAssignments.list': ripplingSchemaEntry('shiftAssignments.list'),
	'shiftAssignments.update': ripplingSchemaEntry('shiftAssignments.update'),
	'shiftAssignments.updateCustomFields': ripplingSchemaEntry(
		'shiftAssignments.updateCustomFields',
	),
	'shiftInputs.create': ripplingSchemaEntry('shiftInputs.create'),
	'shiftInputs.delete': ripplingSchemaEntry('shiftInputs.delete'),
	'shiftInputs.get': ripplingSchemaEntry('shiftInputs.get'),
	'shiftInputs.list': ripplingSchemaEntry('shiftInputs.list'),
	'shiftInputs.update': ripplingSchemaEntry('shiftInputs.update'),
	'sites.applyFileOperations': ripplingSchemaEntry('sites.applyFileOperations'),
	'sites.create': ripplingSchemaEntry('sites.create'),
	'sites.delete': ripplingSchemaEntry('sites.delete'),
	'sites.downloadFile': ripplingSchemaEntry('sites.downloadFile'),
	'sites.get': ripplingSchemaEntry('sites.get'),
	'sites.list': ripplingSchemaEntry('sites.list'),
	'sites.listFiles': ripplingSchemaEntry('sites.listFiles'),
	'sites.presignUploadBatch': ripplingSchemaEntry('sites.presignUploadBatch'),
	'sites.update': ripplingSchemaEntry('sites.update'),
	'softwareDeployments.create': ripplingSchemaEntry(
		'softwareDeployments.create',
	),
	'softwareDeployments.delete': ripplingSchemaEntry(
		'softwareDeployments.delete',
	),
	'softwareDeployments.get': ripplingSchemaEntry('softwareDeployments.get'),
	'softwareDeployments.list': ripplingSchemaEntry('softwareDeployments.list'),
	'softwareDeployments.update': ripplingSchemaEntry(
		'softwareDeployments.update',
	),
	'ssoMe.get': ripplingSchemaEntry('ssoMe.get'),
	'supergroupExclusionMembers.list': ripplingSchemaEntry(
		'supergroupExclusionMembers.list',
	),
	'supergroupExclusionMembers.update': ripplingSchemaEntry(
		'supergroupExclusionMembers.update',
	),
	'supergroupInclusionMembers.list': ripplingSchemaEntry(
		'supergroupInclusionMembers.list',
	),
	'supergroupInclusionMembers.update': ripplingSchemaEntry(
		'supergroupInclusionMembers.update',
	),
	'supergroupMembers.list': ripplingSchemaEntry('supergroupMembers.list'),
	'supergroups.get': ripplingSchemaEntry('supergroups.get'),
	'supergroups.list': ripplingSchemaEntry('supergroups.list'),
	'teams.create': ripplingSchemaEntry('teams.create'),
	'teams.delete': ripplingSchemaEntry('teams.delete'),
	'teams.get': ripplingSchemaEntry('teams.get'),
	'teams.list': ripplingSchemaEntry('teams.list'),
	'teams.update': ripplingSchemaEntry('teams.update'),
	'timeCards.get': ripplingSchemaEntry('timeCards.get'),
	'timeCards.list': ripplingSchemaEntry('timeCards.list'),
	'timeEntries.create': ripplingSchemaEntry('timeEntries.create'),
	'timeEntries.delete': ripplingSchemaEntry('timeEntries.delete'),
	'timeEntries.get': ripplingSchemaEntry('timeEntries.get'),
	'timeEntries.list': ripplingSchemaEntry('timeEntries.list'),
	'timeEntries.update': ripplingSchemaEntry('timeEntries.update'),
	'titles.create': ripplingSchemaEntry('titles.create'),
	'titles.delete': ripplingSchemaEntry('titles.delete'),
	'titles.get': ripplingSchemaEntry('titles.get'),
	'titles.list': ripplingSchemaEntry('titles.list'),
	'titles.update': ripplingSchemaEntry('titles.update'),
	'tracks.create': ripplingSchemaEntry('tracks.create'),
	'tracks.delete': ripplingSchemaEntry('tracks.delete'),
	'tracks.get': ripplingSchemaEntry('tracks.get'),
	'tracks.list': ripplingSchemaEntry('tracks.list'),
	'tracks.update': ripplingSchemaEntry('tracks.update'),
	'unassignedShifts.assign': ripplingSchemaEntry('unassignedShifts.assign'),
	'unassignedShifts.create': ripplingSchemaEntry('unassignedShifts.create'),
	'unassignedShifts.get': ripplingSchemaEntry('unassignedShifts.get'),
	'unassignedShifts.list': ripplingSchemaEntry('unassignedShifts.list'),
	'unassignedShifts.update': ripplingSchemaEntry('unassignedShifts.update'),
	'unassignedShifts.updateCustomFields': ripplingSchemaEntry(
		'unassignedShifts.updateCustomFields',
	),
	'users.get': ripplingSchemaEntry('users.get'),
	'users.list': ripplingSchemaEntry('users.list'),
	'workLocations.create': ripplingSchemaEntry('workLocations.create'),
	'workLocations.delete': ripplingSchemaEntry('workLocations.delete'),
	'workLocations.get': ripplingSchemaEntry('workLocations.get'),
	'workLocations.list': ripplingSchemaEntry('workLocations.list'),
	'workLocations.update': ripplingSchemaEntry('workLocations.update'),
	'workerTimeSplits.create': ripplingSchemaEntry('workerTimeSplits.create'),
	'workerTimeSplits.delete': ripplingSchemaEntry('workerTimeSplits.delete'),
	'workerTimeSplits.get': ripplingSchemaEntry('workerTimeSplits.get'),
	'workerTimeSplits.list': ripplingSchemaEntry('workerTimeSplits.list'),
	'workerTimeSplits.update': ripplingSchemaEntry('workerTimeSplits.update'),
	'workers.get': ripplingSchemaEntry('workers.get'),
	'workers.list': ripplingSchemaEntry('workers.list'),
	'workers.search': ripplingSchemaEntry('workers.search'),
	'workflowExecutions.create': ripplingSchemaEntry('workflowExecutions.create'),
	'workflowExecutions.get': ripplingSchemaEntry('workflowExecutions.get'),
	'workflows.create': ripplingSchemaEntry('workflows.create'),
	'workflows.delete': ripplingSchemaEntry('workflows.delete'),
	'workflows.get': ripplingSchemaEntry('workflows.get'),
	'workflows.list': ripplingSchemaEntry('workflows.list'),
	'workflows.update': ripplingSchemaEntry('workflows.update'),
} satisfies RequiredPluginEndpointSchemas<typeof ripplingEndpointsNested>;

export const ripplingEndpointMeta = {
	'activityLog.get': {
		riskLevel: 'read',
		description:
			'Retrieves one Activity Log event from the same 90-day visibility set as the list endpoint. Full admins and Activity Log admins can retrieve company-wide events; other admins can retrieve only events for app installations they fully administer. An admin with no administered app installation receives 403. An ID outside that visibility set, including an event for an installation the caller does not administer, returns 404. Rippling scope: activity-log.read.',
	},
	'activityLog.list': {
		riskLevel: 'read',
		description:
			'Lists only Activity Log events retained from the last 90 days that are visible to the caller. Linked child events are omitted. An occurred_at filter before the retention window returns an empty page, not older history. Full admins and Activity Log admins see company-wide events; other admins see only events for app installations they fully administer. A caller with no administered app installation receives 403. The targets.id filter does not match GROUP or SPOKE_USER targets. - Requires one of: `Activity Log Platform API`, `API Tier 1`. Rippling scope: activity-log.read.',
	},
	'appUsers.get': {
		riskLevel: 'read',
		description:
			'Retrieve a specific app user. Rippling scope: app-users.read.',
	},
	'appUsers.list': {
		riskLevel: 'read',
		description: 'A list of app users. Rippling scope: app-users.read.',
	},
	'bills.downloadFile': {
		riskLevel: 'read',
		description:
			'Reads the bill and returns its invoice file, or one of its other attachments with `attachment_index`. The plugin downloads the file from the link Rippling answers with and returns the file, never the link. Rippling scope: bills.read.',
	},
	'bills.get': {
		riskLevel: 'read',
		description:
			'Retrieve a specific bill. Expandable fields: `worker`, `vendor`, `submitter`. File links are left out of the answer; bills.downloadFile returns the invoice or an attachment. Rippling scope: bills.read.',
	},
	'bills.list': {
		riskLevel: 'read',
		description:
			'A list of bills. File links are left out of the answer; bills.downloadFile returns the invoice or an attachment. Rippling scope: bills.read.',
	},
	'bills.update': {
		riskLevel: 'destructive',
		description:
			"Updates a bill's line items. Send `line_items` as the full list of lines the bill should have. A line with an `id` is updated and keeps that ID. A line without an `id` is added, and the response includes its new ID. A line left out is deleted, along with any purchase-order match or ERP link on it, as in the bill editor. To keep a line as it is, send it back as GET returns it. Optional fields that are omitted or null on a supplied line are cleared. `amount` and `tax_amount` are decimal strings in the bill's merchant currency, such as `\"75.00\"`; GET returns them as SpendCurrency objects. Line amounts must add up to the bill's merchant amount. `line_items` replaces every line: lines not sent are deleted, so the call is rated destructive. File links are left out of the answer; bills.downloadFile returns the invoice or an attachment. Rippling scope: bills.read-write.",
	},
	'breakPolicies.get': {
		riskLevel: 'read',
		description:
			'Retrieve a specific break policy. Rippling scope: break-policies.read.',
	},
	'breakPolicies.list': {
		riskLevel: 'read',
		description:
			'A list of break policies. Rippling scope: break-policies.read.',
	},
	'breakTypes.get': {
		riskLevel: 'read',
		description:
			'Retrieve a specific break type. Rippling scope: break-types.read.',
	},
	'breakTypes.list': {
		riskLevel: 'read',
		description: 'A list of break types. Rippling scope: break-types.read.',
	},
	'businessPartnerGroups.create': {
		riskLevel: 'write',
		description:
			'Create a new business partner group. Rippling scope: business-partner-groups.read-write.',
	},
	'businessPartnerGroups.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a business partner group. Rippling scope: business-partner-groups.read-write.',
	},
	'businessPartnerGroups.get': {
		riskLevel: 'read',
		description:
			'Retrieve a specific business partner group. Rippling scope: business-partner-groups.read.',
	},
	'businessPartnerGroups.list': {
		riskLevel: 'read',
		description:
			'A list of business partner groups. Rippling scope: business-partner-groups.read.',
	},
	'businessPartners.create': {
		riskLevel: 'write',
		description:
			'Makes a worker a business partner in a business partner group. A worker can be a partner in a group only once: a request with the same `worker_id` and `business_partner_group_id` as an existing business partner returns 400. Rippling scope: business-partners.read-write.',
	},
	'businessPartners.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a business partner. Rippling scope: business-partners.read-write.',
	},
	'businessPartners.get': {
		riskLevel: 'read',
		description:
			'Retrieve a specific business partner. Rippling scope: business-partners.read.',
	},
	'businessPartners.list': {
		riskLevel: 'read',
		description:
			'A list of business partners. Rippling scope: business-partners.read.',
	},
	'businessStructurePaths.create': {
		riskLevel: 'write',
		description:
			'Create a new business-structure-path. Rippling scope: business-structure-paths.read-write.',
	},
	'businessStructurePaths.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a Business Structure path and all of its descendant paths. Rippling scope: business-structure-paths.read-write.',
	},
	'businessStructurePaths.get': {
		riskLevel: 'read',
		description:
			'Retrieve a specific business-structure-path. Rippling scope: business-structure-paths.read.',
	},
	'businessStructurePaths.list': {
		riskLevel: 'read',
		description:
			'A list of business-structure-paths. Rippling scope: business-structure-paths.read.',
	},
	'candidateApplications.list': {
		riskLevel: 'read',
		description:
			"List applications for at least one candidate, job requisition, or job post. Use the standard OData filter parameter, for example filter=job_id eq '...'. The named candidate_id, job_id, and job_post_id parameters remain supported as aliases. The job_post_id filter requires Recruiting Platform API (Beta) access with either syntax. Rippling scope: candidate-applications.read.",
	},
	'candidates.list': {
		riskLevel: 'read',
		description: 'A list of candidates. Rippling scope: candidates.read.',
	},
	'cardTransactions.downloadFile': {
		riskLevel: 'read',
		description:
			"Reads the card transaction and returns one of its receipt files, or one of its other attachments with `attachment_index`. Rippling's receipt links are signed and expire; the plugin downloads the file from the link and returns the file, never the link. Rippling scope: card-transactions.read.",
	},
	'cardTransactions.get': {
		riskLevel: 'read',
		description:
			'Retrieve a specific card transaction. Expandable fields: `worker`, `vendor`. Receipt and attachment links are left out of the answer (receipt links are signed and expire); cardTransactions.downloadFile returns a receipt or attachment file. Rippling scope: card-transactions.read.',
	},
	'cardTransactions.list': {
		riskLevel: 'read',
		description:
			'A list of card transactions. Receipt and attachment links are left out of the answer (receipt links are signed and expire); cardTransactions.downloadFile returns a receipt or attachment file. Rippling scope: card-transactions.read.',
	},
	'cardTransactions.update': {
		riskLevel: 'destructive',
		description:
			"Replace a card transaction's line items. Supplying `line_items` replaces the entire list: unlisted lines are deleted, omitted or null optional fields on supplied lines are cleared. `amount` and `tax_amount` are decimal strings in the merchant currency; GET responses return them as SpendCurrency objects. Line item `amount` values must sum to the transaction's merchant amount. `line_items` replaces every line: lines not sent are deleted, so the call is rated destructive. Receipt and attachment links are left out of the answer (receipt links are signed and expire); cardTransactions.downloadFile returns a receipt or attachment file. Rippling scope: card-transactions.read-write.",
	},
	'cardTransactions.uploadAttachment': {
		riskLevel: 'write',
		description:
			"Send the file as `multipart/form-data` in a `file` field. It is stored and appended to the transaction's attachments in a single request. Existing attachments are kept. Declined authorizations cannot be changed. Once a charge posts, its authorization is replaced by a card transaction and returns 404, so upload to the card transaction instead. Attachments are supporting documents, separate from the receipt. Rippling doesn't read their contents or fill in transaction fields from them, and they don't change whether the transaction is missing a receipt. Attachments can only be removed in Rippling. Receipt and attachment links are left out of the answer (receipt links are signed and expire); cardTransactions.downloadFile returns a receipt or attachment file. Rippling scope: card-transactions.read-write.",
	},
	'cardTransactions.uploadReceipt': {
		riskLevel: 'destructive',
		description:
			'Send the receipt file as `multipart/form-data` in a `file` field. It is stored and attached in a single request. When the company has multiple receipts per transaction enabled, the file is appended to the existing receipts, up to 5 per transaction. Otherwise it replaces the existing receipt. Declined authorizations cannot be changed. Once a charge posts, its authorization is replaced by a card transaction and returns 404, so upload to the card transaction instead. With multiple receipts enabled, uploading identical file contents again returns the current transaction without storing another file or using another receipt slot, even at the limit. Without multiple receipts per transaction the upload replaces the existing receipt, so the call is rated destructive. Receipt and attachment links are left out of the answer (receipt links are signed and expire); cardTransactions.downloadFile returns a receipt or attachment file. Rippling scope: card-transactions.read-write.',
	},
	'companies.list': {
		riskLevel: 'read',
		description: 'A list of companies. Rippling scope: companies.read.',
	},
	'companyLegalEntities.get': {
		riskLevel: 'read',
		description:
			'Retrieve a specific company legal entity. Rippling scope: company-legal-entities.read.',
	},
	'companyLegalEntities.list': {
		riskLevel: 'read',
		description:
			'A list of company legal entities. Rippling scope: company-legal-entities.read.',
	},
	'companyLegalEntityWorkers.get': {
		riskLevel: 'read',
		description:
			'Retrieve a specific company-legal-entity-worker. Rippling scope: company-legal-entity-workers.read.',
	},
	'companyLegalEntityWorkers.list': {
		riskLevel: 'read',
		description:
			'A list of company-legal-entity-workers. Rippling scope: company-legal-entity-workers.read.',
	},
	'compensationBandsDetails.get': {
		riskLevel: 'read',
		description:
			'Retrieve a specific compensation bands detail. Rippling scope: compensation-bands-details.read.',
	},
	'compensationBandsDetails.list': {
		riskLevel: 'read',
		description:
			'A list of compensation bands details. Rippling scope: compensation-bands-details.read.',
	},
	'compensations.get': {
		riskLevel: 'read',
		description:
			'Retrieves the Compensation for the Worker with the ID provided in the URL path. Rippling scope: compensations.read.',
	},
	'compensations.list': {
		riskLevel: 'read',
		description:
			'Paginates through the compensation the authenticated user has access to. Rippling scope: compensations.read.',
	},
	'customFields.list': {
		riskLevel: 'read',
		description: 'A list of custom fields. Rippling scope: custom-fields.read.',
	},
	'customObjectComments.checkMentionAccess': {
		riskLevel: 'read',
		description:
			'Checks up to 100 caller-visible Worker IDs for current record READ in a read-only batch without creating a comment chain. The requester needs record READ, allow_comments, and Worker-read authorization. If any ID is unknown, cross-company, or unavailable to the caller, the entire request is denied without checking the other workers. Malformed IDs are rejected. A true result confirms the authorized worker currently has record READ. No permission is granted; notification also depends on recipient state/preferences and permissions may change. Rippling scopes: custom-object-records.read, custom-object-records.read-write, custom-objects.read-write.owner.',
	},
	'customObjectComments.create': {
		riskLevel: 'write',
		description:
			'Finds or creates the record\'s one native comment chain before storing text. Text is sanitized and limited to 16,000 characters; submitted worker IDs must match anchors with class="mentions__name" and data-mention-id attributes. Each successful repeated POST creates another comment and notification, matching the native handler; callers must reconcile uncertain writes before retrying. Native notifications link to Rippling\'s record page, not to an App. An inaccessible mentioned worker is stored but not notified. Native rate limit: 1,000 comments per hour per user account. No attachment API. The worker remains the author. Rippling scopes: custom-object-records.read-write, custom-objects.read-write.owner.',
	},
	'customObjectComments.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Soft-deletes the authored native comment and its reactions, attempts permanent cleanup of its native attachment files in S3, and runs product hooks. This API has no restore operation. Sends no notification; current native record READ is not rechecked for the author. Rippling scopes: custom-object-records.read-write, custom-objects.read-write.owner.',
	},
	'customObjectComments.get': {
		riskLevel: 'read',
		description:
			'Rechecks company, object, record, allow_comments, per-object token grant and native record READ before returning sanitized text; never returns attachment data. Rippling scopes: custom-object-records.read, custom-object-records.read-write, custom-objects.read-write.owner.',
	},
	'customObjectComments.getReadState': {
		riskLevel: 'read',
		description:
			"Returns the acting worker's unread count and last viewed timestamp without creating a comment chain or marking comments read. If no chain exists, returns unread_count=0 and last_viewed_at=null. Rippling scopes: custom-object-records.read, custom-object-records.read-write, custom-objects.read-write.owner.",
	},
	'customObjectComments.list': {
		riskLevel: 'read',
		description:
			'Lists native comments in stable created_at/id order with cursor pagination; GET never creates a comment chain or marks comments read. A record without a chain has no comments. Native attachment-only comments can have empty content but no file data is exposed. Rippling scopes: custom-object-records.read, custom-object-records.read-write, custom-objects.read-write.owner.',
	},
	'customObjectComments.markRead': {
		riskLevel: 'write',
		description:
			"Marks the current worker's comments read by advancing last_viewed_at to the server's current time when a chain exists; otherwise returns unread_count=0 and last_viewed_at=null without creating one. A later retry can mark intervening comments read, so mark-read is not strictly idempotent. Requires the write claim or record-write scope and current native record READ. Rippling scopes: custom-object-records.read-write, custom-objects.read-write.owner.",
	},
	'customObjectComments.update': {
		riskLevel: 'write',
		description:
			'Replaces text and optional mention IDs; native attachments are preserved. Old mention IDs remain in the response; only newly mentioned workers are notified. Author-only even without record EDIT permission; current native record READ is not rechecked for the author in this release. Rippling scopes: custom-object-records.read-write, custom-objects.read-write.owner.',
	},
	'customObjectFields.create': {
		riskLevel: 'write',
		description:
			'Create a new custom object field. Rippling scopes: custom-objects.read-write, custom-objects.read-write.owner.',
	},
	'customObjectFields.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a custom object field. Rippling scopes: custom-objects.read-write, custom-objects.read-write.owner.',
	},
	'customObjectFields.get': {
		riskLevel: 'read',
		description:
			'Retrieve a specific custom object field. Rippling scopes: custom-objects.read, custom-objects.read-write, custom-objects.read-write.owner.',
	},
	'customObjectFields.list': {
		riskLevel: 'read',
		description:
			'A list of custom object fields. Rippling scopes: custom-objects.read, custom-objects.read-write, custom-objects.read-write.owner.',
	},
	'customObjectFields.update': {
		riskLevel: 'write',
		description:
			'Update a specific custom object field. Rippling scopes: custom-objects.read-write, custom-objects.read-write.owner.',
	},
	'customObjectRecords.bulkDelete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Bulk delete custom object records. Returns an HTTP 200 receipt with deleted_record_ids for applied deletions; the list may be empty. Validation, business rules, or approvals can prevent or defer deletion. With all_or_nothing false, some records may be deleted while others fail or await approval; inspect the response status, receipt, and any error or approval details, including on non-success responses. Pending approval actions are not completed deletions. Before retrying, reconcile applied IDs and outstanding approval actions and address failures; do not blindly retry the original batch. Rippling scopes: custom-object-records.read-write, custom-objects.read-write.owner.',
	},
	'customObjectRecords.bulkUpdate': {
		riskLevel: 'write',
		description:
			'Bulk update custom object records. Successful writes return full records when permitted by read access, or ID-only receipts otherwise. Rippling scopes: custom-object-records.read-write, custom-objects.read-write.owner.',
	},
	'customObjectRecords.bulkUpsert': {
		riskLevel: 'write',
		description:
			'Bulk create new custom object records or update existing records by external_id. Use stable, source-derived external IDs so retries resolve to the same records. Creating requires create access and updating requires update access. Successful writes return full records when permitted by read access, or ID-only receipts otherwise. Rippling scopes: custom-object-records.read-write, custom-object.read-write.owner.',
	},
	'customObjectRecords.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a custom object record. Rippling scopes: custom-object-records.read-write, custom-objects.read-write.owner.',
	},
	'customObjectRecords.get': {
		riskLevel: 'read',
		description:
			'Retrieve a specific custom object record. Rippling scopes: custom-object-records.read, custom-object-records.read-write, custom-objects.read-write.owner.',
	},
	'customObjectRecords.getByExternalId': {
		riskLevel: 'read',
		description:
			'Retrieve a specific custom object record by its external_id. Rippling scopes: custom-object-records.read, custom-object-records.read-write, custom-objects.read-write.owner.',
	},
	'customObjectRecords.list': {
		riskLevel: 'read',
		description:
			'A list of custom object records. Rippling scopes: custom-object-records.read, custom-object-records.read-write, custom-objects.read-write.owner.',
	},
	'customObjectRecords.listHistory': {
		riskLevel: 'read',
		description:
			'List creation and field changes for one readable Custom Object record. Unlike retrieving the current record, this returns both values for supported, readable tracked fields, including full long text inline. Events are ordered by `changed_at` descending, then `id` descending. Pass filters and expansions on the first GET, then follow `next_link` unchanged. Reading never writes history. Rippling scopes: custom-object-records.read, custom-object-records.read-write, custom-objects.read-write.owner.',
	},
	'customObjectRecords.query': {
		riskLevel: 'read',
		description:
			'Returns a paginated list of custom object records that match a query expression. Rippling scopes: custom-object-records.read, custom-object-records.read-write, custom-objects.read-write.owner.',
	},
	'customObjectRecords.update': {
		riskLevel: 'write',
		description:
			'Update a specific custom object record. A successful write returns the full record when permitted by read access, or an ID-only receipt otherwise. Rippling scopes: custom-object-records.read-write, custom-objects.read-write.owner.',
	},
	'customObjectRecords.upsert': {
		riskLevel: 'write',
		description:
			'Create a new custom object record, or update an existing record by `external_id`. Supply a stable `external_id` to retry a create against the same record. Creating requires create access; updating requires update access. A successful write returns the full record when permitted by read access, or an ID-only receipt otherwise. Rippling scopes: custom-object-records.read-write, custom-objects.read-write.owner.',
	},
	'customObjects.create': {
		riskLevel: 'write',
		description:
			'Create a new custom object. Rippling scope: custom-objects.read-write.owner.',
	},
	'customObjects.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a custom object. Rippling scopes: custom-objects.read-write, custom-objects.read-write.owner.',
	},
	'customObjects.get': {
		riskLevel: 'read',
		description:
			'Retrieve a specific custom object. Rippling scopes: custom-objects.read, custom-objects.read-write, custom-objects.read-write.owner.',
	},
	'customObjects.list': {
		riskLevel: 'read',
		description:
			'A list of custom objects. Rippling scopes: custom-objects.read, custom-objects.read-write, custom-objects.read-write.owner.',
	},
	'customObjects.update': {
		riskLevel: 'write',
		description:
			'Update a specific custom object. Rippling scopes: custom-objects.read-write, custom-objects.read-write.owner.',
	},
	'customSettings.create': {
		riskLevel: 'destructive',
		description:
			'Create a new Setting. A setting can hold a secret that functions read; the secret is never returned, and the call is rated destructive. Rippling scope: custom-settings.read-write.',
	},
	'customSettings.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a Setting. Rippling scope: custom-settings.read-write.',
	},
	'customSettings.get': {
		riskLevel: 'read',
		description:
			'Retrieve a specific Setting. Rippling scope: custom-settings.read.',
	},
	'customSettings.list': {
		riskLevel: 'read',
		description: 'A list of Setting. Rippling scope: custom-settings.read.',
	},
	'customSettings.update': {
		riskLevel: 'destructive',
		description:
			'Update a specific Setting. A setting can hold a secret that functions read; the secret is never returned, and the call is rated destructive. Rippling scope: custom-settings.read-write.',
	},
	'departments.create': {
		riskLevel: 'write',
		description:
			'Create a new department. Rippling scope: departments.read-write.',
	},
	'departments.get': {
		riskLevel: 'read',
		description:
			'Retrieve a specific department. Rippling scope: departments.read.',
	},
	'departments.list': {
		riskLevel: 'read',
		description: 'A list of departments. Rippling scope: departments.read.',
	},
	'departments.update': {
		riskLevel: 'write',
		description:
			'Update a specific department. Updates are rejected while that department has a prior update or archive pending approval, being applied, or blocked, or when a company-wide department operation temporarily locks edits. Retrieve the department and check that has_pending_change is false before retrying. Rippling scope: departments.read-write.',
	},
	'deviceOrders.get': {
		riskLevel: 'read',
		description:
			'Retrieve a specific device order. Rippling scope: device-orders.read.',
	},
	'deviceOrders.list': {
		riskLevel: 'read',
		description: 'A list of device orders. Rippling scope: device-orders.read.',
	},
	'devices.get': {
		riskLevel: 'read',
		description: 'Retrieve a specific device. Rippling scope: devices.read.',
	},
	'devices.list': {
		riskLevel: 'read',
		description: 'A list of devices. Rippling scope: devices.read.',
	},
	'draftHires.create': {
		riskLevel: 'write',
		description:
			'Create bulk draft hire. Rippling scope: draft-hires.read-write.',
	},
	'draftTransitions.create': {
		riskLevel: 'write',
		description:
			'Accept a batch of draft employment changes for asynchronous processing. This creates drafts, not applied employment changes. On append, supplied `reason_code` and `change_note` update shared metadata on the matched draft. Poll draftTransitions.get using the returned request_id until processing reaches a terminal status; inspect warning_items and failed_items for item-level outcomes. The create and status responses do not return `reason_code` or `change_note`. Reuse the same `idempotency_key` and payload when retrying: Rippling then returns the first request instead of creating another. Rippling scope: draft-transitions.read-write.',
	},
	'draftTransitions.get': {
		riskLevel: 'read',
		description:
			'Retrieve the current result of an asynchronously processed draft transition request. Poll while status is ACCEPTED or PROCESSING. Other statuses are terminal; inspect warning_items and failed_items for details. Completed drafts still require review and application. Rippling scope: draft-transitions.read.',
	},
	'employeeDocuments.create': {
		riskLevel: 'write',
		description:
			'Create a new employee document. Rippling scope: employee-documents.read-write.',
	},
	'employmentTypes.get': {
		riskLevel: 'read',
		description:
			'Retrieve a specific employment type. Rippling scope: employment-types.read.',
	},
	'employmentTypes.list': {
		riskLevel: 'read',
		description:
			'A list of employment types. Rippling scope: employment-types.read.',
	},
	'entitlements.list': {
		riskLevel: 'read',
		description: 'A list of entitlements. Rippling scope: entitlements.read.',
	},
	'files.download': {
		riskLevel: 'read',
		description:
			'Reads the file record and returns the file once its upload is confirmed (`status: active`); a file Rippling marked `infected` is refused. The plugin downloads the file from the link Rippling answers with and returns the file, never the link. Rippling scope: files.read.',
	},
	'files.get': {
		riskLevel: 'read',
		description:
			"Retrieve a specific file. The file's links are left out of the answer; files.download returns the file. Rippling scope: files.read.",
	},
	'files.upload': {
		riskLevel: 'write',
		description:
			'Registers a file with Rippling and uploads it in one call; the answer is the file record (`id`, `status`), whose `id` other routes take. The upload form Rippling answers with is used by the plugin and never returned (it lets anyone write the file); files.download returns the file. Rippling scope: files.read-write.',
	},
	'financeCategories.get': {
		riskLevel: 'read',
		description:
			'Retrieve a specific finance category. Rippling scope: finance-categories.read.',
	},
	'financeCategories.list': {
		riskLevel: 'read',
		description:
			'A list of finance categories. Rippling scope: finance-categories.read.',
	},
	'financeVendors.get': {
		riskLevel: 'read',
		description:
			'Retrieve a specific finance vendor. Rippling scope: finance-vendors.read.',
	},
	'financeVendors.list': {
		riskLevel: 'read',
		description:
			'A list of finance vendors. Rippling scope: finance-vendors.read.',
	},
	'functionDeployments.create': {
		riskLevel: 'destructive',
		description:
			"Create a new function deployment. The code or automation runs with the company's data, so the call is rated destructive. Rippling scope: functions.read-write.",
	},
	'functionDeployments.get': {
		riskLevel: 'read',
		description:
			'Retrieve a specific function deployment. Rippling scopes: functions.read, functions.read-write.',
	},
	'functionDeployments.list': {
		riskLevel: 'read',
		description:
			'A list of function deployments. Rippling scopes: functions.read, functions.read-write.',
	},
	'functionDeployments.listLogs': {
		riskLevel: 'read',
		description:
			'A list of function deployment logs. Rippling scopes: functions.read, functions.read-write.',
	},
	'functionExecutions.create': {
		riskLevel: 'destructive',
		description:
			"Create a new function execution. This API does not guarantee exactly-once execution. Retrying side-effecting operations requires application-level idempotency enforced by the function or downstream provider. A rejection applies only to this submission attempt, not to any earlier attempt. The code or automation runs with the company's data, so the call is rated destructive. Rippling scopes: function-executions.read-write, function-executions.write, function-executions.read-write.owner.",
	},
	'functionExecutions.get': {
		riskLevel: 'read',
		description:
			'Retrieve a specific function execution. Rippling scopes: function-executions.read, function-executions.read-write, function-executions.read-write.owner.',
	},
	'functionExecutions.list': {
		riskLevel: 'read',
		description:
			'A list of function executions. Rippling scopes: function-executions.read, function-executions.read-write, function-executions.read-write.owner.',
	},
	'functionExecutions.listLogs': {
		riskLevel: 'read',
		description:
			'A list of function execution logs. Rippling scopes: function-executions.read, function-executions.read-write, function-executions.read-write.owner.',
	},
	'functions.create': {
		riskLevel: 'destructive',
		description:
			'Create a new function. With `source_upload`, the answer holds signed upload instructions for the code bundle, so the call is rated destructive. Rippling scope: functions.read-write.',
	},
	'functions.createDevBundle': {
		riskLevel: 'destructive',
		description:
			"Create a new function dev bundle. The code or automation runs with the company's data, so the call is rated destructive. Rippling scope: functions.read-write.",
	},
	'functions.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Permanently delete a function. A successful 204 response has no body. Functions with dependencies cannot be deleted; resolve the dependencies identified in the 409 response and submit a new request. Do not automatically retry this request after an unknown outcome: after a successful deletion, subsequent requests return 404. Rippling scope: functions.read-write.',
	},
	'functions.get': {
		riskLevel: 'read',
		description:
			'Retrieve a specific function. Rippling scopes: functions.read, functions.read-write.',
	},
	'functions.list': {
		riskLevel: 'read',
		description:
			'A list of functions. Rippling scopes: functions.read, functions.read-write.',
	},
	'functions.update': {
		riskLevel: 'destructive',
		description:
			'Update a function. With `source_upload`, the answer holds signed upload instructions for the code bundle, so the call is rated destructive.',
	},
	'headcountPositions.get': {
		riskLevel: 'read',
		description:
			'Retrieve a specific headcount position. Rippling scope: headcount-positions.read.',
	},
	'headcountPositions.list': {
		riskLevel: 'read',
		description:
			'A list of headcount positions. Rippling scope: headcount-positions.read.',
	},
	'headcountPriorities.get': {
		riskLevel: 'read',
		description:
			'Retrieve a specific headcount priority. Rippling scope: headcount-priorities.read.',
	},
	'headcountPriorities.list': {
		riskLevel: 'read',
		description:
			'A list of headcount priorities. Rippling scope: headcount-priorities.read.',
	},
	'jobAssignments.create': {
		riskLevel: 'destructive',
		description:
			'Create a new job assignment. The pay rate reaches payroll, so the call is rated destructive. Rippling scope: job-assignments.read-write.',
	},
	'jobAssignments.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a job assignment. Rippling scope: job-assignments.read-write.',
	},
	'jobAssignments.get': {
		riskLevel: 'read',
		description:
			'Retrieve a specific job assignment. Rippling scope: job-assignments.read.',
	},
	'jobAssignments.list': {
		riskLevel: 'read',
		description:
			'A list of job assignments. Rippling scope: job-assignments.read.',
	},
	'jobAssignments.listChangeLog': {
		riskLevel: 'read',
		description:
			'A list of attribute change logs. Rippling scope: job-assignments.read.',
	},
	'jobAssignments.update': {
		riskLevel: 'destructive',
		description:
			'Update a specific job assignment. The pay rate reaches payroll, so the call is rated destructive. Rippling scope: job-assignments.read-write.',
	},
	'jobCodes.create': {
		riskLevel: 'destructive',
		description:
			'Create a new job code. The pay rate reaches payroll, so the call is rated destructive. Rippling scope: job-codes.read-write.',
	},
	'jobCodes.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a job code. Rippling scope: job-codes.read-write.',
	},
	'jobCodes.get': {
		riskLevel: 'read',
		description:
			'Retrieve a specific job code. Rippling scope: job-codes.read.',
	},
	'jobCodes.list': {
		riskLevel: 'read',
		description: 'A list of job codes. Rippling scope: job-codes.read.',
	},
	'jobCodes.listChangeLog': {
		riskLevel: 'read',
		description:
			'A list of attribute change logs. Rippling scope: job-codes.read.',
	},
	'jobCodes.update': {
		riskLevel: 'destructive',
		description:
			'Update a specific job code. The pay rate reaches payroll, so the call is rated destructive. Rippling scope: job-codes.read-write.',
	},
	'jobDimensions.create': {
		riskLevel: 'write',
		description:
			'Create a new job dimension. Rippling scope: job-dimensions.read-write.',
	},
	'jobDimensions.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a job dimension. Rippling scope: job-dimensions.read-write.',
	},
	'jobDimensions.get': {
		riskLevel: 'read',
		description:
			'Retrieve a specific job dimension. Rippling scope: job-dimensions.read.',
	},
	'jobDimensions.list': {
		riskLevel: 'read',
		description:
			'A list of job dimensions. Rippling scope: job-dimensions.read.',
	},
	'jobDimensions.update': {
		riskLevel: 'write',
		description:
			'Update a specific job dimension. Rippling scope: job-dimensions.read-write.',
	},
	'jobFunctions.get': {
		riskLevel: 'read',
		description:
			'Retrieve a specific job function. Rippling scope: job-functions.read.',
	},
	'jobFunctions.list': {
		riskLevel: 'read',
		description: 'A list of job functions. Rippling scope: job-functions.read.',
	},
	'jobPayRateExceptions.get': {
		riskLevel: 'read',
		description:
			'Retrieve a specific job pay rate exception. Rippling scope: job-pay-rate-exceptions.read.',
	},
	'jobPayRateExceptions.list': {
		riskLevel: 'read',
		description:
			'A list of job pay rate exceptions. Rippling scope: job-pay-rate-exceptions.read.',
	},
	'jobPayRateExceptions.listChangeLog': {
		riskLevel: 'read',
		description:
			'A list of attribute change logs. Rippling scope: job-pay-rate-exceptions.read.',
	},
	'jobRequisitions.create': {
		riskLevel: 'write',
		description:
			'Create a new job requisition. Rippling scope: job-requisitions-write.read-write.',
	},
	'jobRequisitions.get': {
		riskLevel: 'read',
		description:
			'Retrieve a non-confidential job requisition by identifier. Unlike the list operation, retrieve can return a closed requisition. Rippling scope: job-requisitions.read.',
	},
	'jobRequisitions.list': {
		riskLevel: 'read',
		description:
			'List non-confidential active job requisitions available to the integration. Use a requisition identifier to retrieve its details, pipeline, or location-specific job posts. Rippling scope: job-requisitions.read.',
	},
	'kioskBadges.create': {
		riskLevel: 'destructive',
		description:
			'Create a new kiosk badge. A badge lets a worker clock in at a kiosk, so the call is rated destructive. Rippling scope: kiosk-badges.read-write.',
	},
	'kioskBadges.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a kiosk badge. Rippling scope: kiosk-badges.read-write.',
	},
	'kioskBadges.get': {
		riskLevel: 'read',
		description:
			'Retrieve a specific kiosk badge. Rippling scope: kiosk-badges.read.',
	},
	'kioskBadges.list': {
		riskLevel: 'read',
		description: 'A list of kiosk badges. Rippling scope: kiosk-badges.read.',
	},
	'kioskBadges.update': {
		riskLevel: 'destructive',
		description:
			'Update a specific kiosk badge. A badge lets a worker clock in at a kiosk, so the call is rated destructive. Rippling scope: kiosk-badges.read-write.',
	},
	'leaveAccruals.create': {
		riskLevel: 'destructive',
		description:
			'Create a new leave accrual. The accrual adds to a leave balance that has a cash value, so the call is rated destructive. Rippling scope: leave-accruals.read-write.',
	},
	'leaveAccruals.get': {
		riskLevel: 'read',
		description:
			'Retrieve a specific leave accrual. Rippling scope: leave-accruals.read.',
	},
	'leaveAccruals.list': {
		riskLevel: 'read',
		description:
			'A list of leave accruals. Rippling scope: leave-accruals.read.',
	},
	'leaveBalances.get': {
		riskLevel: 'read',
		description:
			'Retrieve a specific leave balance. Rippling scope: leave-balances.read.',
	},
	'leaveBalances.list': {
		riskLevel: 'read',
		description:
			'A list of leave balances. Rippling scope: leave-balances.read.',
	},
	'leaveRequests.create': {
		riskLevel: 'destructive',
		description:
			"Create a new leave request. The status must be PENDING or APPROVED. PENDING requests go through the approval chain. Creating a request as APPROVED records leave that was already approved and requires PTO admin or leave request manager access to the worker; callers without that access receive a 403. This operation is not idempotent, so a retry can create a second leave request. After a timeout, list the worker's leave requests for those dates to check whether the first attempt succeeded before retrying. `status: APPROVED` approves the leave against the balance, so the call is rated destructive. Rippling scope: leave-requests.read-write.",
	},
	'leaveRequests.get': {
		riskLevel: 'read',
		description:
			'Retrieve a specific leave request. Rippling scope: leave-requests.read.',
	},
	'leaveRequests.list': {
		riskLevel: 'read',
		description:
			'A list of leave requests. Rippling scope: leave-requests.read.',
	},
	'leaveRequests.update': {
		riskLevel: 'destructive',
		description:
			'Update a specific leave request. To approve or reject a PENDING request, set status to APPROVED or REJECTED; this requires PTO admin or leave request manager access to the worker. Set status to CANCELED to cancel a request that has not been rejected. `status: APPROVED` approves the leave against the balance, so the call is rated destructive. Rippling scope: leave-requests.read-write.',
	},
	'leaveTypes.get': {
		riskLevel: 'read',
		description:
			'Retrieve a specific leave type. Rippling scope: leave-types.read.',
	},
	'leaveTypes.list': {
		riskLevel: 'read',
		description: 'A list of leave types. Rippling scope: leave-types.read.',
	},
	'legalEntities.get': {
		riskLevel: 'read',
		description:
			'Retrieve a specific legal entity. Rippling scope: legal-entities.read.',
	},
	'legalEntities.list': {
		riskLevel: 'read',
		description:
			'A list of legal entities. Rippling scope: legal-entities.read.',
	},
	'levels.create': {
		riskLevel: 'write',
		description: 'Create a new level. Rippling scope: levels.read-write.',
	},
	'levels.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a level. Rippling scope: levels.read-write.',
	},
	'levels.get': {
		riskLevel: 'read',
		description: 'Retrieve a specific level. Rippling scope: levels.read.',
	},
	'levels.list': {
		riskLevel: 'read',
		description: 'A list of levels. Rippling scope: levels.read.',
	},
	'levels.update': {
		riskLevel: 'write',
		description: 'Update a specific level. Rippling scope: levels.read-write.',
	},
	'locationFactors.get': {
		riskLevel: 'read',
		description:
			'Retrieve a specific location factor. Rippling scope: location-factors.read.',
	},
	'locationFactors.list': {
		riskLevel: 'read',
		description:
			'A list of location factors. Rippling scope: location-factors.read.',
	},
	'mcpListings.createLogoUpload': {
		riskLevel: 'destructive',
		description:
			'The signing request validates the filename and MIME type. For the separate storage POST, use one PNG, JPEG, or SVG up to 10 MiB. If storage rejects the size or media type, correct the file and request a new upload URL. Send the returned URLs and revision with PATCH to attach the logo. Repeating this action issues another signed upload without changing the draft. The answer holds a presigned upload form: anyone holding it can upload the logo, so the call is rated destructive. Rippling scope: listings.read-write.',
	},
	'mcpListings.deleteDraft': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Removes the draft version and its configuration. Removing the only version removes the listing. This action cannot be undone. A repeat request returns 404 if the listing is gone, or 409 if the listing remains without a draft. Rippling scope: listings.read-write.',
	},
	'mcpListings.updateConfiguration': {
		riskLevel: 'destructive',
		description:
			"Read the revision and configuration from listing detail before saving. The response includes the new revision and the published version's catalog status. It sets the listing's server and OAuth settings, so the call is rated destructive. Rippling scope: listings.read-write.",
	},
	'mcpListings.verifyDomain': {
		riskLevel: 'write',
		description:
			'Add the TXT record shown in listing detail before calling this action. Repeating the request reuses verification already in progress. Changing the remote server URL clears the stored verification. Rippling scope: listings.read-write.',
	},
	'objectCategories.create': {
		riskLevel: 'write',
		description:
			'Create a new object category. Rippling scope: custom-objects.read-write.owner.',
	},
	'objectCategories.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete an object category. Rippling scopes: custom-objects.read-write, custom-objects.read-write.owner.',
	},
	'objectCategories.get': {
		riskLevel: 'read',
		description:
			'Retrieve a specific object category. Rippling scopes: custom-objects.read, custom-objects.read-write, custom-objects.read-write.owner.',
	},
	'objectCategories.list': {
		riskLevel: 'read',
		description:
			'A list of object categories. Rippling scopes: custom-objects.read, custom-objects.read-write, custom-objects.read-write.owner.',
	},
	'objectCategories.update': {
		riskLevel: 'write',
		description:
			'Update a specific object category. A successful write returns the full record when permitted by read access, or an ID-only receipt otherwise. Rippling scopes: custom-objects.read-write, custom-objects.read-write.owner.',
	},
	'objectSchemas.describe': {
		riskLevel: 'read',
		description:
			"Describe a model and its permitted fields in one request. Example: `model_rql_name: 'Department'` with `expand: 'fields,fields.choices,back_references'`. V2 requires the parent `fields` expansion alongside `fields.choices`. `relations.fields` contains queryable column descriptions with supported lookups and may include synthetic system columns. These descriptions are distinct from canonical `Field__on` catalog rows. Optional `relations.back_references` contains canonical field rows plus `virtual_edge` traversal metadata; catalog `Model__on` expansions return those rows without `virtual_edge`. Rippling scope: schemas.read.",
	},
	'objectSchemas.getRecord': {
		riskLevel: 'read',
		description:
			"Retrieve one catalog metadata row, optionally with inline relations. Example: `catalog: 'Model__on'`, `record_id: 'Department'`, `expand: 'fields'`. Only the five registered metadata catalogs support row reads. On `Model__on`, expanded `fields` and `back_references` contain canonical `Field__on` rows. They omit the field-description additions and back-reference `virtual_edge` metadata from model describe. For a model's full permitted field schema instead of its catalog row, use objectSchemas.describe. Rippling scope: schemas.read.",
	},
	'objectSchemas.list': {
		riskLevel: 'read',
		description:
			'Discover schema capabilities and example requests. Schema metadata only; business records are not available through this API. Rippling scope: schemas.read.',
	},
	'objectSchemas.listRecords': {
		riskLevel: 'read',
		description:
			"List catalog metadata rows, with a maximum of 100 per page. Example: `catalog: 'Field__on'`, `filter: \"model_reference eq 'Department'\"`, `limit: 3`. Rows have catalog-specific columns; use OData `filter`, `order_by` and opaque cursors. On `Model__on`, expanded `fields` and `back_references` contain canonical `Field__on` rows. Model describe provides separate field descriptions with supported lookups and synthetic columns, and adds `virtual_edge` metadata to its back-reference page; catalog expansions omit that metadata. Rippling scope: schemas.read.",
	},
	'reimbursements.downloadFile': {
		riskLevel: 'read',
		description:
			'Reads the reimbursement and returns its receipt, or one of its other attachments with `attachment_index`. For a PDF receipt Rippling keeps an image of its first page; the original PDF is not returned. The plugin downloads the file from the link Rippling answers with and returns the file, never the link. Rippling scope: reimbursements.read.',
	},
	'reimbursements.get': {
		riskLevel: 'read',
		description:
			'Retrieve a specific reimbursement. Expandable fields: `worker`, `vendor`, `mileage_rate`, `per_diem_rate`. File links are left out of the answer; reimbursements.downloadFile returns the receipt or an attachment. Rippling scope: reimbursements.read.',
	},
	'reimbursements.list': {
		riskLevel: 'read',
		description:
			'A list of reimbursements. File links are left out of the answer; reimbursements.downloadFile returns the receipt or an attachment. Rippling scope: reimbursements.read.',
	},
	'reimbursements.update': {
		riskLevel: 'destructive',
		description:
			"Replace a reimbursement's line items. Supplying `line_items` replaces the entire list: unlisted lines are deleted, omitted or null optional fields on supplied lines are cleared. `amount` and `tax_amount` are decimal strings in the merchant currency; GET responses return them as SpendCurrency objects. Line item `amount` values must sum to the reimbursement's merchant amount. Line items on per-diem reimbursements cannot be updated. Mileage reimbursements must have exactly one line item. `line_items` replaces every line: lines not sent are deleted, so the call is rated destructive. File links are left out of the answer; reimbursements.downloadFile returns the receipt or an attachment. Rippling scope: reimbursements.read-write.",
	},
	'reimbursements.uploadAttachment': {
		riskLevel: 'write',
		description:
			"Send the file as `multipart/form-data` in a `file` field. It is stored and appended to the reimbursement's attachments in a single request. Existing attachments are kept. As in Rippling, attachments can still be added after the reimbursement is paid out, finalized, or failed. Attachments are supporting documents, separate from the receipt. Rippling doesn't read their contents or fill in reimbursement fields from them. Attachments can only be removed in Rippling. Uploading the same file again returns the reimbursement without adding another copy, so a request can be retried after a timeout. This applies to files previously attached by this API; older attachments are not deduplicated. File links are left out of the answer; reimbursements.downloadFile returns the receipt or an attachment. Rippling scope: reimbursements.read-write.",
	},
	'reimbursements.uploadReceipt': {
		riskLevel: 'destructive',
		description:
			'Send the receipt file as `multipart/form-data` in a `file` field. It is stored and attached in a single request, replacing the existing receipt, so a retried request does not add a second receipt. Reimbursements that are paid out, finalized, or failed cannot be changed. The receipt is attached without scanning or populating reimbursement fields from its contents. Returns the updated reimbursement in the same shape as reimbursements.get, with the new receipt in `receipt`. For a PDF, `receipt` is an image of its first page; the original PDF is not returned yet. The upload replaces the existing receipt, so the call is rated destructive. File links are left out of the answer; reimbursements.downloadFile returns the receipt or an attachment. Rippling scope: reimbursements.read-write.',
	},
	'scheduledJobAssignments.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a scheduled job assignment. Rippling scope: scheduled-job-assignments.read-write.',
	},
	'scheduledJobAssignments.get': {
		riskLevel: 'read',
		description:
			'Retrieve a specific scheduled job assignment. Rippling scope: scheduled-job-assignments.read.',
	},
	'scheduledJobAssignments.list': {
		riskLevel: 'read',
		description:
			'A list of scheduled job assignments. Rippling scope: scheduled-job-assignments.read.',
	},
	'schedules.create': {
		riskLevel: 'write',
		description: 'Create a new schedule. Rippling scope: schedules.read-write.',
	},
	'schedules.get': {
		riskLevel: 'read',
		description:
			'Retrieve a specific schedule. Rippling scope: schedules.read.',
	},
	'schedules.list': {
		riskLevel: 'read',
		description: 'A list of schedules. Rippling scope: schedules.read.',
	},
	'schedules.update': {
		riskLevel: 'destructive',
		description:
			'Update a specific schedule. A `members_id`, `managers_id` or `observers_id` list sent replaces that whole list, so the call is rated destructive. Rippling scope: schedules.read-write.',
	},
	'shiftAssignments.create': {
		riskLevel: 'write',
		description:
			'Create a new shift assignment. Rippling scope: shiftassignments.read-write.',
	},
	'shiftAssignments.get': {
		riskLevel: 'read',
		description:
			'Retrieve a specific shift assignment. Rippling scope: shiftassignments.read.',
	},
	'shiftAssignments.list': {
		riskLevel: 'read',
		description:
			'A list of shift assignments. Rippling scope: shiftassignments.read.',
	},
	'shiftAssignments.update': {
		riskLevel: 'write',
		description:
			'Update a specific shift assignment. Rippling scope: shiftassignments.read-write.',
	},
	'shiftAssignments.updateCustomFields': {
		riskLevel: 'write',
		description:
			'Update custom fields for a shift assignment. The request body should contain a dictionary mapping custom field names to their values. Rippling scope: shiftassignments.read-write.',
	},
	'shiftInputs.create': {
		riskLevel: 'write',
		description:
			'Create a new shift input. Rippling scope: shift-inputs.read-write.',
	},
	'shiftInputs.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a shift input. Rippling scope: shift-inputs.read-write.',
	},
	'shiftInputs.get': {
		riskLevel: 'read',
		description:
			'Retrieve a specific shift input. Rippling scope: shift-inputs.read.',
	},
	'shiftInputs.list': {
		riskLevel: 'read',
		description: 'A list of shift inputs. Rippling scope: shift-inputs.read.',
	},
	'shiftInputs.update': {
		riskLevel: 'write',
		description:
			'Update a specific shift input. Rippling scope: shift-inputs.read-write.',
	},
	'sites.applyFileOperations': {
		riskLevel: 'destructive',
		description:
			"Apply file and directory operations atomically against the active bundle. The site is served to the company's employees, so the call is rated destructive. Rippling scope: sites.read-write.",
	},
	'sites.create': {
		riskLevel: 'destructive',
		description:
			"Create a new site from a staged upload. Requires permission to create sites. The site is served to the company's employees, so the call is rated destructive. Rippling scope: sites.read-write.",
	},
	'sites.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a site. Rippling scope: sites.read-write.',
	},
	'sites.downloadFile': {
		riskLevel: 'read',
		description:
			"Downloads one file of a site's active bundle. Rippling answers with a short-lived signed link; the plugin reads the file from it, checks it against the SHA-256 Rippling sends, and returns the file, never the link. Find the exact, case-sensitive path with sites.listFiles (`recursive: true`). Returns 404 if the site, active bundle, or requested file does not exist. Rippling answers with a short-lived signed link; the plugin downloads the file from it and returns the file itself, never the link. Rippling scope: sites.read.",
	},
	'sites.get': {
		riskLevel: 'read',
		description: 'Retrieve a specific site. Rippling scope: sites.read.',
	},
	'sites.list': {
		riskLevel: 'read',
		description:
			'Retrieves sites that the user has view or edit access on. Optional query param name filters by case-insensitive substring on display name. Use sites.get for an exact api_name lookup. Rippling scope: sites.read.',
	},
	'sites.listFiles': {
		riskLevel: 'read',
		description:
			'List files and directories from the active bundle. Requires view access to the site. Rippling scope: sites.read.',
	},
	'sites.presignUploadBatch': {
		riskLevel: 'destructive',
		description:
			'Create staged upload records and return presigned S3 POST credentials. The answer holds presigned upload targets: anyone holding one can upload to the staged file, so the call is rated destructive. Rippling scope: sites.read-write.',
	},
	'sites.update': {
		riskLevel: 'destructive',
		description:
			"Update a site. To replace the bundle, pass a file_id from upload-batches/presign. The site is served to the company's employees, so the call is rated destructive. Rippling scope: sites.read-write.",
	},
	'softwareDeployments.create': {
		riskLevel: 'destructive',
		description:
			"Create a new software deployment. Rippling installs the software on the group's managed devices, so the call is rated destructive. Rippling scope: software-deployments.read-write.",
	},
	'softwareDeployments.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a software deployment. Rippling scope: software-deployments.read-write.',
	},
	'softwareDeployments.get': {
		riskLevel: 'read',
		description:
			'Retrieve a specific software deployment. Rippling scope: software-deployments.read.',
	},
	'softwareDeployments.list': {
		riskLevel: 'read',
		description:
			'A list of software deployments. Rippling scope: software-deployments.read.',
	},
	'softwareDeployments.update': {
		riskLevel: 'destructive',
		description:
			"Update a specific software deployment. Rippling installs the software on the group's managed devices, so the call is rated destructive. Rippling scope: software-deployments.read-write.",
	},
	'ssoMe.get': {
		riskLevel: 'read',
		description:
			'SSO information of the current user. Rippling scope: sso-me.read.',
	},
	'supergroupExclusionMembers.list': {
		riskLevel: 'read',
		description:
			'Retrieve supergroup exclusion members matching the input parameters. Rippling scope: supergroups.read.',
	},
	'supergroupExclusionMembers.update': {
		riskLevel: 'destructive',
		description:
			'Update the list of supergroup exclusion members. Supergroups decide app access and policies, so the call is rated destructive. Rippling scope: supergroups.read-write.',
	},
	'supergroupInclusionMembers.list': {
		riskLevel: 'read',
		description:
			'Retrieve supergroup inclusion members matching the input parameters. Rippling scope: supergroups.read.',
	},
	'supergroupInclusionMembers.update': {
		riskLevel: 'destructive',
		description:
			'Update the list of supergroup inclusion members. Supergroups decide app access and policies, so the call is rated destructive. Rippling scope: supergroups.read-write.',
	},
	'supergroupMembers.list': {
		riskLevel: 'read',
		description:
			'Retrieve members for a supergroup. A `group_id` returned by List supergroups or Retrieve a supergroup can return a 404 response when membership is not available. An empty `results` array means the supergroup has no members. Rippling scope: supergroups.read.',
	},
	'supergroups.get': {
		riskLevel: 'read',
		description:
			'Retrieve a specific supergroup. Rippling scope: supergroups.read.',
	},
	'supergroups.list': {
		riskLevel: 'read',
		description:
			'Retrieve supergroups matching the input parameters. Rippling scope: supergroups.read.',
	},
	'teams.create': {
		riskLevel: 'write',
		description: 'Create a new team. Rippling scope: teams.read-write.',
	},
	'teams.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a team. Rippling scope: teams.read-write.',
	},
	'teams.get': {
		riskLevel: 'read',
		description: 'Retrieve a specific team. Rippling scope: teams.read.',
	},
	'teams.list': {
		riskLevel: 'read',
		description: 'A list of teams. Rippling scope: teams.read.',
	},
	'teams.update': {
		riskLevel: 'write',
		description: 'Update a specific team. Rippling scope: teams.read-write.',
	},
	'timeCards.get': {
		riskLevel: 'read',
		description:
			'Retrieve a specific time card. Rippling scope: time-cards.read.',
	},
	'timeCards.list': {
		riskLevel: 'read',
		description: 'A list of time cards. Rippling scope: time-cards.read.',
	},
	'timeEntries.create': {
		riskLevel: 'destructive',
		description:
			'Create a new time entry. Hours reach payroll once approved, so the call is rated destructive. Rippling scope: time-entries.read-write.',
	},
	'timeEntries.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a time entry. Rippling scope: time-entries.read-write.',
	},
	'timeEntries.get': {
		riskLevel: 'read',
		description:
			'Retrieve a specific time entry. Rippling scope: time-entries.read.',
	},
	'timeEntries.list': {
		riskLevel: 'read',
		description: 'A list of time entries. Rippling scope: time-entries.read.',
	},
	'timeEntries.update': {
		riskLevel: 'destructive',
		description:
			'Update a specific time entry. Hours reach payroll once approved, so the call is rated destructive. Rippling scope: time-entries.read-write.',
	},
	'titles.create': {
		riskLevel: 'write',
		description: 'Create a new title. Rippling scope: titles.read-write.',
	},
	'titles.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a title. Rippling scope: titles.read-write.',
	},
	'titles.get': {
		riskLevel: 'read',
		description: 'Retrieve a specific title. Rippling scope: titles.read.',
	},
	'titles.list': {
		riskLevel: 'read',
		description: 'A list of titles. Rippling scope: titles.read.',
	},
	'titles.update': {
		riskLevel: 'write',
		description: 'Update a specific title. Rippling scope: titles.read-write.',
	},
	'tracks.create': {
		riskLevel: 'write',
		description: 'Create a new track. Rippling scope: tracks.read-write.',
	},
	'tracks.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a track. Rippling scope: tracks.read-write.',
	},
	'tracks.get': {
		riskLevel: 'read',
		description: 'Retrieve a specific track. Rippling scope: tracks.read.',
	},
	'tracks.list': {
		riskLevel: 'read',
		description: 'A list of tracks. Rippling scope: tracks.read.',
	},
	'tracks.update': {
		riskLevel: 'write',
		description: 'Update a specific track. Rippling scope: tracks.read-write.',
	},
	'unassignedShifts.assign': {
		riskLevel: 'write',
		description:
			'Assign a worker to an unassigned shift (open shift). The shift must be an open shift and not at capacity. Rippling scope: unassignedshifts.read-write.',
	},
	'unassignedShifts.create': {
		riskLevel: 'write',
		description:
			'Create a new unassigned shift. Rippling scope: unassignedshifts.read-write.',
	},
	'unassignedShifts.get': {
		riskLevel: 'read',
		description:
			'Retrieve a specific unassigned shift. Rippling scope: unassignedshifts.read.',
	},
	'unassignedShifts.list': {
		riskLevel: 'read',
		description:
			'A list of unassigned shifts. Rippling scope: unassignedshifts.read.',
	},
	'unassignedShifts.update': {
		riskLevel: 'write',
		description:
			'Update a specific unassigned shift. Rippling scope: unassignedshifts.read-write.',
	},
	'unassignedShifts.updateCustomFields': {
		riskLevel: 'write',
		description:
			'Update custom fields for a unassigned shift. The request body should contain a dictionary mapping custom field names to their values. Rippling scope: unassignedshifts.read-write.',
	},
	'users.get': {
		riskLevel: 'read',
		description: 'Retrieve a specific user. Rippling scope: users.read.',
	},
	'users.list': {
		riskLevel: 'read',
		description: 'A list of users. Rippling scope: users.read.',
	},
	'workLocations.create': {
		riskLevel: 'write',
		description:
			'Create a new work location. Rippling scope: work-locations.read-write.',
	},
	'workLocations.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a work location. Rippling scope: work-locations.read-write.',
	},
	'workLocations.get': {
		riskLevel: 'read',
		description:
			'Retrieve a specific work location. Rippling scope: work-locations.read.',
	},
	'workLocations.list': {
		riskLevel: 'read',
		description:
			'A list of work locations. Rippling scope: work-locations.read.',
	},
	'workLocations.update': {
		riskLevel: 'write',
		description:
			'Update a specific work location. Rippling scope: work-locations.read-write.',
	},
	'workerTimeSplits.create': {
		riskLevel: 'write',
		description:
			'Create a new worker time split. Rippling scope: worker-time-splits.read-write.',
	},
	'workerTimeSplits.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a worker time split. Rippling scope: worker-time-splits.read-write.',
	},
	'workerTimeSplits.get': {
		riskLevel: 'read',
		description:
			'Retrieve a specific worker time split. Rippling scope: worker-time-splits.read.',
	},
	'workerTimeSplits.list': {
		riskLevel: 'read',
		description:
			'A list of worker time splits. Rippling scope: worker-time-splits.read.',
	},
	'workerTimeSplits.update': {
		riskLevel: 'write',
		description:
			'Update a specific worker time split. Rippling scope: worker-time-splits.read-write.',
	},
	'workers.get': {
		riskLevel: 'read',
		description: 'Retrieve a specific worker. Rippling scope: workers.read.',
	},
	'workers.list': {
		riskLevel: 'read',
		description: 'A list of workers. Rippling scope: workers.read.',
	},
	'workers.search': {
		riskLevel: 'read',
		description:
			'Searches permission-visible workers by name or work email. The token needs the `workers.read` scope. Worker search requires Platform API Tier 1 eligibility. Returns a bounded result set with no next link; refine `text` for more matches. Use workers.list for paginated field filtering. Expanding `user` to display a name also requires `users.read`. Search results do not grant access to other records. Rippling scope: workers.read.',
	},
	'workflowExecutions.create': {
		riskLevel: 'destructive',
		description:
			"Launches a new execution of the workflow's current published version. The workflow must use a manual trigger and be published and enabled, and the caller's role must have permission to run it. The request body must be empty: manual workflow executions accept no input parameters. Executions are not idempotent: every successful call starts a real execution with real side effects (messages, callbacks), and a duplicate request starts a second execution. Do not retry automatically; check an execution's status with workflowExecutions.get instead. The code or automation runs with the company's data, so the call is rated destructive. Rippling scope: workflow-executions.read-write.",
	},
	'workflowExecutions.get': {
		riskLevel: 'read',
		description:
			"Returns a workflow execution's current status. Poll until the status reaches a terminal value (`completed`, `failed`, or `cancelled`); all other values are transitional. Rippling scopes: workflow-executions.read, workflow-executions.read-write.",
	},
	'workflows.create': {
		riskLevel: 'destructive',
		description:
			"Create a workflow. The code or automation runs with the company's data, so the call is rated destructive. Rippling scope: workflows.read-write.",
	},
	'workflows.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a workflow. Rippling scope: workflows.read-write.',
	},
	'workflows.get': {
		riskLevel: 'read',
		description: 'Retrieve a workflow. Rippling scope: workflows.read.',
	},
	'workflows.list': {
		riskLevel: 'read',
		description: 'List workflows. Rippling scope: workflows.read.',
	},
	'workflows.update': {
		riskLevel: 'destructive',
		description:
			"Update a workflow. The code or automation runs with the company's data, so the call is rated destructive. Rippling scope: workflows.read-write.",
	},
} as const satisfies RequiredPluginEndpointMeta<typeof ripplingEndpointsNested>;
