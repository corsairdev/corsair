// Generated with endpoints/operation-types.ts from BambooHR's OpenAPI spec:
// one entry per operation in bamboohr-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { bamboohrSchemaEntry } from './openapi-schema';
import { createBambooHROperation as op } from './operations';

export const bamboohrEndpointsNested = {
	accountInformation: {
		getAllCurrencyTypes: op('accountInformation.getAllCurrencyTypes'),
		getCountriesOptions: op('accountInformation.getCountriesOptions'),
		getStatesByCountryId: op('accountInformation.getStatesByCountryId'),
		listTimezones: op('accountInformation.listTimezones'),
		listUsers: op('accountInformation.listUsers'),
	},
	applicantTracking: {
		createApplicationComment: op('applicantTracking.createApplicationComment'),
		createCandidate: op('applicantTracking.createCandidate'),
		createJobOpening: op('applicantTracking.createJobOpening'),
		getApplicationDetails: op('applicantTracking.getApplicationDetails'),
		getApplications: op('applicantTracking.getApplications'),
		getHiringLeads: op('applicantTracking.getHiringLeads'),
		getJobSummaries: op('applicantTracking.getJobSummaries'),
		getStatuses: op('applicantTracking.getStatuses'),
		updateApplicantStatus: op('applicantTracking.updateApplicantStatus'),
	},
	benefits: {
		createEmployeeDependent: op('benefits.createEmployeeDependent'),
		getEmployeeDependent: op('benefits.getEmployeeDependent'),
		listBenefitCoverages: op('benefits.listBenefitCoverages'),
		listBenefitDeductionTypes: op('benefits.listBenefitDeductionTypes'),
		listCompanyBenefits: op('benefits.listCompanyBenefits'),
		listEmployeeBenefits: op('benefits.listEmployeeBenefits'),
		listEmployeeDependents: op('benefits.listEmployeeDependents'),
		listMemberBenefitEvents: op('benefits.listMemberBenefitEvents'),
		listMemberBenefits: op('benefits.listMemberBenefits'),
		updateEmployeeDependent: op('benefits.updateEmployeeDependent'),
	},
	calendarEvents: {
		listCalendarEvents: op('calendarEvents.listCalendarEvents'),
	},
	changeTracking: {
		getChangedEmployeeIds: op('changeTracking.getChangedEmployeeIds'),
		getChangedEmployeeTableData: op(
			'changeTracking.getChangedEmployeeTableData',
		),
	},
	companyFiles: {
		createCompanyFileCategory: op('companyFiles.createCompanyFileCategory'),
		deleteCompanyFile: op('companyFiles.deleteCompanyFile'),
		getCompanyFile: op('companyFiles.getCompanyFile'),
		listCompanyFiles: op('companyFiles.listCompanyFiles'),
		updateCompanyFile: op('companyFiles.updateCompanyFile'),
		uploadCompanyFile: op('companyFiles.uploadCompanyFile'),
	},
	companyProfile: {
		getCompanyProfileIntegrations: op(
			'companyProfile.getCompanyProfileIntegrations',
		),
	},
	customReports: {
		getReportById: op('customReports.getReportById'),
		listReports: op('customReports.listReports'),
	},
	datasets: {
		getDataFromDataset: op('datasets.getDataFromDataset'),
		getFieldOptions: op('datasets.getFieldOptions'),
		getFieldsFromDataset: op('datasets.getFieldsFromDataset'),
		listDatasets: op('datasets.listDatasets'),
	},
	employeeFiles: {
		createEmployeeFileCategory: op('employeeFiles.createEmployeeFileCategory'),
		deleteEmployeeFile: op('employeeFiles.deleteEmployeeFile'),
		getEmployeeFile: op('employeeFiles.getEmployeeFile'),
		listEmployeeFiles: op('employeeFiles.listEmployeeFiles'),
		updateEmployeeFile: op('employeeFiles.updateEmployeeFile'),
		uploadEmployeeFile: op('employeeFiles.uploadEmployeeFile'),
	},
	employeeTables: {
		createTableRow: op('employeeTables.createTableRow'),
		deleteEmployeeTableRow: op('employeeTables.deleteEmployeeTableRow'),
		getEmployeeTableData: op('employeeTables.getEmployeeTableData'),
		updateTableRow: op('employeeTables.updateTableRow'),
	},
	employees: {
		billedStandardContractorIds: op('employees.billedStandardContractorIds'),
		createEmployee: op('employees.createEmployee'),
		getCompanyInformation: op('employees.getCompanyInformation'),
		getEmployee: op('employees.getEmployee'),
		getEmployeesDirectory: op('employees.getEmployeesDirectory'),
		listEmployees: op('employees.listEmployees'),
		updateEmployee: op('employees.updateEmployee'),
	},
	fieldMetadata: {
		listFields: op('fieldMetadata.listFields'),
		listListFields: op('fieldMetadata.listListFields'),
		listTabularFields: op('fieldMetadata.listTabularFields'),
		updateListFieldValues: op('fieldMetadata.updateListFieldValues'),
	},
	goals: {
		closeGoal: op('goals.closeGoal'),
		createGoal: op('goals.createGoal'),
		createGoalComment: op('goals.createGoalComment'),
		deleteGoal: op('goals.deleteGoal'),
		deleteGoalComment: op('goals.deleteGoalComment'),
		getAlignableGoalOptions: op('goals.getAlignableGoalOptions'),
		getGoalAggregate: op('goals.getGoalAggregate'),
		getGoalCreationPermission: op('goals.getGoalCreationPermission'),
		getGoalsAggregate: op('goals.getGoalsAggregate'),
		getGoalsFilters: op('goals.getGoalsFilters'),
		listGoalComments: op('goals.listGoalComments'),
		listGoalShareOptions: op('goals.listGoalShareOptions'),
		listGoals: op('goals.listGoals'),
		reopenGoal: op('goals.reopenGoal'),
		updateGoalComment: op('goals.updateGoalComment'),
		updateGoalMilestoneProgress: op('goals.updateGoalMilestoneProgress'),
		updateGoalProgress: op('goals.updateGoalProgress'),
		updateGoalSharing: op('goals.updateGoalSharing'),
	},
	holidays: {
		bulkInsertCompanyHolidays: op('holidays.bulkInsertCompanyHolidays'),
		createCompanyHoliday: op('holidays.createCompanyHoliday'),
		deleteCompanyHoliday: op('holidays.deleteCompanyHoliday'),
		getCatalogHoliday: op('holidays.getCatalogHoliday'),
		getCompanyHoliday: op('holidays.getCompanyHoliday'),
		listCatalogHolidays: op('holidays.listCatalogHolidays'),
		listCompanyHolidays: op('holidays.listCompanyHolidays'),
		updateCompanyHoliday: op('holidays.updateCompanyHoliday'),
	},
	hours: {
		createOrUpdateTimeTrackingHourRecords: op(
			'hours.createOrUpdateTimeTrackingHourRecords',
		),
		createTimeTrackingHourRecord: op('hours.createTimeTrackingHourRecord'),
		deleteTimeTrackingHourRecord: op('hours.deleteTimeTrackingHourRecord'),
		getTimeTrackingRecord: op('hours.getTimeTrackingRecord'),
		updateTimeTrackingRecord: op('hours.updateTimeTrackingRecord'),
	},
	mealRestBreaks: {
		assignEmployeesToBreakPolicy: op(
			'mealRestBreaks.assignEmployeesToBreakPolicy',
		),
		createBreak: op('mealRestBreaks.createBreak'),
		createBreakPolicy: op('mealRestBreaks.createBreakPolicy'),
		deleteBreak: op('mealRestBreaks.deleteBreak'),
		deleteBreakPolicy: op('mealRestBreaks.deleteBreakPolicy'),
		getBreak: op('mealRestBreaks.getBreak'),
		getBreakPolicy: op('mealRestBreaks.getBreakPolicy'),
		getBreakPolicySuggestions: op('mealRestBreaks.getBreakPolicySuggestions'),
		listBreakAssessments: op('mealRestBreaks.listBreakAssessments'),
		listBreakPolicies: op('mealRestBreaks.listBreakPolicies'),
		listBreakPolicyBreaks: op('mealRestBreaks.listBreakPolicyBreaks'),
		listBreakPolicyEmployees: op('mealRestBreaks.listBreakPolicyEmployees'),
		listEmployeeBreakAvailabilities: op(
			'mealRestBreaks.listEmployeeBreakAvailabilities',
		),
		listEmployeeBreakPolicies: op('mealRestBreaks.listEmployeeBreakPolicies'),
		replaceBreaksForBreakPolicy: op(
			'mealRestBreaks.replaceBreaksForBreakPolicy',
		),
		setBreakPolicyEmployees: op('mealRestBreaks.setBreakPolicyEmployees'),
		syncBreakPolicy: op('mealRestBreaks.syncBreakPolicy'),
		unassignEmployeesFromBreakPolicy: op(
			'mealRestBreaks.unassignEmployeesFromBreakPolicy',
		),
		updateBreak: op('mealRestBreaks.updateBreak'),
		updateBreakPolicy: op('mealRestBreaks.updateBreakPolicy'),
	},
	photos: {
		getEmployeePhoto: op('photos.getEmployeePhoto'),
		uploadEmployeePhoto: op('photos.uploadEmployeePhoto'),
	},
	scheduling: {
		schedulingApproveShiftClaim: op('scheduling.schedulingApproveShiftClaim'),
		schedulingCreateSchedule: op('scheduling.schedulingCreateSchedule'),
		schedulingCreateShift: op('scheduling.schedulingCreateShift'),
		schedulingCreateShiftClaim: op('scheduling.schedulingCreateShiftClaim'),
		schedulingDeclineShiftClaim: op('scheduling.schedulingDeclineShiftClaim'),
		schedulingDeleteSchedule: op('scheduling.schedulingDeleteSchedule'),
		schedulingDeleteShift: op('scheduling.schedulingDeleteShift'),
		schedulingEvaluateShiftClaims: op(
			'scheduling.schedulingEvaluateShiftClaims',
		),
		schedulingGetSchedule: op('scheduling.schedulingGetSchedule'),
		schedulingGetShift: op('scheduling.schedulingGetShift'),
		schedulingListOpenShifts: op('scheduling.schedulingListOpenShifts'),
		schedulingListSchedules: op('scheduling.schedulingListSchedules'),
		schedulingListShiftAssessments: op(
			'scheduling.schedulingListShiftAssessments',
		),
		schedulingListShiftClaims: op('scheduling.schedulingListShiftClaims'),
		schedulingListShifts: op('scheduling.schedulingListShifts'),
		schedulingListTimezones: op('scheduling.schedulingListTimezones'),
		schedulingPublishShifts: op('scheduling.schedulingPublishShifts'),
		schedulingUpdateSchedule: op('scheduling.schedulingUpdateSchedule'),
		schedulingUpdateShift: op('scheduling.schedulingUpdateShift'),
		schedulingWithdrawShiftClaim: op('scheduling.schedulingWithdrawShiftClaim'),
	},
	timeOff: {
		adjustTimeOffBalance: op('timeOff.adjustTimeOffBalance'),
		assignEmployeeTimeOffPolicy: op('timeOff.assignEmployeeTimeOffPolicy'),
		assignTimeOffPolicies: op('timeOff.assignTimeOffPolicies'),
		createTimeOffCategory: op('timeOff.createTimeOffCategory'),
		createTimeOffHistory: op('timeOff.createTimeOffHistory'),
		createTimeOffPolicy: op('timeOff.createTimeOffPolicy'),
		createTimeOffRequest: op('timeOff.createTimeOffRequest'),
		createTimeOffRequestApproval: op('timeOff.createTimeOffRequestApproval'),
		createTimeOffRequestCancellation: op(
			'timeOff.createTimeOffRequestCancellation',
		),
		createTimeOffRequestComment: op('timeOff.createTimeOffRequestComment'),
		createTimeOffRequestDenial: op('timeOff.createTimeOffRequestDenial'),
		createTimeOffRequestLegacy: op('timeOff.createTimeOffRequestLegacy'),
		deleteTimeOffCategory: op('timeOff.deleteTimeOffCategory'),
		deleteTimeOffPolicy: op('timeOff.deleteTimeOffPolicy'),
		getTimeOffBalance: op('timeOff.getTimeOffBalance'),
		getTimeOffCategory: op('timeOff.getTimeOffCategory'),
		getTimeOffPolicy: op('timeOff.getTimeOffPolicy'),
		getTimeOffRequest: op('timeOff.getTimeOffRequest'),
		listEmployeeTimeOffPolicies: op('timeOff.listEmployeeTimeOffPolicies'),
		listEmployeeTimeOffPoliciesV11: op(
			'timeOff.listEmployeeTimeOffPoliciesV11',
		),
		listTimeOffPolicies: op('timeOff.listTimeOffPolicies'),
		listTimeOffPoliciesLegacy: op('timeOff.listTimeOffPoliciesLegacy'),
		listTimeOffPolicyVersions: op('timeOff.listTimeOffPolicyVersions'),
		listTimeOffRequestComments: op('timeOff.listTimeOffRequestComments'),
		listTimeOffRequests: op('timeOff.listTimeOffRequests'),
		listTimeOffRequestsLegacy: op('timeOff.listTimeOffRequestsLegacy'),
		listTimeOffTypes: op('timeOff.listTimeOffTypes'),
		listWhosOut: op('timeOff.listWhosOut'),
		listWhosOutLegacy: op('timeOff.listWhosOutLegacy'),
		unassignEmployeeTimeOffPolicy: op('timeOff.unassignEmployeeTimeOffPolicy'),
		updateEmployeeTimeOffPolicyAssignment: op(
			'timeOff.updateEmployeeTimeOffPolicyAssignment',
		),
		updateTimeOffCategory: op('timeOff.updateTimeOffCategory'),
		updateTimeOffPolicy: op('timeOff.updateTimeOffPolicy'),
		updateTimeOffRequest: op('timeOff.updateTimeOffRequest'),
	},
	timeTracking: {
		approveTimesheet: op('timeTracking.approveTimesheet'),
		bulkUpsertTimeTrackingEmployeeEnrollments: op(
			'timeTracking.bulkUpsertTimeTrackingEmployeeEnrollments',
		),
		clockIn: op('timeTracking.clockIn'),
		clockOut: op('timeTracking.clockOut'),
		createClockEntry: op('timeTracking.createClockEntry'),
		createHourEntry: op('timeTracking.createHourEntry'),
		createOrUpdateTimesheetClockEntries: op(
			'timeTracking.createOrUpdateTimesheetClockEntries',
		),
		createOrUpdateTimesheetHourEntries: op(
			'timeTracking.createOrUpdateTimesheetHourEntries',
		),
		createProjectTask: op('timeTracking.createProjectTask'),
		createShiftDifferential: op('timeTracking.createShiftDifferential'),
		createTimeTrackingConfiguration: op(
			'timeTracking.createTimeTrackingConfiguration',
		),
		createTimeTrackingImport: op('timeTracking.createTimeTrackingImport'),
		createTimesheetClockInEntry: op('timeTracking.createTimesheetClockInEntry'),
		createTimesheetClockOutEntry: op(
			'timeTracking.createTimesheetClockOutEntry',
		),
		deleteClockEntry: op('timeTracking.deleteClockEntry'),
		deleteHourEntry: op('timeTracking.deleteHourEntry'),
		deleteProject: op('timeTracking.deleteProject'),
		deleteShiftDifferential: op('timeTracking.deleteShiftDifferential'),
		deleteTask: op('timeTracking.deleteTask'),
		deleteTimeTrackingConfiguration: op(
			'timeTracking.deleteTimeTrackingConfiguration',
		),
		deleteTimeTrackingImport: op('timeTracking.deleteTimeTrackingImport'),
		deleteTimeTrackingKiosk: op('timeTracking.deleteTimeTrackingKiosk'),
		deleteTimesheetClockEntriesViaPost: op(
			'timeTracking.deleteTimesheetClockEntriesViaPost',
		),
		deleteTimesheetHourEntriesViaPost: op(
			'timeTracking.deleteTimesheetHourEntriesViaPost',
		),
		executeTimeTrackingImport: op('timeTracking.executeTimeTrackingImport'),
		getClockEntry: op('timeTracking.getClockEntry'),
		getHourEntry: op('timeTracking.getHourEntry'),
		getProject: op('timeTracking.getProject'),
		getShiftDifferential: op('timeTracking.getShiftDifferential'),
		getTask: op('timeTracking.getTask'),
		getTimeTrackingConfiguration: op(
			'timeTracking.getTimeTrackingConfiguration',
		),
		getTimeTrackingEmployeeEnrollment: op(
			'timeTracking.getTimeTrackingEmployeeEnrollment',
		),
		getTimeTrackingImport: op('timeTracking.getTimeTrackingImport'),
		getTimeTrackingImportRow: op('timeTracking.getTimeTrackingImportRow'),
		getTimeTrackingKiosk: op('timeTracking.getTimeTrackingKiosk'),
		getTimeTrackingTimeClock: op('timeTracking.getTimeTrackingTimeClock'),
		getTimesheet: op('timeTracking.getTimesheet'),
		getTimesheetSummary: op('timeTracking.getTimesheetSummary'),
		listClockEntries: op('timeTracking.listClockEntries'),
		listHourEntries: op('timeTracking.listHourEntries'),
		listProjectTasks: op('timeTracking.listProjectTasks'),
		listProjects: op('timeTracking.listProjects'),
		listShiftDifferentials: op('timeTracking.listShiftDifferentials'),
		listTimeTrackingConfigurations: op(
			'timeTracking.listTimeTrackingConfigurations',
		),
		listTimeTrackingEmployees: op('timeTracking.listTimeTrackingEmployees'),
		listTimeTrackingImportRows: op('timeTracking.listTimeTrackingImportRows'),
		listTimeTrackingImports: op('timeTracking.listTimeTrackingImports'),
		listTimeTrackingKiosks: op('timeTracking.listTimeTrackingKiosks'),
		listTimeTrackingTimeClocks: op('timeTracking.listTimeTrackingTimeClocks'),
		listTimesheetEntries: op('timeTracking.listTimesheetEntries'),
		listTimesheets: op('timeTracking.listTimesheets'),
		updateClockEntry: op('timeTracking.updateClockEntry'),
		updateHourEntry: op('timeTracking.updateHourEntry'),
		updateProject: op('timeTracking.updateProject'),
		updateShiftDifferential: op('timeTracking.updateShiftDifferential'),
		updateTask: op('timeTracking.updateTask'),
		updateTimeTrackingConfiguration: op(
			'timeTracking.updateTimeTrackingConfiguration',
		),
		updateTimeTrackingEmployeeEnrollment: op(
			'timeTracking.updateTimeTrackingEmployeeEnrollment',
		),
		updateTimeTrackingImportRow: op('timeTracking.updateTimeTrackingImportRow'),
		updateTimeTrackingKiosk: op('timeTracking.updateTimeTrackingKiosk'),
		updateTimeTrackingTimeClock: op('timeTracking.updateTimeTrackingTimeClock'),
	},
	training: {
		createEmployeeTrainingRecord: op('training.createEmployeeTrainingRecord'),
		createTrainingCategory: op('training.createTrainingCategory'),
		createTrainingType: op('training.createTrainingType'),
		deleteEmployeeTrainingRecord: op('training.deleteEmployeeTrainingRecord'),
		deleteTrainingCategory: op('training.deleteTrainingCategory'),
		deleteTrainingType: op('training.deleteTrainingType'),
		listEmployeeTrainings: op('training.listEmployeeTrainings'),
		listTrainingCategories: op('training.listTrainingCategories'),
		listTrainingTypes: op('training.listTrainingTypes'),
		updateEmployeeTrainingRecord: op('training.updateEmployeeTrainingRecord'),
		updateTrainingCategory: op('training.updateTrainingCategory'),
		updateTrainingType: op('training.updateTrainingType'),
	},
	webhooks: {
		createWebhook: op('webhooks.createWebhook'),
		deleteWebhook: op('webhooks.deleteWebhook'),
		getPostFields: op('webhooks.getPostFields'),
		getWebhook: op('webhooks.getWebhook'),
		listMonitorFields: op('webhooks.listMonitorFields'),
		listWebhookLogs: op('webhooks.listWebhookLogs'),
		listWebhooks: op('webhooks.listWebhooks'),
		updateWebhook: op('webhooks.updateWebhook'),
	},
} as const;

export const bamboohrEndpointSchemas = {
	'accountInformation.getAllCurrencyTypes': bamboohrSchemaEntry(
		'accountInformation.getAllCurrencyTypes',
	),
	'accountInformation.getCountriesOptions': bamboohrSchemaEntry(
		'accountInformation.getCountriesOptions',
	),
	'accountInformation.getStatesByCountryId': bamboohrSchemaEntry(
		'accountInformation.getStatesByCountryId',
	),
	'accountInformation.listTimezones': bamboohrSchemaEntry(
		'accountInformation.listTimezones',
	),
	'accountInformation.listUsers': bamboohrSchemaEntry(
		'accountInformation.listUsers',
	),
	'applicantTracking.createApplicationComment': bamboohrSchemaEntry(
		'applicantTracking.createApplicationComment',
	),
	'applicantTracking.createCandidate': bamboohrSchemaEntry(
		'applicantTracking.createCandidate',
	),
	'applicantTracking.createJobOpening': bamboohrSchemaEntry(
		'applicantTracking.createJobOpening',
	),
	'applicantTracking.getApplicationDetails': bamboohrSchemaEntry(
		'applicantTracking.getApplicationDetails',
	),
	'applicantTracking.getApplications': bamboohrSchemaEntry(
		'applicantTracking.getApplications',
	),
	'applicantTracking.getHiringLeads': bamboohrSchemaEntry(
		'applicantTracking.getHiringLeads',
	),
	'applicantTracking.getJobSummaries': bamboohrSchemaEntry(
		'applicantTracking.getJobSummaries',
	),
	'applicantTracking.getStatuses': bamboohrSchemaEntry(
		'applicantTracking.getStatuses',
	),
	'applicantTracking.updateApplicantStatus': bamboohrSchemaEntry(
		'applicantTracking.updateApplicantStatus',
	),
	'benefits.createEmployeeDependent': bamboohrSchemaEntry(
		'benefits.createEmployeeDependent',
	),
	'benefits.getEmployeeDependent': bamboohrSchemaEntry(
		'benefits.getEmployeeDependent',
	),
	'benefits.listBenefitCoverages': bamboohrSchemaEntry(
		'benefits.listBenefitCoverages',
	),
	'benefits.listBenefitDeductionTypes': bamboohrSchemaEntry(
		'benefits.listBenefitDeductionTypes',
	),
	'benefits.listCompanyBenefits': bamboohrSchemaEntry(
		'benefits.listCompanyBenefits',
	),
	'benefits.listEmployeeBenefits': bamboohrSchemaEntry(
		'benefits.listEmployeeBenefits',
	),
	'benefits.listEmployeeDependents': bamboohrSchemaEntry(
		'benefits.listEmployeeDependents',
	),
	'benefits.listMemberBenefitEvents': bamboohrSchemaEntry(
		'benefits.listMemberBenefitEvents',
	),
	'benefits.listMemberBenefits': bamboohrSchemaEntry(
		'benefits.listMemberBenefits',
	),
	'benefits.updateEmployeeDependent': bamboohrSchemaEntry(
		'benefits.updateEmployeeDependent',
	),
	'calendarEvents.listCalendarEvents': bamboohrSchemaEntry(
		'calendarEvents.listCalendarEvents',
	),
	'changeTracking.getChangedEmployeeIds': bamboohrSchemaEntry(
		'changeTracking.getChangedEmployeeIds',
	),
	'changeTracking.getChangedEmployeeTableData': bamboohrSchemaEntry(
		'changeTracking.getChangedEmployeeTableData',
	),
	'companyFiles.createCompanyFileCategory': bamboohrSchemaEntry(
		'companyFiles.createCompanyFileCategory',
	),
	'companyFiles.deleteCompanyFile': bamboohrSchemaEntry(
		'companyFiles.deleteCompanyFile',
	),
	'companyFiles.getCompanyFile': bamboohrSchemaEntry(
		'companyFiles.getCompanyFile',
	),
	'companyFiles.listCompanyFiles': bamboohrSchemaEntry(
		'companyFiles.listCompanyFiles',
	),
	'companyFiles.updateCompanyFile': bamboohrSchemaEntry(
		'companyFiles.updateCompanyFile',
	),
	'companyFiles.uploadCompanyFile': bamboohrSchemaEntry(
		'companyFiles.uploadCompanyFile',
	),
	'companyProfile.getCompanyProfileIntegrations': bamboohrSchemaEntry(
		'companyProfile.getCompanyProfileIntegrations',
	),
	'customReports.getReportById': bamboohrSchemaEntry(
		'customReports.getReportById',
	),
	'customReports.listReports': bamboohrSchemaEntry('customReports.listReports'),
	'datasets.getDataFromDataset': bamboohrSchemaEntry(
		'datasets.getDataFromDataset',
	),
	'datasets.getFieldOptions': bamboohrSchemaEntry('datasets.getFieldOptions'),
	'datasets.getFieldsFromDataset': bamboohrSchemaEntry(
		'datasets.getFieldsFromDataset',
	),
	'datasets.listDatasets': bamboohrSchemaEntry('datasets.listDatasets'),
	'employeeFiles.createEmployeeFileCategory': bamboohrSchemaEntry(
		'employeeFiles.createEmployeeFileCategory',
	),
	'employeeFiles.deleteEmployeeFile': bamboohrSchemaEntry(
		'employeeFiles.deleteEmployeeFile',
	),
	'employeeFiles.getEmployeeFile': bamboohrSchemaEntry(
		'employeeFiles.getEmployeeFile',
	),
	'employeeFiles.listEmployeeFiles': bamboohrSchemaEntry(
		'employeeFiles.listEmployeeFiles',
	),
	'employeeFiles.updateEmployeeFile': bamboohrSchemaEntry(
		'employeeFiles.updateEmployeeFile',
	),
	'employeeFiles.uploadEmployeeFile': bamboohrSchemaEntry(
		'employeeFiles.uploadEmployeeFile',
	),
	'employeeTables.createTableRow': bamboohrSchemaEntry(
		'employeeTables.createTableRow',
	),
	'employeeTables.deleteEmployeeTableRow': bamboohrSchemaEntry(
		'employeeTables.deleteEmployeeTableRow',
	),
	'employeeTables.getEmployeeTableData': bamboohrSchemaEntry(
		'employeeTables.getEmployeeTableData',
	),
	'employeeTables.updateTableRow': bamboohrSchemaEntry(
		'employeeTables.updateTableRow',
	),
	'employees.billedStandardContractorIds': bamboohrSchemaEntry(
		'employees.billedStandardContractorIds',
	),
	'employees.createEmployee': bamboohrSchemaEntry('employees.createEmployee'),
	'employees.getCompanyInformation': bamboohrSchemaEntry(
		'employees.getCompanyInformation',
	),
	'employees.getEmployee': bamboohrSchemaEntry('employees.getEmployee'),
	'employees.getEmployeesDirectory': bamboohrSchemaEntry(
		'employees.getEmployeesDirectory',
	),
	'employees.listEmployees': bamboohrSchemaEntry('employees.listEmployees'),
	'employees.updateEmployee': bamboohrSchemaEntry('employees.updateEmployee'),
	'fieldMetadata.listFields': bamboohrSchemaEntry('fieldMetadata.listFields'),
	'fieldMetadata.listListFields': bamboohrSchemaEntry(
		'fieldMetadata.listListFields',
	),
	'fieldMetadata.listTabularFields': bamboohrSchemaEntry(
		'fieldMetadata.listTabularFields',
	),
	'fieldMetadata.updateListFieldValues': bamboohrSchemaEntry(
		'fieldMetadata.updateListFieldValues',
	),
	'goals.closeGoal': bamboohrSchemaEntry('goals.closeGoal'),
	'goals.createGoal': bamboohrSchemaEntry('goals.createGoal'),
	'goals.createGoalComment': bamboohrSchemaEntry('goals.createGoalComment'),
	'goals.deleteGoal': bamboohrSchemaEntry('goals.deleteGoal'),
	'goals.deleteGoalComment': bamboohrSchemaEntry('goals.deleteGoalComment'),
	'goals.getAlignableGoalOptions': bamboohrSchemaEntry(
		'goals.getAlignableGoalOptions',
	),
	'goals.getGoalAggregate': bamboohrSchemaEntry('goals.getGoalAggregate'),
	'goals.getGoalCreationPermission': bamboohrSchemaEntry(
		'goals.getGoalCreationPermission',
	),
	'goals.getGoalsAggregate': bamboohrSchemaEntry('goals.getGoalsAggregate'),
	'goals.getGoalsFilters': bamboohrSchemaEntry('goals.getGoalsFilters'),
	'goals.listGoalComments': bamboohrSchemaEntry('goals.listGoalComments'),
	'goals.listGoalShareOptions': bamboohrSchemaEntry(
		'goals.listGoalShareOptions',
	),
	'goals.listGoals': bamboohrSchemaEntry('goals.listGoals'),
	'goals.reopenGoal': bamboohrSchemaEntry('goals.reopenGoal'),
	'goals.updateGoalComment': bamboohrSchemaEntry('goals.updateGoalComment'),
	'goals.updateGoalMilestoneProgress': bamboohrSchemaEntry(
		'goals.updateGoalMilestoneProgress',
	),
	'goals.updateGoalProgress': bamboohrSchemaEntry('goals.updateGoalProgress'),
	'goals.updateGoalSharing': bamboohrSchemaEntry('goals.updateGoalSharing'),
	'holidays.bulkInsertCompanyHolidays': bamboohrSchemaEntry(
		'holidays.bulkInsertCompanyHolidays',
	),
	'holidays.createCompanyHoliday': bamboohrSchemaEntry(
		'holidays.createCompanyHoliday',
	),
	'holidays.deleteCompanyHoliday': bamboohrSchemaEntry(
		'holidays.deleteCompanyHoliday',
	),
	'holidays.getCatalogHoliday': bamboohrSchemaEntry(
		'holidays.getCatalogHoliday',
	),
	'holidays.getCompanyHoliday': bamboohrSchemaEntry(
		'holidays.getCompanyHoliday',
	),
	'holidays.listCatalogHolidays': bamboohrSchemaEntry(
		'holidays.listCatalogHolidays',
	),
	'holidays.listCompanyHolidays': bamboohrSchemaEntry(
		'holidays.listCompanyHolidays',
	),
	'holidays.updateCompanyHoliday': bamboohrSchemaEntry(
		'holidays.updateCompanyHoliday',
	),
	'hours.createOrUpdateTimeTrackingHourRecords': bamboohrSchemaEntry(
		'hours.createOrUpdateTimeTrackingHourRecords',
	),
	'hours.createTimeTrackingHourRecord': bamboohrSchemaEntry(
		'hours.createTimeTrackingHourRecord',
	),
	'hours.deleteTimeTrackingHourRecord': bamboohrSchemaEntry(
		'hours.deleteTimeTrackingHourRecord',
	),
	'hours.getTimeTrackingRecord': bamboohrSchemaEntry(
		'hours.getTimeTrackingRecord',
	),
	'hours.updateTimeTrackingRecord': bamboohrSchemaEntry(
		'hours.updateTimeTrackingRecord',
	),
	'mealRestBreaks.assignEmployeesToBreakPolicy': bamboohrSchemaEntry(
		'mealRestBreaks.assignEmployeesToBreakPolicy',
	),
	'mealRestBreaks.createBreak': bamboohrSchemaEntry(
		'mealRestBreaks.createBreak',
	),
	'mealRestBreaks.createBreakPolicy': bamboohrSchemaEntry(
		'mealRestBreaks.createBreakPolicy',
	),
	'mealRestBreaks.deleteBreak': bamboohrSchemaEntry(
		'mealRestBreaks.deleteBreak',
	),
	'mealRestBreaks.deleteBreakPolicy': bamboohrSchemaEntry(
		'mealRestBreaks.deleteBreakPolicy',
	),
	'mealRestBreaks.getBreak': bamboohrSchemaEntry('mealRestBreaks.getBreak'),
	'mealRestBreaks.getBreakPolicy': bamboohrSchemaEntry(
		'mealRestBreaks.getBreakPolicy',
	),
	'mealRestBreaks.getBreakPolicySuggestions': bamboohrSchemaEntry(
		'mealRestBreaks.getBreakPolicySuggestions',
	),
	'mealRestBreaks.listBreakAssessments': bamboohrSchemaEntry(
		'mealRestBreaks.listBreakAssessments',
	),
	'mealRestBreaks.listBreakPolicies': bamboohrSchemaEntry(
		'mealRestBreaks.listBreakPolicies',
	),
	'mealRestBreaks.listBreakPolicyBreaks': bamboohrSchemaEntry(
		'mealRestBreaks.listBreakPolicyBreaks',
	),
	'mealRestBreaks.listBreakPolicyEmployees': bamboohrSchemaEntry(
		'mealRestBreaks.listBreakPolicyEmployees',
	),
	'mealRestBreaks.listEmployeeBreakAvailabilities': bamboohrSchemaEntry(
		'mealRestBreaks.listEmployeeBreakAvailabilities',
	),
	'mealRestBreaks.listEmployeeBreakPolicies': bamboohrSchemaEntry(
		'mealRestBreaks.listEmployeeBreakPolicies',
	),
	'mealRestBreaks.replaceBreaksForBreakPolicy': bamboohrSchemaEntry(
		'mealRestBreaks.replaceBreaksForBreakPolicy',
	),
	'mealRestBreaks.setBreakPolicyEmployees': bamboohrSchemaEntry(
		'mealRestBreaks.setBreakPolicyEmployees',
	),
	'mealRestBreaks.syncBreakPolicy': bamboohrSchemaEntry(
		'mealRestBreaks.syncBreakPolicy',
	),
	'mealRestBreaks.unassignEmployeesFromBreakPolicy': bamboohrSchemaEntry(
		'mealRestBreaks.unassignEmployeesFromBreakPolicy',
	),
	'mealRestBreaks.updateBreak': bamboohrSchemaEntry(
		'mealRestBreaks.updateBreak',
	),
	'mealRestBreaks.updateBreakPolicy': bamboohrSchemaEntry(
		'mealRestBreaks.updateBreakPolicy',
	),
	'photos.getEmployeePhoto': bamboohrSchemaEntry('photos.getEmployeePhoto'),
	'photos.uploadEmployeePhoto': bamboohrSchemaEntry(
		'photos.uploadEmployeePhoto',
	),
	'scheduling.schedulingApproveShiftClaim': bamboohrSchemaEntry(
		'scheduling.schedulingApproveShiftClaim',
	),
	'scheduling.schedulingCreateSchedule': bamboohrSchemaEntry(
		'scheduling.schedulingCreateSchedule',
	),
	'scheduling.schedulingCreateShift': bamboohrSchemaEntry(
		'scheduling.schedulingCreateShift',
	),
	'scheduling.schedulingCreateShiftClaim': bamboohrSchemaEntry(
		'scheduling.schedulingCreateShiftClaim',
	),
	'scheduling.schedulingDeclineShiftClaim': bamboohrSchemaEntry(
		'scheduling.schedulingDeclineShiftClaim',
	),
	'scheduling.schedulingDeleteSchedule': bamboohrSchemaEntry(
		'scheduling.schedulingDeleteSchedule',
	),
	'scheduling.schedulingDeleteShift': bamboohrSchemaEntry(
		'scheduling.schedulingDeleteShift',
	),
	'scheduling.schedulingEvaluateShiftClaims': bamboohrSchemaEntry(
		'scheduling.schedulingEvaluateShiftClaims',
	),
	'scheduling.schedulingGetSchedule': bamboohrSchemaEntry(
		'scheduling.schedulingGetSchedule',
	),
	'scheduling.schedulingGetShift': bamboohrSchemaEntry(
		'scheduling.schedulingGetShift',
	),
	'scheduling.schedulingListOpenShifts': bamboohrSchemaEntry(
		'scheduling.schedulingListOpenShifts',
	),
	'scheduling.schedulingListSchedules': bamboohrSchemaEntry(
		'scheduling.schedulingListSchedules',
	),
	'scheduling.schedulingListShiftAssessments': bamboohrSchemaEntry(
		'scheduling.schedulingListShiftAssessments',
	),
	'scheduling.schedulingListShiftClaims': bamboohrSchemaEntry(
		'scheduling.schedulingListShiftClaims',
	),
	'scheduling.schedulingListShifts': bamboohrSchemaEntry(
		'scheduling.schedulingListShifts',
	),
	'scheduling.schedulingListTimezones': bamboohrSchemaEntry(
		'scheduling.schedulingListTimezones',
	),
	'scheduling.schedulingPublishShifts': bamboohrSchemaEntry(
		'scheduling.schedulingPublishShifts',
	),
	'scheduling.schedulingUpdateSchedule': bamboohrSchemaEntry(
		'scheduling.schedulingUpdateSchedule',
	),
	'scheduling.schedulingUpdateShift': bamboohrSchemaEntry(
		'scheduling.schedulingUpdateShift',
	),
	'scheduling.schedulingWithdrawShiftClaim': bamboohrSchemaEntry(
		'scheduling.schedulingWithdrawShiftClaim',
	),
	'timeOff.adjustTimeOffBalance': bamboohrSchemaEntry(
		'timeOff.adjustTimeOffBalance',
	),
	'timeOff.assignEmployeeTimeOffPolicy': bamboohrSchemaEntry(
		'timeOff.assignEmployeeTimeOffPolicy',
	),
	'timeOff.assignTimeOffPolicies': bamboohrSchemaEntry(
		'timeOff.assignTimeOffPolicies',
	),
	'timeOff.createTimeOffCategory': bamboohrSchemaEntry(
		'timeOff.createTimeOffCategory',
	),
	'timeOff.createTimeOffHistory': bamboohrSchemaEntry(
		'timeOff.createTimeOffHistory',
	),
	'timeOff.createTimeOffPolicy': bamboohrSchemaEntry(
		'timeOff.createTimeOffPolicy',
	),
	'timeOff.createTimeOffRequest': bamboohrSchemaEntry(
		'timeOff.createTimeOffRequest',
	),
	'timeOff.createTimeOffRequestApproval': bamboohrSchemaEntry(
		'timeOff.createTimeOffRequestApproval',
	),
	'timeOff.createTimeOffRequestCancellation': bamboohrSchemaEntry(
		'timeOff.createTimeOffRequestCancellation',
	),
	'timeOff.createTimeOffRequestComment': bamboohrSchemaEntry(
		'timeOff.createTimeOffRequestComment',
	),
	'timeOff.createTimeOffRequestDenial': bamboohrSchemaEntry(
		'timeOff.createTimeOffRequestDenial',
	),
	'timeOff.createTimeOffRequestLegacy': bamboohrSchemaEntry(
		'timeOff.createTimeOffRequestLegacy',
	),
	'timeOff.deleteTimeOffCategory': bamboohrSchemaEntry(
		'timeOff.deleteTimeOffCategory',
	),
	'timeOff.deleteTimeOffPolicy': bamboohrSchemaEntry(
		'timeOff.deleteTimeOffPolicy',
	),
	'timeOff.getTimeOffBalance': bamboohrSchemaEntry('timeOff.getTimeOffBalance'),
	'timeOff.getTimeOffCategory': bamboohrSchemaEntry(
		'timeOff.getTimeOffCategory',
	),
	'timeOff.getTimeOffPolicy': bamboohrSchemaEntry('timeOff.getTimeOffPolicy'),
	'timeOff.getTimeOffRequest': bamboohrSchemaEntry('timeOff.getTimeOffRequest'),
	'timeOff.listEmployeeTimeOffPolicies': bamboohrSchemaEntry(
		'timeOff.listEmployeeTimeOffPolicies',
	),
	'timeOff.listEmployeeTimeOffPoliciesV11': bamboohrSchemaEntry(
		'timeOff.listEmployeeTimeOffPoliciesV11',
	),
	'timeOff.listTimeOffPolicies': bamboohrSchemaEntry(
		'timeOff.listTimeOffPolicies',
	),
	'timeOff.listTimeOffPoliciesLegacy': bamboohrSchemaEntry(
		'timeOff.listTimeOffPoliciesLegacy',
	),
	'timeOff.listTimeOffPolicyVersions': bamboohrSchemaEntry(
		'timeOff.listTimeOffPolicyVersions',
	),
	'timeOff.listTimeOffRequestComments': bamboohrSchemaEntry(
		'timeOff.listTimeOffRequestComments',
	),
	'timeOff.listTimeOffRequests': bamboohrSchemaEntry(
		'timeOff.listTimeOffRequests',
	),
	'timeOff.listTimeOffRequestsLegacy': bamboohrSchemaEntry(
		'timeOff.listTimeOffRequestsLegacy',
	),
	'timeOff.listTimeOffTypes': bamboohrSchemaEntry('timeOff.listTimeOffTypes'),
	'timeOff.listWhosOut': bamboohrSchemaEntry('timeOff.listWhosOut'),
	'timeOff.listWhosOutLegacy': bamboohrSchemaEntry('timeOff.listWhosOutLegacy'),
	'timeOff.unassignEmployeeTimeOffPolicy': bamboohrSchemaEntry(
		'timeOff.unassignEmployeeTimeOffPolicy',
	),
	'timeOff.updateEmployeeTimeOffPolicyAssignment': bamboohrSchemaEntry(
		'timeOff.updateEmployeeTimeOffPolicyAssignment',
	),
	'timeOff.updateTimeOffCategory': bamboohrSchemaEntry(
		'timeOff.updateTimeOffCategory',
	),
	'timeOff.updateTimeOffPolicy': bamboohrSchemaEntry(
		'timeOff.updateTimeOffPolicy',
	),
	'timeOff.updateTimeOffRequest': bamboohrSchemaEntry(
		'timeOff.updateTimeOffRequest',
	),
	'timeTracking.approveTimesheet': bamboohrSchemaEntry(
		'timeTracking.approveTimesheet',
	),
	'timeTracking.bulkUpsertTimeTrackingEmployeeEnrollments': bamboohrSchemaEntry(
		'timeTracking.bulkUpsertTimeTrackingEmployeeEnrollments',
	),
	'timeTracking.clockIn': bamboohrSchemaEntry('timeTracking.clockIn'),
	'timeTracking.clockOut': bamboohrSchemaEntry('timeTracking.clockOut'),
	'timeTracking.createClockEntry': bamboohrSchemaEntry(
		'timeTracking.createClockEntry',
	),
	'timeTracking.createHourEntry': bamboohrSchemaEntry(
		'timeTracking.createHourEntry',
	),
	'timeTracking.createOrUpdateTimesheetClockEntries': bamboohrSchemaEntry(
		'timeTracking.createOrUpdateTimesheetClockEntries',
	),
	'timeTracking.createOrUpdateTimesheetHourEntries': bamboohrSchemaEntry(
		'timeTracking.createOrUpdateTimesheetHourEntries',
	),
	'timeTracking.createProjectTask': bamboohrSchemaEntry(
		'timeTracking.createProjectTask',
	),
	'timeTracking.createShiftDifferential': bamboohrSchemaEntry(
		'timeTracking.createShiftDifferential',
	),
	'timeTracking.createTimeTrackingConfiguration': bamboohrSchemaEntry(
		'timeTracking.createTimeTrackingConfiguration',
	),
	'timeTracking.createTimeTrackingImport': bamboohrSchemaEntry(
		'timeTracking.createTimeTrackingImport',
	),
	'timeTracking.createTimesheetClockInEntry': bamboohrSchemaEntry(
		'timeTracking.createTimesheetClockInEntry',
	),
	'timeTracking.createTimesheetClockOutEntry': bamboohrSchemaEntry(
		'timeTracking.createTimesheetClockOutEntry',
	),
	'timeTracking.deleteClockEntry': bamboohrSchemaEntry(
		'timeTracking.deleteClockEntry',
	),
	'timeTracking.deleteHourEntry': bamboohrSchemaEntry(
		'timeTracking.deleteHourEntry',
	),
	'timeTracking.deleteProject': bamboohrSchemaEntry(
		'timeTracking.deleteProject',
	),
	'timeTracking.deleteShiftDifferential': bamboohrSchemaEntry(
		'timeTracking.deleteShiftDifferential',
	),
	'timeTracking.deleteTask': bamboohrSchemaEntry('timeTracking.deleteTask'),
	'timeTracking.deleteTimeTrackingConfiguration': bamboohrSchemaEntry(
		'timeTracking.deleteTimeTrackingConfiguration',
	),
	'timeTracking.deleteTimeTrackingImport': bamboohrSchemaEntry(
		'timeTracking.deleteTimeTrackingImport',
	),
	'timeTracking.deleteTimeTrackingKiosk': bamboohrSchemaEntry(
		'timeTracking.deleteTimeTrackingKiosk',
	),
	'timeTracking.deleteTimesheetClockEntriesViaPost': bamboohrSchemaEntry(
		'timeTracking.deleteTimesheetClockEntriesViaPost',
	),
	'timeTracking.deleteTimesheetHourEntriesViaPost': bamboohrSchemaEntry(
		'timeTracking.deleteTimesheetHourEntriesViaPost',
	),
	'timeTracking.executeTimeTrackingImport': bamboohrSchemaEntry(
		'timeTracking.executeTimeTrackingImport',
	),
	'timeTracking.getClockEntry': bamboohrSchemaEntry(
		'timeTracking.getClockEntry',
	),
	'timeTracking.getHourEntry': bamboohrSchemaEntry('timeTracking.getHourEntry'),
	'timeTracking.getProject': bamboohrSchemaEntry('timeTracking.getProject'),
	'timeTracking.getShiftDifferential': bamboohrSchemaEntry(
		'timeTracking.getShiftDifferential',
	),
	'timeTracking.getTask': bamboohrSchemaEntry('timeTracking.getTask'),
	'timeTracking.getTimeTrackingConfiguration': bamboohrSchemaEntry(
		'timeTracking.getTimeTrackingConfiguration',
	),
	'timeTracking.getTimeTrackingEmployeeEnrollment': bamboohrSchemaEntry(
		'timeTracking.getTimeTrackingEmployeeEnrollment',
	),
	'timeTracking.getTimeTrackingImport': bamboohrSchemaEntry(
		'timeTracking.getTimeTrackingImport',
	),
	'timeTracking.getTimeTrackingImportRow': bamboohrSchemaEntry(
		'timeTracking.getTimeTrackingImportRow',
	),
	'timeTracking.getTimeTrackingKiosk': bamboohrSchemaEntry(
		'timeTracking.getTimeTrackingKiosk',
	),
	'timeTracking.getTimeTrackingTimeClock': bamboohrSchemaEntry(
		'timeTracking.getTimeTrackingTimeClock',
	),
	'timeTracking.getTimesheet': bamboohrSchemaEntry('timeTracking.getTimesheet'),
	'timeTracking.getTimesheetSummary': bamboohrSchemaEntry(
		'timeTracking.getTimesheetSummary',
	),
	'timeTracking.listClockEntries': bamboohrSchemaEntry(
		'timeTracking.listClockEntries',
	),
	'timeTracking.listHourEntries': bamboohrSchemaEntry(
		'timeTracking.listHourEntries',
	),
	'timeTracking.listProjectTasks': bamboohrSchemaEntry(
		'timeTracking.listProjectTasks',
	),
	'timeTracking.listProjects': bamboohrSchemaEntry('timeTracking.listProjects'),
	'timeTracking.listShiftDifferentials': bamboohrSchemaEntry(
		'timeTracking.listShiftDifferentials',
	),
	'timeTracking.listTimeTrackingConfigurations': bamboohrSchemaEntry(
		'timeTracking.listTimeTrackingConfigurations',
	),
	'timeTracking.listTimeTrackingEmployees': bamboohrSchemaEntry(
		'timeTracking.listTimeTrackingEmployees',
	),
	'timeTracking.listTimeTrackingImportRows': bamboohrSchemaEntry(
		'timeTracking.listTimeTrackingImportRows',
	),
	'timeTracking.listTimeTrackingImports': bamboohrSchemaEntry(
		'timeTracking.listTimeTrackingImports',
	),
	'timeTracking.listTimeTrackingKiosks': bamboohrSchemaEntry(
		'timeTracking.listTimeTrackingKiosks',
	),
	'timeTracking.listTimeTrackingTimeClocks': bamboohrSchemaEntry(
		'timeTracking.listTimeTrackingTimeClocks',
	),
	'timeTracking.listTimesheetEntries': bamboohrSchemaEntry(
		'timeTracking.listTimesheetEntries',
	),
	'timeTracking.listTimesheets': bamboohrSchemaEntry(
		'timeTracking.listTimesheets',
	),
	'timeTracking.updateClockEntry': bamboohrSchemaEntry(
		'timeTracking.updateClockEntry',
	),
	'timeTracking.updateHourEntry': bamboohrSchemaEntry(
		'timeTracking.updateHourEntry',
	),
	'timeTracking.updateProject': bamboohrSchemaEntry(
		'timeTracking.updateProject',
	),
	'timeTracking.updateShiftDifferential': bamboohrSchemaEntry(
		'timeTracking.updateShiftDifferential',
	),
	'timeTracking.updateTask': bamboohrSchemaEntry('timeTracking.updateTask'),
	'timeTracking.updateTimeTrackingConfiguration': bamboohrSchemaEntry(
		'timeTracking.updateTimeTrackingConfiguration',
	),
	'timeTracking.updateTimeTrackingEmployeeEnrollment': bamboohrSchemaEntry(
		'timeTracking.updateTimeTrackingEmployeeEnrollment',
	),
	'timeTracking.updateTimeTrackingImportRow': bamboohrSchemaEntry(
		'timeTracking.updateTimeTrackingImportRow',
	),
	'timeTracking.updateTimeTrackingKiosk': bamboohrSchemaEntry(
		'timeTracking.updateTimeTrackingKiosk',
	),
	'timeTracking.updateTimeTrackingTimeClock': bamboohrSchemaEntry(
		'timeTracking.updateTimeTrackingTimeClock',
	),
	'training.createEmployeeTrainingRecord': bamboohrSchemaEntry(
		'training.createEmployeeTrainingRecord',
	),
	'training.createTrainingCategory': bamboohrSchemaEntry(
		'training.createTrainingCategory',
	),
	'training.createTrainingType': bamboohrSchemaEntry(
		'training.createTrainingType',
	),
	'training.deleteEmployeeTrainingRecord': bamboohrSchemaEntry(
		'training.deleteEmployeeTrainingRecord',
	),
	'training.deleteTrainingCategory': bamboohrSchemaEntry(
		'training.deleteTrainingCategory',
	),
	'training.deleteTrainingType': bamboohrSchemaEntry(
		'training.deleteTrainingType',
	),
	'training.listEmployeeTrainings': bamboohrSchemaEntry(
		'training.listEmployeeTrainings',
	),
	'training.listTrainingCategories': bamboohrSchemaEntry(
		'training.listTrainingCategories',
	),
	'training.listTrainingTypes': bamboohrSchemaEntry(
		'training.listTrainingTypes',
	),
	'training.updateEmployeeTrainingRecord': bamboohrSchemaEntry(
		'training.updateEmployeeTrainingRecord',
	),
	'training.updateTrainingCategory': bamboohrSchemaEntry(
		'training.updateTrainingCategory',
	),
	'training.updateTrainingType': bamboohrSchemaEntry(
		'training.updateTrainingType',
	),
	'webhooks.createWebhook': bamboohrSchemaEntry('webhooks.createWebhook'),
	'webhooks.deleteWebhook': bamboohrSchemaEntry('webhooks.deleteWebhook'),
	'webhooks.getPostFields': bamboohrSchemaEntry('webhooks.getPostFields'),
	'webhooks.getWebhook': bamboohrSchemaEntry('webhooks.getWebhook'),
	'webhooks.listMonitorFields': bamboohrSchemaEntry(
		'webhooks.listMonitorFields',
	),
	'webhooks.listWebhookLogs': bamboohrSchemaEntry('webhooks.listWebhookLogs'),
	'webhooks.listWebhooks': bamboohrSchemaEntry('webhooks.listWebhooks'),
	'webhooks.updateWebhook': bamboohrSchemaEntry('webhooks.updateWebhook'),
} satisfies RequiredPluginEndpointSchemas<typeof bamboohrEndpointsNested>;

export const bamboohrEndpointMeta = {
	'accountInformation.getAllCurrencyTypes': {
		riskLevel: 'read',
		description:
			'Returns a JSON array of supported currency catalog entries. Each object includes `id`, `code`, `name`, `symbol` (display symbol), and `symbolPosition`—an integer discriminator: `0` = symbol before the amount (prefix) and `1` = after the amount (postfix), matching the values returned in the JSON body.',
	},
	'accountInformation.getCountriesOptions': {
		riskLevel: 'read',
		description:
			'Returns a JSON array of every country in the catalog, or a single country object when `isoCode` is supplied. Each element has `id` (Country ID), `name` (Country Name), and `isoCode` (ISO 3166-1 alpha-2 code or null when unset). OAuth Scopes: field, meta',
	},
	'accountInformation.getStatesByCountryId': {
		riskLevel: 'read',
		description:
			'Returns the list of states or provinces for the specified country, sorted alphabetically by abbreviation (`options[].label`). Each item follows StateProvinceSchema: `label` is the subdivision abbreviation (e.g. "UT"), not the full name; `name` is the full subdivision name; `iso` is the ISO 3166-2 code (e.g. "US-UT"). Use a `countryId` from `GET /api/v1/meta/countries/options` (the `id` field on the row for the country) so it matches the countries list. OAuth Scopes: field',
	},
	'accountInformation.listTimezones': {
		riskLevel: 'read',
		description:
			'Retrieves a paginated list of timezones. Supports pagination, filtering, sorting, and field projection via OData query parameters.',
	},
	'accountInformation.listUsers': {
		riskLevel: 'read',
		description:
			'Returns all users for the company, optionally filtered by status. Each user entry includes a user ID, associated employee ID, name, email address (resolved in priority order: work, home, account), account status, and last login time when available. Pass a comma-separated list of status values via the `status` query parameter to filter results. Valid values are `enabled` and `disabled`. If the parameter is omitted or contains only unrecognized values, users of all statuses are returned. Support admin accounts are always excluded from the response. The response format is determined by the `Accept` request header. Send `Accept: application/json` to receive JSON; omit the header or send any other value to receive XML. OAuth Scopes: user, user:management',
	},
	'applicantTracking.createApplicationComment': {
		riskLevel: 'destructive',
		description:
			"Add a comment to a job application in Applicant Tracking. Use this only for job applications; it doesn't comment on recognition posts or other records. To comment on a goal, use Goals > Create Goal Comment (`create-goal-comment`) instead. The authenticated caller must have access to ATS settings. The `type` field defaults to `comment` if omitted. OAuth Scopes: hiring:applications.write",
	},
	'applicantTracking.createCandidate': {
		riskLevel: 'write',
		description:
			"Create a new candidate application for a job opening. The authenticated caller must have access to ATS settings. On success, returns the new candidate ID. Only fields required by the target job opening's standard questions need to be provided beyond firstName, lastName, and jobId. OAuth Scopes: hiring:applications.write",
	},
	'applicantTracking.createJobOpening': {
		riskLevel: 'write',
		description:
			'Create a new job opening. The authenticated caller must have access to ATS settings. Use the Get Company Locations and Get Hiring Leads endpoints to obtain valid IDs for `jobLocation` and `hiringLead`. On success, returns the new job opening ID.',
	},
	'applicantTracking.getApplicationDetails': {
		riskLevel: 'read',
		description:
			'Get the full details of a single application including applicant info, job details, questions and answers, and status history. The authenticated caller must have access to ATS settings. OAuth Scopes: hiring:applications',
	},
	'applicantTracking.getApplications': {
		riskLevel: 'read',
		description:
			'Get a list of applications. The authenticated caller must have access to ATS settings. Combine as many different optional parameter filters as you like. OAuth Scopes: hiring:applications',
	},
	'applicantTracking.getHiringLeads': {
		riskLevel: 'read',
		description:
			'Get the list of employees who can be assigned as a hiring lead when creating a new job opening. The authenticated caller must have access to ATS settings. Use the returned `employeeId` values as the `hiringLead` field when calling the Create Job Opening endpoint.',
	},
	'applicantTracking.getJobSummaries': {
		riskLevel: 'read',
		description:
			'Get a list of job opening summaries. The authenticated caller must have access to ATS settings. Results can be filtered by status group and sorted by various fields. By default returns all non-deleted job openings. OAuth Scopes: hiring:applications',
	},
	'applicantTracking.getStatuses': {
		riskLevel: 'read',
		description:
			'Get a list of applicant statuses configured for the company. The authenticated caller must have access to ATS settings. Returns both system-defined and custom statuses. OAuth Scopes: hiring:applications',
	},
	'applicantTracking.updateApplicantStatus': {
		riskLevel: 'write',
		description:
			'Update the status of an application. The authenticated caller must have access to ATS settings. Use the Get Applicant Statuses endpoint to obtain valid status IDs. OAuth Scopes: hiring:applications.write',
	},
	'benefits.createEmployeeDependent': {
		riskLevel: 'write',
		description:
			'Creates a new dependent record for an employee. `employeeId` is required and must reference a valid employee. `relationship` must be a valid relationship type and `gender` must be a valid gender value. `isUsCitizen` and `isStudent` accept "yes" or "no". `state` accepts a state code (e.g. "UT") and `country` accepts an ISO 3166-1 alpha-2 country code (e.g. "US"). `dateOfBirth` must be in YYYY-MM-DD format. SSN and SIN are accepted as plain text and stored encrypted. Accepts both `application/json` and `application/xml` request bodies. The response format mirrors the request `Content-Type` (not the `Accept` header): JSON request bodies receive a JSON response; XML request bodies receive an XML response. A successful creation fires an internal dependent-created event that may trigger downstream benefit enrollment processing. OAuth Scopes: employee:dependent.write, employee:dependent:ssn.write',
	},
	'benefits.getEmployeeDependent': {
		riskLevel: 'read',
		description:
			'Returns the details of a single employee dependent by their dependent ID. The response is a JSON object with a top-level key "Employee Dependents" containing a single-element array. SSN and SIN are returned as masked values (e.g. "xxx-xx-1234"). State and country are returned as full names. Supports both JSON and XML response formats via the Accept header. Requires Benefits Administration permissions. OAuth Scopes: employee:dependent, employee:dependent:ssn',
	},
	'benefits.listBenefitCoverages': {
		riskLevel: 'read',
		description:
			'Returns all benefit coverage levels configured in the company, such as Employee Only, Employee + Spouse, and Employee + Family. The JSON response wraps results under a "Benefit Coverages" key. Each coverage level includes an ID, short name, optional description, sort order, and an associated benefit plan ID (null for company-wide levels). Requires Benefits Administration permissions or owner/admin access. OAuth Scopes: benefit',
	},
	'benefits.listBenefitDeductionTypes': {
		riskLevel: 'read',
		description:
			'Returns all benefit deduction types available in the system. Each deduction type describes a category of payroll deduction (e.g. 401(k), HSA, Section 125) along with its allowable benefit plan types, default deduction code, and optional sub-types. Some deduction types are grouped under a parent with sub-types (e.g. Pre-Tax groups Health, Dental, etc.); in that case the parent entry has a non-empty `subTypes` array. Requires Benefits Administration permissions. OAuth Scopes: benefit',
	},
	'benefits.listCompanyBenefits': {
		riskLevel: 'read',
		description:
			'Returns all active (non-deleted) company benefit plans for the account. Each plan includes summary-level fields such as name, benefit category type, associated vendor and deduction IDs, effective date range, and catch-up eligibility flags. Deleted plans are excluded. To retrieve full detail for a specific plan (including SSO URL, description, and ACA fields), use "Get a company benefit". OAuth Scopes: benefit',
	},
	'benefits.listEmployeeBenefits': {
		riskLevel: 'read',
		description:
			"Returns current and scheduled-future benefit enrollment records, grouped by employee. The response is a JSON object with a single `employeeBenefits` array where each entry contains the internal employee ID, the employee's current pay frequency (null when no pay schedule is set), and an `employeeBenefit` array of per-plan records that includes both the current enrollment record and any scheduled future-change records for that plan. Each record includes enrollment status, deduction date range, currency, occurrences-per-year, and the full employee/employer cost-sharing fields. A JSON request body with a `filters` object is required, and the `filters` object must contain at least one of `employeeId`, `companyBenefitId`, or `enrollmentStatusEffectiveDate`. Any combination is accepted. Providing no `filters` object or an empty `filters` object returns a 400 validation error. Filtering by `companyBenefitId` or `enrollmentStatusEffectiveDate` returns enrollments for every accessible employee, ",
	},
	'benefits.listEmployeeDependents': {
		riskLevel: 'read',
		description:
			'Returns employee dependents for the company. When `employeeid` is provided, only dependents for that employee are returned. When omitted, all dependents across all employees are returned. The response is a JSON object with a top-level key "Employee Dependents" containing an array of dependent objects. SSN and SIN are returned as masked values (e.g. "xxx-xx-1234"). State and country are returned as full names. Supports both JSON and XML response formats via the Accept header. Requires Benefits Administration permissions. OAuth Scopes: employee:dependent, employee:dependent:ssn',
	},
	'benefits.listMemberBenefitEvents': {
		riskLevel: 'read',
		description:
			'Returns benefit enrollment events for all employees and their dependents over the past year, organized by member. Each entry identifies a member (employee or dependent) and lists their per-plan coverage events (eligibility granted, enrolled, or loss of coverage), sorted chronologically. Requires benefit settings access. OAuth Scopes: benefit',
	},
	'benefits.listMemberBenefits': {
		riskLevel: 'read',
		description:
			'Returns a paginated list of benefit enrollment records for all members (employees and dependents) in the company for a given calendar year. Each record represents one member and includes the plans they held and the date ranges during which they held each enrollment status. Dependents appear alongside their subscribing employee via subscriberId. Use "List Company Benefits" to get valid planId values. OAuth Scopes: benefit',
	},
	'benefits.updateEmployeeDependent': {
		riskLevel: 'write',
		description:
			'Replaces all fields on an existing employee dependent record. The request body must contain the full desired state of the dependent — omitted fields are written as empty or null, not preserved. `employeeId` is required and must reference a valid employee. `relationship` must be a valid relationship type and `gender` must be a valid gender value. `isUsCitizen` and `isStudent` accept "yes" or "no". `state` accepts a state code (e.g. "UT") and `country` accepts an ISO 3166-1 alpha-2 country code (e.g. "US"). `dateOfBirth` must be in YYYY-MM-DD format. SSN and SIN are accepted as plain text and stored encrypted. Accepts both `application/json` and `application/xml` request bodies. The response format mirrors the request `Content-Type` (not the `Accept` header): JSON request bodies receive a JSON response; XML request bodies receive an XML response. A successful update fires an internal dependent-updated event that may trigger downstream benefit enrollment processing. OAuth Scopes: employee',
	},
	'calendarEvents.listCalendarEvents': {
		riskLevel: 'read',
		description:
			'Lists calendar events (time off, holidays, birthdays, and anniversaries) overlapping the requested date range. Events are sorted by start ascending, then type ascending (ANNIVERSARY, BIRTHDAY, HOLIDAY, TIME_OFF), then id ascending. TIME_OFF events represent approved requests only. Events the caller cannot view are silently omitted. OAuth Scopes: calendar:events',
	},
	'changeTracking.getChangedEmployeeIds': {
		riskLevel: 'read',
		description:
			'Returns a list of employee IDs that have changed since the given timestamp. This allows for efficient syncing of employee data — rather than downloading all employees, only those that have changed are returned. A change in ANY individual field in the employee record, as well as any change to the employment status, job info, or compensation tables, will cause that employee to be returned. Each entry includes the employee ID, the type of change (Inserted, Updated, or Deleted), and the last-changed timestamp. OAuth Scopes: public.integration, public.user',
	},
	'changeTracking.getChangedEmployeeTableData': {
		riskLevel: 'read',
		description:
			"Returns table data for employees that have changed since the given timestamp. This is an optimization to avoid downloading all table data for all employees. It operates on an employee-last-changed-timestamp, which means that a change in ANY field in the employee record will cause ALL of that employee's table rows to show up via this API. The response includes the table rows grouped by employee ID with their last-changed timestamps. OAuth Scopes: employee, employee:assets, employee:compensation, employee:custom_fields, employee:custom_fields_encrypted, employee:education, employee:emergency_contacts, employee:job, sensitive_employee:creditcards",
	},
	'companyFiles.createCompanyFileCategory': {
		riskLevel: 'write',
		description:
			'Creates one or more company file categories. Accepts a JSON array of category name strings or an equivalent XML document. An empty payload returns 200 without creating anything. Returns 400 if a name is empty or already exists, 403 if the caller lacks permission or the name is reserved, and 500 on an internal error. OAuth Scopes: company_file.write',
	},
	'companyFiles.deleteCompanyFile': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Permanently removes a company file and its associated storage. The company must have the Files tool enabled; otherwise the file is treated as not found. Read-only file types (e.g. e-signature templates) are silently skipped. No response body is returned on success. Use "Company Files > List Company Files" to obtain file IDs. OAuth Scopes: company_file.write',
	},
	'companyFiles.getCompanyFile': {
		riskLevel: 'read',
		description:
			"Downloads a company file by its ID. The response body is the raw file content. The `Content-Type` header reflects the file's MIME type and `Content-Disposition` is set to `attachment` with the original filename. Access is permitted if the file or its category is shared with employees, shared directly with the requesting user, or the user has view permission on the file section. OAuth Scopes: company_file",
	},
	'companyFiles.listCompanyFiles': {
		riskLevel: 'read',
		description:
			'Returns all company file categories and the files within each category that the requesting user is permitted to see. The response format is determined by the `Accept` request header: send `application/json` for JSON or omit it (or send `application/xml`) for XML. OAuth Scopes: company_file',
	},
	'companyFiles.updateCompanyFile': {
		riskLevel: 'write',
		description:
			'Updates metadata for an existing company file. Supports renaming the file, moving it to a different category, and toggling employee visibility. Accepts JSON or XML. Only fields included in the request body are updated. OAuth Scopes: company_file.write',
	},
	'companyFiles.uploadCompanyFile': {
		riskLevel: 'write',
		description:
			'Uploads a file to a company file category. The request must be a `multipart/form-data` POST. On success, a `Location` header is returned with the URL of the newly created file resource. The file must be under 20MB and use a supported extension. Uploading to read-only categories is not permitted. Uploading to implementation categories is not permitted on companies that have completed implementation. OAuth Scopes: company_file.write',
	},
	'companyProfile.getCompanyProfileIntegrations': {
		riskLevel: 'read',
		description:
			"Returns the list of integration feature identifiers currently enabled for the company. Each identifier is an uppercase string key (e.g. `BAMBOOHR_PAYROLL`, `TIME_TRACKING`, `E_SIGNATURES`) representing a product feature or integration that has been activated on the account. The list reflects the company's current subscription and configuration. OAuth Scopes: company:details",
	},
	'customReports.getReportById': {
		riskLevel: 'read',
		description:
			'Executes a saved custom report and returns its data using the report\'s configured fields and filters. The `data` array contains employee record objects whose keys are determined by the fields selected when the report was created — each object is a flat key-value map where keys are field names (e.g. `firstName`, `status`, `hireDate`) and values are strings or `null`. The `aggregations` array is empty unless the report\'s underlying dataset configuration includes aggregation rules. Use "List Reports" to discover available report IDs. Response shape: Each element of `data` is a flat key-value object — field values are top-level keys (e.g. `row["firstName"]`). This differs from `get-data-from-dataset-v2`, where field values are nested under a `fields` key (e.g. `row["fields"]["firstName"]`). The top-level `fields` array lists the report\'s columns in the order the report shows them. Each entry\'s `name` is the key that column uses in every `data` record, and `label` is the column heading the ',
	},
	'customReports.listReports': {
		riskLevel: 'read',
		description:
			'Returns a paginated list of saved custom reports available in the account. Each report entry contains an `id` (integer) and a `name` (string). Pass a report\'s `id` to "Get Report by ID" to execute it and retrieve its data. Results default to page 1 with 500 records per page (maximum 1000). Out-of-range page numbers are clamped to the nearest valid page rather than returning an error. Invalid or zero values for `page` and `page_size` fall back to their defaults. The `pagination` object includes `total_records`, `current_page`, `total_pages`, and nullable `next_page`/`prev_page` links. When there is no next or previous page the corresponding value is `null`. OAuth Scopes: report',
	},
	'datasets.getDataFromDataset': {
		riskLevel: 'read',
		description:
			"Queries the named dataset and returns the matching rows. The response is a JSON object with `data` (an array of row objects, each wrapping its values under a `fields` object whose keys match the requested field names), `links` (pagination navigation URLs; `prev` and/or `next`, omitted at boundaries), and `meta` (with `page`, `pageSize`, `totalPages`, `totalItems`). Use this for tabular reporting, custom field selection across many employees, and OData-style filtering against the full dataset field catalog. For multiple employees, use List Employees (`list-employees`). For the full set of fields on a single employee, use Get Employee (`get-employee`). Dataset access itself requires elevated permissions, so a caller without them receives `403` here regardless of which fields are requested. For information published in a coworker's company directory entry, such as job title, department, location, work contact details, or who they report to, use Get Employees Directory (`get-employees-dire",
	},
	'datasets.getFieldOptions': {
		riskLevel: 'read',
		description:
			'Returns the allowed values for one or more fields in a dataset, for use as filter values when querying data via "Get Data from Dataset (v2)". Pass field names in the `fields` array of the request body; the response is an object keyed by field name, where each value is an array of `{id, value}` option objects. Optionally supply `filters` to narrow the returned options (e.g. only options that exist for active employees) and `dependentFields` when one field\'s options depend on another field\'s selected value. Use "Get Fields from Dataset (v1.2)" to discover valid field names for a dataset. Use this endpoint when you already have dataset field names from `get-fields-from-dataset-v1_2` and need valid filter/display options for those specific dataset fields. It is dataset-scoped: field names must be dataset field name values such as `jobInformationDepartment`, not account list aliases such as `department`. Note: Compared to "Get Field Options (v1)", error responses (`400`, `403`) use RFC 7807',
	},
	'datasets.getFieldsFromDataset': {
		riskLevel: 'read',
		description:
			'Returns a paginated list of field descriptors for the specified dataset. Each field includes its machine-readable `name`, human-readable `label`, parent section type and name, and `entityName`. Use the returned field `name` values in the `fields` array when querying data via "Get Data from Dataset (v2)". Use "List Datasets (v1.2)" to discover valid `datasetName` values. Pagination defaults to page 1 with 500 fields per page (maximum 1000). Out-of-range page numbers are clamped to the nearest valid page. Some datasets, especially `employee`, may return hundreds of fields. This endpoint does not support filtering by parent/entity/type; retrieve all pages and group client-side. The `employee` dataset field names are fully qualified with their section prefix and differ from the field names used by `list-employees` and `get-employee`. Do not assume a field name from one endpoint works in the other. For fields whose type is `list`, `multilist`, or another option-backed type, the field `id` c',
	},
	'datasets.listDatasets': {
		riskLevel: 'read',
		description:
			'Returns the catalog of datasets available for querying via the Datasets API. Each entry includes a machine-readable `name` (used as the `datasetName` path parameter in "Get Fields from Dataset (v1.2)" and "Get Data from Dataset (v2)") and a human-readable `label`. Use this endpoint to discover which datasets the current account has access to before building queries. Datasets are queryable reporting datasets for the Datasets API. They are not the same as saved custom reports (`list-reports`), employee tabular table aliases (`list-tabular-fields`), or account list-field definitions (`list-list-fields`). Note: Compared to "List Datasets (v1)", this version returns RFC 7807 `application/problem+json` error responses and includes an `X-Request-ID` correlation header. OAuth Scopes: report',
	},
	'employeeFiles.createEmployeeFileCategory': {
		riskLevel: 'write',
		description:
			'Creates one or more employee file categories (not company file categories). The request body is a JSON array of category name strings or an equivalent XML document with `<category>` elements. Each name must be non-empty and unique among existing employee file categories. An empty array returns 200 without creating anything. On success, returns 201 with no body. The admin user group is automatically granted edit permission on each new category. OAuth Scopes: employee:file.write',
	},
	'employeeFiles.deleteEmployeeFile': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Permanently deletes an employee file. This action cannot be undone and removes the file from storage. The special employee ID of 0 resolves to the employee associated with the authenticated caller. Returns 200 even if the file was already deleted (idempotent). Returns 403 if the caller lacks permission or the file belongs to a BambooPayroll-managed section. Returns 404 if the file does not exist for the specified employee or the Files tool is not enabled for the company. Use 'List Employee Files' to obtain file IDs. OAuth Scopes: employee:file.write",
	},
	'employeeFiles.getEmployeeFile': {
		riskLevel: 'read',
		description:
			'Downloads the binary content of an employee file as an attachment. The response Content-Type header reflects the file\'s stored MIME type (e.g. application/pdf) and includes a Content-Disposition header with the original filename. The special employee ID of 0 resolves to the employee associated with the authenticated caller. Use "List Employee Files" to discover file IDs and their categories for a given employee. Archived or soft-deleted files are excluded and return 404. OAuth Scopes: employee:file',
	},
	'employeeFiles.listEmployeeFiles': {
		riskLevel: 'read',
		description:
			"Lists the file categories and files visible to the caller for the specified employee. This is a metadata listing (names, sizes, permissions); to download a file's content use `get-employee-file`. The response format is controlled by the Accept header: send `application/json` for JSON or omit/send anything else for XML. Only categories and files the caller is permitted to see are included; employees viewing their own profile also see files shared with them. Returns 404 when the employee has no accessible categories. OAuth Scopes: employee:file",
	},
	'employeeFiles.updateEmployeeFile': {
		riskLevel: 'write',
		description:
			"Updates metadata for an existing employee file. Supports renaming the file, moving it to a different category, and toggling employee visibility. Accepts JSON or XML; only fields present in the request body are updated. An empty XML document no-ops successfully, while an empty JSON body returns 400. The `categoryId` field is silently ignored when the caller authenticated as the file creator but lacks full file permissions. Moving a file to a new category requires view/edit access to both the current and target category. Returns 403 if the file belongs to a read-only file section. Use 'List Employee Files' to obtain file IDs and category IDs. OAuth Scopes: employee:file.write",
	},
	'employeeFiles.uploadEmployeeFile': {
		riskLevel: 'write',
		description:
			"Uploads a file to an employee's file section. The request must be a `multipart/form-data` POST. On success, a `Location` header is returned with the URL of the newly created file resource. The file must be under 20MB and use a supported extension. Pass `0` as the employee ID to use the employee associated with the authenticated caller. Employees may upload to their own folder if the company has employee document uploads enabled. OAuth Scopes: employee:file.write",
	},
	'employeeTables.createTableRow': {
		riskLevel: 'destructive',
		description:
			'Add a new row to the specified employee table using the v1.1 table-row creation endpoint. Submit the new row in JSON or XML. This version is largely compatible with v1 and supports the same tabular employee data use cases. OAuth Scopes: employee.write, employee:assets.write, employee:compensation.write, employee:custom_fields.write, employee:custom_fields_encrypted.write, employee:education.write, employee:emergency_contacts.write, employee:job.write, sensitive_employee:creditcards.write',
	},
	'employeeTables.deleteEmployeeTableRow': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Deletes a specific row from an employee's tabular data. The table name identifies which tabular dataset to target (e.g., jobInfo, compensation, customTabularField). Returns `success: true` if the row was deleted, or `success: false` with an error message if the row was not found or could not be deleted. Deletion will fail with a 409 if the row has pending approval changes or is refused by a table's delete validation rule, or a 412 if the row is tied to an active pay schedule. Per-table field schemas are available as named OpenAPI components (e.g., `JobInfoTableRowRequest`, `CompensationTableRowRequest`). See the components/schemas section of this spec for the full list. OAuth Scopes: employee.write, employee:assets.write, employee:compensation.write, employee:custom_fields.write, employee:custom_fields_encrypted.write, employee:education.write, employee:emergency_contacts.write, employee:job.write, sensitive_employee:creditcards.write",
	},
	'employeeTables.getEmployeeTableData': {
		riskLevel: 'read',
		description:
			'Returns all rows for a given employee and table combination. The result is not sorted in any particular order. Each row contains the fields defined for that table, subject to field-level permission checks. Fields the caller does not have access to are omitted from the response. OAuth Scopes: employee, employee:assets, employee:compensation, employee:custom_fields, employee:custom_fields_encrypted, employee:education, employee:emergency_contacts, employee:job, employee:job.write, sensitive_employee:creditcards',
	},
	'employeeTables.updateTableRow': {
		riskLevel: 'destructive',
		description:
			'Update an existing row in the specified employee table using the v1.1 table-row update endpoint. Submit the field changes in JSON or XML. This version is largely compatible with v1 and is intended for the same tabular employee data use cases. OAuth Scopes: employee.write, employee:assets.write, employee:compensation.write, employee:custom_fields.write, employee:custom_fields_encrypted.write, employee:education.write, employee:emergency_contacts.write, employee:job.write, sensitive_employee:creditcards.write',
	},
	'employees.billedStandardContractorIds': {
		riskLevel: 'read',
		description:
			"Returns a cursor-paginated list of employee ids who are billed standard contractors: Bamboo's seeded Contractor status, or the official Contractor employment type, at a company with the contractor product. Only ids the caller can see are included. Pagination matches List Employees (`page[limit]`, `page[after]`, `page[before]`). Returns an empty list when CONTRACTOR_PRODUCT is off, the company does not have the contractor tool, or none of the visible employees are billed contractors. OAuth Scopes: employee, employee:job",
	},
	'employees.createEmployee': {
		riskLevel: 'write',
		description:
			'Create a new employee. At minimum, provide a first name and last name in a JSON object or XML document. The request body schema lists commonly used fields, but any valid writable employee field name may be included as a key. To discover available field names, call **List Fields** (`list-fields`). Unlike Update Employee, creating accepts `employmentType` and `terminationDate` rather than rejecting them, but silently ignores their values: the employee is created without them. Set the employment type afterwards through the `employmentStatus` table. This endpoint does not upload, set, or remove the employee profile photo. Photo-related keys (e.g. `photo`, `photoUrl`) included in the body are silently ignored: the request still creates the employee and returns 201, but no photo is attached. After creation, use the Upload Employee Photo endpoint (`upload-employee-photo`) to attach a profile photo. AI connectors cannot use that endpoint reliably and should redirect the user to the BambooHR we',
	},
	'employees.getCompanyInformation': {
		riskLevel: 'read',
		description:
			"Returns basic profile information for the company, including its legal name, display name, primary address, contact phone number, BambooHR subdomain, and configured timezone. For companies using BambooHR Payroll, the legal name and address are sourced from the active payroll client metadata; for all other companies, the data comes from the company's account settings. This information is treated as non-sensitive, publicly-derivable business information (comparable to what's on public business registries or a paycheck) and is available to any authenticated caller holding the company:info scope, regardless of admin status. OAuth Scopes: company:info",
	},
	'employees.getEmployee': {
		riskLevel: 'read',
		description:
			"Returns a single employee record as a JSON object (or XML when `Accept: application/xml`). The `id` field is always present and is returned as a string; it is the internal employee ID — see the `id` and `employeeNumber` field documentation in the response schema for the distinction between the internal ID and the editable Employee # value. Pass the id `0` to read the authenticated caller's own record. **Requesting fields.** Every other field is included only when explicitly named in the `fields` query parameter. With no `fields` parameter, the response contains only `id` — there is no implicit default field set. Field names come from List Fields (`list-fields`), which also exposes custom-field aliases usable here. The maximum number of fields per request is 400. **Field-name vocabulary.** The names used here differ from the `employee` dataset (queried via Get Data from Dataset (v2) (`get-data-from-dataset-v2`)): this endpoint uses short names (`workEmail`, `jobTitle`, `department`, `su",
	},
	'employees.getEmployeesDirectory': {
		riskLevel: 'read',
		description:
			"Returns the company's published employee directory: a fieldset definition plus an array of employee records whose keys match the field ids. **When to use this endpoint.** Use it for basic, non-sensitive information about coworkers who appear in the company's published directory, especially coworkers the caller does not manage. For the authenticated caller's own record, use **Get Employee** (`get-employee`) with the id `0` instead. It answers questions such as who a coworker is, their job title, department, division, or location, how to reach them at work, and who they report to. When the company shares its full directory, every record includes `supervisor`, which makes this the most direct way to answer org chart and reporting structure questions such as who reports to a given manager. Do not assume that field is present: always read the `fields` array in the response to see what a given company actually exposes, because a company that shares only its org chart returns a reduced fields",
	},
	'employees.listEmployees': {
		riskLevel: 'read',
		description:
			"Lists all employees in the authenticated caller's company as a cursor-paginated list. Use this to list employees, fetch the employee roster, or batch-lookup multiple employees by ID. **Response shape.** The response is a JSON object with `data` (an array of employee records), `meta.total` (count of all employees matching the filter, not just the current page), `meta.page` (cursor pagination state), and `_links` (`self`, plus `next` / `prev` when more pages exist). Each employee record always includes the default identity and job fields, plus any additional fields requested via `fields`. `employeeId` is returned as a string and is the internal employee ID — see the `employeeId` and `employeeNumber` field documentation in the response schema for the distinction between the internal ID and the editable Employee # value. IDs for `filter[ids]` come from prior responses of this endpoint. **Employee photos.** Each record includes a `photoUrl` field with a time-limited signed URL. This is the ",
	},
	'employees.updateEmployee': {
		riskLevel: 'write',
		description:
			"Update an employee's fields by submitting a JSON object or XML document containing field name/value pairs. The request body schema lists commonly used fields, but any valid writable employee field name may be used as a key. To discover available field names, call **List Fields** (`list-fields`). `employmentType` and `terminationDate` cannot be changed here: they belong to the employment status record. Sent alongside other fields they are ignored and the other fields save; a request whose only changes are to these fields is rejected with 400. Change them through the `employmentStatus` table on the REST API. This endpoint does not upload, replace, or remove the employee profile photo, and does not accept any binary or file uploads in general. Photo-related keys (e.g. `photo`, `photoUrl`) included in the body are silently ignored: the request still returns 200, but no photo change is made. To change a profile photo, use the Upload Employee Photo endpoint (`upload-employee-photo`). AI conn",
	},
	'fieldMetadata.listFields': {
		riskLevel: 'read',
		description:
			'Returns a list of all employee fields available in the account, including field ID, display name, data type, and whether the field is deprecated. Use this endpoint to discover which field names are valid for use with the Get Employee, Datasets, and other field-based endpoints. The response includes standard BambooHR fields as well as any custom fields configured in the account. OAuth Scopes: employee, field',
	},
	'fieldMetadata.listListFields': {
		riskLevel: 'read',
		description:
			'Returns details for all list fields in the account. Each list includes its field ID, alias, options, and whether it is manageable (editable). Lists with the `manageable` attribute set to `yes` can be modified via the PUT endpoint. Lists with the `multiple` attribute set to `yes` are fields that can have multiple values. Options with the `archived` attribute set to `yes` are soft-deleted and included so that historical data can reference the value — filter by `archived: no` to show only active options to end users. OAuth Scopes: field',
	},
	'fieldMetadata.listTabularFields': {
		riskLevel: 'read',
		description:
			'Returns a list of all tabular (table-based) fields available in the account. Each table includes its alias and the fields it contains with their IDs, names, and types. Use this endpoint to discover which table names are valid for the table row endpoints (e.g., jobInfo, compensation, employmentStatus). For fields whose type is `list`, `multilist`, or another option-backed type, the field `id` can be matched to `fieldId` from `list-list-fields` to retrieve the account-level option list. OAuth Scopes: field',
	},
	'fieldMetadata.updateListFieldValues': {
		riskLevel: 'write',
		description:
			'Create, update, or archive options for a list field. To update an existing option, specify its `id`. To create a new option, omit `id`. To archive an option, set `archived` to `yes` — the option is soft-deleted and will continue to appear in GET responses for historical data integrity. To reactivate an archived option, set `archived` to `no`. The `archivedDate` field is server-set when an option is first archived and is not cleared if the option is later reactivated. Options on list fields with `manageable: no` cannot be modified and will return a 405. OAuth Scopes: field.write',
	},
	'goals.closeGoal': {
		riskLevel: 'write',
		description:
			"Closes a goal, moving it to the closed status. An optional comment may be included in the request body to record a note at closing time. Returns the updated goal object. Validate the result using the returned `status`, `percentComplete`, and `completionDate` fields; do not rely solely on `lastChangedDateTime` as the confirmation timestamp, because it may not match the HTTP response time or may reflect BambooHR's internal timezone/update semantics. Note: Cascading goals with visible children cannot be closed. OAuth Scopes: goal.write",
	},
	'goals.createGoal': {
		riskLevel: 'write',
		description:
			'Create a new goal for an employee. To create a simple goal without milestones, omit the `milestones` field; the goal\'s progress can then be changed with `update-goal-progress`. To create a milestone-based goal, provide `milestones` as a non-empty array of `{ "title": string }` objects; the goal\'s percent complete is then derived from milestone completion and should be changed via `update-goal-milestone-progress`. Sending `milestones: null` is treated as omitted (creates a simple goal). OAuth Scopes: goal.write',
	},
	'goals.createGoalComment': {
		riskLevel: 'write',
		description:
			'Creates a new comment on a goal. The goal must belong to the specified employee. Returns the newly created comment object including its assigned ID. OAuth Scopes: goal.write',
	},
	'goals.deleteGoal': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Permanently deletes a goal for an employee. The goal must belong to the specified employee. Returns 204 with no response body on success. For natural-language requests that identify a goal by title or partial title, first call `list-goals` with `filter=status-all` and resolve exactly one matching goal. Do not delete if there are multiple matches or no match; ask for clarification or report that the goal was not found. OAuth Scopes: goal.write',
	},
	'goals.deleteGoalComment': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Deletes a goal comment. The comment must belong to the specified goal, and the goal must belong to the specified employee. Returns 204 with no response body on success. If the user does not provide a comment ID, first call `list-goal-comments` and select a single deletable comment (`canDelete` is true) matching the user's description. If multiple comments match or none are deletable, do not delete; ask for clarification. OAuth Scopes: goal.write",
	},
	'goals.getAlignableGoalOptions': {
		riskLevel: 'read',
		description:
			'Returns goals that can be used as alignment targets. When a `goalId` query parameter is provided, the currently aligned goal is included in the results even if it would otherwise be excluded. When `goalId` is omitted, returns alignment options for the authenticated caller. This endpoint is permission-sensitive: the caller may be able to view a goal through `list-goals` or `get-goal-aggregate` but still receive 403 here if they lack permission to view alignment options for the selected goal. Treat 403 as "alignment options are permission-restricted," not as proof that the goal ID is invalid. OAuth Scopes: goal',
	},
	'goals.getGoalAggregate': {
		riskLevel: 'read',
		description:
			'Returns a single goal with its comments, alignment options, and a list of all persons who are either shared on the goal or have commented on it. Useful for rendering a full goal detail view in a single request. OAuth Scopes: goal',
	},
	'goals.getGoalCreationPermission': {
		riskLevel: 'read',
		description:
			'Determine if the authenticated caller has permission to create a goal for this employee. OAuth Scopes: goal',
	},
	'goals.getGoalsAggregate': {
		riskLevel: 'read',
		description:
			'Provides a goals dashboard for an employee: goals matching the selected filter, status filter counts/actions, comment counts, and people shared with or commenting on those goals. This v1.2 endpoint includes milestone-based goals in the returned goal list. Use the optional `filter` query parameter to control which statuses are included; use `status-all` when the user asks for a complete dashboard across active, completed, and closed goals. Note: Compared to "Get Goals Aggregate (v1.1)", this version returns goals that contain milestones. OAuth Scopes: goal',
	},
	'goals.getGoalsFilters': {
		riskLevel: 'read',
		description:
			'Get the number of goals per status for an employee, including goals with milestones. Note: Compared to "Get Goal Filters (v1.1)", this version returns goals with milestones. OAuth Scopes: goal',
	},
	'goals.listGoalComments': {
		riskLevel: 'read',
		description:
			'Returns comments for a goal, including each comment\'s ID, author, text, creation time, and edit/delete permissions. Use this endpoint before updating or deleting a comment when the user identifies a comment by text or says "my comment" rather than providing a comment ID. OAuth Scopes: goal',
	},
	'goals.listGoalShareOptions': {
		riskLevel: 'read',
		description:
			"Provides a list of employees with whom the specified employee\\'s goals may be shared. OAuth Scopes: goal",
	},
	'goals.listGoals': {
		riskLevel: 'read',
		description:
			'Returns goals for an employee. Use this endpoint to locate goals by title before updating, commenting on, closing, reopening, or deleting them. Use `filter=status-inProgress` when the user asks for current/active goals, `filter=status-completed` for completed goals, `filter=status-closed` for closed goals, and `filter=status-all` when the user says "all goals", "including closed", or you are resolving a goal by title for a write operation where the status is unknown. If no filter is provided, closed goals are excluded. Results are capped at 50 goals; if a title lookup is ambiguous or absent, do not update or delete a different goal. OAuth Scopes: goal',
	},
	'goals.reopenGoal': {
		riskLevel: 'write',
		description:
			"Reopens a closed goal, returning it to the in-progress status. Returns the updated goal object. Validate the result using the returned `status` and `percentComplete` fields; do not rely solely on `lastChangedDateTime` as the confirmation timestamp, because it may not match the HTTP response time or may reflect BambooHR's internal timezone/update semantics. OAuth Scopes: goal.write",
	},
	'goals.updateGoalComment': {
		riskLevel: 'write',
		description:
			"Updates the text of an existing goal comment. The comment must belong to the specified goal, and the goal must belong to the specified employee. Returns the updated comment object. If the user does not provide a comment ID, first call `list-goal-comments` and select a single editable comment (`canEdit` is true) matching the user's description. If multiple comments match or none are editable, do not update; ask for clarification. OAuth Scopes: goal.write",
	},
	'goals.updateGoalMilestoneProgress': {
		riskLevel: 'write',
		description:
			"Update the progress of a milestone in a goal. Validate the result using returned domain fields such as the milestone's `completedDateTime`, plus the goal's `status` and `percentComplete`; do not rely solely on `lastChangedDateTime` as the confirmation timestamp, because it may not match the HTTP response time or may reflect BambooHR's internal timezone/update semantics. OAuth Scopes: goal.write",
	},
	'goals.updateGoalProgress': {
		riskLevel: 'write',
		description:
			'Update the progress percentage of a simple, non-milestone goal. Do not use this endpoint for goals that contain milestones; BambooHR derives percent complete for milestone-based goals from milestone completion and will reject manual percent updates with a 400 response (`UPDATE_GOAL_WITH_MILESTONE_PROGRESS_ERROR`). For milestone-based goals, use `update-goal-milestone-progress` to mark individual milestones complete or incomplete. OAuth Scopes: goal.write',
	},
	'goals.updateGoalSharing': {
		riskLevel: 'write',
		description:
			"Replaces the full list of employees this goal is shared with. The provided `sharedWithEmployeeIds` array must include the goal owner's internal employee ID. Returns the updated goal object. OAuth Scopes: goal.write",
	},
	'holidays.bulkInsertCompanyHolidays': {
		riskLevel: 'write',
		description:
			'Creates multiple company holidays in one synchronous call. Each record follows the single-create semantics: it may be fully-specified or carry a globalHolidayUuid that seeds name, dates, and countries from the global catalog entry (mix-and-match within the same request). Records are processed in request order. OAuth Scopes: holidays.write',
	},
	'holidays.createCompanyHoliday': {
		riskLevel: 'write',
		description:
			'Creates a company holiday. The body may be fully-specified or carry a globalHolidayUuid that seeds name, dates, and countries from the global catalog entry; partner-supplied values override the catalog defaults. OAuth Scopes: holidays.write',
	},
	'holidays.deleteCompanyHoliday': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Soft-deletes a company holiday and removes its audience, pay, and country sub-rows. Idempotent: deleting a missing or already-deleted holiday also returns 204. OAuth Scopes: holidays.write',
	},
	'holidays.getCatalogHoliday': {
		riskLevel: 'read',
		description:
			'Gets a global holiday catalog entry by UUID. OAuth Scopes: holidays',
	},
	'holidays.getCompanyHoliday': {
		riskLevel: 'read',
		description: 'Gets a company holiday by ID. OAuth Scopes: holidays',
	},
	'holidays.listCatalogHolidays': {
		riskLevel: 'read',
		description:
			'Lists entries in the global holiday catalog. The catalog is read-only system reference data; use the returned uuid values to seed company holidays. OAuth Scopes: holidays',
	},
	'holidays.listCompanyHolidays': {
		riskLevel: 'read',
		description:
			'Returns a paginated list of active company holidays. Soft-deleted holidays are never returned. Supports OData filtering via `filter`, sorting via `orderBy`, field projection via `select`, and page-based pagination. OAuth Scopes: holidays',
	},
	'holidays.updateCompanyHoliday': {
		riskLevel: 'write',
		description:
			'Updates a company holiday with a JSON Merge Patch (RFC 7396) document. Only the fields present in the patch change; countryCodes, audience, and holidayPay replace their stored blocks wholesale when supplied. Send null for endDate to revert to a single-day holiday and null for holidayPay to clear the pay treatment. globalHolidayUuid is read-only and rejected if present. OAuth Scopes: holidays.write',
	},
	'hours.createOrUpdateTimeTrackingHourRecords': {
		riskLevel: 'write',
		description:
			"Bulk add/edit hour records. The endpoint can return HTTP 201 even when individual items fail validation; inspect each item's `success` flag and per-item `response.message` for partial failures. OAuth Scopes: time_tracking.write",
	},
	'hours.createTimeTrackingHourRecord': {
		riskLevel: 'write',
		description:
			'Adds a single hour record. Use this endpoint when creating one record at a time. For bulk imports, use create-or-update-time-tracking-hour-records. OAuth Scopes: time_tracking.write',
	},
	'hours.deleteTimeTrackingHourRecord': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes an hour record by `timeTrackingId` (`id` path parameter). This removes all stored revisions associated with that logical time tracking record. Not-found and invalid-id cases are currently returned as a 400 invalid-argument response for backward compatibility. OAuth Scopes: time_tracking.write',
	},
	'hours.getTimeTrackingRecord': {
		riskLevel: 'read',
		description:
			'Retrieves a single time tracking hour record by its ID. Returns the full record details including hours, date, employee, project, task, and shift differential information. The `project` and `shiftDifferential` fields are null when not applicable. For historical compatibility, missing records may surface as an empty/null payload rather than a strict not-found response. OAuth Scopes: time_tracking',
	},
	'hours.updateTimeTrackingRecord': {
		riskLevel: 'write',
		description:
			'Edits an existing hour record by `timeTrackingId`. OAuth Scopes: time_tracking.write',
	},
	'mealRestBreaks.assignEmployeesToBreakPolicy': {
		riskLevel: 'write',
		description:
			'Assigns employees to a break policy. Adds the specified employees to the policy without removing existing assignments. OAuth Scopes: time_tracking:breaks.write',
	},
	'mealRestBreaks.createBreak': {
		riskLevel: 'write',
		description:
			'Creates a new break and associates it with the specified break policy. OAuth Scopes: time_tracking:breaks.write',
	},
	'mealRestBreaks.createBreakPolicy': {
		riskLevel: 'write',
		description:
			'Create a break policy. Breaks and assignments can be optionally included and created at the same time. OAuth Scopes: time_tracking:breaks.write',
	},
	'mealRestBreaks.deleteBreak': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes a time tracking break by its UUID. The break is soft-deleted and removed from any break policies it was associated with. OAuth Scopes: time_tracking:breaks.write',
	},
	'mealRestBreaks.deleteBreakPolicy': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes a break policy by its UUID. Associated breaks and employee assignments are also removed. OAuth Scopes: time_tracking:breaks.write',
	},
	'mealRestBreaks.getBreak': {
		riskLevel: 'read',
		description:
			'Retrieves a single time tracking break by its UUID. Returns the full break details including name, duration, paid status, and availability configuration. OAuth Scopes: time_tracking:breaks',
	},
	'mealRestBreaks.getBreakPolicy': {
		riskLevel: 'read',
		description:
			'Retrieves a single break policy by its UUID. When includeCounts is enabled, the response includes the number of associated employees and breaks. OAuth Scopes: time_tracking:breaks',
	},
	'mealRestBreaks.getBreakPolicySuggestions': {
		riskLevel: 'read',
		description:
			'Uses an AI agent to analyze existing break policies and company context, then returns structured meal and rest break policy recommendations ready for form pre-fill. OAuth Scopes: time_tracking:breaks',
	},
	'mealRestBreaks.listBreakAssessments': {
		riskLevel: 'read',
		description:
			'Returns a paginated list of break assessments. A break assessment records whether an employee complied with their assigned break policy for a given day, along with any violations. Use the `filter` parameter to scope results by employee, date, result, or other fields. Use `offset` and `limit` for pagination; `limit` defaults to 100 and may not exceed 500. OAuth Scopes: time_tracking:breaks',
	},
	'mealRestBreaks.listBreakPolicies': {
		riskLevel: 'read',
		description:
			'Returns a paginated list of all break policies. Supports OData v4 filtering. Use includeCounts to include employee and break counts per policy. OAuth Scopes: time_tracking:breaks',
	},
	'mealRestBreaks.listBreakPolicyBreaks': {
		riskLevel: 'read',
		description:
			'Returns a paginated list of breaks belonging to the specified break policy. Supports OData v4 filtering. OAuth Scopes: time_tracking:breaks',
	},
	'mealRestBreaks.listBreakPolicyEmployees': {
		riskLevel: 'read',
		description:
			'Retrieves employees assigned to a specific break policy. If a policy has no assignments, returns HTTP 200 with an empty `data` array. OAuth Scopes: time_tracking:breaks',
	},
	'mealRestBreaks.listEmployeeBreakAvailabilities': {
		riskLevel: 'read',
		description:
			'Retrieves break availability information for an employee. Requires permission to view the target employee in addition to time-tracking-break access. OAuth Scopes: time_tracking:breaks',
	},
	'mealRestBreaks.listEmployeeBreakPolicies': {
		riskLevel: 'read',
		description:
			'Retrieves break policies assigned to a specific employee. Requires permission to view the target employee. OAuth Scopes: time_tracking:breaks',
	},
	'mealRestBreaks.replaceBreaksForBreakPolicy': {
		riskLevel: 'write',
		description:
			'Replace all breaks for a break policy. Breaks with an ID will be updated, breaks without an ID will be created. Existing breaks not in the request will be soft-deleted. OAuth Scopes: time_tracking:breaks.write',
	},
	'mealRestBreaks.setBreakPolicyEmployees': {
		riskLevel: 'write',
		description:
			'Sets the employee assignments for a break policy. This replaces all existing assignments with the provided list. OAuth Scopes: time_tracking:breaks.write',
	},
	'mealRestBreaks.syncBreakPolicy': {
		riskLevel: 'write',
		description:
			'Performs a full replacement of a break policy and its related data (breaks and employee assignments). Unlike the partial update endpoint, this replaces the entire policy state with the provided payload, removing any breaks or assignments not included in the request. OAuth Scopes: time_tracking:breaks.write',
	},
	'mealRestBreaks.unassignEmployeesFromBreakPolicy': {
		riskLevel: 'write',
		description:
			'Unassigns the specified employees from a break policy. Removes employee assignments from the policy without affecting the policy itself or other assigned employees. Employees can only be unassigned from policies that are not assigned to all employees. OAuth Scopes: time_tracking:breaks.write',
	},
	'mealRestBreaks.updateBreak': {
		riskLevel: 'write',
		description:
			'Partially updates a time tracking break identified by its UUID. Only fields provided in the request body are updated. Returns the updated break on success. OAuth Scopes: time_tracking:breaks.write',
	},
	'mealRestBreaks.updateBreakPolicy': {
		riskLevel: 'write',
		description:
			'Partially updates a break policy identified by its UUID. Only fields provided in the request body are updated. Returns the updated break policy on success. OAuth Scopes: time_tracking:breaks.write',
	},
	'photos.getEmployeePhoto': {
		riskLevel: 'read',
		description:
			"Returns an employee photo at the requested size. Available sizes are: `original` (full resolution), `large` (340×340), `medium` (170×170), `small` (150×150), `xs` (50×50), and `tiny` (20×20). The response shape is selected via standard HTTP content negotiation. By default the body is the stored image bytes and the `Content-Type` response header matches the body (`image/jpeg`, `image/png`, `image/bmp`, `image/gif`, or `image/tiff`). When the caller sends `Accept: application/json`, the body is a JSON object `{ mimeType, fileBase64 }` with the same image bytes base64-encoded. The JSON variant is not recommended for AI connector use, since the base64 payload is too large for an AI model to consume reliably as text input. For AI connectors that need to display or reference a photo, use the `photoUrl` field returned by `list-employees` instead. It is a time-limited signed URL that avoids transferring image bytes through the AI model's context. A 404 response covers three distinct cases: (1)",
	},
	'photos.uploadEmployeePhoto': {
		riskLevel: 'write',
		description:
			'Uploads a new photo for an employee. Accepts a `multipart/form-data` POST with a `file` field carrying raw binary image bytes (typical browser and SDK usage). An `application/json` POST with a `fileBase64` property is also accepted, but it is not recommended for AI connector use. The base64 payload is too large for an AI model to produce reliably in a single tool call. Supported formats: JPEG, PNG, BMP, GIF. Other formats (HEIC, SVG, AVIF, WebP) are rejected with 415. TIFF is accepted by the format gate but some variants may fail downstream. The image must be square within 1 pixel and at least 150×150 pixels. This endpoint does not perform cropping, so if your source image is not square, you must crop it before uploading. Photo upload through this endpoint is not a viable AI connector workflow. For interactive cropping or any AI-initiated photo change, redirect the user to the BambooHR web UI. Maximum file size is 20MB (applies to the decoded bytes for the JSON variant). The photo repl',
	},
	'scheduling.schedulingApproveShiftClaim': {
		riskLevel: 'destructive',
		description:
			"A manager approves a pending claim, assigning the claimant to the shift at once, with no publish. The shift may already have started, and a pending claim can be approved at any time after that. The assignment is checked again against current schedules, since they may have changed since the claim was made. A success body is the approved claim only, with no evaluation data. When approval fills the last open spot, the other pending claims on the shift may now be `declined` with `shift_filled`; they are not in this response, and `GET /shift-claims` shows them. A claim the caller cannot see answers `404` exactly as a claim that does not exist, and a caller who can see it but may not edit the shift gets `403`. `shift_not_claimable` means the claim's shift is no longer published. Approving fails with `open_shifts_disabled` while Open Shifts is off. OAuth Scopes: scheduling:shifts.write",
	},
	'scheduling.schedulingCreateSchedule': {
		riskLevel: 'write',
		description:
			'Creates a new schedule for the company. Rejects duplicate schedule data for the same location and configuration. OAuth Scopes: scheduling:schedules.write, time_tracking.write',
	},
	'scheduling.schedulingCreateShift': {
		riskLevel: 'write',
		description:
			'Creates a new shift in the specified schedule. While Open Shifts is enabled, a shift created as published must have at least one employee assigned or allow claiming. OAuth Scopes: scheduling:shifts.write, time_tracking.write',
	},
	'scheduling.schedulingCreateShiftClaim': {
		riskLevel: 'write',
		description:
			'Claims a shift for the authenticated employee. There is no employee parameter: the claimant is always the caller, and a caller with no employee record gets `claimant_not_an_employee`. When the shift requires approval the claim is created `pending` and the employee is not assigned. Otherwise the claim is `approved` and the employee is assigned in the same request. A recurring occurrence is identified by a composite ID, `<definitionUuid>_<Ymd\\THis>`, and can be claimed once it has a row; an occurrence that has no row yet is not claimable and returns `shift_not_claimable`. A success body carries the claim only, with no evaluation data. Claiming fails with `open_shifts_disabled` while Open Shifts is off. OAuth Scopes: scheduling:shifts.write',
	},
	'scheduling.schedulingDeclineShiftClaim': {
		riskLevel: 'write',
		description:
			'A manager declines a pending claim. The claim stays listed as `declined` with the resolution reason `manager_denied`, and that employee cannot claim the shift again. Declining runs no evaluation and needs no open spot, so it works on a shift that is full, started, or no longer published. A claim the caller cannot see answers `404` exactly as a claim that does not exist, and a caller who can see it but may not edit the shift gets `403`. Declining fails with `open_shifts_disabled` while Open Shifts is off. OAuth Scopes: scheduling:shifts.write',
	},
	'scheduling.schedulingDeleteSchedule': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes a schedule by its UUID. Unworked shifts will be deleted as a result. OAuth Scopes: scheduling:schedules.write, time_tracking.write',
	},
	'scheduling.schedulingDeleteShift': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes a shift by its UUID or composite recurrence ID. Use `recurrenceEditOption` to control the scope to delete one or many consecutive recurring shifts OAuth Scopes: scheduling:shifts.write, time_tracking.write',
	},
	'scheduling.schedulingEvaluateShiftClaims': {
		riskLevel: 'write',
		description:
			"Asks what the scheduling rules say about a claim, without writing anything. A proposal item gives an `employeeId` and a `shiftId` and asks what happens if the employee took the shift, and a reference item gives a `shiftClaimId` and asks whether that pending claim could be approved. Each item names the `actions` to decide, and gets one evaluation per action, evaluated with the shift's published times and the employee's published commitments. A reference is evaluated for its claimant and shift as they are now. The operation writes nothing and reserves nothing. A result never authorizes a write: claiming and approving evaluate again when they commit. An employee is evaluated for the shifts `GET /api/v1/scheduling/open-shifts` would list for them, so a shift that is not open to the employee, or a projected occurrence that has no row yet, fails its item with `invalid_shift_id`. The one exception is a shift starting on a day the employee has no active employment status: the list leaves it ou",
	},
	'scheduling.schedulingGetSchedule': {
		riskLevel: 'read',
		description:
			'Retrieves a specific schedule by its UUID. Schedules organize shifts for employees. OAuth Scopes: scheduling:schedules, time_tracking',
	},
	'scheduling.schedulingGetShift': {
		riskLevel: 'read',
		description:
			'Retrieves a single shift by its UUID. Returns the full shift object including recurrence settings, assigned employee IDs, and status. Returns 404 if the shift does not exist or has been deleted. OAuth Scopes: scheduling:shifts, time_tracking',
	},
	'scheduling.schedulingListOpenShifts': {
		riskLevel: 'read',
		description:
			"Lists the open shifts the authenticated employee could claim: published, claimable shifts on the employee's schedules that have not started, have a spot left, are not already assigned to them, and start on a day the employee has an active employment status. A shift the employee was previously declined for stays listed. Rows carry no evaluation; evaluate them with POST /api/v1/scheduling/shift-claims/evaluate. There is no employee parameter, and a caller without an employee record gets an empty list, as does every caller while Open Shifts is off. The filter must bound start or end from below and above, within 31 days. OAuth Scopes: scheduling:shifts",
	},
	'scheduling.schedulingListSchedules': {
		riskLevel: 'read',
		description:
			'Retrieves a paginated list of all schedules for the company. Supports optional OData-style filtering and sorting. OAuth Scopes: scheduling:schedules, time_tracking',
	},
	'scheduling.schedulingListShiftAssessments': {
		riskLevel: 'read',
		description:
			'Lists shift assessments matching the given filters. A filter is required and must include at least one of: employeeId, shiftId, or a date filter (eq/gt/ge/lt/le on date). Results are scoped to the assessments the authenticated user may view. OAuth Scopes: scheduling:shifts',
	},
	'scheduling.schedulingListShiftClaims': {
		riskLevel: 'read',
		description:
			"Lists shift claims. Employees see their own claims; managers also see claims on the schedules they manage; scheduling administrators see every claim. Filters are optional, and the same visibility applies whatever filter is passed. Rows carry no evaluation data. Withdrawn and declined claims stay listed. An employee's own pending claims are always listed, whatever the date of the claimed shift, and their closed claims stay listed until that date has passed in the shift's timezone and are absent after; claims on schedules a manager manages are not bounded by date. Results are oldest first unless sorted, and the list is empty while Open Shifts is off. OAuth Scopes: scheduling:shifts",
	},
	'scheduling.schedulingListShifts': {
		riskLevel: 'read',
		description:
			'Lists shifts matching the given filters. Either provide `ids` (ignores all other filters) or provide `start`, `end`, and at least one of `employeeIds` or `scheduleIds`. The time window must be no longer than 1 month. Defaults to returning planned and published shifts. OAuth Scopes: scheduling:shifts, time_tracking',
	},
	'scheduling.schedulingListTimezones': {
		riskLevel: 'read',
		description:
			'Returns a paginated list of timezones available for use when creating or editing schedules. Supports OData-style filtering on the `name` field. OAuth Scopes: scheduling:schedules, time_tracking',
	},
	'scheduling.schedulingPublishShifts': {
		riskLevel: 'destructive',
		description:
			'Publishes one or more planned shifts, making them visible to employees. A shift that cannot be published, such as one with a scheduling conflict or one with no one assigned and claiming off, is skipped and reported as a failure with a reason. Returns 200 if all shifts succeed, 207 if some shifts failed, or 409 if all shifts failed. OAuth Scopes: scheduling:shifts.write, time_tracking.write',
	},
	'scheduling.schedulingUpdateSchedule': {
		riskLevel: 'write',
		description:
			'Partially updates an existing schedule by its UUID. Fields not provided retain their existing values. OAuth Scopes: scheduling:schedules.write, time_tracking.write',
	},
	'scheduling.schedulingUpdateShift': {
		riskLevel: 'destructive',
		description:
			'Updates a shift by its UUID. Fields not provided will retain their existing values. For published shifts, changes are not applied directly — they are stored as pending (`unpublishedChanges`) and take effect when the shift is published. `recurrenceEditOption` is required when the shift already has recurrence settings; ALL and FUTURE edits propagate to published sibling occurrences the same way, staging changes rather than applying them immediately. Sibling shifts may be permanently removed if they no longer conform to changed recurrence fields. If `updatedAt` is provided and no longer matches the stored value, the update is rejected with 409. OAuth Scopes: scheduling:shifts.write, time_tracking.write',
	},
	'scheduling.schedulingWithdrawShiftClaim': {
		riskLevel: 'write',
		description:
			'The claiming employee withdraws their own pending claim. The claim stays listed as `withdrawn`, and claiming the shift again creates a new claim. A claim the caller cannot see answers `404` exactly as a claim that does not exist. A manager who can see a claim they do not own gets `403`. Withdrawing works on a shift that has already started. Withdrawing fails with `open_shifts_disabled` while Open Shifts is off. OAuth Scopes: scheduling:shifts.write',
	},
	'timeOff.adjustTimeOffBalance': {
		riskLevel: 'write',
		description:
			"Creates a balance adjustment for an employee's time off type. The adjustment is recorded as an override history item. Cannot adjust balances for discretionary (unlimited) time off types. OAuth Scopes: time_off.write",
	},
	'timeOff.assignEmployeeTimeOffPolicy': {
		riskLevel: 'write',
		description:
			"Assigns a time off policy to an employee, effective from `effectiveDate`. An employee holds at most one assignment per time off category at any point in time, and this call keeps that true rather than refusing: an assignment in the same category that is in force on `effectiveDate` is end-dated to the day before, and any assignment in that category starting on or after `effectiveDate`, scheduled or already in effect, is archived: it is no longer in effect for any date and is kept as history. Neither is an error: both changed assignments are returned in the response's `supersededAssignments`, the end-dated one with its new `endDate` and status `ACTIVE`, the archived ones with status `ARCHIVED`. A subsequent `GET` of the employee's policies shows the end-dated assignment; archived assignments are not listed anywhere else, so this response is the one place a caller sees them. The one conflict is assigning the policy the employee already holds with the same `effectiveDate`, which would chan",
	},
	'timeOff.assignTimeOffPolicies': {
		riskLevel: 'write',
		description:
			'Assigns time off policies to an employee with accruals starting on the specified date. On success, returns the current list of assigned policies including manual and unlimited policy types. OAuth Scopes: time_off.write',
	},
	'timeOff.createTimeOffCategory': {
		riskLevel: 'write',
		description:
			"Creates a time off category. Category names are unique among all of the company's categories, including disabled and deleted ones; a name collision returns a 409 that identifies the conflicting category so the caller can resolve it (for example by choosing a different name). OAuth Scopes: time_off:categories.write",
	},
	'timeOff.createTimeOffHistory': {
		riskLevel: 'write',
		description:
			'Creates a time off history item for an employee. For `used` type entries, a `timeOffRequestId` referencing an approved request is required. For `override` (balance adjustment) entries via the /history path, provide the `amount` and `timeOffTypeId` directly. The `eventType` defaults based on the URI path when omitted. OAuth Scopes: time_off.write',
	},
	'timeOff.createTimeOffPolicy': {
		riskLevel: 'write',
		description:
			'Creates a time off policy. Accruing policies include an inlined initial version with milestones; unlimited and manual policies have no version. OAuth Scopes: time_off:policies.write',
	},
	'timeOff.createTimeOffRequest': {
		riskLevel: 'write',
		description:
			'Creates a time off request on behalf of an employee. The request is created with status REQUESTED and enters the approval workflow. OAuth Scopes: time_off:requests.write',
	},
	'timeOff.createTimeOffRequestApproval': {
		riskLevel: 'write',
		description:
			"Approves a time off request. Completes the caller's step in the approval chain, or every remaining step when `bypass` is true. Returns the updated time off request, which remains in REQUESTED status when further approvals are still outstanding. OAuth Scopes: time_off:requests.write",
	},
	'timeOff.createTimeOffRequestCancellation': {
		riskLevel: 'write',
		description:
			'Cancels a time off request. Available to the employee who requested the time off and to anyone with authority to manage it. A request can be canceled while it is REQUESTED, and after approval only while it has not started yet. Takes no request body. OAuth Scopes: time_off:requests.write',
	},
	'timeOff.createTimeOffRequestComment': {
		riskLevel: 'write',
		description:
			'Adds a comment to a time off request. OAuth Scopes: time_off:requests.write',
	},
	'timeOff.createTimeOffRequestDenial': {
		riskLevel: 'write',
		description:
			"Denies a time off request. A single denial is final: it completes the caller's step and discards any remaining steps in the approval chain, so the returned time off request is always in DENIED status. OAuth Scopes: time_off:requests.write",
	},
	'timeOff.createTimeOffRequestLegacy': {
		riskLevel: 'write',
		description:
			"Creates a time off request for an employee. The request can be submitted with a status of `approved`, `denied`, or `requested`. Submitting `approved` or `denied` is only honored when the caller is an owner/admin or has view/edit access to the time off type field for the target employee; other callers receive 403. When honored, these statuses record the request directly and suppress approval notifications. Supplying a `previousRequest` ID performs a destructive supersede: the prior request's status is set to `superceded`, all approvals on its workflow are removed and the workflow is marked deleted, and any home-page notifications tied to that workflow are deleted. Accepts both JSON and XML request bodies. OAuth Scopes: time_off.write",
	},
	'timeOff.deleteTimeOffCategory': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Soft deletes a time off category and retires everything under it: every active policy on the category is unassigned from its employees and soft deleted with it. Historical balances and time off requests are preserved, and the category is removed from payroll. There is no gate on active assignments, so one call retires the whole tree. Deleting is idempotent, so an id that does not exist or is already deleted also returns 204. OAuth Scopes: time_off:categories.write',
	},
	'timeOff.deleteTimeOffPolicy': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Soft-deletes a time off policy. Every employee currently assigned to the policy is unassigned first and their assignment rows are archived, so a single call replaces what an admin does by hand; there is no conflict response for a policy that still has assignments. Historical balances and time off requests tied to the policy are retained; the policy simply stops appearing in policy lists and can no longer be assigned. The operation is idempotent: an id that has already been deleted, and an id no policy has ever carried, both return 204 rather than 404. OAuth Scopes: time_off:policies.write',
	},
	'timeOff.getTimeOffBalance': {
		riskLevel: 'read',
		description:
			"Returns time off balances for an employee across all assigned categories as of a given date. Each category's balance is calculated by summing all historical balance events (accruals, manual adjustments, used time off, and carry-over events) plus any future accruals and adjustments up to the specified date. To get current balances, pass today's date; to project future balances, pass a future date. Response defaults to XML unless Accept: application/json is provided. **This endpoint does not accept the `0` self sentinel.** Unlike Get Employee (`get-employee`), passing `0` as `employeeId` returns `404` with an empty body and the header `x-bamboohr-error-message: Employee not found`. To read the authenticated caller's own balances, first resolve their internal employee ID with `get-employee` using the id `0`, then call this endpoint with that ID. **Permissions.** Access is gated on the same Time Off tab view permission the web application uses. That permission is configured per access leve",
	},
	'timeOff.getTimeOffCategory': {
		riskLevel: 'read',
		description:
			'Retrieves a single time off category by its ID. Disabled categories are returned with `enabled` set to false; soft-deleted categories are treated as non-existent. OAuth Scopes: time_off:categories',
	},
	'timeOff.getTimeOffPolicy': {
		riskLevel: 'read',
		description:
			'Retrieves a single time off policy by its ID. Accruing policies include their currently effective version with milestones inlined. OAuth Scopes: time_off:policies',
	},
	'timeOff.getTimeOffRequest': {
		riskLevel: 'read',
		description:
			'Retrieves a single time off request by its ID. OAuth Scopes: time_off:requests',
	},
	'timeOff.listEmployeeTimeOffPolicies': {
		riskLevel: 'read',
		description:
			'Lists the time off policies assigned to an employee, with support for filtering and pagination. Ordered by effective date descending, so the most recent assignment is first. Only active assignments are returned; the archived and superceded rows the server keeps to track reassignment history are not surfaced. An active assignment may carry a past `endDate`: it remained in force up to that date and still contributes to historical accrual. OAuth Scopes: time_off:policies',
	},
	'timeOff.listEmployeeTimeOffPoliciesV11': {
		riskLevel: 'read',
		description:
			'Returns the time off policies currently assigned to a specific employee, as a list of `{timeOffPolicyId, timeOffTypeId, accrualStartDate}` records. Use this to find which policy governs each time off type for this employee and when their accruals began. This is the per-employee assignment view; use `list-time-off-policies` for the company-wide policy catalog. Includes all policy types (accruing, manual, and unlimited); the v1 form of this endpoint excluded manual and unlimited types — v1.1 includes them. OAuth Scopes: time_off',
	},
	'timeOff.listTimeOffPolicies': {
		riskLevel: 'read',
		description:
			'Lists time off policies, with support for filtering, sorting, and pagination. Each accruing policy includes its currently effective version with milestones inlined. OAuth Scopes: time_off:policies',
	},
	'timeOff.listTimeOffPoliciesLegacy': {
		riskLevel: 'read',
		description:
			'Returns all non-deleted time off policies for the company, sorted alphabetically by name. Only includes policies whose time off type has not been deleted. OAuth Scopes: time_off',
	},
	'timeOff.listTimeOffPolicyVersions': {
		riskLevel: 'read',
		description:
			"Lists a time off policy's rate-table versions, with each version's milestones inlined. Ordered by effective date descending, most recent first, with a secondary ordering by version id so paging stays stable when two versions share an effective date. Both currently effective and superseded (archived) versions are returned; versions the server discarded when a schedule was re-saved are not. Unlimited and manual policies have no accrual schedule, so they return an empty list. OAuth Scopes: time_off:policies",
	},
	'timeOff.listTimeOffRequestComments': {
		riskLevel: 'read',
		description:
			'Lists the comments on a time off request. OAuth Scopes: time_off:requests',
	},
	'timeOff.listTimeOffRequests': {
		riskLevel: 'read',
		description:
			'Lists time off requests, with support for filtering, sorting, and pagination. OAuth Scopes: time_off:requests',
	},
	'timeOff.listTimeOffRequestsLegacy': {
		riskLevel: 'read',
		description:
			"Returns time off requests whose date range overlaps the `start`/`end` window, requests whose `updated` timestamp is on or after `updatedSince`, or, when all three are supplied, requests matching either one. Supply `start` and `end` together (YYYY-MM-DD), `updatedSince`, or all three. The date search is inclusive: requests whose date range overlaps the query window are returned. Results can be further filtered by status, employee, time off type, or limited to requests the caller can approve. **Do not pass `employeeId=0` expecting the caller's own requests.** Unlike Get Employee (`get-employee`), the `0` self sentinel is not supported here and returns an empty array with HTTP `200` rather than an error, which is easily misread as the caller having no requests. Use `action=myRequests` for the authenticated caller's own requests, or resolve their internal employee ID with `get-employee` using the id `0` and pass that value. **An empty result does not mean the employee has no requests.** A ",
	},
	'timeOff.listTimeOffTypes': {
		riskLevel: 'read',
		description:
			'Lists the company\'s active time off types — PTO options, vacation, sick leave, and other time off categories — along with the company\'s default hours-per-day schedule. Pass `mode=request` to filter to only types the authenticated employee has permission to request. Time off type names are company-configured labels; common terms like "PTO" may not appear verbatim and may be expressed as "Vacation" or another company-specific name. The returned list is also permission-filtered: an admin caller may see types (e.g., "Sick") that a non-admin caller does not, so the set available for a given user depends on the caller\'s role. If a user\'s term does not exactly match a returned type name, present the available types as options rather than choosing one heuristically. OAuth Scopes: time_off',
	},
	'timeOff.listWhosOut': {
		riskLevel: 'read',
		description:
			'Lists approved time off occurrences overlapping the requested date range, scoped to employees the caller can see. Results the caller lacks permission to view are silently excluded. Dates are interpreted in the company timezone. Results are sorted by start date ascending, then id ascending. OAuth Scopes: time_off',
	},
	'timeOff.listWhosOutLegacy': {
		riskLevel: 'read',
		description:
			'Returns a date-sorted list of employees who are out and company holidays for the specified period. Defaults to today through 14 days out when dates are omitted. Results include both `timeOff` entries (employee requests) and `holiday` entries, each identified by `type`. An empty array may mean no one is out, or that no holidays have been configured in the BambooHR company calendar — holidays must be set up there before they appear here. The `filter: off` parameter applies only to employee time-off entries; holidays are independently filtered per-employee based on holiday visibility settings, and that filter is not disabled by `filter: off`. OAuth Scopes: time_off',
	},
	'timeOff.unassignEmployeeTimeOffPolicy': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Unassigns a time off policy from an employee. The assignment stops being current as of today; nothing is deleted, and the employee's historical balances and time off requests are preserved. Because the assignment is end-dated rather than removed, a subsequent `GET` of the employee's policies still returns it, under a new ID and carrying the past `endDate`. A future-dated assignment is unassigned as of its own effective date, and because it was never in force it leaves no historical record. Unassigning also ends any other assignment the employee holds in the same time off category that is scheduled to start after the unassignment date, so that they are not re-enrolled in that category later. An assignment whose `endDate` has already passed is left unchanged: it was only ever in force up to that date, and it still contributes to historical accrual. This operation is idempotent: it returns `204` whether or not an assignment was changed, including when no assignment carries the given ID, w",
	},
	'timeOff.updateEmployeeTimeOffPolicyAssignment': {
		riskLevel: 'write',
		description:
			"Updates one of an employee's time off policy assignments using JSON Merge Patch semantics: a field left out of the body keeps its current value, and at least one of `policyId` and `effectiveDate` must be present. `policyId` reassigns the employee to another policy in the same time off category; reassigning to a policy in a different category is rejected, since that is an assignment for the other category and is created with `POST`. `effectiveDate` moves the date the assignment takes effect (the accrual basis date for accruing policies); it must not precede the employee's hire date, and on an assignment that has already ended it must not pass the end date. `endDate` is server managed and not accepted. The change is recorded the way the admin UI records it: the addressed assignment is kept as an audit copy with status `SUPERSEDED` and a new assignment carrying the requested policy and effective date takes its place, so the response's `id` differs from `assignmentId` whenever something ch",
	},
	'timeOff.updateTimeOffCategory': {
		riskLevel: 'write',
		description:
			"Partially updates a time off category using JSON Merge Patch semantics. Only fields present in the request body are changed. Setting `enabled` to false disables the category and removes it from payroll; disabling an already disabled category is a no-op. Changing `unit` converts every existing balance, request, and history amount for the category and requires `hoursPerDay`. Category names are unique among all of the company's categories, including disabled and deleted ones, so renaming onto a name already in use returns a 409 identifying the category that holds it. Accepts both `application/merge-patch+json` and `application/json`. OAuth Scopes: time_off:categories.write",
	},
	'timeOff.updateTimeOffPolicy': {
		riskLevel: 'write',
		description:
			'Partially updates a time off policy using JSON Merge Patch semantics. A supplied version replaces the complete accrual schedule by archiving overlapping versions and creating a new version, matching admin Edit Schedule. OAuth Scopes: time_off:policies.write',
	},
	'timeOff.updateTimeOffRequest': {
		riskLevel: 'write',
		description:
			"Updates an existing time off request using JSON Merge Patch semantics: only the fields present in the body are changed, and `employeeNote` may be set to null to clear it. Accepts both `application/merge-patch+json` and `application/json`. Editing a request whose status is REQUESTED replaces the stored request and restarts its approval workflow, so the `id` in the response differs from the id in the path. That `id` is authoritative and should replace any id the client is holding; the id that was replaced returns 410 from then on. `requestedAt` is carried over from the replaced request, and editing a request whose status is APPROVED updates it in place, so `id` and `requestedAt` are both unchanged in that case. Changing `startDate` or `endDate` requires sending `dailyAmounts` in the same request, so the per-day breakdown always covers the stored range. Omitting it returns 422; the server does not redistribute amounts on the caller's behalf. OAuth Scopes: time_off:requests.write",
	},
	'timeTracking.approveTimesheet': {
		riskLevel: 'destructive',
		description:
			'Approves a timesheet (process resource). Only a timesheet whose derived `status` is `PENDING_APPROVAL` can be approved; approving an already-approved or not-yet-open timesheet returns 409. Returns the updated timesheet with `status` `APPROVED`. OAuth Scopes: time_tracking:timesheets.write',
	},
	'timeTracking.bulkUpsertTimeTrackingEmployeeEnrollments': {
		riskLevel: 'write',
		description:
			'Bulk enables, disables, or reassigns employee enrollments. The body is a top-level JSON array of between 1 and 1000 upsert records; each record requires `employeeId` and applies the same merge-patch semantics as the single-employee PATCH. Request-level validation (payload shape, record cap, missing `employeeId`) runs synchronously; the records themselves are applied asynchronously, so the response is 202 with a `requestId` for log correlation rather than the resulting enrollments. Confirm the final state by reading the enrollments back through `GET /api/v1/time-tracking/employees`. Per-record processing errors, such as an unknown `employeeId` or `configurationId`, do not surface in the response. Send `atomic=true` to commit the whole batch as one unit instead, in which case any per-record failure aborts the batch and returns 422 with nothing applied. OAuth Scopes: time_tracking:employees.write',
	},
	'timeTracking.clockIn': {
		riskLevel: 'write',
		description:
			"Clocks an employee in at the current server time, creating an open clock entry (`end: null`). Proxy clock-in for a different employee requires `time_tracking:timesheets.write` scope plus permission to manage the target employee's time. OAuth Scopes: time_tracking:timesheets.write",
	},
	'timeTracking.clockOut': {
		riskLevel: 'write',
		description:
			"Clocks an employee out at the current server time, closing the employee's open clock entry (`end` set, `endSource: USER`). Proxy clock-out for a different employee requires `time_tracking:timesheets.write` scope plus permission to manage the target employee's time. OAuth Scopes: time_tracking:timesheets.write",
	},
	'timeTracking.createClockEntry': {
		riskLevel: 'write',
		description:
			"Manually creates a time tracking clock entry (corrections, retroactive entry). Distinct from the real-time clock-in process resource. The parent daily entry and timesheet are resolved (and created if needed) from `start` + `timezone`; the entry is rejected with 409 when the resolved timesheet's type does not accept clock entries. `start` and `end` must fall on the same calendar day in the given `timezone`; an entry that would cross local midnight, including one ending at exactly 00:00 the next day, is rejected with 422. Submit one entry per day instead. Geolocation is persisted only when the employee's configuration has it enabled. OAuth Scopes: time_tracking:timesheets.write",
	},
	'timeTracking.createHourEntry': {
		riskLevel: 'write',
		description:
			'Creates a new time tracking hour entry. OAuth Scopes: time_tracking:timesheets.write',
	},
	'timeTracking.createOrUpdateTimesheetClockEntries': {
		riskLevel: 'write',
		description:
			'Creates or updates timesheet clock entries in bulk. Entries with an existing ID are updated; entries without an ID are created. OAuth Scopes: time_tracking.write',
	},
	'timeTracking.createOrUpdateTimesheetHourEntries': {
		riskLevel: 'write',
		description:
			'Creates or updates timesheet hour entries in bulk. Entries with an existing ID are updated; entries without an ID are created. OAuth Scopes: time_tracking.write',
	},
	'timeTracking.createProjectTask': {
		riskLevel: 'write',
		description:
			'Creates a new task on the specified time tracking project. OAuth Scopes: time_tracking:project.write',
	},
	'timeTracking.createShiftDifferential': {
		riskLevel: 'write',
		description:
			'Creates a new time tracking shift differential. OAuth Scopes: time_tracking:shift_differentials.write',
	},
	'timeTracking.createTimeTrackingConfiguration': {
		riskLevel: 'write',
		description:
			'Creates a new GROUP time tracking configuration together with its approval workflow. The type is forced to GROUP server-side; the GLOBAL configuration is auto-managed and cannot be created via this endpoint. Accepts an optional Idempotency-Key header for safe retries. OAuth Scopes: time_tracking:configurations.write',
	},
	'timeTracking.createTimeTrackingImport': {
		riskLevel: 'write',
		description:
			'Creates a time tracking import from an uploaded CSV. The file is parsed, every row is validated and auto-corrected, and the import is returned in `DRAFT` so the rows can be reviewed before it is executed. OAuth Scopes: time_tracking:imports.write',
	},
	'timeTracking.createTimesheetClockInEntry': {
		riskLevel: 'write',
		description:
			'Clocks in an employee at the current server time. To record a historical clock-in, provide a `date`, `start` (HH:MM, 24-hour format), and `timezone`. You can optionally associate the entry with `projectId`, `taskId` (requires `projectId`), `breakId`, and a `note`. OAuth Scopes: time_tracking.write',
	},
	'timeTracking.createTimesheetClockOutEntry': {
		riskLevel: 'write',
		description:
			'Clocks out a currently clocked-in employee at the current server time. To record a historical clock-out, provide a `date`, `end` (HH:MM, 24-hour format), and `timezone`. OAuth Scopes: time_tracking.write',
	},
	'timeTracking.deleteClockEntry': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes a time tracking clock entry by its ID. OAuth Scopes: time_tracking:timesheets.write',
	},
	'timeTracking.deleteHourEntry': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes a time tracking hour entry by its ID. OAuth Scopes: time_tracking:timesheets.write',
	},
	'timeTracking.deleteProject': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes a time tracking project by its ID. OAuth Scopes: time_tracking:project.write',
	},
	'timeTracking.deleteShiftDifferential': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes a time tracking shift differential by its ID. OAuth Scopes: time_tracking:shift_differentials.write',
	},
	'timeTracking.deleteTask': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes a time tracking task by its ID. OAuth Scopes: time_tracking:project.write',
	},
	'timeTracking.deleteTimeTrackingConfiguration': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Soft-deletes an empty GROUP time tracking configuration. A configuration that still has enrolled employees cannot be deleted, because un-enrolling employees is governed by the employee enrollment permissions rather than the configuration permissions; move or un-enroll its employees first. Open timesheets stay on the previously-applicable rules until the next pay period boundary. The GLOBAL configuration is auto-managed and cannot be deleted. Deletion is idempotent: an ID that does not exist, or a configuration that was already deleted, also returns 204. OAuth Scopes: time_tracking:configurations.write',
	},
	'timeTracking.deleteTimeTrackingImport': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes a time tracking import. The import is soft-deleted and stops being returned by any of the read endpoints, along with its rows. Deletion is terminal - a deleted import cannot be restored or executed - and idempotent, so an import that is already gone, or never existed, still reports success. Deleting a `COMPLETE` import does not undo it: the time tracking records its rows created stay in place and are deleted through the timesheet endpoints. An import that is being executed cannot be deleted until that execute finishes. OAuth Scopes: time_tracking:imports.write',
	},
	'timeTracking.deleteTimeTrackingKiosk': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Soft-deletes a time tracking kiosk. Deletion is idempotent (REST API Standard 3.3): a 204 is returned whether or not the kiosk currently exists, so deleting a missing or already-deleted kiosk also returns 204. Once deleted, a kiosk is absent from List Kiosks and returns 404 on Get Kiosk. OAuth Scopes: time_tracking:kiosks.write',
	},
	'timeTracking.deleteTimesheetClockEntriesViaPost': {
		riskLevel: 'destructive',
		description:
			'Deletes one or more timesheet clock entries by their IDs. Delete operations are idempotent; deleting already-removed entries does not require client retries. OAuth Scopes: time_tracking.write',
	},
	'timeTracking.deleteTimesheetHourEntriesViaPost': {
		riskLevel: 'destructive',
		description:
			'Deletes one or more timesheet hour entries by their IDs. Delete operations are idempotent; deleting already-removed entries does not require client retries. OAuth Scopes: time_tracking.write',
	},
	'timeTracking.executeTimeTrackingImport': {
		riskLevel: 'destructive',
		description:
			'Executes a `DRAFT` time tracking import: every row is committed as a time tracking record and the import moves to `COMPLETE`. The work runs synchronously in one transaction, so either every row is committed or none is and the import is left in `DRAFT`; retrying after a 5xx is therefore safe. Every row must be free of validation errors first - correct them through the row endpoints, or the request is rejected and names the rows still failing. OAuth Scopes: time_tracking:imports.write',
	},
	'timeTracking.getClockEntry': {
		riskLevel: 'read',
		description:
			"Retrieves a single clock entry by its ID. `start`/`end` are ISO 8601 with the offset of the entry's `timezone`; `end` and `clockOutLocation` are null while the entry is open. Geolocation is omitted (null) when the configuration has it disabled. OAuth Scopes: time_tracking:timesheets",
	},
	'timeTracking.getHourEntry': {
		riskLevel: 'read',
		description:
			'Retrieves a single hour entry by its ID. OAuth Scopes: time_tracking:timesheets',
	},
	'timeTracking.getProject': {
		riskLevel: 'read',
		description:
			'Retrieves a single time tracking project by its ID, including the list of employees assigned to it. OAuth Scopes: time_tracking:project',
	},
	'timeTracking.getShiftDifferential': {
		riskLevel: 'read',
		description:
			'Retrieves a single time tracking shift differential by its ID. Archived shift differentials are returned normally; soft-deleted shift differentials return 404. OAuth Scopes: time_tracking:shift_differentials',
	},
	'timeTracking.getTask': {
		riskLevel: 'read',
		description:
			'Retrieves a single time tracking task by its ID. OAuth Scopes: time_tracking:project',
	},
	'timeTracking.getTimeTrackingConfiguration': {
		riskLevel: 'read',
		description:
			'Retrieves a single time tracking configuration by its ID. Soft-deleted configurations return 404. OAuth Scopes: time_tracking:configurations',
	},
	'timeTracking.getTimeTrackingEmployeeEnrollment': {
		riskLevel: 'read',
		description:
			"Gets an employee's time tracking enrollment data. OAuth Scopes: time_tracking:employees",
	},
	'timeTracking.getTimeTrackingImport': {
		riskLevel: 'read',
		description:
			'Retrieves a single time tracking import by its ID, including its resolved column mapping and row counts. Soft-deleted imports are not returned. OAuth Scopes: time_tracking:imports',
	},
	'timeTracking.getTimeTrackingImportRow': {
		riskLevel: 'read',
		description:
			'Retrieves a single row of a time tracking import, including anything on it that failed validation and anything the import corrected. Rows of a soft-deleted import are not returned. OAuth Scopes: time_tracking:imports',
	},
	'timeTracking.getTimeTrackingKiosk': {
		riskLevel: 'read',
		description:
			'Retrieves a single time tracking kiosk by its ID. Deleted kiosks return 404. OAuth Scopes: time_tracking:kiosks',
	},
	'timeTracking.getTimeTrackingTimeClock': {
		riskLevel: 'read',
		description:
			'Retrieves a single time tracking time clock by its ID. Device health flags are reported as null while device status is temporarily unavailable. OAuth Scopes: time_tracking:time_clocks',
	},
	'timeTracking.getTimesheet': {
		riskLevel: 'read',
		description:
			'Retrieves a single timesheet by its ID. The `status` is derived at read time (`OPEN`, `PENDING_APPROVAL`, or `APPROVED`) and `type` is returned in `UPPER_SNAKE_CASE` (`SINGLE`, `CLOCK`, `MULTIPLE`, or `HOUR`). Timesheets for pay periods that have not started yet return 404. OAuth Scopes: time_tracking:timesheets',
	},
	'timeTracking.getTimesheetSummary': {
		riskLevel: 'read',
		description:
			'Returns the daily breakdown of hours for a timesheet, including regular, overtime, and double-time hours per day. Every date in the pay period is represented; days with no logged hours return 0.0 in each bucket. OAuth Scopes: time_tracking:timesheets',
	},
	'timeTracking.listClockEntries': {
		riskLevel: 'read',
		description:
			'Returns a paginated list of time tracking clock entries. Supports OData-style `filter` and `sort` query parameters. Pagination is page-based via `page` and `pageSize` (defaults: page 1, pageSize 50, min 10, max 200). Filterable fields: `timesheetId`, `employeeId`, `start`, `end`. Sortable fields: `start`, `end`, `updatedAt`. Default sort is `start desc`. Geolocation is omitted (null) for entries whose configuration has it disabled. OAuth Scopes: time_tracking:timesheets',
	},
	'timeTracking.listHourEntries': {
		riskLevel: 'read',
		description:
			'Returns a paginated list of time tracking hour entries. Supports OData-style `filter` and `sort` query parameters. Pagination is page-based via `page` and `pageSize` (defaults: page 1, pageSize 50, min 10, max 200). Filterable fields: `timesheetId`, `employeeId`, `date`. Sortable fields: `date`, `updatedAt`. Default sort is `date desc`. OAuth Scopes: time_tracking:timesheets',
	},
	'timeTracking.listProjectTasks': {
		riskLevel: 'read',
		description:
			'Returns a paginated list of tasks for the specified time tracking project. Tasks are filtered by `statuses[]`, which defaults to `active`, and optionally by an OData-style `filter`. OAuth Scopes: time_tracking:project',
	},
	'timeTracking.listProjects': {
		riskLevel: 'read',
		description:
			'Returns a paginated list of time tracking projects. Supports OData-style `filter` and `sort` query parameters. Pagination is page-based via `page` and `pageSize` (defaults: page 1, pageSize 100, max 500). OAuth Scopes: time_tracking:project',
	},
	'timeTracking.listShiftDifferentials': {
		riskLevel: 'read',
		description:
			'Returns a paginated list of time tracking shift differentials. Supports OData-style `filter` and `sort` query parameters. Pagination is page-based via `page` and `pageSize` (defaults: page 1, pageSize 20, max 100). Archived rows are excluded by default; include them with `filter=archived eq true`. Soft-deleted rows are never returned. OAuth Scopes: time_tracking:shift_differentials',
	},
	'timeTracking.listTimeTrackingConfigurations': {
		riskLevel: 'read',
		description:
			'Returns a paginated list of time tracking configurations. Both GLOBAL and GROUP configurations are returned; soft-deleted configurations are never returned. Supports an OData-style `filter`, an `orderBy` sort expression, and `select` sparse fieldsets. Pagination is page-based via `page` and `pageSize` (defaults: page 1, pageSize 20, max 100). OAuth Scopes: time_tracking:configurations',
	},
	'timeTracking.listTimeTrackingEmployees': {
		riskLevel: 'read',
		description:
			'Returns a paginated list of employee time tracking enrollments. Both enabled and disabled enrollments are returned; narrow with the `enabled` filter. Supports an OData-style `filter`, an `orderBy` sort expression, and `select` sparse fieldsets. Pagination is page-based via `page` and `pageSize` (defaults: page 1, pageSize 20, minimum 10, maximum 100). OAuth Scopes: time_tracking:employees',
	},
	'timeTracking.listTimeTrackingImportRows': {
		riskLevel: 'read',
		description:
			'Returns a paginated list of the rows of a time tracking import, in the order they appear in the uploaded file. Rows of a soft-deleted import are not returned. OAuth Scopes: time_tracking:imports',
	},
	'timeTracking.listTimeTrackingImports': {
		riskLevel: 'read',
		description:
			'Returns a paginated list of time tracking imports, newest first. Soft-deleted imports are never returned. OAuth Scopes: time_tracking:imports',
	},
	'timeTracking.listTimeTrackingKiosks': {
		riskLevel: 'read',
		description:
			'Returns a paginated list of time tracking kiosks. Deleted kiosks are never returned. Supports an OData-style `filter`, an `orderBy` sort expression, and `select` sparse fieldsets. Results are sorted by name ascending when `orderBy` is omitted; name ordering is case-insensitive. Pagination is page-based via `page` and `pageSize` (defaults: page 1, pageSize 20, max 100). OAuth Scopes: time_tracking:kiosks',
	},
	'timeTracking.listTimeTrackingTimeClocks': {
		riskLevel: 'read',
		description:
			"Returns a paginated list of the company's time tracking time clocks. Supports an OData-style `filter`, an `orderBy` sort expression, and `select` sparse fieldsets. Results are sorted by name ascending when `orderBy` is omitted; name ordering is case-insensitive. Filtering and sorting are applied in memory over the cached GT Connect list (partner ordering is not relied on). A company with no GT Clocks connected returns an empty list, not a 404. Device health flags are reported as null while device status is temporarily unavailable. Pagination is page-based via `page` and `pageSize` (defaults: page 1, pageSize 20, minimum 10, maximum 100). OAuth Scopes: time_tracking:time_clocks",
	},
	'timeTracking.listTimesheetEntries': {
		riskLevel: 'read',
		description:
			'Returns timesheet entries for all employees, or a filtered subset, within the specified date range. Results include both clock and hour entry types. Dates must fall within the last 365 days and are interpreted in the company timezone. OAuth Scopes: time_tracking',
	},
	'timeTracking.listTimesheets': {
		riskLevel: 'read',
		description:
			'Returns a paginated list of timesheets. Supports OData-style `filter` (fields: `employeeId`, `status`, `startDate`, `endDate`) and `sort` (fields: `startDate`, `endDate`, `approvedAt`, `updatedAt`; default `startDate desc`). Page-based pagination via `page` (default 1) and `pageSize` (default 50, max 200). Future-period timesheets are always excluded. OAuth Scopes: time_tracking:timesheets',
	},
	'timeTracking.updateClockEntry': {
		riskLevel: 'write',
		description:
			"Partially updates a time tracking clock entry identified by its ID. Only the fields present in the body are changed. When `start` or `timezone` change, the entry's `date` and `timesheetId` are recomputed server-side and the entry is moved to the matching timesheet. When `start`, `end` or `timezone` is in the body, the resulting `start` and `end` (the body merged with the stored values) must fall on the same calendar day in the resulting `timezone`; an update that would make the entry cross local midnight, including one ending at exactly 00:00 the next day, is rejected with 422. Submit one entry per day instead. A body that changes none of those three fields is not re-validated against the stored times. Pass `null` for `clockInLocation` / `clockOutLocation` to clear the stored geolocation. OAuth Scopes: time_tracking:timesheets.write",
	},
	'timeTracking.updateHourEntry': {
		riskLevel: 'write',
		description:
			'Partially updates a time tracking hour entry identified by its ID. Only the fields present in the body are changed; the rest retain their prior values. Moving the entry to a date in a different pay period updates the returned timesheetId. OAuth Scopes: time_tracking:timesheets.write',
	},
	'timeTracking.updateProject': {
		riskLevel: 'write',
		description:
			'Partially updates a time tracking project identified by its ID. Only fields provided in the request body are updated; omitted fields are left unchanged. OAuth Scopes: time_tracking:project.write',
	},
	'timeTracking.updateShiftDifferential': {
		riskLevel: 'write',
		description:
			'Partially updates a time tracking shift differential identified by its ID. OAuth Scopes: time_tracking:shift_differentials.write',
	},
	'timeTracking.updateTask': {
		riskLevel: 'write',
		description:
			'Partially updates a time tracking task identified by its ID. Only fields provided in the request body are updated; at least one field must be provided. OAuth Scopes: time_tracking:project.write',
	},
	'timeTracking.updateTimeTrackingConfiguration': {
		riskLevel: 'write',
		description:
			'Updates a time tracking configuration using JSON Merge Patch (RFC 7396) semantics: only the properties present in the body are applied, omitted properties are unchanged, and an explicit null clears a nullable property. Both GLOBAL and GROUP configurations can be updated. Content-Type: application/merge-patch+json is preferred because it names those semantics, but application/json is also accepted. OAuth Scopes: time_tracking:configurations.write',
	},
	'timeTracking.updateTimeTrackingEmployeeEnrollment': {
		riskLevel: 'write',
		description:
			"Enables, disables, or reassigns a single employee's enrollment using JSON Merge Patch (RFC 7396) semantics: only the properties present in the body are applied and omitted properties are unchanged. Content-Type must be `application/merge-patch+json`. When the employee has no enrollment record yet and `enabled` is set to true, one is created. `timezone` and `clockInId` are read-only on this API. Reassigning an employee whose time tracking is currently off requires setting `enabled` to true in the same body, and `configurationId` and `enabledOn` cannot be combined with `enabled: false`. OAuth Scopes: time_tracking:employees.write",
	},
	'timeTracking.updateTimeTrackingImportRow': {
		riskLevel: 'write',
		description:
			'Corrects one row of a time tracking import using JSON Merge Patch (RFC 7396) semantics: only the properties present in the body are applied and omitted properties are unchanged. The row is auto-corrected and re-validated afterwards, so the response carries its refreshed `errors` and `corrections`. While the import is `DRAFT` any data field may be corrected; once it is `COMPLETE` only `hoursWorked` may be sent, and the new value is carried through to the time tracking record the row created. `Content-Type: application/merge-patch+json` is preferred because it names those semantics, but `application/json` is also accepted. OAuth Scopes: time_tracking:imports.write',
	},
	'timeTracking.updateTimeTrackingKiosk': {
		riskLevel: 'write',
		description:
			'Updates a time tracking kiosk using JSON Merge Patch (RFC 7396) semantics. Only the kiosk `name` is mutable. Content-Type: application/merge-patch+json is preferred because it names those semantics, but application/json is also accepted. OAuth Scopes: time_tracking:kiosks.write',
	},
	'timeTracking.updateTimeTrackingTimeClock': {
		riskLevel: 'write',
		description:
			'Updates a time tracking time clock using JSON Merge Patch (RFC 7396) semantics: only the properties present in the body are applied. Only `name` and `timezone` are mutable, and at least one of them must be provided. Both changes are written through to the GT Clocks partner; writes are never served from cache, so a write returns 503 with a Retry-After header when the partner is unreachable. A successful write invalidates the cached device list so the next read reflects the change. Content-Type: application/merge-patch+json is preferred because it names those semantics, but application/json is also accepted. OAuth Scopes: time_tracking:time_clocks.write',
	},
	'training.createEmployeeTrainingRecord': {
		riskLevel: 'write',
		description:
			"Creates a new training record for the specified employee. The 'completed' date (yyyy-mm-dd) and 'type' (training type ID) are required. Optional fields include instructor, hours, credits, notes, and cost. The authenticated caller must have permission to add trainings for the employee. OAuth Scopes: training.write",
	},
	'training.createTrainingCategory': {
		riskLevel: 'write',
		description:
			"Creates a new training category. The 'name' field is required. Returns the created TrainingCategory on success. The authenticated caller must have access to training settings. OAuth Scopes: training.write",
	},
	'training.createTrainingType': {
		riskLevel: 'write',
		description:
			"Creates a new training type. Only 'name' is required; all other fields are optional. When 'renewable' is true, 'frequency' (months between renewals) must also be provided. The 'dueFromHireDate' field is only valid when 'required' is true. The authenticated caller must have access to training settings. OAuth Scopes: training.write",
	},
	'training.deleteEmployeeTrainingRecord': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete an existing employee training record. The authenticated caller must have permission to view and edit the employee and training type. OAuth Scopes: training.write',
	},
	'training.deleteTrainingCategory': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete an existing training category. The authenticated caller must have access to training settings. OAuth Scopes: training.write',
	},
	'training.deleteTrainingType': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete an existing training type. The authenticated caller must have access to training settings. Deleting a training type will only be successful if all employee trainings for this type have been removed prior to this request. OAuth Scopes: training.write',
	},
	'training.listEmployeeTrainings': {
		riskLevel: 'read',
		description:
			"Returns all training records for the specified employee as an object keyed by training record ID. Use the optional 'type' query parameter to filter by training type ID. Fields such as instructor, credits, hours, and cost are only included when enabled in the company's training settings. The authenticated caller must have permission to view the employee. OAuth Scopes: training",
	},
	'training.listTrainingCategories': {
		riskLevel: 'read',
		description:
			'Returns all training categories for the company as an object keyed by category ID. Each entry contains the category ID and name. The authenticated caller must have access to training settings. OAuth Scopes: training',
	},
	'training.listTrainingTypes': {
		riskLevel: 'read',
		description:
			'Returns all training types for the company as an object keyed by training type ID. Each entry includes the training name, renewable status, renewal frequency, required status, due-date window for new hires, category, link URL, description, and self-completion permission. The authenticated caller must have access to training settings. OAuth Scopes: training',
	},
	'training.updateEmployeeTrainingRecord': {
		riskLevel: 'write',
		description:
			"Updates an existing employee training record. The 'completed' date (yyyy-mm-dd) is required; all other fields are optional. Returns the updated TrainingRecord with HTTP 201. Returns 405 when the record cannot be updated. The authenticated caller must have permission to edit trainings for the employee. OAuth Scopes: training.write",
	},
	'training.updateTrainingCategory': {
		riskLevel: 'write',
		description:
			'Updates the name of an existing training category. Returns 409 if a category with the same name already exists. The authenticated caller must have access to training settings. OAuth Scopes: training.write',
	},
	'training.updateTrainingType': {
		riskLevel: 'write',
		description:
			'Updates an existing training type. Only provided fields are updated. To remove a category, pass an empty string or null for the category field. Returns 405 when the training type cannot be modified. The authenticated caller must have access to training settings. OAuth Scopes: training.write',
	},
	'webhooks.createWebhook': {
		riskLevel: 'write',
		description:
			"Creates a new webhook for the authenticated user. The webhook will fire when the specified events occur or when any of the monitored fields change. The `monitorFields` array is required when `events` includes `employee.updated` or `employee_with_fields.updated`. If `events` is omitted, it defaults to `['employee_with_fields.updated', 'employee_with_fields.deleted', 'employee_with_fields.created']`, which means `monitorFields` is required by default. The `format` field is required. The response includes a `privateKey` that should be used to verify the authenticity of incoming webhook payloads via HMAC-SHA256. This key is only returned at creation time and cannot be retrieved again. For more details refer to the [webhooks documentation](https://documentation.bamboohr.com/docs/webhooks), including guides for [event-based](https://documentation.bamboohr.com/docs/event-based-webhooks) and [field-based](https://documentation.bamboohr.com/docs/field-based-webhooks) webhooks. For details on th",
	},
	'webhooks.deleteWebhook': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Permanently removes a webhook owned by the authenticated user. A webhook can only be deleted by the same credentials that created it; attempting to delete another user's webhook returns 403. Use List Webhooks to find webhook IDs. OAuth Scopes: webhooks.write",
	},
	'webhooks.getPostFields': {
		riskLevel: 'read',
		description:
			'Returns an object containing the employee fields that can be included in the webhook post body for field-based webhooks. Also includes the related table and page records referenced by those fields. Use the field IDs or aliases from this response in the `postFields` map when creating or updating a field-based webhook. OAuth Scopes: webhooks',
	},
	'webhooks.getWebhook': {
		riskLevel: 'read',
		description:
			'Returns the full configuration of a single webhook owned by the authenticated user, including its name, URL, format, monitored fields and post fields when applicable, events, creation datetime, and last-sent datetime. Returns 403 if the webhook exists but belongs to a different user, and 404 if the webhook does not exist. OAuth Scopes: webhooks',
	},
	'webhooks.listMonitorFields': {
		riskLevel: 'read',
		description:
			'Returns the list of employee fields that can be monitored by a webhook. Monitor fields are only applicable to webhooks that use update events (`employee.updated` or `employee_with_fields.updated`). Use the field IDs or aliases from this response in the `monitorFields` array when creating or updating a webhook via Create Webhook or Update Webhook. OAuth Scopes: webhooks',
	},
	'webhooks.listWebhookLogs': {
		riskLevel: 'read',
		description:
			'Returns an array of recent delivery log entries for a webhook. Use List Webhooks to find webhook IDs. Logs cover the last 14 days and are limited to 200 entries. The `lastAttempted` and `lastSuccess` fields are usually UTC datetimes in `YYYY-MM-DD HH:MM:SS` format, but may instead contain status strings such as `Webhook Not Found`. Returns an empty array if no deliveries have occurred in the lookback window. **Rate limiting:** This endpoint is rate-limited. When the rate limit is exceeded the server still returns HTTP 200, but the body is `{"error":{"code":429,"message":"Over rate limit, please try again in 60 seconds"}}` instead of the log array. Callers should check for this shape before processing the response as a log list. OAuth Scopes: webhooks',
	},
	'webhooks.listWebhooks': {
		riskLevel: 'read',
		description:
			'Returns all webhooks owned by the authenticated user. Each entry is a summary with the webhook\'s ID, name, URL, creation datetime, and last-fired datetime. Returns an empty array when no webhooks exist. Use "Get Webhook" to retrieve the full configuration of a specific webhook, including monitored fields and post fields when applicable, and events. OAuth Scopes: webhooks',
	},
	'webhooks.updateWebhook': {
		riskLevel: 'write',
		description:
			"Performs a full replacement update of a webhook — all request body fields overwrite existing values, so omitted optional fields revert to defaults. The `monitorFields` array must be non-empty when the webhook's events include `employee.updated` or `employee_with_fields.updated` (the default event set includes `employee_with_fields.updated`). The private key is not regenerated on update. Use List Webhooks to discover webhook IDs. OAuth Scopes: webhooks.write",
	},
} as const satisfies RequiredPluginEndpointMeta<typeof bamboohrEndpointsNested>;
