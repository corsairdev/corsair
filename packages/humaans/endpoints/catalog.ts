// Generated with endpoints/operation-types.ts from Humaans's OpenAPI spec:
// one entry per operation in humaans-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { humaansSchemaEntry } from './openapi-schema';
import { createHumaansOperation as op } from './operations';

export const humaansEndpointsNested = {
	bankAccounts: {
		create: op('bankAccounts.create'),
		delete: op('bankAccounts.delete'),
		get: op('bankAccounts.get'),
		list: op('bankAccounts.list'),
		update: op('bankAccounts.update'),
	},
	companies: {
		get: op('companies.get'),
		list: op('companies.list'),
		update: op('companies.update'),
	},
	compensationTypes: {
		get: op('compensationTypes.get'),
		list: op('compensationTypes.list'),
	},
	compensations: {
		create: op('compensations.create'),
		delete: op('compensations.delete'),
		get: op('compensations.get'),
		list: op('compensations.list'),
		update: op('compensations.update'),
	},
	contractTypes: {
		create: op('contractTypes.create'),
		delete: op('contractTypes.delete'),
		get: op('contractTypes.get'),
		list: op('contractTypes.list'),
		update: op('contractTypes.update'),
	},
	customFields: {
		create: op('customFields.create'),
		delete: op('customFields.delete'),
		get: op('customFields.get'),
		list: op('customFields.list'),
		update: op('customFields.update'),
	},
	customValues: {
		create: op('customValues.create'),
		delete: op('customValues.delete'),
		get: op('customValues.get'),
		list: op('customValues.list'),
		update: op('customValues.update'),
	},
	dataExports: {
		delete: op('dataExports.delete'),
	},
	documentTypes: {
		create: op('documentTypes.create'),
		delete: op('documentTypes.delete'),
		list: op('documentTypes.list'),
		update: op('documentTypes.update'),
	},
	documents: {
		create: op('documents.create'),
		delete: op('documents.delete'),
		get: op('documents.get'),
		list: op('documents.list'),
		update: op('documents.update'),
	},
	emergencyContacts: {
		create: op('emergencyContacts.create'),
		delete: op('emergencyContacts.delete'),
		get: op('emergencyContacts.get'),
		list: op('emergencyContacts.list'),
		update: op('emergencyContacts.update'),
	},
	employmentTerms: {
		create: op('employmentTerms.create'),
		delete: op('employmentTerms.delete'),
		get: op('employmentTerms.get'),
		list: op('employmentTerms.list'),
		update: op('employmentTerms.update'),
	},
	equipment: {
		create: op('equipment.create'),
		delete: op('equipment.delete'),
		get: op('equipment.get'),
		list: op('equipment.list'),
		update: op('equipment.update'),
	},
	equipmentNames: {
		list: op('equipmentNames.list'),
	},
	equipmentTypes: {
		list: op('equipmentTypes.list'),
	},
	identityDocumentTypes: {
		list: op('identityDocumentTypes.list'),
	},
	identityDocuments: {
		create: op('identityDocuments.create'),
		delete: op('identityDocuments.delete'),
		get: op('identityDocuments.get'),
		list: op('identityDocuments.list'),
		update: op('identityDocuments.update'),
	},
	jobLibraryLevels: {
		create: op('jobLibraryLevels.create'),
		delete: op('jobLibraryLevels.delete'),
		get: op('jobLibraryLevels.get'),
		list: op('jobLibraryLevels.list'),
		update: op('jobLibraryLevels.update'),
	},
	jobLibraryProfiles: {
		create: op('jobLibraryProfiles.create'),
		delete: op('jobLibraryProfiles.delete'),
		get: op('jobLibraryProfiles.get'),
		list: op('jobLibraryProfiles.list'),
		update: op('jobLibraryProfiles.update'),
	},
	jobLibraryRoles: {
		create: op('jobLibraryRoles.create'),
		delete: op('jobLibraryRoles.delete'),
		get: op('jobLibraryRoles.get'),
		list: op('jobLibraryRoles.list'),
		update: op('jobLibraryRoles.update'),
	},
	jobRoles: {
		create: op('jobRoles.create'),
		delete: op('jobRoles.delete'),
		get: op('jobRoles.get'),
		list: op('jobRoles.list'),
		update: op('jobRoles.update'),
	},
	leavingReasons: {
		create: op('leavingReasons.create'),
		delete: op('leavingReasons.delete'),
		get: op('leavingReasons.get'),
		list: op('leavingReasons.list'),
		update: op('leavingReasons.update'),
	},
	locations: {
		create: op('locations.create'),
		delete: op('locations.delete'),
		get: op('locations.get'),
		list: op('locations.list'),
		update: op('locations.update'),
	},
	me: {
		list: op('me.list'),
	},
	orgHierarchies: {
		get: op('orgHierarchies.get'),
		list: op('orgHierarchies.list'),
	},
	orgUnitAssignments: {
		get: op('orgUnitAssignments.get'),
		list: op('orgUnitAssignments.list'),
	},
	orgUnits: {
		get: op('orgUnits.get'),
		list: op('orgUnits.list'),
	},
	people: {
		create: op('people.create'),
		delete: op('people.delete'),
		get: op('people.get'),
		list: op('people.list'),
		update: op('people.update'),
	},
	performanceCycleInstances: {
		get: op('performanceCycleInstances.get'),
		list: op('performanceCycleInstances.list'),
	},
	performanceCycleReviewTemplates: {
		get: op('performanceCycleReviewTemplates.get'),
		list: op('performanceCycleReviewTemplates.list'),
	},
	performanceCycleReviews: {
		get: op('performanceCycleReviews.get'),
		list: op('performanceCycleReviews.list'),
	},
	performanceCycles: {
		get: op('performanceCycles.get'),
		list: op('performanceCycles.list'),
	},
	publicHolidayCalendarDays: {
		create: op('publicHolidayCalendarDays.create'),
		delete: op('publicHolidayCalendarDays.delete'),
		get: op('publicHolidayCalendarDays.get'),
		list: op('publicHolidayCalendarDays.list'),
		update: op('publicHolidayCalendarDays.update'),
	},
	publicHolidayCalendars: {
		list: op('publicHolidayCalendars.list'),
	},
	publicHolidays: {
		list: op('publicHolidays.list'),
	},
	spaces: {
		create: op('spaces.create'),
		delete: op('spaces.delete'),
		get: op('spaces.get'),
		list: op('spaces.list'),
		update: op('spaces.update'),
	},
	timeAway: {
		create: op('timeAway.create'),
		delete: op('timeAway.delete'),
		get: op('timeAway.get'),
		list: op('timeAway.list'),
		update: op('timeAway.update'),
	},
	timeAwayAdjustments: {
		create: op('timeAwayAdjustments.create'),
		delete: op('timeAwayAdjustments.delete'),
		get: op('timeAwayAdjustments.get'),
		list: op('timeAwayAdjustments.list'),
		update: op('timeAwayAdjustments.update'),
	},
	timeAwayAllocations: {
		create: op('timeAwayAllocations.create'),
		delete: op('timeAwayAllocations.delete'),
		get: op('timeAwayAllocations.get'),
		list: op('timeAwayAllocations.list'),
		update: op('timeAwayAllocations.update'),
	},
	timeAwayPeriods: {
		list: op('timeAwayPeriods.list'),
	},
	timeAwayPolicies: {
		create: op('timeAwayPolicies.create'),
		delete: op('timeAwayPolicies.delete'),
		get: op('timeAwayPolicies.get'),
		list: op('timeAwayPolicies.list'),
		update: op('timeAwayPolicies.update'),
	},
	timeAwayTypes: {
		create: op('timeAwayTypes.create'),
		delete: op('timeAwayTypes.delete'),
		get: op('timeAwayTypes.get'),
		list: op('timeAwayTypes.list'),
		update: op('timeAwayTypes.update'),
	},
	timesheetEntries: {
		create: op('timesheetEntries.create'),
		delete: op('timesheetEntries.delete'),
		get: op('timesheetEntries.get'),
		list: op('timesheetEntries.list'),
		update: op('timesheetEntries.update'),
	},
	timesheetSubmissions: {
		create: op('timesheetSubmissions.create'),
		delete: op('timesheetSubmissions.delete'),
		get: op('timesheetSubmissions.get'),
		list: op('timesheetSubmissions.list'),
		update: op('timesheetSubmissions.update'),
	},
	tokenInfo: {
		get: op('tokenInfo.get'),
	},
	webhooks: {
		create: op('webhooks.create'),
		delete: op('webhooks.delete'),
		get: op('webhooks.get'),
		list: op('webhooks.list'),
		update: op('webhooks.update'),
	},
	workingPatternAllocations: {
		create: op('workingPatternAllocations.create'),
		delete: op('workingPatternAllocations.delete'),
		get: op('workingPatternAllocations.get'),
		list: op('workingPatternAllocations.list'),
		update: op('workingPatternAllocations.update'),
	},
	workingPatterns: {
		create: op('workingPatterns.create'),
		delete: op('workingPatterns.delete'),
		get: op('workingPatterns.get'),
		list: op('workingPatterns.list'),
		update: op('workingPatterns.update'),
	},
} as const;

export const humaansEndpointSchemas = {
	'bankAccounts.create': humaansSchemaEntry('bankAccounts.create'),
	'bankAccounts.delete': humaansSchemaEntry('bankAccounts.delete'),
	'bankAccounts.get': humaansSchemaEntry('bankAccounts.get'),
	'bankAccounts.list': humaansSchemaEntry('bankAccounts.list'),
	'bankAccounts.update': humaansSchemaEntry('bankAccounts.update'),
	'companies.get': humaansSchemaEntry('companies.get'),
	'companies.list': humaansSchemaEntry('companies.list'),
	'companies.update': humaansSchemaEntry('companies.update'),
	'compensationTypes.get': humaansSchemaEntry('compensationTypes.get'),
	'compensationTypes.list': humaansSchemaEntry('compensationTypes.list'),
	'compensations.create': humaansSchemaEntry('compensations.create'),
	'compensations.delete': humaansSchemaEntry('compensations.delete'),
	'compensations.get': humaansSchemaEntry('compensations.get'),
	'compensations.list': humaansSchemaEntry('compensations.list'),
	'compensations.update': humaansSchemaEntry('compensations.update'),
	'contractTypes.create': humaansSchemaEntry('contractTypes.create'),
	'contractTypes.delete': humaansSchemaEntry('contractTypes.delete'),
	'contractTypes.get': humaansSchemaEntry('contractTypes.get'),
	'contractTypes.list': humaansSchemaEntry('contractTypes.list'),
	'contractTypes.update': humaansSchemaEntry('contractTypes.update'),
	'customFields.create': humaansSchemaEntry('customFields.create'),
	'customFields.delete': humaansSchemaEntry('customFields.delete'),
	'customFields.get': humaansSchemaEntry('customFields.get'),
	'customFields.list': humaansSchemaEntry('customFields.list'),
	'customFields.update': humaansSchemaEntry('customFields.update'),
	'customValues.create': humaansSchemaEntry('customValues.create'),
	'customValues.delete': humaansSchemaEntry('customValues.delete'),
	'customValues.get': humaansSchemaEntry('customValues.get'),
	'customValues.list': humaansSchemaEntry('customValues.list'),
	'customValues.update': humaansSchemaEntry('customValues.update'),
	'dataExports.delete': humaansSchemaEntry('dataExports.delete'),
	'documentTypes.create': humaansSchemaEntry('documentTypes.create'),
	'documentTypes.delete': humaansSchemaEntry('documentTypes.delete'),
	'documentTypes.list': humaansSchemaEntry('documentTypes.list'),
	'documentTypes.update': humaansSchemaEntry('documentTypes.update'),
	'documents.create': humaansSchemaEntry('documents.create'),
	'documents.delete': humaansSchemaEntry('documents.delete'),
	'documents.get': humaansSchemaEntry('documents.get'),
	'documents.list': humaansSchemaEntry('documents.list'),
	'documents.update': humaansSchemaEntry('documents.update'),
	'emergencyContacts.create': humaansSchemaEntry('emergencyContacts.create'),
	'emergencyContacts.delete': humaansSchemaEntry('emergencyContacts.delete'),
	'emergencyContacts.get': humaansSchemaEntry('emergencyContacts.get'),
	'emergencyContacts.list': humaansSchemaEntry('emergencyContacts.list'),
	'emergencyContacts.update': humaansSchemaEntry('emergencyContacts.update'),
	'employmentTerms.create': humaansSchemaEntry('employmentTerms.create'),
	'employmentTerms.delete': humaansSchemaEntry('employmentTerms.delete'),
	'employmentTerms.get': humaansSchemaEntry('employmentTerms.get'),
	'employmentTerms.list': humaansSchemaEntry('employmentTerms.list'),
	'employmentTerms.update': humaansSchemaEntry('employmentTerms.update'),
	'equipment.create': humaansSchemaEntry('equipment.create'),
	'equipment.delete': humaansSchemaEntry('equipment.delete'),
	'equipment.get': humaansSchemaEntry('equipment.get'),
	'equipment.list': humaansSchemaEntry('equipment.list'),
	'equipment.update': humaansSchemaEntry('equipment.update'),
	'equipmentNames.list': humaansSchemaEntry('equipmentNames.list'),
	'equipmentTypes.list': humaansSchemaEntry('equipmentTypes.list'),
	'identityDocumentTypes.list': humaansSchemaEntry(
		'identityDocumentTypes.list',
	),
	'identityDocuments.create': humaansSchemaEntry('identityDocuments.create'),
	'identityDocuments.delete': humaansSchemaEntry('identityDocuments.delete'),
	'identityDocuments.get': humaansSchemaEntry('identityDocuments.get'),
	'identityDocuments.list': humaansSchemaEntry('identityDocuments.list'),
	'identityDocuments.update': humaansSchemaEntry('identityDocuments.update'),
	'jobLibraryLevels.create': humaansSchemaEntry('jobLibraryLevels.create'),
	'jobLibraryLevels.delete': humaansSchemaEntry('jobLibraryLevels.delete'),
	'jobLibraryLevels.get': humaansSchemaEntry('jobLibraryLevels.get'),
	'jobLibraryLevels.list': humaansSchemaEntry('jobLibraryLevels.list'),
	'jobLibraryLevels.update': humaansSchemaEntry('jobLibraryLevels.update'),
	'jobLibraryProfiles.create': humaansSchemaEntry('jobLibraryProfiles.create'),
	'jobLibraryProfiles.delete': humaansSchemaEntry('jobLibraryProfiles.delete'),
	'jobLibraryProfiles.get': humaansSchemaEntry('jobLibraryProfiles.get'),
	'jobLibraryProfiles.list': humaansSchemaEntry('jobLibraryProfiles.list'),
	'jobLibraryProfiles.update': humaansSchemaEntry('jobLibraryProfiles.update'),
	'jobLibraryRoles.create': humaansSchemaEntry('jobLibraryRoles.create'),
	'jobLibraryRoles.delete': humaansSchemaEntry('jobLibraryRoles.delete'),
	'jobLibraryRoles.get': humaansSchemaEntry('jobLibraryRoles.get'),
	'jobLibraryRoles.list': humaansSchemaEntry('jobLibraryRoles.list'),
	'jobLibraryRoles.update': humaansSchemaEntry('jobLibraryRoles.update'),
	'jobRoles.create': humaansSchemaEntry('jobRoles.create'),
	'jobRoles.delete': humaansSchemaEntry('jobRoles.delete'),
	'jobRoles.get': humaansSchemaEntry('jobRoles.get'),
	'jobRoles.list': humaansSchemaEntry('jobRoles.list'),
	'jobRoles.update': humaansSchemaEntry('jobRoles.update'),
	'leavingReasons.create': humaansSchemaEntry('leavingReasons.create'),
	'leavingReasons.delete': humaansSchemaEntry('leavingReasons.delete'),
	'leavingReasons.get': humaansSchemaEntry('leavingReasons.get'),
	'leavingReasons.list': humaansSchemaEntry('leavingReasons.list'),
	'leavingReasons.update': humaansSchemaEntry('leavingReasons.update'),
	'locations.create': humaansSchemaEntry('locations.create'),
	'locations.delete': humaansSchemaEntry('locations.delete'),
	'locations.get': humaansSchemaEntry('locations.get'),
	'locations.list': humaansSchemaEntry('locations.list'),
	'locations.update': humaansSchemaEntry('locations.update'),
	'me.list': humaansSchemaEntry('me.list'),
	'orgHierarchies.get': humaansSchemaEntry('orgHierarchies.get'),
	'orgHierarchies.list': humaansSchemaEntry('orgHierarchies.list'),
	'orgUnitAssignments.get': humaansSchemaEntry('orgUnitAssignments.get'),
	'orgUnitAssignments.list': humaansSchemaEntry('orgUnitAssignments.list'),
	'orgUnits.get': humaansSchemaEntry('orgUnits.get'),
	'orgUnits.list': humaansSchemaEntry('orgUnits.list'),
	'people.create': humaansSchemaEntry('people.create'),
	'people.delete': humaansSchemaEntry('people.delete'),
	'people.get': humaansSchemaEntry('people.get'),
	'people.list': humaansSchemaEntry('people.list'),
	'people.update': humaansSchemaEntry('people.update'),
	'performanceCycleInstances.get': humaansSchemaEntry(
		'performanceCycleInstances.get',
	),
	'performanceCycleInstances.list': humaansSchemaEntry(
		'performanceCycleInstances.list',
	),
	'performanceCycleReviewTemplates.get': humaansSchemaEntry(
		'performanceCycleReviewTemplates.get',
	),
	'performanceCycleReviewTemplates.list': humaansSchemaEntry(
		'performanceCycleReviewTemplates.list',
	),
	'performanceCycleReviews.get': humaansSchemaEntry(
		'performanceCycleReviews.get',
	),
	'performanceCycleReviews.list': humaansSchemaEntry(
		'performanceCycleReviews.list',
	),
	'performanceCycles.get': humaansSchemaEntry('performanceCycles.get'),
	'performanceCycles.list': humaansSchemaEntry('performanceCycles.list'),
	'publicHolidayCalendarDays.create': humaansSchemaEntry(
		'publicHolidayCalendarDays.create',
	),
	'publicHolidayCalendarDays.delete': humaansSchemaEntry(
		'publicHolidayCalendarDays.delete',
	),
	'publicHolidayCalendarDays.get': humaansSchemaEntry(
		'publicHolidayCalendarDays.get',
	),
	'publicHolidayCalendarDays.list': humaansSchemaEntry(
		'publicHolidayCalendarDays.list',
	),
	'publicHolidayCalendarDays.update': humaansSchemaEntry(
		'publicHolidayCalendarDays.update',
	),
	'publicHolidayCalendars.list': humaansSchemaEntry(
		'publicHolidayCalendars.list',
	),
	'publicHolidays.list': humaansSchemaEntry('publicHolidays.list'),
	'spaces.create': humaansSchemaEntry('spaces.create'),
	'spaces.delete': humaansSchemaEntry('spaces.delete'),
	'spaces.get': humaansSchemaEntry('spaces.get'),
	'spaces.list': humaansSchemaEntry('spaces.list'),
	'spaces.update': humaansSchemaEntry('spaces.update'),
	'timeAway.create': humaansSchemaEntry('timeAway.create'),
	'timeAway.delete': humaansSchemaEntry('timeAway.delete'),
	'timeAway.get': humaansSchemaEntry('timeAway.get'),
	'timeAway.list': humaansSchemaEntry('timeAway.list'),
	'timeAway.update': humaansSchemaEntry('timeAway.update'),
	'timeAwayAdjustments.create': humaansSchemaEntry(
		'timeAwayAdjustments.create',
	),
	'timeAwayAdjustments.delete': humaansSchemaEntry(
		'timeAwayAdjustments.delete',
	),
	'timeAwayAdjustments.get': humaansSchemaEntry('timeAwayAdjustments.get'),
	'timeAwayAdjustments.list': humaansSchemaEntry('timeAwayAdjustments.list'),
	'timeAwayAdjustments.update': humaansSchemaEntry(
		'timeAwayAdjustments.update',
	),
	'timeAwayAllocations.create': humaansSchemaEntry(
		'timeAwayAllocations.create',
	),
	'timeAwayAllocations.delete': humaansSchemaEntry(
		'timeAwayAllocations.delete',
	),
	'timeAwayAllocations.get': humaansSchemaEntry('timeAwayAllocations.get'),
	'timeAwayAllocations.list': humaansSchemaEntry('timeAwayAllocations.list'),
	'timeAwayAllocations.update': humaansSchemaEntry(
		'timeAwayAllocations.update',
	),
	'timeAwayPeriods.list': humaansSchemaEntry('timeAwayPeriods.list'),
	'timeAwayPolicies.create': humaansSchemaEntry('timeAwayPolicies.create'),
	'timeAwayPolicies.delete': humaansSchemaEntry('timeAwayPolicies.delete'),
	'timeAwayPolicies.get': humaansSchemaEntry('timeAwayPolicies.get'),
	'timeAwayPolicies.list': humaansSchemaEntry('timeAwayPolicies.list'),
	'timeAwayPolicies.update': humaansSchemaEntry('timeAwayPolicies.update'),
	'timeAwayTypes.create': humaansSchemaEntry('timeAwayTypes.create'),
	'timeAwayTypes.delete': humaansSchemaEntry('timeAwayTypes.delete'),
	'timeAwayTypes.get': humaansSchemaEntry('timeAwayTypes.get'),
	'timeAwayTypes.list': humaansSchemaEntry('timeAwayTypes.list'),
	'timeAwayTypes.update': humaansSchemaEntry('timeAwayTypes.update'),
	'timesheetEntries.create': humaansSchemaEntry('timesheetEntries.create'),
	'timesheetEntries.delete': humaansSchemaEntry('timesheetEntries.delete'),
	'timesheetEntries.get': humaansSchemaEntry('timesheetEntries.get'),
	'timesheetEntries.list': humaansSchemaEntry('timesheetEntries.list'),
	'timesheetEntries.update': humaansSchemaEntry('timesheetEntries.update'),
	'timesheetSubmissions.create': humaansSchemaEntry(
		'timesheetSubmissions.create',
	),
	'timesheetSubmissions.delete': humaansSchemaEntry(
		'timesheetSubmissions.delete',
	),
	'timesheetSubmissions.get': humaansSchemaEntry('timesheetSubmissions.get'),
	'timesheetSubmissions.list': humaansSchemaEntry('timesheetSubmissions.list'),
	'timesheetSubmissions.update': humaansSchemaEntry(
		'timesheetSubmissions.update',
	),
	'tokenInfo.get': humaansSchemaEntry('tokenInfo.get'),
	'webhooks.create': humaansSchemaEntry('webhooks.create'),
	'webhooks.delete': humaansSchemaEntry('webhooks.delete'),
	'webhooks.get': humaansSchemaEntry('webhooks.get'),
	'webhooks.list': humaansSchemaEntry('webhooks.list'),
	'webhooks.update': humaansSchemaEntry('webhooks.update'),
	'workingPatternAllocations.create': humaansSchemaEntry(
		'workingPatternAllocations.create',
	),
	'workingPatternAllocations.delete': humaansSchemaEntry(
		'workingPatternAllocations.delete',
	),
	'workingPatternAllocations.get': humaansSchemaEntry(
		'workingPatternAllocations.get',
	),
	'workingPatternAllocations.list': humaansSchemaEntry(
		'workingPatternAllocations.list',
	),
	'workingPatternAllocations.update': humaansSchemaEntry(
		'workingPatternAllocations.update',
	),
	'workingPatterns.create': humaansSchemaEntry('workingPatterns.create'),
	'workingPatterns.delete': humaansSchemaEntry('workingPatterns.delete'),
	'workingPatterns.get': humaansSchemaEntry('workingPatterns.get'),
	'workingPatterns.list': humaansSchemaEntry('workingPatterns.list'),
	'workingPatterns.update': humaansSchemaEntry('workingPatterns.update'),
} satisfies RequiredPluginEndpointSchemas<typeof humaansEndpointsNested>;

export const humaansEndpointMeta = {
	'bankAccounts.create': {
		riskLevel: 'destructive',
		description:
			'Create a bank account. Uses the connected company and the permissions of the access token.',
	},
	'bankAccounts.delete': {
		riskLevel: 'destructive',
		description: 'Permanently deletes a bank account. It cannot be undone.',
	},
	'bankAccounts.get': {
		riskLevel: 'read',
		description: 'Retrieves the bank account with the given ID.',
	},
	'bankAccounts.list': {
		riskLevel: 'read',
		description: 'Returns a list of bank accounts.',
	},
	'bankAccounts.update': {
		riskLevel: 'destructive',
		description:
			'Update a bank account. Uses the connected company and the permissions of the access token.',
	},
	'companies.get': {
		riskLevel: 'read',
		description: 'Retrieves the company with the given ID.',
	},
	'companies.list': {
		riskLevel: 'read',
		description: 'Returns a list of companies.',
	},
	'companies.update': {
		riskLevel: 'write',
		description:
			'Update a company. Uses the connected company and the permissions of the access token.',
	},
	'compensationTypes.get': {
		riskLevel: 'read',
		description: 'Retrieves the compensation type with the given ID.',
	},
	'compensationTypes.list': {
		riskLevel: 'read',
		description: 'Returns a list of compensation types.',
	},
	'compensations.create': {
		riskLevel: 'destructive',
		description:
			'Any number of compensations can be created per each employee, but only the compensation with the highest effectiveDate that is not in the future will be considered as the active compensation of that compensation type. Note, that to preserve accurate records and history typically you want to create new compensations instead of editing existing ones when amounts, periods or other aspects of the compensation change.',
	},
	'compensations.delete': {
		riskLevel: 'destructive',
		description: 'Permanently deletes a compensation. It cannot be undone.',
	},
	'compensations.get': {
		riskLevel: 'read',
		description: 'Retrieves the compensation with the given ID.',
	},
	'compensations.list': {
		riskLevel: 'read',
		description: 'Returns a list of compensations.',
	},
	'compensations.update': {
		riskLevel: 'destructive',
		description:
			'Updates the compensation object. Note, that to preserve accurate records and history typically you want to create new compensations instead of editing existing ones when amounts, periods or other aspects of the compensation change.',
	},
	'contractTypes.create': {
		riskLevel: 'write',
		description:
			'Create a contract type. Uses the connected company and the permissions of the access token.',
	},
	'contractTypes.delete': {
		riskLevel: 'destructive',
		description:
			'Deletes the contract type. Contract types used by any employment terms cannot be deleted, archive them instead.',
	},
	'contractTypes.get': {
		riskLevel: 'read',
		description: 'Retrieves the contract type with the given ID.',
	},
	'contractTypes.list': {
		riskLevel: 'read',
		description: 'Returns a list of contract types.',
	},
	'contractTypes.update': {
		riskLevel: 'write',
		description:
			'Updates the contract type. Renaming it also updates contractType on the people it applies to. Archive a contract type that is no longer used with isArchived .',
	},
	'customFields.create': {
		riskLevel: 'write',
		description:
			'Create a custom field. Uses the connected company and the permissions of the access token.',
	},
	'customFields.delete': {
		riskLevel: 'destructive',
		description: 'Permanently deletes a custom field. It cannot be undone.',
	},
	'customFields.get': {
		riskLevel: 'read',
		description: 'Retrieves the custom field with the given ID.',
	},
	'customFields.list': {
		riskLevel: 'read',
		description: 'Returns a list of custom fields.',
	},
	'customFields.update': {
		riskLevel: 'write',
		description:
			'Update a custom field. Uses the connected company and the permissions of the access token.',
	},
	'customValues.create': {
		riskLevel: 'write',
		description:
			'Create a custom value. Uses the connected company and the permissions of the access token.',
	},
	'customValues.delete': {
		riskLevel: 'destructive',
		description: 'Permanently deletes a custom value. It cannot be undone.',
	},
	'customValues.get': {
		riskLevel: 'read',
		description: 'Retrieves the custom value with the given ID.',
	},
	'customValues.list': {
		riskLevel: 'read',
		description: 'Returns a list of custom values.',
	},
	'customValues.update': {
		riskLevel: 'write',
		description:
			'Update a custom value. Uses the connected company and the permissions of the access token.',
	},
	'dataExports.delete': {
		riskLevel: 'destructive',
		description:
			'Permanently deletes a data export. It cannot be undone. Note that data exports expire automatically after a short period of time.',
	},
	'documentTypes.create': {
		riskLevel: 'write',
		description:
			'Create a document type. Uses the connected company and the permissions of the access token.',
	},
	'documentTypes.delete': {
		riskLevel: 'destructive',
		description: 'Permanently deletes a document type. It cannot be undone.',
	},
	'documentTypes.list': {
		riskLevel: 'read',
		description: 'Returns a list of document types.',
	},
	'documentTypes.update': {
		riskLevel: 'write',
		description:
			'Update a document type. Uses the connected company and the permissions of the access token.',
	},
	'documents.create': {
		riskLevel: 'destructive',
		description:
			'Create a document. Uses the connected company and the permissions of the access token.',
	},
	'documents.delete': {
		riskLevel: 'destructive',
		description: 'Permanently deletes a document. It cannot be undone.',
	},
	'documents.get': {
		riskLevel: 'read',
		description: 'Retrieves the document with the given ID.',
	},
	'documents.list': {
		riskLevel: 'read',
		description: 'Returns a list of documents.',
	},
	'documents.update': {
		riskLevel: 'destructive',
		description:
			'Update a document. Uses the connected company and the permissions of the access token.',
	},
	'emergencyContacts.create': {
		riskLevel: 'write',
		description:
			'Create an emergency contact. Uses the connected company and the permissions of the access token.',
	},
	'emergencyContacts.delete': {
		riskLevel: 'destructive',
		description:
			'Permanently deletes an emergency contact. It cannot be undone.',
	},
	'emergencyContacts.get': {
		riskLevel: 'read',
		description: 'Retrieves the emergency contact with the given ID.',
	},
	'emergencyContacts.list': {
		riskLevel: 'read',
		description: 'Returns a list of emergency contacts.',
	},
	'emergencyContacts.update': {
		riskLevel: 'write',
		description:
			'Update an emergency contact. Uses the connected company and the permissions of the access token.',
	},
	'employmentTerms.create': {
		riskLevel: 'write',
		description:
			'Creates employment terms that take effect on effectiveDate . Fields that are omitted keep the values of the terms in effect before effectiveDate , except note and customValues . To keep an accurate history, create new terms when something changes rather than editing existing ones.',
	},
	'employmentTerms.delete': {
		riskLevel: 'destructive',
		description:
			'Deletes the employment terms. The previous terms stay in effect until the next ones take effect.',
	},
	'employmentTerms.get': {
		riskLevel: 'read',
		description: 'Retrieves the employment terms record with the given ID.',
	},
	'employmentTerms.list': {
		riskLevel: 'read',
		description:
			'Returns a list of employment terms. To get the full history of a person, filter by personId and sort with $sort[effectiveDate]=1 .',
	},
	'employmentTerms.update': {
		riskLevel: 'write',
		description:
			'Updates the employment terms object. To keep an accurate history, create new terms when something changes rather than editing existing ones.',
	},
	'equipment.create': {
		riskLevel: 'write',
		description:
			'Create an equipment. Uses the connected company and the permissions of the access token.',
	},
	'equipment.delete': {
		riskLevel: 'destructive',
		description: 'Permanently deletes an equipment. It cannot be undone.',
	},
	'equipment.get': {
		riskLevel: 'read',
		description: 'Retrieves the equipment with the given ID.',
	},
	'equipment.list': {
		riskLevel: 'read',
		description: 'Returns a list of equipment.',
	},
	'equipment.update': {
		riskLevel: 'write',
		description:
			'Update an equipment. Uses the connected company and the permissions of the access token.',
	},
	'equipmentNames.list': {
		riskLevel: 'read',
		description: 'Returns a list of equipment names.',
	},
	'equipmentTypes.list': {
		riskLevel: 'read',
		description: 'Returns a list of equipment types.',
	},
	'identityDocumentTypes.list': {
		riskLevel: 'read',
		description: 'Returns a list of identity document types.',
	},
	'identityDocuments.create': {
		riskLevel: 'write',
		description:
			'Create an identity document. Uses the connected company and the permissions of the access token.',
	},
	'identityDocuments.delete': {
		riskLevel: 'destructive',
		description:
			'Permanently deletes an identity document. It cannot be undone.',
	},
	'identityDocuments.get': {
		riskLevel: 'read',
		description: 'Retrieves the identity document with the given ID.',
	},
	'identityDocuments.list': {
		riskLevel: 'read',
		description: 'Returns a list of identity documents.',
	},
	'identityDocuments.update': {
		riskLevel: 'write',
		description:
			'Update an identity document. Uses the connected company and the permissions of the access token.',
	},
	'jobLibraryLevels.create': {
		riskLevel: 'write',
		description:
			'Create a job library level. Uses the connected company and the permissions of the access token.',
	},
	'jobLibraryLevels.delete': {
		riskLevel: 'destructive',
		description:
			'Permanently deletes a job library level. It cannot be undone.',
	},
	'jobLibraryLevels.get': {
		riskLevel: 'read',
		description: 'Retrieves the job library level with the given ID.',
	},
	'jobLibraryLevels.list': {
		riskLevel: 'read',
		description: 'Returns a list of job library levels.',
	},
	'jobLibraryLevels.update': {
		riskLevel: 'write',
		description:
			'Update a job library level. Uses the connected company and the permissions of the access token.',
	},
	'jobLibraryProfiles.create': {
		riskLevel: 'write',
		description:
			'Create a job library profile. Uses the connected company and the permissions of the access token.',
	},
	'jobLibraryProfiles.delete': {
		riskLevel: 'destructive',
		description:
			'Permanently deletes a job library profile. It cannot be undone.',
	},
	'jobLibraryProfiles.get': {
		riskLevel: 'read',
		description: 'Retrieves the job library profile with the given ID.',
	},
	'jobLibraryProfiles.list': {
		riskLevel: 'read',
		description: 'Returns a list of job library profiles.',
	},
	'jobLibraryProfiles.update': {
		riskLevel: 'write',
		description:
			'Update a job library profile. Uses the connected company and the permissions of the access token.',
	},
	'jobLibraryRoles.create': {
		riskLevel: 'write',
		description:
			'Create a job library role. Uses the connected company and the permissions of the access token.',
	},
	'jobLibraryRoles.delete': {
		riskLevel: 'destructive',
		description: 'Permanently deletes a job library role. It cannot be undone.',
	},
	'jobLibraryRoles.get': {
		riskLevel: 'read',
		description: 'Retrieves the job library role with the given ID.',
	},
	'jobLibraryRoles.list': {
		riskLevel: 'read',
		description: 'Returns a list of job library roles.',
	},
	'jobLibraryRoles.update': {
		riskLevel: 'write',
		description:
			'Update a job library role. Uses the connected company and the permissions of the access token.',
	},
	'jobRoles.create': {
		riskLevel: 'destructive',
		description:
			'An employee can have any number of job roles. The role in effect is the one with the latest effectiveDate that is not in the future. To keep an accurate history, create a new role when a job title, manager or other part of the role changes, rather than editing the existing one. Custom values are not copied from the previous role, so include them in customValues .',
	},
	'jobRoles.delete': {
		riskLevel: 'destructive',
		description:
			'Permanently deletes a job role. It cannot be undone. Note that every employee must have at least one job role, deleting the last job role is going to return an error.',
	},
	'jobRoles.get': {
		riskLevel: 'read',
		description: 'Retrieves the job role with the given ID.',
	},
	'jobRoles.list': {
		riskLevel: 'read',
		description: 'Returns a list of job roles.',
	},
	'jobRoles.update': {
		riskLevel: 'destructive',
		description:
			'Updates the job role object. Note, that to preserve accurate records and history typically you want to create new roles instead of editing existing ones when job titles, managers or other aspects of the role change.',
	},
	'leavingReasons.create': {
		riskLevel: 'write',
		description:
			'Create a leaving reason. Uses the connected company and the permissions of the access token.',
	},
	'leavingReasons.delete': {
		riskLevel: 'destructive',
		description:
			'Deletes the leaving reason. Leaving reasons given to anyone cannot be deleted, archive them instead.',
	},
	'leavingReasons.get': {
		riskLevel: 'read',
		description: 'Retrieves the leaving reason with the given ID.',
	},
	'leavingReasons.list': {
		riskLevel: 'read',
		description: 'Returns a list of leaving reasons.',
	},
	'leavingReasons.update': {
		riskLevel: 'write',
		description:
			'Updates the leaving reason. Archive a leaving reason that is no longer used with isArchived .',
	},
	'locations.create': {
		riskLevel: 'write',
		description:
			'Create a location. Uses the connected company and the permissions of the access token.',
	},
	'locations.delete': {
		riskLevel: 'destructive',
		description: 'Permanently deletes a location. It cannot be undone.',
	},
	'locations.get': {
		riskLevel: 'read',
		description: 'Retrieves the location with the given ID.',
	},
	'locations.list': {
		riskLevel: 'read',
		description: 'Returns a list of locations.',
	},
	'locations.update': {
		riskLevel: 'write',
		description:
			'Update a location. Uses the connected company and the permissions of the access token.',
	},
	'me.list': {
		riskLevel: 'read',
		description: 'Retrieves the currently logged in user.',
	},
	'orgHierarchies.get': {
		riskLevel: 'read',
		description: 'Retrieves the org hierarchy with the given ID.',
	},
	'orgHierarchies.list': {
		riskLevel: 'read',
		description: 'Returns a list of org hierarchies.',
	},
	'orgUnitAssignments.get': {
		riskLevel: 'read',
		description: 'Retrieves the org unit assignment with the given ID.',
	},
	'orgUnitAssignments.list': {
		riskLevel: 'read',
		description: 'Returns a list of org unit assignments.',
	},
	'orgUnits.get': {
		riskLevel: 'read',
		description: 'Retrieves the org unit with the given ID.',
	},
	'orgUnits.list': {
		riskLevel: 'read',
		description: 'Returns a list of org units.',
	},
	'people.create': {
		riskLevel: 'destructive',
		description:
			'People can be created in 2 ways - with status active or newHire . By default, when not specified otherwise, employees get created with active status. In this case, all of the required fields as specified below must be provided. It is possible to create people with status set to newHire . This is typically done in Applicant Tracking System (ATS) integrations. When creating a person as a new hire only one of email or personalEmail is required and all of the other fields are optional. When creating new hires, you can make use of the source and sourceId fields to specify extra metadata about where the new hire was imported from. New hires are only visible to Owner and Admin roles. Their full profiles can not be opened until their status is updated to active . To do so, use the patch method, set the status to active and provide any of the missing required fields that were not provided when creating the new hire.',
	},
	'people.delete': {
		riskLevel: 'destructive',
		description: 'Permanently deletes a person. It cannot be undone.',
	},
	'people.get': {
		riskLevel: 'read',
		description: 'Retrieves the person with the given ID.',
	},
	'people.list': {
		riskLevel: 'read',
		description:
			'Returns a list of people. By default, only people with status active are returned. These are people that are actively employed at the company. Note that people that have already started and people that have the employment start date in the future are considered to be active. If the last working day is set and is in the past, the status changes to offboarded . Fetch only offboarded people with ?status=offboarded . People that are imported from Applicant Tracking Systems (ATS) have the status of newHire . New hires is a way to add people into the system with limited data (e.g. without work email or place of work). Once the missing data is available and is populated, the new hires can be promoted to active status. Fetch only new hires with ?status=newHire . To fetch all people at once, use ?status=all . Note: be cautious when fetching all people, as new statuses might get introduced in the future. It is also possible to fetch multiple statuses at once, e.g. ?status[$in]=active&status[$in]=offboarded .',
	},
	'people.update': {
		riskLevel: 'destructive',
		description:
			'To offboard a person, set the employmentEndDate (and if relevant lastWorkingDay ) to some past or future date. Once that date is in the past (with respect to the UTC timezone), the employee is considered to be offboarded, and their status field will switch to offboarded .',
	},
	'performanceCycleInstances.get': {
		riskLevel: 'read',
		description: 'Retrieves the performance instance with the given ID.',
	},
	'performanceCycleInstances.list': {
		riskLevel: 'read',
		description: 'Returns a list of performance instances.',
	},
	'performanceCycleReviewTemplates.get': {
		riskLevel: 'read',
		description: 'Retrieves the performance template with the given ID.',
	},
	'performanceCycleReviewTemplates.list': {
		riskLevel: 'read',
		description: 'Returns a list of performance templates.',
	},
	'performanceCycleReviews.get': {
		riskLevel: 'read',
		description: 'Retrieves the performance review with the given ID.',
	},
	'performanceCycleReviews.list': {
		riskLevel: 'read',
		description: 'Returns a list of performance reviews.',
	},
	'performanceCycles.get': {
		riskLevel: 'read',
		description: 'Retrieves the performance cycle with the given ID.',
	},
	'performanceCycles.list': {
		riskLevel: 'read',
		description: 'Returns a list of performance cycles.',
	},
	'publicHolidayCalendarDays.create': {
		riskLevel: 'write',
		description: 'Create a custom public holiday calendar day.',
	},
	'publicHolidayCalendarDays.delete': {
		riskLevel: 'destructive',
		description:
			'Delete a Public holiday calendar day. Uses the connected company and the permissions of the access token.',
	},
	'publicHolidayCalendarDays.get': {
		riskLevel: 'read',
		description:
			'Retrieve a Public holiday calendar day. Uses the connected company and the permissions of the access token.',
	},
	'publicHolidayCalendarDays.list': {
		riskLevel: 'read',
		description:
			'List all Public holiday calendar days. Uses the connected company and the permissions of the access token.',
	},
	'publicHolidayCalendarDays.update': {
		riskLevel: 'write',
		description:
			'Update a Public holiday calendar day. Uses the connected company and the permissions of the access token.',
	},
	'publicHolidayCalendars.list': {
		riskLevel: 'read',
		description:
			'List all public holiday calendars. Uses the connected company and the permissions of the access token.',
	},
	'publicHolidays.list': {
		riskLevel: 'read',
		description: 'Returns a list of public holidays.',
	},
	'spaces.create': {
		riskLevel: 'write',
		description:
			'Create a space. Uses the connected company and the permissions of the access token.',
	},
	'spaces.delete': {
		riskLevel: 'destructive',
		description: 'Permanently deletes a space. It cannot be undone.',
	},
	'spaces.get': {
		riskLevel: 'read',
		description: 'Retrieves the space with the given ID.',
	},
	'spaces.list': {
		riskLevel: 'read',
		description: 'Returns a list of spaces.',
	},
	'spaces.update': {
		riskLevel: 'write',
		description:
			'Update a space. Uses the connected company and the permissions of the access token.',
	},
	'timeAway.create': {
		riskLevel: 'write',
		description:
			'Create a time away. Uses the connected company and the permissions of the access token.',
	},
	'timeAway.delete': {
		riskLevel: 'destructive',
		description: 'Permanently deletes a time away. It cannot be undone.',
	},
	'timeAway.get': {
		riskLevel: 'read',
		description: 'Retrieves the time away with the given ID.',
	},
	'timeAway.list': {
		riskLevel: 'read',
		description:
			'Returns a list of time away entries. The time away entries can be filtered using more complex filter conditions.',
	},
	'timeAway.update': {
		riskLevel: 'write',
		description:
			'Update a time away. Uses the connected company and the permissions of the access token.',
	},
	'timeAwayAdjustments.create': {
		riskLevel: 'write',
		description:
			'Create a time away adjustment. Uses the connected company and the permissions of the access token.',
	},
	'timeAwayAdjustments.delete': {
		riskLevel: 'destructive',
		description:
			'Permanently deletes a time away adjustment. It cannot be undone.',
	},
	'timeAwayAdjustments.get': {
		riskLevel: 'read',
		description: 'Retrieves the time away adjustment with the given ID.',
	},
	'timeAwayAdjustments.list': {
		riskLevel: 'read',
		description: 'Returns a list of time away adjustments.',
	},
	'timeAwayAdjustments.update': {
		riskLevel: 'write',
		description:
			'Update a time away adjustment. Uses the connected company and the permissions of the access token.',
	},
	'timeAwayAllocations.create': {
		riskLevel: 'destructive',
		description:
			'Create a time away allocation. Uses the connected company and the permissions of the access token.',
	},
	'timeAwayAllocations.delete': {
		riskLevel: 'destructive',
		description:
			'Permanently deletes a time away allocation. It cannot be undone.',
	},
	'timeAwayAllocations.get': {
		riskLevel: 'read',
		description: 'Retrieves the time away allocation with the given ID.',
	},
	'timeAwayAllocations.list': {
		riskLevel: 'read',
		description: 'Returns a list of time away allocations.',
	},
	'timeAwayAllocations.update': {
		riskLevel: 'destructive',
		description:
			'Update a time away allocation. Uses the connected company and the permissions of the access token.',
	},
	'timeAwayPeriods.list': {
		riskLevel: 'read',
		description: 'Returns a list of time away periods.',
	},
	'timeAwayPolicies.create': {
		riskLevel: 'write',
		description:
			'Create a time away policy. Uses the connected company and the permissions of the access token.',
	},
	'timeAwayPolicies.delete': {
		riskLevel: 'destructive',
		description: 'Permanently deletes a time away policy. It cannot be undone.',
	},
	'timeAwayPolicies.get': {
		riskLevel: 'read',
		description: 'Retrieves the time away policy with the given ID.',
	},
	'timeAwayPolicies.list': {
		riskLevel: 'read',
		description: 'Returns a list of time away policies.',
	},
	'timeAwayPolicies.update': {
		riskLevel: 'write',
		description:
			'Update a time away policy. Uses the connected company and the permissions of the access token.',
	},
	'timeAwayTypes.create': {
		riskLevel: 'write',
		description:
			'Create a time away type. Uses the connected company and the permissions of the access token.',
	},
	'timeAwayTypes.delete': {
		riskLevel: 'destructive',
		description: 'Permanently deletes a time away type. It cannot be undone.',
	},
	'timeAwayTypes.get': {
		riskLevel: 'read',
		description: 'Retrieves the time away type with the given ID.',
	},
	'timeAwayTypes.list': {
		riskLevel: 'read',
		description: 'Returns a list of time away types.',
	},
	'timeAwayTypes.update': {
		riskLevel: 'write',
		description:
			'Update a time away type. Uses the connected company and the permissions of the access token.',
	},
	'timesheetEntries.create': {
		riskLevel: 'write',
		description:
			'Create a timesheet entry. Uses the connected company and the permissions of the access token.',
	},
	'timesheetEntries.delete': {
		riskLevel: 'destructive',
		description: 'Permanently deletes a timesheet entry. It cannot be undone.',
	},
	'timesheetEntries.get': {
		riskLevel: 'read',
		description: 'Retrieves the timesheet entry with the given ID.',
	},
	'timesheetEntries.list': {
		riskLevel: 'read',
		description:
			'Returns a list of timesheet entries. The timesheet entries can be filtered using more complex filter conditions.',
	},
	'timesheetEntries.update': {
		riskLevel: 'write',
		description:
			'Update a timesheet entry. Uses the connected company and the permissions of the access token.',
	},
	'timesheetSubmissions.create': {
		riskLevel: 'destructive',
		description:
			'Create a timesheet submission. Uses the connected company and the permissions of the access token.',
	},
	'timesheetSubmissions.delete': {
		riskLevel: 'destructive',
		description:
			'Permanently deletes a timesheet submission. It cannot be undone.',
	},
	'timesheetSubmissions.get': {
		riskLevel: 'read',
		description: 'Retrieves the timesheet submission with the given ID.',
	},
	'timesheetSubmissions.list': {
		riskLevel: 'read',
		description:
			'The timesheet submissions can be filtered using more complex filter conditions.',
	},
	'timesheetSubmissions.update': {
		riskLevel: 'destructive',
		description:
			'Update a timesheet submission. Uses the connected company and the permissions of the access token.',
	},
	'tokenInfo.get': {
		riskLevel: 'read',
		description:
			'Retrieves the scopes assigned to the current token and when it expires.',
	},
	'webhooks.create': {
		riskLevel: 'destructive',
		description:
			'Create a webhook. Uses the connected company and the permissions of the access token.',
	},
	'webhooks.delete': {
		riskLevel: 'destructive',
		description: 'Permanently deletes a webhook. It cannot be undone.',
	},
	'webhooks.get': {
		riskLevel: 'read',
		description: 'Retrieves the webhook with the given ID.',
	},
	'webhooks.list': {
		riskLevel: 'read',
		description: 'Returns a list of webhooks.',
	},
	'webhooks.update': {
		riskLevel: 'destructive',
		description:
			'Update a webhook. Uses the connected company and the permissions of the access token.',
	},
	'workingPatternAllocations.create': {
		riskLevel: 'write',
		description:
			'Create a working pattern allocation. Uses the connected company and the permissions of the access token.',
	},
	'workingPatternAllocations.delete': {
		riskLevel: 'destructive',
		description:
			'Permanently deletes a working pattern allocation. It cannot be undone.',
	},
	'workingPatternAllocations.get': {
		riskLevel: 'read',
		description: 'Retrieves the working pattern allocation with the given ID.',
	},
	'workingPatternAllocations.list': {
		riskLevel: 'read',
		description: 'Returns a list of working pattern allocations.',
	},
	'workingPatternAllocations.update': {
		riskLevel: 'write',
		description:
			'Update a working pattern allocation. Uses the connected company and the permissions of the access token.',
	},
	'workingPatterns.create': {
		riskLevel: 'write',
		description:
			'Create a working pattern. Uses the connected company and the permissions of the access token.',
	},
	'workingPatterns.delete': {
		riskLevel: 'destructive',
		description: 'Permanently deletes a working pattern. It cannot be undone.',
	},
	'workingPatterns.get': {
		riskLevel: 'read',
		description: 'Retrieves the working pattern with the given ID.',
	},
	'workingPatterns.list': {
		riskLevel: 'read',
		description: 'Returns a list of working patterns.',
	},
	'workingPatterns.update': {
		riskLevel: 'write',
		description:
			'Update a working pattern. Uses the connected company and the permissions of the access token.',
	},
} as const satisfies RequiredPluginEndpointMeta<typeof humaansEndpointsNested>;
