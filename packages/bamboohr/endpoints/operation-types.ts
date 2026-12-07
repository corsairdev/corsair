// Generated from BambooHR's OpenAPI spec (https://openapi.bamboohr.io/main/latest/docs/openapi/public-openapi.yaml,
// fetched 2026-12-08); bamboohr-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every field optional and nullable and keep unknown fields, matching how
// the zod output schemas parse. Regenerate rather than edit.

import type { FileInput, FileOutput } from 'corsair/http';

export type BambooHRJsonValue =
	| null
	| boolean
	| number
	| string
	| BambooHRJsonValue[]
	| { [key: string]: BambooHRJsonValue | undefined };

export const BAMBOOHR_OPERATION_IDS = [
	'accountInformation.getAllCurrencyTypes',
	'accountInformation.getCountriesOptions',
	'accountInformation.getStatesByCountryId',
	'accountInformation.listTimezones',
	'accountInformation.listUsers',
	'applicantTracking.createApplicationComment',
	'applicantTracking.createCandidate',
	'applicantTracking.createJobOpening',
	'applicantTracking.getApplicationDetails',
	'applicantTracking.getApplications',
	'applicantTracking.getHiringLeads',
	'applicantTracking.getJobSummaries',
	'applicantTracking.getStatuses',
	'applicantTracking.updateApplicantStatus',
	'benefits.createEmployeeDependent',
	'benefits.getEmployeeDependent',
	'benefits.listBenefitCoverages',
	'benefits.listBenefitDeductionTypes',
	'benefits.listCompanyBenefits',
	'benefits.listEmployeeBenefits',
	'benefits.listEmployeeDependents',
	'benefits.listMemberBenefitEvents',
	'benefits.listMemberBenefits',
	'benefits.updateEmployeeDependent',
	'calendarEvents.listCalendarEvents',
	'changeTracking.getChangedEmployeeIds',
	'changeTracking.getChangedEmployeeTableData',
	'companyFiles.createCompanyFileCategory',
	'companyFiles.deleteCompanyFile',
	'companyFiles.getCompanyFile',
	'companyFiles.listCompanyFiles',
	'companyFiles.updateCompanyFile',
	'companyFiles.uploadCompanyFile',
	'companyProfile.getCompanyProfileIntegrations',
	'customReports.getReportById',
	'customReports.listReports',
	'datasets.getDataFromDataset',
	'datasets.getFieldOptions',
	'datasets.getFieldsFromDataset',
	'datasets.listDatasets',
	'employeeFiles.createEmployeeFileCategory',
	'employeeFiles.deleteEmployeeFile',
	'employeeFiles.getEmployeeFile',
	'employeeFiles.listEmployeeFiles',
	'employeeFiles.updateEmployeeFile',
	'employeeFiles.uploadEmployeeFile',
	'employeeTables.createTableRow',
	'employeeTables.deleteEmployeeTableRow',
	'employeeTables.getEmployeeTableData',
	'employeeTables.updateTableRow',
	'employees.billedStandardContractorIds',
	'employees.createEmployee',
	'employees.getCompanyInformation',
	'employees.getEmployee',
	'employees.getEmployeesDirectory',
	'employees.listEmployees',
	'employees.updateEmployee',
	'fieldMetadata.listFields',
	'fieldMetadata.listListFields',
	'fieldMetadata.listTabularFields',
	'fieldMetadata.updateListFieldValues',
	'goals.closeGoal',
	'goals.createGoal',
	'goals.createGoalComment',
	'goals.deleteGoal',
	'goals.deleteGoalComment',
	'goals.getAlignableGoalOptions',
	'goals.getGoalAggregate',
	'goals.getGoalCreationPermission',
	'goals.getGoalsAggregate',
	'goals.getGoalsFilters',
	'goals.listGoalComments',
	'goals.listGoalShareOptions',
	'goals.listGoals',
	'goals.reopenGoal',
	'goals.updateGoalComment',
	'goals.updateGoalMilestoneProgress',
	'goals.updateGoalProgress',
	'goals.updateGoalSharing',
	'holidays.bulkInsertCompanyHolidays',
	'holidays.createCompanyHoliday',
	'holidays.deleteCompanyHoliday',
	'holidays.getCatalogHoliday',
	'holidays.getCompanyHoliday',
	'holidays.listCatalogHolidays',
	'holidays.listCompanyHolidays',
	'holidays.updateCompanyHoliday',
	'hours.createOrUpdateTimeTrackingHourRecords',
	'hours.createTimeTrackingHourRecord',
	'hours.deleteTimeTrackingHourRecord',
	'hours.getTimeTrackingRecord',
	'hours.updateTimeTrackingRecord',
	'mealRestBreaks.assignEmployeesToBreakPolicy',
	'mealRestBreaks.createBreak',
	'mealRestBreaks.createBreakPolicy',
	'mealRestBreaks.deleteBreak',
	'mealRestBreaks.deleteBreakPolicy',
	'mealRestBreaks.getBreak',
	'mealRestBreaks.getBreakPolicy',
	'mealRestBreaks.getBreakPolicySuggestions',
	'mealRestBreaks.listBreakAssessments',
	'mealRestBreaks.listBreakPolicies',
	'mealRestBreaks.listBreakPolicyBreaks',
	'mealRestBreaks.listBreakPolicyEmployees',
	'mealRestBreaks.listEmployeeBreakAvailabilities',
	'mealRestBreaks.listEmployeeBreakPolicies',
	'mealRestBreaks.replaceBreaksForBreakPolicy',
	'mealRestBreaks.setBreakPolicyEmployees',
	'mealRestBreaks.syncBreakPolicy',
	'mealRestBreaks.unassignEmployeesFromBreakPolicy',
	'mealRestBreaks.updateBreak',
	'mealRestBreaks.updateBreakPolicy',
	'photos.getEmployeePhoto',
	'photos.uploadEmployeePhoto',
	'scheduling.schedulingApproveShiftClaim',
	'scheduling.schedulingCreateSchedule',
	'scheduling.schedulingCreateShift',
	'scheduling.schedulingCreateShiftClaim',
	'scheduling.schedulingDeclineShiftClaim',
	'scheduling.schedulingDeleteSchedule',
	'scheduling.schedulingDeleteShift',
	'scheduling.schedulingEvaluateShiftClaims',
	'scheduling.schedulingGetSchedule',
	'scheduling.schedulingGetShift',
	'scheduling.schedulingListOpenShifts',
	'scheduling.schedulingListSchedules',
	'scheduling.schedulingListShiftAssessments',
	'scheduling.schedulingListShiftClaims',
	'scheduling.schedulingListShifts',
	'scheduling.schedulingListTimezones',
	'scheduling.schedulingPublishShifts',
	'scheduling.schedulingUpdateSchedule',
	'scheduling.schedulingUpdateShift',
	'scheduling.schedulingWithdrawShiftClaim',
	'timeOff.adjustTimeOffBalance',
	'timeOff.assignEmployeeTimeOffPolicy',
	'timeOff.assignTimeOffPolicies',
	'timeOff.createTimeOffCategory',
	'timeOff.createTimeOffHistory',
	'timeOff.createTimeOffPolicy',
	'timeOff.createTimeOffRequest',
	'timeOff.createTimeOffRequestApproval',
	'timeOff.createTimeOffRequestCancellation',
	'timeOff.createTimeOffRequestComment',
	'timeOff.createTimeOffRequestDenial',
	'timeOff.createTimeOffRequestLegacy',
	'timeOff.deleteTimeOffCategory',
	'timeOff.deleteTimeOffPolicy',
	'timeOff.getTimeOffBalance',
	'timeOff.getTimeOffCategory',
	'timeOff.getTimeOffPolicy',
	'timeOff.getTimeOffRequest',
	'timeOff.listEmployeeTimeOffPolicies',
	'timeOff.listEmployeeTimeOffPoliciesV11',
	'timeOff.listTimeOffPolicies',
	'timeOff.listTimeOffPoliciesLegacy',
	'timeOff.listTimeOffPolicyVersions',
	'timeOff.listTimeOffRequestComments',
	'timeOff.listTimeOffRequests',
	'timeOff.listTimeOffRequestsLegacy',
	'timeOff.listTimeOffTypes',
	'timeOff.listWhosOut',
	'timeOff.listWhosOutLegacy',
	'timeOff.unassignEmployeeTimeOffPolicy',
	'timeOff.updateEmployeeTimeOffPolicyAssignment',
	'timeOff.updateTimeOffCategory',
	'timeOff.updateTimeOffPolicy',
	'timeOff.updateTimeOffRequest',
	'timeTracking.approveTimesheet',
	'timeTracking.bulkUpsertTimeTrackingEmployeeEnrollments',
	'timeTracking.clockIn',
	'timeTracking.clockOut',
	'timeTracking.createClockEntry',
	'timeTracking.createHourEntry',
	'timeTracking.createOrUpdateTimesheetClockEntries',
	'timeTracking.createOrUpdateTimesheetHourEntries',
	'timeTracking.createProjectTask',
	'timeTracking.createShiftDifferential',
	'timeTracking.createTimeTrackingConfiguration',
	'timeTracking.createTimeTrackingImport',
	'timeTracking.createTimesheetClockInEntry',
	'timeTracking.createTimesheetClockOutEntry',
	'timeTracking.deleteClockEntry',
	'timeTracking.deleteHourEntry',
	'timeTracking.deleteProject',
	'timeTracking.deleteShiftDifferential',
	'timeTracking.deleteTask',
	'timeTracking.deleteTimeTrackingConfiguration',
	'timeTracking.deleteTimeTrackingImport',
	'timeTracking.deleteTimeTrackingKiosk',
	'timeTracking.deleteTimesheetClockEntriesViaPost',
	'timeTracking.deleteTimesheetHourEntriesViaPost',
	'timeTracking.executeTimeTrackingImport',
	'timeTracking.getClockEntry',
	'timeTracking.getHourEntry',
	'timeTracking.getProject',
	'timeTracking.getShiftDifferential',
	'timeTracking.getTask',
	'timeTracking.getTimeTrackingConfiguration',
	'timeTracking.getTimeTrackingEmployeeEnrollment',
	'timeTracking.getTimeTrackingImport',
	'timeTracking.getTimeTrackingImportRow',
	'timeTracking.getTimeTrackingKiosk',
	'timeTracking.getTimeTrackingTimeClock',
	'timeTracking.getTimesheet',
	'timeTracking.getTimesheetSummary',
	'timeTracking.listClockEntries',
	'timeTracking.listHourEntries',
	'timeTracking.listProjectTasks',
	'timeTracking.listProjects',
	'timeTracking.listShiftDifferentials',
	'timeTracking.listTimeTrackingConfigurations',
	'timeTracking.listTimeTrackingEmployees',
	'timeTracking.listTimeTrackingImportRows',
	'timeTracking.listTimeTrackingImports',
	'timeTracking.listTimeTrackingKiosks',
	'timeTracking.listTimeTrackingTimeClocks',
	'timeTracking.listTimesheetEntries',
	'timeTracking.listTimesheets',
	'timeTracking.updateClockEntry',
	'timeTracking.updateHourEntry',
	'timeTracking.updateProject',
	'timeTracking.updateShiftDifferential',
	'timeTracking.updateTask',
	'timeTracking.updateTimeTrackingConfiguration',
	'timeTracking.updateTimeTrackingEmployeeEnrollment',
	'timeTracking.updateTimeTrackingImportRow',
	'timeTracking.updateTimeTrackingKiosk',
	'timeTracking.updateTimeTrackingTimeClock',
	'training.createEmployeeTrainingRecord',
	'training.createTrainingCategory',
	'training.createTrainingType',
	'training.deleteEmployeeTrainingRecord',
	'training.deleteTrainingCategory',
	'training.deleteTrainingType',
	'training.listEmployeeTrainings',
	'training.listTrainingCategories',
	'training.listTrainingTypes',
	'training.updateEmployeeTrainingRecord',
	'training.updateTrainingCategory',
	'training.updateTrainingType',
	'webhooks.createWebhook',
	'webhooks.deleteWebhook',
	'webhooks.getPostFields',
	'webhooks.getWebhook',
	'webhooks.listMonitorFields',
	'webhooks.listWebhookLogs',
	'webhooks.listWebhooks',
	'webhooks.updateWebhook',
] as const;

export type BambooHROperationId = (typeof BAMBOOHR_OPERATION_IDS)[number];

/** Geolocation captured for a clock action. Persisted only when the configuration has geolocation enabled. */
export type BambooHRClockEntryClockEntryLocationInputV1Input = {
	/** Latitude in decimal degrees. */
	latitude: number;
	/** Longitude in decimal degrees. */
	longitude: number;
	/** GPS accuracy radius in meters. Must not exceed 10000. */
	accuracy?: number | null;
	/** Client-supplied human-readable address. Not server-canonical. */
	address?: string | null;
};

/** Schema for a single clock entry */
export type BambooHRClockEntrySchemaInput = {
	/** Unique identifier for the employee. */
	employeeId: number;
	/** Date for the timesheet entry. Must be in YYYY-MM-DD format. */
	date: string;
	/** Start time for the timesheet entry. Local time for the employee. Must be in hh:mm 24 hour format. */
	start: string;
	/** End time for the timesheet entry. Local time for the employee. Must be in hh:mm 24 hour format. */
	end: string;
	/** The ID of an existing timesheet entry. This can be specified to edit an existing entry. */
	id?: number;
	/** The ID of the project to associate with the timesheet entry. */
	projectId?: number;
	/** The ID of the task to associate with the timesheet entry. */
	taskId?: number;
	/** Optional note to associate with the timesheet entry. */
	note?: string;
	/** Optional break id to associate with the timesheet entry. */
	breakId?: string | null;
};

/** A dictionary of employee field names and their new values. The properties listed below are commonly used fields, but any valid writable employee field name can be used as a key. To discover all available field names, call **List Fields** (`list-fields`). Only the fields you include will be… */
export type BambooHREmployeeInput = {
	/** Legal first name. */
	firstName?: string;
	/** Legal last name. */
	lastName?: string;
	/** Work email address. */
	workEmail?: string;
	/** Job title. */
	jobTitle?: string;
	/** Department name. */
	department?: string;
	/** Division name. */
	division?: string;
	/** Location name. */
	location?: string;
	/** Hire date in YYYY-MM-DD format. */
	hireDate?: string;
	/** Who the employee reports to. */
	reportsTo?: string;
	/** Employment status. Changing it adds a new employment status history record. */
	employmentHistoryStatus?: string;
	/** Pay rate. */
	payRate?: string;
	/** How the employee is paid, such as hourly or salary. */
	payType?: string;
	/** Mobile phone number. */
	mobilePhone?: string;
	/** Home phone number. */
	homePhone?: string;
	/** Work phone number. */
	workPhone?: string;
	/** Home street address line 1. The correct alias is `address1` — do not use `homeAddress1`, `homeStreet1`, or `street1`. */
	address1?: string;
	/** Home street address line 2 (apartment, suite, etc.). The correct alias is `address2` — do not use `homeAddress2` or `homeStreet2`. */
	address2?: string;
	/** Home city. The correct alias is `city` — do not use `homeCity`. */
	city?: string;
	/** Home state or province. The correct alias is `state` — do not use `homeState`. Values are normalized to standard abbreviations (e.g., "Pennsylvania" becomes "PA"). */
	state?: string;
	/** Home ZIP or postal code. The correct alias is `zipcode` — do not use `homeZipcode` or `homeZip`. */
	zipcode?: string;
	/** Home country name. The correct alias is `country` — do not use `homeCountry`. */
	country?: string;
};

export type BambooHREmployeeCursorPaginationQueryObjectInput = {
	/** Cursor pointing to the start of the previous page. Use the `prevCursor` value from the last response to paginate backward. */
	before?: string;
	/** Cursor pointing to the start of the next page. Use the `nextCursor` value from the last response to paginate forward. */
	after?: string;
	/** Maximum number of items to return. This can be at most 2500. */
	limit?: number;
};

/** Valid field names that can be passed via the `fields` query parameter to request additional employee data beyond the default set. */
export type BambooHREmployeeOptionalFieldInput =
	| 'addressLine1'
	| 'addressLine2'
	| 'age'
	| 'allergies'
	| 'bestEmail'
	| 'birthDate'
	| 'birthplace'
	| 'citizenship'
	| 'citizenshipId'
	| 'city'
	| 'compensationChangeReason'
	| 'compensationChangeReasonId'
	| 'compensationComment'
	| 'compensationEffectiveDate'
	| 'compensationEndDate'
	| 'contractEndDate'
	| 'country'
	| 'countryId'
	| 'departmentId'
	| 'departmentName'
	| 'dietaryRestrictions'
	| 'displayName'
	| 'divisionId'
	| 'divisionName'
	| 'eeoJobCategory'
	| 'eeoJobCategoryId'
	| 'ein'
	| 'eligibleForRehire'
	| 'eligibleForRehireId'
	| 'employeeName'
	| 'employeeNumber'
	| 'employmentStatusComment'
	| 'employmentStatusEffectiveDate'
	| 'employmentStatusId'
	| 'employmentStatusName'
	| 'employmentType'
	| 'employmentTypeId'
	| 'ethnicity'
	| 'ethnicityId'
	| 'facebookUrl'
	| 'finalDoseAdministrationDate'
	| 'finalPayDate'
	| 'firstNameLastName'
	| 'firstNameMiddleInitial'
	| 'flsaCode'
	| 'flsaCodeId'
	| 'gender'
	| 'genderIdentity'
	| 'genderIdentityId'
	| 'hireDate'
	| 'homeEmail'
	| 'homePhone'
	| 'hoursPerPayCycle'
	| 'instagramUrl'
	| 'isManager'
	| 'jacketSize'
	| 'jacketSizeId'
	| 'jobInformationEffectiveDate'
	| 'jobTitleId'
	| 'linkedinUrl'
	| 'locationId'
	| 'locationName'
	| 'maritalStatus'
	| 'middleInitial'
	| 'middleName'
	| 'mobilePhone'
	| 'nationalId'
	| 'nationalInsuranceCategory'
	| 'nationalInsuranceCategoryId'
	| 'nationality'
	| 'nationalityId'
	| 'nickName'
	| 'nin'
	| 'noticePeriod'
	| 'noticePeriodId'
	| 'originalHireDate'
	| 'overtime'
	| 'overtimeRate'
	| 'paidPer'
	| 'payRate'
	| 'paySchedule'
	| 'payScheduleId'
	| 'payType'
	| 'pinterestUrl'
	| 'preferredNameLastName'
	| 'probationEndDate'
	| 'pronouns'
	| 'pronounsId'
	| 'proofOfVaccination'
	| 'reportsToId'
	| 'reportsToName'
	| 'secondaryLanguage'
	| 'shirtSize'
	| 'shirtSizeId'
	| 'sin'
	| 'skypeUsername'
	| 'ssn'
	| 'state'
	| 'stateId'
	| 'taxTypeId'
	| 'teams'
	| 'tenure'
	| 'terminationDate'
	| 'terminationReason'
	| 'terminationReasonId'
	| 'terminationRegrettable'
	| 'terminationRegrettableId'
	| 'terminationType'
	| 'terminationTypeId'
	| 'timezone'
	| 'tShirtSize'
	| 'tShirtSizeId'
	| 'twitterUrl'
	| 'userId'
	| 'vaccinationStatus'
	| 'vaccinationStatusId'
	| 'vaccineReceived'
	| 'vaccineReceivedId'
	| 'veteranStatus'
	| 'veteranStatusId'
	| 'workEmail'
	| 'workPhone'
	| 'workPhoneExtension'
	| 'zipcode';

/** Filter criteria for the employee list endpoint, supplied as `filter[fieldName]=value` query parameters. All filter fields are optional, and multiple fields are combined with AND logic. Three matching strategies are used depending on the field: - **Substring** (case-insensitive `LIKE`) — applied… */
export type BambooHRGetEmployeesFilterRequestObjectInput = {
	/** Substring match (case-insensitive). */
	addressLine1?: string;
	/** Substring match (case-insensitive). */
	addressLine2?: string;
	/** Substring match (case-insensitive). */
	allergies?: string;
	/** Substring match (case-insensitive). */
	birthplace?: string;
	/** Substring match (case-insensitive). */
	citizenship?: string;
	/** Substring match (case-insensitive). */
	city?: string;
	/** Substring match (case-insensitive). */
	compensationChangeReason?: string;
	/** Substring match (case-insensitive). */
	compensationComment?: string;
	/** Substring match (case-insensitive). */
	country?: string;
	/** Substring match (case-insensitive). */
	departmentName?: string;
	/** Substring match (case-insensitive). */
	dietaryRestrictions?: string;
	/** Substring match (case-insensitive). */
	displayName?: string;
	/** Substring match (case-insensitive). */
	divisionName?: string;
	/** Substring match (case-insensitive). */
	eeoJobCategory?: string;
	/** Substring match (case-insensitive). */
	eligibleForRehire?: string;
	/** Substring match (case-insensitive). */
	employeeName?: string;
	/** Substring match (case-insensitive). */
	employeeNumber?: string;
	/** Substring match (case-insensitive). */
	employmentStatusName?: string;
	/** Substring match (case-insensitive). */
	employmentStatusComment?: string;
	/** Substring match (case-insensitive). */
	employmentType?: string;
	/** Substring match (case-insensitive). */
	ethnicity?: string;
	/** Substring match (case-insensitive). */
	facebookUrl?: string;
	/** Substring match (case-insensitive). */
	firstNameLastName?: string;
	/** Substring match (case-insensitive). */
	firstNameMiddleInitial?: string;
	/** Substring match (case-insensitive). */
	flsaCode?: string;
	/** Substring match (case-insensitive). */
	homeEmail?: string;
	/** Substring match (case-insensitive). */
	homePhone?: string;
	/** Substring match (case-insensitive). */
	instagramUrl?: string;
	/** Substring match (case-insensitive). */
	jacketSize?: string;
	/** Substring match (case-insensitive). */
	linkedinUrl?: string;
	/** Substring match (case-insensitive). */
	locationName?: string;
	/** Substring match (case-insensitive). */
	maritalStatus?: string;
	/** Substring match (case-insensitive). */
	middleInitial?: string;
	/** Substring match (case-insensitive). */
	middleName?: string;
	/** Substring match (case-insensitive). */
	mobilePhone?: string;
	/** Substring match (case-insensitive). */
	nationalInsuranceCategory?: string;
	/** Substring match (case-insensitive). */
	nationality?: string;
	/** Substring match (case-insensitive). */
	nickName?: string;
	/** Substring match (case-insensitive). */
	noticePeriod?: string;
	/** Substring match (case-insensitive). */
	paySchedule?: string;
	/** Substring match (case-insensitive). */
	pinterestUrl?: string;
	/** Substring match (case-insensitive). */
	preferredNameLastName?: string;
	/** Substring match (case-insensitive). */
	pronouns?: string;
	/** Substring match (case-insensitive). */
	reportsToName?: string;
	/** Substring match (case-insensitive). */
	secondaryLanguage?: string;
	/** Substring match (case-insensitive). */
	shirtSize?: string;
	/** Substring match (case-insensitive). */
	skypeUsername?: string;
	/** Substring match (case-insensitive). */
	state?: string;
	/** Substring match (case-insensitive). */
	terminationReason?: string;
	/** Substring match (case-insensitive). */
	terminationRegrettable?: string;
	/** Substring match (case-insensitive). */
	terminationType?: string;
	/** Substring match (case-insensitive). */
	tShirtSize?: string;
	/** Substring match (case-insensitive). */
	twitterUrl?: string;
	/** Substring match (case-insensitive). */
	vaccinationStatus?: string;
	/** Substring match (case-insensitive). */
	vaccineReceived?: string;
	/** Substring match (case-insensitive). */
	workEmail?: string;
	/** Substring match (case-insensitive). */
	workPhone?: string;
	/** Substring match (case-insensitive). */
	workPhoneExtension?: string;
	/** Substring match (case-insensitive). */
	zipcode?: string;
	/** Exact match. */
	gender?: 'Male' | 'Female' | 'Non-Binary';
	/** Exact match. */
	paidPer?:
		| 'Day'
		| 'Week'
		| 'Month'
		| 'Quarter'
		| 'Year'
		| 'PayPeriod'
		| 'Piece';
	/** Exact match. */
	payType?: 'Hourly' | 'Salary' | 'Commission';
	/** Exact match against an integer ID. */
	citizenshipId?: number;
	/** Exact match against an integer ID. */
	compensationChangeReasonId?: number;
	/** Exact match against an integer ID. */
	countryId?: number;
	/** Exact match against an integer ID. */
	departmentId?: number;
	/** Exact match against an integer ID. */
	divisionId?: number;
	/** Exact match against an integer ID. */
	eeoJobCategoryId?: number;
	/** Exact match against an integer ID. */
	eligibleForRehireId?: number;
	/** Exact match against an integer ID. */
	employmentStatusId?: number;
	/** Exact match against an integer ID. */
	employmentTypeId?: number;
	/** Exact match against an integer ID. */
	ethnicityId?: number;
	/** Exact match against an integer ID. */
	flsaCodeId?: number;
	/** Exact match against an integer ID. */
	jacketSizeId?: number;
	/** Exact match against an integer ID. */
	jobTitleId?: number;
	/** Exact match against an integer ID. */
	locationId?: number;
	/** Exact match against an integer ID. */
	nationalInsuranceCategoryId?: number;
	/** Exact match against an integer ID. */
	nationalityId?: number;
	/** Exact match against an integer ID. */
	noticePeriodId?: number;
	/** Exact match against an integer ID. */
	payScheduleId?: number;
	/** Exact match against an integer ID. */
	pronounsId?: number;
	/** Exact match against the internal employee ID of the employee's manager. */
	reportsToId?: number;
	/** Exact match against an integer ID. */
	shirtSizeId?: number;
	/** Exact match against an integer ID. */
	stateId?: number;
	/** Exact match against an integer ID. */
	taxTypeId?: number;
	/** Exact match against an integer ID. */
	terminationReasonId?: number;
	/** Exact match against an integer ID. */
	terminationRegrettableId?: number;
	/** Exact match against an integer ID. */
	terminationTypeId?: number;
	/** Exact match against an integer ID. */
	tShirtSizeId?: number;
	/** Exact match against an integer ID. */
	vaccinationStatusId?: number;
	/** Exact match against an integer ID. */
	vaccineReceivedId?: number;
	/** Exact match (true/false). */
	isManager?: boolean;
	/** Exact match (true/false). */
	proofOfVaccination?: boolean;
	/** Exact numeric match. */
	age?: number;
	/** Exact numeric match. */
	tenure?: number;
	/** Exact numeric match. */
	hoursPerPayCycle?: number;
	/** Exact match against an ISO 8601 date (YYYY-MM-DD). */
	birthDate?: string;
	/** Exact match against an ISO 8601 date (YYYY-MM-DD). */
	compensationEffectiveDate?: string;
	/** Exact match against an ISO 8601 date (YYYY-MM-DD). */
	compensationEndDate?: string;
	/** Exact match against an ISO 8601 date (YYYY-MM-DD). */
	contractEndDate?: string;
	/** Exact match against an ISO 8601 date (YYYY-MM-DD). */
	employmentStatusEffectiveDate?: string;
	/** Exact match against an ISO 8601 date (YYYY-MM-DD). */
	finalDoseAdministrationDate?: string;
	/** Exact match against an ISO 8601 date (YYYY-MM-DD). */
	finalPayDate?: string;
	/** Exact match against an ISO 8601 date (YYYY-MM-DD). */
	hireDate?: string;
	/** Exact match against an ISO 8601 date (YYYY-MM-DD). */
	jobInformationEffectiveDate?: string;
	/** Exact match against an ISO 8601 date (YYYY-MM-DD). */
	originalHireDate?: string;
	/** Exact match against an ISO 8601 date (YYYY-MM-DD). */
	probationEndDate?: string;
	/** Exact match against an ISO 8601 date (YYYY-MM-DD). */
	terminationDate?: string;
	/** This will match any employees whose first name contains this string (case insensitive) */
	firstName?: string;
	/** This will match any employees whose last name contains this string (case insensitive) */
	lastName?: string;
	/** This will match any employees whose current job title descriptor contains this string (case insensitive) */
	jobTitleName?: string;
	/** Employee status */
	status?: 'active' | 'inactive';
	/** List of internal employee IDs for batch fetch. Documented form: repeated keys (`filter[ids][]=123&filter[ids][]=124`). For backward compatibility, the endpoint also accepts a single comma-separated string (`filter[ids]=123,124`). */
	ids?: Array<number>;
};

/** Defines which employees a company holiday applies to */
export type BambooHRHolidayCompanyHolidayAudienceV1Input = {
	/** How the holiday audience is determined */
	mode?: 'ALL_EMPLOYEES' | 'FILTERED' | 'SPECIFIC_EMPLOYEES';
	/** List-value IDs that filter the audience. Only populated in FILTERED mode. */
	filterListValueIds?: Array<number>;
	/** Employee IDs that define the audience. Only populated in SPECIFIC_EMPLOYEES mode. */
	specificEmployeeIds?: Array<number>;
	/** Employee IDs explicitly included on top of the mode's default audience. */
	additionalEmployeeIds?: Array<number>;
	/** Employee IDs explicitly excluded from the mode's default audience. */
	exemptEmployeeIds?: Array<number>;
};

/** Pay treatment for a company holiday */
export type BambooHRHolidayCompanyHolidayPayV1Input = Record<
	string,
	BambooHRJsonValue
> | null;

/** Payload to create a company holiday. May be fully-specified or reference a global catalog entry via globalHolidayUuid. name and startDate are required unless seeded by globalHolidayUuid. */
export type BambooHRHolidayCreateCompanyHolidayRequestV1Input = {
	/** UUID of a global catalog entry. When supplied, the server seeds name, startDate, endDate, and countryCodes from the catalog entry; partner-supplied values override the catalog defaults. */
	globalHolidayUuid?: string | null;
	/** The name of the holiday. Required when globalHolidayUuid is not supplied. 1-255 characters. */
	name?: string | null;
	/** The start date of the holiday. Required when globalHolidayUuid is not supplied. */
	startDate?: string | null;
	/** The end date of the holiday. Null means a single-day holiday. Must be greater than or equal to startDate. */
	endDate?: string | null;
	/** Whether the holiday is visible to all employees on calendars, independent of audience. Defaults to true. */
	isPublic?: boolean;
	/** Country filter as ISO 3166-1 alpha-2 codes. An empty array means no country filter. When omitted on a catalog-referenced create, the catalog entry's country is used. */
	countryCodes?: Array<string> | null;
	/** Who the holiday applies to */
	audience: BambooHRHolidayCompanyHolidayAudienceV1Input;
	/** Pay treatment for the holiday. Null means no special pay handling. */
	holidayPay?: BambooHRHolidayCompanyHolidayPayV1Input | null;
};

/** Schema for a single timesheet hour entry */
export type BambooHRHourEntrySchemaInput = {
	/** Unique identifier for the employee */
	employeeId?: number;
	/** Date for the timesheet entry. Must be in YYYY-MM-DD format */
	date?: string;
	/** Hours worked for this timesheet entry */
	hours?: number;
	/** The ID of an existing timesheet entry. This can be specified to edit an existing entry */
	id?: number;
	/** The ID of the project to associate with the timesheet entry */
	projectId?: number;
	/** The ID of the task to associate with the timesheet entry */
	taskId?: number;
	/** Optional note to associate with the timesheet entry */
	note?: string;
};

export type BambooHRNewCompanyFileCategoryInput = Array<string>;

export type BambooHRPostNewEmployeeFileCategoryInput = Array<string>;

/** One claim to evaluate, in one of two forms. A reference gives a `shiftClaimId` and asks whether that pending claim could be approved. A proposal gives an `employeeId` and a `shiftId` and asks what the rules say if the employee took the shift. An item never has both forms. An item is an… */
export type BambooHRSchedulingEvaluateShiftClaimsItemV1Input = {
	/** Your identifier for this item, unique within the request. The response echoes it on the item's result or error. */
	ref: string;
	/** Reference form: the existing claim to evaluate for approval, at its claimant and shift as they are now. Exclusive with `employeeId` and `shiftId`. A claim that does not exist and one the caller may not see both fail the item with `invalid_shift_claim_id`, a claim that is no longer pending fails… */
	shiftClaimId?: string | null;
	/** Proposal form: the employee who would claim the shift. Required with `shiftId`, and exclusive with `shiftClaimId`. */
	employeeId?: number | null;
	/** Proposal form: the shift they would claim. Required with `employeeId`, and exclusive with `shiftClaimId`. A recurring occurrence has a composite ID, <definitionUuid>_<Ymd\THis>, which resolves to the occurrence once it has a row. A projected occurrence that has no row yet is never open, so it… */
	shiftId?: string | null;
	/** The actions to decide. Each action gets its own evaluation in the result. A reference item takes exactly `APPROVE_SHIFT_CLAIM`, and a proposal item takes exactly `CLAIM_SHIFT`. */
	actions: Array<'CLAIM_SHIFT' | 'APPROVE_SHIFT_CLAIM'>;
};

/** The API name of an employee table. Standard table names: `jobInfo`, `compensation`, `employmentStatus`, `contacts`, `emergencyContacts`, `dependents`, `earnings`, `bonus`, `commission`, `benefit_class`, `employeeVisas`, `employeeEducation`, `employeePassports`, `employeeDriverLicenses`,… */
export type BambooHRTableNameInput = string;

/** A dictionary of table field names and values for creating or updating a row in an employee table. The listed properties are common examples, but accepted fields depend on the specific table being targeted. Some string-valued fields are backed by lists or lookups, so callers should use valid… */
export type BambooHRTableRowUpdateInput = {
	/** The effective date for the row in YYYY-MM-DD format. */
	date?: string;
	/** The employee location value for the row. */
	location?: string;
	/** The division value for the row. */
	division?: string;
	/** The department value for the row. */
	department?: string;
	/** The job title value for the row. */
	jobTitle?: string;
	/** The manager or reports-to value for the row. */
	reportsTo?: string;
	/** Team values associated with the row. */
	teams?: Array<string>;
};

/** A milestone to include on the initial version of an accruing time off policy. */
export type BambooHRTimeOffCreatePolicyMilestoneV1Input = {
	/** How long after the accrual-begins reference point this milestone takes effect, measured in the unit given by accrualBeginsType. Must be 0 when accrualBeginsType is IMMEDIATELY. */
	accrualBeginsInterval: number;
	/** The unit used with accrualBeginsInterval to determine when this milestone begins. */
	accrualBeginsType: 'IMMEDIATELY' | 'DAYS' | 'WEEKS' | 'MONTHS' | 'YEARS';
	/** The amount of time accrued each interval, measured in the time off category unit. Required unless accruesPerHourWorked is true. Must be between 0 and 99999.9999. */
	accrualHours?: number | null;
	/** How often time is accrued for this milestone. */
	accrualInterval:
		| 'HOURLY'
		| 'DAILY'
		| 'WEEKLY'
		| 'BIWEEKLY'
		| 'SEMIMONTHLY'
		| 'MONTHLY'
		| 'QUARTERLY'
		| 'SEMIANNUALLY'
		| 'ANNUALLY'
		| 'ANNIVERSARY';
	/** The maximum balance an employee may hold under this milestone. Null when there is no cap. Must be between 0 and 99999.9999. */
	maximumHours?: number | null;
	/** The maximum balance that may carry over at the carryover date. Null when there is no carryover cap. Must be between 0 and 99999.9999. */
	maximumCarryOver?: number | null;
	/** The minimum balance retained at the carryover date. Null when no minimum is configured. Overridden to 0 when the parent version has negativeBalanceResetOnCarryOver true. Must be between 0 and 99999.9999. */
	minimumCarryOver?: number | null;
	/** Whether time accrues per hour worked rather than on a fixed schedule. */
	accruesPerHourWorked?: boolean;
	/** Whether the accrual is granted at the start of the period (preaccruing) rather than at the end. */
	preaccruing?: boolean;
};

/** The initial version of an accruing time off policy, including the milestones that define its accrual schedule. Required when creating an ACCRUING policy; forbidden for UNLIMITED and MANUAL. */
export type BambooHRTimeOffCreatePolicyVersionV1Input = {
	/** The date this version becomes effective, in ISO 8601 format (YYYY-MM-DD). */
	effectiveDate: string;
	/** When a rate change between milestones takes effect. */
	rateTransitions?: 'IMMEDIATELY' | 'NEXT_PERIOD';
	/** How the first accrual is handled when an employee starts partway through an accrual period. */
	firstAccrual?: 'PRORATE' | 'FULL';
	/** The calendar date each year when unused time carries over, in MM-DD format. Omit to use January 1. */
	carryOverYmd?: string;
	/** When true, negative balances are reset to zero at the carryover date. */
	negativeBalanceResetOnCarryOver?: boolean;
	/** The milestones that make up this policy version. At least one is required. */
	milestones: Array<BambooHRTimeOffCreatePolicyMilestoneV1Input>;
};

/** The amount of time off requested on a single day. */
export type BambooHRTimeOffRequestDailyAmountV1Input = {
	/** The date, in ISO 8601 format (YYYY-MM-DD). */
	date?: string;
	/** The amount of time off requested on this day, measured in the request unit. */
	amount?: number;
};

/** One record of a bulk employee enrollment upsert. `employeeId` is required; the remaining properties carry the same semantics as the single-employee PATCH. */
export type BambooHRTimeTrackingBulkUpsertEmployeeTimeTrackingDataRecordV1Input =
	{
		/** The employee the record applies to. */
		employeeId: number;
		/** True to enable time tracking for the employee, false to disable it. Disabling retains the enrollment record for history. */
		enabled?: boolean;
		/** The configuration to enroll the employee in. Null falls back to the company's GLOBAL configuration. Cannot be sent in the same record that sets enabled to false. */
		configurationId?: number | null;
		/** Effective date for the enable, in YYYY-MM-DD format. Only honored while enabled is being set to true; defaults to today. */
		enabledOn?: string;
	};

/** Data contract for creating or updating a break */
export type BambooHRTimeTrackingCreateOrUpdateTimeTrackingBreakWithoutPolicyV1Input =
	{
		/** The unique identifier of the break. If not included, a new break will be created. */
		id?: string | null;
		/** The name of the break */
		name?: string;
		/** Whether the break is paid */
		paid?: boolean;
		/** Duration of the break in minutes */
		duration?: number;
		/** When the break is available to be taken */
		availabilityType?: 'anytime' | 'hours_worked' | 'time_of_day';
		/** Minimum hours that must be worked before the break can be taken */
		availabilityMinHoursWorked?: number | null;
		/** Maximum hours that can be worked before the break must be taken */
		availabilityMaxHoursWorked?: number | null;
		/** Earliest time the break can be taken (HH:MM format) */
		availabilityStartTime?: string | null;
		/** Latest time the break can be taken (HH:MM format) */
		availabilityEndTime?: string | null;
	};

/** Collection of time tracking breaks to create or update without a policy */
export type BambooHRTimeTrackingCreateOrUpdateTimeTrackingBreakWithoutPolicyCollectionV1Input =
	Array<BambooHRTimeTrackingCreateOrUpdateTimeTrackingBreakWithoutPolicyV1Input>;

export type BambooHRTimeTrackingRecordInput = {
	/** A unique identifier for the record. Use this ID to adjust or delete these hours. It can be any ID you use to track the record up to 36 characters in length. (i.e. UUID). */
	timeTrackingId: string;
	/** The ID of the employee. */
	employeeId: number;
	/** [Optional] The ID of the division for the employee. */
	divisionId?: number;
	/** [Optional] The ID of the department for the employee. */
	departmentId?: number;
	/** [Optional] The ID of the job title for the employee. */
	jobTitleId?: number;
	/** [Optional] Only necessary if the payroll provider requires a pay code */
	payCode?: string;
	/** The date the hours were worked. Please use the ISO-8601 date format YYYY-MM-DD. */
	dateHoursWorked: string;
	/** [Optional] The rate of pay. e.g. $15.00/hour should use 15.00 here. Only necessary if the payroll provider requires a pay rate. */
	payRate?: number;
	/** The type of hours - regular or overtime. Please use either "REG", "OT", or "DT" here. */
	rateType: string;
	/** The number of hours worked. */
	hoursWorked: number;
	/** [Optional] A job code. */
	jobCode?: number;
	/** [Optional] A list of up to four 20 characters max job numbers in comma delimited format with no spaces. */
	jobData?: string;
};

export type BambooHRTimeTrackingRecordBulkInput =
	Array<BambooHRTimeTrackingRecordInput>;

/** The type of event that triggers a webhook. Cannot mix employee_with_fields events with employee events. This list will be expanded in the future. */
export type BambooHRWebhookEventTypeInput =
	| 'employee_with_fields.updated'
	| 'employee_with_fields.created'
	| 'employee_with_fields.deleted'
	| 'company-integrations.updated'
	| 'employee.created'
	| 'employee.updated'
	| 'employee.deleted'
	| 'company.updated'
	| 'company.deleted';

/** Represents an action that can be performed on a resource based on permissions and resource state */
export type BambooHRAvailableAction = {
	/** The URL for this action */
	href?: string | null;
	/** Fields that can be modified with this action */
	fields?: Array<Record<string, BambooHRJsonValue>> | null;
	/** HTTP method for this action */
	method?: string | null;
};

/** An employee work anniversary occurrence on the calendar. */
export type BambooHRCalendarAnniversaryCalendarEventV1 = {
	/** Deterministic synthetic id in the form anniversary-{employeeId}-{year}, where year is the year of this occurrence. */
	id?: string | null;
	/** Event type discriminator. */
	type?: string | null;
	/** The day of the anniversary occurrence (YYYY-MM-DD). */
	start?: string | null;
	/** Same as start; anniversary events are single-day. */
	end?: string | null;
	/** The employee whose anniversary it is. */
	employeeId?: number | null;
	/** The number of years being celebrated. */
	years?: number | null;
};

/** An employee birthday occurrence on the calendar. */
export type BambooHRCalendarBirthdayCalendarEventV1 = {
	/** Deterministic synthetic id in the form birthday-{employeeId}-{year}, where year is the year of this occurrence. */
	id?: string | null;
	/** Event type discriminator. */
	type?: string | null;
	/** The day of the birthday occurrence (YYYY-MM-DD). */
	start?: string | null;
	/** Same as start; birthday events are single-day. */
	end?: string | null;
	/** The employee whose birthday it is. */
	employeeId?: number | null;
};

/** Display subset of an employee, embedded under `persons` when includePersons=true. */
export type BambooHRCalendarCalendarEventPersonV1 = {
	/** Employee id. */
	id?: number | null;
	/** The employee's first name. */
	firstName?: string | null;
	/** The employee's last name. */
	lastName?: string | null;
	/** Preferred display name (preferred name if set, else first and last name). */
	displayName?: string | null;
	/** Current job title. Null if not set. */
	jobTitle?: string | null;
	/** Absolute URL to the employee photo. Null if no photo. */
	photoUrl?: string | null;
};

/** A company holiday shown on the calendar. Holiday events are not affected by per-employee filters or directReportsOnly. */
export type BambooHRCalendarHolidayCalendarEventV1 = {
	/** The company holiday id. */
	id?: string | null;
	/** Event type discriminator. */
	type?: string | null;
	/** Inclusive first day of the holiday (YYYY-MM-DD). */
	start?: string | null;
	/** Inclusive last day of the holiday (YYYY-MM-DD). Same as start for single-day holidays. */
	end?: string | null;
	/** The holiday name. */
	name?: string | null;
};

/** An approved time off request shown on the calendar. Pending, denied, and cancelled requests are never returned. */
export type BambooHRCalendarTimeOffCalendarEventV1 = {
	/** The time off request id. */
	id?: string | null;
	/** Event type discriminator. */
	type?: string | null;
	/** Inclusive first day of the time off (YYYY-MM-DD). */
	start?: string | null;
	/** Inclusive last day of the time off (YYYY-MM-DD). Same as start for single-day requests. */
	end?: string | null;
	/** The employee taking time off. */
	employeeId?: number | null;
	/** The time off type. Null when the caller cannot view this time off type's identity. */
	timeOffTypeId?: number | null;
};

/** A summary representation of a company benefit plan as returned by the list endpoint. */
export type BambooHRCompanyBenefitSummary = {
	/** The unique identifier of the company benefit plan. */
	id?: string | null;
	/** The name of the company benefit plan. */
	name?: string | null;
	/** The benefit category type. */
	type?: string | null;
	/** The ID of the benefit vendor associated with this plan, or null if none. */
	benefitVendorId?: string | null;
	/** The deduction type ID for this plan, or null if not applicable. */
	deductionTypeId?: string | null;
	/** The company-level deduction record ID linked to this plan, or null if not set. */
	companyDeductionId?: string | null;
	/** The date the benefit plan becomes effective (YYYY-MM-DD), or null if not set. */
	startDate?: string | null;
	/** The date the benefit plan ends (YYYY-MM-DD), or null if ongoing. */
	endDate?: string | null;
	/** Whether the plan allows catch-up contributions (e.g., for HSA plans for employees 55+), or null if not applicable to this plan type. */
	allowsCatchUp?: boolean | null;
	/** Whether the plan allows super catch-up contributions, or null if not applicable to this plan type. */
	allowsSuperCatchUp?: boolean | null;
	/** Whether the plan is still in a draft (not yet published) state. */
	isDraft?: boolean | null;
	/** Whether the plan can be edited. False when the plan has any active, archived, or future enrollments. */
	editable?: boolean | null;
};

/** Top-level JSON array of country objects. The response is not wrapped in a parent object. */
export type BambooHRCountriesResponseSchema = Array<BambooHRCountrySchema>;

/** A country in the list returned by the Get Countries endpoint */
export type BambooHRCountrySchema = {
	/** Internal country identifier, returned as a numeric string. */
	id?: string | null;
	/** Full display name of the country */
	name?: string | null;
	/** ISO 3166-1 alpha-2 when defined. The `isoCode` key is always present; the value is JSON `null` when the country has no code set in data (not omitted). */
	isoCode?: string | null;
};

/** Metadata information for employee list responses including total count and pagination details */
export type BambooHRCursorPagedResponseMetadata = {
	/** Total number of employees matching the filter criteria */
	total?: number | null;
	/** Pagination information for the current response */
	page?: BambooHRCursorPagesResponse | null;
};

/** Pagination information for employee list responses including limit and cursor-based navigation */
export type BambooHRCursorPagesResponse = {
	/** Maximum number of items per page */
	limit?: number | null;
	/** Cursor for the next page of results, null if no more pages. This should be used with the after pagination parameter. */
	nextCursor?: string | null;
	/** Cursor for the previous page of results, null if on first page. This should be used with the before pagination parameter. */
	prevCursor?: string | null;
};

/** Data from a saved custom report, plus a `fields` array describing its columns. */
export type BambooHRCustomReportResponse = {
	/** The report's columns, in the order the report shows them. */
	fields?: Array<{
		/** Key this column uses in every `data` record. */
		name?: string | null;
		/** Column heading the customer sees in BambooHR — their own wording if they renamed the column. Null when no label is available; display `name` instead. */
		label?: string | null;
	}> | null;
	data?: Array<BambooHRDatasetEmployee> | null;
	aggregations?: Array<{
		field?: string | null;
		aggregationType?: string | null;
		groups?: Record<string, BambooHRJsonValue> | null;
		all?: number | null;
	}> | null;
	pagination?: BambooHRPagination | null;
};

export type BambooHRDatasetEmployee = Record<string, BambooHRJsonValue>;

export type BambooHRDatasetFieldsResponse = {
	pagination?: BambooHRPagination | null;
	/** Machine-readable dataset identifier matching the requested datasetName. */
	name?: string | null;
	/** Human-readable display name for the dataset. */
	label?: string | null;
	/** Paginated array of field descriptors for this dataset. */
	fields?: Array<BambooHRField> | null;
};

/** Collection of employee time off policy assignments */
export type BambooHREmployeeTimeOffPolicyAssignmentCollectionV1 =
	Array<BambooHREmployeeTimeOffPolicyAssignmentV1>;

/** An assignment of a time off policy to an employee. The list endpoint surfaces active assignments only; archived and superseded assignments appear only inside the `supersededAssignments` of the write that changed them. */
export type BambooHREmployeeTimeOffPolicyAssignmentV1 = {
	/** The unique identifier for the policy assignment. */
	id?: number | null;
	/** The id of the employee the policy is assigned to. */
	employeeId?: number | null;
	/** The id of the assigned time off policy. */
	policyId?: number | null;
	/** The id of the time off category the assigned policy belongs to. Denormalized so callers do not need a second request to resolve the policy. */
	categoryId?: number | null;
	/** The date the assignment takes effect, in ISO 8601 format (YYYY-MM-DD). For accruing policies this is the accrual basis date. */
	effectiveDate?: string | null;
	/** The date the assignment ends, in ISO 8601 format (YYYY-MM-DD). Null when the assignment is open ended. Read-only; the server manages it when a successor assignment supersedes this one. */
	endDate?: string | null;
	/** UTC timestamp when the assignment was created. */
	createdAt?: string | null;
	/** UTC timestamp when the assignment was last updated. Null when the assignment has never been updated. */
	updatedAt?: string | null;
	/** The assignment's lifecycle state. ACTIVE assignments are the ones the list endpoint returns, including those whose `endDate` has passed: an ended assignment is still the record of the period it covered. ARCHIVED means the assignment is no longer in effect for any date: a later write starting on… */
	status?: string | null;
};

/** An assignment of a time off policy to an employee, together with the assignments in the same category that the write changed to make room for it. */
export type BambooHREmployeeTimeOffPolicyAssignmentWithSupersededV1 =
	BambooHREmployeeTimeOffPolicyAssignmentV1 & {
		/** The assignments in the same category that this write changed. An assignment that was in force on the new effective date is end-dated to the day before and keeps status ACTIVE; an assignment starting on or after the new effective date, whether scheduled or already in effect, is ARCHIVED (no… */
		supersededAssignments?: Array<BambooHREmployeeTimeOffPolicyAssignmentV1> | null;
	};

export type BambooHREmployeeDependentsResponse = {
	/** Array of employee dependent objects. */
	'Employee Dependents'?: Array<{
		/** The unique ID of the dependent record. */
		id?: string | null;
		/** The internal employee ID of the employee this dependent belongs to. */
		employeeId?: string | null;
		/** The dependent's first name. */
		firstName?: string | null;
		/** The dependent's middle name. Null if not set. */
		middleName?: string | null;
		/** The dependent's last name. */
		lastName?: string | null;
		/** The dependent's relationship to the employee. */
		relationship?: string | null;
		/** The dependent's gender. */
		gender?: string | null;
		/** The dependent's masked SSN (e.g. "xxx-xx-1234"). Null if no SSN on file. */
		maskedSSN?: string | null;
		/** The dependent's masked SIN. Null if no SIN on file. */
		maskedSIN?: string | null;
		/** The dependent's date of birth in YYYY-MM-DD format. */
		dateOfBirth?: string | null;
		/** The first line of the dependent's address. Null if not set. */
		addressLine1?: string | null;
		/** The second line of the dependent's address. Null if not set. */
		addressLine2?: string | null;
		/** The dependent's city. Null if not set. */
		city?: string | null;
		/** The dependent's state as a full name (e.g. "Utah"). Null if not set. */
		state?: string | null;
		/** The dependent's ZIP or postal code. Null if not set. */
		zipCode?: string | null;
		/** The dependent's home phone number. Null if not set. */
		homePhone?: string | null;
		/** The dependent's country as a full name (e.g. "United States"). Null if not set. */
		country?: string | null;
		/** Whether the dependent is a US citizen. "yes" or "no". Null if not set. */
		isUsCitizen?: string | null;
		/** Whether the dependent is currently a student. "yes" or "no". Null if not set. */
		isStudent?: string | null;
	}> | null;
};

/** List of time off request approvers */
export type BambooHREmployeeTimeOffRequestApproverResponse = Array<{
	/** User ID of the approver */
	userId?: number | null;
	/** Display name of the approver */
	displayName?: string | null;
	/** Employee ID of the approver */
	employeeId?: number | null;
	/** URL to the approver's photo */
	photoUrl?: string | null;
}>;

/** Class EmployeeTimesheetEntryCollectionTransformer */
export type BambooHREmployeeTimesheetEntryCollectionTransformer =
	Array<BambooHREmployeeTimesheetEntryTransformer>;

export type BambooHREmployeeTimesheetEntryTransformer = {
	/** Timesheet entry ID */
	id?: number | null;
	/** Employee ID */
	employeeId?: number | null;
	/** Entry type */
	type?: string | null;
	/** Date of the timesheet */
	date?: string | null;
	/** Start time */
	start?: string | null;
	/** End time */
	end?: string | null;
	/** Timezone */
	timezone?: string | null;
	/** Hours worked */
	hours?: number | null;
	/** Note */
	note?: string | null;
	projectInfo?: BambooHRProjectInfoApiTransformer | null;
	/** Approved time */
	approvedAt?: string | null;
	/** Whether the timesheet entry is approved */
	approved?: boolean | null;
	/** Created time */
	createdAt?: string | null;
	/** Updated time */
	updatedAt?: string | null;
};

export type BambooHRField = {
	/** Machine-readable field identifier. Use this value in the `fields` array when querying data. */
	name?: string | null;
	/** Human-readable display name for the field. */
	label?: string | null;
	/** The type of the parent section (e.g. `page`, `table`). */
	parentType?: string | null;
	/** The name of the parent section this field belongs to. */
	parentName?: string | null;
	/** The entity name for the field, used in `showHistory` when querying historical table fields. */
	entityName?: string | null;
};

export type BambooHRFieldOptionsTransformer = {
	/** The ID of the field option. May be a string or an integer depending on the field type. */
	id?: (string | number) | null;
	/** The human-readable label of the field option */
	value?: string | null;
};

/** Employee data returned by the Get Employee endpoint. The `id` field is always present; all other named properties are included only when explicitly requested via the `fields` query parameter. Additional custom or company-configured fields may also appear. */
export type BambooHRGetEmployeeResponse = {
	/** The internal employee ID — the canonical, immutable identifier for this employee across all employee endpoints. Equivalent to `employeeId` on `list-employees` and `eeid` on the `employee` dataset. Use this value (not `employeeNumber`) for employee ID inputs such as `{id}` path parameters or… */
	id?: string | null;
	/** The employee's editable Employee # value (the HR-visible display field on the employee profile). This is not the internal employee ID used by API inputs such as `filter[ids]` and `{id}` path parameters; those inputs expect `id` on this endpoint, `employeeId` on `list-employees`, or `eeid` on the… */
	employeeNumber?: string | null;
	/** Employee's first name */
	firstName?: string | null;
	/** Employee's last name */
	lastName?: string | null;
	/** Employee's preferred name */
	preferredName?: string | null;
	/** Employee's middle name */
	middleName?: string | null;
	/** URL to the employee's profile photo */
	photoUrl?: string | null;
	/** Employee's current job title */
	jobTitleName?: string | null;
	/** Employee's job title ID */
	jobTitleId?: string | null;
	/** Employee's current status */
	status?: string | null;
	/** Employee's work email address */
	workEmail?: string | null;
	/** Employee's home email address */
	homeEmail?: string | null;
	/** Employee's best email address */
	bestEmail?: string | null;
	/** Employee's work phone number */
	workPhone?: string | null;
	/** Employee's work phone extension */
	workPhoneExtension?: string | null;
	/** Employee's mobile phone number */
	mobilePhone?: string | null;
	/** Employee's home phone number */
	homePhone?: string | null;
	/** Employee's Skype username */
	skypeUsername?: string | null;
	/** Employee's LinkedIn profile URL */
	linkedinUrl?: string | null;
	/** Employee's Facebook profile URL */
	facebookUrl?: string | null;
	/** Employee's Instagram profile URL */
	instagramUrl?: string | null;
	/** Employee's Twitter/X profile URL */
	twitterUrl?: string | null;
	/** Employee's Pinterest profile URL */
	pinterestUrl?: string | null;
	/** Employee's birth date */
	birthDate?: string | null;
	/** Employee's hire date */
	hireDate?: string | null;
	/** Employee's original hire date */
	originalHireDate?: string | null;
	/** Employee's termination date */
	terminationDate?: string | null;
	/** Employee's street address */
	address1?: string | null;
	/** Employee's city */
	city?: string | null;
	/** Employee's state or province */
	state?: string | null;
	/** Employee's country */
	country?: string | null;
	/** Employee's gender */
	gender?: string | null;
	/** Employee's marital status */
	marital?: string | null;
	/** Employee's pay rate */
	payRate?: string | null;
	/** Employee's pay type */
	payType?: string | null;
	/** Employee's pay period */
	payPeriod?: string | null;
	/** Whether the employee is FLSA exempt */
	exempt?: string | null;
	/** Whether the requesting user can upload a photo for this employee */
	canUploadPhoto?: boolean | null;
	/** Employee's division name */
	division?: string | null;
	/** Employee's division ID */
	divisionId?: string | null;
	/** Employee's department name */
	department?: string | null;
	/** Employee's department ID */
	departmentId?: string | null;
	/** Employee's location name */
	location?: string | null;
	/** Employee's location ID */
	locationId?: string | null;
	/** Employee's current employment status name */
	employmentStatus?: string | null;
	/** Employee's current employment status ID */
	employmentStatusId?: string | null;
	/** Name of the employee's manager */
	reportsToName?: string | null;
	/** Internal employee ID of the employee's manager */
	reportsToId?: string | null;
};

/** Base employee fields that are always included in the response. */
export type BambooHRGetEmployeesEmployeeBaseResponse = {
	/** The internal employee ID — the canonical, immutable identifier for this employee across all employee endpoints. Equivalent to `id` on `get-employee` and `eeid` on the `employee` dataset. Use this value (not `employeeNumber`) for employee ID inputs such as `{id}` path parameters or `filter[ids]`. */
	employeeId?: string | null;
	/** Employee's first name */
	firstName?: string | null;
	/** Employee's last name */
	lastName?: string | null;
	/** Employee's preferred name */
	preferredName?: string | null;
	/** URL to employee's profile photo */
	photoUrl?: string | null;
	/** Employee's current job title */
	jobTitleName?: string | null;
	/** Employee's current status (Active or Inactive). */
	status?: string | null;
	/** Array of field names that are restricted due to permission checks */
	_restrictedFields?: Array<string> | null;
};

/** Employee data response object containing basic employee information and optionally requested fields. When the `fields` parameter is provided, additional requested fields will be included. Field values are subject to permission checks — restricted fields are returned as `null` and their names are… */
export type BambooHRGetEmployeesEmployeeResponse =
	BambooHRGetEmployeesEmployeeBaseResponse & {
		/** Employee's address line 1. Only included when requested via the `fields` parameter. */
		addressLine1?: string | null;
		/** Employee's address line 2. Only included when requested via the `fields` parameter. */
		addressLine2?: string | null;
		/** Employee's age. Only included when requested via the `fields` parameter. */
		age?: string | null;
		/** Employee's allergies. Only included when requested via the `fields` parameter. */
		allergies?: string | null;
		/** Employee's best email address. Only included when requested via the `fields` parameter. */
		bestEmail?: string | null;
		/** Employee's birth date. Only included when requested via the `fields` parameter. */
		birthDate?: string | null;
		/** Employee's birthplace. Only included when requested via the `fields` parameter. */
		birthplace?: string | null;
		/** Employee's citizenship. Only included when requested via the `fields` parameter. */
		citizenship?: string | null;
		/** Employee's citizenship ID. Only included when requested via the `fields` parameter. */
		citizenshipId?: string | null;
		/** Employee's city. Only included when requested via the `fields` parameter. */
		city?: string | null;
		/** Employee's compensation change reason. Only included when requested via the `fields` parameter. */
		compensationChangeReason?: string | null;
		/** Employee's compensation change reason ID. Only included when requested via the `fields` parameter. */
		compensationChangeReasonId?: string | null;
		/** Employee's compensation comment. Only included when requested via the `fields` parameter. */
		compensationComment?: string | null;
		/** Employee's compensation effective date. Only included when requested via the `fields` parameter. */
		compensationEffectiveDate?: string | null;
		/** Employee's compensation end date. Only included when requested via the `fields` parameter. */
		compensationEndDate?: string | null;
		/** Employee's contract end date. Only included when requested via the `fields` parameter. */
		contractEndDate?: string | null;
		/** Employee's country. Only included when requested via the `fields` parameter. */
		country?: string | null;
		/** Employee's country ID. Only included when requested via the `fields` parameter. */
		countryId?: string | null;
		/** Employee's department ID. Only included when requested via the `fields` parameter. */
		departmentId?: string | null;
		/** Employee's department name. Only included when requested via the `fields` parameter. */
		departmentName?: string | null;
		/** Employee's dietary restrictions. Only included when requested via the `fields` parameter. */
		dietaryRestrictions?: string | null;
		/** Employee's name displayed in the company configured format. Only included when requested via the `fields` parameter. */
		displayName?: string | null;
		/** Employee's division ID. Only included when requested via the `fields` parameter. */
		divisionId?: string | null;
		/** Employee's division name. Only included when requested via the `fields` parameter. */
		divisionName?: string | null;
		/** Employee's EEO job category. Only included when requested via the `fields` parameter. */
		eeoJobCategory?: string | null;
		/** Employee's EEO job category ID. Only included when requested via the `fields` parameter. */
		eeoJobCategoryId?: string | null;
		/** Employee's EIN. Only included when requested via the `fields` parameter. */
		ein?: string | null;
		/** Employee's eligible-for-rehire flag. Only included when requested via the `fields` parameter. */
		eligibleForRehire?: string | null;
		/** Employee's eligible-for-rehire ID. Only included when requested via the `fields` parameter. */
		eligibleForRehireId?: string | null;
		/** Employee's name (last, first). Only included when requested via the `fields` parameter. */
		employeeName?: string | null;
		/** The employee's editable Employee # value (the HR-visible display field on the employee profile). This is not the internal employee ID used by API inputs such as `filter[ids]` and `{id}` path parameters; those inputs expect `employeeId` on this endpoint, `id` on `get-employee`, or `eeid` on the… */
		employeeNumber?: string | null;
		/** Employee's employment status comment. Only included when requested via the `fields` parameter. */
		employmentStatusComment?: string | null;
		/** Employee's employment status effective date. Only included when requested via the `fields` parameter. */
		employmentStatusEffectiveDate?: string | null;
		/** Employee's employment status id. Only included when requested via the `fields` parameter. */
		employmentStatusId?: string | null;
		/** Employee's employment status name. Only included when requested via the `fields` parameter. */
		employmentStatusName?: string | null;
		/** Employee's employment type. Only included when requested via the `fields` parameter. */
		employmentType?: string | null;
		/** Employee's employment type ID. Only included when requested via the `fields` parameter. */
		employmentTypeId?: string | null;
		/** Employee's ethnicity. Only included when requested via the `fields` parameter. */
		ethnicity?: string | null;
		/** Employee's ethnicity ID. Only included when requested via the `fields` parameter. */
		ethnicityId?: string | null;
		/** Employee's Facebook profile URL. Only included when requested via the `fields` parameter. */
		facebookUrl?: string | null;
		/** Employee's final COVID dose administration date. Only included when requested via the `fields` parameter. */
		finalDoseAdministrationDate?: string | null;
		/** Employee's final pay date. Only included when requested via the `fields` parameter. */
		finalPayDate?: string | null;
		/** Employee's first and last name. Only included when requested via the `fields` parameter. */
		firstNameLastName?: string | null;
		/** Employee's first name and middle initial. Only included when requested via the `fields` parameter. */
		firstNameMiddleInitial?: string | null;
		/** Employee's FLSA code. Only included when requested via the `fields` parameter. */
		flsaCode?: string | null;
		/** Employee's FLSA code ID. Only included when requested via the `fields` parameter. */
		flsaCodeId?: string | null;
		/** Employee's gender. Only included when requested via the `fields` parameter. */
		gender?: string | null;
		/** Employee's gender identity. Only included when requested via the `fields` parameter. */
		genderIdentity?: string | null;
		/** Employee's gender identity ID. Only included when requested via the `fields` parameter. */
		genderIdentityId?: Array<number> | null;
		/** Employee's hire date. Only included when requested via the `fields` parameter. */
		hireDate?: string | null;
		/** Employee's home email address. Only included when requested via the `fields` parameter. */
		homeEmail?: string | null;
		/** Employee's home phone number. Only included when requested via the `fields` parameter. */
		homePhone?: string | null;
		/** Employee's hours per pay cycle. Only included when requested via the `fields` parameter. */
		hoursPerPayCycle?: string | null;
		/** Employee's Instagram profile URL. Only included when requested via the `fields` parameter. */
		instagramUrl?: string | null;
		/** Whether the employee is a manager. Only included when requested via the `fields` parameter. */
		isManager?: boolean | null;
		/** Employee's jacket size. Only included when requested via the `fields` parameter. */
		jacketSize?: string | null;
		/** Employee's jacket size ID. Only included when requested via the `fields` parameter. */
		jacketSizeId?: string | null;
		/** Employee's job information effective date. Only included when requested via the `fields` parameter. */
		jobInformationEffectiveDate?: string | null;
		/** Employee's job title id. Only included when requested via the `fields` parameter. */
		jobTitleId?: string | null;
		/** Employee's LinkedIn profile URL. Only included when requested via the `fields` parameter. */
		linkedinUrl?: string | null;
		/** Employee's location ID. Only included when requested via the `fields` parameter. */
		locationId?: string | null;
		/** Employee's location name. Only included when requested via the `fields` parameter. */
		locationName?: string | null;
		/** Employee's marital status. Only included when requested via the `fields` parameter. */
		maritalStatus?: string | null;
		/** Employee's middle initial. Only included when requested via the `fields` parameter. */
		middleInitial?: string | null;
		/** Employee's middle name. Only included when requested via the `fields` parameter. */
		middleName?: string | null;
		/** Employee's mobile phone number. Only included when requested via the `fields` parameter. */
		mobilePhone?: string | null;
		/** Employee's national ID. Only included when requested via the `fields` parameter. */
		nationalId?: string | null;
		/** Employee's national insurance category. Only included when requested via the `fields` parameter. */
		nationalInsuranceCategory?: string | null;
		/** Employee's national insurance category ID. Only included when requested via the `fields` parameter. */
		nationalInsuranceCategoryId?: string | null;
		/** Employee's nationality. Only included when requested via the `fields` parameter. */
		nationality?: string | null;
		/** Employee's nationality ID. Only included when requested via the `fields` parameter. */
		nationalityId?: string | null;
		/** Employee's preferred name. If preferred name is not set then employee's first name is returned. Only included when requested via the `fields` parameter. */
		nickName?: string | null;
		/** Employee's NIN. Only included when requested via the `fields` parameter. */
		nin?: string | null;
		/** Employee's notice period. Only included when requested via the `fields` parameter. */
		noticePeriod?: string | null;
		/** Employee's notice period ID. Only included when requested via the `fields` parameter. */
		noticePeriodId?: string | null;
		/** Employee's original hire date. Only included when requested via the `fields` parameter. */
		originalHireDate?: string | null;
		/** Employee's overtime status. Only included when requested via the `fields` parameter. */
		overtime?: string | null;
		/** Employee's overtime rate. Only included when requested via the `fields` parameter. */
		overtimeRate?: {
			amount?: string | null;
			currency?: string | null;
		} | null;
		/** How the employee is paid (e.g., hour, year). Only included when requested via the `fields` parameter. */
		paidPer?: string | null;
		/** Employee's pay rate. Only included when requested via the `fields` parameter. */
		payRate?: {
			amount?: string | null;
			currency?: string | null;
		} | null;
		/** Employee's pay schedule. Only included when requested via the `fields` parameter. */
		paySchedule?: string | null;
		/** Employee's pay schedule ID. Only included when requested via the `fields` parameter. */
		payScheduleId?: string | null;
		/** Employee's pay type. Only included when requested via the `fields` parameter. */
		payType?: string | null;
		/** Employee's Pinterest profile URL. Only included when requested via the `fields` parameter. */
		pinterestUrl?: string | null;
		/** Employee's preferred name and last name. Only included when requested via the `fields` parameter. */
		preferredNameLastName?: string | null;
		/** Employee's probation end date. Only included when requested via the `fields` parameter. */
		probationEndDate?: string | null;
		/** Employee's pronouns. Only included when requested via the `fields` parameter. */
		pronouns?: string | null;
		/** Employee's pronouns ID. Only included when requested via the `fields` parameter. */
		pronounsId?: string | null;
		/** Whether proof of vaccination has been provided. Only included when requested via the `fields` parameter. */
		proofOfVaccination?: boolean | null;
		/** The internal employee ID of the employee's manager. Only included when requested via the `fields` parameter. */
		reportsToId?: string | null;
		/** Employee's manager's name. Only included when requested via the `fields` parameter. */
		reportsToName?: string | null;
		/** Employee's secondary language. Only included when requested via the `fields` parameter. */
		secondaryLanguage?: string | null;
		/** Employee's shirt size. Only included when requested via the `fields` parameter. */
		shirtSize?: string | null;
		/** Employee's shirt size ID. Only included when requested via the `fields` parameter. */
		shirtSizeId?: string | null;
		/** Employee's SIN. Only included when requested via the `fields` parameter. */
		sin?: string | null;
		/** Employee's Skype username. Only included when requested via the `fields` parameter. */
		skypeUsername?: string | null;
		/** Employee's SSN. Only included when requested via the `fields` parameter. */
		ssn?: string | null;
		/** Employee's state. Only included when requested via the `fields` parameter. */
		state?: string | null;
		/** Employee's state ID. Only included when requested via the `fields` parameter. */
		stateId?: string | null;
		/** Employee's tax type ID. Only included when requested via the `fields` parameter. */
		taxTypeId?: string | null;
		/** Employee's teams. Only included when requested via the `fields` parameter. */
		teams?: Array<{
			id?: number | null;
			label?: string | null;
		}> | null;
		/** Employee's tenure. Only included when requested via the `fields` parameter. */
		tenure?: string | null;
		/** Employee's termination date. Only included when requested via the `fields` parameter. */
		terminationDate?: string | null;
		/** Employee's termination reason. Only included when requested via the `fields` parameter. */
		terminationReason?: string | null;
		/** Employee's termination reason ID. Only included when requested via the `fields` parameter. */
		terminationReasonId?: string | null;
		/** Whether the termination was regrettable. Only included when requested via the `fields` parameter. */
		terminationRegrettable?: string | null;
		/** Termination regrettable ID. Only included when requested via the `fields` parameter. */
		terminationRegrettableId?: string | null;
		/** Employee's termination type. Only included when requested via the `fields` parameter. */
		terminationType?: string | null;
		/** Employee's termination type ID. Only included when requested via the `fields` parameter. */
		terminationTypeId?: string | null;
		/** Employee's IANA timezone name (e.g. `America/Denver`). Only included when requested via the `fields` parameter. */
		timezone?: string | null;
		/** Employee's t-shirt size. Only included when requested via the `fields` parameter. */
		tShirtSize?: string | null;
		/** Employee's t-shirt size ID. Only included when requested via the `fields` parameter. */
		tShirtSizeId?: string | null;
		/** Employee's Twitter/X profile URL. Only included when requested via the `fields` parameter. */
		twitterUrl?: string | null;
		/** Employee's user ID. Only included when requested via the `fields` parameter. */
		userId?: string | null;
		/** Employee's COVID vaccination status. Only included when requested via the `fields` parameter. */
		vaccinationStatus?: string | null;
		/** Employee's COVID vaccination status ID. Only included when requested via the `fields` parameter. */
		vaccinationStatusId?: string | null;
		/** Employee's COVID vaccine received. Only included when requested via the `fields` parameter. */
		vaccineReceived?: string | null;
		/** Employee's COVID vaccine received ID. Only included when requested via the `fields` parameter. */
		vaccineReceivedId?: string | null;
		/** Employee's veteran status. Only included when requested via the `fields` parameter. */
		veteranStatus?: string | null;
		/** Employee's veteran status ID. Only included when requested via the `fields` parameter. */
		veteranStatusId?: Array<number> | null;
		/** Employee's work email address. Only included when requested via the `fields` parameter. */
		workEmail?: string | null;
		/** Employee's work phone number. Only included when requested via the `fields` parameter. */
		workPhone?: string | null;
		/** Employee's work phone extension. Only included when requested via the `fields` parameter. */
		workPhoneExtension?: string | null;
		/** Employee's zip code. Only included when requested via the `fields` parameter. */
		zipcode?: string | null;
	};

/** Typed collection of employee response objects */
export type BambooHRGetEmployeesEmployeeResponseCollection =
	Array<BambooHRGetEmployeesEmployeeResponse>;

/** Complete response object for employee list API containing employee data, metadata, and navigation links */
export type BambooHRGetEmployeesResponseObject = {
	/** Collection of employee data objects */
	data?: BambooHRGetEmployeesEmployeeResponseCollection | null;
	/** Metadata information including total count and pagination details */
	meta?: BambooHRCursorPagedResponseMetadata | null;
	/** Navigation links for API pagination */
	_links?: {
		/** Link to current page */
		self?: {
			/** URL of the current page */
			href?: string | null;
		} | null;
		/** Link to next page */
		next?: {
			/** URL of the next page */
			href?: string | null;
		} | null;
		/** Link to previous page */
		prev?: {
			/** URL of the previous page */
			href?: string | null;
		} | null;
	} | null;
};

/** A read-only entry in the global holiday catalog */
export type BambooHRGlobalHolidayGlobalHolidayV1 = {
	/** The catalog entry UUID. Use it to seed a company holiday from this catalog entry. */
	uuid?: string | null;
	/** The holiday name */
	name?: string | null;
	/** The holiday type */
	type?: string | null;
	/** The start date of the holiday */
	startDate?: string | null;
	/** The end date of the holiday. Null for single-day catalog entries. */
	endDate?: string | null;
	/** ISO 3166-1 alpha-2 country code */
	countryCode?: string | null;
	/** The upstream catalog source */
	source?: string | null;
};

/** Array containing goal filters, their counts, and actions */
export type BambooHRGoalFiltersV11 = {
	/** Array of goal filter objects with counts */
	filters?: Array<{
		/** Filter identifier based on goal status. */
		id?: string | null;
		/** Display name of the filter, translated to the language in the Accept-Language header. Use `id` for logic. */
		name?: string | null;
		/** Number of goals matching this filter */
		count?: number | null;
		/** Available actions for goals in this state, defined by PerformanceDefinitions::GOAL_FILTER_ACTIONS */
		actions?: {
			/** Whether goals in this state can be closed */
			canCloseGoal?: boolean | null;
			/** Whether goals in this state can be edited */
			canEditGoal?: boolean | null;
			/** Whether progress bar can be edited for goals in this state */
			canEditGoalProgressBar?: boolean | null;
			/** Whether goals in this state can be reopened */
			canReopenGoal?: boolean | null;
			/** Whether goals in this state can be shared */
			canShareGoal?: boolean | null;
		} | null;
	}> | null;
};

/** A problem-details style error for a single record within a bulk-insert request. */
export type BambooHRHolidayBulkInsertCompanyHolidayErrorV1 = {
	/** Zero-based index of the failed record in the request body array */
	recordIndex?: number | null;
	/** Problem type URI identifying the error category */
	type?: string | null;
	/** Short, human-readable summary of the problem type */
	title?: string | null;
	/** HTTP status code the record would have received from the single-create endpoint */
	status?: number | null;
	/** Human-readable explanation specific to this record failure */
	detail?: string | null;
	/** Application-specific error code */
	code?: string | null;
};

/** A successfully created record within a bulk-insert response. */
export type BambooHRHolidayBulkInsertCompanyHolidayRecordV1 = {
	/** The ID of the created company holiday */
	id?: number | null;
	/** Per-record operation outcome */
	status?: string | null;
	/** HTTP status code representing the per-record result */
	httpStatus?: number | null;
	/** The full created company holiday. Present only when returnRecords=true. */
	record?: BambooHRHolidayCompanyHolidayV1 | null;
};

/** Result envelope for a synchronous bulk-insert of company holidays. */
export type BambooHRHolidayBulkInsertCompanyHolidaysResponseV1 = {
	/** Overall batch outcome */
	status?: string | null;
	/** Operation type for this bulk request */
	operation?: string | null;
	/** Total number of records in the request */
	totalRequested?: number | null;
	/** Total number of records created successfully */
	totalProcessed?: number | null;
	/** Total number of records that failed */
	failed?: number | null;
	/** Per-record problem-details style errors */
	errors?: Array<BambooHRHolidayBulkInsertCompanyHolidayErrorV1> | null;
	/** Per-record success results, in request order */
	records?: Array<BambooHRHolidayBulkInsertCompanyHolidayRecordV1> | null;
};

/** A company holiday */
export type BambooHRHolidayCompanyHolidayV1 = {
	/** The ID of the holiday */
	id?: number | null;
	/** The name of the holiday */
	name?: string | null;
	/** The start date of the holiday */
	startDate?: string | null;
	/** The end date of the holiday. Null for single-day holidays. */
	endDate?: string | null;
	/** Whether the holiday is visible to all employees on calendars, independent of audience */
	isPublic?: boolean | null;
	/** Country filter as ISO 3166-1 alpha-2 codes. Empty means no country filter. */
	countryCodes?: Array<string> | null;
	/** Who the holiday applies to */
	audience?: BambooHRHolidayCompanyHolidayAudienceV1 | null;
	/** Pay treatment for the holiday. Null means no special pay handling. */
	holidayPay?: BambooHRHolidayCompanyHolidayPayV1 | null;
	/** UUID of the global catalog entry this holiday was sourced from. Null for custom holidays. */
	globalHolidayUuid?: string | null;
	/** ISO 8601 timestamp when the holiday was created */
	createdAt?: string | null;
	/** ISO 8601 timestamp when the holiday was last updated */
	updatedAt?: string | null;
	/** ISO 8601 timestamp when the holiday was soft-deleted. Null for active holidays. */
	deletedAt?: string | null;
};

/** Defines which employees a company holiday applies to */
export type BambooHRHolidayCompanyHolidayAudienceV1 = {
	/** How the holiday audience is determined */
	mode?: string | null;
	/** List-value IDs that filter the audience. Only populated in FILTERED mode. */
	filterListValueIds?: Array<number> | null;
	/** Employee IDs that define the audience. Only populated in SPECIFIC_EMPLOYEES mode. */
	specificEmployeeIds?: Array<number> | null;
	/** Employee IDs explicitly included on top of the mode's default audience. */
	additionalEmployeeIds?: Array<number> | null;
	/** Employee IDs explicitly excluded from the mode's default audience. */
	exemptEmployeeIds?: Array<number> | null;
};

/** Collection of company holidays */
export type BambooHRHolidayCompanyHolidayCollectionV1 =
	Array<BambooHRHolidayCompanyHolidayV1>;

/** Pay treatment for a company holiday */
export type BambooHRHolidayCompanyHolidayPayV1 = Record<
	string,
	BambooHRJsonValue
> | null;

/** A single list field and its available options. */
export type BambooHRListFieldDetail = {
	/** The list ID. */
	id?: number | null;
	/** The field ID. */
	fieldId?: number | null;
	/** The display name of the list field. */
	name?: string | null;
	/** The API alias for the list field. */
	alias?: string | null;
	/** Whether the list field options can be modified via the API. */
	manageable?: string | null;
	/** Whether this field supports multiple values. */
	multiple?: string | null;
	/** The available options for this list field. */
	options?: Array<BambooHRListFieldOption> | null;
};

/** A single option on a list field. */
export type BambooHRListFieldOption = {
	/** The option ID. */
	id?: number | null;
	/** The display value of the option. In XML format, this is the text content of the <option> element. */
	name?: string | null;
	/** Whether this option is archived. Archived options are preserved for historical data integrity and continue to appear in responses. Filter by archived: no to show only active options. */
	archived?: string | null;
	/** The date the option was created, in ISO 8601 format. Server-set on creation; not client-supplied. */
	createdDate?: string | null;
	/** The date the option was archived, in ISO 8601 format. Server-set when archived is first set to yes; persists even if the option is later un-archived. */
	archivedDate?: string | null;
	/** Whether this individual option can be modified via the API. */
	manageable?: string | null;
	/** The pay frequency for the option. Only present on pay-group list fields. */
	frequency?: string | null;
};

/** A single member (employee or dependent) and their benefit coverage events across all enrolled plans. */
export type BambooHRMemberBenefitEvent = {
	/** The unique identifier of the member. Format: 'employee.{id}' for employees, 'dependent.{id}' for dependents. */
	memberId?: string | null;
	/** The benefit plan coverages for this member, one entry per plan. */
	coverages?: Array<{
		/** The ID of the benefit plan. */
		planId?: string | null;
		/** Chronological list of benefit events for this member and plan, covering the past year. Event type 'enrollment' includes premiumTierId and monthlyPremiumInCents; 'eligibility' and 'loss' events include only effectiveDate and type. */
		events?: Array<{
			/** The date this event takes effect (YYYY-MM-DD). */
			effectiveDate?: string | null;
			/** The type of benefit event. */
			type?: string | null;
			/** The premium tier ID for enrollment events. Only present on events with type 'enrollment'. */
			premiumTierId?: string | null;
			/** The monthly premium amount in cents for enrollment events. Only present on events with type 'enrollment'. */
			monthlyPremiumInCents?: number | null;
		}> | null;
	}> | null;
};

/** A response object that contains a paginated list of results. */
export type BambooHRPagedResponse = {
	/** The data for the current page. */
	data?: Array<Record<string, BambooHRJsonValue>> | null;
	/** The pagination metadata for the response. */
	meta?: BambooHRPaginationMetaData | null;
	/** Hypermedia links for collection navigation (next, prev) and available collection actions (e.g., create). Actions are permission-based and may vary. */
	_links?: Record<string, BambooHRAvailableAction> | null;
};

export type BambooHRPagination = {
	total_records?: number | null;
	current_page?: number | null;
	total_pages?: number | null;
	next_page?: string | null;
	prev_page?: string | null;
};

/** A response object that contains pagination metadata. */
export type BambooHRPaginationMetaData = {
	/** The page number of the results. */
	page?: number | null;
	/** The number of items per page. */
	pageSize?: number | null;
	/** The total number of pages available. */
	totalPages?: number | null;
	/** The total number of items available. */
	totalItems?: number | null;
};

export type BambooHRPersonInfoApiTransformer = {
	/** Internal employee ID */
	employeeId?: number | null;
	/** User ID */
	userId?: number | null;
	/** Display first name */
	displayFirstName?: string | null;
	/** Last name */
	lastName?: string | null;
	/** Photo URL */
	photoUrl?: string | null;
};

/** Pagination envelope shared by paginated Project endpoints. */
export type BambooHRProjectPaginatedResponseDataV1 = {
	/** Pagination metadata. */
	meta?: {
		totalItems?: number | null;
		totalPages?: number | null;
		page?: number | null;
		pageSize?: number | null;
	} | null;
	/** Pagination links. Keys are omitted when there is no previous/next page. */
	_links?: {
		/** Link object for the previous page. Omitted on the first page. */
		prev?: {
			href?: string | null;
		} | null;
		/** Link object for the next page. Omitted on the last page. */
		next?: {
			href?: string | null;
		} | null;
	} | null;
};

/** A time tracking project. Projects are organizational units used to classify hours worked. */
export type BambooHRProjectTimeTrackingProjectV1 = {
	/** The ID of the project. */
	id?: number | null;
	/** The name of the project. */
	name?: string | null;
	/** Whether or not the project is billable. */
	billable?: boolean | null;
	/** Whether hours logged to this project will show in payroll and payroll reports. */
	includeInPayroll?: boolean | null;
	/** Whether all time & attendance employees are assigned or not. */
	allEmployeesAssigned?: boolean | null;
	/** Whether or not the project is archived. */
	archived?: boolean | null;
	/** Whether time is logged to tasks under the project (true) or directly to the project (false). */
	hasTasks?: boolean | null;
	/** ISO 8601 timestamp when the project was created. */
	createdAt?: string | null;
	/** ISO 8601 timestamp when the project was last updated. */
	updatedAt?: string | null;
	/** ISO 8601 timestamp when the project was deleted. */
	deletedAt?: string | null;
	/** Internal employee IDs assigned to the project. The same identifier is named `id` by **Employees > Get Employee** (`get-employee`), `employeeId` by **Employees > List Employees** (`list-employees`), and `eeid` by the employee dataset. Do not use Employee # (`employeeNumber`), which may resolve to… */
	employeeIds?: Array<number> | null;
};

/** Collection of time tracking projects. */
export type BambooHRProjectTimeTrackingProjectCollectionV1 =
	Array<BambooHRProjectTimeTrackingProjectV1>;

/** A task within a time tracking project. Tasks are sub-organizational units used to further classify hours worked. */
export type BambooHRProjectTimeTrackingTaskV1 = {
	/** The ID of the task. */
	id?: number | null;
	/** The name of the task. */
	name?: string | null;
	/** The ID of the project this task belongs to. */
	projectId?: number | null;
	/** Whether the task is billable. */
	billable?: boolean | null;
	/** ISO 8601 timestamp when the task was created. */
	createdAt?: string | null;
	/** ISO 8601 timestamp when the task was last updated. */
	updatedAt?: string | null;
	/** ISO 8601 timestamp when the task was deleted. */
	deletedAt?: string | null;
};

/** Collection of time tracking tasks for a project. */
export type BambooHRProjectTimeTrackingTaskCollectionV1 =
	Array<BambooHRProjectTimeTrackingTaskV1>;

/** Project information data representation */
export type BambooHRProjectInfoApiTransformer = {
	/** Project information */
	project?: {
		/** Project ID */
		id?: number | null;
		/** Project name */
		name?: string | null;
	} | null;
	/** Task information */
	task?: Record<string, BambooHRJsonValue> | null;
};

export type BambooHRReport = {
	id?: number | null;
	name?: string | null;
};

export type BambooHRReportsResponse = {
	reports?: Array<BambooHRReport> | null;
	pagination?: BambooHRPagination | null;
};

/** A shift that failed to publish, with the reason it failed */
export type BambooHRSchedulingPublishShiftsFailureV1 = {
	/** The ID of the shift that failed to publish. */
	shiftId?: string | null;
	/** The reason the shift failed to publish. */
	reason?: string | null;
};

/** Result of a bulk publish operation, containing both successfully published shifts and any failures */
export type BambooHRSchedulingPublishShiftsResultV1 = {
	/** The shifts that were successfully published. */
	published?: Array<BambooHRSchedulingSchedulingShiftV1> | null;
	/** The shifts that failed to publish, each with a reason. */
	failed?: Array<BambooHRSchedulingPublishShiftsFailureV1> | null;
};

/** A shift schedule for a specific location, which organizes shifts for employees */
export type BambooHRSchedulingScheduleV1 = {
	/** The UUID of the schedule */
	id?: string | null;
	/** The name of the schedule */
	name?: string | null;
	/** The ID of the location the schedule belongs to */
	locationId?: number | null;
	/** The timezone of the schedule, provide if location is missing timezone */
	timezone?: string | null;
	/** The starting day of the week for the schedule */
	startOfWeek?: string | null;
	/** The threshold (in minutes) that an employee is allowed to clock in early to a shift on this schedule */
	earlyClockInThreshold?: number | null;
	/** The threshold (in minutes) after a shift starts before an employee is considered late clocking in */
	lateClockInThreshold?: number | null;
	/** The threshold (in minutes) before a shift ends within which an employee is considered to have clocked out early */
	earlyClockOutThreshold?: number | null;
	/** The threshold (in minutes) after a shift ends before an employee is considered to have clocked out late */
	lateClockOutThreshold?: number | null;
	/** Whether a claim on a shift created under this schedule requires manager approval by default. Only applies at shift creation time; changing this value never affects existing shifts. */
	claimsRequireApprovalDefault?: boolean | null;
	/** What users manage this schedule */
	managerUserIds?: Array<number> | null;
	/** What employees are assigned to this schedule */
	employeeIds?: Array<number> | null;
	/** UTC timestamp when the schedule was created */
	createdAt?: string | null;
	/** UTC timestamp when the schedule was last updated */
	updatedAt?: string | null;
	/** UTC timestamp when the schedule was deleted */
	deletedAt?: string | null;
	/** The unit of the auto-publish lead time. Null when auto-publish is not enabled for this schedule. */
	autoPublishLeadTimeUnit?: string | null;
	/** The quantity of the auto-publish lead time. Null when auto-publish is not enabled for this schedule. */
	autoPublishLeadTimeQuantity?: number | null;
	/** UTC timestamp of the next scheduled auto-publish run. Null when auto-publish is not enabled for this schedule. */
	nextAutoPublishAt?: string | null;
	/** UTC timestamp of the most recent successful auto-publish run. May be set even when auto-publish is not currently enabled. */
	lastAutoPublishAt?: string | null;
};

/** The answer to one evaluation question under at most one action: what was evaluated, what was found, which checks ran, and the decision. */
export type BambooHRSchedulingSchedulingEvaluationV1 = {
	context?: BambooHRSchedulingSchedulingEvaluationContextV1 | null;
	/** UTC timestamp of when the evaluation was computed. It is not a freshness guarantee or a snapshot token. */
	evaluatedAt?: string | null;
	/** The findings the caller may see. Array order has no meaning. */
	findings?: Array<BambooHRSchedulingSchedulingEvaluationFindingV1> | null;
	/** Every check the evaluation recorded. */
	coverage?: Array<BambooHRSchedulingSchedulingEvaluationCoverageV1> | null;
	/** The action-policy outcome, or null when no action policy was applied. */
	decision?: BambooHRSchedulingSchedulingEvaluationDecisionV1 | null;
};

/** The business question evaluated and the scheduling basis it was evaluated on. */
export type BambooHRSchedulingSchedulingEvaluationContextV1 = {
	/** The business question the server evaluated. An open-ended string. Known values: `EMPLOYEE_ASSIGNMENT`. */
	question?: string | null;
	/** The subjects the question is about. `EMPLOYEE_ASSIGNMENT` has one employee and the target shift. */
	subjects?: Array<BambooHRSchedulingSchedulingEvaluationSubjectV1> | null;
	/** The state assessed. `PROPOSED` assesses a hypothetical assignment. An open-ended string. Known values: `PROPOSED`. */
	state?: string | null;
	/** The schedule data the evaluation reads. `PUBLISHED` uses published times and assignments and ignores draft and staged edits. An open-ended string. Known values: `PUBLISHED`. */
	scheduleView?: string | null;
	/** The reporting window. It does not bound all supporting data the evaluation read. */
	window?: BambooHRSchedulingSchedulingEvaluationPeriodV1 | null;
};

/** One check the evaluation recorded, the subjects and period it covered, and whether it completed. A check absent from coverage makes no claim. */
export type BambooHRSchedulingSchedulingEvaluationCoverageV1 = {
	/** Opaque reference to this entry within the evaluation, referenced by findings and decision reasons. */
	ref?: string | null;
	/** The check this entry records. An open-ended string. Known values: `ASSIGNMENT_OVERLAP`, `EMPLOYMENT_STATUS`. */
	capability?: string | null;
	/** The subjects the check assessed. */
	subjects?: Array<BambooHRSchedulingSchedulingEvaluationSubjectV1> | null;
	/** The scope of the check. Equal to `context.window` unless the check covers a different period. */
	period?: BambooHRSchedulingSchedulingEvaluationPeriodV1 | null;
	/** Whether the check completed. Treat an unknown value as incomplete. An open-ended string. Known values: `COMPLETED`. */
	status?: string | null;
	/** Why the check did not complete. Omitted when it completed. */
	reason?: BambooHRSchedulingSchedulingEvaluationCoverageReasonV1 | null;
};

/** Why a check did not complete. */
export type BambooHRSchedulingSchedulingEvaluationCoverageReasonV1 = {
	/** Why the check did not complete. An open-ended string. Known values: none yet. */
	code?: string | null;
};

/** Whether the evaluation's requirements permit an action. It does not authorize the action: claim status, permissions, and other prerequisites are checked separately, and a write re-evaluates. */
export type BambooHRSchedulingSchedulingEvaluationDecisionV1 = {
	/** The action decided. An open-ended string. Known values: `CLAIM_SHIFT`, `APPROVE_SHIFT_CLAIM`. */
	action?: string | null;
	/** The outcome. Only `ALLOWED` permits the action; treat any other or unknown value as not permitting it. An open-ended string. Known values: `ALLOWED`, `BLOCKED`. */
	outcome?: string | null;
	/** The reasons for the outcome, one per reason code. */
	reasons?: Array<BambooHRSchedulingSchedulingEvaluationDecisionReasonV1> | null;
};

/** One machine-readable explanation of a decision outcome. Reasons carry no display text and their order has no meaning. */
export type BambooHRSchedulingSchedulingEvaluationDecisionReasonV1 = {
	/** Why the decision has its outcome. Show generic text for an unknown value, and still honor the outcome. A reason the caller may not see is `RESTRICTED_REASON`, which references nothing. An open-ended string. Known values: `ASSIGNMENT_OVERLAP`, `EMPLOYEE_NOT_ACTIVE`, `RESTRICTED_REASON`. */
	code?: string | null;
	/** The `ref`s of the findings behind this reason. Omitted when the reason references no finding. */
	findingRefs?: Array<string> | null;
	/** The `ref`s of the coverage entries behind this reason. Omitted when the reason references no coverage entry. */
	coverageRefs?: Array<string> | null;
};

/** One result of an evaluation. `type` and `code` together identify the schema of `details`; dispatch on that pair and tolerate unfamiliar pairs. Do not infer treatment from type or code. */
export type BambooHRSchedulingSchedulingEvaluationFindingV1 = {
	/** Opaque reference to this finding within the evaluation. It is not a durable ID and does not match equivalent findings across evaluations. */
	ref?: string | null;
	/** The `ref` of the coverage entry that produced this finding. */
	coverageRef?: string | null;
	/** The payload family. An open-ended string. Known values: `VIOLATION`. */
	type?: string | null;
	/** The specific payload within the type. An open-ended string. Known values: `ASSIGNMENT_OVERLAP`, `EMPLOYEE_NOT_ACTIVE`. */
	code?: string | null;
	/** The subjects this finding concerns. */
	subjects?: Array<BambooHRSchedulingSchedulingEvaluationSubjectV1> | null;
	/** The interval the finding reports. Present for time-based findings, including every `ASSIGNMENT_OVERLAP`. */
	period?: BambooHRSchedulingSchedulingEvaluationPeriodV1 | null;
	/** How the decision's action policy treats this finding. Without an action policy it is `INFORMATIONAL`. An open-ended string. Known values: `BLOCKING`. */
	treatment?: string | null;
	/** The payload, with a schema identified by `type` and `code`. `VIOLATION`/`ASSIGNMENT_OVERLAP` uses `Scheduling-AssignmentOverlapFindingDetails-V1`, and `VIOLATION`/`EMPLOYEE_NOT_ACTIVE` uses `Scheduling-EmployeeNotActiveFindingDetails-V1`. */
	details?: Record<string, BambooHRJsonValue> | null;
};

/** A half-open period: start included, end excluded, with start strictly before end. */
export type BambooHRSchedulingSchedulingEvaluationPeriodV1 = {
	/** UTC timestamp of the start of the period, inclusive. */
	start?: string | null;
	/** UTC timestamp of the end of the period, exclusive. */
	end?: string | null;
	/** IANA timezone that explains calendar boundaries such as a workweek. It never changes the UTC instants. Omitted when the period has no calendar meaning. */
	timezone?: string | null;
};

/** A participant in an evaluation or finding. Subject arrays are sets, not ordered roles. */
export type BambooHRSchedulingSchedulingEvaluationSubjectV1 = {
	/** The kind of subject. An open-ended string; treat an unknown value as an unrecognized subject. Known values: `EMPLOYEE`, `SHIFT`. */
	type?: string | null;
	/** The subject's ID, always a string. For `EMPLOYEE` it is the decimal string of the employee ID, which other Scheduling resources return as an integer. A `SHIFT` ID may identify a projected occurrence. */
	id?: string | null;
};

/** A published shift with an open spot that the current employee could claim. */
export type BambooHRSchedulingSchedulingOpenShiftV1 = {
	/** The ID of the shift. */
	id?: string | null;
	/** The ID of the schedule the shift belongs to. */
	scheduleId?: string | null;
	/** The name of the shift. */
	name?: string | null;
	/** UTC timestamp of the start of the shift. */
	start?: string | null;
	/** UTC timestamp of the end of the shift. */
	end?: string | null;
	/** The timezone for the shift. */
	timezone?: string | null;
	/** Whether a claim needs manager approval. When false, a claim assigns the employee immediately. */
	claimsRequireApproval?: boolean | null;
};

/** Collection of open shifts */
export type BambooHRSchedulingSchedulingOpenShiftCollectionV1 =
	Array<BambooHRSchedulingSchedulingOpenShiftV1>;

/** A shift for scheduling */
export type BambooHRSchedulingSchedulingShiftV1 = {
	/** The ID of the shift. This can be the UUIDv7 of the shift instance, or a composite ID (<recurringShiftDefinitionId>_<recurrenceId>) for uninstantiated recurring shifts. */
	id?: string | null;
	/** The ID of the schedule the shift belongs to. */
	scheduleId?: string | null;
	/** The name of the shift. */
	name?: string | null;
	/** The status of the shift. */
	status?: string | null;
	/** 6 character color hex code. */
	color?: string | null;
	/** The expected headcount for the shift. Null when capacity is not tracked for this shift. */
	capacity?: number | null;
	/** Whether employees can claim this shift. */
	claimable?: boolean | null;
	/** Whether a claim on this shift requires manager approval before it takes effect. */
	claimsRequireApproval?: boolean | null;
	/** UTC timestamp of the start of the shift. */
	start?: string | null;
	/** UTC timestamp of the end of the shift. */
	end?: string | null;
	/** The timezone for the shift. */
	timezone?: string | null;
	/** The recurrence rule. Follows the iCalendar RFC 5545 RRULE syntax. */
	recurrenceRule?: string | null;
	/** The stable identifier for a recurrence, which is the original start of shift according to recurrence rules. Null for non-recurring shifts. */
	recurrenceId?: string | null;
	/** The UTC start time for a recurring shift and the anchor point for the recurrence rule. Null for non-recurring shifts. */
	recurrenceDtstart?: string | null;
	/** The UTC end time for a recurring shift. Null for non-recurring shifts. */
	recurrenceDtend?: string | null;
	/** The UTC datetime when the recurrence series stops generating new occurrences (UNTIL in RRULE). Null for non-recurring shifts. */
	recurrenceUntil?: string | null;
	/** The list of employee IDs currently assigned. */
	employeeIds?: Array<number> | null;
	/** The pending changes that have not been published. */
	unpublishedChanges?: Record<string, BambooHRJsonValue> | null;
	/** UTC timestamp when the shift was created */
	createdAt?: string | null;
	/** UTC timestamp when the shift was last updated */
	updatedAt?: string | null;
	/** UTC timestamp when the shift was deleted */
	deletedAt?: string | null;
};

/** A shift assessment result for an employee */
export type BambooHRSchedulingSchedulingShiftAssessmentV1 = {
	/** The unique ID of this assessment. */
	id?: string | null;
	/** The ID of the shift this assessment is for. Null for unscheduled-work assessments. */
	shiftId?: string | null;
	/** The ID of the employee this assessment is for. */
	employeeId?: number | null;
	/** The date of the shift or clock entry in the local timezone of the shift. */
	date?: string | null;
	/** The assessment result. */
	result?: string | null;
	/** The violations associated with this assessment. */
	violations?: Array<BambooHRSchedulingSchedulingShiftAssessmentViolationV1> | null;
	/** UTC timestamp when the assessment was created. */
	createdAt?: string | null;
	/** UTC timestamp when the assessment was last updated. */
	updatedAt?: string | null;
};

/** Collection of shift assessments */
export type BambooHRSchedulingSchedulingShiftAssessmentCollectionV1 =
	Array<BambooHRSchedulingSchedulingShiftAssessmentV1>;

/** A violation associated with a shift assessment */
export type BambooHRSchedulingSchedulingShiftAssessmentViolationV1 = {
	/** The ID of the assessment this violation belongs to. */
	assessmentId?: string | null;
	/** The type of violation. */
	type?: string | null;
	/** The magnitude of the violation in minutes, where applicable. */
	amount?: number | null;
	/** The clock entry ID associated with this violation, where applicable. */
	employeeTimesheetClockEntryId?: number | null;
};

/** An employee's claim on an open shift: who claimed, which shift, and where it stands. It carries the minimum display summary of its shift for callers who cannot read the shift itself; SchedulingShift remains the source for everything else, including the policy that governs how a claim is handled. */
export type BambooHRSchedulingSchedulingShiftClaimV1 = {
	/** The unique ID of this claim. */
	id?: string | null;
	/** The ID of the shift being claimed. */
	shiftId?: string | null;
	/** The ID of the employee who claimed the shift. */
	employeeId?: number | null;
	/** Where the claim stands. Only a pending claim can be withdrawn. A first-come-first-served claim is never pending because it is approved when it is created. */
	status?: string | null;
	/** Why the claim was declined. Kept separate from status so that being denied and the shift filling are distinguishable. */
	resolutionReason?: string | null;
	/** UTC timestamp when the claim was received. This is the single source of truth for queue order. */
	createdAt?: string | null;
	/** UTC timestamp when the claim was last updated. */
	updatedAt?: string | null;
	/** A read-only summary of the claimed shift, present on every claim including one whose shift has filled or been deleted. */
	shift?: BambooHRSchedulingSchedulingShiftClaimShiftV1 | null;
};

/** Collection of shift claims */
export type BambooHRSchedulingSchedulingShiftClaimCollectionV1 =
	Array<BambooHRSchedulingSchedulingShiftClaimV1>;

/** The answers to an evaluation request. Every request item appears in exactly one of `results` and `errors`, echoed by `ref`. Array position carries no meaning. */
export type BambooHRSchedulingSchedulingShiftClaimEvaluationBatchV1 = {
	/** The items that were evaluated. */
	results?: Array<BambooHRSchedulingSchedulingShiftClaimEvaluationResultV1> | null;
	/** The items that could not be evaluated. */
	errors?: Array<BambooHRSchedulingSchedulingShiftClaimEvaluationErrorV1> | null;
};

/** Why one item could not be evaluated. A record that does not exist and one the caller may not see share a code, so an error never confirms that a hidden record exists. A claim that is no longer pending, or that approval would refuse, is a `409` or `422`. */
export type BambooHRSchedulingSchedulingShiftClaimEvaluationErrorV1 = {
	/** The `ref` of the request item that failed. */
	ref?: string | null;
	/** The HTTP status the failure would have had as a request of its own. */
	status?: number | null;
	/** Machine-readable reason. Known values: `invalid_employee_id`, `invalid_shift_id`, `invalid_shift_claim_id`, `shift_claim_not_pending`, `employee_already_assigned`, `shift_full`, `employee_not_eligible_for_shift`. */
	code?: string | null;
	/** Short summary of the problem. */
	title?: string | null;
	/** Explanation of the problem. */
	detail?: string | null;
};

/** The answer for one item that was evaluated. */
export type BambooHRSchedulingSchedulingShiftClaimEvaluationResultV1 = {
	/** The `ref` of the request item this result answers. */
	ref?: string | null;
	/** One evaluation for each action the item requested. Find an evaluation by its decision's `action`, never by position. */
	evaluations?: Array<BambooHRSchedulingSchedulingEvaluationV1> | null;
};

/** The minimum display summary of the shift a claim is on, for callers who cannot read the shift itself. */
export type BambooHRSchedulingSchedulingShiftClaimShiftV1 = {
	/** The ID of the schedule the shift belongs to. */
	scheduleId?: string | null;
	/** The name of the shift. */
	name?: string | null;
	/** UTC timestamp of the start of the shift. */
	start?: string | null;
	/** UTC timestamp of the end of the shift. */
	end?: string | null;
	/** The timezone for the shift. */
	timezone?: string | null;
};

/** A timezone resource with its name and current UTC offset. */
export type BambooHRSchedulingTimezoneV1 = {
	/** The timezone identifier. */
	name?: string | null;
	/** The current UTC offset for this timezone. */
	offset?: string | null;
};

/** Pagination envelope shared by paginated Shift Differential endpoints. */
export type BambooHRShiftDifferentialPaginatedResponseDataV1 = {
	/** Pagination metadata. */
	meta?: {
		totalItems?: number | null;
		totalPages?: number | null;
		page?: number | null;
		pageSize?: number | null;
	} | null;
	/** Pagination links. Keys are omitted when there is no previous/next page. */
	_links?: {
		/** Link object for the previous page. Omitted on the first page. */
		prev?: {
			href?: string | null;
		} | null;
		/** Link object for the next page. Omitted on the last page. */
		next?: {
			href?: string | null;
		} | null;
	} | null;
};

/** A shift differential rule with time windows and employee assignments. */
export type BambooHRShiftDifferentialTimeTrackingShiftDifferentialV1 = {
	/** The ID of the shift differential. */
	id?: number | null;
	/** The name of the shift differential rule. */
	name?: string | null;
	/** The differential pay rate as a decimal string. */
	rate?: string | null;
	/** How the rate is applied. */
	rateType?: string | null;
	/** Whether all time & attendance employees are assigned. */
	allowAllEmployees?: boolean | null;
	/** Time windows when this differential applies. */
	times?: Array<BambooHRShiftDifferentialTimeTrackingShiftDifferentialTimeV1> | null;
	/** Employee IDs assigned to this shift differential. */
	employeeIds?: Array<number> | null;
	/** ISO 8601 timestamp when the shift differential was created. */
	createdAt?: string | null;
	/** ISO 8601 timestamp when the shift differential was last updated. */
	updatedAt?: string | null;
	/** ISO 8601 timestamp when the shift differential was archived. */
	archivedAt?: string | null;
	/** ISO 8601 timestamp when the shift differential was deleted. */
	deletedAt?: string | null;
};

/** Collection of time tracking shift differentials. */
export type BambooHRShiftDifferentialTimeTrackingShiftDifferentialCollectionV1 =
	Array<BambooHRShiftDifferentialTimeTrackingShiftDifferentialV1>;

/** A time window when a shift differential pay rate applies. */
export type BambooHRShiftDifferentialTimeTrackingShiftDifferentialTimeV1 = {
	/** The ID of the time window. */
	id?: number | null;
	/** Start day of the time window. */
	startDay?: string | null;
	/** End day of the time window. */
	endDay?: string | null;
	/** Start time in HH:MM format (24-hour). */
	start?: string | null;
	/** End time in HH:MM format (24-hour). */
	end?: string | null;
};

/** Response from `GET /api/v1/meta/provinces/{countryId}`. The `options` list is sorted by `label` (subdivision abbreviation). */
export type BambooHRStateProvinceResponseSchema = {
	/** Subdivisions for the requested `countryId`. Each object matches StateProvinceSchema; `label` is the subdivision abbreviation, `name` the full name, `iso` the ISO 3166-2 code. */
	options?: Array<BambooHRStateProvinceSchema> | null;
};

/** One state or province (subdivision) row. The same field meanings as each element of `StateProvinceResponseSchema.options` from `GET /api/v1/meta/provinces/{countryId}`. */
export type BambooHRStateProvinceSchema = {
	/** State/province ID */
	id?: number | null;
	/** Subdivision abbreviation (e.g. "UT" for Utah). This is the short code used in `options[].label`, not the full name (see `name`). */
	label?: string | null;
	/** ISO 3166-2 subdivision code (e.g. "US-UT" for Utah). */
	iso?: string | null;
	/** Full subdivision name (e.g. "Utah"), distinct from the abbreviation in `label`. */
	name?: string | null;
};

/** Response from deleting an employee table row. */
export type BambooHRTableRowDeleteResponse = {
	/** Whether the row was successfully deleted. */
	success?: boolean | null;
	/** Error message when success is false. Absent when success is true. */
	error?: string | null;
};

/** A category of time off that can be used when requesting time off, such as vacation or sick leave */
export type BambooHRTimeOffCategoryV1 = {
	/** The unique identifier for the time off category. */
	id?: number | null;
	/** The name of the time off category. */
	name?: string | null;
	/** The unit of measurement for the time off category, in either days or hours. */
	unit?: string | null;
	/** The color associated with the time off category. */
	color?: string | null;
	/** The icon representing the time off category. */
	icon?: string | null;
	/** Indicates if the time off category is paid. */
	paid?: boolean | null;
	/** Indicates if the time off category should be included in payroll. */
	includeInPayroll?: boolean | null;
	/** Indicates if the time off category is currently in use. A disabled category is retained for historical records but cannot be selected on new time off requests. */
	enabled?: boolean | null;
	/** UTC timestamp when the time off category was created. */
	createdAt?: string | null;
	/** UTC timestamp when the time off category was last updated. */
	updatedAt?: string | null;
	/** UTC timestamp when the time off category was deleted. */
	deletedAt?: string | null;
};

/** Collection of time off policies */
export type BambooHRTimeOffPolicyCollectionV1 = Array<BambooHRTimeOffPolicyV1>;

/** A milestone within an accruing time off policy version, defining how much time is accrued and when, along with any carryover and balance rules that apply once the milestone is reached. */
export type BambooHRTimeOffPolicyMilestoneV1 = {
	/** The unique identifier for the milestone. */
	id?: number | null;
	/** How long after the accrual-begins reference point this milestone takes effect, measured in the unit given by accrualBeginsType. */
	accrualBeginsInterval?: number | null;
	/** The unit used with accrualBeginsInterval to determine when this milestone begins. */
	accrualBeginsType?: string | null;
	/** The amount of time accrued each interval, measured in the time off category unit. Null when the policy accrues per hour worked. */
	accrualHours?: number | null;
	/** How often time is accrued for this milestone. */
	accrualInterval?: string | null;
	/** The maximum balance an employee may hold under this milestone. Null when there is no cap. */
	maximumHours?: number | null;
	/** The maximum balance that may carry over at the carryover date. Null when there is no carryover cap. */
	maximumCarryOver?: number | null;
	/** The minimum balance retained at the carryover date. Null when no minimum is configured. */
	minimumCarryOver?: number | null;
	/** Whether time accrues per hour worked rather than on a fixed schedule. */
	accruesPerHourWorked?: boolean | null;
	/** Whether the accrual is granted at the start of the period (preaccruing) rather than at the end. */
	preaccruing?: boolean | null;
};

/** A time off policy that determines how employees accrue or are granted a category of time off. Accruing policies expose their currently effective version, including milestones; unlimited and manual policies have no version. */
export type BambooHRTimeOffPolicyV1 = {
	/** The unique identifier for the time off policy. */
	id?: number | null;
	/** The name of the time off policy. */
	name?: string | null;
	/** The id of the time off category this policy belongs to. */
	categoryId?: number | null;
	/** The type of the time off policy. */
	type?: string | null;
	/** The currently effective version of the policy, with its milestones inlined. Null for UNLIMITED and MANUAL policies, and for accruing policies that have no active version currently in effect. */
	currentVersion?: BambooHRTimeOffPolicyVersionV1 | null;
	/** The number of active employees currently assigned to this policy. */
	assignedEmployeeCount?: number | null;
	/** UTC timestamp when the policy was created. */
	createdAt?: string | null;
	/** UTC timestamp when the policy was last updated. Null when the policy has never been updated. */
	updatedAt?: string | null;
	/** UTC timestamp when the policy was deleted. Always null because deleted policies are excluded from the API. */
	deletedAt?: string | null;
};

/** Collection of time off policy versions */
export type BambooHRTimeOffPolicyVersionCollectionV1 =
	Array<BambooHRTimeOffPolicyVersionV1>;

/** A version of an accruing time off policy that is effective from a given date, including the milestones that define its accrual behavior. Only accruing policies have versions. */
export type BambooHRTimeOffPolicyVersionV1 = {
	/** The unique identifier for the policy version. */
	id?: number | null;
	/** The id of the time off policy this version belongs to. */
	policyId?: number | null;
	/** The date this version becomes effective, in ISO 8601 format (YYYY-MM-DD). Null when the version applies from the beginning of the policy. */
	effectiveDate?: string | null;
	/** The status of the policy version. */
	status?: string | null;
	/** When a rate change between milestones takes effect. */
	rateTransitions?: string | null;
	/** How the first accrual is handled when an employee starts partway through an accrual period. */
	firstAccrual?: string | null;
	/** The calendar date each year when unused time carries over, in MM-DD format. Null when the version has no annual carryover date, which also covers the anniversary-based carryover the settings UI can configure but this contract cannot express. */
	carryOverYmd?: string | null;
	/** Whether negative balances are reset to zero at the carryover date. Derived from the milestones: the setting is stored as a zero minimum carryover on every milestone rather than as its own field, so a version with no milestones reports false. */
	negativeBalanceResetOnCarryOver?: boolean | null;
	/** The milestones that make up this policy version, ordered chronologically. */
	milestones?: Array<BambooHRTimeOffPolicyMilestoneV1> | null;
	/** UTC timestamp when the policy version was created. Null for legacy versions migrated from the pre-versioning schema without a usable creation timestamp. */
	createdAt?: string | null;
	/** UTC timestamp when the policy version was last updated. Null when the version has never been updated. */
	updatedAt?: string | null;
};

/** Collection of time off requests */
export type BambooHRTimeOffRequestCollectionV1 =
	Array<BambooHRTimeOffRequestV1>;

/** A comment left on a time off request. */
export type BambooHRTimeOffRequestCommentV1 = {
	/** The unique identifier for the comment. */
	id?: number | null;
	/** The id of the employee who authored the comment. Null when the author cannot be resolved to an employee, for example a system account. */
	employeeId?: number | null;
	/** The comment text. */
	comment?: string | null;
	/** UTC timestamp when the comment was created. */
	createdAt?: string | null;
};

/** The amount of time off requested on a single day. */
export type BambooHRTimeOffRequestDailyAmountV1 = {
	/** The date, in ISO 8601 format (YYYY-MM-DD). */
	date?: string | null;
	/** The amount of time off requested on this day, measured in the request unit. */
	amount?: number | null;
};

/** A request of time off to be taken by an employee. */
export type BambooHRTimeOffRequestV1 = {
	/** The unique identifier for the time off request. */
	id?: number | null;
	/** The id of the employee requesting time off. */
	employeeId?: number | null;
	/** The id of the time off category for the request. */
	categoryId?: number | null;
	/** The date the time off starts, in ISO 8601 format (YYYY-MM-DD). */
	startDate?: string | null;
	/** The date the time off ends, in ISO 8601 format (YYYY-MM-DD). */
	endDate?: string | null;
	/** The amount of time off requested, measured in the unit defined by the time off category (e.g. 3.5 days if the unit is days, or 3.5 hours if the unit is hours). */
	amount?: number | null;
	/** The unit of measurement for the time off request. */
	unit?: string | null;
	/** The status of the time off request. */
	status?: string | null;
	/** UTC timestamp when the time off request was requested. */
	requestedAt?: string | null;
	/** The amount of time off requested per day. */
	dailyAmounts?: Array<BambooHRTimeOffRequestDailyAmountV1> | null;
	/** The free-form note left by the employee who requested the time off. Null when never set. */
	employeeNote?: string | null;
	/** The manager's note left when the request was approved or denied. Null when never set. */
	managerNote?: string | null;
	/** UTC timestamp when the status was last updated. Null when the status has never changed. */
	statusUpdatedAt?: string | null;
	/** The id of the user who last updated the status. Null when the status has never changed. */
	statusUpdatedBy?: number | null;
	/** The state transitions available to the caller for this request. Only present when the request was made with `returnActions=true`. `self` is always present when the block is returned, and the absence of a transition is authoritative: calling it anyway returns 403 or 409. */
	_links?: Record<string, BambooHRAvailableAction> | null;
};

/** Employee data relevant for break policies */
export type BambooHRTimeTrackingBreakPolicyEmployeeCollectionV1 = Array<{
	/** The internal employee ID. */
	id?: number | null;
	/** The employee name {Preferred Last} */
	name?: string | null;
	/** The employee profile photo */
	photoUrl?: string | null;
}>;

/** Acknowledgement that a bulk employee enrollment upsert has been accepted. */
export type BambooHRTimeTrackingBulkUpsertEmployeeTimeTrackingDataAcceptedV1 = {
	/** Correlation id for the accepted batch. Returned for log correlation only; there is no status polling endpoint. */
	requestId?: string | null;
	/** How to confirm the final enrollment state. */
	message?: string | null;
};

/** A clock in/out record with start/end timestamps, timezone, and optional geolocation. */
export type BambooHRTimeTrackingClockEntryV1 = {
	/** Identifier for the clock entry. */
	id?: number | null;
	/** The employee who owns the entry. */
	employeeId?: number | null;
	/** The timesheet (pay period) this entry rolls up to. */
	timesheetId?: number | null;
	/** Calendar date the entry is attributed to (in the entry's timezone). */
	date?: string | null;
	/** Clock-in timestamp, ISO 8601 with the offset of the entry's timezone. */
	start?: string | null;
	/** Clock-out timestamp. Null while the employee is actively clocked in. */
	end?: string | null;
	/** IANA timezone name under which start / end were recorded. */
	timezone?: string | null;
	/** Computed elapsed hours between start and end. Zero while the entry is open. */
	hours?: number | null;
	/** Free-text note attached to the entry. */
	note?: string | null;
	/** Project the time was logged against. */
	projectId?: number | null;
	/** Task within the project. */
	taskId?: number | null;
	/** Geolocation captured at clock-in. Null when geolocation is disabled or none was captured. */
	clockInLocation?: BambooHRTimeTrackingClockEntryLocationV1 | null;
	/** Geolocation captured at clock-out. Null while the entry is open or when geolocation is disabled. */
	clockOutLocation?: BambooHRTimeTrackingClockEntryLocationV1 | null;
	/** The scheduled shift this entry was worked against. */
	schedulingShiftId?: string | null;
	/** How start was set: USER or SYSTEM. Read-only; server-set. */
	startSource?: string | null;
	/** How end was set: USER or SYSTEM. Read-only; server-set. */
	endSource?: string | null;
	/** The employee id of the actor who recorded clock-in. Differs from employeeId on proxy clock-in. Null when the actor is not an employee. */
	clockedInBy?: number | null;
	/** The employee id of the actor who recorded clock-out. Null when the actor is not an employee. */
	clockedOutBy?: number | null;
	/** When the entry was created. */
	createdAt?: string | null;
	/** When the entry was last modified. */
	updatedAt?: string | null;
};

/** Collection of time tracking clock entries. */
export type BambooHRTimeTrackingClockEntryCollectionV1 =
	Array<BambooHRTimeTrackingClockEntryV1>;

/** Geolocation captured for a clock action. */
export type BambooHRTimeTrackingClockEntryLocationV1 = {
	/** Latitude in decimal degrees. */
	latitude?: number | null;
	/** Longitude in decimal degrees. */
	longitude?: number | null;
	/** GPS accuracy radius in meters. */
	accuracy?: number | null;
	/** Client-supplied human-readable address. Not server-canonical. */
	address?: string | null;
};

/** Pagination envelope shared by paginated clock entry endpoints. */
export type BambooHRTimeTrackingClockEntryPaginatedResponseDataV1 = {
	/** Pagination metadata. */
	meta?: {
		totalItems?: number | null;
		totalPages?: number | null;
		page?: number | null;
		pageSize?: number | null;
	} | null;
	/** Pagination links. Keys are omitted when there is no previous/next page. */
	_links?: {
		/** Link object for the previous page. Omitted on the first page. */
		prev?: {
			href?: string | null;
		} | null;
		/** Link object for the next page. Omitted on the last page. */
		next?: {
			href?: string | null;
		} | null;
	} | null;
};

/** Pagination envelope shared by paginated time tracking configuration endpoints. */
export type BambooHRTimeTrackingConfigurationPaginatedResponseDataV1 = {
	/** Pagination metadata. */
	meta?: {
		page?: number | null;
		pageSize?: number | null;
		totalPages?: number | null;
		totalItems?: number | null;
	} | null;
	/** Pagination links. Keys are omitted when there is no previous/next page. */
	_links?: {
		/** Link object for the previous page. Omitted on the first page. */
		prev?: {
			href?: string | null;
		} | null;
		/** Link object for the next page. Omitted on the last page. */
		next?: {
			href?: string | null;
		} | null;
	} | null;
};

/** Pagination envelope shared by paginated employee time tracking enrollment endpoints. */
export type BambooHRTimeTrackingEmployeeEnrollmentPaginatedResponseDataV1 = {
	/** Pagination metadata. */
	meta?: {
		page?: number | null;
		pageSize?: number | null;
		totalPages?: number | null;
		totalItems?: number | null;
	} | null;
	/** Pagination links. Keys are omitted when there is no previous/next page. */
	_links?: {
		/** Link object for the previous page. Omitted on the first page. */
		prev?: {
			href?: string | null;
		} | null;
		/** Link object for the next page. Omitted on the last page. */
		next?: {
			href?: string | null;
		} | null;
	} | null;
};

/** An employee's time tracking enrollment. */
export type BambooHRTimeTrackingEmployeeTimeTrackingDataV1 = {
	/** The ID of the enrollment record. */
	id?: number | null;
	/** The ID of the employee. */
	employeeId?: number | null;
	/** The ID of the time tracking configuration the employee is enrolled in. Null means the employee falls back to the company's GLOBAL configuration. */
	configurationId?: number | null;
	/** Whether the employee is enrolled in time tracking. */
	enabled?: boolean | null;
	/** The date time tracking was enabled for the employee, in YYYY-MM-DD format. Null if never enabled. */
	enabledOn?: string | null;
	/** The IANA timezone used for this employee's time tracking. Read-only on this API. Null when the employee has no enabled timezone. */
	timezone?: string | null;
	/** The kiosk / badge clock-in ID for this employee. Unique per company. Read-only on this API. */
	clockInId?: number | null;
	/** ISO 8601 timestamp when the enrollment record was created. */
	createdAt?: string | null;
	/** ISO 8601 timestamp when the enrollment record was last updated. */
	updatedAt?: string | null;
};

/** Collection of employee time tracking enrollments. */
export type BambooHRTimeTrackingEmployeeTimeTrackingDataCollectionV1 =
	Array<BambooHRTimeTrackingEmployeeTimeTrackingDataV1>;

/** A date and number of hours worked, rolled up to a timesheet. */
export type BambooHRTimeTrackingHourEntryV1 = {
	/** Identifier for the hour entry. */
	id?: number | null;
	/** The employee who owns the entry. */
	employeeId?: number | null;
	/** The timesheet (pay period) this entry rolls up to. */
	timesheetId?: number | null;
	/** Calendar date the hours are attributed to. */
	date?: string | null;
	/** Hours worked on this date for the given project/task. */
	hours?: number | null;
	/** Free-text note describing the work. */
	note?: string | null;
	/** Project the hours were logged against. */
	projectId?: number | null;
	/** Task within the project. */
	taskId?: number | null;
	/** When the entry was created. */
	createdAt?: string | null;
	/** When the entry was last modified. */
	updatedAt?: string | null;
};

/** Pagination envelope shared by paginated hour entry endpoints. */
export type BambooHRTimeTrackingHourEntryPaginatedResponseDataV1 = {
	/** Pagination metadata. */
	meta?: {
		totalItems?: number | null;
		totalPages?: number | null;
		page?: number | null;
		pageSize?: number | null;
	} | null;
	/** Pagination links. Keys are omitted when there is no previous/next page. */
	_links?: {
		/** Link object for the previous page. Omitted on the first page. */
		prev?: {
			href?: string | null;
		} | null;
		/** Link object for the next page. Omitted on the last page. */
		next?: {
			href?: string | null;
		} | null;
	} | null;
};

/** Additional data for paginated responses */
export type BambooHRTimeTrackingOffsetPaginatedResponseDataV1 = {
	/** Pagination metadata */
	meta?: {
		totalItems?: number | null;
		offset?: number | null;
		limit?: number | null;
	} | null;
	/** Pagination links */
	_links?: {
		/** Link object for the previous page, or null if on the first page */
		prev?: Record<string, BambooHRJsonValue> | null;
		/** Link object for the next page, or null if on the last page */
		next?: Record<string, BambooHRJsonValue> | null;
	} | null;
};

/** Pagination envelope shared by page-based paginated Time Tracking endpoints. */
export type BambooHRTimeTrackingPagePaginatedResponseDataV1 = {
	/** Pagination metadata. */
	meta?: {
		page?: number | null;
		pageSize?: number | null;
		totalPages?: number | null;
		totalItems?: number | null;
	} | null;
	/** Pagination links. Keys are omitted when there is no previous/next page. */
	_links?: {
		/** Link object for the previous page. Omitted on the first page. */
		prev?: {
			href?: string | null;
		} | null;
		/** Link object for the next page. Omitted on the last page. */
		next?: {
			href?: string | null;
		} | null;
	} | null;
};

/** A break for time tracking belonging to a break policy */
export type BambooHRTimeTrackingTimeTrackingBreakV1 = {
	/** The unique identifier for the time tracking break */
	id?: string | null;
	/** The name of the break */
	name?: string | null;
	/** The unique identifier of the break policy this break belongs to */
	policyId?: string | null;
	/** Whether the break is paid */
	paid?: boolean | null;
	/** Duration of the break in minutes */
	duration?: number | null;
	/** When the break is available to be taken */
	availabilityType?: string | null;
	/** Minimum hours that must be worked before the break can be taken */
	availabilityMinHoursWorked?: number | null;
	/** Maximum hours that can be worked before the break must be taken */
	availabilityMaxHoursWorked?: number | null;
	/** Earliest time the break can be taken (HH:MM format) */
	availabilityStartTime?: string | null;
	/** Latest time the break can be taken (HH:MM format) */
	availabilityEndTime?: string | null;
	/** ISO 8601 timestamp when the break was created */
	createdAt?: string | null;
	/** ISO 8601 timestamp when the break was last updated */
	updatedAt?: string | null;
	/** ISO 8601 timestamp when the break was deleted */
	deletedAt?: string | null;
};

/** A break assessment */
export type BambooHRTimeTrackingTimeTrackingBreakAssessmentV1 = {
	/** The unique identifier for the time tracking break assessment */
	id?: string | null;
	/** The unique identifier of the break */
	breakId?: string | null;
	/** The id of the employee */
	employeeId?: number | null;
	/** The id of the employee timesheet */
	employeeTimesheetId?: number | null;
	/** The date of the break assessment */
	date?: string | null;
	/** The timezone of the break assessment */
	timezone?: string | null;
	/** The result of the break assessment */
	result?: string | null;
	/** ISO 8601 timestamp when the break became available */
	availableYmdt?: string | null;
	/** ISO 8601 timestamp when the break became unavailable */
	unavailableYmdt?: string | null;
	/** ISO 8601 timestamp when the break was created */
	createdAt?: string | null;
	/** ISO 8601 timestamp when the break was last updated */
	updatedAt?: string | null;
	/** Violations associated with the assessment */
	violations?: Array<BambooHRTimeTrackingTimeTrackingBreakAssessmentViolationV1> | null;
	/** Clock entry ids associated with the time tracking break assessment */
	clockEntryIds?: Array<number> | null;
	/** The expected duration of the break in minutes */
	expectedDuration?: number | null;
	/** The recorded duration of the break in minutes */
	recordedDuration?: number | null;
	/** The difference between the expected and recorded duration in minutes */
	durationDifference?: number | null;
};

/** Collection of time tracking break assessments */
export type BambooHRTimeTrackingTimeTrackingBreakAssessmentCollectionV1 =
	Array<BambooHRTimeTrackingTimeTrackingBreakAssessmentV1>;

/** A break assessment violation */
export type BambooHRTimeTrackingTimeTrackingBreakAssessmentViolationV1 = {
	/** The unique identifier for the time tracking break assessment. */
	assessmentId?: string | null;
	/** The type of the violation */
	type?: string | null;
	/** The id of the employee timesheet clock entry */
	employeeTimesheetClockEntryId?: number | null;
	/** The amount of the violation */
	amount?: number | null;
};

/** Break availability information for time tracking */
export type BambooHRTimeTrackingTimeTrackingBreakAvailabilityV1 = {
	/** The unique identifier for the time tracking break */
	id?: string | null;
	/** The name of the break */
	name?: string | null;
	/** The unique identifier of the break policy this break belongs to */
	policyId?: string | null;
	/** Whether the break is paid */
	paid?: boolean | null;
	/** Duration of the break in minutes */
	duration?: number | null;
	/** When the break is available to be taken */
	availabilityType?: string | null;
	/** When the break availability was calculated */
	calculatedAt?: string | null;
	/** Timestamp that all time-based calculations are evaluated relative to. */
	effectiveAt?: string | null;
	/** The timezone the break availability is calculated in */
	timezone?: string | null;
	/** The duration of the break that has been recorded so far */
	recordedDuration?: number | null;
	/** Whether the break is currently available to be taken */
	available?: boolean | null;
	/** Minutes of work after which the break becomes available */
	availableAfterMinutesWorked?: number | null;
	/** Minutes until the break becomes available */
	availableIn?: number | null;
	/** Minutes until the break becomes unavailable */
	unavailableIn?: number | null;
	/** When the break is or becomes available */
	availableAt?: string | null;
	/** When the break is or becomes unavailable */
	unavailableAt?: string | null;
};

/** Collection of time tracking break availabilities */
export type BambooHRTimeTrackingTimeTrackingBreakAvailabilityCollectionV1 =
	Array<BambooHRTimeTrackingTimeTrackingBreakAvailabilityV1>;

/** Collection of time tracking breaks */
export type BambooHRTimeTrackingTimeTrackingBreakCollectionV1 =
	Array<BambooHRTimeTrackingTimeTrackingBreakV1>;

/** A policy governing breaks for time tracking */
export type BambooHRTimeTrackingTimeTrackingBreakPolicyV1 = {
	/** Unique identifier for the break policy */
	id?: string | null;
	/** Name of the break policy */
	name?: string | null;
	/** Optional description of the break policy */
	description?: string | null;
	/** Whether all employees are assigned to this break policy */
	allEmployeesAssigned?: boolean | null;
	/** ISO 8601 timestamp when the break policy was created */
	createdAt?: string | null;
	/** ISO 8601 timestamp when the break policy was last updated */
	updatedAt?: string | null;
	/** ISO 8601 timestamp when the break policy was deleted */
	deletedAt?: string | null;
};

/** Collection of time tracking break policies */
export type BambooHRTimeTrackingTimeTrackingBreakPolicyCollectionV1 =
	Array<BambooHRTimeTrackingTimeTrackingBreakPolicyV1>;

/** A break policy for time tracking */
export type BambooHRTimeTrackingTimeTrackingBreakPolicyWithRelationsV1 = {
	/** Unique identifier for the break policy */
	id?: string | null;
	/** Name of the break policy */
	name?: string | null;
	/** Optional description of the break policy */
	description?: string | null;
	/** Whether all employees are assigned to this break policy */
	allEmployeesAssigned?: boolean | null;
	/** ISO 8601 timestamp when the break policy was created */
	createdAt?: string | null;
	/** ISO 8601 timestamp when the break policy was last updated */
	updatedAt?: string | null;
	/** ISO 8601 timestamp when the break policy was deleted */
	deletedAt?: string | null;
	/** The breaks that are assigned to this policy */
	breaks?: Array<BambooHRTimeTrackingTimeTrackingBreakV1> | null;
	/** The employees that are assigned to this policy */
	employeeIds?: Array<number> | null;
};

/** A time tracking configuration. Groups of employees with shared time tracking settings are configurations with type GROUP; each company has a single GLOBAL configuration that acts as the default. */
export type BambooHRTimeTrackingTimeTrackingConfigurationV1 = {
	/** The ID of the configuration. */
	id?: number | null;
	/** The configuration name. Unique per company. */
	name?: string | null;
	/** The configuration type. Read-only. Exactly one GLOBAL configuration exists per company; all customer-created configurations are GROUP. */
	type?: string | null;
	/** How time is logged. */
	timesheetType?: string | null;
	/** Day of week the work week starts. */
	workWeekStartsOn?: string | null;
	/** Who approves timesheets. REPORTS_TO is the employee's manager; SPECIFIC_PERSON is a designated user. Null when no valid approver is configured and the settings need to be re-saved. */
	approverType?: string | null;
	/** The user ID of the approver. Populated when approverType is SPECIFIC_PERSON; null otherwise. */
	approverUserId?: number | null;
	/** Time of day by which timesheets must be approved, in 24-hour HH:MM format. */
	approvalCutoff?: string | null;
	/** Number of days before the pay date the cutoff applies. */
	approvalCutoffDays?: number | null;
	/** When scheduled employees can clock in. */
	clockInSchedulePolicy?: string | null;
	/** When true, removes the time clock from bamboohr.com for employees in this configuration. */
	restrictWebClockActions?: boolean | null;
	/** When true, employees can log time using the BambooHR mobile app. */
	mobileEnabled?: boolean | null;
	/** When true, employee location is required when clocking in/out via mobile. Only meaningful when mobileEnabled is true. */
	geolocationEnabled?: boolean | null;
	/** When false, standard U.S. and Canada overtime rules apply. When true, the daily/weekly overtime fields are honored. */
	customOvertimeEnabled?: boolean | null;
	/** Daily overtime threshold in hours as a decimal string. Honored only when customOvertimeEnabled is true; null otherwise. */
	overtimeDailyHours?: string | null;
	/** Daily double-overtime threshold in hours as a decimal string. Honored only when customOvertimeEnabled is true; null otherwise. */
	overtimeDailyDoubleHours?: string | null;
	/** Weekly overtime threshold in hours as a decimal string. Honored only when customOvertimeEnabled is true; null otherwise. */
	overtimeWeeklyHours?: string | null;
	/** Read-only array of employee IDs currently enrolled in this configuration. */
	employeeIds?: Array<number> | null;
	/** ISO 8601 timestamp when the configuration was created. */
	createdAt?: string | null;
	/** ISO 8601 timestamp when the configuration was last updated. */
	updatedAt?: string | null;
	/** ISO 8601 timestamp when the configuration was soft-deleted. Null for active configurations. */
	deletedAt?: string | null;
};

/** Collection of time tracking configurations. */
export type BambooHRTimeTrackingTimeTrackingConfigurationCollectionV1 =
	Array<BambooHRTimeTrackingTimeTrackingConfigurationV1>;

/** A time tracking hour entry. */
export type BambooHRTimeTrackingTimeTrackingHourEntryV1 = {
	/** The hour entry ID. */
	id?: number | null;
	/** The employee ID. */
	employeeId?: number | null;
	/** The parent timesheet ID. */
	timesheetId?: number | null;
	/** The date of the hour entry. */
	date?: string | null;
	/** Hours worked. */
	hours?: number | null;
	/** Optional note. */
	note?: string | null;
	/** Associated project ID. */
	projectId?: number | null;
	/** Associated task ID. */
	taskId?: number | null;
	/** When the hour entry was created. */
	createdAt?: string | null;
	/** When the hour entry was last updated. */
	updatedAt?: string | null;
};

/** Collection of time tracking hour entries. */
export type BambooHRTimeTrackingTimeTrackingHourEntryCollectionV1 =
	Array<BambooHRTimeTrackingTimeTrackingHourEntryV1>;

/** A time tracking import: an uploaded CSV of hours, its column mapping, and its row counts. */
export type BambooHRTimeTrackingTimeTrackingImportV1 = {
	/** Identifier for the import. */
	id?: number | null;
	/** Where the import is in its lifecycle. `DRAFT` imports have not been executed yet. */
	status?: string | null;
	/** Size of the stored file in bytes. */
	fileSize?: number | null;
	/** Total number of data rows parsed out of the file. */
	rowCount?: number | null;
	/** Number of rows currently failing validation. */
	errorRowCount?: number | null;
	/** BambooHR field name to zero-indexed CSV column position. Unmapped optional fields are omitted. */
	columnMapping?: Record<string, number> | null;
	/** When the import was created. */
	createdAt?: string | null;
	/** When the import was last modified. Null if it has not been modified since creation. */
	updatedAt?: string | null;
	/** When the import was executed. Null while `DRAFT`, and for imports completed before completion times were recorded. */
	completedAt?: string | null;
	/** When the import was soft-deleted. Null for active imports. */
	deletedAt?: string | null;
};

/** Collection of time tracking imports. */
export type BambooHRTimeTrackingTimeTrackingImportCollectionV1 =
	Array<BambooHRTimeTrackingTimeTrackingImportV1>;

/** One row of a time tracking import: the values parsed out of the file, plus what failed validation and what was auto-corrected. */
export type BambooHRTimeTrackingTimeTrackingImportRowV1 = {
	/** Identifier for the row. */
	id?: number | null;
	/** Identifier of the import the row belongs to. */
	importId?: number | null;
	/** Position of the row in the uploaded file, counting the data rows from 1. */
	rowNumber?: number | null;
	/** Employee number the hours belong to. */
	employeeNumber?: string | null;
	/** Date the hours were worked, as `YYYY-MM-DD`. A row failing date validation keeps the value the file supplied. */
	dateWorked?: string | null;
	/** Hours worked, to at most four decimal places. */
	hoursWorked?: string | null;
	/** How the hours are paid. Null when the file supplied a value that is not a recognized rate type. */
	rateType?: string | null;
	/** Hourly rate the hours are paid at. */
	payRate?: string | null;
	/** Pay code applied to the hours. */
	payCode?: string | null;
	/** Project the hours are tracked against. */
	projectName?: string | null;
	/** Task the hours are tracked against. */
	taskName?: string | null;
	/** Shift differential applied to the hours. */
	shiftDifferentialName?: string | null;
	/** Company holiday the hours are attributed to. */
	holidayName?: string | null;
	/** Hours that qualify for overtime, to at most four decimal places. */
	qualifiedOvertimeHours?: string | null;
	/** Validation failures keyed by the field that failed, or null when the row is valid. */
	errors?: Record<string, string> | null;
	/** Values the import corrected on the caller's behalf, keyed by field, or null when nothing was corrected. Each entry carries the value the file supplied and the corrections applied to it. */
	corrections?: Record<
		string,
		{
			/** The value the file supplied. */
			original?: string | null;
			/** The corrections applied to the value. */
			corrections?: Array<string> | null;
		}
	> | null;
	/** Identifier of the time tracking record the row created. Null until the import is executed. */
	timeTrackingId?: string | null;
};

/** Collection of time tracking import rows. */
export type BambooHRTimeTrackingTimeTrackingImportRowCollectionV1 =
	Array<BambooHRTimeTrackingTimeTrackingImportRowV1>;

/** A time tracking kiosk. A kiosk is a shared device employees use to clock in and out. */
export type BambooHRTimeTrackingTimeTrackingKioskV1 = {
	/** The unique identifier for the time tracking kiosk. */
	id?: string | null;
	/** The name of the kiosk. */
	name?: string | null;
	/** ISO 8601 timestamp when the kiosk last recorded a clock entry. Null when the kiosk has never been used. */
	lastUsed?: string | null;
	/** ISO 8601 timestamp when the kiosk was created. */
	createdAt?: string | null;
	/** ISO 8601 timestamp when the kiosk was last updated. Null when the kiosk has never been updated. */
	updatedAt?: string | null;
	/** ISO 8601 timestamp when the kiosk was deleted. Null for active kiosks. */
	deletedAt?: string | null;
};

/** Collection of time tracking kiosks. */
export type BambooHRTimeTrackingTimeTrackingKioskCollectionV1 =
	Array<BambooHRTimeTrackingTimeTrackingKioskV1>;

/** A time tracking time clock. A time clock is a physical device employees use to clock in and out. */
export type BambooHRTimeTrackingTimeTrackingTimeClockV1 = {
	/** The unique identifier for the time clock. */
	id?: string | null;
	/** The name of the time clock. */
	name?: string | null;
	/** The manufacturer serial number of the device. */
	serialNumber?: string | null;
	/** The hardware model of the time clock. */
	type?: string | null;
	/** Whether the device is reachable. Null when device status is temporarily unavailable. */
	online?: boolean | null;
	/** Whether the device is receiving configuration updates. Null when device status is temporarily unavailable. */
	configOnline?: boolean | null;
	/** Whether the device is sending clock data. Null when device status is temporarily unavailable. */
	dataOnline?: boolean | null;
	/** Whether the device is receiving firmware updates. Null when device status is temporarily unavailable. */
	firmwareOnline?: boolean | null;
	/** IANA timezone name the device records clock entries in. */
	timezone?: string | null;
};

/** Collection of time tracking time clocks. */
export type BambooHRTimeTrackingTimeTrackingTimeClockCollectionV1 =
	Array<BambooHRTimeTrackingTimeTrackingTimeClockV1>;

/** A pay period's time data for an employee. */
export type BambooHRTimeTrackingTimesheetV1 = {
	/** Identifier for the timesheet. */
	id?: number | null;
	/** The employee this timesheet belongs to. */
	employeeId?: number | null;
	/** Tracking method snapshotted from the configuration at period start. */
	type?: string | null;
	/** First date of the pay period (inclusive). */
	startDate?: string | null;
	/** Last date of the pay period (inclusive). */
	endDate?: string | null;
	/** Derived approval state. */
	status?: string | null;
	/** Sum of all hours across regular, overtime, holiday, and approved PTO. */
	totalHours?: number | null;
	/** Subset of totalHours that falls into the overtime rate bucket. */
	overtimeHours?: number | null;
	/** The user who approved the timesheet. Null until approved. */
	approvedBy?: number | null;
	/** When the timesheet was approved. Null until approved. */
	approvedAt?: string | null;
	/** When the timesheet record was created. */
	createdAt?: string | null;
	/** When the timesheet was last modified. */
	updatedAt?: string | null;
	/** When the timesheet's hours were last changed. Send this value back as the approval request's `lastChangedAt`. Distinct from `updatedAt` because hours are stored separately from the timesheet row. */
	hoursLastChangedAt?: string | null;
};

/** Collection of timesheets. */
export type BambooHRTimeTrackingTimesheetCollectionV1 =
	Array<BambooHRTimeTrackingTimesheetV1>;

/** Schema for time tracking bulk operation response */
export type BambooHRTimeTrackingBulkResponseSchema = {
	/** Indicates whether the operation was successful */
	success?: boolean | null;
	/** Response data containing ID and message */
	response?: {
		/** Unique identifier for the time tracking record */
		id?: string | null;
		/** Response message, typically used for error details */
		message?: string | null;
	} | null;
};

/** Schema for time tracking delete operation response */
export type BambooHRTimeTrackingDeleteResponseSchema = {
	/** Status of the delete operation */
	status?: string | null;
	/** Response message indicating the result of the operation */
	message?: string | null;
};

/** Schema for time tracking ID response */
export type BambooHRTimeTrackingIdResponseSchema = {
	/** Unique identifier for the time tracking record */
	id?: string | null;
};

/** Schema for time tracking record response */
export type BambooHRTimeTrackingRecordSchema = {
	/** Unique identifier for the time tracking record */
	timeTrackingId?: string | null;
	/** ID of the employee associated with this time tracking record */
	employeeId?: string | null;
	/** ID of the division associated with this time tracking record */
	divisionId?: string | null;
	/** ID of the department associated with this time tracking record */
	departmentId?: string | null;
	/** ID of the job title associated with this time tracking record */
	jobTitleId?: string | null;
	/** Pay code for this time tracking record */
	payCode?: string | null;
	/** Date the hours were worked */
	dateHoursWorked?: string | null;
	/** Type of time tracking record */
	type?: string | null;
	/** Pay rate for this time tracking record */
	payRate?: string | null;
	/** Rate type for this time tracking record */
	rateType?: string | null;
	/** Number of hours worked */
	hoursWorked?: string | null;
	/** Number of adjusted hours */
	adjustedHours?: string | null;
	/** Date and time when the hours were adjusted */
	dateAdjusted?: string | null;
	/** Job code associated with this time tracking record */
	jobCode?: string | null;
	/** Additional job data for this time tracking record */
	jobData?: string | null;
	/** ID of the project associated with this time tracking record */
	projectId?: string | null;
	/** ID of the task associated with this time tracking record */
	taskId?: string | null;
	/** ID of the shift differential associated with this time tracking record */
	shiftDifferentialId?: string | null;
	/** ID of the holiday associated with this time tracking record */
	holidayId?: string | null;
	/** Project information associated with this time tracking record */
	project?: Record<string, BambooHRJsonValue> | null;
	/** Shift differential information associated with this time tracking record */
	shiftDifferential?: Record<string, BambooHRJsonValue> | null;
};

/** An aggregated daily time summary for a single calendar date within a timesheet. */
export type BambooHRTimesheetTimesheetDailyEntryV1 = {
	/** The calendar date being rolled up. */
	date?: string | null;
	/** Sum of all hours on this day across rate buckets. */
	totalHours?: number | null;
	/** Hours in the regular (REG) rate bucket. */
	regularHours?: number | null;
	/** Hours in the overtime (OT) rate bucket. */
	overtimeHours?: number | null;
	/** Hours in the double-time rate bucket. Always 0.0 when the configuration defines no double-time. */
	doubleTimeHours?: number | null;
};

/** Daily breakdown of a timesheet, partitioned by rate bucket, covering every date in the pay period. */
export type BambooHRTimesheetTimesheetDailySummaryV1 = {
	/** Identifier for the timesheet. */
	timesheetId?: number | null;
	/** Daily entries covering every date in the pay period (inclusive), ordered ascending. */
	dailyEntries?: Array<BambooHRTimesheetTimesheetDailyEntryV1> | null;
};

export type BambooHRTimesheetEntryInfoApiTransformer = {
	/** Timesheet entry ID */
	id?: number | null;
	/** Employee ID */
	employeeId?: number | null;
	/** Entry type */
	type?: string | null;
	/** Date of the timesheet */
	date?: string | null;
	/** Start time */
	start?: string | null;
	/** End time */
	end?: string | null;
	/** Timezone */
	timezone?: string | null;
	/** Hours worked */
	hours?: number | null;
	/** Note */
	note?: string | null;
	projectInfo?: BambooHRProjectInfoApiTransformer | null;
	/** Break information */
	breakInfo?: Record<string, BambooHRJsonValue> | null;
};

/** Class TimesheetEntryInfoApiTransformer */
export type BambooHRTimesheetEntryInfoCollectionApiTransformer =
	Array<BambooHRTimesheetEntryInfoApiTransformer>;

/** A timezone resource. */
export type BambooHRTimezoneResource = {
	/** The timezone ID. */
	id?: string | null;
	/** The GMT offset label (e.g. "(GMT-07:00)"). */
	gmtOffset?: string | null;
	/** The display name of the timezone. */
	name?: string | null;
	/** The IANA/UTC timezone identifier. */
	utcName?: string | null;
};

/** The category ID and name */
export type BambooHRTrainingCategory = {
	/** The ID of the training category. */
	id?: number | null;
	/** The name of the training category. */
	name?: string | null;
};

export type BambooHRTrainingRecord = {
	/** The ID of the training record. */
	id?: number | null;
	/** The internal employee ID of the employee associated with the training, returned as a string. */
	employeeId?: string | null;
	/** Completed is a date in the format yyyy-mm-dd. */
	completed?: string | null;
	/** Notes left on the training record. Null when not set. */
	notes?: string | null;
	/** Name of the instructor. Null when not set or when disabled by company training settings. */
	instructor?: string | null;
	/** Credits earned for the training record, returned as a string. Null when not set or when disabled by company training settings. */
	credits?: string | null;
	/** Hours associated with the training record, returned as a string. Null when not set or when disabled by company training settings. */
	hours?: string | null;
	/** The cost in the format '{amount} {currency}', e.g. '50.00 USD'. May be null or empty string when not set. */
	cost?: string | null;
	/** The training type ID. Returned as a string on update/list responses, and as an integer on create responses. */
	type?: (string | number) | null;
};

export type BambooHRTrainingType = {
	/** The ID of the training */
	id?: number | null;
	/** Name of the training type. */
	name?: string | null;
	/** If true, training will be renewed based off of frequency. */
	renewable?: boolean | null;
	/** The frequency is the (optional) amount of months between renewing trainings. Not valid if training are not renewable. */
	frequency?: number | null;
	/** Number of days before the training is due for new hires. Not valid if training is not required. */
	dueFromHireDate?: number | null;
	/** Whether this is a required training. Null when not set. */
	required?: boolean | null;
	/** The training category when set, or an empty array when no category is assigned. */
	category?: (BambooHRTrainingCategory | Array<BambooHRJsonValue>) | null;
	/** Optional URL that can be included with a training. Null when not set. */
	linkUrl?: string | null;
	/** Description for the training. Null when not set. */
	description?: string | null;
	/** Allows all employees who can view the training to be able to mark it complete. */
	allowEmployeesToMarkComplete?: boolean | null;
};

export type BambooHRTransformedApiEmployeeGoalDetails = {
	/** An individual goal */
	goal?: {
		/** The id of the goal. */
		id?: string | null;
		/** Title of the goal. */
		title?: string | null;
		/** A description of the goal. */
		description?: string | null;
		/** A percentage (0-100) that denotes how complete the goal is. */
		percentComplete?: number | null;
		alignsWithOptionId?: string | null;
		/** Ids of the employees that have access to this goal. */
		sharedWithEmployeeIds?: Array<number> | null;
		/** The due date of the goal. */
		dueDate?: string | null;
		/** ISO 8601 UTC timestamp of when the goal was completed. */
		completionDate?: string | null;
		/** ISO 8601 UTC timestamp of when the goal was last modified. */
		lastChangedDateTime?: string | null;
		/** The status of the goal. */
		status?: string | null;
		/** All milestones for the individual goal. This array will not exist if milestones are not selected for this goal. */
		milestones?: Array<{
			/** The id of the milestone. */
			id?: number | null;
			/** The id of the goal which encompasses this milestone. */
			employeeGoalId?: number | null;
			/** The title of the milestone. */
			title?: string | null;
			/** The current value for a numeric milestone. This number will be rounded to the nearest hundredth. On the creation of a numeric milestone this value will automatically be set to the start value of the milestone. If the milestone is a simple checkbox milestone, this value will always be null. */
			currentValue?: number | null;
			/** The starting value for a numeric milestone. This number will be rounded to the nearest hundredth. If the milestone is a simple checkbox milestone, this value will always be null. */
			startValue?: number | null;
			/** The end goal for a numeric milestone. This number will be rounded to the nearest hundredth. If the milestone is a simple checkbox milestone, this value will always be null. */
			endValue?: number | null;
			/** The date and time in which the goal has been completed. If the goal is not completed the value will be null. */
			completedDateTime?: string | null;
			/** The date and time in which the goal was last updated. */
			lastUpdateDateTime?: string | null;
			/** The ID of the user who last updated this milestone. */
			lastUpdateUserId?: number | null;
		}> | null;
		/** Actions that are available to a goal with milestones enabled. This object will not appear on a goal without milestones. */
		actions?: Record<string, BambooHRJsonValue> | null;
	} | null;
};

export type BambooHRTransformedApiGoal = {
	/** The id of the goal. */
	id?: string | null;
	/** Title of the goal. */
	title?: string | null;
	/** A description of the goal. */
	description?: string | null;
	/** A percentage (0-100) that denotes how complete the goal is. */
	percentComplete?: number | null;
	/** The ID of the goal this goal is aligned with. Returns null when not aligned, or an empty string when the goal has no parent set. */
	alignsWithOptionId?: string | null;
	/** Ids of the employees that have access to this goal. */
	sharedWithEmployeeIds?: Array<number> | null;
	/** The due date of the goal. */
	dueDate?: string | null;
	/** ISO 8601 UTC timestamp of when the goal was completed. */
	completionDate?: string | null;
	/** ISO 8601 UTC timestamp of when the goal was last modified. */
	lastChangedDateTime?: string | null;
	/** The status of the goal. */
	status?: string | null;
	/** All milestones for the individual goal. This array will not exist if milestones are not selected for this goal. */
	milestones?: Array<{
		/** The id of the milestone. */
		id?: number | null;
		/** The id of the goal which encompasses this milestone. */
		employeeGoalId?: number | null;
		/** The title of the milestone. */
		title?: string | null;
		/** The current value for a numeric milestone. This number will be rounded to the nearest hundredth. On the creation of a numeric milestone this value will automatically be set to the start value of the milestone. If the milestone is a simple checkbox milestone, this value will always be null. */
		currentValue?: number | null;
		/** The starting value for a numeric milestone. This number will be rounded to the nearest hundredth. If the milestone is a simple checkbox milestone, this value will always be null. */
		startValue?: number | null;
		/** The end goal for a numeric milestone. This number will be rounded to the nearest hundredth. If the milestone is a simple checkbox milestone, this value will always be null. */
		endValue?: number | null;
		/** The date and time in which the goal has been completed. If the goal is not completed the value will be null. */
		completedDateTime?: string | null;
		/** The date and time in which the goal was last updated. */
		lastUpdateDateTime?: string | null;
		/** The ID of the user who last updated this milestone. */
		lastUpdateUserId?: number | null;
	}> | null;
	/** Actions that are available to a goal with milestones enabled. This object will not appear on a goal without milestones. */
	actions?: Record<string, BambooHRJsonValue> | null;
};

export type BambooHRWebHookPostFieldDataObject = {
	/** Field identifier used in the API */
	alias?: string | null;
	/** Field name */
	name?: string | null;
	/** Field type */
	type?: string | null;
	/** Field ID. This may be a standard/custom field ID or a synthetic negative ID for calculated fields. */
	id?: number | null;
	/** ID of the page the field belongs to. Calculated fields may use `-1`. Fields without a usable page ID are not available in webhooks. */
	pageId?: number | null;
	/** ID of the table the field belongs to */
	tableId?: number | null;
};

export type BambooHRWebHookPostFieldDataObjectCollection =
	Array<BambooHRWebHookPostFieldDataObject>;

export type BambooHRWebHookPostFieldPageDataObject = {
	/** Page ID */
	id?: number | null;
	/** Page Name */
	name?: string | null;
};

export type BambooHRWebHookPostFieldPageDataObjectCollection =
	Array<BambooHRWebHookPostFieldPageDataObject>;

export type BambooHRWebHookPostFieldResponseObject = {
	/** List of fields that can be included in the webhook payload. Includes standard, custom, table, and calculated fields; some calculated fields use synthetic negative IDs. */
	fields?: BambooHRWebHookPostFieldDataObjectCollection | null;
	/** Pages referenced by the postable fields in the webhook payload. */
	pages?: BambooHRWebHookPostFieldPageDataObjectCollection | null;
	/** Tables referenced by the postable fields in the webhook payload. */
	tables?: BambooHRWebHookPostFieldTableDataObjectCollection | null;
};

export type BambooHRWebHookPostFieldTableDataObject = {
	/** Table ID */
	id?: number | null;
	/** Table Name */
	name?: string | null;
};

export type BambooHRWebHookPostFieldTableDataObjectCollection =
	Array<BambooHRWebHookPostFieldTableDataObject>;

export type BambooHRWebHookResponse = {
	/** The ID of the webhook. */
	id?: string | null;
	/** The name of the webhook. */
	name?: string | null;
	/** Datetime when the webhook was created (UTC, format: YYYY-MM-DD HH:MM:SS). */
	created?: string | null;
	/** Datetime when the webhook was last fired (UTC, format: YYYY-MM-DD HH:MM:SS). Null if the webhook has never fired. */
	lastSent?: string | null;
	/** A list of fields being monitored. Null when the webhook is not configured to monitor fields (e.g. event-only webhooks). */
	monitorFields?: Array<string> | null;
	/** A map of field ID or alias to the external name used in the webhook payload. */
	postFields?: Record<string, BambooHRJsonValue> | null;
	/** The URL the webhook sends data to. */
	url?: string | null;
	/** The payload format used by the webhook. */
	format?: string | null;
	/** Whether the company domain is added to the webhook request header. */
	includeCompanyDomain?: boolean | null;
	/** Events that trigger this webhook. */
	events?: Array<BambooHRWebhookEventType> | null;
	/** Field-level permission errors associated with the webhook configuration, when present. */
	errors?: Array<BambooHRWebhookSubErrorProperty> | null;
};

/** The type of event that triggers a webhook. Cannot mix employee_with_fields events with employee events. This list will be expanded in the future. */
export type BambooHRWebhookEventType = string;

export type BambooHRWebhookSubErrorProperty = {
	error?: string | null;
	unknownFields?: Array<{
		id?: (number | string) | null;
		name?: string | null;
	}> | null;
	monitorFields?: Array<{
		id?: (number | string) | null;
		name?: string | null;
	}> | null;
	duplicatePostString?: Array<string> | null;
	postFields?: Array<{
		id?: (number | string) | null;
		name?: string | null;
	}> | null;
};

/** Collection of approved time off occurrences */
export type BambooHRWhosOutCollectionV1 = Array<BambooHRWhosOutV1>;

/** Display-relevant subset of an employee, embedded under the persons map when includePersons=true. Richer fields are available from the public Employee resource. */
export type BambooHRWhosOutPersonV1 = {
	/** Employee ID. */
	id?: number | null;
	/** Employee's first name. */
	firstName?: string | null;
	/** Employee's last name. */
	lastName?: string | null;
	/** Preferred display name (preferred name if set, else first name), followed by the last name. */
	displayName?: string | null;
	/** Current job title. Null if not set. */
	jobTitle?: string | null;
	/** Absolute URL to the employee photo. Null if no photo. */
	photoUrl?: string | null;
};

/** An approved time off occurrence returned by the Who's Out endpoint. The field set matches the TIME_OFF calendar event variant so a client can swap endpoints without re-mapping. */
export type BambooHRWhosOutV1 = {
	/** The time off request ID. Stable across calls. */
	id?: string | null;
	/** The id of the employee taking time off. */
	employeeId?: number | null;
	/** The id of the time off type. */
	timeOffTypeId?: number | null;
	/** The first day of the time off, in ISO 8601 format (YYYY-MM-DD). All-day inclusive. Interpreted in the company timezone. */
	start?: string | null;
	/** The last day of the time off, in ISO 8601 format (YYYY-MM-DD). All-day inclusive. Same as start for single-day requests. */
	end?: string | null;
};

export type BambooHROperationInputs = {
	'accountInformation.getAllCurrencyTypes': Record<string, never>;
	'accountInformation.getCountriesOptions': {
		/** ISO 3166-1 alpha-2 country code (exactly two letters). When present, returns the matching country as a single object instead of the full array. */
		isoCode?: string;
	};
	'accountInformation.getStatesByCountryId': {
		/** Numeric id of the country, taken from the countries options list. Use the `id` of the target country from `GET /api/v1/meta/countries/options`. */
		countryId: number;
	};
	'accountInformation.listTimezones': {
		/** The number of items to return per page. */
		pageSize?: number;
		/** The page number to retrieve. */
		page?: number;
		/** Ordering by OData (Open Data Protocol) v4 specification */
		sort?: string;
		/** Projection (field selection) by OData specification */
		select?: string;
		/** Filter by an OData (Open Data Protocol) v4 specification */
		filter?: string;
	};
	'accountInformation.listUsers': {
		/** This endpoint can produce either JSON or XML. */
		acceptHeaderParameter?: 'application/xml' | 'application/json';
		/** Comma-separated list of statuses to filter by. Valid values: `enabled`, `disabled`. Defaults to returning users of all statuses when omitted or when no recognized value is provided. */
		status?: string;
	};
	'applicantTracking.createApplicationComment': {
		/** The ID of the job application to add a comment to. */
		applicationId: string;
		/** The comment type. Defaults to `comment` if omitted. */
		type?: string;
		/** The comment being posted. */
		comment: string;
	};
	'applicantTracking.createCandidate': {
		/** The first name of the candidate. */
		firstName: string;
		/** The last name of the candidate. */
		lastName: string;
		/** The email address of the candidate. Must be a valid email address. */
		email?: string;
		/** The phone number of the candidate. */
		phoneNumber?: string;
		/** The source of the candidate application, e.g. LinkedIn, Indeed, etc. */
		source?: string;
		/** The id of the job opening for the candidate application. */
		jobId: number;
		/** The street address of the candidate. */
		address?: string;
		/** The city of the candidate. */
		city?: string;
		/** The state or province of the candidate. Accepts state name, abbreviation, or ISO code. */
		state?: string;
		/** The zip code or postal code of the candidate. */
		zip?: string;
		/** The country of the candidate. Accepts country name or ISO code. */
		country?: string;
		/** The LinkedIn profile URL of the candidate. Must match `https?://(.*\.)?linkedin.com/...`. */
		linkedinUrl?: string;
		/** The available start date of the candidate. Format: `Y-m-d` (e.g. `2024-06-01`). */
		dateAvailable?: string;
		/** The desired salary of the candidate. */
		desiredSalary?: string;
		/** The person or entity that referred the candidate. */
		referredBy?: string;
		/** The personal website, blog, or online portfolio of the candidate. Must be a valid URL. */
		websiteUrl?: string;
		/** The highest completed education level of the candidate. */
		highestEducation?:
			| 'GED or Equivalent'
			| 'High School'
			| 'Some College'
			| 'College - Associates'
			| 'College - Bachelor of Arts'
			| 'College - Bachelor of Fine Arts'
			| 'College - Bachelor of Science'
			| 'College - Master of Arts'
			| 'College - Master of Fine Arts'
			| 'College - Master of Science'
			| 'College - Master of Business Administration'
			| 'College - Doctorate'
			| 'Medical Doctor'
			| 'Other';
		/** The college or university of the candidate. */
		collegeName?: string;
		/** A list of references supplied by the candidate. */
		references?: string;
		/** Resume file for the candidate. Accepted MIME types: `application/pdf`, `application/msword`, `application/vnd.openxmlformats-officedocument.wordprocessingml.document`, `text/plain`, `application/rtf`, `image/jpeg`, `image/gif`, `image/png`, `image/tiff`, `image/bmp`. */
		resume?: FileInput;
		/** Cover letter file for the candidate. Accepted MIME types: `application/pdf`, `application/msword`, `application/vnd.openxmlformats-officedocument.wordprocessingml.document`, `text/plain`, `application/rtf`, `image/jpeg`, `image/gif`, `image/png`, `image/tiff`, `image/bmp`. */
		coverLetter?: FileInput;
	};
	'applicantTracking.createJobOpening': {
		/** The posting title of the job opening. */
		postingTitle: string;
		/** The status of the job opening. */
		jobStatus: 'Draft' | 'Open' | 'On Hold' | 'Filled' | 'Canceled';
		/** The internal employee ID of the hiring lead for the job opening. Use `employeeId` from Get Hiring Leads (`get-hiring-leads`). */
		hiringLead: number;
		/** The department of the job opening. */
		department?: string;
		/** The type of employment offered in the job opening, e.g. Full-Time, Part-Time, Contractor, etc. */
		employmentType: string;
		/** The minimum experience level that qualifies a candidate for the job opening. */
		minimumExperience?:
			| 'Entry-level'
			| 'Mid-level'
			| 'Experienced'
			| 'Manager/Supervisor'
			| "Senior Manager/Supervisor'"
			| 'Executive'
			| 'Senior Executive';
		/** The pay rate or compensation for the job opening. */
		compensation?: string;
		/** The location id (from the v1/applicant_tracking/locations endpoint) of the job opening. Omit this parameter for a remote job location. */
		jobLocation?: number;
		/** The long-form text description of the job opening. */
		jobDescription: string;
		/** Whether the job opening application has a standard question for resume (true) or not (false) or if uploading a resume is mandatory (required). */
		applicationQuestionResume?: 'true' | 'false' | 'Required';
		/** Whether the job opening application has a standard question for address (true) or not (false) or if entering an address is mandatory (required). */
		applicationQuestionAddress?: 'true' | 'false' | 'Required';
		/** Whether the job opening application has a standard question for LinkedIn profile url (true) or not (false) or if entering a LinkedIn profile url is mandatory (required). */
		applicationQuestionLinkedinUrl?: 'true' | 'false' | 'Required';
		/** Whether the job opening application has a standard question for availability date (true) or not (false) or if entering an availability date is mandatory (required). */
		applicationQuestionDateAvailable?: 'true' | 'false' | 'Required';
		/** Whether the job opening application has a standard question for desired salary (true) or not (false) or if entering a desired salary is mandatory (required). */
		applicationQuestionDesiredSalary?: 'true' | 'false' | 'Required';
		/** Whether the job opening application has a standard question for cover letter (true) or not (false) or if uploading a cover letter is mandatory (required). */
		applicationQuestionCoverLetter?: 'true' | 'false' | 'Required';
		/** Whether the job opening application has a standard question for referred by (true) or not (false) or if entering referred by is mandatory (required). */
		applicationQuestionReferredBy?: 'true' | 'false' | 'Required';
		/** Whether the job opening application has a standard question for website url (true) or not (false) or if entering a website url is mandatory (required). */
		applicationQuestionWebsiteUrl?: 'true' | 'false' | 'Required';
		/** Whether the job opening application has a standard question for highest education (true) or not (false) or if entering highest education is mandatory (required). */
		applicationQuestionHighestEducation?: 'true' | 'false' | 'Required';
		/** Whether the job opening application has a standard question for college (true) or not (false) or if entering a college is mandatory (required). */
		applicationQuestionCollege?: 'true' | 'false' | 'Required';
		/** Whether the job opening application has a standard question for references (true) or not (false) or if entering references is mandatory (required). */
		applicationQuestionReferences?: 'true' | 'false' | 'Required';
		/** The internal job code for the job opening. */
		internalJobCode?: string;
		/** The location type for the job opening. `0` = on-site (requires `jobLocation`), `1` = remote (no `jobLocation`), `2` = hybrid (requires `jobLocation`). Defaults to `1` if omitted and no `jobLocation` is provided, or `0` if `jobLocation` is provided. */
		locationType?: 0 | 1 | 2;
	};
	'applicantTracking.getApplicationDetails': {
		/** The ID of the application to retrieve details for. */
		applicationId: string;
	};
	'applicantTracking.getApplications': {
		/** The page number */
		page?: number;
		/** A Job Id to limit results to */
		jobId?: number;
		/** One or more application status IDs to filter by, comma-separated (e.g. `1,2,3`). */
		applicationStatusId?: string;
		/** One or more application status group codes to filter by, comma-separated (e.g. `NEW,ACTIVE`). Allowed values: `ALL`, `ALL_ACTIVE`, `NEW`, `ACTIVE`, `INACTIVE`, `HIRED`. */
		applicationStatus?: string;
		/** One or more position status groups to filter by, comma-separated (e.g. `Draft,Open`). Allowed values: `ALL`, `DRAFT_AND_OPEN`, `Open`, `Filled`, `Draft`, `Deleted`, `On Hold`, `Canceled`. */
		jobStatusGroups?: string;
		/** A general search criteria by which to find applications. */
		searchString?: string;
		/** A specific field to sort the results by. */
		sortBy?:
			| 'first_name'
			| 'job_title'
			| 'rating'
			| 'phone'
			| 'status'
			| 'last_updated'
			| 'created_date';
		/** Order by which to sort results. */
		sortOrder?: 'ASC' | 'DESC';
		/** Only return applications submitted after this UTC timestamp. Format: `Y-m-d H:i:s` (e.g. `2024-01-01 13:00:00`). Do NOT use ISO 8601 format (no `T` separator or `Z` suffix). */
		newSince?: string;
	};
	'applicantTracking.getHiringLeads': Record<string, never>;
	'applicantTracking.getJobSummaries': {
		/** One or more status groups to filter positions by, comma-separated (e.g. `Draft,Open`). Allowed values: `ALL`, `DRAFT_AND_OPEN`, `Open`, `Filled`, `Draft`, `Deleted`, `On Hold`, `Canceled`. Defaults to all non-deleted positions. */
		statusGroups?: string;
		/** One or more specific job opening status IDs to filter by, comma-separated (e.g. `1,2`). Combined with `statusGroups` when both are provided. */
		status_ids?: string;
		/** A specific field to sort the results by. */
		sortBy?: 'count' | 'title' | 'lead' | 'created' | 'status';
		/** Order by which to sort results. */
		sortOrder?: 'ASC' | 'DESC';
	};
	'applicantTracking.getStatuses': Record<string, never>;
	'applicantTracking.updateApplicantStatus': {
		/** The ID of the application whose status should be updated. */
		applicationId: number;
		/** The ID of the status to assign to the application. Use the Get Applicant Statuses endpoint to get available status IDs. */
		status: number;
	};
	'benefits.createEmployeeDependent': {
		/** The internal employee ID of the employee this dependent belongs to. Required. */
		employeeId: string;
		/** The dependent's first name. */
		firstName?: string;
		/** The dependent's middle name. */
		middleName?: string;
		/** The dependent's last name. */
		lastName?: string;
		/** The dependent's relationship to the employee (e.g. "spouse", "child", "domestic_partner"). */
		relationship?: string;
		/** The dependent's gender. */
		gender?: string;
		/** The dependent's Social Security Number, provided as plain text. Stored encrypted. Returned as a masked value (e.g. "xxx-xx-1234") on read. */
		ssn?: string;
		/** The dependent's Social Insurance Number (Canadian equivalent of SSN), provided as plain text. Stored encrypted. Returned as a masked value on read. */
		sin?: string;
		/** The dependent's date of birth in YYYY-MM-DD format. */
		dateOfBirth?: string;
		/** The first line of the dependent's address. */
		addressLine1?: string;
		/** The second line of the dependent's address. */
		addressLine2?: string;
		/** The dependent's city. */
		city?: string;
		/** The dependent's state, provided as a state code (e.g. "UT"). Returned as a full state name on read. */
		state?: string;
		/** The dependent's ZIP or postal code. */
		zipCode?: string;
		/** The dependent's home phone number. */
		homePhone?: string;
		/** The dependent's country, provided as an ISO 3166-1 alpha-2 country code (e.g. "US"). Returned as a full country name on read. */
		country?: string;
		/** Whether the dependent is a US citizen. Accepted values: "yes" or "no". */
		isUsCitizen?: 'yes' | 'no';
		/** Whether the dependent is currently a student. Accepted values: "yes" or "no". */
		isStudent?: 'yes' | 'no';
	};
	'benefits.getEmployeeDependent': {
		/** This endpoint can produce either JSON or XML. */
		acceptHeaderParameter?: 'application/xml' | 'application/json';
		/** The numeric ID of the employee dependent to retrieve. */
		id: number;
	};
	'benefits.listBenefitCoverages': {
		/** This endpoint can produce either JSON or XML. */
		acceptHeaderParameter?: 'application/xml' | 'application/json';
	};
	'benefits.listBenefitDeductionTypes': Record<string, never>;
	'benefits.listCompanyBenefits': Record<string, never>;
	'benefits.listEmployeeBenefits': {
		/** Scope filters for the request. At least one of `employeeId`, `companyBenefitId`, or `enrollmentStatusEffectiveDate` must be provided; none of the three is individually required, but omitting all three returns a 400 validation error. Any combination of the three is accepted. */
		filters: {
			/** Return benefit enrollments for a specific employee identified by their internal employee ID. Optional unless neither `companyBenefitId` nor `enrollmentStatusEffectiveDate` is supplied. */
			employeeId?: number;
			/** Return benefit enrollments for a specific company benefit plan identified by its numeric ID. Optional unless neither `employeeId` nor `enrollmentStatusEffectiveDate` is supplied. */
			companyBenefitId?: number;
			/** Return benefit enrollments whose enrollment status became effective on this date. Must be in `YYYY-MM-DD` format. Optional unless neither `employeeId` nor `companyBenefitId` is supplied. */
			enrollmentStatusEffectiveDate?: string;
		};
	};
	'benefits.listEmployeeDependents': {
		/** This endpoint can produce either JSON or XML. */
		acceptHeaderParameter?: 'application/xml' | 'application/json';
		/** The internal employee ID to filter dependents by. When provided, only dependents for that employee are returned. When omitted, all company dependents are returned. */
		employeeid?: number;
	};
	'benefits.listMemberBenefitEvents': Record<string, never>;
	'benefits.listMemberBenefits': {
		/** The 4-digit calendar year (YYYY) to retrieve benefit enrollment data for. */
		calendarYear: string;
		/** The 1-based page number for pagination. The value is cast to an integer; values that cast to 0 or below are rejected with a 400. Defaults to 1. */
		page?: string;
		/** The number of items per page. The value is cast to an integer; values that cast to 0 or below, or to 100 or above, are rejected with a 400. Defaults to 25. */
		pageSize?: string;
	};
	'benefits.updateEmployeeDependent': {
		/** The numeric ID of the employee dependent to update. */
		id: number;
		/** The internal employee ID of the employee this dependent belongs to. Required. */
		employeeId: string;
		/** The dependent's first name. */
		firstName?: string;
		/** The dependent's middle name. */
		middleName?: string;
		/** The dependent's last name. */
		lastName?: string;
		/** The dependent's relationship to the employee (e.g. "spouse", "child", "domestic_partner"). */
		relationship?: string;
		/** The dependent's gender. */
		gender?: string;
		/** The dependent's Social Security Number, provided as plain text. Stored encrypted. Returned as a masked value (e.g. "xxx-xx-1234") on read. */
		ssn?: string;
		/** The dependent's Social Insurance Number (Canadian equivalent of SSN), provided as plain text. Stored encrypted. Returned as a masked value on read. */
		sin?: string;
		/** The dependent's date of birth in YYYY-MM-DD format. */
		dateOfBirth?: string;
		/** The first line of the dependent's address. */
		addressLine1?: string;
		/** The second line of the dependent's address. */
		addressLine2?: string;
		/** The dependent's city. */
		city?: string;
		/** The dependent's state, provided as a state code (e.g. "UT"). Returned as a full state name on read. */
		state?: string;
		/** The dependent's ZIP or postal code. */
		zipCode?: string;
		/** The dependent's home phone number. */
		homePhone?: string;
		/** The dependent's country, provided as an ISO 3166-1 alpha-2 country code (e.g. "US"). Returned as a full country name on read. */
		country?: string;
		/** Whether the dependent is a US citizen. Accepted values: "yes" or "no". */
		isUsCitizen?: 'yes' | 'no';
		/** Whether the dependent is currently a student. Accepted values: "yes" or "no". */
		isStudent?: 'yes' | 'no';
	};
	'calendarEvents.listCalendarEvents': {
		/** Inclusive start date (YYYY-MM-DD). Interpreted in the company timezone. */
		start: string;
		/** Inclusive end date (YYYY-MM-DD). Must be on or after start; the range must span less than one year. */
		end: string;
		/** OData filter expression applied to calendar events. Supported operators: `eq` (equals), `in` (value in list), `and` (combine clauses). Filterable fields: `type` (one of `TIME_OFF`, `HOLIDAY`, `BIRTHDAY`, `ANNIVERSARY`), `employeeId` (int), `department` (int), `division` (int), `location` (int).… */
		filter?: string;
		/** When true, restrict employee-bound events to the caller's direct reports. HOLIDAY events are unaffected. Callers with no direct reports receive an empty result for employee-bound types. */
		directReportsOnly?: boolean;
		/** When true, embed a persons map (keyed by employee id) alongside the events. */
		includePersons?: boolean;
		/** The page number to retrieve. */
		page?: number;
		/** The number of items to return per page. */
		pageSize?: number;
	};
	'changeTracking.getChangedEmployeeIds': {
		/** ISO 8601 timestamp (URL-encoded). Only employees changed since this timestamp will be returned. */
		since: string;
		/** Filter by change type. If omitted, all change types are returned. */
		type?: 'inserted' | 'updated' | 'deleted' | 'all';
	};
	'changeTracking.getChangedEmployeeTableData': {
		/** The API name of the table to retrieve changed data for. See the TableName schema for valid standard values; custom tables use a `custom` prefix. Use GET /api/v1/meta/tables to discover the complete list. */
		table: BambooHRTableNameInput;
		/** ISO 8601 timestamp (URL-encoded). Only employees changed since this timestamp will be returned. */
		since: string;
	};
	'companyFiles.createCompanyFileCategory': {
		body: BambooHRNewCompanyFileCategoryInput;
	};
	'companyFiles.deleteCompanyFile': {
		/** The ID of the company file to delete. */
		fileId: number;
	};
	'companyFiles.getCompanyFile': {
		/** The ID of the company file to download. */
		fileId: number;
	};
	'companyFiles.listCompanyFiles': Record<string, never>;
	'companyFiles.updateCompanyFile': {
		/** The ID of the company file to update. */
		fileId: number;
		/** The new display name for the file. */
		name?: string;
		/** The ID of the category (file section) to move the file to. */
		categoryId?: string;
		/** Whether the file is shared with employees. */
		shareWithEmployee?: 'yes' | 'no';
	};
	'companyFiles.uploadCompanyFile': {
		/** The display name for the uploaded file. */
		fileName: string;
		/** The ID of the file category (section) to upload the file into. */
		category: number;
		/** Whether to share the file with all employees. Accepted values: `yes` or `no`. Defaults to `no`. */
		share?: 'yes' | 'no';
		/** The file to upload. */
		file: FileInput;
	};
	'companyProfile.getCompanyProfileIntegrations': Record<string, never>;
	'customReports.getReportById': {
		/** The numeric ID of the saved custom report to execute. */
		reportId: number;
		/** The page number to retrieve. Defaults to 1. */
		page?: number;
		/** The number of records per page. Defaults to 500. Maximum is 1000. */
		page_size?: number;
	};
	'customReports.listReports': {
		/** The page number to retrieve. Out-of-range values are clamped to the nearest valid page. Defaults to 1. */
		page?: number;
		/** The number of records to retrieve per page. Defaults to 500. Maximum is 1000. */
		page_size?: number;
	};
	'datasets.getDataFromDataset': {
		/** Machine-readable name of the dataset to query. Discover valid values via List Datasets (v1.2) (`list-datasets-v1_2`); examples include `employee`, `benefit`, and `applicants`. Unknown or inaccessible names return `404`. */
		datasetName: string;
		/** Field names to return for each row. Names are dataset-specific; discover valid names via Get Fields from Dataset (v1.2) (`get-fields-from-dataset-v1_2`). The field-name vocabulary differs from the dedicated employee endpoints (e.g., the `employee` dataset uses `jobInformationReportsTo` /… */
		fields: Array<string>;
		/** OData-style filter expression. Comparison operators: `eq`, `ne`, `lt`, `le`, `gt`, `ge`. List-membership operator: `in (...)` (the parser does not support `not in`; use `ne` for the inverse). Logical operators: `and`, `or`. A single filter expression may use `and` or `or`, but not both; mixed… */
		filter?: string | null;
		/** Comma-separated sort rules; each rule is a field name followed by `asc` or `desc`. Every field referenced in `orderBy` must also appear in `fields` — otherwise the request is rejected with `400` and code `UE-1001`. Omit to leave row order unspecified. */
		orderBy?: string | null;
		/** Page number to retrieve (1-indexed). Defaults to 1. */
		page?: number;
		/** Number of records per page. Defaults to 100. Maximum is 1000. */
		pageSize?: number;
	};
	'datasets.getFieldOptions': {
		/** The name of the dataset you want to see field options for. Use "List Datasets (v1.2)" to discover available dataset names. */
		datasetName: string;
		/** List of field names to get options for */
		fields: Array<string>;
		/** Dependent fields and their values that affect the options of the requested fields */
		dependentFields?: Record<
			string,
			Array<{
				field?: string;
				value?: string;
			}>
		> | null;
		/** Optional filters to apply when retrieving field options. Filters limit the returned options based on other field values. The object contains a `match` key (`all` or `any`) and a `filters` array of objects with `field`, `operator`, and `value` keys. */
		filters?: Record<string, BambooHRJsonValue> | null;
	};
	'datasets.getFieldsFromDataset': {
		/** The name of the dataset to retrieve fields for. Use "List Datasets (v1.2)" to discover valid names. */
		datasetName: string;
		/** The page number to retrieve. Defaults to 1. */
		page?: number;
		/** The number of records to retrieve per page. Defaults to 500. Maximum is 1000. */
		page_size?: number;
	};
	'datasets.listDatasets': Record<string, never>;
	'employeeFiles.createEmployeeFileCategory': {
		body: BambooHRPostNewEmployeeFileCategoryInput;
	};
	'employeeFiles.deleteEmployeeFile': {
		/** The internal employee ID of the employee whose file is being deleted. Use 0 to default to the employee associated with the authenticated caller. */
		id: number;
		/** The ID of the employee file to delete. */
		fileId: number;
	};
	'employeeFiles.getEmployeeFile': {
		/** The internal employee ID of the employee whose file is being retrieved. Use 0 to resolve to the employee associated with the authenticated caller. */
		id: number;
		/** The ID of the employee file to download. */
		fileId: number;
	};
	'employeeFiles.listEmployeeFiles': {
		/** The internal employee ID of the employee whose files are being listed. */
		id: string;
	};
	'employeeFiles.updateEmployeeFile': {
		/** The internal employee ID of the employee whose file is being updated. */
		id: number;
		/** The ID of the employee file to update. */
		fileId: number;
		/** The new display name for the file. */
		name?: string;
		/** The ID of the file category (section) to move the file into. */
		categoryId?: number;
		/** Whether the file is shared with the employee. Also accepted as 'shareWithEmployees'. */
		shareWithEmployee?: 'yes' | 'no';
		/** Alias for shareWithEmployee. Whether the file is shared with the employee. */
		shareWithEmployees?: 'yes' | 'no';
	};
	'employeeFiles.uploadEmployeeFile': {
		/** The internal employee ID of the employee to upload the file for. The special employee ID of zero (0) means to use the employee ID associated with the authenticated caller, when one exists. */
		id: string;
		/** The display name for the uploaded file. */
		fileName: string;
		/** The ID of the employee file section to upload the file into. */
		category: number;
		/** Whether to share the file with the employee. Accepted values: `yes` or `no`. Defaults to `no`. */
		share?: 'yes' | 'no';
		/** The file to upload. */
		file: FileInput;
	};
	'employeeTables.createTableRow': {
		/** The employee ID. */
		id: string;
		/** The API name of the table to add a row to. See the TableName schema for valid standard values; custom tables use a `custom` prefix. Use GET /api/v1/meta/tables to discover the complete list. */
		table: BambooHRTableNameInput;
		body: BambooHRTableRowUpdateInput;
	};
	'employeeTables.deleteEmployeeTableRow': {
		/** The internal employee ID. */
		id: string;
		/** The API name of the table containing the row to delete. See the TableName schema for valid standard values; custom tables use a `custom` prefix (e.g., `customTabularField`). Use the `list-tabular-fields` tool (GET /api/v1/meta/tables) to discover the complete list. */
		table: BambooHRTableNameInput;
		/** The ID of the specific row to delete. */
		rowId: string;
	};
	'employeeTables.getEmployeeTableData': {
		/** The internal employee ID. Use the special value "all" to retrieve table data for all employees the authenticated caller has access to. */
		id: string;
		/** The API name of the table to retrieve. See the TableName schema for standard values; custom tables also accepted (e.g., `custom1`, `custom42`). Use the `list-tabular-fields` tool (GET /api/v1/meta/tables) to discover custom table names. */
		table: BambooHRTableNameInput;
		/** This endpoint can produce either JSON or XML. */
		acceptHeaderParameter?: 'application/xml' | 'application/json';
	};
	'employeeTables.updateTableRow': {
		/** The employee ID. */
		id: string;
		/** The API name of the table containing the row to update. See the TableName schema for valid standard values; custom tables use a `custom` prefix. Use GET /api/v1/meta/tables to discover the complete list. */
		table: BambooHRTableNameInput;
		/** The ID of the row to update. */
		rowId: string;
		body: BambooHRTableRowUpdateInput;
	};
	'employees.billedStandardContractorIds': {
		/** Cursor-based pagination parameters. `page[limit]` controls page size (default 250, maximum 2500). `page[after]` and `page[before]` accept opaque cursors returned in the previous response's `meta.page.nextCursor` / `prevCursor`; do not specify both at once. The response's `_links.next` /… */
		page?: BambooHREmployeeCursorPaginationQueryObjectInput;
	};
	'employees.createEmployee': {
		/** Legal first name (required). */
		firstName: string;
		/** Legal last name (required). */
		lastName: string;
		/** Work email address. */
		workEmail?: string;
		/** Job title. */
		jobTitle?: string;
		/** Department name. */
		department?: string;
		/** Hire date in YYYY-MM-DD format. */
		hireDate?: string;
	};
	'employees.getCompanyInformation': Record<string, never>;
	'employees.getEmployee': {
		/** The internal employee ID of the employee to retrieve. Use `id` from this endpoint, `employeeId` from `list-employees`, or `eeid` from the `employee` dataset. Do not pass `employeeNumber` (the editable Employee # value); it may fail with `404` or resolve to a different employee if its value… */
		id: string;
		/** Comma-separated list of fields to include in the response. Three reference forms are accepted and may be mixed in a single request: standard field names (e.g. `firstName`, `workEmail`), numeric field IDs (e.g. `1349`), and custom-field aliases (e.g. `customStartDate`). Discover all three via… */
		fields?: string;
		/** When `true` (the default), returns only currently effective values from historical tables (job, compensation, employment status, etc.). When `false`, future-dated history rows are also returned. */
		onlyCurrent?: boolean;
		/** This endpoint can produce either JSON or XML. */
		acceptHeaderParameter?: 'application/xml' | 'application/json';
	};
	'employees.getEmployeesDirectory': {
		/** This endpoint can produce either JSON or XML. */
		acceptHeaderParameter?: 'application/xml' | 'application/json';
		/** When true (the default), only employees whose hire date and employment-status effective date are on or before today are returned. Set to false to also include employees with a future hire date or future employment-status effective date (typically pre-boarding hires). The fieldset is unaffected. */
		onlyCurrent?: boolean;
	};
	'employees.listEmployees': {
		/** Filters used to match employees. Encode filter properties using deepObject style (`filter[firstName]=Ava`). Multiple filter fields are combined with AND. `filter[ids]` accepts either repeated keys (`filter[ids][]=123&filter[ids][]=124`) or a single comma-separated string (`filter[ids]=123,124`);… */
		filter?: BambooHRGetEmployeesFilterRequestObjectInput;
		/** Comma-separated list of sortable fields. Prefix a field with `-` for descending order. Allowed fields: `employeeId`, `firstName`, `lastName`, `preferredName`, `jobTitleName`, `status`. Nulls sort first in ascending order and last in descending order. An invalid sort field returns a `BadRequest`… */
		sort?: string;
		/** Additional fields to include in each employee record beyond the default set. The canonical form is a comma-separated list (`fields=workEmail,mobilePhone`); for backward compatibility the endpoint also accepts the bracket-array form (`fields[]=workEmail&fields[]=mobilePhone`). Note: plain… */
		fields?: Array<BambooHREmployeeOptionalFieldInput>;
		/** Cursor-based pagination parameters. `page[limit]` controls page size (default 250, maximum 2500). `page[after]` and `page[before]` accept opaque cursors returned in the previous response's `meta.page.nextCursor` / `prevCursor`; do not specify both at once. The response's `_links.next` /… */
		page?: BambooHREmployeeCursorPaginationQueryObjectInput;
	};
	'employees.updateEmployee': {
		/** The employee ID. */
		id: string;
		body: BambooHREmployeeInput;
	};
	'fieldMetadata.listFields': {
		/** This endpoint can produce either JSON or XML. */
		acceptHeaderParameter?: 'application/xml' | 'application/json';
	};
	'fieldMetadata.listListFields': {
		/** Set to "json" to receive JSON output as an alternative to using the Accept header. */
		format?: 'json';
		/** This endpoint can produce either JSON or XML. */
		acceptHeaderParameter?: 'application/xml' | 'application/json';
	};
	'fieldMetadata.listTabularFields': {
		/** This endpoint can produce either JSON or XML. */
		acceptHeaderParameter?: 'application/xml' | 'application/json';
	};
	'fieldMetadata.updateListFieldValues': {
		/** The field ID of the list to update. This is the `fieldId` value returned by the GET endpoint, not the list `id`. */
		listFieldId: string;
		/** Set to "json" to receive JSON output as an alternative to using the Accept header. */
		format?: 'json';
		/** The list field options to create, update, or archive. */
		options?: Array<{
			/** The existing option ID. Omit this field to create a new option. Required when archiving an existing option. */
			id?: number;
			/** The display value for the option. Required when creating a new option (i.e., when id is omitted). */
			value?: string;
			/** Whether the option should be archived. Use `yes` to soft-delete an option or `no` to reactivate a previously archived option. Archived options continue to appear in GET responses for historical data integrity. */
			archived?: 'yes' | 'no';
			/** Optional payroll-mapping code associated with the option. */
			adpCode?: string;
		}>;
	};
	'goals.closeGoal': {
		/** The internal employee ID of the employee the goal is associated with. */
		employeeId: string;
		/** goalId is the goal ID for the specified employee. */
		goalId: string;
		/** Optional comment to record when closing the goal. */
		comment?: string | null;
	};
	'goals.createGoal': {
		/** The internal employee ID of the employee who owns the new goal. */
		employeeId: string;
		/** The title of the goal */
		title: string;
		/** A detailed description of the goal */
		description?: string;
		/** The due date for the goal in YYYY-MM-DD format */
		dueDate: string;
		/** Initial percentage of completion for a simple goal (0-100). Defaults to 0 if omitted. Ignored when `milestones` is provided; milestone-based goals derive percent complete from milestone completion and should be updated via `update-goal-milestone-progress`. */
		percentComplete?: number;
		/** The date when the goal was completed in YYYY-MM-DD format. Only valid when percentComplete is 100; providing this field with any other percentComplete value will result in an error. */
		completionDate?: string | null;
		/** List of internal employee IDs with whom the goal is shared. Must include the internal employee ID of the goal owner. */
		sharedWithEmployeeIds: Array<number>;
		/** ID of the option this goal aligns with */
		alignsWithOptionId?: number | null;
		/** Optional. Provide a non-empty array of milestone objects to create a milestone-based goal. Omit this field (or send `null`) to create a simple goal. */
		milestones?: Array<{
			/** The title of the milestone. Limited to 100 characters; a longer title is rejected with a 400. */
			title?: string;
		}>;
	};
	'goals.createGoalComment': {
		/** The internal employee ID of the employee the goal is associated with. */
		employeeId: string;
		/** goalId is the goal ID for the specified employee. */
		goalId: string;
		/** The text content of the comment. */
		text: string;
	};
	'goals.deleteGoal': {
		/** The internal employee ID of the employee the goal is associated with. */
		employeeId: string;
		/** The exact goal ID for the specified employee. Do not infer this from a partial title unless you have resolved a single matching goal via `list-goals`. */
		goalId: string;
	};
	'goals.deleteGoalComment': {
		/** The internal employee ID of the employee the goal is associated with. */
		employeeId: string;
		/** goalId is the goal ID for the specified employee. */
		goalId: string;
		/** commentId is the ID of a specific comment for the specified goal. */
		commentId: string;
	};
	'goals.getAlignableGoalOptions': {
		/** The internal employee ID of the employee whose alignable goal options are returned. */
		employeeId: string;
		/** Optional goal ID whose current alignment should be included in the results. Only pass a goal ID that belongs to the specified employee. If this endpoint returns 403 for an otherwise visible goal, report that alignment options are restricted by permissions rather than treating the goal ID as invalid. */
		goalId?: number;
	};
	'goals.getGoalAggregate': {
		/** The internal employee ID of the employee the goal is associated with. */
		employeeId: string;
		/** goalId is the Goal ID used to generate the aggregate information. */
		goalId: string;
	};
	'goals.getGoalCreationPermission': {
		/** The internal employee ID of the employee whose goal creation permission is returned. */
		employeeId: string;
	};
	'goals.getGoalsAggregate': {
		/** The internal employee ID of the employee whose goals are aggregated. */
		employeeId: string;
		/** Optional status filter for the goals collection in the aggregate response. Use `status-all` for a full dashboard across statuses; otherwise pass `status-inProgress`, `status-completed`, or `status-closed`. If omitted or invalid, defaults to the first available filter. The response's `filters`… */
		filter?: string;
	};
	'goals.getGoalsFilters': {
		/** The internal employee ID of the employee the goals are assigned to. */
		employeeId: string;
	};
	'goals.listGoalComments': {
		/** The internal employee ID of the employee the goal is associated with. */
		employeeId: string;
		/** goalId is the goal ID for the specified employee. */
		goalId: string;
	};
	'goals.listGoalShareOptions': {
		/** The internal employee ID of the employee whose goal sharing options are returned. */
		employeeId: string;
		/** The search term used to filter employees returned. Will search name, internal employee ID, and email. */
		search: string;
		/** Maximum number of employees to return. Defaults to 10, maximum 100. */
		limit?: number;
	};
	'goals.listGoals': {
		/** The internal employee ID of the employee the goals are assigned to. */
		employeeId: string;
		/** Goal status filter. Use `status-inProgress` for current active goals, `status-completed` for completed goals, `status-closed` for closed goals, and `status-all` when locating a goal by title for update/delete/reopen or when the user asks for all goals. If omitted, closed goals are excluded.… */
		filter?:
			| 'status-inProgress'
			| 'status-completed'
			| 'status-closed'
			| 'status-all';
	};
	'goals.reopenGoal': {
		/** The internal employee ID of the employee the goal is associated with. */
		employeeId: string;
		/** goalId is the goal ID for the specified employee. */
		goalId: string;
	};
	'goals.updateGoalComment': {
		/** The internal employee ID of the employee the goal is associated with. */
		employeeId: string;
		/** goalId is the goal ID for the specified employee. */
		goalId: string;
		/** commentId is the comment ID for the specified goal. */
		commentId: string;
		/** The updated text content of the comment. */
		text: string;
	};
	'goals.updateGoalMilestoneProgress': {
		/** The internal employee ID of the employee the goal is associated with. */
		employeeId: string;
		/** goalId is the goal ID for the specified employee. */
		goalId: string;
		/** milestoneId is the milestone ID for the specified goal. */
		milestoneId: string;
		/** Whether the milestone is complete or not */
		complete: boolean;
	};
	'goals.updateGoalProgress': {
		/** The internal employee ID of the employee the goal is associated with. */
		employeeId: string;
		/** goalId is the goal ID for the specified employee. */
		goalId: string;
		/** The percentage of completion for the goal (0-100) */
		percentComplete: number;
		/** The date when the goal was completed in YYYY-MM-DD format. Required when percentComplete is 100. */
		completionDate?: string | null;
	};
	'goals.updateGoalSharing': {
		/** The internal employee ID of the employee the goal is associated with. */
		employeeId: string;
		/** goalId is the goal ID for the specified employee. */
		goalId: string;
		/** List of internal employee IDs with whom the goal is shared. Must include the internal employee ID of the goal owner. */
		sharedWithEmployeeIds?: Array<number>;
	};
	'holidays.bulkInsertCompanyHolidays': {
		/** When true, the entire batch is committed in a single transaction and any per-record failure aborts the whole request with a 422 (no records are created). When false, each record commits independently and failures are reported per record in a 207 response. Accepted values: true/false, 1/0,… */
		atomic?: boolean;
		/** When true, each entry in the response records array also includes the full created company holiday under the record key. Accepted values: true/false, 1/0, yes/no, on/off. */
		returnRecords?: boolean;
		body: Array<BambooHRHolidayCreateCompanyHolidayRequestV1Input>;
	};
	'holidays.createCompanyHoliday': {
		/** UUID of a global catalog entry. When supplied, the server seeds name, startDate, endDate, and countryCodes from the catalog entry; partner-supplied values override the catalog defaults. */
		globalHolidayUuid?: string | null;
		/** The name of the holiday. Required when globalHolidayUuid is not supplied. 1-255 characters. */
		name?: string | null;
		/** The start date of the holiday. Required when globalHolidayUuid is not supplied. */
		startDate?: string | null;
		/** The end date of the holiday. Null means a single-day holiday. Must be greater than or equal to startDate. */
		endDate?: string | null;
		/** Whether the holiday is visible to all employees on calendars, independent of audience. Defaults to true. */
		isPublic?: boolean;
		/** Country filter as ISO 3166-1 alpha-2 codes. An empty array means no country filter. When omitted on a catalog-referenced create, the catalog entry's country is used. */
		countryCodes?: Array<string> | null;
		/** Who the holiday applies to */
		audience: BambooHRHolidayCompanyHolidayAudienceV1Input;
		/** Pay treatment for the holiday. Null means no special pay handling. */
		holidayPay?: BambooHRHolidayCompanyHolidayPayV1Input | null;
	};
	'holidays.deleteCompanyHoliday': {
		/** The company holiday ID. */
		id: number;
	};
	'holidays.getCatalogHoliday': {
		/** The catalog entry UUID. */
		uuid: string;
	};
	'holidays.getCompanyHoliday': {
		/** The company holiday ID. */
		id: number;
	};
	'holidays.listCatalogHolidays': {
		/** ISO 3166-1 alpha-2 country code. Filters the catalog to entries for the given country. */
		countryCode?: string;
		/** Calendar year. Filters the catalog to entries whose startDate falls in the given year. */
		year?: number;
		/** OData v4 filter expression. Supported fields: name, type, countryCode, startDate. Example: startDate ge '2026-01-01' and type eq 'PUBLIC' */
		filter?: string;
		/** Sort expression. Allowed fields: startDate, name, with optional asc/desc direction. */
		orderBy?: string;
		/** Page number. */
		page?: number;
		/** Page size. */
		pageSize?: number;
	};
	'holidays.listCompanyHolidays': {
		/** OData filter expression applied to company holidays. Supported operators: `eq` (equals, use `eq null` to match NULL), `ne` (not equals, use `ne null` to match NOT NULL), `lt` (less than), `le` (less than or equal), `gt` (greater than), `ge` (greater than or equal), `in` (value in list), `and`… */
		filter?: string;
		/** Comma-separated list of sort terms, each a field optionally followed by `asc` or `desc`. Allowed sort fields: `name`, `startDate`, `endDate`, `createdAt`, `updatedAt`. */
		orderBy?: string;
		/** Comma-separated list of properties to include in each returned holiday. Reduces payload size. Example: `id,name,startDate`. */
		select?: string;
		/** The page number to retrieve. */
		page?: number;
		/** The number of items to return per page. */
		pageSize?: number;
	};
	'holidays.updateCompanyHoliday': {
		/** The company holiday ID. */
		id: number;
		/** The name of the holiday. 1-255 characters. */
		name?: string;
		/** The start date of the holiday. */
		startDate?: string;
		/** The end date of the holiday. Must be greater than or equal to startDate. Send null to clear it and revert to a single-day holiday. */
		endDate?: string | null;
		/** Whether the holiday is visible to all employees on calendars, independent of audience. */
		isPublic?: boolean;
		/** Country filter as ISO 3166-1 alpha-2 codes. Replaces the stored country filter wholesale; an empty array removes the filter. */
		countryCodes?: Array<string>;
		/** Who the holiday applies to. Replaces the stored audience block wholesale; sub-rows that no longer apply to the new mode are cleared. */
		audience?: BambooHRHolidayCompanyHolidayAudienceV1Input;
		/** Pay treatment for the holiday. Replaces the stored pay block wholesale; send null to clear it (no special pay handling). */
		holidayPay?: BambooHRHolidayCompanyHolidayPayV1Input | null;
	};
	'hours.createOrUpdateTimeTrackingHourRecords': {
		body: BambooHRTimeTrackingRecordBulkInput;
	};
	'hours.createTimeTrackingHourRecord': {
		/** A unique identifier for the record. Use this ID to adjust or delete these hours. It can be any ID you use to track the record up to 36 characters in length. (i.e. UUID). */
		timeTrackingId: string;
		/** The ID of the employee. */
		employeeId: number;
		/** [Optional] The ID of the division for the employee. */
		divisionId?: number;
		/** [Optional] The ID of the department for the employee. */
		departmentId?: number;
		/** [Optional] The ID of the job title for the employee. */
		jobTitleId?: number;
		/** [Optional] Only necessary if the payroll provider requires a pay code */
		payCode?: string;
		/** The date the hours were worked. Please use the ISO-8601 date format YYYY-MM-DD. */
		dateHoursWorked: string;
		/** [Optional] The rate of pay. e.g. $15.00/hour should use 15.00 here. Only necessary if the payroll provider requires a pay rate. */
		payRate?: number;
		/** The type of hours - regular or overtime. Please use either "REG", "OT", or "DT" here. */
		rateType: string;
		/** The number of hours worked. */
		hoursWorked: number;
		/** [Optional] A job code. */
		jobCode?: number;
		/** [Optional] A list of up to four 20 characters max job numbers in comma delimited format with no spaces. */
		jobData?: string;
	};
	'hours.deleteTimeTrackingHourRecord': {
		/** The time tracking id is the id that was used to track the record up to 36 characters in length. (i.e. UUID). */
		id: string;
	};
	'hours.getTimeTrackingRecord': {
		/** The time tracking record ID used to originally create the record. */
		id: string;
	};
	'hours.updateTimeTrackingRecord': {
		/** The time tracking id is the id that was used to track the record up to 36 characters in length. (i.e. UUID). */
		timeTrackingId: string;
		/** The updated number of hours worked. e.g. if Employee A worked 8.0 hours originally and decided they only worked 6.0, please send 6.0 here not -2.0. */
		hoursWorked: number;
		/** ID of the project associated with this time tracking record */
		projectId?: number | null;
		/** ID of the task associated with this time tracking record */
		taskId?: number | null;
		/** ID of the shift differential associated with this time tracking record */
		shiftDifferentialId?: number | null;
		/** ID of the holiday associated with this time tracking record */
		holidayId?: number | null;
	};
	'mealRestBreaks.assignEmployeesToBreakPolicy': {
		/** The break policy ID. */
		id: string;
		/** Array of internal employee IDs to assign to the break policy */
		employeeIds: Array<number>;
	};
	'mealRestBreaks.createBreak': {
		/** The break policy ID. */
		id: string;
		/** The name of the break */
		name?: string;
		/** The unique identifier of the break policy this break belongs to */
		policyId?: string;
		/** Whether the break is paid */
		paid?: boolean;
		/** Duration of the break in minutes */
		duration?: number;
		/** When the break is available to be taken */
		availabilityType?: 'anytime' | 'hours_worked' | 'time_of_day';
		/** Minimum hours that must be worked before the break can be taken */
		availabilityMinHoursWorked?: number | null;
		/** Maximum hours that can be worked before the break must be taken */
		availabilityMaxHoursWorked?: number | null;
		/** Earliest time the break can be taken (HH:MM format) */
		availabilityStartTime?: string | null;
		/** Latest time the break can be taken (HH:MM format) */
		availabilityEndTime?: string | null;
	};
	'mealRestBreaks.createBreakPolicy': {
		/** Name of the break policy */
		name: string;
		/** Optional description of the break policy */
		description?: string | null;
		/** Whether all employees are assigned to this break policy */
		allEmployeesAssigned?: boolean;
		breaks?: BambooHRTimeTrackingCreateOrUpdateTimeTrackingBreakWithoutPolicyCollectionV1Input;
		/** The employees that should be assigned to this policy */
		employeeIds?: Array<number>;
	};
	'mealRestBreaks.deleteBreak': {
		/** The break ID. */
		id: string;
	};
	'mealRestBreaks.deleteBreakPolicy': {
		/** The break policy ID. */
		id: string;
	};
	'mealRestBreaks.getBreak': {
		/** The break ID. */
		id: string;
	};
	'mealRestBreaks.getBreakPolicy': {
		/** The break policy ID. */
		id: string;
		/** Include employee and break counts */
		includeCounts?: boolean;
	};
	'mealRestBreaks.getBreakPolicySuggestions': {
		/** The user's request or question for break policy suggestions (e.g. "What policies do we need for our California employees?") */
		prompt: string;
	};
	'mealRestBreaks.listBreakAssessments': {
		/** Number of items to skip before returning results. Defaults to 0. */
		offset?: number;
		/** Maximum number of items to return. Defaults to 100. Maximum is 500. */
		limit?: number;
		/** OData filter expression applied to break assessments. Supported operators: `eq` (equals, use `eq null` to match NULL), `ne` (not equals, use `ne null` to match NOT NULL), `lt` (less than), `le` (less than or equal), `gt` (greater than), `ge` (greater than or equal), `in` (value in list), `and`… */
		filter?: string;
	};
	'mealRestBreaks.listBreakPolicies': {
		/** The offset of items to retrieve */
		offset?: number;
		/** The maximum items to retrieve */
		limit?: number;
		/** OData filter expression applied to break policies. Supported operators: `eq` (equals, use `eq null` to match NULL), `ne` (not equals, use `ne null` to match NOT NULL), `lt` (less than), `le` (less than or equal), `gt` (greater than), `ge` (greater than or equal), `in` (value in list), `and`… */
		filter?: string;
		/** Include employee and break counts */
		includeCounts?: boolean;
	};
	'mealRestBreaks.listBreakPolicyBreaks': {
		/** The break policy ID. */
		id: string;
		/** The offset of items to retrieve */
		offset?: number;
		/** The maximum items to retrieve */
		limit?: number;
		/** OData filter expression applied to breaks within the policy. Supported operators: `eq` (equals, use `eq null` to match NULL), `ne` (not equals, use `ne null` to match NOT NULL), `lt` (less than), `le` (less than or equal), `gt` (greater than), `ge` (greater than or equal), `in` (value in list),… */
		filter?: string;
	};
	'mealRestBreaks.listBreakPolicyEmployees': {
		/** The break policy ID. */
		id: string;
		/** The offset of items to retrieve */
		offset?: number;
		/** The maximum items to retrieve */
		limit?: number;
	};
	'mealRestBreaks.listEmployeeBreakAvailabilities': {
		/** The internal employee ID. */
		id: number;
		/** The employee's local time that should be used to calculate availability. Defaults to the current time. Must be in Y-m-d\TH:i:s format (no timezone offset). */
		effective?: string;
	};
	'mealRestBreaks.listEmployeeBreakPolicies': {
		/** The internal employee ID. */
		id: number;
		/** The number of items to skip before starting to collect the result set. Minimum 0. Defaults to 0. */
		offset?: number;
		/** The maximum number of items to return. Must be between 0 and 500. Defaults to 100. */
		limit?: number;
	};
	'mealRestBreaks.replaceBreaksForBreakPolicy': {
		/** The break policy ID. */
		id: string;
		body: BambooHRTimeTrackingCreateOrUpdateTimeTrackingBreakWithoutPolicyCollectionV1Input;
	};
	'mealRestBreaks.setBreakPolicyEmployees': {
		/** The break policy ID. */
		id: string;
		/** Array of internal employee IDs to assign to the break policy. Replaces all existing assignments. */
		employeeIds: Array<number>;
	};
	'mealRestBreaks.syncBreakPolicy': {
		/** The break policy ID. */
		id: string;
		/** Name of the break policy */
		name?: string;
		/** Optional description of the break policy */
		description?: string | null;
		/** Whether all employees are assigned to this break policy */
		allEmployeesAssigned?: boolean;
		breaks?: BambooHRTimeTrackingCreateOrUpdateTimeTrackingBreakWithoutPolicyCollectionV1Input;
		/** The employees that should be assigned to this policy */
		employeeIds?: Array<number>;
	};
	'mealRestBreaks.unassignEmployeesFromBreakPolicy': {
		/** The break policy ID. */
		id: string;
		/** Array of internal employee IDs to unassign from the break policy */
		employeeIds: Array<number>;
	};
	'mealRestBreaks.updateBreak': {
		/** The break ID. */
		id: string;
		/** The name of the break */
		name?: string;
		/** The unique identifier of the break policy this break belongs to */
		policyId?: string;
		/** Whether the break is paid */
		paid?: boolean;
		/** Duration of the break in minutes */
		duration?: number;
		/** When the break is available to be taken */
		availabilityType?: 'anytime' | 'hours_worked' | 'time_of_day';
		/** Minimum hours that must be worked before the break can be taken */
		availabilityMinHoursWorked?: number | null;
		/** Maximum hours that can be worked before the break must be taken */
		availabilityMaxHoursWorked?: number | null;
		/** Earliest time the break can be taken (HH:MM format) */
		availabilityStartTime?: string | null;
		/** Latest time the break can be taken (HH:MM format) */
		availabilityEndTime?: string | null;
	};
	'mealRestBreaks.updateBreakPolicy': {
		/** The break policy ID. */
		id: string;
		/** Name of the break policy */
		name?: string;
		/** Optional description of the break policy */
		description?: string | null;
		/** Whether all employees are assigned to this break policy */
		allEmployeesAssigned?: boolean;
	};
	'photos.getEmployeePhoto': {
		/** The ID of the employee whose photo to retrieve. */
		employeeId: number;
		/** The desired photo size. One of: `original`, `large`, `medium`, `small`, `xs`, `tiny`. */
		size: 'original' | 'large' | 'medium' | 'small' | 'xs' | 'tiny';
		/** Optional. Scales the returned image to the specified pixel width, capped at the natural width of the requested size. Only applies to `small` and `tiny` sizes. */
		width?: number;
		/** Optional. Scales the returned image to the specified pixel height, capped at the natural height of the requested size. Only applies to `small` and `tiny` sizes. */
		height?: number;
		/** Optional. The `ETag` value from a previous response for this same photo. If it still matches, the server returns `304 Not Modified` with no body instead of re-sending the image. */
		ifNoneMatch?: string;
	};
	'photos.uploadEmployeePhoto': {
		/** The internal employee ID of the employee whose photo is being uploaded. */
		employeeId: number;
		/** Base64-encoded image bytes. Same format, size, and dimension rules as the multipart `file` field. Supported formats: JPEG, PNG, BMP, GIF. Image must be square within 1 pixel and at least 150×150 pixels. Decoded payload must be no larger than 20MB. This endpoint does not perform cropping, so… */
		fileBase64: string;
	};
	'scheduling.schedulingApproveShiftClaim': {
		/** The ID of the claim to approve. */
		claimId: string;
	};
	'scheduling.schedulingCreateSchedule': {
		/** The name of the schedule */
		name: string;
		/** The ID of the location the schedule belongs to */
		locationId: number;
		/** The timezone of the schedule. Required for remote locations. For non-remote locations, the location timezone is used. */
		timezone?: string | null;
		/** The starting day of the week for the schedule */
		startOfWeek: string;
		/** The threshold (in minutes) that an employee is allowed to clock in early to a shift on this schedule */
		earlyClockInThreshold?: number;
		/** The threshold (in minutes) after a shift starts before an employee is considered late clocking in */
		lateClockInThreshold?: number | null;
		/** The threshold (in minutes) before a shift ends within which an employee is considered to have clocked out early */
		earlyClockOutThreshold?: number | null;
		/** The threshold (in minutes) after a shift ends before an employee is considered to have clocked out late */
		lateClockOutThreshold?: number | null;
		/** User IDs of managers for this schedule. At least one manager is required to create a schedule. */
		managerUserIds: Array<number>;
		/** Employee IDs assigned to this schedule */
		employeeIds?: Array<number>;
		/** Whether a claim on a shift created under this schedule requires manager approval by default. Only applies at shift creation time. Defaults to true. */
		claimsRequireApprovalDefault?: boolean | null;
		/** Auto-publish lead time unit. Optional. If provided, autoPublishLeadTimeQuantity must also be provided as non-null in the same request — providing only one of the pair is invalid. Omit both to leave auto-publish disabled. */
		autoPublishLeadTimeUnit?: 'weeks' | 'days' | null;
		/** Auto-publish lead time quantity. Optional. If provided, autoPublishLeadTimeUnit must also be provided as non-null in the same request — providing only one of the pair is invalid. Omit both to leave auto-publish disabled. Must not exceed 8 when autoPublishLeadTimeUnit is 'weeks', or 56 when it is… */
		autoPublishLeadTimeQuantity?: number | null;
	};
	'scheduling.schedulingCreateShift': {
		/** The ID of the schedule the shift belongs to. */
		scheduleId: string;
		/** The name of the shift. */
		name?: string | null;
		/** The status of the shift. */
		status: 'planned' | 'published';
		/** 6 character color hex code. */
		color: string;
		/** The timezone for the shift. Defaults to schedule timezone. */
		timezone: BambooHRJsonValue;
		/** The expected headcount for the shift. If null, has no restrictions. */
		capacity?: number | null;
		/** Whether employees can claim this shift. A claimable shift must have a capacity: a request that would leave the shift claimable with a null capacity is rejected with a 422. Not gated by any release toggle. */
		claimable?: boolean;
		/** Whether a claim on this shift requires manager approval. Defaults to the schedule's claimsRequireApprovalDefault when omitted. */
		claimsRequireApproval?: boolean | null;
		/** What employees are assigned to this shift? */
		employeeIds?: Array<number>;
		/** UTC timestamp of the start of the shift. */
		start: string;
		/** UTC timestamp of the end of the shift. */
		end: string;
		/** The recurrence rule. Follows the iCalendar RFC 5545 RRULE syntax. */
		recurrenceRule?: string | null;
		/** The UTC start time for a recurring shift (anchor point for the recurrence rule). */
		recurrenceDtstart?: string | null;
		/** The UTC end time for a recurring shift. */
		recurrenceDtend?: string | null;
		/** The UTC datetime when the recurrence series stops generating new occurrences (UNTIL in RRULE). */
		recurrenceUntil?: string | null;
	};
	'scheduling.schedulingCreateShiftClaim': {
		/** The ID of the shift to claim. A recurring occurrence has a composite ID, <definitionUuid>_<Ymd\THis>, which resolves to the occurrence once it has a row. A projected occurrence that has no row yet is not claimable. */
		shiftId: string;
	};
	'scheduling.schedulingDeclineShiftClaim': {
		/** The ID of the claim to decline. */
		claimId: string;
	};
	'scheduling.schedulingDeleteSchedule': {
		/** The schedule UUID */
		id: string;
	};
	'scheduling.schedulingDeleteShift': {
		/** The shift UUID, or the projected shift composite ID. */
		id: string;
		/** How should the shift be deleted? Choose 'instance' for deleting a single target shift, 'future' for deleting the target shift and all following shifts that are in the same recurrence, 'all' for deleting all shifts starting from now that are in the same recurrence as the target shift. */
		recurrenceEditOption?: 'instance' | 'future' | 'all';
	};
	'scheduling.schedulingEvaluateShiftClaims': {
		/** The items to evaluate. At most 100, the same cap as the page size of the open-shifts and shift-claims lists. */
		items: Array<BambooHRSchedulingEvaluateShiftClaimsItemV1Input>;
	};
	'scheduling.schedulingGetSchedule': {
		/** The ID of the schedule */
		id: string;
	};
	'scheduling.schedulingGetShift': {
		/** The shift uuid */
		id: string;
	};
	'scheduling.schedulingListOpenShifts': {
		/** OData v4 filter expression. Required: a date window on start or end, bounded below (ge, gt, eq) and above (le, lt, eq), at most 31 days wide. Allowed fields: id, scheduleId, name, start, end, claimsRequireApproval. */
		filter: string;
		/** Sort expression on any filterable field (e.g. start desc). Defaults to start ascending. */
		sort?: string;
		/** The starting page for pagination. */
		page?: number;
		/** The number of items to be returned. Maximum 100. */
		pageSize?: number;
	};
	'scheduling.schedulingListSchedules': {
		/** OData filter expression applied to schedules. Supported operators: `eq` (equals, use `eq null` to match NULL), `ne` (not equals, use `ne null` to match NOT NULL), `lt` (less than), `le` (less than or equal), `gt` (greater than), `ge` (greater than or equal), `in` (value in list), `and` (combine… */
		filter?: string;
		/** Sorting options. Supported sorts are: name, locationId, timezone, startOfWeek, earlyClockInThreshold, lateClockInThreshold, earlyClockOutThreshold, lateClockOutThreshold, createdAt, updatedAt, deletedAt */
		sort?: string;
		/** The starting page for pagination */
		page?: number;
		/** The number of items to be returned */
		pageSize?: number;
	};
	'scheduling.schedulingListShiftAssessments': {
		/** OData v4 filter expression. Must include at least one of: employeeId eq {int}, shiftId eq {uuid}, or a date filter (eq/ge/gt/le/lt on date). Allowed fields: employeeId, shiftId, date. */
		filter?: string;
		/** Sort expression (e.g. date desc). */
		sort?: string;
		/** The starting page for pagination. */
		page?: number;
		/** The number of items to be returned. Maximum 1000. */
		pageSize?: number;
	};
	'scheduling.schedulingListShiftClaims': {
		/** OData v4 filter expression. Allowed fields: id, shiftId, employeeId, status, resolutionReason, createdAt, updatedAt, shiftStart, shiftEnd. shiftStart and shiftEnd are the claimed shift's start and end. They take ISO 8601 date-times, compared in UTC. A date alone is read as midnight UTC; a value… */
		filter?: string;
		/** Sort expression on any filterable field (e.g. createdAt desc). Defaults to createdAt ascending. */
		sort?: string;
		/** The starting page for pagination. */
		page?: number;
		/** The number of items to be returned. Maximum 100. */
		pageSize?: number;
	};
	'scheduling.schedulingListShifts': {
		/** Filter by shift IDs, as either a comma-separated string (e.g. id1,id2) or an array. If provided, other filters are ignored. */
		ids?: Array<string>;
		/** Start datetime for the shift window (ISO-8601 datetime string). Required if ids not provided. */
		start?: string;
		/** End datetime for the shift window (ISO-8601 datetime string). Required if ids not provided. */
		end?: string;
		/** Filter by employee IDs, as either a comma-separated string (e.g. 10,20) or an array. Use the string "null" as a value to include unassigned shifts (e.g. employeeIds=10,null). */
		employeeIds?: Array<string>;
		/** Filter by schedule IDs, as either a comma-separated string (e.g. id1,id2) or an array. */
		scheduleIds?: Array<string>;
		/** Filter by shift statuses, as either a comma-separated string (e.g. planned,published) or an array. */
		statuses?: Array<'planned' | 'published' | 'cancelled' | 'deleted'>;
		/** The starting page for pagination. */
		page?: number;
		/** The number of items to be returned. */
		pageSize?: number;
	};
	'scheduling.schedulingListTimezones': {
		/** OData filter expression applied to the `name` field. Supported operators: `eq` (exact match), `ne` (exclude), `and` (combine clauses). Supported string functions: `contains`, `startswith`, `endswith` (all case-insensitive). Not supported: `or`, `not`, parenthesized grouping. Examples: `name eq… */
		filter?: string;
		/** Sorting options. Supported sort fields: `name` (alphabetical), `offset` (numeric UTC offset). Example: `name asc` or `offset desc` */
		sort?: string;
		/** The starting page for pagination. Defaults to 1. */
		page?: number;
		/** The number of items to be returned. Defaults to 100. */
		pageSize?: number;
	};
	'scheduling.schedulingPublishShifts': {
		/** Shift IDs to publish. */
		shiftIds: Array<string>;
	};
	'scheduling.schedulingUpdateSchedule': {
		/** The schedule UUID */
		id: string;
		/** The name of the schedule */
		name?: string;
		/** The ID of the location the schedule belongs to */
		locationId?: number;
		/** The timezone of the schedule. Required if location does not have a timezone. Error if location already has a timezone. */
		timezone?: string;
		/** The starting day of the week for the schedule */
		startOfWeek?: string;
		/** The threshold (in minutes) that an employee is allowed to clock in early to a shift on this schedule */
		earlyClockInThreshold?: number;
		/** The threshold (in minutes) after a shift starts before an employee is considered late clocking in */
		lateClockInThreshold?: number;
		/** The threshold (in minutes) before a shift ends within which an employee is considered to have clocked out early */
		earlyClockOutThreshold?: number;
		/** The threshold (in minutes) after a shift ends before an employee is considered to have clocked out late */
		lateClockOutThreshold?: number;
		/** User IDs of managers for this schedule */
		managerUserIds?: Array<number>;
		/** Employee IDs assigned to this schedule */
		employeeIds?: Array<number>;
		/** Whether a claim on a shift created under this schedule requires manager approval by default. Only applies at shift creation time; changing this value never affects existing shifts. */
		claimsRequireApprovalDefault?: boolean;
		/** Auto-publish lead time unit. Optional — omit to leave the existing value unchanged. After merging with the schedule's existing values, the resolved unit and autoPublishLeadTimeQuantity must both be null or both be non-null; a request that would leave the resolved pair partially set is invalid. */
		autoPublishLeadTimeUnit?: 'weeks' | 'days' | null;
		/** Auto-publish lead time quantity. Optional — omit to leave the existing value unchanged. After merging with the schedule's existing values, the resolved quantity and autoPublishLeadTimeUnit must both be null or both be non-null; a request that would leave the resolved pair partially set is… */
		autoPublishLeadTimeQuantity?: number | null;
	};
	'scheduling.schedulingUpdateShift': {
		/** The shift uuid */
		id: string;
		/** The name of the shift */
		name?: string | null;
		/** 6 character color hex code. */
		color?: string;
		/** The expected headcount for the shift. If null, has no restrictions. */
		capacity?: number | null;
		/** Whether employees can claim this shift. A claimable shift must have a capacity: a request that would leave the shift claimable with a null capacity is rejected with a 422. Not gated by any release toggle. */
		claimable?: boolean;
		/** Whether a claim on this shift requires manager approval. */
		claimsRequireApproval?: boolean;
		/** UTC timestamp of the start of the shift. */
		start?: string;
		/** UTC timestamp of the end of the shift. */
		end?: string;
		/** The timezone for the shift. */
		timezone?: string;
		/** The recurrence rule. Follows the iCalendar RFC 5545 RRULE syntax. */
		recurrenceRule?: string | null;
		/** How should recurrence edits be effective? Edits will not affect any realized shifts regardless of option. */
		recurrenceEditOption?: 'instance' | 'future' | 'all';
		/** The UTC start time for a recurring shift and the anchor point for the recurrence rule. */
		recurrenceDtstart?: string | null;
		/** The UTC end time for a recurring shift. */
		recurrenceDtend?: string | null;
		/** The UTC datetime when the recurrence series stops generating new occurrences (UNTIL in RRULE). */
		recurrenceUntil?: string | null;
		/** What employees are assigned to this shift? */
		employeeIds?: Array<number>;
		/** The pending changes that have not been published. Only accepts null to clear unpublished changes. */
		unpublishedChanges?: null;
		/** The `updatedAt` value last read for this shift. When provided, the update is rejected with a 409 if the shift has since changed. Omit to skip this check. */
		updatedAt?: string;
	};
	'scheduling.schedulingWithdrawShiftClaim': {
		/** The ID of the claim to withdraw. */
		claimId: string;
	};
	'timeOff.adjustTimeOffBalance': {
		/** The internal employee ID. */
		employeeId: number;
		/** The date the adjustment should be added in history. Should be in ISO8601 date format (YYYY-MM-DD). */
		date: string;
		/** The ID of the time off type to add a balance adjustment for. */
		timeOffTypeId: number;
		/** The number of hours/days to adjust the balance by. */
		amount: number;
		/** This is an optional note to show in history. */
		note?: string;
	};
	'timeOff.assignEmployeeTimeOffPolicy': {
		/** The employee ID. */
		employeeId: number;
		/** The id of the time off policy to assign. Must be an existing, non-deleted policy. */
		policyId: number;
		/** The date the assignment takes effect, in ISO 8601 format (YYYY-MM-DD). For accruing policies this is the accrual basis date. Must not precede the employee's hire date. Required for every policy type, including discretionary and manual policies. */
		effectiveDate: string;
	};
	'timeOff.assignTimeOffPolicies': {
		/** The internal employee ID of the employee whose time off policies are being assigned. */
		employeeId: number;
		body: Array<{
			/** The ID of the time off policy to assign. */
			timeOffPolicyId: number;
			/** The date accruals should start in YYYY-MM-DD format. To remove an existing assignment, use DELETE /api/v1/employees/{employeeId}/time-off/policies/{assignmentId}. */
			accrualStartDate: string | null;
		}>;
	};
	'timeOff.createTimeOffCategory': {
		/** The name of the time off category. Must be unique among the company's active categories. */
		name: string;
		/** The unit of measurement for the time off category. */
		unit: 'HOURS' | 'DAYS';
		/** The color for the category, as a six character hex code without a leading "#". Must be one of the supported category colors. Omit or send null to use the company color. */
		color?:
			| '4AADA4'
			| '56AFDD'
			| 'B185DA'
			| 'E8454D'
			| 'F96422'
			| 'EEF448'
			| '6A6A6A'
			| null;
		/** The icon for the category. Omit to use the default icon. */
		icon?: string | null;
		/** Whether time off in this category is paid. */
		paid?: boolean;
		/** Whether this category should be included in payroll. Only takes effect when the company has payroll with timecard auto sync enabled; otherwise the created category is not included in payroll. */
		includeInPayroll?: boolean;
	};
	'timeOff.createTimeOffHistory': {
		/** The internal employee ID. */
		employeeId: number;
		/** The date for the history item in YYYY-MM-DD format. */
		date: string;
		/** The type of history event. Defaults to `used` for the /history path and `override` for the /balance_adjustment path when omitted. */
		eventType?: 'used' | 'override';
		/** The ID of an approved time off request. Required when eventType is `used`. */
		timeOffRequestId?: number;
		/** The ID of the time off type. Required when eventType is `override`. */
		timeOffTypeId?: number;
		/** The number of hours/days to record. Required when eventType is `override`. */
		amount?: number;
		/** An optional note to show in history. */
		note?: string;
	};
	'timeOff.createTimeOffPolicy': {
		/** The name of the time off policy. Must be unique among the category's active policies. */
		name: string;
		/** The id of the time off category this policy belongs to. */
		categoryId: number;
		/** The type of the time off policy. */
		type: 'ACCRUING' | 'UNLIMITED' | 'MANUAL';
		/** The initial version of the policy, with its milestones inlined. Required for ACCRUING policies; must be omitted for UNLIMITED and MANUAL. */
		version?: BambooHRTimeOffCreatePolicyVersionV1Input | null;
	};
	'timeOff.createTimeOffRequest': {
		/** Set to `true` to include the `_links` block naming the state transitions available to the caller for this time off request. Also accepts `1`, `yes` and `on`. Omitted from the response by default. */
		returnActions?: boolean;
		/** The id of the employee the time off is requested for. */
		employeeId: number;
		/** The id of the time off category for the request. */
		categoryId: number;
		/** The date the time off starts, in ISO 8601 format (YYYY-MM-DD). */
		startDate: string;
		/** The date the time off ends (inclusive), in ISO 8601 format (YYYY-MM-DD). */
		endDate: string;
		/** An optional note from the requester. Maximum 1024 characters. */
		employeeNote?: string | null;
		/** The total amount of time off requested for the whole range, in the category's unit, with at most 2 decimal places. It is split evenly across the days from startDate to endDate (inclusive) that have default hours for the employee, the same days the request form prefills. Holidays and days with no… */
		amount?: number | null;
		/** The per-day amounts of time off requested, each within the request date range. Supply exactly one of 'amount' or 'dailyAmounts'. */
		dailyAmounts?: Array<BambooHRTimeOffRequestDailyAmountV1Input> | null;
	};
	'timeOff.createTimeOffRequestApproval': {
		/** The time off request ID. */
		id: number;
		/** Set to `true` to include the `_links` block naming the state transitions available to the caller for this time off request. Also accepts `1`, `yes` and `on`. Omitted from the response by default. */
		returnActions?: boolean;
		/** An optional note recorded on the request by the approver. Maximum 1024 characters. */
		managerNote?: string | null;
		/** When true, completes every remaining approval step instead of only the caller's. Requires authority to bypass the remaining approvers. */
		bypass?: boolean;
	};
	'timeOff.createTimeOffRequestCancellation': {
		/** The time off request ID. */
		id: number;
		/** Set to `true` to include the `_links` block naming the state transitions available to the caller for this time off request. Also accepts `1`, `yes` and `on`. Omitted from the response by default. */
		returnActions?: boolean;
	};
	'timeOff.createTimeOffRequestComment': {
		/** The time off request ID. */
		id: number;
		/** The comment text. Must not be empty or whitespace only. */
		comment: string;
	};
	'timeOff.createTimeOffRequestDenial': {
		/** The time off request ID. */
		id: number;
		/** Set to `true` to include the `_links` block naming the state transitions available to the caller for this time off request. Also accepts `1`, `yes` and `on`. Omitted from the response by default. */
		returnActions?: boolean;
		/** An optional note recorded on the request by the approver. Maximum 1024 characters. */
		managerNote?: string | null;
		/** Changes who may deny, not what denying does. A denial always discards the remaining approval steps, so the request ends in DENIED either way. When false the caller must be a current approver on the chain; when true the caller is instead authorized by permission to bypass the remaining approvers.… */
		bypass?: boolean;
	};
	'timeOff.createTimeOffRequestLegacy': {
		/** The internal employee ID of the employee for whom to create the time off request. */
		employeeId: string;
		/** The initial status of the request. */
		status: 'approved' | 'denied' | 'declined' | 'requested';
		/** Start date in YYYY-MM-DD format. */
		start: string;
		/** End date in YYYY-MM-DD format. Must be on or after the start date. */
		end: string;
		/** The ID of the time off type for this request. */
		timeOffTypeId: string;
		/** Total hours or days requested. Ignored when `dates` array is provided (sum of daily amounts is used instead). */
		amount?: number;
		/** The ID of a previous time off request to supersede. The previous request will be cancelled. */
		previousRequest?: string;
		/** Optional notes from the employee or manager. */
		notes?: Array<{
			/** Who the note is from. */
			from?: 'employee' | 'manager';
			/** The note text. */
			note?: string;
		}>;
		/** Optional per-day breakdown. When provided, the top-level `amount` is ignored and the sum of daily amounts is used. */
		dates?: Array<{
			/** Date in YYYY-MM-DD format. */
			ymd?: string;
			/** Hours or days for this date. */
			amount?: number;
		}>;
	};
	'timeOff.deleteTimeOffCategory': {
		/** The time off category ID. */
		id: number;
	};
	'timeOff.deleteTimeOffPolicy': {
		/** The time off policy ID. */
		id: number;
	};
	'timeOff.getTimeOffBalance': {
		/** This endpoint can produce either JSON or XML. */
		acceptHeaderParameter?: 'application/xml' | 'application/json';
		/** The date to calculate the time off balance as of, in YYYY-MM-DD format. Defaults to company today if not provided. Example: use a future date to project balance. */
		end?: string;
		/** Number of decimal places for balance and usedYearToDate values. Minimum 0, maximum 4. Defaults to 2. */
		precision?: number;
		/** The internal employee ID of the employee whose time off balances are returned. */
		employeeId: string;
	};
	'timeOff.getTimeOffCategory': {
		/** The time off category ID. */
		id: number;
	};
	'timeOff.getTimeOffPolicy': {
		/** The time off policy ID. */
		id: number;
	};
	'timeOff.getTimeOffRequest': {
		/** The time off request ID. */
		id: number;
		/** Set to `true` to include the `_links` block naming the state transitions available to the caller for this time off request. Also accepts `1`, `yes` and `on`. Omitted from the response by default. */
		returnActions?: boolean;
	};
	'timeOff.listEmployeeTimeOffPolicies': {
		/** The employee ID. */
		employeeId: number;
		/** OData filter expression applied to the employee's policy assignments. Supported operators: `eq` (equals, use `eq null` to match NULL), `ne` (not equals, use `ne null` to match NOT NULL), `lt` (less than), `le` (less than or equal), `gt` (greater than), `ge` (greater than or equal), `in` (value… */
		filter?: string;
		/** The page number to retrieve. Rejected when the resulting offset would exceed the largest supported integer. */
		page?: number;
		/** The number of items to return per page. */
		pageSize?: number;
	};
	'timeOff.listEmployeeTimeOffPoliciesV11': {
		/** The internal employee ID. */
		employeeId: string;
	};
	'timeOff.listTimeOffPolicies': {
		/** OData filter expression applied to time off policies. Supported operators: `eq` (equals, use `eq null` to match NULL), `ne` (not equals, use `ne null` to match NOT NULL), `lt` (less than), `le` (less than or equal), `gt` (greater than), `ge` (greater than or equal), `in` (value in list), `and`… */
		filter?: string;
		/** Sort the results by a property and direction, e.g. `name asc`. Sortable fields: `id`, `name`, `categoryId`, `type`, `createdAt`, `updatedAt`. */
		orderBy?: string;
		/** The page number to retrieve. */
		page?: number;
		/** The number of items to return per page. */
		pageSize?: number;
	};
	'timeOff.listTimeOffPoliciesLegacy': {
		/** This endpoint can produce either JSON or XML. */
		acceptHeaderParameter?: 'application/xml' | 'application/json';
	};
	'timeOff.listTimeOffPolicyVersions': {
		/** The time off policy ID. */
		id: number;
		/** OData filter expression applied to the policy's versions. Supported operators: `eq` (equals, use `eq null` to match NULL), `ne` (not equals, use `ne null` to match NOT NULL), `lt` (less than), `le` (less than or equal), `gt` (greater than), `ge` (greater than or equal), `in` (value in list),… */
		filter?: string;
		/** The page number to retrieve. Rejected when the resulting offset would exceed the largest supported integer. */
		page?: number;
		/** The number of items to return per page. */
		pageSize?: number;
	};
	'timeOff.listTimeOffRequestComments': {
		/** The time off request ID. */
		id: number;
	};
	'timeOff.listTimeOffRequests': {
		/** OData filter expression applied to time off requests. Supported operators: `eq` (equals, use `eq null` to match NULL), `ne` (not equals, use `ne null` to match NOT NULL), `lt` (less than), `le` (less than or equal), `gt` (greater than), `ge` (greater than or equal), `in` (value in list), `and`… */
		filter?: string;
		/** Sort the results by a property and direction, e.g. `requestedAt desc`. Defaults to `requestedAt desc`. */
		orderBy?: string;
		/** The page number to retrieve. */
		page?: number;
		/** The number of items to return per page. */
		pageSize?: number;
		/** Set to `true` to include the `_links` block naming the state transitions available to the caller for this time off request. Also accepts `1`, `yes` and `on`. Omitted from the response by default. */
		returnActions?: boolean;
	};
	'timeOff.listTimeOffRequestsLegacy': {
		/** This endpoint can produce either JSON or XML. */
		acceptHeaderParameter?: 'application/xml' | 'application/json';
		/** A particular request ID to limit the response to. */
		id?: string;
		/** Limit to requests the caller can `view`, requests they can `approve`, or only their own requests via `myRequests`. Defaults to `view`. */
		action?: 'view' | 'approve' | 'myRequests';
		/** A particular internal employee ID to limit the response to. */
		employeeId?: string;
		/** The left boundary of the search window, in YYYY-MM-DD format. Required unless `updatedSince` is supplied, and always required together with `end`. Returns any request whose end date falls on or after this date — i.e., requests that are still active at the start of your window. To find all… */
		start?: string;
		/** The right boundary of the search window, in YYYY-MM-DD format. Required unless `updatedSince` is supplied, and always required together with `start`. Returns any request whose start date falls on or before this date — i.e., requests that have begun by the end of your window. To find all requests… */
		end?: string;
		/** An inclusive lower bound on each request's `updated` timestamp, as an ISO 8601 date-time with a `Z` or numeric offset and no fractional seconds, for example `2026-01-05T13:45:00Z`. URL-encode a `+` offset as `%2B`. Use this to pick up retroactive changes that a `start`/`end` window alone cannot… */
		updatedSince?: string;
		/** A comma-separated list of time off type IDs to filter by. If omitted, requests of all types are included. */
		type?: string;
		/** A comma-separated list of request status values to filter by. Accepted values are approved, denied, superceded, requested, and canceled. If omitted, requests of all statuses are included. */
		status?: string;
		/** When set to any truthy value, omits the `notes` object from each request in the response. */
		excludeNote?: string;
	};
	'timeOff.listTimeOffTypes': {
		/** This endpoint can produce either JSON or XML. */
		acceptHeaderParameter?: 'application/xml' | 'application/json';
		/** Set to `request` to limit the results to time off types the authenticated employee can request. */
		mode?: 'request';
	};
	'timeOff.listWhosOut': {
		/** Inclusive start date (YYYY-MM-DD). Interpreted in the company timezone. */
		start: string;
		/** Inclusive end date (YYYY-MM-DD). Must be on or after start; the range may not exceed 366 days. */
		end: string;
		/** OData filter expression applied to who's out results. Supported operators: `eq` (equals), `in` (value in list), `and` (combine clauses). Filterable fields: `employeeId` (int), `department` (int), `division` (int), `location` (int). Examples: `employeeId eq 42`, `department in (10, 20) and… */
		filter?: string;
		/** When true, restrict to time off for the caller's direct reports. Callers with no direct reports receive an empty result. */
		directReportsOnly?: boolean;
		/** When true, embed a persons map of employee display data alongside results. */
		includePersons?: boolean;
		/** The page number to retrieve. */
		page?: number;
		/** The number of items to return per page. */
		pageSize?: number;
	};
	'timeOff.listWhosOutLegacy': {
		/** This endpoint can produce either JSON or XML. */
		acceptHeaderParameter?: 'application/xml' | 'application/json';
		/** Start date in YYYY-MM-DD format. Defaults to today. */
		start?: string;
		/** End date in YYYY-MM-DD format. Defaults to 14 days after the start date. */
		end?: string;
		/** Controls the Who's Out calendar filter. By default (parameter omitted), results are limited to the set of employees defined by the authenticated user's saved Who's Out calendar filter (the same filter applied to their in-app Who's Out view). A user with no filter configured sees all employees; a… */
		filter?: 'off';
	};
	'timeOff.unassignEmployeeTimeOffPolicy': {
		/** The employee ID. */
		employeeId: number;
		/** The policy assignment ID. */
		assignmentId: number;
	};
	'timeOff.updateEmployeeTimeOffPolicyAssignment': {
		/** The employee ID. */
		employeeId: number;
		/** The ID of the active policy assignment to update, as returned by the list endpoint. */
		assignmentId: number;
		/** The id of the time off policy to reassign the employee to. Must be an existing, non-deleted policy in the same time off category as the assignment being updated. The assignment keeps its effective date unless `effectiveDate` is supplied too, so the employee's history for the category is… */
		policyId?: number;
		/** The new date the assignment takes effect, in ISO 8601 format (YYYY-MM-DD). For accruing policies this is the accrual basis date. Must not precede the employee's hire date, and on an assignment that has already ended must not pass its end date. */
		effectiveDate?: string;
	};
	'timeOff.updateTimeOffCategory': {
		/** The time off category ID. */
		id: number;
		/** The name of the time off category. Must be unique among all of the company's categories, including disabled and deleted ones; a collision returns a 409 identifying the category that holds the name. */
		name?: string;
		/** The unit of measurement for the time off category. Changing this converts every existing balance, request, and history amount for the category, and requires `hoursPerDay`. */
		unit?: 'HOURS' | 'DAYS';
		/** The color for the category, as a six character hex code without a leading "#". Must be one of the supported category colors. Send null to use the company color. */
		color?:
			| '4AADA4'
			| '56AFDD'
			| 'B185DA'
			| 'E8454D'
			| 'F96422'
			| 'EEF448'
			| '6A6A6A'
			| null;
		/** The icon for the category. */
		icon?: string;
		/** Whether time off in this category is paid. */
		paid?: boolean;
		/** Whether this category should be included in payroll. Only takes effect when the company has payroll with timecard auto sync enabled. */
		includeInPayroll?: boolean;
		/** Whether the category is available for new time off requests. Setting this to false disables the category and also removes it from payroll. Disabling an already disabled category is a no-op. */
		enabled?: boolean;
		/** The number of hours in a work day, used to convert existing amounts when `unit` changes. Required when `unit` differs from the category's current unit, and ignored otherwise. */
		hoursPerDay?: number;
	};
	'timeOff.updateTimeOffPolicy': {
		/** The time off policy ID. */
		id: number;
		/** The policy name. Must be unique among active policies in the category. */
		name?: string;
		/** The complete replacement accrual schedule. Only valid for ACCRUING policies. */
		version?: BambooHRTimeOffCreatePolicyVersionV1Input;
	};
	'timeOff.updateTimeOffRequest': {
		/** The time off request ID. */
		id: number;
		/** Set to `true` to include the `_links` block naming the state transitions available to the caller for this time off request. Also accepts `1`, `yes` and `on`. Omitted from the response by default. */
		returnActions?: boolean;
		/** The id of the time off category for the request. */
		categoryId?: number;
		/** The date the time off starts, in ISO 8601 format (YYYY-MM-DD). */
		startDate?: string;
		/** The date the time off ends (inclusive), in ISO 8601 format (YYYY-MM-DD). */
		endDate?: string;
		/** A note from the requester. Pass null to clear it. Maximum 1024 characters. */
		employeeNote?: string | null;
		/** The per-day amounts of time off requested, each within the request date range. Replaces the existing breakdown entirely, and restates the total amount with it. Required whenever `startDate` or `endDate` changes. */
		dailyAmounts?: Array<BambooHRTimeOffRequestDailyAmountV1Input>;
	};
	'timeTracking.approveTimesheet': {
		/** ID of the timesheet to approve. */
		timesheetId: number;
		/** The timesheet's `hoursLastChangedAt` value as last fetched by the caller, in ISO 8601 UTC. This is specifically `hoursLastChangedAt`, not `updatedAt`: hours are stored separately, so the timesheet row's `updatedAt` may not move when hours change (and vice versa). The approval is rejected with… */
		lastChangedAt: string;
	};
	'timeTracking.bulkUpsertTimeTrackingEmployeeEnrollments': {
		/** Optional client-supplied key for safe retries. Replaying the same key with the same body and the same `atomic` mode returns the original response; reusing it with either changed is a conflict. */
		idempotencyKey?: string;
		/** When true, the whole batch is committed as a single transaction and any per-record failure returns 422 with nothing applied. Defaults to false, which keeps the successful records and silently drops the failing ones. */
		atomic?: boolean;
		body: Array<BambooHRTimeTrackingBulkUpsertEmployeeTimeTrackingDataRecordV1Input>;
	};
	'timeTracking.clockIn': {
		/** The employee to clock in. */
		employeeId: number;
		/** IANA timezone name for the clock-in. */
		timezone: string;
		/** Optional geolocation captured at clock-in. */
		clockInLocation?: Record<string, BambooHRJsonValue> | null;
	};
	'timeTracking.clockOut': {
		/** The employee to clock out. */
		employeeId: number;
		/** Optional geolocation captured at clock-out. */
		clockOutLocation?: Record<string, BambooHRJsonValue> | null;
	};
	'timeTracking.createClockEntry': {
		/** The employee the clock entry belongs to. */
		employeeId: number;
		/** Clock-in timestamp (ISO 8601). */
		start: string;
		/** Clock-out timestamp (ISO 8601). Must be after start and on the same calendar day as start in the given timezone; an end of exactly 00:00 the next day is rejected. */
		end: string;
		/** IANA timezone identifier the times are recorded under. */
		timezone: string;
		/** Free-text note attached to the entry. */
		note?: string | null;
		/** Project the time was logged against. */
		projectId?: number | null;
		/** Task within the project. */
		taskId?: number | null;
		/** Geolocation captured at clock-in. */
		clockInLocation?: BambooHRClockEntryClockEntryLocationInputV1Input | null;
		/** Geolocation captured at clock-out. */
		clockOutLocation?: BambooHRClockEntryClockEntryLocationInputV1Input | null;
	};
	'timeTracking.createHourEntry': {
		/** The employee who owns the entry. */
		employeeId: number;
		/** Calendar date the hours are attributed to. */
		date: string;
		/** Hours worked on this date. Must be greater than zero. */
		hours: number;
		/** Free-text note describing the work. */
		note?: string | null;
		/** Project the hours were logged against. */
		projectId?: number | null;
		/** Task within the project. */
		taskId?: number | null;
	};
	'timeTracking.createOrUpdateTimesheetClockEntries': {
		/** Array of clock entries */
		entries: Array<BambooHRClockEntrySchemaInput>;
	};
	'timeTracking.createOrUpdateTimesheetHourEntries': {
		/** Array of hour entries to add or update */
		hours: Array<BambooHRHourEntrySchemaInput>;
	};
	'timeTracking.createProjectTask': {
		/** The project ID. */
		projectId: string;
		/** Display name of the task. */
		name: string;
		/** Whether hours on this task are billable. Defaults to false when omitted. */
		billable?: boolean | null;
	};
	'timeTracking.createShiftDifferential': {
		name: string;
		/** Non-negative decimal string with at most two decimal places. */
		rate: string;
		rateType: 'AMOUNT' | 'PERCENT';
		/** If true, every time-tracked employee is assigned. Ignored when `employeeIds` is provided. */
		allowAllEmployees?: boolean;
		/** Specific internal employee IDs to assign. Minimum 1 entry required when provided. Takes precedence over `allowAllEmployees`. */
		employeeIds?: Array<number>;
		/** Time windows when this differential applies. Minimum 1 entry required. */
		times: Array<{
			startDay:
				| 'MONDAY'
				| 'TUESDAY'
				| 'WEDNESDAY'
				| 'THURSDAY'
				| 'FRIDAY'
				| 'SATURDAY'
				| 'SUNDAY';
			endDay:
				| 'MONDAY'
				| 'TUESDAY'
				| 'WEDNESDAY'
				| 'THURSDAY'
				| 'FRIDAY'
				| 'SATURDAY'
				| 'SUNDAY';
			start: string;
			end: string;
		}>;
	};
	'timeTracking.createTimeTrackingConfiguration': {
		/** Optional client-supplied key for safe retries (UUID recommended). Replaying the same key returns the original response; reusing it with a different body returns 409. */
		idempotencyKey?: string;
		/** The configuration name. Unique per company. */
		name: string;
		/** How time is logged. */
		timesheetType: 'CLOCK' | 'SINGLE' | 'MULTIPLE' | 'HOUR';
		/** Day of week the work week starts. */
		workWeekStartsOn:
			| 'SUNDAY'
			| 'MONDAY'
			| 'TUESDAY'
			| 'WEDNESDAY'
			| 'THURSDAY'
			| 'FRIDAY'
			| 'SATURDAY';
		/** Who approves timesheets. */
		approverType: 'REPORTS_TO' | 'SPECIFIC_PERSON';
		/** The user ID of the approver. Required when approverType is SPECIFIC_PERSON; must be omitted otherwise. */
		approverUserId?: number | null;
		/** Time of day by which timesheets must be approved, in 24-hour HH:MM format. */
		approvalCutoff: string;
		/** Number of days before the pay date the cutoff applies. */
		approvalCutoffDays: number;
		/** When scheduled employees can clock in. */
		clockInSchedulePolicy?: 'ANYTIME' | 'SHIFT_REQUIRED';
		/** When true, removes the time clock from bamboohr.com for employees in this configuration. */
		restrictWebClockActions?: boolean;
		/** When true, employees can log time using the BambooHR mobile app. */
		mobileEnabled?: boolean;
		/** When true, employee location is required when clocking in/out via mobile. Stored but has no effect while mobileEnabled is false. */
		geolocationEnabled?: boolean;
		/** When true, the overtime threshold fields are honored. When false, they must be omitted. */
		customOvertimeEnabled?: boolean;
		/** Daily overtime threshold in hours. Only allowed when customOvertimeEnabled is true. Decimal string with at most 2 decimals, at least 1 and less than 24. */
		overtimeDailyHours?: string | null;
		/** Daily double-overtime threshold in hours. Only allowed when customOvertimeEnabled is true. Decimal string with at most 2 decimals, at least 1 and less than 24. */
		overtimeDailyDoubleHours?: string | null;
		/** Weekly overtime threshold in hours. Only allowed when customOvertimeEnabled is true. Decimal string with at most 2 decimals, at least 1 and less than 169. */
		overtimeWeeklyHours?: string | null;
	};
	'timeTracking.createTimeTrackingImport': {
		/** The CSV of hours to import. Must have a `.csv` extension, be UTF-8 encoded without a byte order mark, and contain a header row plus at least one data row. */
		file: FileInput;
		/** JSON object mapping BambooHR field names to zero-indexed CSV column positions, for example `{"employeeNumber":0,"dateWorked":1,"rateType":3,"hoursWorked":4}`. Must include `employeeNumber`, `dateWorked`, `rateType`, and `hoursWorked`. Omit it to have the columns detected from the CSV header. */
		columnMapping?: string;
	};
	'timeTracking.createTimesheetClockInEntry': {
		/** The internal employee ID of the employee to clock in. */
		employeeId: number;
		/** ID of the time tracking project that should be associated with the timesheet entry. Required if taskId is specified. */
		projectId?: number | null;
		/** ID of the time tracking task that should be associated with the timesheet entry. */
		taskId?: number | null;
		/** The note that should be associated with the timesheet entry */
		note?: string | null;
		/** Date for the timesheet entry. Must be in YYYY-MM-DD format. */
		date?: string | null;
		/** The time for the clock in. In 24 hour format HH:MM */
		start?: string | null;
		/** The timezone associated with the clock in. */
		timezone?: string | null;
		/** ID of the break that should be associated with the timesheet entry. */
		breakId?: string | null;
		/** Whether this is an offline punch. When true, bypasses the shift schedule clock-in restriction. Intended for devices that store punches offline and sync later. */
		offline?: boolean;
	};
	'timeTracking.createTimesheetClockOutEntry': {
		/** The internal employee ID of the employee to clock out. */
		employeeId: number;
		/** Date for the timesheet entry. Must be in YYYY-MM-DD format. */
		date?: string;
		/** The time for the clock out. In 24 hour format HH:MM */
		end?: string;
		/** The timezone associated with the clock out. */
		timezone?: string;
	};
	'timeTracking.deleteClockEntry': {
		/** The clock entry ID. */
		id: number;
	};
	'timeTracking.deleteHourEntry': {
		/** The hour entry ID. */
		id: number;
	};
	'timeTracking.deleteProject': {
		/** The project ID. */
		id: number;
	};
	'timeTracking.deleteShiftDifferential': {
		/** The shift differential ID. */
		id: number;
	};
	'timeTracking.deleteTask': {
		/** The task ID. */
		id: number;
	};
	'timeTracking.deleteTimeTrackingConfiguration': {
		/** The time tracking configuration ID. */
		id: number;
	};
	'timeTracking.deleteTimeTrackingImport': {
		/** The import ID. */
		id: number;
	};
	'timeTracking.deleteTimeTrackingKiosk': {
		/** The time tracking kiosk ID. */
		id: string;
	};
	'timeTracking.deleteTimesheetClockEntriesViaPost': {
		/** Array of clock entry IDs to process */
		clockEntryIds: Array<number>;
	};
	'timeTracking.deleteTimesheetHourEntriesViaPost': {
		/** Array of hour entry IDs to process */
		hourEntryIds: Array<number>;
	};
	'timeTracking.executeTimeTrackingImport': {
		/** The import ID. */
		id: number;
	};
	'timeTracking.getClockEntry': {
		/** The clock entry ID. */
		id: number;
	};
	'timeTracking.getHourEntry': {
		/** The hour entry ID. */
		id: number;
	};
	'timeTracking.getProject': {
		/** The project ID. */
		id: number;
	};
	'timeTracking.getShiftDifferential': {
		/** The shift differential ID. */
		id: number;
	};
	'timeTracking.getTask': {
		/** The task ID. */
		id: number;
	};
	'timeTracking.getTimeTrackingConfiguration': {
		/** The configuration ID. */
		id: number;
	};
	'timeTracking.getTimeTrackingEmployeeEnrollment': {
		/** The employee ID. */
		employeeId: number;
	};
	'timeTracking.getTimeTrackingImport': {
		/** The import ID. */
		id: number;
	};
	'timeTracking.getTimeTrackingImportRow': {
		/** The import ID. */
		id: number;
		/** The import row ID. */
		rowId: number;
	};
	'timeTracking.getTimeTrackingKiosk': {
		/** The time tracking kiosk ID. */
		id: string;
	};
	'timeTracking.getTimeTrackingTimeClock': {
		/** The time tracking time clock ID. */
		id: string;
	};
	'timeTracking.getTimesheet': {
		/** The timesheet ID. */
		id: number;
	};
	'timeTracking.getTimesheetSummary': {
		/** The timesheet ID. */
		id: number;
	};
	'timeTracking.listClockEntries': {
		/** OData v4 filter expression. Supported operators: `eq`, `ge`, `le`, `and`. Filterable fields: `timesheetId`, `employeeId`, `start`, `end`. Examples: `employeeId eq 40342`, `start ge 2026-03-16T00:00:00Z and start le 2026-03-29T23:59:59Z`, `timesheetId eq 9001`. */
		filter?: string;
		/** Sort expression like `start desc` or `updatedAt asc`. Allowed fields: `start`, `end`, `updatedAt`. Defaults to `start desc`. */
		sort?: string;
		/** The page number to retrieve. Defaults to 1. */
		page?: number;
		/** The number of items per page. Defaults to 50, minimum 10, maximum 200. */
		pageSize?: number;
	};
	'timeTracking.listHourEntries': {
		/** OData v4 filter expression. Supported operators: `eq`, `ge`, `le`, `and`. Filterable fields: `timesheetId`, `employeeId`, `date`. Examples: `employeeId eq 40342`, `date ge 2025-01-01 and date le 2025-01-31`, `timesheetId eq 9001`. */
		filter?: string;
		/** Sort expression like `date desc` or `updatedAt asc`. Allowed fields: `date`, `updatedAt`. Defaults to `date desc`. */
		sort?: string;
		/** The page number to retrieve. Defaults to 1. */
		page?: number;
		/** The number of items per page. Defaults to 50, minimum 10, maximum 200. */
		pageSize?: number;
	};
	'timeTracking.listProjectTasks': {
		/** The project ID. */
		projectId: number;
		/** OData v4 filter expression. Filterable fields: `id`, `name`, `projectId`, `billable`, `createdAt`, `updatedAt`, `deletedAt`. An explicit `deletedAt` predicate overrides the default `statuses[]=active` filter. */
		filter?: string;
		/** Sort expression like `name asc, createdAt desc`. Allowed fields: `id`, `name`, `projectId`, `billable`, `createdAt`, `updatedAt`, `deletedAt`. */
		sort?: string;
		/** Statuses to include. Defaults to `active` (excludes deleted tasks). Use both values to include active and deleted tasks. */
		'statuses[]'?: Array<'active' | 'deleted'>;
		/** The page number to retrieve (1-indexed). */
		page?: number;
		/** The maximum number of items per page. */
		pageSize?: number;
	};
	'timeTracking.listProjects': {
		/** OData v4 filter expression. Filterable fields: `id`, `name`, `billable`, `includeInPayroll`, `allEmployeesAssigned`, `archived`, `createdAt`, `updatedAt`. */
		filter?: string;
		/** Sort expression like `name asc, createdAt desc`. Allowed fields: `name`, `createdAt`, `updatedAt`. */
		sort?: string;
		/** The starting page for pagination. Defaults to 1. */
		page?: number;
		/** The number of items per page. Defaults to 100, maximum 500. */
		pageSize?: number;
	};
	'timeTracking.listShiftDifferentials': {
		/** OData v4 filter expression. Filterable fields: `name`, `rate`, `rateType`, `archived`. */
		filter?: string;
		/** Sort expression like `name asc, createdAt desc`. Allowed fields: `name`, `createdAt`, `updatedAt`. */
		sort?: string;
		/** The starting page for pagination. Defaults to 1. */
		page?: number;
		/** The number of items per page. Defaults to 20, maximum 100. */
		pageSize?: number;
	};
	'timeTracking.listTimeTrackingConfigurations': {
		/** OData v4 filter expression. Filterable fields: `name`, `type`, `timesheetType`. Example: `type eq 'GROUP' and timesheetType eq 'CLOCK'`. */
		filter?: string;
		/** Sort expression like `name asc, createdAt desc`. Allowed fields: `name`, `createdAt`, `updatedAt`. */
		orderBy?: string;
		/** Comma-separated list of properties to return (sparse fieldsets). */
		select?: string;
		/** The page to return. Defaults to 1. */
		page?: number;
		/** The number of items per page. Defaults to 20, maximum 100. */
		pageSize?: number;
	};
	'timeTracking.listTimeTrackingEmployees': {
		/** OData v4 filter expression. Filterable fields: `enabled`, `configurationId`. Example: `enabled eq true and configurationId eq 3`. */
		filter?: string;
		/** Sort expression like `employeeId asc, createdAt desc`. Allowed fields: `employeeId`, `enabledOn`, `createdAt`, `updatedAt`. */
		orderBy?: string;
		/** Comma-separated list of properties to return (sparse fieldsets). */
		select?: string;
		/** The page to return. Defaults to 1. */
		page?: number;
		/** The number of items per page. Defaults to 20, minimum 10, maximum 100. */
		pageSize?: number;
	};
	'timeTracking.listTimeTrackingImportRows': {
		/** The import ID. */
		id: number;
		/** Set to `true` to return only the rows that failed validation. Defaults to `false`, which returns every row. */
		errorsOnly?: boolean;
		/** The page number to retrieve (1-indexed). */
		page?: number;
		/** The maximum number of items per page. */
		pageSize?: number;
	};
	'timeTracking.listTimeTrackingImports': {
		/** Restrict the results to one status. Omit to return both `DRAFT` and `COMPLETE` imports. */
		status?: 'DRAFT' | 'COMPLETE';
		/** The page number to retrieve (1-indexed). */
		page?: number;
		/** The maximum number of items per page. */
		pageSize?: number;
	};
	'timeTracking.listTimeTrackingKiosks': {
		/** OData v4 filter expression. Filterable fields: `name`, `lastUsed`, `createdAt`, `updatedAt`. Example: `name eq 'Front Desk Kiosk'`. */
		filter?: string;
		/** Sort expression like `name asc, createdAt desc`. Allowed fields: `name`, `lastUsed`, `createdAt`, `updatedAt`. Defaults to `name asc`. */
		orderBy?: string;
		/** Comma-separated list of properties to return (sparse fieldsets). */
		select?: string;
		/** The page to retrieve. Defaults to 1. */
		page?: number;
		/** The number of kiosks per page. Defaults to 20, minimum 10, maximum 100. */
		pageSize?: number;
	};
	'timeTracking.listTimeTrackingTimeClocks': {
		/** OData v4 filter expression. Filterable fields: `name`, `serialNumber`, `type`, `timezone`. Example: `type eq 'TIME_CLOCK'`. */
		filter?: string;
		/** Sort expression like `name asc, serialNumber desc`. Allowed fields: `name`, `serialNumber`, `type`, `timezone`. Defaults to `name asc`. */
		orderBy?: string;
		/** Comma-separated list of properties to return (sparse fieldsets). */
		select?: string;
		/** The page to retrieve. Defaults to 1. */
		page?: number;
		/** The number of time clocks per page. Defaults to 20, minimum 10, maximum 100. */
		pageSize?: number;
	};
	'timeTracking.listTimesheetEntries': {
		/** YYYY-MM-DD. Only show timesheet entries on/after the specified start date. Must be within the last 365 days. */
		start: string;
		/** YYYY-MM-DD. Only show timesheet entries on/before the specified end date. Must be within the last 365 days. */
		end: string;
		/** A comma-separated list of internal employee IDs. When specified, only entries that match these employee IDs are returned. When omitted, entries for all accessible employees are returned. */
		employeeIds?: string;
	};
	'timeTracking.listTimesheets': {
		/** OData-style filter expression. */
		filter?: string;
		/** Sort expression. Default: startDate desc. */
		sort?: string;
		/** Page number (1-based). */
		page?: number;
		/** Records per page (max 200). */
		pageSize?: number;
	};
	'timeTracking.updateClockEntry': {
		/** The clock entry ID. */
		id: number;
		/** Updated clock-in timestamp (ISO 8601). */
		start?: string;
		/** Updated clock-out timestamp (ISO 8601). Null while the entry is open. Combined with the stored or updated start and timezone, it must fall on the same calendar day as start; an end of exactly 00:00 the next day is rejected. */
		end?: string | null;
		/** Updated IANA timezone identifier. */
		timezone?: string;
		/** Updated free-text note. */
		note?: string | null;
		/** Updated project association. Null to clear. */
		projectId?: number | null;
		/** Updated task association. Null to clear. */
		taskId?: number | null;
		/** Updated geolocation captured at clock-in. Send null to clear. */
		clockInLocation?: Record<string, BambooHRJsonValue> | null;
		/** Updated geolocation captured at clock-out. Send null to clear. */
		clockOutLocation?: Record<string, BambooHRJsonValue> | null;
	};
	'timeTracking.updateHourEntry': {
		/** The hour entry ID. */
		id: number;
		/** Calendar date the hours are attributed to. Must fall inside an existing pay period for the entry's employee. */
		date?: string;
		/** Hours worked on this date. Must be greater than zero. */
		hours?: number;
		/** Free-text note describing the work. Pass null to clear. */
		note?: string | null;
		/** Project the hours were logged against. Pass null to clear. */
		projectId?: number | null;
		/** Task within the project. Pass null to clear. */
		taskId?: number | null;
	};
	'timeTracking.updateProject': {
		/** The project ID. */
		id: number;
		/** The name of the project. */
		name?: string;
		/** Whether or not the project is billable. */
		billable?: boolean;
		/** Whether hours logged to this project will show in payroll and payroll reports. */
		includeInPayroll?: boolean;
		/** Whether all time & attendance employees are assigned or not. */
		allEmployeesAssigned?: boolean;
		/** Whether or not the project is archived. */
		archived?: boolean;
		/** Array of employee IDs to assign to the project. Replaces the current assignment list when present; an empty array clears all assignments. */
		employeeIds?: Array<number>;
		/** Toggles whether time is logged directly to the project (false) or to specific tasks on the project (true). Setting to true requires the project to already have at least one active task; setting to false leaves existing tasks unchanged. */
		hasTasks?: boolean;
	};
	'timeTracking.updateShiftDifferential': {
		/** The shift differential ID. */
		id: number;
		name?: string;
		/** Non-negative decimal string with at most two decimal places. */
		rate?: string;
		rateType?: 'AMOUNT' | 'PERCENT';
		/** If true, every time-tracked employee is assigned. Ignored when `employeeIds` is provided. */
		allowAllEmployees?: boolean;
		/** Specific internal employee IDs to assign. Minimum 1 entry required when provided. Takes precedence over `allowAllEmployees`. */
		employeeIds?: Array<number>;
		/** Time windows when this differential applies. Replaces all existing time windows when provided. */
		times?: Array<{
			startDay:
				| 'MONDAY'
				| 'TUESDAY'
				| 'WEDNESDAY'
				| 'THURSDAY'
				| 'FRIDAY'
				| 'SATURDAY'
				| 'SUNDAY';
			endDay:
				| 'MONDAY'
				| 'TUESDAY'
				| 'WEDNESDAY'
				| 'THURSDAY'
				| 'FRIDAY'
				| 'SATURDAY'
				| 'SUNDAY';
			start: string;
			end: string;
		}>;
		/** When true, archives the shift differential. When false, unarchives it. */
		archived?: boolean;
	};
	'timeTracking.updateTask': {
		/** The task ID. */
		id: number;
		/** Display name of the task. */
		name?: string;
		/** Whether hours on this task are billable. */
		billable?: boolean;
	};
	'timeTracking.updateTimeTrackingConfiguration': {
		/** The time tracking configuration ID. */
		id: number;
		/** The configuration name. Unique per company. */
		name?: string;
		/** How time is logged. */
		timesheetType?: 'CLOCK' | 'SINGLE' | 'MULTIPLE' | 'HOUR';
		/** Day of week the work week starts. */
		workWeekStartsOn?:
			| 'SUNDAY'
			| 'MONDAY'
			| 'TUESDAY'
			| 'WEDNESDAY'
			| 'THURSDAY'
			| 'FRIDAY'
			| 'SATURDAY';
		/** Who approves timesheets. Moving away from SPECIFIC_PERSON clears approverUserId server-side. */
		approverType?: 'REPORTS_TO' | 'SPECIFIC_PERSON';
		/** The user ID of the approver. Required in the same body when setting approverType to SPECIFIC_PERSON; not allowed unless the approver is a specific person. */
		approverUserId?: number | null;
		/** Time of day by which timesheets must be approved, in 24-hour HH:MM format. */
		approvalCutoff?: string;
		/** Number of days before the pay date the cutoff applies. */
		approvalCutoffDays?: number;
		/** When scheduled employees can clock in. */
		clockInSchedulePolicy?: 'ANYTIME' | 'SHIFT_REQUIRED';
		/** When true, removes the time clock from bamboohr.com for employees in this configuration. */
		restrictWebClockActions?: boolean;
		/** When true, employees can log time using the BambooHR mobile app. */
		mobileEnabled?: boolean;
		/** When true, employee location is required when clocking in/out via mobile. Stored but has no effect while mobileEnabled is false. */
		geolocationEnabled?: boolean;
		/** When true, the overtime threshold fields are honored. Setting it to false clears all three thresholds server-side. */
		customOvertimeEnabled?: boolean;
		/** Daily overtime threshold in hours. Only allowed while customOvertimeEnabled is true. Decimal string with at most 2 decimals, at least 1 and less than 24. */
		overtimeDailyHours?: string | null;
		/** Daily double-overtime threshold in hours. Only allowed while customOvertimeEnabled is true. Decimal string with at most 2 decimals, at least 1 and less than 24. */
		overtimeDailyDoubleHours?: string | null;
		/** Weekly overtime threshold in hours. Only allowed while customOvertimeEnabled is true. Decimal string with at most 2 decimals, at least 1 and less than 169. */
		overtimeWeeklyHours?: string | null;
	};
	'timeTracking.updateTimeTrackingEmployeeEnrollment': {
		/** The employee ID. */
		employeeId: number;
		/** True to enable time tracking for the employee, false to disable it. Disabling retains the enrollment record for history. */
		enabled?: boolean;
		/** The configuration to enroll the employee in. Null falls back to the company's GLOBAL configuration. Cannot be sent in the same body that sets enabled to false. */
		configurationId?: number | null;
		/** Effective date for the enable, in YYYY-MM-DD format. Only honored while enabled is being set to true; defaults to today. */
		enabledOn?: string;
	};
	'timeTracking.updateTimeTrackingImportRow': {
		/** The import ID. */
		id: number;
		/** The import row ID. */
		rowId: number;
		/** Employee number the hours belong to. */
		employeeNumber?: string;
		/** Date the hours were worked, as `YYYY-MM-DD`. */
		dateWorked?: string;
		/** Hours worked, to at most four decimal places. */
		hoursWorked?: string;
		/** How the hours are paid. */
		rateType?: 'REGULAR' | 'OVERTIME' | 'DOUBLE_TIME';
		/** Hourly rate the hours are paid at. */
		payRate?: string | null;
		/** Pay code applied to the hours. */
		payCode?: string | null;
		/** Project the hours are tracked against. */
		projectName?: string | null;
		/** Task the hours are tracked against. */
		taskName?: string | null;
		/** Shift differential applied to the hours. */
		shiftDifferentialName?: string | null;
		/** Company holiday the hours are attributed to. */
		holidayName?: string | null;
		/** Hours that qualify for overtime. */
		qualifiedOvertimeHours?: string | null;
	};
	'timeTracking.updateTimeTrackingKiosk': {
		/** The time tracking kiosk ID. */
		id: string;
		/** The display name of the kiosk. Must be unique across active kiosks. */
		name: string;
	};
	'timeTracking.updateTimeTrackingTimeClock': {
		/** The time tracking time clock ID. */
		id: string;
		/** The name of the time clock. */
		name?: string;
		/** IANA timezone name the device records clock entries in. */
		timezone?: string;
	};
	'training.createEmployeeTrainingRecord': {
		/** The internal employee ID of the employee to add a training record to. */
		employeeId: number;
		/** Completed is a required field and must be in yyyy-mm-dd format. */
		completed: string;
		/** Optional cost for the training record. */
		cost?: {
			/** ISO 4217 currency code (e.g. 'USD'). */
			currency?: string;
			/** Monetary amount as a decimal string (e.g. '100.00'). */
			amount?: string;
		};
		/** Name of the training instructor. */
		instructor?: string;
		/** Number of hours for the training. */
		hours?: number;
		/** Credits earned for the training. */
		credits?: number;
		/** Optional notes about the training record. */
		notes?: string;
		/** This must be an existing training type ID. */
		type: number;
	};
	'training.createTrainingCategory': {
		/** Name of the new training category. */
		name: string;
	};
	'training.createTrainingType': {
		/** Name of the new training type. */
		name: string;
		/** The frequency is the (optional) amount of months between renewing trainings. Not valid if training are not renewable. */
		frequency?: number;
		/** Renewable is optional but if you are setting it to true you must pass a frequency which is the months between renewals. */
		renewable?: boolean;
		/** The category is optional and you can pass either a category id or a category name. */
		category?: {
			/** Category ID */
			id?: number;
			/** Category Name */
			name?: string;
		};
		/** Is this a required training? */
		required?: boolean;
		/** Number of days before the training is due for new hires. Not valid unless training is required. */
		dueFromHireDate?: number;
		/** Optional URL that can be included with a training. */
		linkUrl?: string;
		/** Description for the training. */
		description?: string;
		/** Allows all employees who can view the training to be able to mark it complete. */
		allowEmployeesToMarkComplete?: boolean;
	};
	'training.deleteEmployeeTrainingRecord': {
		/** The ID of the training record to delete. */
		employeeTrainingRecordId: number;
	};
	'training.deleteTrainingCategory': {
		/** The ID of the training category to delete. */
		trainingCategoryId: number;
	};
	'training.deleteTrainingType': {
		/** The ID of the training type to delete. */
		trainingTypeId: number;
	};
	'training.listEmployeeTrainings': {
		/** The internal employee ID of the employee to get a list of trainings for. */
		employeeId: number;
		/** Optional training type ID to filter records. Omitting this parameter returns all training records for the employee. */
		type?: number;
	};
	'training.listTrainingCategories': Record<string, never>;
	'training.listTrainingTypes': Record<string, never>;
	'training.updateEmployeeTrainingRecord': {
		/** The ID of the training record to update. */
		employeeTrainingRecordId: number;
		/** Completed is the only required field and must be in yyyy-mm-dd format. The other parameters are optional. */
		completed: string;
		/** Optional cost for the training record. */
		cost?: {
			/** ISO 4217 currency code (e.g. 'USD'). */
			currency?: string;
			/** Monetary amount as a decimal string (e.g. '100.00'). */
			amount?: string;
		};
		/** Name of the training instructor. */
		instructor?: string;
		/** Number of hours for the training. */
		hours?: number;
		/** Credits earned for the training. */
		credits?: number;
		/** Optional notes about the training record. */
		notes?: string;
	};
	'training.updateTrainingCategory': {
		/** The ID of the training category to update. */
		trainingCategoryId: number;
		/** Name of the training category. */
		name: string;
	};
	'training.updateTrainingType': {
		/** The ID of the training type to update. */
		trainingTypeId: number;
		/** Name of the training type. */
		name?: string;
		/** The frequency is the (optional) amount of months between renewing trainings. Not valid if training are not renewable. */
		frequency?: number;
		/** Renewable is optional but if you are setting it to true you must pass a frequency. */
		renewable?: boolean;
		/** Category is optional and passing an empty value will remove the category from the training type. Passing a name will assign the training type to the new training category. */
		category?: {
			/** Category ID */
			id?: number;
			/** Category Name */
			name?: string;
		};
		/** Is this a required training? */
		required?: boolean;
		/** Number of days before the training is due for new hires. Not valid unless training is required. */
		dueFromHireDate?: number;
		/** Optional URL that can be included with a training. */
		linkUrl?: string;
		/** Description for the training. */
		description?: string;
		/** Allows all employees who can view the training to be able to mark it complete. */
		allowEmployeesToMarkComplete?: boolean;
	};
	'webhooks.createWebhook': {
		/** The name of the webhook. */
		name: string;
		/** A list of fields to monitor. At least one field is required to be monitored if events is empty or contains employee_with_fields.updated or employee.updated. */
		monitorFields?: Array<string>;
		/** An object map of field ID or alias to the external name used in the webhook payload (e.g. `{"firstName": "First Name"}`). Omit or send an empty object to include no extra fields. */
		postFields?: Record<string, BambooHRJsonValue>;
		/** The url the webhook should send data to (must begin with https://). */
		url: string;
		/** The payload format the webhook uses. Required. */
		format: 'json' | 'form-encoded';
		/** If set to true, the company domain will be added to the webhook request header. */
		includeCompanyDomain?: boolean;
		/** Events that trigger this webhook. Defaults to ['employee_with_fields.updated', 'employee_with_fields.deleted', 'employee_with_fields.created'] if not specified. Cannot mix employee_with_fields events with employee events. */
		events?: Array<BambooHRWebhookEventTypeInput>;
	};
	'webhooks.deleteWebhook': {
		/** The webhook ID to delete. */
		id: number;
	};
	'webhooks.getPostFields': Record<string, never>;
	'webhooks.getWebhook': {
		/** The webhook ID to retrieve. */
		id: number;
	};
	'webhooks.listMonitorFields': Record<string, never>;
	'webhooks.listWebhookLogs': {
		/** The webhook ID to get logs about. */
		id: number;
	};
	'webhooks.listWebhooks': Record<string, never>;
	'webhooks.updateWebhook': {
		/** The webhook ID to update. */
		id: number;
		/** The name of the webhook. */
		name: string;
		/** A list of fields to monitor. At least one field is required to be monitored if events is empty or contains employee_with_fields.updated or employee.updated. */
		monitorFields?: Array<string>;
		/** An object map of field ID or alias to the external name used in the webhook payload (e.g. `{"firstName": "First Name"}`). Omit or send an empty object to include no extra fields. */
		postFields?: Record<string, BambooHRJsonValue>;
		/** The url the webhook should send data to (must begin with https://). */
		url: string;
		/** The payload format the webhook uses. Required. */
		format: 'json' | 'form-encoded';
		/** If set to true, the company domain will be added to the webhook request header. */
		includeCompanyDomain?: boolean;
		/** Events that trigger this webhook. Defaults to ['employee_with_fields.updated', 'employee_with_fields.deleted', 'employee_with_fields.created'] if not specified. Cannot mix employee_with_fields events with employee events. */
		events?: Array<BambooHRWebhookEventTypeInput>;
	};
};

export type BambooHROperationOutputs = {
	'accountInformation.getAllCurrencyTypes': Array<{
		/** Internal currency id */
		id?: number | null;
		/** ISO 4217-style currency code (e.g. USD, EUR) */
		code?: string | null;
		/** Human-readable currency name (HTML entities decoded in the response) */
		name?: string | null;
		/** Display symbol for the currency in UI */
		symbol?: string | null;
		/** Placement of the symbol relative to the amount: 0 = prefix, 1 = postfix (this is a numeric code, not a string label). */
		symbolPosition?: number | null;
	}>;
	'accountInformation.getCountriesOptions':
		| BambooHRCountriesResponseSchema
		| BambooHRCountrySchema;
	'accountInformation.getStatesByCountryId': BambooHRStateProvinceResponseSchema;
	'accountInformation.listTimezones': BambooHRPagedResponse & {
		/** Array of timezone resources for the current page */
		data?: Array<BambooHRTimezoneResource> | null;
	};
	'accountInformation.listUsers': Record<
		string,
		{
			/** The user ID. */
			id?: number | null;
			/** The ID of the employee record linked to this user. Always present in the JSON response; `0` when no employee record is associated. */
			employeeId?: number | null;
			/** First name. */
			firstName?: string | null;
			/** Last name. */
			lastName?: string | null;
			/** The user's email address. Resolved in priority order: work email, home email, account email. */
			email?: string | null;
			/** Account status. */
			status?: string | null;
			/** ISO 8601 timestamp of the most recent login. Omitted when the user has never logged in. */
			lastLogin?: string | null;
		}
	>;
	'applicantTracking.createApplicationComment': {
		/** The type of comment created, e.g. 'comment' */
		type?: string | null;
		/** The ID of the newly created comment */
		id?: number | null;
	};
	'applicantTracking.createCandidate': {
		/** Always 'success' on a successful request */
		result?: string | null;
		/** The ID of the newly created candidate */
		candidateId?: number | null;
	};
	'applicantTracking.createJobOpening': {
		/** Always 'success' on a successful request */
		result?: string | null;
		/** The ID of the newly created job opening */
		jobOpeningId?: string | null;
	};
	'applicantTracking.getApplicationDetails': {
		/** Application ID */
		id?: number | null;
		/** ISO 8601 datetime when the application was submitted */
		appliedDate?: string | null;
		status?: {
			/** Status ID */
			id?: number | null;
			/** Status name */
			label?: string | null;
			/** ISO 8601 datetime when status was last changed */
			dateChanged?: string | null;
			/** The user who last changed the status, or null if changed by the system */
			changedByUser?: Record<string, BambooHRJsonValue> | null;
		} | null;
		/** Applicant rating (1-5), or null if not yet rated */
		rating?: number | null;
		/** ID of the attached resume file, or null if not provided */
		resumeFileId?: number | null;
		/** ID of the attached cover letter file, or null if not provided */
		coverLetterFileId?: number | null;
		/** Total number of attachments on this application, or null */
		attachmentCount?: number | null;
		/** List of attachments on this application, or null if none exist */
		attachments?: Array<{
			/** Attachment ID */
			id?: number | null;
			/** Attachment file name */
			name?: string | null;
			/** URL to download the attachment */
			fileUrl?: string | null;
		}> | null;
		/** List of applications this applicant was moved to, or null if not moved */
		movedTo?: Array<Record<string, BambooHRJsonValue>> | null;
		/** List of applications this applicant was moved from, or null if not moved */
		movedFrom?: Array<Record<string, BambooHRJsonValue>> | null;
		/** Count of other job openings this applicant is also being considered for */
		alsoConsideredForCount?: number | null;
		/** Count of duplicate applications from this applicant */
		duplicateApplicationCount?: number | null;
		/** Name of the person who referred this applicant, or null */
		referredBy?: string | null;
		/** Applicant's desired salary, or null if not provided */
		desiredSalary?: string | null;
		/** Number of comments on this application */
		commentCount?: number | null;
		/** Number of emails sent for this application */
		emailCount?: number | null;
		/** Number of events associated with this application */
		eventCount?: number | null;
		/** List of custom application questions and the applicant's answers */
		questionsAndAnswers?: Array<{
			question?: {
				/** Question ID */
				id?: number | null;
				/** Question text */
				label?: string | null;
			} | null;
			answer?: {
				/** Answer ID */
				id?: number | null;
				/** Answer text */
				label?: string | null;
			} | null;
			/** Whether this answer has revision history */
			hasRevisions?: boolean | null;
			/** Whether this answer is archived */
			isArchived?: boolean | null;
			/** ISO 8601 datetime when the answer was archived, or null */
			archivedDate?: string | null;
			/** ISO 8601 datetime when the answer was last edited, or null */
			editedDate?: string | null;
			/** ISO 8601 datetime for the end date of the edit window, or null */
			editedEndDate?: string | null;
		}> | null;
		/** Free-text references provided by the applicant, or null */
		applicationReferences?: string | null;
		/** Information about the applicant */
		applicant?: {
			/** Applicant ID */
			id?: number | null;
			/** First name */
			firstName?: string | null;
			/** Last name */
			lastName?: string | null;
			/** Email address */
			email?: string | null;
			/** Phone number */
			phoneNumber?: string | null;
			/** URL to the applicant's avatar image, or null */
			avatar?: string | null;
			/** Source of the application (e.g. 'LinkedIn', 'Referral'), or null */
			source?: string | null;
			/** Applicant's Twitter/X username, or null */
			twitterUsername?: string | null;
			/** Applicant address */
			address?: Record<string, BambooHRJsonValue> | null;
			/** LinkedIn profile URL */
			linkedinUrl?: string | null;
			/** Personal website URL */
			websiteUrl?: string | null;
			/** Candidate's available start date (yyyy-mm-dd) */
			availableStartDate?: string | null;
			/** Applicant's education information */
			education?: Record<string, BambooHRJsonValue> | null;
		} | null;
		/** Information about the job position applied to */
		job?: {
			/** Job opening ID */
			id?: number | null;
			/** Job title */
			title?: {
				/** Title ID, or null if not set */
				id?: number | null;
				/** Title text */
				label?: string | null;
			} | null;
			/** The hiring lead for this job opening */
			hiringLead?: Record<string, BambooHRJsonValue> | null;
		} | null;
	};
	'applicantTracking.getApplications': {
		/** Indicates whether there are more pages of results available */
		paginationComplete?: boolean | null;
		/** URL to fetch the next page of results, or null if there are no more results */
		nextPageUrl?: string | null;
		/** List of application objects */
		applications?: Array<{
			/** Application ID */
			id?: number | null;
			/** ISO 8601 datetime when the application was submitted */
			appliedDate?: string | null;
			/** Current status of the application */
			status?: {
				/** Status ID */
				id?: number | null;
				/** Status name */
				label?: string | null;
			} | null;
			/** Candidate rating (1-5) or null if not rated */
			rating?: number | null;
			/** Information about the applicant */
			applicant?: {
				/** Applicant ID */
				id?: number | null;
				/** Applicant's first name */
				firstName?: string | null;
				/** Applicant's last name */
				lastName?: string | null;
				/** URL to applicant's avatar image, or null */
				avatar?: string | null;
				/** Applicant's email address */
				email?: string | null;
				/** Source of the application */
				source?: string | null;
			} | null;
			/** Information about the job position */
			job?: {
				/** Job position ID */
				id?: number | null;
				/** Job position title */
				title?: {
					/** Title ID, or null if not set */
					id?: number | null;
					/** Title text */
					label?: string | null;
				} | null;
			} | null;
		}> | null;
	};
	'applicantTracking.getHiringLeads': Array<{
		/** The internal employee ID to use as the `hiringLead` value in the Create Job Opening request */
		employeeId?: number | null;
		/** The employee's preferred full name */
		preferredFullName?: string | null;
	}>;
	'applicantTracking.getJobSummaries': Array<{
		/** Job opening ID */
		id?: number | null;
		/** Job title */
		title?: {
			/** Title ID, or null if not set */
			id?: number | null;
			/** Title text */
			label?: string | null;
		} | null;
		/** ISO 8601 datetime when the job opening was posted */
		postedDate?: string | null;
		/** Location information */
		location?: Record<string, BambooHRJsonValue> | null;
		/** Department information */
		department?: Record<string, BambooHRJsonValue> | null;
		/** Job opening status */
		status?: {
			/** Status ID */
			id?: number | null;
			/** Status name */
			label?: string | null;
		} | null;
		/** The hiring lead for this job opening */
		hiringLead?: Record<string, BambooHRJsonValue> | null;
		/** Number of applicants in 'New' status */
		newApplicantsCount?: number | null;
		/** Number of applicants in an active status */
		activeApplicantsCount?: number | null;
		/** Total number of applicants */
		totalApplicantsCount?: number | null;
		/** Public URL for the job posting, or null if not posted */
		postingUrl?: string | null;
	}>;
	'applicantTracking.getStatuses': Array<{
		/** Status ID */
		id?: string | null;
		/** Internal status code, or null for custom statuses */
		code?: string | null;
		/** Status display name */
		name?: string | null;
		/** Translated display name */
		translatedName?: string | null;
		/** Optional description of the status */
		description?: string | null;
		/** Whether the status is currently active and selectable */
		enabled?: boolean | null;
		/** Whether the status can be managed (edited/deleted) by the company */
		manageable?: boolean | null;
	}>;
	'applicantTracking.updateApplicantStatus': {
		/** Always 'positionApplicantStatus' */
		type?: string | null;
		/** The ID of the created status change record */
		id?: number | null;
	};
	'benefits.createEmployeeDependent': BambooHREmployeeDependentsResponse;
	'benefits.getEmployeeDependent': BambooHREmployeeDependentsResponse;
	'benefits.listBenefitCoverages': {
		/** Array of benefit coverage level objects. */
		'Benefit Coverages'?: Array<{
			/** The coverage level ID. */
			id?: string | null;
			/** The short display name for this coverage level (e.g. "Employee + Spouse"). */
			shortName?: string | null;
			/** An optional longer description of the coverage level. Null if not set. */
			description?: string | null;
			/** The display sort order for this coverage level. */
			sortOrder?: string | null;
			/** The benefit plan this coverage level belongs to, or null for company-wide coverage levels. */
			benefitPlanId?: string | null;
		}> | null;
	};
	'benefits.listBenefitDeductionTypes': Array<{
		/** The deduction type ID. Integer for leaf types (e.g. 1 for 401(k)); string slug for grouped parent types (e.g. "pretax_subtype"). */
		id?: (number | string) | null;
		/** The display name of the deduction type. */
		deductionTypeName?: string | null;
		/** The default payroll deduction code for this type. */
		defaultDeductionCode?: string | null;
		/** The benefit plan types this deduction type can be applied to (e.g. "health", "dental", "retirement"). */
		allowableBenefitTypes?: Array<string> | null;
		/** Whether this is a non-benefit deduction type (e.g. garnishments). */
		nonBenefitDeductionType?: boolean | null;
		/** Whether this deduction type can be collected via Trax Payroll. */
		canBeCollectedByTrax?: boolean | null;
		/** An optional additional description for display purposes. */
		additionalDescription?: string | null;
		/** Whether the annual maximum field should be hidden for this deduction type. */
		hideAnnualMax?: boolean | null;
		/** The managed deduction type identifier, if applicable. Null if not managed. */
		managedDeductionType?: string | null;
		/** Child deduction types grouped under this parent. Each entry has the same shape as a top-level deduction type. Empty array if this type has no sub-types. */
		subTypes?: Array<{
			/** The sub-type deduction type ID (always an integer). */
			id?: number | null;
			/** The display name of the sub-type. */
			deductionTypeName?: string | null;
			/** The default payroll deduction code for this sub-type. */
			defaultDeductionCode?: string | null;
			/** Benefit plan types this sub-type applies to. */
			allowableBenefitTypes?: Array<string> | null;
			/** Whether this is a non-benefit deduction type. */
			nonBenefitDeductionType?: boolean | null;
			/** Whether this sub-type can be collected via Trax Payroll. */
			canBeCollectedByTrax?: boolean | null;
			/** Additional description for display purposes. */
			additionalDescription?: string | null;
			/** Whether the annual maximum field should be hidden. */
			hideAnnualMax?: boolean | null;
			/** The managed deduction type identifier, if applicable. Null if not managed. */
			managedDeductionType?: string | null;
			/** Always an empty array for sub-types. */
			subTypes?: Array<Record<string, BambooHRJsonValue>> | null;
			/** Sub-type selection label. Empty string for leaf types. */
			subTypeText?: string | null;
			/** Informational note for this sub-type. */
			deductionNote?: string | null;
			/** URL for the deduction note link. */
			deductionNoteLink?: string | null;
			/** Display text for the deduction note link. */
			deductionNoteLinkText?: string | null;
		}> | null;
		/** A label or question displayed alongside sub-type selection (e.g. "Reportable on the W-2?"). Empty string for types without sub-types. */
		subTypeText?: string | null;
		/** An informational note to display to the user when configuring this deduction type. */
		deductionNote?: string | null;
		/** A URL for a "learn more" link associated with the deduction note. */
		deductionNoteLink?: string | null;
		/** The display text for the deduction note link. */
		deductionNoteLinkText?: string | null;
	}>;
	'benefits.listCompanyBenefits': {
		/** List of company benefit plan summaries. */
		companyBenefits?: Array<BambooHRCompanyBenefitSummary> | null;
	};
	'benefits.listEmployeeBenefits': {
		/** List of per-employee benefit enrollment records. */
		employeeBenefits?: Array<{
			/** The internal employee ID. */
			employeeId?: number | null;
			/** The employee's current pay frequency (e.g., 'semi-monthly', 'biweekly'), or null if no pay schedule is set. */
			payFrequency?: string | null;
			/** The employee's benefit plan enrollments, including both current and future scheduled changes. */
			employeeBenefit?: Array<{
				/** The ID of the company benefit plan. */
				companyBenefitId?: string | null;
				/** The name of the company benefit plan. */
				companyBenefitName?: string | null;
				/** The coverage level for this enrollment, or null if not applicable. */
				coverageLevel?: string | null;
				/** The date deductions end for this enrollment (YYYY-MM-DD), or null. */
				deductionEndDate?: string | null;
				/** The date deductions begin for this enrollment (YYYY-MM-DD), or null. */
				deductionStartDate?: string | null;
				/** The current or scheduled enrollment status. */
				enrollmentStatus?: string | null;
				/** The date the enrollment status takes effect (YYYY-MM-DD). */
				enrollmentStatusEffectiveDate?: string | null;
				/** ISO 4217 currency code for deduction amounts, or null if not applicable. */
				currencyCode?: string | null;
				/** The employee-paid deduction amount. */
				employeeAmount?: number | null;
				/** The unit for employeeAmount (e.g., '%', '$'). */
				employeeAmountType?: string | null;
				/** The basis for percent-based employee deductions (e.g., 'Gross'), or null. */
				employeePercentBasedOn?: string | null;
				/** The cap on employee deductions, or null if none. */
				employeeCapAmount?: number | null;
				/** The unit for employeeCapAmount, or null. */
				employeeCapAmountType?: string | null;
				/** The annual maximum employee contribution, or null if none. */
				employeeAnnualMax?: number | null;
				/** The employer-paid contribution amount. */
				companyAmount?: number | null;
				/** The unit for companyAmount (e.g., '%', '$'). */
				companyAmountType?: string | null;
				/** The basis for percent-based employer contributions (e.g., 'Gross'), or null. */
				companyPercentBasedOn?: string | null;
				/** The cap on employer contributions, or null if none. */
				companyCapAmount?: number | null;
				/** The unit for companyCapAmount, or null. */
				companyCapAmountType?: string | null;
				/** The annual maximum employer contribution, or null if none. */
				companyAnnualMax?: number | null;
				/** The number of deduction occurrences per year based on the employee's pay schedule. */
				occurrencesPerYear?: number | null;
			}> | null;
		}> | null;
	};
	'benefits.listEmployeeDependents': BambooHREmployeeDependentsResponse;
	'benefits.listMemberBenefitEvents': {
		/** List of member benefit event records, one entry per employee or dependent. */
		members?: Array<BambooHRMemberBenefitEvent> | null;
	};
	'benefits.listMemberBenefits': {
		data?: Array<{
			/** The member identifier. Formatted as "employee.{id}" for employees and "dependent.{id}" for dependents. */
			memberId?: string | null;
			/** The employee ID of the plan subscriber as a string. For dependent members, this is the ID of the employee they are enrolled under. */
			subscriberId?: string | null;
			plans?: Array<{
				/** The benefit plan ID. */
				planId?: string | null;
				dateRanges?: Array<{
					/** Start date of the enrollment period (YYYY-MM-DD). */
					startDate?: string | null;
					/** End date of the enrollment period (YYYY-MM-DD), or null if the enrollment has no calculated end date. */
					endDate?: string | null;
					/** The enrollment status for this date range. */
					status?: string | null;
				}> | null;
			}> | null;
		}> | null;
		meta?: {
			/** The current page number. */
			page?: number | null;
			/** The number of items per page. */
			pageSize?: number | null;
			/** Total number of pages available. */
			totalPages?: number | null;
			/** Total number of member records across all pages. */
			totalItems?: number | null;
		} | null;
		_links?: {
			next?: {
				/** URL for the next page of results. Points to the current page when already on the last page. */
				href?: string | null;
			} | null;
			prev?: {
				/** URL for the previous page of results. Points to page 1 when already on the first page. */
				href?: string | null;
			} | null;
		} | null;
	};
	'benefits.updateEmployeeDependent': BambooHREmployeeDependentsResponse;
	'calendarEvents.listCalendarEvents': {
		/** Array of calendar event resource objects. */
		data?: Array<
			| BambooHRCalendarTimeOffCalendarEventV1
			| BambooHRCalendarHolidayCalendarEventV1
			| BambooHRCalendarBirthdayCalendarEventV1
			| BambooHRCalendarAnniversaryCalendarEventV1
		> | null;
		/** Present only when includePersons=true. Map keyed by employee id. */
		persons?: Record<string, BambooHRCalendarCalendarEventPersonV1> | null;
		/** Pagination links. prev is omitted on the first page; next is omitted on the last page. */
		_links?: {
			/** Link object for the previous page. */
			prev?: {
				/** URL of the previous page, with the same query parameters. */
				href?: string | null;
			} | null;
			/** Link object for the next page. */
			next?: {
				/** URL of the next page, with the same query parameters. */
				href?: string | null;
			} | null;
		} | null;
		/** Pagination metadata. totalItems sums the four event sources within the requested range. */
		meta?: {
			/** The page number returned. */
			page?: number | null;
			/** The number of items per page. */
			pageSize?: number | null;
			/** The total number of pages. */
			totalPages?: number | null;
			/** The total number of events across all pages. */
			totalItems?: number | null;
		} | null;
	};
	'changeTracking.getChangedEmployeeIds': {
		/** The latest last-changed timestamp among the returned employees. */
		latest?: string | null;
		/** Map of employee IDs to change metadata for each changed employee. */
		employees?: Record<
			string,
			{
				/** The employee ID. */
				id?: string | null;
				/** The type of change: Inserted, Updated, or Deleted. */
				action?: string | null;
				/** ISO 8601 timestamp of the last change. */
				lastChanged?: string | null;
			}
		> | null;
	};
	'changeTracking.getChangedEmployeeTableData': {
		/** The requested table name. */
		table?: string | null;
		/** Map of employee IDs to changed table data for that employee. */
		employees?: Record<
			string,
			{
				/** ISO 8601 timestamp of the last change for this employee. */
				lastChanged?: string | null;
				/** The table rows for this employee. */
				rows?: Array<
					Record<
						string,
						| (
								| string
								| number
								| boolean
								| Array<(string | number | boolean) | null>
						  )
						| null
					>
				> | null;
			}
		> | null;
	};
	'companyFiles.createCompanyFileCategory': {
		/** BambooHR accepted the call; it answered with no body. */
		success: true;
	};
	'companyFiles.deleteCompanyFile': {
		/** BambooHR accepted the call; it answered with no body. */
		success: true;
	};
	'companyFiles.getCompanyFile': FileOutput;
	'companyFiles.listCompanyFiles': {
		/** List of company file categories. */
		categories?: Array<{
			/** Category ID. */
			id?: number | null;
			/** Category display name. */
			name?: string | null;
			/** Whether the requesting user can upload files to this category. */
			canUploadFiles?: string | null;
			/** Files visible to the requesting user in this category. */
			files?: Array<{
				/** File ID. */
				id?: number | null;
				/** File display name. */
				name?: string | null;
				/** Original uploaded filename including extension. */
				originalFileName?: string | null;
				/** File size in bytes. */
				size?: string | null;
				/** Timestamp of when the file was uploaded, in ISO 8601 format with UTC offset (e.g. `2025-02-11T22:30:07+0000`). */
				dateCreated?: string | null;
				/** Full name of the user who uploaded the file. */
				createdBy?: string | null;
				/** Whether the file is shared with all employees. */
				shareWithEmployees?: string | null;
				/** Whether the requesting user can rename this file. */
				canRenameFile?: string | null;
				/** Whether the requesting user can delete this file. */
				canDeleteFile?: string | null;
			}> | null;
		}> | null;
	};
	'companyFiles.updateCompanyFile': {
		/** BambooHR accepted the call; it answered with no body. */
		success: true;
	};
	'companyFiles.uploadCompanyFile': {
		/** BambooHR accepted the call; it answered with no body. */
		success: true;
	};
	'companyProfile.getCompanyProfileIntegrations': {
		/** List of installed integration identifiers. */
		integrations?: Array<string> | null;
	};
	'customReports.getReportById': BambooHRCustomReportResponse;
	'customReports.listReports': BambooHRReportsResponse;
	'datasets.getDataFromDataset': {
		/** Array of record objects. Each object contains a `fields` object whose keys are the requested field names. Values may be strings, numbers, booleans, arrays/objects, or null depending on the dataset field and value. */
		data?: Array<{
			fields?: Record<
				string,
				| (
						| string
						| number
						| boolean
						| Array<BambooHRJsonValue>
						| Record<string, BambooHRJsonValue>
				  )
				| null
			> | null;
		}> | null;
		/** Pagination navigation links. Contains `next` and/or `prev` URLs when applicable. */
		links?: {
			next?: string | null;
			prev?: string | null;
		} | null;
		/** Pagination metadata. */
		meta?: {
			page?: number | null;
			pageSize?: number | null;
			totalPages?: number | null;
			totalItems?: number | null;
		} | null;
	};
	'datasets.getFieldOptions': Record<
		string,
		Array<BambooHRFieldOptionsTransformer>
	>;
	'datasets.getFieldsFromDataset': BambooHRDatasetFieldsResponse;
	'datasets.listDatasets': {
		/** Array of available datasets */
		datasets?: Array<{
			/** Machine-readable dataset identifier, used as the datasetName path parameter in other Datasets endpoints. */
			name?: string | null;
			/** Human-readable display name for the dataset. */
			label?: string | null;
		}> | null;
	};
	'employeeFiles.createEmployeeFileCategory': {
		/** BambooHR accepted the call; it answered with no body. */
		success: true;
	};
	'employeeFiles.deleteEmployeeFile': {
		/** BambooHR accepted the call; it answered with no body. */
		success: true;
	};
	'employeeFiles.getEmployeeFile': FileOutput;
	'employeeFiles.listEmployeeFiles': {
		employee?: {
			/** Employee ID. */
			id?: number | null;
		} | null;
		categories?: Array<{
			/** Category ID. */
			id?: number | null;
			/** Category display name. */
			name?: string | null;
			/** Whether the caller can rename this category. */
			canRenameCategory?: string | null;
			/** Whether the caller can delete this category. */
			canDeleteCategory?: string | null;
			/** Whether the caller can upload files to this category. */
			canUploadFiles?: string | null;
			/** Whether to display the category when it has no files. */
			displayIfEmpty?: string | null;
			files?: Array<{
				/** File ID. */
				id?: number | null;
				/** File display name. */
				name?: string | null;
				/** Original uploaded filename. */
				originalFileName?: string | null;
				/** File size in bytes. */
				size?: number | null;
				/** UTC creation timestamp in ISO 8601 format (e.g. `2024-01-15T12:30:00+0000`). */
				dateCreated?: string | null;
				/** Full name of the user who uploaded the file. */
				createdBy?: string | null;
				/** Whether the file is shared with the employee. */
				shareWithEmployee?: string | null;
				/** Whether the caller can rename this file. */
				canRenameFile?: string | null;
				/** Whether the caller can delete this file. */
				canDeleteFile?: string | null;
				/** Whether the caller can toggle the share-with-employee setting. */
				canChangeShareWithEmployeeFieldValue?: string | null;
			}> | null;
		}> | null;
	};
	'employeeFiles.updateEmployeeFile': {
		/** BambooHR accepted the call; it answered with no body. */
		success: true;
	};
	'employeeFiles.uploadEmployeeFile': {
		/** BambooHR accepted the call; it answered with no body. */
		success: true;
	};
	'employeeTables.createTableRow': {
		/** BambooHR accepted the call; it answered with no body. */
		success: true;
	};
	'employeeTables.deleteEmployeeTableRow': BambooHRTableRowDeleteResponse;
	'employeeTables.getEmployeeTableData': Array<{
		/** The table row ID. */
		id?: string | null;
		/** The internal employee ID that owns this row. */
		employeeId?: string | null;
		/** A comment typed by a user. Present only on tables that have one, such as compensation or employment status. */
		comment?: string | null;
		/** Comments typed by a user. Present only on tables that have them, such as stock options or COVID records. */
		comments?: string | null;
		/** A note typed by a user. Present only on tables that have one, such as visas. */
		note?: string | null;
		/** Notes typed by a user. Present only on tables that have them, such as certifications or assets. */
		notes?: string | null;
		/** DMV violations typed by a user. Present only on the driver license table. */
		dmvViolations?: string | null;
		/** A grant type name typed by a user. Present only on the equity grants table. */
		customGrantTypeName?: string | null;
	}>;
	'employeeTables.updateTableRow': {
		/** BambooHR accepted the call; it answered with no body. */
		success: true;
	};
	'employees.billedStandardContractorIds': {
		employeeIds?: Array<number> | null;
		meta?: BambooHRCursorPagedResponseMetadata | null;
		/** Navigation links for API pagination */
		_links?: {
			self?: {
				href?: string | null;
			} | null;
			next?: {
				href?: string | null;
			} | null;
			prev?: {
				href?: string | null;
			} | null;
		} | null;
	};
	'employees.createEmployee': BambooHRGetEmployeeResponse;
	'employees.getCompanyInformation': {
		/** The legal name of the company. */
		legalName?: string | null;
		/** The display name of the company. */
		displayName?: string | null;
		/** The primary address of the company. */
		address?: {
			/** The first line of the address. */
			line1?: string | null;
			/** The second line of the address. May be an empty string. */
			line2?: string | null;
			/** The city. */
			city?: string | null;
			/** The state or province abbreviation. */
			state?: string | null;
			/** The ZIP or postal code. */
			zip?: string | null;
		} | null;
		/** The primary contact phone number of the company. */
		phone?: string | null;
		/** The company's BambooHR subdomain. */
		domain?: string | null;
		/** IANA timezone configured for the company. Null when the company has not set one. */
		timezone?: string | null;
	};
	'employees.getEmployee': BambooHRGetEmployeeResponse;
	'employees.getEmployeesDirectory': {
		/** Field definitions included in this response. Each entry describes one key that appears on every employee object. The set of fields is fixed by company directory configuration; the `canUploadPhoto` entry is always appended. */
		fields?: Array<{
			/** Field identifier; appears as a key on each employee object. */
			id?: string | null;
			/** Field data type. Observed values include `text`, `list`, `email`, `bool`, `url`, and `employee`. */
			type?: string | null;
			/** Human-readable field label. */
			name?: string | null;
		}> | null;
		/** One object per directory employee. Every object includes `id` (internal employee ID as a string) and `canUploadPhoto` (1 if the authenticated caller may upload a photo for this employee, 0 otherwise), plus one key per entry in `fields`. The exact key set varies with company directory… */
		employees?: Array<
			Record<string, (string | number | boolean) | null>
		> | null;
	};
	'employees.listEmployees': BambooHRGetEmployeesResponseObject;
	'employees.updateEmployee': BambooHRGetEmployeeResponse;
	'fieldMetadata.listFields': Array<{
		/** The field identifier. For subfields this is a dotted string (e.g., "4340.4"); for top-level fields it may be an integer. */
		id?: (string | number) | null;
		/** The display name of the field. */
		name?: string | null;
		/** The data type of the field (e.g., text, date, list, checkbox). */
		type?: string | null;
		/** The API alias for the field. Only present when the field has an alias. */
		alias?: string | null;
		/** Whether the field is deprecated and should no longer be used. Only present for deprecated fields. */
		deprecated?: boolean | null;
	}>;
	'fieldMetadata.listListFields': Array<BambooHRListFieldDetail>;
	'fieldMetadata.listTabularFields': Array<{
		/** The API alias for the table (e.g., jobInfo, compensation). */
		alias?: string | null;
		/** The fields in this table. */
		fields?: Array<{
			/** The field ID. */
			id?: number | null;
			/** The display name of the field. */
			name?: string | null;
			/** The API alias for the field within this table. */
			alias?: string | null;
			/** The data type of the field (e.g., text, date, list). */
			type?: string | null;
		}> | null;
	}>;
	'fieldMetadata.updateListFieldValues': BambooHRListFieldDetail;
	'goals.closeGoal': {
		goal?: BambooHRTransformedApiGoal | null;
	};
	'goals.createGoal': BambooHRTransformedApiEmployeeGoalDetails;
	'goals.createGoalComment': {
		/** The comment ID. */
		id?: string | null;
		/** The user ID of the comment author. */
		authorUserId?: number | null;
		/** ISO 8601 UTC timestamp when the comment was created. */
		createdAt?: string | null;
		/** The text content of the comment. */
		text?: string | null;
		/** Whether the authenticated caller can edit this comment. */
		canEdit?: boolean | null;
		/** Whether the authenticated caller can delete this comment. */
		canDelete?: boolean | null;
	};
	'goals.deleteGoal': {
		/** BambooHR accepted the call; it answered with no body. */
		success: true;
	};
	'goals.deleteGoalComment': {
		/** BambooHR accepted the call; it answered with no body. */
		success: true;
	};
	'goals.getAlignableGoalOptions': {
		/** Array of goals available as alignment targets for the employee. */
		alignsWithOptions?: Array<{
			/** The goal ID. */
			id?: string | null;
			/** The display title of the goal. */
			title?: string | null;
		}> | null;
	};
	'goals.getGoalAggregate': {
		goal?: BambooHRTransformedApiGoal | null;
		/** The selected user can align goals with other users. */
		canAlign?: boolean | null;
		/** The selected user can create a goal. */
		canCreateGoals?: boolean | null;
		/** All possible goals that this goal could be aligned with. */
		alignsWithOptions?: Array<{
			/** Id of the goal that the selected goal could be aligned with. */
			id?: number | null;
			/** Title of the goal that the selected goal could be aligned with. */
			title?: string | null;
		}> | null;
		/** Comments linked to selected goal. */
		comments?: Array<{
			/** Id of the comment. */
			id?: string | null;
			/** Id of the author of the comment. */
			authorUserId?: number | null;
			/** ISO 8601 UTC timestamp when the comment was created. */
			createdAt?: string | null;
			/** The actual text of the comment. */
			text?: string | null;
			/** Can the comment be edited. */
			canEdit?: boolean | null;
			/** Can the comment be deleted. */
			canDelete?: boolean | null;
		}> | null;
		/** A list of people with access to the goal. */
		persons?: Array<{
			/** The internal employee ID of this employee. */
			employeeId?: number | null;
			/** The user id of the person if applicable. */
			userId?: number | null;
			/** First name of the person. */
			displayFirstName?: string | null;
			/** Last name of the person. */
			lastName?: string | null;
			/** url of the user profile image. */
			photoUrl?: string | null;
		}> | null;
	};
	'goals.getGoalCreationPermission': {
		/** Whether the authenticated caller can create a goal for this employee. */
		canCreateGoals?: boolean | null;
	};
	'goals.getGoalsAggregate': {
		/** The selected user can align goals with other users. */
		canAlign?: boolean | null;
		/** The selected user can create a goal. */
		canCreateGoals?: boolean | null;
		filters?: BambooHRGoalFiltersV11 | null;
		/** The id of the current selected filter. */
		selectedFilter?: string | null;
		/** All goals in selected filter. */
		goals?: Array<BambooHRTransformedApiGoal> | null;
		/** A list of people with access to the goal. */
		persons?: Array<{
			/** The internal employee ID of this employee. */
			employeeId?: number | null;
			/** The user id of the person if applicable. */
			userId?: number | null;
			/** First name of the person. */
			displayFirstName?: string | null;
			/** Last name of the person. */
			lastName?: string | null;
			/** url of the user profile image. */
			photoUrl?: string | null;
		}> | null;
		/** A list of how many comments belong to each goal. */
		comments?: Array<{
			/** The goalId that the comments are linked to. */
			goalId?: string | null;
			/** How many comments are linked to the goal */
			commentCount?: number | null;
		}> | null;
	};
	'goals.getGoalsFilters': BambooHRGoalFiltersV11;
	'goals.listGoalComments': {
		/** Array of comment objects for the goal. */
		comments?: Array<{
			/** The comment ID. */
			id?: string | null;
			/** The user ID of the comment author. */
			authorUserId?: number | null;
			/** ISO 8601 UTC timestamp when the comment was created. */
			createdAt?: string | null;
			/** The text content of the comment. */
			text?: string | null;
			/** Whether the authenticated caller can edit this comment. */
			canEdit?: boolean | null;
			/** Whether the authenticated caller can delete this comment. */
			canDelete?: boolean | null;
		}> | null;
	};
	'goals.listGoalShareOptions': {
		/** List of employees with whom goals can be shared. */
		persons?: Array<BambooHRPersonInfoApiTransformer> | null;
	};
	'goals.listGoals': {
		/** All goals of the selected employee */
		goals?: Array<BambooHRTransformedApiGoal> | null;
	};
	'goals.reopenGoal': {
		goal?: BambooHRTransformedApiGoal | null;
	};
	'goals.updateGoalComment': {
		/** The comment ID. */
		id?: string | null;
		/** The user ID of the comment author. */
		authorUserId?: number | null;
		/** ISO 8601 UTC timestamp when the comment was created. */
		createdAt?: string | null;
		/** The text content of the comment. */
		text?: string | null;
		/** Whether the authenticated caller can edit this comment. */
		canEdit?: boolean | null;
		/** Whether the authenticated caller can delete this comment. */
		canDelete?: boolean | null;
	};
	'goals.updateGoalMilestoneProgress': BambooHRTransformedApiEmployeeGoalDetails;
	'goals.updateGoalProgress': BambooHRTransformedApiEmployeeGoalDetails;
	'goals.updateGoalSharing': {
		goal?: BambooHRTransformedApiGoal | null;
	};
	'holidays.bulkInsertCompanyHolidays': BambooHRHolidayBulkInsertCompanyHolidaysResponseV1;
	'holidays.createCompanyHoliday': BambooHRHolidayCompanyHolidayV1;
	'holidays.deleteCompanyHoliday': {
		/** BambooHR accepted the call; it answered with no body. */
		success: true;
	};
	'holidays.getCatalogHoliday': BambooHRGlobalHolidayGlobalHolidayV1;
	'holidays.getCompanyHoliday': BambooHRHolidayCompanyHolidayV1;
	'holidays.listCatalogHolidays': {
		/** Catalog holidays for the current page */
		data?: Array<BambooHRGlobalHolidayGlobalHolidayV1> | null;
		/** Pagination navigation links */
		_links?: {
			/** Link to the next page. Null on the last page. */
			next?: Record<string, BambooHRJsonValue> | null;
			/** Link to the previous page. Null on the first page. */
			prev?: Record<string, BambooHRJsonValue> | null;
		} | null;
		/** Pagination metadata */
		meta?: BambooHRPaginationMetaData | null;
	};
	'holidays.listCompanyHolidays': {
		/** The company holidays for the requested page. */
		data?: BambooHRHolidayCompanyHolidayCollectionV1 | null;
		/** Pagination metadata. */
		meta?: {
			page?: number | null;
			pageSize?: number | null;
			totalPages?: number | null;
			totalItems?: number | null;
		} | null;
		/** Pagination links. */
		_links?: {
			/** Link object for the previous page, or null when on the first page. */
			prev?: Record<string, BambooHRJsonValue> | null;
			/** Link object for the next page, or null when on the last page. */
			next?: Record<string, BambooHRJsonValue> | null;
		} | null;
	};
	'holidays.updateCompanyHoliday': BambooHRHolidayCompanyHolidayV1;
	'hours.createOrUpdateTimeTrackingHourRecords': BambooHRTimeTrackingBulkResponseSchema;
	'hours.createTimeTrackingHourRecord': BambooHRTimeTrackingIdResponseSchema;
	'hours.deleteTimeTrackingHourRecord': BambooHRTimeTrackingDeleteResponseSchema;
	'hours.getTimeTrackingRecord': BambooHRTimeTrackingRecordSchema;
	'hours.updateTimeTrackingRecord': BambooHRTimeTrackingIdResponseSchema;
	'mealRestBreaks.assignEmployeesToBreakPolicy': {
		/** BambooHR accepted the call; it answered with no body. */
		success: true;
	};
	'mealRestBreaks.createBreak': BambooHRTimeTrackingTimeTrackingBreakV1;
	'mealRestBreaks.createBreakPolicy': BambooHRTimeTrackingTimeTrackingBreakPolicyWithRelationsV1;
	'mealRestBreaks.deleteBreak': {
		/** BambooHR accepted the call; it answered with no body. */
		success: true;
	};
	'mealRestBreaks.deleteBreakPolicy': {
		/** BambooHR accepted the call; it answered with no body. */
		success: true;
	};
	'mealRestBreaks.getBreak': BambooHRTimeTrackingTimeTrackingBreakV1;
	'mealRestBreaks.getBreakPolicy': BambooHRTimeTrackingTimeTrackingBreakPolicyV1;
	'mealRestBreaks.getBreakPolicySuggestions': {
		suggestedPolicies?: Array<{
			id?: string | null;
			title?: string | null;
			description?: string | null;
			breaks?: Array<{
				name?: string | null;
				duration?: number | null;
				paid?: boolean | null;
				availabilityType?: string | null;
				availabilityMinHoursWorked?: number | null;
			}> | null;
		}> | null;
	};
	'mealRestBreaks.listBreakAssessments': BambooHRTimeTrackingOffsetPaginatedResponseDataV1 & {
		/** The break assessments */
		data?: BambooHRTimeTrackingTimeTrackingBreakAssessmentCollectionV1 | null;
	};
	'mealRestBreaks.listBreakPolicies': BambooHRTimeTrackingOffsetPaginatedResponseDataV1 & {
		/** The break policies */
		data?: BambooHRTimeTrackingTimeTrackingBreakPolicyCollectionV1 | null;
	};
	'mealRestBreaks.listBreakPolicyBreaks': BambooHRTimeTrackingOffsetPaginatedResponseDataV1 & {
		/** The breaks */
		data?: BambooHRTimeTrackingTimeTrackingBreakCollectionV1 | null;
	};
	'mealRestBreaks.listBreakPolicyEmployees': BambooHRTimeTrackingOffsetPaginatedResponseDataV1 & {
		/** The employees */
		data?: BambooHRTimeTrackingBreakPolicyEmployeeCollectionV1 | null;
	};
	'mealRestBreaks.listEmployeeBreakAvailabilities': BambooHRTimeTrackingTimeTrackingBreakAvailabilityCollectionV1;
	'mealRestBreaks.listEmployeeBreakPolicies': BambooHRTimeTrackingOffsetPaginatedResponseDataV1 & {
		/** The break policies */
		data?: BambooHRTimeTrackingTimeTrackingBreakPolicyCollectionV1 | null;
	};
	'mealRestBreaks.replaceBreaksForBreakPolicy': BambooHRTimeTrackingTimeTrackingBreakCollectionV1;
	'mealRestBreaks.setBreakPolicyEmployees': {
		/** BambooHR accepted the call; it answered with no body. */
		success: true;
	};
	'mealRestBreaks.syncBreakPolicy': BambooHRTimeTrackingTimeTrackingBreakPolicyWithRelationsV1;
	'mealRestBreaks.unassignEmployeesFromBreakPolicy': {
		/** BambooHR accepted the call; it answered with no body. */
		success: true;
	};
	'mealRestBreaks.updateBreak': BambooHRTimeTrackingTimeTrackingBreakV1;
	'mealRestBreaks.updateBreakPolicy': BambooHRTimeTrackingTimeTrackingBreakPolicyV1;
	'photos.getEmployeePhoto': {
		/** The actual MIME type of the underlying image (e.g. `image/jpeg`, `image/png`, `image/bmp`, `image/gif`, `image/tiff`). Use this to identify the format of the decoded bytes. */
		mimeType?: string | null;
		/** Base64-encoded image bytes. Decoding produces the same bytes returned by the binary variant of this endpoint. */
		fileBase64?: string | null;
	};
	'photos.uploadEmployeePhoto': {
		/** BambooHR accepted the call; it answered with no body. */
		success: true;
	};
	'scheduling.schedulingApproveShiftClaim': BambooHRSchedulingSchedulingShiftClaimV1;
	'scheduling.schedulingCreateSchedule': BambooHRSchedulingScheduleV1;
	'scheduling.schedulingCreateShift': BambooHRSchedulingSchedulingShiftV1;
	'scheduling.schedulingCreateShiftClaim': BambooHRSchedulingSchedulingShiftClaimV1;
	'scheduling.schedulingDeclineShiftClaim': BambooHRSchedulingSchedulingShiftClaimV1;
	'scheduling.schedulingDeleteSchedule': {
		/** BambooHR accepted the call; it answered with no body. */
		success: true;
	};
	'scheduling.schedulingDeleteShift': {
		/** BambooHR accepted the call; it answered with no body. */
		success: true;
	};
	'scheduling.schedulingEvaluateShiftClaims': BambooHRSchedulingSchedulingShiftClaimEvaluationBatchV1;
	'scheduling.schedulingGetSchedule': BambooHRSchedulingScheduleV1;
	'scheduling.schedulingGetShift': BambooHRSchedulingSchedulingShiftV1;
	'scheduling.schedulingListOpenShifts': {
		data?: BambooHRSchedulingSchedulingOpenShiftCollectionV1 | null;
		meta?: {
			/** Total number of open shifts matching the filter. */
			totalItems?: number | null;
			/** Current page number. */
			page?: number | null;
			/** Number of items per page. */
			pageSize?: number | null;
		} | null;
		_links?: {
			/** Link to the previous page. */
			prev?: {
				/** URL for the previous page, or null if on the first page. */
				href?: string | null;
			} | null;
			/** Link to the next page. */
			next?: {
				/** URL for the next page, or null if on the last page. */
				href?: string | null;
			} | null;
		} | null;
	};
	'scheduling.schedulingListSchedules': {
		/** Array of schedule resource objects */
		data?: Array<BambooHRSchedulingScheduleV1> | null;
		meta?: {
			/** Total number of schedules matching the filter. */
			totalItems?: number | null;
			/** Current page number. */
			page?: number | null;
			/** Number of items per page. */
			pageSize?: number | null;
		} | null;
		_links?: {
			/** Link to the previous page, or null if on the first page. */
			prev?: Record<string, BambooHRJsonValue> | null;
			/** Link to the next page, or null if on the last page. */
			next?: Record<string, BambooHRJsonValue> | null;
		} | null;
	};
	'scheduling.schedulingListShiftAssessments': {
		data?: BambooHRSchedulingSchedulingShiftAssessmentCollectionV1 | null;
		meta?: {
			/** Total number of shift assessments matching the filter. */
			totalItems?: number | null;
			/** Current page number. */
			page?: number | null;
			/** Number of items per page. */
			pageSize?: number | null;
		} | null;
		_links?: {
			/** Link to the previous page. */
			prev?: {
				/** URL for the previous page, or null if on the first page. */
				href?: string | null;
			} | null;
			/** Link to the next page. */
			next?: {
				/** URL for the next page, or null if on the last page. */
				href?: string | null;
			} | null;
		} | null;
	};
	'scheduling.schedulingListShiftClaims': {
		data?: BambooHRSchedulingSchedulingShiftClaimCollectionV1 | null;
		meta?: {
			/** Total number of claims the caller can see that match the filter. */
			totalItems?: number | null;
			/** Current page number. */
			page?: number | null;
			/** Number of items per page. */
			pageSize?: number | null;
		} | null;
		_links?: {
			/** Link to the previous page. */
			prev?: {
				/** URL for the previous page, or null if on the first page. */
				href?: string | null;
			} | null;
			/** Link to the next page. */
			next?: {
				/** URL for the next page, or null if on the last page. */
				href?: string | null;
			} | null;
		} | null;
	};
	'scheduling.schedulingListShifts': {
		/** Array of shifts */
		data?: Array<BambooHRSchedulingSchedulingShiftV1> | null;
		meta?: {
			/** Total number of shifts matching the filter. */
			totalItems?: number | null;
			/** Current page number. */
			page?: number | null;
			/** Number of items per page. */
			pageSize?: number | null;
		} | null;
		_links?: {
			/** Link to the previous page. */
			prev?: {
				/** URL for the previous page, or null if on the first page. */
				href?: string | null;
			} | null;
			/** Link to the next page. */
			next?: {
				/** URL for the next page, or null if on the last page. */
				href?: string | null;
			} | null;
		} | null;
	};
	'scheduling.schedulingListTimezones': {
		data?: Array<BambooHRSchedulingTimezoneV1> | null;
		meta?: {
			/** Total number of timezones matching the filter. */
			totalItems?: number | null;
			/** Current page number. */
			page?: number | null;
			/** Number of items per page. */
			pageSize?: number | null;
		} | null;
		_links?: {
			/** Link to the previous page, or null if on the first page. */
			prev?: Record<string, BambooHRJsonValue> | null;
			/** Link to the next page, or null if on the last page. */
			next?: Record<string, BambooHRJsonValue> | null;
		} | null;
	};
	'scheduling.schedulingPublishShifts': BambooHRSchedulingPublishShiftsResultV1;
	'scheduling.schedulingUpdateSchedule': BambooHRSchedulingScheduleV1;
	'scheduling.schedulingUpdateShift': BambooHRSchedulingSchedulingShiftV1;
	'scheduling.schedulingWithdrawShiftClaim': BambooHRSchedulingSchedulingShiftClaimV1;
	'timeOff.adjustTimeOffBalance': BambooHRJsonValue;
	'timeOff.assignEmployeeTimeOffPolicy': BambooHREmployeeTimeOffPolicyAssignmentWithSupersededV1;
	'timeOff.assignTimeOffPolicies': Array<{
		/** The ID of the assigned time off policy. */
		timeOffPolicyId?: number | null;
		/** The ID of the time off type. */
		timeOffTypeId?: number | null;
		/** The date accruals started in YYYY-MM-DD format. Null for manual and unlimited policy types. */
		accrualStartDate?: string | null;
	}>;
	'timeOff.createTimeOffCategory': BambooHRTimeOffCategoryV1;
	'timeOff.createTimeOffHistory': BambooHRJsonValue;
	'timeOff.createTimeOffPolicy': BambooHRTimeOffPolicyV1;
	'timeOff.createTimeOffRequest': BambooHRTimeOffRequestV1;
	'timeOff.createTimeOffRequestApproval': BambooHRTimeOffRequestV1;
	'timeOff.createTimeOffRequestCancellation': BambooHRTimeOffRequestV1;
	'timeOff.createTimeOffRequestComment': BambooHRTimeOffRequestCommentV1;
	'timeOff.createTimeOffRequestDenial': BambooHRTimeOffRequestV1;
	'timeOff.createTimeOffRequestLegacy': {
		/** The newly created time off request ID. Use this to chain follow-up operations such as approving, canceling, or superseding the request. */
		id?: number | null;
		/** The internal employee ID of the employee the request was created for. */
		employeeId?: number | null;
		/** The employee's full name. Only present when the employee record could be loaded. */
		name?: string | null;
		/** The start date of the request in YYYY-MM-DD format. */
		start?: string | null;
		/** The end date of the request in YYYY-MM-DD format. */
		end?: string | null;
		/** The date the request was created in YYYY-MM-DD format (company timezone). */
		created?: string | null;
		/** The current status of the request. */
		status?: {
			/** The current status value (e.g. `approved`, `denied`, `requested`). */
			status?: string | null;
			/** The date and time the status was last changed, formatted as `YYYY-MM-DD HH:MM:SS` in the company timezone. */
			lastChanged?: string | null;
			/** The user ID who last changed the status. */
			lastChangedByUserId?: number | null;
		} | null;
		/** The time off type for this request. Only present when the underlying time off type record could be loaded. */
		type?: {
			/** The time off type ID. */
			id?: number | null;
			/** The time off type name. */
			name?: string | null;
		} | null;
		/** The amount of time off requested. Only present when the underlying time off type record could be loaded. */
		amount?: {
			/** The unit of measurement. */
			unit?: string | null;
			/** The total amount requested. */
			amount?: number | null;
		} | null;
		/** A map of dates (YYYY-MM-DD) to daily amounts. Only present when daily details were attached to the request. */
		dates?: Record<string, number> | null;
		/** Notes from employee and/or manager. The object is always present; the `employee` and `manager` keys are each included only when a non-empty note was provided. */
		notes?: {
			/** Note from the employee. */
			employee?: string | null;
			/** Note from the manager. */
			manager?: string | null;
		} | null;
		/** Comments attached to the request. Always present; empty array when no comments exist. */
		comments?: Array<Record<string, BambooHRJsonValue>> | null;
		/** The approval chain for this request. Only present when the request has approvers. */
		approvers?: Array<BambooHREmployeeTimeOffRequestApproverResponse> | null;
		/** Actions the current user can perform on this request. Only present when PTO action permissions are available. Keys are restricted to `view`, `edit`, `cancel`, `approve`, `deny`, `bypass`; values are booleans. */
		actions?: Record<string, boolean> | null;
		/** Other existing time off requests whose date ranges overlap this request. Only present when overlap data was loaded with the request. */
		overlappingRequests?: Array<Record<string, BambooHRJsonValue>> | null;
		/** The policy type backing this request (e.g. accruing, manual, unlimited). */
		policyType?: string | null;
		/** Amount of this time off type the employee has used year-to-date as of the request date. */
		usedYearToDate?: number | null;
		/** The employee's balance for this time off type on the date of the request. */
		balanceOnDateOfRequest?: number | null;
	};
	'timeOff.deleteTimeOffCategory': {
		/** BambooHR accepted the call; it answered with no body. */
		success: true;
	};
	'timeOff.deleteTimeOffPolicy': {
		/** BambooHR accepted the call; it answered with no body. */
		success: true;
	};
	'timeOff.getTimeOffBalance': Array<{
		/** The ID of the time off type. */
		timeOffType?: string | null;
		/** The name of the time off type. */
		name?: string | null;
		/** The unit of measurement for the balance (e.g. 'hours' or 'days'). */
		units?: string | null;
		/** The calculated time off balance as of the specified date, rounded using `precision`. */
		balance?: string | null;
		/** The date the balance was calculated as of, in YYYY-MM-DD format. */
		end?: string | null;
		/** The type of time off policy assigned to the employee for this time off type. */
		policyType?: string | null;
		/** The amount of time off used year-to-date as of the specified date, rounded using `precision`. */
		usedYearToDate?: string | null;
	}>;
	'timeOff.getTimeOffCategory': BambooHRTimeOffCategoryV1;
	'timeOff.getTimeOffPolicy': BambooHRTimeOffPolicyV1;
	'timeOff.getTimeOffRequest': BambooHRTimeOffRequestV1;
	'timeOff.listEmployeeTimeOffPolicies': {
		/** Array of employee time off policy assignment resource objects */
		data?: BambooHREmployeeTimeOffPolicyAssignmentCollectionV1 | null;
		meta?: {
			page?: number | null;
			pageSize?: number | null;
			totalPages?: number | null;
			totalItems?: number | null;
		} | null;
		/** Pagination links. `prev` is absent on the first page and `next` is absent on the last; neither is ever null. */
		_links?: {
			prev?: {
				href?: string | null;
			} | null;
			next?: {
				href?: string | null;
			} | null;
		} | null;
	};
	'timeOff.listEmployeeTimeOffPoliciesV11': Array<{
		/** The ID of the assigned time off policy. */
		timeOffPolicyId?: string | null;
		/** The ID of the time off type. */
		timeOffTypeId?: number | null;
		/** The date accruals started in YYYY-MM-DD format. Null for manual and unlimited policy types. */
		accrualStartDate?: string | null;
	}>;
	'timeOff.listTimeOffPolicies': {
		/** Array of time off policy resource objects */
		data?: BambooHRTimeOffPolicyCollectionV1 | null;
		meta?: {
			page?: number | null;
			pageSize?: number | null;
			totalPages?: number | null;
			totalItems?: number | null;
		} | null;
		/** Pagination links. `prev` is absent on the first page and `next` is absent on the last; neither is ever null. */
		_links?: {
			prev?: {
				href?: string | null;
			} | null;
			next?: {
				href?: string | null;
			} | null;
		} | null;
	};
	'timeOff.listTimeOffPoliciesLegacy': Array<{
		/** The policy ID. */
		id?: number | null;
		/** The ID of the time off type this policy belongs to. */
		timeOffTypeId?: number | null;
		/** The policy name. */
		name?: string | null;
		/** Deprecated. Always null. */
		effectiveDate?: string | null;
		/** The policy type. */
		type?: string | null;
	}>;
	'timeOff.listTimeOffPolicyVersions': {
		/** Array of time off policy version resource objects */
		data?: BambooHRTimeOffPolicyVersionCollectionV1 | null;
		meta?: {
			page?: number | null;
			pageSize?: number | null;
			totalPages?: number | null;
			totalItems?: number | null;
		} | null;
		/** Pagination links. `prev` is absent on the first page and `next` is absent on the last; neither is ever null. */
		_links?: {
			prev?: {
				href?: string | null;
			} | null;
			next?: {
				href?: string | null;
			} | null;
		} | null;
	};
	'timeOff.listTimeOffRequestComments': {
		data?: Array<BambooHRTimeOffRequestCommentV1> | null;
	};
	'timeOff.listTimeOffRequests': {
		/** Array of time off request resource objects */
		data?: BambooHRTimeOffRequestCollectionV1 | null;
		meta?: {
			page?: number | null;
			pageSize?: number | null;
			totalPages?: number | null;
			totalItems?: number | null;
		} | null;
		_links?: {
			prev?: Record<string, BambooHRJsonValue> | null;
			next?: Record<string, BambooHRJsonValue> | null;
		} | null;
	};
	'timeOff.listTimeOffRequestsLegacy': Array<{
		/** The time off request ID. */
		id?: string | null;
		/** The internal employee ID. */
		employeeId?: string | null;
		/** The employee's full name. */
		name?: string | null;
		/** The start date of the request in YYYY-MM-DD format. */
		start?: string | null;
		/** The end date of the request in YYYY-MM-DD format. */
		end?: string | null;
		/** The date the request was created in YYYY-MM-DD format (company timezone). */
		created?: string | null;
		/** When the request was created or last changed, as an ISO 8601 UTC date-time, for example `2026-01-05T20:45:00Z`. The same instant as `status.lastChanged`, which reports only the date in the company timezone. This is the value `updatedSince` filters on. `null` only for legacy records with no… */
		updated?: string | null;
		/** The current status of the request. */
		status?: {
			/** The date the status was last changed (company timezone). */
			lastChanged?: string | null;
			/** The user ID who last changed the status. */
			lastChangedByUserId?: string | null;
			/** The current status value. */
			status?: string | null;
		} | null;
		/** The time off type for this request. */
		type?: {
			/** The time off type ID. */
			id?: string | null;
			/** The time off type name. */
			name?: string | null;
			/** The icon name for the time off type. */
			icon?: string | null;
		} | null;
		/** The amount of time off requested. */
		amount?: {
			/** The unit of measurement. */
			unit?: string | null;
			/** The total amount requested. */
			amount?: number | null;
		} | null;
		/** Actions the current user can perform on this request. */
		actions?: {
			/** Whether the user can view this request. */
			view?: boolean | null;
			/** Whether the user can edit this request. */
			edit?: boolean | null;
			/** Whether the user can cancel this request. */
			cancel?: boolean | null;
			/** Whether the user can approve this request. */
			approve?: boolean | null;
			/** Whether the user can deny this request. */
			deny?: boolean | null;
			/** Whether the user can bypass the approval workflow. */
			bypass?: boolean | null;
		} | null;
		/** A map of dates (YYYY-MM-DD) to daily amounts. */
		dates?: Record<string, number> | null;
		/** Notes from employee and/or manager. Omitted when `excludeNote` is set. */
		notes?: {
			/** Note from the employee. */
			employee?: string | null;
			/** Note from the manager. */
			manager?: string | null;
		} | null;
	}>;
	'timeOff.listTimeOffTypes': {
		timeOffTypes?: Array<{
			/** Time off type ID */
			id?: string | null;
			/** Time off type name */
			name?: string | null;
			/** Units for time off */
			units?: string | null;
			/** Hex color code */
			color?: string | null;
			/** Icon identifier for the time off type */
			icon?: string | null;
			/** Source of the time off type */
			source?: string | null;
		}> | null;
		defaultHours?: Array<{
			/** Day of week */
			name?: string | null;
			/** Default hours for the day. Returned as a stringified decimal value. */
			amount?: string | null;
		}> | null;
	};
	'timeOff.listWhosOut': {
		data?: BambooHRWhosOutCollectionV1 | null;
		/** Employee display data keyed by employee id. Present only when includePersons=true. */
		persons?: Record<string, BambooHRWhosOutPersonV1> | null;
		_links?: {
			/** Link object for the previous page. Omitted when there is no previous page. */
			prev?: {
				href?: string | null;
			} | null;
			/** Link object for the next page. Omitted when there is no next page. */
			next?: {
				href?: string | null;
			} | null;
		} | null;
		meta?: {
			page?: number | null;
			pageSize?: number | null;
			totalPages?: number | null;
			totalItems?: number | null;
		} | null;
	};
	'timeOff.listWhosOutLegacy': Array<{
		/** The time off request ID or holiday ID. */
		id?: number | null;
		/** Whether this entry is a time off request or a company holiday. Entries have two shapes depending on `type`: `timeOff` entries include `employeeId` and `name` (the employee's name); `holiday` entries include only `name` (the holiday name) and omit `employeeId`. Always check `type` before… */
		type?: string | null;
		/** The internal employee ID. Only present for `timeOff` entries; omitted for `holiday` entries. */
		employeeId?: number | null;
		/** For `timeOff` entries, the employee's name. For `holiday` entries, the holiday's name. */
		name?: string | null;
		/** Start date in YYYY-MM-DD format. */
		start?: string | null;
		/** End date in YYYY-MM-DD format. */
		end?: string | null;
	}>;
	'timeOff.unassignEmployeeTimeOffPolicy': {
		/** BambooHR accepted the call; it answered with no body. */
		success: true;
	};
	'timeOff.updateEmployeeTimeOffPolicyAssignment': BambooHREmployeeTimeOffPolicyAssignmentWithSupersededV1;
	'timeOff.updateTimeOffCategory': BambooHRTimeOffCategoryV1;
	'timeOff.updateTimeOffPolicy': BambooHRTimeOffPolicyV1;
	'timeOff.updateTimeOffRequest': BambooHRTimeOffRequestV1;
	'timeTracking.approveTimesheet': BambooHRTimeTrackingTimesheetV1;
	'timeTracking.bulkUpsertTimeTrackingEmployeeEnrollments': BambooHRTimeTrackingBulkUpsertEmployeeTimeTrackingDataAcceptedV1;
	'timeTracking.clockIn': BambooHRTimeTrackingClockEntryV1;
	'timeTracking.clockOut': BambooHRTimeTrackingClockEntryV1;
	'timeTracking.createClockEntry': BambooHRTimeTrackingClockEntryV1;
	'timeTracking.createHourEntry': BambooHRTimeTrackingHourEntryV1;
	'timeTracking.createOrUpdateTimesheetClockEntries': BambooHRTimesheetEntryInfoCollectionApiTransformer;
	'timeTracking.createOrUpdateTimesheetHourEntries': BambooHRTimesheetEntryInfoCollectionApiTransformer;
	'timeTracking.createProjectTask': BambooHRProjectTimeTrackingTaskV1;
	'timeTracking.createShiftDifferential': BambooHRShiftDifferentialTimeTrackingShiftDifferentialV1;
	'timeTracking.createTimeTrackingConfiguration': BambooHRTimeTrackingTimeTrackingConfigurationV1;
	'timeTracking.createTimeTrackingImport': BambooHRTimeTrackingTimeTrackingImportV1;
	'timeTracking.createTimesheetClockInEntry': BambooHRTimesheetEntryInfoApiTransformer;
	'timeTracking.createTimesheetClockOutEntry': BambooHRTimesheetEntryInfoApiTransformer;
	'timeTracking.deleteClockEntry': {
		/** BambooHR accepted the call; it answered with no body. */
		success: true;
	};
	'timeTracking.deleteHourEntry': {
		/** BambooHR accepted the call; it answered with no body. */
		success: true;
	};
	'timeTracking.deleteProject': {
		/** BambooHR accepted the call; it answered with no body. */
		success: true;
	};
	'timeTracking.deleteShiftDifferential': {
		/** BambooHR accepted the call; it answered with no body. */
		success: true;
	};
	'timeTracking.deleteTask': {
		/** BambooHR accepted the call; it answered with no body. */
		success: true;
	};
	'timeTracking.deleteTimeTrackingConfiguration': {
		/** BambooHR accepted the call; it answered with no body. */
		success: true;
	};
	'timeTracking.deleteTimeTrackingImport': {
		/** BambooHR accepted the call; it answered with no body. */
		success: true;
	};
	'timeTracking.deleteTimeTrackingKiosk': {
		/** BambooHR accepted the call; it answered with no body. */
		success: true;
	};
	'timeTracking.deleteTimesheetClockEntriesViaPost': {
		/** BambooHR accepted the call; it answered with no body. */
		success: true;
	};
	'timeTracking.deleteTimesheetHourEntriesViaPost': {
		/** BambooHR accepted the call; it answered with no body. */
		success: true;
	};
	'timeTracking.executeTimeTrackingImport': BambooHRTimeTrackingTimeTrackingImportV1;
	'timeTracking.getClockEntry': BambooHRTimeTrackingClockEntryV1;
	'timeTracking.getHourEntry': BambooHRTimeTrackingHourEntryV1;
	'timeTracking.getProject': BambooHRProjectTimeTrackingProjectV1;
	'timeTracking.getShiftDifferential': BambooHRShiftDifferentialTimeTrackingShiftDifferentialV1;
	'timeTracking.getTask': BambooHRProjectTimeTrackingTaskV1;
	'timeTracking.getTimeTrackingConfiguration': BambooHRTimeTrackingTimeTrackingConfigurationV1;
	'timeTracking.getTimeTrackingEmployeeEnrollment': BambooHRTimeTrackingEmployeeTimeTrackingDataV1;
	'timeTracking.getTimeTrackingImport': BambooHRTimeTrackingTimeTrackingImportV1;
	'timeTracking.getTimeTrackingImportRow': BambooHRTimeTrackingTimeTrackingImportRowV1;
	'timeTracking.getTimeTrackingKiosk': BambooHRTimeTrackingTimeTrackingKioskV1;
	'timeTracking.getTimeTrackingTimeClock': BambooHRTimeTrackingTimeTrackingTimeClockV1;
	'timeTracking.getTimesheet': BambooHRTimeTrackingTimesheetV1;
	'timeTracking.getTimesheetSummary': BambooHRTimesheetTimesheetDailySummaryV1;
	'timeTracking.listClockEntries': BambooHRTimeTrackingClockEntryPaginatedResponseDataV1 & {
		/** Clock entries on the current page. */
		data?: BambooHRTimeTrackingClockEntryCollectionV1 | null;
	};
	'timeTracking.listHourEntries': BambooHRTimeTrackingHourEntryPaginatedResponseDataV1 & {
		/** Hour entries on the current page. */
		data?: BambooHRTimeTrackingTimeTrackingHourEntryCollectionV1 | null;
	};
	'timeTracking.listProjectTasks': {
		/** Array of task resources for the current page. */
		data?: BambooHRProjectTimeTrackingTaskCollectionV1 | null;
		meta?: {
			totalItems?: number | null;
			page?: number | null;
			pageSize?: number | null;
			totalPages?: number | null;
		} | null;
		_links?: {
			prev?: Record<string, BambooHRJsonValue> | null;
			next?: Record<string, BambooHRJsonValue> | null;
		} | null;
	};
	'timeTracking.listProjects': BambooHRProjectPaginatedResponseDataV1 & {
		/** The projects on the current page. */
		data?: BambooHRProjectTimeTrackingProjectCollectionV1 | null;
	};
	'timeTracking.listShiftDifferentials': BambooHRShiftDifferentialPaginatedResponseDataV1 & {
		/** The shift differentials on the current page. */
		data?: BambooHRShiftDifferentialTimeTrackingShiftDifferentialCollectionV1 | null;
	};
	'timeTracking.listTimeTrackingConfigurations': BambooHRTimeTrackingConfigurationPaginatedResponseDataV1 & {
		/** The configurations on the current page. */
		data?: BambooHRTimeTrackingTimeTrackingConfigurationCollectionV1 | null;
	};
	'timeTracking.listTimeTrackingEmployees': BambooHRTimeTrackingEmployeeEnrollmentPaginatedResponseDataV1 & {
		/** The enrollments on the current page. */
		data?: BambooHRTimeTrackingEmployeeTimeTrackingDataCollectionV1 | null;
	};
	'timeTracking.listTimeTrackingImportRows': {
		/** The rows on the current page. */
		data?: BambooHRTimeTrackingTimeTrackingImportRowCollectionV1 | null;
		meta?: {
			totalItems?: number | null;
			page?: number | null;
			pageSize?: number | null;
			totalPages?: number | null;
		} | null;
		_links?: {
			/** Link to the previous page, or null when on the first page. */
			prev?: Record<string, BambooHRJsonValue> | null;
			/** Link to the next page, or null when on the last page. */
			next?: Record<string, BambooHRJsonValue> | null;
		} | null;
	};
	'timeTracking.listTimeTrackingImports': {
		/** The imports on the current page. */
		data?: BambooHRTimeTrackingTimeTrackingImportCollectionV1 | null;
		meta?: {
			totalItems?: number | null;
			page?: number | null;
			pageSize?: number | null;
			totalPages?: number | null;
		} | null;
		_links?: {
			/** Link to the previous page, or null when on the first page. */
			prev?: Record<string, BambooHRJsonValue> | null;
			/** Link to the next page, or null when on the last page. */
			next?: Record<string, BambooHRJsonValue> | null;
		} | null;
	};
	'timeTracking.listTimeTrackingKiosks': BambooHRTimeTrackingPagePaginatedResponseDataV1 & {
		/** The kiosks on the current page. */
		data?: BambooHRTimeTrackingTimeTrackingKioskCollectionV1 | null;
	};
	'timeTracking.listTimeTrackingTimeClocks': BambooHRTimeTrackingPagePaginatedResponseDataV1 & {
		/** The time clocks on the current page. */
		data?: BambooHRTimeTrackingTimeTrackingTimeClockCollectionV1 | null;
	};
	'timeTracking.listTimesheetEntries': BambooHREmployeeTimesheetEntryCollectionTransformer;
	'timeTracking.listTimesheets': {
		data?: BambooHRTimeTrackingTimesheetCollectionV1 | null;
		meta?: {
			totalItems?: number | null;
			totalPages?: number | null;
			page?: number | null;
			pageSize?: number | null;
		} | null;
		_links?: Record<string, BambooHRJsonValue> | null;
	};
	'timeTracking.updateClockEntry': BambooHRTimeTrackingClockEntryV1;
	'timeTracking.updateHourEntry': BambooHRTimeTrackingHourEntryV1;
	'timeTracking.updateProject': BambooHRProjectTimeTrackingProjectV1;
	'timeTracking.updateShiftDifferential': BambooHRShiftDifferentialTimeTrackingShiftDifferentialV1;
	'timeTracking.updateTask': BambooHRProjectTimeTrackingTaskV1;
	'timeTracking.updateTimeTrackingConfiguration': BambooHRTimeTrackingTimeTrackingConfigurationV1;
	'timeTracking.updateTimeTrackingEmployeeEnrollment': BambooHRTimeTrackingEmployeeTimeTrackingDataV1;
	'timeTracking.updateTimeTrackingImportRow': BambooHRTimeTrackingTimeTrackingImportRowV1;
	'timeTracking.updateTimeTrackingKiosk': BambooHRTimeTrackingTimeTrackingKioskV1;
	'timeTracking.updateTimeTrackingTimeClock': BambooHRTimeTrackingTimeTrackingTimeClockV1;
	'training.createEmployeeTrainingRecord': BambooHRTrainingRecord;
	'training.createTrainingCategory': BambooHRTrainingCategory;
	'training.createTrainingType': BambooHRTrainingType;
	'training.deleteEmployeeTrainingRecord': {
		/** BambooHR accepted the call; it answered with no body. */
		success: true;
	};
	'training.deleteTrainingCategory': {
		/** BambooHR accepted the call; it answered with no body. */
		success: true;
	};
	'training.deleteTrainingType': {
		/** BambooHR accepted the call; it answered with no body. */
		success: true;
	};
	'training.listEmployeeTrainings':
		| Record<string, BambooHRTrainingRecord>
		| Array<BambooHRJsonValue>;
	'training.listTrainingCategories': Record<string, BambooHRTrainingCategory>;
	'training.listTrainingTypes': Record<string, BambooHRTrainingType>;
	'training.updateEmployeeTrainingRecord': BambooHRTrainingRecord;
	'training.updateTrainingCategory': BambooHRTrainingCategory;
	'training.updateTrainingType': BambooHRTrainingType;
	'webhooks.createWebhook': {
		/** The ID of the webhook. */
		id?: string | null;
		/** The name of the webhook. */
		name?: string | null;
		/** Datetime when the webhook was created (UTC, format: YYYY-MM-DD HH:MM:SS). */
		created?: string | null;
		/** Datetime when the webhook was last fired (UTC, format: YYYY-MM-DD HH:MM:SS). Null if the webhook has never fired. */
		lastSent?: string | null;
		/** A list of fields to monitor. Null when the webhook is not configured to monitor fields (e.g. event-only webhooks). */
		monitorFields?: Array<string> | null;
		/** An object map of field ID or alias to the external name used in the webhook payload. */
		postFields?: Record<string, BambooHRJsonValue> | null;
		/** The URL the webhook sends data to. */
		url?: string | null;
		/** The payload format used by the webhook. */
		format?: string | null;
		/** The private key used to verify webhook authenticity via HMAC-SHA256. Only returned at creation time. */
		privateKey?: string | null;
		/** Whether the company domain is added to the webhook request header. */
		includeCompanyDomain?: boolean | null;
		/** Events that trigger this webhook. */
		events?: Array<BambooHRWebhookEventType> | null;
	};
	'webhooks.deleteWebhook': {
		/** The response body as text. */
		text: string;
		/** The content type BambooHR answered with. */
		contentType: string | null;
	};
	'webhooks.getPostFields': BambooHRWebHookPostFieldResponseObject;
	'webhooks.getWebhook': BambooHRWebHookResponse;
	'webhooks.listMonitorFields': {
		/** The list of employee fields available for webhook monitoring. */
		fields?: Array<{
			/** The field ID, returned as a string. */
			id?: string | null;
			/** The human-readable field name. */
			name?: string | null;
			/** The field alias used in the BambooHR API (e.g. `firstName`). Null if no alias is defined for this field. */
			alias?: string | null;
		}> | null;
	};
	'webhooks.listWebhookLogs':
		| Array<{
				/** The ID of the webhook. */
				webhookId?: string | null;
				/** The URL the webhook was delivered to. */
				url?: string | null;
				/** Datetime of the last delivery attempt (UTC, format: YYYY-MM-DD HH:MM:SS), or a status string such as "Webhook Not Found" when the delivery target could not be reached. */
				lastAttempted?: string | null;
				/** Datetime of the last successful delivery (UTC, format: YYYY-MM-DD HH:MM:SS), or a status string such as "Webhook Not Found" when no successful delivery has been recorded. */
				lastSuccess?: string | null;
				/** HTTP status code returned by the webhook endpoint on the last delivery attempt. */
				statusCode?: string | null;
				/** The payload format used for this delivery. */
				format?: string | null;
				/** Array of internal employee IDs included in the webhook payload, returned as strings. */
				employeeIds?: Array<string> | null;
				/** Why the delivery was not sent, such as a URL that targets a private network address or a host that could not be resolved. Empty when the request was sent. */
				failureReason?: string | null;
		  }>
		| {
				error?: {
					code?: number | null;
					message?: string | null;
				} | null;
		  };
	'webhooks.listWebhooks': {
		webhooks?: Array<{
			/** The ID of the webhook. */
			id?: string | null;
			/** The name of the webhook. */
			name?: string | null;
			/** Datetime when the webhook was created (UTC, format: YYYY-MM-DD HH:MM:SS). */
			created?: string | null;
			/** Datetime when the webhook was last fired (UTC, format: YYYY-MM-DD HH:MM:SS). Null if the webhook has never fired. */
			lastSent?: string | null;
			/** The URL the webhook sends data to. */
			url?: string | null;
		}> | null;
	};
	'webhooks.updateWebhook': BambooHRWebHookResponse;
};
