// Generated from Rippling's OpenAPI spec (https://developer.rippling.com/documentation/rest-api (API reference, version 2024-08-01; public routes from https://developer.rippling.com/api/endpoints.md),
// fetched 2026-12-10); rippling-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every declared field optional and nullable. Zod preserves additional
// response fields at runtime. Regenerate rather than edit.

import type { FileInput, FileOutput } from 'corsair/http';

export type RipplingJsonValue =
	| null
	| boolean
	| number
	| string
	| RipplingJsonValue[]
	| { [key: string]: RipplingJsonValue | undefined };

export const RIPPLING_OPERATION_IDS = [
	'activityLog.get',
	'activityLog.list',
	'appUsers.get',
	'appUsers.list',
	'bills.downloadFile',
	'bills.get',
	'bills.list',
	'bills.update',
	'breakPolicies.get',
	'breakPolicies.list',
	'breakTypes.get',
	'breakTypes.list',
	'businessPartnerGroups.create',
	'businessPartnerGroups.delete',
	'businessPartnerGroups.get',
	'businessPartnerGroups.list',
	'businessPartners.create',
	'businessPartners.delete',
	'businessPartners.get',
	'businessPartners.list',
	'businessStructurePaths.create',
	'businessStructurePaths.delete',
	'businessStructurePaths.get',
	'businessStructurePaths.list',
	'candidateApplications.list',
	'candidates.list',
	'cardTransactions.downloadFile',
	'cardTransactions.get',
	'cardTransactions.list',
	'cardTransactions.update',
	'cardTransactions.uploadAttachment',
	'cardTransactions.uploadReceipt',
	'companies.list',
	'companyLegalEntities.get',
	'companyLegalEntities.list',
	'companyLegalEntityWorkers.get',
	'companyLegalEntityWorkers.list',
	'compensationBandsDetails.get',
	'compensationBandsDetails.list',
	'compensations.get',
	'compensations.list',
	'customFields.list',
	'customObjectComments.checkMentionAccess',
	'customObjectComments.create',
	'customObjectComments.delete',
	'customObjectComments.get',
	'customObjectComments.getReadState',
	'customObjectComments.list',
	'customObjectComments.markRead',
	'customObjectComments.update',
	'customObjectFields.create',
	'customObjectFields.delete',
	'customObjectFields.get',
	'customObjectFields.list',
	'customObjectFields.update',
	'customObjectRecords.bulkDelete',
	'customObjectRecords.bulkUpdate',
	'customObjectRecords.bulkUpsert',
	'customObjectRecords.delete',
	'customObjectRecords.get',
	'customObjectRecords.getByExternalId',
	'customObjectRecords.list',
	'customObjectRecords.listHistory',
	'customObjectRecords.query',
	'customObjectRecords.update',
	'customObjectRecords.upsert',
	'customObjects.create',
	'customObjects.delete',
	'customObjects.get',
	'customObjects.list',
	'customObjects.update',
	'customSettings.create',
	'customSettings.delete',
	'customSettings.get',
	'customSettings.list',
	'customSettings.update',
	'departments.create',
	'departments.get',
	'departments.list',
	'departments.update',
	'deviceOrders.get',
	'deviceOrders.list',
	'devices.get',
	'devices.list',
	'draftHires.create',
	'draftTransitions.create',
	'draftTransitions.get',
	'employeeDocuments.create',
	'employmentTypes.get',
	'employmentTypes.list',
	'entitlements.list',
	'files.download',
	'files.get',
	'files.upload',
	'financeCategories.get',
	'financeCategories.list',
	'financeVendors.get',
	'financeVendors.list',
	'functionDeployments.create',
	'functionDeployments.get',
	'functionDeployments.list',
	'functionDeployments.listLogs',
	'functionExecutions.create',
	'functionExecutions.get',
	'functionExecutions.list',
	'functionExecutions.listLogs',
	'functions.create',
	'functions.createDevBundle',
	'functions.delete',
	'functions.get',
	'functions.list',
	'functions.update',
	'headcountPositions.get',
	'headcountPositions.list',
	'headcountPriorities.get',
	'headcountPriorities.list',
	'jobAssignments.create',
	'jobAssignments.delete',
	'jobAssignments.get',
	'jobAssignments.list',
	'jobAssignments.listChangeLog',
	'jobAssignments.update',
	'jobCodes.create',
	'jobCodes.delete',
	'jobCodes.get',
	'jobCodes.list',
	'jobCodes.listChangeLog',
	'jobCodes.update',
	'jobDimensions.create',
	'jobDimensions.delete',
	'jobDimensions.get',
	'jobDimensions.list',
	'jobDimensions.update',
	'jobFunctions.get',
	'jobFunctions.list',
	'jobPayRateExceptions.get',
	'jobPayRateExceptions.list',
	'jobPayRateExceptions.listChangeLog',
	'jobRequisitions.create',
	'jobRequisitions.get',
	'jobRequisitions.list',
	'kioskBadges.create',
	'kioskBadges.delete',
	'kioskBadges.get',
	'kioskBadges.list',
	'kioskBadges.update',
	'leaveAccruals.create',
	'leaveAccruals.get',
	'leaveAccruals.list',
	'leaveBalances.get',
	'leaveBalances.list',
	'leaveRequests.create',
	'leaveRequests.get',
	'leaveRequests.list',
	'leaveRequests.update',
	'leaveTypes.get',
	'leaveTypes.list',
	'legalEntities.get',
	'legalEntities.list',
	'levels.create',
	'levels.delete',
	'levels.get',
	'levels.list',
	'levels.update',
	'locationFactors.get',
	'locationFactors.list',
	'mcpListings.createLogoUpload',
	'mcpListings.deleteDraft',
	'mcpListings.updateConfiguration',
	'mcpListings.verifyDomain',
	'objectCategories.create',
	'objectCategories.delete',
	'objectCategories.get',
	'objectCategories.list',
	'objectCategories.update',
	'objectSchemas.describe',
	'objectSchemas.getRecord',
	'objectSchemas.list',
	'objectSchemas.listRecords',
	'reimbursements.downloadFile',
	'reimbursements.get',
	'reimbursements.list',
	'reimbursements.update',
	'reimbursements.uploadAttachment',
	'reimbursements.uploadReceipt',
	'scheduledJobAssignments.delete',
	'scheduledJobAssignments.get',
	'scheduledJobAssignments.list',
	'schedules.create',
	'schedules.get',
	'schedules.list',
	'schedules.update',
	'shiftAssignments.create',
	'shiftAssignments.get',
	'shiftAssignments.list',
	'shiftAssignments.update',
	'shiftAssignments.updateCustomFields',
	'shiftInputs.create',
	'shiftInputs.delete',
	'shiftInputs.get',
	'shiftInputs.list',
	'shiftInputs.update',
	'sites.applyFileOperations',
	'sites.create',
	'sites.delete',
	'sites.downloadFile',
	'sites.get',
	'sites.list',
	'sites.listFiles',
	'sites.presignUploadBatch',
	'sites.update',
	'softwareDeployments.create',
	'softwareDeployments.delete',
	'softwareDeployments.get',
	'softwareDeployments.list',
	'softwareDeployments.update',
	'ssoMe.get',
	'supergroupExclusionMembers.list',
	'supergroupExclusionMembers.update',
	'supergroupInclusionMembers.list',
	'supergroupInclusionMembers.update',
	'supergroupMembers.list',
	'supergroups.get',
	'supergroups.list',
	'teams.create',
	'teams.delete',
	'teams.get',
	'teams.list',
	'teams.update',
	'timeCards.get',
	'timeCards.list',
	'timeEntries.create',
	'timeEntries.delete',
	'timeEntries.get',
	'timeEntries.list',
	'timeEntries.update',
	'titles.create',
	'titles.delete',
	'titles.get',
	'titles.list',
	'titles.update',
	'tracks.create',
	'tracks.delete',
	'tracks.get',
	'tracks.list',
	'tracks.update',
	'unassignedShifts.assign',
	'unassignedShifts.create',
	'unassignedShifts.get',
	'unassignedShifts.list',
	'unassignedShifts.update',
	'unassignedShifts.updateCustomFields',
	'users.get',
	'users.list',
	'workLocations.create',
	'workLocations.delete',
	'workLocations.get',
	'workLocations.list',
	'workLocations.update',
	'workerTimeSplits.create',
	'workerTimeSplits.delete',
	'workerTimeSplits.get',
	'workerTimeSplits.list',
	'workerTimeSplits.update',
	'workers.get',
	'workers.list',
	'workers.search',
	'workflowExecutions.create',
	'workflowExecutions.get',
	'workflows.create',
	'workflows.delete',
	'workflows.get',
	'workflows.list',
	'workflows.update',
] as const;

export type RipplingOperationId = (typeof RIPPLING_OPERATION_IDS)[number];

export type RipplingAddressInput = {
	/** The classification of the address. */
	type?: 'HOME' | 'WORK' | 'OTHER' | null;
	/** The formatted mailing address. */
	formatted?: string | null;
	/** The full street address component, which may include house number, street name, P.O. box, and multi-line extended street address information, pursuant to SCIM RFC 7643 4.1.2.. */
	street_address?: string | null;
	/** The city or locality component. */
	locality?: string | null;
	/** The state or region component, pursuant to SCIM RFC 7643 4.1.2. */
	region?: string | null;
	/** The zip code or postal code component, pursuant to SCIM RFC 7643 4.1.2. */
	postal_code?: string | null;
	/** The country component, pursuant to SCIM RFC 7643 4.1.2. */
	country?:
		| 'AF'
		| 'AX'
		| 'AL'
		| 'DZ'
		| 'AS'
		| 'AD'
		| 'AO'
		| 'AI'
		| 'AQ'
		| 'AG'
		| 'AR'
		| 'AM'
		| 'AW'
		| 'AU'
		| 'AT'
		| 'AZ'
		| 'BS'
		| 'BH'
		| 'BD'
		| 'BB'
		| 'BY'
		| 'BE'
		| 'BZ'
		| 'BJ'
		| 'BM'
		| 'BT'
		| 'BO'
		| 'BQ'
		| 'BA'
		| 'BW'
		| 'BV'
		| 'BR'
		| 'IO'
		| 'BN'
		| 'BG'
		| 'BF'
		| 'BI'
		| 'CV'
		| 'KH'
		| 'CM'
		| 'CA'
		| 'KY'
		| 'CF'
		| 'TD'
		| 'CL'
		| 'CN'
		| 'CX'
		| 'CC'
		| 'CO'
		| 'KM'
		| 'CG'
		| 'CD'
		| 'CK'
		| 'CR'
		| 'CI'
		| 'HR'
		| 'CW'
		| 'CY'
		| 'CZ'
		| 'DK'
		| 'DJ'
		| 'DM'
		| 'DO'
		| 'EC'
		| 'EG'
		| 'SV'
		| 'GQ'
		| 'ER'
		| 'EE'
		| 'SZ'
		| 'ET'
		| 'FK'
		| 'FO'
		| 'FJ'
		| 'FI'
		| 'FR'
		| 'GF'
		| 'PF'
		| 'TF'
		| 'GA'
		| 'GM'
		| 'GE'
		| 'DE'
		| 'GH'
		| 'GI'
		| 'GR'
		| 'GL'
		| 'GD'
		| 'GP'
		| 'GU'
		| 'GT'
		| 'GG'
		| 'GN'
		| 'GW'
		| 'GY'
		| 'HT'
		| 'HM'
		| 'VA'
		| 'HN'
		| 'HK'
		| 'HU'
		| 'IS'
		| 'IN'
		| 'ID'
		| 'IQ'
		| 'IR'
		| 'IE'
		| 'IM'
		| 'IL'
		| 'IT'
		| 'JM'
		| 'JP'
		| 'JE'
		| 'JO'
		| 'KZ'
		| 'KE'
		| 'KI'
		| 'KR'
		| 'XK'
		| 'KW'
		| 'KG'
		| 'LA'
		| 'LV'
		| 'LB'
		| 'LS'
		| 'LR'
		| 'LY'
		| 'LI'
		| 'LT'
		| 'LU'
		| 'MO'
		| 'MG'
		| 'MW'
		| 'MY'
		| 'MV'
		| 'ML'
		| 'MT'
		| 'MH'
		| 'MQ'
		| 'MR'
		| 'MU'
		| 'YT'
		| 'MX'
		| 'FM'
		| 'MD'
		| 'MC'
		| 'MN'
		| 'ME'
		| 'MS'
		| 'MA'
		| 'MZ'
		| 'MM'
		| 'NA'
		| 'NR'
		| 'NP'
		| 'NL'
		| 'AN'
		| 'NC'
		| 'NZ'
		| 'NI'
		| 'NE'
		| 'NG'
		| 'NU'
		| 'NF'
		| 'MK'
		| 'MP'
		| 'NO'
		| 'OM'
		| 'PK'
		| 'PW'
		| 'PS'
		| 'PA'
		| 'PG'
		| 'PY'
		| 'PE'
		| 'PH'
		| 'PN'
		| 'PL'
		| 'PT'
		| 'PR'
		| 'QA'
		| 'RO'
		| 'RU'
		| 'RW'
		| 'RE'
		| 'BL'
		| 'SH'
		| 'KN'
		| 'LC'
		| 'MF'
		| 'PM'
		| 'VC'
		| 'WS'
		| 'SM'
		| 'ST'
		| 'SA'
		| 'SN'
		| 'RS'
		| 'SC'
		| 'SL'
		| 'SG'
		| 'SX'
		| 'SY'
		| 'SK'
		| 'SI'
		| 'SB'
		| 'SO'
		| 'ZA'
		| 'GS'
		| 'SS'
		| 'ES'
		| 'LK'
		| 'SD'
		| 'SR'
		| 'SJ'
		| 'SE'
		| 'CH'
		| 'TW'
		| 'TJ'
		| 'TZ'
		| 'TH'
		| 'TL'
		| 'TG'
		| 'TK'
		| 'TO'
		| 'TT'
		| 'TN'
		| 'TR'
		| 'TM'
		| 'TC'
		| 'TV'
		| 'UG'
		| 'UA'
		| 'AE'
		| 'GB'
		| 'US'
		| 'UM'
		| 'UY'
		| 'UZ'
		| 'VU'
		| 'VE'
		| 'VN'
		| 'VG'
		| 'VI'
		| 'WF'
		| 'EH'
		| 'YE'
		| 'ZM'
		| 'ZW'
		| null;
};

export type RipplingAddressRequestInput = {
	/** The classification of the address. */
	type?: 'HOME' | 'WORK' | 'OTHER' | null;
	/** The full street address component, which may include house number, street name, P.O. box, and multi-line extended street address information, pursuant to SCIM RFC 7643 4.1.2.. */
	street_address?: string | null;
	/** The city or locality component. */
	locality?: string | null;
	/** The state or region component, pursuant to SCIM RFC 7643 4.1.2. */
	region?: string | null;
	/** The zip code or postal code component, pursuant to SCIM RFC 7643 4.1.2. */
	postal_code?: string | null;
	/** The country component, pursuant to SCIM RFC 7643 4.1.2. */
	country?:
		| 'AF'
		| 'AX'
		| 'AL'
		| 'DZ'
		| 'AS'
		| 'AD'
		| 'AO'
		| 'AI'
		| 'AQ'
		| 'AG'
		| 'AR'
		| 'AM'
		| 'AW'
		| 'AU'
		| 'AT'
		| 'AZ'
		| 'BS'
		| 'BH'
		| 'BD'
		| 'BB'
		| 'BY'
		| 'BE'
		| 'BZ'
		| 'BJ'
		| 'BM'
		| 'BT'
		| 'BO'
		| 'BQ'
		| 'BA'
		| 'BW'
		| 'BV'
		| 'BR'
		| 'IO'
		| 'BN'
		| 'BG'
		| 'BF'
		| 'BI'
		| 'CV'
		| 'KH'
		| 'CM'
		| 'CA'
		| 'KY'
		| 'CF'
		| 'TD'
		| 'CL'
		| 'CN'
		| 'CX'
		| 'CC'
		| 'CO'
		| 'KM'
		| 'CG'
		| 'CD'
		| 'CK'
		| 'CR'
		| 'CI'
		| 'HR'
		| 'CW'
		| 'CY'
		| 'CZ'
		| 'DK'
		| 'DJ'
		| 'DM'
		| 'DO'
		| 'EC'
		| 'EG'
		| 'SV'
		| 'GQ'
		| 'ER'
		| 'EE'
		| 'SZ'
		| 'ET'
		| 'FK'
		| 'FO'
		| 'FJ'
		| 'FI'
		| 'FR'
		| 'GF'
		| 'PF'
		| 'TF'
		| 'GA'
		| 'GM'
		| 'GE'
		| 'DE'
		| 'GH'
		| 'GI'
		| 'GR'
		| 'GL'
		| 'GD'
		| 'GP'
		| 'GU'
		| 'GT'
		| 'GG'
		| 'GN'
		| 'GW'
		| 'GY'
		| 'HT'
		| 'HM'
		| 'VA'
		| 'HN'
		| 'HK'
		| 'HU'
		| 'IS'
		| 'IN'
		| 'ID'
		| 'IQ'
		| 'IR'
		| 'IE'
		| 'IM'
		| 'IL'
		| 'IT'
		| 'JM'
		| 'JP'
		| 'JE'
		| 'JO'
		| 'KZ'
		| 'KE'
		| 'KI'
		| 'KR'
		| 'XK'
		| 'KW'
		| 'KG'
		| 'LA'
		| 'LV'
		| 'LB'
		| 'LS'
		| 'LR'
		| 'LY'
		| 'LI'
		| 'LT'
		| 'LU'
		| 'MO'
		| 'MG'
		| 'MW'
		| 'MY'
		| 'MV'
		| 'ML'
		| 'MT'
		| 'MH'
		| 'MQ'
		| 'MR'
		| 'MU'
		| 'YT'
		| 'MX'
		| 'FM'
		| 'MD'
		| 'MC'
		| 'MN'
		| 'ME'
		| 'MS'
		| 'MA'
		| 'MZ'
		| 'MM'
		| 'NA'
		| 'NR'
		| 'NP'
		| 'NL'
		| 'AN'
		| 'NC'
		| 'NZ'
		| 'NI'
		| 'NE'
		| 'NG'
		| 'NU'
		| 'NF'
		| 'MK'
		| 'MP'
		| 'NO'
		| 'OM'
		| 'PK'
		| 'PW'
		| 'PS'
		| 'PA'
		| 'PG'
		| 'PY'
		| 'PE'
		| 'PH'
		| 'PN'
		| 'PL'
		| 'PT'
		| 'PR'
		| 'QA'
		| 'RO'
		| 'RU'
		| 'RW'
		| 'RE'
		| 'BL'
		| 'SH'
		| 'KN'
		| 'LC'
		| 'MF'
		| 'PM'
		| 'VC'
		| 'WS'
		| 'SM'
		| 'ST'
		| 'SA'
		| 'SN'
		| 'RS'
		| 'SC'
		| 'SL'
		| 'SG'
		| 'SX'
		| 'SY'
		| 'SK'
		| 'SI'
		| 'SB'
		| 'SO'
		| 'ZA'
		| 'GS'
		| 'SS'
		| 'ES'
		| 'LK'
		| 'SD'
		| 'SR'
		| 'SJ'
		| 'SE'
		| 'CH'
		| 'TW'
		| 'TJ'
		| 'TZ'
		| 'TH'
		| 'TL'
		| 'TG'
		| 'TK'
		| 'TO'
		| 'TT'
		| 'TN'
		| 'TR'
		| 'TM'
		| 'TC'
		| 'TV'
		| 'UG'
		| 'UA'
		| 'AE'
		| 'GB'
		| 'US'
		| 'UM'
		| 'UY'
		| 'UZ'
		| 'VU'
		| 'VE'
		| 'VN'
		| 'VG'
		| 'VI'
		| 'WF'
		| 'EH'
		| 'YE'
		| 'ZM'
		| 'ZW'
		| null;
};

/** Start once a year on the selected calendar month, day, and local time. */
export type RipplingAnnualScheduleTriggerInput = {
	/** IANA timezone, such as America/Los_Angeles. Calendar dates and clock times are interpreted in this timezone. */
	timezone: string;
	/** Hour of the scheduled local time, using a 24-hour clock (0 through 23). */
	hour: number;
	/** Minute of the scheduled local time (0 through 59); defaults to the start of the hour. */
	minute?: number;
	/** Calendar month: 1 is January through 12 is December. For quarterly schedules, anchors the three-month recurrence. */
	month_of_year: number;
	/** Calendar day (1 through 31). Months without this day have no matching occurrence. */
	day_of_month: number;
	/** Selects the annual schedule configuration. */
	kind: 'annual_schedule';
};

/** Start on selected weekdays every two weeks at a local clock time. */
export type RipplingBiweeklyScheduleTriggerInput = {
	/** IANA timezone, such as America/Los_Angeles. Calendar dates and clock times are interpreted in this timezone. */
	timezone: string;
	/** Hour of the scheduled local time, using a 24-hour clock (0 through 23). */
	hour: number;
	/** Minute of the scheduled local time (0 through 59); defaults to the start of the hour. */
	minute?: number;
	/** Nonempty, unique weekdays: 0 is Monday through 6 is Sunday. */
	days_of_week: Array<number>;
	/** Selects the every-two-weeks schedule configuration. */
	kind: 'biweekly_schedule';
};

export type RipplingBreakRequestInput = {
	/** The start time of the break. */
	start_time?: string;
	/** The end time of the break. */
	end_time?: string | null;
	/** The ID of the break type. */
	break_type_id?: string;
};

/** Start when a business event selected from the builder's trigger catalog occurs. */
export type RipplingBusinessEventTriggerInput = {
	/** Selects the business-event trigger configuration. */
	kind: 'business_event';
	/** Exact business-event name from the builder's business-event catalog. The event must have a supported record model; arbitrary event names are rejected. */
	event_name: string;
};

/** Create individual or shared tasks for members of a Rippling group. */
export type RipplingCreateAppNotificationActionInput = {
	/** Selects the task-notification action. */
	kind: 'create_app_notification';
	/** Nonempty step ID, unique within the definition. */
	id: string;
	/** Rippling recipient group ID. The group must belong to the caller's company. */
	recipient_group_id: string;
	/** separate creates a task per recipient; shared creates one task shared by the recipients. */
	task_mode?: 'separate' | 'shared';
	/** Optional absolute or relative due date. Omit to create the task without a due date. */
	due_date?: RipplingDueDateInput | null;
	/** Nonempty task title. */
	subject: string;
	/** Nonempty instructions shown with the task. */
	description: string;
};

/** Start at occurrences selected by a cron expression in the configured timezone. */
export type RipplingCronScheduleTriggerInput = {
	/** IANA timezone, such as America/Los_Angeles. Calendar dates and clock times are interpreted in this timezone. */
	timezone: string;
	/** Selects the cron schedule configuration. */
	kind: 'cron_schedule';
	/** Cron schedule expression, for example 0 9 * * MON-FRI for 09:00 Monday through Friday in the configured timezone. */
	expression: string;
};

export type RipplingCurrencyInput = {
	/** The currency type, ex: USD, EUR, etc. */
	currency_type: string;
	/** The decimal amount for the currency. */
	value: number;
};

export type RipplingCustomLocationRequestInput = {
	/** The address of the custom location. */
	address: RipplingAddressRequestInput;
};

/** Start at a configurable recurrence interval, with calendar fields selected by unit. */
export type RipplingCustomScheduleTriggerInput = {
	/** IANA timezone, such as America/Los_Angeles. Calendar dates and clock times are interpreted in this timezone. */
	timezone: string;
	/** Local hour (0 through 23) for calendar-based occurrences; defaults to midnight. */
	hour?: number;
	/** Local minute (0 through 59); defaults to zero. */
	minute?: number;
	/** Selects the interval-based schedule configuration. */
	kind: 'custom_schedule';
	/** Unit counted by interval. Calendar-specific fields apply only to the corresponding unit. */
	unit: 'minutes' | 'hours' | 'days' | 'weeks' | 'months' | 'years';
	/** Number of units between occurrences. Minute intervals must be at least 15 and divisible by 15; all other intervals must be positive. */
	interval: number;
	/** Required for weeks: nonempty, unique weekdays, with 0 for Monday through 6 for Sunday. Otherwise omit. */
	days_of_week?: Array<number> | null;
	/** Required for months and years: calendar day (1 through 31). Months without this day have no matching occurrence. Otherwise omit. */
	day_of_month?: number | null;
	/** Required for years: calendar month (1 for January through 12 for December). Otherwise omit. */
	month_of_year?: number | null;
	/** Required for months: calendar month anchoring the recurrence (1 for January through 12 for December). Otherwise omit. */
	start_month?: number | null;
};

/** Start at a local clock time every day. */
export type RipplingDailyScheduleTriggerInput = {
	/** IANA timezone, such as America/Los_Angeles. Calendar dates and clock times are interpreted in this timezone. */
	timezone: string;
	/** Hour of the scheduled local time, using a 24-hour clock (0 through 23). */
	hour: number;
	/** Minute of the scheduled local time (0 through 59); defaults to the start of the hour. */
	minute?: number;
	/** Selects the daily schedule configuration. */
	kind: 'daily_schedule';
};

/** A document to attach to a draft hire, referencing a pre-uploaded file. */
export type RipplingDraftHireDocumentInput = {
	/** Id of a FileUploadTracker in ACTIVE status whose file should become a document on the hire */
	file_id: string;
	/** Document name. Defaults to the uploaded file name when omitted. */
	name?: string | null;
	/** Signature date in YYYY-MM-DD format. */
	signature_date?: string | null;
};

/** A task due date expressed as a date string or a number of days from execution. */
export type RipplingDueDateInput = {
	/** date selects an explicit date string; relative selects a whole-number offset in days. */
	kind: 'date' | 'relative';
	/** For date, a nonempty date string. For relative, a whole number from 0 through 365 representing days from the task's creation. */
	value: string | number;
};

/** Metadata for a client-direct source ZIP upload. */
export type RipplingFunctionSourceUploadMetadataInput = {
	/** SHA-256 of the exact ZIP bytes, written as 64 lowercase hexadecimal characters. */
	sha256: string;
	/** Exact ZIP size in bytes, from 1 through 67108864 (64 MiB). */
	size_bytes: number;
};

/** PATCH body for `gl_amortization_template`. `gl_object_type` is stored as `GL_AMORTIZATION_TEMPLATE`. */
export type RipplingGLAmortizationTemplateUpdateInput = {
	/** Object ID of the amortization template in the connected accounting system. */
	gl_object_id?: string | null;
	/** Rippling ID of the accounting integration that owns this template. No public Rippling API is currently available to retrieve this accounting integration. */
	accounting_integration_id?: string | null;
	/** Amortization template name. */
	name?: string | null;
};

/** Start when an email delivered to the configured inbound address matches its conditions. */
export type RipplingInboundEmailTriggerInput = {
	/** Selects the inbound-email trigger configuration. */
	kind: 'inbound_email';
	/** Inbound recipient address configured in the builder. Use the configured receiving address, not the sender's address. */
	recipient_email: string;
	/** Case-insensitive text the email subject must contain. Omit to apply no subject condition. */
	subject_contains?: string | null;
	/** Case-insensitive text the full email content must contain, including quoted content. Omit to apply no body condition. */
	body_contains?: string | null;
	/** Whether a matching email must include an attachment. False applies no attachment requirement; it does not require the email to have no attachments. */
	has_attachment?: boolean;
};

export type RipplingJobShiftRequestInput = {
	/** The start time of the job shift. */
	start_time?: string;
	/** The end time of the job shift. */
	end_time?: string;
	/** The duration of the job shift. */
	duration?: number;
	/** The date of the job shift if using duration. */
	start_date?: string | null;
	/** The original start time of the job shift. If the startTime field has been rounded then this contain the start time before the rounding occured. */
	original_start_time?: string | null;
	/** The original end time of the job shift. If the endTime field has been rounded then this contain the end time before the rounding occured. */
	original_end_time?: string | null;
	/** The IDs of the job codes associated with the job shift. */
	job_codes_id?: Array<string>;
	/** Whether the job shift was entered as a duration in hours table */
	is_hours_only_input?: boolean | null;
};

/** PATCH body for a line item. `amount` and `tax_amount` are decimal strings, not SpendCurrency objects. */
export type RipplingLineItemUpdateInput = {
	/** ID of the customer record in the connected accounting integration. No public Rippling API is currently available to retrieve this accounting customer. */
	gl_customer?: string | null;
	/** Whether this split is billed to `gl_customer` in the accounting system. `BILLABLE` means it is billed, `NOT_BILLABLE` means it is not. Null when not set. */
	gl_billable?: 'BILLABLE' | 'NOT_BILLABLE' | null;
	/** Selected dimension values, keyed by dimension ID. `DEPARTMENT` and `WORK_LOCATION` are the built-in keys. Get custom dimension IDs from `/job-dimensions/` and `/job-dimensions/{id}/`. Each value is an ID: `/departments/{id}/` for `DEPARTMENT`, `/work-locations/{id}/` for `WORK_LOCATION`, and… */
	dimension_choices?: Record<string, string>;
	/** Memo entered on this split. */
	memo?: string | null;
	/** ERP amortization template for this line. */
	gl_amortization_template?: RipplingGLAmortizationTemplateUpdateInput | null;
	/** Whether this line is amortized. */
	amortized?: boolean | null;
	/** Start of the amortization period (YYYY-MM-DD). */
	start_date?: string | null;
	/** End of the amortization period (YYYY-MM-DD). */
	end_date?: string | null;
	/** Prepaid asset account for Rippling-managed amortization. */
	prepaid_account?: RipplingSpendAccountUpdateInput | null;
	/** Rippling ID of the accounting tax code. No public Rippling API is currently available to retrieve this accounting tax code. */
	gl_tax_code?: string | null;
	/** Optional. Omit to create a new line. Replacing `line_items` assigns new IDs; a supplied `id` is not preserved. */
	id?: string | null;
	/** ID of the Finance category assigned to this split. Use it with `/finance-categories/{id}/`. */
	category_id: string | null;
	/** Amount of this split, in the merchant currency, as a decimal string. */
	amount: string | null;
	/** Total tax amount for this line in the merchant currency, as a decimal string. */
	tax_amount?: string | null;
};

export type RipplingMCPListingAuthDTOInput = {
	/** The authentication mode, OAuth 2.1 or API key or personal access token. */
	mode?: 'oauth_2_1' | 'api_key_pat' | null;
	/** The OAuth authorization endpoint URL. */
	authorization_url?: string | null;
	/** The OAuth token endpoint URL. */
	token_url?: string | null;
	/** Whether the server supports dynamic client registration. */
	supports_dcr?: boolean | null;
	/** How Rippling can register the OAuth client. */
	client_registration_methods?: Array<'pre_registered' | 'dcr' | 'cimd'> | null;
	/** The dynamic client registration endpoint URL. */
	dcr_registration_url?: string | null;
	/** The OAuth protected resource metadata URL. */
	resource_metadata_url?: string | null;
	/** The access token lifetime in minutes. */
	access_token_lifetime_minutes?: number | null;
	/** The refresh token lifetime in days. */
	refresh_token_lifetime_days?: number | null;
	/** Whether the server rotates OAuth refresh tokens. */
	rotates_refresh_tokens?: boolean | null;
};

export type RipplingMCPListingPrivacyCoverageDTOInput = {
	/** Whether the server collects data. */
	data_collected?: boolean | null;
	/** Why the server collects data. */
	purpose?: string | null;
	/** Who can receive collected data. */
	recipients?: string | null;
	/** How long the publisher keeps collected data. */
	retention?: string | null;
	/** How users can control collected data. */
	user_controls?: string | null;
};

export type RipplingMCPListingServerDTOInput = {
	/** The URL of the remote MCP server. */
	remote_server_url?: string | null;
	/** Whether tools read data, write data, or both. */
	read_write_capabilities?: 'read_only' | 'write_only' | 'read_write' | null;
	/** Whether the server supports Streamable HTTP. */
	supports_streamable_http?: boolean | null;
	/** Authentication and client registration details. */
	auth?: RipplingMCPListingAuthDTOInput | null;
};

/** Start only when explicitly launched, including through the execution-create endpoint. */
export type RipplingManualTriggerInput = {
	/** Selects a manual trigger. No additional trigger configuration or launch inputs are accepted by this API. */
	kind: 'manual';
};

/** Start on the first, second, third, or fourth occurrence of a weekday each month. */
export type RipplingMonthlyOnDayOfWeekScheduleTriggerInput = {
	/** IANA timezone, such as America/Los_Angeles. Calendar dates and clock times are interpreted in this timezone. */
	timezone: string;
	/** Hour of the scheduled local time, using a 24-hour clock (0 through 23). */
	hour: number;
	/** Minute of the scheduled local time (0 through 59); defaults to the start of the hour. */
	minute?: number;
	/** Selects the monthly weekday-occurrence configuration. */
	kind: 'monthly_on_day_of_week_schedule';
	/** Weekday: 0 is Monday through 6 is Sunday. */
	day_of_week: number;
	/** Occurrence of the selected weekday within the month: 1 is first through 4 is fourth. */
	week_of_month: number;
};

/** Start on a calendar day each month at a local clock time. */
export type RipplingMonthlyScheduleTriggerInput = {
	/** IANA timezone, such as America/Los_Angeles. Calendar dates and clock times are interpreted in this timezone. */
	timezone: string;
	/** Hour of the scheduled local time, using a 24-hour clock (0 through 23). */
	hour: number;
	/** Minute of the scheduled local time (0 through 59); defaults to the start of the hour. */
	minute?: number;
	/** Selects the monthly schedule configuration. */
	kind: 'monthly_schedule';
	/** Calendar day (1 through 31). Months without this day have no matching occurrence. */
	day_of_month: number;
};

/** Start once on a valid local calendar date and clock time. */
export type RipplingOneTimeScheduleTriggerInput = {
	/** IANA timezone, such as America/Los_Angeles. Calendar dates and clock times are interpreted in this timezone. */
	timezone: string;
	/** Hour of the scheduled local time, using a 24-hour clock (0 through 23). */
	hour: number;
	/** Minute of the scheduled local time (0 through 59); defaults to the start of the hour. */
	minute?: number;
	/** Selects a single scheduled occurrence. */
	kind: 'one_time_schedule';
	/** Calendar year of the occurrence, from 1 through 9999. */
	year: number;
	/** Calendar month: 1 is January through 12 is December. */
	month_of_year: number;
	/** Calendar day. The combination of year, month, and day must be a valid date. */
	day_of_month: number;
};

/** Configuration for an open shift. If this field is present, the shift is an open shift (workers can sign up). If this field is absent/None, the shift is an empty shift (placeholder). */
export type RipplingOpenShiftConfigRequestInput = Record<
	string,
	RipplingJsonValue
>;

export type RipplingPayPeriodRequestInput = {
	/** The start date of the pay period. */
	start_date?: string | null;
	/** The end date of the pay period. */
	end_date?: string | null;
	/** The ID of the pay schedule associated with the pay period. */
	pay_schedule_id?: string | null;
};

/** A phone number with country code, national number, and optional extension. */
export type RipplingPhoneNumberInput = {
	/** Country code for the phone number */
	country_code?: string;
	/** National phone number without country code */
	national_number?: string;
	/** Phone number extension */
	extension?: string;
};

/** Start every three months on the selected calendar day and local time. */
export type RipplingQuarterlyScheduleTriggerInput = {
	/** IANA timezone, such as America/Los_Angeles. Calendar dates and clock times are interpreted in this timezone. */
	timezone: string;
	/** Hour of the scheduled local time, using a 24-hour clock (0 through 23). */
	hour: number;
	/** Minute of the scheduled local time (0 through 59); defaults to the start of the hour. */
	minute?: number;
	/** Calendar month: 1 is January through 12 is December. For quarterly schedules, anchors the three-month recurrence. */
	month_of_year: number;
	/** Calendar day (1 through 31). Months without this day have no matching occurrence. */
	day_of_month: number;
	/** Selects the quarterly schedule configuration. */
	kind: 'quarterly_schedule';
};

/** Email recipients selected by a Rippling group, explicit addresses, or both. */
export type RipplingRecipientSetInput = {
	/** Rippling group ID selecting recipients. At least this field or one external_emails entry is required. */
	recipient_group_id?: string | null;
	/** Explicit recipient email addresses in addition to any selected group members. Defaults to no explicit addresses. */
	external_emails?: Array<string>;
	/** Addresses to use for group members: work with personal fallback, work only, personal only, or both. Omit to use the messaging service's default address selection. */
	email_type?:
		| 'work_or_personal_email'
		| 'work_email_only'
		| 'personal_email_only'
		| 'work_and_personal_email'
		| null;
};

/** Send a prompt to a registered agent or Rippling AI, in a new or existing session. */
export type RipplingRunAgentActionInput = {
	/** Selects the agent action configuration. */
	kind: 'run_agent';
	/** Nonempty step ID, unique within the definition. */
	id: string;
	/** Agent to invoke. REGISTERED_AGENT requires agent_id; RIPPLING_AI selects Rippling AI. */
	agent_type?: 'REGISTERED_AGENT' | 'RIPPLING_AI';
	/** Registered agent ID, required for REGISTERED_AGENT. Use an agent configured in Rippling. */
	agent_id?: string | null;
	/** Optional Rippling role ID passed to the agent action. Must be a valid object ID when supplied. */
	role_id?: string | null;
	/** Start a new conversation by default, or continue an existing conversation using session_id. */
	mode?: 'NEW_SESSION' | 'EXISTING_SESSION';
	/** Existing agent session ID, required for EXISTING_SESSION. Must be a valid object ID. */
	session_id?: string | null;
	/** Nonempty instructions or question to send to the agent. */
	prompt: string;
};

/** Send separate emails to recipients or one shared email to the selected recipients. */
export type RipplingSendEmailActionInput = {
	/** Selects the email action configuration. */
	kind: 'send_email';
	/** Nonempty step ID, unique within the definition. */
	id: string;
	/** individual sends separate messages; group sends one message to the selected recipients. */
	mode: 'individual' | 'group';
	/** Primary recipients; must select a group or at least one explicit address. */
	to: RipplingRecipientSetInput;
	/** Nonempty email subject. */
	subject: string;
	/** Nonempty email body. */
	body: string;
	/** Optional carbon-copy recipients. Omit when no copies are needed. */
	cc?: RipplingRecipientSetInput | null;
	/** Optional blind-carbon-copy recipients. Omit when no blind copies are needed. */
	bcc?: RipplingRecipientSetInput | null;
};

/** Send a push notification to members of a Rippling group. */
export type RipplingSendPushNotificationActionInput = {
	/** Selects the push-notification action. */
	kind: 'send_push_notification';
	/** Nonempty step ID, unique within the definition. */
	id: string;
	/** Rippling recipient group ID. The group must belong to the caller's company. */
	recipient_group_id: string;
	/** Nonempty notification heading. */
	header: string;
	/** Nonempty notification body. */
	message: string;
};

/** Send a text message to members of a Rippling group. */
export type RipplingSendSMSActionInput = {
	/** Selects the SMS action configuration. */
	kind: 'send_sms';
	/** Nonempty step ID, unique within the definition. */
	id: string;
	/** Rippling recipient group ID. The group must belong to the caller's company. */
	recipient_group_id: string;
	/** Nonempty text message to deliver. */
	message: string;
};

/** Send a message through the company's connected Slack integration. */
export type RipplingSendSlackActionInput = {
	/** Selects the Slack message action. */
	kind: 'send_slack';
	/** Nonempty step ID, unique within the definition. */
	id: string;
	/** Send individually to group members, to a shared group conversation, or to a public/private channel. Direct modes require recipient_group_id; channel modes require channel_id. */
	mode: 'direct' | 'group_direct' | 'public_channel' | 'private_channel';
	/** Nonempty message body. */
	body: string;
	/** Rippling group ID for direct or group_direct recipients. Omit for channel modes. */
	recipient_group_id?: string | null;
	/** Slack channel ID from Slack channel details, required for public_channel and private_channel. Omit for direct modes. */
	channel_id?: string | null;
};

/** Send a direct or channel message through the company's Microsoft Teams integration. */
export type RipplingSendTeamsActionInput = {
	/** Selects the Teams message action. */
	kind: 'send_teams';
	/** Nonempty step ID, unique within the definition. */
	id: string;
	/** direct requires only recipient_group_id; channel requires team_id and channel_id instead. */
	mode: 'direct' | 'channel';
	/** Nonempty message text. */
	message: string;
	/** Rippling group ID for direct-message recipients. Omit for channel messages. */
	recipient_group_id?: string | null;
	/** Microsoft Teams team ID, required for channel messages. Obtain it from the target team's link; omit for direct messages. */
	team_id?: string | null;
	/** Microsoft Teams channel ID within team_id, required for channel messages. Obtain it from the target channel's link; omit for direct messages. */
	channel_id?: string | null;
};

export type RipplingShiftBreakRequestInput = {
	/** The start time of the shift break */
	start_time: string;
	/** The duration of the shift break in minutes (input only for creation) */
	duration_minutes: number;
	/** The type of the shift break */
	type: 'MEAL' | 'REST';
};

export type RipplingShiftDataRequestInput = {
	/** The start time of the shift */
	start_time: string;
	/** The end time of the shift */
	end_time: string;
	/** The segments of the shift */
	shift_segments?: Array<RipplingShiftSegmentRequestInput> | null;
	/** The breaks of the shift */
	shift_breaks?: Array<RipplingShiftBreakRequestInput> | null;
	/** Notes for the shift, max length 256 characters */
	notes?: string | null;
};

export type RipplingShiftInputValueRequestInput = {
	/** The id of the relevant shift input */
	shift_input_id: string;
	/** The value of the shift input. */
	value: RipplingJsonValue;
	/** The id of the role that last added/updated this input. */
	author_id?: string | null;
};

export type RipplingShiftSegmentRequestInput = {
	/** The start time of the shift segment */
	start_time: string;
	/** The duration of the shift segment in minutes (input only for creation) */
	duration_minutes: number;
	/** The IDs of the job codes associated with the shift segment */
	job_codes_id?: Array<string> | null;
};

/** Start when a matching message or reaction arrives through the company's Slack integration. */
export type RipplingSlackTriggerInput = {
	/** Selects the Slack trigger configuration. */
	kind: 'slack';
	/** Slack event to match: a posted message or an added reaction. */
	event_type: 'message_posted' | 'reaction_added';
	/** Slack channel IDs to watch, obtained from Slack channel details. At least one is required. */
	channel_ids: Array<string>;
	/** Rippling group ID restricting eligible senders. Omit to apply no sender-group restriction. */
	allowed_sender_group_id?: string | null;
	/** Case-insensitive regular expression searched within message text for message_posted, up to 512 characters. Omit for no text restriction; not supported for reaction_added. */
	message_text_regex?: string | null;
	/** Slack reaction names to match for reaction_added. An empty list adds no reaction-name restriction; omit for message_posted. */
	reaction_names?: Array<string>;
	/** Whether message_posted also matches replies within threads. Defaults to false; not supported for reaction_added. */
	include_thread_replies?: boolean;
};

/** PATCH body for `prepaid_account`. Matches the product UI save shape: accountId, name, and type. */
export type RipplingSpendAccountUpdateInput = {
	/** Account ID in the connected accounting system. */
	account_id?: string | null;
	/** Account name. */
	name?: string | null;
	/** Accounting account type: RECEIVABLE for accounts receivable, PAYABLE for accounts payable, EXPENSE for expense accounts, or BANK for bank accounts. Null when not set. */
	type?: 'RECEIVABLE' | 'PAYABLE' | 'EXPENSE' | 'BANK' | null;
};

/** A single split row representing a percentage allocation across one or more job codes. */
export type RipplingSplitRequestInput = {
	/** Percentage allocated to this split row. Decimal string with precision 2; must be greater than zero per row. All rows must sum to 100.00 when is_enabled is true. */
	split_percentage?: string;
	/** IDs of canonical /job-codes/ resources in this split row. */
	job_code_ids?: Array<string>;
};

export type RipplingTimeEntryCommentRequestInput = {
	/** The text of the comment. */
	text?: string;
};

/** Start at a local clock time every Monday through Friday. */
export type RipplingWeekdayScheduleTriggerInput = {
	/** IANA timezone, such as America/Los_Angeles. Calendar dates and clock times are interpreted in this timezone. */
	timezone: string;
	/** Hour of the scheduled local time, using a 24-hour clock (0 through 23). */
	hour: number;
	/** Minute of the scheduled local time (0 through 59); defaults to the start of the hour. */
	minute?: number;
	/** Selects the weekday schedule configuration. */
	kind: 'weekday_schedule';
};

/** Start on selected weekdays every week at a local clock time. */
export type RipplingWeeklyScheduleTriggerInput = {
	/** IANA timezone, such as America/Los_Angeles. Calendar dates and clock times are interpreted in this timezone. */
	timezone: string;
	/** Hour of the scheduled local time, using a 24-hour clock (0 through 23). */
	hour: number;
	/** Minute of the scheduled local time (0 through 59); defaults to the start of the hour. */
	minute?: number;
	/** Nonempty, unique weekdays: 0 is Monday through 6 is Sunday. */
	days_of_week: Array<number>;
	/** Selects the weekly schedule configuration. */
	kind: 'weekly_schedule';
};

/** One visible Activity Log event retained from the last 90 days. */
export type RipplingActivityLogEvent = {
	/** Identifier field */
	id?: string | null;
	/** Record creation date */
	created_at?: string | null;
	/** Record update date */
	updated_at?: string | null;
	/** The activity occurrence time as an ISO 8601 UTC timestamp. Unlike created_at, which records when the Activity Log record was persisted, occurred_at records when the underlying activity happened. */
	occurred_at?: string | null;
	/** The open UPPER_SNAKE_CASE Activity Log code, such as USER_LOGIN_SUCCESS. New codes can appear over time. */
	event_type?: string | null;
	/** The outcome of the activity. SUCCESS means the activity completed successfully; FAILURE means the activity failed. Null when no outcome was recorded. */
	status?: string | null;
	/** The kind of actor that initiated the event. WORKER is a Rippling worker; INTERNAL_BY_WORKER is an internal API request triggered by a worker; SYSTEM is an automated Rippling system process; EXTERNAL is an external system or integration; RIPPLING_MDM is Rippling MDM; PARTNER is a Rippling… */
	actor_type?: string | null;
	/** The Platform worker ID from GET /workers/{id}/ when the actor is a worker. Null when the actor is not a worker. */
	worker_id?: string | null;
	/** The worker who initiated the activity. Request with expand=worker and the workers.read OAuth scope to return the Worker resource. Expandable field */
	worker?: RipplingWorker3 | null;
	/** The resources affected by the activity. Empty when no targets were recorded. */
	targets?: Array<RipplingActivityLogTarget> | null;
	/** The public app handle used by GET /app-users/ for the Rippling app associated with the activity. Null when the activity is not app-specific. */
	source_app_handle?: string | null;
	/** Why the activity occurred. Null when no reason was recorded. */
	reason?: RipplingActivityLogReason | null;
	/** Request and approximate location details captured for the activity. Null for non-request events. */
	request_context?: RipplingActivityLogRequestContext | null;
};

/** The recorded reason for an Activity Log event. */
export type RipplingActivityLogReason = {
	/** The machine-readable reason code recorded for the event. Null when no reason was recorded. */
	code?: string | null;
	/** The human-readable meaning of the reason code. Null when no reason was recorded. */
	message?: string | null;
};

/** Request and IP-derived location details recorded for an Activity Log event. */
export type RipplingActivityLogRequestContext = {
	/** The IPv4 or IPv6 address associated with the request. Null without the activity-log.sensitive-data.read scope. */
	ip_address?: string | null;
	/** The device family parsed from the request user agent. Returned with the activity-log.read scope. Null when unavailable. */
	device?: string | null;
	/** The browser family parsed from the request user agent. Returned with the activity-log.read scope. Null when unavailable. */
	browser?: string | null;
	/** The operating system parsed from the request user agent. Returned with the activity-log.read scope. Null when unavailable. */
	operating_system?: string | null;
	/** The city resolved from the request IP address. Null without the activity-log.sensitive-data.read scope or when geolocation is unresolved. */
	city?: string | null;
	/** The state or region resolved from the request IP address. Null without the activity-log.sensitive-data.read scope or when geolocation is unresolved. */
	state?: string | null;
	/** The country resolved from the request IP address. Null without the activity-log.sensitive-data.read scope or when geolocation is unresolved. */
	country?: string | null;
	/** The approximate latitude in decimal degrees resolved from the request IP address. Null without the activity-log.sensitive-data.read scope or when geolocation is unresolved. */
	latitude?: number | null;
	/** The approximate longitude in decimal degrees resolved from the request IP address. Null without the activity-log.sensitive-data.read scope or when geolocation is unresolved. */
	longitude?: number | null;
	/** The accuracy radius of the IP-derived location in kilometers. Null without the activity-log.sensitive-data.read scope or when geolocation is unresolved. */
	accuracy_radius?: number | null;
};

/** A resource or internal entity affected by an Activity Log event. */
export type RipplingActivityLogTarget = {
	/** The kind of target. WORKER uses the worker ID from GET /workers/{id}/; DEVICE uses the device ID from GET /devices/{id}/; GROUP uses the group ID from GET /supergroups/{id}/; SPOKE_USER uses the app-user ID from GET /app-users/{id}/. COMPUTER is deprecated in favor of DEVICE and its ID is not a… */
	type?: string | null;
	/** The ID of the resource affected by the event. Null when the event target has no referenced resource. Filtering by targets.id is not supported for GROUP or SPOKE_USER targets. */
	id?: string | null;
};

export type RipplingAddress = {
	/** The classification of the address. */
	type?: string | null;
	/** The formatted mailing address. */
	formatted?: string | null;
	/** The full street address component, which may include house number, street name, P.O. box, and multi-line extended street address information, pursuant to SCIM RFC 7643 4.1.2.. */
	street_address?: string | null;
	/** The city or locality component. */
	locality?: string | null;
	/** The state or region component, pursuant to SCIM RFC 7643 4.1.2. */
	region?: string | null;
	/** The zip code or postal code component, pursuant to SCIM RFC 7643 4.1.2. */
	postal_code?: string | null;
	/** The country component, pursuant to SCIM RFC 7643 4.1.2. */
	country?: string | null;
};

/** Start once a year on the selected calendar month, day, and local time. */
export type RipplingAnnualScheduleTrigger = {
	/** IANA timezone, such as America/Los_Angeles. Calendar dates and clock times are interpreted in this timezone. */
	timezone?: string | null;
	/** Hour of the scheduled local time, using a 24-hour clock (0 through 23). */
	hour?: number | null;
	/** Minute of the scheduled local time (0 through 59); defaults to the start of the hour. */
	minute?: number | null;
	/** Calendar month: 1 is January through 12 is December. For quarterly schedules, anchors the three-month recurrence. */
	month_of_year?: number | null;
	/** Calendar day (1 through 31). Months without this day have no matching occurrence. */
	day_of_month?: number | null;
	/** Selects the annual schedule configuration. */
	kind?: string | null;
};

/** Maps a Rippling worker (if any) to their user account in a third-party app (e.g. Slack, Jira, GitHub). Sourced from SpokeUser records. Includes orphan accounts — third-party app accounts with no matching Rippling worker (`worker_id=None`, `match_state=NOT_MATCHED`). These are the primary signal… */
export type RipplingAppUser = {
	/** Identifier field */
	id?: string | null;
	/** Record creation date */
	created_at?: string | null;
	/** Record update date */
	updated_at?: string | null;
	/** ID of the Rippling worker associated with this external app account. */
	worker_id?: string | null;
	/** The Rippling worker associated with this external app account. Expanding this field requires both `app-users.read` and `workers.read` scopes. Expandable field */
	worker?: RipplingWorker3 | null;
	/** Machine-readable identifier for the third-party app (e.g. 'slack', 'jira', 'asana'). Stable across the App Shop catalog. */
	app_handle?: string | null;
	/** Human-readable display name for the third-party app (e.g. 'Slack', 'GitHub'). Sourced from the customer-configured SpokeOwner.app_display_name; falls back to a title-cased app handle when the customer hasn't set one. */
	app_display_name?: string | null;
	/** Identifier for the user's account in the third-party app workspace. Depending on the integration, this may be an email, username, account handle, or app-specific user id. */
	spoke_user_identifier?: string | null;
	/** The user's display name in the third-party app, if known. Null when the app does not surface a separate username. */
	external_username?: string | null;
	/** The user's email address in the third-party app, if known. Null when the app does not expose an email or Rippling did not capture one. */
	external_email?: string | null;
	/** Provisioning lifecycle state of this account in the third-party app. */
	push_state?: string | null;
	/** Whether this third-party account has been matched to a Rippling worker. */
	match_state?: string | null;
};

export type RipplingAttributeChange = {
	/** The name of attribute changed. */
	attribute_name?: string | null;
	/** Old value of attribute, before the change. */
	old_attribute_value?: RipplingJsonValue | null;
	/** New value of attribute, after the change */
	new_attribute_value?: RipplingJsonValue | null;
};

export type RipplingAttributeChangeDetails = {
	/** Identifier field */
	id?: string | null;
	/** The time the change was requested by worker */
	created_at?: string | null;
	/** The time the change was applied */
	updated_at?: string | null;
	/** List of attributes that were modified as part of the change. */
	attribute_changes?: Array<RipplingAttributeChange> | null;
	/** Identifier of worker who made the change */
	changed_by_worker_id?: string | null;
	/** Worker who made the change Expandable field */
	changed_by_worker?: RipplingWorker3 | null;
	/** Reason provided by worker for making the change */
	reason?: string | null;
	/** The time the change was scheduled to take effect on */
	effective_from_date?: string | null;
};

/** A bill visible to the caller, including its invoice and payment details. */
export type RipplingBillPayment = {
	/** Identifier field */
	id?: string | null;
	/** Record creation date */
	created_at?: string | null;
	/** Record update date */
	updated_at?: string | null;
	/** ID of the worker who made the transaction. Use it with `/workers/{id}/`. */
	worker_id?: string | null;
	/** Worker details. Expand with `bills.read` and `workers.read`. Expandable field */
	worker?: RipplingWorker3 | null;
	/** Amount in the company's headquarters currency. The `value` is a decimal string. */
	company_amount?: RipplingSpendCurrency | null;
	/** Amount charged by the merchant, in the merchant currency. The `value` is a decimal string. */
	merchant_amount?: RipplingSpendCurrency | null;
	/** Date the transaction is booked in the accounting system, as an ISO 8601 date (YYYY-MM-DD). */
	accounting_date?: string | null;
	/** State of the sync to the accounting system. `NOT_FINALIZED`: not ready for accounting review. `FOR_REVIEW`: ready for accounting review. `PENDING_SYNC`: sync is in progress. `SYNCED`: synced to the accounting system. `ERROR`: sync failed. `DO_NOT_SYNC`: marked to be excluded from sync.… */
	gl_sync_state?: string | null;
	/** Approval state of the bill. `DRAFT`: not submitted. `PENDING`: awaiting required information before submission. `REQUESTED`: awaiting approval. `APPROVED`: approved. `REJECTED`: rejected. `FINALIZED`: finalized for payment. `ACTIONED`: paid. `CANCELLED`: cancelled. `FAILED`: payment failed. */
	approval_status?: string | null;
	/** ID of the legal entity the transaction belongs to. Use it with `/company-legal-entities/{id}/`. */
	entity_id?: string | null;
	/** Vendor details. Expand with `bills.read` and `finance-vendors.read`. Expandable field */
	vendor?: RipplingVendorResource | null;
	/** Vendor in the connected accounting system. */
	gl_vendor?: RipplingGLVendor | null;
	/** Memo entered on the transaction. */
	memo?: string | null;
	/** Other attached files, including filenames and recorded upload metadata. */
	attachments?: Array<RipplingSpendAttachmentFile> | null;
	/** Category splits of the bill amount. */
	line_items?: Array<RipplingLineItem> | null;
	/** ID of the Finance vendor. Use it with `/finance-vendors/{id}/`. */
	vendor_id?: string | null;
	/** Type of transaction: `BILL_PAYMENT`. */
	transaction_type?: string | null;
	/** ID of the bill manager who submitted the bill. Use it with `/workers/{id}/`. Can differ from `worker_id`. Null before submission. */
	submitter_id?: string | null;
	/** Submitting bill manager. Expand with `bills.read` and `workers.read`. Expandable field */
	submitter?: RipplingWorker3 | null;
	/** Invoice date, as an ISO 8601 date (YYYY-MM-DD). Null when not set. Filters compare UTC calendar days: `eq` includes the whole day, `gt` starts the following day, and `lt` excludes the specified day. `ge` and `le` include the specified day; `in` matches any listed day. */
	invoice_date?: string | null;
	/** Invoice file and its filename. */
	invoice?: RipplingSpendFile | null;
	/** Amount paid to the vendor, in the payment currency. The `value` is a decimal string. */
	payment_amount?: RipplingSpendCurrency | null;
	/** Payment method fee, in the company's headquarters currency. The `value` is a decimal string. Zero when there is no fee. */
	payment_method_fee?: RipplingSpendCurrency | null;
	/** Invoice number. Null when the bill has no invoice number. */
	invoice_number?: string | null;
	/** Invoice due date, as an ISO 8601 date. A draft can omit it. */
	due_date?: string | null;
	/** Date used to estimate vendor payment, as an ISO 8601 date. Null when not set. */
	scheduled_payment_date?: string | null;
	/** Date the vendor is expected to receive the payment, as an ISO 8601 date. Null when not set. */
	estimated_payment_arrival?: string | null;
	/** How the vendor is paid: ACH, WIRE, CHECK, GLOBAL_ORDER, EXISTING_CORPORATE_CARD, MANUALLY_PAID, or PAID_IN_FULL_VIA_VENDOR_CREDIT. GLOBAL_ORDER is an international transfer. PAID_IN_FULL_VIA_VENDOR_CREDIT means vendor credits cover the full bill, with no cash payment. */
	credit_method?: string | null;
	/** Payment scheduling choice: `SCHEDULE_NOW` to schedule payment, or `SKIP_FOR_NOW` to defer scheduling. */
	payment_schedule_setting?: string | null;
	/** Memo included on the payment to the vendor. Supported for ACH; null when not set. */
	vendor_memo?: string | null;
};

/** Start on selected weekdays every two weeks at a local clock time. */
export type RipplingBiweeklyScheduleTrigger = {
	/** IANA timezone, such as America/Los_Angeles. Calendar dates and clock times are interpreted in this timezone. */
	timezone?: string | null;
	/** Hour of the scheduled local time, using a 24-hour clock (0 through 23). */
	hour?: number | null;
	/** Minute of the scheduled local time (0 through 59); defaults to the start of the hour. */
	minute?: number | null;
	/** Nonempty, unique weekdays: 0 is Monday through 6 is Sunday. */
	days_of_week?: Array<number> | null;
	/** Selects the every-two-weeks schedule configuration. */
	kind?: string | null;
};

export type RipplingBreak = {
	/** The start time of the break. */
	start_time?: string | null;
	/** The end time of the break. */
	end_time?: string | null;
	/** The original start time of the break. If the startTime field has been rounded then this contain the start time before the rounding occured. */
	original_start_time?: string | null;
	/** The original end time of the break. If the endTime field has been rounded then this contain the end time before the rounding occured. */
	original_end_time?: string | null;
	/** The ID of the break type. */
	break_type_id?: string | null;
};

export type RipplingBreakPolicy = {
	/** Identifier field */
	id?: string | null;
	/** Record creation date */
	created_at?: string | null;
	/** Record update date */
	updated_at?: string | null;
	/** The display name of the break policy. For default policies this is the system-generated label (e.g. 'Default Break policy: All Workers | California'); for custom policies this is the admin-provided description. */
	name?: string | null;
	/** ISO 3166-1 alpha-2 country code the policy applies to (e.g. 'US', 'CA', 'GB'). */
	country_code?: string | null;
	/** Whether this is a system-seeded default policy (true) or a custom policy created by an admin (false). */
	is_default?: boolean | null;
};

export type RipplingBreakType = {
	/** Identifier field */
	id?: string | null;
	/** Record creation date */
	created_at?: string | null;
	/** Record update date */
	updated_at?: string | null;
	/** The display name of the break type. */
	name?: string | null;
	/** Whether this is a paid break (true) or unpaid (false). */
	is_paid?: boolean | null;
	/** The break category. One of: MEAL, REST, or OTHER. */
	break_category?: string | null;
	/** The ID of the break policy this break type belongs to. */
	policy_id?: string | null;
	/** The break policy this break type belongs to. Use ?expand=policy to inline the full policy object. Expandable field */
	policy?: RipplingBreakPolicy | null;
};

/** Start when a business event selected from the builder's trigger catalog occurs. */
export type RipplingBusinessEventTrigger = {
	/** Selects the business-event trigger configuration. */
	kind?: string | null;
	/** Exact business-event name from the builder's business-event catalog. The event must have a supported record model; arbitrary event names are rejected. */
	event_name?: string | null;
};

export type RipplingBusinessPartner = {
	/** Identifier field */
	id?: string | null;
	/** Record creation date */
	created_at?: string | null;
	/** Record update date */
	updated_at?: string | null;
	/** Identifier of business partner group the business parter is a part of */
	business_partner_group_id?: string | null;
	/** Business partner group the business partner is a part of Expandable field */
	business_partner_group?: RipplingJsonValue | null;
	/** Identifier of worker who is the business partner */
	worker_id?: string | null;
	/** Worker who is the business partner Expandable field */
	worker?: RipplingJsonValue | null;
	/** Identifier of group of workers associated with the business partner */
	client_group_id?: string | null;
	/** Group of workers associated with the business partner Expandable field */
	client_group?: RipplingSupergroup | null;
	/** Number of workers associated with the business partner */
	client_group_member_count?: number | null;
};

export type RipplingBusinessPartner2 = {
	/** Identifier field */
	id?: string | null;
	/** Record creation date */
	created_at?: string | null;
	/** Record update date */
	updated_at?: string | null;
	/** Identifier of business partner group the business parter is a part of */
	business_partner_group_id?: string | null;
	/** Business partner group the business partner is a part of Expandable field */
	business_partner_group?: RipplingBusinessPartnerGroup2 | null;
	/** Identifier of worker who is the business partner */
	worker_id?: string | null;
	/** Worker who is the business partner Expandable field */
	worker?: RipplingWorker2 | null;
	/** Identifier of group of workers associated with the business partner */
	client_group_id?: string | null;
	/** Group of workers associated with the business partner Expandable field */
	client_group?: RipplingSupergroup | null;
	/** Number of workers associated with the business partner */
	client_group_member_count?: number | null;
};

export type RipplingBusinessPartner3 = {
	/** Identifier field */
	id?: string | null;
	/** Record creation date */
	created_at?: string | null;
	/** Record update date */
	updated_at?: string | null;
	/** Identifier of business partner group the business parter is a part of */
	business_partner_group_id?: string | null;
	/** Business partner group the business partner is a part of Expandable field */
	business_partner_group?: RipplingBusinessPartnerGroup3 | null;
	/** Identifier of worker who is the business partner */
	worker_id?: string | null;
	/** Worker who is the business partner Expandable field */
	worker?: RipplingJsonValue | null;
	/** Identifier of group of workers associated with the business partner */
	client_group_id?: string | null;
	/** Group of workers associated with the business partner Expandable field */
	client_group?: RipplingSupergroup | null;
	/** Number of workers associated with the business partner */
	client_group_member_count?: number | null;
};

export type RipplingBusinessPartnerGroup = {
	/** Identifier field */
	id?: string | null;
	/** Record creation date */
	created_at?: string | null;
	/** Record update date */
	updated_at?: string | null;
	/** Name used to identify business partner group */
	name?: string | null;
	/** Type of business partner group */
	domain?: string | null;
	/** Id of Optional default business partner worker to whom all employees will be mapped if not explicitly mapped to a business partner in the group. */
	default_business_partner_id?: string | null;
	/** Optional default business partner worker to whom all employees will be mapped if not explicitly mapped to a business partner in the group. Expandable field */
	default_business_partner?: RipplingWorker | null;
};

export type RipplingBusinessPartnerGroup2 = {
	/** Identifier field */
	id?: string | null;
	/** Record creation date */
	created_at?: string | null;
	/** Record update date */
	updated_at?: string | null;
	/** Name used to identify business partner group */
	name?: string | null;
	/** Type of business partner group */
	domain?: string | null;
	/** Id of Optional default business partner worker to whom all employees will be mapped if not explicitly mapped to a business partner in the group. */
	default_business_partner_id?: string | null;
	/** Optional default business partner worker to whom all employees will be mapped if not explicitly mapped to a business partner in the group. Expandable field */
	default_business_partner?: RipplingWorker2 | null;
};

export type RipplingBusinessPartnerGroup3 = {
	/** Identifier field */
	id?: string | null;
	/** Record creation date */
	created_at?: string | null;
	/** Record update date */
	updated_at?: string | null;
	/** Name used to identify business partner group */
	name?: string | null;
	/** Type of business partner group */
	domain?: string | null;
	/** Id of Optional default business partner worker to whom all employees will be mapped if not explicitly mapped to a business partner in the group. */
	default_business_partner_id?: string | null;
	/** Optional default business partner worker to whom all employees will be mapped if not explicitly mapped to a business partner in the group. Expandable field */
	default_business_partner?: RipplingJsonValue | null;
};

export type RipplingBusinessStructurePath = {
	/** Identifier field */
	id?: string | null;
	/** Record creation date */
	created_at?: string | null;
	/** Record update date */
	updated_at?: string | null;
	/** Name of the path (e.g. 'SF Office > Coffee > Barista'). */
	name?: string | null;
	/** Id of the parent BusinessStructurePath. None for root path. */
	parent_id?: string | null;
	/** The parent path. Expandable field */
	parent?: RipplingJsonValue | null;
	/** Ordered list of Job code IDs from top to bottom. */
	job_codes_id?: Array<string> | null;
	/** Ordered list of full JobCode objects for each job in the path, top to bottom. Populate via ?expand=job_codes. Requires both business-structure-paths.read and job-codes.read scopes. Expandable field */
	job_codes?: Array<RipplingJobCode> | null;
};

export type RipplingCanadaFields = Record<string, RipplingJsonValue>;

export type RipplingCandidate = {
	/** Identifier field */
	id?: string | null;
	/** Record creation date */
	created_at?: string | null;
	/** Record update date */
	updated_at?: string | null;
	/** Candidate first name */
	first_name?: string | null;
	/** Candidate last name */
	last_name?: string | null;
	/** Candidate email */
	email?: string | null;
	/** Candidate phone number */
	phone_number?: string | null;
	/** Candidate timezone */
	timezone?: string | null;
};

/** A Finance card transaction or authorization the caller can see. An authorization is a pending hold the card network places at the time of purchase. A card transaction is the posted charge. List returns both; retrieve returns one by ID. A transaction the caller cannot see returns 404, the same as… */
export type RipplingCardTransaction = {
	/** Identifier field */
	id?: string | null;
	/** Record creation date */
	created_at?: string | null;
	/** Record update date */
	updated_at?: string | null;
	/** ID of the worker who made the transaction. Use it with `/workers/{id}/`. */
	worker_id?: string | null;
	/** Worker details. Expand with `card-transactions.read` and `workers.read`. Expandable field */
	worker?: RipplingWorker3 | null;
	/** Amount in the company's headquarters currency. The `value` is a decimal string. */
	company_amount?: RipplingSpendCurrency | null;
	/** Amount charged by the merchant, in the merchant currency. The `value` is a decimal string. */
	merchant_amount?: RipplingSpendCurrency | null;
	/** Date the transaction is booked in the accounting system, as an ISO 8601 date (YYYY-MM-DD). */
	accounting_date?: string | null;
	/** State of the sync to the accounting system. `NOT_FINALIZED`: not ready for accounting review. `FOR_REVIEW`: ready for accounting review. `PENDING_SYNC`: sync is in progress. `SYNCED`: synced to the accounting system. `ERROR`: sync failed. `DO_NOT_SYNC`: marked to be excluded from sync.… */
	gl_sync_state?: string | null;
	/** Approval status of the transaction. `DRAFT`: not submitted for approval. `PENDING`: awaiting required information or submission before approval. `REQUESTED`: submitted and awaiting approval. `APPROVED`: approved. `REJECTED`: rejected. `FINALIZED`: finalized for payment. `ACTIONED`: payment or… */
	approval_status?: string | null;
	/** ID of the legal entity the transaction belongs to. Use it with `/company-legal-entities/{id}/`. */
	entity_id?: string | null;
	/** Vendor details. Expand with `card-transactions.read` and `finance-vendors.read`. Expandable field */
	vendor?: RipplingVendorResource | null;
	/** Vendor in the connected accounting system. */
	gl_vendor?: RipplingGLVendor | null;
	/** Memo entered on the transaction. */
	memo?: string | null;
	/** Other attached files, including filenames and recorded upload metadata. */
	attachments?: Array<RipplingSpendAttachmentFile> | null;
	/** Category splits of the transaction amount. Updates replace the entire list. */
	line_items?: Array<RipplingLineItem> | null;
	/** ID of the Finance vendor. Use it with `/finance-vendors/{id}/`. */
	vendor_id?: string | null;
	/** When the purchase or authorization happened, as an ISO 8601 date-time in UTC. */
	transaction_date?: string | null;
	/** Receipt files attached to the transaction, in display order, up to 5. Empty when there are none. Null when the caller cannot read the transaction's receipts. */
	receipts?: Array<RipplingSpendReceiptFile> | null;
	/** `CARD_TRANSACTION`: a posted card charge. `CARD_AUTHORIZATION`: a hold placed by the card network before the charge posts. */
	transaction_type?: string | null;
	/** State of the card authorization. `PENDING`: an active hold awaiting completion. `CLOSED`: the authorization was declined, or it completed and was replaced by a posted card transaction. `REVERSED`: the authorization was reversed and the hold released. `EXPIRED`: the hold expired without… */
	authorization_state?: string | null;
	/** ID of the Finance card used. No public API is currently available to retrieve this card. */
	card_id?: string | null;
};

/** A Finance category used to classify transaction line items. Inactive categories are included so historical transactions can still resolve their category. */
export type RipplingCategory = {
	/** Identifier field */
	id?: string | null;
	/** Record creation date */
	created_at?: string | null;
	/** Record update date */
	updated_at?: string | null;
	/** Name of the Finance category. */
	name?: string | null;
	/** Whether the category is active. Inactive categories remain available for historical references. */
	active?: boolean | null;
};

export type RipplingCommentActionAttribution = {
	/** Worker ID on whose behalf this comment was made, or null. For API-created comments, matches commenter_worker_id. */
	on_behalf_of?: string | null;
	/** Known origins: PLATFORM_AGENT is a Rippling-owned agent; WORKFLOW is a customer-configured workflow; INTEGRATION is an app or credential; SYSTEM is an internal Rippling process. */
	source_type?: string | null;
	/** Whether AI assisted in producing this comment. */
	is_ai_assisted?: boolean | null;
	/** Rippling-owned agent (currently SPEND_AGENT) when source_type is PLATFORM_AGENT and the agent is known; null otherwise. */
	platform_agent?: string | null;
	/** ID of the authenticated OAuth app or bearer credential, including API keys and MCP. */
	source_id?: string | null;
};

export type RipplingCompany = {
	/** Identifier field */
	id?: string | null;
	/** Record creation date */
	created_at?: string | null;
	/** Record update date */
	updated_at?: string | null;
	/** The company's ultimate holding entity. */
	parent_legal_entity_id?: string | null;
	/** The company's ultimate holding entity. Expandable field */
	parent_legal_entity?: RipplingJsonValue | null;
	/** A list of the company's entities. */
	legal_entities_id?: Array<string> | null;
	/** A list of the company's entities. Expandable field */
	legal_entities?: Array<RipplingJsonValue> | null;
	/** The physical address of the holding entity. */
	physical_address?: RipplingAddress | null;
	/** The email address used when registering this company. */
	primary_email?: string | null;
	/** The legal name of the company. */
	legal_name?: string | null;
	/** The doing business as name for the company. */
	doing_business_as_name?: string | null;
	/** The phone number for the company. */
	phone?: string | null;
	/** The name of the company. */
	name?: string | null;
};

export type RipplingCompany2 = {
	/** Identifier field */
	id?: string | null;
	/** Record creation date */
	created_at?: string | null;
	/** Record update date */
	updated_at?: string | null;
	/** The company's ultimate holding entity. */
	parent_legal_entity_id?: string | null;
	/** The company's ultimate holding entity. Expandable field */
	parent_legal_entity?: RipplingLegalEntity2 | null;
	/** A list of the company's entities. */
	legal_entities_id?: Array<string> | null;
	/** A list of the company's entities. Expandable field */
	legal_entities?: Array<RipplingLegalEntity2> | null;
	/** The physical address of the holding entity. */
	physical_address?: RipplingAddress | null;
	/** The email address used when registering this company. */
	primary_email?: string | null;
	/** The legal name of the company. */
	legal_name?: string | null;
	/** The doing business as name for the company. */
	doing_business_as_name?: string | null;
	/** The phone number for the company. */
	phone?: string | null;
	/** The name of the company. */
	name?: string | null;
};

export type RipplingCompanyEmploymentType = {
	/** Identifier field */
	id?: string | null;
	/** Record creation date */
	created_at?: string | null;
	/** Record update date */
	updated_at?: string | null;
	/** The display label of the employment type. */
	label?: string | null;
	/** The name of the employment type for non-custom employment types. */
	name?: string | null;
	/** The classification of the worker by the company. * `CONTRACTOR`: Contractors are self-employed workers who provide services on a short-term or per-project basis and are not eligible for tax-withholding or benefits. * `EMPLOYEE`: Employees are hired and managed by an employer, work under the… */
	type?: string | null;
	/** The compensation period for the employment type. * `SALARIED`: Employees that are paid a fixed amount per year. * `HOURLY`: Employees that are paid a wage per hour worked. */
	compensation_time_period?: string | null;
	/** The amount worked for the employment type. * `FULL-TIME`: Full-time is at least 30 hours per week. Full-time workers will typically be eligible for benefits. * `PART-TIME`: Part-time is less than 30 hours per week. These workers may be eligible for benefits, depending on company settings and… */
	amount_worked?: string | null;
};

export type RipplingCompanyLegalEntity = {
	/** Identifier field */
	id?: string | null;
	/** Record creation date */
	created_at?: string | null;
	/** Record update date */
	updated_at?: string | null;
	/** The ISO country code for the entity. */
	country_code?: string | null;
	/** The legal name of the entity. */
	legal_name?: string | null;
	/** The entity's level in a hierarchy. * `PARENT`: The legal entity is considered the ultimate holding entity. * `SUBSIDIARY`: The legal entity is considered a subsidiary, fully or partially held by another. * `BRANCH`: The legal entity is considered a branch, associated with a parent legal entity. */
	entity_level?: string | null;
	/** The registration date of the entity. */
	registration_date?: string | null;
	/** The mailing address of the entity. */
	mailing_address?: RipplingAddress | null;
	/** The physical address of the entity, if it differs from the mailing address. */
	physical_address?: RipplingAddress | null;
	/** True if this entity is managed as an Employer of Record. */
	is_eor?: boolean | null;
	/** True if this entity is managed as a Contractor of Record. */
	is_cor?: boolean | null;
	/** True if this entity is managed as a Professional Employment Organization. */
	is_peo?: boolean | null;
	/** True if this entity relationship has been archived. */
	is_archived?: boolean | null;
	/** The entity management type. * `EOR`: The entity is managed as an Employer of Record. * `COR`: The entity is managed as a Contractor of Record. * `PEO`: The entity is managed as a Professional Employment Organization. * `null`: The entity is a direct hire with no managed employment type. */
	management_type?: string | null;
	/** The company associated with this entity relationship. */
	company_id?: string | null;
};

export type RipplingCompanyLegalEntityWorker = {
	/** Identifier field */
	id?: string | null;
	/** Record creation date */
	created_at?: string | null;
	/** Record update date */
	updated_at?: string | null;
	/** The worker's associated company legal entity (CER ID). */
	company_entity_id?: string | null;
	/** The worker's status within the organization. */
	status?: string | null;
};

export type RipplingCompensation = {
	/** Identifier field */
	id?: string | null;
	/** Record creation date */
	created_at?: string | null;
	/** Record update date */
	updated_at?: string | null;
	/** The worker's ID. */
	worker_id?: string | null;
	/** The worker's details. Expandable field */
	worker?: RipplingJsonValue | null;
	/** The worker's annual compensation. This calculation assumes 40-hour work weeks for workers with an hourly wage. */
	annual_compensation?: RipplingCurrency | null;
	/** The worker's annual salary equivalent, for insurance purposes. It will be equal to the worker's annual compensation, except for owners that are receiving no cashcompensation. */
	annual_salary_equivalent?: RipplingCurrency | null;
	/** The worker's hourly wage. This calculation assumes 40-hour work weeks for workers with fixed compensation. */
	hourly_wage?: RipplingCurrency | null;
	/** The worker's monthly compensation. This calculation assumes 40-hour work weeks for workers with an hourly wage. */
	monthly_compensation?: RipplingCurrency | null;
	/** The worker's on-target commission. */
	on_target_commission?: RipplingCurrency | null;
	/** The worker's hourly wage. This calculation assumes 40-hour work weeks for workers with fixed compensation. */
	relocation_reimbursement?: RipplingCurrency | null;
	/** The worker's signing bonus. */
	signing_bonus?: RipplingCurrency | null;
	/** The worker's target annual bonus amount. */
	target_annual_bonus?: RipplingCurrency | null;
	/** The worker's weekly compensation. This calculation assumes 40-hour work weeks for workers with an hourly wage. */
	weekly_compensation?: RipplingCurrency | null;
	/** The worker's target annual bonus as a percent of annual compensation. */
	target_annual_bonus_percent?: number | null;
	/** The worker's bonus schedule. */
	bonus_schedule?: string | null;
	/** The payment type for an worker's compensation. */
	payment_type?: string | null;
	/** The payment terms for an worker's compensation. */
	payment_terms?: string | null;
	/** Salary effective date */
	salary_effective_date?: string | null;
};

export type RipplingCompensation2 = {
	/** Identifier field */
	id?: string | null;
	/** Record creation date */
	created_at?: string | null;
	/** Record update date */
	updated_at?: string | null;
	/** The worker's ID. */
	worker_id?: string | null;
	/** The worker's details. Expandable field */
	worker?: RipplingWorker4 | null;
	/** The worker's annual compensation. This calculation assumes 40-hour work weeks for workers with an hourly wage. */
	annual_compensation?: RipplingCurrency | null;
	/** The worker's annual salary equivalent, for insurance purposes. It will be equal to the worker's annual compensation, except for owners that are receiving no cashcompensation. */
	annual_salary_equivalent?: RipplingCurrency | null;
	/** The worker's hourly wage. This calculation assumes 40-hour work weeks for workers with fixed compensation. */
	hourly_wage?: RipplingCurrency | null;
	/** The worker's monthly compensation. This calculation assumes 40-hour work weeks for workers with an hourly wage. */
	monthly_compensation?: RipplingCurrency | null;
	/** The worker's on-target commission. */
	on_target_commission?: RipplingCurrency | null;
	/** The worker's hourly wage. This calculation assumes 40-hour work weeks for workers with fixed compensation. */
	relocation_reimbursement?: RipplingCurrency | null;
	/** The worker's signing bonus. */
	signing_bonus?: RipplingCurrency | null;
	/** The worker's target annual bonus amount. */
	target_annual_bonus?: RipplingCurrency | null;
	/** The worker's weekly compensation. This calculation assumes 40-hour work weeks for workers with an hourly wage. */
	weekly_compensation?: RipplingCurrency | null;
	/** The worker's target annual bonus as a percent of annual compensation. */
	target_annual_bonus_percent?: number | null;
	/** The worker's bonus schedule. */
	bonus_schedule?: string | null;
	/** The payment type for an worker's compensation. */
	payment_type?: string | null;
	/** The payment terms for an worker's compensation. */
	payment_terms?: string | null;
	/** Salary effective date */
	salary_effective_date?: string | null;
};

export type RipplingCompensationBandsDetails = {
	/** Identifier field */
	id?: string | null;
	/** Record creation date */
	created_at?: string | null;
	/** Record update date */
	updated_at?: string | null;
	/** Internal job code */
	internal_job_code?: string | null;
	/** ID of the worker associated with compensation bands */
	worker_id?: string | null;
	/** The worker associated with compensation bands Expandable field */
	worker?: RipplingWorker3 | null;
};

export type RipplingCountry = {
	/** The code of the country. */
	code?: string | null;
};

export type RipplingCountryFields = {
	/** Country-wise regional fields for USA */
	us?: RipplingUSFields | null;
	/** Country-wise regional fields for Canada */
	ca?: RipplingCanadaFields | null;
	/** Country-wise regional fields for New Zealand */
	nz?: RipplingNewZealandFields | null;
};

/** Create individual or shared tasks for members of a Rippling group. */
export type RipplingCreateAppNotificationAction = {
	/** Selects the task-notification action. */
	kind?: string | null;
	/** Nonempty step ID, unique within the definition. */
	id?: string | null;
	/** Rippling recipient group ID. The group must belong to the caller's company. */
	recipient_group_id?: string | null;
	/** separate creates a task per recipient; shared creates one task shared by the recipients. */
	task_mode?: string | null;
	/** Optional absolute or relative due date. Omit to create the task without a due date. */
	due_date?: RipplingDueDate | null;
	/** Nonempty task title. */
	subject?: string | null;
	/** Nonempty instructions shown with the task. */
	description?: string | null;
};

/** Start at occurrences selected by a cron expression in the configured timezone. */
export type RipplingCronScheduleTrigger = {
	/** IANA timezone, such as America/Los_Angeles. Calendar dates and clock times are interpreted in this timezone. */
	timezone?: string | null;
	/** Selects the cron schedule configuration. */
	kind?: string | null;
	/** Cron schedule expression, for example 0 9 * * MON-FRI for 09:00 Monday through Friday in the configured timezone. */
	expression?: string | null;
};

export type RipplingCurrency = {
	/** The currency type, ex: USD, EUR, etc. */
	currency_type?: string | null;
	/** The decimal amount for the currency. */
	value?: number | null;
};

export type RipplingCustomLocation = {
	/** The address of the custom location. */
	address?: RipplingAddress | null;
};

export type RipplingCustomObject = {
	/** Identifier field */
	id?: string | null;
	/** Record creation date */
	created_at?: string | null;
	/** Record update date */
	updated_at?: string | null;
	/** The name of the custom object */
	name?: string | null;
	/** The description of the custom object */
	description?: string | null;
	/** The api name of the custom object */
	api_name?: string | null;
	/** The plural label of the custom object */
	plural_label?: string | null;
	/** The category of the custom object */
	category_id?: string | null;
	/** The native category of the custom object if belongs to */
	native_category_id?: string | null;
	/** The id of the package which the custom object belongs to */
	managed_package_install_id?: string | null;
	/** Whether to record the history of the custom object */
	enable_history?: boolean | null;
	/** The id of the owner for the custom object */
	owner_id?: string | null;
};

/** A native comment on a Custom Object record, with optional authorized Worker expansions. */
export type RipplingCustomObjectComment = {
	/** Stable comment identifier. */
	id?: string | null;
	/** Comment creation time, in UTC. */
	created_at?: string | null;
	/** Last comment update time, in UTC. */
	updated_at?: string | null;
	/** Custom Object API name. */
	custom_object_api_name?: string | null;
	/** Custom Object record identifier. */
	record_id?: string | null;
	/** Sanitized HTML text, limited to 16,000 characters. Native attachment-only comments may have empty text; attachments are never returned. */
	content?: string | null;
	/** Worker ID of the author, or null for an authorless native comment. */
	commenter_worker_id?: string | null;
	/** Cumulative worker mentions, including mentions retained after edits. */
	mentioned_worker_ids?: Array<string> | null;
	/** Authorized Worker DTO for the commenter when requested via expand. Expandable field */
	commenter?: RipplingWorker3 | null;
	/** Authorized Worker DTOs for mentions when requested via expand. Expandable field */
	mentioned_workers?: Array<RipplingWorker3> | null;
	/** Native action provenance, or null for a plain comment. The worker remains the commenter. */
	action_attribution?: RipplingCommentActionAttribution | null;
	/** Whether this comment was edited. */
	is_edited?: boolean | null;
};

/** The acting worker's unread count and most recent read acknowledgement for a record. */
export type RipplingCustomObjectCommentReadState = {
	/** Comments by other workers not seen by the current worker. GET does not acknowledge them. */
	unread_count?: number | null;
	/** Last time the current worker marked this record's comments as read, or null if never marked. */
	last_viewed_at?: string | null;
};

export type RipplingCustomObjectDataRow = {
	/** Identifier field */
	id?: string | null;
	/** Record creation date */
	created_at?: string | null;
	/** Record update date */
	updated_at?: string | null;
	/** The name of the custom object datarow */
	name?: string | null;
	/** The external id of the custom object datarow */
	external_id?: string | null;
	created_by?: {
		/** The unique identifier of the role. */
		id?: string | null;
		/** The display name of the role. */
		display_value?: string | null;
		/** The URL of the role's profile image. */
		image?: string | null;
	} | null;
	last_modified_by?: {
		/** The unique identifier of the role. */
		id?: string | null;
		/** The display name of the role. */
		display_value?: string | null;
		/** The URL of the role's profile image. */
		image?: string | null;
	} | null;
	owner_role?: {
		/** The unique identifier of the role. */
		id?: string | null;
		/** The display name of the role. */
		display_value?: string | null;
		/** The URL of the role's profile image. */
		image?: string | null;
	} | null;
	/** The timestamp when the record was last updated by the system. */
	system_updated_at?: string | null;
};

export type RipplingCustomObjectField = {
	/** Identifier field */
	id?: string | null;
	/** Record creation date */
	created_at?: string | null;
	/** Record update date */
	updated_at?: string | null;
	/** The name of the custom object field */
	name?: string | null;
	/** The custom object which the field belongs to */
	custom_object?: string | null;
	/** The description of the custom object field */
	description?: string | null;
	/** The api name of the custom object field */
	api_name?: string | null;
	/** The data type configuration for the field. */
	data_type?: {
		/** Configured fractional scale for NUMBER, PERCENTAGE, and CURRENCY fields. Availability above the legacy per-type limit is capability-gated. */
		num_of_decimal_places?: number | null;
	} | null;
	/** This field specifies whether a particular column value has unique values */
	is_unique?: boolean | null;
	/** whether the field is imuatable */
	is_immutable?: boolean | null;
	/** whether the field is standard field */
	is_standard?: boolean | null;
	/** The id of the package which the custom object field belongs to */
	managed_package_install_id?: string | null;
	/** whether the history is enable for the field */
	enable_history?: boolean | null;
};

/** Start at a configurable recurrence interval, with calendar fields selected by unit. */
export type RipplingCustomScheduleTrigger = {
	/** IANA timezone, such as America/Los_Angeles. Calendar dates and clock times are interpreted in this timezone. */
	timezone?: string | null;
	/** Local hour (0 through 23) for calendar-based occurrences; defaults to midnight. */
	hour?: number | null;
	/** Local minute (0 through 59); defaults to zero. */
	minute?: number | null;
	/** Selects the interval-based schedule configuration. */
	kind?: string | null;
	/** Unit counted by interval. Calendar-specific fields apply only to the corresponding unit. */
	unit?: string | null;
	/** Number of units between occurrences. Minute intervals must be at least 15 and divisible by 15; all other intervals must be positive. */
	interval?: number | null;
	/** Required for weeks: nonempty, unique weekdays, with 0 for Monday through 6 for Sunday. Otherwise omit. */
	days_of_week?: Array<number> | null;
	/** Required for months and years: calendar day (1 through 31). Months without this day have no matching occurrence. Otherwise omit. */
	day_of_month?: number | null;
	/** Required for years: calendar month (1 for January through 12 for December). Otherwise omit. */
	month_of_year?: number | null;
	/** Required for months: calendar month anchoring the recurrence (1 for January through 12 for December). Otherwise omit. */
	start_month?: number | null;
};

/** Start at a local clock time every day. */
export type RipplingDailyScheduleTrigger = {
	/** IANA timezone, such as America/Los_Angeles. Calendar dates and clock times are interpreted in this timezone. */
	timezone?: string | null;
	/** Hour of the scheduled local time, using a 24-hour clock (0 through 23). */
	hour?: number | null;
	/** Minute of the scheduled local time (0 through 59); defaults to the start of the hour. */
	minute?: number | null;
	/** Selects the daily schedule configuration. */
	kind?: string | null;
};

export type RipplingDayOff = {
	/** The date of the day off. */
	date?: string | null;
	/** The number of minutes taken off for the day. */
	number_of_minutes_taken_off?: number | null;
};

export type RipplingDepartment = {
	/** Identifier field */
	id?: string | null;
	/** Record creation date */
	created_at?: string | null;
	/** Record update date */
	updated_at?: string | null;
	/** The name of the department. */
	name?: string | null;
	/** The parent department. */
	parent_id?: string | null;
	/** The parent department. Expandable field */
	parent?: RipplingJsonValue | null;
	/** Reference code of the department. */
	reference_code?: string | null;
	/** The identifier of departments in the department hierarchy ordered from parent department to child department. */
	department_hierarchy_id?: Array<string> | null;
	/** List of departments in the department hierarchy. Refer department_hierarchy_ids for department hierarchy order. Expandable field */
	department_hierarchy?: Array<RipplingJsonValue> | null;
	/** If true, updates are temporarily blocked by a pending update or archive for this department or by a company-wide department operation, even if this department has no pending change of its own. Retrieve the department again to check whether the lock has cleared before retrying. */
	has_pending_change?: boolean | null;
};

export type RipplingDevice = {
	/** Identifier field */
	id?: string | null;
	/** Record creation date */
	created_at?: string | null;
	/** Record update date */
	updated_at?: string | null;
	/** The device's hardware serial number. */
	serial_number?: string | null;
	/** The ID of the worker this device is currently assigned to. Null if unassigned. */
	worker_id?: string | null;
	/** The worker this device is currently assigned to. Expandable field */
	worker?: RipplingWorker3 | null;
	/** The OS platform the device runs: MACOS, WINDOWS, IOS, or IPADOS. */
	platform?: string | null;
	/** The device hardware model identifier as reported by MDM (e.g. 'MacBookPro18,3', 'iPhone15,2'). */
	model?: string | null;
	/** The device operating system name. */
	os_name?: string | null;
	/** The device operating system version. */
	os_version?: string | null;
	/** The device lifecycle state (e.g. ACTIVE, READY, LOCKED, LOST, DECOMMISSIONED). */
	lifecycle_state?: string | null;
	/** The MDM enrollment status: ENROLLED, UNENROLLED, WAITING_FOR_CONNECTION, ERROR, etc. */
	enrollment_status?: string | null;
	/** The MDM provider currently recorded on the device (RIPPLING, JAMFCLOUD, INTUNE, KANDJI, etc.). Null when the device is not currently MDM-managed (typical for unenrolled or recently-reset devices). */
	mdm_provider?: string | null;
	/** Whether the device is managed via MDM. */
	is_managed?: boolean | null;
	/** Whether the device's disk is encrypted (FileVault on macOS, BitLocker on Windows). */
	is_encrypted?: boolean | null;
	/** When the Rippling agent last checked in from this device. */
	last_checkin_at?: string | null;
	/** When the device last synced with MDM. */
	last_mdm_sync_at?: string | null;
	/** The IDs of actions currently queued against the device (not yet completed). */
	pending_actions_id?: Array<string> | null;
	/** Actions currently queued against the device (not yet completed). Expandable. Expandable field */
	pending_actions?: Array<RipplingDevicePendingAction> | null;
};

export type RipplingDeviceOrder = {
	/** Identifier field */
	id?: string | null;
	/** Record creation date */
	created_at?: string | null;
	/** Record update date */
	updated_at?: string | null;
	/** The ID of the worker the order is for (the recipient). Null if unassigned. */
	worker_id?: string | null;
	/** The worker the order is for. Expandable field */
	worker?: RipplingWorker3 | null;
	/** The type of hardware order, as reported by the underlying inventory order (for example: New Device Order, Warehouse Return, Warehouse Order, Add Existing Device, Assign Device, Empty Order, or Sell Device). */
	order_type?: string | null;
	/** The order lifecycle state (InventoryFlowState): CREATED, RUNNING, COMPLETED, FAILED, CANCELING, CANCELED. */
	status?: string | null;
	/** The warehouse / vendor provider servicing the order (e.g. CDW, INGRAMMICRO, TD_SYNNEX, GROWRK). */
	warehouse_provider?: string | null;
	/** The ID of the role that requested the order (often an IT admin). Null if system-created. */
	requested_by_id?: string | null;
	/** True when a cancellation has been requested but not yet completed. */
	cancel_requested?: boolean | null;
	/** When the order reached a terminal state (COMPLETED, FAILED, or CANCELED). */
	completed_at?: string | null;
};

export type RipplingDevicePendingAction = {
	/** Identifier field */
	id?: string | null;
	/** Record creation date */
	created_at?: string | null;
	/** Record update date */
	updated_at?: string | null;
	/** The type of the pending device action (e.g. LOCK_DEVICE, RESET_PASSWORD). */
	action_type?: string | null;
	/** The current state of the pending action (e.g. QUEUED, WAITING_FOR_USER_ACTION). */
	state?: string | null;
	/** When the action was queued. */
	queued_at?: string | null;
};

export type RipplingDimensionChoice = {
	/** ID of the selected value. For `DEPARTMENT` use `/departments/{id}/`, for `WORK_LOCATION` use `/work-locations/{id}/`, and for a custom job dimension use `/job-codes/{id}/`. */
	value?: string | null;
	/** Display name of the selected dimension value. */
	label?: string | null;
	/** Name of the dimension, such as Department. */
	dimension_name?: string | null;
};

/** A non-fatal warning attached to a per-document result. Currently used by the employee-documents endpoint to surface `FOLDER_ACCESS_FALLBACK` when a caller opted into root-folder fallback and the requested folder was inaccessible. */
export type RipplingDocumentResultWarning = {
	/** Machine-readable warning identifier */
	code?: string | null;
	/** Human-readable warning message */
	message?: string | null;
};

/** Result for an individual document attachment. */
export type RipplingDraftHireDocumentResult = {
	/** The file_id from the request */
	file_id?: string | null;
	/** Created document ID on success */
	document_id?: string | null;
	/** 'success' or 'error' */
	status?: string | null;
	/** Error message if status is 'error' */
	error?: string | null;
	/** Machine-readable error identifier when status is 'error'. One of: FILE_NOT_FOUND, FILE_NOT_ACTIVE, FILE_COPY_FAILED, DOCUMENT_CREATION_FAILED, FOLDER_ACCESS_ERROR, UNEXPECTED_ERROR. */
	error_code?: string | null;
	/** Non-fatal warnings emitted alongside a successful upload. Currently: FOLDER_ACCESS_FALLBACK when on_invalid_folder=fallback_to_root took effect because the requested folder was inaccessible. */
	warnings?: Array<RipplingDocumentResultWarning> | null;
};

/** Result for an individual draft hire creation. */
export type RipplingDraftHireResult = {
	/** Generated draft hire role ID if successful */
	draft_hire_role_id?: string | null;
	/** Status of the creation (success, error, warning) */
	status?: string | null;
	/** Success or error message */
	message?: string | null;
	/** List of validation errors if any */
	errors?: Array<string> | null;
	/** Per-document results when documents were requested */
	document_results?: Array<RipplingDraftHireDocumentResult> | null;
};

export type RipplingDraftTransitionFeedbackResponse = {
	/** Machine-readable warning or error code. */
	code?: string | null;
	/** Explanation of the issue and, when applicable, how to correct it. */
	message?: string | null;
	/** Path to the affected request field, when available. */
	field_path?: string | null;
};

/** A task due date expressed as a date string or a number of days from execution. */
export type RipplingDueDate = {
	/** date selects an explicit date string; relative selects a whole-number offset in days. */
	kind?: string | null;
	/** For date, a nonempty date string. For relative, a whole number from 0 through 365 representing days from the task's creation. */
	value?: (string | number) | null;
};

/** A trigger and ordered sequence of actions supported by Workflow API authoring. */
export type RipplingEditableWorkflowDefinition = {
	/** Identifies a definition supported by API authoring. */
	kind?: string | null;
	/** The event or schedule that starts the workflow. */
	trigger?:
		| (
				| RipplingDailyScheduleTrigger
				| RipplingBusinessEventTrigger
				| RipplingWeekdayScheduleTrigger
				| RipplingWeeklyScheduleTrigger
				| RipplingBiweeklyScheduleTrigger
				| RipplingMonthlyScheduleTrigger
				| RipplingMonthlyOnDayOfWeekScheduleTrigger
				| RipplingQuarterlyScheduleTrigger
				| RipplingAnnualScheduleTrigger
				| RipplingOneTimeScheduleTrigger
				| RipplingCustomScheduleTrigger
				| RipplingCronScheduleTrigger
				| RipplingManualTrigger
				| RipplingSlackTrigger
				| RipplingInboundEmailTrigger
		  )
		| null;
	/** Actions in execution order. Each action ID must be unique within this workflow. */
	actions?: Array<
		| RipplingRunAgentAction
		| RipplingSendEmailAction
		| RipplingSendSMSAction
		| RipplingSendPushNotificationAction
		| RipplingCreateAppNotificationAction
		| RipplingSendSlackAction
		| RipplingSendTeamsAction
	> | null;
};

export type RipplingEmail = {
	/** A valid email address. */
	value?: string | null;
	/** The classification of the email. */
	type?: string | null;
	/** The display value of the email address. */
	display?: string | null;
};

/** Per-item outcome — covers both role lookup failures and per-document results. */
export type RipplingEmployeeDocumentResult = {
	/** Echoed worker_id from the request item */
	worker_id?: string | null;
	/** 'success', 'partial_success', or 'error' */
	status?: string | null;
	/** Human-readable summary */
	message?: string | null;
	/** Item-level errors (e.g. role not found) */
	errors?: Array<string> | null;
	/** Machine-readable identifier for item-level errors. One of: ROLE_NOT_FOUND, VALIDATION_ERROR. Per-document error codes live on each entry in `document_results`. */
	error_code?: string | null;
	/** Per-document results when the role was found */
	document_results?: Array<RipplingDraftHireDocumentResult> | null;
};

/** A Finance reimbursement the caller can see. A reimbursement is an expense the worker paid and the company pays back. Mileage and per diem use the same resource, with transaction_type MILEAGE_REIMBURSEMENT or PER_DIEM_REIMBURSEMENT. Retrieve returns one by ID. A reimbursement the caller cannot… */
export type RipplingExpenseRequest = {
	/** Identifier field */
	id?: string | null;
	/** Record creation date */
	created_at?: string | null;
	/** Record update date */
	updated_at?: string | null;
	/** ID of the worker who made the transaction. Use it with `/workers/{id}/`. */
	worker_id?: string | null;
	/** Worker details. Expand with `reimbursements.read` and `workers.read`. Expandable field */
	worker?: RipplingWorker3 | null;
	/** Amount in the company's headquarters currency. The `value` is a decimal string. */
	company_amount?: RipplingSpendCurrency | null;
	/** Amount charged by the merchant, in the merchant currency. The `value` is a decimal string. */
	merchant_amount?: RipplingSpendCurrency | null;
	/** Date the transaction is booked in the accounting system, as an ISO 8601 date (YYYY-MM-DD). */
	accounting_date?: string | null;
	/** State of the sync to the accounting system. `NOT_FINALIZED`: not ready for accounting review. `FOR_REVIEW`: ready for accounting review. `PENDING_SYNC`: sync is in progress. `SYNCED`: synced to the accounting system. `ERROR`: sync failed. `DO_NOT_SYNC`: marked to be excluded from sync.… */
	gl_sync_state?: string | null;
	/** Approval status of the transaction. `DRAFT`: not submitted for approval. `PENDING`: awaiting required information or submission before approval. `REQUESTED`: submitted and awaiting approval. `APPROVED`: approved. `REJECTED`: rejected. `FINALIZED`: finalized for payment. `ACTIONED`: payment or… */
	approval_status?: string | null;
	/** ID of the legal entity the transaction belongs to. Use it with `/company-legal-entities/{id}/`. */
	entity_id?: string | null;
	/** Vendor details. Expand with `reimbursements.read` and `finance-vendors.read`. Expandable field */
	vendor?: RipplingVendorResource | null;
	/** Vendor in the connected accounting system. */
	gl_vendor?: RipplingGLVendor | null;
	/** Memo entered on the transaction. */
	memo?: string | null;
	/** Other attached files, including filenames and recorded upload metadata. */
	attachments?: Array<RipplingSpendAttachmentFile> | null;
	/** Category splits of the transaction amount. Updates replace the entire list. */
	line_items?: Array<RipplingLineItem> | null;
	/** ID of the Finance vendor. Use it with `/finance-vendors/{id}/`. */
	vendor_id?: string | null;
	/** When the purchase or authorization happened, as an ISO 8601 date-time in UTC. */
	transaction_date?: string | null;
	/** Receipt file and its filename. */
	receipt?: RipplingSpendFile | null;
	/** `REIMBURSEMENT`: an expense the worker paid and the company pays back. `MILEAGE_REIMBURSEMENT`: payback for distance driven. `PER_DIEM_REIMBURSEMENT`: payback for a daily travel allowance. This decides which mileage or per diem fields are set. */
	transaction_type?: string | null;
	/** Amount credited to the worker. The `value` is a decimal string. */
	payout_amount?: RipplingSpendCurrency | null;
	/** How the worker is paid. `NOT_SET`: no payout run is assigned. `US_PAYROLL`: assigned to a US payroll run. `GLOBAL_PAYROLL`: assigned to a global payroll run. `DIRECT_DEPOSIT`: assigned to a direct deposit run. `EOR`: assigned to an employer-of-record payroll run. `MANUAL`: marked paid outside a… */
	payout_method?: string | null;
	/** Date the worker is paid, as an ISO 8601 date (YYYY-MM-DD). Null before a run is assigned. */
	payout_date?: string | null;
	/** Trip length in mileage_rate.units. Null except on mileage reimbursements. */
	distance?: number | null;
	/** ID of the company mileage rate. Null except on mileage reimbursements. Resolve it with `expand=mileage_rate` on this reimbursement using `reimbursements.read`; there is no standalone rate lookup endpoint. */
	mileage_rate_id?: string | null;
	/** Company mileage rate. Include with `expand=mileage_rate` using `reimbursements.read`. Expandable field */
	mileage_rate?: RipplingMileageRate | null;
	/** Start of a mileage trip. Null except on mileage reimbursements. */
	start_location?: RipplingMileageLocation | null;
	/** End of a mileage trip. Null except on mileage reimbursements. */
	end_location?: RipplingMileageLocation | null;
	/** List of intermediate stops during the trip, for mileage reimbursements. Null except on mileage reimbursements. */
	waypoints?: Array<RipplingMileageLocation> | null;
	/** Per diem trip start date, as an ISO 8601 date (YYYY-MM-DD). Null except on per diem reimbursements. */
	trip_start_date?: string | null;
	/** Per diem trip end date, as an ISO 8601 date (YYYY-MM-DD). Null except on per diem reimbursements. */
	trip_end_date?: string | null;
	/** ID of the per diem rate. Null except on per diem reimbursements. Resolve it with `expand=per_diem_rate` on this reimbursement using `reimbursements.read`; there is no standalone rate lookup endpoint. */
	per_diem_rate_id?: string | null;
	/** Per diem rate for the trip. Include with `expand=per_diem_rate` using `reimbursements.read`. Expandable field */
	per_diem_rate?: RipplingPerDiemRate | null;
	/** Per diem sub-rate rows. Null except on per diem reimbursements. */
	per_diem_line_items?: Array<RipplingPerDiemLineItem> | null;
};

/** Response DTO for ``POST /files/`` and ``GET /files/{id}``. */
export type RipplingFileDocumentDTO = {
	/** Opaque identifier for this file */
	id?: string | null;
	/** Lifecycle status: awaiting_upload | uploaded | active | infected */
	status?: string | null;
	/** Human-readable label for the file */
	display_name?: string | null;
	/** MIME type supplied by the client at create time */
	content_type?: string | null;
};

export type RipplingFunction = {
	/** Identifier field */
	id?: string | null;
	/** Record creation date */
	created_at?: string | null;
	/** Record update date */
	updated_at?: string | null;
	/** The function name */
	name?: string | null;
	/** The API name of the function */
	api_name?: string | null;
	/** The function description */
	description?: string | null;
	/** The current draft of code for the function. Null when the function comes from a managed package install. */
	code_draft?: string | null;
	/** The dependencies of the function. Null when the function comes from a managed package install. */
	dependencies?: Record<string, RipplingJsonValue> | null;
	/** Whether this function runs asynchronously */
	is_async?: boolean | null;
	/** Whether this request-function is listed in the Custom Apps grid and navigation. Defaults to false on creation; omitted updates preserve the current value. Listing does not grant access or change deployment behavior. Only supported for request functions. Setting this field on an event function… */
	listed_in_custom_apps?: boolean | null;
	/** Upload instructions returned only when source_upload was requested on create or update. */
	source_upload_instructions?: RipplingFunctionSourceUploadInstructions | null;
};

export type RipplingFunction2 = {
	/** Identifier field */
	id?: string | null;
	/** Record creation date */
	created_at?: string | null;
	/** Record update date */
	updated_at?: string | null;
	/** The function name */
	name?: string | null;
	/** The API name of the function */
	api_name?: string | null;
	/** The function description */
	description?: string | null;
	/** The current draft of code for the function. Null when the function comes from a managed package install. */
	code_draft?: string | null;
	/** The dependencies of the function. Null when the function comes from a managed package install. */
	dependencies?: Record<string, RipplingJsonValue> | null;
	/** Whether this function runs asynchronously */
	is_async?: boolean | null;
	/** Whether this request-function is listed in the Custom Apps grid and navigation. Defaults to false on creation; omitted updates preserve the current value. Listing does not grant access or change deployment behavior. Only supported for request functions. Setting this field on an event function… */
	listed_in_custom_apps?: boolean | null;
};

export type RipplingFunctionDeployment = {
	/** The ID of the deployment */
	id?: string | null;
	/** The external ID of the deployment */
	external_id?: string | null;
	/** The ID of the function that this deployment is associated with */
	function_id?: string | null;
	/** The API name of the function that this deployment is associated with */
	function_api_name?: string | null;
	/** The ID of the version that this deployment is associated with */
	function_version_id?: string | null;
	/** The human friendly ID of version that this deployment is associated with */
	function_version_human_friendly_id?: number | null;
	/** The code for the deployment. Null when the deployment's function comes from a managed package install. */
	code?: string | null;
	/** The dependencies of the deployment. Null when the deployment's function comes from a managed package install. */
	dependencies?: Record<string, RipplingJsonValue> | null;
	/** Domains that function runs from this deployment are allowed to access. Null when the deployment's function comes from a managed package install. */
	allowed_domains?: Array<string> | null;
	/** The runtime for the deployment */
	runtime?: string | null;
	/** Additional, runtime-specific options for the deployment. Null when the deployment's function comes from a managed package install. */
	options?: Record<string, RipplingJsonValue> | null;
	/** Input and output JSON Schema contracts for the deployment */
	io_contract?: Record<string, RipplingJsonValue> | null;
	/** The status of the deployment */
	status?: string | null;
	/** The creation date of the deployment */
	created_at?: string | null;
	/** The last updated date of the deployment */
	updated_at?: string | null;
};

export type RipplingFunctionExecution = {
	/** Identifier field */
	id?: string | null;
	/** Record creation date */
	created_at?: string | null;
	/** Record update date */
	updated_at?: string | null;
	/** The ID of the function this execution belongs to */
	function_id?: string | null;
	/** The inputs of the execution */
	inputs?: Record<string, RipplingJsonValue> | null;
	/** The outputs of the execution */
	outputs?: Record<string, RipplingJsonValue> | null;
	/** The status of the execution */
	status?: string | null;
	/** The start time of the execution */
	started_at?: string | null;
	/** The end time of the execution */
	finished_at?: string | null;
};

export type RipplingFunctionSourceUploadArchive = {
	/** Tenant-scoped object key to use as the archive reference in the explicit deployment JSON. */
	object_key?: string | null;
	/** SHA-256 of the ZIP bytes. */
	sha256?: string | null;
	/** Exact ZIP size in bytes, returned as a JSON integer. */
	size_bytes?: number | null;
};

/** Ephemeral signed POST instructions. These are not persisted on the function. */
export type RipplingFunctionSourceUploadInstructions = {
	/** Upload the ZIP directly to this URL, not through the Functions API. */
	url?: string | null;
	/** HTTP method for the client-direct upload. */
	method?: string | null;
	/** Include every opaque signed field unchanged in the multipart/form-data POST, plus the ZIP file. */
	fields?: Record<string, string> | null;
	/** UTC expiration of the upload instructions, in RFC3339/ISO8601 format. */
	expires_at?: string | null;
	/** Archive reference for a subsequent deployment after the upload succeeds. */
	archive?: RipplingFunctionSourceUploadArchive | null;
};

export type RipplingGLAmortizationSchedule = {
	/** Object ID in the connected accounting system. */
	gl_object_id?: string | null;
	/** Rippling ID of the accounting integration that owns this object. No public Rippling API is currently available to retrieve this accounting integration. */
	accounting_integration_id?: string | null;
	/** Accounting object name. */
	name?: string | null;
	/** Type of object in the connected accounting system: GL_AMORTIZATION_TEMPLATE defines amortization rules; GL_AMORTIZATION_SCHEDULE tracks amortization; GL_AMORTIZATION_SCHEDULE_RECURRENCE is a schedule entry; GL_ACCOUNT is a general ledger account; GL_JOURNAL_ENTRY is a journal entry;… */
	gl_object_type?: string | null;
	/** Start of the ERP amortization schedule as an ISO 8601 timestamp (for example, 2026-01-01T00:00:00). May omit a timezone offset; an omitted offset does not indicate UTC. Null when not set. */
	start_date?: string | null;
	/** End of the ERP amortization schedule as an ISO 8601 timestamp (for example, 2026-12-31T00:00:00). May omit a timezone offset; an omitted offset does not indicate UTC. Null when not set. */
	end_date?: string | null;
	/** Total schedule amount as reported by the ERP, without currency conversion. The schedule currency code is not available in this response. */
	total_amount?: number | null;
	/** Amount already amortized as reported by the ERP, in the same currency as total_amount. No currency conversion is applied; the schedule currency code is not available in this response. */
	total_amortized_amount?: number | null;
	/** Number of amortization periods. */
	amortization_period?: number | null;
	/** ERP amortization schedule status: NOT_STARTED means amortization has not begun; IN_PROGRESS means amortization is underway; COMPLETED means amortization is complete; ON_HOLD means amortization is paused. Null when not set. */
	status?: string | null;
};

export type RipplingGLObjectReference = {
	/** Object ID in the connected accounting system. */
	gl_object_id?: string | null;
	/** Rippling ID of the accounting integration that owns this object. No public Rippling API is currently available to retrieve this accounting integration. */
	accounting_integration_id?: string | null;
	/** Accounting object name. */
	name?: string | null;
	/** Type of object in the connected accounting system: GL_AMORTIZATION_TEMPLATE defines amortization rules; GL_AMORTIZATION_SCHEDULE tracks amortization; GL_AMORTIZATION_SCHEDULE_RECURRENCE is a schedule entry; GL_ACCOUNT is a general ledger account; GL_JOURNAL_ENTRY is a journal entry;… */
	gl_object_type?: string | null;
};

export type RipplingGLVendor = {
	/** ID of the accounting vendor in Rippling. */
	id?: string | null;
	/** Name of the vendor in the accounting system. */
	name?: string | null;
	/** ID of the vendor in the accounting system. */
	gl_vendor_id?: string | null;
};

export type RipplingGroupMember = {
	/** Identifier field */
	id?: string | null;
	/** Record creation date */
	created_at?: string | null;
	/** Record update date */
	updated_at?: string | null;
	/** The group member's full name. */
	full_name?: string | null;
	/** The group member's associated work email address. */
	work_email?: string | null;
	/** The worker's identifier associated with this group member. */
	worker_id?: string | null;
	/** The worker associated with this group member. Expandable field */
	worker?: RipplingWorker3 | null;
};

export type RipplingHeadcountCompensationData = {
	/** Annual base pay for the headcount position */
	base_pay?: RipplingCurrency | null;
	/** Annual bonus for the headcount position */
	bonus?: RipplingCurrency | null;
	/** Annual on target commission for the headcount position */
	commission?: RipplingCurrency | null;
	/** Annual total taxes and benefits compensation for this headcount position */
	tax_and_benefits?: RipplingCurrency | null;
	/** Annual total cash compensation for the headcount position */
	total_cash?: RipplingCurrency | null;
	/** Annual total equity compensation for the headcount position */
	total_equity?: RipplingCurrency | null;
};

export type RipplingHeadcountPosition = {
	/** Identifier field */
	id?: string | null;
	/** Record creation date */
	created_at?: string | null;
	/** Record update date */
	updated_at?: string | null;
	/** Position name for the headcount, for ex PID100037 */
	position_id?: string | null;
	/** Type of headcount position. `OPEN_HEADCOUNT` A headcount position that's not yet filled. `FUTURE_START` Headcount where a candidate is going through the hiring process, or an offer has been accepted, but the person has not yet started. `ACTIVE` Headcount where a candidate has been hired and… */
	position_type?: string | null;
	/** More granular classification of headcount position type. `NEW` New headcount created, typically paired with the OPEN_HEADCOUNT type. `BACKFILL` Replacement headcount for someone who left the company. `FORECASTED_ATTRITION` Headcount that does not count toward the budget, also known as… */
	position_sub_type?: string | null;
	/** ID for the department the headcount belongs to */
	department_id?: string | null;
	/** Department the headcount belongs to Expandable field */
	department?: RipplingDepartment | null;
	/** ID for the work location the headcount is assigned to */
	work_location_id?: string | null;
	/** Work location the headcount is assigned to Expandable field */
	work_location?: RipplingWorkLocation | null;
	/** ID for the level the headcount is assigned to */
	level_id?: string | null;
	/** Level the headcount is assigned to Expandable field */
	level?: RipplingLevel | null;
	/** IDs for the teams the headcount belongs to */
	teams_id?: Array<string> | null;
	/** Teams the headcount belongs to Expandable field */
	teams?: Array<RipplingTeam> | null;
	/** ID for the job requisition the headcount is associated with */
	job_requisition_id?: string | null;
	/** Job requisition the headcount is associated with Expandable field */
	job_requisition?: RipplingJobRequisition | null;
	/** ID for the recruiter working on filling the position */
	recruiter_id?: string | null;
	/** Recruiter working on filling the position Expandable field */
	recruiter?: RipplingWorker3 | null;
	/** ID for the headcount owner */
	headcount_owner_id?: string | null;
	/** Owner of the headcount Expandable field */
	headcount_owner?: RipplingWorker3 | null;
	/** Headcount notes */
	notes?: string | null;
	/** ID for the worker hired into the headcount */
	worker_id?: string | null;
	/** Worker hired into the headcount Expandable field */
	worker?: RipplingWorker3 | null;
	/** ID of the worker for whom this headcount position was requested as a backfill */
	backfill_for_id?: string | null;
	/** Worker for whom this headcount position was requested as a backfill Expandable field */
	backfill_for?: RipplingWorker3 | null;
	/** Job title for the position. For a vacant headcount position, this can be defined on creation. Once the position is occupied, it’s synched from the associated worker’s job title. */
	title?: string | null;
	/** ID for the employment type the headcount is assigned to */
	employment_type_id?: string | null;
	/** Employment type the headcount is assigned to Expandable field */
	employment_type?: RipplingCompanyEmploymentType | null;
	/** Whether the headcount position is in budget */
	in_budget?: boolean | null;
	/** The estimated start date when the position was first created */
	target_start_date?: string | null;
	/** Most recent start date estimate or the actual hire date if already filled */
	current_start_date?: string | null;
	/** Targeted end date for the headcount */
	end_date?: string | null;
	/** ID for the headcount priority */
	priority_id?: string | null;
	/** Priority assigned to this headcount Expandable field */
	priority?: RipplingHeadcountPriority | null;
	/** ID for the job function the headcount is assigned to */
	job_function_id?: string | null;
	/** Job function assigned to this headcount Expandable field */
	job_function?: RipplingJobFunction | null;
	/** ID for the location factor the headcount is assigned to */
	location_factor_id?: string | null;
	/** Location factor assigned to this headcount Expandable field */
	location_factor?: RipplingLocationFactor | null;
	/** Compensation data synched from worker compensation */
	actual_compensation?: RipplingHeadcountCompensationData | null;
	/** Compensation data defined through comp band */
	comp_band_compensation?: RipplingHeadcountCompensationData | null;
};

export type RipplingHeadcountPriority = {
	/** Identifier field */
	id?: string | null;
	/** Record creation date */
	created_at?: string | null;
	/** Record update date */
	updated_at?: string | null;
	/** Display name of the headcount priority */
	name?: string | null;
};

/** Start when an email delivered to the configured inbound address matches its conditions. */
export type RipplingInboundEmailTrigger = {
	/** Selects the inbound-email trigger configuration. */
	kind?: string | null;
	/** Inbound recipient address configured in the builder. Use the configured receiving address, not the sender's address. */
	recipient_email?: string | null;
	/** Case-insensitive text the email subject must contain. Omit to apply no subject condition. */
	subject_contains?: string | null;
	/** Case-insensitive text the full email content must contain, including quoted content. Omit to apply no body condition. */
	body_contains?: string | null;
	/** Whether a matching email must include an attachment. False applies no attachment requirement; it does not require the email to have no attachments. */
	has_attachment?: boolean | null;
};

export type RipplingJobAssignment = {
	/** Identifier field */
	id?: string | null;
	/** Record creation date */
	created_at?: string | null;
	/** Record update date */
	updated_at?: string | null;
	/** Identifier of worker to whom job is assigned. */
	worker_id?: string | null;
	/** Worker to whom job is assigned. Expandable field */
	worker?: RipplingWorker3 | null;
	/** Base compensation rate of worker */
	base_pay_rate?: number | null;
	/** Identifier of job that is assigned to worker */
	job_code_id?: string | null;
	/** Job that is assigned to worker Expandable field */
	job_code?: RipplingJobCode | null;
	/** The pay rate for job assigned to worker. This can be different from the job's standard pay rate and can be overriden for a worker. */
	job_pay_rate?: number | null;
	/** Identifier of pay rate exceptions applicable for the worker based on certain exception dimension values. */
	job_pay_rate_exceptions_id?: Array<string> | null;
	/** Pay rate exceptions applicable for the worker based on certain exception dimension values. Expandable field */
	job_pay_rate_exceptions?: Array<RipplingJobPayRateException2> | null;
};

export type RipplingJobCode = {
	/** Identifier field */
	id?: string | null;
	/** Record creation date */
	created_at?: string | null;
	/** Record update date */
	updated_at?: string | null;
	/** The name of the job dimension. */
	name?: string | null;
	/** The ID of the job dimension this job code belongs to. */
	job_dimension_id?: string | null;
	/** The job dimension this job code belongs to. Expandable field */
	job_dimension?: RipplingJobDimension | null;
	/** The unique identifier of the job code in an outside system. */
	external_id?: string | null;
	/** The ID of the job roster group. */
	group_id?: string | null;
	/** The custom location of the job code. If using US Payroll, this location is used for tax calculation when a worker works at this job code. Writing a different address replaces the location and clears its cached coordinates. Rippling then geocodes the new address asynchronously. A replaced… */
	custom_location?: RipplingCustomLocation | null;
	/** The work location associated with the job code. */
	work_location_id?: string | null;
	/** The work location associated with the job code. Expandable field */
	work_location?: RipplingWorkLocation | null;
	/** The department associated with the job code. */
	department_id?: string | null;
	/** The department associated with the job code. Expandable field */
	department?: RipplingDepartment | null;
	/** The pay rate for this job code. Only applicable if the associated job dimension includes the 'PAY_RATE' organizational attribute. */
	pay_rate?: number | null;
	/** Pay rate overrides id for the job based on exception dimension values. */
	pay_rate_exceptions_id?: Array<string> | null;
	/** Pay rate overrides for the job based on exception dimension values. Expandable field */
	pay_rate_exceptions?: Array<RipplingJobPayRateException> | null;
	/** Whether this job code is archived. Set to true via PATCH to archive. Archiving is irreversible via this API. */
	is_archived?: boolean | null;
};

export type RipplingJobCode2 = {
	/** Identifier field */
	id?: string | null;
	/** Record creation date */
	created_at?: string | null;
	/** Record update date */
	updated_at?: string | null;
	/** The name of the job dimension. */
	name?: string | null;
	/** The ID of the job dimension this job code belongs to. */
	job_dimension_id?: string | null;
	/** The job dimension this job code belongs to. Expandable field */
	job_dimension?: RipplingJobDimension | null;
	/** The unique identifier of the job code in an outside system. */
	external_id?: string | null;
	/** The ID of the job roster group. */
	group_id?: string | null;
	/** The custom location of the job code. If using US Payroll, this location is used for tax calculation when a worker works at this job code. Writing a different address replaces the location and clears its cached coordinates. Rippling then geocodes the new address asynchronously. A replaced… */
	custom_location?: RipplingCustomLocation | null;
	/** The work location associated with the job code. */
	work_location_id?: string | null;
	/** The work location associated with the job code. Expandable field */
	work_location?: RipplingWorkLocation | null;
	/** The department associated with the job code. */
	department_id?: string | null;
	/** The department associated with the job code. Expandable field */
	department?: RipplingDepartment | null;
	/** The pay rate for this job code. Only applicable if the associated job dimension includes the 'PAY_RATE' organizational attribute. */
	pay_rate?: number | null;
	/** Pay rate overrides id for the job based on exception dimension values. */
	pay_rate_exceptions_id?: Array<string> | null;
	/** Pay rate overrides for the job based on exception dimension values. Expandable field */
	pay_rate_exceptions?: Array<RipplingJsonValue> | null;
	/** Whether this job code is archived. Set to true via PATCH to archive. Archiving is irreversible via this API. */
	is_archived?: boolean | null;
};

export type RipplingJobCodeSummary = {
	/** List of job code ids that this summary is tracking hours for. */
	job_codes_id?: Array<string> | null;
	/** The total hours worked for the job codes. */
	hours_worked?: number | null;
};

export type RipplingJobDimension = {
	/** Identifier field */
	id?: string | null;
	/** Record creation date */
	created_at?: string | null;
	/** Record update date */
	updated_at?: string | null;
	/** The name of the job dimension */
	name?: string | null;
	/** The unique identifier of the job dimension in a third party system */
	external_id?: string | null;
	/** Whether the job dimension includes codes related to a custom location. Only one dimension can have this set to true. */
	includes_custom_location?: boolean | null;
	/** The roster type of the dimension. PER_DIMENSION means that there is a group on the dimension level and employees within that group have access to all job codes in the dimension. PER_JOB_CODE means that each job code has its own group. */
	roster_type?: string | null;
	/** The ID of the dimension roster group. */
	group_id?: string | null;
	/** Organizational attributes associated with the job dimension. Only 'PAY_RATE' can be set or modified using POST or PATCH requests. */
	org_attribute_associations?: Array<string> | null;
};

export type RipplingJobFunction = {
	/** Identifier field */
	id?: string | null;
	/** Record creation date */
	created_at?: string | null;
	/** Record update date */
	updated_at?: string | null;
	/** Displayed name of the job function */
	name?: string | null;
};

export type RipplingJobPayRateException = {
	/** Identifier field */
	id?: string | null;
	/** Record creation date */
	created_at?: string | null;
	/** Record update date */
	updated_at?: string | null;
	/** Identifier of Job for which exception is configured. */
	job_code_id?: string | null;
	/** Job for which exception is configured. Expandable field */
	job_code?: RipplingJsonValue | null;
	/** Type of dimension on which exception is configured */
	exception_dimension_type?: string | null;
	/** Identifier of dimension object on which exception is configured. This objects details can be queried from exception_dimension_type's resource */
	exception_dimension_id?: string | null;
	/** The pay rate for exception on job_code_id and exception_dimension_id combination */
	pay_rate?: number | null;
};

export type RipplingJobPayRateException2 = {
	/** Identifier field */
	id?: string | null;
	/** Record creation date */
	created_at?: string | null;
	/** Record update date */
	updated_at?: string | null;
	/** Identifier of Job for which exception is configured. */
	job_code_id?: string | null;
	/** Job for which exception is configured. Expandable field */
	job_code?: RipplingJobCode2 | null;
	/** Type of dimension on which exception is configured */
	exception_dimension_type?: string | null;
	/** Identifier of dimension object on which exception is configured. This objects details can be queried from exception_dimension_type's resource */
	exception_dimension_id?: string | null;
	/** The pay rate for exception on job_code_id and exception_dimension_id combination */
	pay_rate?: number | null;
};

export type RipplingJobRequisition = {
	/** Identifier field */
	id?: string | null;
	/** Record creation date */
	created_at?: string | null;
	/** Record update date */
	updated_at?: string | null;
	/** Job requisition name */
	name?: string | null;
	/** Job requisition status */
	status?: string | null;
	/** Customer-defined job requisition identifier; null when the company has not set one */
	requisition_id?: string | null;
};

export type RipplingJobShift = {
	/** The start time of the job shift. */
	start_time?: string | null;
	/** The end time of the job shift. */
	end_time?: string | null;
	/** The original start time of the job shift. If the startTime field has been rounded then this contain the start time before the rounding occured. */
	original_start_time?: string | null;
	/** The original end time of the job shift. If the endTime field has been rounded then this contain the end time before the rounding occured. */
	original_end_time?: string | null;
	/** The IDs of the job codes associated with the job shift. */
	job_codes_id?: Array<string> | null;
	/** Whether the job shift was entered as a duration in hours table */
	is_hours_only_input?: boolean | null;
};

/** Leave accrual resource representing time off credits granted to employees. Leave accruals track the allocation of paid time off (vacation, sick days, etc.) to employees based on company policies, manual grants, or other accrual sources. */
export type RipplingLeaveAccrual = {
	/** Identifier field */
	id?: string | null;
	/** Record creation date */
	created_at?: string | null;
	/** Record update date */
	updated_at?: string | null;
	/** The ID of the worker for whom the accrual is for */
	worker_id?: string | null;
	/** The worker for whom the accrual is for Expandable field */
	worker?: RipplingWorker3 | null;
	/** The ID of the worker who granted this accrual. This is typically the Time Off admin. */
	grantor_id?: string | null;
	/** The worker who granted this accrual. This is typically the Time Off admin. Expandable field */
	grantor?: RipplingWorker3 | null;
	/** The company leave type ID associated with this accrual */
	leave_type_id?: string | null;
	/** The type of accrual */
	accrual_type?: string | null;
	/** The date when this accrual becomes effective */
	accrual_date?: string | null;
	/** The number of hours accrued. It can be negative for deductions. This is applicable if the policy tracks in hours. */
	num_hours?: number | null;
	/** The number of days accrued. It can be negative for deductions. This is applicable if the policy tracks in days. */
	num_days?: number | null;
	/** The monetary value of this accrual (for policies with monetary tracking) */
	monetary_amount_accrued?: number | null;
	/** The date when this accrual expires (if applicable) */
	expiration_date?: string | null;
	/** The comment for this accrual. This is required if the leave policy requires a comment on accruals. */
	comment?: string | null;
};

export type RipplingLeaveBalance = {
	/** Identifier field */
	id?: string | null;
	/** Record creation date */
	created_at?: string | null;
	/** Record update date */
	updated_at?: string | null;
	/** The ID of the worker associated with the leave balance. */
	worker_id?: string | null;
	/** The worker associated with the leave balance. Expandable field */
	worker?: RipplingWorker3 | null;
	/** The ID of the leave type associated with the leave balance. */
	leave_type_id?: string | null;
	/** The leave type associated with the leave balance. Expandable field */
	leave_type?: RipplingLeaveType | null;
	/** Indicates if the leave balance is unlimited. */
	is_balance_unlimited?: boolean | null;
	/** The worker's leave balance including future leave requests. If the leave balance is unlimited, this field will be null. */
	balance_including_future_requests?: number | null;
	/** The worker's leave balance excluding future leave requests. If the leave balance is unlimited, this field will be null. */
	balance_excluding_future_requests?: number | null;
	/** The worker's leave balance in days including future leave requests. If the leave balance is unlimited, this field will be null. */
	balance_including_future_requests_in_days?: number | null;
	/** The worker's leave balance in days excluding future leave requests. If the leave balance is unlimited, this field will be null. */
	balance_excluding_future_requests_in_days?: number | null;
};

export type RipplingLeaveRequest = {
	/** Identifier field */
	id?: string | null;
	/** Record creation date */
	created_at?: string | null;
	/** Record update date */
	updated_at?: string | null;
	/** The ID of the worker associated with the leave request. */
	worker_id?: string | null;
	/** The worker associated with the leave request. Expandable field */
	worker?: RipplingWorker3 | null;
	/** The ID of the worker who requested the leave request. */
	requester_id?: string | null;
	/** The worker who requested the leave request. Expandable field */
	requester?: RipplingWorker3 | null;
	/** The status of the leave request. */
	status?: string | null;
	/** The start date of the leave request. */
	start_date?: string | null;
	/** The start time of the leave request. */
	start_time?: string | null;
	/** The end date of the leave request. */
	end_date?: string | null;
	/** The end time of the leave request. */
	end_time?: string | null;
	/** The comments associated with the leave request. */
	comments?: string | null;
	/** The number of minutes requested for the leave request. */
	number_of_minutes_requested?: number | null;
	/** The ID of the leave policy associated with the leave request, either leave_policy_id or leave_type_id must be provided. */
	leave_policy_id?: string | null;
	/** The ID of the leave type associated with the leave request, either leave_policy_id or leave_type_id must be provided. */
	leave_type_id?: string | null;
	/** The ID of the leave event associated with the leave request, if any. */
	leave_event_id?: string | null;
	/** The leave type associated with the leave request. Expandable field */
	leave_type?: RipplingLeaveType | null;
	/** The reason for the leave request. */
	reason_for_leave?: string | null;
	/** The ID of the worker who reviewed the leave request. */
	reviewer_id?: string | null;
	/** The worker who reviewed the leave request. Expandable field */
	reviewer?: RipplingWorker3 | null;
	/** The timestamp of when the leave request was reviewed. */
	reviewed_at?: string | null;
	/** The specific dates taken off and the amount of time taken off for each one. */
	days_take_off?: Array<RipplingDayOff> | null;
	/** Whether the leave request is managed by an external system. */
	is_managed_by_external_system?: boolean | null;
};

export type RipplingLeaveType = {
	/** Identifier field */
	id?: string | null;
	/** Record creation date */
	created_at?: string | null;
	/** Record update date */
	updated_at?: string | null;
	/** The type of leave. */
	type?: string | null;
	/** The name of the leave type. */
	name?: string | null;
	/** The description of the leave type. */
	description?: string | null;
	/** Whether the leave is paid. */
	is_paid?: boolean | null;
	/** Whether the leave is managed by an external system. */
	is_managed_by_external_system?: boolean | null;
};

export type RipplingLegalEntity = {
	/** Identifier field */
	id?: string | null;
	/** Record creation date */
	created_at?: string | null;
	/** Record update date */
	updated_at?: string | null;
	/** The country the legal entity is based in. */
	country?: RipplingCountry | null;
	/** The legal name of the legal entity. */
	legal_name?: string | null;
	/** The legal entity's level in a hierarchy. * `PARENT`: The legal entity is considered the ultimate holding entity. * `SUBSIDIARY`: The legal entity is considered a subsidiary, fully or partially held by another. * `BRANCH`: The legal entity is considered a branch, associated with a parent legal… */
	entity_level?: string | null;
	/** The registration date of the entity. */
	registration_date?: string | null;
	/** The mailing address of the legal entity. */
	mailing_address?: RipplingAddress | null;
	/** The physical address of the legal entity, if it differs from the mailing address. */
	physical_address?: RipplingAddress | null;
	/** The parent legal entity. */
	parent_id?: string | null;
	/** The parent legal entity. Expandable field */
	parent?: RipplingJsonValue | null;
	/** The legal entity management type in the case of an employer of record (EOR) or professional employment organization (PEO). * `PEO`: The legal entity is considered a Professional Employment Organization (PEO). * `EOR`: The legal entity is considered an Employer of Record (EOR). */
	management_type?: string | null;
	/** The company or organization associated with the legal entity */
	company_id?: string | null;
	/** The company or organization associated with the legal entity Expandable field */
	company?: RipplingCompany | null;
};

export type RipplingLegalEntity2 = {
	/** Identifier field */
	id?: string | null;
	/** Record creation date */
	created_at?: string | null;
	/** Record update date */
	updated_at?: string | null;
	/** The country the legal entity is based in. */
	country?: RipplingCountry | null;
	/** The legal name of the legal entity. */
	legal_name?: string | null;
	/** The legal entity's level in a hierarchy. * `PARENT`: The legal entity is considered the ultimate holding entity. * `SUBSIDIARY`: The legal entity is considered a subsidiary, fully or partially held by another. * `BRANCH`: The legal entity is considered a branch, associated with a parent legal… */
	entity_level?: string | null;
	/** The registration date of the entity. */
	registration_date?: string | null;
	/** The mailing address of the legal entity. */
	mailing_address?: RipplingAddress | null;
	/** The physical address of the legal entity, if it differs from the mailing address. */
	physical_address?: RipplingAddress | null;
	/** The parent legal entity. */
	parent_id?: string | null;
	/** The parent legal entity. Expandable field */
	parent?: RipplingJsonValue | null;
	/** The legal entity management type in the case of an employer of record (EOR) or professional employment organization (PEO). * `PEO`: The legal entity is considered a Professional Employment Organization (PEO). * `EOR`: The legal entity is considered an Employer of Record (EOR). */
	management_type?: string | null;
	/** The company or organization associated with the legal entity */
	company_id?: string | null;
	/** The company or organization associated with the legal entity Expandable field */
	company?: RipplingJsonValue | null;
};

export type RipplingLevel = {
	/** Identifier field */
	id?: string | null;
	/** Record creation date */
	created_at?: string | null;
	/** Record update date */
	updated_at?: string | null;
	/** The name of the level. Must be unique within the company or organization. */
	name?: string | null;
	/** The parent level. */
	parent_id?: string | null;
	/** The parent level. Expandable field */
	parent?: RipplingJsonValue | null;
	/** Global level is used to track the seniority of levels. The higher up a level is placed on the page, the more senior and higher-ranked the level. Global level is used in workflows, policies, and reports that use the level attribute (e.g., you can use Level Lookup to set up a workflow that… */
	global_level?: number | null;
	/** The description of the level. */
	description?: string | null;
	/** The scope of responsibilities for the level. */
	scope_of_responsibilities?: string | null;
	/** The experience requirements for the level. */
	experience_requirements?: string | null;
	/** The rank of the level within its track. */
	rank?: number | null;
	/** The track associated with the level. Required during creation. Include global_level when changing it. */
	track_id?: string | null;
	/** The track associated with the level, if it's not a global level. Expandable field */
	track?: RipplingTrack | null;
};

export type RipplingLineItem = {
	/** ID of the customer record in the connected accounting integration. No public Rippling API is currently available to retrieve this accounting customer. */
	gl_customer?: string | null;
	/** Whether this split is billed to `gl_customer` in the accounting system. `BILLABLE` means it is billed, `NOT_BILLABLE` means it is not. Null when not set. */
	gl_billable?: string | null;
	/** Selected dimension values, keyed by dimension ID. `DEPARTMENT` and `WORK_LOCATION` are the built-in keys. Get custom dimension IDs from `/job-dimensions/` and `/job-dimensions/{id}/`. Each choice `value` is a job code ID from `/job-codes/` and `/job-codes/{id}/`. */
	dimension_choices?: Record<string, RipplingDimensionChoice> | null;
	/** Memo entered on this split. */
	memo?: string | null;
	/** ERP amortization template for this line. */
	gl_amortization_template?: RipplingGLObjectReference | null;
	/** Whether this line is amortized. */
	amortized?: boolean | null;
	/** Start of the amortization period (YYYY-MM-DD). */
	start_date?: string | null;
	/** End of the amortization period (YYYY-MM-DD). */
	end_date?: string | null;
	/** Prepaid asset account for Rippling-managed amortization. */
	prepaid_account?: RipplingSpendAccount | null;
	/** ERP amortization schedule associated with this line. */
	gl_amortization_schedule?: RipplingGLAmortizationSchedule | null;
	/** Rippling ID of the accounting tax code. No public Rippling API is currently available to retrieve this accounting tax code. */
	gl_tax_code?: string | null;
	/** Unique identifier of this line item. Null for older line items that have not been assigned one yet. */
	id?: string | null;
	/** ID of the Finance category assigned to this split. Use it with `/finance-categories/{id}/`. The category name is in `category_name`. */
	category_id?: string | null;
	/** Name of the finance category. */
	category_name?: string | null;
	/** Amount of this split, in the merchant currency. The `value` is a decimal string. */
	amount?: RipplingSpendCurrency | null;
	/** Total tax amount for this line in the merchant currency. The `value` is a decimal string. */
	tax_amount?: RipplingSpendCurrency | null;
};

export type RipplingListingVersionDTO = {
	/** The listing version ID. */
	id?: string | null;
	/** The display name for this version. */
	display_name?: string | null;
	/** The lifecycle status for this version. */
	status?: string | null;
	/** The publisher-visible version label. */
	version_name?: string | null;
	/** The package ID tied to this listing. */
	catalog_binding_id?: string | null;
	/** The package version ID selected by this listing version. */
	catalog_binding_version_id?: string | null;
	/** The latest notes submitted for review. */
	latest_submission_notes?: string | null;
	/** Listing metadata for this version. */
	metadata?: Record<string, RipplingJsonValue> | null;
	/** Creation timestamp. */
	created_at?: string | null;
	/** Last update timestamp. */
	updated_at?: string | null;
	/** Publish timestamp. */
	published_at?: string | null;
};

export type RipplingLocationFactor = {
	/** Identifier field */
	id?: string | null;
	/** Record creation date */
	created_at?: string | null;
	/** Record update date */
	updated_at?: string | null;
	/** The labor market category (e.g., "Engineering", "Marketing", "Sales") */
	labour_bucket?: string | null;
	/** Human-readable name for the location factor */
	display_name?: string | null;
	/** Compensation adjustment percentage */
	adjustment_factor?: number | null;
	/** Country information set to the country code */
	country?: RipplingCountry | null;
};

export type RipplingMCPListingAuthDTO = {
	/** The authentication mode, OAuth 2.1 or API key or personal access token. */
	mode?: string | null;
	/** The OAuth authorization endpoint URL. */
	authorization_url?: string | null;
	/** The OAuth token endpoint URL. */
	token_url?: string | null;
	/** Whether the server supports dynamic client registration. */
	supports_dcr?: boolean | null;
	/** How Rippling can register the OAuth client. */
	client_registration_methods?: Array<string> | null;
	/** The dynamic client registration endpoint URL. */
	dcr_registration_url?: string | null;
	/** The OAuth protected resource metadata URL. */
	resource_metadata_url?: string | null;
	/** The access token lifetime in minutes. */
	access_token_lifetime_minutes?: number | null;
	/** The refresh token lifetime in days. */
	refresh_token_lifetime_days?: number | null;
	/** Whether the server rotates OAuth refresh tokens. */
	rotates_refresh_tokens?: boolean | null;
};

export type RipplingMCPListingPrivacyCoverageDTO = {
	/** Whether the server collects data. */
	data_collected?: boolean | null;
	/** Why the server collects data. */
	purpose?: string | null;
	/** Who can receive collected data. */
	recipients?: string | null;
	/** How long the publisher keeps collected data. */
	retention?: string | null;
	/** How users can control collected data. */
	user_controls?: string | null;
};

export type RipplingMCPListingServerDTO = {
	/** The URL of the remote MCP server. */
	remote_server_url?: string | null;
	/** Whether tools read data, write data, or both. */
	read_write_capabilities?: string | null;
	/** Whether the server supports Streamable HTTP. */
	supports_streamable_http?: boolean | null;
	/** Authentication and client registration details. */
	auth?: RipplingMCPListingAuthDTO | null;
};

/** Start only when explicitly launched, including through the execution-create endpoint. */
export type RipplingManualTrigger = {
	/** Selects a manual trigger. No additional trigger configuration or launch inputs are accepted by this API. */
	kind?: string | null;
};

/** Meta information for the response. */
export type RipplingMetaResponse = {
	__meta?: {
		redacted_fields?: Array<RipplingRedactedField> | null;
	} | null;
};

/** Latitude and longitude of one point on a mileage trip, in decimal degrees. */
export type RipplingMileageCoordinate = {
	/** Latitude of this point, in decimal degrees. */
	latitude?: number | null;
	/** Longitude of this point, in decimal degrees. */
	longitude?: number | null;
};

/** Start, end, or intermediate stop on a mileage trip. */
export type RipplingMileageLocation = {
	/** Address of this point. Null when the point has no address. */
	address?: string | null;
	/** Latitude and longitude of this point, in decimal degrees. Null when the point has no coordinates. */
	coordinates?: RipplingMileageCoordinate | null;
};

/** Company mileage rate used to calculate distance-based reimbursements. */
export type RipplingMileageRate = {
	/** Company mileage rate ID. */
	id?: string | null;
	/** When the mileage rate was created, as an ISO 8601 date-time in UTC. */
	created_at?: string | null;
	/** When the mileage rate was last updated, as an ISO 8601 date-time in UTC. */
	updated_at?: string | null;
	/** Company-defined label for this mileage rate, such as the rate used for a country or vehicle type. */
	name?: string | null;
	/** Amount per distance unit. The `value` is a decimal string. */
	rate?: RipplingSpendCurrency | null;
	/** Distance unit, mi or km. */
	units?: string | null;
	/** Effective start date of the rate, as an ISO 8601 date (YYYY-MM-DD). */
	start_date?: string | null;
	/** Effective end date of the rate, as an ISO 8601 date (YYYY-MM-DD). */
	end_date?: string | null;
	/** ISO 3166-1 alpha-2 country code. */
	country?: string | null;
	/** Whether an additional half cent per distance unit applies. */
	half_cent?: boolean | null;
};

/** Start on the first, second, third, or fourth occurrence of a weekday each month. */
export type RipplingMonthlyOnDayOfWeekScheduleTrigger = {
	/** IANA timezone, such as America/Los_Angeles. Calendar dates and clock times are interpreted in this timezone. */
	timezone?: string | null;
	/** Hour of the scheduled local time, using a 24-hour clock (0 through 23). */
	hour?: number | null;
	/** Minute of the scheduled local time (0 through 59); defaults to the start of the hour. */
	minute?: number | null;
	/** Selects the monthly weekday-occurrence configuration. */
	kind?: string | null;
	/** Weekday: 0 is Monday through 6 is Sunday. */
	day_of_week?: number | null;
	/** Occurrence of the selected weekday within the month: 1 is first through 4 is fourth. */
	week_of_month?: number | null;
};

/** Start on a calendar day each month at a local clock time. */
export type RipplingMonthlyScheduleTrigger = {
	/** IANA timezone, such as America/Los_Angeles. Calendar dates and clock times are interpreted in this timezone. */
	timezone?: string | null;
	/** Hour of the scheduled local time, using a 24-hour clock (0 through 23). */
	hour?: number | null;
	/** Minute of the scheduled local time (0 through 59); defaults to the start of the hour. */
	minute?: number | null;
	/** Selects the monthly schedule configuration. */
	kind?: string | null;
	/** Calendar day (1 through 31). Months without this day have no matching occurrence. */
	day_of_month?: number | null;
};

export type RipplingNewZealandFields = Record<string, RipplingJsonValue>;

export type RipplingObjectCategory = {
	/** Identifier field */
	id?: string | null;
	/** Record creation date */
	created_at?: string | null;
	/** Record update date */
	updated_at?: string | null;
	/** The name of the Custom Category */
	name?: string | null;
	/** The description of the Custom Category */
	description?: string | null;
};

/** Start once on a valid local calendar date and clock time. */
export type RipplingOneTimeScheduleTrigger = {
	/** IANA timezone, such as America/Los_Angeles. Calendar dates and clock times are interpreted in this timezone. */
	timezone?: string | null;
	/** Hour of the scheduled local time, using a 24-hour clock (0 through 23). */
	hour?: number | null;
	/** Minute of the scheduled local time (0 through 59); defaults to the start of the hour. */
	minute?: number | null;
	/** Selects a single scheduled occurrence. */
	kind?: string | null;
	/** Calendar year of the occurrence, from 1 through 9999. */
	year?: number | null;
	/** Calendar month: 1 is January through 12 is December. */
	month_of_year?: number | null;
	/** Calendar day. The combination of year, month, and day must be a valid date. */
	day_of_month?: number | null;
};

/** Configuration for an open shift. If this field is present, the shift is an open shift (workers can sign up). If this field is absent/None, the shift is an empty shift (placeholder). */
export type RipplingOpenShiftConfig = Record<string, RipplingJsonValue>;

export type RipplingPayPeriod = {
	/** The start date of the pay period. */
	start_date?: string | null;
	/** The end date of the pay period. */
	end_date?: string | null;
	/** The ID of the pay schedule associated with the pay period. */
	pay_schedule_id?: string | null;
};

export type RipplingPerDiemLineItem = {
	/** Per diem sub-rate ID. */
	sub_rate_id?: string | null;
	/** `FULL_DAY`: the full daily allowance. `MEALS`: the meals portion of the daily allowance. `OTHERS`: an allowance that is not the full day or meals. */
	sub_rate_type?: string | null;
	/** Sub-rate label. */
	label?: string | null;
	/** Sub-rate amount for one unit. The `value` is a decimal string. */
	amount?: RipplingSpendCurrency | null;
	/** How many units. */
	count?: number | null;
	/** `INCLUDE`: this row is added to the reimbursement. `EXCLUDE`: this row is subtracted. `calculated_amount.value` is negative when excluded. */
	line_type?: string | null;
	/** amount times count. The `value` is a decimal string. Negative when line_type is EXCLUDE. */
	calculated_amount?: RipplingSpendCurrency | null;
};

/** Per diem rate for a destination, currency, and effective date range. */
export type RipplingPerDiemRate = {
	/** Per diem rate ID. */
	id?: string | null;
	/** When the per diem rate was created, as an ISO 8601 date-time in UTC. */
	created_at?: string | null;
	/** When the per diem rate was last updated, as an ISO 8601 date-time in UTC. */
	updated_at?: string | null;
	/** Place this per diem rate applies to, such as a city. */
	destination_name?: string | null;
	/** Country this per diem rate applies to, as an ISO 3166-1 alpha-2 code. Example: US. */
	country?: string | null;
	/** Currency of the per diem rate, as an ISO 4217 code. Example: USD. */
	currency?: string | null;
	/** Effective start date of the rate, as an ISO 8601 date (YYYY-MM-DD). */
	start_date?: string | null;
	/** Effective end date of the rate, as an ISO 8601 date (YYYY-MM-DD). */
	end_date?: string | null;
	/** Whether this is the current version of the rate. */
	is_current?: boolean | null;
	/** Whether the rate is archived. Archived rates remain readable for historical references. */
	is_archived?: boolean | null;
};

export type RipplingPieceRatePremiums = {
	/** The piece rate name. */
	name?: string | null;
	/** The pay rate for this piece rate premium. */
	premium_rate?: number | null;
	/** The total units produced at the premium rate. */
	premium_units?: number | null;
};

export type RipplingPremiums = {
	/** The pay rate name */
	name?: string | null;
	/** The pay rate for this premium. */
	premium_rate?: number | null;
	/** The total hours worked for at the premium rate. */
	premium_hours?: number | null;
};

/** Start every three months on the selected calendar day and local time. */
export type RipplingQuarterlyScheduleTrigger = {
	/** IANA timezone, such as America/Los_Angeles. Calendar dates and clock times are interpreted in this timezone. */
	timezone?: string | null;
	/** Hour of the scheduled local time, using a 24-hour clock (0 through 23). */
	hour?: number | null;
	/** Minute of the scheduled local time (0 through 59); defaults to the start of the hour. */
	minute?: number | null;
	/** Calendar month: 1 is January through 12 is December. For quarterly schedules, anchors the three-month recurrence. */
	month_of_year?: number | null;
	/** Calendar day (1 through 31). Months without this day have no matching occurrence. */
	day_of_month?: number | null;
	/** Selects the quarterly schedule configuration. */
	kind?: string | null;
};

/** A graph summary for a workflow that cannot be fully represented by API authoring inputs. */
export type RipplingReadOnlyWorkflowDefinition = {
	/** Identifies a read-only definition summary. */
	kind?: string | null;
	/** Summary of the workflow's trigger. */
	trigger?: RipplingReadOnlyWorkflowTrigger | null;
	/** Graph step summaries. Consult next_ids for connections and authoring for allowed metadata updates. */
	steps?: Array<RipplingReadOnlyWorkflowStep> | null;
};

/** A graph step summary without the action's private implementation configuration. */
export type RipplingReadOnlyWorkflowStep = {
	/** Identifies a graph summary that cannot be submitted for authoring. */
	kind?: string | null;
	/** Step-local identifier, unique within this definition; referenced by next_ids. */
	id?: string | null;
	/** Step category: action for an operation, fork for parallel branches, loop for iteration, switch for conditional branches, group for a nested group, or unknown when no category can be mapped. */
	source_type?: string | null;
	/** Display label from the step's alias or summary, with a fallback when neither is available. */
	name?: string | null;
	/** Connected step IDs: branch or inner-step targets first, then the continuation. Empty targets and duplicates are omitted. This list describes connections, not a sequential execution order. */
	next_ids?: Array<string> | null;
};

/** A summary of a trigger whose complete definition cannot be authored through this API. */
export type RipplingReadOnlyWorkflowTrigger = {
	/** Identifies a trigger summary, not an editable configuration. */
	kind?: string | null;
	/** Trigger category: business_event for a business event, record_change for a record update, scheduled for a schedule, manual for an explicit launch, webhook for an incoming webhook, date_relative for a record-relative date, integration for an integration event, or unknown when no category can be… */
	source_type?: string | null;
	/** Human-readable trigger summary. It is not a configuration to submit on create or update. */
	summary?: string | null;
};

/** Email recipients selected by a Rippling group, explicit addresses, or both. */
export type RipplingRecipientSet = {
	/** Rippling group ID selecting recipients. At least this field or one external_emails entry is required. */
	recipient_group_id?: string | null;
	/** Explicit recipient email addresses in addition to any selected group members. Defaults to no explicit addresses. */
	external_emails?: Array<string> | null;
	/** Addresses to use for group members: work with personal fallback, work only, personal only, or both. Omit to use the messaging service's default address selection. */
	email_type?: string | null;
};

/** Platform Currency serialized with a decimal string amount to preserve precision. */
export type RipplingRecordDetailCurrency = {
	/** ISO 4217 currency code, for example USD or EUR. */
	currency_type?: string | null;
	/** Decimal monetary amount in currency units, for example 25.00; not integer cents. */
	value?: string | null;
};

/** Info about the redacted fields. */
export type RipplingRedactedField = {
	/** The name for the redacted field */
	name?: string | null;
	/** The reason for the redaction */
	reason?: string | null;
};

/** A list of redacted fields. */
export type RipplingRedactedFields = {
	redacted_fields?: Array<{
		/** The name for the redacted field */
		name?: string | null;
		/** The reason for the redaction */
		reason?: string | null;
	}> | null;
};

/** Send a prompt to a registered agent or Rippling AI, in a new or existing session. */
export type RipplingRunAgentAction = {
	/** Selects the agent action configuration. */
	kind?: string | null;
	/** Nonempty step ID, unique within the definition. */
	id?: string | null;
	/** Agent to invoke. REGISTERED_AGENT requires agent_id; RIPPLING_AI selects Rippling AI. */
	agent_type?: string | null;
	/** Registered agent ID, required for REGISTERED_AGENT. Use an agent configured in Rippling. */
	agent_id?: string | null;
	/** Optional Rippling role ID passed to the agent action. Must be a valid object ID when supplied. */
	role_id?: string | null;
	/** Start a new conversation by default, or continue an existing conversation using session_id. */
	mode?: string | null;
	/** Existing agent session ID, required for EXISTING_SESSION. Must be a valid object ID. */
	session_id?: string | null;
	/** Nonempty instructions or question to send to the agent. */
	prompt?: string | null;
};

/** Minimal DTO for SFMSoftware to support expand in SoftwareDeployment. This is not a full resource endpoint - just used for expand responses. Note: A full /software/ or /sfm-software/ endpoint does not exist yet. When that endpoint is created, this DTO should be replaced with the canonical version… */
export type RipplingSFMSoftware = {
	/** Identifier field */
	id?: string | null;
	/** Record creation date */
	created_at?: string | null;
	/** Record update date */
	updated_at?: string | null;
	/** The name of the software. */
	name?: string | null;
	/** Custom display name for the software. */
	display_name?: string | null;
	/** URL for the software icon. */
	icon_url?: string | null;
	/** Description of the software. */
	description?: string | null;
	/** Category of the software. */
	category?: string | null;
	/** Scope of the software (PUBLIC, CUSTOM, INTERNAL). */
	scope?: string | null;
	/** Platforms this software is available on (macOS, Windows, etc). */
	available_platforms?: Array<string> | null;
};

export type RipplingSchedule = {
	/** Identifier field */
	id?: string | null;
	/** Record creation date */
	created_at?: string | null;
	/** Record update date */
	updated_at?: string | null;
	/** The name of the schedule. */
	name?: string | null;
	/** The IDs of the managers of the schedule. */
	managers_id?: Array<string> | null;
	/** The IDs of the observers of the schedule. */
	observers_id?: Array<string> | null;
	/** The IDs of the members of the schedule. */
	members_id?: Array<string> | null;
	/** The managers of the schedule. Expandable field */
	managers?: Array<RipplingWorker3> | null;
	/** The observers of the schedule. Expandable field */
	observers?: Array<RipplingWorker3> | null;
	/** The members of the schedule. Expandable field */
	members?: Array<RipplingWorker3> | null;
	/** Whether the requesting role can edit the schedule. */
	can_edit?: boolean | null;
	/** The settings of the schedule. */
	settings?: RipplingScheduleSettings | null;
};

/** Settings for a schedule - response DTO. */
export type RipplingScheduleSettings = {
	/** The IANA timezone identifier for the schedule (e.g., 'America/New_York'). Accepted values are defined by the tz database, listed here: https://en.wikipedia.org/wiki/List_of_tz_database_time_zones */
	timezone?: string | null;
};

/** Platform API DTO for a scheduled job assignment or unassignment change. */
export type RipplingScheduledJobAssignment = {
	/** Identifier field */
	id?: string | null;
	/** Record creation date */
	created_at?: string | null;
	/** Record update date */
	updated_at?: string | null;
	/** The ID of the worker (role) the scheduled changes target. */
	worker_id?: string | null;
	/** The ID of the job code. */
	job_code_id?: string | null;
	/** The ID of the job dimension. */
	job_dimension_id?: string | null;
	/** Display name of the job code. */
	job_code_name?: string | null;
	/** Display name of the job dimension. */
	job_dimension_name?: string | null;
	/** Type of scheduled change: ASSIGN or UNASSIGN. */
	change_type?: string | null;
	/** When the scheduled change will be applied (ISO 8601). */
	effective_from?: string | null;
	/** Reason provided when the scheduled change was created. */
	reason?: string | null;
	/** The ID of the role that created this scheduled change. */
	changed_by_id?: string | null;
	/** New pay rate value, if the change includes a pay rate. */
	pay_rate?: number | null;
};

export type RipplingSchemaCategoryRow = {
	/** Row identifier; URL-encode this returned value unchanged for retrieval. */
	id?: string | null;
	/** Provider-defined category key within its namespace; use the returned `id` for catalog retrieval. */
	slug?: string | null;
	/** Namespace that owns the catalog entry, for example `static`; `null` when no namespace is supplied. */
	namespace?: string | null;
	/** Human-readable label for this catalog entry, localized when a translation is available. */
	display_name?: string | null;
	/** Documentation supplied by the catalog provider, or `null` when none is available. */
	description?: string | null;
	/** Whether this category is active in the catalog. */
	active?: boolean | null;
	/** Provider-defined category icon identifier, or `null` when none is configured. */
	icon?: string | null;
	/** Whether the category provider marks create, update and delete support as enabled; this metadata API remains read-only. */
	is_cud_enabled?: boolean | null;
	/** API name supplied by the category provider, or `null` when none is configured. */
	api_name?: string | null;
	/** Requested reverse relations, with permission-filtered rows and continuation URLs. */
	relations?: {
		models?: RipplingSchemaModelPage | null;
	} | null;
};

/** Choices defined on this field */
export type RipplingSchemaChoicePage = {
	/** Permission-filtered metadata rows. Columns vary by catalog (`Model__on`, `Field__on`, `Choice__on`, `Category__on` or `Module__on`); `/schemas/` lists their columns. Relations contain nested pages. No sparse projection. */
	results?: Array<RipplingSchemaChoiceRow> | null;
	/** Continuation URL with the original query, or `null` on the last page. */
	next_link?: string | null;
	/** Requested page size, from 1 to 100; default 50. */
	limit?: number | null;
	/** Whether another page is available. */
	has_more?: boolean | null;
};

export type RipplingSchemaChoiceRow = {
	/** Row identifier; URL-encode this returned value unchanged for retrieval. */
	id?: string | null;
	/** Allowed choice value to use when filtering or supplying a value for the owning field. */
	value?: string | null;
	/** Human-readable choice label, localized when a translation is available. */
	label?: string | null;
	/** Namespace that owns the catalog entry, for example `static`; `null` when no namespace is supplied. */
	namespace?: string | null;
	/** Canonical `Field__on` row identifier of the field whose allowed values this choice describes. When non-null, URL-encode the value unchanged as `record_id` and retrieve `GET /schemas/catalog/Field__on/records/{record_id}/`. */
	field?: string | null;
};

/** Canonical `Field__on` rows defined on this model, without the supported lookups or synthetic columns provided by model describe. */
export type RipplingSchemaFieldPage = {
	/** Permission-filtered metadata rows. Columns vary by catalog (`Model__on`, `Field__on`, `Choice__on`, `Category__on` or `Module__on`); `/schemas/` lists their columns. Relations contain nested pages. No sparse projection. */
	results?: Array<RipplingSchemaFieldRow> | null;
	/** Continuation URL with the original query, or `null` on the last page. */
	next_link?: string | null;
	/** Requested page size, from 1 to 100; default 50. */
	limit?: number | null;
	/** Whether another page is available. */
	has_more?: boolean | null;
};

/** Canonical `Field__on` rows pointing to this model; this catalog expansion omits the `virtual_edge` metadata included by model describe. */
export type RipplingSchemaFieldPage2 = {
	/** Permission-filtered metadata rows. Columns vary by catalog (`Model__on`, `Field__on`, `Choice__on`, `Category__on` or `Module__on`); `/schemas/` lists their columns. Relations contain nested pages. No sparse projection. */
	results?: Array<RipplingSchemaFieldRow> | null;
	/** Continuation URL with the original query, or `null` on the last page. */
	next_link?: string | null;
	/** Requested page size, from 1 to 100; default 50. */
	limit?: number | null;
	/** Whether another page is available. */
	has_more?: boolean | null;
};

export type RipplingSchemaFieldRow = {
	/** Row identifier; URL-encode this returned value unchanged for retrieval. */
	id?: string | null;
	/** Namespace that owns the catalog entry, for example `static`; `null` when no namespace is supplied. */
	namespace?: string | null;
	/** Human-readable label for this catalog entry, localized when a translation is available. */
	display_name?: string | null;
	/** Documentation supplied by the model or field provider; may be empty. */
	description?: string | null;
	/** Canonical RQL identifier used to refer to this model or field in queries. */
	rql_name?: string | null;
	/** Whether analytical RQL supports this model or field. */
	arql_enabled?: boolean | null;
	/** Whether transactional RQL supports this model or field. */
	trql_enabled?: boolean | null;
	/** Canonical `Model__on` row identifier of the model that defines this field. When non-null, URL-encode the value unchanged as `record_id` and retrieve `GET /schemas/catalog/Model__on/records/{record_id}/`. */
	model_reference?: string | null;
	/** Canonical `Model__on` row identifier targeted by this relationship field, or `null` for a scalar field. When non-null, URL-encode the value unchanged as `record_id` and retrieve `GET /schemas/catalog/Model__on/records/{record_id}/`. */
	edge_reference?: string | null;
	/** Identifier of the provider record from which this field metadata was derived; not the catalog retrieve identifier. */
	source_row_id?: string | null;
	/** Whether the provider hides this field from reporting, or `null` when it does not supply that setting. */
	report_hidden?: boolean | null;
	/** Whether the provider classifies this relationship as one-to-one, or `null` when that classification is unavailable. */
	is_one_to_one_reference?: boolean | null;
	/** Provider-defined semantic type label, for example `money`. This vocabulary is open. Clients must handle unknown values. */
	semantic_type?: string | null;
	/** Provider-defined enum classification, for example `currency_enum`; not the allowed choice values. This vocabulary is open. Clients must handle unknown values. */
	enum_type?: string | null;
	/** Provider-defined base type label. Known examples include `text` and `enum`. This vocabulary is open. Clients must handle unknown values. */
	base_type?: string | null;
	/** Whether the field contains a list of values, or `null` when the provider does not supply that setting. */
	is_list?: boolean | null;
	/** Whether the provider marks this field as encrypted, or `null` when that information is unavailable. */
	is_encrypted?: boolean | null;
	/** Requested reverse relations, with permission-filtered rows and continuation URLs. */
	relations?: {
		choices?: RipplingSchemaChoicePage | null;
	} | null;
};

/** Models assigned to this category */
export type RipplingSchemaModelPage = {
	/** Permission-filtered metadata rows. Columns vary by catalog (`Model__on`, `Field__on`, `Choice__on`, `Category__on` or `Module__on`); `/schemas/` lists their columns. Relations contain nested pages. No sparse projection. */
	results?: Array<RipplingSchemaModelRow> | null;
	/** Continuation URL with the original query, or `null` on the last page. */
	next_link?: string | null;
	/** Requested page size, from 1 to 100; default 50. */
	limit?: number | null;
	/** Whether another page is available. */
	has_more?: boolean | null;
};

export type RipplingSchemaModelRow = {
	/** Row identifier; URL-encode this returned value unchanged for retrieval. */
	id?: string | null;
	/** Namespace that owns the catalog entry, for example `static`; `null` when no namespace is supplied. */
	namespace?: string | null;
	/** Human-readable label for this catalog entry, localized when a translation is available. */
	display_name?: string | null;
	/** Documentation supplied by the model or field provider; may be empty. */
	description?: string | null;
	/** Canonical RQL identifier used to refer to this model or field in queries. */
	rql_name?: string | null;
	/** Canonical `Category__on` row identifier, such as `static:company`, or `null` when the model has no category. Use the returned value unchanged to retrieve that category. */
	category_reference?: string | null;
	/** Whether analytical RQL supports this model or field. */
	arql_enabled?: boolean | null;
	/** Whether transactional RQL supports this model or field. */
	trql_enabled?: boolean | null;
	/** Requested reverse relations, with permission-filtered rows and continuation URLs. */
	relations?: {
		fields?: RipplingSchemaFieldPage | null;
		back_references?: RipplingSchemaFieldPage2 | null;
	} | null;
};

export type RipplingSchemaModuleRow = {
	/** Row identifier; URL-encode this returned value unchanged for retrieval. */
	id?: string | null;
	/** Category identifier supplied by the module provider, or `null` when the module has no category. */
	category_id?: string | null;
	/** Human-readable label for this catalog entry, localized when a translation is available. */
	display_name?: string | null;
	/** Documentation supplied by the catalog provider, or `null` when none is available. */
	description?: string | null;
	/** Provider-defined icon type for this module, or `null` when none is configured. */
	icon_type?: string | null;
	/** Whether the module provider marks create, update and delete support as enabled; this metadata API remains read-only. */
	cud_enabled?: boolean | null;
};

export type RipplingSegments = {
	/** The start time of the segment. */
	start_time?: string | null;
	/** The end time of the segment. */
	end_time?: string | null;
	/** The IDs of the job codes associated with the segment. */
	job_codes_id?: Array<string> | null;
	/** The multiplier for overtime hours in this segment. */
	ot_multiplier?: number | null;
	/** Name of the final earning for the segment. */
	display_name?: string | null;
	/** The ID of the break type. */
	break_type_id?: string | null;
	/** The pay rate for this segment. */
	pay_rate?: number | null;
};

/** Send separate emails to recipients or one shared email to the selected recipients. */
export type RipplingSendEmailAction = {
	/** Selects the email action configuration. */
	kind?: string | null;
	/** Nonempty step ID, unique within the definition. */
	id?: string | null;
	/** individual sends separate messages; group sends one message to the selected recipients. */
	mode?: string | null;
	/** Primary recipients; must select a group or at least one explicit address. */
	to?: RipplingRecipientSet | null;
	/** Nonempty email subject. */
	subject?: string | null;
	/** Nonempty email body. */
	body?: string | null;
	/** Optional carbon-copy recipients. Omit when no copies are needed. */
	cc?: RipplingRecipientSet | null;
	/** Optional blind-carbon-copy recipients. Omit when no blind copies are needed. */
	bcc?: RipplingRecipientSet | null;
};

/** Send a push notification to members of a Rippling group. */
export type RipplingSendPushNotificationAction = {
	/** Selects the push-notification action. */
	kind?: string | null;
	/** Nonempty step ID, unique within the definition. */
	id?: string | null;
	/** Rippling recipient group ID. The group must belong to the caller's company. */
	recipient_group_id?: string | null;
	/** Nonempty notification heading. */
	header?: string | null;
	/** Nonempty notification body. */
	message?: string | null;
};

/** Send a text message to members of a Rippling group. */
export type RipplingSendSMSAction = {
	/** Selects the SMS action configuration. */
	kind?: string | null;
	/** Nonempty step ID, unique within the definition. */
	id?: string | null;
	/** Rippling recipient group ID. The group must belong to the caller's company. */
	recipient_group_id?: string | null;
	/** Nonempty text message to deliver. */
	message?: string | null;
};

/** Send a message through the company's connected Slack integration. */
export type RipplingSendSlackAction = {
	/** Selects the Slack message action. */
	kind?: string | null;
	/** Nonempty step ID, unique within the definition. */
	id?: string | null;
	/** Send individually to group members, to a shared group conversation, or to a public/private channel. Direct modes require recipient_group_id; channel modes require channel_id. */
	mode?: string | null;
	/** Nonempty message body. */
	body?: string | null;
	/** Rippling group ID for direct or group_direct recipients. Omit for channel modes. */
	recipient_group_id?: string | null;
	/** Slack channel ID from Slack channel details, required for public_channel and private_channel. Omit for direct modes. */
	channel_id?: string | null;
};

/** Send a direct or channel message through the company's Microsoft Teams integration. */
export type RipplingSendTeamsAction = {
	/** Selects the Teams message action. */
	kind?: string | null;
	/** Nonempty step ID, unique within the definition. */
	id?: string | null;
	/** direct requires only recipient_group_id; channel requires team_id and channel_id instead. */
	mode?: string | null;
	/** Nonempty message text. */
	message?: string | null;
	/** Rippling group ID for direct-message recipients. Omit for channel messages. */
	recipient_group_id?: string | null;
	/** Microsoft Teams team ID, required for channel messages. Obtain it from the target team's link; omit for direct messages. */
	team_id?: string | null;
	/** Microsoft Teams channel ID within team_id, required for channel messages. Obtain it from the target channel's link; omit for direct messages. */
	channel_id?: string | null;
};

export type RipplingSetting = {
	/** Identifier field */
	id?: string | null;
	/** Record creation date */
	created_at?: string | null;
	/** Record update date */
	updated_at?: string | null;
	/** The display name of setting */
	display_name?: string | null;
	/** The unique api name of the setting */
	api_name?: string | null;
	/** Data type of the setting */
	data_type?: string | null;
	/** String value of the setting, if it has string data type */
	string_value?: string | null;
	/** Number value of the setting, if it has number data type */
	number_value?: number | null;
	/** Boolean value of the setting, if it has boolean data type */
	boolean_value?: boolean | null;
};

export type RipplingShiftAssignment = {
	/** Identifier field */
	id?: string | null;
	/** Record creation date */
	created_at?: string | null;
	/** Record update date */
	updated_at?: string | null;
	/** The ID of the worker. Empty string '' to unassign if shift is from an open/empty shift. */
	worker_id?: string | null;
	/** The worker Expandable field */
	worker?: RipplingWorker3 | null;
	/** The ID of the schedule */
	schedule_id?: string | null;
	/** The schedule Expandable field */
	schedule?: RipplingSchedule | null;
	/** The data of the shift */
	shift_data?: RipplingShiftData | null;
	/** Whether the shift assignment can be edited */
	can_edit?: boolean | null;
	/** Whether the shift assignment is published. If true, the published_version will be the same as the shift_data */
	is_published?: boolean | null;
	/** The published version of the shift assignment, if it exists. If filled but is_published is false, the shift_data is the latest version. */
	published_version?: RipplingShiftData | null;
	/** Custom fields for the shift assignment */
	custom_fields?: Array<Record<string, RipplingJsonValue>> | null;
};

export type RipplingShiftBreak = {
	/** The start time of the shift break */
	start_time?: string | null;
	/** The duration of the shift break in minutes (input only for creation) */
	duration_minutes?: number | null;
	/** The end time of the shift break (calculated from start_time + duration_minutes) */
	end_time?: string | null;
	/** The type of the shift break */
	type?: string | null;
};

export type RipplingShiftData = {
	/** The start time of the shift */
	start_time?: string | null;
	/** The end time of the shift */
	end_time?: string | null;
	/** The segments of the shift */
	shift_segments?: Array<RipplingShiftSegment> | null;
	/** The breaks of the shift */
	shift_breaks?: Array<RipplingShiftBreak> | null;
	/** Notes for the shift, max length 256 characters */
	notes?: string | null;
};

export type RipplingShiftInput = {
	/** Identifier field */
	id?: string | null;
	/** Record creation date */
	created_at?: string | null;
	/** Record update date */
	updated_at?: string | null;
	/** The creator id associated with the shift input. */
	creator_id?: string | null;
	/** The creator associated with the shift input. Expandable field */
	creator?: RipplingWorker3 | null;
	/** Name of the shift unit. */
	name?: string | null;
	/** Prompt for the shift unit. */
	prompt?: string | null;
	/** Type of shift unit. */
	type?: string | null;
	/** Two letter string designating country code which the shift input is associated. */
	country_code?: string | null;
	/** The party that manages this shift input */
	managed_by?: string | null;
};

export type RipplingShiftInputValue = {
	/** The id of the relevant shift input */
	shift_input_id?: string | null;
	/** The value of the shift input. */
	value?: RipplingJsonValue | null;
	/** The id of the role that last added/updated this input. */
	author_id?: string | null;
};

export type RipplingShiftSegment = {
	/** The start time of the shift segment */
	start_time?: string | null;
	/** The duration of the shift segment in minutes (input only for creation) */
	duration_minutes?: number | null;
	/** The end time of the shift segment (calculated from start_time + duration_minutes) */
	end_time?: string | null;
	/** The IDs of the job codes associated with the shift segment */
	job_codes_id?: Array<string> | null;
};

/** Response/resource shape for a custom site. */
export type RipplingSite = {
	/** Identifier field */
	id?: string | null;
	/** The display name of the custom site */
	name?: string | null;
	/** The optional description of the custom site */
	description?: string | null;
	/** The unique api name of the custom site */
	api_name?: string | null;
	/** A Rippling-owned logo URL for the custom site */
	logo?: string | null;
	/** The active bundle id for the custom site */
	current_bundle_id?: string | null;
	/** The admin group id for the custom site */
	admin_group_id?: string | null;
	/** The viewer group id for the custom site */
	viewer_group_id?: string | null;
	/** The ID of the role that created the custom site */
	created_by?: string | null;
	/** Record creation date */
	created_at?: string | null;
};

/** Start when a matching message or reaction arrives through the company's Slack integration. */
export type RipplingSlackTrigger = {
	/** Selects the Slack trigger configuration. */
	kind?: string | null;
	/** Slack event to match: a posted message or an added reaction. */
	event_type?: string | null;
	/** Slack channel IDs to watch, obtained from Slack channel details. At least one is required. */
	channel_ids?: Array<string> | null;
	/** Rippling group ID restricting eligible senders. Omit to apply no sender-group restriction. */
	allowed_sender_group_id?: string | null;
	/** Case-insensitive regular expression searched within message text for message_posted, up to 512 characters. Omit for no text restriction; not supported for reaction_added. */
	message_text_regex?: string | null;
	/** Slack reaction names to match for reaction_added. An empty list adds no reaction-name restriction; omit for message_posted. */
	reaction_names?: Array<string> | null;
	/** Whether message_posted also matches replies within threads. Defaults to false; not supported for reaction_added. */
	include_thread_replies?: boolean | null;
};

export type RipplingSoftwareDeployment = {
	/** Identifier field */
	id?: string | null;
	/** Record creation date */
	created_at?: string | null;
	/** Record update date */
	updated_at?: string | null;
	/** The ID of the software to deploy. */
	software_id?: string | null;
	/** The software being deployed. Expandable to get software name, icon, and metadata. Expandable field */
	software?: RipplingSFMSoftware | null;
	/** Device group ID for device-based targeting. Required if active_group_type is 'Device'. Must be null if 'Role'. */
	ma_device_group_id?: string | null;
	/** Group ID for role-based targeting. Required if active_group_type is 'Role'. Must be null if 'Device'. */
	group_id?: string | null;
	/** Type of group targeting: 'Role' or 'Device'. */
	active_group_type?: string | null;
	/** Whether installation report syncing is in progress. When true, deployment status may be temporarily inconsistent. */
	is_report_syncing_in_progress?: boolean | null;
};

export type RipplingSpendAccount = {
	/** Account ID in the connected accounting system. */
	account_id?: string | null;
	/** Account name. */
	name?: string | null;
	/** Account code. */
	code?: string | null;
	/** Accounting account type: RECEIVABLE for accounts receivable, PAYABLE for accounts payable, EXPENSE for expense accounts, or BANK for bank accounts. Null when not set. */
	type?: string | null;
	/** IDs of custom dimensions required by this account. */
	required_custom_dimensions?: Array<string> | null;
	/** Whether this account requires a department. */
	requires_department?: boolean | null;
	/** Whether this account requires a work location. */
	requires_work_location?: boolean | null;
};

/** A Finance transaction attachment with recorded upload details. */
export type RipplingSpendAttachmentFile = {
	/** Original file name, when recorded. */
	file_name?: string | null;
	/** When the attachment was uploaded, as an ISO 8601 date-time in UTC, when recorded. */
	uploaded_at?: string | null;
	/** ID of the worker who uploaded the attachment. Use it with `/workers/{id}/`. */
	uploaded_by_id?: string | null;
};

/** Monetary amount returned by Spend APIs, with `value` serialized as a decimal string to preserve precision. */
export type RipplingSpendCurrency = {
	/** The currency type, ex: USD, EUR, etc. */
	currency_type?: string | null;
	/** The decimal amount serialized as a string without rounding or fixed scale; values may include more than two fractional digits. */
	value?: string | null;
};

/** A receipt or invoice file associated with a Finance transaction. */
export type RipplingSpendFile = {
	/** Original file name, when recorded. */
	file_name?: string | null;
};

/** A receipt file attached to a card transaction. */
export type RipplingSpendReceiptFile = {
	/** Name of the receipt file. Null when it was not recorded. */
	file_name?: string | null;
	/** MIME type of the receipt file, such as `application/pdf`. Null when it cannot be determined. */
	content_type?: string | null;
};

/** A single split row representing a percentage allocation across one or more job codes. */
export type RipplingSplit = {
	/** Percentage allocated to this split row. Decimal string with precision 2; must be greater than zero per row. All rows must sum to 100.00 when is_enabled is true. */
	split_percentage?: string | null;
	/** IDs of canonical /job-codes/ resources in this split row. */
	job_code_ids?: Array<string> | null;
};

export type RipplingSupergroup = {
	/** Identifier field */
	id?: string | null;
	/** Record creation date */
	created_at?: string | null;
	/** Record update date */
	updated_at?: string | null;
	/** The group's display name. */
	display_name?: string | null;
	/** The group's name. */
	name?: string | null;
	/** The id of the group's app owner. */
	app_owner_id?: string | null;
	/** The group type */
	group_type?: string | null;
	/** The sub group type */
	sub_group_type?: string | null;
	/** Whether the group is read only. */
	read_only?: boolean | null;
	/** The group's description. */
	description?: string | null;
	/** The group's parent. */
	parent?: string | null;
	/** The group's mutually exclusive key */
	mutually_exclusive_key?: string | null;
	/** Whether the group is the cumulatively exhaustive default */
	cumulatively_exhaustive_default?: boolean | null;
	/** Whether the group include terminated roles */
	include_terminated?: boolean | null;
	/** Whether the group allows non employees */
	allow_non_employees?: boolean | null;
	/** Whether the group can override role states */
	can_override_role_states?: boolean | null;
	/** The group's priority when calculating mutual exclusivity */
	priority?: number | null;
	/** Whether the group is invisible */
	is_invisible?: boolean | null;
	/** Whether to ignore provisioning group matching when determining group membership */
	ignore_prov_group_matching?: boolean | null;
};

export type RipplingTeam = {
	/** Identifier field */
	id?: string | null;
	/** Record creation date */
	created_at?: string | null;
	/** Record update date */
	updated_at?: string | null;
	/** The parent team */
	parent_id?: string | null;
	/** The parent team Expandable field */
	parent?: RipplingJsonValue | null;
	/** The name of the team. */
	name?: string | null;
};

export type RipplingTerminationDetails = {
	/** The termination type indicates whether the termination was voluntary or involuntary. */
	type?: string | null;
	/** This is a description that will be custom to each Rippling company. */
	reason?: string | null;
};

export type RipplingTimeCard = {
	/** Identifier field */
	id?: string | null;
	/** Record creation date */
	created_at?: string | null;
	/** Record update date */
	updated_at?: string | null;
	/** The ID of the worker associated with the time card. */
	worker_id?: string | null;
	/** The worker associated with the time card. Expandable field */
	worker?: RipplingWorker3 | null;
	/** The pay period associated with the time card. */
	pay_period?: RipplingPayPeriod | null;
	/** The summary of the time card. */
	summary?: RipplingTimeCardSummary | null;
};

export type RipplingTimeCardSummary = {
	/** The earnings for the pay period. */
	earnings?: Record<string, number> | null;
	/** The amount of hours worked for each job code for the pay period. */
	hours_worked_by_job_code?: Array<RipplingJobCodeSummary> | null;
	/** The premiums for the pay period. */
	premiums?: Record<string, number> | null;
	/** The approved hours for the pay period. */
	approved_hours?: number | null;
	/** The paid hours for the pay period. */
	paid_hours?: number | null;
	/** The total hours for the pay period. */
	total_hours?: number | null;
	/** The total paid time off hours for the pay period. */
	total_paid_time_off_hours?: number | null;
	/** The total holiday hours for the pay period. */
	total_holiday_hours?: number | null;
	/** The total unpaid time off hours for the pay period. */
	total_unpaid_time_off_hours?: number | null;
	/** The total number of regular hours worked during the pay period. */
	regular_hours?: number | null;
	/** The total number of overtime hours worked during the pay period. */
	overtime_hours?: number | null;
	/** The total number of doubletime hours worked during the pay period. */
	double_overtime_hours?: number | null;
	/** The map of time entry to unpaidBreakHours in seconds */
	unpaid_break_hours_by_entry?: Record<string, number> | null;
};

export type RipplingTimeEntry = {
	/** Identifier field */
	id?: string | null;
	/** Record creation date */
	created_at?: string | null;
	/** Record update date */
	updated_at?: string | null;
	/** The ID of the worker associated with the time entry. */
	worker_id?: string | null;
	/** The worker associated with the time entry. Expandable field */
	worker?: RipplingWorker3 | null;
	/** The start time of the time entry. */
	start_time?: string | null;
	/** The end time of the time entry. */
	end_time?: string | null;
	/** The comments associated with the time entry. */
	comments?: Array<RipplingTimeEntryComment> | null;
	/** The job shifts worked during the time entry. */
	job_shifts?: Array<RipplingJobShift> | null;
	/** The breaks taken during the time entry. */
	breaks?: Array<RipplingBreak> | null;
	/** The premiums earned during the time entry. */
	premiums?: Array<RipplingPremiums> | null;
	/** The piece-rate premiums earned during the time entry. */
	piece_rate_premiums?: Array<RipplingPieceRatePremiums> | null;
	/** The pay rates for each segment of the time entry. */
	segments?: Array<RipplingSegments> | null;
	/** A summary of the time entry. */
	time_entry_summary?: RipplingTimeEntrySummary | null;
	/** The ID of the time card associated with the time entry. */
	time_card_id?: string | null;
	/** The time card associated with the time entry. Expandable field */
	time_card?: RipplingTimeCard | null;
	/** The tags associated with the time entry. */
	tags?: Array<string> | null;
	/** The unique key of the time entry in an outside system. If set, no other time entry with the same key can be created. */
	idempotency_key?: string | null;
	/** Whether the time entry should create an extra hours run. */
	create_extra_hours_run?: boolean | null;
	/** The status of the time entry. */
	status?: string | null;
	/** The pay period associated with the time card. */
	pay_period?: RipplingPayPeriod | null;
	/** Arbitrary shift inputs collected on the time entry */
	shift_input_values?: Array<RipplingShiftInputValue> | null;
};

export type RipplingTimeEntryComment = {
	/** The time the comment was created. */
	created_at?: string | null;
	/** The ID of the worker who made of the comment. */
	author_id?: string | null;
	/** The text of the comment. */
	text?: string | null;
};

/** DTO used to store the summary of a TimeEntry */
export type RipplingTimeEntrySummary = {
	/** The number of overtime hours worked during this time entry. */
	over_time_hours?: number | null;
	/** The number of double overtime hours worked during this time entry. */
	double_over_time_hours?: number | null;
	/** The number of regular hours worked during this time entry. */
	regular_hours?: number | null;
	/** The duration of the time entry. */
	duration?: number | null;
};

export type RipplingTimeKioskBadge = {
	/** Identifier field */
	id?: string | null;
	/** Record creation date */
	created_at?: string | null;
	/** Record update date */
	updated_at?: string | null;
	/** The ID associated with the badge. Not to be confused with the record's ID. */
	badge_id?: string | null;
	/** The worker associated with the badge. Expandable field */
	worker?: RipplingWorker3 | null;
	/** The ID of the worker associated with the badge. */
	worker_id?: string | null;
	/** The employee number of the worker associated with the badge. */
	worker_number?: number | null;
	/** Whether this badge can be used with the Kiosk app. */
	is_enabled?: boolean | null;
};

export type RipplingTitle = {
	/** Identifier field */
	id?: string | null;
	/** Record creation date */
	created_at?: string | null;
	/** Record update date */
	updated_at?: string | null;
	/** The name of the title. */
	name?: string | null;
};

export type RipplingTrack = {
	/** Identifier field */
	id?: string | null;
	/** Record creation date */
	created_at?: string | null;
	/** Record update date */
	updated_at?: string | null;
	/** The name of the track. Must be unique within the company or organization. */
	name?: string | null;
	/** Whether this is the company's default track. */
	is_default?: boolean | null;
	/** The one-based horizontal display order of the track. */
	order?: number | null;
	/** The highest global level occupied by this track. Empty tracks return null. */
	start_global_level?: number | null;
};

export type RipplingUSFields = Record<string, RipplingJsonValue>;

export type RipplingUnassignedShift = {
	/** Identifier field */
	id?: string | null;
	/** Record creation date */
	created_at?: string | null;
	/** Record update date */
	updated_at?: string | null;
	/** The ID of the schedule */
	schedule_id?: string | null;
	/** The schedule Expandable field */
	schedule?: RipplingSchedule | null;
	/** The data of the shift */
	shift_data?: RipplingShiftData | null;
	/** The number of assigned shifts */
	assigned_count?: number | null;
	/** The target count of the shift */
	target_count?: number | null;
	/** Whether the shift is published */
	is_published?: boolean | null;
	/** The published version of the shift */
	published_version?: RipplingShiftData | null;
	/** Configuration for an open shift. If present, this is an open shift (workers can sign up). If absent/None, this is an empty shift (placeholder). */
	open_shift_config?: RipplingOpenShiftConfig | null;
	/** The IDs of the assigned shifts that are part of this unassigned shift */
	assigned_shift_ids?: Array<string> | null;
	/** Custom fields for the unassigned shift */
	custom_fields?: Array<Record<string, RipplingJsonValue>> | null;
};

export type RipplingUser = {
	/** Identifier field */
	id?: string | null;
	/** Record creation date */
	created_at?: string | null;
	/** Record update date */
	updated_at?: string | null;
	/** Whether the user is able to access company resources, typically when they are in actively engaged with the company and not after off-boarding. */
	active?: boolean | null;
	/** The unique identifier across Rippling used by the User for direct authentication into their associated company. Globally unique. */
	username?: string | null;
	/** The user's name. */
	name?: RipplingUserName | null;
	/** The display name of the user using either the concatenated preferred given and family name or username depending on availability. */
	display_name?: string | null;
	/** The user's email addresses. */
	emails?: Array<RipplingEmail> | null;
	/** The user's phone numbers. */
	phone_numbers?: Array<RipplingUserPhoneNumber> | null;
	/** The user's addresses. */
	addresses?: Array<RipplingUserAddress> | null;
	/** The user's photos. */
	photos?: Array<RipplingUserPhoto> | null;
	/** The User's preferred written or spoken language in the same format of the HTTP Accept-Language header, pursuant to Section 5.3.5 of RFC7231. */
	preferred_language?: string | null;
	/** The User's default location for purposes of localization of currency, date time format, or numerical representations pursuant to RFC5646. */
	locale?: string | null;
	/** The User's current time zone in IANA database Olson format */
	timezone?: string | null;
	/** The permanent profile number of the user. */
	number?: string | null;
};

export type RipplingUserAddress = {
	/** The classification of the address. */
	type?: string | null;
	/** The formatted mailing address. */
	formatted?: string | null;
	/** The full street address component, which may include house number, street name, P.O. box, and multi-line extended street address information, pursuant to SCIM RFC 7643 4.1.2.. */
	street_address?: string | null;
	/** The city or locality component. */
	locality?: string | null;
	/** The state or region component, pursuant to SCIM RFC 7643 4.1.2. */
	region?: string | null;
	/** The zip code or postal code component, pursuant to SCIM RFC 7643 4.1.2. */
	postal_code?: string | null;
	/** The country component, pursuant to SCIM RFC 7643 4.1.2. */
	country?: string | null;
};

export type RipplingUserName = {
	/** The user's full name. */
	formatted?: string | null;
	/** The given legal name of the user, or first name in most Western languages. */
	given_name?: string | null;
	/** The middle name(s) of the user. */
	middle_name?: string | null;
	/** The legal family name of the user, or last name in most Western languages. */
	family_name?: string | null;
	/** The preferred given name, or first name in most Western languages, by the user. */
	preferred_given_name?: string | null;
	/** The preferred family name, or last name in most Western languages, by the user. */
	preferred_family_name?: string | null;
};

export type RipplingUserPhoneNumber = {
	/** The canonical global phone number pursuant to RFC3966. */
	value?: string | null;
	/** The classification of the phone number, pursuant to SCIM RFC 7643 4.1.2. */
	type?: string | null;
	/** The display value of the phone number. */
	display?: string | null;
};

export type RipplingUserPhoto = {
	/** The URL of the photo. */
	value?: string | null;
	/** The classification of the photo. */
	type?: string | null;
};

/** A vendor in the company's Finance directory. Stub and archived vendors are included so historical transactions can still resolve their vendor. */
export type RipplingVendorResource = {
	/** Identifier field */
	id?: string | null;
	/** Record creation date */
	created_at?: string | null;
	/** Record update date */
	updated_at?: string | null;
	/** Canonical name of the Finance vendor. Name eq, ne, and in filters also match alternate names. */
	name?: string | null;
	/** URL of the vendor's logo. Null when no logo is available. */
	logo?: string | null;
	/** Whether the vendor is archived. Archived vendors remain available for historical references. */
	is_archived?: boolean | null;
};

/** Start at a local clock time every Monday through Friday. */
export type RipplingWeekdayScheduleTrigger = {
	/** IANA timezone, such as America/Los_Angeles. Calendar dates and clock times are interpreted in this timezone. */
	timezone?: string | null;
	/** Hour of the scheduled local time, using a 24-hour clock (0 through 23). */
	hour?: number | null;
	/** Minute of the scheduled local time (0 through 59); defaults to the start of the hour. */
	minute?: number | null;
	/** Selects the weekday schedule configuration. */
	kind?: string | null;
};

/** Start on selected weekdays every week at a local clock time. */
export type RipplingWeeklyScheduleTrigger = {
	/** IANA timezone, such as America/Los_Angeles. Calendar dates and clock times are interpreted in this timezone. */
	timezone?: string | null;
	/** Hour of the scheduled local time, using a 24-hour clock (0 through 23). */
	hour?: number | null;
	/** Minute of the scheduled local time (0 through 59); defaults to the start of the hour. */
	minute?: number | null;
	/** Nonempty, unique weekdays: 0 is Monday through 6 is Sunday. */
	days_of_week?: Array<number> | null;
	/** Selects the weekly schedule configuration. */
	kind?: string | null;
};

export type RipplingWorkLocation = {
	/** Identifier field */
	id?: string | null;
	/** Record creation date */
	created_at?: string | null;
	/** Record update date */
	updated_at?: string | null;
	/** The name of the work location. */
	name?: string | null;
	/** The address for the work location. */
	address?: RipplingAddress | null;
};

/** The scheduled working hours for a day of the week. */
export type RipplingWorkScheduleDay = {
	/** The number of scheduled working hours for the day. */
	hours?: number | null;
};

export type RipplingWorker = {
	/** Identifier field */
	id?: string | null;
	/** Record creation date */
	created_at?: string | null;
	/** Record update date */
	updated_at?: string | null;
	/** The worker's associated user. */
	user_id?: string | null;
	/** The worker's associated user. Expandable field */
	user?: RipplingUser | null;
	/** Whether the worker is a manager */
	is_manager?: boolean | null;
	/** The worker's manager. */
	manager_id?: string | null;
	/** The worker's manager. Expandable field */
	manager?: RipplingJsonValue | null;
	/** The worker's associated legal entity. */
	legal_entity_id?: string | null;
	/** The worker's associated legal entity. Expandable field */
	legal_entity?: RipplingLegalEntity | null;
	/** The worker's country. */
	country?: string | null;
	/** The start date of the worker. */
	start_date?: string | null;
	/** The end date of the worker. */
	end_date?: string | null;
	/** The worker's number within the organization. */
	number?: number | null;
	/** The worker's associated work email address. */
	work_email?: string | null;
	/** The worker's associated personal email address. */
	personal_email?: string | null;
	/** The worker's status within the organization. */
	status?: string | null;
	/** The location that the worker is mapped to for tax purposes. In the case that a worker is remote, the location's type is remote. */
	location?: RipplingWorkerLocation | null;
	/** The worker's employment type. */
	employment_type_id?: string | null;
	/** The worker's employment type. Expandable field */
	employment_type?: RipplingCompanyEmploymentType | null;
	/** The gender of the worker, if specified. */
	gender?: string | null;
	/** The worker's date of birth. */
	date_of_birth?: string | null;
	/** The identified race of the worker, if specified. */
	race?: string | null;
	/** The identified ethnicity of the worker, if specified. */
	ethnicity?: string | null;
	/** The countries that the worker has citizenship in. */
	citizenship?: string | null;
	/** The compensation package for the worker. */
	compensation_id?: string | null;
	/** The compensation package for the worker. Expandable field */
	compensation?: RipplingCompensation | null;
	/** The worker's overtime exemption status. */
	overtime_exemption?: string | null;
	/** The worker's assigned department. */
	department_id?: string | null;
	/** The worker's assigned department. Expandable field */
	department?: RipplingDepartment | null;
	/** The worker's assigned teams. */
	teams_id?: Array<string> | null;
	/** The worker's assigned teams. Expandable field */
	teams?: Array<RipplingTeam> | null;
	/** The worker's title. */
	title?: string | null;
	/** Title effective date */
	title_effective_date?: string | null;
	/** The level of the worker. */
	level_id?: string | null;
	/** The level of the worker. Expandable field */
	level?: RipplingLevel | null;
	/** ID of the worker's job function. */
	job_function_id?: string | null;
	/** The worker's job function. When expanded, this field requires `job-functions.read`. Expandable field */
	job_function?: RipplingJobFunction | null;
	/** The details of the worker's termination, if applicable. */
	termination_details?: RipplingTerminationDetails | null;
	/** The ID of the pay schedule currently associated with the worker. */
	pay_schedule_id?: string | null;
	/** The worker's scheduled working hours for each day of the week. */
	work_schedule?: Record<string, RipplingWorkScheduleDay> | null;
	/** The compensation grade assigned to the worker, if any. */
	compensation_grade?: RipplingWorkerCompensationGrade | null;
	/** The worker's earliest start date across their employment history, excluding INIT roles. */
	original_start_date?: string | null;
	/** Custom field values defined on the Employee object for this worker Expandable field */
	custom_fields?: Array<Record<string, RipplingJsonValue>> | null;
	/** Country level fields for the worker. */
	country_fields?: RipplingCountryFields | null;
	/** Worker's assigned business partners unique identifiers. Returns an empty list ([]) if the worker has no business partners. */
	business_partners_id?: Array<string> | null;
	/** Worker's assigned business partners. This field is only populated when explicitly requested via the expand parameter (e.g., ?expand=business_partners). When expanded, returns an empty list ([]) if the worker has no business partners. Expandable field */
	business_partners?: Array<RipplingBusinessPartner> | null;
};

export type RipplingWorker2 = {
	/** Identifier field */
	id?: string | null;
	/** Record creation date */
	created_at?: string | null;
	/** Record update date */
	updated_at?: string | null;
	/** The worker's associated user. */
	user_id?: string | null;
	/** The worker's associated user. Expandable field */
	user?: RipplingUser | null;
	/** Whether the worker is a manager */
	is_manager?: boolean | null;
	/** The worker's manager. */
	manager_id?: string | null;
	/** The worker's manager. Expandable field */
	manager?: RipplingJsonValue | null;
	/** The worker's associated legal entity. */
	legal_entity_id?: string | null;
	/** The worker's associated legal entity. Expandable field */
	legal_entity?: RipplingLegalEntity | null;
	/** The worker's country. */
	country?: string | null;
	/** The start date of the worker. */
	start_date?: string | null;
	/** The end date of the worker. */
	end_date?: string | null;
	/** The worker's number within the organization. */
	number?: number | null;
	/** The worker's associated work email address. */
	work_email?: string | null;
	/** The worker's associated personal email address. */
	personal_email?: string | null;
	/** The worker's status within the organization. */
	status?: string | null;
	/** The location that the worker is mapped to for tax purposes. In the case that a worker is remote, the location's type is remote. */
	location?: RipplingWorkerLocation | null;
	/** The worker's employment type. */
	employment_type_id?: string | null;
	/** The worker's employment type. Expandable field */
	employment_type?: RipplingCompanyEmploymentType | null;
	/** The gender of the worker, if specified. */
	gender?: string | null;
	/** The worker's date of birth. */
	date_of_birth?: string | null;
	/** The identified race of the worker, if specified. */
	race?: string | null;
	/** The identified ethnicity of the worker, if specified. */
	ethnicity?: string | null;
	/** The countries that the worker has citizenship in. */
	citizenship?: string | null;
	/** The compensation package for the worker. */
	compensation_id?: string | null;
	/** The compensation package for the worker. Expandable field */
	compensation?: RipplingCompensation | null;
	/** The worker's overtime exemption status. */
	overtime_exemption?: string | null;
	/** The worker's assigned department. */
	department_id?: string | null;
	/** The worker's assigned department. Expandable field */
	department?: RipplingDepartment | null;
	/** The worker's assigned teams. */
	teams_id?: Array<string> | null;
	/** The worker's assigned teams. Expandable field */
	teams?: Array<RipplingTeam> | null;
	/** The worker's title. */
	title?: string | null;
	/** Title effective date */
	title_effective_date?: string | null;
	/** The level of the worker. */
	level_id?: string | null;
	/** The level of the worker. Expandable field */
	level?: RipplingLevel | null;
	/** ID of the worker's job function. */
	job_function_id?: string | null;
	/** The worker's job function. When expanded, this field requires `job-functions.read`. Expandable field */
	job_function?: RipplingJobFunction | null;
	/** The details of the worker's termination, if applicable. */
	termination_details?: RipplingTerminationDetails | null;
	/** The ID of the pay schedule currently associated with the worker. */
	pay_schedule_id?: string | null;
	/** The worker's scheduled working hours for each day of the week. */
	work_schedule?: Record<string, RipplingWorkScheduleDay> | null;
	/** The compensation grade assigned to the worker, if any. */
	compensation_grade?: RipplingWorkerCompensationGrade | null;
	/** The worker's earliest start date across their employment history, excluding INIT roles. */
	original_start_date?: string | null;
	/** Custom field values defined on the Employee object for this worker Expandable field */
	custom_fields?: Array<Record<string, RipplingJsonValue>> | null;
	/** Country level fields for the worker. */
	country_fields?: RipplingCountryFields | null;
	/** Worker's assigned business partners unique identifiers. Returns an empty list ([]) if the worker has no business partners. */
	business_partners_id?: Array<string> | null;
	/** Worker's assigned business partners. This field is only populated when explicitly requested via the expand parameter (e.g., ?expand=business_partners). When expanded, returns an empty list ([]) if the worker has no business partners. Expandable field */
	business_partners?: Array<RipplingJsonValue> | null;
};

export type RipplingWorker3 = {
	/** Identifier field */
	id?: string | null;
	/** Record creation date */
	created_at?: string | null;
	/** Record update date */
	updated_at?: string | null;
	/** The worker's associated user. */
	user_id?: string | null;
	/** The worker's associated user. Expandable field */
	user?: RipplingUser | null;
	/** Whether the worker is a manager */
	is_manager?: boolean | null;
	/** The worker's manager. */
	manager_id?: string | null;
	/** The worker's manager. Expandable field */
	manager?: RipplingJsonValue | null;
	/** The worker's associated legal entity. */
	legal_entity_id?: string | null;
	/** The worker's associated legal entity. Expandable field */
	legal_entity?: RipplingLegalEntity | null;
	/** The worker's country. */
	country?: string | null;
	/** The start date of the worker. */
	start_date?: string | null;
	/** The end date of the worker. */
	end_date?: string | null;
	/** The worker's number within the organization. */
	number?: number | null;
	/** The worker's associated work email address. */
	work_email?: string | null;
	/** The worker's associated personal email address. */
	personal_email?: string | null;
	/** The worker's status within the organization. */
	status?: string | null;
	/** The location that the worker is mapped to for tax purposes. In the case that a worker is remote, the location's type is remote. */
	location?: RipplingWorkerLocation | null;
	/** The worker's employment type. */
	employment_type_id?: string | null;
	/** The worker's employment type. Expandable field */
	employment_type?: RipplingCompanyEmploymentType | null;
	/** The gender of the worker, if specified. */
	gender?: string | null;
	/** The worker's date of birth. */
	date_of_birth?: string | null;
	/** The identified race of the worker, if specified. */
	race?: string | null;
	/** The identified ethnicity of the worker, if specified. */
	ethnicity?: string | null;
	/** The countries that the worker has citizenship in. */
	citizenship?: string | null;
	/** The compensation package for the worker. */
	compensation_id?: string | null;
	/** The compensation package for the worker. Expandable field */
	compensation?: RipplingCompensation | null;
	/** The worker's overtime exemption status. */
	overtime_exemption?: string | null;
	/** The worker's assigned department. */
	department_id?: string | null;
	/** The worker's assigned department. Expandable field */
	department?: RipplingDepartment | null;
	/** The worker's assigned teams. */
	teams_id?: Array<string> | null;
	/** The worker's assigned teams. Expandable field */
	teams?: Array<RipplingTeam> | null;
	/** The worker's title. */
	title?: string | null;
	/** Title effective date */
	title_effective_date?: string | null;
	/** The level of the worker. */
	level_id?: string | null;
	/** The level of the worker. Expandable field */
	level?: RipplingLevel | null;
	/** ID of the worker's job function. */
	job_function_id?: string | null;
	/** The worker's job function. When expanded, this field requires `job-functions.read`. Expandable field */
	job_function?: RipplingJobFunction | null;
	/** The details of the worker's termination, if applicable. */
	termination_details?: RipplingTerminationDetails | null;
	/** The ID of the pay schedule currently associated with the worker. */
	pay_schedule_id?: string | null;
	/** The worker's scheduled working hours for each day of the week. */
	work_schedule?: Record<string, RipplingWorkScheduleDay> | null;
	/** The compensation grade assigned to the worker, if any. */
	compensation_grade?: RipplingWorkerCompensationGrade | null;
	/** The worker's earliest start date across their employment history, excluding INIT roles. */
	original_start_date?: string | null;
	/** Custom field values defined on the Employee object for this worker Expandable field */
	custom_fields?: Array<Record<string, RipplingJsonValue>> | null;
	/** Country level fields for the worker. */
	country_fields?: RipplingCountryFields | null;
	/** Worker's assigned business partners unique identifiers. Returns an empty list ([]) if the worker has no business partners. */
	business_partners_id?: Array<string> | null;
	/** Worker's assigned business partners. This field is only populated when explicitly requested via the expand parameter (e.g., ?expand=business_partners). When expanded, returns an empty list ([]) if the worker has no business partners. Expandable field */
	business_partners?: Array<RipplingBusinessPartner3> | null;
};

export type RipplingWorker4 = {
	/** Identifier field */
	id?: string | null;
	/** Record creation date */
	created_at?: string | null;
	/** Record update date */
	updated_at?: string | null;
	/** The worker's associated user. */
	user_id?: string | null;
	/** The worker's associated user. Expandable field */
	user?: RipplingUser | null;
	/** Whether the worker is a manager */
	is_manager?: boolean | null;
	/** The worker's manager. */
	manager_id?: string | null;
	/** The worker's manager. Expandable field */
	manager?: RipplingJsonValue | null;
	/** The worker's associated legal entity. */
	legal_entity_id?: string | null;
	/** The worker's associated legal entity. Expandable field */
	legal_entity?: RipplingLegalEntity | null;
	/** The worker's country. */
	country?: string | null;
	/** The start date of the worker. */
	start_date?: string | null;
	/** The end date of the worker. */
	end_date?: string | null;
	/** The worker's number within the organization. */
	number?: number | null;
	/** The worker's associated work email address. */
	work_email?: string | null;
	/** The worker's associated personal email address. */
	personal_email?: string | null;
	/** The worker's status within the organization. */
	status?: string | null;
	/** The location that the worker is mapped to for tax purposes. In the case that a worker is remote, the location's type is remote. */
	location?: RipplingWorkerLocation | null;
	/** The worker's employment type. */
	employment_type_id?: string | null;
	/** The worker's employment type. Expandable field */
	employment_type?: RipplingCompanyEmploymentType | null;
	/** The gender of the worker, if specified. */
	gender?: string | null;
	/** The worker's date of birth. */
	date_of_birth?: string | null;
	/** The identified race of the worker, if specified. */
	race?: string | null;
	/** The identified ethnicity of the worker, if specified. */
	ethnicity?: string | null;
	/** The countries that the worker has citizenship in. */
	citizenship?: string | null;
	/** The compensation package for the worker. */
	compensation_id?: string | null;
	/** The compensation package for the worker. Expandable field */
	compensation?: RipplingJsonValue | null;
	/** The worker's overtime exemption status. */
	overtime_exemption?: string | null;
	/** The worker's assigned department. */
	department_id?: string | null;
	/** The worker's assigned department. Expandable field */
	department?: RipplingDepartment | null;
	/** The worker's assigned teams. */
	teams_id?: Array<string> | null;
	/** The worker's assigned teams. Expandable field */
	teams?: Array<RipplingTeam> | null;
	/** The worker's title. */
	title?: string | null;
	/** Title effective date */
	title_effective_date?: string | null;
	/** The level of the worker. */
	level_id?: string | null;
	/** The level of the worker. Expandable field */
	level?: RipplingLevel | null;
	/** ID of the worker's job function. */
	job_function_id?: string | null;
	/** The worker's job function. When expanded, this field requires `job-functions.read`. Expandable field */
	job_function?: RipplingJobFunction | null;
	/** The details of the worker's termination, if applicable. */
	termination_details?: RipplingTerminationDetails | null;
	/** The ID of the pay schedule currently associated with the worker. */
	pay_schedule_id?: string | null;
	/** The worker's scheduled working hours for each day of the week. */
	work_schedule?: Record<string, RipplingWorkScheduleDay> | null;
	/** The compensation grade assigned to the worker, if any. */
	compensation_grade?: RipplingWorkerCompensationGrade | null;
	/** The worker's earliest start date across their employment history, excluding INIT roles. */
	original_start_date?: string | null;
	/** Custom field values defined on the Employee object for this worker Expandable field */
	custom_fields?: Array<Record<string, RipplingJsonValue>> | null;
	/** Country level fields for the worker. */
	country_fields?: RipplingCountryFields | null;
	/** Worker's assigned business partners unique identifiers. Returns an empty list ([]) if the worker has no business partners. */
	business_partners_id?: Array<string> | null;
	/** Worker's assigned business partners. This field is only populated when explicitly requested via the expand parameter (e.g., ?expand=business_partners). When expanded, returns an empty list ([]) if the worker has no business partners. Expandable field */
	business_partners?: Array<RipplingBusinessPartner3> | null;
};

/** The compensation grade assigned to a worker. */
export type RipplingWorkerCompensationGrade = {
	/** The compensation grade's unique identifier. */
	id?: string | null;
	/** The compensation grade's label. */
	label?: string | null;
};

export type RipplingWorkerLocation = {
	/** The type of location. */
	type?: string | null;
	/** The work location, if the worker isn't remote. */
	work_location_id?: string | null;
};

/** Worker time split configuration resource. */
export type RipplingWorkerTimeSplit = {
	/** Identifier field */
	id?: string | null;
	/** Record creation date */
	created_at?: string | null;
	/** Record update date */
	updated_at?: string | null;
	/** Identifier of the worker whose time split configuration this represents. */
	worker_id?: string | null;
	/** The worker associated with this time split configuration. Expandable field */
	worker?: RipplingWorker3 | null;
	/** Whether hard-coded time splits are active for this worker. */
	is_enabled?: boolean | null;
	/** The split rows defining time allocation percentages across job codes. Empty when is_enabled is false. */
	splits?: Array<RipplingSplit> | null;
	/** IDs of all unique job codes referenced across all split rows. */
	job_codes_id?: Array<string> | null;
	/** The job codes referenced in this time split configuration. Use ?expand=job_codes to populate. Expandable field */
	job_codes?: Array<RipplingJobCode> | null;
};

/** The fields this caller can update on the represented workflow version. */
export type RipplingWorkflowAuthoringCapabilities = {
	/** Authoring support: full allows supported definition changes, metadata_only allows name and description changes, and read_only allows no updates. */
	mode?: string | null;
	/** Fields the caller may change with PATCH /workflows/{id}/. Other fields must be omitted. */
	patchable_fields?: Array<string> | null;
	/** Restrictions: unsupported_trigger means the trigger cannot be authored here; unsupported_graph means the graph contains unsupported actions or structure. Use the workflow builder for those definitions. insufficient_permission means this role lacks permission to edit the definition; use only… */
	reason_codes?: Array<string> | null;
};

/** A single execution of a workflow: one launch of the workflow's current published version, with a status to poll until it reaches a terminal value. */
export type RipplingWorkflowExecutionResource = {
	/** Unique identifier for this workflow execution. Poll it with GET /workflows/{id}/executions/{execution_id}. */
	id?: string | null;
	/** The ID of the workflow this execution belongs to. Matches the {id} path parameter. */
	workflow_id?: string | null;
	/** ID of the workflow version that actually ran. Later updates to the workflow do not change this value; its current version may differ. */
	version_id?: string | null;
	/** The execution status. Transitional values are `pending`, `in_progress`, `waiting_for_response`, and `cancellation_pending`; terminal values are `completed`, `failed`, and `cancelled`. Poll until the status reaches a terminal value. * `pending`: The execution is queued and has not started. *… */
	status?: string | null;
	/** When the workflow was launched, in UTC (ISO 8601). */
	created_at?: string | null;
};

/** A workflow version, its definition, and the calling role's update and deletion capabilities. */
export type RipplingWorkflowResource = {
	/** Stable workflow definition ID. Use this ID in /workflows/{id}/ and its nested execution routes. */
	id?: string | null;
	/** ID of the represented version. Pass the current version ID when updating this workflow. */
	version_id?: string | null;
	/** Name used to identify the workflow in the builder and API results. API-authored names contain 1 to 150 characters. */
	name?: string | null;
	/** Human-readable description of the workflow, or null when none is set. */
	description?: string | null;
	/** Publication state of this version: draft is an unpublished configuration; published is available for execution when its trigger is enabled. unknown means the state could not be mapped; retrieve again and contact support if it persists. */
	status?: string | null;
	/** Whether the workflow's trigger is active. A published workflow may still be disabled. */
	enabled?: boolean | null;
	/** Rippling role ID of the workflow's owner, set to the calling role on creation. Ownership cannot be changed through this API. */
	owner_id?: string | null;
	/** Whether a draft version of this workflow exists. */
	has_draft?: boolean | null;
	/** When the workflow was created, in UTC (ISO 8601). */
	created_at?: string | null;
	/** When the workflow was last updated, in UTC (ISO 8601). List results are ordered newest first. */
	updated_at?: string | null;
	/** Editable trigger/actions or a read-only graph summary, selected by kind. */
	definition?:
		| (RipplingEditableWorkflowDefinition | RipplingReadOnlyWorkflowDefinition)
		| null;
	/** Allowed updates for this caller and version. Consult patchable_fields before updating. */
	authoring?: RipplingWorkflowAuthoringCapabilities | null;
	/** Whether this caller may delete the workflow in its current state. */
	deletable?: boolean | null;
};

export type RipplingOperationInputs = {
	'activityLog.get': {
		/** ID of the resource to return */
		id: string;
		/** Related records to include in the answer (two levels at most, ten fields at most). */
		expand?: Array<
			| 'worker'
			| 'worker.user'
			| 'worker.manager'
			| 'worker.legal_entity'
			| 'worker.employment_type'
			| 'worker.compensation'
			| 'worker.department'
			| 'worker.teams'
			| 'worker.level'
			| 'worker.job_function'
			| 'worker.custom_fields'
			| 'worker.business_partners'
		>;
	};
	'activityLog.list': {
		/** A filter expression in Rippling's syntax: `field eq 'value'`, with `ne`, `gt`, `ge`, `lt`, `le`, `in ('a','b')` and `and`/`or` (dates as `YYYY-MM-DDTHH:MM:SS`, at most 64 nodes). Fields: occurred_at, event_type, worker_id, targets.id, source_app_handle. */
		filter?: string;
		/** Related records to include in the answer (two levels at most, ten fields at most). */
		expand?: Array<
			| 'worker'
			| 'worker.user'
			| 'worker.manager'
			| 'worker.legal_entity'
			| 'worker.employment_type'
			| 'worker.compensation'
			| 'worker.department'
			| 'worker.teams'
			| 'worker.level'
			| 'worker.job_function'
			| 'worker.custom_fields'
			| 'worker.business_partners'
		>;
		/** Sorts results by the listed fields. Append `asc` or `desc` to set the direction. When omitted, the endpoint's default ordering applies. */
		order_by?: Array<
			| 'id'
			| 'id asc'
			| 'id desc'
			| 'created_at'
			| 'created_at asc'
			| 'created_at desc'
			| 'updated_at'
			| 'updated_at asc'
			| 'updated_at desc'
			| 'occurred_at'
			| 'occurred_at asc'
			| 'occurred_at desc'
		>;
		/** The maximum number of results to return. Defaults to 50. Maximum is 100. */
		limit?: number;
		/** The `next_cursor` of the previous page; send the same `filter` and `order_by`. */
		cursor?: string;
	};
	'appUsers.get': {
		/** ID of the resource to return */
		id: string;
		/** Related records to include in the answer (two levels at most, ten fields at most). */
		expand?: Array<
			| 'worker'
			| 'worker.user'
			| 'worker.manager'
			| 'worker.legal_entity'
			| 'worker.employment_type'
			| 'worker.compensation'
			| 'worker.department'
			| 'worker.teams'
			| 'worker.level'
			| 'worker.job_function'
			| 'worker.custom_fields'
			| 'worker.business_partners'
		>;
	};
	'appUsers.list': {
		/** A filter expression in Rippling's syntax: `field eq 'value'`, with `ne`, `gt`, `ge`, `lt`, `le`, `in ('a','b')` and `and`/`or` (dates as `YYYY-MM-DDTHH:MM:SS`, at most 64 nodes). Fields: worker_id, spoke_user_identifier, app_handle, created_at, updated_at. */
		filter?: string;
		/** Related records to include in the answer (two levels at most, ten fields at most). */
		expand?: Array<
			| 'worker'
			| 'worker.user'
			| 'worker.manager'
			| 'worker.legal_entity'
			| 'worker.employment_type'
			| 'worker.compensation'
			| 'worker.department'
			| 'worker.teams'
			| 'worker.level'
			| 'worker.job_function'
			| 'worker.custom_fields'
			| 'worker.business_partners'
		>;
		/** Sorts results by the listed fields. Append `asc` or `desc` to set the direction. When omitted, the endpoint's default ordering applies. */
		order_by?: Array<
			| 'id'
			| 'id asc'
			| 'id desc'
			| 'created_at'
			| 'created_at asc'
			| 'created_at desc'
			| 'updated_at'
			| 'updated_at asc'
			| 'updated_at desc'
		>;
		/** The maximum number of results to return. Defaults to 50. Maximum is 100. */
		limit?: number;
		/** The `next_cursor` of the previous page; send the same `filter` and `order_by`. */
		cursor?: string;
	};
	'bills.downloadFile': {
		/** ID of the resource to return */
		id: string;
		/** Which file of `attachments`, from 0 (the first). Omit it for the invoice file. */
		attachment_index?: number;
	};
	'bills.get': {
		/** ID of the resource to return */
		id: string;
		/** Related records to include in the answer (two levels at most, ten fields at most). */
		expand?: Array<
			| 'worker'
			| 'worker.user'
			| 'worker.manager'
			| 'worker.legal_entity'
			| 'worker.employment_type'
			| 'worker.compensation'
			| 'worker.department'
			| 'worker.teams'
			| 'worker.level'
			| 'worker.job_function'
			| 'worker.custom_fields'
			| 'worker.business_partners'
			| 'vendor'
			| 'submitter'
			| 'submitter.user'
			| 'submitter.manager'
			| 'submitter.legal_entity'
			| 'submitter.employment_type'
			| 'submitter.compensation'
			| 'submitter.department'
			| 'submitter.teams'
			| 'submitter.level'
			| 'submitter.job_function'
			| 'submitter.custom_fields'
			| 'submitter.business_partners'
		>;
	};
	'bills.list': {
		/** A filter expression in Rippling's syntax: `field eq 'value'`, with `ne`, `gt`, `ge`, `lt`, `le`, `in ('a','b')` and `and`/`or` (dates as `YYYY-MM-DDTHH:MM:SS`, at most 64 nodes). Fields: worker_id, entity_id, vendor_id, submitter_id, invoice_date. */
		filter?: string;
		/** Related records to include in the answer (two levels at most, ten fields at most). */
		expand?: Array<
			| 'worker'
			| 'worker.user'
			| 'worker.manager'
			| 'worker.legal_entity'
			| 'worker.employment_type'
			| 'worker.compensation'
			| 'worker.department'
			| 'worker.teams'
			| 'worker.level'
			| 'worker.job_function'
			| 'worker.custom_fields'
			| 'worker.business_partners'
			| 'vendor'
			| 'submitter'
			| 'submitter.user'
			| 'submitter.manager'
			| 'submitter.legal_entity'
			| 'submitter.employment_type'
			| 'submitter.compensation'
			| 'submitter.department'
			| 'submitter.teams'
			| 'submitter.level'
			| 'submitter.job_function'
			| 'submitter.custom_fields'
			| 'submitter.business_partners'
		>;
		/** Sorts results by the listed fields. Append `asc` or `desc` to set the direction. When omitted, the endpoint's default ordering applies. */
		order_by?: Array<
			| 'id'
			| 'id asc'
			| 'id desc'
			| 'created_at'
			| 'created_at asc'
			| 'created_at desc'
			| 'updated_at'
			| 'updated_at asc'
			| 'updated_at desc'
			| 'invoice_date'
			| 'invoice_date asc'
			| 'invoice_date desc'
		>;
		/** The maximum number of results to return. Defaults to 50. Maximum is 100. */
		limit?: number;
		/** The `next_cursor` of the previous page; send the same `filter` and `order_by`. */
		cursor?: string;
	};
	'bills.update': {
		/** ID of the resource to patch */
		id: string;
		/** Full list of lines the bill should have. Lines with an `id` are updated, lines without one are added, and lines left out are deleted. Line amounts must add up to the bill's merchant amount. */
		line_items?: Array<{
			/** ID of the customer record in the connected accounting integration. No public Rippling API is currently available to retrieve this accounting customer. */
			gl_customer?: string | null;
			/** Whether this split is billed to `gl_customer` in the accounting system. `BILLABLE` means it is billed, `NOT_BILLABLE` means it is not. Null when not set. */
			gl_billable?: 'BILLABLE' | 'NOT_BILLABLE' | null;
			/** Selected dimension values, keyed by dimension ID. `DEPARTMENT` and `WORK_LOCATION` are the built-in keys. Get custom dimension IDs from `/job-dimensions/` and `/job-dimensions/{id}/`. Each value is an ID: `/departments/{id}/` for `DEPARTMENT`, `/work-locations/{id}/` for `WORK_LOCATION`, and… */
			dimension_choices?: Record<string, string>;
			/** Memo entered on this split. */
			memo?: string | null;
			/** ERP amortization template for this line. */
			gl_amortization_template?: RipplingGLAmortizationTemplateUpdateInput | null;
			/** Whether this line is amortized. */
			amortized?: boolean | null;
			/** Start of the amortization period (YYYY-MM-DD). */
			start_date?: string | null;
			/** End of the amortization period (YYYY-MM-DD). */
			end_date?: string | null;
			/** Prepaid asset account for Rippling-managed amortization. */
			prepaid_account?: RipplingSpendAccountUpdateInput | null;
			/** Rippling ID of the accounting tax code. No public Rippling API is currently available to retrieve this accounting tax code. */
			gl_tax_code?: string | null;
			/** ID of a line already on the bill. Send it to update that line and keep its ID. Omit it to create a new line; the response includes the new line's ID. */
			id?: string | null;
			/** ID of the Finance category assigned to this split. Use it with `/finance-categories/{id}/`. */
			category_id: string | null;
			/** Amount of this split, in the merchant currency, as a decimal string. */
			amount: string | null;
			/** Total tax amount for this line in the merchant currency, as a decimal string. */
			tax_amount?: string | null;
		}>;
	};
	'breakPolicies.get': {
		/** ID of the resource to return */
		id: string;
	};
	'breakPolicies.list': {
		/** Sorts results by the listed fields. Append `asc` or `desc` to set the direction. When omitted, the endpoint's default ordering applies. */
		order_by?: Array<
			| 'id'
			| 'id asc'
			| 'id desc'
			| 'created_at'
			| 'created_at asc'
			| 'created_at desc'
			| 'updated_at'
			| 'updated_at asc'
			| 'updated_at desc'
		>;
		/** The maximum number of results to return. Defaults to 50. Maximum is 100. */
		limit?: number;
		/** The `next_cursor` of the previous page; send the same `filter` and `order_by`. */
		cursor?: string;
	};
	'breakTypes.get': {
		/** ID of the resource to return */
		id: string;
		/** Related records to include in the answer (two levels at most, ten fields at most). */
		expand?: Array<'policy'>;
	};
	'breakTypes.list': {
		/** A filter expression in Rippling's syntax: `field eq 'value'`, with `ne`, `gt`, `ge`, `lt`, `le`, `in ('a','b')` and `and`/`or` (dates as `YYYY-MM-DDTHH:MM:SS`, at most 64 nodes). Fields: policy_id. */
		filter?: string;
		/** Related records to include in the answer (two levels at most, ten fields at most). */
		expand?: Array<'policy'>;
		/** Sorts results by the listed fields. Append `asc` or `desc` to set the direction. When omitted, the endpoint's default ordering applies. */
		order_by?: Array<
			| 'id'
			| 'id asc'
			| 'id desc'
			| 'created_at'
			| 'created_at asc'
			| 'created_at desc'
			| 'updated_at'
			| 'updated_at asc'
			| 'updated_at desc'
		>;
		/** The maximum number of results to return. Defaults to 50. Maximum is 100. */
		limit?: number;
		/** The `next_cursor` of the previous page; send the same `filter` and `order_by`. */
		cursor?: string;
	};
	'businessPartnerGroups.create': {
		/** Name used to identify business partner group */
		name: string;
		/** Type of business partner group */
		domain?: 'HR' | 'IT' | 'FINANCE' | 'RECRUITING' | 'OTHER';
		/** Id of Optional default business partner worker to whom all employees will be mapped if not explicitly mapped to a business partner in the group. */
		default_business_partner_id?: string;
	};
	'businessPartnerGroups.delete': {
		/** ID of the resource to delete */
		id: string;
	};
	'businessPartnerGroups.get': {
		/** ID of the resource to return */
		id: string;
		/** Related records to include in the answer (two levels at most, ten fields at most). */
		expand?: Array<
			| 'default_business_partner'
			| 'default_business_partner.user'
			| 'default_business_partner.manager'
			| 'default_business_partner.legal_entity'
			| 'default_business_partner.employment_type'
			| 'default_business_partner.compensation'
			| 'default_business_partner.department'
			| 'default_business_partner.teams'
			| 'default_business_partner.level'
			| 'default_business_partner.job_function'
			| 'default_business_partner.custom_fields'
			| 'default_business_partner.business_partners'
		>;
	};
	'businessPartnerGroups.list': {
		/** Related records to include in the answer (two levels at most, ten fields at most). */
		expand?: Array<
			| 'default_business_partner'
			| 'default_business_partner.user'
			| 'default_business_partner.manager'
			| 'default_business_partner.legal_entity'
			| 'default_business_partner.employment_type'
			| 'default_business_partner.compensation'
			| 'default_business_partner.department'
			| 'default_business_partner.teams'
			| 'default_business_partner.level'
			| 'default_business_partner.job_function'
			| 'default_business_partner.custom_fields'
			| 'default_business_partner.business_partners'
		>;
		/** Sorts results by the listed fields. Append `asc` or `desc` to set the direction. When omitted, the endpoint's default ordering applies. */
		order_by?: Array<
			| 'id'
			| 'id asc'
			| 'id desc'
			| 'created_at'
			| 'created_at asc'
			| 'created_at desc'
			| 'updated_at'
			| 'updated_at asc'
			| 'updated_at desc'
		>;
		/** The maximum number of results to return. Defaults to 50. Maximum is 100. */
		limit?: number;
		/** The `next_cursor` of the previous page; send the same `filter` and `order_by`. */
		cursor?: string;
	};
	'businessPartners.create': {
		/** Identifier of business partner group the business parter is a part of */
		business_partner_group_id: string;
		/** Identifier of worker who is the business partner */
		worker_id: string;
	};
	'businessPartners.delete': {
		/** ID of the resource to delete */
		id: string;
	};
	'businessPartners.get': {
		/** ID of the resource to return */
		id: string;
		/** Related records to include in the answer (two levels at most, ten fields at most). */
		expand?: Array<
			| 'business_partner_group'
			| 'business_partner_group.default_business_partner'
			| 'worker'
			| 'worker.user'
			| 'worker.manager'
			| 'worker.legal_entity'
			| 'worker.employment_type'
			| 'worker.compensation'
			| 'worker.department'
			| 'worker.teams'
			| 'worker.level'
			| 'worker.job_function'
			| 'worker.custom_fields'
			| 'worker.business_partners'
			| 'client_group'
		>;
	};
	'businessPartners.list': {
		/** A filter expression in Rippling's syntax: `field eq 'value'`, with `ne`, `gt`, `ge`, `lt`, `le`, `in ('a','b')` and `and`/`or` (dates as `YYYY-MM-DDTHH:MM:SS`, at most 64 nodes). Fields: worker_id, business_partner_group_id. */
		filter?: string;
		/** Related records to include in the answer (two levels at most, ten fields at most). */
		expand?: Array<
			| 'business_partner_group'
			| 'business_partner_group.default_business_partner'
			| 'worker'
			| 'worker.user'
			| 'worker.manager'
			| 'worker.legal_entity'
			| 'worker.employment_type'
			| 'worker.compensation'
			| 'worker.department'
			| 'worker.teams'
			| 'worker.level'
			| 'worker.job_function'
			| 'worker.custom_fields'
			| 'worker.business_partners'
			| 'client_group'
		>;
		/** Sorts results by the listed fields. Append `asc` or `desc` to set the direction. When omitted, the endpoint's default ordering applies. */
		order_by?: Array<
			| 'id'
			| 'id asc'
			| 'id desc'
			| 'created_at'
			| 'created_at asc'
			| 'created_at desc'
			| 'updated_at'
			| 'updated_at asc'
			| 'updated_at desc'
		>;
		/** The maximum number of results to return. Defaults to 50. Maximum is 100. */
		limit?: number;
		/** The `next_cursor` of the previous page; send the same `filter` and `order_by`. */
		cursor?: string;
	};
	'businessStructurePaths.create': {
		/** The Job Code to place at this Business Structure path. */
		job_code_id: string;
		/** Id of the parent BusinessStructurePath. None for root path. */
		parent_id?: string | null;
	};
	'businessStructurePaths.delete': {
		/** ID of the resource to delete */
		id: string;
	};
	'businessStructurePaths.get': {
		/** ID of the resource to return */
		id: string;
		/** Related records to include in the answer (two levels at most, ten fields at most). */
		expand?: Array<
			| 'parent'
			| 'parent.parent'
			| 'parent.job_codes'
			| 'job_codes'
			| 'job_codes.job_dimension'
			| 'job_codes.work_location'
			| 'job_codes.department'
			| 'job_codes.pay_rate_exceptions'
		>;
	};
	'businessStructurePaths.list': {
		/** Related records to include in the answer (two levels at most, ten fields at most). */
		expand?: Array<
			| 'parent'
			| 'parent.parent'
			| 'parent.job_codes'
			| 'job_codes'
			| 'job_codes.job_dimension'
			| 'job_codes.work_location'
			| 'job_codes.department'
			| 'job_codes.pay_rate_exceptions'
		>;
		/** Sorts results by the listed fields. Append `asc` or `desc` to set the direction. When omitted, the endpoint's default ordering applies. */
		order_by?: Array<
			| 'id'
			| 'id asc'
			| 'id desc'
			| 'created_at'
			| 'created_at asc'
			| 'created_at desc'
			| 'updated_at'
			| 'updated_at asc'
			| 'updated_at desc'
		>;
		/** The maximum number of results to return. Defaults to 50. Maximum is 100. */
		limit?: number;
		/** The `next_cursor` of the previous page; send the same `filter` and `order_by`. */
		cursor?: string;
	};
	'candidateApplications.list': {
		/** A filter expression in Rippling's syntax: `field eq 'value'`, with `ne`, `gt`, `ge`, `lt`, `le`, `in ('a','b')` and `and`/`or` (dates as `YYYY-MM-DDTHH:MM:SS`, at most 64 nodes). Fields: candidate_id, job_id, job_post_id. */
		filter?: string;
		/** Related records to include in the answer (two levels at most, ten fields at most). */
		expand?: Array<
			| 'candidate'
			| 'job_post'
			| 'job_post.job_requisition'
			| 'job_post.work_locations'
			| 'job'
		>;
		/** Sorts results by the listed fields. Append `asc` or `desc` to set the direction. When omitted, the endpoint's default ordering applies. */
		order_by?: Array<
			| 'id'
			| 'id asc'
			| 'id desc'
			| 'created_at'
			| 'created_at asc'
			| 'created_at desc'
			| 'updated_at'
			| 'updated_at asc'
			| 'updated_at desc'
		>;
		/** The candidate whose applications to list. May be combined with another resource filter. */
		candidate_id?: string;
		/** The job requisition whose applications to list. May be combined with another resource filter. */
		job_id?: string;
		/** The job post whose applications to list. May be combined with another resource filter. */
		job_post_id?: string;
		/** The maximum number of results to return. Defaults to 50. Maximum is 100. */
		limit?: number;
		/** The `next_cursor` of the previous page; send the same `filter` and `order_by`. */
		cursor?: string;
	};
	'candidates.list': {
		/** Sorts results by the listed fields. Append `asc` or `desc` to set the direction. When omitted, the endpoint's default ordering applies. */
		order_by?: Array<
			| 'id'
			| 'id asc'
			| 'id desc'
			| 'created_at'
			| 'created_at asc'
			| 'created_at desc'
			| 'updated_at'
			| 'updated_at asc'
			| 'updated_at desc'
		>;
		/** The maximum number of results to return. Defaults to 50. Maximum is 100. */
		limit?: number;
		/** The `next_cursor` of the previous page; send the same `filter` and `order_by`. */
		cursor?: string;
	};
	'cardTransactions.downloadFile': {
		/** ID of the resource to return */
		id: string;
		/** Which receipt of `receipts`, from 0 (the first, the default); up to 5 per transaction. */
		receipt_index?: number;
		/** True for Rippling's image preview of the receipt instead of the original file; a receipt that is itself an image has no preview. */
		preview?: boolean;
		/** Which file of `attachments` (supporting documents, separate from the receipts), from 0 (the first). Omit it for a receipt. */
		attachment_index?: number;
	};
	'cardTransactions.get': {
		/** ID of the resource to return */
		id: string;
		/** Related records to include in the answer (two levels at most, ten fields at most). */
		expand?: Array<
			| 'worker'
			| 'worker.user'
			| 'worker.manager'
			| 'worker.legal_entity'
			| 'worker.employment_type'
			| 'worker.compensation'
			| 'worker.department'
			| 'worker.teams'
			| 'worker.level'
			| 'worker.job_function'
			| 'worker.custom_fields'
			| 'worker.business_partners'
			| 'vendor'
		>;
	};
	'cardTransactions.list': {
		/** A filter expression in Rippling's syntax: `field eq 'value'`, with `ne`, `gt`, `ge`, `lt`, `le`, `in ('a','b')` and `and`/`or` (dates as `YYYY-MM-DDTHH:MM:SS`, at most 64 nodes). Fields: worker_id, entity_id, vendor_id, transaction_date, transaction_type, card_id. */
		filter?: string;
		/** Related records to include in the answer (two levels at most, ten fields at most). */
		expand?: Array<
			| 'worker'
			| 'worker.user'
			| 'worker.manager'
			| 'worker.legal_entity'
			| 'worker.employment_type'
			| 'worker.compensation'
			| 'worker.department'
			| 'worker.teams'
			| 'worker.level'
			| 'worker.job_function'
			| 'worker.custom_fields'
			| 'worker.business_partners'
			| 'vendor'
		>;
		/** Sorts results by the listed fields. Append `asc` or `desc` to set the direction. When omitted, the endpoint's default ordering applies. */
		order_by?: Array<
			| 'id'
			| 'id asc'
			| 'id desc'
			| 'created_at'
			| 'created_at asc'
			| 'created_at desc'
			| 'updated_at'
			| 'updated_at asc'
			| 'updated_at desc'
			| 'transaction_date'
			| 'transaction_date asc'
			| 'transaction_date desc'
		>;
		/** The maximum number of results to return. Defaults to 50. Maximum is 100. */
		limit?: number;
		/** The `next_cursor` of the previous page; send the same `filter` and `order_by`. */
		cursor?: string;
	};
	'cardTransactions.update': {
		/** ID of the resource to patch */
		id: string;
		/** Category splits of the transaction amount. Updates replace the entire list. `amount` and `tax_amount` are decimal strings in the merchant currency. The sum of `amount` values must match the transaction's merchant amount. */
		line_items?: Array<RipplingLineItemUpdateInput>;
	};
	'cardTransactions.uploadAttachment': {
		/** The unique identifier of the resource. */
		id: string;
		/** The file to attach, up to 10 MB. Any type except executables and scripts. The type is detected from the file's contents. */
		file: FileInput;
	};
	'cardTransactions.uploadReceipt': {
		/** The unique identifier of the resource. */
		id: string;
		/** The receipt file: PDF, JPEG, PNG, or BMP, up to 10 MB. The type is detected from the file's contents. */
		file: FileInput;
	};
	'companies.list': {
		/** Related records to include in the answer (two levels at most, ten fields at most). */
		expand?: Array<
			| 'parent_legal_entity'
			| 'parent_legal_entity.parent'
			| 'parent_legal_entity.company'
			| 'legal_entities'
			| 'legal_entities.parent'
			| 'legal_entities.company'
		>;
		/** Sorts results by the listed fields. Append `asc` or `desc` to set the direction. When omitted, the endpoint's default ordering applies. */
		order_by?: Array<
			| 'id'
			| 'id asc'
			| 'id desc'
			| 'created_at'
			| 'created_at asc'
			| 'created_at desc'
			| 'updated_at'
			| 'updated_at asc'
			| 'updated_at desc'
		>;
		/** The maximum number of results to return. Defaults to 50. Maximum is 100. */
		limit?: number;
		/** The `next_cursor` of the previous page; send the same `filter` and `order_by`. */
		cursor?: string;
	};
	'companyLegalEntities.get': {
		/** ID of the resource to return */
		id: string;
	};
	'companyLegalEntities.list': {
		/** A filter expression in Rippling's syntax: `field eq 'value'`, with `ne`, `gt`, `ge`, `lt`, `le`, `in ('a','b')` and `and`/`or` (dates as `YYYY-MM-DDTHH:MM:SS`, at most 64 nodes). Fields: country_code. */
		filter?: string;
		/** Sorts results by the listed fields. Append `asc` or `desc` to set the direction. When omitted, the endpoint's default ordering applies. */
		order_by?: Array<
			| 'id'
			| 'id asc'
			| 'id desc'
			| 'created_at'
			| 'created_at asc'
			| 'created_at desc'
			| 'updated_at'
			| 'updated_at asc'
			| 'updated_at desc'
		>;
		/** The maximum number of results to return. Defaults to 50. Maximum is 100. */
		limit?: number;
		/** The `next_cursor` of the previous page; send the same `filter` and `order_by`. */
		cursor?: string;
	};
	'companyLegalEntityWorkers.get': {
		/** ID of the resource to return */
		id: string;
	};
	'companyLegalEntityWorkers.list': {
		/** A filter expression in Rippling's syntax: `field eq 'value'`, with `ne`, `gt`, `ge`, `lt`, `le`, `in ('a','b')` and `and`/`or` (dates as `YYYY-MM-DDTHH:MM:SS`, at most 64 nodes). Fields: status, company_entity_id. */
		filter?: string;
		/** Sorts results by the listed fields. Append `asc` or `desc` to set the direction. When omitted, the endpoint's default ordering applies. */
		order_by?: Array<
			| 'id'
			| 'id asc'
			| 'id desc'
			| 'created_at'
			| 'created_at asc'
			| 'created_at desc'
			| 'updated_at'
			| 'updated_at asc'
			| 'updated_at desc'
		>;
		/** The maximum number of results to return. Defaults to 50. Maximum is 100. */
		limit?: number;
		/** The `next_cursor` of the previous page; send the same `filter` and `order_by`. */
		cursor?: string;
	};
	'compensationBandsDetails.get': {
		/** ID of the resource to return */
		id: string;
		/** Related records to include in the answer (two levels at most, ten fields at most). */
		expand?: Array<
			| 'worker'
			| 'worker.user'
			| 'worker.manager'
			| 'worker.legal_entity'
			| 'worker.employment_type'
			| 'worker.compensation'
			| 'worker.department'
			| 'worker.teams'
			| 'worker.level'
			| 'worker.job_function'
			| 'worker.custom_fields'
			| 'worker.business_partners'
		>;
	};
	'compensationBandsDetails.list': {
		/** A filter expression in Rippling's syntax: `field eq 'value'`, with `ne`, `gt`, `ge`, `lt`, `le`, `in ('a','b')` and `and`/`or` (dates as `YYYY-MM-DDTHH:MM:SS`, at most 64 nodes). Fields: created_at, updated_at, internal_job_code, worker_id. */
		filter?: string;
		/** Related records to include in the answer (two levels at most, ten fields at most). */
		expand?: Array<
			| 'worker'
			| 'worker.user'
			| 'worker.manager'
			| 'worker.legal_entity'
			| 'worker.employment_type'
			| 'worker.compensation'
			| 'worker.department'
			| 'worker.teams'
			| 'worker.level'
			| 'worker.job_function'
			| 'worker.custom_fields'
			| 'worker.business_partners'
		>;
		/** Sorts results by the listed fields. Append `asc` or `desc` to set the direction. When omitted, the endpoint's default ordering applies. */
		order_by?: Array<
			| 'id'
			| 'id asc'
			| 'id desc'
			| 'created_at'
			| 'created_at asc'
			| 'created_at desc'
			| 'updated_at'
			| 'updated_at asc'
			| 'updated_at desc'
		>;
		/** The maximum number of results to return. Defaults to 50. Maximum is 100. */
		limit?: number;
		/** The `next_cursor` of the previous page; send the same `filter` and `order_by`. */
		cursor?: string;
	};
	'compensations.get': {
		/** ID of the resource to return */
		id: string;
		/** Related records to include in the answer (two levels at most, ten fields at most). */
		expand?: Array<
			| 'worker'
			| 'worker.user'
			| 'worker.manager'
			| 'worker.legal_entity'
			| 'worker.employment_type'
			| 'worker.compensation'
			| 'worker.department'
			| 'worker.teams'
			| 'worker.level'
			| 'worker.job_function'
			| 'worker.custom_fields'
			| 'worker.business_partners'
		>;
	};
	'compensations.list': {
		/** Related records to include in the answer (two levels at most, ten fields at most). */
		expand?: Array<
			| 'worker'
			| 'worker.user'
			| 'worker.manager'
			| 'worker.legal_entity'
			| 'worker.employment_type'
			| 'worker.compensation'
			| 'worker.department'
			| 'worker.teams'
			| 'worker.level'
			| 'worker.job_function'
			| 'worker.custom_fields'
			| 'worker.business_partners'
		>;
		/** Sorts results by the listed fields. Append `asc` or `desc` to set the direction. When omitted, the endpoint's default ordering applies. */
		order_by?: Array<
			| 'id'
			| 'id asc'
			| 'id desc'
			| 'created_at'
			| 'created_at asc'
			| 'created_at desc'
			| 'updated_at'
			| 'updated_at asc'
			| 'updated_at desc'
		>;
		/** The maximum number of results to return. Defaults to 50. Maximum is 100. */
		limit?: number;
		/** The `next_cursor` of the previous page; send the same `filter` and `order_by`. */
		cursor?: string;
	};
	'customFields.list': {
		/** Sorts results by the listed fields. Append `asc` or `desc` to set the direction. When omitted, the endpoint's default ordering applies. */
		order_by?: Array<
			| 'id'
			| 'id asc'
			| 'id desc'
			| 'created_at'
			| 'created_at asc'
			| 'created_at desc'
			| 'updated_at'
			| 'updated_at asc'
			| 'updated_at desc'
		>;
		/** The maximum number of results to return. Defaults to 50. Maximum is 100. */
		limit?: number;
		/** The `next_cursor` of the previous page; send the same `filter` and `order_by`. */
		cursor?: string;
	};
	'customObjectComments.checkMentionAccess': {
		/** Custom Object API name. */
		custom_object_api_name: string;
		/** Custom Object record ID. */
		record_id: string;
		/** Up to 100 same-company Worker IDs to check against this record. */
		worker_ids: Array<string>;
	};
	'customObjectComments.create': {
		/** Custom Object API name. */
		custom_object_api_name: string;
		/** Custom Object record ID. */
		record_id: string;
		/** HTML or plain text; at most 16,000 sanitized characters. For a mention, use `<a class="mentions__name" data-mention-id="WORKER_ID">Name</a>`. */
		content: string;
		/** Same-company worker IDs; IDs must match data-mention-id attributes in content. On create, omitting them means no mentions; on edit, omitting them adds no new mentions. */
		mentioned_worker_ids?: Array<string>;
	};
	'customObjectComments.delete': {
		/** Custom Object API name. */
		custom_object_api_name: string;
		/** Custom Object record ID. */
		record_id: string;
		/** Stable native comment ID. */
		comment_id: string;
	};
	'customObjectComments.get': {
		/** Custom Object API name. */
		custom_object_api_name: string;
		/** Custom Object record ID. */
		record_id: string;
		/** Stable native comment ID. */
		comment_id: string;
		/** Related records to include in the answer (two levels at most, ten fields at most). */
		expand?: Array<
			| 'commenter'
			| 'commenter.user'
			| 'commenter.manager'
			| 'commenter.legal_entity'
			| 'commenter.employment_type'
			| 'commenter.compensation'
			| 'commenter.department'
			| 'commenter.teams'
			| 'commenter.level'
			| 'commenter.job_function'
			| 'commenter.custom_fields'
			| 'commenter.business_partners'
			| 'mentioned_workers'
			| 'mentioned_workers.user'
			| 'mentioned_workers.manager'
			| 'mentioned_workers.legal_entity'
			| 'mentioned_workers.employment_type'
			| 'mentioned_workers.compensation'
			| 'mentioned_workers.department'
			| 'mentioned_workers.teams'
			| 'mentioned_workers.level'
			| 'mentioned_workers.job_function'
			| 'mentioned_workers.custom_fields'
			| 'mentioned_workers.business_partners'
		>;
	};
	'customObjectComments.getReadState': {
		/** Custom Object API name. */
		custom_object_api_name: string;
		/** Custom Object record ID. */
		record_id: string;
	};
	'customObjectComments.list': {
		/** Custom Object API name. */
		custom_object_api_name: string;
		/** Custom Object record ID. */
		record_id: string;
		/** Page size (default 50, maximum 100). */
		limit?: number;
		/** The `next_cursor` of the previous page; send the same `filter` and `order_by`. */
		cursor?: string;
		/** Creation-time ordering, with ID as a stable tiebreaker. Continue with next_link unchanged. */
		order_by?: 'created_at asc' | 'created_at desc';
		/** Related records to include in the answer (two levels at most, ten fields at most). */
		expand?: Array<
			| 'commenter'
			| 'commenter.user'
			| 'commenter.manager'
			| 'commenter.legal_entity'
			| 'commenter.employment_type'
			| 'commenter.compensation'
			| 'commenter.department'
			| 'commenter.teams'
			| 'commenter.level'
			| 'commenter.job_function'
			| 'commenter.custom_fields'
			| 'commenter.business_partners'
			| 'mentioned_workers'
			| 'mentioned_workers.user'
			| 'mentioned_workers.manager'
			| 'mentioned_workers.legal_entity'
			| 'mentioned_workers.employment_type'
			| 'mentioned_workers.compensation'
			| 'mentioned_workers.department'
			| 'mentioned_workers.teams'
			| 'mentioned_workers.level'
			| 'mentioned_workers.job_function'
			| 'mentioned_workers.custom_fields'
			| 'mentioned_workers.business_partners'
		>;
	};
	'customObjectComments.markRead': {
		/** Custom Object API name. */
		custom_object_api_name: string;
		/** Custom Object record ID. */
		record_id: string;
	};
	'customObjectComments.update': {
		/** Custom Object API name. */
		custom_object_api_name: string;
		/** Custom Object record ID. */
		record_id: string;
		/** Stable native comment ID. */
		comment_id: string;
		/** HTML or plain text; at most 16,000 sanitized characters. For a mention, use `<a class="mentions__name" data-mention-id="WORKER_ID">Name</a>`. */
		content: string;
		/** Same-company worker IDs; IDs must match data-mention-id attributes in content. On create, omitting them means no mentions; on edit, omitting them adds no new mentions. */
		mentioned_worker_ids?: Array<string>;
	};
	'customObjectFields.create': {
		/** The API name of the custom object. */
		custom_object_api_name: string;
		/** The name of the field. */
		name?: string;
		/** A description of the field. */
		description?: string;
		/** The data type configuration for the field. */
		data_type?: {
			/** Configured fractional scale for NUMBER, PERCENTAGE, and CURRENCY fields. Availability above the legacy per-type limit is capability-gated. */
			num_of_decimal_places?: number;
		};
		/** Whether this field is required. */
		required?: boolean;
		/** The RQL definition for computed fields. */
		rql_definition?: Record<string, RipplingJsonValue>;
		/** Whether field values must be unique. */
		is_unique?: boolean;
		/** Metadata for formula attributes. */
		formula_attr_metas?: Record<string, RipplingJsonValue>;
		/** The section configuration for the field. */
		section?: Record<string, RipplingJsonValue>;
		/** Whether to track history for this field. */
		enable_history?: boolean;
		/** The formula for derived fields. */
		derived_field_formula?: string;
		/** Configuration for derived aggregated fields. */
		derived_aggregated_field?: Record<string, RipplingJsonValue>;
	};
	'customObjectFields.delete': {
		/** The API name of the custom object. */
		custom_object_api_name: string;
		/** The API name of the custom object field. */
		field_api_name: string;
	};
	'customObjectFields.get': {
		/** The API name of the custom object. */
		custom_object_api_name: string;
		/** The API name of the custom object field. */
		field_api_name: string;
	};
	'customObjectFields.list': {
		/** The API name of the custom object. */
		custom_object_api_name: string;
		/** The maximum number of results to return. Defaults to 50. Maximum is 100. */
		limit?: number;
		/** The `next_cursor` of the previous page; send the same `filter` and `order_by`. */
		cursor?: string;
	};
	'customObjectFields.update': {
		/** The API name of the custom object. */
		custom_object_api_name: string;
		/** The API name of the custom object field. */
		field_api_name: string;
		/** The name of the field. */
		name?: string;
		/** A description of the field. */
		description?: string;
		/** The data type configuration for the field. */
		data_type?: {
			/** Configured fractional scale for NUMBER, PERCENTAGE, and CURRENCY fields. Availability above the legacy per-type limit is capability-gated. */
			num_of_decimal_places?: number;
		};
		/** Whether this field is required. */
		required?: boolean;
		/** The RQL definition for computed fields. */
		rql_definition?: Record<string, RipplingJsonValue>;
		/** Whether field values must be unique. */
		is_unique?: boolean;
		/** Metadata for formula attributes. */
		formula_attr_metas?: Record<string, RipplingJsonValue>;
		/** The section configuration for the field. */
		section?: Record<string, RipplingJsonValue>;
		/** Whether to track history for this field. */
		enable_history?: boolean;
		/** The formula for derived fields. */
		derived_field_formula?: string;
		/** Configuration for name field display. */
		name_field_details?: Record<string, RipplingJsonValue>;
	};
	'customObjectRecords.bulkDelete': {
		/** The API name of the custom object. */
		custom_object_api_name: string;
		/** A list of record IDs to delete, e.g. [id_1, id_2]. */
		rows_to_delete?: Array<string>;
		/** If true, the entire operation fails if any record fails. If false, partial success is allowed. */
		all_or_nothing?: boolean;
	};
	'customObjectRecords.bulkUpdate': {
		/** The API name of the custom object. */
		custom_object_api_name: string;
		/** The list of records to update. If a record ID appears more than once, the last row supplies its field values. */
		rows_to_update?: Array<{
			/** The ID of the existing record to update. */
			id: string;
		}>;
		/** If true, the entire operation fails if any record fails. If false, partial success is allowed. */
		all_or_nothing?: boolean;
	};
	'customObjectRecords.bulkUpsert': {
		/** The API name of the custom object. */
		custom_object_api_name: string;
		/** The list of records to create. */
		rows_to_write?: Array<{
			/** A caller-provided identifier that creates a record when new and updates the existing record when reused. */
			external_id?: string;
		}>;
		/** If true, the entire operation fails if any record fails. If false, partial success is allowed. */
		all_or_nothing?: boolean;
	};
	'customObjectRecords.delete': {
		/** The API name of the custom object. */
		custom_object_api_name: string;
		/** The unique identifier of the custom object data row. */
		codr_id: string;
	};
	'customObjectRecords.get': {
		/** The API name of the custom object. */
		custom_object_api_name: string;
		/** The unique identifier of the custom object data row. */
		codr_id: string;
	};
	'customObjectRecords.getByExternalId': {
		/** The API name of the custom object. */
		custom_object_api_name: string;
		/** The external identifier of the record. */
		external_id: string;
	};
	'customObjectRecords.list': {
		/** The API name of the custom object. */
		custom_object_api_name: string;
		/** The maximum number of results to return. Defaults to 50. Maximum is 100. */
		limit?: number;
		/** The `next_cursor` of the previous page; send the same `filter` and `order_by`. */
		cursor?: string;
	};
	'customObjectRecords.listHistory': {
		/** API name of the Custom Object that owns the record. */
		custom_object_api_name: string;
		/** Identifier of the record whose change history to read. */
		record_id: string;
		/** Maximum events per page. */
		limit?: number;
		/** The `next_cursor` of the previous page; send the same `filter` and `order_by`. */
		cursor?: string;
		/** A filter expression in Rippling's syntax: `field eq 'value'`, with `ne`, `gt`, `ge`, `lt`, `le`, `in ('a','b')` and `and`/`or` (dates as `YYYY-MM-DDTHH:MM:SS`, at most 64 nodes). */
		filter?: string;
		/** Related records to include in the answer (two levels at most, ten fields at most). */
		expand?: Array<'changed_by_worker'>;
	};
	'customObjectRecords.query': {
		/** The API name of the custom object. */
		custom_object_api_name: string;
		/** Search record names or owners. Name search uses token/prefix matching, not arbitrary substring matching. Native exact record ID and external ID matching is also retained. ANDed with query before pagination. Whitespace is trimmed; omitting search or sending a blank string disables it. Some older… */
		search?: string;
		/** Order results by one readable field API name followed by optional asc (ascending) or desc (descending). Direction defaults to asc; multiple fields and nested paths are not supported. For example: name desc. Overrides search relevance order. Reference fields use the same ordering as the Custom… */
		order_by?: string | null;
		/** An optional RQL expression that filters custom object records. For example: owner_role = "role-id" AND status__c IN ["FINAL", "APPROVED"]. */
		query?: string;
		/** The maximum number of results to return. */
		limit?: number;
		/** A cursor for pagination to fetch the next page of results. */
		cursor?: string;
	};
	'customObjectRecords.update': {
		/** The API name of the custom object. */
		custom_object_api_name: string;
		/** The unique identifier of the custom object data row. */
		codr_id: string;
		/** An object containing field values to update. Only include the fields you want to modify. Field names and types are defined by the custom object schema. */
		body?: Record<string, RipplingJsonValue>;
	};
	'customObjectRecords.upsert': {
		/** The API name of the custom object. */
		custom_object_api_name: string;
		/** A caller-provided identifier that creates a record when new and updates the existing record when reused. */
		external_id?: string;
	};
	'customObjects.create': {
		/** The name of the custom object. */
		name?: string;
		/** A description of the custom object. */
		description?: string;
		/** The category that this custom object belongs to. */
		category?: string;
	};
	'customObjects.delete': {
		/** The API name of the custom object. */
		custom_object_api_name: string;
	};
	'customObjects.get': {
		/** The API name of the custom object. */
		custom_object_api_name: string;
	};
	'customObjects.list': {
		/** The maximum number of results to return. Defaults to 50. Maximum is 100. */
		limit?: number;
		/** The `next_cursor` of the previous page; send the same `filter` and `order_by`. */
		cursor?: string;
	};
	'customObjects.update': {
		/** The API name of the custom object. */
		custom_object_api_name: string;
		/** The name of the custom object. */
		name?: string;
		/** A description of the custom object. */
		description?: string;
		/** The category that this custom object belongs to. */
		category?: string;
		/** The plural label for the custom object. */
		plural_label?: string;
		/** The role that owns this custom object. */
		owner_role?: string;
	};
	'customSettings.create': {
		/** The display name of setting */
		display_name?: string | null;
		/** The unique api name of the setting */
		api_name?: string | null;
		/** Data type of the setting */
		data_type?: string | null;
		/** Secret value of the setting, if it has secret data type */
		secret_value?: string | null;
		/** String value of the setting, if it has string data type */
		string_value?: string | null;
		/** Number value of the setting, if it has number data type */
		number_value?: number | null;
		/** Boolean value of the setting, if it has boolean data type */
		boolean_value?: boolean | null;
	};
	'customSettings.delete': {
		/** ID of the resource to delete */
		id: string;
	};
	'customSettings.get': {
		/** ID of the resource to return */
		id: string;
	};
	'customSettings.list': {
		/** Sorts results by the listed fields. Append `asc` or `desc` to set the direction. When omitted, the endpoint's default ordering applies. */
		order_by?: Array<
			| 'id'
			| 'id asc'
			| 'id desc'
			| 'created_at'
			| 'created_at asc'
			| 'created_at desc'
			| 'updated_at'
			| 'updated_at asc'
			| 'updated_at desc'
		>;
		/** The maximum number of results to return. Defaults to 50. Maximum is 100. */
		limit?: number;
		/** The `next_cursor` of the previous page; send the same `filter` and `order_by`. */
		cursor?: string;
	};
	'customSettings.update': {
		/** ID of the resource to patch */
		id: string;
		/** The display name of setting */
		display_name?: string | null;
		/** The unique api name of the setting */
		api_name?: string | null;
		/** Data type of the setting */
		data_type?: string | null;
		/** Secret value of the setting, if it has secret data type */
		secret_value?: string | null;
		/** String value of the setting, if it has string data type */
		string_value?: string | null;
		/** Number value of the setting, if it has number data type */
		number_value?: number | null;
		/** Boolean value of the setting, if it has boolean data type */
		boolean_value?: boolean | null;
	};
	'departments.create': {
		/** The name of the department. */
		name: string;
		/** The parent department. */
		parent_id?: string | null;
		/** Reference code of the department. */
		reference_code?: string | null;
	};
	'departments.get': {
		/** ID of the resource to return */
		id: string;
		/** Related records to include in the answer (two levels at most, ten fields at most). */
		expand?: Array<
			| 'parent'
			| 'parent.parent'
			| 'parent.department_hierarchy'
			| 'department_hierarchy'
			| 'department_hierarchy.parent'
			| 'department_hierarchy.department_hierarchy'
		>;
	};
	'departments.list': {
		/** Related records to include in the answer (two levels at most, ten fields at most). */
		expand?: Array<
			| 'parent'
			| 'parent.parent'
			| 'parent.department_hierarchy'
			| 'department_hierarchy'
			| 'department_hierarchy.parent'
			| 'department_hierarchy.department_hierarchy'
		>;
		/** Sorts results by the listed fields. Append `asc` or `desc` to set the direction. When omitted, the endpoint's default ordering applies. */
		order_by?: Array<
			| 'id'
			| 'id asc'
			| 'id desc'
			| 'created_at'
			| 'created_at asc'
			| 'created_at desc'
			| 'updated_at'
			| 'updated_at asc'
			| 'updated_at desc'
		>;
		/** The maximum number of results to return. Defaults to 50. Maximum is 100. */
		limit?: number;
		/** The `next_cursor` of the previous page; send the same `filter` and `order_by`. */
		cursor?: string;
	};
	'departments.update': {
		/** ID of the resource to patch */
		id: string;
		/** The name of the department. */
		name?: string;
		/** The parent department. */
		parent_id?: string | null;
		/** Reference code of the department. */
		reference_code?: string | null;
	};
	'deviceOrders.get': {
		/** ID of the resource to return */
		id: string;
		/** Related records to include in the answer (two levels at most, ten fields at most). */
		expand?: Array<
			| 'worker'
			| 'worker.user'
			| 'worker.manager'
			| 'worker.legal_entity'
			| 'worker.employment_type'
			| 'worker.compensation'
			| 'worker.department'
			| 'worker.teams'
			| 'worker.level'
			| 'worker.job_function'
			| 'worker.custom_fields'
			| 'worker.business_partners'
		>;
	};
	'deviceOrders.list': {
		/** A filter expression in Rippling's syntax: `field eq 'value'`, with `ne`, `gt`, `ge`, `lt`, `le`, `in ('a','b')` and `and`/`or` (dates as `YYYY-MM-DDTHH:MM:SS`, at most 64 nodes). Fields: worker_id, status. */
		filter?: string;
		/** Related records to include in the answer (two levels at most, ten fields at most). */
		expand?: Array<
			| 'worker'
			| 'worker.user'
			| 'worker.manager'
			| 'worker.legal_entity'
			| 'worker.employment_type'
			| 'worker.compensation'
			| 'worker.department'
			| 'worker.teams'
			| 'worker.level'
			| 'worker.job_function'
			| 'worker.custom_fields'
			| 'worker.business_partners'
		>;
		/** Sorts results by the listed fields. Append `asc` or `desc` to set the direction. When omitted, the endpoint's default ordering applies. */
		order_by?: Array<
			| 'id'
			| 'id asc'
			| 'id desc'
			| 'created_at'
			| 'created_at asc'
			| 'created_at desc'
			| 'updated_at'
			| 'updated_at asc'
			| 'updated_at desc'
		>;
		/** The maximum number of results to return. Defaults to 50. Maximum is 100. */
		limit?: number;
		/** The `next_cursor` of the previous page; send the same `filter` and `order_by`. */
		cursor?: string;
	};
	'devices.get': {
		/** ID of the resource to return */
		id: string;
		/** Related records to include in the answer (two levels at most, ten fields at most). */
		expand?: Array<
			| 'worker'
			| 'worker.user'
			| 'worker.manager'
			| 'worker.legal_entity'
			| 'worker.employment_type'
			| 'worker.compensation'
			| 'worker.department'
			| 'worker.teams'
			| 'worker.level'
			| 'worker.job_function'
			| 'worker.custom_fields'
			| 'worker.business_partners'
			| 'pending_actions'
		>;
	};
	'devices.list': {
		/** A filter expression in Rippling's syntax: `field eq 'value'`, with `ne`, `gt`, `ge`, `lt`, `le`, `in ('a','b')` and `and`/`or` (dates as `YYYY-MM-DDTHH:MM:SS`, at most 64 nodes). Fields: worker_id, serial_number, lifecycle_state, enrollment_status. */
		filter?: string;
		/** Related records to include in the answer (two levels at most, ten fields at most). */
		expand?: Array<
			| 'worker'
			| 'worker.user'
			| 'worker.manager'
			| 'worker.legal_entity'
			| 'worker.employment_type'
			| 'worker.compensation'
			| 'worker.department'
			| 'worker.teams'
			| 'worker.level'
			| 'worker.job_function'
			| 'worker.custom_fields'
			| 'worker.business_partners'
			| 'pending_actions'
		>;
		/** Sorts results by the listed fields. Append `asc` or `desc` to set the direction. When omitted, the endpoint's default ordering applies. */
		order_by?: Array<
			| 'id'
			| 'id asc'
			| 'id desc'
			| 'created_at'
			| 'created_at asc'
			| 'created_at desc'
			| 'updated_at'
			| 'updated_at asc'
			| 'updated_at desc'
		>;
		/** The maximum number of results to return. Defaults to 50. Maximum is 100. */
		limit?: number;
		/** The `next_cursor` of the previous page; send the same `filter` and `order_by`. */
		cursor?: string;
	};
	'draftHires.create': {
		/** List of draft hires. Each request accepts from 1 through 5 items. */
		draft_hires: Array<{
			/** Personal information for the draft hire candidate */
			personal_info: {
				/** Gender of the candidate */
				gender?: string | null;
				/** Date of birth */
				date_of_birth?: string | null;
				/** Race of the candidate */
				race?: string | null;
				/** Ethnicity of the candidate */
				ethnicity?: string | null;
				/** Citizenship of the candidate */
				citizenship?: string | null;
				/** Name of the candidate */
				name: {
					/** Title or honorific (e.g., Mr., Ms., Dr.) */
					title?: string;
					/** First name or given name */
					first?: string;
					/** Middle name(s) */
					middle?: string;
					/** Last name or family name */
					last?: string;
					/** Name suffix (e.g., Jr., Sr., III) */
					suffix?: string;
					/** Preferred nickname or informal name */
					nickname?: string;
				} | null;
				/** Social security number of the candidate */
				ssn?: string | null;
				/** Home address of the candidate */
				home_address?: RipplingAddressInput | null;
				/** Locale of the candidate */
				locale?: {
					/** The user's timezone */
					timezone?: string;
					/** The locale code for formatting */
					locale_code?: string;
					/** The primary language code */
					language_code?: string;
					/** Additional language inspection data */
					language_inspection?: Array<string>;
					/** The region code */
					region_code?: string;
				} | null;
				/** Emergency contact name */
				emergency_contact_name?: string | null;
				/** Emergency contact phone */
				emergency_contact_phone?: RipplingPhoneNumberInput | null;
				/** Personal phone number */
				personal_phone?: RipplingPhoneNumberInput | null;
				/** Invite email of the candidate */
				invite_email: string | null;
			};
			/** Employment information for the draft hire position */
			employment_info: {
				/** Manager ID */
				manager_id?: string | null;
				/** Start date */
				start_date?: string | null;
				/** Work email */
				work_email?: string | null;
				/** Employment type ID */
				employment_type_id: string | null;
				/** Legal entity ID */
				legal_entity_id?: string | null;
				/** Overtime exemption */
				overtime_exemption?: 'exempt' | 'non-exempt' | null;
				/** Department ID */
				department_id?: string | null;
				/** Teams IDs */
				teams_ids?: Array<string> | null;
				/** Title */
				title: string | null;
				/** Level ID */
				level_id?: string | null;
				/** Job family ID */
				job_family_id?: string | null;
				/** Job title */
				job_title?: string | null;
				/** Probation end date */
				probation_end_date?: string | null;
				/** Contract end date */
				contract_end_date?: string | null;
				/** Salary per unit */
				salary_per_unit?: number | null;
				/** Salary unit */
				salary_unit?: string | null;
				/** Currency */
				currency?: string | null;
				/** Signing bonus */
				signing_bonus?: number | null;
				/** Relocation reimbursement */
				relocation_reimbursement?: number | null;
				/** Target annual bonus */
				target_annual_bonus?: number | null;
				/** Target annual bonus as a percentage */
				target_annual_bonus_percent?: number | null;
				/** On target commission */
				on_target_commission?: number | null;
				/** Weekly hours */
				weekly_hours?: number | null;
				/** Duties */
				duties?: string | null;
				/** Equity number of shares */
				equity_num_shares?: number | null;
				/** Equity value */
				equity_value?: number | null;
				/** Offer expiration date */
				offer_expiration_date?: string | null;
				/** Equity vesting schedule */
				equity_vesting_schedule?: {
					/** Required company ID for the vesting schedule */
					company_id: string;
					/** Name of the vesting schedule */
					_name?: string;
					/** Spoke ID for the vesting schedule */
					spokeId?: string;
					/** Type of vesting schedule */
					vestingType?: string;
					/** Total number of vesting months */
					totalVestingMonths?: number;
					/** Total number of vesting years */
					totalVestingYears?: number;
					/** Number of cliff months before vesting begins */
					cliffMonths?: number;
					/** Number of continuous vesting months */
					continuousVestingMonths?: number;
					/** Percentage of initial vesting as decimal */
					percentageInitialVesting?: number;
				} | null;
				/** EEOC job classification (e.g., EXECUTIVE, MID_LEVEL, PROFESSIONALS, TECHNICIANS, SALES_WORKERS, SUPPORT_WORKERS, CRAFT_WORKERS, OPERATIVES, HELPERS, SERVICE_WORKERS) */
				eeoc_job_classification?: string | null;
			};
			/** Work location information */
			work_location_info: {
				/** Work location ID */
				location_id?: string | null;
				/** Whether the work location is remote */
				is_remote?: boolean | null;
				/** Country code of the work location */
				country_code?: string | null;
				/** State code of the work location */
				state_code?: string | null;
			};
			/** Custom fields for the draft hire */
			custom_fields?: Array<{
				/** Name of the custom field */
				field_name: string;
				/** Value of the custom field */
				field_value: RipplingJsonValue;
			}> | null;
			/** Headcount planning info for hiring into a position. If provided, the draft hire will be linked to the specified open headcount allocation. Requires headcount planning to be enabled for the company. */
			headcount_info?: {
				/** The Position ID (PID) of the headcount allocation to fill (e.g., PID100615) */
				position_id: string;
			} | null;
			/** Documents to attach to this draft hire */
			documents?: Array<RipplingDraftHireDocumentInput> | null;
		}>;
	};
	'draftTransitions.create': {
		/** Non-empty key identifying this submission. Reuse it with the same payload to retrieve the existing request instead of creating another. */
		idempotency_key: string;
		/** Exact label of an active change reason configured by your company. Use a label provided by your company administrator. The API does not list available labels. On append, replaces the reason for all workers in the matched draft, including workers outside this request. Omit to preserve it; send… */
		reason_code?: string | null;
		/** Additional note applied to the entire request. On append, replaces the note for all workers in the matched draft, including workers outside this request. Omit to preserve it; send null to clear it. */
		change_note?: string | null;
		/** Effective timestamp applied to the entire draft transition request. */
		effective_at: string;
		/** IANA timezone used to interpret and display the request's effective timestamp. */
		timezone: string;
		/** Draft transition items to accept for asynchronous processing. Maximum 500 items per request. Split larger batches into separate requests with distinct Idempotency-Key values. */
		items: Array<{
			/** Target worker identifier, matching the id returned by GET /workers/{id}/. */
			worker_id: string;
			/** Controls whether this item should append to a compatible existing draft or create a new draft. */
			draft_grouping_preference?:
				| 'APPEND_TO_MATCHING_DRAFT'
				| 'CREATE_NEW_DRAFT';
			/** Requested employment changes for this item. */
			changes: {
				/** Employment information changes for the target worker. */
				employment_info?: {
					/** New manager worker identifier, matching the id returned by GET /workers/{id}/. */
					manager_id?: string | null;
					/** New department identifier for the target worker. */
					department_id?: string | null;
					/** New level identifier for the target worker. */
					level_id?: string | null;
					/** New job family identifier for the target worker. */
					job_family_id?: string | null;
					/** New job title for the target worker. */
					title?: string | null;
					/** New company employment type identifier for the target worker. */
					employment_type_id?: string | null;
					/** New compensation amount per salary unit. */
					salary_per_unit?: RipplingCurrencyInput | null;
					/** New salary unit. */
					salary_unit?: string | null;
					/** New compensation currency for a currency-only change. When monetary amounts are also supplied, this must match their currency_type. All monetary fields in one item must use the same currency. */
					currency?: string | null;
					/** New team identifiers for the target worker. */
					teams_ids?: Array<string> | null;
					/** New start date for the target worker. */
					start_date?: string | null;
					/** New annual salary equivalent. */
					annual_salary_equivalent?: RipplingCurrencyInput | null;
					/** New offer letter equity share count. */
					equity_num_shares?: number | null;
					/** New offer letter equity value. */
					equity_value?: RipplingCurrencyInput | null;
					/** New equity vesting package identifier. */
					equity_vesting_package_id?: string | null;
					/** New target annual bonus amount. */
					target_annual_bonus?: RipplingCurrencyInput | null;
					/** New target annual bonus percentage. */
					target_annual_bonus_percent?: number | null;
					/** New target annual bonus payment frequency. */
					target_annual_bonus_payment_frequency_unit?:
						| 'MONTH'
						| 'QUARTER'
						| 'YEAR'
						| 'SEMI_ANNUAL'
						| null;
					/** New annual on-target commission amount. */
					on_target_commission?: RipplingCurrencyInput | null;
					/** New relocation reimbursement amount. */
					relocation_reimbursement?: RipplingCurrencyInput | null;
				} | null;
				/** Work location changes for the target worker. */
				work_location_info?: {
					/** New work location identifier for the target worker. */
					location_id?: string | null;
					/** New work country code for the target worker. */
					country_code?: string | null;
				} | null;
				/** Country-specific field changes supported by current draft transition flows. */
				country_specific_info?: Record<string, RipplingJsonValue> | null;
			};
		}>;
	};
	'draftTransitions.get': {
		/** ID of the resource to return */
		id: string;
	};
	'employeeDocuments.create': {
		/** List of role/document items to process. No limit on number of items; total documents across all items must not exceed 40. */
		items: Array<{
			/** Id of the worker to attach documents to. */
			worker_id: string;
			/** Documents to attach to the role. At least one required. Each entry references a FileUploadTracker by file_id. */
			documents: Array<RipplingDraftHireDocumentInput>;
			/** Optional destination folder for documents. Accepts either: (1) an ObjectId string for custom folders, or (2) a default folder identifier ('root', 'confidential_documents', 'notices', 'work_authorization'). When omitted, documents land at the root of the worker's profile (current default… */
			folder_id?: string | null;
			/** Fallback behavior when `folder_id` is supplied but inaccessible. 'fail' (default) rejects each affected document with FOLDER_ACCESS_ERROR. 'fallback_to_root' uploads to the worker's root profile instead and attaches a FOLDER_ACCESS_FALLBACK warning to each result. Ignored when `folder_id` is… */
			on_invalid_folder?: 'fail' | 'fallback_to_root';
		}>;
	};
	'employmentTypes.get': {
		/** ID of the resource to return */
		id: string;
	};
	'employmentTypes.list': {
		/** Sorts results by the listed fields. Append `asc` or `desc` to set the direction. When omitted, the endpoint's default ordering applies. */
		order_by?: Array<
			| 'id'
			| 'id asc'
			| 'id desc'
			| 'created_at'
			| 'created_at asc'
			| 'created_at desc'
			| 'updated_at'
			| 'updated_at asc'
			| 'updated_at desc'
		>;
		/** The maximum number of results to return. Defaults to 50. Maximum is 100. */
		limit?: number;
		/** The `next_cursor` of the previous page; send the same `filter` and `order_by`. */
		cursor?: string;
	};
	'entitlements.list': Record<string, never>;
	'files.download': {
		/** ID of the resource to return */
		id: string;
	};
	'files.get': {
		/** ID of the resource to return */
		id: string;
	};
	'files.upload': {
		/** The file to upload. The plugin posts it to the storage form Rippling answers with. */
		file: FileInput;
		/** The MIME type of the file, such as `application/pdf`. */
		content_type: string;
		/** A label for the file. */
		display_name?: string | null;
	};
	'financeCategories.get': {
		/** ID of the resource to return */
		id: string;
	};
	'financeCategories.list': {
		/** A filter expression in Rippling's syntax: `field eq 'value'`, with `ne`, `gt`, `ge`, `lt`, `le`, `in ('a','b')` and `and`/`or` (dates as `YYYY-MM-DDTHH:MM:SS`, at most 64 nodes). Fields: name. */
		filter?: string;
		/** Sorts results by the listed fields. Append `asc` or `desc` to set the direction. When omitted, the endpoint's default ordering applies. */
		order_by?: Array<
			| 'id'
			| 'id asc'
			| 'id desc'
			| 'created_at'
			| 'created_at asc'
			| 'created_at desc'
			| 'updated_at'
			| 'updated_at asc'
			| 'updated_at desc'
		>;
		/** The maximum number of results to return. Defaults to 50. Maximum is 100. */
		limit?: number;
		/** The `next_cursor` of the previous page; send the same `filter` and `order_by`. */
		cursor?: string;
	};
	'financeVendors.get': {
		/** ID of the resource to return */
		id: string;
	};
	'financeVendors.list': {
		/** A filter expression in Rippling's syntax: `field eq 'value'`, with `ne`, `gt`, `ge`, `lt`, `le`, `in ('a','b')` and `and`/`or` (dates as `YYYY-MM-DDTHH:MM:SS`, at most 64 nodes). Fields: name. */
		filter?: string;
		/** Sorts results by the listed fields. Append `asc` or `desc` to set the direction. When omitted, the endpoint's default ordering applies. */
		order_by?: Array<
			| 'id'
			| 'id asc'
			| 'id desc'
			| 'created_at'
			| 'created_at asc'
			| 'created_at desc'
			| 'updated_at'
			| 'updated_at asc'
			| 'updated_at desc'
		>;
		/** The maximum number of results to return. Defaults to 50. Maximum is 100. */
		limit?: number;
		/** The `next_cursor` of the previous page; send the same `filter` and `order_by`. */
		cursor?: string;
	};
	'functionDeployments.create': {
		/** The API name of the function. */
		function_api_name: string;
		/** The code for the deployment. Null when the deployment's function comes from a managed package install. */
		code?: string;
		/** The dependencies of the deployment. Null when the deployment's function comes from a managed package install. */
		dependencies?: Record<string, RipplingJsonValue>;
		/** Domains that function runs from this deployment are allowed to access. Null when the deployment's function comes from a managed package install. */
		allowed_domains?: Array<string> | null;
		/** The runtime for the deployment */
		runtime?: string | null;
		/** Additional, runtime-specific options for the deployment. Null when the deployment's function comes from a managed package install. */
		options?: Record<string, RipplingJsonValue>;
		/** Input and output JSON Schema contracts for the deployment */
		io_contract?: Record<string, RipplingJsonValue> | null;
	};
	'functionDeployments.get': {
		/** The API name of the function. */
		function_api_name: string;
		/** The unique identifier of the deployment. */
		deployment_id: string;
	};
	'functionDeployments.list': {
		/** The API name of the function. */
		function_api_name: string;
	};
	'functionDeployments.listLogs': {
		/** The API name of the function. */
		function_api_name: string;
		/** The unique identifier of the deployment. */
		deployment_id: string;
	};
	'functionExecutions.create': {
		/** The API name of the function. */
		function_api_name: string;
		/** The inputs of the execution */
		inputs: Record<string, RipplingJsonValue>;
	};
	'functionExecutions.get': {
		/** The API name of the function. */
		function_api_name: string;
		/** The unique identifier of the execution. */
		execution_id: string;
	};
	'functionExecutions.list': {
		/** The API name of the function. */
		function_api_name: string;
		/** Sorts results by the listed fields. Append `asc` or `desc` to set the direction. When omitted, the endpoint's default ordering applies. */
		order_by?: Array<
			| 'id'
			| 'id asc'
			| 'id desc'
			| 'created_at'
			| 'created_at asc'
			| 'created_at desc'
			| 'updated_at'
			| 'updated_at asc'
			| 'updated_at desc'
		>;
		/** The maximum number of results to return. Defaults to 50. Maximum is 100. */
		limit?: number;
		/** The `next_cursor` of the previous page; send the same `filter` and `order_by`. */
		cursor?: string;
	};
	'functionExecutions.listLogs': {
		/** The API name of the function. */
		function_api_name: string;
		/** The unique identifier of the execution. */
		execution_id: string;
	};
	'functions.create': {
		/** The function name */
		name: string;
		/** The API name of the function */
		api_name: string;
		/** The function description */
		description?: string | null;
		/** The current draft of code for the function. Null when the function comes from a managed package install. */
		code_draft?: string | null;
		/** The dependencies of the function. Null when the function comes from a managed package install. */
		dependencies?: Record<string, RipplingJsonValue> | null;
		/** Whether this function runs asynchronously */
		is_async?: boolean | null;
		/** Whether this request-function is listed in the Custom Apps grid and navigation. Defaults to false on creation; omitted updates preserve the current value. Listing does not grant access or change deployment behavior. Only supported for request functions. Setting this field on an event function… */
		listed_in_custom_apps?: boolean;
		/** Function type at creation. Defaults to event and cannot be changed afterward. */
		type?: 'event' | 'request';
		/** Optional source ZIP checksum and size for request functions only. Create or update returns ephemeral source_upload_instructions; this input is not returned. */
		source_upload?: RipplingFunctionSourceUploadMetadataInput;
	};
	'functions.createDevBundle': {
		/** The API name of the function. */
		function_api_name: string;
		/** No request body is required. The dev bundle is created from the function's current draft code and dependencies. */
		body?: Record<string, RipplingJsonValue>;
	};
	'functions.delete': {
		/** The API name of the function. */
		function_api_name: string;
	};
	'functions.get': {
		/** The API name of the function. */
		function_api_name: string;
	};
	'functions.list': {
		/** Sorts results by the listed fields. Append `asc` or `desc` to set the direction. When omitted, the endpoint's default ordering applies. */
		order_by?: Array<
			| 'id'
			| 'id asc'
			| 'id desc'
			| 'created_at'
			| 'created_at asc'
			| 'created_at desc'
			| 'updated_at'
			| 'updated_at asc'
			| 'updated_at desc'
		>;
		/** The maximum number of results to return. Defaults to 50. Maximum is 100. */
		limit?: number;
		/** The `next_cursor` of the previous page; send the same `filter` and `order_by`. */
		cursor?: string;
	};
	'functions.update': {
		/** The API name of the function. */
		function_api_name: string;
		/** The function name */
		name?: string | null;
		/** The function description */
		description?: string | null;
		/** The current draft of code for the function. Null when the function comes from a managed package install. */
		code_draft?: string | null;
		/** The dependencies of the function. Null when the function comes from a managed package install. */
		dependencies?: Record<string, RipplingJsonValue> | null;
		/** Whether this request-function is listed in the Custom Apps grid and navigation. Defaults to false on creation; omitted updates preserve the current value. Listing does not grant access or change deployment behavior. Only supported for request functions. Setting this field on an event function… */
		listed_in_custom_apps?: boolean;
		/** Optional source ZIP checksum and size for request functions only. Create or update returns ephemeral source_upload_instructions; this input is not returned. */
		source_upload?: RipplingFunctionSourceUploadMetadataInput;
	};
	'headcountPositions.get': {
		/** ID of the resource to return */
		id: string;
		/** Related records to include in the answer (two levels at most, ten fields at most). */
		expand?: Array<
			| 'department'
			| 'department.parent'
			| 'department.department_hierarchy'
			| 'work_location'
			| 'level'
			| 'level.parent'
			| 'level.track'
			| 'teams'
			| 'teams.parent'
			| 'job_requisition'
			| 'recruiter'
			| 'recruiter.user'
			| 'recruiter.manager'
			| 'recruiter.legal_entity'
			| 'recruiter.employment_type'
			| 'recruiter.compensation'
			| 'recruiter.department'
			| 'recruiter.teams'
			| 'recruiter.level'
			| 'recruiter.job_function'
			| 'recruiter.custom_fields'
			| 'recruiter.business_partners'
			| 'headcount_owner'
			| 'headcount_owner.user'
			| 'headcount_owner.manager'
			| 'headcount_owner.legal_entity'
			| 'headcount_owner.employment_type'
			| 'headcount_owner.compensation'
			| 'headcount_owner.department'
			| 'headcount_owner.teams'
			| 'headcount_owner.level'
			| 'headcount_owner.job_function'
			| 'headcount_owner.custom_fields'
			| 'headcount_owner.business_partners'
			| 'worker'
			| 'worker.user'
			| 'worker.manager'
			| 'worker.legal_entity'
			| 'worker.employment_type'
			| 'worker.compensation'
			| 'worker.department'
			| 'worker.teams'
			| 'worker.level'
			| 'worker.job_function'
			| 'worker.custom_fields'
			| 'worker.business_partners'
			| 'backfill_for'
			| 'backfill_for.user'
			| 'backfill_for.manager'
			| 'backfill_for.legal_entity'
			| 'backfill_for.employment_type'
			| 'backfill_for.compensation'
			| 'backfill_for.department'
			| 'backfill_for.teams'
			| 'backfill_for.level'
			| 'backfill_for.job_function'
			| 'backfill_for.custom_fields'
			| 'backfill_for.business_partners'
			| 'employment_type'
			| 'priority'
			| 'job_function'
			| 'location_factor'
		>;
	};
	'headcountPositions.list': {
		/** A filter expression in Rippling's syntax: `field eq 'value'`, with `ne`, `gt`, `ge`, `lt`, `le`, `in ('a','b')` and `and`/`or` (dates as `YYYY-MM-DDTHH:MM:SS`, at most 64 nodes). Fields: created_at, position_id, position_type, position_sub_type, department_id, work_location_id, level_id,… */
		filter?: string;
		/** Related records to include in the answer (two levels at most, ten fields at most). */
		expand?: Array<
			| 'department'
			| 'department.parent'
			| 'department.department_hierarchy'
			| 'work_location'
			| 'level'
			| 'level.parent'
			| 'level.track'
			| 'teams'
			| 'teams.parent'
			| 'job_requisition'
			| 'recruiter'
			| 'recruiter.user'
			| 'recruiter.manager'
			| 'recruiter.legal_entity'
			| 'recruiter.employment_type'
			| 'recruiter.compensation'
			| 'recruiter.department'
			| 'recruiter.teams'
			| 'recruiter.level'
			| 'recruiter.job_function'
			| 'recruiter.custom_fields'
			| 'recruiter.business_partners'
			| 'headcount_owner'
			| 'headcount_owner.user'
			| 'headcount_owner.manager'
			| 'headcount_owner.legal_entity'
			| 'headcount_owner.employment_type'
			| 'headcount_owner.compensation'
			| 'headcount_owner.department'
			| 'headcount_owner.teams'
			| 'headcount_owner.level'
			| 'headcount_owner.job_function'
			| 'headcount_owner.custom_fields'
			| 'headcount_owner.business_partners'
			| 'worker'
			| 'worker.user'
			| 'worker.manager'
			| 'worker.legal_entity'
			| 'worker.employment_type'
			| 'worker.compensation'
			| 'worker.department'
			| 'worker.teams'
			| 'worker.level'
			| 'worker.job_function'
			| 'worker.custom_fields'
			| 'worker.business_partners'
			| 'backfill_for'
			| 'backfill_for.user'
			| 'backfill_for.manager'
			| 'backfill_for.legal_entity'
			| 'backfill_for.employment_type'
			| 'backfill_for.compensation'
			| 'backfill_for.department'
			| 'backfill_for.teams'
			| 'backfill_for.level'
			| 'backfill_for.job_function'
			| 'backfill_for.custom_fields'
			| 'backfill_for.business_partners'
			| 'employment_type'
			| 'priority'
			| 'job_function'
			| 'location_factor'
		>;
		/** Sorts results by the listed fields. Append `asc` or `desc` to set the direction. When omitted, the endpoint's default ordering applies. */
		order_by?: Array<
			| 'id'
			| 'id asc'
			| 'id desc'
			| 'created_at'
			| 'created_at asc'
			| 'created_at desc'
			| 'updated_at'
			| 'updated_at asc'
			| 'updated_at desc'
			| 'position_id'
			| 'position_id asc'
			| 'position_id desc'
			| 'position_type'
			| 'position_type asc'
			| 'position_type desc'
			| 'position_sub_type'
			| 'position_sub_type asc'
			| 'position_sub_type desc'
			| 'department_id'
			| 'department_id asc'
			| 'department_id desc'
			| 'work_location_id'
			| 'work_location_id asc'
			| 'work_location_id desc'
			| 'level_id'
			| 'level_id asc'
			| 'level_id desc'
			| 'job_requisition_id'
			| 'job_requisition_id asc'
			| 'job_requisition_id desc'
			| 'recruiter_id'
			| 'recruiter_id asc'
			| 'recruiter_id desc'
			| 'headcount_owner_id'
			| 'headcount_owner_id asc'
			| 'headcount_owner_id desc'
			| 'worker_id'
			| 'worker_id asc'
			| 'worker_id desc'
			| 'backfill_for_id'
			| 'backfill_for_id asc'
			| 'backfill_for_id desc'
			| 'employment_type_id'
			| 'employment_type_id asc'
			| 'employment_type_id desc'
			| 'in_budget'
			| 'in_budget asc'
			| 'in_budget desc'
			| 'target_start_date'
			| 'target_start_date asc'
			| 'target_start_date desc'
			| 'current_start_date'
			| 'current_start_date asc'
			| 'current_start_date desc'
			| 'priority_id'
			| 'priority_id asc'
			| 'priority_id desc'
			| 'job_function_id'
			| 'job_function_id asc'
			| 'job_function_id desc'
		>;
		/** The maximum number of results to return. Defaults to 50. Maximum is 100. */
		limit?: number;
		/** The `next_cursor` of the previous page; send the same `filter` and `order_by`. */
		cursor?: string;
	};
	'headcountPriorities.get': {
		/** ID of the resource to return */
		id: string;
	};
	'headcountPriorities.list': {
		/** Sorts results by the listed fields. Append `asc` or `desc` to set the direction. When omitted, the endpoint's default ordering applies. */
		order_by?: Array<
			| 'id'
			| 'id asc'
			| 'id desc'
			| 'created_at'
			| 'created_at asc'
			| 'created_at desc'
			| 'updated_at'
			| 'updated_at asc'
			| 'updated_at desc'
		>;
		/** The maximum number of results to return. Defaults to 50. Maximum is 100. */
		limit?: number;
		/** The `next_cursor` of the previous page; send the same `filter` and `order_by`. */
		cursor?: string;
	};
	'jobAssignments.create': {
		/** Identifier of worker to whom job is assigned. */
		worker_id: string;
		/** Identifier of job that is assigned to worker */
		job_code_id: string;
		/** The pay rate for job assigned to worker. This can be different from the job's standard pay rate and can be overriden for a worker. */
		job_pay_rate?: number | null;
		/** This field is deprecated and will be removed in a future version, use the new effective_from field instead. */
		job_pay_rate_effective_from?: string | null;
		/** This field is deprecated and will be removed in a future version, use the new change_reason field instead. */
		job_pay_rate_change_reason?: string | null;
		/** Date and time the change becomes effective (ISO 8601 format, e.g., 2025-11-07T17:00:00.000+00:00); defaults to current time in UTC if not provided. job_pay_rate_effective_from is ignored if this field is provided. */
		effective_from?: string | null;
		/** Reason recorded on the change (e.g., the reason for scheduling an unassignment). */
		change_reason?: string | null;
	};
	'jobAssignments.delete': {
		/** ID of the resource to delete */
		id: string;
		/** Date and time the unassignment becomes effective (ISO 8601 format, e.g., 2025-11-07T17:00:00.000+00:00). When provided, schedules a future unassignment instead of deleting the job assignment immediately. */
		effective_from?: string;
		/** Reason recorded on the scheduled unassignment. */
		change_reason?: string;
	};
	'jobAssignments.get': {
		/** ID of the resource to return */
		id: string;
		/** Related records to include in the answer (two levels at most, ten fields at most). */
		expand?: Array<
			| 'worker'
			| 'worker.user'
			| 'worker.manager'
			| 'worker.legal_entity'
			| 'worker.employment_type'
			| 'worker.compensation'
			| 'worker.department'
			| 'worker.teams'
			| 'worker.level'
			| 'worker.job_function'
			| 'worker.custom_fields'
			| 'worker.business_partners'
			| 'job_code'
			| 'job_code.job_dimension'
			| 'job_code.work_location'
			| 'job_code.department'
			| 'job_code.pay_rate_exceptions'
			| 'job_pay_rate_exceptions'
			| 'job_pay_rate_exceptions.job_code'
		>;
	};
	'jobAssignments.list': {
		/** A filter expression in Rippling's syntax: `field eq 'value'`, with `ne`, `gt`, `ge`, `lt`, `le`, `in ('a','b')` and `and`/`or` (dates as `YYYY-MM-DDTHH:MM:SS`, at most 64 nodes). Fields: worker_id, job_code_id. */
		filter?: string;
		/** Related records to include in the answer (two levels at most, ten fields at most). */
		expand?: Array<
			| 'worker'
			| 'worker.user'
			| 'worker.manager'
			| 'worker.legal_entity'
			| 'worker.employment_type'
			| 'worker.compensation'
			| 'worker.department'
			| 'worker.teams'
			| 'worker.level'
			| 'worker.job_function'
			| 'worker.custom_fields'
			| 'worker.business_partners'
			| 'job_code'
			| 'job_code.job_dimension'
			| 'job_code.work_location'
			| 'job_code.department'
			| 'job_code.pay_rate_exceptions'
			| 'job_pay_rate_exceptions'
			| 'job_pay_rate_exceptions.job_code'
		>;
		/** Sorts results by the listed fields. Append `asc` or `desc` to set the direction. When omitted, the endpoint's default ordering applies. */
		order_by?: Array<
			| 'id'
			| 'id asc'
			| 'id desc'
			| 'created_at'
			| 'created_at asc'
			| 'created_at desc'
			| 'updated_at'
			| 'updated_at asc'
			| 'updated_at desc'
		>;
		/** The maximum number of results to return. Defaults to 50. Maximum is 100. */
		limit?: number;
		/** The `next_cursor` of the previous page; send the same `filter` and `order_by`. */
		cursor?: string;
	};
	'jobAssignments.listChangeLog': {
		/** The unique identifier of the job assignment. */
		job_assignment_id: string;
		/** Related records to include in the answer (two levels at most, ten fields at most). */
		expand?: Array<
			| 'changed_by_worker'
			| 'changed_by_worker.user'
			| 'changed_by_worker.manager'
			| 'changed_by_worker.legal_entity'
			| 'changed_by_worker.employment_type'
			| 'changed_by_worker.compensation'
			| 'changed_by_worker.department'
			| 'changed_by_worker.teams'
			| 'changed_by_worker.level'
			| 'changed_by_worker.job_function'
			| 'changed_by_worker.custom_fields'
			| 'changed_by_worker.business_partners'
		>;
		/** Sorts results by the listed fields. Append `asc` or `desc` to set the direction. When omitted, the endpoint's default ordering applies. */
		order_by?: Array<'id' | 'id asc' | 'id desc'>;
		/** The maximum number of results to return. Defaults to 50. Maximum is 100. */
		limit?: number;
		/** The `next_cursor` of the previous page; send the same `filter` and `order_by`. */
		cursor?: string;
	};
	'jobAssignments.update': {
		/** ID of the resource to patch */
		id: string;
		/** Identifier of worker to whom job is assigned. */
		worker_id?: string;
		/** Identifier of job that is assigned to worker */
		job_code_id?: string;
		/** The pay rate for job assigned to worker. This can be different from the job's standard pay rate and can be overriden for a worker. */
		job_pay_rate?: number | null;
		/** This field is deprecated and will be removed in a future version, use the new effective_from field instead. */
		job_pay_rate_effective_from?: string | null;
		/** This field is deprecated and will be removed in a future version, use the new change_reason field instead. */
		job_pay_rate_change_reason?: string | null;
		/** Date and time the change becomes effective (ISO 8601 format, e.g., 2025-11-07T17:00:00.000+00:00); defaults to current time in UTC if not provided. job_pay_rate_effective_from is ignored if this field is provided. */
		effective_from?: string | null;
		/** Reason recorded on the change (e.g., the reason for scheduling an unassignment). */
		change_reason?: string | null;
	};
	'jobCodes.create': {
		/** The name of the job dimension. */
		name: string;
		/** The ID of the job dimension this job code belongs to. */
		job_dimension_id: string;
		/** The unique identifier of the job code in an outside system. */
		external_id?: string | null;
		/** The custom location of the job code. If using US Payroll, this location is used for tax calculation when a worker works at this job code. Writing a different address replaces the location and clears its cached coordinates. Rippling then geocodes the new address asynchronously. A replaced… */
		custom_location?: RipplingCustomLocationRequestInput | null;
		/** The pay rate for this job code. Only applicable if the associated job dimension includes the 'PAY_RATE' organizational attribute. */
		pay_rate?: number | null;
		/** Date and time the pay rate becomes effective (ISO 8601 format YYYY-MM-DDTHH:mm:ss.sssZ, e.g., 2025-11-07T17:00:00.000+00:00); defaults to current time in UTC if not provided. */
		pay_rate_effective_from?: string | null;
		/** Reason for setting, updating, or resetting the pay rate on this job code. */
		pay_rate_change_reason?: string | null;
		/** Whether this job code is archived. Set to true via PATCH to archive. Archiving is irreversible via this API. */
		is_archived?: boolean;
	};
	'jobCodes.delete': {
		/** ID of the resource to delete */
		id: string;
	};
	'jobCodes.get': {
		/** ID of the resource to return */
		id: string;
		/** Related records to include in the answer (two levels at most, ten fields at most). */
		expand?: Array<
			| 'job_dimension'
			| 'work_location'
			| 'department'
			| 'department.parent'
			| 'department.department_hierarchy'
			| 'pay_rate_exceptions'
			| 'pay_rate_exceptions.job_code'
		>;
	};
	'jobCodes.list': {
		/** A filter expression in Rippling's syntax: `field eq 'value'`, with `ne`, `gt`, `ge`, `lt`, `le`, `in ('a','b')` and `and`/`or` (dates as `YYYY-MM-DDTHH:MM:SS`, at most 64 nodes). Fields: job_dimension_id, group_id. */
		filter?: string;
		/** Related records to include in the answer (two levels at most, ten fields at most). */
		expand?: Array<
			| 'job_dimension'
			| 'work_location'
			| 'department'
			| 'department.parent'
			| 'department.department_hierarchy'
			| 'pay_rate_exceptions'
			| 'pay_rate_exceptions.job_code'
		>;
		/** Sorts results by the listed fields. Append `asc` or `desc` to set the direction. When omitted, the endpoint's default ordering applies. */
		order_by?: Array<
			| 'id'
			| 'id asc'
			| 'id desc'
			| 'created_at'
			| 'created_at asc'
			| 'created_at desc'
			| 'updated_at'
			| 'updated_at asc'
			| 'updated_at desc'
		>;
		/** The maximum number of results to return. Defaults to 50. Maximum is 100. */
		limit?: number;
		/** The `next_cursor` of the previous page; send the same `filter` and `order_by`. */
		cursor?: string;
	};
	'jobCodes.listChangeLog': {
		/** The unique identifier of the job code. */
		job_code_id: string;
		/** Related records to include in the answer (two levels at most, ten fields at most). */
		expand?: Array<
			| 'changed_by_worker'
			| 'changed_by_worker.user'
			| 'changed_by_worker.manager'
			| 'changed_by_worker.legal_entity'
			| 'changed_by_worker.employment_type'
			| 'changed_by_worker.compensation'
			| 'changed_by_worker.department'
			| 'changed_by_worker.teams'
			| 'changed_by_worker.level'
			| 'changed_by_worker.job_function'
			| 'changed_by_worker.custom_fields'
			| 'changed_by_worker.business_partners'
		>;
		/** Sorts results by the listed fields. Append `asc` or `desc` to set the direction. When omitted, the endpoint's default ordering applies. */
		order_by?: Array<'id' | 'id asc' | 'id desc'>;
		/** The maximum number of results to return. Defaults to 50. Maximum is 100. */
		limit?: number;
		/** The `next_cursor` of the previous page; send the same `filter` and `order_by`. */
		cursor?: string;
	};
	'jobCodes.update': {
		/** ID of the resource to patch */
		id: string;
		/** The name of the job dimension. */
		name?: string;
		/** The ID of the job dimension this job code belongs to. */
		job_dimension_id?: string;
		/** The unique identifier of the job code in an outside system. */
		external_id?: string | null;
		/** The custom location of the job code. If using US Payroll, this location is used for tax calculation when a worker works at this job code. Writing a different address replaces the location and clears its cached coordinates. Rippling then geocodes the new address asynchronously. A replaced… */
		custom_location?: RipplingCustomLocationRequestInput | null;
		/** The pay rate for this job code. Only applicable if the associated job dimension includes the 'PAY_RATE' organizational attribute. */
		pay_rate?: number | null;
		/** Date and time the pay rate becomes effective (ISO 8601 format YYYY-MM-DDTHH:mm:ss.sssZ, e.g., 2025-11-07T17:00:00.000+00:00); defaults to current time in UTC if not provided. */
		pay_rate_effective_from?: string | null;
		/** Reason for setting, updating, or resetting the pay rate on this job code. */
		pay_rate_change_reason?: string | null;
		/** Whether this job code is archived. Set to true via PATCH to archive. Archiving is irreversible via this API. */
		is_archived?: boolean;
	};
	'jobDimensions.create': {
		/** The name of the job dimension */
		name: string;
		/** The unique identifier of the job dimension in a third party system */
		external_id?: string | null;
		/** Whether the job dimension includes codes related to a custom location. Only one dimension can have this set to true. */
		includes_custom_location?: boolean;
		/** The roster type of the dimension. PER_DIMENSION means that there is a group on the dimension level and employees within that group have access to all job codes in the dimension. PER_JOB_CODE means that each job code has its own group. */
		roster_type?: 'PER_DIMENSION' | 'PER_JOB_CODE' | null;
		/** Organizational attributes associated with the job dimension. Only 'PAY_RATE' can be set or modified using POST or PATCH requests. */
		org_attribute_associations?: Array<
			'DEPARTMENT' | 'WORK_LOCATION' | 'PAY_RATE' | 'ENTITY'
		> | null;
	};
	'jobDimensions.delete': {
		/** ID of the resource to delete */
		id: string;
	};
	'jobDimensions.get': {
		/** ID of the resource to return */
		id: string;
	};
	'jobDimensions.list': {
		/** A filter expression in Rippling's syntax: `field eq 'value'`, with `ne`, `gt`, `ge`, `lt`, `le`, `in ('a','b')` and `and`/`or` (dates as `YYYY-MM-DDTHH:MM:SS`, at most 64 nodes). Fields: name. */
		filter?: string;
		/** Sorts results by the listed fields. Append `asc` or `desc` to set the direction. When omitted, the endpoint's default ordering applies. */
		order_by?: Array<
			| 'id'
			| 'id asc'
			| 'id desc'
			| 'created_at'
			| 'created_at asc'
			| 'created_at desc'
			| 'updated_at'
			| 'updated_at asc'
			| 'updated_at desc'
		>;
		/** The maximum number of results to return. Defaults to 50. Maximum is 100. */
		limit?: number;
		/** The `next_cursor` of the previous page; send the same `filter` and `order_by`. */
		cursor?: string;
	};
	'jobDimensions.update': {
		/** ID of the resource to patch */
		id: string;
		/** The name of the job dimension */
		name?: string;
		/** The unique identifier of the job dimension in a third party system */
		external_id?: string | null;
		/** Whether the job dimension includes codes related to a custom location. Only one dimension can have this set to true. */
		includes_custom_location?: boolean;
		/** The roster type of the dimension. PER_DIMENSION means that there is a group on the dimension level and employees within that group have access to all job codes in the dimension. PER_JOB_CODE means that each job code has its own group. */
		roster_type?: 'PER_DIMENSION' | 'PER_JOB_CODE' | null;
		/** Organizational attributes associated with the job dimension. Only 'PAY_RATE' can be set or modified using POST or PATCH requests. */
		org_attribute_associations?: Array<
			'DEPARTMENT' | 'WORK_LOCATION' | 'PAY_RATE' | 'ENTITY'
		> | null;
	};
	'jobFunctions.get': {
		/** ID of the resource to return */
		id: string;
	};
	'jobFunctions.list': {
		/** Sorts results by the listed fields. Append `asc` or `desc` to set the direction. When omitted, the endpoint's default ordering applies. */
		order_by?: Array<
			| 'id'
			| 'id asc'
			| 'id desc'
			| 'created_at'
			| 'created_at asc'
			| 'created_at desc'
			| 'updated_at'
			| 'updated_at asc'
			| 'updated_at desc'
		>;
		/** The maximum number of results to return. Defaults to 50. Maximum is 100. */
		limit?: number;
		/** The `next_cursor` of the previous page; send the same `filter` and `order_by`. */
		cursor?: string;
	};
	'jobPayRateExceptions.get': {
		/** ID of the resource to return */
		id: string;
		/** Related records to include in the answer (two levels at most, ten fields at most). */
		expand?: Array<
			| 'job_code'
			| 'job_code.job_dimension'
			| 'job_code.work_location'
			| 'job_code.department'
			| 'job_code.pay_rate_exceptions'
		>;
	};
	'jobPayRateExceptions.list': {
		/** A filter expression in Rippling's syntax: `field eq 'value'`, with `ne`, `gt`, `ge`, `lt`, `le`, `in ('a','b')` and `and`/`or` (dates as `YYYY-MM-DDTHH:MM:SS`, at most 64 nodes). Fields: job_code_id. */
		filter?: string;
		/** Related records to include in the answer (two levels at most, ten fields at most). */
		expand?: Array<
			| 'job_code'
			| 'job_code.job_dimension'
			| 'job_code.work_location'
			| 'job_code.department'
			| 'job_code.pay_rate_exceptions'
		>;
		/** Sorts results by the listed fields. Append `asc` or `desc` to set the direction. When omitted, the endpoint's default ordering applies. */
		order_by?: Array<
			| 'id'
			| 'id asc'
			| 'id desc'
			| 'created_at'
			| 'created_at asc'
			| 'created_at desc'
			| 'updated_at'
			| 'updated_at asc'
			| 'updated_at desc'
		>;
		/** The maximum number of results to return. Defaults to 50. Maximum is 100. */
		limit?: number;
		/** The `next_cursor` of the previous page; send the same `filter` and `order_by`. */
		cursor?: string;
	};
	'jobPayRateExceptions.listChangeLog': {
		/** The unique identifier of the job pay rate exception. */
		job_pay_rate_exception_id: string;
		/** Related records to include in the answer (two levels at most, ten fields at most). */
		expand?: Array<
			| 'changed_by_worker'
			| 'changed_by_worker.user'
			| 'changed_by_worker.manager'
			| 'changed_by_worker.legal_entity'
			| 'changed_by_worker.employment_type'
			| 'changed_by_worker.compensation'
			| 'changed_by_worker.department'
			| 'changed_by_worker.teams'
			| 'changed_by_worker.level'
			| 'changed_by_worker.job_function'
			| 'changed_by_worker.custom_fields'
			| 'changed_by_worker.business_partners'
		>;
		/** Sorts results by the listed fields. Append `asc` or `desc` to set the direction. When omitted, the endpoint's default ordering applies. */
		order_by?: Array<'id' | 'id asc' | 'id desc'>;
		/** The maximum number of results to return. Defaults to 50. Maximum is 100. */
		limit?: number;
		/** The `next_cursor` of the previous page; send the same `filter` and `order_by`. */
		cursor?: string;
	};
	'jobRequisitions.create': {
		/** Title/name of the job requisition */
		name: string;
		/** Customer-defined requisition ID. Auto-generated if not provided. */
		requisition_id?: string | null;
		/** Job requisition status (e.g., DRAFT, OPEN, CLOSED) */
		status?: string | null;
		/** Job description */
		description?: string | null;
		/** Internal employee title */
		title?: string | null;
		/** List of department IDs */
		departments?: Array<string>;
		/** List of team IDs */
		teams?: Array<string> | null;
		/** List of work location IDs */
		work_locations?: Array<string>;
		/** List of level IDs */
		levels?: Array<string> | null;
		/** Company employment type ID */
		employment_type_id?: string;
		/** Hiring manager role ID */
		hiring_manager_id?: string | null;
		/** Primary recruiter role ID */
		recruiter_id?: string | null;
		/** List of secondary recruiter role IDs */
		secondary_recruiters?: Array<string> | null;
		/** Sourcer role ID */
		sourcer_id?: string | null;
		/** Coordinator role ID */
		coordinator_id?: string | null;
		/** Salary type */
		salary_type?: string | null;
		/** Salary unit (HOUR, DAY, WEEK, MONTH, YEAR, PAY_PERIOD) */
		salary_unit?: string | null;
		/** Salary amount per unit */
		salary_per_unit?: number | null;
		/** Salary range lower bound */
		salary_per_unit_low?: number | null;
		/** Salary range upper bound */
		salary_per_unit_high?: number | null;
		/** Salary currency code */
		salary_currency?: string | null;
		/** Target close date */
		target_close?: string | null;
		/** Target employee start date */
		target_employee_start_date?: string | null;
		/** Whether this is an evergreen requisition */
		is_evergreen?: boolean | null;
		/** Whether this requisition is confidential */
		confidential?: boolean | null;
		/** List of role IDs allowed to view confidential requisition */
		confidential_whitelist?: Array<string> | null;
		/** Whether to default to private invites */
		default_private_invites?: boolean | null;
		/** Pipeline plan ID to use for this requisition */
		pipeline_plan_id?: string | null;
	};
	'jobRequisitions.get': {
		/** ID of the resource to return */
		id: string;
	};
	'jobRequisitions.list': {
		/** A filter expression in Rippling's syntax: `field eq 'value'`, with `ne`, `gt`, `ge`, `lt`, `le`, `in ('a','b')` and `and`/`or` (dates as `YYYY-MM-DDTHH:MM:SS`, at most 64 nodes). Fields: requisition_id, created_at. */
		filter?: string;
		/** Sorts results by the listed fields. Append `asc` or `desc` to set the direction. When omitted, the endpoint's default ordering applies. */
		order_by?: Array<
			| 'id'
			| 'id asc'
			| 'id desc'
			| 'created_at'
			| 'created_at asc'
			| 'created_at desc'
			| 'updated_at'
			| 'updated_at asc'
			| 'updated_at desc'
		>;
		/** The maximum number of results to return. Defaults to 50. Maximum is 100. */
		limit?: number;
		/** The `next_cursor` of the previous page; send the same `filter` and `order_by`. */
		cursor?: string;
	};
	'kioskBadges.create': {
		/** The ID associated with the badge. Not to be confused with the record's ID. */
		badge_id: string;
		/** The ID of the worker associated with the badge. */
		worker_id?: string;
		/** The employee number of the worker associated with the badge. */
		worker_number?: number | null;
		/** Whether this badge can be used with the Kiosk app. */
		is_enabled?: boolean | null;
	};
	'kioskBadges.delete': {
		/** ID of the resource to delete */
		id: string;
	};
	'kioskBadges.get': {
		/** ID of the resource to return */
		id: string;
		/** Related records to include in the answer (two levels at most, ten fields at most). */
		expand?: Array<
			| 'worker'
			| 'worker.user'
			| 'worker.manager'
			| 'worker.legal_entity'
			| 'worker.employment_type'
			| 'worker.compensation'
			| 'worker.department'
			| 'worker.teams'
			| 'worker.level'
			| 'worker.job_function'
			| 'worker.custom_fields'
			| 'worker.business_partners'
		>;
	};
	'kioskBadges.list': {
		/** A filter expression in Rippling's syntax: `field eq 'value'`, with `ne`, `gt`, `ge`, `lt`, `le`, `in ('a','b')` and `and`/`or` (dates as `YYYY-MM-DDTHH:MM:SS`, at most 64 nodes). Fields: badge_id. */
		filter?: string;
		/** Related records to include in the answer (two levels at most, ten fields at most). */
		expand?: Array<
			| 'worker'
			| 'worker.user'
			| 'worker.manager'
			| 'worker.legal_entity'
			| 'worker.employment_type'
			| 'worker.compensation'
			| 'worker.department'
			| 'worker.teams'
			| 'worker.level'
			| 'worker.job_function'
			| 'worker.custom_fields'
			| 'worker.business_partners'
		>;
		/** Sorts results by the listed fields. Append `asc` or `desc` to set the direction. When omitted, the endpoint's default ordering applies. */
		order_by?: Array<
			| 'id'
			| 'id asc'
			| 'id desc'
			| 'created_at'
			| 'created_at asc'
			| 'created_at desc'
			| 'updated_at'
			| 'updated_at asc'
			| 'updated_at desc'
		>;
		/** The maximum number of results to return. Defaults to 50. Maximum is 100. */
		limit?: number;
		/** The `next_cursor` of the previous page; send the same `filter` and `order_by`. */
		cursor?: string;
	};
	'kioskBadges.update': {
		/** ID of the resource to patch */
		id: string;
		/** The ID associated with the badge. Not to be confused with the record's ID. */
		badge_id?: string;
		/** The ID of the worker associated with the badge. */
		worker_id?: string;
		/** The employee number of the worker associated with the badge. */
		worker_number?: number | null;
		/** Whether this badge can be used with the Kiosk app. */
		is_enabled?: boolean | null;
	};
	'leaveAccruals.create': {
		/** The ID of the worker for whom the accrual is for */
		worker_id: string;
		/** The ID of the worker who granted this accrual. This is typically the Time Off admin. */
		grantor_id: string;
		/** The company leave type ID associated with this accrual */
		leave_type_id: string;
		/** The date when this accrual becomes effective */
		accrual_date: string;
		/** The number of hours accrued. It can be negative for deductions. This is applicable if the policy tracks in hours. */
		num_hours?: number | null;
		/** The number of days accrued. It can be negative for deductions. This is applicable if the policy tracks in days. */
		num_days?: number | null;
		/** The monetary value of this accrual (for policies with monetary tracking) */
		monetary_amount_accrued?: number | null;
		/** The date when this accrual expires (if applicable) */
		expiration_date?: string | null;
		/** The comment for this accrual. This is required if the leave policy requires a comment on accruals. */
		comment?: string | null;
	};
	'leaveAccruals.get': {
		/** ID of the resource to return */
		id: string;
		/** Related records to include in the answer (two levels at most, ten fields at most). */
		expand?: Array<
			| 'worker'
			| 'worker.user'
			| 'worker.manager'
			| 'worker.legal_entity'
			| 'worker.employment_type'
			| 'worker.compensation'
			| 'worker.department'
			| 'worker.teams'
			| 'worker.level'
			| 'worker.job_function'
			| 'worker.custom_fields'
			| 'worker.business_partners'
			| 'grantor'
			| 'grantor.user'
			| 'grantor.manager'
			| 'grantor.legal_entity'
			| 'grantor.employment_type'
			| 'grantor.compensation'
			| 'grantor.department'
			| 'grantor.teams'
			| 'grantor.level'
			| 'grantor.job_function'
			| 'grantor.custom_fields'
			| 'grantor.business_partners'
		>;
	};
	'leaveAccruals.list': {
		/** A filter expression in Rippling's syntax: `field eq 'value'`, with `ne`, `gt`, `ge`, `lt`, `le`, `in ('a','b')` and `and`/`or` (dates as `YYYY-MM-DDTHH:MM:SS`, at most 64 nodes). Fields: worker_id, leave_type_id, accrual_date. */
		filter?: string;
		/** Related records to include in the answer (two levels at most, ten fields at most). */
		expand?: Array<
			| 'worker'
			| 'worker.user'
			| 'worker.manager'
			| 'worker.legal_entity'
			| 'worker.employment_type'
			| 'worker.compensation'
			| 'worker.department'
			| 'worker.teams'
			| 'worker.level'
			| 'worker.job_function'
			| 'worker.custom_fields'
			| 'worker.business_partners'
			| 'grantor'
			| 'grantor.user'
			| 'grantor.manager'
			| 'grantor.legal_entity'
			| 'grantor.employment_type'
			| 'grantor.compensation'
			| 'grantor.department'
			| 'grantor.teams'
			| 'grantor.level'
			| 'grantor.job_function'
			| 'grantor.custom_fields'
			| 'grantor.business_partners'
		>;
		/** Sorts results by the listed fields. Append `asc` or `desc` to set the direction. When omitted, the endpoint's default ordering applies. */
		order_by?: Array<
			| 'id'
			| 'id asc'
			| 'id desc'
			| 'created_at'
			| 'created_at asc'
			| 'created_at desc'
			| 'updated_at'
			| 'updated_at asc'
			| 'updated_at desc'
			| 'accrual_date'
			| 'accrual_date asc'
			| 'accrual_date desc'
			| 'expiration_date'
			| 'expiration_date asc'
			| 'expiration_date desc'
		>;
		/** The maximum number of results to return. Defaults to 50. Maximum is 100. */
		limit?: number;
		/** The `next_cursor` of the previous page; send the same `filter` and `order_by`. */
		cursor?: string;
	};
	'leaveBalances.get': {
		/** ID of the resource to return */
		id: string;
		/** Related records to include in the answer (two levels at most, ten fields at most). */
		expand?: Array<
			| 'worker'
			| 'worker.user'
			| 'worker.manager'
			| 'worker.legal_entity'
			| 'worker.employment_type'
			| 'worker.compensation'
			| 'worker.department'
			| 'worker.teams'
			| 'worker.level'
			| 'worker.job_function'
			| 'worker.custom_fields'
			| 'worker.business_partners'
			| 'leave_type'
		>;
	};
	'leaveBalances.list': {
		/** A filter expression in Rippling's syntax: `field eq 'value'`, with `ne`, `gt`, `ge`, `lt`, `le`, `in ('a','b')` and `and`/`or` (dates as `YYYY-MM-DDTHH:MM:SS`, at most 64 nodes). Fields: worker_id, leave_type_id. */
		filter?: string;
		/** Related records to include in the answer (two levels at most, ten fields at most). */
		expand?: Array<
			| 'worker'
			| 'worker.user'
			| 'worker.manager'
			| 'worker.legal_entity'
			| 'worker.employment_type'
			| 'worker.compensation'
			| 'worker.department'
			| 'worker.teams'
			| 'worker.level'
			| 'worker.job_function'
			| 'worker.custom_fields'
			| 'worker.business_partners'
			| 'leave_type'
		>;
		/** Sorts results by the listed fields. Append `asc` or `desc` to set the direction. When omitted, the endpoint's default ordering applies. */
		order_by?: Array<
			| 'id'
			| 'id asc'
			| 'id desc'
			| 'created_at'
			| 'created_at asc'
			| 'created_at desc'
			| 'updated_at'
			| 'updated_at asc'
			| 'updated_at desc'
		>;
		/** The maximum number of results to return. Defaults to 50. Maximum is 100. */
		limit?: number;
		/** The `next_cursor` of the previous page; send the same `filter` and `order_by`. */
		cursor?: string;
	};
	'leaveRequests.create': {
		/** The ID of the worker associated with the leave request. */
		worker_id: string;
		/** The ID of the worker who requested the leave request. */
		requester_id?: string;
		/** The status of the leave request. */
		status: 'PENDING' | 'APPROVED' | 'REJECTED' | 'CANCELED';
		/** The start date of the leave request. */
		start_date: string;
		/** The start time of the leave request. */
		start_time?: string | null;
		/** The end date of the leave request. */
		end_date: string;
		/** The end time of the leave request. */
		end_time?: string | null;
		/** The number of hours to take off on the start date. */
		start_date_custom_hours?: number | null;
		/** The number of hours to take off on the end date. */
		end_date_custom_hours?: number | null;
		/** The comments associated with the leave request. */
		comments?: string | null;
		/** The ID of the leave policy associated with the leave request, either leave_policy_id or leave_type_id must be provided. */
		leave_policy_id?: string;
		/** The ID of the leave type associated with the leave request, either leave_policy_id or leave_type_id must be provided. */
		leave_type_id?: string;
		/** The ID of the leave event associated with the leave request, if any. */
		leave_event_id?: string;
		/** The reason for the leave request. */
		reason_for_leave?: string | null;
		/** The ID of the worker who reviewed the leave request. */
		reviewer_id?: string | null;
		/** The timestamp of when the leave request was reviewed. */
		reviewed_at?: string | null;
	};
	'leaveRequests.get': {
		/** ID of the resource to return */
		id: string;
		/** Related records to include in the answer (two levels at most, ten fields at most). */
		expand?: Array<
			| 'worker'
			| 'worker.user'
			| 'worker.manager'
			| 'worker.legal_entity'
			| 'worker.employment_type'
			| 'worker.compensation'
			| 'worker.department'
			| 'worker.teams'
			| 'worker.level'
			| 'worker.job_function'
			| 'worker.custom_fields'
			| 'worker.business_partners'
			| 'requester'
			| 'requester.user'
			| 'requester.manager'
			| 'requester.legal_entity'
			| 'requester.employment_type'
			| 'requester.compensation'
			| 'requester.department'
			| 'requester.teams'
			| 'requester.level'
			| 'requester.job_function'
			| 'requester.custom_fields'
			| 'requester.business_partners'
			| 'leave_type'
			| 'reviewer'
			| 'reviewer.user'
			| 'reviewer.manager'
			| 'reviewer.legal_entity'
			| 'reviewer.employment_type'
			| 'reviewer.compensation'
			| 'reviewer.department'
			| 'reviewer.teams'
			| 'reviewer.level'
			| 'reviewer.job_function'
			| 'reviewer.custom_fields'
			| 'reviewer.business_partners'
		>;
	};
	'leaveRequests.list': {
		/** A filter expression in Rippling's syntax: `field eq 'value'`, with `ne`, `gt`, `ge`, `lt`, `le`, `in ('a','b')` and `and`/`or` (dates as `YYYY-MM-DDTHH:MM:SS`, at most 64 nodes). Fields: worker_id, requester_id, reviewer_id, status, leave_policy_id, leave_type_id, start_date, end_date. */
		filter?: string;
		/** Related records to include in the answer (two levels at most, ten fields at most). */
		expand?: Array<
			| 'worker'
			| 'worker.user'
			| 'worker.manager'
			| 'worker.legal_entity'
			| 'worker.employment_type'
			| 'worker.compensation'
			| 'worker.department'
			| 'worker.teams'
			| 'worker.level'
			| 'worker.job_function'
			| 'worker.custom_fields'
			| 'worker.business_partners'
			| 'requester'
			| 'requester.user'
			| 'requester.manager'
			| 'requester.legal_entity'
			| 'requester.employment_type'
			| 'requester.compensation'
			| 'requester.department'
			| 'requester.teams'
			| 'requester.level'
			| 'requester.job_function'
			| 'requester.custom_fields'
			| 'requester.business_partners'
			| 'leave_type'
			| 'reviewer'
			| 'reviewer.user'
			| 'reviewer.manager'
			| 'reviewer.legal_entity'
			| 'reviewer.employment_type'
			| 'reviewer.compensation'
			| 'reviewer.department'
			| 'reviewer.teams'
			| 'reviewer.level'
			| 'reviewer.job_function'
			| 'reviewer.custom_fields'
			| 'reviewer.business_partners'
		>;
		/** Sorts results by the listed fields. Append `asc` or `desc` to set the direction. When omitted, the endpoint's default ordering applies. */
		order_by?: Array<
			| 'id'
			| 'id asc'
			| 'id desc'
			| 'created_at'
			| 'created_at asc'
			| 'created_at desc'
			| 'updated_at'
			| 'updated_at asc'
			| 'updated_at desc'
		>;
		/** The maximum number of results to return. Defaults to 50. Maximum is 100. */
		limit?: number;
		/** The `next_cursor` of the previous page; send the same `filter` and `order_by`. */
		cursor?: string;
	};
	'leaveRequests.update': {
		/** ID of the resource to patch */
		id: string;
		/** The status of the leave request. */
		status?: 'PENDING' | 'APPROVED' | 'REJECTED' | 'CANCELED';
		/** The start date of the leave request. */
		start_date?: string;
		/** The start time of the leave request. */
		start_time?: string | null;
		/** The end date of the leave request. */
		end_date?: string;
		/** The end time of the leave request. */
		end_time?: string | null;
		/** The number of hours to take off on the start date. */
		start_date_custom_hours?: number | null;
		/** The number of hours to take off on the end date. */
		end_date_custom_hours?: number | null;
		/** The comments associated with the leave request. */
		comments?: string | null;
		/** The ID of the leave policy associated with the leave request, either leave_policy_id or leave_type_id must be provided. */
		leave_policy_id?: string;
		/** The ID of the leave type associated with the leave request, either leave_policy_id or leave_type_id must be provided. */
		leave_type_id?: string;
		/** The ID of the leave event associated with the leave request, if any. */
		leave_event_id?: string;
		/** The reason for the leave request. */
		reason_for_leave?: string | null;
	};
	'leaveTypes.get': {
		/** ID of the resource to return */
		id: string;
	};
	'leaveTypes.list': {
		/** A filter expression in Rippling's syntax: `field eq 'value'`, with `ne`, `gt`, `ge`, `lt`, `le`, `in ('a','b')` and `and`/`or` (dates as `YYYY-MM-DDTHH:MM:SS`, at most 64 nodes). Fields: name. */
		filter?: string;
		/** Sorts results by the listed fields. Append `asc` or `desc` to set the direction. When omitted, the endpoint's default ordering applies. */
		order_by?: Array<
			| 'id'
			| 'id asc'
			| 'id desc'
			| 'created_at'
			| 'created_at asc'
			| 'created_at desc'
			| 'updated_at'
			| 'updated_at asc'
			| 'updated_at desc'
		>;
		/** The maximum number of results to return. Defaults to 50. Maximum is 100. */
		limit?: number;
		/** The `next_cursor` of the previous page; send the same `filter` and `order_by`. */
		cursor?: string;
	};
	'legalEntities.get': {
		/** ID of the resource to return */
		id: string;
		/** Related records to include in the answer (two levels at most, ten fields at most). */
		expand?: Array<
			| 'parent'
			| 'parent.parent'
			| 'parent.company'
			| 'company'
			| 'company.parent_legal_entity'
			| 'company.legal_entities'
		>;
	};
	'legalEntities.list': {
		/** Related records to include in the answer (two levels at most, ten fields at most). */
		expand?: Array<
			| 'parent'
			| 'parent.parent'
			| 'parent.company'
			| 'company'
			| 'company.parent_legal_entity'
			| 'company.legal_entities'
		>;
		/** Sorts results by the listed fields. Append `asc` or `desc` to set the direction. When omitted, the endpoint's default ordering applies. */
		order_by?: Array<
			| 'id'
			| 'id asc'
			| 'id desc'
			| 'created_at'
			| 'created_at asc'
			| 'created_at desc'
			| 'updated_at'
			| 'updated_at asc'
			| 'updated_at desc'
		>;
		/** The maximum number of results to return. Defaults to 50. Maximum is 100. */
		limit?: number;
		/** The `next_cursor` of the previous page; send the same `filter` and `order_by`. */
		cursor?: string;
	};
	'levels.create': {
		/** The name of the level. Must be unique within the company or organization. */
		name: string;
		/** Global level is used to track the seniority of levels. The higher up a level is placed on the page, the more senior and higher-ranked the level. Global level is used in workflows, policies, and reports that use the level attribute (e.g., you can use Level Lookup to set up a workflow that… */
		global_level?: number;
		/** The description of the level. */
		description?: string | null;
		/** The scope of responsibilities for the level. */
		scope_of_responsibilities?: string | null;
		/** The experience requirements for the level. */
		experience_requirements?: string | null;
		/** The track associated with the level. Required during creation. Include global_level when changing it. */
		track_id: string;
	};
	'levels.delete': {
		/** ID of the resource to delete */
		id: string;
	};
	'levels.get': {
		/** ID of the resource to return */
		id: string;
		/** Related records to include in the answer (two levels at most, ten fields at most). */
		expand?: Array<'parent' | 'parent.parent' | 'parent.track' | 'track'>;
	};
	'levels.list': {
		/** Related records to include in the answer (two levels at most, ten fields at most). */
		expand?: Array<'parent' | 'parent.parent' | 'parent.track' | 'track'>;
		/** Sorts results by the listed fields. Append `asc` or `desc` to set the direction. When omitted, the endpoint's default ordering applies. */
		order_by?: Array<
			| 'id'
			| 'id asc'
			| 'id desc'
			| 'created_at'
			| 'created_at asc'
			| 'created_at desc'
			| 'updated_at'
			| 'updated_at asc'
			| 'updated_at desc'
		>;
		/** The maximum number of results to return. Defaults to 50. Maximum is 100. */
		limit?: number;
		/** The `next_cursor` of the previous page; send the same `filter` and `order_by`. */
		cursor?: string;
	};
	'levels.update': {
		/** ID of the resource to patch */
		id: string;
		/** The name of the level. Must be unique within the company or organization. */
		name?: string;
		/** Global level is used to track the seniority of levels. The higher up a level is placed on the page, the more senior and higher-ranked the level. Global level is used in workflows, policies, and reports that use the level attribute (e.g., you can use Level Lookup to set up a workflow that… */
		global_level?: number;
		/** The description of the level. */
		description?: string | null;
		/** The scope of responsibilities for the level. */
		scope_of_responsibilities?: string | null;
		/** The experience requirements for the level. */
		experience_requirements?: string | null;
		/** The track associated with the level. Required during creation. Include global_level when changing it. */
		track_id?: string;
	};
	'locationFactors.get': {
		/** ID of the resource to return */
		id: string;
	};
	'locationFactors.list': {
		/** Sorts results by the listed fields. Append `asc` or `desc` to set the direction. When omitted, the endpoint's default ordering applies. */
		order_by?: Array<
			| 'id'
			| 'id asc'
			| 'id desc'
			| 'created_at'
			| 'created_at asc'
			| 'created_at desc'
			| 'updated_at'
			| 'updated_at asc'
			| 'updated_at desc'
		>;
		/** The maximum number of results to return. Defaults to 50. Maximum is 100. */
		limit?: number;
		/** The `next_cursor` of the previous page; send the same `filter` and `order_by`. */
		cursor?: string;
	};
	'mcpListings.createLogoUpload': {
		/** The unique identifier of the resource. */
		id: string;
		/** The MIME type of the logo file to upload. */
		content_type: 'image/png' | 'image/jpeg' | 'image/svg+xml';
		/** The basename of the logo file, up to 255 characters. The extension must match the MIME type. */
		attachment_name: string;
	};
	'mcpListings.deleteDraft': {
		/** The unique identifier of the resource. */
		id: string;
	};
	'mcpListings.updateConfiguration': {
		/** The unique identifier of the resource. */
		id: string;
		/** The `mcp_configuration.revision` value returned by `GET /listing/{id}/`. */
		revision: number;
		/** The MCP configuration fields to change. Omitted fields keep their current values. */
		mcp_configuration: {
			/** Listing and logo changes. */
			listing?: {
				/** The server name shown in the catalog. */
				display_name?: string | null;
				/** The URL slug for the listing. */
				slug?: string | null;
				/** The server description shown in the catalog. */
				description?: string | null;
				/** The MCP catalog category. */
				category?:
					| 'ai'
					| 'business_operations'
					| 'dev_tools'
					| 'finance'
					| 'hr'
					| 'productivity'
					| 'sales_marketing'
					| 'other'
					| 'unknown'
					| null;
				/** Attach the logo using the URLs returned by the logo upload endpoint. */
				logo?: {
					/** The uploaded logo filename. */
					name?: string | null;
					/** The MIME type of the uploaded logo. */
					type?: 'image/png' | 'image/jpeg' | 'image/svg+xml' | null;
					/** The stored logo URL. */
					url?: string | null;
					/** The signed preview value returned by the logo upload endpoint. */
					preview_url?: string | null;
				} | null;
				/** Whether the server is publicly available. */
				publicly_available?: boolean | null;
				/** URLs where the server is also listed. */
				other_marketplace_urls?: Array<string>;
			} | null;
			/** Publisher and private review contact changes. */
			publisher?: {
				/** The publisher name shown in the catalog. */
				company_name?: string | null;
				/** The publisher website URL. */
				publisher_website_url?: string | null;
				/** The server documentation URL. */
				documentation_url?: string | null;
				/** The email address or URL for customer support. */
				support_contact?: string | null;
				/** The server privacy policy URL. */
				privacy_policy_url?: string | null;
				/** The server terms of service URL. */
				terms_of_service_url?: string | null;
				/** The publisher's privacy policy attestations. */
				privacy_policy_coverage?: RipplingMCPListingPrivacyCoverageDTOInput | null;
				/** The private contact used for listing review. */
				primary_contact?: {
					/** The name of the private contact for listing review. */
					name?: string | null;
					/** The email address of the private contact for listing review. */
					email?: string | null;
				} | null;
			} | null;
			/** Remote server URL, capabilities, and authentication details. */
			server?: RipplingMCPListingServerDTOInput | null;
			/** Review attestations and private test instructions. */
			verification?: {
				/** The Rippling Gateway URL supplied for review. */
				rippling_gateway_url?: string | null;
				/** Whether the publisher owns the APIs used by the server. */
				owns_underlying_apis?: boolean | null;
				/** Whether the publisher agrees to the change management requirements. */
				accepts_change_management?: boolean | null;
				/** Whether the publisher authorizes security testing. */
				authorizes_security_testing?: boolean | null;
				/** Private instructions for reviewers to set up and test the server. */
				test_setup_instructions?: string | null;
			} | null;
		};
	};
	'mcpListings.verifyDomain': {
		/** The unique identifier of the resource. */
		id: string;
	};
	'objectCategories.create': {
		/** The name of the category. */
		name?: string;
		/** A description of the category. */
		description?: string;
	};
	'objectCategories.delete': {
		/** The unique identifier of the object category. */
		id: string;
	};
	'objectCategories.get': {
		/** The unique identifier of the object category. */
		id: string;
	};
	'objectCategories.list': {
		/** The maximum number of results to return. Defaults to 50. Maximum is 100. */
		limit?: number;
		/** The `next_cursor` of the previous page; send the same `filter` and `order_by`. */
		cursor?: string;
	};
	'objectCategories.update': {
		/** The unique identifier of the object category. */
		id: string;
		/** The name of the category. */
		name?: string;
		/** A description of the category. */
		description?: string;
	};
	'objectSchemas.describe': {
		/** RQL model name from `GET /schemas/catalog/Model__on/records/`. Describes schema, including custom models. */
		model_rql_name: string;
		/** Related records to include in the answer (two levels at most, ten fields at most). */
		expand?: Array<'fields' | 'fields.choices' | 'back_references'>;
	};
	'objectSchemas.getRecord': {
		/** Canonical RQL catalog model name; use `/schemas/` for columns and sortable fields. */
		catalog:
			| 'Model__on'
			| 'Field__on'
			| 'Choice__on'
			| 'Category__on'
			| 'Module__on';
		/** Use the returned row `id` unchanged, URL-encoded, for all five catalogs. Models use RQL names (`Department`); fields and choices use composite IDs; categories use namespaced IDs (`static:company`); modules use their returned IDs. Catalog storage primary keys are not alternative URL identifiers. */
		record_id: string;
		/** Related records to include in the answer (two levels at most, ten fields at most). */
		expand?: Array<'back_references' | 'choices' | 'fields' | 'models'>;
	};
	'objectSchemas.list': Record<string, never>;
	'objectSchemas.listRecords': {
		/** Canonical RQL catalog model name; use `/schemas/` for columns and sortable fields. */
		catalog:
			| 'Model__on'
			| 'Field__on'
			| 'Choice__on'
			| 'Category__on'
			| 'Module__on';
		/** Related records to include in the answer (two levels at most, ten fields at most). */
		expand?: Array<'back_references' | 'choices' | 'fields' | 'models'>;
		/** Maximum rows per page. */
		limit?: number;
		/** The `next_cursor` of the previous page; send the same `filter` and `order_by`. */
		cursor?: string;
		/** One non-null text column, optionally followed by `asc` or `desc`; default `id asc`. `Model__on`: `id, display_name, description, rql_name`; `Field__on`: `id, display_name, description, rql_name`; `Choice__on`: `id, value, label`; `Category__on`: `id, slug, display_name`; `Module__on`: `id,… */
		order_by?: string;
		/** A filter expression in Rippling's syntax: `field eq 'value'`, with `ne`, `gt`, `ge`, `lt`, `le`, `in ('a','b')` and `and`/`or` (dates as `YYYY-MM-DDTHH:MM:SS`, at most 64 nodes). */
		filter?: string;
	};
	'reimbursements.downloadFile': {
		/** ID of the resource to return */
		id: string;
		/** Which file of `attachments`, from 0 (the first). Omit it for the receipt. */
		attachment_index?: number;
	};
	'reimbursements.get': {
		/** ID of the resource to return */
		id: string;
		/** Related records to include in the answer (two levels at most, ten fields at most). */
		expand?: Array<
			| 'worker'
			| 'worker.user'
			| 'worker.manager'
			| 'worker.legal_entity'
			| 'worker.employment_type'
			| 'worker.compensation'
			| 'worker.department'
			| 'worker.teams'
			| 'worker.level'
			| 'worker.job_function'
			| 'worker.custom_fields'
			| 'worker.business_partners'
			| 'vendor'
			| 'mileage_rate'
			| 'per_diem_rate'
		>;
	};
	'reimbursements.list': {
		/** A filter expression in Rippling's syntax: `field eq 'value'`, with `ne`, `gt`, `ge`, `lt`, `le`, `in ('a','b')` and `and`/`or` (dates as `YYYY-MM-DDTHH:MM:SS`, at most 64 nodes). Fields: worker_id, entity_id, vendor_id, transaction_date, transaction_type. */
		filter?: string;
		/** Related records to include in the answer (two levels at most, ten fields at most). */
		expand?: Array<
			| 'worker'
			| 'worker.user'
			| 'worker.manager'
			| 'worker.legal_entity'
			| 'worker.employment_type'
			| 'worker.compensation'
			| 'worker.department'
			| 'worker.teams'
			| 'worker.level'
			| 'worker.job_function'
			| 'worker.custom_fields'
			| 'worker.business_partners'
			| 'vendor'
			| 'mileage_rate'
			| 'per_diem_rate'
		>;
		/** Sorts results by the listed fields. Append `asc` or `desc` to set the direction. When omitted, the endpoint's default ordering applies. */
		order_by?: Array<
			| 'id'
			| 'id asc'
			| 'id desc'
			| 'created_at'
			| 'created_at asc'
			| 'created_at desc'
			| 'updated_at'
			| 'updated_at asc'
			| 'updated_at desc'
			| 'transaction_date'
			| 'transaction_date asc'
			| 'transaction_date desc'
		>;
		/** The maximum number of results to return. Defaults to 50. Maximum is 100. */
		limit?: number;
		/** The `next_cursor` of the previous page; send the same `filter` and `order_by`. */
		cursor?: string;
	};
	'reimbursements.update': {
		/** ID of the resource to patch */
		id: string;
		/** Category splits of the transaction amount. Updates replace the entire list. `amount` and `tax_amount` are decimal strings in the merchant currency. The sum of `amount` values must match the transaction's merchant amount. */
		line_items?: Array<RipplingLineItemUpdateInput>;
	};
	'reimbursements.uploadAttachment': {
		/** The unique identifier of the resource. */
		id: string;
		/** The file to attach, up to 10 MB. Any type except executables and scripts. The type is detected from the file's contents. */
		file: FileInput;
	};
	'reimbursements.uploadReceipt': {
		/** The unique identifier of the resource. */
		id: string;
		/** The receipt file: PDF, JPEG, PNG, or BMP, up to 10 MB. The type is detected from the file's contents. */
		file: FileInput;
	};
	'scheduledJobAssignments.delete': {
		/** ID of the resource to delete */
		id: string;
	};
	'scheduledJobAssignments.get': {
		/** ID of the resource to return */
		id: string;
	};
	'scheduledJobAssignments.list': {
		/** Sorts results by the listed fields. Append `asc` or `desc` to set the direction. When omitted, the endpoint's default ordering applies. */
		order_by?: Array<
			| 'id'
			| 'id asc'
			| 'id desc'
			| 'created_at'
			| 'created_at asc'
			| 'created_at desc'
			| 'updated_at'
			| 'updated_at asc'
			| 'updated_at desc'
			| 'effective_from'
			| 'effective_from asc'
			| 'effective_from desc'
		>;
		/** The maximum number of results to return. Defaults to 50. Maximum is 100. */
		limit?: number;
		/** The `next_cursor` of the previous page; send the same `filter` and `order_by`. */
		cursor?: string;
	};
	'schedules.create': {
		/** The name of the schedule. */
		name?: string;
		/** The IDs of the managers of the schedule. */
		managers_id?: Array<string> | null;
		/** The IDs of the observers of the schedule. */
		observers_id?: Array<string> | null;
		/** The IDs of the members of the schedule. */
		members_id?: Array<string> | null;
		/** The settings of the schedule. */
		settings?: {
			/** The IANA timezone identifier for the schedule (e.g., 'America/New_York'). Accepted values are defined by the tz database, listed here: https://en.wikipedia.org/wiki/List_of_tz_database_time_zones */
			timezone?: string | null;
		} | null;
	};
	'schedules.get': {
		/** ID of the resource to return */
		id: string;
		/** Related records to include in the answer (two levels at most, ten fields at most). */
		expand?: Array<
			| 'managers'
			| 'managers.user'
			| 'managers.manager'
			| 'managers.legal_entity'
			| 'managers.employment_type'
			| 'managers.compensation'
			| 'managers.department'
			| 'managers.teams'
			| 'managers.level'
			| 'managers.job_function'
			| 'managers.custom_fields'
			| 'managers.business_partners'
			| 'observers'
			| 'observers.user'
			| 'observers.manager'
			| 'observers.legal_entity'
			| 'observers.employment_type'
			| 'observers.compensation'
			| 'observers.department'
			| 'observers.teams'
			| 'observers.level'
			| 'observers.job_function'
			| 'observers.custom_fields'
			| 'observers.business_partners'
			| 'members'
			| 'members.user'
			| 'members.manager'
			| 'members.legal_entity'
			| 'members.employment_type'
			| 'members.compensation'
			| 'members.department'
			| 'members.teams'
			| 'members.level'
			| 'members.job_function'
			| 'members.custom_fields'
			| 'members.business_partners'
		>;
	};
	'schedules.list': {
		/** Related records to include in the answer (two levels at most, ten fields at most). */
		expand?: Array<
			| 'managers'
			| 'managers.user'
			| 'managers.manager'
			| 'managers.legal_entity'
			| 'managers.employment_type'
			| 'managers.compensation'
			| 'managers.department'
			| 'managers.teams'
			| 'managers.level'
			| 'managers.job_function'
			| 'managers.custom_fields'
			| 'managers.business_partners'
			| 'observers'
			| 'observers.user'
			| 'observers.manager'
			| 'observers.legal_entity'
			| 'observers.employment_type'
			| 'observers.compensation'
			| 'observers.department'
			| 'observers.teams'
			| 'observers.level'
			| 'observers.job_function'
			| 'observers.custom_fields'
			| 'observers.business_partners'
			| 'members'
			| 'members.user'
			| 'members.manager'
			| 'members.legal_entity'
			| 'members.employment_type'
			| 'members.compensation'
			| 'members.department'
			| 'members.teams'
			| 'members.level'
			| 'members.job_function'
			| 'members.custom_fields'
			| 'members.business_partners'
		>;
		/** Sorts results by the listed fields. Append `asc` or `desc` to set the direction. When omitted, the endpoint's default ordering applies. */
		order_by?: Array<
			| 'id'
			| 'id asc'
			| 'id desc'
			| 'created_at'
			| 'created_at asc'
			| 'created_at desc'
			| 'updated_at'
			| 'updated_at asc'
			| 'updated_at desc'
		>;
		/** The maximum number of results to return. Defaults to 50. Maximum is 100. */
		limit?: number;
		/** The `next_cursor` of the previous page; send the same `filter` and `order_by`. */
		cursor?: string;
	};
	'schedules.update': {
		/** ID of the resource to patch */
		id: string;
		/** The name of the schedule. */
		name?: string;
		/** The IDs of the managers of the schedule. */
		managers_id?: Array<string> | null;
		/** The IDs of the observers of the schedule. */
		observers_id?: Array<string> | null;
		/** The IDs of the members of the schedule. */
		members_id?: Array<string> | null;
		/** The settings of the schedule. */
		settings?: {
			/** The IANA timezone identifier for the schedule (e.g., `America/New_York`). Accepted values are defined by the tz database, listed here: https://en.wikipedia.org/wiki/List_of_tz_database_time_zones */
			timezone?: string;
		} | null;
	};
	'shiftAssignments.create': {
		/** The ID of the worker. Empty string '' to unassign if shift is from an open/empty shift. */
		worker_id: string;
		/** The ID of the schedule */
		schedule_id: string;
		/** The data of the shift */
		shift_data: RipplingShiftDataRequestInput;
		/** Whether the shift assignment is published. If true, the published_version will be the same as the shift_data */
		is_published: boolean;
	};
	'shiftAssignments.get': {
		/** ID of the resource to return */
		id: string;
		/** Related records to include in the answer (two levels at most, ten fields at most). */
		expand?: Array<
			| 'worker'
			| 'worker.user'
			| 'worker.manager'
			| 'worker.legal_entity'
			| 'worker.employment_type'
			| 'worker.compensation'
			| 'worker.department'
			| 'worker.teams'
			| 'worker.level'
			| 'worker.job_function'
			| 'worker.custom_fields'
			| 'worker.business_partners'
			| 'schedule'
			| 'schedule.managers'
			| 'schedule.observers'
			| 'schedule.members'
		>;
	};
	'shiftAssignments.list': {
		/** A filter expression in Rippling's syntax: `field eq 'value'`, with `ne`, `gt`, `ge`, `lt`, `le`, `in ('a','b')` and `and`/`or` (dates as `YYYY-MM-DDTHH:MM:SS`, at most 64 nodes). Fields: worker_id, schedule_id, shift_data.start_time, shift_data.end_time. */
		filter?: string;
		/** Related records to include in the answer (two levels at most, ten fields at most). */
		expand?: Array<
			| 'worker'
			| 'worker.user'
			| 'worker.manager'
			| 'worker.legal_entity'
			| 'worker.employment_type'
			| 'worker.compensation'
			| 'worker.department'
			| 'worker.teams'
			| 'worker.level'
			| 'worker.job_function'
			| 'worker.custom_fields'
			| 'worker.business_partners'
			| 'schedule'
			| 'schedule.managers'
			| 'schedule.observers'
			| 'schedule.members'
		>;
		/** Sorts results by the listed fields. Append `asc` or `desc` to set the direction. When omitted, the endpoint's default ordering applies. */
		order_by?: Array<
			| 'id'
			| 'id asc'
			| 'id desc'
			| 'created_at'
			| 'created_at asc'
			| 'created_at desc'
			| 'updated_at'
			| 'updated_at asc'
			| 'updated_at desc'
		>;
		/** The maximum number of results to return. Defaults to 50. Maximum is 100. */
		limit?: number;
		/** The `next_cursor` of the previous page; send the same `filter` and `order_by`. */
		cursor?: string;
	};
	'shiftAssignments.update': {
		/** ID of the resource to patch */
		id: string;
		/** The ID of the worker. Empty string '' to unassign if shift is from an open/empty shift. */
		worker_id: string;
		/** The data of the shift */
		shift_data: RipplingShiftDataRequestInput;
		/** Whether the shift assignment is published. If true, the published_version will be the same as the shift_data */
		is_published: boolean;
	};
	'shiftAssignments.updateCustomFields': {
		/** The unique identifier of the shift assignment. */
		id: string;
		/** Dictionary mapping custom field names to their values. Field names are dynamic and depend on your company's custom field configuration. */
		body: Record<string, RipplingJsonValue>;
	};
	'shiftInputs.create': {
		/** The creator id associated with the shift input. */
		creator_id?: string | null;
		/** Name of the shift unit. */
		name: string;
		/** Prompt for the shift unit. */
		prompt: string;
		/** Type of shift unit. */
		type: string;
		/** Two letter string designating country code which the shift input is associated. */
		country_code: string;
	};
	'shiftInputs.delete': {
		/** ID of the resource to delete */
		id: string;
	};
	'shiftInputs.get': {
		/** ID of the resource to return */
		id: string;
		/** Related records to include in the answer (two levels at most, ten fields at most). */
		expand?: Array<
			| 'creator'
			| 'creator.user'
			| 'creator.manager'
			| 'creator.legal_entity'
			| 'creator.employment_type'
			| 'creator.compensation'
			| 'creator.department'
			| 'creator.teams'
			| 'creator.level'
			| 'creator.job_function'
			| 'creator.custom_fields'
			| 'creator.business_partners'
		>;
	};
	'shiftInputs.list': {
		/** A filter expression in Rippling's syntax: `field eq 'value'`, with `ne`, `gt`, `ge`, `lt`, `le`, `in ('a','b')` and `and`/`or` (dates as `YYYY-MM-DDTHH:MM:SS`, at most 64 nodes). Fields: name. */
		filter?: string;
		/** Related records to include in the answer (two levels at most, ten fields at most). */
		expand?: Array<
			| 'creator'
			| 'creator.user'
			| 'creator.manager'
			| 'creator.legal_entity'
			| 'creator.employment_type'
			| 'creator.compensation'
			| 'creator.department'
			| 'creator.teams'
			| 'creator.level'
			| 'creator.job_function'
			| 'creator.custom_fields'
			| 'creator.business_partners'
		>;
		/** Sorts results by the listed fields. Append `asc` or `desc` to set the direction. When omitted, the endpoint's default ordering applies. */
		order_by?: Array<
			| 'id'
			| 'id asc'
			| 'id desc'
			| 'created_at'
			| 'created_at asc'
			| 'created_at desc'
			| 'updated_at'
			| 'updated_at asc'
			| 'updated_at desc'
		>;
		/** The maximum number of results to return. Defaults to 50. Maximum is 100. */
		limit?: number;
		/** The `next_cursor` of the previous page; send the same `filter` and `order_by`. */
		cursor?: string;
	};
	'shiftInputs.update': {
		/** ID of the resource to patch */
		id: string;
		/** The creator id associated with the shift input. */
		creator_id?: string | null;
		/** Name of the shift unit. */
		name?: string;
		/** Prompt for the shift unit. */
		prompt?: string;
		/** Type of shift unit. */
		type?: string;
		/** Two letter string designating country code which the shift input is associated. */
		country_code?: string;
	};
	'sites.applyFileOperations': {
		/** The unique api_name of the site. */
		api_name: string;
		/** Must match the site's current active bundle. Returns 409 when stale. */
		base_bundle_id: string | null;
		/** Optional bundle entry path. When omitted, the current entry path is kept. */
		entry_path?: string | null;
		/** Non-empty array of file or directory operations. */
		operations: Array<{
			/** Operation type. Supported values are put, rename, move, and delete. move is valid for files only; directories support put, rename, and delete. */
			op: string | null;
			/** Target kind. Supported values are file and directory. */
			kind: string | null;
			/** Target path for put and delete operations. */
			path?: string | null;
			/** Staged upload id from POST /sites/upload-batches/presign/ after uploading bytes to S3. Required for put operations on files. The id can be reused for 1 hour from presign, each attach copies the bytes into that site's bundle, a repeat attach before expiry creates another bundle, and the staged… */
			file_id?: string | null;
			/** Source path for rename and move operations. */
			from_path?: string | null;
			/** Destination path for rename and move operations. */
			to_path?: string | null;
			/** When true, delete directory removes nested files. Used by delete directory operations. */
			recursive?: boolean | null;
		}> | null;
	};
	'sites.create': {
		/** The display name of the custom site */
		name?: string;
		/** The optional description of the custom site */
		description?: string;
		/** The unique api name of the custom site */
		api_name?: string;
		/** A Rippling-owned logo URL for the custom site */
		logo?: string | null;
		/** Entry path inside the uploaded asset (for example index.html). Required with file_id when the zip has no index.html. */
		entry_path?: string | null;
		/** Staged upload id from POST /sites/upload-batches/presign/ after uploading bytes to S3. Required to create a site or replace the bundle. The id can be reused for 1 hour from presign, each attach copies the bytes into that site's bundle, a repeat attach before expiry creates another bundle, and… */
		file_id?: string;
	};
	'sites.delete': {
		/** The unique api_name of the site. */
		api_name: string;
	};
	'sites.downloadFile': {
		/** The unique api_name of the site. */
		api_name: string;
		/** Exact case-sensitive bundle-relative path in the active bundle. URL-encode each segment and preserve slash separators. */
		path: string;
	};
	'sites.get': {
		/** The unique api_name of the site. */
		api_name: string;
	};
	'sites.list': {
		/** The maximum number of results to return. Defaults to 50. Maximum is 100. */
		limit?: number;
		/** The `next_cursor` of the previous page; send the same `filter` and `order_by`. */
		cursor?: string;
	};
	'sites.listFiles': {
		/** The unique api_name of the site. */
		api_name: string;
		/** Directory path to list. Defaults to the bundle root. */
		parent_path?: string;
		/** Whether to list files recursively. Defaults to false. */
		recursive?: boolean;
	};
	'sites.presignUploadBatch': {
		/** Non-empty array of file upload intents to stage with presigned S3 upload URLs. */
		file_intents: Array<{
			/** Any unique client-chosen id echoed with the staged file_id for correlation. Not used server-side beyond the response. */
			client_ref: string;
			/** File name with extension (e.g. site.zip). Used to derive Content-Type and create/PATCH asset type. */
			file_name: string;
		}>;
	};
	'sites.update': {
		/** The unique api_name of the site. */
		api_name: string;
		/** The display name of the custom site */
		name?: string;
		/** The optional description of the custom site */
		description?: string;
		/** A Rippling-owned logo URL for the custom site */
		logo?: string | null;
		/** Entry path inside the uploaded asset (for example index.html). Required with file_id when the zip has no index.html. */
		entry_path?: string | null;
		/** Staged upload id from POST /sites/upload-batches/presign/ after uploading bytes to S3. Required to create a site or replace the bundle. The id can be reused for 1 hour from presign, each attach copies the bytes into that site's bundle, a repeat attach before expiry creates another bundle, and… */
		file_id?: string;
	};
	'softwareDeployments.create': {
		/** The ID of the software to deploy. */
		software_id: string;
		/** Device group ID for device-based targeting. Required if active_group_type is 'Device'. Must be null if 'Role'. */
		ma_device_group_id?: string | null;
		/** Group ID for role-based targeting. Required if active_group_type is 'Role'. Must be null if 'Device'. */
		group_id?: string | null;
		/** Type of group targeting: 'Role' or 'Device'. */
		active_group_type?: 'Role' | 'Device' | null;
	};
	'softwareDeployments.delete': {
		/** ID of the resource to delete */
		id: string;
	};
	'softwareDeployments.get': {
		/** ID of the resource to return */
		id: string;
		/** Related records to include in the answer (two levels at most, ten fields at most). */
		expand?: Array<'software'>;
	};
	'softwareDeployments.list': {
		/** A filter expression in Rippling's syntax: `field eq 'value'`, with `ne`, `gt`, `ge`, `lt`, `le`, `in ('a','b')` and `and`/`or` (dates as `YYYY-MM-DDTHH:MM:SS`, at most 64 nodes). Fields: software_id, active_group_type. */
		filter?: string;
		/** Related records to include in the answer (two levels at most, ten fields at most). */
		expand?: Array<'software'>;
		/** Sorts results by the listed fields. Append `asc` or `desc` to set the direction. When omitted, the endpoint's default ordering applies. */
		order_by?: Array<
			| 'id'
			| 'id asc'
			| 'id desc'
			| 'created_at'
			| 'created_at asc'
			| 'created_at desc'
			| 'updated_at'
			| 'updated_at asc'
			| 'updated_at desc'
		>;
		/** The maximum number of results to return. Defaults to 50. Maximum is 100. */
		limit?: number;
		/** The `next_cursor` of the previous page; send the same `filter` and `order_by`. */
		cursor?: string;
	};
	'softwareDeployments.update': {
		/** ID of the resource to patch */
		id: string;
		/** The ID of the software to deploy. */
		software_id?: string;
		/** Device group ID for device-based targeting. Required if active_group_type is 'Device'. Must be null if 'Role'. */
		ma_device_group_id?: string | null;
		/** Group ID for role-based targeting. Required if active_group_type is 'Role'. Must be null if 'Device'. */
		group_id?: string | null;
		/** Type of group targeting: 'Role' or 'Device'. */
		active_group_type?: 'Role' | 'Device' | null;
	};
	'ssoMe.get': {
		/** Related records to include in the answer (two levels at most, ten fields at most). */
		expand?: Array<
			'company' | 'company.parent_legal_entity' | 'company.legal_entities'
		>;
		/** The maximum number of results to return. Defaults to 50. Maximum is 100. */
		limit?: number;
		/** The `next_cursor` of the previous page; send the same `filter` and `order_by`. */
		cursor?: string;
	};
	'supergroupExclusionMembers.list': {
		/** The unique identifier of the group. */
		group_id: string;
		/** Related records to include in the answer (two levels at most, ten fields at most). */
		expand?: Array<
			| 'worker'
			| 'worker.user'
			| 'worker.manager'
			| 'worker.legal_entity'
			| 'worker.employment_type'
			| 'worker.compensation'
			| 'worker.department'
			| 'worker.teams'
			| 'worker.level'
			| 'worker.job_function'
			| 'worker.custom_fields'
			| 'worker.business_partners'
		>;
		/** Sorts results by the listed fields. Append `asc` or `desc` to set the direction. When omitted, the endpoint's default ordering applies. */
		order_by?: Array<
			| 'id'
			| 'id asc'
			| 'id desc'
			| 'created_at'
			| 'created_at asc'
			| 'created_at desc'
			| 'updated_at'
			| 'updated_at asc'
			| 'updated_at desc'
		>;
		/** The maximum number of results to return. Defaults to 50. Maximum is 100. */
		limit?: number;
		/** The `next_cursor` of the previous page; send the same `filter` and `order_by`. */
		cursor?: string;
	};
	'supergroupExclusionMembers.update': {
		/** The unique identifier of the group. */
		group_id: string;
		Operations?: Array<{
			/** add or remove */
			op?: string;
			/** The members to add or remove. */
			value?: Array<{
				/** A member id. */
				id?: string;
			}>;
		}>;
	};
	'supergroupInclusionMembers.list': {
		/** The unique identifier of the group. */
		group_id: string;
		/** Related records to include in the answer (two levels at most, ten fields at most). */
		expand?: Array<
			| 'worker'
			| 'worker.user'
			| 'worker.manager'
			| 'worker.legal_entity'
			| 'worker.employment_type'
			| 'worker.compensation'
			| 'worker.department'
			| 'worker.teams'
			| 'worker.level'
			| 'worker.job_function'
			| 'worker.custom_fields'
			| 'worker.business_partners'
		>;
		/** Sorts results by the listed fields. Append `asc` or `desc` to set the direction. When omitted, the endpoint's default ordering applies. */
		order_by?: Array<
			| 'id'
			| 'id asc'
			| 'id desc'
			| 'created_at'
			| 'created_at asc'
			| 'created_at desc'
			| 'updated_at'
			| 'updated_at asc'
			| 'updated_at desc'
		>;
		/** The maximum number of results to return. Defaults to 50. Maximum is 100. */
		limit?: number;
		/** The `next_cursor` of the previous page; send the same `filter` and `order_by`. */
		cursor?: string;
	};
	'supergroupInclusionMembers.update': {
		/** The unique identifier of the group. */
		group_id: string;
		Operations?: Array<{
			/** add or remove */
			op?: string;
			/** The members to add or remove. */
			value?: Array<{
				/** A member id. */
				id?: string;
			}>;
		}>;
	};
	'supergroupMembers.list': {
		/** The unique identifier of the group. */
		group_id: string;
		/** Related records to include in the answer (two levels at most, ten fields at most). */
		expand?: Array<
			| 'worker'
			| 'worker.user'
			| 'worker.manager'
			| 'worker.legal_entity'
			| 'worker.employment_type'
			| 'worker.compensation'
			| 'worker.department'
			| 'worker.teams'
			| 'worker.level'
			| 'worker.job_function'
			| 'worker.custom_fields'
			| 'worker.business_partners'
		>;
		/** Sorts results by the listed fields. Append `asc` or `desc` to set the direction. When omitted, the endpoint's default ordering applies. */
		order_by?: Array<
			| 'id'
			| 'id asc'
			| 'id desc'
			| 'created_at'
			| 'created_at asc'
			| 'created_at desc'
			| 'updated_at'
			| 'updated_at asc'
			| 'updated_at desc'
		>;
		/** The maximum number of results to return. Defaults to 50. Maximum is 100. */
		limit?: number;
		/** The `next_cursor` of the previous page; send the same `filter` and `order_by`. */
		cursor?: string;
	};
	'supergroups.get': {
		/** ID of the resource to return */
		id: string;
	};
	'supergroups.list': {
		/** A filter expression in Rippling's syntax: `field eq 'value'`, with `ne`, `gt`, `ge`, `lt`, `le`, `in ('a','b')` and `and`/`or` (dates as `YYYY-MM-DDTHH:MM:SS`, at most 64 nodes). Fields: app_owner_id, group_type. */
		filter?: string;
		/** Sorts results by the listed fields. Append `asc` or `desc` to set the direction. When omitted, the endpoint's default ordering applies. */
		order_by?: Array<
			| 'id'
			| 'id asc'
			| 'id desc'
			| 'created_at'
			| 'created_at asc'
			| 'created_at desc'
			| 'updated_at'
			| 'updated_at asc'
			| 'updated_at desc'
		>;
		/** The maximum number of results to return. Defaults to 50. Maximum is 100. */
		limit?: number;
		/** The `next_cursor` of the previous page; send the same `filter` and `order_by`. */
		cursor?: string;
	};
	'teams.create': {
		/** The parent team */
		parent_id?: string | null;
		/** The name of the team. */
		name: string;
	};
	'teams.delete': {
		/** ID of the resource to delete */
		id: string;
	};
	'teams.get': {
		/** ID of the resource to return */
		id: string;
		/** Related records to include in the answer (two levels at most, ten fields at most). */
		expand?: Array<'parent' | 'parent.parent'>;
	};
	'teams.list': {
		/** Related records to include in the answer (two levels at most, ten fields at most). */
		expand?: Array<'parent' | 'parent.parent'>;
		/** Sorts results by the listed fields. Append `asc` or `desc` to set the direction. When omitted, the endpoint's default ordering applies. */
		order_by?: Array<
			| 'id'
			| 'id asc'
			| 'id desc'
			| 'created_at'
			| 'created_at asc'
			| 'created_at desc'
			| 'updated_at'
			| 'updated_at asc'
			| 'updated_at desc'
		>;
		/** The maximum number of results to return. Defaults to 50. Maximum is 100. */
		limit?: number;
		/** The `next_cursor` of the previous page; send the same `filter` and `order_by`. */
		cursor?: string;
	};
	'teams.update': {
		/** ID of the resource to patch */
		id: string;
		/** The parent team */
		parent_id?: string | null;
		/** The name of the team. */
		name?: string;
	};
	'timeCards.get': {
		/** ID of the resource to return */
		id: string;
		/** Related records to include in the answer (two levels at most, ten fields at most). */
		expand?: Array<
			| 'worker'
			| 'worker.user'
			| 'worker.manager'
			| 'worker.legal_entity'
			| 'worker.employment_type'
			| 'worker.compensation'
			| 'worker.department'
			| 'worker.teams'
			| 'worker.level'
			| 'worker.job_function'
			| 'worker.custom_fields'
			| 'worker.business_partners'
		>;
	};
	'timeCards.list': {
		/** A filter expression in Rippling's syntax: `field eq 'value'`, with `ne`, `gt`, `ge`, `lt`, `le`, `in ('a','b')` and `and`/`or` (dates as `YYYY-MM-DDTHH:MM:SS`, at most 64 nodes). Fields: pay_period.start_date, worker_id. */
		filter?: string;
		/** Related records to include in the answer (two levels at most, ten fields at most). */
		expand?: Array<
			| 'worker'
			| 'worker.user'
			| 'worker.manager'
			| 'worker.legal_entity'
			| 'worker.employment_type'
			| 'worker.compensation'
			| 'worker.department'
			| 'worker.teams'
			| 'worker.level'
			| 'worker.job_function'
			| 'worker.custom_fields'
			| 'worker.business_partners'
		>;
		/** Sorts results by the listed fields. Append `asc` or `desc` to set the direction. When omitted, the endpoint's default ordering applies. */
		order_by?: Array<
			| 'id'
			| 'id asc'
			| 'id desc'
			| 'created_at'
			| 'created_at asc'
			| 'created_at desc'
			| 'updated_at'
			| 'updated_at asc'
			| 'updated_at desc'
		>;
		/** The maximum number of results to return. Defaults to 50. Maximum is 100. */
		limit?: number;
		/** The `next_cursor` of the previous page; send the same `filter` and `order_by`. */
		cursor?: string;
	};
	'timeEntries.create': {
		/** The ID of the worker associated with the time entry. */
		worker_id: string;
		/** The duration of the time entry. */
		duration?: number;
		/** The date of the time entry if using duration. */
		start_date?: string | null;
		/** The comments associated with the time entry. */
		comments?: Array<RipplingTimeEntryCommentRequestInput> | null;
		/** The job shifts worked during the time entry. */
		job_shifts?: Array<RipplingJobShiftRequestInput> | null;
		/** The breaks taken during the time entry. */
		breaks?: Array<RipplingBreakRequestInput> | null;
		/** The tags associated with the time entry. */
		tags?: Array<string> | null;
		/** The unique key of the time entry in an outside system. If set, no other time entry with the same key can be created. */
		idempotency_key?: string | null;
		/** Whether the time entry should create an extra hours run. */
		create_extra_hours_run?: boolean | null;
		/** The status of the time entry. */
		status?: 'DRAFT' | 'APPROVED' | 'PAID' | 'FINALIZED' | null;
		/** The pay period associated with the time card. */
		pay_period?: RipplingPayPeriodRequestInput | null;
		/** Arbitrary shift inputs collected on the time entry */
		shift_input_values?: Array<RipplingShiftInputValueRequestInput> | null;
	};
	'timeEntries.delete': {
		/** ID of the resource to delete */
		id: string;
	};
	'timeEntries.get': {
		/** ID of the resource to return */
		id: string;
		/** Related records to include in the answer (two levels at most, ten fields at most). */
		expand?: Array<
			| 'worker'
			| 'worker.user'
			| 'worker.manager'
			| 'worker.legal_entity'
			| 'worker.employment_type'
			| 'worker.compensation'
			| 'worker.department'
			| 'worker.teams'
			| 'worker.level'
			| 'worker.job_function'
			| 'worker.custom_fields'
			| 'worker.business_partners'
			| 'time_card'
			| 'time_card.worker'
		>;
	};
	'timeEntries.list': {
		/** A filter expression in Rippling's syntax: `field eq 'value'`, with `ne`, `gt`, `ge`, `lt`, `le`, `in ('a','b')` and `and`/`or` (dates as `YYYY-MM-DDTHH:MM:SS`, at most 64 nodes). Fields: worker_id, start_time, pay_period.start_date, updated_at. */
		filter?: string;
		/** Related records to include in the answer (two levels at most, ten fields at most). */
		expand?: Array<
			| 'worker'
			| 'worker.user'
			| 'worker.manager'
			| 'worker.legal_entity'
			| 'worker.employment_type'
			| 'worker.compensation'
			| 'worker.department'
			| 'worker.teams'
			| 'worker.level'
			| 'worker.job_function'
			| 'worker.custom_fields'
			| 'worker.business_partners'
			| 'time_card'
			| 'time_card.worker'
		>;
		/** Sorts results by the listed fields. Append `asc` or `desc` to set the direction. When omitted, the endpoint's default ordering applies. */
		order_by?: Array<
			| 'id'
			| 'id asc'
			| 'id desc'
			| 'created_at'
			| 'created_at asc'
			| 'created_at desc'
			| 'updated_at'
			| 'updated_at asc'
			| 'updated_at desc'
		>;
		/** The maximum number of results to return. Defaults to 50. Maximum is 100. */
		limit?: number;
		/** The `next_cursor` of the previous page; send the same `filter` and `order_by`. */
		cursor?: string;
	};
	'timeEntries.update': {
		/** ID of the resource to patch */
		id: string;
		/** The ID of the worker associated with the time entry. */
		worker_id: string;
		/** The duration of the time entry. */
		duration?: number;
		/** The date of the time entry if using duration. */
		start_date?: string | null;
		/** The comments associated with the time entry. */
		comments?: Array<RipplingTimeEntryCommentRequestInput> | null;
		/** The job shifts worked during the time entry. */
		job_shifts?: Array<RipplingJobShiftRequestInput> | null;
		/** The breaks taken during the time entry. */
		breaks?: Array<RipplingBreakRequestInput> | null;
		/** The tags associated with the time entry. */
		tags?: Array<string> | null;
		/** The unique key of the time entry in an outside system. If set, no other time entry with the same key can be created. */
		idempotency_key?: string | null;
		/** Whether the time entry should create an extra hours run. */
		create_extra_hours_run?: boolean | null;
		/** The status of the time entry. */
		status?: 'DRAFT' | 'APPROVED' | 'PAID' | 'FINALIZED' | null;
		/** The pay period associated with the time card. */
		pay_period?: RipplingPayPeriodRequestInput | null;
		/** Arbitrary shift inputs collected on the time entry */
		shift_input_values?: Array<RipplingShiftInputValueRequestInput> | null;
	};
	'titles.create': {
		/** The name of the title. */
		name: string;
	};
	'titles.delete': {
		/** ID of the resource to delete */
		id: string;
	};
	'titles.get': {
		/** ID of the resource to return */
		id: string;
	};
	'titles.list': {
		/** Sorts results by the listed fields. Append `asc` or `desc` to set the direction. When omitted, the endpoint's default ordering applies. */
		order_by?: Array<
			| 'id'
			| 'id asc'
			| 'id desc'
			| 'created_at'
			| 'created_at asc'
			| 'created_at desc'
			| 'updated_at'
			| 'updated_at asc'
			| 'updated_at desc'
		>;
		/** The maximum number of results to return. Defaults to 50. Maximum is 100. */
		limit?: number;
		/** The `next_cursor` of the previous page; send the same `filter` and `order_by`. */
		cursor?: string;
	};
	'titles.update': {
		/** ID of the resource to patch */
		id: string;
		/** The name of the title. */
		name: string;
	};
	'tracks.create': {
		/** The name of the track. Must be unique within the company or organization. */
		name: string;
		/** The one-based horizontal display order of the track. */
		order?: number;
	};
	'tracks.delete': {
		/** ID of the resource to delete */
		id: string;
	};
	'tracks.get': {
		/** ID of the resource to return */
		id: string;
	};
	'tracks.list': {
		/** Sorts results by the listed fields. Append `asc` or `desc` to set the direction. When omitted, the endpoint's default ordering applies. */
		order_by?: Array<
			| 'id'
			| 'id asc'
			| 'id desc'
			| 'created_at'
			| 'created_at asc'
			| 'created_at desc'
			| 'updated_at'
			| 'updated_at asc'
			| 'updated_at desc'
		>;
		/** The maximum number of results to return. Defaults to 50. Maximum is 100. */
		limit?: number;
		/** The `next_cursor` of the previous page; send the same `filter` and `order_by`. */
		cursor?: string;
	};
	'tracks.update': {
		/** ID of the resource to patch */
		id: string;
		/** The name of the track. Must be unique within the company or organization. */
		name?: string;
		/** The one-based horizontal display order of the track. */
		order?: number;
	};
	'unassignedShifts.assign': {
		/** The unique identifier of the unassigned shift. */
		id: string;
		/** The ID of the worker (role) to assign to the shift */
		worker_id: string;
	};
	'unassignedShifts.create': {
		/** The ID of the schedule */
		schedule_id: string;
		/** The data of the shift */
		shift_data: RipplingShiftDataRequestInput;
		/** The target count of the shift */
		target_count: number;
		/** Whether the shift is published */
		is_published: boolean;
		/** Configuration for an open shift. If present, this is an open shift (workers can sign up). If absent/None, this is an empty shift (placeholder). */
		open_shift_config?: RipplingOpenShiftConfigRequestInput | null;
	};
	'unassignedShifts.get': {
		/** ID of the resource to return */
		id: string;
		/** Related records to include in the answer (two levels at most, ten fields at most). */
		expand?: Array<
			| 'schedule'
			| 'schedule.managers'
			| 'schedule.observers'
			| 'schedule.members'
		>;
	};
	'unassignedShifts.list': {
		/** A filter expression in Rippling's syntax: `field eq 'value'`, with `ne`, `gt`, `ge`, `lt`, `le`, `in ('a','b')` and `and`/`or` (dates as `YYYY-MM-DDTHH:MM:SS`, at most 64 nodes). Fields: schedule_id, shift_data.start_time, shift_data.end_time. */
		filter?: string;
		/** Related records to include in the answer (two levels at most, ten fields at most). */
		expand?: Array<
			| 'schedule'
			| 'schedule.managers'
			| 'schedule.observers'
			| 'schedule.members'
		>;
		/** Sorts results by the listed fields. Append `asc` or `desc` to set the direction. When omitted, the endpoint's default ordering applies. */
		order_by?: Array<
			| 'id'
			| 'id asc'
			| 'id desc'
			| 'created_at'
			| 'created_at asc'
			| 'created_at desc'
			| 'updated_at'
			| 'updated_at asc'
			| 'updated_at desc'
		>;
		/** The maximum number of results to return. Defaults to 50. Maximum is 100. */
		limit?: number;
		/** The `next_cursor` of the previous page; send the same `filter` and `order_by`. */
		cursor?: string;
	};
	'unassignedShifts.update': {
		/** ID of the resource to patch */
		id: string;
		/** The data of the shift */
		shift_data: RipplingShiftDataRequestInput;
		/** The target count of the shift */
		target_count: number;
		/** Whether the shift is published */
		is_published: boolean;
		/** Configuration for an open shift. If present, this is an open shift (workers can sign up). If absent/None, this is an empty shift (placeholder). */
		open_shift_config?: RipplingOpenShiftConfigRequestInput | null;
	};
	'unassignedShifts.updateCustomFields': {
		/** The unique identifier of the unassigned shift. */
		id: string;
		/** Dictionary mapping custom field names to their values. Field names are dynamic and depend on your company's custom field configuration. */
		body: Record<string, RipplingJsonValue>;
	};
	'users.get': {
		/** ID of the resource to return */
		id: string;
	};
	'users.list': {
		/** Sorts results by the listed fields. Append `asc` or `desc` to set the direction. When omitted, the endpoint's default ordering applies. */
		order_by?: Array<
			| 'id'
			| 'id asc'
			| 'id desc'
			| 'created_at'
			| 'created_at asc'
			| 'created_at desc'
			| 'updated_at'
			| 'updated_at asc'
			| 'updated_at desc'
		>;
		/** The maximum number of results to return. Defaults to 50. Maximum is 100. */
		limit?: number;
		/** The `next_cursor` of the previous page; send the same `filter` and `order_by`. */
		cursor?: string;
	};
	'workLocations.create': {
		/** The name of the work location. */
		name: string;
		/** The address for the work location. */
		address: {
			/** The full street address component. */
			street_address: string;
			/** The city or locality component. */
			locality?: string | null;
			/** The state or region component. */
			region?: string | null;
			/** The ZIP or postal-code component. */
			postal_code?: string | null;
			/** The country component. */
			country:
				| 'AF'
				| 'AX'
				| 'AL'
				| 'DZ'
				| 'AS'
				| 'AD'
				| 'AO'
				| 'AI'
				| 'AQ'
				| 'AG'
				| 'AR'
				| 'AM'
				| 'AW'
				| 'AU'
				| 'AT'
				| 'AZ'
				| 'BS'
				| 'BH'
				| 'BD'
				| 'BB'
				| 'BY'
				| 'BE'
				| 'BZ'
				| 'BJ'
				| 'BM'
				| 'BT'
				| 'BO'
				| 'BQ'
				| 'BA'
				| 'BW'
				| 'BV'
				| 'BR'
				| 'IO'
				| 'BN'
				| 'BG'
				| 'BF'
				| 'BI'
				| 'CV'
				| 'KH'
				| 'CM'
				| 'CA'
				| 'KY'
				| 'CF'
				| 'TD'
				| 'CL'
				| 'CN'
				| 'CX'
				| 'CC'
				| 'CO'
				| 'KM'
				| 'CG'
				| 'CD'
				| 'CK'
				| 'CR'
				| 'CI'
				| 'HR'
				| 'CW'
				| 'CY'
				| 'CZ'
				| 'DK'
				| 'DJ'
				| 'DM'
				| 'DO'
				| 'EC'
				| 'EG'
				| 'SV'
				| 'GQ'
				| 'ER'
				| 'EE'
				| 'SZ'
				| 'ET'
				| 'FK'
				| 'FO'
				| 'FJ'
				| 'FI'
				| 'FR'
				| 'GF'
				| 'PF'
				| 'TF'
				| 'GA'
				| 'GM'
				| 'GE'
				| 'DE'
				| 'GH'
				| 'GI'
				| 'GR'
				| 'GL'
				| 'GD'
				| 'GP'
				| 'GU'
				| 'GT'
				| 'GG'
				| 'GN'
				| 'GW'
				| 'GY'
				| 'HT'
				| 'HM'
				| 'VA'
				| 'HN'
				| 'HK'
				| 'HU'
				| 'IS'
				| 'IN'
				| 'ID'
				| 'IQ'
				| 'IR'
				| 'IE'
				| 'IM'
				| 'IL'
				| 'IT'
				| 'JM'
				| 'JP'
				| 'JE'
				| 'JO'
				| 'KZ'
				| 'KE'
				| 'KI'
				| 'KR'
				| 'XK'
				| 'KW'
				| 'KG'
				| 'LA'
				| 'LV'
				| 'LB'
				| 'LS'
				| 'LR'
				| 'LY'
				| 'LI'
				| 'LT'
				| 'LU'
				| 'MO'
				| 'MG'
				| 'MW'
				| 'MY'
				| 'MV'
				| 'ML'
				| 'MT'
				| 'MH'
				| 'MQ'
				| 'MR'
				| 'MU'
				| 'YT'
				| 'MX'
				| 'FM'
				| 'MD'
				| 'MC'
				| 'MN'
				| 'ME'
				| 'MS'
				| 'MA'
				| 'MZ'
				| 'MM'
				| 'NA'
				| 'NR'
				| 'NP'
				| 'NL'
				| 'AN'
				| 'NC'
				| 'NZ'
				| 'NI'
				| 'NE'
				| 'NG'
				| 'NU'
				| 'NF'
				| 'MK'
				| 'MP'
				| 'NO'
				| 'OM'
				| 'PK'
				| 'PW'
				| 'PS'
				| 'PA'
				| 'PG'
				| 'PY'
				| 'PE'
				| 'PH'
				| 'PN'
				| 'PL'
				| 'PT'
				| 'PR'
				| 'QA'
				| 'RO'
				| 'RU'
				| 'RW'
				| 'RE'
				| 'BL'
				| 'SH'
				| 'KN'
				| 'LC'
				| 'MF'
				| 'PM'
				| 'VC'
				| 'WS'
				| 'SM'
				| 'ST'
				| 'SA'
				| 'SN'
				| 'RS'
				| 'SC'
				| 'SL'
				| 'SG'
				| 'SX'
				| 'SY'
				| 'SK'
				| 'SI'
				| 'SB'
				| 'SO'
				| 'ZA'
				| 'GS'
				| 'SS'
				| 'ES'
				| 'LK'
				| 'SD'
				| 'SR'
				| 'SJ'
				| 'SE'
				| 'CH'
				| 'TW'
				| 'TJ'
				| 'TZ'
				| 'TH'
				| 'TL'
				| 'TG'
				| 'TK'
				| 'TO'
				| 'TT'
				| 'TN'
				| 'TR'
				| 'TM'
				| 'TC'
				| 'TV'
				| 'UG'
				| 'UA'
				| 'AE'
				| 'GB'
				| 'US'
				| 'UM'
				| 'UY'
				| 'UZ'
				| 'VU'
				| 'VE'
				| 'VN'
				| 'VG'
				| 'VI'
				| 'WF'
				| 'EH'
				| 'YE'
				| 'ZM'
				| 'ZW';
		};
	};
	'workLocations.delete': {
		/** ID of the resource to delete */
		id: string;
	};
	'workLocations.get': {
		/** ID of the resource to return */
		id: string;
	};
	'workLocations.list': {
		/** Sorts results by the listed fields. Append `asc` or `desc` to set the direction. When omitted, the endpoint's default ordering applies. */
		order_by?: Array<
			| 'id'
			| 'id asc'
			| 'id desc'
			| 'created_at'
			| 'created_at asc'
			| 'created_at desc'
			| 'updated_at'
			| 'updated_at asc'
			| 'updated_at desc'
		>;
		/** The maximum number of results to return. Defaults to 50. Maximum is 100. */
		limit?: number;
		/** The `next_cursor` of the previous page; send the same `filter` and `order_by`. */
		cursor?: string;
	};
	'workLocations.update': {
		/** ID of the resource to patch */
		id: string;
		/** The name of the work location. */
		name?: string;
		/** The address for the work location. */
		address?: {
			/** The full street address component. */
			street_address: string;
			/** The ZIP or postal-code component. */
			postal_code?: string | null;
		};
	};
	'workerTimeSplits.create': {
		/** Identifier of the worker whose time split configuration this represents. */
		worker_id: string;
		/** Whether hard-coded time splits are active for this worker. */
		is_enabled?: boolean;
		/** The split rows defining time allocation percentages across job codes. Empty when is_enabled is false. */
		splits?: Array<RipplingSplitRequestInput> | null;
	};
	'workerTimeSplits.delete': {
		/** ID of the resource to delete */
		id: string;
	};
	'workerTimeSplits.get': {
		/** ID of the resource to return */
		id: string;
		/** Related records to include in the answer (two levels at most, ten fields at most). */
		expand?: Array<
			| 'worker'
			| 'worker.user'
			| 'worker.manager'
			| 'worker.legal_entity'
			| 'worker.employment_type'
			| 'worker.compensation'
			| 'worker.department'
			| 'worker.teams'
			| 'worker.level'
			| 'worker.job_function'
			| 'worker.custom_fields'
			| 'worker.business_partners'
			| 'job_codes'
			| 'job_codes.job_dimension'
			| 'job_codes.work_location'
			| 'job_codes.department'
			| 'job_codes.pay_rate_exceptions'
		>;
	};
	'workerTimeSplits.list': {
		/** A filter expression in Rippling's syntax: `field eq 'value'`, with `ne`, `gt`, `ge`, `lt`, `le`, `in ('a','b')` and `and`/`or` (dates as `YYYY-MM-DDTHH:MM:SS`, at most 64 nodes). Fields: worker_id, is_enabled, updated_at. */
		filter?: string;
		/** Related records to include in the answer (two levels at most, ten fields at most). */
		expand?: Array<
			| 'worker'
			| 'worker.user'
			| 'worker.manager'
			| 'worker.legal_entity'
			| 'worker.employment_type'
			| 'worker.compensation'
			| 'worker.department'
			| 'worker.teams'
			| 'worker.level'
			| 'worker.job_function'
			| 'worker.custom_fields'
			| 'worker.business_partners'
			| 'job_codes'
			| 'job_codes.job_dimension'
			| 'job_codes.work_location'
			| 'job_codes.department'
			| 'job_codes.pay_rate_exceptions'
		>;
		/** Sorts results by the listed fields. Append `asc` or `desc` to set the direction. When omitted, the endpoint's default ordering applies. */
		order_by?: Array<
			| 'id'
			| 'id asc'
			| 'id desc'
			| 'created_at'
			| 'created_at asc'
			| 'created_at desc'
			| 'updated_at'
			| 'updated_at asc'
			| 'updated_at desc'
		>;
		/** The maximum number of results to return. Defaults to 50. Maximum is 100. */
		limit?: number;
		/** The `next_cursor` of the previous page; send the same `filter` and `order_by`. */
		cursor?: string;
	};
	'workerTimeSplits.update': {
		/** ID of the resource to patch */
		id: string;
		/** Identifier of the worker whose time split configuration this represents. */
		worker_id: string;
		/** Whether hard-coded time splits are active for this worker. */
		is_enabled?: boolean;
		/** The split rows defining time allocation percentages across job codes. Empty when is_enabled is false. */
		splits?: Array<RipplingSplitRequestInput> | null;
	};
	'workers.get': {
		/** ID of the resource to return */
		id: string;
		/** Related records to include in the answer (two levels at most, ten fields at most). */
		expand?: Array<
			| 'user'
			| 'manager'
			| 'manager.user'
			| 'manager.manager'
			| 'manager.legal_entity'
			| 'manager.employment_type'
			| 'manager.compensation'
			| 'manager.department'
			| 'manager.teams'
			| 'manager.level'
			| 'manager.job_function'
			| 'manager.custom_fields'
			| 'manager.business_partners'
			| 'legal_entity'
			| 'legal_entity.parent'
			| 'legal_entity.company'
			| 'employment_type'
			| 'compensation'
			| 'compensation.worker'
			| 'department'
			| 'department.parent'
			| 'department.department_hierarchy'
			| 'teams'
			| 'teams.parent'
			| 'level'
			| 'level.parent'
			| 'level.track'
			| 'job_function'
			| 'custom_fields'
			| 'business_partners'
			| 'business_partners.business_partner_group'
			| 'business_partners.worker'
			| 'business_partners.client_group'
		>;
	};
	'workers.list': {
		/** A filter expression in Rippling's syntax: `field eq 'value'`, with `ne`, `gt`, `ge`, `lt`, `le`, `in ('a','b')` and `and`/`or` (dates as `YYYY-MM-DDTHH:MM:SS`, at most 64 nodes). Fields: status, work_email, user_id, created_at, updated_at. */
		filter?: string;
		/** Related records to include in the answer (two levels at most, ten fields at most). */
		expand?: Array<
			| 'user'
			| 'manager'
			| 'manager.user'
			| 'manager.manager'
			| 'manager.legal_entity'
			| 'manager.employment_type'
			| 'manager.compensation'
			| 'manager.department'
			| 'manager.teams'
			| 'manager.level'
			| 'manager.job_function'
			| 'manager.custom_fields'
			| 'manager.business_partners'
			| 'legal_entity'
			| 'legal_entity.parent'
			| 'legal_entity.company'
			| 'employment_type'
			| 'compensation'
			| 'compensation.worker'
			| 'department'
			| 'department.parent'
			| 'department.department_hierarchy'
			| 'teams'
			| 'teams.parent'
			| 'level'
			| 'level.parent'
			| 'level.track'
			| 'job_function'
			| 'custom_fields'
			| 'business_partners'
			| 'business_partners.business_partner_group'
			| 'business_partners.worker'
			| 'business_partners.client_group'
		>;
		/** Sorts results by the listed fields. Append `asc` or `desc` to set the direction. When omitted, the endpoint's default ordering applies. */
		order_by?: Array<
			| 'id'
			| 'id asc'
			| 'id desc'
			| 'created_at'
			| 'created_at asc'
			| 'created_at desc'
			| 'updated_at'
			| 'updated_at asc'
			| 'updated_at desc'
		>;
		/** The maximum number of results to return. Defaults to 50. Maximum is 100. */
		limit?: number;
		/** The `next_cursor` of the previous page; send the same `filter` and `order_by`. */
		cursor?: string;
	};
	'workers.search': {
		/** Nonblank worker name or work email search text. */
		text: string;
		/** Prefix-match the cached full name; defaults to false. */
		is_prefix?: boolean;
		/** Narrow text search to first name; defaults to false. */
		is_first_name?: boolean;
		/** Maximum results, from 1 to 100; defaults to 50. */
		limit?: number;
		/** Related records to include in the answer (two levels at most, ten fields at most). */
		expand?: Array<
			| 'user'
			| 'manager'
			| 'manager.user'
			| 'manager.manager'
			| 'manager.legal_entity'
			| 'manager.employment_type'
			| 'manager.compensation'
			| 'manager.department'
			| 'manager.teams'
			| 'manager.level'
			| 'manager.job_function'
			| 'manager.custom_fields'
			| 'manager.business_partners'
			| 'legal_entity'
			| 'legal_entity.parent'
			| 'legal_entity.company'
			| 'employment_type'
			| 'compensation'
			| 'compensation.worker'
			| 'department'
			| 'department.parent'
			| 'department.department_hierarchy'
			| 'teams'
			| 'teams.parent'
			| 'level'
			| 'level.parent'
			| 'level.track'
			| 'job_function'
			| 'custom_fields'
			| 'business_partners'
			| 'business_partners.business_partner_group'
			| 'business_partners.worker'
			| 'business_partners.client_group'
		>;
	};
	'workflowExecutions.create': {
		/** The workflow's id. */
		id: string;
	};
	'workflowExecutions.get': {
		/** The workflow's id. */
		id: string;
		/** The execution's id, as returned by POST /workflows/{id}/executions/. */
		execution_id: string;
	};
	'workflows.create': {
		/** Display name of the workflow, containing 1 to 150 characters. */
		name: string;
		/** Optional description, up to 3000 characters. */
		description?: string | null;
		/** Initial publication state: draft saves an unpublished configuration; published makes the version available for execution when enabled. */
		status?: 'draft' | 'published';
		/** Whether the workflow's trigger is active. Draft workflows cannot be enabled. */
		enabled?: boolean;
		/** The event or schedule that starts the workflow. The kind field selects the trigger configuration. */
		trigger:
			| RipplingDailyScheduleTriggerInput
			| RipplingBusinessEventTriggerInput
			| RipplingWeekdayScheduleTriggerInput
			| RipplingWeeklyScheduleTriggerInput
			| RipplingBiweeklyScheduleTriggerInput
			| RipplingMonthlyScheduleTriggerInput
			| RipplingMonthlyOnDayOfWeekScheduleTriggerInput
			| RipplingQuarterlyScheduleTriggerInput
			| RipplingAnnualScheduleTriggerInput
			| RipplingOneTimeScheduleTriggerInput
			| RipplingCustomScheduleTriggerInput
			| RipplingCronScheduleTriggerInput
			| RipplingManualTriggerInput
			| RipplingSlackTriggerInput
			| RipplingInboundEmailTriggerInput;
		/** Actions to execute in order when the workflow is triggered. Each action's kind selects its configuration; action IDs must be unique. */
		actions: Array<
			| RipplingRunAgentActionInput
			| RipplingSendEmailActionInput
			| RipplingSendSMSActionInput
			| RipplingSendPushNotificationActionInput
			| RipplingCreateAppNotificationActionInput
			| RipplingSendSlackActionInput
			| RipplingSendTeamsActionInput
		>;
	};
	'workflows.delete': {
		id: string;
	};
	'workflows.get': {
		id: string;
		version_id?: string;
	};
	'workflows.list': {
		limit?: number;
		/** The `next_cursor` of the previous page; send the same `filter` and `order_by`. */
		cursor?: string;
	};
	'workflows.update': {
		id: string;
		/** Current version ID returned by GET /workflows/{id}/. A stale ID produces WORKFLOW_VERSION_CONFLICT; retrieve the current resource and reconcile your changes before submitting an update with the new version ID. */
		version_id: string;
		/** Replacement display name, containing 1 to 150 characters. Omit to leave unchanged; null is rejected. */
		name?: string;
		/** Replacement description, up to 3000 characters. Set null to clear it, or omit to leave unchanged. */
		description?: string | null;
		/** Replacement publication state: draft saves an unpublished configuration; published makes the version available for execution when enabled. Omit to leave unchanged; null is rejected. */
		status?: 'draft' | 'published';
		/** Whether the workflow's trigger should be active. Draft workflows cannot be enabled. Omit to leave unchanged; null is rejected. */
		enabled?: boolean;
		/** Replacement trigger configuration, if trigger is listed in authoring.patchable_fields. Omit to leave unchanged; null is rejected. */
		trigger?:
			| RipplingDailyScheduleTriggerInput
			| RipplingBusinessEventTriggerInput
			| RipplingWeekdayScheduleTriggerInput
			| RipplingWeeklyScheduleTriggerInput
			| RipplingBiweeklyScheduleTriggerInput
			| RipplingMonthlyScheduleTriggerInput
			| RipplingMonthlyOnDayOfWeekScheduleTriggerInput
			| RipplingQuarterlyScheduleTriggerInput
			| RipplingAnnualScheduleTriggerInput
			| RipplingOneTimeScheduleTriggerInput
			| RipplingCustomScheduleTriggerInput
			| RipplingCronScheduleTriggerInput
			| RipplingManualTriggerInput
			| RipplingSlackTriggerInput
			| RipplingInboundEmailTriggerInput;
		/** Replacement ordered actions, if actions is listed in authoring.patchable_fields. Omit to leave unchanged; null is rejected. */
		actions?: Array<
			| RipplingRunAgentActionInput
			| RipplingSendEmailActionInput
			| RipplingSendSMSActionInput
			| RipplingSendPushNotificationActionInput
			| RipplingCreateAppNotificationActionInput
			| RipplingSendSlackActionInput
			| RipplingSendTeamsActionInput
		>;
	};
};

export type RipplingOperationOutputs = {
	'activityLog.get': RipplingMetaResponse & RipplingActivityLogEvent;
	'activityLog.list': {
		__meta?: RipplingRedactedFields | null;
		results?: Array<RipplingActivityLogEvent> | null;
		/** A link to the next page of responses, or null if there are no more pages. */
		next_link?: string | null;
		/** Pass as `cursor` to read the next page; null on the last page. */
		next_cursor?: string | null;
	};
	'appUsers.get': RipplingMetaResponse & RipplingAppUser;
	'appUsers.list': {
		__meta?: RipplingRedactedFields | null;
		results?: Array<RipplingAppUser> | null;
		/** A link to the next page of responses, or null if there are no more pages. */
		next_link?: string | null;
		/** Pass as `cursor` to read the next page; null on the last page. */
		next_cursor?: string | null;
	};
	'bills.downloadFile': FileOutput;
	'bills.get': RipplingMetaResponse & RipplingBillPayment;
	'bills.list': {
		__meta?: RipplingRedactedFields | null;
		results?: Array<RipplingBillPayment> | null;
		/** A link to the next page of responses, or null if there are no more pages. */
		next_link?: string | null;
		/** Pass as `cursor` to read the next page; null on the last page. */
		next_cursor?: string | null;
	};
	'bills.update': RipplingMetaResponse & RipplingBillPayment;
	'breakPolicies.get': RipplingMetaResponse & RipplingBreakPolicy;
	'breakPolicies.list': {
		__meta?: RipplingRedactedFields | null;
		results?: Array<RipplingBreakPolicy> | null;
		/** A link to the next page of responses, or null if there are no more pages. */
		next_link?: string | null;
		/** Pass as `cursor` to read the next page; null on the last page. */
		next_cursor?: string | null;
	};
	'breakTypes.get': RipplingMetaResponse & RipplingBreakType;
	'breakTypes.list': {
		__meta?: RipplingRedactedFields | null;
		results?: Array<RipplingBreakType> | null;
		/** A link to the next page of responses, or null if there are no more pages. */
		next_link?: string | null;
		/** Pass as `cursor` to read the next page; null on the last page. */
		next_cursor?: string | null;
	};
	'businessPartnerGroups.create': RipplingMetaResponse &
		RipplingBusinessPartnerGroup;
	'businessPartnerGroups.delete': {
		/** Rippling accepted the call; it answered with no body. */
		success: true;
	};
	'businessPartnerGroups.get': RipplingMetaResponse &
		RipplingBusinessPartnerGroup;
	'businessPartnerGroups.list': {
		__meta?: RipplingRedactedFields | null;
		results?: Array<RipplingBusinessPartnerGroup> | null;
		/** A link to the next page of responses, or null if there are no more pages. */
		next_link?: string | null;
		/** Pass as `cursor` to read the next page; null on the last page. */
		next_cursor?: string | null;
	};
	'businessPartners.create': RipplingMetaResponse & RipplingBusinessPartner2;
	'businessPartners.delete': {
		/** Rippling accepted the call; it answered with no body. */
		success: true;
	};
	'businessPartners.get': RipplingMetaResponse & RipplingBusinessPartner2;
	'businessPartners.list': {
		__meta?: RipplingRedactedFields | null;
		results?: Array<RipplingBusinessPartner2> | null;
		/** A link to the next page of responses, or null if there are no more pages. */
		next_link?: string | null;
		/** Pass as `cursor` to read the next page; null on the last page. */
		next_cursor?: string | null;
	};
	'businessStructurePaths.create': RipplingMetaResponse &
		RipplingBusinessStructurePath;
	'businessStructurePaths.delete': {
		/** Rippling accepted the call; it answered with no body. */
		success: true;
	};
	'businessStructurePaths.get': RipplingMetaResponse &
		RipplingBusinessStructurePath;
	'businessStructurePaths.list': {
		__meta?: RipplingRedactedFields | null;
		results?: Array<RipplingBusinessStructurePath> | null;
		/** A link to the next page of responses, or null if there are no more pages. */
		next_link?: string | null;
		/** Pass as `cursor` to read the next page; null on the last page. */
		next_cursor?: string | null;
	};
	'candidateApplications.list': {
		__meta?: RipplingRedactedFields | null;
		results?: Array<{
			/** Identifier field */
			id?: string | null;
			/** Record creation date */
			created_at?: string | null;
			/** Record update date */
			updated_at?: string | null;
			/** Application status */
			status?: string | null;
			/** Application stage */
			stage?: string | null;
			/** Identifier of the application's current pipeline stage. Matches an id returned by the parent job requisition's pipeline endpoint. Null when the current application stage has no configured pipeline-stage mapping or when redacted because the caller lacks Recruiting Platform API (Beta) access; see… */
			stage_id?: string | null;
			/** Application creation date */
			applied_at?: string | null;
			/** Identifier of the candidate resource associated with this application. Populated regardless of whether candidate is expanded; request expand=candidate to include the candidate resource. Null when redacted because the caller lacks permission to access the referenced candidate ID; see… */
			candidate_id?: string | null;
			/** Candidate; request expand=candidate to include the canonical candidate resource Expandable field */
			candidate?: RipplingCandidate | null;
			/** Job requisition ID. This legacy field refers to the same Job Requisition resource named job_requisition_id on newer resources such as Job Post. */
			job_id?: string | null;
			/** Identifier of the job post resource. Null when no specific job post is associated with the application or when redacted because the caller lacks Recruiting Platform API (Beta) access; see __meta.redacted_fields for the redaction reason. Requires: Recruiting_Platform_API */
			job_post_id?: string | null;
			/** Job post; request expand=job_post to include the canonical job post resource. Null when not expanded, when no specific job post is associated with the application, or when redacted because the caller lacks Recruiting Platform API (Beta) access; see __meta.redacted_fields for the redaction… */
			job_post?: {
				/** Identifier field */
				id?: string | null;
				/** Record creation date */
				created_at?: string | null;
				/** Record update date */
				updated_at?: string | null;
				/** Identifier of the parent Job Requisition resource. Applications use the legacy field name job_id for the same resource. Null when the parent Job Requisition reference is unavailable. */
				job_requisition_id?: string | null;
				/** Parent job requisition; null when not expanded or unavailable. Request expand=job_requisition to include it Expandable field */
				job_requisition?: RipplingJobRequisition | null;
				/** Job post name */
				name?: string | null;
				/** Whether the job post is published */
				published?: boolean | null;
				/** Configured and manually entered locations associated with the job post. Configured entries expose only work_location_id; manual entries expose manual_location_id and inline location details. */
				locations?: Array<{
					/** Canonical Work Location resource identifier for a configured location; null for a manually entered location. Request expand=work_locations on the parent job post to retrieve the corresponding Work Location resources. */
					work_location_id?: string | null;
					/** Opaque job-post-local identifier for a manually entered location; null for a configured Work Location. */
					manual_location_id?: string | null;
					/** Display name for a manually entered location; null for a configured Work Location resource */
					name?: string | null;
					/** City for a manually entered location; null for a configured Work Location resource */
					city?: string | null;
					/** State or region for a manually entered location; null for a configured Work Location resource */
					state?: string | null;
					/** ISO 3166-1 alpha-2 country code for a manually entered location; null for a configured Work Location resource */
					country_code?: string | null;
					/** Workplace type for a manually entered location: ON_SITE, REMOTE, or HYBRID. Configured Work Location resources return null. */
					workplace_type?: string | null;
				}> | null;
				/** Canonical Work Location identifiers for the configured subset of locations[]. Unlike locations[], this list excludes manually entered locations and supports expand=work_locations. Returns an empty list when there are no configured locations. */
				work_location_ids?: Array<string> | null;
				/** Configured Work Location resources; request expand=work_locations to include them Expandable field */
				work_locations?: Array<RipplingWorkLocation> | null;
				/** Public job post URL; null when the post is not published */
				public_url?: string | null;
				/** BCP 47 job post language tag; defaults to en-US when not otherwise set */
				language?: string | null;
			} | null;
			/** Job requisition. This legacy field refers to the same Job Requisition resource named job_requisition on newer resources such as Job Post. For backwards compatibility, expand=job does not require job-requisitions.read, unlike Job Post's expand=job_requisition. The requisition_id field still… */
			job?: RipplingJobRequisition | null;
			/** Application url */
			url?: string | null;
		}> | null;
		/** A link to the next page of responses, or null if there are no more pages. */
		next_link?: string | null;
		/** Pass as `cursor` to read the next page; null on the last page. */
		next_cursor?: string | null;
	};
	'candidates.list': {
		__meta?: RipplingRedactedFields | null;
		results?: Array<RipplingCandidate> | null;
		/** A link to the next page of responses, or null if there are no more pages. */
		next_link?: string | null;
		/** Pass as `cursor` to read the next page; null on the last page. */
		next_cursor?: string | null;
	};
	'cardTransactions.downloadFile': FileOutput;
	'cardTransactions.get': RipplingMetaResponse & RipplingCardTransaction;
	'cardTransactions.list': {
		__meta?: RipplingRedactedFields | null;
		results?: Array<RipplingCardTransaction> | null;
		/** A link to the next page of responses, or null if there are no more pages. */
		next_link?: string | null;
		/** Pass as `cursor` to read the next page; null on the last page. */
		next_cursor?: string | null;
	};
	'cardTransactions.update': RipplingMetaResponse & RipplingCardTransaction;
	'cardTransactions.uploadAttachment': RipplingCardTransaction;
	'cardTransactions.uploadReceipt': RipplingCardTransaction;
	'companies.list': {
		__meta?: RipplingRedactedFields | null;
		results?: Array<RipplingCompany2> | null;
		/** A link to the next page of responses, or null if there are no more pages. */
		next_link?: string | null;
		/** Pass as `cursor` to read the next page; null on the last page. */
		next_cursor?: string | null;
	};
	'companyLegalEntities.get': RipplingMetaResponse & RipplingCompanyLegalEntity;
	'companyLegalEntities.list': {
		__meta?: RipplingRedactedFields | null;
		results?: Array<RipplingCompanyLegalEntity> | null;
		/** A link to the next page of responses, or null if there are no more pages. */
		next_link?: string | null;
		/** Pass as `cursor` to read the next page; null on the last page. */
		next_cursor?: string | null;
	};
	'companyLegalEntityWorkers.get': RipplingMetaResponse &
		RipplingCompanyLegalEntityWorker;
	'companyLegalEntityWorkers.list': {
		__meta?: RipplingRedactedFields | null;
		results?: Array<RipplingCompanyLegalEntityWorker> | null;
		/** A link to the next page of responses, or null if there are no more pages. */
		next_link?: string | null;
		/** Pass as `cursor` to read the next page; null on the last page. */
		next_cursor?: string | null;
	};
	'compensationBandsDetails.get': RipplingMetaResponse &
		RipplingCompensationBandsDetails;
	'compensationBandsDetails.list': {
		__meta?: RipplingRedactedFields | null;
		results?: Array<RipplingCompensationBandsDetails> | null;
		/** A link to the next page of responses, or null if there are no more pages. */
		next_link?: string | null;
		/** Pass as `cursor` to read the next page; null on the last page. */
		next_cursor?: string | null;
	};
	'compensations.get': RipplingMetaResponse & RipplingCompensation2;
	'compensations.list': {
		__meta?: RipplingRedactedFields | null;
		results?: Array<RipplingCompensation2> | null;
		/** A link to the next page of responses, or null if there are no more pages. */
		next_link?: string | null;
		/** Pass as `cursor` to read the next page; null on the last page. */
		next_cursor?: string | null;
	};
	'customFields.list': {
		__meta?: RipplingRedactedFields | null;
		results?: Array<{
			/** Identifier field */
			id?: string | null;
			/** Record creation date */
			created_at?: string | null;
			/** Record update date */
			updated_at?: string | null;
			/** The name of the custom field. */
			name?: string | null;
			/** The description of the custom field. */
			description?: string | null;
			/** Whether the custom field is required. */
			required?: boolean | null;
			/** The data type of the custom field. */
			type?: string | null;
			/** The available choice values for SELECT and RADIO custom fields. Null for other field types. */
			options?: Array<string> | null;
		}> | null;
		/** A link to the next page of responses, or null if there are no more pages. */
		next_link?: string | null;
		/** Pass as `cursor` to read the next page; null on the last page. */
		next_cursor?: string | null;
	};
	'customObjectComments.checkMentionAccess': {
		/** Record access in the same order as requested worker IDs. */
		results?: Array<{
			/** Worker ID from the request. */
			worker_id?: string | null;
			/** Whether the worker can currently read the record; notification delivery is not guaranteed. */
			has_record_access?: boolean | null;
		}> | null;
	};
	'customObjectComments.create': RipplingCustomObjectComment;
	'customObjectComments.delete': {
		/** Rippling accepted the call; it answered with no body. */
		success: true;
	};
	'customObjectComments.get': RipplingCustomObjectComment;
	'customObjectComments.getReadState': RipplingCustomObjectCommentReadState;
	'customObjectComments.list': {
		results?: Array<RipplingCustomObjectComment> | null;
		next_link?: string | null;
		/** Pass as `cursor` to read the next page; null on the last page. */
		next_cursor?: string | null;
	};
	'customObjectComments.markRead': RipplingCustomObjectCommentReadState;
	'customObjectComments.update': RipplingCustomObjectComment;
	'customObjectFields.create': RipplingCustomObjectField;
	'customObjectFields.delete': {
		/** Rippling accepted the call; it answered with no body. */
		success: true;
	};
	'customObjectFields.get': RipplingCustomObjectField;
	'customObjectFields.list': {
		results?: Array<RipplingCustomObjectField> | null;
		/** A link to the next page of responses, or null if there are no more pages. */
		next_link?: string | null;
		/** Pass as `cursor` to read the next page; null on the last page. */
		next_cursor?: string | null;
	};
	'customObjectFields.update': RipplingCustomObjectField;
	'customObjectRecords.bulkDelete': {
		/** IDs whose deletions were applied. May be empty; excludes actions awaiting approval. */
		deleted_record_ids?: Array<string> | null;
	};
	'customObjectRecords.bulkUpdate': {
		data?: Array<
			| RipplingCustomObjectDataRow
			| {
					/** The identifier of the successfully written record. */
					id?: string | null;
			  }
		> | null;
	};
	'customObjectRecords.bulkUpsert': {
		data?: Array<
			| RipplingCustomObjectDataRow
			| {
					/** The identifier of the successfully written record. */
					id?: string | null;
			  }
		> | null;
	};
	'customObjectRecords.delete': {
		/** Rippling accepted the call; it answered with no body. */
		success: true;
	};
	'customObjectRecords.get': RipplingCustomObjectDataRow;
	'customObjectRecords.getByExternalId': RipplingCustomObjectDataRow;
	'customObjectRecords.list': {
		results?: Array<RipplingCustomObjectDataRow> | null;
		/** A link to the next page of responses, or null if there are no more pages. */
		next_link?: string | null;
		/** Pass as `cursor` to read the next page; null on the last page. */
		next_cursor?: string | null;
	};
	'customObjectRecords.listHistory': {
		results?: Array<{
			/** Stable audit event ID. */
			id?: string | null;
			/** ID of the record named in the request path. */
			record_id?: string | null;
			/** Time of the change in ISO 8601 UTC with a +00:00 offset. Nonzero microseconds are preserved as six fractional digits (e.g. 2026-01-05T18:01:22.123456+00:00); whole seconds omit the fraction. */
			changed_at?: string | null;
			/** ID of the worker who made the change, or `null` if not recorded. Filter using `changed_by_worker_id eq` or request the current Worker via `expand=changed_by_worker` with separate Worker-read authorization. */
			changed_by_worker_id?: string | null;
			/** Current Worker, with the same redactions as `GET /workers/{id}/`. Absent unless expanded. */
			changed_by_worker?: RipplingWorker3 | null;
			/** `RECORD_CREATED` marks record creation; `FIELD_CHANGED` records a tracked field edit. */
			event_type?: string | null;
			/** Changed field; `null` on creation. */
			field_api_name?: string | null;
			/** `INCLUDED`: both values are present, with `null` for an empty value. `UNAVAILABLE`: neither value is returned for this type (including files and references). On record creation, the status and both values are `null`. */
			value_status?: string | null;
			/** Value before the edit; `null` on creation, omitted when `UNAVAILABLE`. `null` means empty. Text (including full long text) is a string. `NUMBER` and `PERCENTAGE` are decimal strings without display formatting (e.g. '12.500000', no percent sign). `DATE` is `YYYY-MM-DD` without a time zone.… */
			old_value?:
				| (
						| string
						| null
						| boolean
						| Array<string>
						| RipplingRecordDetailCurrency
				  )
				| null;
			/** Value after the edit; `null` on creation, omitted when `UNAVAILABLE`. `null` means empty. Text (including full long text) is a string. `NUMBER` and `PERCENTAGE` are decimal strings without display formatting (e.g. '12.500000', no percent sign). `DATE` is `YYYY-MM-DD` without a time zone.… */
			new_value?:
				| (
						| string
						| null
						| boolean
						| Array<string>
						| RipplingRecordDetailCurrency
				  )
				| null;
		}> | null;
		next_link?: string | null;
		/** Pass as `cursor` to read the next page; null on the last page. */
		next_cursor?: string | null;
	};
	'customObjectRecords.query': {
		results?: Array<RipplingCustomObjectDataRow> | null;
		cursor?: string | null;
	};
	'customObjectRecords.update': {
		data?:
			| (
					| RipplingCustomObjectDataRow
					| {
							/** The identifier of the successfully written record. */
							id?: string | null;
					  }
			  )
			| null;
	};
	'customObjectRecords.upsert': {
		data?:
			| (
					| RipplingCustomObjectDataRow
					| {
							/** The identifier of the successfully written record. */
							id?: string | null;
					  }
			  )
			| null;
	};
	'customObjects.create': RipplingCustomObject;
	'customObjects.delete': {
		/** Rippling accepted the call; it answered with no body. */
		success: true;
	};
	'customObjects.get': RipplingCustomObject;
	'customObjects.list': {
		results?: Array<RipplingCustomObject> | null;
		/** A link to the next page of responses, or null if there are no more pages. */
		next_link?: string | null;
		/** Pass as `cursor` to read the next page; null on the last page. */
		next_cursor?: string | null;
	};
	'customObjects.update': RipplingCustomObject;
	'customSettings.create': RipplingMetaResponse & RipplingSetting;
	'customSettings.delete': {
		/** Rippling accepted the call; it answered with no body. */
		success: true;
	};
	'customSettings.get': RipplingMetaResponse & RipplingSetting;
	'customSettings.list': {
		__meta?: RipplingRedactedFields | null;
		results?: Array<RipplingSetting> | null;
		/** A link to the next page of responses, or null if there are no more pages. */
		next_link?: string | null;
		/** Pass as `cursor` to read the next page; null on the last page. */
		next_cursor?: string | null;
	};
	'customSettings.update': RipplingMetaResponse & RipplingSetting;
	'departments.create': RipplingMetaResponse & RipplingDepartment;
	'departments.get': RipplingMetaResponse & RipplingDepartment;
	'departments.list': {
		__meta?: RipplingRedactedFields | null;
		results?: Array<RipplingDepartment> | null;
		/** A link to the next page of responses, or null if there are no more pages. */
		next_link?: string | null;
		/** Pass as `cursor` to read the next page; null on the last page. */
		next_cursor?: string | null;
	};
	'departments.update': RipplingMetaResponse & RipplingDepartment;
	'deviceOrders.get': RipplingMetaResponse & RipplingDeviceOrder;
	'deviceOrders.list': {
		__meta?: RipplingRedactedFields | null;
		results?: Array<RipplingDeviceOrder> | null;
		/** A link to the next page of responses, or null if there are no more pages. */
		next_link?: string | null;
		/** Pass as `cursor` to read the next page; null on the last page. */
		next_cursor?: string | null;
	};
	'devices.get': RipplingMetaResponse & RipplingDevice;
	'devices.list': {
		__meta?: RipplingRedactedFields | null;
		results?: Array<RipplingDevice> | null;
		/** A link to the next page of responses, or null if there are no more pages. */
		next_link?: string | null;
		/** Pass as `cursor` to read the next page; null on the last page. */
		next_cursor?: string | null;
	};
	'draftHires.create': {
		/** List of invalid draft hire requests */
		invalid_items?: Array<RipplingDraftHireResult> | null;
		/** Detailed results for each draft hire item */
		successful_results?: Array<RipplingDraftHireResult> | null;
	};
	'draftTransitions.create': {
		/** Request identifier to poll with GET /draft-transitions/{id}/. */
		request_id?: string | null;
		/** Current processing state. ACCEPTED is queued; PROCESSING is in progress. COMPLETED, COMPLETED_WITH_WARNINGS, COMPLETED_WITH_ERRORS, and FAILED are terminal states. */
		status?: string | null;
		/** Number of items accepted in the original request. */
		submitted_count?: number | null;
		/** True for a newly accepted request; false for an idempotent replay. */
		created?: boolean | null;
	};
	'draftTransitions.get': {
		/** Identifier of the submitted draft transition request. */
		request_id?: string | null;
		/** Current processing state. Continue polling while ACCEPTED or PROCESSING. COMPLETED, COMPLETED_WITH_WARNINGS, COMPLETED_WITH_ERRORS, and FAILED are terminal states. */
		status?: string | null;
		/** Total number of items accepted in the original request. */
		submitted_count?: number | null;
		/** Number of completed items, including items completed with warnings. */
		completed_count?: number | null;
		/** Number of items completed with warnings; these are also included in completed_count. */
		warning_count?: number | null;
		/** Number of failed items. */
		failed_count?: number | null;
		/** Details for items completed with warnings; empty when none have warnings. */
		warning_items?: Array<{
			/** Zero-based index of this item in the submitted items array. */
			index?: number | null;
			/** Target worker identifier, matching the id returned by GET /workers/{id}/. */
			worker_id?: string | null;
			/** Item processing state; warning items have COMPLETED_WITH_WARNINGS status. */
			status?: string | null;
			/** Warnings associated with this completed item. Review the draft before applying it. */
			warnings?: Array<RipplingDraftTransitionFeedbackResponse> | null;
		}> | null;
		/** Details for failed items; empty when none have failed. */
		failed_items?: Array<{
			/** Zero-based index of this item in the submitted items array. */
			index?: number | null;
			/** Target worker identifier, matching the id returned by GET /workers/{id}/. */
			worker_id?: string | null;
			/** Item processing state; failed items have FAILED status. */
			status?: string | null;
			/** Errors explaining why this item failed. */
			errors?: Array<RipplingDraftTransitionFeedbackResponse> | null;
		}> | null;
	};
	'employeeDocuments.create': {
		/** Items rejected before per-document processing */
		invalid_items?: Array<RipplingEmployeeDocumentResult> | null;
		/** Items where the role was located and per-document processing was attempted */
		successful_results?: Array<RipplingEmployeeDocumentResult> | null;
	};
	'employmentTypes.get': RipplingMetaResponse & RipplingCompanyEmploymentType;
	'employmentTypes.list': {
		__meta?: RipplingRedactedFields | null;
		results?: Array<RipplingCompanyEmploymentType> | null;
		/** A link to the next page of responses, or null if there are no more pages. */
		next_link?: string | null;
		/** Pass as `cursor` to read the next page; null on the last page. */
		next_cursor?: string | null;
	};
	'entitlements.list': {
		__meta?: RipplingRedactedFields | null;
		results?: Array<{
			/** Identifier field */
			id?: string | null;
			/** Description of the entitlement */
			description?: string | null;
			/** Display name of the entitlement */
			display_name?: string | null;
		}> | null;
		/** A link to the next page of responses, or null if there are no more pages. */
		next_link?: string | null;
		/** Pass as `cursor` to read the next page; null on the last page. */
		next_cursor?: string | null;
	};
	'files.download': FileOutput;
	'files.get': RipplingMetaResponse & RipplingFileDocumentDTO;
	'files.upload': RipplingFileDocumentDTO;
	'financeCategories.get': RipplingMetaResponse & RipplingCategory;
	'financeCategories.list': {
		__meta?: RipplingRedactedFields | null;
		results?: Array<RipplingCategory> | null;
		/** A link to the next page of responses, or null if there are no more pages. */
		next_link?: string | null;
		/** Pass as `cursor` to read the next page; null on the last page. */
		next_cursor?: string | null;
	};
	'financeVendors.get': RipplingMetaResponse & RipplingVendorResource;
	'financeVendors.list': {
		__meta?: RipplingRedactedFields | null;
		results?: Array<RipplingVendorResource> | null;
		/** A link to the next page of responses, or null if there are no more pages. */
		next_link?: string | null;
		/** Pass as `cursor` to read the next page; null on the last page. */
		next_cursor?: string | null;
	};
	'functionDeployments.create': RipplingMetaResponse &
		RipplingFunctionDeployment;
	'functionDeployments.get': RipplingFunctionDeployment;
	'functionDeployments.list': {
		results?: Array<RipplingFunctionDeployment> | null;
	};
	'functionDeployments.listLogs': {
		results?: Array<{
			/** The log message */
			message?: string | null;
			/** The sequence number of the log line */
			sequence_num?: number | null;
			/** The log timestamp */
			timestamp?: string | null;
			/** The log level */
			level?: string | null;
			/** Parameters associated with the log line */
			params?: Record<string, RipplingJsonValue> | null;
		}> | null;
	};
	'functionExecutions.create': RipplingMetaResponse & RipplingFunctionExecution;
	'functionExecutions.get': RipplingFunctionExecution;
	'functionExecutions.list': {
		results?: Array<RipplingFunctionExecution> | null;
		/** A link to the next page of responses, or null if there are no more pages. */
		next_link?: string | null;
		/** Pass as `cursor` to read the next page; null on the last page. */
		next_cursor?: string | null;
	};
	'functionExecutions.listLogs': {
		results?: Array<{
			/** The log message */
			message?: string | null;
			/** The sequence number of the log line */
			sequence_num?: number | null;
			/** The log timestamp */
			timestamp?: string | null;
			/** The log level */
			level?: string | null;
			/** Parameters associated with the log line */
			params?: Record<string, RipplingJsonValue> | null;
		}> | null;
	};
	'functions.create': RipplingMetaResponse & RipplingFunction;
	'functions.createDevBundle': RipplingMetaResponse & {
		/** The bundle contents as a base64 encoded zip */
		contents?: string | null;
	};
	'functions.delete': {
		/** Rippling accepted the call; it answered with no body. */
		success: true;
	};
	'functions.get': RipplingFunction2;
	'functions.list': {
		results?: Array<RipplingFunction2> | null;
		/** A link to the next page of responses, or null if there are no more pages. */
		next_link?: string | null;
		/** Pass as `cursor` to read the next page; null on the last page. */
		next_cursor?: string | null;
	};
	'functions.update': RipplingMetaResponse & RipplingFunction;
	'headcountPositions.get': RipplingMetaResponse & RipplingHeadcountPosition;
	'headcountPositions.list': {
		__meta?: RipplingRedactedFields | null;
		results?: Array<RipplingHeadcountPosition> | null;
		/** A link to the next page of responses, or null if there are no more pages. */
		next_link?: string | null;
		/** Pass as `cursor` to read the next page; null on the last page. */
		next_cursor?: string | null;
	};
	'headcountPriorities.get': RipplingMetaResponse & RipplingHeadcountPriority;
	'headcountPriorities.list': {
		__meta?: RipplingRedactedFields | null;
		results?: Array<RipplingHeadcountPriority> | null;
		/** A link to the next page of responses, or null if there are no more pages. */
		next_link?: string | null;
		/** Pass as `cursor` to read the next page; null on the last page. */
		next_cursor?: string | null;
	};
	'jobAssignments.create': RipplingMetaResponse & RipplingJobAssignment;
	'jobAssignments.delete': {
		/** Rippling accepted the call; it answered with no body. */
		success: true;
	};
	'jobAssignments.get': RipplingMetaResponse & RipplingJobAssignment;
	'jobAssignments.list': {
		__meta?: RipplingRedactedFields | null;
		results?: Array<RipplingJobAssignment> | null;
		/** A link to the next page of responses, or null if there are no more pages. */
		next_link?: string | null;
		/** Pass as `cursor` to read the next page; null on the last page. */
		next_cursor?: string | null;
	};
	'jobAssignments.listChangeLog': {
		__meta?: RipplingRedactedFields | null;
		results?: Array<RipplingAttributeChangeDetails> | null;
		/** A link to the next page of responses, or null if there are no more pages. */
		next_link?: string | null;
		/** Pass as `cursor` to read the next page; null on the last page. */
		next_cursor?: string | null;
	};
	'jobAssignments.update': RipplingMetaResponse & RipplingJobAssignment;
	'jobCodes.create': RipplingMetaResponse & RipplingJobCode;
	'jobCodes.delete': {
		/** Rippling accepted the call; it answered with no body. */
		success: true;
	};
	'jobCodes.get': RipplingMetaResponse & RipplingJobCode;
	'jobCodes.list': {
		__meta?: RipplingRedactedFields | null;
		results?: Array<RipplingJobCode> | null;
		/** A link to the next page of responses, or null if there are no more pages. */
		next_link?: string | null;
		/** Pass as `cursor` to read the next page; null on the last page. */
		next_cursor?: string | null;
	};
	'jobCodes.listChangeLog': {
		__meta?: RipplingRedactedFields | null;
		results?: Array<RipplingAttributeChangeDetails> | null;
		/** A link to the next page of responses, or null if there are no more pages. */
		next_link?: string | null;
		/** Pass as `cursor` to read the next page; null on the last page. */
		next_cursor?: string | null;
	};
	'jobCodes.update': RipplingMetaResponse & RipplingJobCode;
	'jobDimensions.create': RipplingMetaResponse & RipplingJobDimension;
	'jobDimensions.delete': {
		/** Rippling accepted the call; it answered with no body. */
		success: true;
	};
	'jobDimensions.get': RipplingMetaResponse & RipplingJobDimension;
	'jobDimensions.list': {
		__meta?: RipplingRedactedFields | null;
		results?: Array<RipplingJobDimension> | null;
		/** A link to the next page of responses, or null if there are no more pages. */
		next_link?: string | null;
		/** Pass as `cursor` to read the next page; null on the last page. */
		next_cursor?: string | null;
	};
	'jobDimensions.update': RipplingMetaResponse & RipplingJobDimension;
	'jobFunctions.get': RipplingMetaResponse & RipplingJobFunction;
	'jobFunctions.list': {
		__meta?: RipplingRedactedFields | null;
		results?: Array<RipplingJobFunction> | null;
		/** A link to the next page of responses, or null if there are no more pages. */
		next_link?: string | null;
		/** Pass as `cursor` to read the next page; null on the last page. */
		next_cursor?: string | null;
	};
	'jobPayRateExceptions.get': RipplingMetaResponse &
		RipplingJobPayRateException2;
	'jobPayRateExceptions.list': {
		__meta?: RipplingRedactedFields | null;
		results?: Array<RipplingJobPayRateException2> | null;
		/** A link to the next page of responses, or null if there are no more pages. */
		next_link?: string | null;
		/** Pass as `cursor` to read the next page; null on the last page. */
		next_cursor?: string | null;
	};
	'jobPayRateExceptions.listChangeLog': {
		__meta?: RipplingRedactedFields | null;
		results?: Array<RipplingAttributeChangeDetails> | null;
		/** A link to the next page of responses, or null if there are no more pages. */
		next_link?: string | null;
		/** Pass as `cursor` to read the next page; null on the last page. */
		next_cursor?: string | null;
	};
	'jobRequisitions.create': RipplingMetaResponse & {
		/** Identifier field */
		id?: string | null;
		/** Record creation date */
		created_at?: string | null;
		/** Record update date */
		updated_at?: string | null;
		/** Title/name of the job requisition */
		name?: string | null;
		/** Customer-defined requisition ID. Auto-generated if not provided. */
		requisition_id?: string | null;
		/** Job requisition status (e.g., DRAFT, OPEN, CLOSED) */
		status?: string | null;
		/** Job description */
		description?: string | null;
		/** Internal employee title */
		title?: string | null;
		/** List of department IDs */
		departments?: Array<string> | null;
		/** List of team IDs */
		teams?: Array<string> | null;
		/** List of work location IDs */
		work_locations?: Array<string> | null;
		/** List of level IDs */
		levels?: Array<string> | null;
		/** Company employment type ID */
		employment_type_id?: string | null;
		/** Hiring manager role ID */
		hiring_manager_id?: string | null;
		/** Primary recruiter role ID */
		recruiter_id?: string | null;
		/** List of secondary recruiter role IDs */
		secondary_recruiters?: Array<string> | null;
		/** Sourcer role ID */
		sourcer_id?: string | null;
		/** Coordinator role ID */
		coordinator_id?: string | null;
		/** Salary type */
		salary_type?: string | null;
		/** Salary unit (HOUR, DAY, WEEK, MONTH, YEAR, PAY_PERIOD) */
		salary_unit?: string | null;
		/** Salary amount per unit */
		salary_per_unit?: number | null;
		/** Salary range lower bound */
		salary_per_unit_low?: number | null;
		/** Salary range upper bound */
		salary_per_unit_high?: number | null;
		/** Salary currency code */
		salary_currency?: string | null;
		/** Target close date */
		target_close?: string | null;
		/** Target employee start date */
		target_employee_start_date?: string | null;
		/** Whether this is an evergreen requisition */
		is_evergreen?: boolean | null;
		/** Whether this requisition is confidential */
		confidential?: boolean | null;
		/** List of role IDs allowed to view confidential requisition */
		confidential_whitelist?: Array<string> | null;
		/** Whether to default to private invites */
		default_private_invites?: boolean | null;
		/** Pipeline plan ID to use for this requisition */
		pipeline_plan_id?: string | null;
	};
	'jobRequisitions.get': RipplingMetaResponse & RipplingJobRequisition;
	'jobRequisitions.list': {
		__meta?: RipplingRedactedFields | null;
		results?: Array<RipplingJobRequisition> | null;
		/** A link to the next page of responses, or null if there are no more pages. */
		next_link?: string | null;
		/** Pass as `cursor` to read the next page; null on the last page. */
		next_cursor?: string | null;
	};
	'kioskBadges.create': RipplingMetaResponse & RipplingTimeKioskBadge;
	'kioskBadges.delete': {
		/** Rippling accepted the call; it answered with no body. */
		success: true;
	};
	'kioskBadges.get': RipplingMetaResponse & RipplingTimeKioskBadge;
	'kioskBadges.list': {
		__meta?: RipplingRedactedFields | null;
		results?: Array<RipplingTimeKioskBadge> | null;
		/** A link to the next page of responses, or null if there are no more pages. */
		next_link?: string | null;
		/** Pass as `cursor` to read the next page; null on the last page. */
		next_cursor?: string | null;
	};
	'kioskBadges.update': RipplingMetaResponse & RipplingTimeKioskBadge;
	'leaveAccruals.create': RipplingMetaResponse & RipplingLeaveAccrual;
	'leaveAccruals.get': RipplingMetaResponse & RipplingLeaveAccrual;
	'leaveAccruals.list': {
		__meta?: RipplingRedactedFields | null;
		results?: Array<RipplingLeaveAccrual> | null;
		/** A link to the next page of responses, or null if there are no more pages. */
		next_link?: string | null;
		/** Pass as `cursor` to read the next page; null on the last page. */
		next_cursor?: string | null;
	};
	'leaveBalances.get': RipplingMetaResponse & RipplingLeaveBalance;
	'leaveBalances.list': {
		__meta?: RipplingRedactedFields | null;
		results?: Array<RipplingLeaveBalance> | null;
		/** A link to the next page of responses, or null if there are no more pages. */
		next_link?: string | null;
		/** Pass as `cursor` to read the next page; null on the last page. */
		next_cursor?: string | null;
	};
	'leaveRequests.create': RipplingMetaResponse & RipplingLeaveRequest;
	'leaveRequests.get': RipplingMetaResponse & RipplingLeaveRequest;
	'leaveRequests.list': {
		__meta?: RipplingRedactedFields | null;
		results?: Array<RipplingLeaveRequest> | null;
		/** A link to the next page of responses, or null if there are no more pages. */
		next_link?: string | null;
		/** Pass as `cursor` to read the next page; null on the last page. */
		next_cursor?: string | null;
	};
	'leaveRequests.update': RipplingMetaResponse & RipplingLeaveRequest;
	'leaveTypes.get': RipplingMetaResponse & RipplingLeaveType;
	'leaveTypes.list': {
		__meta?: RipplingRedactedFields | null;
		results?: Array<RipplingLeaveType> | null;
		/** A link to the next page of responses, or null if there are no more pages. */
		next_link?: string | null;
		/** Pass as `cursor` to read the next page; null on the last page. */
		next_cursor?: string | null;
	};
	'legalEntities.get': RipplingMetaResponse & RipplingLegalEntity;
	'legalEntities.list': {
		__meta?: RipplingRedactedFields | null;
		results?: Array<RipplingLegalEntity> | null;
		/** A link to the next page of responses, or null if there are no more pages. */
		next_link?: string | null;
		/** Pass as `cursor` to read the next page; null on the last page. */
		next_cursor?: string | null;
	};
	'levels.create': RipplingMetaResponse & RipplingLevel;
	'levels.delete': {
		/** Rippling accepted the call; it answered with no body. */
		success: true;
	};
	'levels.get': RipplingMetaResponse & RipplingLevel;
	'levels.list': {
		__meta?: RipplingRedactedFields | null;
		results?: Array<RipplingLevel> | null;
		/** A link to the next page of responses, or null if there are no more pages. */
		next_link?: string | null;
		/** Pass as `cursor` to read the next page; null on the last page. */
		next_cursor?: string | null;
	};
	'levels.update': RipplingMetaResponse & RipplingLevel;
	'locationFactors.get': RipplingMetaResponse & RipplingLocationFactor;
	'locationFactors.list': {
		__meta?: RipplingRedactedFields | null;
		results?: Array<RipplingLocationFactor> | null;
		/** A link to the next page of responses, or null if there are no more pages. */
		next_link?: string | null;
		/** Pass as `cursor` to read the next page; null on the last page. */
		next_cursor?: string | null;
	};
	'mcpListings.createLogoUpload': {
		/** Storage URL for the multipart POST. */
		upload_url?: string | null;
		/** Signed form fields to send before the file part. */
		upload_fields?: Record<string, string> | null;
		/** URLs to include when attaching the uploaded logo to the draft. */
		url_data?: {
			/** Object URL to attach to the listing after upload. */
			s3_url?: string | null;
			/** Signed preview URL to include when attaching the logo. */
			preview_url?: string | null;
		} | null;
	};
	'mcpListings.deleteDraft': {
		/** Rippling accepted the call; it answered with no body. */
		success: true;
	};
	'mcpListings.updateConfiguration': {
		/** The listing ID. */
		listing_id?: string | null;
		/** The listing name or display name. */
		name?: string | null;
		/** The listing lifecycle status. */
		status?: string | null;
		/** The listing app type. */
		type?: string | null;
		/** The publisher company ID that owns this listing. */
		owner_company_id?: string | null;
		/** The listing icon URL. */
		icon?: string | null;
		/** The current published slot status. */
		published_status?: string | null;
		/** The current published or delisted version ID. */
		published_version_id?: string | null;
		/** The current draft-cycle slot status. */
		draft_status?: string | null;
		/** The current draft-cycle version ID. */
		draft_version_id?: string | null;
		/** The current editable or review listing version. */
		draft_version?: RipplingListingVersionDTO | null;
		/** The current published or delisted listing version. */
		published_or_delisted_version?: RipplingListingVersionDTO | null;
		/** Read-only MCP configuration. Omitted for package listings and null until configuration is saved. */
		mcp_configuration?: {
			/** The edit revision to send with the next `PATCH` request. */
			revision?: number | null;
			/** The draft or published listing version this configuration describes. */
			version_id?: string | null;
			/** The saved publisher form, with private review fields omitted. */
			payload?: {
				/** Listing name, description, logo, and category. */
				listing?: {
					/** The server name shown in the catalog. */
					display_name?: string | null;
					/** The URL slug for the listing. */
					slug?: string | null;
					/** The server description shown in the catalog. */
					description?: string | null;
					/** The MCP catalog category. */
					category?: string | null;
					/** The logo attached to the listing. */
					logo?: {
						/** The uploaded logo filename. */
						name?: string | null;
						/** The MIME type of the uploaded logo. */
						type?: string | null;
						/** The stored logo URL. */
						url?: string | null;
					} | null;
					/** Whether the server is publicly available. */
					publicly_available?: boolean | null;
					/** URLs where the server is also listed. */
					other_marketplace_urls?: Array<string> | null;
				} | null;
				/** Publisher identity and policy details. */
				publisher?: {
					/** The publisher name shown in the catalog. */
					company_name?: string | null;
					/** The publisher website URL. */
					publisher_website_url?: string | null;
					/** The server documentation URL. */
					documentation_url?: string | null;
					/** The email address or URL for customer support. */
					support_contact?: string | null;
					/** The server privacy policy URL. */
					privacy_policy_url?: string | null;
					/** The server terms of service URL. */
					terms_of_service_url?: string | null;
					/** The publisher's privacy policy attestations. */
					privacy_policy_coverage?: RipplingMCPListingPrivacyCoverageDTO | null;
				} | null;
				/** Remote server URL, capabilities, and authentication details. */
				server?: RipplingMCPListingServerDTO | null;
				/** Gateway URL and review attestations. */
				verification?: {
					/** The Rippling Gateway URL supplied for review. */
					rippling_gateway_url?: string | null;
					/** Whether the publisher owns the APIs used by the server. */
					owns_underlying_apis?: boolean | null;
					/** Whether the publisher agrees to the change management requirements. */
					accepts_change_management?: boolean | null;
					/** Whether the publisher authorizes security testing. */
					authorizes_security_testing?: boolean | null;
				} | null;
			} | null;
			/** The DNS record and verification state for the saved server URL. */
			domain_verification?: {
				/** NOT_STARTED before the first check, IN_PROGRESS while DNS checks retry, and VERIFIED when the record matches. Clients must handle unknown values. */
				status?: string | null;
				/** The hostname from the saved server URL. Null before a URL is set. */
				hostname?: string | null;
				/** The TXT record to add before starting verification. Null before a hostname is known. */
				record?: {
					/** The DNS resource record type to add. This is TXT. */
					type?: string | null;
					/** The DNS hostname where you add the TXT record. */
					name?: string | null;
					/** The recommended DNS time to live in seconds, as a string. */
					ttl?: string | null;
					/** The listing-specific TXT record value. */
					value?: string | null;
				} | null;
			} | null;
		} | null;
		/** Catalog setup for a published MCP listing. PENDING means there is no confirmed outcome yet. PROVISIONED means the owned catalog entry exists. FAILED means the worker reported a terminal failure. Omitted for other listings and before publication. Clients must handle unknown values. */
		catalog_status?: string | null;
		/** Creation timestamp. */
		created_at?: string | null;
		/** Last update timestamp. */
		updated_at?: string | null;
	};
	'mcpListings.verifyDomain': {
		/** Whether the current hostname is verified. */
		verified?: boolean | null;
		/** Whether DNS verification retries are pending. */
		in_progress?: boolean | null;
		/** The hostname checked for the listing-specific TXT record. */
		hostname?: string | null;
	};
	'objectCategories.create': RipplingObjectCategory;
	'objectCategories.delete': {
		/** Rippling accepted the call; it answered with no body. */
		success: true;
	};
	'objectCategories.get': RipplingObjectCategory;
	'objectCategories.list': {
		results?: Array<RipplingObjectCategory> | null;
		/** A link to the next page of responses, or null if there are no more pages. */
		next_link?: string | null;
		/** Pass as `cursor` to read the next page; null on the last page. */
		next_cursor?: string | null;
	};
	'objectCategories.update': RipplingObjectCategory;
	'objectSchemas.describe': {
		/** RQL model name, for example `Department`. */
		model?: string | null;
		/** Human-readable model name. */
		display_name?: string | null;
		/** Model namespace, for example `static`. */
		namespace?: string | null;
		/** Model documentation, possibly empty. */
		description?: string | null;
		/** Whether analytical RQL supports this model. */
		arql_enabled?: boolean | null;
		/** Whether transactional RQL supports this model. */
		trql_enabled?: boolean | null;
		/** Navigable catalog queries for model and field discovery. */
		example_queries?: Record<string, string> | null;
		/** Permission-filtered query descriptions in `fields`, with supported lookups and synthetic columns; these are distinct from canonical `Field__on` rows. Optional `back_references` contains canonical field rows plus `virtual_edge` traversal metadata, which catalog expansions omit. Nested pages… */
		relations?: {
			/** Field descriptions for query discovery, including synthetic catalog columns. */
			fields?: {
				/** Permission-filtered field descriptions with supported lookups, including synthetic catalog columns. Descriptions have their own required properties and are distinct from canonical `Field__on` rows returned by catalog reads and expansions. */
				results?: Array<{
					/** Row identifier; URL-encode this returned value unchanged for retrieval. */
					id?: string | null;
					/** Namespace that owns the catalog entry, for example `static`; `null` when no namespace is supplied. */
					namespace?: string | null;
					/** Human-readable label for this catalog entry, localized when a translation is available. */
					display_name?: string | null;
					/** Documentation supplied by the model or field provider; may be empty. */
					description?: string | null;
					/** Canonical RQL identifier used to refer to this model or field in queries. */
					rql_name?: string | null;
					/** Whether analytical RQL supports this model or field. */
					arql_enabled?: boolean | null;
					/** Whether transactional RQL supports this model or field. */
					trql_enabled?: boolean | null;
					/** Canonical `Model__on` row identifier of the model that defines this field. When non-null, URL-encode the value unchanged as `record_id` and retrieve `GET /schemas/catalog/Model__on/records/{record_id}/`. */
					model_reference?: string | null;
					/** Canonical `Model__on` row identifier targeted by this relationship field, or `null` for a scalar field. When non-null, URL-encode the value unchanged as `record_id` and retrieve `GET /schemas/catalog/Model__on/records/{record_id}/`. */
					edge_reference?: string | null;
					/** Identifier of the provider record from which this field metadata was derived; not the catalog retrieve identifier. */
					source_row_id?: string | null;
					/** Whether the provider hides this field from reporting, or `null` when it does not supply that setting. */
					report_hidden?: boolean | null;
					/** Whether the provider classifies this relationship as one-to-one, or `null` when that classification is unavailable. */
					is_one_to_one_reference?: boolean | null;
					/** Provider-defined semantic type label, for example `money`. This vocabulary is open. Clients must handle unknown values. */
					semantic_type?: string | null;
					/** Provider-defined enum classification, for example `currency_enum`; not the allowed choice values. This vocabulary is open. Clients must handle unknown values. */
					enum_type?: string | null;
					/** Provider-defined base type label. Known examples include `text` and `enum`. This vocabulary is open. Clients must handle unknown values. */
					base_type?: string | null;
					/** Whether the field contains a list of values, or `null` when the provider does not supply that setting. */
					is_list?: boolean | null;
					/** Whether the provider marks this field as encrypted, or `null` when that information is unavailable. */
					is_encrypted?: boolean | null;
					/** Requested reverse relations, with permission-filtered rows and continuation URLs. */
					relations?: {
						choices?: RipplingSchemaChoicePage | null;
					} | null;
					/** Supported V2 filter operators for this field. */
					supported_lookups?: Array<string> | null;
					/** Column origin. The only emitted value is `system`, identifying a synthetic catalog column. This property is absent for ordinary catalog-backed fields. */
					source?: string | null;
				}> | null;
				/** Continuation URL with the original query, or `null` on the last page. */
				next_link?: string | null;
				/** Requested page size, from 1 to 100; default 50. */
				limit?: number | null;
				/** Whether another page is available. */
				has_more?: boolean | null;
			} | null;
			/** Describe-only page of canonical incoming field rows with virtual-edge traversal metadata. */
			back_references?: {
				/** Full permission-filtered `Field__on` rows whose `edge_reference` points to the described model. Catalog `Model__on.back_references` expansions return the same row shape in `SchemaFieldPage`, without this describe-only page's `virtual_edge` metadata. */
				results?: Array<RipplingSchemaFieldRow> | null;
				/** Continuation URL with the original query, or `null` on the last page. */
				next_link?: string | null;
				/** Requested page size, from 1 to 100; default 50. */
				limit?: number | null;
				/** Whether another page is available. */
				has_more?: boolean | null;
				/** Relationship name, source catalog and an example traversal URL. */
				virtual_edge?: {
					/** Reverse relation name to pass to `expand`; currently `back_references`. */
					name?: string | null;
					/** Catalog on which the reverse relation is defined; currently `Model__on`. */
					source_model?: string | null;
					/** Relative API URL showing how to expand this relation on the described model's catalog record. */
					example?: string | null;
				} | null;
			} | null;
		} | null;
	};
	'objectSchemas.getRecord':
		| RipplingSchemaModelRow
		| RipplingSchemaFieldRow
		| RipplingSchemaChoiceRow
		| RipplingSchemaCategoryRow
		| RipplingSchemaModuleRow;
	'objectSchemas.list': {
		/** Selected Platform API version. */
		api_version?: string | null;
		/** Purpose of the schema discovery API. */
		description?: string | null;
		/** Filter, expansion and pagination capabilities. */
		capabilities?: {
			/** Filter grammar and limits. */
			filters?: {
				/** Supported bounded subset of the shared V2 OData filter grammar. */
				syntax?: string | null;
			} | null;
			/** Sorting grammar and supported columns. */
			sorting?: {
				/** Single-column sorting syntax. */
				syntax?: string | null;
				/** Sortable columns for each catalog. */
				columns?: Record<string, Array<string>> | null;
			} | null;
			/** Pagination defaults and bounds. */
			pagination?: {
				/** Cursor-based pagination. */
				type?: string | null;
				/** Maximum rows per page. */
				max_limit?: number | null;
				/** Default rows per page. */
				default_limit?: number | null;
			} | null;
			/** Schema and catalog expansion limits. */
			expansion?: {
				/** Schema description expansion policy. */
				describe?: {
					/** Model schema description path template. */
					path?: string | null;
					/** Supported schema expansions. */
					syntax?: string | null;
					/** Maximum schema expansion depth. */
					max_depth?: number | null;
				} | null;
				/** Catalog row expansion policy. */
				catalog_records?: {
					/** One-level catalog relation expansion syntax. */
					syntax?: string | null;
					/** Maximum catalog expansion depth. */
					max_depth?: number | null;
					/** Supported reverse relations for each catalog. */
					relations?: Record<string, Array<string>> | null;
				} | null;
			} | null;
			/** Contract for each supported catalog, keyed by canonical RQL model name. */
			catalogs?: Record<
				string,
				{
					/** Canonical RQL catalog model name. */
					model?: string | null;
					/** Returned scalar columns. */
					columns?: Array<string> | null;
					/** Columns permitted in filters, including filter-only join keys. */
					filterable_columns?: Array<string> | null;
				}
			> | null;
		} | null;
		/** Ready-to-use discovery requests. */
		getting_started?: Record<string, string> | null;
		/** How catalog metadata represents schema. */
		discovery?: Record<string, string> | null;
	};
	'objectSchemas.listRecords': {
		/** Permission-filtered metadata rows. Columns vary by catalog (`Model__on`, `Field__on`, `Choice__on`, `Category__on` or `Module__on`); `/schemas/` lists their columns. Relations contain nested pages. No sparse projection. */
		results?: Array<
			| RipplingSchemaModelRow
			| RipplingSchemaFieldRow
			| RipplingSchemaChoiceRow
			| RipplingSchemaCategoryRow
			| RipplingSchemaModuleRow
		> | null;
		/** Continuation URL with the original query, or `null` on the last page. */
		next_link?: string | null;
		/** Requested page size, from 1 to 100; default 50. */
		limit?: number | null;
		/** Whether another page is available. */
		has_more?: boolean | null;
		/** Pass as `cursor` to read the next page; null on the last page. */
		next_cursor?: string | null;
	};
	'reimbursements.downloadFile': FileOutput;
	'reimbursements.get': RipplingMetaResponse & RipplingExpenseRequest;
	'reimbursements.list': {
		__meta?: RipplingRedactedFields | null;
		results?: Array<RipplingExpenseRequest> | null;
		/** A link to the next page of responses, or null if there are no more pages. */
		next_link?: string | null;
		/** Pass as `cursor` to read the next page; null on the last page. */
		next_cursor?: string | null;
	};
	'reimbursements.update': RipplingMetaResponse & RipplingExpenseRequest;
	'reimbursements.uploadAttachment': RipplingExpenseRequest;
	'reimbursements.uploadReceipt': RipplingExpenseRequest;
	'scheduledJobAssignments.delete': {
		/** Rippling accepted the call; it answered with no body. */
		success: true;
	};
	'scheduledJobAssignments.get': RipplingMetaResponse &
		RipplingScheduledJobAssignment;
	'scheduledJobAssignments.list': {
		__meta?: RipplingRedactedFields | null;
		results?: Array<RipplingScheduledJobAssignment> | null;
		/** A link to the next page of responses, or null if there are no more pages. */
		next_link?: string | null;
		/** Pass as `cursor` to read the next page; null on the last page. */
		next_cursor?: string | null;
	};
	'schedules.create': RipplingMetaResponse & RipplingSchedule;
	'schedules.get': RipplingMetaResponse & RipplingSchedule;
	'schedules.list': {
		__meta?: RipplingRedactedFields | null;
		results?: Array<RipplingSchedule> | null;
		/** A link to the next page of responses, or null if there are no more pages. */
		next_link?: string | null;
		/** Pass as `cursor` to read the next page; null on the last page. */
		next_cursor?: string | null;
	};
	'schedules.update': RipplingMetaResponse & RipplingSchedule;
	'shiftAssignments.create': RipplingMetaResponse & RipplingShiftAssignment;
	'shiftAssignments.get': RipplingMetaResponse & RipplingShiftAssignment;
	'shiftAssignments.list': {
		__meta?: RipplingRedactedFields | null;
		results?: Array<RipplingShiftAssignment> | null;
		/** A link to the next page of responses, or null if there are no more pages. */
		next_link?: string | null;
		/** Pass as `cursor` to read the next page; null on the last page. */
		next_cursor?: string | null;
	};
	'shiftAssignments.update': RipplingMetaResponse & RipplingShiftAssignment;
	'shiftAssignments.updateCustomFields': RipplingMetaResponse &
		RipplingShiftAssignment;
	'shiftInputs.create': RipplingMetaResponse & RipplingShiftInput;
	'shiftInputs.delete': {
		/** Rippling accepted the call; it answered with no body. */
		success: true;
	};
	'shiftInputs.get': RipplingMetaResponse & RipplingShiftInput;
	'shiftInputs.list': {
		__meta?: RipplingRedactedFields | null;
		results?: Array<RipplingShiftInput> | null;
		/** A link to the next page of responses, or null if there are no more pages. */
		next_link?: string | null;
		/** Pass as `cursor` to read the next page; null on the last page. */
		next_cursor?: string | null;
	};
	'shiftInputs.update': RipplingMetaResponse & RipplingShiftInput;
	'sites.applyFileOperations': RipplingSite;
	'sites.create': RipplingSite;
	'sites.delete': {
		/** Rippling accepted the call; it answered with no body. */
		success: true;
	};
	'sites.downloadFile': FileOutput;
	'sites.get': RipplingMetaResponse & RipplingSite;
	'sites.list': {
		__meta?: RipplingRedactedFields | null;
		results?: Array<RipplingSite> | null;
		/** A link to the next page of responses, or null if there are no more pages. */
		next_link?: string | null;
		/** Pass as `cursor` to read the next page; null on the last page. */
		next_cursor?: string | null;
	};
	'sites.listFiles': {
		/** Active bundle identifier. */
		bundle_id?: string | null;
		/** Entry path for the active bundle. */
		entry_path?: string | null;
		/** Directory path used for the listing. */
		parent_path?: string | null;
		/** Whether the listing was recursive. */
		recursive?: boolean | null;
		/** Files in the listing scope. */
		files?: Array<{
			/** Normalized file path inside the active bundle. */
			path?: string | null;
			/** File name. */
			name?: string | null;
			/** Parent directory path. */
			parent_path?: string | null;
			/** MIME content type. */
			content_type?: string | null;
			/** File size in bytes. */
			size_bytes?: number | null;
			/** SHA-256 hash of the file contents. */
			sha256?: string | null;
		}> | null;
		/** Directories in the listing scope. */
		directories?: Array<{
			/** Normalized directory path inside the active bundle. */
			path?: string | null;
			/** Directory name. */
			name?: string | null;
			/** Parent directory path. */
			parent_path?: string | null;
		}> | null;
	};
	'sites.presignUploadBatch': {
		/** Identifier for the staged upload batch. */
		upload_batch_id?: string | null;
		/** Staged files created by the upload batch. */
		files?: Array<{
			/** Any unique client-chosen id echoed with the staged file_id for correlation. Not used server-side beyond the response. */
			client_ref?: string | null;
			/** Staged upload identifier for use in create, update, or file operations after uploading bytes to S3. The id can be reused for 1 hour from presign, each attach copies the bytes into that site's bundle, a repeat attach before expiry creates another bundle, and the staged object is removed after expiry. */
			file_id?: string | null;
			/** Staged file name from the presign file_name intent. */
			file_name?: string | null;
			/** Upload status. Returns awaiting_upload after presign until the file is uploaded to S3. After the object exists in S3, status becomes active on first use. Attach does not consume the staged upload; it is removed after expiry. */
			status?: string | null;
			/** Presigned S3 POST URL for uploading the file bytes. */
			upload_url?: string | null;
			/** Form fields required for the S3 POST (send these before the file part). */
			upload_fields?: Record<string, RipplingJsonValue> | null;
		}> | null;
	};
	'sites.update': RipplingSite;
	'softwareDeployments.create': RipplingMetaResponse &
		RipplingSoftwareDeployment;
	'softwareDeployments.delete': {
		/** Rippling accepted the call; it answered with no body. */
		success: true;
	};
	'softwareDeployments.get': RipplingMetaResponse & RipplingSoftwareDeployment;
	'softwareDeployments.list': {
		__meta?: RipplingRedactedFields | null;
		results?: Array<RipplingSoftwareDeployment> | null;
		/** A link to the next page of responses, or null if there are no more pages. */
		next_link?: string | null;
		/** Pass as `cursor` to read the next page; null on the last page. */
		next_cursor?: string | null;
	};
	'softwareDeployments.update': RipplingMetaResponse &
		RipplingSoftwareDeployment;
	'ssoMe.get': {
		/** Identifier field */
		id?: string | null;
		/** Record creation date */
		created_at?: string | null;
		/** Record update date */
		updated_at?: string | null;
		/** The user's work email address. */
		work_email?: string | null;
		/** The company ID of the user. */
		company_id?: string | null;
		/** The company of the user. Expandable field */
		company?: RipplingCompany2 | null;
	};
	'supergroupExclusionMembers.list': {
		__meta?: RipplingRedactedFields | null;
		results?: Array<RipplingGroupMember> | null;
		/** A link to the next page of responses, or null if there are no more pages. */
		next_link?: string | null;
		/** Pass as `cursor` to read the next page; null on the last page. */
		next_cursor?: string | null;
	};
	'supergroupExclusionMembers.update': {
		/** Whether the operation succeeded. */
		ok?: boolean | null;
	};
	'supergroupInclusionMembers.list': {
		__meta?: RipplingRedactedFields | null;
		results?: Array<RipplingGroupMember> | null;
		/** A link to the next page of responses, or null if there are no more pages. */
		next_link?: string | null;
		/** Pass as `cursor` to read the next page; null on the last page. */
		next_cursor?: string | null;
	};
	'supergroupInclusionMembers.update': {
		/** Whether the operation succeeded. */
		ok?: boolean | null;
	};
	'supergroupMembers.list': {
		__meta?: RipplingRedactedFields | null;
		results?: Array<RipplingGroupMember> | null;
		/** A link to the next page of responses, or null if there are no more pages. */
		next_link?: string | null;
		/** Pass as `cursor` to read the next page; null on the last page. */
		next_cursor?: string | null;
	};
	'supergroups.get': RipplingMetaResponse & RipplingSupergroup;
	'supergroups.list': {
		__meta?: RipplingRedactedFields | null;
		results?: Array<RipplingSupergroup> | null;
		/** A link to the next page of responses, or null if there are no more pages. */
		next_link?: string | null;
		/** Pass as `cursor` to read the next page; null on the last page. */
		next_cursor?: string | null;
	};
	'teams.create': RipplingMetaResponse & RipplingTeam;
	'teams.delete': {
		/** Rippling accepted the call; it answered with no body. */
		success: true;
	};
	'teams.get': RipplingMetaResponse & RipplingTeam;
	'teams.list': {
		__meta?: RipplingRedactedFields | null;
		results?: Array<RipplingTeam> | null;
		/** A link to the next page of responses, or null if there are no more pages. */
		next_link?: string | null;
		/** Pass as `cursor` to read the next page; null on the last page. */
		next_cursor?: string | null;
	};
	'teams.update': RipplingMetaResponse & RipplingTeam;
	'timeCards.get': RipplingMetaResponse & RipplingTimeCard;
	'timeCards.list': {
		__meta?: RipplingRedactedFields | null;
		results?: Array<RipplingTimeCard> | null;
		/** A link to the next page of responses, or null if there are no more pages. */
		next_link?: string | null;
		/** Pass as `cursor` to read the next page; null on the last page. */
		next_cursor?: string | null;
	};
	'timeEntries.create': RipplingMetaResponse & RipplingTimeEntry;
	'timeEntries.delete': {
		/** Rippling accepted the call; it answered with no body. */
		success: true;
	};
	'timeEntries.get': RipplingMetaResponse & RipplingTimeEntry;
	'timeEntries.list': {
		__meta?: RipplingRedactedFields | null;
		results?: Array<RipplingTimeEntry> | null;
		/** A link to the next page of responses, or null if there are no more pages. */
		next_link?: string | null;
		/** Pass as `cursor` to read the next page; null on the last page. */
		next_cursor?: string | null;
	};
	'timeEntries.update': RipplingMetaResponse & RipplingTimeEntry;
	'titles.create': RipplingMetaResponse & RipplingTitle;
	'titles.delete': {
		/** Rippling accepted the call; it answered with no body. */
		success: true;
	};
	'titles.get': RipplingMetaResponse & RipplingTitle;
	'titles.list': {
		__meta?: RipplingRedactedFields | null;
		results?: Array<RipplingTitle> | null;
		/** A link to the next page of responses, or null if there are no more pages. */
		next_link?: string | null;
		/** Pass as `cursor` to read the next page; null on the last page. */
		next_cursor?: string | null;
	};
	'titles.update': RipplingMetaResponse & RipplingTitle;
	'tracks.create': RipplingMetaResponse & RipplingTrack;
	'tracks.delete': {
		/** Rippling accepted the call; it answered with no body. */
		success: true;
	};
	'tracks.get': RipplingMetaResponse & RipplingTrack;
	'tracks.list': {
		__meta?: RipplingRedactedFields | null;
		results?: Array<RipplingTrack> | null;
		/** A link to the next page of responses, or null if there are no more pages. */
		next_link?: string | null;
		/** Pass as `cursor` to read the next page; null on the last page. */
		next_cursor?: string | null;
	};
	'tracks.update': RipplingMetaResponse & RipplingTrack;
	'unassignedShifts.assign': {
		/** The ID of the newly created shift assignment */
		assignment_id?: string | null;
		/** The current number of assigned workers for this shift */
		assigned_count?: number | null;
		/** The target number of workers for this shift */
		target_count?: number | null;
		/** List of shift assignment IDs for this shift */
		assigned_shift_ids?: Array<string> | null;
	};
	'unassignedShifts.create': RipplingMetaResponse & RipplingUnassignedShift;
	'unassignedShifts.get': RipplingMetaResponse & RipplingUnassignedShift;
	'unassignedShifts.list': {
		__meta?: RipplingRedactedFields | null;
		results?: Array<RipplingUnassignedShift> | null;
		/** A link to the next page of responses, or null if there are no more pages. */
		next_link?: string | null;
		/** Pass as `cursor` to read the next page; null on the last page. */
		next_cursor?: string | null;
	};
	'unassignedShifts.update': RipplingMetaResponse & RipplingUnassignedShift;
	'unassignedShifts.updateCustomFields': RipplingMetaResponse &
		RipplingUnassignedShift;
	'users.get': RipplingMetaResponse & RipplingUser;
	'users.list': {
		__meta?: RipplingRedactedFields | null;
		results?: Array<RipplingUser> | null;
		/** A link to the next page of responses, or null if there are no more pages. */
		next_link?: string | null;
		/** Pass as `cursor` to read the next page; null on the last page. */
		next_cursor?: string | null;
	};
	'workLocations.create': RipplingMetaResponse & RipplingWorkLocation;
	'workLocations.delete': {
		/** Rippling accepted the call; it answered with no body. */
		success: true;
	};
	'workLocations.get': RipplingMetaResponse & RipplingWorkLocation;
	'workLocations.list': {
		__meta?: RipplingRedactedFields | null;
		results?: Array<RipplingWorkLocation> | null;
		/** A link to the next page of responses, or null if there are no more pages. */
		next_link?: string | null;
		/** Pass as `cursor` to read the next page; null on the last page. */
		next_cursor?: string | null;
	};
	'workLocations.update': RipplingMetaResponse & RipplingWorkLocation;
	'workerTimeSplits.create': RipplingWorkerTimeSplit;
	'workerTimeSplits.delete': {
		/** Rippling accepted the call; it answered with no body. */
		success: true;
	};
	'workerTimeSplits.get': RipplingMetaResponse & RipplingWorkerTimeSplit;
	'workerTimeSplits.list': {
		__meta?: RipplingRedactedFields | null;
		results?: Array<RipplingWorkerTimeSplit> | null;
		/** A link to the next page of responses, or null if there are no more pages. */
		next_link?: string | null;
		/** Pass as `cursor` to read the next page; null on the last page. */
		next_cursor?: string | null;
	};
	'workerTimeSplits.update': RipplingWorkerTimeSplit;
	'workers.get': RipplingMetaResponse & RipplingWorker3;
	'workers.list': {
		__meta?: RipplingRedactedFields | null;
		results?: Array<RipplingWorker3> | null;
		/** A link to the next page of responses, or null if there are no more pages. */
		next_link?: string | null;
		/** Pass as `cursor` to read the next page; null on the last page. */
		next_cursor?: string | null;
	};
	'workers.search': {
		/** Up to the requested limit of visible workers; additional matches may exist. */
		results?: Array<RipplingWorker3> | null;
		/** Always null; no cursor is available. */
		next_link?: string | null;
		/** Pass as `cursor` to read the next page; null on the last page. */
		next_cursor?: string | null;
	};
	'workflowExecutions.create': RipplingWorkflowExecutionResource;
	'workflowExecutions.get': RipplingWorkflowExecutionResource;
	'workflows.create': RipplingWorkflowResource;
	'workflows.delete': {
		/** Rippling accepted the call; it answered with no body. */
		success: true;
	};
	'workflows.get': RipplingWorkflowResource;
	'workflows.list': {
		/** Workflow summaries ordered by last update descending. */
		results?: Array<{
			/** Stable workflow definition ID. Use this ID in /workflows/{id}/ and its nested execution routes. */
			id?: string | null;
			/** ID of the represented version. Pass the current version ID when updating this workflow. */
			version_id?: string | null;
			/** Name used to identify the workflow in the builder and API results. API-authored names contain 1 to 150 characters. */
			name?: string | null;
			/** Human-readable description of the workflow, or null when none is set. */
			description?: string | null;
			/** Publication state of this version: draft is an unpublished configuration; published is available for execution when its trigger is enabled. unknown means the state could not be mapped; retrieve again and contact support if it persists. */
			status?: string | null;
			/** Whether the workflow's trigger is active. A published workflow may still be disabled. */
			enabled?: boolean | null;
			/** Rippling role ID of the workflow's owner, set to the calling role on creation. Ownership cannot be changed through this API. */
			owner_id?: string | null;
			/** Whether a draft version of this workflow exists. */
			has_draft?: boolean | null;
			/** When the workflow was created, in UTC (ISO 8601). */
			created_at?: string | null;
			/** When the workflow was last updated, in UTC (ISO 8601). List results are ordered newest first. */
			updated_at?: string | null;
		}> | null;
		/** URL for the next page, or null when no further results remain. */
		next_link?: string | null;
		/** Pass as `cursor` to read the next page; null on the last page. */
		next_cursor?: string | null;
	};
	'workflows.update': RipplingWorkflowResource;
};
