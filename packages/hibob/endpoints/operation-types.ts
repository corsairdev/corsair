// Generated from HiBob's OpenAPI spec (https://apidocs.hibob.com/llms.txt,
// fetched 2026-12-08); hibob-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every field optional and nullable and keep unknown fields, matching how
// the zod output schemas parse. Regenerate rather than edit.

import type { FileInput } from 'corsair/http';

export type HiBobJsonValue =
	| null
	| boolean
	| number
	| string
	| HiBobJsonValue[]
	| { [key: string]: HiBobJsonValue | undefined };

export const HIBOB_OPERATION_IDS = [
	'actualPayments.search',
	'adjustments.create',
	'applicationFormAnswers.search',
	'applications.search',
	'avatars.get',
	'avatars.getByEmail',
	'avatars.update',
	'balance.list',
	'bankAccounts.create',
	'bankAccounts.delete',
	'bankAccounts.list',
	'bankAccounts.update',
	'candidateEducations.search',
	'candidateExperiences.search',
	'candidateLanguages.search',
	'candidateProfessionalAssociationsMemberships.search',
	'candidateQualificationsLicenses.search',
	'candidateSkills.search',
	'candidateVolunteerExperiences.search',
	'candidates.search',
	'changes.list',
	'clockIn.create',
	'clockOut.update',
	'companyPeopleEmployeeTables.listMetadataMetadata',
	'companyReports.downloadDownload',
	'confidential.create',
	'confidential.delete',
	'custom.create',
	'customTables.create',
	'customTables.delete',
	'customTables.get',
	'customTables.listForEmployees',
	'customTables.listMetadata',
	'customTables.update',
	'dailyBreakdown.search',
	'deduction.create',
	'deduction.delete',
	'deduction.listForEmployees',
	'deduction.update',
	'dependents.create',
	'dependents.delete',
	'dependents.listForEmployees',
	'dependents.update',
	'docs.getPeople',
	'docsPeopleConfidential.createUpload',
	'docsPeopleFolders.createUpload',
	'employeeFields.create',
	'employeeFields.delete',
	'employeeFields.list',
	'employeeFields.update',
	'employeeTables.listMetadata',
	'employees.invite',
	'employees.revokeAccess',
	'employees.search',
	'employees.setStartDate',
	'employees.terminate',
	'employers.search',
	'employers.searchMetadata',
	'employment.create',
	'employment.delete',
	'employment.list',
	'employment.listForEmployees',
	'employment.update',
	'entitlement.create',
	'entitlement.delete',
	'entitlement.listForEmployees',
	'entitlement.update',
	'entries.create',
	'entries.delete',
	'entries.search',
	'entries.update',
	'equities.create',
	'equities.delete',
	'equities.list',
	'equities.listForEmployees',
	'equities.update',
	'evaluationScorecardTemplates.search',
	'evaluations.search',
	'events.search',
	'folders.delete',
	'folders.listMetadata',
	'goalCycles.listMetadata',
	'goalCycles.search',
	'goalTypes.listMetadata',
	'goalTypes.search',
	'goals.create',
	'goals.delete',
	'goals.listMetadata',
	'goals.search',
	'goals.update',
	'goals.updateStatus',
	'history.list',
	'import.create',
	'interviews.search',
	'jobAds.get',
	'jobAds.search',
	'jobFamilies.list',
	'jobFamilies.listMetadata',
	'jobFamilyGroups.list',
	'jobFamilyGroups.listMetadata',
	'jobOpenings.search',
	'jobProfiles.listMetadata',
	'jobProfiles.search',
	'jobRoles.list',
	'jobRoles.listMetadata',
	'keyResults.create',
	'keyResults.delete',
	'keyResults.listMetadata',
	'keyResults.search',
	'keyResults.update',
	'keyResults.updateProgress',
	'lifecycle.list',
	'lifecycle.listForEmployees',
	'namedLists.create',
	'namedLists.delete',
	'namedLists.get',
	'namedLists.list',
	'namedLists.update',
	'names.list',
	'offers.search',
	'outtoday.list',
	'people.create',
	'people.get',
	'people.search',
	'people.update',
	'people.updateEmail',
	'peopleCustomTables.listMetadataMetadata',
	'policies.list',
	'policyTypes.get',
	'policyTypes.list',
	'position.list',
	'position.search',
	'positionBudget.create',
	'positionBudget.listMetadata',
	'positionBudget.search',
	'positionBudget.update',
	'positionOpenings.create',
	'positionOpenings.delete',
	'positionOpenings.listMetadata',
	'positionOpenings.search',
	'positionOpenings.update',
	'positions.cancel',
	'positions.create',
	'positions.update',
	'proficiencyLevels.list',
	'profiles.list',
	'projectClients.listMetadata',
	'projectClients.search',
	'projectTasks.archive',
	'projectTasks.create',
	'projectTasks.listMetadata',
	'projectTasks.restore',
	'projectTasks.search',
	'projectTasks.update',
	'projects.archive',
	'projects.create',
	'projects.listMetadata',
	'projects.restore',
	'projects.search',
	'projects.update',
	'reasonCodes.create',
	'reasonCodes.list',
	'reports.download',
	'reports.downloadAsync',
	'reports.list',
	'requests.create',
	'requests.delete',
	'requests.get',
	'rightToWork.create',
	'rightToWork.delete',
	'rightToWork.listForEmployees',
	'rightToWork.update',
	'salaries.create',
	'salaries.delete',
	'salaries.list',
	'salaries.listForEmployees',
	'scheduleCancellation.create',
	'shared.create',
	'shared.delete',
	'skills.archive',
	'skills.create',
	'skills.search',
	'skills.update',
	'summaries.search',
	'tasks.complete',
	'tasks.list',
	'tasks.listByEmployee',
	'training.create',
	'training.delete',
	'training.list',
	'upload.create',
	'variable.create',
	'variable.delete',
	'variable.list',
	'variable.listForEmployees',
	'variable.update',
	'whosout.list',
	'wizards.list',
	'work.create',
	'work.delete',
	'work.list',
	'work.listForEmployees',
	'work.update',
	'workLocations.search',
	'workLocations.searchMetadata',
] as const;

export type HiBobOperationId = (typeof HIBOB_OPERATION_IDS)[number];

/** Field IDs that can be requested in `fields` on the search request and that can appear as keys on each result item. Use these IDs to project a subset of the response and to discover the available calendar event fields. */
export type HiBobCalendarEventFieldIdInput =
	| '/calendarEvent/id'
	| '/calendarEvent/name'
	| '/calendarEvent/startDate'
	| '/calendarEvent/endDate'
	| '/calendarEvent/datePortion'
	| '/calendarEvent/eventSource'
	| '/calendarEvent/eventType'
	| '/calendarEvent/isWorkingDay'
	| '/calendarEvent/siteId'
	| '/calendarEvent/calendarId'
	| '/calendarEvent/coverImage'
	| '/calendarEvent/visibility';

/** The filter field ID. */
export type HiBobCalendarEventFilterFieldIdInput =
	| '/calendarEvent/startDate'
	| '/calendarEvent/calendarId'
	| '/calendarEvent/eventType'
	| '/calendarEvent/siteId';

export type HiBobCurrencyValueInput = {
	value: number;
	/** Three-letter currency code. */
	currency: string;
};

/** Object with column IDs as keys and their values */
export type HiBobCustomTableCreateEntryInput = Record<string, number | string>;

/** Defines the request as either the entire day (all_day) or no hours at all (vacant). */
export type HiBobDiffSpecHoursPortionDayDurationInput = {
	/** The type of day duration */
	dayDurationType: 'portionDayDuration';
	/** The portion of the day */
	portion: 'all_day' | 'vacant';
};

/** Field IDs that can be requested in `fields` on the employee-calendar search request and that appear as keys on each result item. Use these IDs to project a subset of the response and to discover the available employee-calendar fields. */
export type HiBobEmployeeCalendarFieldIdInput =
	| '/employeeCalendar/employeeId'
	| '/employeeCalendar/calendarId'
	| '/employeeCalendar/calendarName'
	| '/employeeCalendar/source'
	| '/employeeCalendar/siteId';

/** Field IDs that can be used as `fieldId` on an employee-calendar search filter. Only these paths are applied by the search implementation; other `EmployeeCalendarFieldId` values are available in `fields` but must not be used as filters. `EMPLOYEE_ID` is mandatory — every request must include at… */
export type HiBobEmployeeCalendarFilterFieldIdInput =
	| '/employeeCalendar/employeeId'
	| '/employeeCalendar/calendarId'
	| '/employeeCalendar/siteId'
	| '/employeeCalendar/source';

export type HiBobEmployeeCalendarSearchFilterInput = {
	/** Field ID to filter by. Must be one of the supported filter field IDs (see `EmployeeCalendarFilterFieldId`). */
	fieldId: HiBobEmployeeCalendarFilterFieldIdInput;
	/** Comparison operator for this filter. Only `equals` is supported for every filter field in this operation. */
	operator: string;
	/** Filter values, always sent as JSON strings. **Important:** Some API consoles (including ReadMe "Try It") rebuild the request from YAML examples and may drop quotes around large numeric-looking strings, which turns them into JSON numbers and breaks this API (and can truncate snowflake-style ids… */
	values: Array<string>;
};

export type HiBobEmployeeFilterInput = {
	/** The field ID to filter by (dot notation, as returned by Fields metadata). Supported values: <code>root.id</code>, <code>root.email</code>. Any other field ID returns 400 HTTP error. */
	fieldPath?: 'root.id' | 'root.email';
	/** Supported operators: “equals” <br /> Any other operator will get a response of 400 HTTP error. */
	operator?: string;
	/** The list of values to compare with the operator. An Empty list will result in 400 HTTP error. */
	values?: Array<string>;
};

/** A single employer search filter. */
export type HiBobEmployerFilterInput = {
	/** Field ID to filter by. Must be one of the filterable employer field IDs; any other value returns 400. */
	fieldId: string;
	/** Comparison operator for this filter. Common operators are `equals` and `in`. Unsupported operators return 400. */
	operator: string;
	/** Filter values, always sent as JSON strings. */
	values: Array<string>;
};

/** Attendance entry create item using duration reporting (date + duration). */
export type HiBobEntryCreateItemDurationInput = {
	/** Must be attendanceEntry */
	objectType: 'attendanceEntry';
	/** Fields for an entry using **duration** reporting (date + duration). Required: employeeId, type, reportingMethod (duration), clockInDate, duration. */
	fields: {
		/** The employee ID. */
		'/attendanceEntry/employeeId': {
			value?: string;
		};
		/** Entry type — either "work" or "break". */
		'/attendanceEntry/type': {
			value?: 'work' | 'break';
		};
		/** Must be "duration" for this schema. */
		'/attendanceEntry/reportingMethod': {
			value?: 'duration';
		};
		/** Entry date only (YYYY-MM-DD). Required for duration reporting. For start-end reporting you do not send this field — the date is taken from <code>clockInTime</code> automatically. */
		'/attendanceEntry/clockInDate': {
			value?: string;
		};
		/** Duration in minutes. Required for duration reporting. Maximum 24 hours (1440 minutes) per entry. */
		'/attendanceEntry/duration': {
			value?: number;
		};
		/** Reason code for the attendance entry. The value must be a valid string ID from the company's "Time Log Entry Reason" list (timeLogEntryReason). Use the <a href="https://apidocs.hibob.com/reference/get_company-named-lists-listname" target="_blank">company lists metadata endpoint</a> to retrieve… */
		'/attendanceEntry/reasonCode'?: {
			value?: string;
		};
		/** Free-text notes for the attendance entry. This parameter is optional. */
		'/attendanceEntry/notes'?: {
			value?: string;
		};
		/** Project ID for project tracking. This parameter is optional. Use the <a href="#operation/post_attendance-projects-search">Search projects</a> endpoint to get available project IDs. */
		'/attendanceEntry/projectId'?: {
			value?: number;
		};
		/** Task ID for task tracking. This parameter is optional. Use the <a href="#operation/post_attendance-project-tasks-search">Search tasks</a> endpoint to get available task IDs for a given project. */
		'/attendanceEntry/taskId'?: {
			value?: number;
		};
	};
};

/** Attendance entry create item using start-end reporting (clock-in and optional clock-out). */
export type HiBobEntryCreateItemStartEndInput = {
	/** Must be attendanceEntry */
	objectType: 'attendanceEntry';
	/** Fields for an entry using <b>start-end</b> reporting (clock-in and optional clock-out). Required: employeeId, type, reportingMethod (startEnd), clockInTime. <b>clockOutTime is optional</b>—omit it to create an open (clocked-in) entry. */
	fields: {
		/** The employee ID. */
		'/attendanceEntry/employeeId': {
			value?: string;
		};
		/** Entry type — either "work" or "break". */
		'/attendanceEntry/type': {
			value?: 'work' | 'break';
		};
		/** Must be "startEnd" for this schema. */
		'/attendanceEntry/reportingMethod': {
			value?: 'startEnd';
		};
		/** Clock-in as a <b>timestamp</b> (date + time, e.g. ISO 8601). Required for start-end reporting. The <b>date part</b> of this timestamp is the entry date; the system uses it automatically. */
		'/attendanceEntry/clockInTime': {
			/** Timestamp (date + time) in date-time format (e.g. ISO 8601). */
			value?: string;
		};
		/** Clock-out as a <b>timestamp</b> (date + time, e.g. ISO 8601). <b>Optional when creating an entry</b>—omit to create an open (clocked-in) entry; include to close the entry. When provided, the <b>date part</b> must be the same as the date in <code>clockInTime</code>; if clock-out is on another… */
		'/attendanceEntry/clockOutTime'?: {
			/** Timestamp (date + time) in date-time format (e.g. ISO 8601). */
			value?: string;
		};
		/** Reason code for the attendance entry. This parameter is optional. Must be a valid string ID from the company's "Time Log Entry Reason" list. Use the <a href="https://apidocs.hibob.com/reference/get_company-named-lists-listname" target="_blank">company lists metadata endpoint</a> to retrieve the… */
		'/attendanceEntry/reasonCode'?: {
			value?: string;
		};
		/** Free-text notes for the attendance entry. This parameter is optional. */
		'/attendanceEntry/notes'?: {
			value?: string;
		};
		/** Project ID for project tracking. This parameter is optional. Use the <a href="#operation/post_attendance-projects-search">Search projects</a> endpoint to get available project IDs. */
		'/attendanceEntry/projectId'?: {
			value?: number;
		};
		/** Task ID for task tracking. This parameter is optional. Use the <a href="#operation/post_attendance-project-tasks-search">Search tasks</a> endpoint to get available task IDs for a given project. */
		'/attendanceEntry/taskId'?: {
			value?: number;
		};
	};
};

/** Attendance entry update item for duration reporting (date + duration). */
export type HiBobEntryUpdateItemDurationInput = {
	/** Must be attendanceEntry */
	objectType: 'attendanceEntry';
	/** Fields for updating an entry that uses **duration** reporting. Required: id, reportingMethod (duration), duration. Read-only: employeeId, clockInDate, clockOutDate, type. */
	fields: {
		/** The unique identifier of the attendance entry to update. */
		'/attendanceEntry/id': {
			value?: number;
		};
		/** Must be "duration" and must match the existing entry. */
		'/attendanceEntry/reportingMethod'?: {
			value?: 'duration';
		};
		/** Duration in minutes. Required for duration entry update. Maximum 24 hours (1440 minutes) per entry. */
		'/attendanceEntry/duration'?: {
			value?: number;
		};
		/** Reason code for the attendance entry. This parameter is optional. Must be a valid string ID from the company's "Time Log Entry Reason" list. Use the <a href="https://apidocs.hibob.com/reference/get_company-named-lists-listname" target="_blank">company lists metadata endpoint</a> to retrieve the… */
		'/attendanceEntry/reasonCode'?: {
			value?: string;
		};
		/** Free-text notes for the attendance entry. This parameter is optional. */
		'/attendanceEntry/notes'?: {
			value?: string;
		};
		/** Update the project for this entry. This parameter is optional. Use the <a href="#operation/post_attendance-projects-search">Search projects</a> endpoint to get available project IDs. */
		'/attendanceEntry/projectId'?: {
			value?: number;
		};
		/** Update the task for this entry. This parameter is optional. Use the <a href="#operation/post_attendance-project-tasks-search">Search tasks</a> endpoint to get available task IDs for a given project. */
		'/attendanceEntry/taskId'?: {
			value?: number;
		};
	};
};

/** Attendance entry update item for start-end reporting (clock-in and optional clock-out). */
export type HiBobEntryUpdateItemStartEndInput = {
	/** Must be attendanceEntry */
	objectType: 'attendanceEntry';
	/** Fields for updating an entry that uses **start-end** reporting. Required: id, reportingMethod (startEnd), clockInTime. clockOutTime is optional. Read-only: employeeId, clockInDate, clockOutDate, type. */
	fields: {
		/** The unique identifier of the attendance entry to update. */
		'/attendanceEntry/id': {
			value?: number;
		};
		/** Must be "startEnd" and must match the existing entry. */
		'/attendanceEntry/reportingMethod'?: {
			value?: 'startEnd';
		};
		/** Clock-in timestamp. Required for start-end entry update. The value already includes the date; the clock-in date is derived from this timestamp. */
		'/attendanceEntry/clockInTime'?: {
			/** Timestamp as string in date-time format (e.g. ISO 8601). */
			value?: string;
		};
		/** Clock-out timestamp. Optional — omit to leave the entry open (clocked-in). Must be on the <b>same date</b> as <code>clockInTime</code>; if clock-out is on another day, the API returns an error. Split cross-midnight work into two entries (e.g. one till 23:59, one from 00:00 the next day). */
		'/attendanceEntry/clockOutTime'?: {
			/** Timestamp as string in date-time format (e.g. ISO 8601). */
			value?: string;
		};
		/** Reason code for the attendance entry. This parameter is optional. Must be a valid string ID from the company's "Time Log Entry Reason" list. Use the <a href="https://apidocs.hibob.com/reference/get_company-named-lists-listname" target="_blank">company lists metadata endpoint</a> to retrieve the… */
		'/attendanceEntry/reasonCode'?: {
			value?: string;
		};
		/** Free-text notes for the attendance entry. This parameter is optional. */
		'/attendanceEntry/notes'?: {
			value?: string;
		};
		/** Update the project for this entry. This parameter is optional. Use the <a href="#operation/post_attendance-projects-search">Search projects</a> endpoint to get available project IDs. */
		'/attendanceEntry/projectId'?: {
			value?: number;
		};
		/** Update the task for this entry. Optional. Use the <a href="#operation/post_attendance-project-tasks-search">Search tasks</a> endpoint to get available task IDs for a given project. */
		'/attendanceEntry/taskId'?: {
			value?: number;
		};
	};
};

export type HiBobFilterInstructionInput = {
	/** The field id to filter by.<br /> Supported fields: “/position/status”, "/position/name", "/position/hasOpenRequests" , "position/id".<br />Any other path will get a response of 400 HTTP error. */
	fieldId: string;
	/** Supported operators: “equals”, "notEqual".<br />Any other operator will get a response of 400 HTTP error. */
	operator: string;
	/** List of values to compare.<br />Empty list will result in 400 HTTP error. */
	values: Array<string>;
};

/** An event indicating clock-in, clock-out or both, and the entry type */
export type HiBobImportAttendanceEventInput = {
	/** The id value to identify the customer by. Will fetch the employee based on the field (type) selected in <i>idType</i>. */
	id: string;
	/** The timestamp to log as a clock-in date-time in local time */
	clockIn?: string;
	/** The timestamp to log as a clock-out date-time in local time. */
	clockOut?: string;
	/** The entry type can be either "work" or "break". If not passed, "work" type will be assumed.<br> **Important**: Break entries are supported only with 'immediate' import method. To learn more, see <a href="https://help.hibob.com/hc/en-us/articles/8108619113745" target="_blank">Import attendance… */
	entryType?: string;
};

export type HiBobJobAdFilterInstructionInput = {
	/** The field ID to filter by. An invalid ID will return 400 HTTP error. */
	fieldId:
		| '/jobAd/id'
		| '/jobAd/title'
		| '/jobAd/departmentId'
		| '/jobAd/employmentTypeId'
		| '/jobAd/siteId'
		| '/jobAd/jobAdSiteId'
		| '/jobAd/workspaceTypeId'
		| '/jobAd/languageCode'
		| '/jobAd/jobOpeningId';
	/** Supported operators. Any other operator will get a response of 400 HTTP error. */
	operator: 'equals' | 'notEqual';
	/** List of values to compare.<br />An empty list willreturn 400 HTTP error. For numeric fields such as `/jobAd/jobOpeningId`, `/jobAd/siteId`, and `/jobAd/jobAdSiteId`, values may be numbers or numeric strings. */
	values: Array<string | number>;
};

export type HiBobJobProfilesFilterInstructionInput = {
	/** Field ID to filter by. Supported fields: /jobProfile/id, /jobProfile/status, /jobProfile/jobFamilyGroupId, /jobProfile/jobFamilyId, /jobProfile/jobRoleId. Any other path will get a response of 400 HTTP error. */
	fieldId:
		| '/jobProfile/id'
		| '/jobProfile/status'
		| '/jobProfile/jobFamilyGroupId'
		| '/jobProfile/jobFamilyId'
		| '/jobProfile/jobRoleId';
	/** Supported operators: equals, notEqual. Any other operator will get a response of 400 HTTP error. */
	operator: 'equals' | 'notEqual';
	/** List of values to compare. Empty list will result in 400 HTTP error. */
	values: Array<string>;
};

/** Field-selection options for a metadata search. */
export type HiBobMetadataFieldsSelectorInput = {
	/** Field properties to fetch. When empty, only the default `id` and `type` are returned. Additional supported properties: `isRequired`, `status`, `displayName`, `description`, `validations`. */
	properties?: Array<string> | null;
	/** Filters over fields. When empty, all active fields are returned. Supported filter properties: `status` and `id`. */
	filters?: Array<HiBobMetadataFilterInput> | null;
};

/** A single field filter — narrows the returned fields by a field property. */
export type HiBobMetadataFilterInput = {
	/** Field property to filter on. Supported: `status` and `id`. */
	property: string;
	/** Comparison operator. Commonly `equals`. */
	operator: string;
	/** Values to compare against, as JSON strings. */
	values: Array<string>;
};

export type HiBobPositionBudgetFilterInstructionInput = {
	/** The field id to filter by.<br /> Supported fields: <br />“/positionBudget/id” <br />Any other path will get a response of 400 HTTP error. */
	fieldId: string;
	/** Supported operators: “equals”, "notEqual".<br />Any other operator will get a response of 400 HTTP error. */
	operator: string;
	/** List of values to compare.<br />Empty list will result in 400 HTTP error. */
	values: Array<string>;
};

export type HiBobPositionOpeningFilterInstructionInput = {
	/** The field id to filter by.<br /> Supported fields: <br>“/positionOpening/id”, <br>“/positionOpening/status” (possible values: "vacant", "starting", "filled", "departing") <br />"/positionOpening/positionOpeningName". <br />Any other path will get a response of 400 HTTP error. */
	fieldId: string;
	/** Supported operators: “equals”, "notEqual".<br />Any other operator will get a response of 400 HTTP error. */
	operator: string;
	/** List of values to compare.<br />Empty list will result in 400 HTTP error. */
	values: Array<string>;
};

/** A single proficiency-level entry attached to a skill. When `/skill/proficiencyLevels` is supplied on create or update, the full array replaces the skill's existing proficiency-level content. */
export type HiBobProficiencyLevelAssignmentInput = {
	/** Numeric ID of an existing company proficiency level. Discover valid IDs with `GET /v1/skills/proficiency-levels`. */
	proficiencyLevelId: number;
	/** Description of what this skill looks like at that proficiency level. Up to 1000 characters. */
	description?: string | null;
};

export type HiBobProjectCreateRequestObjectInput = {
	/** Type of the object */
	objectType: 'project';
	/** Project fields for create request */
	fields: {
		/** The project name must be unique */
		'/project/name': {
			value?: string;
		};
		/** The description of this project to explain what the project is about */
		'/project/description'?: {
			value?: string;
		};
		/** If tracking by project, this field is mandatory. It determines Whether this project is billable when tracking billing by project. If tracking by task, you must not pass this field. */
		'/project/billable'?: {
			value?: boolean;
		};
		/** This is a reference to a project client. Use the <a href="/reference/post_attendance-project-clients-search" target="_blank">project client search endpoint</a> to get the client ID you should pass here. */
		'/project/clientReference'?: {
			value?: number;
		};
		/** Employees assigned to this project. Only assigned employees can log attendance entries for the project. Use `mode=all` to allow all employees or `mode=explicit` to specify employees in `employeeIds`. See <a href="/reference/post_people-search" target="_blank">Search for employees</a> to get the… */
		'/project/audienceSelector': {
			value?: {
				mode?: 'all' | 'explicit';
				/** An array of employee IDs to assign. Note that if using `mode=all` this array will be ignored. */
				employeeIds?: Array<string>;
			};
		};
		/** Required for tracking billing by task. When `taskIds` is provided, project's `billable` parameter in not allowed. The attendance entries are tracked at the task level, and the billable flag of the task determines whether the attendance entry is billable or not. Employees assigned to the project… */
		'/project/taskIds'?: {
			value?: Array<number>;
		};
		/** Employee IDs of the project owners (array of non-empty employee ID strings). Available when Project owners are defined for the project. These are employees that have Project Overview access to the project. See <a href="/reference/post_people-search" target="_blank">Search for employees</a> to… */
		'/project/projectOwners'?: {
			/** Array of non-empty employee ID strings for the project owners. */
			value?: Array<string>;
		};
	};
};

/** Request schema for updating projects. */
export type HiBobProjectUpdateRequestObjectInput = {
	/** Type of the object */
	objectType: 'project';
	/** Project fields for update request (all optional) */
	fields?: {
		/** The project name as provided by the user */
		'/project/name'?: {
			value?: string;
		};
		/** The description of this project */
		'/project/description'?: {
			value?: string;
		};
		/** Whether this project is considered billable or not for tracking billing by project. */
		'/project/billable'?: {
			value?: boolean;
		};
		/** This is a reference to a project client. Use the <a href="/reference/post_attendance-project-clients-search" target="_blank">project client search endpoint</a> to get the client ID. */
		'/project/clientReference'?: {
			value?: number;
		};
		/** Employees assigned to this project. Only assigned employees can log attendance entries for the project. Use `mode=all` to allow all employees or `mode=explicit` to specify employees in `employeeIds`. See <a href="/reference/post_people-search" target="_blank">Search for employees</a> to get the… */
		'/project/audienceSelector'?: {
			value?: {
				mode?: 'all' | 'explicit';
				employeeIds?: Array<string>;
			};
		};
		/** List of task IDs associated with the project. When `taskIds` is defined, time tracking operates at the task level, and billable behavior is determined by each task. Employees assigned to the project must select both a project and a task when logging attendance entries. Use the <a… */
		'/project/taskIds'?: {
			value?: Array<number>;
		};
		/** Employee IDs of the project owners (array of non-empty employee ID strings). Available when Project owners are defined for the project. These are employees that have Project Overview access to the project. Pass an empty array to clear owners. See <a href="/reference/post_people-search"… */
		'/project/projectOwners'?: {
			/** Array of non-empty employee ID strings for the project owners. Pass an empty array to clear all owners. */
			value?: Array<string>;
		};
	};
};

export type HiBobPublicPositionBudgetCreateInput = {
	/** The expected base salary is the fixed amount of money allocated as regular compensation for a position, not including bonuses or other variable pay. */
	'/positionBudget/expectedBaseSalaryCurrencyValue'?: {
		value?: number | null;
	};
	/** Specifies the frequency and timing of salary payments for this budget, such as monthly or weekly. The possible values are a list in Bob (list name: `payPeriod`) */
	'/positionBudget/salaryPayPeriod': {
		value:
			| 'Annual'
			| 'Annual 13'
			| 'Annual 14'
			| 'Hourly'
			| 'Daily'
			| 'Weekly'
			| 'Monthly'
			| 'Monthly 13'
			| 'Monthly 14'
			| 'Quarterly';
	};
	/** The total position cost related to this budget. */
	'/positionBudget/totalPositionCostCurrencyValue'?: {
		value?: number | null;
	};
	/** The currency of the position budget. To obtain the available currency codes, call the <a href="https://apidocs.hibob.com/reference/get_company-named-lists-listname"> Get all company lists Metadata API</a> with `currency` in the listname path parameter. */
	'/positionBudget/currency': {
		value: string;
	};
	'/positionBudget/variablePayPeriod'?: {
		value: 'Quarterly' | 'Monthly' | 'Half-Yearly' | 'Annual';
	};
	'/positionBudget/expectedVariablePayCurrencyValue'?: {
		value: number;
	};
};

export type HiBobPublicPositionBudgetCreateItemInput = {
	objectType: 'positionBudget';
	fields: HiBobPublicPositionBudgetCreateInput;
};

export type HiBobPublicPositionBudgetUpdateInput = {
	'/positionBudget/expectedBaseSalaryCurrencyValue'?: {
		value?: number;
	};
	'/positionBudget/salaryPayPeriod'?: {
		value?:
			| 'Annual'
			| 'Annual 13'
			| 'Annual 14'
			| 'Hourly'
			| 'Daily'
			| 'Weekly'
			| 'Monthly'
			| 'Monthly 13'
			| 'Monthly 14'
			| 'Quarterly';
	};
	'/positionBudget/totalPositionCostCurrencyValue'?: {
		value?: number;
	};
	/** The currency of the position budget. To obtain the available currency codes, call the <a href="https://apidocs.hibob.com/reference/get_company-named-lists-listname"> Get all company lists Metadata API</a> with `currency` in the listname path parameter. */
	'/positionBudget/currency'?: {
		value?: string;
	};
	'/positionBudget/variablePayPeriod'?: {
		value?: 'Quarterly' | 'Monthly' | 'Half-Yearly' | 'Annual';
	};
	'/positionBudget/expectedVariablePayCurrencyValue'?: {
		value?: number;
	};
};

export type HiBobPublicPositionBudgetUpdateItemInput = {
	objectType: 'positionBudget';
	fields: HiBobPublicPositionBudgetUpdateInput;
};

export type HiBobPublicPositionCreateInput = {
	/** A unique identifier combined with text, numbers, and other characters of your choosing. When creating a position without passing the name, this will be automatically filled by the system, but it can be changed to reflect the format chosen by your organization. */
	'/position/name'?: {
		value?: string | null;
	};
	/** The date from which this position is budgeted for and should be filled. This can be different from the Start date if the position is filled later than expected. This is a mandatory field. */
	'/position/effectiveDate': {
		value: string;
	};
	/** The manager's position backend-id (a reference to the manager's position in Bob), that allows the creation of a hierarchical org structure. */
	'/position/managerPositionId'?: {
		value?: number | null;
	};
	/** The position's type is an open list of values in Bob. The value must be a valid list item. Out-of-the-box values include: `Growth`, `Promotion`, `Replacement` (list name: `positionType`). */
	'/position/positionType'?: {
		value?: string | null;
	};
	/** A numeric field representing the job % allocated to each “chair.” This is a mandatory field. */
	'/position/fte': {
		value: number;
	};
	/** The position's employment type is an open list (list name: `payrollEmploymentType`) of values taken from your company’s Employment table. Out-of-the-box values: `Permanent`, `Temporary`, `Apprentice`, `Contractor`, `Non-guaranteed`. */
	'/position/employmentType'?: {
		value?: string | null;
	};
	/** The position's department. Possible values are list-items from the department list in Bob (list name: `department`). */
	'/position/department': {
		value: string;
	};
	/** The position's site. Possible values are list-items from the sites list in Bob (list name: `site`). */
	'/position/site': {
		value: number;
	};
	/** The backend ID of the job profile assigned to this position. Use the Job Catalog API to retrieve job profiles and their IDs. <br><br> **Note**: You must use **Job Catalog 2.0** in order to have access to job profiles. */
	'/position/jobProfile': {
		value: number;
	};
	/** Reason for changing or creating this position. */
	'/position/reason'?: {
		value?: string | null;
	};
	'/position/positionOpening': HiBobPublicPositionOpeningCreateItemInput;
	'/position/positionBudget'?: HiBobPublicPositionBudgetCreateItemInput;
};

export type HiBobPublicPositionCreateItemInput = {
	objectType: 'position';
	fields: HiBobPublicPositionCreateInput;
};

export type HiBobPublicPositionOpeningCreateInput = {
	/** A unique identifier for each opening within a position. Using the API you can provide the name that reflects the format chosen by your organization. If not passed, the system will automatically fill this out. */
	'/positionOpening/positionOpeningName'?: {
		value?: string | null;
	};
	/** The expected start date is the realistic forecast of the date on which the position should be filled. This is a mandatory field. */
	'/positionOpening/expectedStartDate': {
		value: string;
	};
	/** A list of possible recruitment status for the position opening. Out-of-the-box values include: `open`, `onHold`, and `closed` (list name: `recruitmentStatus`). */
	'/positionOpening/recruitmentStatus'?: {
		value?: string | null;
	};
};

export type HiBobPublicPositionOpeningCreateItemInput = {
	objectType: 'positionOpening';
	fields: HiBobPublicPositionOpeningCreateInput;
};

export type HiBobPublicPositionOpeningUpdateInput = {
	/** A unique identifier for each opening within a position. Using the API you can provide the name that reflects the format chosen by your organization. If not passed, the system will automatically fill this out. */
	'/positionOpening/positionOpeningName'?: {
		value?: string | null;
	};
	/** The expected start date is the realistic forecast of the date on which the position should be filled. This is a mandatory field. */
	'/positionOpening/expectedStartDate'?: {
		value?: string;
	};
	/** A list of possible recruitment status for the position opening. Out-of-the-box values include: `open`, `onHold`, and `closed` (list name: `recruitmentStatus`). */
	'/positionOpening/recruitmentStatus'?: {
		value?: string | null;
	};
};

export type HiBobPublicPositionOpeningUpdateItemInput = {
	objectType: 'positionOpening';
	fields: HiBobPublicPositionOpeningUpdateInput;
};

export type HiBobPublicPositionUpdateInput = {
	/** A unique identifier combined with text, numbers, and other characters of your choosing. When creating a position without passing the name, this will be automatically filled by the system, but it can be changed to reflect the format chosen by your organization. */
	'/position/name'?: {
		value?: string | null;
	};
	/** The date from which this position is budgeted for and should be filled. This can be different from the Start date if the position is filled later than expected. */
	'/position/effectiveDate'?: {
		value?: string;
	};
	/** The manager's position backend-id (a reference to the manager's position in Bob), that allows the creation of a hierarchical org structure. */
	'/position/managerPositionId'?: {
		value?: number;
	};
	/** The position's type is an open list of values in Bob. The value must be a valid list item. Out-of-the-box values include: `Growth`, `Promotion`, `Replacement` (list name: `positionType`). */
	'/position/positionType'?: {
		value?: string;
	};
	/** A numeric field representing the job % allocated to each “chair.” */
	'/position/fte'?: {
		value?: number;
	};
	/** The position's employment type is an open list (list name: `payrollEmploymentType`) of values taken from your company’s Employment table. Out-of-the-box values: `Permanent`, `Temporary`, `Apprentice`, `Contractor`, `Non-guaranteed`. */
	'/position/employmentType'?: {
		value?: string;
	};
	/** The position's department. Possible values depend on the values of the department list (list name: `department`). */
	'/position/department'?: {
		value?: string;
	};
	/** The position's site. Possible values are list-items from the sites list in Bob (list name: `site`). */
	'/position/site'?: {
		value?: number;
	};
	/** The backend ID of the job profile assigned to this position. Use the Job Catalog API to retrieve job profiles and their IDs. <br><br> **Note**: You must use **Job Catalog 2.0** in order to have access to job profiles. */
	'/position/jobProfile'?: {
		value?: number;
	};
	/** Reason for changing or creating this position. */
	'/position/reason'?: {
		value?: string;
	};
};

export type HiBobPublicPositionUpdateItemInput = {
	objectType: 'position';
	fields: HiBobPublicPositionUpdateInput;
};

export type HiBobSearchFilterInput = {
	/** Field ID to filter by. */
	fieldId: HiBobCalendarEventFilterFieldIdInput;
	/** Comparison operator for this filter. The allowed values depend on the `fieldId`: - `/calendarEvent/startDate`: **only** `from` or `to` (paired to form a mandatory inclusive date range — see search operation docs). - `/calendarEvent/calendarId`, `/calendarEvent/siteId`,… */
	operator: string;
	/** Filter values, always sent as JSON strings. - For date filters (`/calendarEvent/startDate` with operator `from` or `to`): provide exactly one ISO 8601 calendar date string `YYYY-MM-DD` (e.g. `"2024-01-31"`) — no time-of-day, no timezone offset. The paired mandatory `from`/`to` range on… */
	values: Array<string>;
};

/** A skill to archive, resolved by its `/skill/source` + `/skill/externalId` locator. */
export type HiBobSkillArchiveItemInput = {
	/** External source system that owns this skill. Required — part of the locator. */
	'/skill/source': string;
	/** External ID of the skill in the source system. Required — part of the locator. */
	'/skill/externalId': string;
};

/** A skill to create, expressed as a flat `fieldId: value` object. */
export type HiBobSkillCreateItemInput = {
	/** Skill display name. Required. */
	'/skill/name': string;
	/** External source system that owns this skill. Required; combined with `/skill/externalId` it must be unique per company. */
	'/skill/source': string;
	/** External ID of the skill in the source system. Required; combined with `/skill/source` it must be unique per company. */
	'/skill/externalId': string;
	/** Optional free-text description (up to 1000 characters). */
	'/skill/description'?: string | null;
	/** Optional category display name. If the category does not exist it is created. */
	'/skill/categoryName'?: string | null;
	/** Optional lifecycle status. Defaults to `active` when omitted. */
	'/skill/status'?: HiBobSkillStatusInput | null;
	/** Optional per-skill proficiency-level content. When supplied it becomes the full proficiency-level set for the skill. */
	'/skill/proficiencyLevels'?: Array<HiBobProficiencyLevelAssignmentInput> | null;
};

/** Field IDs that can be requested in `fields` and that appear as keys on each search result item. */
export type HiBobSkillFieldIdInput =
	| '/skill/id'
	| '/skill/name'
	| '/skill/description'
	| '/skill/status'
	| '/skill/categoryName'
	| '/skill/source'
	| '/skill/externalId'
	| '/skill/proficiencyLevels'
	| '/skill/createdAt';

/** Field IDs that may be used as a `fieldId` in a search filter. */
export type HiBobSkillFilterFieldIdInput =
	| '/skill/id'
	| '/skill/name'
	| '/skill/categoryName'
	| '/skill/status'
	| '/skill/source'
	| '/skill/externalId';

/** A single search filter. Only the `equals` operator is supported. */
export type HiBobSkillSearchFilterInput = {
	/** Field ID to filter by (see `SkillFilterFieldId`). */
	fieldId: HiBobSkillFilterFieldIdInput;
	/** Comparison operator. Only `equals` is supported; any other value returns **400 Bad Request**. */
	operator: string;
	/** Filter values, always sent as JSON strings. IDs that look numeric (such as `/skill/id`) must still be sent as strings so large values are not truncated by JSON number precision. */
	values: Array<string>;
};

/** Lifecycle status of a skill. */
export type HiBobSkillStatusInput = 'draft' | 'active' | 'inactive';

/** A skill to update, resolved by its `/skill/source` + `/skill/externalId` locator. Only fields present in the item are changed. */
export type HiBobSkillUpdateItemInput = {
	/** External source system that owns this skill. Required — part of the locator. */
	'/skill/source': string;
	/** External ID of the skill in the source system. Required — part of the locator. */
	'/skill/externalId': string;
	/** New skill display name. */
	'/skill/name'?: string | null;
	/** New free-text description (up to 1000 characters). */
	'/skill/description'?: string | null;
	/** New category display name. Must reference an existing category. */
	'/skill/categoryName'?: string | null;
	/** New lifecycle status. */
	'/skill/status'?: HiBobSkillStatusInput | null;
	/** Full replacement of the skill's proficiency-level content. Omit to leave existing content unchanged; send an empty array to remove all content. */
	'/skill/proficiencyLevels'?: Array<HiBobProficiencyLevelAssignmentInput> | null;
};

/** Defines the request by exact working hours (for example, 10:00-12:00). */
export type HiBobSpecificHoursDayDurationInput = {
	/** The type of day duration */
	dayDurationType: 'specificHoursDayDuration';
	/** Start time of the duration */
	localStartTime: string;
	/** End time of the duration */
	localEndTime: string;
};

export type HiBobTaskCreateRequestObjectInput = {
	/** Type of the object */
	objectType: 'projectTask';
	/** Task fields for create request */
	fields: {
		/** The task name (required) */
		'/projectTask/name': {
			value?: string;
		};
		/** Whether this task is billable (required) */
		'/projectTask/billable': {
			value?: boolean;
		};
	};
};

/** Request schema for updating project tasks */
export type HiBobTaskUpdateRequestObjectInput = {
	/** Type of the object */
	objectType: 'projectTask';
	/** Task fields for update request (all optional) */
	fields: {
		/** The task name */
		'/projectTask/name': {
			value?: string;
		};
		/** Whether this task is billable */
		'/projectTask/billable': {
			value?: boolean;
		};
	};
};

/** A single work-location search filter. The parent employer is already scoped by the path `{employerId}`, so filter within it by other field IDs. */
export type HiBobWorkLocationFilterInput = {
	/** Field ID to filter by. Must be one of the filterable work-location field IDs; any other value returns 400. */
	fieldId: string;
	/** Comparison operator for this filter. Common operators are `equals` and `in`. Unsupported operators return 400. */
	operator: string;
	/** Filter values, always sent as JSON strings. */
	values: Array<string>;
};

export type HiBobWorkingPatternBiWeeklyInput = {
	workingPatternType?: string;
	firstWeek?: {
		sunday?: number;
		monday?: number;
		tuesday?: number;
		wednesday?: number;
		thursday?: number;
		friday?: number;
		saturday?: number;
	};
	secondWeek?: {
		sunday?: number;
		monday?: number;
		tuesday?: number;
		wednesday?: number;
		thursday?: number;
		friday?: number;
		saturday?: number;
	};
	hoursPerDay?: number;
	workingPatternId?: number;
};

export type HiBobWorkingPatternEntryInput =
	| HiBobWorkingPatternHourlyInput
	| HiBobWorkingPatternBiWeeklyInput
	| HiBobWorkingPatternFlexibleInput;

export type HiBobWorkingPatternFlexibleInput = {
	workingPatternType?: string;
	weeklyWorkPercentage?: number;
};

export type HiBobWorkingPatternHourlyInput = {
	workingPatternType?: string;
	days?: {
		sunday?: number;
		monday?: number;
		tuesday?: number;
		wednesday?: number;
		thursday?: number;
		friday?: number;
		saturday?: number;
	};
	hoursPerDay?: number;
	workingPatternId?: number;
};

export type HiBobAboutPart = {
	/** Image URL of the employee's avatar. */
	avatar?: string | null;
	/** An array of the employee's hobbies. */
	hobbies?: Array<string> | null;
	/** An array of the employee's food preferences. */
	foodPreferences?: Array<string> | null;
	/** Employee's social data. */
	socialData?: {
		linkedin?: string | null;
		twitter?: string | null;
		facebook?: string | null;
	} | null;
	/** Employee's super powers. */
	superpowers?: string | null;
};

export type HiBobAboutPartMachineFormat = {
	/** Employee's food preferences. */
	foodPreferences?: Array<string> | null;
	/** Employee's social data. */
	socialData?: {
		linkedin?: string | null;
		twitter?: string | null;
		facebook?: string | null;
	} | null;
	/** Employee's super powers. */
	superpowers?: Array<string> | null;
	/** A list of the employee's hobbies. */
	hobbies?: Array<string> | null;
	/** Employee's about sentence. */
	about?: string | null;
	/** Image URL of the employee's avatar. */
	avatar?: string | null;
};

export type HiBobAboutPartReadable = {
	/** Employee's food preferences. */
	foodPreferences?: string | null;
	/** Employee's super powers. */
	superpowers?: string | null;
	/** A list of the employee's hobbies. */
	hobbies?: string | null;
	/** Employee's about sentence. */
	about?: string | null;
	/** Image URL of the employee's avatar. */
	avatar?: string | null;
};

export type HiBobActualPaymentsSearchResponse = {
	results?: Array<{
		employeeId?: string | null;
		/** The backend-ID of the actual payment table entry */
		id?: number | null;
		payDate?: string | null;
		/** The list of payment types comes with the above out-of-the-box values. To obtain additional user-defined values, you should fetch the list values call the <a href="https://apidocs.hibob.com/reference/get_company-named-lists-listname"> Get all company lists Metadata API</a> with `payType` in the… */
		payType?: string | null;
		amount?: HiBobCurrencyValue | null;
		change?: {
			reason?: string | null;
			changedBy?: string | null;
			changedById?: string | null;
		} | null;
		customColumns?: Record<string, HiBobJsonValue> | null;
	}> | null;
	response_metadata?: {
		/** Contains a string value if there is a 'next' page of data. `null` if there is no more data. Use this value as the `cursor` parameter for pagination to get the next page. */
		next_cursor?: string | null;
	} | null;
};

export type HiBobApplicationFormAnswerSearchResponse = {
	/** Array of application form answer objects */
	items?: Array<HiBobApplicationFormAnswerSearchResponseObject> | null;
	response_metadata?: {
		/** Cursor for next page. Null if no more results. */
		next_cursor?: string | null;
	} | null;
};

/** Flat key-value map of field IDs to values. Only requested fields are included. */
export type HiBobApplicationFormAnswerSearchResponseObject = {
	/** Unique identifier */
	'/applicationFormAnswer/id'?: number | null;
	/** ID of the associated application.<br /><br />To fetch the application, use <a href="https://apidocs.hibob.com/reference/post_hiring-applications-search" target="_blank">Search applications ↗</a>. */
	'/applicationFormAnswer/applicationId'?: number | null;
	/** ID of the application form */
	'/applicationFormAnswer/applicationFormId'?: number | null;
	/** ID of the application form question */
	'/applicationFormAnswer/applicationFormQuestionId'?: number | null;
	/** Answer text */
	'/applicationFormAnswer/answer'?: string | null;
};

export type HiBobApplicationSearchResponse = {
	/** Array of application objects */
	items?: Array<HiBobApplicationSearchResponseObject> | null;
	response_metadata?: {
		/** Cursor for next page. Null if no more results. */
		next_cursor?: string | null;
	} | null;
};

/** Flat key-value map of field IDs to values. Only requested fields are included. */
export type HiBobApplicationSearchResponseObject = {
	/** Unique identifier for the application */
	'/application/id'?: number | null;
	/** Current status of the application. Possible values:<br /> <ul> <li><code>in_progress</code> – In Progress</li> <li><code>withdrawn</code> – Withdrawn</li> <li><code>rejected</code> – Rejected</li> <li><code>pending_rejection</code> – Pending rejection</li> <li><code>pending_hire</code> – Pending… */
	'/application/status'?: string | null;
	/** ID of the associated candidate.<br /><br />To fetch the candidate, use <a href="https://apidocs.hibob.com/reference/post_hiring-candidates-search" target="_blank">Search candidates ↗</a>. ID of the associated candidate.<br /><br />To fetch the candidate, use <a… */
	'/application/candidateId'?: number | null;
	/** ID of the associated job opening.<br /><br />To fetch the job opening, use <a href="https://apidocs.hibob.com/reference/post_hiring-job-openings-search" target="_blank">Search job openings ↗</a>. ID of the associated job opening.<br /><br />To fetch the job opening, use <a… */
	'/application/jobOpeningId'?: number | null;
	/** Pipeline stage ID */
	'/application/stageId'?: number | null;
	/** Identifier of who sourced the application (depends on <code>sourceType</code>; may be an employee ID for internal sourcing).<br /><br />When the value is an employee ID, use <a href="https://apidocs.hibob.com/reference/post_people-identifier" target="_blank">Read company employee fields by… */
	'/application/sourcedBy'?: string | null;
	/** Source instance ID */
	'/application/sourceInstanceId'?: number | null;
	/** Sourcing channel type. Possible values:<br /> <ul> <li><code>api</code> – External Career page</li> <li><code>api_internal</code> – Internal Career page</li> <li><code>free_job_board</code> – Free job board</li> <li><code>paid_job_board</code> – Paid job board</li>… */
	'/application/sourceType'?: string | null;
	/** Internal source identifier */
	'/application/sourceInternalId'?: string | null;
	/** Resolved display name of the person who sourced the application. When <code>sourcedBy</code> is an employee ID, use <a href="https://apidocs.hibob.com/reference/post_people-identifier" target="_blank">Read company employee fields by employee ID ↗</a> for full employee data. */
	'/application/sourcedByNameResolved'?: string | null;
	/** Date when the candidate applied */
	'/application/dateApplied'?: string | null;
	/** Timestamp when the application was created */
	'/application/createdAt'?: string | null;
	/** Timestamp of the last activity on this application */
	'/application/lastActivityTimestamp'?: string | null;
	/** Due date for initial consent */
	'/application/initialConsentDueDate'?: string | null;
	/** Number of days from application to hire */
	'/application/timeToHire'?: number | null;
	/** Employee ID of the person who referred the candidate.<br /><br />To read this employee, use <a href="https://apidocs.hibob.com/reference/post_people-identifier" target="_blank">Read company employee fields by employee ID ↗</a>. */
	'/application/referredBy'?: string | null;
	/** Average evaluation score */
	'/application/evaluationScore'?: number | null;
	/** Overall evaluation recommendation. Possible values:<br /> <ul> <li><code>pending</code> – Pending</li> <li><code>undetermined</code> – Undetermined</li> <li><code>no</code> – No</li> <li><code>yes</code> – Yes</li> <li><code>strong_yes</code> – Strong yes</li> </ul> */
	'/application/evaluationRecommendation'?: string | null;
	/** Number of evaluations submitted */
	'/application/evaluationCount'?: number | null;
	/** Aggregated evaluation summaries per pipeline stage. */
	'/application/evaluations'?: Array<{
		/** Pipeline stage ID */
		stageId?: number | null;
		/** Number of "yes" recommendations */
		yesCount?: number | null;
		/** Number of "no" recommendations */
		noCount?: number | null;
		/** Number of "strong yes" recommendations */
		strongYesCount?: number | null;
		/** Number of pending evaluations */
		pendingCount?: number | null;
		/** Overall recommendation for this stage, computed from individual counts. */
		recommendation?: string | null;
	}> | null;
	/** ID of the job ad the candidate applied through.<br /><br />To fetch the job ad, use <a href="https://apidocs.hibob.com/reference/get_hiring-job-ads-id" target="_blank">Get the details of a single job ad ↗</a>. */
	'/application/jobAdId'?: number | null;
	/** Agency ID (if sourced through an agency) */
	'/application/agencyId'?: number | null;
	/** Candidate reference ID provided by the agency */
	'/application/agencyReferenceId'?: string | null;
	/** Note from the agency */
	'/application/agencyNote'?: string | null;
	/** Agency contact first name */
	'/application/agencyContactFirstName'?: string | null;
	/** Agency contact last name */
	'/application/agencyContactLastName'?: string | null;
	/** Agency contact email */
	'/application/agencyContactEmail'?: string | null;
	/** Desired salary with value and currency. */
	'/application/desiredSalary'?: {
		/** Desired salary amount (e.g. 80000) */
		value?: number | null;
		/** ISO 4217 currency code (e.g. "USD", "EUR", "GBP") */
		currency?: string | null;
	} | null;
	/** Education records associated with this application. Each item uses candidate education field IDs as keys. */
	'/application/education'?: Array<{
		/** School or institution name */
		'/candidateEducation/school'?: string | null;
		/** Field of study or major */
		'/candidateEducation/fieldOfStudy'?: string | null;
		/** Degree type (e.g. "B.Sc", "M.A.", "Ph.D.") */
		'/candidateEducation/degree'?: string | null;
		/** Start date (YYYY-MM-DD) */
		'/candidateEducation/startDate'?: string | null;
		/** Day component of the start date */
		'/candidateEducation/startDateDay'?: number | null;
		/** Month component of the start date */
		'/candidateEducation/startDateMonth'?: number | null;
		/** Year component of the start date */
		'/candidateEducation/startDateYear'?: number | null;
		/** End date (YYYY-MM-DD) */
		'/candidateEducation/endDate'?: string | null;
		/** Day component of the end date */
		'/candidateEducation/endDateDay'?: number | null;
		/** Month component of the end date */
		'/candidateEducation/endDateMonth'?: number | null;
		/** Year component of the end date */
		'/candidateEducation/endDateYear'?: number | null;
	}> | null;
	/** Work experience records associated with this application. Each item uses candidate experience field IDs as keys. */
	'/application/experience'?: Array<{
		/** Job title */
		'/candidateExperience/title'?: string | null;
		/** Company name */
		'/candidateExperience/company'?: string | null;
		/** Industry */
		'/candidateExperience/industry'?: string | null;
		/** Role description or summary */
		'/candidateExperience/summary'?: string | null;
		/** Start date (YYYY-MM-DD) */
		'/candidateExperience/startDate'?: string | null;
		/** Day component of the start date */
		'/candidateExperience/startDateDay'?: number | null;
		/** Month component of the start date */
		'/candidateExperience/startDateMonth'?: number | null;
		/** Year component of the start date */
		'/candidateExperience/startDateYear'?: number | null;
		/** End date (YYYY-MM-DD) */
		'/candidateExperience/endDate'?: string | null;
		/** Day component of the end date */
		'/candidateExperience/endDateDay'?: number | null;
		/** Month component of the end date */
		'/candidateExperience/endDateMonth'?: number | null;
		/** Year component of the end date */
		'/candidateExperience/endDateYear'?: number | null;
		/** Whether this is the current position */
		'/candidateExperience/isCurrent'?: boolean | null;
		/** Duration in days (calculated from start/end dates) */
		'/candidateExperience/durationDays'?: number | null;
	}> | null;
	/** Volunteer experience records. Each item uses candidate volunteer experience field IDs as keys. */
	'/application/volunteerExperience'?: Array<{
		/** Organization name */
		'/candidateVolunteerExperience/organization'?: string | null;
		/** Start date (YYYY-MM-DD) */
		'/candidateVolunteerExperience/startDate'?: string | null;
		/** Day component of the start date */
		'/candidateVolunteerExperience/startDateDay'?: number | null;
		/** Month component of the start date */
		'/candidateVolunteerExperience/startDateMonth'?: number | null;
		/** Year component of the start date */
		'/candidateVolunteerExperience/startDateYear'?: number | null;
		/** End date (YYYY-MM-DD) */
		'/candidateVolunteerExperience/endDate'?: string | null;
		/** Day component of the end date */
		'/candidateVolunteerExperience/endDateDay'?: number | null;
		/** Month component of the end date */
		'/candidateVolunteerExperience/endDateMonth'?: number | null;
		/** Year component of the end date */
		'/candidateVolunteerExperience/endDateYear'?: number | null;
	}> | null;
	/** Professional association memberships. Each item uses candidate professional association membership field IDs as keys. */
	'/application/professionalAssociationsMemberships'?: Array<{
		/** Association or membership name */
		'/candidateProfessionalAssociationMembership/name'?: string | null;
		/** Start date (YYYY-MM-DD) */
		'/candidateProfessionalAssociationMembership/startDate'?: string | null;
		/** Day component of the start date */
		'/candidateProfessionalAssociationMembership/startDateDay'?: number | null;
		/** Month component of the start date */
		'/candidateProfessionalAssociationMembership/startDateMonth'?:
			| number
			| null;
		/** Year component of the start date */
		'/candidateProfessionalAssociationMembership/startDateYear'?: number | null;
	}> | null;
	/** Qualifications and licenses. Each item uses candidate qualifications/license field IDs as keys. */
	'/application/qualificationsLicenses'?: Array<{
		/** Qualification or license name */
		'/candidateQualificationsLicense/qualificationsLicensesName'?:
			| string
			| null;
		/** Issuing body or authority */
		'/candidateQualificationsLicense/qualificationsLicensesBody'?:
			| string
			| null;
		/** Date of issue (YYYY-MM-DD) */
		'/candidateQualificationsLicense/dateOfIssue'?: string | null;
		/** Date of expiry (YYYY-MM-DD) */
		'/candidateQualificationsLicense/dateOfExpiry'?: string | null;
	}> | null;
	/** Timestamp when initial consent was requested */
	'/application/initialConsentRequestedAt'?: string | null;
	/** Offline consent message */
	'/application/offlineConsentMessage'?: string | null;
	/** Employee ID of the person who provided offline consent.<br /><br />To read this employee, use <a href="https://apidocs.hibob.com/reference/post_people-identifier" target="_blank">Read company employee fields by employee ID ↗</a>. */
	'/application/offlineConsentGivenBy'?: string | null;
	/** Date when the candidate is available to start */
	'/application/dateAvailable'?: string | null;
	/** Last employment details */
	'/application/lastEmployment'?: string | null;
	/** ID of the automatic rejection email message */
	'/application/automaticRejectionEmailMessageId'?: number | null;
	/** File name of the imported resume */
	'/application/importResumeFileName'?: string | null;
	/** Whether the application has an associated offer */
	'/application/hasOffer'?: boolean | null;
	/** Workspace type. Possible values:<br /> <ul> <li><code>remote</code> – Remote</li> <li><code>hybrid</code> – Hybrid</li> <li><code>on_site</code> – On-site</li> </ul> */
	'/application/workspaceType'?: string | null;
	/** Site ID.<br /><br />To fetch sites (IDs and names), use <a href="https://apidocs.hibob.com/reference/get_company-named-lists-listname" target="_blank">Get a specific company list by name ↗</a> with path parameter <code>listName</code> set to <code>site</code> (<code>GET… */
	'/application/siteId'?: number | null;
	/** Most recent interview alert. Uses a polymorphic <code>type</code> discriminator to indicate the alert kind. */
	'/application/interviewAlert'?: {
		/** Alert type discriminator */
		type?: string | null;
		/** When the alert was triggered */
		timestamp?: string | null;
		/** Whether the alert has been dismissed */
		isDismissed?: boolean | null;
		/** Whether the alert has been archived */
		isArchived?: boolean | null;
		/** Optional note (present on rescheduled, canceled, request alerts) */
		note?: string | null;
		/** Full name of the employee (present on recruiter_canceled alerts) */
		employeeFullName?: string | null;
		/** Changed field names (present on recruiter_changed_field alerts) */
		fieldNames?: Array<string> | null;
	} | null;
	/** Referral source */
	'/application/referralSource'?: string | null;
	/** Referral notes */
	'/application/referralNotes'?: string | null;
	/** Deprecated. Use `/application/aiMatchingScore` instead. AI-generated CV summary. Contains a short summary, highlights, quick-view data, skills match analysis, and processing status. */
	'/application/cvSummaryDetails'?: {
		/** Brief AI-generated summary of the CV */
		shortSummary?: string | null;
		/** Processing status */
		status?: string | null;
		/** Error message if status is "error" */
		errorMessage?: string | null;
		/** When the summary was generated */
		timestamp?: string | null;
		/** Key highlights from the CV */
		highlights?: Array<{
			/** Highlight sentiment */
			rank?: string | null;
			/** Highlight text */
			text?: string | null;
		}> | null;
		/** Quick-view snapshot of the candidate */
		quickView?: {
			currentRole?: string | null;
			totalExperience?: string | null;
			averageTenure?: string | null;
			industries?: string | null;
			location?: string | null;
			languages?: string | null;
			educationSpecialization?: string | null;
			remoteHybridExperience?: string | null;
			internationalExperience?: string | null;
			managerialExperience?: string | null;
			visaStatus?: string | null;
			roleSpecificInsights?: {
				techStack?: Array<string> | null;
				domainExperience?: Array<string> | null;
			} | null;
		} | null;
		/** Skills match analysis */
		skills?: {
			/** Skills that match the job requirements */
			match?: Array<string> | null;
			/** Required skills not found on the CV */
			missing?: Array<string> | null;
			complementary?: {
				/** Additional complementary skills */
				skills?: Array<string> | null;
				/** Summary of complementary skills */
				summary?: string | null;
			} | null;
		} | null;
	} | null;
	/** Represents the AI-generated CV matching score for this application based on the job opening’s AI matching configuration. The AI Resume Matching feature in Hiring calculates the score when the matching configuration is set up, when a candidate’s CV is uploaded, or when a user manually reruns the… */
	'/application/aiMatchingScore'?: {
		/** Processing status of the AI matching score. Possible values: - `in_progress`: Score calculation is in progress - `completed`: Score was calculated successfully - `failed`: Score calculation failed */
		status?: string | null;
		/** Date and time when the AI matching score calculation was requested. */
		requestedAt?: string | null;
		/** Overall AI matching score from 0 to 100. Present when status is `completed`. */
		score?: number | null;
		/** Brief AI-generated CV summary. Present when status is `completed`. */
		briefCvSummary?: string | null;
		/** Scoring mode used. Present when status is `completed`. Possible values: `criteria_only`, `skills_only`, `combined`. */
		mode?: string | null;
		/** Date and time when the AI matching score calculation completed. */
		scoredAt?: string | null;
		/** Shows the score breakdown between role/job criteria and skills criteria. Present when status is `completed`. */
		calculation?: {
			/** Score contribution from role/job criteria when evaluating the overall match */
			roleCriteriaScore?: number | null;
			/** Score contribution from skills when evaluating the overall match */
			skillScore?: number | null;
			/** Weight percentages applied to skills and role/job criteria when combining component scores into the overall score */
			weightsUsed?: {
				/** The weight percentage applied to skills when evaluating the score */
				skillsWeightPercent?: number | null;
				/** The weight percentage applied to role/job criteria when evaluating the score */
				roleCriteriaWeightPercent?: number | null;
				/** Relative weights applied to skill priority tiers when calculating the skills component score */
				tierWeights?: {
					/** Relative weight applied to critical skills when calculating the skills component score */
					critical?: number | null;
					/** Relative weight applied to important skills when calculating the skills component score */
					important?: number | null;
					/** Relative weight applied to nice-to-have skills when calculating the skills component score */
					niceToHave?: number | null;
				} | null;
			} | null;
			/** Optional notes explaining how the score breakdown was calculated */
			notes?: Array<string> | null;
		} | null;
		/** Shows the breakdown per skill, if evaluated. Present when status is `completed` and skills were evaluated. */
		skillsResults?: Array<{
			/** Name of the skill that was evaluated */
			skill?: string | null;
			/** Priority of the skill in the job opening’s AI matching configuration. Possible values: `critical`, `important`, `nice_to_have`, `not_relevant`. */
			priority?: string | null;
			/** How well the candidate's CV matches this skill. Possible values: `fully_met`, `partially_met`, `not_met`. */
			matchLevel?: string | null;
			/** Match score for this skill from 0 to 100 */
			score?: number | null;
			/** Evidence from the CV that supports the skill match assessment */
			evidence?: Array<string> | null;
		}> | null;
		/** Shows the breakdown per role (`Job` in Bob's UI), if evaluated. Present when status is `completed` and role criteria were evaluated. */
		roleCriteriaResults?: Array<{
			/** Role/job criteria requirement text that was evaluated */
			requirement?: string | null;
			/** How well the candidate's CV matches this role/job criterion. Possible values: `fully_met`, `partially_met`, `not_met`. */
			matchLevel?: string | null;
			/** Match score for this role/job criterion from 0 to 100 */
			score?: number | null;
			/** Evidence from the CV that supports the role/job criteria match assessment */
			evidence?: Array<string> | null;
		}> | null;
		/** Failure reason. Present when status is `failed`. Possible values: `unparseable_cv`, `malformed_response`, `sns_publish_failed`, `ai_platform_error`, `ai_platform_no_result`, `stuck_no_response`, `batch_upload_failed`, `batch_retry_exhausted`, `batch_item_error`. */
		failureType?: string | null;
		/** Error message describing the failure. Present when status is `failed`. */
		errorMessage?: string | null;
	} | null;
	/** Metadata for files attached to this application (id, file name, type, size, status, etc.). This field does not include download URLs; there is no public Hiring API endpoint to download file content by file ID. */
	'/application/files'?: Array<{
		/** File ID */
		id?: number | null;
		/** Application ID */
		applicationId?: number | null;
		/** Original file name */
		fileName?: string | null;
		/** Display name (if different from file name) */
		displayName?: string | null;
		/** File type category */
		fileType?: string | null;
		/** MIME type (e.g. "application/pdf") */
		mimeType?: string | null;
		/** File size in bytes */
		bytesSize?: number | null;
		/** Upload timestamp */
		creationDate?: string | null;
		/** Employee ID of the uploader */
		createdBy?: string | null;
		/** File processing status */
		status?: string | null;
	}> | null;
	/** Timestamp of the last modification to this application */
	'/application/modificationDate'?: string | null;
};

export type HiBobArchiveSkillsOutput = {
	/** Per-item outcomes, in request order. */
	results?: Array<HiBobSkillArchiveItemResult> | null;
};

export type HiBobAttendanceSummarySearchResponse = {
	/** Array of attendance summary objects matching the search criteria */
	items?: Array<HiBobAttendanceSummarySearchResponseObject> | null;
	response_metadata?: {
		/** Opaque cursor for the next page. Provide this value in the `cursor` parameter of the next request to get the next page. When null, there are no more pages. */
		next_cursor?: string | null;
	} | null;
};

export type HiBobAttendanceSummarySearchResponseObject = {
	/** Type of the object */
	objectType?: string | null;
	/** Attendance summary fields. Only fields requested in the search are included. */
	fields?: {
		/** The employee ID */
		'/attendanceSummary/employeeId'?: {
			value?: string | null;
		} | null;
		/** The date range that was requested for this summary */
		'/attendanceSummary/dateRange'?: {
			/** Array with two dates [startDate, endDate] in ISO format */
			value?: Array<string> | null;
		} | null;
		/** Total hours worked in the date range */
		'/attendanceSummary/hoursWorked'?: {
			value?: number | null;
		} | null;
		/** Total potential hours based on attendance policy */
		'/attendanceSummary/potentialHours'?: {
			value?: number | null;
		} | null;
		/** Total payable hours (worked hours + adjustments) */
		'/attendanceSummary/payableHours'?: {
			value?: number | null;
		} | null;
		/** Regular working hours (excluding overtime) */
		'/attendanceSummary/regularHours'?: {
			value?: number | null;
		} | null;
		/** Overtime hours */
		'/attendanceSummary/overtimeHours'?: {
			value?: number | null;
		} | null;
		/** Double overtime hours */
		'/attendanceSummary/doubleOvertimeHours'?: {
			value?: number | null;
		} | null;
		/** Total unpaid break hours deducted */
		'/attendanceSummary/unpaidBreaks'?: {
			value?: number | null;
		} | null;
		/** Hours eligible for premium pay (e.g., bank holidays) */
		'/attendanceSummary/premiumPayEligibleHours'?: {
			value?: number | null;
		} | null;
		/** Hours eligible for premium pay on days covered by the policy’s special day-of-week rate (for example configured weekends or other off days). If that day is a bank holiday, bank holiday premium rules apply instead. */
		'/attendanceSummary/specialRateEligibleHours'?: {
			value?: number | null;
		} | null;
		/** Total overtime hours (overtime + double overtime) */
		'/attendanceSummary/totalOvertimeHours'?: {
			value?: number | null;
		} | null;
		/** Difference between potential hours and payable hours */
		'/attendanceSummary/offset'?: {
			value?: number | null;
		} | null;
		/** Regular hours actually worked (excluding overtime) */
		'/attendanceSummary/workedRegularHours'?: {
			value?: number | null;
		} | null;
	} | null;
};

export type HiBobBalanceResult = {
	/** Employee ID. */
	employeeId?: string | null;
	/** The retrieved balance as of this date. */
	totalBalanceAsOfDate?: number | null;
	/** The retrieved rounded balance as of this date. */
	totalRoundedBalanceAsOfDate?: number | null;
	/** The balance date. */
	pointInTime?: string | null;
	/** The balance as of the cycle start date. */
	startingBalance?: number | null;
	/** The cycle start date. */
	startingBalanceAsOf?: string | null;
	/** Total number of days/hours taken. */
	totalTaken?: number | null;
	/** Total number of days/hours manually adjusted. */
	totalAdminAdjustments?: number | null;
	/** Total number of days/hours adjusted. */
	totalSystemAdjustments?: number | null;
	/** Annual allowance. */
	annualAllowance?: number | null;
	/** Policy name. */
	policy?: string | null;
	/** This field indicates whether the employee is actively assigned to the policy type on the date the balance is requested. `Unassigned` means the employee is not actively assigned to the policy type on the requested date. Balance values may still reflect amounts accrued while the employee was… */
	currentAssignment?: string | null;
};

export type HiBobBankAccountsEntries = {
	values?: Array<HiBobBankAccountsEntryForGet> | null;
	restricted_columns?: HiBobRestrictedColumnsMetadata | null;
};

export type HiBobBankAccountsEntry = {
	/** The list of bank accounts type comes with the above out-of-the-box values. To obtain additional user-defined values, you should fetch the list values call the <a href="https://apidocs.hibob.com/reference/get_company-named-lists-listname"> Get all company lists Metadata API</a> with… */
	bankAccountType?: string | null;
	/** The routing number indicates what bank this account is held in. Relevant for US and Canada. */
	routingNumber?: string | null;
	/** The nickname in Bob to easily identify and personalize this account in Online Banking. */
	accountNickname?: string | null;
	/** The account number is the unique identifier at this bank. */
	accountNumber?: string | null;
	/** The name of the specific financial institution. */
	bankName?: string | null;
	/** The bank's address. */
	branchAddress?: string | null;
	/** The SWIFT Address assigned to the bank in order to send automated international transfers. */
	bicOrSwift?: string | null;
	/** The international bank account number (IBAN) for international transfers. */
	iban?: string | null;
	/** The salary portion allocated for this account. It can be defined as a percentage of the salary, as a fixed amount, or to allocate all of the remaining funds. The list of possible values cannot be modified. The values that correspond to this field should be provided in the 'amount' field. */
	allocation?: string | null;
	/** Use this field to provide the values that correspond to the ‘allocation’ field. If allocation is 'percent' this value represents the percentage of the salary portion to allocate. If allocation is 'amount' this value represents the fixed amount of the salary portion to allocate. If allocation is… */
	amount?: number | null;
	/** An indication whether this bank account is used for bonuses. */
	useForBonus?: boolean | null;
};

export type HiBobBankAccountsEntryForGet = HiBobBankAccountsEntry & {
	/** The unique identifier for the bank account entry. */
	id?: number | null;
	/** The employee ID of the person who last modified this entry. */
	changedBy?: string | null;
};

/** Cursor-paginated bulk response for custom table entries. */
export type HiBobBulkCustomTableResponse = {
	/** Custom table entries grouped by employee. */
	results?: Array<{
		/** Employee ID these entries belong to. */
		employeeId?: string | null;
		/** Custom table entries for this employee on the current page. */
		values?: Array<HiBobCustomTableEntry> | null;
	}> | null;
	/** Pagination metadata for the bulk response. */
	response_metadata?: {
		/** Contains a string value if there is a 'next' page of data. `null` if there is no more data. Use this value as the `cursor` parameter for pagination to get the next page. */
		next_cursor?: string | null;
	} | null;
	/** Permission errors for employees that were requested but could not be read, keyed by employee ID. Empty when every requested employee was read. */
	errors?: Record<
		string,
		{
			/** Machine-readable error code. */
			error?: string | null;
			/** Human-readable explanation of the permission error. */
			message?: string | null;
		}
	> | null;
	restricted_columns?: HiBobRestrictedColumnsMetadata | null;
};

/** Cursor-paginated bulk response for deduction table entries. */
export type HiBobBulkDeductionTableResponse = {
	/** Deduction table entries grouped by employee. */
	results?: Array<{
		/** Employee ID these deduction entries belong to. */
		employeeId?: string | null;
		/** Deduction entries for this employee on the current page. */
		values?: Array<HiBobDeductionEntry> | null;
	}> | null;
	/** Pagination metadata for the bulk response. */
	response_metadata?: {
		/** Contains a string value if there is a 'next' page of data. `null` if there is no more data. Use this value as the `cursor` parameter for pagination to get the next page. */
		next_cursor?: string | null;
	} | null;
	/** Permission errors for employees that were requested but could not be read. In the live JSON payload this is an object keyed by employee ID (`{ "<employeeId>": { "error", "message" } }`); documented as an array of entries (same pattern as other bulk employee-table responses) so the schema stays… */
	errors?: Array<{
		/** Employee ID that could not be accessed. */
		employeeId?: string | null;
		/** Machine-readable error code. */
		error?: string | null;
		/** Human-readable explanation of the permission error. */
		message?: string | null;
	}> | null;
	restricted_columns?: HiBobRestrictedColumnsMetadata | null;
};

/** Cursor-paginated bulk response for dependents table entries. */
export type HiBobBulkDependentsTableResponse = {
	/** Dependents table entries grouped by employee. */
	results?: Array<{
		/** Employee ID these dependent entries belong to. */
		employeeId?: string | null;
		/** Dependent entries for this employee on the current page. */
		values?: Array<HiBobDependentEntry> | null;
	}> | null;
	/** Pagination metadata for the bulk response. */
	response_metadata?: {
		/** Contains a string value if there is a 'next' page of data. `null` if there is no more data. Use this value as the `cursor` parameter for pagination to get the next page. */
		next_cursor?: string | null;
	} | null;
	/** Permission errors for employees that were requested but could not be read. In the live JSON payload this is an object keyed by employee ID (`{ "<employeeId>": { "error", "message" } }`); documented as an array of entries (same pattern as other bulk employee-table responses) so the schema stays… */
	errors?: Array<{
		/** Employee ID that could not be accessed. */
		employeeId?: string | null;
		/** Machine-readable error code. */
		error?: string | null;
		/** Human-readable explanation of the permission error. */
		message?: string | null;
	}> | null;
	restricted_columns?: HiBobRestrictedColumnsMetadata | null;
};

export type HiBobBulkEmploymentTableResponse = {
	results?: Array<{
		employeeId?: string | null;
		values?: Array<HiBobEmploymentEntries> | null;
	}> | null;
	response_metadata?: {
		/** Contains a string value if there is a 'next' page of data. `null` if there is no more data. Use this value as the `cursor` parameter for pagination to get the next page. */
		next_cursor?: string | null;
	} | null;
	errors?: Array<{
		employeeId?: {
			error?: string | null;
			message?: string | null;
		} | null;
	}> | null;
};

/** Cursor-paginated bulk response for entitlement table entries. */
export type HiBobBulkEntitlementTableResponse = {
	/** Entitlement table entries grouped by employee. */
	results?: Array<{
		/** Employee ID these entitlement entries belong to. */
		employeeId?: string | null;
		/** Entitlement entries for this employee on the current page. */
		values?: Array<HiBobEntitlementEntry> | null;
	}> | null;
	/** Pagination metadata for the bulk response. */
	response_metadata?: {
		/** Contains a string value if there is a 'next' page of data. `null` if there is no more data. Use this value as the `cursor` parameter for pagination to get the next page. */
		next_cursor?: string | null;
	} | null;
	/** Permission errors for employees that were requested but could not be read. In the live JSON payload this is an object keyed by employee ID (`{ "<employeeId>": { "error", "message" } }`); documented as an array of entries (same pattern as other bulk employee-table responses) so the schema stays… */
	errors?: Array<{
		/** Employee ID that could not be accessed. */
		employeeId?: string | null;
		/** Machine-readable error code. */
		error?: string | null;
		/** Human-readable explanation of the permission error. */
		message?: string | null;
	}> | null;
	restricted_columns?: HiBobRestrictedColumnsMetadata | null;
};

/** Cursor-paginated bulk response for equity table entries. */
export type HiBobBulkEquitiesTableResponse = {
	/** Equity table entries grouped by employee. */
	results?: Array<{
		/** Employee ID these equity entries belong to. */
		employeeId?: string | null;
		/** Equity entries for this employee on the current page. */
		values?: Array<HiBobEquityEntry> | null;
	}> | null;
	/** Pagination metadata for the bulk response. */
	response_metadata?: {
		/** Contains a string value if there is a 'next' page of data. `null` if there is no more data. Use this value as the `cursor` parameter for pagination to get the next page. */
		next_cursor?: string | null;
	} | null;
	/** Permission errors for employees that were requested but could not be read. In the live JSON payload this is an object keyed by employee ID (`{ "<employeeId>": { "error", "message" } }`); documented as an array of entries (same pattern as other bulk employee-table responses) so the schema stays… */
	errors?: Array<{
		/** Employee ID that could not be accessed. */
		employeeId?: string | null;
		/** Machine-readable error code. */
		error?: string | null;
		/** Human-readable explanation of the permission error. */
		message?: string | null;
	}> | null;
	restricted_columns?: HiBobRestrictedColumnsMetadata | null;
};

export type HiBobBulkLifecycleTableResponse = {
	results?: Array<{
		employeeId?: string | null;
		values?: Array<HiBobLifeCycleEntries> | null;
	}> | null;
	response_metadata?: {
		/** Contains a string value if there is a 'next' page of data. `null` if there is no more data. Use this value as the `cursor` parameter for pagination to get the next page. */
		next_cursor?: string | null;
	} | null;
	errors?: Array<{
		employeeId?: {
			error?: string | null;
			message?: string | null;
		} | null;
	}> | null;
};

/** Cursor-paginated bulk response for right to work table entries. */
export type HiBobBulkRightToWorkTableResponse = {
	/** Right to work table entries grouped by employee. */
	results?: Array<{
		/** Employee ID these right to work entries belong to. */
		employeeId?: string | null;
		/** Right to work entries for this employee on the current page. */
		values?: Array<HiBobRightToWorkEntry> | null;
	}> | null;
	/** Pagination metadata for the bulk response. */
	response_metadata?: {
		/** Contains a string value if there is a 'next' page of data. `null` if there is no more data. Use this value as the `cursor` parameter for pagination to get the next page. */
		next_cursor?: string | null;
	} | null;
	/** Permission errors for employees that were requested but could not be read. In the live JSON payload this is an object keyed by employee ID (`{ "<employeeId>": { "error", "message" } }`); documented as an array of entries (same pattern as other bulk employee-table responses) so the schema stays… */
	errors?: Array<{
		/** Employee ID that could not be accessed. */
		employeeId?: string | null;
		/** Machine-readable error code. */
		error?: string | null;
		/** Human-readable explanation of the permission error. */
		message?: string | null;
	}> | null;
	restricted_columns?: HiBobRestrictedColumnsMetadata | null;
};

export type HiBobBulkSalariesTableResponse = {
	results?: Array<{
		employeeId?: string | null;
		values?: Array<HiBobSalaryEntries> | null;
	}> | null;
	response_metadata?: {
		/** Contains a string value if there is a 'next' page of data. `null` if there is no more data. Use this value as the `cursor` parameter for pagination to get the next page. */
		next_cursor?: string | null;
	} | null;
	errors?: Array<{
		employeeId?: {
			error?: string | null;
			message?: string | null;
		} | null;
	}> | null;
};

/** Cursor-paginated bulk response for variable pay table entries. */
export type HiBobBulkVariableTableResponse = {
	/** Variable pay table entries grouped by employee. */
	results?: Array<{
		/** Employee ID these variable pay entries belong to. */
		employeeId?: string | null;
		/** Variable pay entries for this employee on the current page. */
		values?: Array<HiBobReadVariableEntry> | null;
	}> | null;
	/** Pagination metadata for the bulk response. */
	response_metadata?: {
		/** Contains a string value if there is a 'next' page of data. `null` if there is no more data. Use this value as the `cursor` parameter for pagination to get the next page. */
		next_cursor?: string | null;
	} | null;
	/** Permission errors for employees that were requested but could not be read. In the live JSON payload this is an object keyed by employee ID (`{ "<employeeId>": { "error", "message" } }`); documented as an array of entries (same pattern as other bulk employee-table responses) so the schema stays… */
	errors?: Array<{
		/** Employee ID that could not be accessed. */
		employeeId?: string | null;
		/** Machine-readable error code. */
		error?: string | null;
		/** Human-readable explanation of the permission error. */
		message?: string | null;
	}> | null;
	restricted_columns?: HiBobRestrictedColumnsMetadata | null;
};

export type HiBobBulkWorkTableResponse = {
	results?: Array<{
		employeeId?: string | null;
		values?: Array<HiBobWorkEntries> | null;
	}> | null;
	response_metadata?: {
		/** Contains a string value if there is a 'next' page of data. `null` if there is no more data. Use this value as the `cursor` parameter for pagination to get the next page. */
		next_cursor?: string | null;
	} | null;
	errors?: Array<{
		employeeId?: {
			error?: string | null;
			message?: string | null;
		} | null;
	}> | null;
};

export type HiBobCalendarEvent = {
	/** Unique identifier of the calendar event. Currently read-only — will be used to reference a specific event when update endpoints become available. */
	'/calendarEvent/id'?: string | null;
	/** Display name of the calendar event. */
	'/calendarEvent/name'?: string | null;
	/** The start date of the event as an ISO 8601 calendar date string (`YYYY-MM-DD`), aligned to the timezone of the event's site (`/calendarEvent/siteId`). No time-of-day or timezone offset is included. */
	'/calendarEvent/startDate'?: string | null;
	/** The end date of the event as an ISO 8601 calendar date string (`YYYY-MM-DD`), aligned to the timezone of the event's site (`/calendarEvent/siteId`). No time-of-day or timezone offset is included. */
	'/calendarEvent/endDate'?: string | null;
	/** Indicates which portion of the day the event covers. Possible values: all_day, morning, afternoon. */
	'/calendarEvent/datePortion'?: string | null;
	/** The source that created this event. See `CalendarEventSource` for the full list of supported values (`public_library`, `manual`). */
	'/calendarEvent/eventSource'?: HiBobCalendarEventSource | null;
	/** The event type. See `CalendarEventType` for the full list of supported values (`public_holiday`, `company_closure`). */
	'/calendarEvent/eventType'?: HiBobCalendarEventType | null;
	/** Whether this event falls on a working day. */
	'/calendarEvent/isWorkingDay'?: boolean | null;
	/** The ID of the site associated with this event. */
	'/calendarEvent/siteId'?: string | null;
	/** The ID of the calendar this event belongs to. */
	'/calendarEvent/calendarId'?: string | null;
	/** URL of the cover image for the event, if available. */
	'/calendarEvent/coverImage'?: string | null;
	/** Visibility level of the event (e.g. public, private). */
	'/calendarEvent/visibility'?: string | null;
};

/** Closed list of supported event sources returned in `/calendarEvent/eventSource`. */
export type HiBobCalendarEventSource = string;

/** Closed list of supported event types returned in `/calendarEvent/eventType` (and accepted as filter values for that field). */
export type HiBobCalendarEventType = string;

export type HiBobCandidateEducationSearchResponse = {
	/** Array of candidate education objects */
	items?: Array<HiBobCandidateEducationSearchResponseObject> | null;
	response_metadata?: {
		/** Cursor for next page. Null if no more results. */
		next_cursor?: string | null;
	} | null;
};

/** Flat key-value map of field IDs to values. Only requested fields are included. */
export type HiBobCandidateEducationSearchResponseObject = {
	/** Unique identifier */
	'/candidateEducation/id'?: number | null;
	/** School or university name */
	'/candidateEducation/school'?: string | null;
	/** Field of study */
	'/candidateEducation/fieldOfStudy'?: string | null;
	/** Degree obtained */
	'/candidateEducation/degree'?: string | null;
	/** Start date */
	'/candidateEducation/startDate'?: string | null;
	/** Start date - day component */
	'/candidateEducation/startDateDay'?: number | null;
	/** Start date - month component */
	'/candidateEducation/startDateMonth'?: number | null;
	/** Start date - year component */
	'/candidateEducation/startDateYear'?: number | null;
	/** End date */
	'/candidateEducation/endDate'?: string | null;
	/** End date - day component */
	'/candidateEducation/endDateDay'?: number | null;
	/** End date - month component */
	'/candidateEducation/endDateMonth'?: number | null;
	/** End date - year component */
	'/candidateEducation/endDateYear'?: number | null;
	/** ID of the associated candidate.<br /><br />To fetch the candidate, use <a href="https://apidocs.hibob.com/reference/post_hiring-candidates-search" target="_blank">Search candidates ↗</a>. */
	'/candidateEducation/candidateId'?: number | null;
	/** ID of the associated application.<br /><br />To fetch the application, use <a href="https://apidocs.hibob.com/reference/post_hiring-applications-search" target="_blank">Search applications ↗</a>. */
	'/candidateEducation/applicationId'?: number | null;
};

export type HiBobCandidateExperienceSearchResponse = {
	/** Array of candidate experience objects */
	items?: Array<HiBobCandidateExperienceSearchResponseObject> | null;
	response_metadata?: {
		/** Cursor for next page. Null if no more results. */
		next_cursor?: string | null;
	} | null;
};

/** Flat key-value map of field IDs to values. Only requested fields are included. */
export type HiBobCandidateExperienceSearchResponseObject = {
	/** Unique identifier */
	'/candidateExperience/id'?: number | null;
	/** Job title */
	'/candidateExperience/title'?: string | null;
	/** Company name */
	'/candidateExperience/company'?: string | null;
	/** Industry */
	'/candidateExperience/industry'?: string | null;
	/** Experience summary */
	'/candidateExperience/summary'?: string | null;
	/** Start date */
	'/candidateExperience/startDate'?: string | null;
	/** Start date - day component */
	'/candidateExperience/startDateDay'?: number | null;
	/** Start date - month component */
	'/candidateExperience/startDateMonth'?: number | null;
	/** Start date - year component */
	'/candidateExperience/startDateYear'?: number | null;
	/** End date */
	'/candidateExperience/endDate'?: string | null;
	/** End date - day component */
	'/candidateExperience/endDateDay'?: number | null;
	/** End date - month component */
	'/candidateExperience/endDateMonth'?: number | null;
	/** End date - year component */
	'/candidateExperience/endDateYear'?: number | null;
	/** Whether this is the current position */
	'/candidateExperience/isCurrent'?: boolean | null;
	/** Duration in days */
	'/candidateExperience/durationDays'?: number | null;
	/** ID of the associated candidate.<br /><br />To fetch the candidate, use <a href="https://apidocs.hibob.com/reference/post_hiring-candidates-search" target="_blank">Search candidates ↗</a>. */
	'/candidateExperience/candidateId'?: number | null;
	/** ID of the associated application.<br /><br />To fetch the application, use <a href="https://apidocs.hibob.com/reference/post_hiring-applications-search" target="_blank">Search applications ↗</a>. */
	'/candidateExperience/applicationId'?: number | null;
};

export type HiBobCandidateLanguageSearchResponse = {
	/** Array of candidate language objects */
	items?: Array<HiBobCandidateLanguageSearchResponseObject> | null;
	response_metadata?: {
		/** Cursor for next page. Null if no more results. */
		next_cursor?: string | null;
	} | null;
};

/** Flat key-value map of field IDs to values. Only requested fields are included. */
export type HiBobCandidateLanguageSearchResponseObject = {
	/** Unique identifier */
	'/candidateLanguage/id'?: number | null;
	/** Language name */
	'/candidateLanguage/language'?: string | null;
	/** Proficiency level */
	'/candidateLanguage/proficiency'?: string | null;
	/** ID of the associated candidate.<br /><br />To fetch the candidate, use <a href="https://apidocs.hibob.com/reference/post_hiring-candidates-search" target="_blank">Search candidates ↗</a>. */
	'/candidateLanguage/candidateId'?: number | null;
	/** ID of the associated application.<br /><br />To fetch the application, use <a href="https://apidocs.hibob.com/reference/post_hiring-applications-search" target="_blank">Search applications ↗</a>. */
	'/candidateLanguage/applicationId'?: number | null;
};

export type HiBobCandidateProfessionalAssociationsMembershipsSearchResponse = {
	/** Array of candidate professional associations memberships objects */
	items?: Array<HiBobCandidateProfessionalAssociationsMembershipsSearchResponseObject> | null;
	response_metadata?: {
		/** Cursor for next page. Null if no more results. */
		next_cursor?: string | null;
	} | null;
};

/** Flat key-value map of field IDs to values. Only requested fields are included. */
export type HiBobCandidateProfessionalAssociationsMembershipsSearchResponseObject =
	{
		/** Unique identifier */
		'/candidateProfessionalAssociationsMemberships/id'?: number | null;
		/** Association or membership name */
		'/candidateProfessionalAssociationsMemberships/name'?: string | null;
		/** Start date */
		'/candidateProfessionalAssociationsMemberships/startDate'?: string | null;
		/** Start date - day component */
		'/candidateProfessionalAssociationsMemberships/startDateDay'?:
			| number
			| null;
		/** Start date - month component */
		'/candidateProfessionalAssociationsMemberships/startDateMonth'?:
			| number
			| null;
		/** Start date - year component */
		'/candidateProfessionalAssociationsMemberships/startDateYear'?:
			| number
			| null;
		/** ID of the associated candidate.<br /><br />To fetch the candidate, use <a href="https://apidocs.hibob.com/reference/post_hiring-candidates-search" target="_blank">Search candidates ↗</a>. */
		'/candidateProfessionalAssociationsMemberships/candidateId'?: number | null;
		/** ID of the associated application.<br /><br />To fetch the application, use <a href="https://apidocs.hibob.com/reference/post_hiring-applications-search" target="_blank">Search applications ↗</a>. */
		'/candidateProfessionalAssociationsMemberships/applicationId'?:
			| number
			| null;
	};

export type HiBobCandidateQualificationsLicensesSearchResponse = {
	/** Array of candidate qualifications licenses objects */
	items?: Array<HiBobCandidateQualificationsLicensesSearchResponseObject> | null;
	response_metadata?: {
		/** Cursor for next page. Null if no more results. */
		next_cursor?: string | null;
	} | null;
};

/** Flat key-value map of field IDs to values. Only requested fields are included. */
export type HiBobCandidateQualificationsLicensesSearchResponseObject = {
	/** Unique identifier */
	'/candidateQualificationsLicenses/id'?: number | null;
	/** Qualification or license name */
	'/candidateQualificationsLicenses/qualificationsLicensesName'?: string | null;
	/** Issuing body */
	'/candidateQualificationsLicenses/qualificationsLicensesBody'?: string | null;
	/** Date of issue */
	'/candidateQualificationsLicenses/dateOfIssue'?: string | null;
	/** Date of expiry */
	'/candidateQualificationsLicenses/dateOfExpiry'?: string | null;
	/** ID of the associated candidate.<br /><br />To fetch the candidate, use <a href="https://apidocs.hibob.com/reference/post_hiring-candidates-search" target="_blank">Search candidates ↗</a>. */
	'/candidateQualificationsLicenses/candidateId'?: number | null;
	/** ID of the associated application.<br /><br />To fetch the application, use <a href="https://apidocs.hibob.com/reference/post_hiring-applications-search" target="_blank">Search applications ↗</a>. */
	'/candidateQualificationsLicenses/applicationId'?: number | null;
};

export type HiBobCandidateSearchResponse = {
	/** Array of candidate objects */
	items?: Array<HiBobCandidateSearchResponseObject> | null;
	response_metadata?: {
		/** Cursor for next page. Null if no more results. */
		next_cursor?: string | null;
	} | null;
};

/** Flat key-value map where keys are field IDs (e.g. /candidate/firstName) and values are the field values directly. Only fields with values are included. */
export type HiBobCandidateSearchResponseObject = {
	/** Unique identifier for the candidate */
	'/candidate/id'?: number | null;
	/** First name */
	'/candidate/firstName'?: string | null;
	/** Last name */
	'/candidate/lastName'?: string | null;
	/** Email address */
	'/candidate/email'?: string | null;
	/** Phone number */
	'/candidate/phone'?: string | null;
	/** Professional title */
	'/candidate/title'?: string | null;
	/** Address */
	'/candidate/address'?: string | null;
	/** Candidate photo data. */
	'/candidate/photo'?: {
		/** Internal file ID */
		fileId?: number | null;
		/** URL to the photo image */
		url?: string | null;
		/** Virus scan ID (UUID) */
		scanId?: string | null;
		/** Photo processing status */
		status?: string | null;
	} | null;
	/** Languages spoken by the candidate */
	'/candidate/languages'?: Array<{
		/** Language code (e.g. en, he, es) */
		'/candidateLanguage/language'?: string | null;
		/** Proficiency level. Possible values:<br /> <ul> <li><code>native</code> – Native</li> <li><code>expert</code> – Expert</li> <li><code>advanced</code> – Advanced</li> <li><code>upper intermediate</code> – Upper intermediate</li> <li><code>intermediate</code> – Intermediate</li>… */
		'/candidateLanguage/proficiency'?: string | null;
	}> | null;
	/** Candidate skills */
	'/candidate/skills'?: Array<{
		/** Skill name */
		'/candidateSkills/skillName'?: string | null;
	}> | null;
	/** Social media URL (legacy field) */
	'/candidate/socialMedia'?: string | null;
	/** LinkedIn profile URL */
	'/candidate/socialMediaLinkedIn'?: string | null;
	/** Facebook profile URL */
	'/candidate/socialMediaFacebook'?: string | null;
	/** Instagram profile URL */
	'/candidate/socialMediaInstagram'?: string | null;
	/** Threads profile URL */
	'/candidate/socialMediaThreads'?: string | null;
	/** Twitter/X profile URL */
	'/candidate/socialMediaTwitter'?: string | null;
	/** YouTube channel URL */
	'/candidate/socialMediaYouTube'?: string | null;
	/** Medium profile URL */
	'/candidate/socialMediaMedium'?: string | null;
	/** GitHub profile URL */
	'/candidate/socialMediaGitHub'?: string | null;
	/** Reddit profile URL */
	'/candidate/socialMediaReddit'?: string | null;
	/** Xing profile URL */
	'/candidate/socialMediaXing'?: string | null;
	/** Personal website URL */
	'/candidate/socialMediaPersonalWebsite'?: string | null;
	/** Country */
	'/candidate/country'?: string | null;
	/** City */
	'/candidate/city'?: string | null;
	/** Region or state */
	'/candidate/region'?: string | null;
	/** Education history entries. Each item uses candidate education field IDs as keys. */
	'/candidate/education'?: Array<{
		/** School or institution name */
		'/candidateEducation/school'?: string | null;
		/** Field of study or major */
		'/candidateEducation/fieldOfStudy'?: string | null;
		/** Degree type (e.g. "B.Sc", "M.A.", "Ph.D.") */
		'/candidateEducation/degree'?: string | null;
		/** Start date (YYYY-MM-DD) */
		'/candidateEducation/startDate'?: string | null;
		/** Day component of the start date */
		'/candidateEducation/startDateDay'?: number | null;
		/** Month component of the start date */
		'/candidateEducation/startDateMonth'?: number | null;
		/** Year component of the start date */
		'/candidateEducation/startDateYear'?: number | null;
		/** End date (YYYY-MM-DD) */
		'/candidateEducation/endDate'?: string | null;
		/** Day component of the end date */
		'/candidateEducation/endDateDay'?: number | null;
		/** Month component of the end date */
		'/candidateEducation/endDateMonth'?: number | null;
		/** Year component of the end date */
		'/candidateEducation/endDateYear'?: number | null;
	}> | null;
	/** Work experience entries. Each item uses candidate experience field IDs as keys. */
	'/candidate/experience'?: Array<{
		/** Job title */
		'/candidateExperience/title'?: string | null;
		/** Company name */
		'/candidateExperience/company'?: string | null;
		/** Industry */
		'/candidateExperience/industry'?: string | null;
		/** Role description or summary */
		'/candidateExperience/summary'?: string | null;
		/** Start date (YYYY-MM-DD) */
		'/candidateExperience/startDate'?: string | null;
		/** Day component of the start date */
		'/candidateExperience/startDateDay'?: number | null;
		/** Month component of the start date */
		'/candidateExperience/startDateMonth'?: number | null;
		/** Year component of the start date */
		'/candidateExperience/startDateYear'?: number | null;
		/** End date (YYYY-MM-DD) */
		'/candidateExperience/endDate'?: string | null;
		/** Day component of the end date */
		'/candidateExperience/endDateDay'?: number | null;
		/** Month component of the end date */
		'/candidateExperience/endDateMonth'?: number | null;
		/** Year component of the end date */
		'/candidateExperience/endDateYear'?: number | null;
		/** Whether this is the current position */
		'/candidateExperience/isCurrent'?: boolean | null;
		/** Duration in days (calculated from start/end dates) */
		'/candidateExperience/durationDays'?: number | null;
	}> | null;
	/** Associated Bob employee ID (if the candidate was hired).<br /><br />To read this employee, use <a href="https://apidocs.hibob.com/reference/post_people-identifier" target="_blank">Read company employee fields by employee ID ↗</a>. */
	'/candidate/employeeId'?: string | null;
	/** External user ID */
	'/candidate/externalUserId'?: string | null;
	/** External ID from import */
	'/candidate/importExternalId'?: string | null;
	/** Source identifier */
	'/candidate/sourceId'?: string | null;
	/** Effective date of the candidate source */
	'/candidate/sourceEffectiveDate'?: string | null;
	/** Due date for extended consent request */
	'/candidate/extendConsentDueDate'?: string | null;
	/** Timestamp when extended consent was requested */
	'/candidate/extendedConsentRequestedAt'?: string | null;
	/** Timestamp when the candidate was anonymized */
	'/candidate/anonymizedAt'?: string | null;
	/** Mapping of job opening IDs to application IDs for this candidate.<br /><br />To fetch job openings, use <a href="https://apidocs.hibob.com/reference/post_hiring-job-openings-search" target="_blank">Search job openings ↗</a>. To fetch applications, use <a… */
	'/candidate/jobOpeningsToApplicationIds'?: Array<{
		/** Job opening ID.<br /><br />To fetch the job opening, use <a href="https://apidocs.hibob.com/reference/post_hiring-job-openings-search" target="_blank">Search job openings ↗</a>. */
		jobOpening?: number | null;
		/** Application IDs for this job opening.<br /><br />To fetch applications, use <a href="https://apidocs.hibob.com/reference/post_hiring-applications-search" target="_blank">Search applications ↗</a>. */
		applicationIds?: Array<number> | null;
	}> | null;
	/** File ID for downloaded candidate data */
	'/candidate/dataDownloadFileId'?: string | null;
	/** Timestamp when data download was requested */
	'/candidate/dataDownloadRequestedAt'?: string | null;
	/** Timestamp when data deletion was requested */
	'/candidate/dataDeletionRequestedAt'?: string | null;
	/** Timestamp when data was downloaded */
	'/candidate/dataDownloadedAt'?: string | null;
	/** Sourcing channel type. Possible values:<br /> <ul> <li><code>api</code> – External Career page</li> <li><code>api_internal</code> – Internal Career page</li> <li><code>free_job_board</code> – Free job board</li> <li><code>paid_job_board</code> – Paid job board</li>… */
	'/candidate/sourceType'?: string | null;
	/** Source application ID.<br /><br />To fetch the application, use <a href="https://apidocs.hibob.com/reference/post_hiring-applications-search" target="_blank">Search applications ↗</a>. */
	'/candidate/sourceApplicationId'?: number | null;
	/** Source instance ID */
	'/candidate/sourceInstanceId'?: number | null;
	/** Whether the meeting bot is enabled for this candidate */
	'/candidate/meetingBotEnabled'?: boolean | null;
	/** Timestamp of the last modification to this candidate record */
	'/candidate/modificationDate'?: string | null;
};

export type HiBobCandidateSkillsSearchResponse = {
	/** Array of candidate skills objects */
	items?: Array<HiBobCandidateSkillsSearchResponseObject> | null;
	response_metadata?: {
		/** Cursor for next page. Null if no more results. */
		next_cursor?: string | null;
	} | null;
};

/** Flat key-value map of field IDs to values. Only requested fields are included. */
export type HiBobCandidateSkillsSearchResponseObject = {
	/** Unique identifier */
	'/candidateSkills/id'?: number | null;
	/** Skill name */
	'/candidateSkills/skillName'?: string | null;
	/** ID of the associated candidate.<br /><br />To fetch the candidate, use <a href="https://apidocs.hibob.com/reference/post_hiring-candidates-search" target="_blank">Search candidates ↗</a>. */
	'/candidateSkills/candidateId'?: number | null;
	/** ID of the associated application.<br /><br />To fetch the application, use <a href="https://apidocs.hibob.com/reference/post_hiring-applications-search" target="_blank">Search applications ↗</a>. */
	'/candidateSkills/applicationId'?: number | null;
};

export type HiBobCandidateVolunteerExperienceSearchResponse = {
	/** Array of candidate volunteer experience objects */
	items?: Array<HiBobCandidateVolunteerExperienceSearchResponseObject> | null;
	response_metadata?: {
		/** Cursor for next page. Null if no more results. */
		next_cursor?: string | null;
	} | null;
};

/** Flat key-value map of field IDs to values. Only requested fields are included. */
export type HiBobCandidateVolunteerExperienceSearchResponseObject = {
	/** Unique identifier */
	'/candidateVolunteerExperience/id'?: number | null;
	/** Organization name */
	'/candidateVolunteerExperience/organization'?: string | null;
	/** Start date */
	'/candidateVolunteerExperience/startDate'?: string | null;
	/** Start date - day component */
	'/candidateVolunteerExperience/startDateDay'?: number | null;
	/** Start date - month component */
	'/candidateVolunteerExperience/startDateMonth'?: number | null;
	/** Start date - year component */
	'/candidateVolunteerExperience/startDateYear'?: number | null;
	/** End date */
	'/candidateVolunteerExperience/endDate'?: string | null;
	/** End date - day component */
	'/candidateVolunteerExperience/endDateDay'?: number | null;
	/** End date - month component */
	'/candidateVolunteerExperience/endDateMonth'?: number | null;
	/** End date - year component */
	'/candidateVolunteerExperience/endDateYear'?: number | null;
	/** ID of the associated candidate.<br /><br />To fetch the candidate, use <a href="https://apidocs.hibob.com/reference/post_hiring-candidates-search" target="_blank">Search candidates ↗</a>. */
	'/candidateVolunteerExperience/candidateId'?: number | null;
	/** ID of the associated application.<br /><br />To fetch the application, use <a href="https://apidocs.hibob.com/reference/post_hiring-applications-search" target="_blank">Search applications ↗</a>. */
	'/candidateVolunteerExperience/applicationId'?: number | null;
};

export type HiBobClientSearchResponse = {
	/** Array of project client objects matching the search criteria */
	items?: Array<HiBobClientSearchResponseObject> | null;
	response_metadata?: {
		/** A marker representing the first item on the next page to read. Do not provide it in the first call. Currently ignored for this endpoint. To learn more, see <a href="https://apidocs.hibob.com/reference/pagination-1" target="_blank"> Pagination in Bob's API</a>. */
		next_cursor?: string | null;
	} | null;
};

export type HiBobClientSearchResponseObject = {
	/** Type of the object. */
	objectType?: string | null;
	/** Client fields returned in search response. */
	fields?: {
		/** The unique identifier of the client. */
		'/projectClient/id'?: {
			value?: number | null;
			humanReadable?: string | null;
		} | null;
		/** The client's name as provided by the user. */
		'/projectClient/name'?: {
			value?: string | null;
			humanReadable?: string | null;
		} | null;
	} | null;
};

export type HiBobCreateSkillsOutput = {
	/** Per-item outcomes, in request order. */
	results?: Array<HiBobSkillBulkItemResult> | null;
};

export type HiBobCurrencyValue = {
	value?: number | null;
	/** Three-letter currency code. */
	currency?: string | null;
};

export type HiBobCustomTableColumn = {
	/** The ID of the column */
	id?: string | null;
	/** The name of the column */
	name?: string | null;
	/** The description of the column */
	description?: string | null;
	/** Flag which means that column must be present during creation and its value can't be null during update */
	mandatory?: boolean | null;
	/** The type of the column. Supported column types: text, text-area, number, date, list, multi-list, hierarchy-list, currency, employee-reference, document. */
	type?: string | null;
	typeData?: {
		/** The ID of the list in the /v1/company/named-lists endpoint. */
		listId?: string | null;
	} | null;
};

export type HiBobCustomTableEntriesList = {
	values?: Array<HiBobCustomTableEntry> | null;
	restricted_columns?: HiBobRestrictedColumnsMetadata | null;
};

/** The row data depends on what is defined in the table's schema, use HiBob Custom Table Metadata API to get list of defined columns. The only property that's always present is ID and ChangeBy. */
export type HiBobCustomTableEntry = {
	/** The ID of the row */
	id?: number | null;
	/** The backend ID of the user that changed the value */
	changedBy?: string | null;
};

export type HiBobCustomTableMetadata = {
	/** The identifier of custom table */
	id?: string | null;
	/** The ID of the category to which the custom table belongs */
	category?: string | null;
	/** The name of custom table */
	name?: string | null;
	/** The description of custom table */
	description?: string | null;
	columns?: Array<HiBobCustomTableColumn> | null;
};

export type HiBobCustomTableMetadataList = {
	tables?: Array<HiBobCustomTableMetadata> | null;
};

export type HiBobCycleObject = {
	/** The type of the object */
	objectType?: string | null;
	/** Goal cycle fields */
	fields?: {
		/** The unique identifier for the cycle */
		id?: {
			value?: number | null;
		} | null;
		/** The display name of the cycle */
		name?: {
			value?: string | null;
		} | null;
		/** The start date of the cycle */
		startDate?: {
			value?: string | null;
		} | null;
		/** The end date of the cycle */
		endDate?: {
			value?: string | null;
		} | null;
	} | null;
};

export type HiBobDailyBreakdownSearchResponse = {
	/** Array of daily breakdown objects matching the search criteria */
	items?: Array<HiBobDailyBreakdownSearchResponseObject> | null;
	response_metadata?: {
		/** Opaque cursor for the next page. Provide this value in the `cursor` parameter of the next request to get the next page. When null, there are no more pages. */
		next_cursor?: string | null;
	} | null;
};

export type HiBobDailyBreakdownSearchResponseObject = {
	/** Type of the object */
	objectType?: string | null;
	/** The available daily breakdown fields. Only fields that are specified in the fields filter in the request will be returned. */
	fields?: {
		/** The employee ID */
		'/dailyBreakdown/employeeId'?: {
			value?: string | null;
		} | null;
		/** The date this daily breakdown applies to */
		'/dailyBreakdown/date'?: {
			/** Date in ISO format (YYYY-MM-DD) */
			value?: string | null;
		} | null;
		/** Hours worked on this day */
		'/dailyBreakdown/hoursWorked'?: {
			value?: number | null;
		} | null;
		/** Potential hours for this day based on attendance policy */
		'/dailyBreakdown/potentialHours'?: {
			value?: number | null;
		} | null;
		/** Payable hours for this day */
		'/dailyBreakdown/payableHours'?: {
			value?: number | null;
		} | null;
		/** Regular working hours (excluding overtime) */
		'/dailyBreakdown/regularHours'?: {
			value?: number | null;
		} | null;
		/** Overtime hours for this day */
		'/dailyBreakdown/overtimeHours'?: {
			value?: number | null;
		} | null;
		/** Double overtime hours for this day */
		'/dailyBreakdown/doubleOvertimeHours'?: {
			value?: number | null;
		} | null;
		/** Unpaid break hours deducted on this day */
		'/dailyBreakdown/unpaidBreaks'?: {
			value?: number | null;
		} | null;
		/** Hours eligible for premium pay on this day */
		'/dailyBreakdown/premiumPayEligibleHours'?: {
			value?: number | null;
		} | null;
		/** Hours eligible for premium pay on days covered by the policy’s special day-of-week rate (for example configured weekends or other off days). If that day is a bank holiday, bank holiday premium rules apply instead. */
		'/dailyBreakdown/specialRateEligibleHours'?: {
			value?: number | null;
		} | null;
		/** Total overtime hours (overtime + double overtime) */
		'/dailyBreakdown/totalOvertimeHours'?: {
			value?: number | null;
		} | null;
		/** Regular hours actually worked on this day (excluding overtime) */
		'/dailyBreakdown/workedRegularHours'?: {
			value?: number | null;
		} | null;
		/** Penalty hours owed for break-compliance violations on this day, based on the break compliance rules configured on the employee's attendance policy. These hours are already included in `payableHours` and already excluded from `regularHours`, so there is no need to add or subtract them yourself.… */
		'/dailyBreakdown/penaltyHours'?: {
			value?: number | null;
		} | null;
		/** Indicates whether the daily attendance entry is approved, meaning it's included in a timesheet that has been submitted and approved. Note: approval status can change as long as the attendance cycle is not locked. To learn more, see https://apidocs.hibob.com/docs/explore-attendance-api. */
		'/dailyBreakdown/isApproved'?: {
			value?: boolean | null;
		} | null;
	} | null;
};

/** Daily durations entry with date and cost. */
export type HiBobDailyDurationsEntry = {
	/** The date in the time off request range. */
	date?: string | null;
	/** The cost deducted from balance for this day. */
	cost?: number | null;
};

/** Daily durations entry with date, cost, and day duration. */
export type HiBobDailyDurationsEntryWithDayDuration = {
	/** The date in the time off request range. */
	date?: string | null;
	dayDuration?: HiBobHoursAndMinutesDayDuration | null;
	/** The cost deducted from balance for this day. */
	cost?: number | null;
};

/** A deduction table entry as returned in bulk reads. */
export type HiBobDeductionEntry = {
	/** The id of the deduction entry. Assigned by the system on create. */
	id?: number | null;
	/** Start of this timeline step (ISO 8601 date). */
	effectiveDate?: string | null;
	/** When this step ceased to be effective (next step or end of timeline). Present on reads only. */
	endEffectiveDate?: string | null;
	/** Whether this row is the current effective deduction for that deduction type. Present on reads only. */
	isCurrent?: boolean | null;
	/** Whether Bob allows delete for this history row. Present on reads only. */
	canBeDeleted?: boolean | null;
	/** Deduction type name (for example `Childcare vouchers`). */
	deduction?: string | null;
	amount?: HiBobCurrencyValue | null;
	/** Optional explicit end date for this deduction period (ISO 8601 date). */
	endDate?: string | null;
	/** Custom column values for this entry, keyed by column id. */
	customColumns?: Record<string, HiBobJsonValue> | null;
	/** Details of the last change and the ID of the user who updated this entry. Present on reads only when available. */
	change?: {
		/** Reason for the last change, when provided. */
		reason?: string | null;
		/** Display name of the user who last changed the entry. */
		changedBy?: string | null;
		/** Employee ID of the user who last changed the entry. */
		changedById?: string | null;
	} | null;
};

export type HiBobDeductionEntryIdResponse = {
	/** The id of the newly created deduction table entry. */
	entryId?: number | null;
};

/** A dependent (children/dependents table) entry as returned in reads. */
export type HiBobDependentEntry = {
	/** The id of the dependent entry. Assigned by the system on create. */
	id?: number | null;
	/** Dependent's first name. */
	firstName?: string | null;
	/** Dependent's surname / last name. */
	surname?: string | null;
	/** Dependent's date of birth (ISO 8601 date). */
	birthDate?: string | null;
	/** Dependent's gender value as stored in Bob. */
	gender?: string | null;
	/** Custom column values for this entry, keyed by column id. */
	customColumns?: Record<string, HiBobJsonValue> | null;
};

export type HiBobDependentEntryIdResponse = {
	/** The id of the newly created dependents table entry. */
	entryId?: number | null;
};

/** Defines the request as either the entire day (all_day) or no hours at all (vacant). */
export type HiBobDiffSpecHoursPortionDayDuration = {
	/** The type of day duration */
	dayDurationType?: string | null;
	/** The portion of the day */
	portion?: string | null;
};

export type HiBobEmployeeCalendar = {
	/** Identifier of the employee this row resolves the calendar for. Echoed back from the requested `employeeId` filter values. */
	'/employeeCalendar/employeeId'?: string | null;
	/** Identifier of the holiday calendar that applies to this employee, after resolution. Sent as a string for consistency with `/calendarEvent/calendarId` and to avoid JSON-number precision loss for snowflake-style IDs. `null` when `source = none` (no calendar configured). */
	'/employeeCalendar/calendarId'?: string | null;
	/** Display name of the resolved calendar. `null` when `calendarId` is `null`. */
	'/employeeCalendar/calendarName'?: string | null;
	/** Where the resolved calendar came from. See `EmployeeCalendarSource` for the full list of supported values (`employment`, `site`, `none`). */
	'/employeeCalendar/source'?: HiBobEmployeeCalendarSource | null;
	/** Identifier of the employee's site (independent of which source supplied the calendar). Sent as a string for consistency with `/calendarEvent/siteId` and to avoid JSON-number precision loss for snowflake-style IDs. `null` when the employee has no site assigned. */
	'/employeeCalendar/siteId'?: string | null;
};

/** Closed list of supported sources returned in `/employeeCalendar/source` (and accepted as filter values for that field). Reflects the calendar-resolution rule applied per employee: `employment` (explicit override on the employment record) takes precedence over `site` (inherited from the… */
export type HiBobEmployeeCalendarSource = string;

export type HiBobEmployeeDocumentResponse = {
	documents?: Array<HiBobEmployeeDocumentWithDownloadLink> | null;
};

export type HiBobEmployeeDocumentWithDownloadLink = {
	/** The name of the document. */
	documentName?: string | null;
	/** The name of the document. */
	downloadLink?: string | null;
};

export type HiBobEmployeeProfile = {
	/** A unique identifier representing a specific employee. */
	id?: string | null;
	/** Employee's first name. */
	firstName?: string | null;
	/** Employee's surname. */
	surname?: string | null;
	/** Employee's email address. */
	email?: string | null;
	/** The employee's display name. This defaults to first name & last name but can be customized. */
	displayName?: string | null;
	personal?: HiBobPersonalPart | null;
	about?: HiBobAboutPart | null;
	work?: HiBobWorkPartMachineFormat | null;
};

export type HiBobEmployeeResponseMachineFormat = {
	/** The full name of the Employee (first name + surname). */
	fullName?: string | null;
	/** The internal IDs of the people the Employee reports to indirectly. */
	'/work/indirectReports'?: Array<string> | null;
	/** The avatar URL of the employee. */
	'/about/avatar'?: {
		value?: string | null;
	} | null;
	/** The email of the person the employee reports to. */
	'/work/reportsTo/email'?: {
		value?: string | null;
	} | null;
	/** Employee's display name. This defaults to first name & last name but can be customized. */
	displayName?: string | null;
	/** The first name of the employee. */
	'/root/firstName'?: {
		value?: string | null;
	} | null;
	/** The internal ID of the employee. */
	'/work/employeeIdInCompany'?: {
		value?: number | null;
	} | null;
	/** The tenure duration in exact years of the employee. */
	'/work/tenureDurationYears'?: {
		value?: number | null;
	} | null;
	/** The food preferences of the employee. */
	'/about/foodPreferences'?: {
		value?: string | null;
	} | null;
	/** The site name of the employee. */
	'/work/site'?: {
		value?: string | null;
	} | null;
	/** The tenure duration in years of the employee (rounded value). */
	'/work/tenureYears'?: {
		value?: string | null;
	} | null;
	/** The full timestamp of creation of the Employee. */
	creationDateTime?: string | null;
	hobbies?: {
		/** An array of the employee's hobbies. */
		value?: Array<string> | null;
	} | null;
	/** The employee's email. */
	'/root/email'?: {
		value?: string | null;
	} | null;
	/** The employee's title. */
	'/work/title'?: {
		value?: string | null;
	} | null;
	employee?: {
		payrollManager?: string | null;
		hrbp?: string | null;
		itAdmin?: string | null;
		buddy?: string | null;
	} | null;
	work?: HiBobWorkPartMachineFormat | null;
	/** The URL of the source of the avatar image. */
	avatarUrl?: string | null;
	/** Employee's surname. */
	secondName?: string | null;
	about?: HiBobAboutPartMachineFormat | null;
	/** The employee's full name. */
	'/root/fullName'?: {
		value?: string | null;
	} | null;
	/** The ID of the employee's company. */
	companyId?: number | null;
	/** The employee's cover image. */
	'/root/coverImageUrl'?: {
		value?: string | null;
	} | null;
	/** The ID of the second level manager of the employee. */
	'/work/secondLevelManager'?: {
		value?: string | null;
	} | null;
	/** The number of people the employee reports to directly. */
	'/work/directReports'?: {
		value?: number | null;
	} | null;
	/** The number of years the employee has been in service. */
	'/work/yearsOfService'?: {
		value?: number | null;
	} | null;
	/** The number of years the employee has been in service previously. */
	'/work/daysOfPreviousService'?: {
		value?: number | null;
	} | null;
	/** Employee's about sentence. */
	'/about/about'?: {
		value?: string | null;
	} | null;
	/** The url for the avatar file of the employee. */
	'/root/avatarUrl'?: {
		value?: string | null;
	} | null;
	/** The start date of the employee in a short format (without the year). */
	'/work/shortStartDate'?: {
		value?: string | null;
	} | null;
	/** The date the employee bacame active. */
	'/work/activeEffectiveDate'?: {
		value?: string | null;
	} | null;
	/** The ID of the employee. */
	'/root/id'?: {
		value?: string | null;
	} | null;
	/** Employee's email address. */
	email?: string | null;
	/** The ID of the employee's manager. */
	'/work/manager'?: {
		value?: string | null;
	} | null;
	/** Employee's surname. */
	surname?: string | null;
	/** The details of the person the employee reports to. */
	'/work/reportsTo'?: {
		value?: {
			displayName?: string | null;
			email?: string | null;
			surname?: string | null;
			firstName?: string | null;
			id?: string | null;
		} | null;
	} | null;
	/** The ID of the employee's company. */
	'/root/companyId'?: {
		value?: number | null;
	} | null;
	/** The display name of the employee. */
	'/root/displayName'?: {
		value?: string | null;
	} | null;
	/** The department of the employee. */
	'/work/department'?: {
		value?: string | null;
	} | null;
	/** The department of the employee. */
	'/work/isManager'?: {
		value?: boolean | null;
	} | null;
	/** The original date the employee started work. */
	'/work/originalStartDate'?: {
		value?: string | null;
	} | null;
	/** The URL of the cover image. */
	coverImageUrl?: string | null;
	/** The ID of the person this employee reports to. */
	'/work/reportsToIdInCompany'?: {
		value?: number | null;
	} | null;
	/** The tenture duration of the employee. */
	'/work/tenureDuration'?: {
		value?: {
			periodISO?: string | null;
			sortFactor?: number | null;
			humanize?: string | null;
		} | null;
	} | null;
	/** The super powers of the employee. */
	'/about/superpowers'?: {
		value?: Array<string> | null;
	} | null;
	/** A unique identifier representing a specific employee. */
	id?: string | null;
	/** Employee's first name. */
	firstName?: string | null;
	/** The site ID of the employee's site. */
	'/work/siteId'?: {
		value?: number | null;
	} | null;
	/** The duration of the employee's employment. */
	'/work/durationOfEmployment'?: {
		value?: {
			periodISO?: string | null;
			sortFactor?: number | null;
			humanize?: string | null;
		} | null;
	} | null;
};

export type HiBobEmployeeResponseReadable = {
	/** The full name of the Employee (first name + surname). */
	fullName?: string | null;
	/** Employee's display name. This defaults to first name & last name but can be customized. */
	displayName?: string | null;
	/** The full timestamp of creation of the Employee. */
	creationDateTime?: string | null;
	work?: HiBobWorkPartReadable | null;
	/** The URL of the source of the avatar image. */
	avatarUrl?: string | null;
	/** Employee's surname. */
	secondName?: string | null;
	about?: HiBobAboutPartReadable | null;
	/** The ID of the employee's company. */
	companyId?: string | null;
	/** Employee's email address. */
	email?: string | null;
	/** Employee's surname. */
	surname?: string | null;
	/** The URL of the cover image. */
	coverImageUrl?: string | null;
	/** A unique identifier representing a specific employee. */
	id?: string | null;
	/** Employee's first name. */
	firstName?: string | null;
};

export type HiBobEmployeeTableMetadata = {
	/** The table ID is the resource name used in the URL to access the table data, in both the per-employee and the bulk forms. For example, `work` in `/people/{id}/work` and `/bulk/people/work` */
	id?: string | null;
	/** The display name of the table as it appears in Bob. */
	name?: string | null;
	/** The description of the table */
	description?: string | null;
	/** The ID of the category to which the table belongs */
	categoryId?: string | null;
	/** The display name of the category to which the table belongs */
	categoryDisplayName?: string | null;
	/** True if the table is effective-dated: each row has an effective date, and the entries form a history */
	historical?: boolean | null;
	/** All the columns of the table, including the out-of-the-box columns and the custom columns defined for the table */
	columns?: Array<HiBobCustomTableColumn> | null;
};

export type HiBobEmployeeTableMetadataList = {
	/** The metadata of the built-in employee tables */
	tables?: Array<HiBobEmployeeTableMetadata> | null;
};

/** Employee read response for <a href="https://apidocs.hibob.com/reference/post_people-search" target="_blank">Search for employees</a>. Contains <b>all</b> matching employees for the request in one <code>employees</code> array (not split across pages). Machine-format field values use… */
export type HiBobEmployees = {
	/** All employees matching the search request and service user scope for this call. */
	employees?: Array<
		HiBobEmployeeResponseReadable | HiBobEmployeeResponseMachineFormat
	> | null;
};

export type HiBobEmployeesPayrollData = {
	employees?: Array<
		HiBobEmployeeResponseReadable & {
			payroll?: {
				employmentType?: HiBobEmploymentEntry | null;
			} | null;
		} & {
			about?: HiBobAboutPartMachineFormat | null;
		}
	> | null;
};

export type HiBobEmployeesProfiles = {
	employees?: Array<HiBobEmployeeProfile> | null;
};

/** A single employer record. Each result item is keyed by path-style field IDs. Smithy member names cannot contain `/`, so each member uses a plain identifier and `@jsonName` exposes the wire-level field-ID key. The employer is country-conditional: `/employer/country` determines which tax and… */
export type HiBobEmployer = {
	/** Unique identifier of the employer. Sent as a string to avoid JSON number-precision loss in clients. */
	'/employer/id'?: string | null;
	/** Registered legal name of the employer. */
	'/employer/legalName'?: string | null;
	/** Primary contact person for the employer. Returns the referenced employee's ID (a string); resolve it to employee details via the <a href="https://apidocs.hibob.com/reference/post_people-search">People search API</a>. */
	'/employer/contactName'?: string | null;
	/** Contact phone number for the employer. */
	'/employer/employerPhoneNumber'?: string | null;
	/** Contact email address for the employer. */
	'/employer/employerEmailAddress'?: string | null;
	/** Doing-business-as name — a name the employer trades under other than its legal name. Present for US employers only. */
	'/employer/doingBusinessAs'?: string | null;
	/** Trading-as name — a name the employer trades under other than its legal name. Present for UK employers only. */
	'/employer/tradingAs'?: string | null;
	/** UK Companies House registration number. Present for UK employers only. Format: 8 digits, or a company-number prefix (for example `SC`, `OC`) followed by 5–6 digits and an optional suffix (for example `12345678`, `SC123456`, `OC555555`). */
	'/employer/companiesHouseRegistration'?: string | null;
	/** Whether the employer supports remote workers. */
	'/employer/supportsRemoteWorkers'?: boolean | null;
	/** First line of the employer's registered address. */
	'/employer/addressLine1'?: string | null;
	/** Second line of the employer's registered address. */
	'/employer/addressLine2'?: string | null;
	/** Postal / ZIP code of the employer's registered address. */
	'/employer/postalCode'?: string | null;
	/** City of the employer's registered address. */
	'/employer/city'?: string | null;
	/** State, province, or region of the employer's registered address. */
	'/employer/stateProvinceRegion'?: string | null;
	/** Country of the employer's registered address, as a country display name from the `countries` list (for example `United States`). */
	'/employer/country'?: string | null;
	/** US Federal Employer Identification Number (FEIN). Present for US employers only. Format: 9 digits (`123456789`) or `XX-XXXXXXX` (`12-3456789`). */
	'/employer/fein'?: string | null;
	/** UK PAYE reference. Present for UK employers only. Format: 3 digits, `/`, then 1–10 alphanumerics (for example `123/A45678`). */
	'/employer/payeReference'?: string | null;
	/** Local tax identifier. Present for non-US, non-UK employers only. */
	'/employer/taxIdentifier'?: string | null;
	/** US North American Industry Classification System (NAICS) code. Present for US employers only. */
	'/employer/naics'?: string | null;
	/** UK Accounts Office reference. Present for UK employers only. Format: 13 characters — 3 digits, `P`, a letter, 7 digits, then a digit or `X` (for example `123PA12345678`). */
	'/employer/accountsOfficeReference'?: string | null;
	/** Organization type, as a value from the `organizationType` list. Present for all non-US employers (UK and rest-of-world). */
	'/employer/organizationType'?: string | null;
	/** Taxpayer type, as a value from the `taxPayerType` list. Present for US employers only. */
	'/employer/taxPayerType'?: string | null;
	/** Lifecycle status of the employer. One of `active` or `inactive`. */
	'/employer/employerStatus'?: string | null;
	/** Payroll validation status of the employer. */
	'/employer/payrollValidationStatus'?: string | null;
	/** Reason associated with the current payroll validation status, when present. */
	'/employer/validationStatusReason'?: string | null;
};

export type HiBobEmploymentEntries = {
	values?: Array<HiBobEmploymentEntry> | null;
	restricted_columns?: HiBobRestrictedColumnsMetadata | null;
};

export type HiBobEmploymentEntry = HiBobTableEntry & {
	/** indicates whether the working pattern personal (adjusted). Can be null (no personal defined), "custom", "library" or "flexible". */
	personalWorkingPatternType?: string | null;
	/** The active working pattern for this entry. It will hold the pattern that is selected, no matter which type it is. */
	actualWorkingPattern?: HiBobWorkingPatternEntry | null;
	/** The working pattern that was selected from the library as standard. If null this means the standard is using the site default. */
	standardWorkingPattern?: Record<string, HiBobJsonValue> | null;
	/** The working pattern ID that was selected from the library as standard. */
	standardWorkingPatternId?: number | null;
	/** The personalized (adjusted) working pattern. */
	workingPattern?: Record<string, HiBobJsonValue> | null;
	/** The site's default working pattern (always a weekly pattern). */
	siteWorkingPattern?: HiBobWorkingPatternHourly | null;
	/** Based on the actual working pattern */
	hoursInDayNotWorked?: number | null;
	/** Based on the actual working pattern */
	weeklyHours?: number | null;
	/** the FTE percentage for this entry as calculated based on the working pattern */
	fte?: number | null;
	/** The selected Holiday calendar */
	calendarName?: string | null;
	/** The selected Holiday calendar */
	calendarId?: number | null;
	/** Contract, can be Full-Time, Part-Time, Shifts */
	contract?: string | null;
	/** Type as appears in the Employment Type list. Can be Permanent, Temporary, Apprentice, Contractor or any custom value. */
	type?: string | null;
	/** Salary pay type, can be Salaries or Hourly. */
	salaryPayType?: string | null;
	/** The date this entry becomes effective. */
	effectiveDate?: string | null;
	/** For entries that are not active - this is the date this entry became not effective. */
	endEffectiveDate?: string | null;
	/** The effective date of the active working pattern. */
	activeEffectiveDate?: string | null;
	/** Is 'true' when this is the effective entry which is currently active. */
	isCurrent?: boolean | null;
	canBeDeleted?: boolean | null;
	/** The date this entry was modified. */
	modificationDate?: string | null;
	/** The date this entry was created. */
	CreationDate?: string | null;
	/** FLSA code, can be Exempt or Non-Exempt. */
	flsaCode?: string | null;
	/** Details of the last change and the ID of the user who updated this entry */
	change?: {
		reason?: string | null;
		changedBy?: string | null;
		changedById?: string | null;
	} | null;
};

/** An entitlement table entry as returned in bulk reads. */
export type HiBobEntitlementEntry = {
	/** The id of the entitlement entry. Assigned by the system on create. */
	id?: number | null;
	/** Start of this timeline step (ISO 8601 date). */
	effectiveDate?: string | null;
	/** When this step ceased to be effective (next step or end of timeline). Present on reads only. */
	endEffectiveDate?: string | null;
	/** Whether this row is the current effective step for that entitlement type. Present on reads only. */
	isCurrent?: boolean | null;
	/** Whether Bob allows delete for this history row. Present on reads only. */
	canBeDeleted?: boolean | null;
	/** Entitlement type name (for example `Lunch vouchers`). */
	entitlement?: string | null;
	amount?: HiBobCurrencyValue | null;
	/** Optional explicit end date for this entitlement period (ISO 8601 date). */
	endDate?: string | null;
	/** Custom column values for this entry, keyed by column id. */
	customColumns?: Record<string, HiBobJsonValue> | null;
	/** Details of the last change and the ID of the user who updated this entry. Present on reads only when available. */
	change?: {
		/** Reason for the last change, when provided. */
		reason?: string | null;
		/** Display name of the user who last changed the entry. */
		changedBy?: string | null;
		/** Employee ID of the user who last changed the entry. */
		changedById?: string | null;
	} | null;
};

export type HiBobEntitlementEntryIdResponse = {
	/** The id of the newly created entitlement table entry. */
	entryId?: number | null;
};

/** Response containing a single attendance entry ID */
export type HiBobEntryIdResponse = {
	/** The attendance entry ID (created or updated) */
	id?: number | null;
};

/** Response after creating one or more attendance entries */
export type HiBobEntryIdsResponse = {
	/** IDs of the created attendance entries */
	ids?: Array<number> | null;
};

export type HiBobEntrySearchResponse = {
	/** Attendance entries matching the search criteria */
	items?: Array<HiBobEntrySearchResponseObject> | null;
	response_metadata?: {
		/** Opaque cursor for the next page. Provide in the next request cursor parameter. When null, there are no more pages. */
		next_cursor?: string | null;
	} | null;
};

export type HiBobEntrySearchResponseObject = {
	/** Type of the object */
	objectType?: string | null;
	/** Attendance entry fields. Only fields requested in the search are included. Keys use /attendanceEntry/ prefix. */
	fields?: {
		/** Entry ID */
		'/attendanceEntry/id'?: {
			value?: number | null;
		} | null;
		/** Employee ID */
		'/attendanceEntry/employeeId'?: {
			value?: string | null;
		} | null;
		/** Date of the entry (ISO date) */
		'/attendanceEntry/clockInDate'?: {
			value?: string | null;
		} | null;
		/** Entry type (work or break) */
		'/attendanceEntry/type'?: {
			value?: string | null;
		} | null;
		/** Clock-in timestamp (string in date-time format, e.g. ISO 8601). */
		'/attendanceEntry/clockInTime'?: {
			/** Timestamp as string in date-time format. */
			value?: string | null;
		} | null;
		/** Clock-out date (ISO date) */
		'/attendanceEntry/clockOutDate'?: {
			value?: string | null;
		} | null;
		/** Clock-out timestamp (string in date-time format, e.g. ISO 8601). */
		'/attendanceEntry/clockOutTime'?: {
			/** Timestamp as string in date-time format. */
			value?: string | null;
		} | null;
		/** Duration in minutes (duration-based reporting) */
		'/attendanceEntry/duration'?: {
			value?: number | null;
		} | null;
		/** String ID of the reason code for the entry, from the company's "Time Log Entry Reason" list (timeLogEntryReason) */
		'/attendanceEntry/reasonCode'?: {
			value?: string | null;
		} | null;
		/** Comment or notes */
		'/attendanceEntry/notes'?: {
			value?: string | null;
		} | null;
		/** Project ID when tracking by project */
		'/attendanceEntry/projectId'?: {
			value?: number | null;
		} | null;
		/** Task ID when tracking by task */
		'/attendanceEntry/taskId'?: {
			value?: number | null;
		} | null;
	} | null;
};

export type HiBobEquityEntries = {
	values?: Array<HiBobEquityEntry> | null;
	restricted_columns?: HiBobRestrictedColumnsMetadata | null;
};

/** An equity grant entry as returned in reads. */
export type HiBobEquityEntry = {
	/** The ID of the equity table entry. */
	id?: number | null;
	/** The number of equities granted. */
	quantity?: number | null;
	/** The type of the grant. */
	equityType?: string | null;
	/** Vesting commencement date. */
	vestingCommencementDate?: string | null;
	/** Consent number. */
	consentNumber?: string | null;
	/** Date the equity was granted. */
	grantDate?: string | null;
	/** Date the options expire. */
	optionExpiration?: string | null;
	/** Exercise price for the grant. */
	exercisePrice?: HiBobCurrencyValue | null;
	/** Terms for exercising this grant. */
	vestingTerm?: string | null;
	/** Tax plan associated with the grant. */
	taxPlan?: string | null;
	/** Special terms associated with the grant. */
	specialTerms?: string | null;
	/** Grant type. One of: Initial Grant, Merit Grant */
	grantType?: string | null;
	/** The vesting schedule ID assigned to this grant. */
	vestingSchedule?: number | null;
	/** The Grant number for employee. */
	grantNumber?: number | null;
	/** Grant status. one of: Granted, Pending Approval */
	grantStatus?: string | null;
	/** Total grant amount in currency. */
	grantAmount?: HiBobCurrencyValue | null;
	/** Details of the last change to this entry. */
	change?: {
		/** The reason for this change. */
		reason?: string | null;
		/** Display name of the user who made the change. */
		changedBy?: string | null;
		/** Backend ID of the user who made the change. */
		changedById?: string | null;
	} | null;
	/** Custom column values for this entry, keyed by column id. */
	customColumns?: Record<string, HiBobJsonValue> | null;
};

export type HiBobEvaluationScorecardTemplateSearchResponse = {
	/** Array of evaluation scorecard template objects */
	items?: Array<HiBobEvaluationScorecardTemplateSearchResponseObject> | null;
	response_metadata?: {
		/** Cursor for next page. Null if no more results. */
		next_cursor?: string | null;
	} | null;
};

/** Flat key-value map of field IDs to values. Only requested fields are included. */
export type HiBobEvaluationScorecardTemplateSearchResponseObject = {
	/** Unique identifier */
	'/evaluationScorecardTemplate/id'?: number | null;
	/** Scorecard template title */
	'/evaluationScorecardTemplate/title'?: string | null;
	/** Template status. Possible values:<br /> <ul> <li><code>active</code> – Active</li> <li><code>archived</code> – Archived</li> </ul> */
	'/evaluationScorecardTemplate/status'?: string | null;
	/** Internal questionnaire ID associated with this scorecard template */
	'/evaluationScorecardTemplate/questionnaireId'?: number | null;
	/** Questionnaire form definition for this scorecard template. Contains the full questionnaire structure with categories and questions. Fetched from the questionnaire service. */
	'/evaluationScorecardTemplate/questionnaireForm'?: {
		/** Questionnaire ID */
		id?: number | null;
		/** Questionnaire title */
		title?: string | null;
		/** Whether to show question numbers */
		showQuestionNumbers?: boolean | null;
		/** Ordered list of categories, each containing questions. */
		items?: Array<{
			/** Category ID */
			id?: number | null;
			/** Category title */
			title?: string | null;
			/** Display order */
			order?: number | null;
			/** Whether this category is private */
			isPrivate?: boolean | null;
			/** Questions in this category */
			items?: Array<Record<string, HiBobJsonValue>> | null;
		}> | null;
	} | null;
	/** Creation timestamp */
	'/evaluationScorecardTemplate/createdAt'?: string | null;
	/** Employee ID of creator<br /><br />To read this employee, use <a href="https://apidocs.hibob.com/reference/post_people-identifier" target="_blank">Read company employee fields by employee ID ↗</a>. */
	'/evaluationScorecardTemplate/createdBy'?: string | null;
	/** Last modification timestamp */
	'/evaluationScorecardTemplate/modifiedAt'?: string | null;
	/** Employee ID of last modifier<br /><br />To read this employee, use <a href="https://apidocs.hibob.com/reference/post_people-identifier" target="_blank">Read company employee fields by employee ID ↗</a>. */
	'/evaluationScorecardTemplate/modifiedBy'?: string | null;
};

export type HiBobEvaluationSearchResponse = {
	/** Array of evaluation objects */
	items?: Array<HiBobEvaluationSearchResponseObject> | null;
	response_metadata?: {
		/** Cursor for next page. Null if no more results. */
		next_cursor?: string | null;
	} | null;
};

/** Flat key-value map of field IDs to values. Only requested fields are included. */
export type HiBobEvaluationSearchResponseObject = {
	/** Unique identifier */
	'/evaluation/id'?: number | null;
	/** Evaluation type. Possible values:<br /> <ul> <li><code>quick</code> – Quick evaluation</li> <li><code>scorecard</code> – Scorecard evaluation</li> <li><code>resume_screening</code> – Resume screening</li> </ul> */
	'/evaluation/type'?: string | null;
	/** Type of evaluator. Currently only <code>employee</code> is supported. */
	'/evaluation/evaluatorType'?: string | null;
	/** Evaluator employee ID<br /><br />To read this employee, use <a href="https://apidocs.hibob.com/reference/post_people-identifier" target="_blank">Read company employee fields by employee ID ↗</a>. */
	'/evaluation/evaluatorId'?: string | null;
	/** Evaluation scorecard template ID.<br /><br />To fetch the template, use <a href="https://apidocs.hibob.com/reference/post_hiring-evaluation-scorecard-templates-search" target="_blank">Search evaluation scorecard templates ↗</a>. */
	'/evaluation/evaluationScorecardTemplateId'?: number | null;
	/** Internal questionnaire ID associated with this evaluation */
	'/evaluation/questionnaireId'?: number | null;
	/** Questionnaire form structure with questions and submitted answers. Populated from the questionnaire service when the evaluation has an associated questionnaire. */
	'/evaluation/form'?: {
		/** The questionnaire definition */
		questionnaire?: {
			/** Questionnaire ID */
			id?: number | null;
			/** Questionnaire title */
			title?: string | null;
			/** Whether to show question numbers */
			showQuestionNumbers?: boolean | null;
			/** Ordered list of categories, each containing questions. */
			items?: Array<{
				/** Category ID */
				id?: number | null;
				/** Category title */
				title?: string | null;
				/** Display order */
				order?: number | null;
				/** Whether this category is private */
				isPrivate?: boolean | null;
				/** Questions in this category */
				items?: Array<Record<string, HiBobJsonValue>> | null;
			}> | null;
		} | null;
		/** Submitted answers for the questionnaire */
		answers?: Array<Record<string, HiBobJsonValue>> | null;
	} | null;
	/** Answerer employee ID<br /><br />To read this employee, use <a href="https://apidocs.hibob.com/reference/post_people-identifier" target="_blank">Read company employee fields by employee ID ↗</a>. */
	'/evaluation/answererId'?: string | null;
	/** Evaluation name */
	'/evaluation/name'?: string | null;
	/** Pipeline stage ID */
	'/evaluation/stageId'?: number | null;
	/** Evaluation status. Possible values:<br /> <ul> <li><code>new</code> – New</li> <li><code>in_progress</code> – In progress</li> <li><code>scheduled_in_progress</code> – Scheduled in progress</li> <li><code>completed</code> – Completed</li> <li><code>canceled</code> – Canceled</li>… */
	'/evaluation/status'?: string | null;
	/** Recommendation. Possible values:<br /> <ul> <li><code>pending</code> – Pending</li> <li><code>undetermined</code> – Undetermined</li> <li><code>no</code> – No</li> <li><code>yes</code> – Yes</li> <li><code>strong_yes</code> – Strong yes</li> </ul> */
	'/evaluation/recommendation'?: string | null;
	/** Recommendation comment */
	'/evaluation/recommendationComment'?: string | null;
	/** Comment added when evaluation was assigned */
	'/evaluation/assignedComment'?: string | null;
	/** Evaluation score */
	'/evaluation/score'?: number | null;
	/** Due date */
	'/evaluation/dueAt'?: string | null;
	/** Submission timestamp */
	'/evaluation/submittedAt'?: string | null;
	/** Creation timestamp */
	'/evaluation/createdAt'?: string | null;
	/** ID of the associated application.<br /><br />To fetch the application, use <a href="https://apidocs.hibob.com/reference/post_hiring-applications-search" target="_blank">Search applications ↗</a>. */
	'/evaluation/applicationId'?: number | null;
	/** Last notification sent timestamp */
	'/evaluation/lastNotificationSentAt'?: string | null;
	/** Internal notification job identifier */
	'/evaluation/notificationJobId'?: string | null;
	/** Employee ID of the person who submitted<br /><br />To read this employee, use <a href="https://apidocs.hibob.com/reference/post_people-identifier" target="_blank">Read company employee fields by employee ID ↗</a>. */
	'/evaluation/submittedBy'?: string | null;
	/** Employee ID of the person who created<br /><br />To read this employee, use <a href="https://apidocs.hibob.com/reference/post_people-identifier" target="_blank">Read company employee fields by employee ID ↗</a>. */
	'/evaluation/createdBy'?: string | null;
	/** ID of the skills snapshot captured at the time of evaluation */
	'/evaluation/skillsSnapshotId'?: number | null;
};

export type HiBobField = {
	/** ID of the field. */
	id?: string | null;
	/** ID of the field category. */
	categoryId?: string | null;
	/** Display name of the field category. */
	categoryDisplayName?: string | null;
	/** To be deprecated. Use categoryId instead. */
	category?: string | null;
	/** Name of the field. */
	name?: string | null;
	/** Description of the field. */
	description?: string | null;
	/** A dot-separated path of this field value in the employee JSON returned by the /v1/profiles endpoint. */
	jsonPath?: string | null;
	/** The type of the field. Supported field types: text, text-area, number, date, list, multi-list, hierarchy-list, currency, employee-reference, document. */
	type?: string | null;
	typeData?: {
		/** The ID of the list in the /v1/company/named-lists endpoint. */
		listId?: string | null;
	} | null;
	/** When true, this field keeps the history of its values, each being active starting from a certain date. The default value is false. */
	historical?: boolean | null;
};

/** Data-type wrapper for a field, per the metadata guideline. */
export type HiBobFieldDataType = {
	/** Field data type. One of the basic types `text`, `date`, `short-date`, `boolean`, `number`, `time`, `currency`, or the reference types `objectReference`, `employee-reference`, `document`, `list`, `multi-list`, `hierarchy-list`. */
	dataType?: string | null;
	/** Reference target. Present only when `dataType` is `objectReference` (the referenced object type) or `list` / `multi-list` / `hierarchy-list` (the referenced list ID, for example `countries`). */
	referenceId?: string | null;
};

export type HiBobFieldId923e2ffcb8 = {
	/** The ID of the field. */
	id?: string | null;
};

export type HiBobFieldMetadata1038f308c8 = {
	/** Field identifier path */
	id?: string | null;
	type?: {
		/** The data type of a field */
		dataType?: string | null;
		/** Additional type-specific data (e.g., reference information for objectReference types) */
		typeData?: {
			/** The referenced object type ID (used with objectReference dataType) */
			referenceId?: string | null;
		} | null;
	} | null;
	/** Field display properties and constraints */
	propertiesValues?: {
		/** Human-readable label for the field */
		displayName?: {
			value?: string | null;
		} | null;
		/** Description of how the field is used and other notes */
		description?: {
			value?: string | null;
		} | null;
		/** Whether the field is required when creating records */
		isRequired?: {
			value?: boolean | null;
		} | null;
	} | null;
};

/** Metadata for a single readable field on an object. */
export type HiBobFieldMetadataA3eda3c3f8 = {
	/** Path-style field ID (for example `/employer/legalName`). Use this value in the `fields` and `filters` of the matching search endpoint. */
	id?: string | null;
	/** Data-type wrapper for the field. */
	type?: HiBobFieldDataType | null;
	/** Human-readable display name of the field. */
	displayName?: string | null;
	/** Field description / help text. */
	description?: string | null;
	/** Whether the field must be supplied when creating the object. Reads in this API are read-only regardless of this flag. */
	isRequired?: boolean | null;
	/** Field status — `active` or `archived`. */
	status?: string | null;
	/** Validation rules that apply to the field. */
	validations?: Array<HiBobValidation> | null;
};

/** Metadata for a field including its type and properties */
export type HiBobFieldMetadataFc90a125c5 = {
	/** The field path identifier (e.g., /goal/id, /goalType/name) */
	id?: string | null;
	type?: (HiBobFieldType & HiBobJsonValue) | null;
	propertiesValues?: (HiBobPropertiesValues & HiBobJsonValue) | null;
};

export type HiBobFieldType = {
	/** The data type of the field */
	dataType?: string | null;
};

export type HiBobFields = Array<HiBobField>;

export type HiBobFlatListItemId = {
	/** The ID of the list item. */
	id?: string | null;
};

export type HiBobFolderMetadata = {
	/** This is the ID of the folder. Use this ID when loading a file to the folder. */
	id?: {
		value?: string | null;
	} | null;
	/** The name of the folder as appears in Bob. */
	name?: {
		value?: string | null;
	} | null;
	/** The type of the folder. Predefined folder types can be either 'confidential' or 'shared' and if it's a folder defined by the user the type is 'custom'. */
	folderType?: {
		value?: string | null;
	} | null;
};

export type HiBobFoldersMetadata = Array<HiBobFolderMetadata>;

export type HiBobGetTimeoffRequest =
	| HiBobGetTimeoffRequestDays
	| HiBobGetTimeoffRequestHours
	| HiBobGetTimeoffRequestPortionOnRange
	| HiBobGetTimeoffRequestHoursOnRange
	| HiBobGetTimeoffRequestDifferentDayDurations
	| HiBobGetTimeoffRequestSpecificHoursDayDurations
	| HiBobGetTimeoffRequestDifferentSpecificHoursDayDurations
	| HiBobGetTimeoffRequestPercentageOnRange
	| HiBobGetTimeoffRequestOpenEnded;

export type HiBobGetTimeoffRequestBase = {
	/** Employee ID. */
	employeeId?: string | null;
	/** Time Off Request ID. */
	requestId?: number | null;
	/** The policy type name returned for this request. May contain sensitive information, such as the original policy type name for `Private` policies or when the caller has permission on `Custom name` policies. When `policyTypeCustomName` is not null and differs from this value, this field contains… */
	policyTypeDisplayName?: string | null;
	/** The date and time the time off request was created. */
	createdOn?: string | null;
	/** The request description. */
	description?: string | null;
	/** The unit used for the totalDuration and totalCost - either 'days' or 'hours' */
	durationUnit?: string | null;
	/** The total amount of time the request covers, including regular days off such as weekends */
	totalDuration?: number | null;
	/** The amount that will be deducted from the balance */
	totalCost?: number | null;
	/** Request status. This can be approved, pending, canceled, etc. */
	status?: string | null;
	/** Whether the request has attachments */
	hasAttachment?: boolean | null;
	/** Attachments with download links */
	attachmentLinks?: Array<{
		filename?: string | null;
		url?: string | null;
		mimeType?: string | null;
	}> | null;
	/** The reason code taken from the policy type's reason codes list. The list is available in GET /timeoff/policy-types/{policyType}/reason-codes */
	reasonCode?: string | null;
	/** The custom public-facing label when the policy's `visibility` is `Custom name`; `null` for Public and Private policies. Never contains sensitive information. Always returned regardless of caller permissions. <a… */
	policyTypeCustomName?: string | null;
	/** The backend-id of the previous request that was replaced when this new request was created. This occurs when the request's date or time is updated, resulting in a new time off request record. */
	previousRequestId?: number | null;
	/** The backend-id of the very first time-off request. It remains unchanged regardless of updates that create new time off request records. It serves as the anchor for tracing the request's entire history back to its initial submission. */
	originalRequestId?: number | null;
	/** Whether the request is approved (and hence publicly visible). */
	approved?: boolean | null;
	/** Who approved the request */
	approvedBy?: string | null;
	/** When the request was approved */
	approvedAt?: string | null;
	/** Who declined the request */
	declinedBy?: string | null;
	/** When the request was declined */
	declinedAt?: string | null;
	/** Why the request was declined */
	declineReason?: string | null;
	/** The request visibility either 'Public', 'Private' or 'Custom name' */
	visibility?: string | null;
	/** Calculated time zone offset from GMT in ±HH:MM format (e.g., "GMT -5:00"). This field is relevant only for time-off requests which allow specifying exact start and end times (e.g., 09:00–18:00). The value is automatically calculated based on the employee's assigned site time zone. */
	timeZoneOffset?: string | null;
};

/** The request visibility either 'Public', 'Private' or 'Custom name' */
export type HiBobGetTimeoffRequestBasePropertiesVisibility = string;

export type HiBobGetTimeoffRequestDays = HiBobGetTimeoffRequestBase & {
	/** Date of the first day of the time off. */
	startDate?: string | null;
	/** What portion of the first day is included - all_day, morning or afternoon (relevant for requests using the `days` type). */
	startPortion?: string | null;
	/** Date of the last day of the time off. */
	endDate?: string | null;
	/** What portion of the last day is included - all_day, morning or afternoon (relevant for requests using the `days` type). */
	endPortion?: string | null;
	/** Daily durations of the time off request with cost per day. */
	durations?: Array<HiBobDailyDurationsEntry> | null;
	/** The type of request - <b>days</b> is when the request is for X days.<br> */
	type?: string | null;
};

export type HiBobGetTimeoffRequestDifferentDayDurations =
	HiBobGetTimeoffRequestBase & {
		/** Date of the first day of the time off. */
		startDate?: string | null;
		/** Date of the last day of the time off. */
		endDate?: string | null;
		/** Array of durations for each day in the request. */
		durations?: Array<HiBobDailyDurationsEntryWithDayDuration> | null;
		/** The type of request - <b>differentDayDurations</b> is when the request is for a different amount of hours on each of the days requested.<br> */
		type?: string | null;
	};

export type HiBobGetTimeoffRequestDifferentSpecificHoursDayDurations =
	HiBobGetTimeoffRequestBase & {
		/** Date of the first day of the time off. */
		startDate?: string | null;
		/** Date of the last day of the time off. */
		endDate?: string | null;
		/** The calculated time zone name. This field applies only to time-off requests, where employees specify start and end times (e.g., 09:00–18:00). The value is automatically determined based on the time zone of the employee's assigned site. */
		timeZone?: string | null;
		/** Array of durations for each day in the request. This field is relevant for `differentSpecificHoursDayDurations` requests. */
		durations?: Array<{
			/** The date in the time off request range */
			date?: string | null;
			/** The duration for this specific date. Each date must include exactly one of the following types: <ul> <li>SpecificHoursDayDuration.</li> <li>PortionDayDuration.</li> </ul> */
			dayDuration?:
				| (HiBobSpecificHoursDayDuration | HiBobDiffSpecHoursPortionDayDuration)
				| null;
			/** The cost deducted from balance for this day. */
			cost?: number | null;
		}> | null;
		/** The type of request - <b>differentSpecificHoursDayDurations</b> is when the request is for different specific hours on each of the days requested.<br> */
		type?: string | null;
	};

export type HiBobGetTimeoffRequestHours = HiBobGetTimeoffRequestBase & {
	/** Date of the time off (relevant for requests using the `hours` type). */
	date?: string | null;
	/** The time off duration in hours for the date (relevant for requests using the `hours` type) */
	hoursOnDate?: number | null;
	/** Daily durations of the time off request with cost per day. */
	durations?: Array<HiBobDailyDurationsEntryWithDayDuration> | null;
	/** The type of request - <b>hours</b> is when the request is for X hours during the day requested (supported only for policy types measured in hours).<br> */
	type?: string | null;
};

export type HiBobGetTimeoffRequestHoursOnRange = HiBobGetTimeoffRequestBase & {
	/** Date of the first day of the time off. */
	startDate?: string | null;
	/** Date of the last day of the time off. */
	endDate?: string | null;
	/** The time off duration in hours for every day in the request (relevant for `hoursOnRange`). */
	dailyHours?: number | null;
	/** Daily durations of the time off request with cost per day. */
	durations?: Array<HiBobDailyDurationsEntryWithDayDuration> | null;
	/** The type of request - <b>hoursOnRange</b> is when the request is for X hours every day during the days requested.<br> */
	type?: string | null;
};

export type HiBobGetTimeoffRequestOpenEnded = HiBobGetTimeoffRequestBase & {
	/** Date of the first day of the time off. */
	startDate?: string | null;
	/** Date of the last day of the time off (may be null for open-ended requests). */
	endDate?: string | null;
	/** The calculated time zone name. This field applies only to time-off requests, where employees specify start and end times (e.g., 09:00–18:00). The value is automatically determined based on the time zone of the employee’s assigned site. */
	timeZone?: string | null;
	/** What portion of the first day is included - all_day, morning or afternoon (relevant for requests using the `days`-like types). */
	startPortion?: string | null;
	/** What portion of the last day is included - all_day, morning or afternoon (may be null for open-ended requests). */
	endPortion?: string | null;
	/** Daily durations of the time off request with cost per day. */
	durations?: Array<HiBobDailyDurationsEntry> | null;
	/** The type of request - <b>openEnded</b> is when the request doesn't have an end date yet. */
	type?: string | null;
};

export type HiBobGetTimeoffRequestPercentageOnRange =
	HiBobGetTimeoffRequestBase & {
		/** Date of the first day of the time off. */
		startDate?: string | null;
		/** Date of the last day of the time off. */
		endDate?: string | null;
		/** The percent of the day requested. */
		percentageOfDay?: number | null;
		/** Daily durations of the time off request with cost per day. */
		durations?: Array<HiBobDailyDurationsEntry> | null;
		/** The type of request -<b>percentageOnRange</b> is when the request is for X percent of every day during the days requested. */
		type?: string | null;
	};

export type HiBobGetTimeoffRequestPortionOnRange =
	HiBobGetTimeoffRequestBase & {
		/** Date of the first day of the time off. */
		startDate?: string | null;
		/** Date of the last day of the time off. */
		endDate?: string | null;
		/** What portion of the request's days is included - morning or afternoon (relevant for requests using the `portionOnRange` type). */
		dayPortion?: string | null;
		/** Daily durations of the time off request with cost per day. */
		durations?: Array<HiBobDailyDurationsEntry> | null;
		/** The type of request - <b>portionOnRange</b> is when the request is for every morning or every afternoon during the days requested.<br> */
		type?: string | null;
	};

export type HiBobGetTimeoffRequestSpecificHoursDayDurations =
	HiBobGetTimeoffRequestBase & {
		/** Date of the first day of the time off. */
		startDate?: string | null;
		/** Date of the last day of the time off. */
		endDate?: string | null;
		/** The calculated time zone name. This field applies only to time-off requests, where employees specify start and end times (e.g., 09:00–18:00). The value is automatically determined based on the time zone of the employee’s assigned site. */
		timeZone?: string | null;
		/** Array of durations for each day in the request. This field is relevant for `specificHoursDayDurations` requests. */
		durations?: Array<{
			/** The date in the time off request range */
			date?: string | null;
			/** Duration for specific hours in a day (specificHoursDayDurations) */
			dayDuration?: {
				/** Start time in HH:mm:ss format */
				localStartTime?: string | null;
				/** End time in HH:mm:ss format */
				localEndTime?: string | null;
				/** Type of day duration */
				dayDurationType?: string | null;
			} | null;
			/** The cost deducted from balance for this day. */
			cost?: number | null;
		}> | null;
		/** The type of request - <b>specificHoursDayDurations</b> is when the request is for specific hours per day.<br> */
		type?: string | null;
	};

export type HiBobGoalSearchObject = {
	/** The type of the object */
	objectType?: string | null;
	/** Goal fields */
	fields?: {
		/** The backend id of the goal. Use this ID when querying key results of a specific goal, or when updating an existing goal. */
		id?: {
			value?: number | null;
		} | null;
		/** The title of the goal */
		title?: {
			value?: string | null;
		} | null;
		/** A brief description of the goal */
		description?: {
			value?: string | null;
		} | null;
		/** The start date of the goal */
		startDate?: {
			value?: string | null;
		} | null;
		/** The due date of the goal */
		dueDate?: {
			value?: string | null;
		} | null;
		/** The type ID of the goal */
		typeId?: {
			value?: number | null;
		} | null;
		/** The goal type category can be any of: `Company`, `Custom` (linked to a list in Bob) or `Individual`. */
		category?: {
			value?: string | null;
		} | null;
		/** The current status of the goal */
		status?: {
			value?: string | null;
		} | null;
		/** The average progress of the goal (percentage) */
		progress?: {
			value?: number | null;
		} | null;
		/** The owner of the goal. Must be an existing owner identifier */
		owner?: {
			value?: string | null;
		} | null;
		/** Whether the goal is private */
		isPrivate?: {
			value?: boolean | null;
		} | null;
		/** The ID of the goal this goal is aligned to (if any) */
		alignedGoal?: {
			value?: number | null;
		} | null;
		/** Whether the goal has key results */
		hasKeyResults?: {
			value?: boolean | null;
		} | null;
		/** Whether the goal is active (status is `onTrack` or `offTrack`) */
		isActive?: {
			value?: boolean | null;
		} | null;
		/** The ID of the cycle this goal is assigned to (if any) */
		cycleId?: {
			value?: number | null;
		} | null;
		/** Indicates the weight or percentage of this goal within its cycle. This field is read-only. Weights are automatically and equally distributed across all goals in an employee’s cycle. Custom weight assignment is not supported via public APIs. */
		weight?: {
			value?: number | null;
		} | null;
	} | null;
};

export type HiBobGoalTypeObject = {
	/** The type of the object */
	objectType?: string | null;
	/** Goal Type fields */
	fields?: {
		/** The backend id of the goal type. Use this ID for the `typeId` when creating a new goal. */
		id?: {
			value?: number | null;
		} | null;
		/** The display name of the goal type */
		name?: {
			value?: string | null;
		} | null;
		/** The goal type category can be any of: `Company`, `Custom` (linked to a list in Bob) or `Individual`. */
		category?: {
			value?: string | null;
		} | null;
		/** The `order` field governs goal alignment. Company goals are alwyas order:0 and Individual goals always have the highest order. A goal can only be aligned with another goal goal from a lower order. */
		order?: {
			value?: number | null;
		} | null;
		/** The hierarchy level is relevant only for Custom goal types that are associated with a list in Bob which is a hierarchial list. Ir determines the hierarchy level within the list that this goal type is associated with. */
		hierarchyLevel?: {
			value?: number | null;
		} | null;
	} | null;
};

/** Duration in hours and minutes for a day (relevant for `differentDayDurations` type) */
export type HiBobHoursAndMinutesDayDuration = {
	/** Number of hours */
	hours?: number | null;
	/** Number of minutes (must match the minimal amount of minutes in the time off policy) */
	minutes?: number | null;
	/** Type of day duration */
	dayDurationType?: string | null;
};

export type HiBobImportAttendanceResponse = {
	/** Import status */
	status?: string | null;
	/** Total number of clock-in and clock-out events received */
	total?: number | null;
	/** Number of clock-in/clock-out events imported */
	imported?: number | null;
	/** Number of clock-in/clock-out events which were not imported */
	notImported?: number | null;
	/** List of all errors received in the process */
	errors?: Array<string> | null;
};

export type HiBobInterviewSearchResponse = {
	/** Array of interview objects */
	items?: Array<HiBobInterviewSearchResponseObject> | null;
	response_metadata?: {
		/** Cursor for next page. Null if no more results. */
		next_cursor?: string | null;
	} | null;
};

/** Flat key-value map of field IDs to values. Only requested fields are included. */
export type HiBobInterviewSearchResponseObject = {
	/** Unique identifier */
	'/interview/id'?: number | null;
	/** Interview name */
	'/interview/name'?: string | null;
	/** Interview status. Possible values:<br /> <ul> <li><code>canceled</code> – Canceled</li> <li><code>no_show</code> – No show</li> <li><code>taken_place</code> – Taken place</li> <li><code>completed</code> – Completed</li> <li><code>scheduled</code> – Scheduled</li> <li><code>pending_input</code> –… */
	'/interview/status'?: string | null;
	/** Interview type. Possible values:<br /> <ul> <li><code>video</code> – Video</li> <li><code>on_site</code> – On-site</li> <li><code>hybrid</code> – Hybrid</li> </ul> */
	'/interview/type'?: string | null;
	/** ID of the associated job opening.<br /><br />To fetch the job opening, use <a href="https://apidocs.hibob.com/reference/post_hiring-job-openings-search" target="_blank">Search job openings ↗</a>. */
	'/interview/jobOpeningId'?: number | null;
	/** ID of the associated application.<br /><br />To fetch the application, use <a href="https://apidocs.hibob.com/reference/post_hiring-applications-search" target="_blank">Search applications ↗</a>. */
	'/interview/applicationId'?: number | null;
	/** Pipeline stage ID */
	'/interview/stageId'?: number | null;
	/** Site ID.<br /><br />To fetch sites (IDs and names), use <a href="https://apidocs.hibob.com/reference/get_company-named-lists-listname" target="_blank">Get a specific company list by name ↗</a> with path parameter <code>listName</code> set to <code>site</code> (<code>GET… */
	'/interview/siteId'?: number | null;
	/** Calendar event ID linked to this interview */
	'/interview/eventId'?: number | null;
	/** Whether the interview has an evaluation */
	'/interview/hasEvaluation'?: boolean | null;
	/** Whether the interview has an evaluation scorecard */
	'/interview/hasEvaluationScorecard'?: boolean | null;
	/** Evaluation scorecard template ID.<br /><br />To fetch the template, use <a href="https://apidocs.hibob.com/reference/post_hiring-evaluation-scorecard-templates-search" target="_blank">Search evaluation scorecard templates ↗</a>. */
	'/interview/evaluationScorecardTemplateId'?: number | null;
	/** List of interviewers and their RSVP responses. */
	'/interview/interviewers'?: Array<{
		/** Employee ID of the interviewer.<br /><br />To read this employee, use <a href="https://apidocs.hibob.com/reference/post_people-identifier" target="_blank">Read company employee fields by employee ID ↗</a>. */
		id?: string | null;
		/** Interviewer RSVP response. Possible values:<br /> <ul> <li><code>yes</code> – Accepted</li> <li><code>no</code> – Declined</li> <li><code>maybe</code> – Tentative</li> <li><code>no_reply</code> – No reply yet</li> </ul> */
		responseType?: string | null;
	}> | null;
	/** Scheduled start time */
	'/interview/startAt'?: string | null;
	/** Scheduled end time */
	'/interview/endAt'?: string | null;
	/** Location or meeting instructions */
	'/interview/locationInstruction'?: string | null;
	/** Conferencing meeting details. The provider type is in the separate <code>/interview/conferencingType</code> field. */
	'/interview/conferencing'?: {
		/** Meeting join URL */
		url?: string | null;
		/** Meeting ID (provider-specific, may be null) */
		meetingId?: string | null;
	} | null;
	/** Conferencing provider. Possible values:<br /> <ul> <li><code>zoom</code> – Zoom</li> <li><code>google_meet</code> – Google Meet</li> <li><code>microsoft_teams</code> – Microsoft Teams</li> <li><code>goto_meeting</code> – GoTo Meeting</li> <li><code>webex</code> – Webex</li> </ul> */
	'/interview/conferencingType'?: string | null;
	/** Employee ID of the interview owner<br /><br />To read this employee, use <a href="https://apidocs.hibob.com/reference/post_people-identifier" target="_blank">Read company employee fields by employee ID ↗</a>. */
	'/interview/ownedBy'?: string | null;
	/** Whether the interview can be joined */
	'/interview/isJoinable'?: boolean | null;
	/** Whether a nudge can be sent */
	'/interview/canNudge'?: boolean | null;
	/** Interview alert history. Each alert uses a polymorphic <code>type</code> discriminator. All alerts share <code>timestamp</code>, <code>isDismissed</code>, and <code>isArchived</code>; some types include additional fields. */
	'/interview/alerts'?: Array<{
		/** Alert type discriminator */
		type?: string | null;
		/** When the alert was triggered */
		timestamp?: string | null;
		/** Whether the alert has been dismissed */
		isDismissed?: boolean | null;
		/** Whether the alert has been archived */
		isArchived?: boolean | null;
		/** Optional note (present on rescheduled, canceled, and request alerts) */
		note?: string | null;
		/** Full name of the employee (present on recruiter_canceled alerts) */
		employeeFullName?: string | null;
		/** Changed field names (present on recruiter_changed_field alerts) */
		fieldNames?: Array<string> | null;
	}> | null;
	/** Session type. Possible values:<br /> <ul> <li><code>in_person</code> – In person</li> <li><code>virtual</code> – Virtual</li> <li><code>phone_call</code> – Phone call</li> </ul> */
	'/interview/sessionType'?: string | null;
	/** Interview category. Values are company-defined and managed as a named list (<code>interviewCategory</code>). */
	'/interview/category'?: string | null;
	/** Interview title */
	'/interview/title'?: string | null;
	/** Available start time for self-scheduling */
	'/interview/availableStartAt'?: string | null;
	/** Available end time for self-scheduling */
	'/interview/availableEndAt'?: string | null;
	/** Slot duration in minutes */
	'/interview/slotDuration'?: number | null;
	/** Whether rescheduling is allowed */
	'/interview/allowReschedule'?: boolean | null;
	/** Whether the interview was self-scheduled */
	'/interview/isSelfScheduled'?: boolean | null;
};

export type HiBobJobAd = {
	/** This is the backend-id of the job ad. <br><br> <b>Note</b>: Use this job ID slug within the URL of the job ad page on your career page in this format "https://yourdomain.com/{job-ad-id}".<br> This will ensure the 'Job Detail Link' from Bob directs users to the correct job ad page on your website. */
	'/jobAd/id'?: {
		value?: string | null;
	} | null;
	/** This URL links to the application form that allows new candidates to apply for the job. It is essential to use this link as your application form, to ensure that candidate details are automatically submitted to Bob. */
	'/jobAd/applyUrl'?: {
		value?: string | null;
	} | null;
	/** The title of the job ad as defined on the job description used to promote the job opening. */
	'/jobAd/title'?: {
		value?: string | null;
	} | null;
	/** The ID of the department defined on the job opening that the job ad was created from. <br> To obtain the available departments, call the <a href="https://apidocs.hibob.com/reference/get_company-named-lists-listname" target="_blank">Get all company lists Metadata API</a> with `department` in the… */
	'/jobAd/departmentId'?: {
		value?: string | null;
	} | null;
	/** The name of the department defined on the job opening that the job ad was created from. */
	'/jobAd/department'?: {
		value?: string | null;
	} | null;
	/** The ID of the employment type defined on the job opening that the job ad was created from. <br> To obtain the available employment types, call the <a href="https://apidocs.hibob.com/reference/get_company-named-lists-listname" target="_blank">Get all company lists Metadata API</a> with… */
	'/jobAd/employmentTypeId'?: {
		value?: string | null;
	} | null;
	/** The name of the employment type defined on the job opening that the job ad was created from. */
	'/jobAd/employmentType'?: {
		value?: string | null;
	} | null;
	/** The ID of the site defined on the job opening that the job ad was created from. To fetch the site defined for the job ad itself, use `/jobAd/jobAdSiteId` instead.<br> To obtain the available sites, call the <a href="https://apidocs.hibob.com/reference/get_company-named-lists-listname"… */
	'/jobAd/siteId'?: {
		value?: number | null;
	} | null;
	/** The name of the site defined on the job opening that the job ad was created from. To fetch the site defined for the job ad itself, use `/jobAd/jobAdSite` instead. */
	'/jobAd/site'?: {
		value?: string | null;
	} | null;
	/** The county name of the site defined on the job opening that the job ad was created from. To fetch the country defined for the job ad itself, use `/jobAd/jobAdCountry` instead. */
	'/jobAd/country'?: {
		value?: string | null;
	} | null;
	/** The ID of the site that is defined for the job ad itself. This may differ from the site defined for the job opening, if using different multiple locations. <br> To obtain the available sites, call the <a href="https://apidocs.hibob.com/reference/get_company-named-lists-listname"… */
	'/jobAd/jobAdSiteId'?: {
		value?: number | null;
	} | null;
	/** The name of the site defined on the job ad itself. This may differ from the site defined for the job opening, if using different multiple locations */
	'/jobAd/jobAdSite'?: {
		value?: string | null;
	} | null;
	/** The country name of the site defined on the job ad itself. This may differ from the country defined for the job opening, if using different multiple locations */
	'/jobAd/jobAdCountry'?: {
		value?: string | null;
	} | null;
	/** The language code of the selected language on job description used to promote the job opening. <br> To obtain the available languages, call the <a href="https://apidocs.hibob.com/reference/get_company-named-lists-listname" target="_blank">Get all company lists Metadata API</a> with `languages`… */
	'/jobAd/languageCode'?: {
		value?: string | null;
	} | null;
	/** The job description that was used to promote the job opening to the careers page. Note that the description may include HTML code to support text formatting. Ensure it is parsed accordingly. */
	'/jobAd/description'?: {
		value?: string | null;
	} | null;
	/** The requirements as defined on the job description used to promote the job opening. */
	'/jobAd/requirements'?: {
		value?: string | null;
	} | null;
	/** The responsibilities as defined on the job description used to promote the job opening. */
	'/jobAd/responsibilities'?: {
		value?: string | null;
	} | null;
	/** The benefits as defined on the job description used to promote the job opening. */
	'/jobAd/benefits'?: {
		value?: string | null;
	} | null;
	/** The ID of the workspace type defined on the job ad (e.g., "remote", "hybrid", "on_site"). <br> To obtain the available workspace types, call the <a href="https://apidocs.hibob.com/reference/get_company-named-lists-listname" target="_blank">Get all company lists Metadata API</a> with… */
	'/jobAd/workspaceTypeId'?: {
		value?: string | null;
	} | null;
	/** The name of the workspace type defined on the job ad (e.g., "Remote", "Hybrid", "On-site"). This field supports translation based on the preferredLanguage parameter. */
	'/jobAd/workspaceType'?: {
		value?: string | null;
	} | null;
	/** The ID of the job opening this job ad was created from. Use this to link job ads to job openings when calling the Job Openings search API. */
	'/jobAd/jobOpeningId'?: {
		/** The numeric ID of the related job opening. */
		value?: number | null;
	} | null;
	/** The ID of the employer defined on the job opening that the job ad was created from. */
	'/jobAd/employerId'?: {
		value?: number | null;
	} | null;
	/** The name of the employer defined on the job opening that the job ad was created from. */
	'/jobAd/employer'?: {
		value?: string | null;
	} | null;
	/** The IDs of the work locations defined on the job opening that the job ad was created from. */
	'/jobAd/workLocationIds'?: {
		value?: Array<number> | null;
	} | null;
	/** The names of the work locations defined on the job opening that the job ad was created from. */
	'/jobAd/workLocations'?: {
		value?: Array<string> | null;
	} | null;
	/** The date and time when the job ad was published (ISO 8601 date-time). */
	'/jobAd/publishedAt'?: {
		value?: string | null;
	} | null;
};

export type HiBobJobAds = Array<HiBobJobAd>;

export type HiBobJobFamiliesResponse = {
	values?: Array<HiBobJobFamilyEntries> | null;
	response_metadata?: {
		/** Cursor for the next call, or null if there are no more results. */
		next_cursor?: string | null;
	} | null;
};

export type HiBobJobFamilyEntries = {
	/** The id of the job family. */
	'/jobFamily/id'?: {
		humanReadable?: string | null;
		value?: number | null;
	} | null;
	/** The job family name. */
	'/jobFamily/name'?: {
		humanReadable?: string | null;
		value?: string | null;
	} | null;
	/** The job family description */
	'/jobFamily/description'?: {
		humanReadable?: string | null;
		value?: string | null;
	} | null;
};

export type HiBobJobFamilyGroupEntries = {
	/** The id of the job family group. */
	'/jobFamilyGroup/id'?: {
		humanReadable?: string | null;
		value?: number | null;
	} | null;
	/** The job family group name. */
	'/jobFamilyGroup/name'?: {
		humanReadable?: string | null;
		value?: string | null;
	} | null;
	/** The job family group description */
	'/jobFamilyGroup/description'?: {
		humanReadable?: string | null;
		value?: string | null;
	} | null;
};

export type HiBobJobFamilyGroupsResponse = {
	values?: Array<HiBobJobFamilyGroupEntries> | null;
	response_metadata?: {
		/** Cursor for the next call, or null if there are no more results. */
		next_cursor?: string | null;
	} | null;
};

export type HiBobJobOpeningSearchResponse = {
	/** Array of job opening objects */
	items?: Array<HiBobJobOpeningSearchResponseObject> | null;
	response_metadata?: {
		/** Cursor for next page. Null if no more results. */
		next_cursor?: string | null;
	} | null;
};

/** Flat key-value map of field IDs to values. Only requested fields are included. */
export type HiBobJobOpeningSearchResponseObject = {
	/** Unique identifier for the job opening */
	'/jobOpening/id'?: number | null;
	/** Job opening title */
	'/jobOpening/title'?: string | null;
	/** Current status of the job opening. Possible values:<br /> <ul> <li><code>draft</code> – Draft</li> <li><code>open</code> – Open</li> <li><code>paused</code> – Paused</li> <li><code>closed</code> – Closed</li> <li><code>approved</code> – Approved</li> <li><code>pending_approval</code> – Pending… */
	'/jobOpening/status'?: string | null;
	/** Employment type (e.g., Permanent, Contract).<br /><br />To fetch employment type options (IDs and labels), use <a href="https://apidocs.hibob.com/reference/get_company-named-lists-listname" target="_blank">Get a specific company list by name ↗</a> with <code>listName</code>… */
	'/jobOpening/employmentType'?: string | null;
	/** Department name.<br /><br />To fetch departments (IDs and names), use <a href="https://apidocs.hibob.com/reference/get_company-named-lists-listname" target="_blank">Get a specific company list by name ↗</a> with <code>listName</code> <code>department</code> (<code>GET… */
	'/jobOpening/department'?: string | null;
	/** Site ID where the position is located.<br /><br />To fetch sites (IDs and names), use <a href="https://apidocs.hibob.com/reference/get_company-named-lists-listname" target="_blank">Get a specific company list by name ↗</a> with path parameter <code>listName</code> set to <code>site</code>… */
	'/jobOpening/siteId'?: number | null;
	/** Pipeline ID associated with this job opening */
	'/jobOpening/pipelineId'?: number | null;
	/** Timestamp when the job opening was created */
	'/jobOpening/createdAt'?: string | null;
	/** Employee ID of the user who created the job opening.<br /><br />To read this employee, use <a href="https://apidocs.hibob.com/reference/post_people-identifier" target="_blank">Read company employee fields by employee ID ↗</a>. */
	'/jobOpening/createdBy'?: string | null;
	/** ID of the application form */
	'/jobOpening/applicationFormId'?: number | null;
	/** Job marketing status. Possible values:<br /> <ul> <li><code>not_started</code> – Not started</li> <li><code>ready_to_promote</code> – Ready to promote</li> <li><code>live</code> – Live</li> <li><code>ended</code> – Ended</li> </ul> */
	'/jobOpening/jobMarketingStatus'?: string | null;
	/** History of status changes with timestamps */
	'/jobOpening/statusHistory'?: Array<{
		date?: string | null;
		status?: string | null;
	}> | null;
	/** Employee ID of the recruiter.<br /><br />To read this employee, use <a href="https://apidocs.hibob.com/reference/post_people-identifier" target="_blank">Read company employee fields by employee ID ↗</a>. */
	'/jobOpening/recruiterId'?: string | null;
	/** Employee ID of the job opening owner.<br /><br />To read this employee, use <a href="https://apidocs.hibob.com/reference/post_people-identifier" target="_blank">Read company employee fields by employee ID ↗</a>. */
	'/jobOpening/owner'?: string | null;
	/** Job level ID.<br /><br />For job catalog metadata (levels, profiles), see <a href="https://apidocs.hibob.com/reference/get_job-catalog-job-profiles-metadata" target="_blank">Get job profiles metadata ↗</a>. */
	'/jobOpening/jobLevelId'?: number | null;
	/** Job profile ID.<br /><br />To search job profiles, use <a href="https://apidocs.hibob.com/reference/post_job-catalog-job-profiles-search" target="_blank">Read company job profiles ↗</a>. */
	'/jobOpening/jobProfileId'?: number | null;
	/** Approval workflow template ID */
	'/jobOpening/approvalWorkflowTemplateId'?: number | null;
	/** Seniority level.<br /><br />To fetch seniority options (IDs and labels), use <a href="https://apidocs.hibob.com/reference/get_company-named-lists-listname" target="_blank">Get a specific company list by name ↗</a> with <code>listName</code> <code>seniority</code> (<code>GET… */
	'/jobOpening/seniority'?: string | null;
	/** Required education level.<br /><br />To fetch education level options (IDs and labels), use <a href="https://apidocs.hibob.com/reference/get_company-named-lists-listname" target="_blank">Get a specific company list by name ↗</a> with <code>listName</code> <code>educationLevels</code> (<code>GET… */
	'/jobOpening/educationLevel'?: string | null;
	/** Minimum years of experience required */
	'/jobOpening/minimumYearsOfExperience'?: number | null;
	/** Minimum salary for pay transparency. May be omitted from the response if the caller lacks the hiring-role SalaryRangeView permission. */
	'/jobOpening/payTransparencyMinSalary'?: number | null;
	/** Maximum salary for pay transparency. May be omitted from the response if the caller lacks the hiring-role SalaryRangeView permission. */
	'/jobOpening/payTransparencyMaxSalary'?: number | null;
	/** Currency for pay transparency salary fields. May be omitted from the response if the caller lacks the hiring-role SalaryRangeView permission.<br /><br />To fetch currency options (IDs and labels), use <a href="https://apidocs.hibob.com/reference/get_company-named-lists-listname"… */
	'/jobOpening/payTransparencySalaryCurrency'?: string | null;
	/** Pay period for pay transparency salary fields. May be omitted from the response if the caller lacks the hiring-role SalaryRangeView permission.<br /><br />To fetch pay period options (IDs and labels), use <a href="https://apidocs.hibob.com/reference/get_company-named-lists-listname"… */
	'/jobOpening/payTransparencySalaryPayPeriod'?: string | null;
	/** Internal note about pay transparency salary for the hiring team. May be omitted from the response if the caller lacks the hiring-role SalaryRangeView permission. */
	'/jobOpening/payTransparencySalaryInternalNote'?: string | null;
	/** Job function or category.<br /><br />To fetch category options (IDs and labels), use <a href="https://apidocs.hibob.com/reference/get_company-named-lists-listname" target="_blank">Get a specific company list by name ↗</a> with <code>listName</code> <code>jobFunctions</code> (<code>GET… */
	'/jobOpening/category'?: string | null;
	/** Industry */
	'/jobOpening/industry'?: string | null;
	/** Employment type for job board publishing.<br /><br />Options often align with the company employment type list; use <a href="https://apidocs.hibob.com/reference/get_company-named-lists-listname" target="_blank">Get a specific company list by name ↗</a> with <code>listName</code>… */
	'/jobOpening/jobBoardEmploymentType'?: string | null;
	/** Working location type. Possible values:<br /> <ul> <li><code>onsite</code> – On-site</li> <li><code>remote</code> – Remote</li> <li><code>hybrid</code> – Hybrid</li> </ul> */
	'/jobOpening/workingLocation'?: string | null;
	/** List of employee IDs subscribed to email forwarding for this job opening. */
	'/jobOpening/emailForwardingSubscribers'?: Array<string> | null;
	/** Job category.<br /><br />To fetch job category options (IDs and labels), use <a href="https://apidocs.hibob.com/reference/get_company-named-lists-listname" target="_blank">Get a specific company list by name ↗</a> with <code>listName</code> <code>jobCategory</code> (<code>GET… */
	'/jobOpening/jobCategory'?: string | null;
	/** Additional information about required skills */
	'/jobOpening/skillsAdditionalInfo'?: string | null;
	/** Timestamp of the last modification to this job opening */
	'/jobOpening/modificationDate'?: string | null;
};

export type HiBobJobProfileEntries = {
	/** The id of the job profile. */
	'/jobProfile/id'?: {
		humanReadable?: string | null;
		value?: number | null;
	} | null;
	/** The id of the job level for the job profile. */
	'/jobProfile/jobLevelRoleId'?: {
		humanReadable?: string | null;
		value?: number | null;
	} | null;
	/** The id of the job role for the job profile. */
	'/jobProfile/jobRoleId'?: {
		humanReadable?: string | null;
		value?: number | null;
	} | null;
	/** The id of the job family for the job profile. */
	'/jobProfile/jobFamilyId'?: {
		humanReadable?: string | null;
		value?: number | null;
	} | null;
	/** The id of the job family group for the job profile. */
	'/jobProfile/jobFamilyGroupId'?: {
		humanReadable?: string | null;
		value?: number | null;
	} | null;
	/** The unique code of the job profile. */
	'/jobProfile/code'?: {
		humanReadable?: string | null;
		value?: string | null;
	} | null;
	/** The name of the job profile. */
	'/jobProfile/title'?: {
		humanReadable?: string | null;
		value?: string | null;
	} | null;
	/** The status of the job profile. Possible values and their human-readable values: "active" ("Active"), "draft" ("Draft"), "inactive" ("Inactive"). */
	'/jobProfile/status'?: {
		humanReadable?: string | null;
		value?: string | null;
	} | null;
	/** The description of the job profile. */
	'/jobProfile/description'?: {
		humanReadable?: string | null;
		value?: string | null;
	} | null;
	/** The employees assigned to the job profile. */
	'/jobProfile/assignedEmployees'?: {
		humanReadable?: Array<string> | null;
		value?: Array<string> | null;
	} | null;
};

export type HiBobJobProfilesResponse = {
	values?: Array<HiBobJobProfileEntries> | null;
	response_metadata?: {
		/** Cursor for the next call, or null if there are no more results. */
		next_cursor?: string | null;
	} | null;
};

export type HiBobJobRoleEntries = {
	/** The id of the role. */
	'/jobRole/id'?: {
		humanReadable?: string | null;
		value?: number | null;
	} | null;
	/** The job role name. */
	'/jobRole/name'?: {
		humanReadable?: string | null;
		value?: string | null;
	} | null;
	/** The job role description */
	'/jobRole/description'?: {
		humanReadable?: string | null;
		value?: string | null;
	} | null;
};

export type HiBobJobRolesResponse = {
	values?: Array<HiBobJobRoleEntries> | null;
	response_metadata?: {
		/** Cursor for the next call, or null if there are no more results. */
		next_cursor?: string | null;
	} | null;
};

export type HiBobKeyResultObject = {
	objectType?: string | null;
	fields?: {
		id?: {
			value?: number | null;
		} | null;
		title?: {
			value?: string | null;
		} | null;
		goalId?: {
			/** The ID of the goal this key result belongs to */
			value?: number | null;
		} | null;
		measureType?: {
			value?: string | null;
		} | null;
		target?: {
			/** Target value - number for numeric/currency/percentage measures, boolean for boolean measures */
			value?: (number | boolean) | null;
		} | null;
		startValue?: {
			/** The baseline start value for this key result. Applies to numeric, percentage, and currency measures. Depending on how the key result is defined, the target can be ascending or descending, so the start value can be lower or higher than the target value. */
			value?: number | null;
		} | null;
		/** The due date of the key result, in `YYYY-MM-DD` format. */
		dueDate?: {
			value?: string | null;
		} | null;
		currentValue?: {
			/** Current value - number for numeric/currency/percentage measures, boolean for boolean measures */
			value?: (number | boolean) | null;
		} | null;
		currency?: {
			/** The currency code (e.g., 'USD', 'EUR', 'GBP'). Returned only for currency-type key results */
			value?: string | null;
		} | null;
		currencySymbol?: {
			/** The currency symbol (e.g., '$', '€', '£'). Returned only for currency-type key results */
			value?: string | null;
		} | null;
		progress?: {
			value?: number | null;
		} | null;
	} | null;
};

export type HiBobLifeCycleEntries = {
	values?: Array<HiBobLifeCycleEntry> | null;
	restricted_columns?: HiBobRestrictedColumnsMetadata | null;
};

export type HiBobLifeCycleEntry = {
	/** The ID of the lifecycle entry. */
	id?: number | null;
	/** The date this entry becomes effective. */
	effectiveDate?: string | null;
	/** Can be any of the <a href="https://help.hibob.com/hc/en-us/articles/4409776355857#h_01H95TQ2DCZ25SPT6R7CYCC0ZW" trget="_blank">employee lifecycle status in Bob</a> (such as "Hired", "Employed", "Terminated", "Garden leave", "Leave","Parental leave"). */
	status?: string | null;
	/** This is the employee's **access status**, which is automatically determined when updating the status. It can be "Active", or "Inactive" */
	employeeStatus?: string | null;
	/** The type of the change that was performed for this work entry. This will contain the ID of the value from the Change Type list. */
	workChangeType?: string | null;
	/** Details of the last change and the ID of the user who updated this entry */
	change?: {
		reason?: string | null;
		changedBy?: string | null;
		changedById?: string | null;
	} | null;
	/** The date this entry was created. */
	creationDate?: string | null;
	/** The ID of the 'lifecycleReasonType' list entry */
	reasonType?: string | null;
	/** Is 'true' when this is the effective entry which is currently active. */
	isCurrent?: boolean | null;
	/** The date this entry was modified. */
	modificationDate?: string | null;
	/** Can be any of */
	leaveReason?: string | null;
	/** For entries that are not active - this is the date this entry became not effective. */
	endEffectiveDate?: string | null;
	/** internal flag */
	canBeDeleted?: boolean | null;
	/** If the table has custom columns, they will appear here. */
	customColumns?: Record<string, HiBobJsonValue> | null;
};

export type HiBobList = {
	/** The name of the list */
	name?: string | null;
	/** The elements in the list. */
	items?: Array<HiBobListItem> | null;
};

export type HiBobListItem = {
	/** Internal ID of the item. */
	id?: number | null;
	/** Value of the item. */
	value?: string | null;
	/** Name of the item. */
	name?: string | null;
	/** Whether the item is archived (not available for selection). */
	archived?: boolean | null;
	/** Nested items - if the list is nested. */
	children?: Array<HiBobNestedListItem> | null;
};

export type HiBobLists = Array<HiBobList>;

export type HiBobMetadataObject1038f308c8 = {
	/** Object type identifier */
	id?: string | null;
	/** Human-readable name */
	displayName?: string | null;
	/** List of fields available on this object type */
	fields?: Array<HiBobFieldMetadata1038f308c8> | null;
};

export type HiBobMetadataObjectFc90a125c5 = {
	/** The object identifier */
	id?: string | null;
	/** Human-readable object name */
	displayName?: string | null;
	/** Array of field metadata for this object type */
	fields?: Array<HiBobFieldMetadataFc90a125c5> | null;
};

export type HiBobMetadataResponse1038f308c8 = {
	items?: Array<HiBobMetadataObject1038f308c8> | null;
};

export type HiBobNestedListItem = {
	id?: number | null;
	value?: string | null;
	name?: string | null;
	archived?: boolean | null;
	children?: Array<{
		id?: number | null;
		value?: string | null;
		name?: string | null;
		archived?: boolean | null;
	}> | null;
};

/** Metadata for a single object type. */
export type HiBobObjectMetadataA3eda3c3f8 = {
	/** Unique identifier of the object type (for example `employer` or `workLocation`). */
	id?: string | null;
	/** Human-readable name of the object. */
	displayName?: string | null;
	/** Field definitions. Present only when `fields` was requested. */
	fields?: Array<HiBobFieldMetadataA3eda3c3f8> | null;
};

export type HiBobObjectsMetadata = {
	/** ID of the field. */
	id?: string | null;
	/** Name of the field. */
	name?: string | null;
	/** Description of the field. */
	description?: string | null;
	fieldType?: {
		/** The type of the field. */
		type?: string | null;
		typeData?: {
			/** The ID of the list in the /v1/company/named-lists endpoint. */
			listId?: string | null;
		} | null;
	} | null;
	jsonPath?: {
		/** The path to the field json object. The field value and other properties, such as humanReadable value, will be placed inside. */
		root?: string | null;
		/** The path to the actual field value. */
		rawData?: string | null;
	} | null;
};

export type HiBobObjectsMetadataResponse = {
	/** The list of fields of the object type. */
	fields?: Array<HiBobObjectsMetadata> | null;
};

export type HiBobOfferSearchResponse = {
	/** Array of offer objects */
	items?: Array<HiBobOfferSearchResponseObject> | null;
	response_metadata?: {
		/** Cursor for next page. Null if no more results. */
		next_cursor?: string | null;
	} | null;
};

/** Flat key-value map of field IDs to values. Only requested fields are included. */
export type HiBobOfferSearchResponseObject = {
	/** Unique identifier */
	'/offer/id'?: number | null;
	/** ID of the associated application.<br /><br />To fetch the application, use <a href="https://apidocs.hibob.com/reference/post_hiring-applications-search" target="_blank">Search applications ↗</a>. */
	'/offer/applicationId'?: number | null;
	/** ID of the associated job opening.<br /><br />To fetch the job opening, use <a href="https://apidocs.hibob.com/reference/post_hiring-job-openings-search" target="_blank">Search job openings ↗</a>. */
	'/offer/jobOpeningId'?: number | null;
	/** ID of the associated candidate.<br /><br />To fetch the candidate, use <a href="https://apidocs.hibob.com/reference/post_hiring-candidates-search" target="_blank">Search candidates ↗</a>. */
	'/offer/candidateId'?: number | null;
	/** Offer status. Possible values:<br /> <ul> <li><code>declined</code> – Declined</li> <li><code>withdrawn</code> – Withdrawn</li> <li><code>negotiated</code> – Negotiated</li> <li><code>accepted</code> – Accepted</li> <li><code>pending_candidate</code> – Pending candidate</li>… */
	'/offer/status'?: string | null;
	/** Reason (e.g. for rejection or withdrawal) */
	'/offer/reason'?: string | null;
	/** Timestamp when the offer was sent */
	'/offer/sentDateTime'?: string | null;
	/** Employee ID of the person who requested the offer<br /><br />To read this employee, use <a href="https://apidocs.hibob.com/reference/post_people-identifier" target="_blank">Read company employee fields by employee ID ↗</a>. */
	'/offer/requestedBy'?: string | null;
	/** E-signature request ID from the e-signature provider */
	'/offer/eSignRequestId'?: string | null;
	/** Proposed start date */
	'/offer/startDate'?: string | null;
	/** External ID of the approval workflow instance associated with this offer. Use this to correlate with approval workflow data. */
	'/offer/approvalWorkflowExternalId'?: string | null;
	/** Salary details including amount and currency code. */
	'/offer/salary'?: {
		/** Salary amount (e.g. 100000) */
		value?: number | null;
		/** ISO 4217 currency code (e.g. "USD", "EUR", "GBP") */
		currency?: string | null;
	} | null;
	/** Creation timestamp */
	'/offer/createdAt'?: string | null;
	/** List of offer template fields and their display settings. Each item represents a merge field from the offer template. */
	'/offer/fieldConfig'?: Array<{
		/** Merge field identifier from the offer template */
		fieldId?: string | null;
		/** Whether this field is displayed in the offer form */
		isDisplayedInForm?: boolean | null;
	}> | null;
	/** E-signature template ID used to generate the signing request */
	'/offer/eSignTemplateId'?: string | null;
	/** File ID of the completed e-signature document */
	'/offer/eSignCompletedRequestFileId'?: string | null;
	/** ID of the file attached to this offer */
	'/offer/fileId'?: string | null;
	/** Offer comment */
	'/offer/comment'?: string | null;
};

export type HiBobOnboardingWizard = {
	id?: number | null;
	name?: string | null;
};

export type HiBobOnboardingWizards = {
	wizards?: Array<HiBobOnboardingWizard> | null;
};

export type HiBobPersonalPart = {
	/** The employee's title, This can be Mr, Mrs. Ms. etc. */
	honorific?: string | null;
	shortBirthDate?: string | null;
	/** A list of countries in which the employee has citizenship. */
	nationality?: Array<string> | null;
	/** One of Male / Female. */
	pronouns?: string | null;
};

export type HiBobPolicy = {
	name?: string | null;
	/** Base annual allowance. */
	allowance?: number | null;
	/** Maximum balance at the end of the cycle. */
	maxBalance?: number | null;
	/** Minimum balance cap. */
	minBalance?: number | null;
	yosIncrease?: Array<HiBobYearsOfServiceIncrements> | null;
	/** The shortest amount of time employees can request. */
	minTimeOffRequestDuration?: string | null;
	/** This property defines whether non-working days such as weekends and bank holidays will be deducted from the balance. <br /><br /> **Change in behavior starting November 20, 2024**: From this date, the `bookingWorkDaysOnly` setting has moved from the **Policy Type** to the **Policy** details.… */
	bookingWorkDaysOnly?: boolean | null;
	/** Requests require approval. */
	approvalRequired?: boolean | null;
	/** Policy description. */
	description?: string | null;
	unit?: string | null;
};

export type HiBobPolicyNames = {
	policyNames?: Array<string> | null;
};

export type HiBobPolicyType = {
	name?: string | null;
	/** Defines whether an employee that requests time off would have the leave defined as: <ul> <li>`paidTimeoff ` (Not working, paid): typically for paid vacation, paid sick, and parental leave. </li> <li> `unpaidTimeoff` (Not working, unpaid): typically for when an employees has used all of their… */
	activity?: string | null;
	unit?: string | null;
};

export type HiBobPolicyTypes = {
	policyTypes?: Array<string> | null;
};

export type HiBobPositionBudgetEntries = Array<{
	/** The expected base salary related to this budget. */
	'/positionBudget/expectedBaseSalaryCurrencyValue'?: {
		humanReadable?: string | null;
		value?: {
			value?: number | null;
			currency?: string | null;
		} | null;
	} | null;
	/** The expected variable pay related to this budget. */
	'/positionBudget/expectedVariablePayCurrencyValue'?: {
		humanReadable?: string | null;
		value?: {
			value?: number | null;
			currency?: string | null;
		} | null;
	} | null;
	/** The salary pay period related to this budget. Possible values - Annual, Annual 13, Annual 14, Hourly, Daily, Weekly, Monthly, Monthly 13, Monthly 14, Quarterly */
	'/positionBudget/salaryPayPeriod'?: {
		humanReadable?: string | null;
		value?: string | null;
	} | null;
	/** The variable pay period related to this budget. Possible values - Annual, Annual 13, Annual 14, Hourly, Daily, Weekly, Monthly, Monthly 13, Monthly 14, Quarterly */
	'/positionBudget/variablePayPeriod'?: {
		humanReadable?: string | null;
		value?: string | null;
	} | null;
	/** The currency defined to this budget. */
	'/positionBudget/currency'?: {
		humanReadable?: string | null;
		value?: string | null;
	} | null;
	/** The total position cost related to this budget. */
	'/positionBudget/totalPositionCostCurrencyValue'?: {
		humanReadable?: string | null;
		value?: {
			value?: number | null;
			currency?: string | null;
		} | null;
	} | null;
	/** The total position cost converted to company currency related to this budget. */
	'/positionBudget/convertedTotalCostCurrencyValue'?: {
		humanReadable?: string | null;
		value?: {
			value?: number | null;
			currency?: string | null;
		} | null;
	} | null;
	/** A calculated field that represents the total cost of a position, converted to the company’s base currency. The value is pro rated based on the portion of time within the current fiscal year when the position is active, using the position's effectiveDate and optional endEffectiveDate. */
	'/positionBudget/proRatedCostCurrencyValue'?: {
		humanReadable?: string | null;
		value?: {
			value?: number | null;
			currency?: string | null;
		} | null;
	} | null;
	/** The date this budget becomes effective. */
	'/positionBudget/updateEffectiveDate'?: {
		humanReadable?: string | null;
		value?: string | null;
	} | null;
	/** The id of the budget. */
	'/positionBudget/id'?: {
		humanReadable?: string | null;
		value?: number | null;
	} | null;
}>;

export type HiBobPositionBudgetResponse = {
	positionBudgetEntries?: Array<HiBobPositionBudgetEntries> | null;
	response_metadata?: {
		/** Cursor for the next call, or null if there are no more results. */
		next_cursor?: string | null;
	} | null;
};

export type HiBobPositionEntries = Array<{
	/** A numeric field representing the job % allocated to each “chair.” */
	'/position/fte'?: {
		humanReadable?: string | null;
		value?: number | null;
	} | null;
	/** The date from which this position is budgeted for and should be filled. This can be different from the Start date if the position is filled later than expected. */
	'/position/effectiveDate'?: {
		humanReadable?: string | null;
		value?: string | null;
	} | null;
	/** The date this position's budget stops being effective. */
	'/position/endEffectiveDate'?: {
		humanReadable?: string | null;
		value?: string | null;
	} | null;
	/** The position's employment type is an open list (list name is `payrollEmploymentType`) of values taken from your company’s Employment table. */
	'/position/employmentType'?: {
		humanReadable?: string | null;
		value?: string | null;
	} | null;
	/** The position's status. Possible values and their human-readable values: `vacant` ("Vacant"), `onHold` ("On hold"), `starting` ("Filled soon"), `filled` ("Filled"), `departing` ("Vacant soon"), `cancelledSoon` ("Cancelled soon"), `cancelled` ("Cancelled") */
	'/position/status'?: {
		humanReadable?: string | null;
		value?: string | null;
	} | null;
	/** The employee's assignment date for this position. */
	'/position/actualStartDate'?: {
		humanReadable?: string | null;
		value?: string | null;
	} | null;
	/** Reason for changing or creating this position. */
	'/position/reason'?: {
		humanReadable?: string | null;
		value?: string | null;
	} | null;
	/** The position's type is an open list of values in Bob. The value must be a valid list item. Out-of-the-box values include: `Growth`, `Promotion`, `Replacement` (list name: `positionType`). */
	'/position/positionType'?: {
		humanReadable?: string | null;
		value?: string | null;
	} | null;
	/** The current assigned employee for this position. */
	'/position/filledBy'?: {
		humanReadable?: string | null;
		value?: string | null;
	} | null;
	/** The ID of the job level associated with this position. If you're using the new Job Catalog 2.0 (either in new installations or after migrating from the old catalog), this field will contain the ID of the job profile and match the value in `/position/jobProfile`. <br> **Importnat Note**: This… */
	'/position/job'?: {
		humanReadable?: string | null;
		value?: number | null;
	} | null;
	/** The ID of the job profile assigned to this position. Job profiles are available only if you're using the new Job Catalog 2.0, either by default or after migrating from the old catalog. Use the Job Catalog API to retrieve job profile details. */
	'/position/jobProfile'?: {
		humanReadable?: string | null;
		value?: number | null;
	} | null;
	/** The position's recruitment status. Possible values and their human-readable values: "open" ("Open"), "onHold" ("On Hold"), "closed" ("Closed") */
	'/position/recruitmentStatus'?: {
		humanReadable?: string | null;
		value?: string | null;
	} | null;
	/** A unique identifier combined with text, numbers, and other characters of your choosing. When creating a position without passing the name, this will be automatically filled by the system, but it can be changed to reflect the format chosen by your organization. */
	'/position/name'?: {
		humanReadable?: string | null;
		value?: string | null;
	} | null;
	/** The position's department. Possible values depend on the values of the department list (list name: `department`). */
	'/position/department'?: {
		humanReadable?: string | null;
		value?: string | null;
	} | null;
	/** The position's site. Possible values depend on the values of the sites list (list name: `site`). */
	'/position/site'?: {
		humanReadable?: string | null;
		value?: number | null;
	} | null;
	/** The expected date this position should be filled. */
	'/position/expectedStartDate'?: {
		humanReadable?: string | null;
		value?: string | null;
	} | null;
	/** The manager's position backend-id (a reference to the manager's position in Bob), that allows the creation of a hierarchical org structure. */
	'/position/managerPositionId'?: {
		humanReadable?: string | null;
		value?: number | null;
	} | null;
	/** The backend-id of the current assigned manager for this position. */
	'/position/managerPositionFilledBy'?: {
		humanReadable?: string | null;
		value?: number | null;
	} | null;
	/** Whether this position has pending edit requests. */
	'/position/hasOpenRequests'?: {
		humanReadable?: string | null;
		value?: boolean | null;
	} | null;
	/** The date when this position was last modified. */
	'/position/modificationDate'?: {
		humanReadable?: string | null;
		value?: string | null;
	} | null;
	/** The id of the position in the backend. */
	'/position/id'?: {
		humanReadable?: string | null;
		value?: number | null;
	} | null;
	/** The recruitment status of the position, calculated by the recruitment status of its openings. Possible values and their human-readable values: "open" ("Open"), "onHold" ("On hold"), "closed" ("Closed") */
	'/position/calculatedRecruitmentStatus'?: {
		humanReadable?: string | null;
		value?: string | null;
	} | null;
	/** The expected start date of the position, calculated by the expected start date of its openings. */
	'/position/calculatedExpectedStartDate'?: {
		humanReadable?: string | null;
		value?: string | null;
	} | null;
	/** The actual start date of the position, calculated by the actual start date of its openings. */
	'/position/calculatedActualStartDate'?: {
		humanReadable?: string | null;
		value?: string | null;
	} | null;
	/** The backend identifier of the budget (cost) associated with this position. This field is included in the response only for positions with a defined budget. If no budget is defined, this field will not be returned. Use the budget ID to retrieve the budget amount and details through the 'Get… */
	'/position/budget'?: string | null;
}>;

export type HiBobPositionOpeningEntries = Array<{
	/** The date this position opening becomes effective. */
	'/positionOpening/updateEffectiveDate'?: {
		humanReadable?: string | null;
		value?: string | null;
	} | null;
	/** The position opening's status. Possible values and their human-readable values: "vacant" ("Vacant"), "starting" ("Filled soon"), "filled" ("Filled"), "departing" ("Vacant soon") */
	'/positionOpening/status'?: {
		humanReadable?: string | null;
		value?: string | null;
	} | null;
	/** The employee's assignment date for this position opening. */
	'/positionOpening/actualStartDate'?: {
		humanReadable?: string | null;
		value?: string | null;
	} | null;
	/** The current assigned employee for this position opening. */
	'/positionOpening/filledBy'?: {
		humanReadable?: string | null;
		value?: string | null;
	} | null;
	/** The recruitment status of the position opening. Possible values and their human-readable values: "open" ("Open"), "onHold" ("On hold"), "closed" ("Closed") */
	'/positionOpening/recruitmentStatus'?: {
		humanReadable?: string | null;
		value?: string | null;
	} | null;
	/** The unique ID of this position opening. */
	'/positionOpening/positionOpeningName'?: {
		humanReadable?: string | null;
		value?: string | null;
	} | null;
	/** The expected date this position opening should be filled. */
	'/positionOpening/expectedStartDate'?: {
		humanReadable?: string | null;
		value?: string | null;
	} | null;
	/** The unique ID of the position which the position opening is associate with. */
	'/positionOpening/positionId'?: {
		humanReadable?: string | null;
		value?: number | null;
	} | null;
}>;

export type HiBobPositionOpeningsResponse = {
	positionOpeningEntries?: Array<HiBobPositionOpeningEntries> | null;
	response_metadata?: {
		/** Cursor for the next call, or null if there are no more results. */
		next_cursor?: string | null;
	} | null;
};

export type HiBobPositionWithOpeningResponse = {
	/** The ID of the created position */
	id?: number | null;
	/** The ID of the created position opening */
	positionOpeningId?: number | null;
};

/** A single proficiency-level entry attached to a skill. When `/skill/proficiencyLevels` is supplied on create or update, the full array replaces the skill's existing proficiency-level content. */
export type HiBobProficiencyLevelAssignment = {
	/** Numeric ID of an existing company proficiency level. Discover valid IDs with `GET /v1/skills/proficiency-levels`. */
	proficiencyLevelId?: number | null;
	/** Description of what this skill looks like at that proficiency level. Up to 1000 characters. */
	description?: string | null;
};

/** A proficiency level configured for the company. */
export type HiBobProficiencyLevelItem = {
	/** Read-only proficiency level ID. Use this value in `/skill/proficiencyLevels` payloads on create and update. */
	id?: number | null;
	/** User-facing proficiency level name. */
	name?: string | null;
	/** Ordering of the level as configured in Bob (ascending). */
	order?: number | null;
};

export type HiBobProjectCreateResponse = {
	/** Array of unique identifiers of the created projects */
	ids?: Array<number> | null;
};

export type HiBobProjectSearchResponse = {
	/** Array of project objects matching the search criteria */
	items?: Array<HiBobProjectSearchResponseObject> | null;
	response_metadata?: {
		/** A marker representing the first item on the next page to read. Do not provide it in the first call. Currently ignored for this endpoint. To learn more, see <a href="https://apidocs.hibob.com/reference/pagination-1" target="_blank"> Pagination in Bob's API</a>. */
		next_cursor?: string | null;
	} | null;
};

export type HiBobProjectSearchResponseObject = {
	/** Type of the object */
	objectType?: string | null;
	/** Project fields returned in search response */
	fields?: {
		'/project/id'?: {
			value?: number | null;
			humanReadable?: string | null;
		} | null;
		/** The unique project name */
		'/project/name'?: {
			value?: string | null;
			humanReadable?: string | null;
		} | null;
		'/project/description'?: {
			value?: string | null;
			humanReadable?: string | null;
		} | null;
		/** Relevant only when tracking by project. Determines whether the attendance entry is billable or not. */
		'/project/billable'?: {
			value?: boolean | null;
			humanReadable?: string | null;
		} | null;
		'/project/status'?: {
			value?: string | null;
			humanReadable?: string | null;
		} | null;
		/** This is a reference to a `projectClient` object. Use the <a href="/reference/post_attendance-project-clients-search" target="_blank">project client search endpoint</a> to get the client details and filter by the ID from `referenceId`. */
		'/project/clientReference'?: {
			value?: number | null;
			humanReadable?: string | null;
		} | null;
		/** Employees assigned to this project. Only assigned employees can log attendance entries for the project. When `mode=all` this means all employees are linked to this project, and `mode=explicit` specifies employees in `employeeIds`. See <a href="/reference/post_people-search"… */
		'/project/audienceSelector'?: {
			value?: {
				mode?: string | null;
				employeeIds?: Array<string> | null;
			} | null;
			humanReadable?: string | null;
		} | null;
		/** Relevant only when tracking billing by task. The attendance entries are tracked at the task level, and the billable flag of the task determines whether the attendance entry is billable or not. Employees assigned to the project must select a task when logging attendance entries. Use the <a… */
		'/project/taskIds'?: {
			value?: Array<number> | null;
			humanReadable?: string | null;
		} | null;
		/** Employee IDs of the project owners. Available when Project owners are defined for the project. These are employees that have Project Overview access to the project. See <a href="/reference/post_people-search" target="_blank">Search for employees</a> to look up employee IDs. */
		'/project/projectOwners'?: {
			/** Array of employee ID strings for the project owners. */
			value?: Array<string> | null;
			/** Comma-separated employee IDs when `includeHumanReadable` is true (for example, `3308236363265998863,3308236494111506458`). */
			humanReadable?: string | null;
		} | null;
	} | null;
};

/** Field properties including isRequired, displayName, and description */
export type HiBobPropertiesValues = {
	isRequired?: (HiBobPropertyValue & HiBobJsonValue) | null;
	displayName?: (HiBobPropertyValue & HiBobJsonValue) | null;
	description?: (HiBobPropertyValue & HiBobJsonValue) | null;
};

export type HiBobPropertyValue = {
	/** The property value (can be string, boolean, number, etc.) */
	value?: (string | boolean | number) | null;
};

export type HiBobPublicPositionBudgetCreateResponse = {
	/** The ID of the created budget */
	positionBudgetId?: number | null;
};

export type HiBobReadProficiencyLevelsOutput = {
	/** Proficiency levels configured for the company, in ascending order. */
	items?: Array<HiBobProficiencyLevelItem> | null;
};

export type HiBobReadVariableEntry = {
	/** The identifier of the entry in the Variable Pay table */
	id?: number | null;
	/** The date this entry becomes effective. */
	effectiveDate?: string | null;
	/** For entries that are not active - this is the date this entry became not effective. */
	endEffectiveDate?: string | null;
	/** Indicates whether this is the 'current' row (effective date is current) */
	isCurrent?: boolean | null;
	canBeDeleted?: boolean | null;
	amount?: HiBobCurrencyValue | null;
	/** The employee's department on-target weight, in percentage. */
	departmentPercent?: number | null;
	/** The employee's individual on-target weight, in percentage. */
	individualPercent?: number | null;
	/** The variable pay type - currenly only "amount" is supported. */
	payoutType?: string | null;
	/** The type of variable pay. Can be any of: "Bonus", "ExecutiveBonus", "Commission". */
	variableType?: string | null;
	/** This represents the period for this variable entry. It can be one of: Annual, Half-Yearly, Quarterly, Monthly. */
	paymentPeriod?: string | null;
	/** The date the variable pay entry was created. */
	creationDate?: string | null;
	/** The date of variable pay completion. */
	endDate?: string | null;
	/** The date the variable pay entry was updated. */
	modificationDate?: string | null;
	/** Calculated field (not supported at the moment via the API) */
	percentageOfAnnualSalary?: number | null;
	/** The employee's company on-target weight, in percentage. */
	companyPercent?: number | null;
	customColumns?: Record<string, HiBobJsonValue> | null;
	/** Details of the last change and the ID of the user who updated this entry */
	change?: {
		reason?: string | null;
		changedBy?: string | null;
		changedById?: string | null;
	} | null;
};

export type HiBobReasonCode = {
	id?: number | null;
	displayName?: string | null;
};

export type HiBobReasonCodes = {
	reasonCodes?: Array<HiBobReasonCode> | null;
};

export type HiBobReport = {
	modificationDate?: string | null;
	createdBy?: string | null;
	configuration?: {
		instructions?: Array<{
			fieldPath?: string | null;
			operator?: string | null;
			values?: Array<string> | null;
		}> | null;
		changes?: string | null;
		displayPreferences?: {
			exportConfiguration?: string | null;
			includeFlatJson?: boolean | null;
			dateFormat?: string | null;
			supportErrorWrapping?: boolean | null;
			columnsProperties?: string | null;
			includeHumanReadable?: boolean | null;
		} | null;
		sortBy?: boolean | null;
		fields?: Array<string> | null;
		excludeSystemChanges?: string | null;
	} | null;
	isComparable?: boolean | null;
	name?: string | null;
	description?: string | null;
	isScheduled?: boolean | null;
	id?: number | null;
	type?: string | null;
	creationDate?: string | null;
	folderId?: string | null;
};

export type HiBobReports = {
	views?: Array<HiBobReport> | null;
};

/** Pagination metadata returned on every search response. */
export type HiBobResponseMetadata18145f143d = {
	/** Opaque cursor that identifies the start of the next page of results. Pass this value back as `cursor` on the next request to continue paging. `null` on the last page, when there are no more results. */
	next_cursor?: string | null;
};

/** Pagination metadata returned on every search response. */
export type HiBobResponseMetadata2355e4edbc = {
	/** Opaque cursor that identifies the start of the next page of results. Pass this value back as `cursor` on the next request to continue paging. `null` on the last page, when there are no more results. */
	next_cursor?: string | null;
};

/** Pagination metadata returned alongside a page of results. */
export type HiBobResponseMetadata6797684dc1 = {
	/** Opaque cursor that identifies the start of the next page of results. Pass this value back as `cursor` on the next request to continue paging. `null` when there are no more results. */
	next_cursor?: string | null;
};

export type HiBobResponseMetadataD3d58d13a1 = {
	/** Opaque cursor that identifies the start of the next page of results. Pass this value back as `cursor` on the next request to continue paging. `null` (or absent) when there are no more results. */
	next_cursor?: string | null;
};

export type HiBobResponseMetadataE186b1f3e6 = {
	/** Opaque cursor that identifies the start of the next page of results. Pass this value back as `cursor` on the next request to continue paging. `null` (or absent) when there are no more results. */
	next_cursor?: string | null;
};

/** Indicates which columns were filtered from the response due to field-level permissions. This object is only present when the service user has partial column permissions. To learn more, see <a… */
export type HiBobRestrictedColumnsMetadata = {
	/** Columns filtered because the service user lacks View permission for these fields. */
	no_view_permission?: Array<string> | null;
	/** Columns filtered because the service user lacks View History permission. Only present for historical tables (work, employment, salaries, lifecycle). */
	no_view_history_permission?: Array<string> | null;
};

/** A right to work table entry as returned in reads. */
export type HiBobRightToWorkEntry = {
	/** The id of the right to work entry. Assigned by the system on create. */
	id?: number | null;
	/** Right to work document type (list value as stored in Bob). */
	type?: string | null;
	/** ID of the document attached to this entry. */
	documentId?: number | null;
	/** Document expiration date (ISO 8601 date). */
	expirationDate?: string | null;
	/** Document or permit number. */
	number?: string | null;
	/** Issuing authority. */
	issuedBy?: string | null;
	/** Date from which the document is valid (ISO 8601 date). */
	validFrom?: string | null;
	/** Application date (ISO 8601 date). */
	applicationDate?: string | null;
	/** Custom column values for this entry, keyed by column id. */
	customColumns?: Record<string, HiBobJsonValue> | null;
};

export type HiBobRightToWorkEntryIdResponse = {
	/** The id of the newly created right to work table entry. */
	entryId?: number | null;
};

export type HiBobSalaryEntries = {
	values?: Array<HiBobSalaryEntry> | null;
	restricted_columns?: HiBobRestrictedColumnsMetadata | null;
};

export type HiBobSalaryEntry = {
	/** internal flag */
	canBeDeleted?: boolean | null;
	/** The type of the change that was performed for this work entry. This will contain the ID of the value from the Change Type list. */
	workChangeType?: string | null;
	/** Details of the last change and the ID of the user who updated this entry */
	change?: {
		reason?: string | null;
		changedBy?: string | null;
		changedById?: string | null;
	} | null;
	/** Represents the frequency the salary is paid. This can be one of: Monthly, Semi Monthly, Weekly, or Bi-Weekly. */
	payFrequency?: string | null;
	/** The date this entry was created. */
	creationDate?: string | null;
	/** Is 'true' when this is the effective entry which is currently active. */
	isCurrent?: boolean | null;
	/** The date this entry was modified. */
	modificationDate?: string | null;
	/** The id of the entry. */
	id?: number | null;
	/** For entries that are not active - this is the date this entry became not effective. */
	endEffectiveDate?: string | null;
	/** The active effective date for this entry. */
	activeEffectiveDate?: string | null;
	/** If the table has custom columns, they will appear here. */
	customColumns?: Record<string, HiBobJsonValue> | null;
	base?: HiBobCurrencyValue | null;
	/** Represents the period for this salary entry. This can be one of: Annual, Hourly, Daily, Weekly, Monthly. */
	payPeriod?: string | null;
	/** The date this entry becomes effective. This is a mandatory field for a work entry. */
	effectiveDate?: string | null;
};

export type HiBobSearchCalendarEventsOutputD3d58d13a1 = {
	/** Page of matching calendar events. Each item is keyed by field ID (e.g. `/calendarEvent/id`, `/calendarEvent/name`); only the fields requested in `fields` are populated. Empty when there are no matches. */
	items?: Array<HiBobCalendarEvent> | null;
	/** Pagination metadata for this page (e.g. cursor for the next page). Use the `next_cursor` value to fetch subsequent pages. */
	response_metadata?: HiBobResponseMetadataD3d58d13a1 | null;
};

export type HiBobSearchEmployeeCalendarsOutputE186b1f3e6 = {
	/** Page of resolved employee calendars. Each item is keyed by field ID (e.g. `/employeeCalendar/employeeId`, `/employeeCalendar/calendarId`); only the fields requested in `fields` are populated. Items for employees that don't exist in the caller's company are silently omitted (no error). Diff the… */
	items?: Array<HiBobEmployeeCalendar> | null;
	/** Pagination metadata for this page (e.g. cursor for the next page). Use the `next_cursor` value to fetch subsequent pages. */
	response_metadata?: HiBobResponseMetadataE186b1f3e6 | null;
};

export type HiBobSearchEmployersOutput2355e4edbc = {
	/** Page of matching employers. Each item is a flat map keyed by field ID; only the requested `fields` are populated. */
	items?: Array<HiBobEmployer> | null;
	/** Pagination metadata for this page. */
	response_metadata?: HiBobResponseMetadata2355e4edbc | null;
};

/** Metadata-search response. Follows the OOTB-object metadata-search guideline: a list of object-metadata entries, each with its properties and (optionally) its field definitions. */
export type HiBobSearchMetadataOutputA3eda3c3f8 = {
	/** Object-metadata entries. One entry per matching object type. */
	items?: Array<HiBobObjectMetadataA3eda3c3f8> | null;
};

export type HiBobSearchResponseCycles = {
	/** Array of Goal Cycle items */
	items?: Array<HiBobCycleObject> | null;
	responseMetadata?: (HiBobSearchResponseMetadata & HiBobJsonValue) | null;
	/** Cursor for next page (null if no more pages) */
	nextCursor?: string | null;
	/** Error information if any */
	errors?: Record<string, HiBobJsonValue> | null;
};

export type HiBobSearchResponseGoals = {
	/** Array of items with enhanced structure */
	items?: Array<HiBobGoalSearchObject> | null;
	responseMetadata?: (HiBobSearchResponseMetadata & HiBobJsonValue) | null;
	/** Cursor for next page (null if no more pages) */
	nextCursor?: string | null;
	/** Error information if any */
	errors?: Record<string, HiBobJsonValue> | null;
};

export type HiBobSearchResponseGoalsType = {
	/** Array of Goal Type items */
	items?: Array<HiBobGoalTypeObject> | null;
	responseMetadata?: (HiBobSearchResponseMetadata & HiBobJsonValue) | null;
	/** Cursor for next page (null if no more pages) */
	nextCursor?: string | null;
	/** Error information if any */
	errors?: Record<string, HiBobJsonValue> | null;
};

export type HiBobSearchResponseKeyResult = {
	items?: Array<HiBobKeyResultObject> | null;
};

export type HiBobSearchResponseMetadata = {
	/** Total number of items available */
	totalCount?: number | null;
	/** Number of items requested per page */
	pageSize?: number | null;
};

export type HiBobSearchSkillsOutput6797684dc1 = {
	/** Page of matching skills. Each item is keyed by field ID; only requested fields are populated. Empty when there are no matches. */
	items?: Array<HiBobSkillSearchItem> | null;
	/** Pagination metadata for this page. */
	response_metadata?: HiBobResponseMetadata6797684dc1 | null;
};

export type HiBobSearchWorkLocationsOutput18145f143d = {
	/** Page of matching work locations. Each item is a flat map keyed by field ID; only the requested `fields` are populated. */
	items?: Array<HiBobWorkLocation> | null;
	/** Pagination metadata for this page. */
	response_metadata?: HiBobResponseMetadata18145f143d | null;
};

/** Outcome of a single item in a bulk archive request. */
export type HiBobSkillArchiveItemResult = {
	/** Zero-based index of the item in the request `items` array. */
	index?: number | null;
	/** `succeeded` or `failed`. */
	status?: string | null;
	/** Per-item HTTP-style status (`204` archived, `404` not found, `409` conflict). */
	httpStatus?: number | null;
	/** Identity + status of the archived skill. Present when `status` is `succeeded`. */
	resource?: HiBobSkillArchiveResult | null;
	/** Errors describing why the item failed. Present when `status` is `failed`. */
	errors?: Array<HiBobSkillBulkItemError> | null;
};

/** Identity + status returned for a successfully archived skill. Unlike create and update, archive echoes the skill's new status rather than the source locator. */
export type HiBobSkillArchiveResult = {
	/** Bob skill ID of the archived skill. */
	'/skill/id'?: number | null;
	/** Lifecycle status after archiving. Always `archived`. */
	'/skill/status'?: string | null;
};

/** Per-item error returned inside a bulk write result. */
export type HiBobSkillBulkItemError = {
	/** Machine-readable error code (for example `VALIDATION_ERROR`, `DUPLICATE_EXTERNAL_LOCATOR`, `DUPLICATE_SKILL_NAME`, `SKILL_NOT_FOUND`). */
	code?: string | null;
	/** Human-readable explanation of the failure for this item. */
	message?: string | null;
};

/** Outcome of a single item in a bulk create, update, or archive request. */
export type HiBobSkillBulkItemResult = {
	/** Zero-based index of the item in the request `items` array. */
	index?: number | null;
	/** `succeeded` or `failed`. */
	status?: string | null;
	/** Per-item HTTP-style status (for example `201` created, `200` updated, `404` not found, `409` conflict, `422` unprocessable). */
	httpStatus?: number | null;
	/** Locator + ID of the affected skill. Present when `status` is `succeeded`. */
	resource?: HiBobSkillWriteResult | null;
	/** Errors describing why the item failed. Present when `status` is `failed`. */
	errors?: Array<HiBobSkillBulkItemError> | null;
};

/** A skill result item, keyed by field ID. Only the fields requested in `fields` are populated. */
export type HiBobSkillSearchItem = {
	/** Read-only Bob skill ID. */
	'/skill/id'?: number | null;
	/** Display name of the skill. */
	'/skill/name'?: string | null;
	/** Free-text description of the skill. */
	'/skill/description'?: string | null;
	/** Lifecycle status of the skill. */
	'/skill/status'?: HiBobSkillStatus | null;
	/** Display name of the skill's category. */
	'/skill/categoryName'?: string | null;
	/** External source system that owns this skill. */
	'/skill/source'?: string | null;
	/** External ID of the skill in the source system. */
	'/skill/externalId'?: string | null;
	/** Per-skill proficiency-level content, ordered by proficiency level order. */
	'/skill/proficiencyLevels'?: Array<HiBobProficiencyLevelAssignment> | null;
	/** Read-only creation timestamp (ISO 8601). */
	'/skill/createdAt'?: string | null;
};

/** Lifecycle status of a skill. */
export type HiBobSkillStatus = string;

/** Locator + identity returned for a successfully written skill. */
export type HiBobSkillWriteResult = {
	/** Bob skill ID of the created or updated skill. */
	'/skill/id'?: number | null;
	/** External source system that owns this skill (echoed from the request locator). */
	'/skill/source'?: string | null;
	/** External ID of the skill in the source system (echoed from the request locator). */
	'/skill/externalId'?: string | null;
};

/** Defines the request by exact working hours (for example, 10:00-12:00). */
export type HiBobSpecificHoursDayDuration = {
	/** The type of day duration */
	dayDurationType?: string | null;
	/** Start time of the duration */
	localStartTime?: string | null;
	/** End time of the duration */
	localEndTime?: string | null;
};

export type HiBobTableEntry = {
	/** ID. */
	id?: number | null;
	/** The reason for this change. */
	reason?: string | null;
	/** The date this entry becomes effective. */
	effectiveDate?: string | null;
};

export type HiBobTask = {
	id?: number | null;
	owner?: HiBobTaskEmployee | null;
	title?: string | null;
	requestedFor?: HiBobTaskEmployee | null;
	due?: string | null;
	linkInBob?: string | null;
	set?: string | null;
	workflow?: string | null;
	ordinalInWorkflow?: number | null;
	description?: string | null;
	status?: string | null;
	completionDate?: string | null;
	employeeGroupId?: number | null;
	/** The ID of the employee's company. */
	companyId?: number | null;
};

export type HiBobTaskCreateResponse = {
	/** Array of unique identifiers of the created tasks */
	ids?: Array<number> | null;
};

export type HiBobTaskEmployee = {
	id?: string | null;
	firstName?: string | null;
	surname?: string | null;
	email?: string | null;
	displayName?: string | null;
};

export type HiBobTaskSearchResponse = {
	/** Array of task objects matching the search criteria */
	items?: Array<HiBobTaskSearchResponseObject> | null;
	response_metadata?: {
		/** A marker representing the first item on the next page to read. Do not provide it in the first call. Currently ignored for this endpoint. To learn more, see <a href="https://apidocs.hibob.com/reference/pagination-1" target="_blank"> Pagination in Bob's API</a>. */
		next_cursor?: string | null;
	} | null;
};

export type HiBobTaskSearchResponseObject = {
	/** Type of the object. */
	objectType?: string | null;
	/** Task fields returned in search response. */
	fields?: {
		/** The unique identifier of the task. */
		'/projectTask/id'?: {
			value?: number | null;
			humanReadable?: string | null;
		} | null;
		/** The task's name as provided by the user. */
		'/projectTask/name'?: {
			value?: string | null;
			humanReadable?: string | null;
		} | null;
		/** Whether this task is considered billable or not when tracking. billing by tasks. */
		'/projectTask/billable'?: {
			value?: boolean | null;
			humanReadable?: string | null;
		} | null;
		/** Task status (active or archived) */
		'/projectTask/status'?: {
			value?: string | null;
			humanReadable?: string | null;
		} | null;
	} | null;
};

export type HiBobTasks = {
	tasks?: Array<HiBobTask> | null;
};

export type HiBobTimeOffChange =
	| HiBobTimeOffChangesDays
	| HiBobTimeOffChangesHours
	| HiBobTimeOffChangesPortionOnRange
	| HiBobTimeOffChangesHoursOnRange
	| HiBobTimeOffChangesDifferentDayDurations
	| HiBobTimeOffChangesSpecificHoursDayDurations
	| HiBobTimeOffChangesDifferentSpecificHoursDayDurations
	| HiBobTimeOffChangesPercentageOnRange
	| HiBobTimeOffChangesOpenEnded;

export type HiBobTimeOffChangesBase = {
	/** Employee ID */
	employeeId?: string | null;
	/** Employee display name. */
	employeeDisplayName?: string | null;
	/** Employee email address. */
	employeeEmail?: string | null;
	/** Display name of the policy type. */
	policyTypeDisplayName?: string | null;
	/** Change type - created, canceled or deleted. */
	changeType?: string | null;
	/** The backend-id of the current time-off request, representing the latest version of the request. */
	requestId?: number | null;
	/** The backend-id of the very first time-off request. It remains unchanged regardless of updates that create new time off request records. */
	originalRequestId?: number | null;
	/** The backend-id of the previous request that was replaced when this new request was created. */
	previousRequestId?: number | null;
	/** The date and time the time off request was created. */
	createdOn?: string | null;
	/** The unit used for the totalDuration and totalCost - either 'days' or 'hours' */
	durationUnit?: string | null;
	/** The total amount of time the request covers, including regular days off such as weekends */
	totalDuration?: number | null;
	/** The amount that will be deducted from the balance */
	totalCost?: number | null;
	/** Request change reason */
	changeReason?: string | null;
	visibility?: HiBobGetTimeoffRequestBasePropertiesVisibility | null;
};

export type HiBobTimeOffChangesDays = HiBobTimeOffChangesBase & {
	/** Date of the first day of the time off. */
	startDate?: string | null;
	/** Date of the last day of the time off. */
	endDate?: string | null;
	/** What portion of the first day is included - all_day, morning or afternoon (relevant for the Days type). */
	startPortion?: string | null;
	/** What portion of the last day is included - all_day, morning or afternoon (relevant for the Days type). */
	endPortion?: string | null;
	/** The type of request duration. */
	type?: string | null;
};

export type HiBobTimeOffChangesDifferentDayDurations =
	HiBobTimeOffChangesBase & {
		/** Date of the first day of the time off. */
		startDate?: string | null;
		/** Date of the last day of the time off. */
		endDate?: string | null;
		/** Array of durations for each day in the request. */
		durations?: Array<{
			date?: string | null;
			dayDuration?: HiBobHoursAndMinutesDayDuration | null;
		}> | null;
		/** The type of request duration. */
		type?: string | null;
	};

export type HiBobTimeOffChangesDifferentSpecificHoursDayDurations =
	HiBobTimeOffChangesBase & {
		/** Date of the first day of the time off */
		startDate?: string | null;
		/** Date of the last day of the time off. */
		endDate?: string | null;
		/** The time zone for the time off request */
		timeZone?: string | null;
		/** Array of day durations for the time off request */
		durations?: Array<{
			/** The date for this duration entry */
			date?: string | null;
			/** The duration for this specific date. Each date must include exactly one of the following types: <ul> <li>SpecificHoursDayDuration</li> <li>PortionDayDuration</li> </ul> */
			dayDuration?:
				| (HiBobSpecificHoursDayDuration | HiBobDiffSpecHoursPortionDayDuration)
				| null;
		}> | null;
		/** The type of request duration. */
		type?: string | null;
	};

export type HiBobTimeOffChangesHours = HiBobTimeOffChangesBase & {
	/** Date of the time off (relevant for requests using the Hours type) */
	date?: string | null;
	/** The time off duration in hours for the date (relevant for requests using the Hours type). */
	hoursOnDate?: number | null;
	/** The type of request duration. */
	type?: string | null;
};

export type HiBobTimeOffChangesHoursOnRange = HiBobTimeOffChangesBase & {
	/** Date of the first day of the time off. */
	startDate?: string | null;
	/** Date of the last day of the time off. */
	endDate?: string | null;
	/** The time off duration in hours for every day in the request (hoursOnRange type) */
	dailyHours?: number | null;
	/** The type of request duration. */
	type?: string | null;
};

export type HiBobTimeOffChangesOpenEnded = HiBobTimeOffChangesBase & {
	/** Date of the first day of the time off. */
	startDate?: string | null;
	/** Date of the last day of the time off. */
	endDate?: string | null;
	/** What portion of the first day is included - all_day, morning or afternoon. */
	startPortion?: string | null;
	/** What portion of the last day is included - all_day, morning or afternoon (may be null while open). */
	endPortion?: string | null;
	/** The calculated time zone name. The value for this field is automatically determined based on the time zone of the employee’s assigned site. */
	timeZone?: string | null;
	/** The type of request duration. */
	type?: string | null;
};

export type HiBobTimeOffChangesPercentageOnRange = HiBobTimeOffChangesBase & {
	/** Date of the first day of the time off. */
	startDate?: string | null;
	/** Date of the last day of the time off. */
	endDate?: string | null;
	/** The percentage of day requested */
	percentageOfDay?: number | null;
	/** The type of request duration. */
	type?: string | null;
};

export type HiBobTimeOffChangesPortionOnRange = HiBobTimeOffChangesBase & {
	/** Date of the first day of the time off. */
	startDate?: string | null;
	/** Date of the last day of the time off. */
	endDate?: string | null;
	/** What portion of the request's days is included - morning or afternoon (portionOnRange type). */
	dayPortion?: string | null;
	/** The type of request duration. */
	type?: string | null;
};

export type HiBobTimeOffChangesResponse = {
	changes?: Array<HiBobTimeOffChange> | null;
};

export type HiBobTimeOffChangesSpecificHoursDayDurations =
	HiBobTimeOffChangesBase & {
		/** Date of the first day of the time off. */
		startDate?: string | null;
		/** Date of the last day of the time off. */
		endDate?: string | null;
		/** The calculated time zone name. The value for this field is automatically determined based on the time zone of the employee’s assigned site. */
		timeZone?: string | null;
		/** Array of durations for each day in the request. */
		durations?: Array<{
			date?: string | null;
			dayDuration?: {
				localStartTime?: string | null;
				localEndTime?: string | null;
				dayDurationType?: string | null;
			} | null;
		}> | null;
		/** The type of request duration. */
		type?: string | null;
	};

export type HiBobTimeOffOutToday =
	| HiBobTimeOffOutTodayDays
	| HiBobTimeOffOutTodayHours
	| HiBobTimeOffOutTodayPortionOnRange
	| HiBobTimeOffOutTodayHoursOnRange
	| HiBobTimeOffOutTodayDifferentDayDurations
	| HiBobTimeOffOutTodaySpecificHoursDayDurations
	| HiBobTimeOffOutTodayDifferentSpecificHoursDayDurations
	| HiBobTimeOffOutTodayPercentageOnRange
	| HiBobTimeOffOutTodayOpenEnded;

export type HiBobTimeOffOutTodayBase = {
	/** Employee ID. */
	employeeId?: string | null;
	/** Employee display name. */
	employeeDisplayName?: string | null;
	/** Employee email address. */
	employeeEmail?: string | null;
	/** Display name of the policy type. */
	policyTypeDisplayName?: string | null;
	/** Date of the first day of the time off. */
	startDate?: string | null;
	visibility?: HiBobGetTimeoffRequestBasePropertiesVisibility | null;
};

export type HiBobTimeOffOutTodayDays = HiBobTimeOffOutTodayBase & {
	/** Date of the last day of the time off. May be null for open ended requests. */
	endDate?: string | null;
	/** What portion of the first day is included - all_day, morning or afternoon (relevant for request using the days type). */
	startDatePortion?: string | null;
	/** What portion of the last day is included - all_day, morning or afternoon (relevant for request using the days type). */
	endDatePortion?: string | null;
	/** What portion of the first day is included - all_day, morning or afternoon (relevant for request using the days type). */
	startPortion?: string | null;
	/** What portion of the last day is included - all_day, morning or afternoon (relevant for requests using the days type). */
	endPortion?: string | null;
	/** The type of request - <b>days</b> is when the request is for X days.<br> */
	requestRangeType?: string | null;
};

export type HiBobTimeOffOutTodayDifferentDayDurations =
	HiBobTimeOffOutTodayBase & {
		/** Date of the last day of the time off. May be null for open ended requests. */
		endDate?: string | null;
		/** Array of durations for each day in the request. */
		durations?: Array<{
			date?: string | null;
			dayDuration?: HiBobHoursAndMinutesDayDuration | null;
		}> | null;
		/** The type of request - <b>differentDayDurations</b> is when the request is for a different amount of hours on each of the days requested.<br> */
		requestRangeType?: string | null;
	};

export type HiBobTimeOffOutTodayDifferentSpecificHoursDayDurations =
	HiBobTimeOffOutTodayBase & {
		/** Date of the first day of the time off */
		startDate?: string | null;
		/** Date of the last day of the time off. */
		endDate?: string | null;
		/** The time zone for the time off request */
		timeZone?: string | null;
		/** Array of day durations for the time off request */
		durations?: Array<{
			/** The date for this duration entry */
			date?: string | null;
			/** The duration for this specific date. Each date must include exactly one of the following types: <ul> <li>SpecificHoursDayDuration</li> <li>PortionDayDuration</li> </ul> */
			dayDuration?:
				| (HiBobSpecificHoursDayDuration | HiBobDiffSpecHoursPortionDayDuration)
				| null;
		}> | null;
		requestRangeType?: string | null;
	};

export type HiBobTimeOffOutTodayHours = HiBobTimeOffOutTodayBase & {
	/** The time off duration in hours for the date (relevant for requests with hours type). */
	hours?: number | null;
	/** Relevant for requests using the hours type. */
	minutes?: number | null;
	/** The type of request - <b>hours</b> is when the request is for X hours during the day requested (supported only for policy types measured in hours).<br> */
	requestRangeType?: string | null;
};

export type HiBobTimeOffOutTodayHoursOnRange = HiBobTimeOffOutTodayBase & {
	/** Date of the last day of the time off. May be null for open ended requests. */
	endDate?: string | null;
	/** The time off duration in hours for every request's days (relevant for requests with hoursOnRange type). */
	dailyHours?: number | null;
	/** The type of request - <b>hoursOnRange</b> is when the request is for X hours every day during the days requested.<br> */
	requestRangeType?: string | null;
};

export type HiBobTimeOffOutTodayOpenEnded = HiBobTimeOffOutTodayBase & {
	/** Date of the last day of the time off (may be null for open-ended requests). */
	endDate?: string | null;
	/** What portion of the first day is included - all_day, morning or afternoon (relevant for request using the days type). */
	startDatePortion?: string | null;
	/** What portion of the last day is included - all_day, morning or afternoon (may be null for open-ended requests). */
	endDatePortion?: string | null;
	/** What portion of the first day is included - all_day, morning or afternoon (relevant for request using the days type). */
	startPortion?: string | null;
	/** What portion of the last day is included - all_day, morning or afternoon (relevant for requests using the days type). */
	endPortion?: string | null;
	/** The calculated time zone name. The value for this fields is automatically determined based on the time zone of the employee’s assigned site. */
	timeZone?: string | null;
	/** The type of request - <b>openEnded</b> is when the request doesn't have an end date yet. */
	requestRangeType?: string | null;
};

export type HiBobTimeOffOutTodayPercentageOnRange = HiBobTimeOffOutTodayBase & {
	/** Date of the last day of the time off. May be null for open ended requests. */
	endDate?: string | null;
	/** The percentage of day requested */
	percentageOfDay?: number | null;
	/** The type of request <b>percentageOnRange</b> is when the request is for X percent of every day during the days requested. */
	requestRangeType?: string | null;
};

export type HiBobTimeOffOutTodayPortionOnRange = HiBobTimeOffOutTodayBase & {
	/** Date of the last day of the time off. May be null for open ended requests. */
	endDate?: string | null;
	/** What portion of the request's days is included - morning or afternoon (relevant for request using the portionOnRange type). */
	dayPortion?: string | null;
	/** The type of request - <b>portionOnRange</b> is when the request is for every morning or every afternoon during the days requested.<br> */
	requestRangeType?: string | null;
};

export type HiBobTimeOffOutTodayResponse = {
	outs?: Array<HiBobTimeOffOutToday> | null;
};

export type HiBobTimeOffOutTodaySpecificHoursDayDurations =
	HiBobTimeOffOutTodayBase & {
		/** Date of the last day of the time off. May be null for open ended requests. */
		endDate?: string | null;
		/** The calculated time zone name. The value for this fields is automatically determined based on the time zone of the employee’s assigned site. */
		timeZone?: string | null;
		/** Array of durations for each day in the request. */
		durations?: Array<{
			date?: string | null;
			dayDuration?: {
				localStartTime?: string | null;
				localEndTime?: string | null;
				dayDurationType?: string | null;
			} | null;
		}> | null;
		/** The type of request - <b>specificHoursDayDurations</b> is when the request is for specific hours per day.<br> */
		requestRangeType?: string | null;
	};

export type HiBobTimeOffWhosout =
	| HiBobTimeOffWhosoutDays
	| HiBobTimeOffWhosoutHours
	| HiBobTimeOffWhosoutPortionOnRange
	| HiBobTimeOffWhosoutHoursOnRange
	| HiBobTimeOffWhosoutDifferentDayDurations
	| HiBobTimeOffWhosoutSpecificHoursDayDurations
	| HiBobTimeOffWhosoutDifferentSpecificHoursDayDurations
	| HiBobTimeOffWhosoutPercentageOnRange
	| HiBobTimeOffWhosoutOpenEnded;

export type HiBobTimeOffWhosoutBase = {
	/** The backend ID of the request. */
	requestId?: number | null;
	/** Employee ID. */
	employeeId?: string | null;
	/** Employee display name. */
	employeeDisplayName?: string | null;
	/** Request policy type, e.g. Holiday, Sick or any defined custom type. */
	policyType?: string | null;
	/** Display name for the policy type. This will be translated based on the locale. */
	policyTypeDisplayName?: string | null;
	/** Request status. This can be either Approved or Pending. */
	status?: string | null;
	visibility?: HiBobGetTimeoffRequestBasePropertiesVisibility | null;
};

export type HiBobTimeOffWhosoutDays = HiBobTimeOffWhosoutBase & {
	/** Date of the first day of the time off. */
	startDate?: string | null;
	/** What portion of the first day is included - all_day, morning or afternoon (relevant for request using the days type). */
	startPortion?: string | null;
	/** Date of the last day of the time off (may be null for open ended requests). */
	endDate?: string | null;
	/** What portion of the last day is included - all_day, morning or afternoon (relevant for requests using the days type). */
	endPortion?: string | null;
	/** The type of request - <b>days</b> is when the request is for X days.<br> */
	type?: string | null;
};

export type HiBobTimeOffWhosoutDifferentDayDurations =
	HiBobTimeOffWhosoutBase & {
		/** Date of the first day of the time off. */
		startDate?: string | null;
		/** Date of the last day of the time off (may be null for open ended requests). */
		endDate?: string | null;
		/** Array of durations for each day in the request. */
		durations?: Array<{
			date?: string | null;
			dayDuration?: HiBobHoursAndMinutesDayDuration | null;
		}> | null;
		/** The type of request - <b>differentDayDurations</b> is when the request is for a different amount of hours on each of the days requested.<br> */
		type?: string | null;
	};

export type HiBobTimeOffWhosoutDifferentSpecificHoursDayDurations =
	HiBobTimeOffWhosoutBase & {
		/** Date of the first day of the time off */
		startDate?: string | null;
		/** Date of the last day of the time off. */
		endDate?: string | null;
		/** The time zone for the time off request */
		timeZone?: string | null;
		/** Array of day durations for the time off request */
		durations?: Array<{
			/** The date for this duration entry */
			date?: string | null;
			/** The duration for this specific date. Each date must include exactly one of the following types: <ul> <li>SpecificHoursDayDuration</li> <li>PortionDayDuration</li> </ul> */
			dayDuration?:
				| (HiBobSpecificHoursDayDuration | HiBobDiffSpecHoursPortionDayDuration)
				| null;
		}> | null;
		type?: string | null;
	};

export type HiBobTimeOffWhosoutHours = HiBobTimeOffWhosoutBase & {
	/** Date of the time off */
	date?: string | null;
	/** The time off duration in hours for the date (relevant for request using the hours type). */
	hoursOnDate?: number | null;
	/** Relevant for request using the hours type. */
	minutes?: number | null;
	/** The type of request - <b>hours</b> is when the request is for X hours during the day requested (supported only for policy types measured in hours).<br> */
	type?: string | null;
};

export type HiBobTimeOffWhosoutHoursOnRange = HiBobTimeOffWhosoutBase & {
	/** Date of the first day of the time off. */
	startDate?: string | null;
	/** Date of the last day of the time off (may be null for open ended requests). */
	endDate?: string | null;
	/** The time off duration in hours for every day in the request. */
	dailyHours?: number | null;
	/** The type of request - <b>hoursOnRange</b> is when the request is for X hours every day during the days requested.<br> */
	type?: string | null;
};

export type HiBobTimeOffWhosoutOpenEnded = HiBobTimeOffWhosoutBase & {
	/** Date of the first day of the time off. */
	startDate?: string | null;
	/** Date of the last day of the time off (may be null for open-ended requests). */
	endDate?: string | null;
	/** What portion of the first day is included - all_day, morning or afternoon (relevant for requests using the `days`-like types). */
	startPortion?: string | null;
	/** What portion of the last day is included - all_day, morning or afternoon (may be null for open-ended requests). */
	endPortion?: string | null;
	/** The calculated time zone name. The value for this fields is automatically determined based on the time zone of the employee’s assigned site. */
	timeZone?: string | null;
	/** The type of request - <b>openEnded</b> is when the request doesn't have an end date yet. */
	type?: string | null;
};

export type HiBobTimeOffWhosoutPercentageOnRange = HiBobTimeOffWhosoutBase & {
	/** Date of the first day of the time off. */
	startDate?: string | null;
	/** Date of the last day of the time off (may be null for open ended requests). */
	endDate?: string | null;
	/** The percent of the day requested. */
	percentageOfDay?: number | null;
	/** The type of request -<b>percentageOnRange</b> is when the request is for X percent of every day during the days requested. */
	type?: string | null;
};

export type HiBobTimeOffWhosoutPortionOnRange = HiBobTimeOffWhosoutBase & {
	/** Date of the first day of the time off. */
	startDate?: string | null;
	/** Date of the last day of the time off. */
	endDate?: string | null;
	/** What portion of the request's days is included - morning or afternoon. */
	dayPortion?: string | null;
	/** The type of request - <b>portionOnRange</b> is when the request is for every morning or every afternoon during the days requested.<br> */
	type?: string | null;
};

/** Array of time off requests; each item’s shape depends on its `type`. */
export type HiBobTimeOffWhosoutResponse = {
	outs?: Array<HiBobTimeOffWhosout> | null;
};

export type HiBobTimeOffWhosoutSpecificHoursDayDurations =
	HiBobTimeOffWhosoutBase & {
		/** Date of the first day of the time off. */
		startDate?: string | null;
		/** Date of the last day of the time off (may be null for open ended requests). */
		endDate?: string | null;
		/** The calculated time zone name. The value for this fields is automatically determined based on the time zone of the employee’s assigned site. */
		timeZone?: string | null;
		/** Array of durations for each day in the request. */
		durations?: Array<{
			date?: string | null;
			dayDuration?: {
				localStartTime?: string | null;
				localEndTime?: string | null;
				dayDurationType?: string | null;
			} | null;
		}> | null;
		/** The type of request - <b>specificHoursDayDurations</b> is when the request is for specific hours per day.<br> */
		type?: string | null;
	};

export type HiBobTrainingEntries = {
	values?: Array<HiBobTrainingEntry> | null;
	restricted_columns?: HiBobRestrictedColumnsMetadata | null;
};

export type HiBobTrainingEntry = {
	/** The id of the training entry. If not passed, the system will assign a backend-id. */
	id?: number | null;
	/** The backend-id of the relevant entry in the Training Name list. To find out the list items backend-ids, use the Lists metadata endpoint to fetch the `TraningName` list. Note that the backend-ids may consist of out-of-the-box list items which will be represented as strings (like 'Training'), or a… */
	name?: string | null;
	/** Further description about the training entry. */
	description?: string | null;
	cost?: HiBobCurrencyValue | null;
	/** The status of the training entry */
	status?: string | null;
	/** The frequency of the training entry. The name must be of "Once", "Weekly", "Monthly", "Yearly". This is an item in the frequency list. */
	frequency?: string | null;
	/** The date this entry becomes effective. */
	startDate?: string | null;
	/** The date of training completion. */
	endDate?: string | null;
	/** ID of the document attached to this training entry. */
	documentId?: number | null;
	customColumns?: Record<string, HiBobJsonValue> | null;
};

export type HiBobUpdateSkillsOutput = {
	/** Per-item outcomes, in request order. */
	results?: Array<HiBobSkillBulkItemResult> | null;
};

/** A single field validation rule. */
export type HiBobValidation = {
	/** Validation type (for example `regex`). */
	type?: string | null;
	/** Validation value (for example a regular-expression pattern). */
	value?: string | null;
};

export type HiBobVariableEntries = {
	values?: Array<HiBobReadVariableEntry> | null;
	restricted_columns?: HiBobRestrictedColumnsMetadata | null;
};

export type HiBobVariableEntryIdResponse = {
	/** The id of the newly created variable pay table entry. */
	entryId?: number | null;
};

export type HiBobWorkEntries = {
	values?: Array<HiBobWorkEntryForGet> | null;
	restricted_columns?: HiBobRestrictedColumnsMetadata | null;
};

export type HiBobWorkEntryForGet = {
	/** internal flag */
	canBeDeleted?: boolean | null;
	/** The type of the change that was performed for this work entry. This will contain the ID of the value from the Change Type list. */
	workChangeType?: string | null;
	/** Details of the last change and the ID of the user who updated this entry */
	change?: {
		reason?: string | null;
		changedBy?: string | null;
		changedById?: string | null;
	} | null;
	reportsTo?: {
		/** The manager's employee ID (the email of the manager or a custom field containing the ID). */
		id?: string | null;
		/** The manager's first name. */
		firstName?: string | null;
		/** The manager's surname. */
		surname?: string | null;
		/** The manager's email address. */
		email?: string | null;
		/** The manager's display name. */
		displayName?: string | null;
	} | null;
	/** The date this entry was created effective. */
	creationDate?: string | null;
	/** The job title of the employee for this work entry. This field containe the ID of the job title entry from the job title list. */
	title?: string | null;
	customColumns?: Record<string, HiBobJsonValue> | null;
	/** An indication whether this is the current active entry. */
	isCurrent?: boolean | null;
	/** The date this entry was created effective. */
	modificationDate?: string | null;
	/** The site of the employee. */
	site?: string | null;
	/** The id of the site of the employee. */
	siteId?: number | null;
	/** The id of the entry. */
	id?: number | null;
	/** For entries that are not active - this is the date this entry became not effective. */
	endEffectiveDate?: string | null;
	/** The active effective date for this entry. */
	activeEffectiveDate?: string | null;
	/** The department the employee belonged to for this work entry. This field should contain the ID of the department entry in department list. */
	department?: string | null;
	/** The date this entry becomes effective. This is a mandatory field for a work entry. */
	effectiveDate?: string | null;
};

/** A single work-location record. Each result item is keyed by path-style field IDs. */
export type HiBobWorkLocation = {
	/** Unique identifier of the work location. Sent as a string to avoid JSON number-precision loss in clients. */
	'/workLocation/id'?: string | null;
	/** Identifier of the employer this work location belongs to. Sent as a string to avoid JSON number-precision loss in clients. */
	'/workLocation/employerId'?: string | null;
	/** Display name of the work location. */
	'/workLocation/name'?: string | null;
	/** Work-location type. One of `Public` (a shared office) or `Remote`. */
	'/workLocation/type'?: string | null;
	/** Country of the work location, as a country display name from the `countries` list. */
	'/workLocation/country'?: string | null;
	/** First line of the work location's address. */
	'/workLocation/addressLine1'?: string | null;
	/** Second line of the work location's address. */
	'/workLocation/addressLine2'?: string | null;
	/** Postal / ZIP code of the work location's address. */
	'/workLocation/postalCode'?: string | null;
	/** City of the work location's address. */
	'/workLocation/city'?: string | null;
	/** State, province, or region of the work location's address. */
	'/workLocation/stateProvinceRegion'?: string | null;
	/** Lifecycle status of the work location. One of `Active` or `Inactive`. */
	'/workLocation/status'?: string | null;
	/** Verification status of the work location (for example `Verified`, `Pending`, `NotVerified`). */
	'/workLocation/verificationStatus'?: string | null;
	/** Reason associated with the current verification status, when present. */
	'/workLocation/verificationReason'?: string | null;
	/** Timestamp the work location was created, as an ISO 8601 UTC date-time string (for example `2024-01-31T09:30:00Z`). Always serialized as a quoted JSON string. */
	'/workLocation/createdAt'?: string | null;
	/** Employee who created the work location. Returns the referenced employee's ID (a string); resolve it to employee details via the <a href="https://apidocs.hibob.com/reference/post_people-search">People search API</a>. */
	'/workLocation/createdBy'?: string | null;
};

export type HiBobWorkPartMachineFormat = {
	/** The employee's employment start date without the year */
	shortStartDate?: string | null;
	/** The employee's employment start date without the year */
	startDate?: string | null;
	/** The full name of the employee's manager. */
	manager?: string | null;
	/** The tenure duration of the employee. */
	tenureDuration?: {
		periodISO?: string | null;
		sortFactor?: number | null;
		humanize?: string | null;
	} | null;
	/** The custom fields of the employee. */
	custom?: Array<string> | null;
	/** The tenure duration of employment of the employee. */
	durationOfEmployment?: {
		periodISO?: string | null;
		sortFactor?: number | null;
		humanize?: string | null;
	} | null;
	/** The ID in company of the manager. */
	reportsToIdInCompany?: number | null;
	/** The ID of the manager. */
	employeeIdInCompany?: number | null;
	/** The full name of the person the employee reports to. */
	reportsTo?: {
		displayName?: string | null;
		email?: string | null;
		surname?: string | null;
		firstName?: string | null;
		id?: string | null;
	} | null;
	/** The work mobile number. */
	workMobile?: string | null;
	/** The work phone number. */
	workPhone?: string | null;
	/** The person this employee reports to indirectly. */
	indirectReports?: number | null;
	/** The ID of the site the employee belongs to. */
	siteID?: number | null;
	/** The tenture duration in years. */
	tenureDurationYears?: number | null;
	/** The department this employee belong to. */
	department?: string | null;
	/** The tenture in years. */
	tenureYears?: number | null;
	/** Is the employee a manager (Yes/No). */
	isManager?: string | null;
	/** The employee's title. */
	title?: string | null;
	/** The employee's site. */
	site?: string | null;
	/** The original date the employee started to work */
	originalStartDate?: string | null;
	/** The active effective date the employee started to work */
	activeEffectiveDate?: string | null;
	/** The internal ID of the person this employee reports to directly */
	directReports?: number | null;
	/** The ID of the manager in the second level */
	secondLevelManager?: string | null;
	/** The number of days in previous service */
	daysOfPreviousService?: number | null;
	/** The number of years in service */
	yearsOfService?: number | null;
};

export type HiBobWorkPartReadable = {
	/** The employee's employment start date without the year */
	shortStartDate?: string | null;
	/** The employee's employment start date without the year */
	startDate?: string | null;
	/** The full name of the employee's manager. */
	manager?: string | null;
	/** The tenure duration of the employee. */
	tenureDuration?: string | null;
	/** The tenure duration of the employee. */
	durationOfEmployment?: string | null;
	/** The ID in company of the manager. */
	reportsToIdInCompany?: string | null;
	/** The ID of the manager. */
	employeeIdInCompany?: string | null;
	/** The full name of the person the employee reports to. */
	reportsTo?: string | null;
	/** The tenture duration in years. */
	tenureDurationYears?: string | null;
	/** The department this employee belong to. */
	department?: string | null;
	/** The ID of the site the employee belongs to. */
	siteID?: string | null;
	/** The tenture in years. */
	tenureYears?: string | null;
	/** Is the employee a manager (Yes/No). */
	isManager?: string | null;
	/** The employee's title. */
	title?: string | null;
	/** The employee's site. */
	site?: string | null;
	/** The original date the employee started to work */
	originalStartDate?: string | null;
	/** The active effective date the employee started to work */
	activeEffectiveDate?: string | null;
	/** The full name of the manager in the second level */
	secondLevelManager?: string | null;
	/** The number of days in previous service */
	daysOfPreviousService?: string | null;
	/** The number of years in service */
	yearsOfService?: string | null;
};

export type HiBobWorkingPatternBiWeekly = {
	workingPatternType?: string | null;
	firstWeek?: {
		sunday?: number | null;
		monday?: number | null;
		tuesday?: number | null;
		wednesday?: number | null;
		thursday?: number | null;
		friday?: number | null;
		saturday?: number | null;
	} | null;
	secondWeek?: {
		sunday?: number | null;
		monday?: number | null;
		tuesday?: number | null;
		wednesday?: number | null;
		thursday?: number | null;
		friday?: number | null;
		saturday?: number | null;
	} | null;
	hoursPerDay?: number | null;
	workingPatternId?: number | null;
};

export type HiBobWorkingPatternEntry =
	| HiBobWorkingPatternHourly
	| HiBobWorkingPatternBiWeekly
	| HiBobWorkingPatternFlexible;

export type HiBobWorkingPatternFlexible = {
	workingPatternType?: string | null;
	weeklyWorkPercentage?: number | null;
};

export type HiBobWorkingPatternHourly = {
	workingPatternType?: string | null;
	days?: {
		sunday?: number | null;
		monday?: number | null;
		tuesday?: number | null;
		wednesday?: number | null;
		thursday?: number | null;
		friday?: number | null;
		saturday?: number | null;
	} | null;
	hoursPerDay?: number | null;
	workingPatternId?: number | null;
};

export type HiBobYearsOfServiceIncrements = {
	/** Start after this number of years. */
	yearsOfService?: number | null;
	/** Additional days to add. */
	extraDays?: number | null;
};

export type HiBobDocID = {
	/** The ID (docId) of the document that was created. Use this when you need to pass the docID to other endpoints. */
	id?: number | null;
};

export type HiBobDocUploadResponse = {
	/** The ID (docId) of the document that was created. Use this when you need to pass the docID to other endpoints. */
	id?: number | null;
	/** The employee ID that the document was uploaded for. */
	employeeId?: string | null;
	/** The ID of the service user that performed the upload */
	uploadedById?: string | null;
	/** The name of the document. */
	name?: string | null;
	/** The timestamp for the upload. */
	creationDate?: string | null;
	/** The status of the document. */
	status?: string | null;
	/** Document tags in Bob are custom labels that you can assign to your documents to organize and filter them according to your own criteria. */
	tags?: Array<string> | null;
	/** The backend-id of the folder the document was uploaded to. */
	folderId?: number | null;
	/** The file type */
	mimeType?: string | null;
	/** The backend-id of the updloaded file. */
	fileId?: number | null;
	/** The name of the document. */
	documentName?: string | null;
	/** The employee who is the owner of the document. */
	owner?: {
		id?: string | null;
	} | null;
	actionRequestDate?: string | null;
	actionCompleteDate?: string | null;
};

export type HiBobOperationInputs = {
	'actualPayments.search': {
		/** <p>An array of filter criteria, each containing a field ID, operator, and values. Supported fields for filtering are:</p> <ul> <li>`employeeId` (required): Filter by the the employee ID. All queries must specify the employee Ids to fetch. Each call can retrieve up to 200 employees.</li>… */
		filters: Array<
			| {
					/** The identifier of the employeeId field. */
					fieldPath: string;
					/** The comparison operator for the employee IDs. */
					operator: 'equals';
					/** A comma-separated list of employeeIDs to fetch by. For example: "100001,200001". Each call can retrieve up to 200 employees. */
					values: Array<string>;
			  }
			| {
					/** The payDate field ID to filter by. */
					fieldPath: string;
					/** The comparison operator when filtering by date. */
					operator: 'greaterThanOrEquals' | 'lessThanOrEquals';
					/** The date value to compare against. */
					value: string;
			  }
		>;
		/** Optional pagination parameters. */
		pagination?: {
			/** Specifies the number of table entries to include on each page of the results. Defaults to 50 if not supplied. */
			limit: number;
			/** A marker representing the first item on the next page to read. Should not be provided in the first call. To learn more, see <a href="https://apidocs.hibob.com/docs/pagination" target="_blank">Pagination in Bob's API</a>. */
			cursor?: string;
		};
		/** By default (false), archived columns are excluded from the response. When set to true, archived columns are included. */
		includeArchived?: boolean;
	};
	'adjustments.create': {
		/** The Employee ID as pulled from the database, or from the URL In Bob when viewing the employee. For example, if the URL in Bob is "https://app.hibob.com/employee-profile/3332883884017713238" you should copy the "3332883884017713238". */
		id: string;
		/** Adjustment type - balance or time used. */
		adjustmentType?: 'balance' | 'daysUsed';
		/** Policy type name. */
		policyType?: string;
		/** The date this adjustment becomes effective. */
		effectiveDate?: string;
		/** The amount of days/hours to add/subtract. */
		amount?: number;
		/** A reason for this adjustment. */
		reason?: string;
	};
	'applicationFormAnswers.search': {
		/** Required list of field IDs to include in the response (1–50 fields). The property must be provided; if omitted or not provided, the API returns an error. You must explicitly choose which fields to fetch. For all available field IDs, see the <code>fields</code> object defined on each item in the… */
		fields: Array<
			| '/applicationFormAnswer/id'
			| '/applicationFormAnswer/applicationId'
			| '/applicationFormAnswer/applicationFormId'
			| '/applicationFormAnswer/applicationFormQuestionId'
			| '/applicationFormAnswer/answer'
		>;
		filters?: Array<{
			/** Field ID to filter by */
			fieldId:
				| '/applicationFormAnswer/id'
				| '/applicationFormAnswer/applicationId';
			/** Filter operator. Use 'equals'/'notEqual' for exact matching. Use 'greaterThan'/'lessThan' for date range filtering. */
			operator: 'equals' | 'notEqual' | 'greaterThan' | 'lessThan';
			values: Array<string | number>;
		}>;
		limit?: number;
		cursor?: string;
		includeArchived?: boolean;
	};
	'applications.search': {
		/** Required list of field IDs to include in the response (1–50 fields). The property must be provided; if omitted or not provided, the API returns an error. You must explicitly choose which fields to fetch. For all available field IDs, see the <code>fields</code> object defined on each item in the… */
		fields: Array<
			| '/application/id'
			| '/application/status'
			| '/application/candidateId'
			| '/application/jobOpeningId'
			| '/application/stageId'
			| '/application/sourcedBy'
			| '/application/sourceInstanceId'
			| '/application/sourceType'
			| '/application/sourceInternalId'
			| '/application/sourcedByNameResolved'
			| '/application/dateApplied'
			| '/application/createdAt'
			| '/application/lastActivityTimestamp'
			| '/application/initialConsentDueDate'
			| '/application/timeToHire'
			| '/application/referredBy'
			| '/application/evaluationScore'
			| '/application/evaluationRecommendation'
			| '/application/evaluationCount'
			| '/application/evaluations'
			| '/application/jobAdId'
			| '/application/agencyId'
			| '/application/agencyReferenceId'
			| '/application/agencyNote'
			| '/application/agencyContactFirstName'
			| '/application/agencyContactLastName'
			| '/application/agencyContactEmail'
			| '/application/desiredSalary'
			| '/application/education'
			| '/application/experience'
			| '/application/volunteerExperience'
			| '/application/professionalAssociationsMemberships'
			| '/application/qualificationsLicenses'
			| '/application/initialConsentRequestedAt'
			| '/application/offlineConsentMessage'
			| '/application/offlineConsentGivenBy'
			| '/application/dateAvailable'
			| '/application/lastEmployment'
			| '/application/automaticRejectionEmailMessageId'
			| '/application/importResumeFileName'
			| '/application/hasOffer'
			| '/application/workspaceType'
			| '/application/siteId'
			| '/application/interviewAlert'
			| '/application/referralSource'
			| '/application/referralNotes'
			| '/application/cvSummaryDetails'
			| '/application/aiMatchingScore'
			| '/application/files'
			| '/application/modificationDate'
		>;
		filters?: Array<{
			/** Field ID to filter by */
			fieldId:
				| '/application/id'
				| '/application/candidateId'
				| '/application/jobOpeningId'
				| '/application/status'
				| '/application/stageId'
				| '/application/createdAt'
				| '/application/modificationDate';
			/** Filter operator. Use 'equals'/'notEqual' for exact matching. Use 'greaterThan'/'lessThan' for date range filtering (e.g. modificationDate, createdAt). */
			operator: 'equals' | 'notEqual' | 'greaterThan' | 'lessThan';
			values: Array<string | number>;
		}>;
		limit?: number;
		cursor?: string;
		includeArchived?: boolean;
	};
	'avatars.get': {
		/** The Employee ID as pulled from the database, or from the URL In Bob when viewing the employee. For example, if the URL in Bob is "https://app.hibob.com/employee-profile/3332883884017713238" you should copy the "3332883884017713238". */
		employeeId: string;
	};
	'avatars.getByEmail': {
		/** Employee email. */
		email?: string;
	};
	'avatars.update': {
		/** Employee ID. */
		employeeId: string;
		/** The URL of the source of the avatar image. */
		url: string;
	};
	'balance.list': {
		/** The Employee ID as pulled from the database, or from the URL In Bob when viewing the employee. For example, if the URL in Bob is "https://app.hibob.com/employee-profile/3332883884017713238" you should copy the "3332883884017713238". */
		id: string;
		/** Policy type name. */
		policyType: string;
		/** Point in time. */
		date: string;
	};
	'bankAccounts.create': {
		/** The ID of the employee for whom you want to add the bank account entry. The employee ID is returned in the 'id' field when retrieving an employee's data. <br /> For **testing purposes** you can obtain the Employee ID from the URL in the user interface. */
		id: string;
		/** The list of bank accounts type comes with the above out-of-the-box values. To obtain additional user-defined values, you should fetch the list values call the <a href="https://apidocs.hibob.com/reference/get_company-named-lists-listname"> Get all company lists Metadata API</a> with… */
		bankAccountType?: 'Checking' | 'Savings';
		/** The routing number indicates what bank this account is held in. Relevant for US and Canada. */
		routingNumber?: string;
		/** The nickname in Bob to easily identify and personalize this account in Online Banking. */
		accountNickname?: string;
		/** The account number is the unique identifier at this bank. */
		accountNumber?: string;
		/** The name of the specific financial institution. */
		bankName?: string;
		/** The bank's address. */
		branchAddress?: string;
		/** The SWIFT Address assigned to the bank in order to send automated international transfers. */
		bicOrSwift?: string;
		/** The international bank account number (IBAN) for international transfers. */
		iban?: string;
		/** The salary portion allocated for this account. It can be defined as a percentage of the salary, as a fixed amount, or to allocate all of the remaining funds. The list of possible values cannot be modified. The values that correspond to this field should be provided in the 'amount' field. */
		allocation?: 'percent' | 'amount' | 'remaining';
		/** Use this field to provide the values that correspond to the ‘allocation’ field. If allocation is 'percent' this value represents the percentage of the salary portion to allocate. If allocation is 'amount' this value represents the fixed amount of the salary portion to allocate. If allocation is… */
		amount?: number;
		/** An indication whether this bank account is used for bonuses. */
		useForBonus?: boolean;
	};
	'bankAccounts.delete': {
		/** The ID of the employee for whom you want to delete the bank account entry. The employee ID is returned in the 'id' field when retrieving an employee's data. <br /> For **testing purposes** you can obtain the Employee ID from the URL in the user interface. */
		id: string;
		/** The ID of the entry in the bank accounts table which you want to delete. To obtain the bank account entry use the GET /people/{id}/bank-accounts endpoint. */
		entry_id: number;
	};
	'bankAccounts.list': {
		/** The ID of the employee for whom you want to fetch the bank account entries. The employee ID is returned in the 'id' field when retrieving an employee's data. <br /> For **testing purposes** you can obtain the Employee ID from the URL in the user interface. */
		id: string;
	};
	'bankAccounts.update': {
		/** The ID of the employee for whom you want to update the bank account entry. The employee ID is returned in the 'id' field when retrieving an employee's data. <br /> For **testing purposes** you can obtain the Employee ID from the URL in the user interface. */
		id: string;
		/** The ID of the entry in the bank accounts table which you are updating. To obtain the bank account entry use the GET /people/{id}/bank-accounts endpoint. */
		entry_id: number;
		/** The list of bank accounts type comes with the above out-of-the-box values. To obtain additional user-defined values, you should fetch the list values call the <a href="https://apidocs.hibob.com/reference/get_company-named-lists-listname"> Get all company lists Metadata API</a> with… */
		bankAccountType?: 'Checking' | 'Savings';
		/** The routing number indicates what bank this account is held in. Relevant for US and Canada. */
		routingNumber?: string;
		/** The nickname in Bob to easily identify and personalize this account in Online Banking. */
		accountNickname?: string;
		/** The account number is the unique identifier at this bank. */
		accountNumber?: string;
		/** The name of the specific financial institution. */
		bankName?: string;
		/** The bank's address. */
		branchAddress?: string;
		/** The SWIFT Address assigned to the bank in order to send automated international transfers. */
		bicOrSwift?: string;
		/** The international bank account number (IBAN) for international transfers. */
		iban?: string;
		/** The salary portion allocated for this account. It can be defined as a percentage of the salary, as a fixed amount, or to allocate all of the remaining funds. The list of possible values cannot be modified. The values that correspond to this field should be provided in the 'amount' field. */
		allocation?: 'percent' | 'amount' | 'remaining';
		/** Use this field to provide the values that correspond to the ‘allocation’ field. If allocation is 'percent' this value represents the percentage of the salary portion to allocate. If allocation is 'amount' this value represents the fixed amount of the salary portion to allocate. If allocation is… */
		amount?: number;
		/** An indication whether this bank account is used for bonuses. */
		useForBonus?: boolean;
	};
	'candidateEducations.search': {
		/** Required list of field IDs to include in the response (1–50 fields). The property must be provided; if omitted or not provided, the API returns an error. You must explicitly choose which fields to fetch. For all available field IDs, see the <code>fields</code> object defined on each item in the… */
		fields: Array<
			| '/candidateEducation/id'
			| '/candidateEducation/school'
			| '/candidateEducation/fieldOfStudy'
			| '/candidateEducation/degree'
			| '/candidateEducation/startDate'
			| '/candidateEducation/startDateDay'
			| '/candidateEducation/startDateMonth'
			| '/candidateEducation/startDateYear'
			| '/candidateEducation/endDate'
			| '/candidateEducation/endDateDay'
			| '/candidateEducation/endDateMonth'
			| '/candidateEducation/endDateYear'
			| '/candidateEducation/candidateId'
			| '/candidateEducation/applicationId'
		>;
		filters?: Array<{
			/** Field ID to filter by */
			fieldId:
				| '/candidateEducation/id'
				| '/candidateEducation/candidateId'
				| '/candidateEducation/applicationId';
			/** Filter operator. Use 'equals'/'notEqual' for exact matching. Use 'greaterThan'/'lessThan' for date range filtering. */
			operator: 'equals' | 'notEqual' | 'greaterThan' | 'lessThan';
			values: Array<string | number>;
		}>;
		limit?: number;
		cursor?: string;
		includeArchived?: boolean;
	};
	'candidateExperiences.search': {
		/** Required list of field IDs to include in the response (1–50 fields). The property must be provided; if omitted or not provided, the API returns an error. You must explicitly choose which fields to fetch. For all available field IDs, see the <code>fields</code> object defined on each item in the… */
		fields: Array<
			| '/candidateExperience/id'
			| '/candidateExperience/title'
			| '/candidateExperience/company'
			| '/candidateExperience/industry'
			| '/candidateExperience/summary'
			| '/candidateExperience/startDate'
			| '/candidateExperience/startDateDay'
			| '/candidateExperience/startDateMonth'
			| '/candidateExperience/startDateYear'
			| '/candidateExperience/endDate'
			| '/candidateExperience/endDateDay'
			| '/candidateExperience/endDateMonth'
			| '/candidateExperience/endDateYear'
			| '/candidateExperience/isCurrent'
			| '/candidateExperience/durationDays'
			| '/candidateExperience/candidateId'
			| '/candidateExperience/applicationId'
		>;
		filters?: Array<{
			/** Field ID to filter by */
			fieldId:
				| '/candidateExperience/id'
				| '/candidateExperience/candidateId'
				| '/candidateExperience/applicationId';
			/** Filter operator. Use 'equals'/'notEqual' for exact matching. Use 'greaterThan'/'lessThan' for date range filtering. */
			operator: 'equals' | 'notEqual' | 'greaterThan' | 'lessThan';
			values: Array<string | number>;
		}>;
		limit?: number;
		cursor?: string;
		includeArchived?: boolean;
	};
	'candidateLanguages.search': {
		/** Required list of field IDs to include in the response (1–50 fields). The property must be provided; if omitted or not provided, the API returns an error. You must explicitly choose which fields to fetch. For all available field IDs, see the <code>fields</code> object defined on each item in the… */
		fields: Array<
			| '/candidateLanguage/id'
			| '/candidateLanguage/language'
			| '/candidateLanguage/proficiency'
			| '/candidateLanguage/candidateId'
			| '/candidateLanguage/applicationId'
		>;
		filters?: Array<{
			/** Field ID to filter by */
			fieldId:
				| '/candidateLanguage/id'
				| '/candidateLanguage/candidateId'
				| '/candidateLanguage/applicationId';
			/** Filter operator. Use 'equals'/'notEqual' for exact matching. Use 'greaterThan'/'lessThan' for date range filtering. */
			operator: 'equals' | 'notEqual' | 'greaterThan' | 'lessThan';
			values: Array<string | number>;
		}>;
		limit?: number;
		cursor?: string;
		includeArchived?: boolean;
	};
	'candidateProfessionalAssociationsMemberships.search': {
		/** Required list of field IDs to include in the response (1–50 fields). The property must be provided; if omitted or not provided, the API returns an error. You must explicitly choose which fields to fetch. For all available field IDs, see the <code>fields</code> object defined on each item in the… */
		fields: Array<
			| '/candidateProfessionalAssociationsMemberships/id'
			| '/candidateProfessionalAssociationsMemberships/name'
			| '/candidateProfessionalAssociationsMemberships/startDate'
			| '/candidateProfessionalAssociationsMemberships/startDateDay'
			| '/candidateProfessionalAssociationsMemberships/startDateMonth'
			| '/candidateProfessionalAssociationsMemberships/startDateYear'
			| '/candidateProfessionalAssociationsMemberships/candidateId'
			| '/candidateProfessionalAssociationsMemberships/applicationId'
		>;
		filters?: Array<{
			/** Field ID to filter by */
			fieldId:
				| '/candidateProfessionalAssociationsMemberships/id'
				| '/candidateProfessionalAssociationsMemberships/candidateId'
				| '/candidateProfessionalAssociationsMemberships/applicationId';
			/** Filter operator. Use 'equals'/'notEqual' for exact matching. Use 'greaterThan'/'lessThan' for date range filtering. */
			operator: 'equals' | 'notEqual' | 'greaterThan' | 'lessThan';
			values: Array<string | number>;
		}>;
		limit?: number;
		cursor?: string;
		includeArchived?: boolean;
	};
	'candidateQualificationsLicenses.search': {
		/** Required list of field IDs to include in the response (1–50 fields). The property must be provided; if omitted or not provided, the API returns an error. You must explicitly choose which fields to fetch. For all available field IDs, see the <code>fields</code> object defined on each item in the… */
		fields: Array<
			| '/candidateQualificationsLicenses/id'
			| '/candidateQualificationsLicenses/qualificationsLicensesName'
			| '/candidateQualificationsLicenses/qualificationsLicensesBody'
			| '/candidateQualificationsLicenses/dateOfIssue'
			| '/candidateQualificationsLicenses/dateOfExpiry'
			| '/candidateQualificationsLicenses/candidateId'
			| '/candidateQualificationsLicenses/applicationId'
		>;
		filters?: Array<{
			/** Field ID to filter by */
			fieldId:
				| '/candidateQualificationsLicenses/id'
				| '/candidateQualificationsLicenses/candidateId'
				| '/candidateQualificationsLicenses/applicationId';
			/** Filter operator. Use 'equals'/'notEqual' for exact matching. Use 'greaterThan'/'lessThan' for date range filtering. */
			operator: 'equals' | 'notEqual' | 'greaterThan' | 'lessThan';
			values: Array<string | number>;
		}>;
		limit?: number;
		cursor?: string;
		includeArchived?: boolean;
	};
	'candidateSkills.search': {
		/** Required list of field IDs to include in the response (1–50 fields). The property must be provided; if omitted or not provided, the API returns an error. You must explicitly choose which fields to fetch. For all available field IDs, see the <code>fields</code> object defined on each item in the… */
		fields: Array<
			| '/candidateSkills/id'
			| '/candidateSkills/skillName'
			| '/candidateSkills/candidateId'
			| '/candidateSkills/applicationId'
		>;
		filters?: Array<{
			/** Field ID to filter by */
			fieldId:
				| '/candidateSkills/id'
				| '/candidateSkills/candidateId'
				| '/candidateSkills/applicationId';
			/** Filter operator. Use 'equals'/'notEqual' for exact matching. Use 'greaterThan'/'lessThan' for date range filtering. */
			operator: 'equals' | 'notEqual' | 'greaterThan' | 'lessThan';
			values: Array<string | number>;
		}>;
		limit?: number;
		cursor?: string;
		includeArchived?: boolean;
	};
	'candidateVolunteerExperiences.search': {
		/** Required list of field IDs to include in the response (1–50 fields). The property must be provided; if omitted or not provided, the API returns an error. You must explicitly choose which fields to fetch. For all available field IDs, see the <code>fields</code> object defined on each item in the… */
		fields: Array<
			| '/candidateVolunteerExperience/id'
			| '/candidateVolunteerExperience/organization'
			| '/candidateVolunteerExperience/startDate'
			| '/candidateVolunteerExperience/startDateDay'
			| '/candidateVolunteerExperience/startDateMonth'
			| '/candidateVolunteerExperience/startDateYear'
			| '/candidateVolunteerExperience/endDate'
			| '/candidateVolunteerExperience/endDateDay'
			| '/candidateVolunteerExperience/endDateMonth'
			| '/candidateVolunteerExperience/endDateYear'
			| '/candidateVolunteerExperience/candidateId'
			| '/candidateVolunteerExperience/applicationId'
		>;
		filters?: Array<{
			/** Field ID to filter by */
			fieldId:
				| '/candidateVolunteerExperience/id'
				| '/candidateVolunteerExperience/candidateId'
				| '/candidateVolunteerExperience/applicationId';
			/** Filter operator. Use 'equals'/'notEqual' for exact matching. Use 'greaterThan'/'lessThan' for date range filtering. */
			operator: 'equals' | 'notEqual' | 'greaterThan' | 'lessThan';
			values: Array<string | number>;
		}>;
		limit?: number;
		cursor?: string;
		includeArchived?: boolean;
	};
	'candidates.search': {
		/** Required list of field IDs to include in the response (1–50 fields). The property must be provided; if omitted or not provided, the API returns an error. You must explicitly choose which fields to fetch. For all available field IDs, see the <code>fields</code> object defined on each item in the… */
		fields: Array<
			| '/candidate/id'
			| '/candidate/firstName'
			| '/candidate/lastName'
			| '/candidate/email'
			| '/candidate/phone'
			| '/candidate/title'
			| '/candidate/address'
			| '/candidate/photo'
			| '/candidate/languages'
			| '/candidate/skills'
			| '/candidate/socialMedia'
			| '/candidate/socialMediaLinkedIn'
			| '/candidate/socialMediaFacebook'
			| '/candidate/socialMediaInstagram'
			| '/candidate/socialMediaThreads'
			| '/candidate/socialMediaTwitter'
			| '/candidate/socialMediaYouTube'
			| '/candidate/socialMediaMedium'
			| '/candidate/socialMediaGitHub'
			| '/candidate/socialMediaReddit'
			| '/candidate/socialMediaXing'
			| '/candidate/socialMediaPersonalWebsite'
			| '/candidate/country'
			| '/candidate/city'
			| '/candidate/region'
			| '/candidate/education'
			| '/candidate/experience'
			| '/candidate/employeeId'
			| '/candidate/externalUserId'
			| '/candidate/importExternalId'
			| '/candidate/sourceId'
			| '/candidate/sourceEffectiveDate'
			| '/candidate/extendConsentDueDate'
			| '/candidate/extendedConsentRequestedAt'
			| '/candidate/anonymizedAt'
			| '/candidate/jobOpeningsToApplicationIds'
			| '/candidate/dataDownloadFileId'
			| '/candidate/dataDownloadRequestedAt'
			| '/candidate/dataDeletionRequestedAt'
			| '/candidate/dataDownloadedAt'
			| '/candidate/sourceType'
			| '/candidate/sourceApplicationId'
			| '/candidate/sourceInstanceId'
			| '/candidate/meetingBotEnabled'
			| '/candidate/modificationDate'
		>;
		filters?: Array<{
			/** Field ID to filter by */
			fieldId:
				| '/candidate/id'
				| '/candidate/email'
				| '/candidate/firstName'
				| '/candidate/lastName'
				| '/candidate/modificationDate';
			/** Filter operator. Use 'equals'/'notEqual' for exact matching. Use 'greaterThan'/'lessThan' for date range filtering (e.g. modificationDate). */
			operator: 'equals' | 'notEqual' | 'greaterThan' | 'lessThan';
			values: Array<string | number>;
		}>;
		limit?: number;
		cursor?: string;
		includeArchived?: boolean;
	};
	'changes.list': {
		/** The starting date for retrieving time off request changes. If the to parameter is missing, only changes from the last 6 months are included. Requests with a date older than 6 months will return an error. Must be in ISO 8601 format, e.g., 2050-04-05T14:30:24.345Z or 2050-04-05T12:30-02:00. */
		since: string;
		/** Defines the end of the date range for retrieving time off request changes. Must be later than the since timestamp and cannot extend more than 6 months beyond it. Requests with a later date range will return an error. If omitted, the date range extends from the since timestamp to the present.… */
		to?: string;
		/** Optional parameter. Indicates whether to include pending requests in the results. */
		includePending?: boolean;
	};
	'clockIn.create': {
		/** The employee ID to clock in (e.g. from kiosk or badge identification) */
		employeeId: string;
		/** Clock-in as a **timestamp** (date + time) in date-time format (e.g. ISO 8601). The **date part** of the timestamp must be the current date; past or future dates cause the request to fail. */
		clockInTime: string;
		/** Entry type; defaults to work */
		entryType?: 'work' | 'break';
		/** Optional project ID for project tracking. Use the <a href="#operation/post_attendance-projects-search">Search projects</a> endpoint to get available project IDs. */
		projectId?: number;
		/** Optional task ID for task tracking. Use the <a href="#operation/post_attendance-project-tasks-search">Search tasks</a> endpoint to get available task IDs. */
		taskId?: number;
		/** Optional free-text comment for the entry (max 300 characters) */
		comment?: string;
		/** Optional reason code for the entry. Must be a valid string ID from the company's "Time Log Entry Reason" list (timeLogEntryReason). Use the <a href="https://apidocs.hibob.com/reference/get_company-named-lists-listname" target="_blank">company lists metadata endpoint</a> with list name… */
		reasonCode?: string;
	};
	'clockOut.update': {
		/** The employee ID to clock out (e.g. from kiosk or badge identification) */
		employeeId: string;
		/** Clock-out as a **timestamp** (date + time) in date-time format (e.g. ISO 8601). The **date part** of the timestamp must be the current date; past or future dates cause the request to fail. An open clock-in for this employee must already exist (see clock-in endpoint). */
		clockOutTime: string;
	};
	'companyPeopleEmployeeTables.listMetadataMetadata': {
		/** The ID of the out-of-the-box employee table. Use `/company/people/employee-tables/metadata` to fetch all table IDs. */
		table_id: string;
	};
	'companyReports.downloadDownload': {
		/** Report name. You should obtain the report name from the generated report URL in the <a href="https://apidocs.hibob.com/reference/get_company-reports-reportid-download-async" target="_blank">Get the report download URL for polling</a> endpoint.<br /> */
		reportName: string;
	};
	'confidential.create': {
		/** The ID of the Employee. You can obtain the employee ID from the employee data. */
		id: string;
		/** The name of the Document. */
		documentName?: string;
		/** The URL pointing to the document to upload. */
		documentUrl?: string;
		/** A array of tags that you want to attach to the document in Bob. */
		tags?: Array<string>;
	};
	'confidential.delete': {
		/** The ID of the Employee. You can obtain the employee ID from the employee data. */
		id: string;
		/** The ID of the document you want to delete. You can obtain the employee's documents using the <a href="https://apidocs.hibob.com/reference/get_docs-people-id">Download list of documents of an employee</a> endpoint. */
		docId: string;
	};
	'custom.create': {
		/** The ID of the Employee. You can obtain the employee ID from the employee data. */
		id: string;
		/** The ID of the custom folder. You can obtain the custom folder ID using the <a href="https://apidocs.hibob.com/reference/get_docs-folders-metadata">get folders metadata</a> endpoint. */
		folderId: string;
		/** The name of the Document. */
		documentName?: string;
		/** The URL pointing to the document to upload. */
		documentUrl?: string;
		/** A array of tags that you want to attach to the document in Bob. */
		tags?: Array<string>;
	};
	'customTables.create': {
		/** Employee ID. */
		employee_id: string;
		/** The ID of custom table. */
		custom_table_id: string;
		values?: Array<HiBobCustomTableCreateEntryInput>;
	};
	'customTables.delete': {
		/** Employee ID. */
		employee_id: string;
		/** The ID of custom table. */
		custom_table_id: string;
		/** The ID of custom table entry. */
		entry_id: string;
	};
	'customTables.get': {
		/** Employee ID. */
		employee_id: string;
		/** The ID of custom table. */
		custom_table_id: string;
		/** Whether to include the additional "humanReadable" JSON node in the response. */
		includeHumanReadable?: boolean;
	};
	'customTables.listForEmployees': {
		/** The ID of the custom table. You can get it from the <a href="https://apidocs.hibob.com/reference/get_people-custom-tables-metadata" target="_blank">Read metadata of custom tables defined</a> endpoint. */
		custom_table_id: string;
		/** Specifies the number of table entries to include on each page of the results. */
		limit?: number;
		/** A marker representing the first item on the next page to read. Make sure to URL encode this value before you send it as a query parameter. To learn more, see <a href="https://apidocs.hibob.com/docs/pagination" target="_blank">Pagination in Bob's API</a>. */
		cursor?: string;
		/** Comma separated list of employee ids. Maximum employees per request: 200. If this parameter is not passed, the API will return table entries for all the employees for which the service user has the permission for. You can fetch employee IDs using the <a… */
		employeeIds?: string;
		/** By default (false), archived columns are excluded from the response. When set to true, archived columns are included. This parameter has no effect when field-level permissions are enabled for the company: archived columns are not returned in that case. */
		includeArchived?: boolean;
		/** Whether to include the additional "humanReadable" JSON node in each entry of the response. */
		includeHumanReadable?: boolean;
	};
	'customTables.listMetadata': Record<string, never>;
	'customTables.update': {
		/** Employee ID. */
		employee_id: string;
		/** The ID of custom table. */
		custom_table_id: string;
		/** The ID of custom table entry. */
		entry_id: string;
		/** Array of column IDs and their values */
		body: Array<Record<string, number | string>>;
	};
	'dailyBreakdown.search': {
		/** List of field IDs to include in the response. Standard fields are listed above. Custom fields following the pattern `/dailyBreakdown/field_<number>` are also supported. **Required**: The array must include both `/dailyBreakdown/employeeId` and `/dailyBreakdown/date`. */
		fields: HiBobJsonValue & HiBobJsonValue;
		/** List of filters to apply. You must provide exactly three filters: 1. One `date` filter (fieldId: `/dailyBreakdown/date`, operator: `from`) with exactly 1 start date 2. One `date` filter (fieldId: `/dailyBreakdown/date`, operator: `to`) with exactly 1 end date 3. One `employeeId` filter (fieldId:… */
		filters: Array<{
			/** Field ID for the filter. Use `/dailyBreakdown/date` for date filter or `/dailyBreakdown/employeeId` for employee ID filter. */
			fieldId: '/dailyBreakdown/date' | '/dailyBreakdown/employeeId';
			/** Filter operator. Use `from` or `to` for date filters, `equals` for employee ID filter. */
			operator: 'from' | 'to' | 'equals';
			/** Filter values. For `date` filter: provide exactly 1 date in ISO format (YYYY-MM-DD). For `employeeId` filter: provide one or more employee IDs. */
			values: Array<string>;
		}>;
		/** Maximum number of items to return per page. Defaults to 100. */
		limit?: number;
		/** Opaque cursor for pagination. Use the value from `response_metadata.next_cursor` in the previous response to get the next page. Do not provide in the first request. */
		cursor?: string;
		/** This property is not currently supported for this endpoint. Whether to include human-readable formatted values alongside raw values in the response. */
		includeHumanReadable?: boolean;
	};
	'deduction.create': {
		/** Employee ID. */
		id: string;
		/** Start of this timeline step (ISO 8601 date). Together with `deduction`, forms a unique key per employee for each row. */
		effectiveDate: string;
		/** Deduction type name from the company deduction type list (for example `Childcare vouchers` or `Health insurance`). To list available values, call the <a href="https://apidocs.hibob.com/reference/get_company-named-lists-listname" target="_blank">Get company list by name</a> endpoint with list… */
		deduction: string;
		amount: HiBobCurrencyValueInput;
		/** Optional explicit end date for this deduction period (ISO 8601 date). */
		endDate?: string;
		/** Custom column values for this entry, keyed by column id. */
		customColumns?: Record<string, HiBobJsonValue>;
	};
	'deduction.delete': {
		/** Employee ID. */
		id: string;
		/** The entry ID to delete. */
		entry_id: number;
	};
	'deduction.listForEmployees': {
		/** Specifies the number of table entries to include on each page of the results. */
		limit?: number;
		/** A marker representing the first item on the next page to read. Make sure to URL encode this value before you send it as a query parameter. To learn more, see <a href="https://apidocs.hibob.com/docs/pagination" target="_blank">Pagination in Bob's API</a>. */
		cursor?: string;
		/** Comma separated list of employee ids. Maximum employees per request: 200. If this parameter is not passed, the API will return table entries for all the employees for which the service user has the permission for. You can fetch employee IDs using the <a… */
		employeeIds?: string;
		/** By default (false), archived columns are excluded from the response. When set to true, archived columns are included. */
		includeArchived?: boolean;
	};
	'deduction.update': {
		/** Employee ID. */
		id: string;
		/** The entry ID to update. */
		entry_id: number;
		/** Start of this timeline step (ISO 8601 date). Together with `deduction`, forms a unique key per employee for each row. */
		effectiveDate: string;
		/** Deduction type name from the company deduction type list (for example `Childcare vouchers` or `Health insurance`). To list available values, call the <a href="https://apidocs.hibob.com/reference/get_company-named-lists-listname" target="_blank">Get company list by name</a> endpoint with list… */
		deduction: string;
		amount: HiBobCurrencyValueInput;
		/** Optional explicit end date for this deduction period (ISO 8601 date). */
		endDate?: string;
		/** Custom column values for this entry, keyed by column id. */
		customColumns?: Record<string, HiBobJsonValue>;
	};
	'dependents.create': {
		/** Employee ID. */
		id: string;
		/** Dependent's first name. */
		firstName?: string;
		/** Dependent's surname / last name. */
		surname?: string;
		/** Dependent's date of birth (ISO 8601 date). */
		birthDate?: string;
		/** Dependent's gender value as stored in Bob. */
		gender?: string;
		/** Custom column values for this entry, keyed by column id. */
		customColumns?: Record<string, HiBobJsonValue>;
	};
	'dependents.delete': {
		/** Employee ID. */
		id: string;
		/** The entry ID to delete. */
		entry_id: number;
	};
	'dependents.listForEmployees': {
		/** Specifies the number of table entries to include on each page of the results. */
		limit?: number;
		/** A marker representing the first item on the next page to read. Make sure to URL encode this value before you send it as a query parameter. To learn more, see <a href="https://apidocs.hibob.com/docs/pagination" target="_blank">Pagination in Bob's API</a>. */
		cursor?: string;
		/** Comma separated list of employee ids. Maximum employees per request: 200. If this parameter is not passed, the API will return table entries for all the employees for which the service user has the permission for. You can fetch employee IDs using the <a… */
		employeeIds?: string;
		/** By default (false), archived columns are excluded from the response. When set to true, archived columns are included. */
		includeArchived?: boolean;
	};
	'dependents.update': {
		/** Employee ID. */
		id: string;
		/** The entry ID to update. */
		entry_id: number;
		/** Dependent's first name. */
		firstName?: string;
		/** Dependent's surname / last name. */
		surname?: string;
		/** Dependent's date of birth (ISO 8601 date). */
		birthDate?: string;
		/** Dependent's gender value as stored in Bob. */
		gender?: string;
		/** Custom column values for this entry, keyed by column id. */
		customColumns?: Record<string, HiBobJsonValue>;
	};
	'docs.getPeople': {
		/** The ID of the Employee. You can obtain the employee ID from the employee data. */
		id: string;
	};
	'docsPeopleConfidential.createUpload': {
		/** The ID of the Employee. You can obtain the employee ID from the employee data. */
		id: string;
		/** The content of the file to upload. */
		file: FileInput;
	};
	'docsPeopleFolders.createUpload': {
		/** The ID of the Employee. You can obtain the employee ID from the employee data. */
		id: string;
		/** The ID of the custom folder. You can obtain the custom folder ID using the <a href="https://apidocs.hibob.com/reference/get_docs-folders-metadata">get folders metadata</a> endpoint. */
		folderId: string;
		/** The content of the file to upload. */
		file: FileInput;
	};
	'employeeFields.create': {
		/** The name of the field. */
		name: string;
		/** The category of the field. */
		category: string;
		/** The type of field. Supported field types: text, text-area, number, date, list, multi-list, hierarchy-list, currency, employee-reference, document. */
		type: string;
		/** The description of the field. */
		description?: string;
		/** When true, this field keeps the history of its values, each being active starting from a certain date. The default value is false. */
		historical?: boolean;
	};
	'employeeFields.delete': {
		/** The ID of the field. */
		fieldId: string;
	};
	'employeeFields.list': Record<string, never>;
	'employeeFields.update': {
		/** The ID of the field. */
		fieldId: string;
		/** The name of the field. */
		name?: string;
		/** The description of the field. */
		description?: string;
	};
	'employeeTables.listMetadata': Record<string, never>;
	'employees.invite': {
		/** The Employee ID as pulled from the database, or from the URL In Bob when viewing the employee. <br> For example, if the URL in Bob is "https://app.hibob.com/employee-profile/3332883884017713238" you should copy the "3332883884017713238". */
		employeeId: string;
		/** The Welcome wizard ID. */
		welcomeWizardId: number;
	};
	'employees.revokeAccess': {
		/** The backend-id of the Employee. Retrieve this ID from the database. For testing purposes, you can pull it from the URL in Bob when viewing the employee. For example, if the URL in Bob is "https://app.hibob.com/employee-profile/3332883884017713238" you should copy the "3332883884017713238". */
		identifier: string;
	};
	'employees.search': {
		/** List of field IDs to include in each result item (see `EmployeeCalendarFieldId` for the available field IDs — they match the keys on each item in the response). When omitted, all available fields are returned. */
		fields?: Array<HiBobEmployeeCalendarFieldIdInput> | null;
		/** Filters to apply to the search. You MUST always provide exactly one filter on `/employeeCalendar/employeeId` listing the employees to resolve. The list of values is deduplicated server-side and may contain at most **5000** employee IDs per request; otherwise the API returns **400** with key… */
		filters: Array<HiBobEmployeeCalendarSearchFilterInput>;
		/** Maximum number of results per page (allowed range 1–1000). When omitted, the server applies its own default (100). */
		limit?: number | null;
		/** Opaque cursor from a previous response's `response_metadata.next_cursor`. Omit on the first request; when present it must be a non-empty opaque token (empty string is not valid). */
		cursor?: string | null;
	};
	'employees.setStartDate': {
		/** The backend-id of the Employee. Retrieve this ID from the database. <br> For testing purposes, you can pull it from the URL in Bob when viewing the employee. For example, if the URL in Bob is "https://app.hibob.com/employee-profile/3332883884017713238" you should copy the "3332883884017713238". */
		employeeId: string;
		/** The date this entry becomes effective. */
		startDate: string;
		/** Additional info for the start date update. */
		reason?: string;
	};
	'employees.terminate': {
		/** The backend-id of the Employee. Retrieve this ID from the database. <br> For testing purposes, you can pull it from the URL in Bob when viewing the employee. For example, if the URL in Bob is "https://app.hibob.com/employee-profile/3332883884017713238" you should copy the "3332883884017713238". */
		identifier: string;
		/** The employee's termination date */
		terminationDate: string;
		/** The ID of the 'terminationReason' list entry */
		terminationReason?: string;
		/** The ID of the 'lifecycleReasonType' list entry */
		reasonType?: string;
		/** Notice period length */
		noticePeriod?: {
			unit?: 'days' | 'weeks' | 'month' | 'years';
			length?: number;
		};
		lastDayOfWork?: string;
	};
	'employers.search': {
		/** Field IDs to include in each result item. When omitted, all available fields are returned. Discover the authoritative field catalog (including custom fields) via the employer metadata search endpoint; out-of-the-box field IDs are also listed as keys on the `Employer` response schema. */
		fields?: Array<string> | null;
		/** Filters to apply. An empty list returns every employer the caller has permission to view. */
		filters: Array<HiBobEmployerFilterInput>;
		/** Maximum number of items per page (allowed range 1–200). Defaults to 50. */
		limit?: number | null;
		/** Opaque cursor from a previous response's `response_metadata.next_cursor`. Omit on the first request. */
		cursor?: string | null;
	};
	'employers.searchMetadata': {
		/** Object properties to fetch. When empty, only `id` is returned. */
		objectProperties?: Array<string> | null;
		/** Field-selection options. When omitted, the response does not include the `fields` array. */
		fields?: HiBobMetadataFieldsSelectorInput | null;
	};
	'employment.create': {
		/** employee id */
		id: string;
		/** The reason for this change. */
		reason?: string;
		/** The date this entry becomes effective. */
		effectiveDate: string;
		/** indicates whether the working pattern personal (adjusted). Can be null (no personal defined), "custom", "library" or "flexible". */
		personalWorkingPatternType?: string;
		/** The active working pattern for this entry. It will hold the pattern that is selected, no matter which type it is. */
		actualWorkingPattern?: HiBobWorkingPatternEntryInput;
		/** The working pattern that was selected from the library as standard. If null this means the standard is using the site default. */
		standardWorkingPattern?: Record<string, HiBobJsonValue>;
		/** The working pattern ID that was selected from the library as standard. */
		standardWorkingPatternId?: number;
		/** The personalized (adjusted) working pattern. */
		workingPattern?: Record<string, HiBobJsonValue>;
		/** The site's default working pattern (always a weekly pattern). */
		siteWorkingPattern?: HiBobWorkingPatternHourlyInput;
		/** Based on the actual working pattern */
		hoursInDayNotWorked?: number;
		/** Based on the actual working pattern */
		weeklyHours?: number;
		/** the FTE percentage for this entry as calculated based on the working pattern */
		fte?: number;
		/** The selected Holiday calendar */
		calendarName?: string;
		/** The selected Holiday calendar */
		calendarId?: number;
		/** Contract, can be Full-Time, Part-Time, Shifts */
		contract?: string;
		/** Type as appears in the Employment Type list. Can be Permanent, Temporary, Apprentice, Contractor or any custom value. */
		type?: string;
		/** Salary pay type, can be Salaries or Hourly. */
		salaryPayType?: string;
		/** For entries that are not active - this is the date this entry became not effective. */
		endEffectiveDate?: string;
		/** The effective date of the active working pattern. */
		activeEffectiveDate?: string;
		/** Is 'true' when this is the effective entry which is currently active. */
		isCurrent?: boolean;
		canBeDeleted?: boolean;
		/** The date this entry was modified. */
		modificationDate?: string;
		/** The date this entry was created. */
		CreationDate?: string;
		/** FLSA code, can be Exempt or Non-Exempt. */
		flsaCode?: string;
		/** Details of the last change and the ID of the user who updated this entry */
		change?: {
			reason?: string;
			changedBy?: string;
			changedById?: string;
		};
	};
	'employment.delete': {
		/** Employee ID. */
		id: string;
		/** The entry ID to delete. */
		entry_id: number;
	};
	'employment.list': {
		/** employee id */
		id: string;
		/** By default (false), archived columns are excluded from the response. When set to true, archived columns are included. */
		includeArchived?: boolean;
	};
	'employment.listForEmployees': {
		/** Specifies the number of table entries to include on each page of the results. */
		limit?: number;
		/** A marker representing the first item on the next page to read. Make sure to URL encode this value before you send it as a query parameter. To learn more, see <a href="https://apidocs.hibob.com/docs/pagination" target=”_blank”>Pagination in Bob's API</a>. */
		cursor?: string;
		/** Comma separated list of employee ids. Maximum employees per request: 200. If this parameter is not passed, the API will return history records for all the employees for which the service user has the permission for. */
		employeeIds?: string;
		/** By default (false), archived columns are excluded from the response. When set to true, archived columns are included. */
		includeArchived?: boolean;
	};
	'employment.update': {
		/** Employee ID. */
		id: string;
		/** The entry ID to update. */
		entry_id: number;
		/** The reason for this change. */
		reason?: string;
		/** The date this entry becomes effective. */
		effectiveDate: string;
		/** indicates whether the working pattern personal (adjusted). Can be null (no personal defined), "custom", "library" or "flexible". */
		personalWorkingPatternType?: string;
		/** The active working pattern for this entry. It will hold the pattern that is selected, no matter which type it is. */
		actualWorkingPattern?: HiBobWorkingPatternEntryInput;
		/** The working pattern that was selected from the library as standard. If null this means the standard is using the site default. */
		standardWorkingPattern?: Record<string, HiBobJsonValue>;
		/** The working pattern ID that was selected from the library as standard. */
		standardWorkingPatternId?: number;
		/** The personalized (adjusted) working pattern. */
		workingPattern?: Record<string, HiBobJsonValue>;
		/** The site's default working pattern (always a weekly pattern). */
		siteWorkingPattern?: HiBobWorkingPatternHourlyInput;
		/** Based on the actual working pattern */
		hoursInDayNotWorked?: number;
		/** Based on the actual working pattern */
		weeklyHours?: number;
		/** the FTE percentage for this entry as calculated based on the working pattern */
		fte?: number;
		/** The selected Holiday calendar */
		calendarName?: string;
		/** The selected Holiday calendar */
		calendarId?: number;
		/** Contract, can be Full-Time, Part-Time, Shifts */
		contract?: string;
		/** Type as appears in the Employment Type list. Can be Permanent, Temporary, Apprentice, Contractor or any custom value. */
		type?: string;
		/** Salary pay type, can be Salaries or Hourly. */
		salaryPayType?: string;
		/** For entries that are not active - this is the date this entry became not effective. */
		endEffectiveDate?: string;
		/** The effective date of the active working pattern. */
		activeEffectiveDate?: string;
		/** Is 'true' when this is the effective entry which is currently active. */
		isCurrent?: boolean;
		canBeDeleted?: boolean;
		/** The date this entry was modified. */
		modificationDate?: string;
		/** The date this entry was created. */
		CreationDate?: string;
		/** FLSA code, can be Exempt or Non-Exempt. */
		flsaCode?: string;
		/** Details of the last change and the ID of the user who updated this entry */
		change?: {
			reason?: string;
			changedBy?: string;
			changedById?: string;
		};
	};
	'entitlement.create': {
		/** Employee ID. */
		id: string;
		/** Start of this timeline step (ISO 8601 date). */
		effectiveDate: string;
		/** Entitlement type name from the company entitlement type list (for example `Lunch vouchers` or `Company Car`). To list available values, call the <a href="https://apidocs.hibob.com/reference/get_company-named-lists-listname" target="_blank">Get company list by name</a> endpoint with list name… */
		entitlement: string;
		amount: HiBobCurrencyValueInput;
		/** Optional explicit end date for this entitlement period (ISO 8601 date). */
		endDate?: string;
		/** Custom column values for this entry, keyed by column id. */
		customColumns?: Record<string, HiBobJsonValue>;
	};
	'entitlement.delete': {
		/** Employee ID. */
		id: string;
		/** The entry ID to delete. */
		entry_id: number;
	};
	'entitlement.listForEmployees': {
		/** Specifies the number of table entries to include on each page of the results. */
		limit?: number;
		/** A marker representing the first item on the next page to read. Make sure to URL encode this value before you send it as a query parameter. To learn more, see <a href="https://apidocs.hibob.com/docs/pagination" target="_blank">Pagination in Bob's API</a>. */
		cursor?: string;
		/** Comma separated list of employee ids. Maximum employees per request: 200. If this parameter is not passed, the API will return table entries for all the employees for which the service user has the permission for. You can fetch employee IDs using the <a… */
		employeeIds?: string;
		/** By default (false), archived columns are excluded from the response. When set to true, archived columns are included. */
		includeArchived?: boolean;
	};
	'entitlement.update': {
		/** Employee ID. */
		id: string;
		/** The entry ID to update. */
		entry_id: number;
		/** Start of this timeline step (ISO 8601 date). */
		effectiveDate: string;
		/** Entitlement type name from the company entitlement type list (for example `Lunch vouchers` or `Company Car`). To list available values, call the <a href="https://apidocs.hibob.com/reference/get_company-named-lists-listname" target="_blank">Get company list by name</a> endpoint with list name… */
		entitlement: string;
		amount: HiBobCurrencyValueInput;
		/** Optional explicit end date for this entitlement period (ISO 8601 date). */
		endDate?: string;
		/** Custom column values for this entry, keyed by column id. */
		customColumns?: Record<string, HiBobJsonValue>;
	};
	'entries.create': {
		/** One or more attendance entries to create. Each item must conform to either duration reporting (date + duration) or start-end reporting (clock-in and optional clock-out). Maximum 100 entries per request. */
		items: Array<
			HiBobEntryCreateItemStartEndInput | HiBobEntryCreateItemDurationInput
		>;
		/** Optional metadata for the request */
		request_metadata?: Record<string, HiBobJsonValue>;
	};
	'entries.delete': {
		/** The ID of the attendance entry to delete */
		entryId: number;
	};
	'entries.search': {
		/** List of field IDs to fetch; only these fields are returned. You must specify which field IDs to include (e.g. /attendanceEntry/id, /attendanceEntry/clockInTime). Omit a field ID to exclude it from the response. Field IDs are prefixed with /attendanceEntry/. */
		fields: Array<
			| '/attendanceEntry/id'
			| '/attendanceEntry/employeeId'
			| '/attendanceEntry/clockInDate'
			| '/attendanceEntry/type'
			| '/attendanceEntry/clockInTime'
			| '/attendanceEntry/clockOutDate'
			| '/attendanceEntry/clockOutTime'
			| '/attendanceEntry/duration'
			| '/attendanceEntry/reasonCode'
			| '/attendanceEntry/notes'
			| '/attendanceEntry/projectId'
			| '/attendanceEntry/taskId'
		>;
		/** Filters to apply. You must include an employeeId filter and at least one clockInDate filter (from/to). This filters entries by date: the date is taken from the clock-in timestamp (start-end) or clock-in date (duration). */
		filters: Array<{
			/** You must include filters for both <code>/attendanceEntry/employeeId</code> (equals) and <code>/attendanceEntry/clockInDate</code> (use from/to for a date range). Entries are filtered by date: for start-end entries the date is the date part of the clockInTime timestamp; for duration entries the… */
			fieldId: '/attendanceEntry/employeeId' | '/attendanceEntry/clockInDate';
			operator: 'equals' | 'from' | 'to';
			values: Array<string>;
		}>;
		/** Maximum number of items per page. Default 50. */
		limit?: number;
		/** Opaque cursor for the next page. Use value from response_metadata.next_cursor. Omit on first request. */
		cursor?: string;
		/** Whether to include human-readable values in the response */
		includeHumanReadable?: boolean;
	};
	'entries.update': {
		/** The ID of the employee whose entries are being updated */
		employeeId: string;
		/** Array of entry update payloads. Each item must conform to either duration reporting (id, reportingMethod duration, duration) or start-end reporting (id, reportingMethod startEnd, clockInTime, optional clockOutTime). Maximum 100 entries per request. */
		items: Array<
			HiBobEntryUpdateItemDurationInput | HiBobEntryUpdateItemStartEndInput
		>;
	};
	'equities.create': {
		/** Employee ID. */
		id: string;
		/** The number of equities granted. */
		quantity: number;
		/** The type of the grant. */
		equityType: string;
		/** Vesting commencement date. */
		vestingCommencementDate?: string | null;
		/** Consent number. */
		consentNumber?: string | null;
		/** Date the equity was granted. */
		grantDate?: string | null;
		/** Date the options expire. */
		optionExpiration?: string | null;
		/** Exercise price for the grant. */
		exercisePrice?: HiBobCurrencyValueInput | null;
		/** Terms for exercising this grant. */
		vestingTerm?: string | null;
		/** Tax plan associated with the grant. */
		taxPlan?: string | null;
		/** Special terms associated with the grant. */
		specialTerms?: string | null;
		/** Grant type. One of: Initial Grant, Merit Grant */
		grantType?: string | null;
		/** The vesting schedule ID assigned to this grant. */
		vestingSchedule?: number | null;
		/** The Grant number for employee. */
		grantNumber?: number | null;
		/** Grant status. one of: Granted, Pending Approval */
		grantStatus?: string | null;
		/** Total grant amount in currency. */
		grantAmount?: HiBobCurrencyValueInput | null;
		/** Details of the last change to this entry. */
		change?: {
			/** The reason for this change. */
			reason?: string;
			/** Display name of the user who made the change. */
			changedBy?: string;
			/** Backend ID of the user who made the change. */
			changedById?: string | null;
		};
		/** Custom column values for this entry, keyed by column id. */
		customColumns?: Record<string, HiBobJsonValue>;
	};
	'equities.delete': {
		/** Employee ID. */
		id: string;
		/** The Entry ID to delete. */
		entry_id: number;
	};
	'equities.list': {
		/** Employee ID. */
		id: string;
		/** By default (false), archived columns are excluded from the response. When set to true, archived columns are included. */
		includeArchived?: boolean;
	};
	'equities.listForEmployees': {
		/** Specifies the number of table entries to include on each page of the results. */
		limit?: number;
		/** A marker representing the first item on the next page to read. Make sure to URL encode this value before you send it as a query parameter. To learn more, see <a href="https://apidocs.hibob.com/docs/pagination" target="_blank">Pagination in Bob's API</a>. */
		cursor?: string;
		/** Comma separated list of employee ids. Maximum employees per request: 200. If this parameter is not passed, the API will return table entries for all the employees for which the service user has the permission for. You can fetch employee IDs using the <a… */
		employeeIds?: string;
		/** By default (false), archived columns are excluded from the response. When set to true, archived columns are included. */
		includeArchived?: boolean;
	};
	'equities.update': {
		/** Employee ID */
		id: string;
		/** The entry ID to update. */
		entry_id: number;
		/** The number of equities granted. */
		quantity: number;
		/** The type of the grant. */
		equityType: string;
		/** Vesting commencement date. */
		vestingCommencementDate?: string | null;
		/** Consent number. */
		consentNumber?: string | null;
		/** Date the equity was granted. */
		grantDate?: string | null;
		/** Date the options expire. */
		optionExpiration?: string | null;
		/** Exercise price for the grant. */
		exercisePrice?: HiBobCurrencyValueInput | null;
		/** Terms for exercising this grant. */
		vestingTerm?: string | null;
		/** Tax plan associated with the grant. */
		taxPlan?: string | null;
		/** Special terms associated with the grant. */
		specialTerms?: string | null;
		/** Grant type. One of: Initial Grant, Merit Grant */
		grantType?: string | null;
		/** The vesting schedule ID assigned to this grant. */
		vestingSchedule?: number | null;
		/** The Grant number for employee. */
		grantNumber?: number | null;
		/** Grant status. one of: Granted, Pending Approval */
		grantStatus?: string | null;
		/** Total grant amount in currency. */
		grantAmount?: HiBobCurrencyValueInput | null;
		/** Details of the last change to this entry. */
		change?: {
			/** The reason for this change. */
			reason?: string;
			/** Display name of the user who made the change. */
			changedBy?: string;
			/** Backend ID of the user who made the change. */
			changedById?: string | null;
		};
		/** Custom column values for this entry, keyed by column id. */
		customColumns?: Record<string, HiBobJsonValue>;
	};
	'evaluationScorecardTemplates.search': {
		/** Required list of field IDs to include in the response (1–50 fields). The property must be provided; if omitted or not provided, the API returns an error. You must explicitly choose which fields to fetch. For all available field IDs, see the <code>fields</code> object defined on each item in the… */
		fields: Array<
			| '/evaluationScorecardTemplate/id'
			| '/evaluationScorecardTemplate/title'
			| '/evaluationScorecardTemplate/status'
			| '/evaluationScorecardTemplate/questionnaireId'
			| '/evaluationScorecardTemplate/questionnaireForm'
			| '/evaluationScorecardTemplate/createdAt'
			| '/evaluationScorecardTemplate/createdBy'
			| '/evaluationScorecardTemplate/modifiedAt'
			| '/evaluationScorecardTemplate/modifiedBy'
		>;
		filters?: Array<{
			/** Field ID to filter by */
			fieldId:
				| '/evaluationScorecardTemplate/id'
				| '/evaluationScorecardTemplate/status';
			/** Filter operator. Use 'equals'/'notEqual' for exact matching. Use 'greaterThan'/'lessThan' for date range filtering. */
			operator: 'equals' | 'notEqual' | 'greaterThan' | 'lessThan';
			values: Array<string | number>;
		}>;
		limit?: number;
		cursor?: string;
		includeArchived?: boolean;
	};
	'evaluations.search': {
		/** Required list of field IDs to include in the response (1–50 fields). The property must be provided; if omitted or not provided, the API returns an error. You must explicitly choose which fields to fetch. For all available field IDs, see the <code>fields</code> object defined on each item in the… */
		fields: Array<
			| '/evaluation/id'
			| '/evaluation/type'
			| '/evaluation/evaluatorType'
			| '/evaluation/evaluatorId'
			| '/evaluation/evaluationScorecardTemplateId'
			| '/evaluation/questionnaireId'
			| '/evaluation/form'
			| '/evaluation/answererId'
			| '/evaluation/name'
			| '/evaluation/stageId'
			| '/evaluation/status'
			| '/evaluation/recommendation'
			| '/evaluation/recommendationComment'
			| '/evaluation/assignedComment'
			| '/evaluation/score'
			| '/evaluation/dueAt'
			| '/evaluation/submittedAt'
			| '/evaluation/createdAt'
			| '/evaluation/applicationId'
			| '/evaluation/lastNotificationSentAt'
			| '/evaluation/notificationJobId'
			| '/evaluation/submittedBy'
			| '/evaluation/createdBy'
			| '/evaluation/skillsSnapshotId'
		>;
		filters?: Array<{
			/** Field ID to filter by */
			fieldId:
				| '/evaluation/id'
				| '/evaluation/applicationId'
				| '/evaluation/status';
			/** Filter operator. Use 'equals'/'notEqual' for exact matching. Use 'greaterThan'/'lessThan' for date range filtering. */
			operator: 'equals' | 'notEqual' | 'greaterThan' | 'lessThan';
			values: Array<string | number>;
		}>;
		limit?: number;
		cursor?: string;
		includeArchived?: boolean;
	};
	'events.search': {
		/** List of field IDs to include in each result item (see `CalendarEventFieldId` for the available field IDs — they match the keys on each item in the response). When omitted, all available fields are returned. */
		fields?: Array<HiBobCalendarEventFieldIdInput> | null;
		/** Filters to apply to the search results. You MUST always provide a date range as exactly two filters on `/calendarEvent/startDate` — one with operator `from` and one with operator `to`. Both are mandatory; requests without this pair are rejected with `400 Bad Request`. The inclusive number of… */
		filters: Array<HiBobSearchFilterInput>;
		/** Maximum number of results per page (allowed range 1–500). When omitted, the server applies its own default (often 50). */
		limit?: number | null;
		/** Opaque cursor from a previous response's `response_metadata.next_cursor`. Omit on the first request; when present it must be a non-empty opaque token (empty string is not valid). */
		cursor?: string | null;
	};
	'folders.delete': {
		/** The ID of the Employee. You can obtain the employee ID from the employee data. */
		id: string;
		/** The ID of the document you want to delete. You can obtain the employee's documents using the <a href="https://apidocs.hibob.com/reference/get_docs-people-id">Download list of documents of an employee</a> endpoint. */
		docId: string;
		/** The ID of the custom folder the document is stored in. You can obtain the custom folder ID using the <a href="https://apidocs.hibob.com/reference/get_docs-people-id">Download list of documents of an employee</a> endpoint. */
		folderId: string;
	};
	'folders.listMetadata': Record<string, never>;
	'goalCycles.listMetadata': Record<string, never>;
	'goalCycles.search': {
		/** List of fields IDs to include in the response. Use the metadata endpoints to fetch the available fields. */
		fields: Array<string>;
		/** Filters array (currently not supported - must be empty or omitted) */
		filters?: Array<Record<string, HiBobJsonValue>>;
		/** Number of items per page */
		limit?: number;
		/** Pagination cursor for next page */
		cursor?: string;
	};
	'goalTypes.listMetadata': Record<string, never>;
	'goalTypes.search': {
		/** List of fields IDs to include in the response. Use the metadata endpoints to fetch the available fields. */
		fields: Array<string>;
		/** Maximum number of results to return (Note: pagination parameters are currently accepted but not enforced). */
		limit?: number;
		/** Cursor for pagination (Note: pagination parameters are currently accepted but not enforced). */
		cursor?: string;
	};
	'goals.create': {
		/** List of goals to create */
		items: Array<{
			/** Type of the object */
			objectType: 'goal';
			fields: {
				/** The title of the goal */
				title: {
					value: string;
				};
				/** A brief description of the goal */
				description?: {
					value?: string;
				};
				/** The start date of the goal */
				startDate: {
					value: string;
				};
				/** The due date of the goal */
				dueDate: {
					value: string;
				};
				/** The type ID of the goal */
				typeId: {
					value: number;
				};
				/** The type list item of the goal */
				typeListItem?: {
					value?: string;
				};
				/** The owner of the goal. Must be an existing owner identifier */
				owner: {
					value: string;
				};
				/** Whether the goal is private */
				isPrivate: {
					value: boolean;
				};
				/** The ID of the goal this goal is aligned to (if any) */
				alignedGoal?: {
					value?: number;
				};
				/** The ID of the cycle to assign this goal to (optional). When a cycle is assigned, the goal’s weight within that cycle is automatically and equally distributed across all goals in the employee’s cycle. */
				cycleId?: {
					value?: number;
				};
			};
		}>;
	};
	'goals.delete': {
		/** The unique identifier of the goal to delete */
		goalId: number;
	};
	'goals.listMetadata': Record<string, never>;
	'goals.search': {
		/** List of fields IDs to include in the response. Use the metadata endpoints to fetch the available fields. */
		fields: Array<string>;
		/** List of filters to apply to the search. Multiple filters use AND logic. <br><br> Leave the filters empty to fetch all results. <br><br> **Goal filters**:<br><br> `status` - Filter goals by current status. Supports multiple values.<br> - **Values:** `onTrack`, `offTrack`, `completed`,… */
		filters?: Array<{
			/** The field identifier to filter by. **Goal Filters:** `status`, `isPrivate`, `typeId` */
			fieldId?: string;
			/** The operator to use for the filter. Currently only `equals` is supported for all filters. */
			operator?: 'equals';
			/** The values to use for the filter. Multiple values are treated as OR within the same filter.<br><br> **Examples:**<br> - Status filter: `["onTrack", "completed"]`<br> - Privacy filter: `["false"]`<br> - Goal ID filter: `["123"]` */
			values?: Array<string>;
		}>;
		/** Maximum number of results to return (Note: pagination parameters are currently accepted but not enforced). */
		limit?: number;
		/** Cursor for pagination (Note: pagination parameters are currently accepted but not enforced). */
		cursor?: string;
	};
	'goals.update': {
		/** The unique identifier of the goal to update */
		goalId: number;
		/** Single goal update item */
		items: Array<{
			/** Type of the object */
			objectType: 'goal';
			fields: {
				/** The title of the goal */
				title?: {
					value?: string;
				};
				/** A brief description of the goal */
				description?: {
					value?: string;
				};
				/** The start date of the goal */
				startDate?: {
					value?: string;
				};
				/** The due date of the goal */
				dueDate?: {
					value?: string;
				};
				/** The type ID of the goal */
				typeId?: {
					value?: number;
				};
				/** The type list item of the goal */
				typeListItem?: {
					value?: string;
				};
				/** The owner of the goal. Must be an existing owner identifier */
				owner?: {
					value?: string;
				};
				/** Whether the goal is private */
				isPrivate?: {
					value?: boolean;
				};
				/** The ID of the goal this goal is aligned to (if any) */
				alignedGoal?: {
					value?: number;
				};
				/** The ID of the cycle to assign this goal to. Provide a valid cycle ID to assign/move the goal to a cycle. Provide null to unassign from a cycle. Omit the field to keep the current cycle assignment unchanged. */
				cycleId?: {
					value?: number | null;
				};
			};
		}>;
	};
	'goals.updateStatus': {
		/** The unique identifier of the goal to update */
		goalId: number;
		/** The new status for the goal */
		status: 'onTrack' | 'offTrack' | 'completed' | 'incomplete' | 'other';
		/** Optional comment for the status update */
		comment?: string;
	};
	'history.list': {
		/** filter payroll for specific department. */
		department?: string;
		/** When `true`, includes inactive (typically terminated) employees in payroll history results. Default is active employees only. For employee field search, use `showInactive` on `POST /people/search` instead. */
		showInactive?: boolean;
	};
	'import.create': {
		/** Indicates if the provided data should be processed via an aggregation engine or immediately. <ul>Aggregate - will add the logs to a temporary location, and an aggregation job will process the data asynchronously.</ul><ul>Immediate - will insert the records as-is.</ul> */
		importMethod: 'aggregate' | 'immediate';
		/** The ID type used to identify the employee. Can be one of: "bobId", "email", "idInCompany", or a custom field.<br/>For <b>custom fields</b> a forward slash separator should be used.<br/>In order to use a specific custom field to identify an employee, for example a custom field called "Payroll… */
		idType: string;
		/** List of attendance events */
		requests: Array<HiBobImportAttendanceEventInput>;
		/** Allows to set custom date format for the date-time values sent in the requests */
		dateTimeFormat?: string;
	};
	'interviews.search': {
		/** Required list of field IDs to include in the response (1–50 fields). The property must be provided; if omitted or not provided, the API returns an error. You must explicitly choose which fields to fetch. For all available field IDs, see the <code>fields</code> object defined on each item in the… */
		fields: Array<
			| '/interview/id'
			| '/interview/name'
			| '/interview/status'
			| '/interview/type'
			| '/interview/jobOpeningId'
			| '/interview/applicationId'
			| '/interview/stageId'
			| '/interview/siteId'
			| '/interview/eventId'
			| '/interview/hasEvaluation'
			| '/interview/hasEvaluationScorecard'
			| '/interview/evaluationScorecardTemplateId'
			| '/interview/interviewers'
			| '/interview/startAt'
			| '/interview/endAt'
			| '/interview/locationInstruction'
			| '/interview/conferencing'
			| '/interview/conferencingType'
			| '/interview/ownedBy'
			| '/interview/isJoinable'
			| '/interview/canNudge'
			| '/interview/alerts'
			| '/interview/sessionType'
			| '/interview/category'
			| '/interview/title'
			| '/interview/availableStartAt'
			| '/interview/availableEndAt'
			| '/interview/slotDuration'
			| '/interview/allowReschedule'
			| '/interview/isSelfScheduled'
		>;
		filters?: Array<{
			/** Field ID to filter by */
			fieldId:
				| '/interview/id'
				| '/interview/applicationId'
				| '/interview/jobOpeningId'
				| '/interview/status';
			/** Filter operator. Use 'equals'/'notEqual' for exact matching. Use 'greaterThan'/'lessThan' for date range filtering. */
			operator: 'equals' | 'notEqual' | 'greaterThan' | 'lessThan';
			values: Array<string | number>;
		}>;
		limit?: number;
		cursor?: string;
		includeArchived?: boolean;
	};
	'jobAds.get': {
		/** The job ad ID you want to retrieve. <br><br> To test with a specific job ad ID, locate the ID in the 'Job Detail Link' on Bob's career page, this ID is the last part of the URL. Alternatively, retrieve the job ads list using the 'POST' endpoint and extract the ID from the job ads list in the… */
		id: string;
		/** The job ads will be returned in the language you provide in the preferred language (if available). Otherwise, the language specified in the job ad will be used. list of all possible values is available via the Metadata API under Get all company lists (endpoint GET… */
		preferredLanguage?: string;
	};
	'jobAds.search': {
		/** The job ads will be returned in the language you provide in the preferred language (if available). Otherwise, the language specified in the job ad will be used. To obtain the available language codes, call the <a href="https://apidocs.hibob.com/reference/get_company-named-lists-listname"… */
		preferredLanguage?: string;
		/** Array of field IDs to fetch for each job ad. You must specify at least one field. The complete list of available fields is in the 200 response body schema. */
		fields: Array<
			| '/jobAd/id'
			| '/jobAd/applyUrl'
			| '/jobAd/title'
			| '/jobAd/departmentId'
			| '/jobAd/department'
			| '/jobAd/employmentTypeId'
			| '/jobAd/employmentType'
			| '/jobAd/siteId'
			| '/jobAd/site'
			| '/jobAd/country'
			| '/jobAd/jobAdSiteId'
			| '/jobAd/jobAdSite'
			| '/jobAd/jobAdCountry'
			| '/jobAd/languageCode'
			| '/jobAd/description'
			| '/jobAd/requirements'
			| '/jobAd/responsibilities'
			| '/jobAd/benefits'
			| '/jobAd/workspaceTypeId'
			| '/jobAd/workspaceType'
			| '/jobAd/jobOpeningId'
			| '/jobAd/employerId'
			| '/jobAd/employer'
			| '/jobAd/workLocationIds'
			| '/jobAd/workLocations'
			| '/jobAd/publishedAt'
		>;
		/** Array of filters to narrow down the search results. To fetch all active job ads, use an empty array (use Postman to try this as this platform does not support and empty array).<br> Example of fetching all Job ads (empty array): <p> "filters": []</p> Example of filtering by department: <p>… */
		filters: Array<HiBobJobAdFilterInstructionInput>;
	};
	'jobFamilies.list': {
		/** Maximum number of job families to return. */
		limit?: number;
		/** A marker representing the first item on the next page to read. Should not be provided in the first call. To learn more, see <a href="https://apidocs.hibob.com/docs/pagination" target="_blank">Pagination in Bob's API</a>. */
		cursor?: string;
		/** Whether to include the additional "humanReadable" JSON node in the response. */
		includeHumanReadable?: boolean;
	};
	'jobFamilies.listMetadata': Record<string, never>;
	'jobFamilyGroups.list': {
		/** Maximum number of job family groups to return. */
		limit?: number;
		/** A marker representing the first item on the next page to read. Should not be provided in the first call. To learn more, see <a href="https://apidocs.hibob.com/docs/pagination" target="_blank">Pagination in Bob's API</a>. */
		cursor?: string;
		/** Whether to include the additional "humanReadable" JSON node in the response. */
		includeHumanReadable?: boolean;
	};
	'jobFamilyGroups.listMetadata': Record<string, never>;
	'jobOpenings.search': {
		/** Required list of field IDs to include in the response (1–50 fields). The property must be provided; if omitted or not provided, the API returns an error. You must explicitly choose which fields to fetch. For all available field IDs, see the <code>fields</code> object defined on each item in the… */
		fields: Array<
			| '/jobOpening/id'
			| '/jobOpening/title'
			| '/jobOpening/status'
			| '/jobOpening/employmentType'
			| '/jobOpening/department'
			| '/jobOpening/siteId'
			| '/jobOpening/pipelineId'
			| '/jobOpening/createdAt'
			| '/jobOpening/createdBy'
			| '/jobOpening/applicationFormId'
			| '/jobOpening/jobMarketingStatus'
			| '/jobOpening/statusHistory'
			| '/jobOpening/recruiterId'
			| '/jobOpening/owner'
			| '/jobOpening/jobLevelId'
			| '/jobOpening/jobProfileId'
			| '/jobOpening/approvalWorkflowTemplateId'
			| '/jobOpening/seniority'
			| '/jobOpening/educationLevel'
			| '/jobOpening/minimumYearsOfExperience'
			| '/jobOpening/payTransparencyMinSalary'
			| '/jobOpening/payTransparencyMaxSalary'
			| '/jobOpening/payTransparencySalaryCurrency'
			| '/jobOpening/payTransparencySalaryPayPeriod'
			| '/jobOpening/payTransparencySalaryInternalNote'
			| '/jobOpening/category'
			| '/jobOpening/industry'
			| '/jobOpening/jobBoardEmploymentType'
			| '/jobOpening/workingLocation'
			| '/jobOpening/emailForwardingSubscribers'
			| '/jobOpening/jobCategory'
			| '/jobOpening/skillsAdditionalInfo'
			| '/jobOpening/modificationDate'
		>;
		filters?: Array<{
			/** Field ID to filter by */
			fieldId:
				| '/jobOpening/id'
				| '/jobOpening/status'
				| '/jobOpening/siteId'
				| '/jobOpening/department'
				| '/jobOpening/employmentType'
				| '/jobOpening/recruiterId'
				| '/jobOpening/owner'
				| '/jobOpening/createdBy'
				| '/jobOpening/createdAt'
				| '/jobOpening/modificationDate';
			/** Filter operator. Use 'equals'/'notEqual' for exact matching. Use 'greaterThan'/'lessThan' for date range filtering (e.g. modificationDate, createdAt). */
			operator: 'equals' | 'notEqual' | 'greaterThan' | 'lessThan';
			values: Array<string | number>;
		}>;
		limit?: number;
		cursor?: string;
		includeArchived?: boolean;
	};
	'jobProfiles.listMetadata': Record<string, never>;
	'jobProfiles.search': {
		/** List of field IDs to include in the response. Available standard fields are listed in the response schema. Custom fields follow the pattern /jobProfile/field_<number>. The array can contain 1 to 50 field IDs. To find out the field ID of a custom field, use the <a… */
		fields: Array<
			| '/jobProfile/id'
			| '/jobProfile/jobLevelRoleId'
			| '/jobProfile/jobRoleId'
			| '/jobProfile/jobFamilyId'
			| '/jobProfile/jobFamilyGroupId'
			| '/jobProfile/code'
			| '/jobProfile/title'
			| '/jobProfile/status'
			| '/jobProfile/description'
			| '/jobProfile/assignedEmployees'
			| string
		>;
		/** An array of filtering conditions. */
		filters: Array<HiBobJobProfilesFilterInstructionInput>;
		/** Optional pagination parameters. */
		pagination?: {
			/** The number of results per page. Defaults to 100 if not supplied. */
			limit?: number;
			/** A marker representing the first item on the next page to read. Should not be provided in the first call. To learn more, see <a href="https://apidocs.hibob.com/docs/pagination" target="_blank">Pagination in Bob's API</a>. */
			cursor?: string;
		};
		/** Whether to include the additional "humanReadable" entry in the response. */
		includeHumanReadable?: boolean;
	};
	'jobRoles.list': {
		/** Maximum number of job roles to return. */
		limit?: number;
		/** A marker representing the first item on the next page to read. Should not be provided in the first call. To learn more, see <a href="https://apidocs.hibob.com/docs/pagination" target="_blank">Pagination in Bob's API</a>. */
		cursor?: string;
		/** Whether to include the additional "humanReadable" JSON node in the response. */
		includeHumanReadable?: boolean;
	};
	'jobRoles.listMetadata': Record<string, never>;
	'keyResults.create': {
		/** The unique identifier of the goal to create key results for */
		goalId: number;
		/** List of key results to create */
		items: Array<{
			/** Type of the object */
			objectType: 'keyResult';
			fields: {
				/** The title of the key result */
				title: {
					value: string;
				};
				/** A brief description of the key result */
				description?: {
					value?: string;
				};
				/** The measure type of the key result */
				measureType: {
					value: 'numeric' | 'boolean' | 'percentage' | 'currency';
				};
				/** The target value - accepts typed values (number for numeric/currency/percentage, boolean for boolean) or strings */
				target: {
					value: number | boolean;
				};
				/** The baseline start value for this key result. Applies to numeric, percentage, and currency measures. Depending on how the key result is defined, the target can be ascending or descending, so the start value can be lower or higher than the target value. */
				startValue?: {
					value?: number;
				};
				/** The current value of the key result */
				currentValue?: {
					value?: number | boolean;
				};
				/** The currency code for currency-type key results (e.g., 'USD', 'EUR', 'GBP'). Required when measureType is 'currency' */
				currency?: {
					value?: string;
				};
				/** The currency symbol for currency-type key results (e.g., '$', '€', '£'). Required when measureType is 'currency' */
				currencySymbol?: {
					value?: string;
				};
				/** The due date of the key result, in `YYYY-MM-DD` format. Optional. When omitted, the key result's due date defaults to the due date of the goal. */
				dueDate?: {
					value?: string;
				};
			};
		}>;
	};
	'keyResults.delete': {
		/** The unique identifier of the goal containing the key result */
		goalId: number;
		/** The unique identifier of the key result to delete */
		keyResultId: number;
	};
	'keyResults.listMetadata': Record<string, never>;
	'keyResults.search': {
		/** List of fields IDs to include in the response. Use the metadata endpoints to fetch the available fields. */
		fields: Array<string>;
		/** List of filters to apply to the search. Multiple filters use AND logic. <br><br> Key Result Filters:<br><br> `goalId` - Required for Key Results<br> Mandatory filter to specify which goal's key results to retrieve.<br> - **Values:** Goal ID as string<br> - **Example:** `["123"]` */
		filters: Array<{
			/** The field identifier to filter by. **Key Result Filters:** `goalId` (required), `measureType`, `title` */
			fieldId?: string;
			/** The operator to use for the filter. Currently only `equals` is supported for all filters. */
			operator?: 'equals';
			/** The values to use for the filter. Multiple values are treated as OR within the same filter. **Example:** - Goal ID filter: `["123"]` */
			values?: Array<string>;
		}>;
		/** Maximum number of results to return (Note: pagination parameters are currently accepted but not enforced). */
		limit?: number;
		/** Cursor for pagination (Note: pagination parameters are currently accepted but not enforced). */
		cursor?: string;
	};
	'keyResults.update': {
		/** The unique identifier of the goal containing the key results */
		goalId: number;
		/** List of key results to update */
		items: Array<{
			/** Type of the object */
			objectType: 'keyResult';
			fields: {
				/** The ID of the key result to update */
				keyResultId: {
					value: number;
				};
				/** The title of the key result */
				title?: {
					value?: string;
				};
				/** The measure type of the key result */
				measureType?: {
					value?: 'numeric' | 'boolean' | 'percentage' | 'currency';
				};
				/** The target value for this key result */
				target?: {
					value?: number | boolean;
				};
				/** The baseline start value for this key result. Applies to numeric, percentage, and currency measures. Depending on how the key result is defined, the target can be ascending or descending, so the start value can be lower or higher than the target value. */
				startValue?: {
					value?: number;
				};
				/** The currency code for currency-type key results (e.g., 'USD', 'EUR', 'GBP'). Required when measureType is 'currency' */
				currency?: {
					value?: string;
				};
				/** The currency symbol for currency-type key results (e.g., '$', '€', '£'). Required when measureType is 'currency' */
				currencySymbol?: {
					value?: string;
				};
				/** The due date of the key result, in `YYYY-MM-DD` format. When omitted, the existing due date is kept. */
				dueDate?: {
					value?: string;
				};
			};
		}>;
	};
	'keyResults.updateProgress': {
		/** The unique identifier of the goal containing the key results */
		goalId: number;
		/** List of key results to update */
		keyResults?: Array<{
			/** The ID of the key result to update */
			keyResultId?: number;
			/** The new current value - accepts typed values (number for numeric/currency/percentage, boolean for boolean) or strings */
			currentValue?: number | boolean | string;
			/** Optional key result-level note for this check-in (progress update). Used for auditing only and captured in the check-in activity log. Does not update the Key Result entity, and is not returned by search/metadata endpoints. */
			notes?: string;
		}>;
		/** Optional goal-level comment for this check-in (progress update). Used for auditing only and captured in the check-in activity log. Does not update the Key Result entity, and is not returned by search/metadata endpoints. */
		comment?: string;
	};
	'lifecycle.list': {
		/** Employee backend-id. */
		id: string;
		/** By default (false), archived columns are excluded from the response. When set to true, archived columns are included. */
		includeArchived?: boolean;
	};
	'lifecycle.listForEmployees': {
		/** Specifies the number of table entries to include on each page of the results. */
		limit?: number;
		/** A marker representing the first item on the next page to read. Make sure to URL encode this value before you send it as a query parameter. To learn more, see <a href="https://apidocs.hibob.com/docs/pagination" target=”_blank”>Pagination in Bob's API</a>. */
		cursor?: string;
		/** Comma separated list of employee ids. Maximum employees per request: 200. If this parameter is not passed, the API will return history records for all the employees for which the service user has the permission for. */
		employeeIds?: string;
		/** By default (false), archived columns are excluded from the response. When set to true, archived columns are included. */
		includeArchived?: boolean;
	};
	'namedLists.create': {
		/** The internal name of the list. */
		listName: string;
		/** Name of the item. */
		name: string;
		/** ID of the new hierarchy parent node. */
		parentId?: number;
	};
	'namedLists.delete': {
		/** The internal name of the list. */
		listName: string;
		/** The ID of the list item. */
		itemId: string;
	};
	'namedLists.get': {
		/** The internal name of the list. */
		listName: string;
		/** By default (false), archived items are excluded from the response. When set to true, archived items are included. */
		includeArchived?: boolean;
	};
	'namedLists.list': {
		/** By default (false), archived items are excluded from the response. When set to true, archived items are included. */
		includeArchived?: boolean;
	};
	'namedLists.update': {
		/** The internal name of the list. */
		listName: string;
		/** The ID of the list item. */
		itemId: string;
		/** Name of the item. */
		name?: string;
		/** ID of the new hierarchy parent node. */
		parentId?: number;
	};
	'names.list': {
		/** Policy type name. */
		policyTypeName: string;
	};
	'offers.search': {
		/** Required list of field IDs to include in the response (1–50 fields). The property must be provided; if omitted or not provided, the API returns an error. You must explicitly choose which fields to fetch. For all available field IDs, see the <code>fields</code> object defined on each item in the… */
		fields: Array<
			| '/offer/id'
			| '/offer/applicationId'
			| '/offer/jobOpeningId'
			| '/offer/candidateId'
			| '/offer/status'
			| '/offer/reason'
			| '/offer/sentDateTime'
			| '/offer/requestedBy'
			| '/offer/eSignRequestId'
			| '/offer/startDate'
			| '/offer/approvalWorkflowExternalId'
			| '/offer/salary'
			| '/offer/createdAt'
			| '/offer/fieldConfig'
			| '/offer/eSignTemplateId'
			| '/offer/eSignCompletedRequestFileId'
			| '/offer/fileId'
			| '/offer/comment'
		>;
		filters?: Array<{
			/** Field ID to filter by */
			fieldId:
				| '/offer/id'
				| '/offer/applicationId'
				| '/offer/jobOpeningId'
				| '/offer/candidateId'
				| '/offer/status';
			/** Filter operator. Use 'equals'/'notEqual' for exact matching. Use 'greaterThan'/'lessThan' for date range filtering. */
			operator: 'equals' | 'notEqual' | 'greaterThan' | 'lessThan';
			values: Array<string | number>;
		}>;
		limit?: number;
		cursor?: string;
		includeArchived?: boolean;
	};
	'outtoday.list': {
		/** Date to report out of the office. If not specified, the date at UTC at the time of the request is used. */
		today?: string;
		/** Include Hourly Requests */
		includeHourly?: boolean;
		/** This flag determines whether to return private requests and which name to display in the policyTypeDisplayName field. <br /> <ul> <li> <b>`false`</b>: <br /> Exclude requests with `private` visibility. <br /> For policies with 'public' visibility, return the 'custom' name in the… */
		includePrivate?: boolean;
		/** The employee's site ID */
		siteId?: number;
	};
	'people.create': {
		/** Employee's first name. Max length: 50, can only contain letters and `´`̀_-;,̩.\/'’"()` */
		firstName: string;
		/** Employee's surname. Max length: 50, can only contain letters and `´`̀_-;,̩.\/'’"()` */
		surname: string;
		/** Employee's email address. Must be a valid email address, unique within the company */
		email: string;
		work: {
			/** The employee's site. Must be a valid list-item from the `site` list (use the display value, not the backend-id) */
			site: string;
			/** The employee's employment start date - format: YYYY-MM-DD */
			startDate: string;
			/** The department the employee belonged to for this work entry. Must be a valid list-item from the `department` list. */
			department?: string;
			/** The job title for the employee for this work entry. Must be a valid list-item from the `title` list */
			title?: string;
		};
	};
	'people.get': {
		/** The backend-id of the Employee. Retrieve this ID from the database. <br> For testing purposes, you can pull it from the URL in Bob when viewing the employee. For example, if the URL in Bob is "https://app.hibob.com/employee-profile/3332883884017713238" you should copy the… */
		identifier: string;
		/** An optional list of field IDs to return. Use dot notation as returned by <a href="https://apidocs.hibob.com/reference/get_company-people-fields" target="_blank">Fields metadata</a> (e.g. <code>root.id</code>, <code>work.department</code>). This is the canonical field ID. When not specified, a… */
		fields?: Array<string>;
		/** A flag that determines the data format to be returned in the response payload. Use this flag to convert "machine format" numeric IDs, such as "1644513820829" to the "human readable" values. <br /><br />Flag values:<br /> <br> <b>If not sent:</b> will return only machine-format values. If you… */
		humanReadable?: string;
	};
	'people.search': {
		/** Optional field IDs to return (max 400). Dot notation from <a href="https://apidocs.hibob.com/reference/get_company-people-fields" target="_blank">Fields metadata</a> (e.g. <code>root.id</code>). Omit for the default field set. See <b>Critical behaviors</b> below on this page. */
		fields?: Array<string>;
		/** Optional. One filter on <code>root.id</code> or <code>root.email</code> with operator <code>equals</code>. Omit when not filtering. See <b>Critical behaviors</b> below on this page. */
		filters?: Array<HiBobEmployeeFilterInput>;
		/** Include inactive (typically terminated/former) employees. Default <code>false</code> (active only). See <b>Critical behaviors</b> below on this page. */
		showInactive?: boolean;
		/** A flag that determines the data format to be returned in the response payload. Use this flag to convert "machine format" numeric IDs, such as "1644513820829" to the "human readable" values. <br /><br />Flag values:<br /> <br> <b>If not sent:</b> will return only machine-format values. If you… */
		humanReadable?: string;
	};
	'people.update': {
		/** The backend-if of the Employee. Retrieve this ID from the database.<br> For testing purposes, you can pull it from the URL in Bob when viewing the employee. For example, if the URL in Bob is "https://app.hibob.com/employee-profile/3332883884017713238" you should copy the "3332883884017713238". */
		identifier: string;
		/** Specify the field IDs you want to update, and their values. <br /> Ensure to specify the field ID in the correct format - you can copy the correct format from the result of the People Search endpoint. Please read the instructions here: <a… */
		body: Record<string, HiBobJsonValue>;
	};
	'people.updateEmail': {
		/** employee id */
		id: string;
		/** new email */
		email?: string;
	};
	'peopleCustomTables.listMetadataMetadata': {
		/** The ID of custom table. */
		custom_table_id: string;
	};
	'policies.list': {
		/** Policy name. */
		policyName: string;
	};
	'policyTypes.get': {
		/** Policy Type name */
		policyType: string;
	};
	'policyTypes.list': Record<string, never>;
	'position.list': Record<string, never>;
	'position.search': {
		/** Array of field IDs to fetch for the positions. A list of the supported field IDs can be found in the '200 response' body detailed below. To find out the field ID of a custom field, use the <a href="https://apidocs.hibob.com/reference/get_metadata-objects-position">Get all positions fields</a>… */
		fields: Array<string>;
		/** An array of filtering conditions. */
		filters: Array<HiBobFilterInstructionInput>;
		/** Whether to include the additional "humanReadable" entry in the response. */
		includeHumanReadable?: boolean;
	};
	'positionBudget.create': {
		/** The ID of the position */
		positionId: number;
		items: Array<HiBobPublicPositionBudgetCreateItemInput>;
	};
	'positionBudget.listMetadata': Record<string, never>;
	'positionBudget.search': {
		/** Array of field ids to fetch for the positions budgets.<br /> Minimum 1 up to 50 fields. Any invalid number of fields will get a response of 400 HTTP error.<br /> You can include only the field ids listed in the '200' response below. */
		fields: Array<string>;
		filters: Array<HiBobPositionBudgetFilterInstructionInput>;
		/** Whether to include the additional "humanReadable" entry in the response. */
		includeHumanReadable?: boolean;
		/** Optional pagination parameters. */
		pagination?: {
			/** The number of results per page. Defaults to 100 if not supplied. */
			limit?: number;
			/** A marker representing the first item on the next page to read. Should not be provided in the first call. To learn more, see <a href="https://apidocs.hibob.com/docs/pagination" target=”_blank”>Pagination in Bob's API</a>. */
			cursor?: string;
		};
	};
	'positionBudget.update': {
		/** The ID of the position */
		positionId: number;
		/** The ID of the position budget to update */
		positionBudgetId: number;
		items: Array<HiBobPublicPositionBudgetUpdateItemInput>;
	};
	'positionOpenings.create': {
		/** The ID of the position */
		positionId: number;
		items: Array<HiBobPublicPositionOpeningCreateItemInput>;
	};
	'positionOpenings.delete': {
		/** The ID of the position */
		positionId: number;
		/** The ID of the position opening */
		positionOpeningId: number;
	};
	'positionOpenings.listMetadata': Record<string, never>;
	'positionOpenings.search': {
		/** Array of field ids to fetch for the positions openings.<br /> Minimum 1 up to 50 fields. Any invalid number of fields will get a response of 400 HTTP error.<br /> You can include only the field ids listed in the '200' response below. */
		fields: Array<string>;
		filters: Array<HiBobPositionOpeningFilterInstructionInput>;
		/** Whether to include the additional "humanReadable" entry in the response. */
		includeHumanReadable?: boolean;
		/** Optional pagination parameters. */
		pagination?: {
			/** The number of results per page. Defaults to 100 if not supplied. */
			limit?: number;
			/** A marker representing the first item on the next page to read. Should not be provided in the first call. To learn more, see <a href="https://apidocs.hibob.com/docs/pagination" target=”_blank”>Pagination in Bob's API</a>. */
			cursor?: string;
		};
	};
	'positionOpenings.update': {
		/** The ID of the position */
		positionId: number;
		/** The ID of the position opening to update */
		positionOpeningId: number;
		items: Array<HiBobPublicPositionOpeningUpdateItemInput>;
	};
	'positions.cancel': {
		/** The ID of the position */
		positionId: number;
	};
	'positions.create': {
		items: Array<HiBobPublicPositionCreateItemInput>;
	};
	'positions.update': {
		/** The ID of the position to update */
		positionId: number;
		items: Array<HiBobPublicPositionUpdateItemInput>;
	};
	'proficiencyLevels.list': Record<string, never>;
	'profiles.list': Record<string, never>;
	'projectClients.listMetadata': Record<string, never>;
	'projectClients.search': {
		fields?: Array<string>;
		/** List of filters to apply */
		filters?: Array<{
			/** Field ID to filter by */
			fieldId: string;
			/** The operator can be `equals` or `notEqual` (for boolean you can only use `equals`) */
			operator: 'equals' | 'notEqual';
			/** Values to filter by */
			values: Array<string>;
		}>;
		/** Specifies the number of entries to include on each page of the results. Defaults to 50 if not supplied. Currently ignored for this endpoint. */
		limit?: number;
		/** A marker representing the first item on the next page to read. Do not provide it in the first call. Currently ignored for this endpoint. To learn more, see <a href="https://apidocs.hibob.com/reference/pagination-1" target="_blank"> Pagination in Bob's API</a>. */
		cursor?: string;
		/** Whether to include human-readable values in the response */
		includeHumanReadable?: boolean;
	};
	'projectTasks.archive': {
		/** The unique identifier of the task to archive */
		taskId: number;
	};
	'projectTasks.create': {
		/** List of tasks to create (1-100 items) */
		items: Array<HiBobTaskCreateRequestObjectInput>;
	};
	'projectTasks.listMetadata': Record<string, never>;
	'projectTasks.restore': {
		/** The unique identifier of the task to restore */
		taskId: number;
	};
	'projectTasks.search': {
		/** List of field IDs to include in the response */
		fields?: Array<string>;
		/** List of filters to apply */
		filters?: Array<{
			/** Field ID to filter by. The following project task fields can be used for filtering: `/projectTask/billable`, `/projectTask/id`, `/projectTask/name`, `/projectTask/status`. Use the `status` filter to fetch archived tasks, <br>You cannot filter based on custom fields via the public API. */
			fieldId: string;
			/** The operator can be `equals` or `notEqual` (for boolean you can only use `equals`) */
			operator: 'equals' | 'notEqual';
			/** Values to filter by */
			values: Array<string>;
		}>;
		/** Specifies the number of entries to include on each page of the results. Defaults to 50 if not supplied. Currently ignored for this endpoint. */
		limit?: number;
		/** A marker representing the first item on the next page to read. Do not provide it in the first call. Currently ignored for this endpoint. To learn more, see <a href="https://apidocs.hibob.com/reference/pagination-1" target="_blank"> Pagination in Bob's API</a>. */
		cursor?: string;
		/** Whether to include human-readable values in the response */
		includeHumanReadable?: boolean;
	};
	'projectTasks.update': {
		/** The unique identifier of the task to update */
		taskId: number;
		/** List of tasks to update (must contain exactly one item) */
		items: Array<HiBobTaskUpdateRequestObjectInput>;
	};
	'projects.archive': {
		/** The unique identifier of the project to archive */
		projectId: number;
	};
	'projects.create': {
		/** List of projects to create (1-100 items) */
		items: Array<HiBobProjectCreateRequestObjectInput>;
	};
	'projects.listMetadata': Record<string, never>;
	'projects.restore': {
		/** The unique identifier of the project to restore */
		projectId: number;
	};
	'projects.search': {
		/** List of field paths to include in the response. Standard fields are listed above. Custom fields following the pattern `/project/field_<number>` are also supported. */
		fields?: Array<
			| '/project/id'
			| '/project/name'
			| '/project/description'
			| '/project/billable'
			| '/project/status'
			| '/project/clientReference'
			| '/project/audienceSelector'
			| '/project/taskIds'
			| '/project/projectOwners'
		>;
		/** List of filters to apply */
		filters?: Array<{
			/** Field ID to filter by. Only the following out-of-the-box fields can be used for filtering: `/project/billable`, `/project/clientReference`, `/project/id`, `/project/name`, `/project/status`. `/project/projectOwners` is not supported as a filter. */
			fieldId:
				| '/project/billable'
				| '/project/clientReference'
				| '/project/id'
				| '/project/name'
				| '/project/status';
			/** The operator can be `equals` or `notEqual` (for boolean you can only use `equals`) */
			operator: 'equals' | 'notEqual';
			/** One or more values to filter by, provided as strings. For boolean fields, use `true` or `false`. */
			values: Array<string>;
		}>;
		/** Specifies the number of entries to include on each page of the results. Defaults to 50 if not supplied. Currently ignored for this endpoint. */
		limit?: number;
		/** A marker representing the first item on the next page to read. Do not provide it in the first call. Currently ignored for this endpoint. To learn more, see <a href="https://apidocs.hibob.com/reference/pagination-1" target="_blank"> Pagination in Bob's API</a>. */
		cursor?: string;
		/** Whether to include human-readable values in the response */
		includeHumanReadable?: boolean;
	};
	'projects.update': {
		/** The unique identifier of the project to update */
		projectId: number;
		/** List of projects to update (must contain exactly one item) */
		items: Array<HiBobProjectUpdateRequestObjectInput>;
	};
	'reasonCodes.create': {
		/** Policy Type name */
		policyType: string;
		reasonCodes?: Array<string>;
	};
	'reasonCodes.list': {
		/** Policy Type name. */
		policyType: string;
	};
	'reports.download': {
		/** The ID of the report to download. You can get this from the response of <a href="https://apidocs.hibob.com/reference/get_company-reports" target="_blank">Read company reports ↗</a>, or from the report’s URL in Bob's UI. <br /><br /> <b>Note⚠️:</b> To use this endpoint, replace `reportId` in the… */
		reportId: number;
		/** File format */
		format: 'csv' | 'xlsx' | 'json';
		/** Should include info. */
		includeInfo?: boolean;
		/** Requested language for the report columns in the format of locale (e.g. fr-FR). If this is not provided, the user preferences locale is used. */
		locale?: string;
		/** Optional field. Only enforced when <i><b>format</b></i> is <i>json</i>. <br> <b>If not sent:</b> supply machine-readable values only. If you pass an invalid value it will be ignored.<br> <br> Possible values: <br> <br> <b>APPEND</b> - include the additional "humanReadable" JSON node in the… */
		humanReadable?: string;
	};
	'reports.downloadAsync': {
		/** The ID of the report to download. You can get this from the response of <a href="https://apidocs.hibob.com/reference/get_company-reports" target="_blank">Read company reports ↗</a>, or from the report’s URL in Bob's UI. <br /><br /> <b>Note⚠️:</b> To use this endpoint, replace `reportId` in the… */
		reportId: number;
		/** File format */
		format: 'csv' | 'xlsx';
		/** Should include info */
		includeInfo?: boolean;
		/** Requested language for the report columns in the format of the locale (e.g. fr-FR). If this is not provided, the user preferences locale is used. */
		locale?: string;
		/** Optional field. Only enforced when <i><b>format</b></i> is <i>json</i>. <br> <b>If not sent:</b> supply machine-readable values only. If you pass an invalid value it will be ignored.<br> <br> Possible values: <br> <br> <b>APPEND</b> - include the additional "humanReadable" JSON node in the… */
		humanReadable?: string;
	};
	'reports.list': Record<string, never>;
	'requests.create': {
		/** The Employee ID as pulled from the database, or from the URL In Bob when viewing the employee. For example, if the URL in Bob is "https://app.hibob.com/employee-profile/3332883884017713238" you should copy the "3332883884017713238". */
		id: string;
		requestRangeType: string;
		/** Request policy type, e.g. Holiday, Sick or any custom type defined. */
		policyType: string;
		startDate: string;
		/** What portion of the first day is included - <b>'all_day'</b> or <b>'afternoon'</b> (relevant for requests using the Days type). */
		startDatePortion?: string;
		endDate: string;
		/** What portion of the last day is included - <b>'all_day'</b> or <b>'morning'</b> (relevant for requests using the Days type). */
		endDatePortion?: string;
		/** Admins only can skip the approval policy. Setting this field to true will create an approved request. */
		skipManagerApproval?: boolean;
		/** The employee ID of the user to be set as the approver for this request. This is relevant if 'skipManagerApproval' is set to true.<br>Please note that the user calling the API with this param must have permission to import time off requests. */
		approver?: string;
		/** Request reason. */
		description?: string;
		/** The reason code ID taken from the policy type's reason codes list. The list is available in GET /timeoff/policy-types/{policyType}/reason-codes */
		reasonCode?: number;
		/** This field is mandatory if the requestRangeType is set to 'hours'. */
		hours?: number;
		/** Relevant if requestRangeType is set to 'hours'. */
		minutes?: number;
		durations?:
			| Array<{
					/** Date of the duration. */
					date: string;
					/** The number of hours in the duration. */
					hours: number;
					/** The number of minutes in the duration. */
					minutes: number;
			  }>
			| Array<{
					/** The date for this duration entry */
					date: string;
					/** The duration for this specific date. Each date must include exactly one of the following types: <ul> <li>SpecificHoursDayDuration</li> <li>PortionDayDuration</li> </ul> */
					dayDuration:
						| HiBobSpecificHoursDayDurationInput
						| HiBobDiffSpecHoursPortionDayDurationInput;
			  }>;
		/** Select <b>morning</b> when the request is for mornings on the days requested. Select <b>afternoon</b> when the request is for afternoons on the days requested. */
		dayPortion?: string;
		/** Enter the number of hours when the request is for X hours on the days requested.<br> This is mandatory when the <b>requestRangeType</b> is <b>hoursOnRange</b>. */
		dailyHours?: number;
		/** Enter the number of minutes when the request is for X hours and X minutes on the days requested.<br> This is relevant when the <b>requestRangeType</b> is <b>hoursOnRange</b> and the amount requested is not a full hour or hours. */
		dailyMinutes?: number;
		/** Start time of the duration */
		localStartTime?: string;
		/** End time of the duration */
		localEndTime?: string;
	};
	'requests.delete': {
		/** Employee ID. */
		id: string;
		/** Request ID. */
		requestId: number;
	};
	'requests.get': {
		/** The Employee ID as pulled from the database, or from the URL In Bob when viewing the employee. For example, if the URL in Bob is "https://app.hibob.com/employee-profile/3332883884017713238" you should copy the "3332883884017713238". */
		id: string;
		/** request id */
		requestId: number;
		/** Determines whether the response includes daily duration details, including the cost per day. Daily costs are calculated based on the request’s duration unit. The totalCost field is always returned at the request level and represents the sum of all daily costs, even when daily durations are not… */
		includeDailyDurations?: boolean;
	};
	'rightToWork.create': {
		/** Employee ID. */
		id: string;
		/** Right to work document type (list value as stored in Bob). */
		type?: string;
		/** ID of the document attached to this entry. Upload files via the Docs API and reference the returned document id here. */
		documentId?: number;
		/** Document expiration date (ISO 8601 date). */
		expirationDate?: string;
		/** Document or permit number. */
		number?: string;
		/** Issuing authority. */
		issuedBy?: string;
		/** Date from which the document is valid (ISO 8601 date). */
		validFrom?: string;
		/** Application date (ISO 8601 date). */
		applicationDate?: string;
		/** Custom column values for this entry, keyed by column id. */
		customColumns?: Record<string, HiBobJsonValue>;
	};
	'rightToWork.delete': {
		/** Employee ID. */
		id: string;
		/** The entry ID to delete. */
		entry_id: number;
	};
	'rightToWork.listForEmployees': {
		/** Specifies the number of table entries to include on each page of the results. */
		limit?: number;
		/** A marker representing the first item on the next page to read. Make sure to URL encode this value before you send it as a query parameter. To learn more, see <a href="https://apidocs.hibob.com/docs/pagination" target="_blank">Pagination in Bob's API</a>. */
		cursor?: string;
		/** Comma separated list of employee ids. Maximum employees per request: 200. If this parameter is not passed, the API will return table entries for all the employees for which the service user has the permission for. You can fetch employee IDs using the <a… */
		employeeIds?: string;
		/** By default (false), archived columns are excluded from the response. When set to true, archived columns are included. */
		includeArchived?: boolean;
	};
	'rightToWork.update': {
		/** Employee ID. */
		id: string;
		/** The entry ID to update. */
		entry_id: number;
		/** Right to work document type (list value as stored in Bob). */
		type?: string;
		/** ID of the document attached to this entry. */
		documentId?: number;
		/** Document expiration date (ISO 8601 date). */
		expirationDate?: string;
		/** Document or permit number. */
		number?: string;
		/** Issuing authority. */
		issuedBy?: string;
		/** Date from which the document is valid (ISO 8601 date). */
		validFrom?: string;
		/** Application date (ISO 8601 date). */
		applicationDate?: string;
		/** Custom column values for this entry, keyed by column id. */
		customColumns?: Record<string, HiBobJsonValue>;
	};
	'salaries.create': {
		/** Employee backend-id. */
		id: string;
		/** internal flag */
		canBeDeleted?: boolean;
		/** The type of the change that was performed for this work entry. This will contain the ID of the value from the Change Type list. */
		workChangeType?: string;
		/** Details of the last change and the ID of the user who updated this entry */
		change?: {
			reason?: string;
			changedBy?: string;
			changedById?: string;
		};
		/** Represents the frequency the salary is paid. This can be one of: Monthly, Semi Monthly, Weekly, or Bi-Weekly. */
		payFrequency?: string;
		/** The date this entry was created. */
		creationDate?: string;
		/** Is 'true' when this is the effective entry which is currently active. */
		isCurrent?: boolean;
		/** The date this entry was modified. */
		modificationDate?: string;
		/** For entries that are not active - this is the date this entry became not effective. */
		endEffectiveDate?: string;
		/** The active effective date for this entry. */
		activeEffectiveDate?: string;
		/** If the table has custom columns, they will appear here. */
		customColumns?: Record<string, HiBobJsonValue>;
		base?: HiBobCurrencyValueInput;
		/** Represents the period for this salary entry. This can be one of: Annual, Hourly, Daily, Weekly, Monthly. */
		payPeriod?: string;
		/** The date this entry becomes effective. This is a mandatory field for a work entry. */
		effectiveDate?: string;
	};
	'salaries.delete': {
		/** Employee ID. */
		id: string;
		/** The entry ID to delete. */
		entry_id: number;
	};
	'salaries.list': {
		/** Employee backend-id. */
		id: string;
		/** By default (false), archived columns are excluded from the response. When set to true, archived columns are included. */
		includeArchived?: boolean;
	};
	'salaries.listForEmployees': {
		/** Specifies the number of table entries to include on each page of the results. */
		limit?: number;
		/** A marker representing the first item on the next page to read. Make sure to URL encode this value before you send it as a query parameter. To learn more, see <a href="https://apidocs.hibob.com/docs/pagination" target=”_blank”>Pagination in Bob's API</a>. */
		cursor?: string;
		/** Comma separated list of employee ids. Maximum employees per request: 200. If this parameter is not passed, the API will return history records for all the employees for which the service user has the permission for. */
		employeeIds?: string;
		/** By default (false), archived columns are excluded from the response. When set to true, archived columns are included. */
		includeArchived?: boolean;
	};
	'scheduleCancellation.create': {
		/** A list of position IDs to be cancelled. To retrieve position IDs, use the <a href="/reference/post_objects-position-search">Position Search endpoint</a>. */
		positionIds: Array<number>;
		/** The date on which the positions should be cancelled (optional). If provided, cancellation will occur at 12:00 AM (midnight) on the specified date. Otherwise, the date defaults to today and the cancellation occurs immediately. In this case, there is no "Cancelled Soon" status; the position goes… */
		cancellationDate?: string | null;
	};
	'shared.create': {
		/** The ID of the Employee. You can obtain the employee ID from the employee data. */
		id: string;
		/** The name of the Document. */
		documentName?: string;
		/** The URL pointing to the document to upload. */
		documentUrl?: string;
		/** A array of tags that you want to attach to the document in Bob. */
		tags?: Array<string>;
	};
	'shared.delete': {
		/** The ID of the Employee. You can obtain the employee ID from the employee data. */
		id: string;
		/** The ID of the document you want to delete. You can obtain the employee's documents using the <a href="https://apidocs.hibob.com/reference/get_docs-people-id">Download list of documents of an employee</a> endpoint. */
		docId: string;
	};
	'skills.archive': {
		/** Skills to archive (1–100 items). */
		items: Array<HiBobSkillArchiveItemInput>;
	};
	'skills.create': {
		/** Skills to create (1–100 items). */
		items: Array<HiBobSkillCreateItemInput>;
	};
	'skills.search': {
		/** Field IDs to include in each result item (see `SkillFieldId`). When omitted or empty, a default field set is returned. */
		fields?: Array<HiBobSkillFieldIdInput> | null;
		/** Filters to apply. Empty or omitted returns all API-origin skills. At most 10 filters; only the `equals` operator is supported. */
		filters?: Array<HiBobSkillSearchFilterInput> | null;
		/** Maximum number of results per page. Allowed range 1–200; defaults to 50. */
		limit?: number | null;
		/** Opaque cursor from a previous response's `response_metadata.next_cursor`. Omit on the first request. */
		cursor?: string | null;
	};
	'skills.update': {
		/** Skills to update (1–100 items). */
		items: Array<HiBobSkillUpdateItemInput>;
	};
	'summaries.search': {
		/** List of field IDs to include in the response. Standard fields are listed above. Custom fields following the pattern `/attendanceSummary/field_<number>` are also supported. **Required**: The array must include `/attendanceSummary/employeeId`. */
		fields: Array<
			| '/attendanceSummary/employeeId'
			| '/attendanceSummary/dateRange'
			| '/attendanceSummary/hoursWorked'
			| '/attendanceSummary/potentialHours'
			| '/attendanceSummary/payableHours'
			| '/attendanceSummary/regularHours'
			| '/attendanceSummary/overtimeHours'
			| '/attendanceSummary/doubleOvertimeHours'
			| '/attendanceSummary/unpaidBreaks'
			| '/attendanceSummary/premiumPayEligibleHours'
			| '/attendanceSummary/specialRateEligibleHours'
			| '/attendanceSummary/totalOvertimeHours'
			| '/attendanceSummary/offset'
			| '/attendanceSummary/workedRegularHours'
		>;
		/** List of filters to apply. You must provide exactly two filters: 1. One `dateRange` filter (fieldId: `/attendanceSummary/dateRange`) with exactly 2 dates [startDate, endDate] 2. One `employeeId` filter (fieldId: `/attendanceSummary/employeeId`) with one or more employee IDs */
		filters: Array<{
			/** Field ID for the filter. Use `/attendanceSummary/dateRange` for date range filter or `/attendanceSummary/employeeId` for employee ID filter. */
			fieldId: '/attendanceSummary/dateRange' | '/attendanceSummary/employeeId';
			/** Filter operator. Only `equals` is supported. */
			operator: 'equals';
			/** Filter values. For `dateRange` filter: provide exactly 2 dates [startDate, endDate] in ISO format (YYYY-MM-DD). For `employeeId` filter: provide one or more employee IDs. */
			values: Array<string>;
		}>;
		/** Maximum number of items to return per page. Defaults to 100. */
		limit?: number;
		/** Opaque cursor for pagination. Use the value from `response_metadata.next_cursor` in the previous response to get the next page. Do not provide in the first request. */
		cursor?: string;
		/** This property is not currently supported for this endpoint. Whether to include human-readable formatted values alongside raw values in the response */
		includeHumanReadable?: boolean;
	};
	'tasks.complete': {
		/** task id */
		taskId: string;
	};
	'tasks.list': Record<string, never>;
	'tasks.listByEmployee': {
		/** The Employee ID as pulled from the database, or from the URL In Bob when viewing the employee. For example, if the URL in Bob is "https://app.hibob.com/employee-profile/3332883884017713238" you should copy the "3332883884017713238". */
		id: string;
		/** filter tasks by open / closed status. Not sending task_status will return all tasks. */
		task_status?: 'open' | 'closed';
	};
	'training.create': {
		/** Employee ID. */
		id: string;
		/** The backend-id of the relevant entry in the Training Name list. To find out the list items backend-ids, use the Lists metadata endpoint to fetch the `TraningName` list. Note that the backend-ids may consist of out-of-the-box list items which will be represented as strings (like 'Training'), or a… */
		name?: string;
		/** Further description about the training entry. */
		description?: string;
		cost?: HiBobCurrencyValueInput;
		/** The status of the training entry */
		status?: string;
		/** The frequency of the training entry. The name must be of "Once", "Weekly", "Monthly", "Yearly". This is an item in the frequency list. */
		frequency?: string;
		/** The date this entry becomes effective. */
		startDate?: string;
		/** The date of training completion. */
		endDate?: string;
		/** ID of the document attached to this training entry. */
		documentId?: number;
		customColumns?: Record<string, HiBobJsonValue>;
	};
	'training.delete': {
		/** Employee ID. */
		id: string;
		/** The Entry ID to delete. */
		entry_id: number;
	};
	'training.list': {
		/** The identifier of the employee. */
		id: string;
		/** By default (false), archived columns are excluded from the response. When set to true, archived columns are included. */
		includeArchived?: boolean;
	};
	'upload.create': {
		/** The ID of the Employee. You can obtain the employee ID from the employee data. */
		id: string;
		/** The content of the file to upload. */
		file: FileInput;
	};
	'variable.create': {
		/** Employee ID. */
		id: string;
		/** The date this entry becomes effective (ISO 8601 date). */
		effectiveDate: string;
		amount: HiBobCurrencyValueInput;
		/** The type of variable pay. Default values include Bonus, ExecutiveBonus, and Commission. Companies may add custom list values. */
		variableType: string;
		/** The payment period for this variable entry. Possible values: Annual, Half-Yearly, Quarterly, Monthly. */
		paymentPeriod: string;
		/** The employee's company on-target weight, in percentage. */
		companyPercent?: number;
		/** The employee's department on-target weight, in percentage. */
		departmentPercent?: number;
		/** The employee's individual on-target weight, in percentage. */
		individualPercent?: number;
		/** The reason for this change. */
		reason?: string;
		/** Custom column values for this entry, keyed by column id. */
		customColumns?: Record<string, HiBobJsonValue>;
	};
	'variable.delete': {
		/** Employee ID. */
		id: string;
		/** The Entry ID to delete. */
		entry_id: number;
	};
	'variable.list': {
		/** Employee ID. */
		id: string;
		/** By default (false), archived columns are excluded from the response. When set to true, archived columns are included. */
		includeArchived?: boolean;
	};
	'variable.listForEmployees': {
		/** Specifies the number of table entries to include on each page of the results. */
		limit?: number;
		/** A marker representing the first item on the next page to read. Make sure to URL encode this value before you send it as a query parameter. To learn more, see <a href="https://apidocs.hibob.com/docs/pagination" target="_blank">Pagination in Bob's API</a>. */
		cursor?: string;
		/** Comma separated list of employee ids. Maximum employees per request: 200. If this parameter is not passed, the API will return table entries for all the employees for which the service user has the permission for. You can fetch employee IDs using the <a… */
		employeeIds?: string;
		/** By default (false), archived columns are excluded from the response. When set to true, archived columns are included. */
		includeArchived?: boolean;
	};
	'variable.update': {
		/** Employee ID. */
		id: string;
		/** The entry ID to update. */
		entry_id: number;
		/** The date this entry becomes effective (ISO 8601 date). */
		effectiveDate: string;
		amount: HiBobCurrencyValueInput;
		/** The type of variable pay. Default values include Bonus, ExecutiveBonus, and Commission. Companies may add custom list values. */
		variableType: string;
		/** The payment period for this variable entry. Possible values: Annual, Half-Yearly, Quarterly, Monthly. */
		paymentPeriod: string;
		/** The employee's company on-target weight, in percentage. */
		companyPercent?: number;
		/** The employee's department on-target weight, in percentage. */
		departmentPercent?: number;
		/** The employee's individual on-target weight, in percentage. */
		individualPercent?: number;
		/** The reason for this change. */
		reason?: string;
		/** Custom column values for this entry, keyed by column id. */
		customColumns?: Record<string, HiBobJsonValue>;
	};
	'whosout.list': {
		/** Start period date */
		from: string;
		/** End period date */
		to: string;
		/** Include Hourly Requests */
		includeHourly?: boolean;
		/** This flag determines whether to return private requests and which name to display in the policyTypeDisplayName field. <br /> <ul> <li> <b>`false`</b>: <br /> Exclude requests with `private` visibility. <br /> For policies with 'public' visibility, return the 'custom' name in the… */
		includePrivate?: boolean;
		/** Include Pending Requests */
		includePending?: boolean;
		/** Determines whether to include requests linked to “working” policy types, such as Work From Home (WFH) or business travel. These requests are reported as time off but do not represent actual leave. <br /> <ul> <li> `true` (default): Include all time off requests, including those linked to working… */
		includeWorkingRequests?: boolean;
	};
	'wizards.list': Record<string, never>;
	'work.create': {
		/** Employee ID. */
		id: string;
		/** The reason for this change. */
		reason?: string;
		/** The date this entry becomes effective. This is a mandatory field for a work entry. */
		effectiveDate: string;
		/** The job title of the employee for this work entry. This field should contain the ID of the job title entry from the job title list. */
		title?: string;
		/** The department the employee belonged to for this work entry. This field should contain the ID of the department entry in department list. */
		department?: string;
		/** The site of the employee. This is a mandatory field for a work entry (you must pass either the site or the siteId). */
		site?: string;
		/** The id of the site of the employee. This is a mandatory field for a work entry (you must pass either the site or the siteId). */
		siteId?: number;
		/** The manager's details. */
		reportsTo?: {
			/** The manager's employee ID (the email of the manager or a custom field containing the ID). */
			id: string;
			/** The manager's first name. */
			firstName?: string;
			/** The manager's surname. */
			surname?: string;
			/** The manager's email address. */
			email?: string;
			/** The manager's display name. */
			displayName?: string;
		};
		customColumns?: Record<string, HiBobJsonValue>;
	};
	'work.delete': {
		/** Employee ID. */
		id: string;
		/** The entry ID to delete */
		entry_id: number;
	};
	'work.list': {
		/** Employee backend-id. */
		id: string;
		/** By default (false), archived columns are excluded from the response. When set to true, archived columns are included. */
		includeArchived?: boolean;
	};
	'work.listForEmployees': {
		/** Specifies the number of table entries to include on each page of the results. */
		limit?: number;
		/** A marker representing the first item on the next page to read. Make sure to URL encode this value before you send it as a query parameter. To learn more, see <a href="https://apidocs.hibob.com/docs/pagination" target=”_blank”>Pagination in Bob's API</a>. */
		cursor?: string;
		/** Comma separated list of employee ids. Maximum employees per request: 200. If this parameter is not passed, the API will return table entries for all the employees for which the service user has the permission for. */
		employeeIds?: string;
		/** By default (false), archived columns are excluded from the response. When set to true, archived columns are included. */
		includeArchived?: boolean;
	};
	'work.update': {
		/** The ID of the employee you are updating. This can be the Employee ID from the URL in the user interface or the id field returned when retrieving an employee's data. */
		id: string;
		/** The ID of the entry in the work table which you are updating. To obtain the work entry use the GET /people/{id}/work endpoint. */
		entry_id: number;
		/** The reason for this change. */
		reason?: string;
		/** The date this entry becomes effective. This is a mandatory field for a work entry. */
		effectiveDate: string;
		/** The job title of the employee for this work entry. This field should contain the ID of the job title entry from the job title list. */
		title?: string;
		/** The department the employee belonged to for this work entry. This field should contain the ID of the department entry in department list. */
		department?: string;
		/** The site of the employee. This is a mandatory field for a work entry (you must pass either the site or the siteId). */
		site?: string;
		/** The id of the site of the employee. This is a mandatory field for a work entry (you must pass either the site or the siteId). */
		siteId?: number;
		/** The manager's details. */
		reportsTo?: {
			/** The manager's employee ID (the email of the manager or a custom field containing the ID). */
			id: string;
			/** The manager's first name. */
			firstName?: string;
			/** The manager's surname. */
			surname?: string;
			/** The manager's email address. */
			email?: string;
			/** The manager's display name. */
			displayName?: string;
		};
		customColumns?: Record<string, HiBobJsonValue>;
	};
	'workLocations.search': {
		/** Identifier of the parent employer whose work locations to search. */
		employerId: string;
		/** Field IDs to include in each result item. When omitted, all available fields are returned. Discover the authoritative field catalog (including custom fields) via the work-location metadata search endpoint; out-of-the-box field IDs are also listed as keys on the `WorkLocation` response schema. */
		fields?: Array<string> | null;
		/** Filters to apply within the employer's work locations. An empty list returns every work location of the employer the caller has permission to view. */
		filters: Array<HiBobWorkLocationFilterInput>;
		/** Maximum number of items per page (allowed range 1–200). Defaults to 50. */
		limit?: number | null;
		/** Opaque cursor from a previous response's `response_metadata.next_cursor`. Omit on the first request. */
		cursor?: string | null;
	};
	'workLocations.searchMetadata': {
		/** Object properties to fetch. When empty, only `id` is returned. */
		objectProperties?: Array<string> | null;
		/** Field-selection options. When omitted, the response does not include the `fields` array. */
		fields?: HiBobMetadataFieldsSelectorInput | null;
	};
};

export type HiBobOperationOutputs = {
	'actualPayments.search': HiBobActualPaymentsSearchResponse;
	'adjustments.create': {
		/** HiBob accepted the call; it answered with no body. */
		success: true;
	};
	'applicationFormAnswers.search': HiBobApplicationFormAnswerSearchResponse;
	'applications.search': HiBobApplicationSearchResponse;
	'avatars.get': {
		/** HiBob accepted the call; it answered with no body. */
		success: true;
	};
	'avatars.getByEmail': {
		/** HiBob accepted the call; it answered with no body. */
		success: true;
	};
	'avatars.update': {
		/** HiBob accepted the call; it answered with no body. */
		success: true;
	};
	'balance.list': HiBobBalanceResult;
	'bankAccounts.create': {
		/** HiBob accepted the call; it answered with no body. */
		success: true;
	};
	'bankAccounts.delete': {
		/** HiBob accepted the call; it answered with no body. */
		success: true;
	};
	'bankAccounts.list': HiBobBankAccountsEntries;
	'bankAccounts.update': {
		/** HiBob accepted the call; it answered with no body. */
		success: true;
	};
	'candidateEducations.search': HiBobCandidateEducationSearchResponse;
	'candidateExperiences.search': HiBobCandidateExperienceSearchResponse;
	'candidateLanguages.search': HiBobCandidateLanguageSearchResponse;
	'candidateProfessionalAssociationsMemberships.search': HiBobCandidateProfessionalAssociationsMembershipsSearchResponse;
	'candidateQualificationsLicenses.search': HiBobCandidateQualificationsLicensesSearchResponse;
	'candidateSkills.search': HiBobCandidateSkillsSearchResponse;
	'candidateVolunteerExperiences.search': HiBobCandidateVolunteerExperienceSearchResponse;
	'candidates.search': HiBobCandidateSearchResponse;
	'changes.list': HiBobTimeOffChangesResponse;
	'clockIn.create': HiBobEntryIdResponse;
	'clockOut.update': HiBobEntryIdResponse;
	'companyPeopleEmployeeTables.listMetadataMetadata': HiBobEmployeeTableMetadata;
	'companyReports.downloadDownload':
		| string
		| {
				/** HiBob accepted the call; it answered with no body. */ success: true;
		  };
	'confidential.create': HiBobDocUploadResponse;
	'confidential.delete': {
		/** HiBob accepted the call; it answered with no body. */
		success: true;
	};
	'custom.create': HiBobDocUploadResponse;
	'customTables.create': {
		/** HiBob accepted the call; it answered with no body. */
		success: true;
	};
	'customTables.delete': {
		/** HiBob accepted the call; it answered with no body. */
		success: true;
	};
	'customTables.get': HiBobCustomTableEntriesList;
	'customTables.listForEmployees': HiBobBulkCustomTableResponse;
	'customTables.listMetadata': HiBobCustomTableMetadataList;
	'customTables.update': {
		/** HiBob accepted the call; it answered with no body. */
		success: true;
	};
	'dailyBreakdown.search': HiBobDailyBreakdownSearchResponse;
	'deduction.create': HiBobDeductionEntryIdResponse;
	'deduction.delete': {
		/** HiBob accepted the call; it answered with no body. */
		success: true;
	};
	'deduction.listForEmployees': HiBobBulkDeductionTableResponse;
	'deduction.update': {
		/** HiBob accepted the call; it answered with no body. */
		success: true;
	};
	'dependents.create': HiBobDependentEntryIdResponse;
	'dependents.delete': {
		/** HiBob accepted the call; it answered with no body. */
		success: true;
	};
	'dependents.listForEmployees': HiBobBulkDependentsTableResponse;
	'dependents.update': {
		/** HiBob accepted the call; it answered with no body. */
		success: true;
	};
	'docs.getPeople': HiBobEmployeeDocumentResponse;
	'docsPeopleConfidential.createUpload': {
		/** HiBob accepted the call; it answered with no body. */
		success: true;
	};
	'docsPeopleFolders.createUpload': {
		/** HiBob accepted the call; it answered with no body. */
		success: true;
	};
	'employeeFields.create': HiBobFieldId923e2ffcb8;
	'employeeFields.delete': {
		/** HiBob accepted the call; it answered with no body. */
		success: true;
	};
	'employeeFields.list': HiBobFields;
	'employeeFields.update': {
		/** HiBob accepted the call; it answered with no body. */
		success: true;
	};
	'employeeTables.listMetadata': HiBobEmployeeTableMetadataList;
	'employees.invite': {
		/** HiBob accepted the call; it answered with no body. */
		success: true;
	};
	'employees.revokeAccess': {
		/** HiBob accepted the call; it answered with no body. */
		success: true;
	};
	'employees.search': HiBobSearchEmployeeCalendarsOutputE186b1f3e6;
	'employees.setStartDate': {
		/** HiBob accepted the call; it answered with no body. */
		success: true;
	};
	'employees.terminate': {
		/** HiBob accepted the call; it answered with no body. */
		success: true;
	};
	'employers.search': HiBobSearchEmployersOutput2355e4edbc;
	'employers.searchMetadata': HiBobSearchMetadataOutputA3eda3c3f8;
	'employment.create': {
		/** HiBob accepted the call; it answered with no body. */
		success: true;
	};
	'employment.delete': {
		/** HiBob accepted the call; it answered with no body. */
		success: true;
	};
	'employment.list': HiBobEmploymentEntries;
	'employment.listForEmployees': HiBobBulkEmploymentTableResponse;
	'employment.update': {
		/** HiBob accepted the call; it answered with no body. */
		success: true;
	};
	'entitlement.create': HiBobEntitlementEntryIdResponse;
	'entitlement.delete': {
		/** HiBob accepted the call; it answered with no body. */
		success: true;
	};
	'entitlement.listForEmployees': HiBobBulkEntitlementTableResponse;
	'entitlement.update': {
		/** HiBob accepted the call; it answered with no body. */
		success: true;
	};
	'entries.create': HiBobEntryIdsResponse;
	'entries.delete': {
		/** HiBob accepted the call; it answered with no body. */
		success: true;
	};
	'entries.search': HiBobEntrySearchResponse;
	'entries.update': {
		/** HiBob accepted the call; it answered with no body. */
		success: true;
	};
	'equities.create': {
		/** HiBob accepted the call; it answered with no body. */
		success: true;
	};
	'equities.delete': {
		/** HiBob accepted the call; it answered with no body. */
		success: true;
	};
	'equities.list': HiBobEquityEntries;
	'equities.listForEmployees': HiBobBulkEquitiesTableResponse;
	'equities.update': {
		/** HiBob accepted the call; it answered with no body. */
		success: true;
	};
	'evaluationScorecardTemplates.search': HiBobEvaluationScorecardTemplateSearchResponse;
	'evaluations.search': HiBobEvaluationSearchResponse;
	'events.search': HiBobSearchCalendarEventsOutputD3d58d13a1;
	'folders.delete': {
		/** HiBob accepted the call; it answered with no body. */
		success: true;
	};
	'folders.listMetadata': HiBobFoldersMetadata;
	'goalCycles.listMetadata': {
		items?: Array<HiBobMetadataObjectFc90a125c5> | null;
	};
	'goalCycles.search': HiBobSearchResponseCycles;
	'goalTypes.listMetadata': {
		items?: Array<HiBobMetadataObjectFc90a125c5> | null;
	};
	'goalTypes.search': HiBobSearchResponseGoalsType;
	'goals.create': {
		/** Array of created goal IDs */
		goalIds?: Array<number> | null;
	};
	'goals.delete': {
		/** HiBob accepted the call; it answered with no body. */
		success: true;
	};
	'goals.listMetadata': {
		items?: Array<HiBobMetadataObjectFc90a125c5> | null;
	};
	'goals.search': HiBobSearchResponseGoals;
	'goals.update': {
		success?: boolean | null;
		goalId?: number | null;
	};
	'goals.updateStatus': {
		success?: boolean | null;
		goalId?: number | null;
		status?: string | null;
	};
	'history.list': HiBobEmployeesPayrollData;
	'import.create': HiBobImportAttendanceResponse;
	'interviews.search': HiBobInterviewSearchResponse;
	'jobAds.get': HiBobJobAd;
	'jobAds.search': HiBobJobAds;
	'jobFamilies.list': HiBobJobFamiliesResponse;
	'jobFamilies.listMetadata': HiBobObjectsMetadataResponse;
	'jobFamilyGroups.list': HiBobJobFamilyGroupsResponse;
	'jobFamilyGroups.listMetadata': HiBobObjectsMetadataResponse;
	'jobOpenings.search': HiBobJobOpeningSearchResponse;
	'jobProfiles.listMetadata': HiBobObjectsMetadataResponse;
	'jobProfiles.search': HiBobJobProfilesResponse;
	'jobRoles.list': HiBobJobRolesResponse;
	'jobRoles.listMetadata': HiBobObjectsMetadataResponse;
	'keyResults.create': {
		/** Array of created key result IDs */
		keyResultIds?: Array<number> | null;
	};
	'keyResults.delete': {
		/** HiBob accepted the call; it answered with no body. */
		success: true;
	};
	'keyResults.listMetadata': {
		items?: Array<HiBobMetadataObjectFc90a125c5> | null;
	};
	'keyResults.search': HiBobSearchResponseKeyResult;
	'keyResults.update': {
		/** Whether the overall update was successful */
		success?: boolean | null;
		/** The ID of the goal containing the key results */
		goalId?: number | null;
		/** Array of individual update results */
		results?: Array<{
			/** The ID of the key result */
			keyResultId?: number | null;
			/** Whether this specific key result update was successful */
			success?: boolean | null;
			/** Error message if update failed */
			error?: string | null;
		}> | null;
	};
	'keyResults.updateProgress': {
		/** Whether the update was successful */
		success?: boolean | null;
		/** The ID of the goal containing the key results */
		goalId?: number | null;
		/** Array of updated key results with their new values */
		updatedKeyResults?: Array<{
			keyResultId?: number | null;
			currentValue?: (number | boolean) | null;
		}> | null;
	};
	'lifecycle.list': HiBobLifeCycleEntries;
	'lifecycle.listForEmployees': HiBobBulkLifecycleTableResponse;
	'namedLists.create': HiBobFlatListItemId;
	'namedLists.delete': {
		/** HiBob accepted the call; it answered with no body. */
		success: true;
	};
	'namedLists.get': HiBobList;
	'namedLists.list': HiBobLists;
	'namedLists.update': {
		/** HiBob accepted the call; it answered with no body. */
		success: true;
	};
	'names.list': HiBobPolicyNames;
	'offers.search': HiBobOfferSearchResponse;
	'outtoday.list': HiBobTimeOffOutTodayResponse;
	'people.create': HiBobEmployeeResponseMachineFormat;
	'people.get': HiBobEmployees;
	'people.search': HiBobEmployees;
	'people.update': {
		/** HiBob accepted the call; it answered with no body. */
		success: true;
	};
	'people.updateEmail': {
		/** HiBob accepted the call; it answered with no body. */
		success: true;
	};
	'peopleCustomTables.listMetadataMetadata': HiBobCustomTableMetadata;
	'policies.list': HiBobPolicy;
	'policyTypes.get': HiBobPolicyType;
	'policyTypes.list': HiBobPolicyTypes;
	'position.list': HiBobObjectsMetadata;
	'position.search': HiBobPositionEntries;
	'positionBudget.create': HiBobPublicPositionBudgetCreateResponse;
	'positionBudget.listMetadata': HiBobObjectsMetadata;
	'positionBudget.search': HiBobPositionBudgetResponse;
	'positionBudget.update': {
		/** HiBob accepted the call; it answered with no body. */
		success: true;
	};
	'positionOpenings.create': HiBobPositionWithOpeningResponse;
	'positionOpenings.delete': {
		/** HiBob accepted the call; it answered with no body. */
		success: true;
	};
	'positionOpenings.listMetadata': HiBobObjectsMetadata;
	'positionOpenings.search': HiBobPositionOpeningsResponse;
	'positionOpenings.update': {
		/** HiBob accepted the call; it answered with no body. */
		success: true;
	};
	'positions.cancel': {
		/** HiBob accepted the call; it answered with no body. */
		success: true;
	};
	'positions.create': HiBobPositionWithOpeningResponse;
	'positions.update': {
		/** HiBob accepted the call; it answered with no body. */
		success: true;
	};
	'proficiencyLevels.list': HiBobReadProficiencyLevelsOutput;
	'profiles.list': HiBobEmployeesProfiles;
	'projectClients.listMetadata': HiBobMetadataResponse1038f308c8;
	'projectClients.search': HiBobClientSearchResponse;
	'projectTasks.archive': {
		/** HiBob accepted the call; it answered with no body. */
		success: true;
	};
	'projectTasks.create': HiBobTaskCreateResponse;
	'projectTasks.listMetadata': HiBobMetadataResponse1038f308c8;
	'projectTasks.restore': {
		/** HiBob accepted the call; it answered with no body. */
		success: true;
	};
	'projectTasks.search': HiBobTaskSearchResponse;
	'projectTasks.update': {
		/** HiBob accepted the call; it answered with no body. */
		success: true;
	};
	'projects.archive': {
		/** HiBob accepted the call; it answered with no body. */
		success: true;
	};
	'projects.create': HiBobProjectCreateResponse;
	'projects.listMetadata': HiBobMetadataResponse1038f308c8;
	'projects.restore': {
		/** HiBob accepted the call; it answered with no body. */
		success: true;
	};
	'projects.search': HiBobProjectSearchResponse;
	'projects.update': {
		/** HiBob accepted the call; it answered with no body. */
		success: true;
	};
	'reasonCodes.create': {
		/** HiBob accepted the call; it answered with no body. */
		success: true;
	};
	'reasonCodes.list': HiBobReasonCodes;
	'reports.download': string;
	'reports.downloadAsync': {
		/** HiBob accepted the call; it answered with no body. */
		success: true;
	};
	'reports.list': HiBobReports;
	'requests.create': {
		/** HiBob accepted the call; it answered with no body. */
		success: true;
	};
	'requests.delete': {
		/** HiBob accepted the call; it answered with no body. */
		success: true;
	};
	'requests.get': HiBobGetTimeoffRequest;
	'rightToWork.create': HiBobRightToWorkEntryIdResponse;
	'rightToWork.delete': {
		/** HiBob accepted the call; it answered with no body. */
		success: true;
	};
	'rightToWork.listForEmployees': HiBobBulkRightToWorkTableResponse;
	'rightToWork.update': {
		/** HiBob accepted the call; it answered with no body. */
		success: true;
	};
	'salaries.create': {
		/** HiBob accepted the call; it answered with no body. */
		success: true;
	};
	'salaries.delete': {
		/** HiBob accepted the call; it answered with no body. */
		success: true;
	};
	'salaries.list': HiBobSalaryEntries;
	'salaries.listForEmployees': HiBobBulkSalariesTableResponse;
	'scheduleCancellation.create': {
		/** HiBob accepted the call; it answered with no body. */
		success: true;
	};
	'shared.create': HiBobDocUploadResponse;
	'shared.delete': {
		/** HiBob accepted the call; it answered with no body. */
		success: true;
	};
	'skills.archive': HiBobArchiveSkillsOutput;
	'skills.create': HiBobCreateSkillsOutput;
	'skills.search': HiBobSearchSkillsOutput6797684dc1;
	'skills.update': HiBobUpdateSkillsOutput;
	'summaries.search': HiBobAttendanceSummarySearchResponse;
	'tasks.complete': {
		toDosUpdated?: number | null;
	};
	'tasks.list': HiBobTasks;
	'tasks.listByEmployee': HiBobTasks;
	'training.create': {
		/** HiBob accepted the call; it answered with no body. */
		success: true;
	};
	'training.delete': {
		/** HiBob accepted the call; it answered with no body. */
		success: true;
	};
	'training.list': HiBobTrainingEntries;
	'upload.create': HiBobDocID;
	'variable.create': HiBobVariableEntryIdResponse;
	'variable.delete': {
		/** HiBob accepted the call; it answered with no body. */
		success: true;
	};
	'variable.list': HiBobVariableEntries;
	'variable.listForEmployees': HiBobBulkVariableTableResponse;
	'variable.update': {
		/** HiBob accepted the call; it answered with no body. */
		success: true;
	};
	'whosout.list': HiBobTimeOffWhosoutResponse;
	'wizards.list': HiBobOnboardingWizards;
	'work.create': {
		/** HiBob accepted the call; it answered with no body. */
		success: true;
	};
	'work.delete': {
		/** HiBob accepted the call; it answered with no body. */
		success: true;
	};
	'work.list': HiBobWorkEntries;
	'work.listForEmployees': HiBobBulkWorkTableResponse;
	'work.update': {
		/** HiBob accepted the call; it answered with no body. */
		success: true;
	};
	'workLocations.search': HiBobSearchWorkLocationsOutput18145f143d;
	'workLocations.searchMetadata': HiBobSearchMetadataOutputA3eda3c3f8;
};
