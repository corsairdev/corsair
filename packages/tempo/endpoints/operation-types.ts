// Generated from Tempo's OpenAPI spec (https://apidocs.tempo.io/tempo-openapi.yaml,
// fetched 2026-12-11); tempo-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every declared field optional and nullable. Zod preserves additional
// response fields at runtime. Regenerate rather than edit.

export type TempoJsonValue =
	| null
	| boolean
	| number
	| string
	| TempoJsonValue[]
	| { [key: string]: TempoJsonValue | undefined };

export const TEMPO_OPERATION_IDS = [
	'accountCategories.create',
	'accountCategories.delete',
	'accountCategories.get',
	'accountCategories.list',
	'accountCategories.update',
	'accountCategoryTypes.list',
	'accountLinks.create',
	'accountLinks.delete',
	'accountLinks.get',
	'accountLinks.listByProject',
	'accountLinks.setDefault',
	'accounts.create',
	'accounts.delete',
	'accounts.get',
	'accounts.list',
	'accounts.listLinks',
	'accounts.search',
	'accounts.update',
	'auditEvents.search',
	'customers.create',
	'customers.customerAccounts',
	'customers.delete',
	'customers.get',
	'customers.list',
	'customers.search',
	'customers.update',
	'globalConfigurations.list',
	'holidaySchemes.assignMembers',
	'holidaySchemes.create',
	'holidaySchemes.delete',
	'holidaySchemes.get',
	'holidaySchemes.holidayScheme',
	'holidaySchemes.list',
	'holidaySchemes.listMembers',
	'holidaySchemes.searchMembers',
	'holidaySchemes.setDefault',
	'holidaySchemes.update',
	'holidays.create',
	'holidays.delete',
	'holidays.get',
	'holidays.list',
	'holidays.listByScheme',
	'holidays.update',
	'periods.list',
	'permissionRoles.create',
	'permissionRoles.delete',
	'permissionRoles.get',
	'permissionRoles.globalPermissionRoles',
	'permissionRoles.list',
	'permissionRoles.update',
	'programs.create',
	'programs.delete',
	'programs.get',
	'programs.list',
	'programs.listTeams',
	'programs.update',
	'roles.create',
	'roles.defaultRole',
	'roles.delete',
	'roles.get',
	'roles.list',
	'roles.update',
	'skillAssignments.createMany',
	'skillAssignments.delete',
	'skillAssignments.get',
	'skillAssignments.replace',
	'skillAssignments.search',
	'skills.create',
	'skills.delete',
	'skills.get',
	'skills.list',
	'skills.update',
	'subscriptions.delete',
	'subscriptions.get',
	'subscriptions.list',
	'subscriptions.refresh',
	'teamLinks.create',
	'teamLinks.delete',
	'teamLinks.get',
	'teamLinks.listByProject',
	'teamMemberships.create',
	'teamMemberships.delete',
	'teamMemberships.get',
	'teamMemberships.listByTeam',
	'teamMemberships.search',
	'teamMemberships.update',
	'teams.create',
	'teams.delete',
	'teams.get',
	'teams.list',
	'teams.listLinks',
	'teams.listMembers',
	'teams.update',
	'timesheetApprovals.approve',
	'timesheetApprovals.list',
	'timesheetApprovals.listByTeam',
	'timesheetApprovals.listByUser',
	'timesheetApprovals.recall',
	'timesheetApprovals.reject',
	'timesheetApprovals.reopen',
	'timesheetApprovals.search',
	'timesheetApprovals.submit',
	'timesheetApprovals.timesheetReviewersForUser',
	'userSchedules.get',
	'userSchedules.list',
	'workAttributes.create',
	'workAttributes.delete',
	'workAttributes.get',
	'workAttributes.list',
	'workAttributes.update',
	'workloadSchemes.assignMembers',
	'workloadSchemes.create',
	'workloadSchemes.delete',
	'workloadSchemes.get',
	'workloadSchemes.list',
	'workloadSchemes.listMembers',
	'workloadSchemes.searchMembers',
	'workloadSchemes.setDefault',
	'workloadSchemes.update',
	'workloadSchemes.workloadSchemeById',
	'worklogAttributeValues.createMany',
	'worklogAttributeValues.search',
	'worklogs.create',
	'worklogs.createMany',
	'worklogs.delete',
	'worklogs.get',
	'worklogs.list',
	'worklogs.listByAccount',
	'worklogs.listByIssue',
	'worklogs.listByProject',
	'worklogs.listByTeam',
	'worklogs.listByUser',
	'worklogs.mapJiraIds',
	'worklogs.mapTempoIds',
	'worklogs.search',
	'worklogs.update',
	'worklogs.workAttributeValueForWorklog',
	'worklogs.workAttributeValuesForWorklog',
] as const;

export type TempoOperationId = (typeof TEMPO_OPERATION_IDS)[number];

/** List of assignees to fetch skill assignments for */
export type TempoAssigneeIdentifierInput = {
	/** A set of characters that uniquely identify a resource */
	assigneeId: string;
	/** A string that identify the resource type */
	assigneeType: 'USER' | 'GENERIC';
};

/** The list of work attribute of this `Worklog` */
export type TempoBulkWorkAttributeValueInputInput = {
	/** The key of the `WorkAttributeValue` */
	key: string;
	/** The value of the `WorkAttributeValue` */
	value?: string;
};

export type TempoBulkWorklogInputInput = {
	/** The list of work attribute of this `Worklog` */
	attributes?: Array<TempoBulkWorkAttributeValueInputInput>;
	/** The Account id of the user author */
	authorAccountId: string;
	/** The amount of seconds billable */
	billableSeconds?: number;
	/** The description of the `Worklog` */
	description?: string;
	/** The start date of the `Worklog` */
	startDate: string;
	/** The start time of the `Worklog` */
	startTime?: string;
	/** The total amount of time spent in seconds` */
	timeSpentSeconds: number;
};

/** Order results by the specified criteria. If no order is specified, results will by default be ordered by START_DATE_TIME(ASC) and ID(ASC) */
export type TempoSearchOrderBeanInput = {
	/** Order results by the specified field */
	field: 'ID' | 'START_DATE_TIME' | 'UPDATED';
	/** Order results by the specified order. `ASC` for smallest to largest, and `DESC` for largest to smallest */
	order: 'ASC' | 'DESC';
};

/** The list of work attribute of this `Worklog` */
export type TempoWorkAttributeValueInputInput = {
	/** The key of the `WorkAttributeValue` */
	key: string;
	/** The value of the `WorkAttributeValue` */
	value?: string;
};

export type TempoWorkAttributeValuesInputInput = {
	/** The list of work attribute */
	attributeValues: Array<TempoWorkAttributeValueInputInput>;
	/** The worklog id in tempo app` */
	tempoWorklogId: number;
};

/** The list of days and their required hours in the workload scheme. This list must be unique and contains all weekdays [Monday, Tuesday, Wednesday, Thursday, Friday, Saturday, Sunday] */
export type TempoWorkloadSchemeDayInputInput = {
	/** The day of the week */
	day:
		| 'MONDAY'
		| 'TUESDAY'
		| 'WEDNESDAY'
		| 'THURSDAY'
		| 'FRIDAY'
		| 'SATURDAY'
		| 'SUNDAY';
	/** The number of seconds required to be worked */
	requiredSeconds: number;
};

export type TempoAccount = {
	category?: TempoCategory | null;
	contact?: TempoContact | null;
	customer?: TempoCustomer | null;
	/** Is the `Account` a global account or not */
	global?: boolean | null;
	/** The id of the `Account` */
	id?: number | null;
	/** The key of the `Account` */
	key?: string | null;
	lead?: TempoAccountUser | null;
	links?: TempoSelf | null;
	/** The estimated budget for the month */
	monthlyBudget?: number | null;
	/** The name of the `Account` */
	name?: string | null;
	/** A permanent link to this resource */
	self?: string | null;
	/** The status of the `Account` */
	status?: string | null;
};

export type TempoAccountLink = {
	account?: TempoSelf | null;
	/** If the `AccountLink` is the default for the scope */
	default?: boolean | null;
	/** The id of the `AccountLink` */
	id?: number | null;
	scope?: TempoAccountLinkScope | null;
	/** A permanent link to this resource */
	self?: string | null;
};

export type TempoAccountLinkResults = {
	metadata?: TempoResultsMetadata | null;
	results?: Array<TempoAccountLink> | null;
	/** A permanent link to this resource */
	self?: string | null;
};

/** Link to the scope of the `AccountLink` */
export type TempoAccountLinkScope = {
	/** The id of the `AccountLinkScope` */
	id?: number | null;
	/** A permanent link to this resource */
	self?: string | null;
	/** The type of the `AccountLinkScope` */
	type?: string | null;
};

/** The lead of the `Account` */
export type TempoAccountUser = {
	/** A unique identifier of the user in Jira */
	accountId?: string | null;
	/** A permanent link to this resource */
	self?: string | null;
};

export type TempoActiveMemberships = {
	active?: TempoMembership | null;
	/** A permanent link to this resource */
	self?: string | null;
};

/** Changes in each field of the entity */
export type TempoAuditLogChangeBean = {
	/** Name of the field that changed within the entity */
	field?: string | null;
	/** New value of the field */
	new?: string | null;
	/** Previous value of the field */
	previous?: string | null;
};

export type TempoAuditLogEvent = {
	/** The action performed on the entity being audited */
	action?: string | null;
	/** Author who performed the action on the entity */
	author?: string | null;
	/** Changes in each field of the entity */
	changes?: Array<TempoAuditLogChangeBean> | null;
	/** Identifier of the entity being audited */
	entityId?: string | null;
	/** The type of the entity being audited */
	entityType?: string | null;
	/** The identifier of the parent entity associated with the audited entity */
	parentId?: string | null;
	/** Timestamp of the audit log event in ISO 8601 format (UTC timezone) */
	timestamp?: string | null;
	/** The 'worker' of a worklog or the 'assignee' of a plan. Returned only for 'worklog' and 'allocation' entity types */
	worker?: string | null;
};

/** The category of the `Account` */
export type TempoCategory = {
	/** The id of the `Category` */
	id?: number | null;
	/** The key of the `Category` */
	key?: string | null;
	/** The name of the `Category` */
	name?: string | null;
	/** A permanent link to this resource */
	self?: string | null;
	type?: TempoCategoryType | null;
};

export type TempoCategoryResults = {
	metadata?: TempoResultsMetadata | null;
	results?: Array<TempoCategory> | null;
	/** A permanent link to this resource */
	self?: string | null;
};

/** The type of the `Category` */
export type TempoCategoryType = {
	/** The name of the `CategoryType` */
	name?: string | null;
};

export type TempoCategoryTypeResults = {
	metadata?: TempoResultsMetadata | null;
	results?: Array<TempoCategoryType> | null;
	/** A permanent link to this resource */
	self?: string | null;
};

/** The contact of the `Account` */
export type TempoContact = TempoUserContact | TempoExternalContact;

export type TempoCustomer = {
	/** The id of the `Customer` */
	id?: number | null;
	/** The key of the `Customer` */
	key?: string | null;
	/** The name of the `Customer` */
	name?: string | null;
	/** A permanent link to this resource */
	self?: string | null;
};

export type TempoDaySchedule = {
	/** The date of the schedule */
	date?: string | null;
	holiday?: TempoHoliday | null;
	/** The amount of seconds required in this schedule */
	requiredSeconds?: number | null;
	/** The type of schedule. */
	type?: string | null;
};

export type TempoDayScheduleResults = {
	metadata?: TempoResultsMetadata | null;
	results?: Array<TempoDaySchedule> | null;
	/** A permanent link to this resource */
	self?: string | null;
};

/** List of permission role access entity */
export type TempoEntity = {
	id?: number | null;
	self?: string | null;
};

export type TempoExternalContact = {
	/** Full name of the external contact */
	displayName?: string | null;
	type?: string | null;
};

export type TempoGlobalConfiguration = {
	/** Boolean to inform if it is possible to login on closed account */
	allowLoggingOnClosedAccount?: boolean | null;
	/** Shows if Timesheet approval periods are weekly or monthly. */
	approvalPeriod?: string | null;
	/** Shows the start day. 1 is monday, 7 is sunday. */
	approvalWeekStart?: number | null;
	/** The max hours a user can work */
	maxHoursPerDayPerUser?: number | null;
	/** Shows how many days you can track time into the future. */
	numberOfDaysAllowedIntoFuture?: number | null;
	/** Boolean to inform if planning approval is enabled */
	planApprovalEnabled?: boolean | null;
	/** Shows if remaining estimate is required when tracking time. */
	remainingEstimateOptional?: boolean | null;
	/** Boolean to inform if start and end times should be used for logging time */
	startAndEndTimesEnabled?: boolean | null;
	/** Boolean to inform if start and end times should be used for planning time */
	startAndEndTimesForPlanningEnabled?: boolean | null;
	/** 1 is monday, 7 is sunday */
	weekStart?: number | null;
	/** Shows if description is required when tracking time. */
	worklogDescriptionOptional?: boolean | null;
};

/** The holiday linked to this schedule */
export type TempoHoliday = {
	/** The date of the `Holiday` */
	date?: string | null;
	/** The description of the `Holiday` */
	description?: string | null;
	/** The duration in seconds of the `Holiday` */
	durationSeconds?: number | null;
	/** The id of the `Holiday` */
	id?: number | null;
	/** The name of the `Holiday` */
	name?: string | null;
	/** The id of the `Holiday Scheme` */
	schemeId?: number | null;
	/** A permanent link to this resource */
	self?: string | null;
	/** The type of the `Holiday` */
	type?: string | null;
};

export type TempoHolidayResults = {
	metadata?: TempoResultsMetadata | null;
	results?: Array<TempoHoliday> | null;
	/** A permanent link to this resource */
	self?: string | null;
};

export type TempoHolidayScheme = {
	/** Boolean to define if this is the default scheme */
	defaultScheme?: boolean | null;
	/** The description of the `Holiday Scheme` */
	description?: string | null;
	/** The id of the `Holiday Scheme` */
	id?: number | null;
	/** The amount of people working under this `Holiday Scheme` */
	memberCount?: number | null;
	/** The name of the `Holiday Scheme` */
	name?: string | null;
	/** A permanent link to this resource */
	self?: string | null;
};

export type TempoHolidaySchemeMemberResult = {
	member?: TempoUser | null;
	/** The id of the `HolidayScheme` */
	schemeId?: number | null;
};

export type TempoHolidaySchemeResults = {
	metadata?: TempoResultsMetadata | null;
	results?: Array<TempoHolidayScheme> | null;
	/** A permanent link to this resource */
	self?: string | null;
};

/** The Issue associated to this worklog */
export type TempoIssue = {
	/** The id of the issue */
	id?: number | null;
	/** A permanent link to this resource */
	self?: string | null;
};

export type TempoMemberMemberships = {
	member?: TempoUser | null;
	memberships?: TempoActiveMemberships | null;
	team?: TempoSelf | null;
};

export type TempoMembership = {
	/** The commitment of the `Membership` */
	commitmentPercent?: number | null;
	/** The start date of the `Membership` */
	from?: string | null;
	/** The id of the `Membership` */
	id?: number | null;
	/** Inclusive end date of the `Membership`. */
	inclusiveTo?: string | null;
	member?: TempoSelf | null;
	role?: TempoRoleReference | null;
	/** A permanent link to this resource */
	self?: string | null;
	team?: TempoSelf | null;
	/** Exclusive end date of the `Membership. This is the day after the last day of the `Membership`. In our API, end dates of date ranges are inclusive except for the team membership `to` date. This was mistakenly introduced like this and we need to keep it like this for backward compatibility.… */
	to?: string | null;
};

export type TempoPageableAccount = {
	metadata?: TempoPageableMetadata | null;
	results?: Array<TempoAccount> | null;
	/** A permanent link to this resource */
	self?: string | null;
};

export type TempoPageableAccountLink = {
	metadata?: TempoPageableMetadata | null;
	results?: Array<TempoAccountLink> | null;
	/** A permanent link to this resource */
	self?: string | null;
};

export type TempoPageableAuditLogEvent = {
	metadata?: TempoPageableResponseMetadata | null;
	results?: Array<TempoAuditLogEvent> | null;
	/** A permanent link to this resource */
	self?: string | null;
};

export type TempoPageableCustomer = {
	metadata?: TempoPageableMetadata | null;
	results?: Array<TempoCustomer> | null;
	/** A permanent link to this resource */
	self?: string | null;
};

export type TempoPageableHolidaySchemeMemberSearch = {
	metadata?: TempoPageableMetadataBeanWithoutLinks | null;
	results?: Array<TempoHolidaySchemeMemberResult> | null;
};

export type TempoPageableMemberMemberships = {
	metadata?: TempoPageableMetadata | null;
	results?: Array<TempoMemberMemberships> | null;
	/** A permanent link to this resource */
	self?: string | null;
};

export type TempoPageableMetadata = {
	/** The number of results returned on this page */
	count?: number | null;
	/** Maximum number of results on each page */
	limit?: number | null;
	/** A link to the next page of results, if applicable */
	next?: string | null;
	/** Number of skipped results */
	offset?: number | null;
	/** A link to the previous page of results, if applicable */
	previous?: string | null;
};

export type TempoPageableMetadataBeanWithoutLinks = {
	/** The number of results returned on this page */
	count?: number | null;
	/** Maximum number of results on each page */
	limit?: number | null;
	/** Number of skipped results */
	offset?: number | null;
};

export type TempoPageablePermissionRole = {
	metadata?: TempoPageableMetadata | null;
	results?: Array<TempoPermissionRole> | null;
	/** A permanent link to this resource */
	self?: string | null;
};

export type TempoPageableResponseMetadata = {
	/** The maximum number of items to return per page */
	limit?: number | null;
	/** The token for fetching the next page of results when more results are available. This field is not included in the response for the last page, indicating there are no more results */
	nextPageToken?: string | null;
	/** A link to the next page of results, if applicable */
	nextPageUrl?: string | null;
};

export type TempoPageableSkill = {
	metadata?: TempoPageableMetadata | null;
	results?: Array<TempoSkill> | null;
	/** A permanent link to this resource */
	self?: string | null;
};

export type TempoPageableSkillAssignment = {
	metadata?: TempoPageableMetadata | null;
	results?: Array<TempoSkillAssignment> | null;
	/** A permanent link to this resource */
	self?: string | null;
};

export type TempoPageableTeam = {
	metadata?: TempoPageableMetadata | null;
	results?: Array<TempoTeam> | null;
	/** A permanent link to this resource */
	self?: string | null;
};

export type TempoPageableTeamLink = {
	metadata?: TempoPageableMetadata | null;
	results?: Array<TempoTeamLink> | null;
	/** A permanent link to this resource */
	self?: string | null;
};

export type TempoPageableTimesheetApprovalLog = {
	metadata?: TempoPageableResponseMetadata | null;
	results?: Array<TempoTimesheetApprovalLog> | null;
	/** A permanent link to this resource */
	self?: string | null;
};

export type TempoPageableUser = {
	metadata?: TempoPageableMetadata | null;
	results?: Array<TempoUser> | null;
	/** A permanent link to this resource */
	self?: string | null;
};

export type TempoPageableWorkAttribute = {
	metadata?: TempoPageableMetadata | null;
	results?: Array<TempoWorkAttribute> | null;
	/** A permanent link to this resource */
	self?: string | null;
};

export type TempoPageableWorkloadScheme = {
	metadata?: TempoPageableMetadata | null;
	results?: Array<TempoWorkloadScheme> | null;
	/** A permanent link to this resource */
	self?: string | null;
};

export type TempoPageableWorkloadSchemeMemberSearch = {
	metadata?: TempoPageableMetadataBeanWithoutLinks | null;
	results?: Array<TempoWorkloadSchemeMemberResult> | null;
};

export type TempoPageableWorklog = {
	metadata?: TempoPageableMetadata | null;
	results?: Array<TempoWorklog> | null;
	/** A permanent link to this resource */
	self?: string | null;
};

export type TempoPageableWorklogIdMapper = {
	metadata?: TempoPageableMetadata | null;
	results?: Array<TempoWorklogIdMapper> | null;
	/** A permanent link to this resource */
	self?: string | null;
};

/** List of the roles permissions */
export type TempoPermission = {
	/** The key of the `Permission` */
	key?: string | null;
};

export type TempoPermissionRole = {
	/** List of permission role access entity */
	accessEntities?: Array<TempoEntity> | null;
	/** The type of the permission role which can be `TEAM` or `Global`. `GLOBAL` permission roles don't have entities. */
	accessType?: string | null;
	/** Editable roles are manually created with updatable members. */
	editable?: boolean | null;
	/** The id of the permission role */
	id?: number | null;
	/** The name of the permission role */
	name?: string | null;
	/** List of the roles permissions */
	permissions?: Array<TempoPermission> | null;
	/** List of users */
	permittedUsers?: Array<TempoUser> | null;
	/** A permanent link to this resource */
	self?: string | null;
};

export type TempoProgram = {
	/** The id of the `Program` */
	id?: number | null;
	manager?: TempoUser | null;
	/** The name of the `Program` */
	name?: string | null;
	/** A permanent link to this resource */
	self?: string | null;
	teams?: TempoSelfListTeamRef | null;
};

/** Link to the program of this Team */
export type TempoProgramReference = {
	/** The id of the `Program` */
	id?: number | null;
	/** The name of the `Program` */
	name?: string | null;
	/** A permanent link to this resource */
	self?: string | null;
};

export type TempoProgramResults = {
	metadata?: TempoResultsMetadata | null;
	results?: Array<TempoProgram> | null;
	/** A permanent link to this resource */
	self?: string | null;
};

export type TempoResultsMetadata = {
	/** The number of results returned */
	count?: number | null;
};

export type TempoRole = {
	/** Boolean value that informs if this is a default `Role` */
	default?: boolean | null;
	/** The id of the `Role` */
	id?: number | null;
	/** The name of the `Role` */
	name?: string | null;
	/** A permanent link to this resource */
	self?: string | null;
};

/** The role of the `Membership` */
export type TempoRoleReference = {
	/** The id of the `Role` */
	id?: number | null;
	/** The name of the `Role` */
	name?: string | null;
	/** A permanent link to this resource */
	self?: string | null;
};

export type TempoRoleResults = {
	metadata?: TempoResultsMetadata | null;
	results?: Array<TempoRole> | null;
	/** A permanent link to this resource */
	self?: string | null;
};

export type TempoSelf = {
	/** A permanent link to this resource */
	self?: string | null;
};

/** A permanent link to this resource */
export type TempoSelfApiBean = {
	/** A permanent link to this resource */
	self?: string | null;
};

/** The collection of links pointing to this Team */
export type TempoSelfLink = {
	/** A permanent link to this resource */
	self?: string | null;
};

/** A link to another Program */
export type TempoSelfListTeamRef = {
	/** A permanent link to this resource */
	self?: string | null;
	/** A group of links referencing this resource */
	values?: Array<TempoTeamRef> | null;
};

/** The list of work attribute of this `Worklog` */
export type TempoSelfListWorkAttributeValue = {
	/** A permanent link to this resource */
	self?: string | null;
	/** A group of links referencing this resource */
	values?: Array<TempoWorkAttributeValue> | null;
};

export type TempoSkill = {
	/** The id of the `Skill` */
	id?: number | null;
	/** The name of the `Skill` */
	name?: string | null;
	/** A permanent link to this resource */
	self?: string | null;
};

export type TempoSkillAssignment = {
	/** A set of characters that uniquely identify a resource */
	assigneeId?: string | null;
	/** The resource type */
	assigneeType?: string | null;
	/** A permanent link to this resource */
	self?: string | null;
	/** List of skills assigned to this resource */
	skills?: Array<TempoSkill> | null;
};

export type TempoSubscription = {
	/** Defines if the subscription is active */
	active?: boolean | null;
	/** The creation timestamp of the `Subscription` */
	createdAt?: string | null;
	/** The description of the `subscription` */
	description?: string | null;
	/** The event of the `subscription` */
	event?: string | null;
	/** The id of the `Subscription` */
	id?: string | null;
	/** The name of the `subscription` */
	name?: string | null;
	/** A permanent link to this resource */
	self?: string | null;
	/** The 128 char secret of the `subscription`, used to sign the `Tempo-Signature` header */
	sharedSecret?: string | null;
	/** The update timestamp of the `Subscription` */
	updatedAt?: string | null;
	/** The url of the `subscription` */
	url?: string | null;
};

export type TempoSubscriptionResults = {
	metadata?: TempoResultsMetadata | null;
	results?: Array<TempoSubscription> | null;
	/** A permanent link to this resource */
	self?: string | null;
};

export type TempoTeam = {
	/** Determine if this is an administrative team */
	administrative?: boolean | null;
	/** The id of the `Team` */
	id?: number | null;
	lead?: TempoTeamLead | null;
	links?: TempoSelfLink | null;
	members?: TempoTeamMembers | null;
	/** The Team's name */
	name?: string | null;
	permissions?: TempoSelf | null;
	program?: TempoProgramReference | null;
	/** Determine if this is a public team */
	public?: boolean | null;
	/** A permanent link to this resource */
	self?: string | null;
	/** The status of the `Team`. An `ARCHIVED` team and its data (e.g. memberships) cannot be edited. */
	status?: string | null;
	/** Brief description of the `Team` */
	summary?: string | null;
};

/** Reference to the Leader of the `Team` */
export type TempoTeamLead = {
	/** A unique identifier of the user in Jira */
	accountId?: string | null;
	/** A permanent link to this resource */
	self?: string | null;
};

export type TempoTeamLink = {
	/** The id of the `Team Link` */
	id?: number | null;
	scope?: TempoTeamLinkScope | null;
	/** A permanent link to this resource */
	self?: string | null;
	team?: TempoTeam | null;
};

export type TempoTeamLinkResults = {
	metadata?: TempoResultsMetadata | null;
	results?: Array<TempoTeamLink> | null;
	/** A permanent link to this resource */
	self?: string | null;
};

/** The team scope */
export type TempoTeamLinkScope = {
	/** The id of the `Team Link Scope` */
	id?: number | null;
	/** A permanent link to this resource */
	self?: string | null;
	/** The Team Link Type */
	type?: string | null;
};

/** The user member of the `Membership` */
export type TempoTeamMember = {
	/** A unique identifier of the user in Jira */
	accountId?: string | null;
	/** A permanent link to this resource */
	self?: string | null;
};

/** List of team members with their memberships. Only included when includeMemberships=true */
export type TempoTeamMemberSummary = {
	/** A unique identifier of the user in Jira */
	accountId?: string | null;
	/** List of memberships this user has within the team */
	memberships?: Array<TempoTeamMembershipSummary> | null;
	/** A permanent link to this user resource */
	self?: string | null;
};

/** The collection of members pointing to this Team */
export type TempoTeamMembers = {
	/** A permanent link to this resource */
	self?: string | null;
	/** List of team members with their memberships. Only included when includeMemberships=true */
	teamMembers?: Array<TempoTeamMemberSummary> | null;
};

export type TempoTeamMembership = {
	/** The commitment of the `Membership` */
	commitmentPercent?: number | null;
	/** The start date of the `Membership` */
	from?: string | null;
	/** The id of the `Membership` */
	id?: number | null;
	/** Inclusive end date of the `Membership`. */
	inclusiveTo?: string | null;
	member?: TempoTeamMember | null;
	role?: TempoRoleReference | null;
	/** A permanent link to this resource */
	self?: string | null;
	team?: TempoTeamRef | null;
	/** Exclusive end date of the `Membership. This is the day after the last day of the `Membership`. In our API, end dates of date ranges are inclusive except for the team membership `to` date. This was mistakenly introduced like this and we need to keep it like this for backward compatibility.… */
	to?: string | null;
};

export type TempoTeamMembershipResults = {
	metadata?: TempoResultsMetadata | null;
	results?: Array<TempoTeamMembership> | null;
	/** A permanent link to this resource */
	self?: string | null;
};

export type TempoTeamMembershipResultsPageable = {
	metadata?: TempoPageableMetadata | null;
	results?: Array<TempoTeamMembership> | null;
	/** A permanent link to this resource */
	self?: string | null;
};

/** List of memberships this user has within the team */
export type TempoTeamMembershipSummary = {
	/** The commitment of the `Membership` as a decimal value */
	commitment?: number | null;
	/** The end date of the `Membership` */
	endDate?: string | null;
	/** The id of the `Membership` */
	id?: number | null;
	role?: TempoRoleReference | null;
	/** The start date of the `Membership` */
	startDate?: string | null;
};

/** The Team of the `Membership` */
export type TempoTeamRef = {
	/** Id of the Team */
	id?: number | null;
	/** Name of the Team */
	name?: string | null;
	/** A permanent link to this resource */
	self?: string | null;
};

export type TempoTeamRefResults = {
	metadata?: TempoResultsMetadata | null;
	results?: Array<TempoTeamRef> | null;
	/** A permanent link to this resource */
	self?: string | null;
};

export type TempoTimesheetApproval = {
	actions?: TempoTimesheetApprovalAvailableActions | null;
	period?: TempoTimesheetApprovalPeriod | null;
	/** The mandatory seconds spent on this timesheet */
	requiredSeconds?: number | null;
	reviewer?: TempoTimesheetApprovalReviewer | null;
	/** A permanent link to this resource */
	self?: string | null;
	status?: TempoTimesheetApprovalStatus | null;
	/** The total seconds spent on this timesheet */
	timeSpentSeconds?: number | null;
	user?: TempoTimesheetApprovalUser | null;
	worklogs?: TempoSelfApiBean | null;
};

/** The person who is responsible for the current timesheet approval status */
export type TempoTimesheetApprovalActor = {
	/** A unique identifier of the user in Jira */
	accountId?: string | null;
	/** A permanent link to this resource */
	self?: string | null;
};

/** The Available actions to apply on this timesheet */
export type TempoTimesheetApprovalAvailableActions = {
	approve?: TempoSelfApiBean | null;
	recall?: TempoSelfApiBean | null;
	reject?: TempoSelfApiBean | null;
	reopen?: TempoSelfApiBean | null;
	submit?: TempoSelfApiBean | null;
};

export type TempoTimesheetApprovalLog = {
	period?: TempoTimesheetApprovalPeriod | null;
	reviewer?: TempoTimesheetApprovalReviewer | null;
	status?: TempoTimesheetApprovalStatus | null;
	user?: TempoTimesheetApprovalUser | null;
};

export type TempoTimesheetApprovalPeriod = {
	/** The period start date */
	from?: string | null;
	/** The period end date */
	to?: string | null;
};

export type TempoTimesheetApprovalPeriodsBean = {
	periods?: Array<TempoTimesheetApprovalPeriod> | null;
};

export type TempoTimesheetApprovalResults = {
	metadata?: TempoResultsMetadata | null;
	results?: Array<TempoTimesheetApproval> | null;
	/** A permanent link to this resource */
	self?: string | null;
};

/** The reviewer of this timesheet */
export type TempoTimesheetApprovalReviewer = {
	/** A unique identifier of the user in Jira */
	accountId?: string | null;
	/** A permanent link to this resource */
	self?: string | null;
};

/** The current status of this timesheet */
export type TempoTimesheetApprovalStatus = {
	actor?: TempoTimesheetApprovalActor | null;
	/** The comment to request timesheet approval */
	comment?: string | null;
	key?: string | null;
	/** The mandatory seconds spent on this timesheet */
	requiredSecondsAtSubmit?: number | null;
	/** The total seconds spent on this timesheet */
	timeSpentSecondsAtSubmit?: number | null;
	/** The last date time when this timesheet was modified */
	updatedAt?: string | null;
};

/** The user owner of this timesheet */
export type TempoTimesheetApprovalUser = {
	/** A unique identifier of the user in Jira */
	accountId?: string | null;
	/** A permanent link to this resource */
	self?: string | null;
};

/** The author of this `worklog` */
export type TempoUser = {
	/** A unique identifier of the user in Jira */
	accountId?: string | null;
	/** A permanent link to this resource */
	self?: string | null;
};

export type TempoUserContact = {
	/** A unique identifier of the user in Jira */
	accountId?: string | null;
	/** A permanent link to this resource */
	self?: string | null;
	type?: string | null;
};

export type TempoUserResults = {
	metadata?: TempoResultsMetadata | null;
	results?: Array<TempoUser> | null;
	/** A permanent link to this resource */
	self?: string | null;
};

export type TempoWorkAttribute = {
	/** The key of the `WorkAttribute` */
	key?: string | null;
	/** The name of the `WorkAttribute` */
	name?: string | null;
	/** Only relevant when type is `STATIC_LIST`. Each `STATIC_LIST` entry has an immutable `value` which is stored with the worklog, and a `name` that is shown in the UI. The `name` can be changed. */
	names?: Record<string, string> | null;
	/** Whether this `WorkAttribute` is required */
	required?: boolean | null;
	/** A permanent link to this resource */
	self?: string | null;
	/** The type of the `WorkAttribute` */
	type?: string | null;
	/** Only relevant when type is `STATIC_LIST`. These values are immutable. Their UI representation can be looked up in the `names` object below */
	values?: Array<string> | null;
};

export type TempoWorkAttributeValue = {
	/** The key of the `WorkAttributeValue` */
	key?: string | null;
	/** The value of the `WorkAttributeValue` */
	value?: string | null;
};

export type TempoWorkAttributeValueResults = {
	metadata?: TempoResultsMetadata | null;
	results?: Array<TempoWorkAttributeValue> | null;
	/** A permanent link to this resource */
	self?: string | null;
};

export type TempoWorkAttributeValuesByWorklog = {
	/** Id of the Worklog */
	tempoWorklogId?: number | null;
	/** List of the Work Attribute Values */
	workAttributeValues?: Array<TempoWorkAttributeValue> | null;
};

export type TempoWorkloadScheme = {
	/** The list of days and their required hours in this `WorkloadScheme` */
	days?: Array<TempoWorkloadSchemeDay> | null;
	/** If this is the default `WorkloadScheme` */
	defaultScheme?: boolean | null;
	/** The description `WorkloadScheme` */
	description?: string | null;
	/** The id of the `WorkloadScheme` */
	id?: number | null;
	/** The number of members in this `WorkloadScheme` */
	memberCount?: number | null;
	/** The name of the `WorkloadScheme` */
	name?: string | null;
	/** A permanent link to this resource */
	self?: string | null;
};

/** The list of days and their required hours in this `WorkloadScheme` */
export type TempoWorkloadSchemeDay = {
	/** The day of the week */
	day?: string | null;
	/** The number of seconds required to be worked */
	requiredSeconds?: number | null;
};

export type TempoWorkloadSchemeMemberResult = {
	member?: TempoUser | null;
	/** The id of the `WorkloadScheme` */
	schemeId?: number | null;
};

export type TempoWorklog = {
	attributes?: TempoSelfListWorkAttributeValue | null;
	author?: TempoUser | null;
	/** The amount of seconds billable */
	billableSeconds?: number | null;
	/** The date and time when this `Worklog` was created */
	createdAt?: string | null;
	/** The description of the `Worklog` */
	description?: string | null;
	issue?: TempoIssue | null;
	/** A permanent link to this resource */
	self?: string | null;
	/** The start date of the `Worklog` */
	startDate?: string | null;
	/** The start date and time combination of the `Worklog` in UTC. Conversion is done using the worker's browser timezone at the time of worklog creation, when available, otherwise the worker's Atlassian profile timezone is used. Note that if the worker's Atlassian profile timezone is hidden via… */
	startDateTimeUtc?: string | null;
	/** The start time of the `Worklog` */
	startTime?: string | null;
	/** The worklog Id in the tempo app */
	tempoWorklogId?: number | null;
	/** The total amount of time spent in seconds` */
	timeSpentSeconds?: number | null;
	/** The last date and time when this `Worklog` was updated */
	updatedAt?: string | null;
};

export type TempoWorklogIdMapper = {
	/** A unique identifier of the Worklog in Jira */
	jiraWorklogId?: number | null;
	/** A unique identifier of the Worklog in Tempo */
	tempoWorklogId?: number | null;
};

export type TempoOperationInputs = {
	'accountCategories.create': {
		/** A set of characters that uniquely identify the category */
		key: string;
		/** The name of the category */
		name: string;
		/** The type of the category */
		typeName?: 'BILLABLE' | 'CAPITALIZED' | 'INTERNAL' | 'OPERATIONAL';
	};
	'accountCategories.delete': {
		key: string;
	};
	'accountCategories.get': {
		key: string;
	};
	'accountCategories.list': {
		id?: number;
	};
	'accountCategories.update': {
		/** A set of characters that uniquely identify the category to be updated */
		key: string;
		/** The name of the category */
		name: string;
		/** The type of the category */
		typeName?: 'BILLABLE' | 'CAPITALIZED' | 'INTERNAL' | 'OPERATIONAL';
	};
	'accountCategoryTypes.list': Record<string, never>;
	'accountLinks.create': {
		/** A set of character that uniquely identify an `Account` */
		accountKey: string;
		/** An optional boolean to indicate if the account link is the default for the project */
		default?: boolean;
		/** The id of the scope */
		scopeId: number;
		/** The type of scope the `Account` is linked to */
		scopeType: 'PROJECT';
	};
	'accountLinks.delete': {
		/** An integer uniquely identifying the `AccountLink` */
		id: number;
	};
	'accountLinks.get': {
		/** An integer uniquely identifying the `AccountLink` */
		id: number;
	};
	'accountLinks.listByProject': {
		id: number;
		includeGlobalAccounts?: boolean;
	};
	'accountLinks.setDefault': {
		/** An integer uniquely identifying the `AccountLink` */
		id: number;
	};
	'accounts.create': {
		/** A set of characters that uniquely identify a category */
		categoryKey?: string;
		/** 'accountId' of the contact, if the contact is a registered Jira user */
		contactAccountId?: string;
		/** A set of characters that uniquely identify a customer */
		customerKey?: string;
		/** Name of the contact, if the contact is not a registered Jira user */
		externalContactName?: string;
		global?: boolean;
		/** A set of character that uniquely identify the account */
		key: string;
		/** 'accountId' of the lead on the account */
		leadAccountId: string;
		monthlyBudget?: number;
		/** Name of the account */
		name: string;
		/** The status of the account */
		status: 'CLOSED' | 'OPEN' | 'ARCHIVED';
	};
	'accounts.delete': {
		/** A set of character that uniquely identify the Account */
		key: string;
	};
	'accounts.get': {
		/** An integer uniquely identifies the Account */
		id: number;
	};
	'accounts.list': {
		/** Skip over a number of elements by specifying an offset value for the query */
		offset?: number;
		/** Limit the number of elements on the response */
		limit?: number;
	};
	'accounts.listLinks': {
		/** Skip over a number of elements by specifying an offset value for the query */
		offset?: number;
		/** Limit the number of elements on the response */
		limit?: number;
		/** A set of character that uniquely identify the Account */
		key: string;
	};
	'accounts.search': {
		/** Skip over a number of elements by specifying an offset value for the query */
		offset?: number;
		/** Limit the number of elements on the response */
		limit?: number;
		/** An optional boolean to indicate if the account should be global or not */
		global?: boolean;
		/** A list of `Account` ids */
		ids?: Array<number>;
		/** A list of `Account` keys */
		keys?: Array<string>;
		/** A list of `Account` statuses */
		statuses?: 'OPEN' | 'CLOSED' | 'ARCHIVED';
	};
	'accounts.update': {
		/** A set of character that uniquely identify the account to be updated */
		key: string;
		/** A set of characters that uniquely identify a category */
		categoryKey?: string;
		/** 'accountId' of the contact, if the contact is a registered Jira user */
		contactAccountId?: string;
		/** A set of characters that uniquely identify a customer */
		customerKey?: string;
		/** Name of the contact, if the contact is not a registered Jira user */
		externalContactName?: string;
		global?: boolean;
		/** 'accountId' of the lead on the account */
		leadAccountId: string;
		monthlyBudget?: number;
		/** Name of the account */
		name: string;
		/** The status of the account */
		status: 'CLOSED' | 'OPEN' | 'ARCHIVED';
	};
	'auditEvents.search': {
		/** The token for a page to fetch. The 'nextPageToken' is not required when fetching the first page */
		nextPageToken?: string;
		/** The maximum number of items to return per page */
		limit?: number;
		/** A list of actions performed on the entities you wish to retrieve the audit log events for */
		action?: Array<'Created' | 'Deleted' | 'Updated' | 'Synced'>;
		/** A list of Jira user accounts who performed action on the entities you wish to retrieve the audit log events for */
		author?: Array<string>;
		/** A list of entity types you wish to retrieve the audit log events for */
		entityType?: Array<
			| 'account'
			| 'accountcategory'
			| 'accountlink'
			| 'allocation'
			| 'bulkeditworklog'
			| 'customer'
			| 'customfieldconfiguration'
			| 'flexplan'
			| 'globalconfiguration'
			| 'holiday'
			| 'holidaymembership'
			| 'holidayscheme'
			| 'internalissue'
			| 'issuetypecategory'
			| 'iterationcycle'
			| 'jiraissueviewconfiguration'
			| 'oauthapp'
			| 'period'
			| 'periodconfiguration'
			| 'permissiongroup'
			| 'planapproval'
			| 'program'
			| 'project'
			| 'role'
			| 'skill'
			| 'skillassignment'
			| 'storypointscheme'
			| 'team'
			| 'teamcadence'
			| 'teamlink'
			| 'teammembership'
			| 'teamstorypointscheme'
			| 'tenantpreference'
			| 'workattribute'
			| 'workload'
			| 'workloadmembership'
			| 'worklog'
		>;
		/** This is a date time in ISO 8601 format to retrieve the audit log events from. The date must be within the last 180 days. */
		from: string;
		/** The end date time in ISO 8601 format to retrieve the audit log events that are equal to or earlier than this date time */
		to?: string;
		/** A list of Jira user accounts who are either the 'worker' of a worklog or the 'assignee' of a plan. This parameter applies only to 'worklog' and 'allocation' entity types */
		worker?: Array<string>;
	};
	'customers.create': {
		/** The key of the `Customer` */
		key: string;
		/** The name of the `Customer` */
		name: string;
	};
	'customers.customerAccounts': {
		/** Skip over a number of elements by specifying an offset value for the query */
		offset?: number;
		/** Limit the number of elements on the response */
		limit?: number;
		/** An integer uniquely identifying the customer */
		id: number;
	};
	'customers.delete': {
		key: string;
	};
	'customers.get': {
		id: number;
	};
	'customers.list': {
		/** Skip over a number of elements by specifying an offset value for the query */
		offset?: number;
		/** Limit the number of elements on the response */
		limit?: number;
	};
	'customers.search': {
		/** Skip over a number of elements by specifying an offset value for the query */
		offset?: number;
		/** Limit the number of elements on the response */
		limit?: number;
		/** A list of `Customer` ids */
		ids?: Array<number>;
		/** A list of `Customer` keys */
		keys?: Array<string>;
	};
	'customers.update': {
		key: string;
		/** The name of the `Customer` */
		name: string;
	};
	'globalConfigurations.list': Record<string, never>;
	'holidaySchemes.assignMembers': {
		/** The id of the Scheme */
		schemeId: string;
		/** A list of account ids */
		accountIds?: Array<string>;
	};
	'holidaySchemes.create': {
		/** The description of the `Holiday Scheme` */
		description?: string;
		/** The name of the `Holiday Scheme` */
		name: string;
	};
	'holidaySchemes.delete': {
		/** The id of the Scheme */
		schemeId: string;
	};
	'holidaySchemes.get': {
		/** A unique identifier of the user in Jira */
		accountId: string;
	};
	'holidaySchemes.holidayScheme': {
		/** The id of the Scheme */
		schemeId: string;
	};
	'holidaySchemes.list': Record<string, never>;
	'holidaySchemes.listMembers': {
		/** Skip over a number of elements by specifying an offset value for the query */
		offset?: number;
		/** Limit the number of elements on the response */
		limit?: number;
		/** The id of the Scheme */
		schemeId: string;
	};
	'holidaySchemes.searchMembers': {
		/** Maximum number of results on each page. */
		limit?: number;
		/** Number of skipped results. */
		offset?: number;
		/** A list of Holiday Scheme IDs to search for members */
		schemeIds: Array<number>;
	};
	'holidaySchemes.setDefault': {
		/** The id of the Scheme */
		schemeId: string;
	};
	'holidaySchemes.update': {
		/** The id of the Scheme */
		schemeId: string;
		/** The description of the `Holiday Scheme` */
		description?: string;
		/** The name of the `Holiday Scheme` */
		name: string;
	};
	'holidays.create': {
		/** The id of the Scheme */
		schemeId: string;
		/** The date of the `Holiday` */
		date: string;
		/** The description of the `Holiday` */
		description?: string;
		/** The duration in seconds of the `Holiday` */
		durationSeconds: number;
		/** The name of the `Holiday` */
		name: string;
		/** The type of the `Holiday` */
		type: 'FIXED' | 'FLOATING';
	};
	'holidays.delete': {
		/** The id of the Scheme */
		schemeId: string;
		/** The id of the holiday */
		holidayId: string;
	};
	'holidays.get': {
		/** The id of the holiday scheme */
		schemeId: string;
		/** The id of the holiday */
		holidayId: string;
	};
	'holidays.list': {
		/** The id of the Scheme */
		schemeId: string;
	};
	'holidays.listByScheme': {
		/** The id of the Scheme */
		schemeId: string;
		/** Year for holidays to be retrieved for. Returns holidays for current year if omitted. */
		year?: number;
	};
	'holidays.update': {
		/** The id of the Scheme */
		schemeId: string;
		/** The id of the holiday */
		holidayId: string;
		/** The date of the `Holiday` */
		date: string;
		/** The description of the `Holiday` */
		description?: string;
		/** The duration in seconds of the `Holiday` */
		durationSeconds: number;
		/** The name of the `Holiday` */
		name: string;
		/** The type of the `Holiday` */
		type: 'FIXED' | 'FLOATING';
	};
	'periods.list': {
		/** The start date in format yyyy-mm-dd */
		from: string;
		/** The end date in format yyyy-mm-dd */
		to: string;
	};
	'permissionRoles.create': {
		/** A list of access entity ids */
		accessEntityIds?: Array<number>;
		/** The type of the `PermissionRole` which can be `TEAM` or `GLOBAL`. `GLOBAL` permission roles don't have entities. */
		accessType: 'TEAM' | 'GLOBAL';
		/** Name of the permission role */
		name: string;
		/** A list of permission keys */
		permissionKeys?: Array<string>;
		/** A list of permitted account ids */
		permittedAccountIds?: Array<string>;
	};
	'permissionRoles.delete': {
		id: number;
	};
	'permissionRoles.get': {
		/** ID of the permission role */
		id: string;
	};
	'permissionRoles.globalPermissionRoles': {
		/** Skip over a number of elements by specifying an offset value for the query */
		offset?: number;
		/** Limit the number of elements on the response */
		limit?: number;
	};
	'permissionRoles.list': {
		/** Skip over a number of elements by specifying an offset value for the query */
		offset?: number;
		/** Limit the number of elements on the response */
		limit?: number;
		/** An ID that uniquely identifies the Team for which you want to retrieve Permissions */
		teamId?: string;
	};
	'permissionRoles.update': {
		id: number;
		/** A list of access entity ids */
		accessEntityIds?: Array<number>;
		/** The type of the `PermissionRole` which can be `TEAM` or `GLOBAL`. `GLOBAL` permission roles don't have entities. */
		accessType: 'TEAM' | 'GLOBAL';
		/** Name of the permission role */
		name: string;
		/** A list of permission keys */
		permissionKeys?: Array<string>;
		/** A list of permitted account ids */
		permittedAccountIds?: Array<string>;
	};
	'programs.create': {
		/** The key of the Manager Account */
		managerAccountId?: string;
		/** Name of the Program */
		name: string;
		/** The list of keys of Teams associated to the `Program` */
		teamIds?: Array<number>;
	};
	'programs.delete': {
		id: string;
	};
	'programs.get': {
		id: string;
	};
	'programs.list': Record<string, never>;
	'programs.listTeams': {
		id: string;
	};
	'programs.update': {
		id: string;
		/** The key of the Manager Account */
		managerAccountId?: string;
		/** Name of the Program */
		name: string;
		/** The list of keys of Teams associated to the `Program` */
		teamIds?: Array<number>;
	};
	'roles.create': {
		/** The name of the `Role` */
		name: string;
	};
	'roles.defaultRole': Record<string, never>;
	'roles.delete': {
		/** An id that uniquely identifies the Role */
		id: string;
	};
	'roles.get': {
		/** An id that uniquely identifies the Role */
		id: string;
	};
	'roles.list': Record<string, never>;
	'roles.update': {
		/** An id that uniquely identifies the Role */
		id: string;
		/** The name of the `Role` */
		name: string;
	};
	'skillAssignments.createMany': {
		/** A set of characters that uniquely identify a resource */
		assigneeId: string;
		/** A string that identify the resource type */
		assigneeType: 'USER' | 'GENERIC';
		/** A list of `Skill` ids */
		skillIds?: Array<number>;
	};
	'skillAssignments.delete': {
		/** A string that uniquely identifies the resource */
		assigneeId: string;
		/** A string that identifies the resource type, which can be USER or GENERIC */
		assigneeType: string;
		/** An id that uniquely identify the Skill */
		skillId: number;
	};
	'skillAssignments.get': {
		/** A string that uniquely identifies the resource */
		assigneeId: string;
		/** A string that identifies the resource type, which can be USER or GENERIC */
		assigneeType: string;
	};
	'skillAssignments.replace': {
		/** A set of characters that uniquely identify a resource */
		assigneeId: string;
		/** A string that identify the resource type */
		assigneeType: 'USER' | 'GENERIC';
		/** A list of `Skill` ids */
		skillIds?: Array<number>;
	};
	'skillAssignments.search': {
		/** List of assignees to fetch skill assignments for */
		assignees: Array<TempoAssigneeIdentifierInput>;
	};
	'skills.create': {
		/** Name of the `Skill` */
		name: string;
	};
	'skills.delete': {
		/** An id that uniquely identifies the Skill */
		id: number;
	};
	'skills.get': {
		/** An id that uniquely identifies the Skill */
		id: number;
	};
	'skills.list': {
		/** Ids of the Skills you want to retrieve */
		id?: Array<number>;
		/** A query to be used for string matching against name of Skills */
		query?: string;
		/** Skip over a number of elements by specifying an offset value for the query */
		offset?: number;
		/** Limit the number of elements on the response */
		limit?: number;
	};
	'skills.update': {
		/** An id that uniquely identifies the Skill */
		id: number;
		/** Name of the `Skill` */
		name: string;
	};
	'subscriptions.delete': {
		/** An id that uniquely identifies the subscription */
		id: string;
	};
	'subscriptions.get': {
		/** An id that uniquely identifies the subscription */
		id: string;
	};
	'subscriptions.list': {
		offset?: number;
		limit?: number;
	};
	'subscriptions.refresh': {
		/** An id that uniquely identifies the subscription */
		id: string;
	};
	'teamLinks.create': {
		/** The id of the scope */
		scopeId: number;
		/** The type of scope of the `Team Link` */
		scopeType: 'PROJECT';
		/** The id of the `Team Link` */
		teamId: number;
	};
	'teamLinks.delete': {
		linkId: string;
	};
	'teamLinks.get': {
		linkId: string;
	};
	'teamLinks.listByProject': {
		id: number;
	};
	'teamMemberships.create': {
		/** The account id of the `Member` */
		accountId: string;
		/** The percentage of the `Commitment` */
		commitmentPercent?: number;
		/** The start date of the `Membership` */
		from?: string;
		/** The role id of the `Member` */
		roleId?: number;
		/** The id of the `Team` */
		teamId: number;
		/** The end date of the `Membership` */
		to?: string;
		/** For backwards compatibility reasons the `to` (end date) field is exclusive, meaning that it represents the day after the last day of the membership. Set this param to true if you want to use an inclusive end date instead. */
		useInclusiveEndDate?: boolean;
	};
	'teamMemberships.delete': {
		id: string;
	};
	'teamMemberships.get': {
		id: string;
	};
	'teamMemberships.listByTeam': {
		teamId: string;
	};
	'teamMemberships.search': {
		/** Skip over a number of elements by specifying an offset value for the query */
		offset?: number;
		/** Limit the number of elements on the response */
		limit?: number;
		/** A list of Jira account ids */
		accountIds?: Array<string>;
		/** A list of Tempo role ids */
		roleIds?: Array<number>;
		/** A list of Tempo team ids */
		teamIds?: Array<number>;
	};
	'teamMemberships.update': {
		id: string;
		commitmentPercent?: number;
		/** The start date of the `Membership` */
		from?: string;
		/** The Role Id of the `Membership` */
		roleId?: number;
		/** The end date of the `Membership` */
		to?: string;
		/** For backwards compatibility reasons the `to` (end date) field is exclusive, meaning that it represents the day after the last day of the membership. Set this param to true if you want to use an inclusive end date instead. */
		useInclusiveEndDate?: boolean;
	};
	'teams.create': {
		/** Determine if this is an administrative team */
		administrative?: boolean;
		/** The id of Lead Account related to the `Team` */
		leadAccountId?: string;
		/** The `Team` name */
		name: string;
		/** The id of program related to the `Team` */
		programId?: number;
		/** Determine if this entity could be public */
		public?: boolean;
		/** The summary of the `Team` */
		summary?: string;
	};
	'teams.delete': {
		/** An id that uniquely identifies the Team. */
		id: string;
	};
	'teams.get': {
		/** An id that uniquely identifies the Team. */
		id: string;
	};
	'teams.list': {
		/** Skip over a number of elements by specifying an offset value for the query. */
		offset?: number;
		/** Limit the number of elements on the response. */
		limit?: number;
		/** Jira user account ids of the user team members you want to get teams for. */
		teamMembers?: Array<string>;
		/** The name of the teams you are looking for. */
		name?: string;
		/** The ids of the teams you want to retrieve. */
		teamIds?: Array<number>;
		/** Include team members with their memberships in the response. */
		includeMemberships?: boolean;
		/** Filter teams by status (`ACTIVE`, `ARCHIVED`, or `ALL`). */
		status?: string;
	};
	'teams.listLinks': {
		/** An id that uniquely identifies the Team. */
		id: string;
		/** Skip over a number of elements by specifying an offset value for the query. */
		offset?: number;
		/** Limit the number of elements on the response. */
		limit?: number;
	};
	'teams.listMembers': {
		id: number;
	};
	'teams.update': {
		/** An id that uniquely identifies the Team. */
		id: string;
		/** Determine if this is an administrative team */
		administrative?: boolean;
		/** The id of Lead Account related to the `Team` */
		leadAccountId?: string;
		/** The `Team` name */
		name: string;
		/** The id of program related to the `Team` */
		programId?: number;
		/** Determine if this entity could be public */
		public?: boolean;
		/** The status of the `Team`. Setting status to `ARCHIVED` ends all active and future memberships: active memberships have their end date set to yesterday, and future memberships are deleted. Archived teams and their data (e.g. memberships) cannot be edited. An archived team can be restored by… */
		status?: string;
		/** The summary of the `Team` */
		summary?: string;
	};
	'timesheetApprovals.approve': {
		accountId: string;
		/** The Start Date in format yyyy-mm-dd */
		from: string;
		/** The End Date in format yyyy-mm-dd */
		to?: string;
		/** A comment about the timesheet */
		comment?: string;
		/** Deprecated. The Account id of the reviewer. This field is ignored for this action and will be removed in a future version */
		reviewerAccountId?: string;
	};
	'timesheetApprovals.list': Record<string, never>;
	'timesheetApprovals.listByTeam': {
		teamId: string;
		/** The Start Date in format yyyy-mm-dd */
		from: string;
		/** The End Date in format yyyy-mm-dd */
		to?: string;
	};
	'timesheetApprovals.listByUser': {
		accountId: string;
		/** The Start Date in format yyyy-mm-dd */
		from: string;
		/** The End Date in format yyyy-mm-dd */
		to?: string;
	};
	'timesheetApprovals.recall': {
		accountId: string;
		/** The Start Date in format yyyy-mm-dd */
		from: string;
		/** The End Date in format yyyy-mm-dd */
		to?: string;
		/** A comment about the timesheet */
		comment?: string;
		/** Deprecated. The Account id of the reviewer. This field is ignored for this action and will be removed in a future version */
		reviewerAccountId?: string;
	};
	'timesheetApprovals.reject': {
		accountId: string;
		/** The Start Date in format yyyy-mm-dd */
		from: string;
		/** The End Date in format yyyy-mm-dd */
		to?: string;
		/** A comment about the timesheet */
		comment?: string;
		/** Deprecated. The Account id of the reviewer. This field is ignored for this action and will be removed in a future version */
		reviewerAccountId?: string;
	};
	'timesheetApprovals.reopen': {
		accountId: string;
		/** The Start Date in format yyyy-mm-dd */
		from: string;
		/** The End Date in format yyyy-mm-dd */
		to?: string;
		/** A comment about the timesheet */
		comment?: string;
		/** Deprecated. The Account id of the reviewer. This field is ignored for this action and will be removed in a future version */
		reviewerAccountId?: string;
	};
	'timesheetApprovals.search': {
		/** The token for a page to fetch. The 'nextPageToken' is not required when fetching the first page */
		nextPageToken?: string;
		/** Limit the number of elements on the response */
		limit?: number;
		/** Retrieve results that have been updated from this date(e.g "2023-11-16") or date time (e.g "2023-11-06T16:48:59Z"). The 'updatedFrom' must be within past 2 years */
		updatedFrom?: string;
		/** Account ids of the users you want to search approval logs for */
		userAccountIds?: Array<string>;
	};
	'timesheetApprovals.submit': {
		accountId: string;
		/** The Start Date in format yyyy-mm-dd */
		from: string;
		/** The End Date in format yyyy-mm-dd */
		to?: string;
		/** A comment about the timesheet */
		comment?: string;
		/** The Account id of the reviewer */
		reviewerAccountId?: string;
	};
	'timesheetApprovals.timesheetReviewersForUser': {
		accountId: string;
	};
	'userSchedules.get': {
		accountId: string;
		/** The start date in format yyyy-mm-dd */
		from: string;
		/** The end date in format yyyy-mm-dd */
		to: string;
	};
	'userSchedules.list': {
		/** The start date in format yyyy-mm-dd */
		from: string;
		/** The end date in format yyyy-mm-dd */
		to: string;
	};
	'workAttributes.create': {
		/** This field is only relevant when type is `DYNAMIC_DROPDOWN`. It should include at least one number, one uppercase letter, one lowercase letter, and one special character. Refer to [Validation using client secret](https://apidocs.tempo.io/#tag/Validation-using-client-secret) document for more… */
		clientSecret?: string;
		/** This field is only relevant when type is `DYNAMIC_DROPDOWN`. The external URL for retrieving dynamic data. */
		externalUrl?: string;
		/** The key of the `WorkAttribute` */
		key: string;
		/** The name of the `WorkAttribute` */
		name: string;
		/** Whether this `WorkAttribute` is required. If not provided, the default value is `false` */
		required?: boolean;
		/** The type of the `WorkAttribute` */
		type:
			| 'ACCOUNT'
			| 'CHECKBOX'
			| 'INPUT_FIELD'
			| 'INPUT_NUMERIC'
			| 'STATIC_LIST';
		/** Only relevant when type is `STATIC_LIST`. These values are immutable. Their UI representation can be looked up in the `names` object below */
		values?: Array<string>;
	};
	'workAttributes.delete': {
		key: string;
	};
	'workAttributes.get': {
		key: string;
	};
	'workAttributes.list': {
		/** Skip over a number of elements by specifying an offset value for the query */
		offset?: number;
		/** Limit the number of elements on the response */
		limit?: number;
	};
	'workAttributes.update': {
		key: string;
		/** This field is only relevant when type is `DYNAMIC_DROPDOWN`. It should include at least one number, one uppercase letter, one lowercase letter, and one special character. Refer to [Validation using client secret](https://apidocs.tempo.io/#tag/Validation-using-client-secret) document for more… */
		clientSecret?: string;
		/** This field is only relevant when type is `DYNAMIC_DROPDOWN`. The external URL for retrieving dynamic data. */
		externalUrl?: string;
		/** The name of the `WorkAttribute` */
		name: string;
		/** Whether this `WorkAttribute` is required. If not provided, the default value is `false` */
		required?: boolean;
		/** The type of the `WorkAttribute` */
		type:
			| 'ACCOUNT'
			| 'CHECKBOX'
			| 'INPUT_FIELD'
			| 'INPUT_NUMERIC'
			| 'STATIC_LIST';
		/** Only relevant when type is `STATIC_LIST`. These values are immutable. Their UI representation can be looked up in the `names` object below */
		values?: Array<string>;
	};
	'workloadSchemes.assignMembers': {
		/** ID of the workload scheme */
		id: string;
		/** The list of account ids in the workload scheme */
		accountIds: Array<string>;
	};
	'workloadSchemes.create': {
		/** The list of days and their required hours in the workload scheme. This list must be unique and contains all weekdays [Monday, Tuesday, Wednesday, Thursday, Friday, Saturday, Sunday] */
		days?: Array<TempoWorkloadSchemeDayInputInput>;
		/** The description of the workload scheme */
		description?: string;
		/** The name of the workload scheme */
		name: string;
	};
	'workloadSchemes.delete': {
		/** ID of the workload scheme */
		id: string;
	};
	'workloadSchemes.get': {
		/** A unique identifier of the user in Jira */
		accountId: string;
	};
	'workloadSchemes.list': {
		/** Skip over a number of elements by specifying an offset value for the query */
		offset?: number;
		/** Limit the number of elements on the response */
		limit?: number;
	};
	'workloadSchemes.listMembers': {
		/** Skip over a number of elements by specifying an offset value for the query */
		offset?: number;
		/** Limit the number of elements on the response */
		limit?: number;
		/** ID of the workload scheme */
		id: string;
	};
	'workloadSchemes.searchMembers': {
		/** Maximum number of results on each page. */
		limit?: number;
		/** Number of skipped results. */
		offset?: number;
		/** List of Workload Scheme IDs to search for members */
		schemeIds: Array<number>;
	};
	'workloadSchemes.setDefault': {
		/** ID of the workload scheme */
		id: string;
	};
	'workloadSchemes.update': {
		/** ID of the workload scheme */
		id: string;
		/** The list of days and their required hours in the workload scheme. This list must be unique and contains all weekdays [Monday, Tuesday, Wednesday, Thursday, Friday, Saturday, Sunday] */
		days?: Array<TempoWorkloadSchemeDayInputInput>;
		/** The description of the workload scheme */
		description?: string;
		/** The name of the workload scheme */
		name: string;
	};
	'workloadSchemes.workloadSchemeById': {
		/** ID of the workload scheme */
		id: string;
	};
	'worklogAttributeValues.createMany': {
		items?: Array<TempoWorkAttributeValuesInputInput>;
	};
	'worklogAttributeValues.search': {
		/** Ids of the worklogs you want to search work attribute values for */
		tempoWorklogIds?: Array<number>;
	};
	'worklogs.create': {
		/** The list of work attribute of this `Worklog` */
		attributes?: Array<TempoWorkAttributeValueInputInput>;
		/** The Account id of the user author */
		authorAccountId: string;
		/** The amount of seconds billable */
		billableSeconds?: number;
		/** Bypass period closures and approvals. If the value is 'true' and the period is closed, the worklog will be created. You need the Tempo Administrator permission and Override Mode enabled. */
		bypassPeriodClosuresAndApprovals?: boolean;
		/** The description of the `Worklog` */
		description?: string;
		/** The id of the issue associated to this worklog */
		issueId: number;
		/** The total amount of estimated remaining seconds` */
		remainingEstimateSeconds?: number;
		/** The start date of the `Worklog` */
		startDate: string;
		/** The start time of the `Worklog` */
		startTime?: string;
		/** The total amount of time spent in seconds` */
		timeSpentSeconds: number;
	};
	'worklogs.createMany': {
		issueId: number;
		items?: Array<TempoBulkWorklogInputInput>;
	};
	'worklogs.delete': {
		id: string;
		/** Bypass period closures and approvals. If the value is 'true' and the worklog is approved or from a closed period, the worklog will be deleted. You need the Tempo Administrator permission and Override Mode enabled. */
		bypassPeriodClosuresAndApprovals?: boolean;
	};
	'worklogs.get': {
		id: string;
	};
	'worklogs.list': {
		/** Retrieve only worklogs for the given project ids */
		projectId?: Array<number>;
		/** Retrieve only worklogs for the given issue ids */
		issueId?: Array<number>;
		/** Retrieve results starting with this date */
		from?: string;
		/** Retrieve results up to and including this date */
		to?: string;
		/** Retrieve results that have been updated from this date(e.g "2023-11-16") or date time (e.g "2023-11-06T16:48:59Z") */
		updatedFrom?: string;
		/** Skip over a number of elements by specifying an offset value for the query */
		offset?: number;
		/** Limit the number of elements on the response */
		limit?: number;
		/** Order results by the specified field descending. If no order is specified, results will by default be ordered by START_DATE_TIME and ID ascending */
		orderBy?: 'ID' | 'START_DATE_TIME' | 'UPDATED';
	};
	'worklogs.listByAccount': {
		accountKey: string;
		/** Retrieve results starting with this date */
		from?: string;
		/** Retrieve results up to and including this date */
		to?: string;
		/** Retrieve results that have been updated from this date(e.g "2023-11-16") or date time (e.g "2023-11-06T16:48:59Z") */
		updatedFrom?: string;
		/** Skip over a number of elements by specifying an offset value for the query */
		offset?: number;
		/** Limit the number of elements on the response */
		limit?: number;
	};
	'worklogs.listByIssue': {
		issueId: number;
		/** Retrieve results starting with this date */
		from?: string;
		/** Retrieve results up to and including this date */
		to?: string;
		/** Retrieve results that have been updated from this date(e.g "2023-11-16") or date time (e.g "2023-11-06T16:48:59Z") */
		updatedFrom?: string;
		/** Skip over a number of elements by specifying an offset value for the query */
		offset?: number;
		/** Limit the number of elements on the response */
		limit?: number;
	};
	'worklogs.listByProject': {
		/** Id of the project you want to retrieve Worklogs for */
		projectId: number;
		/** Retrieve results starting with this date */
		from?: string;
		/** Retrieve results up to and including this date */
		to?: string;
		/** Retrieve results that have been updated from this date(e.g "2023-11-16") or date time (e.g "2023-11-06T16:48:59Z") */
		updatedFrom?: string;
		/** Skip over a number of elements by specifying an offset value for the query */
		offset?: number;
		/** Limit the number of elements on the response */
		limit?: number;
	};
	'worklogs.listByTeam': {
		teamId: string;
		/** Retrieve results starting with this date */
		from?: string;
		/** Retrieve results up to and including this date */
		to?: string;
		/** Retrieve results that have been updated from this date(e.g "2023-11-16") or date time (e.g "2023-11-06T16:48:59Z") */
		updatedFrom?: string;
		/** Skip over a number of elements by specifying an offset value for the query */
		offset?: number;
		/** Limit the number of elements on the response */
		limit?: number;
	};
	'worklogs.listByUser': {
		accountId: string;
		/** Retrieve results starting with this date */
		from?: string;
		/** Retrieve results up to and including this date */
		to?: string;
		/** Retrieve results that have been updated from this date(e.g "2023-11-16") or date time (e.g "2023-11-06T16:48:59Z") */
		updatedFrom?: string;
		/** Skip over a number of elements by specifying an offset value for the query */
		offset?: number;
		/** Limit the number of elements on the response */
		limit?: number;
	};
	'worklogs.mapJiraIds': {
		/** Skip over a number of elements by specifying an offset value for the query */
		offset?: number;
		/** Limit the number of elements on the response */
		limit?: number;
		/** A list of Jira Worklog ids you want to retrieve the respective Tempo Worklog ids */
		jiraWorklogIds: Array<number>;
	};
	'worklogs.mapTempoIds': {
		/** Skip over a number of elements by specifying an offset value for the query */
		offset?: number;
		/** Limit the number of elements on the response */
		limit?: number;
		/** A list of Tempo Worklog ids you want to retrieve the respective Jira Worklog ids */
		tempoWorklogIds: Array<number>;
	};
	'worklogs.search': {
		/** Skip over a number of elements by specifying an offset value for the query */
		offset?: number;
		/** Limit the number of elements on the response */
		limit?: number;
		/** Ids of the authors you want to search worklogs for. */
		authorIds?: Array<string>;
		/** Retrieve worklogs starting with this date. */
		from?: string;
		/** Ids of the issues you want to search worklogs for */
		issueIds?: Array<number>;
		/** Order results by the specified criteria. If no order is specified, results will by default be ordered by START_DATE_TIME(ASC) and ID(ASC) */
		orderBy?: Array<TempoSearchOrderBeanInput>;
		/** Ids of the projects you want to search worklogs for */
		projectIds?: Array<number>;
		/** Retrieve worklogs that ends up to and including this date. */
		to?: string;
		/** Retrieve results that have been updated from this date(e.g "2023-11-16") or date time (e.g "2023-11-06T16:48:59Z") */
		updatedFrom?: string;
	};
	'worklogs.update': {
		id: string;
		/** The list of work attribute of this `Worklog` */
		attributes?: Array<TempoWorkAttributeValueInputInput>;
		/** The Account id of the user author */
		authorAccountId: string;
		/** The amount of seconds billable */
		billableSeconds?: number;
		/** The description of the `Worklog` */
		description?: string;
		/** The total amount of estimated remaining seconds` */
		remainingEstimateSeconds?: number;
		/** The start date of the `Worklog` */
		startDate: string;
		/** The start time of the `Worklog` */
		startTime?: string;
		/** The total amount of time spent in seconds` */
		timeSpentSeconds: number;
	};
	'worklogs.workAttributeValueForWorklog': {
		id: string;
		key: string;
	};
	'worklogs.workAttributeValuesForWorklog': {
		id: string;
	};
};

export type TempoOperationOutputs = {
	'accountCategories.create':
		| TempoCategory
		| { ok: true; status: number; body?: unknown };
	'accountCategories.delete':
		| (
				| {
						ok?: boolean | null;
						status?: number | null;
						body?: TempoJsonValue | null;
				  }
				| { ok: true; status: number; body?: unknown }
		  )
		| {
				/** Tempo accepted the call; it answered with no body. */ success: true;
		  };
	'accountCategories.get':
		| TempoCategory
		| { ok: true; status: number; body?: unknown };
	'accountCategories.list':
		| TempoCategoryResults
		| { ok: true; status: number; body?: unknown };
	'accountCategories.update':
		| TempoCategory
		| { ok: true; status: number; body?: unknown };
	'accountCategoryTypes.list':
		| TempoCategoryTypeResults
		| { ok: true; status: number; body?: unknown };
	'accountLinks.create':
		| TempoAccountLink
		| { ok: true; status: number; body?: unknown };
	'accountLinks.delete':
		| (
				| {
						ok?: boolean | null;
						status?: number | null;
						body?: TempoJsonValue | null;
				  }
				| { ok: true; status: number; body?: unknown }
		  )
		| {
				/** Tempo accepted the call; it answered with no body. */ success: true;
		  };
	'accountLinks.get':
		| TempoAccountLink
		| { ok: true; status: number; body?: unknown };
	'accountLinks.listByProject':
		| TempoAccountLinkResults
		| { ok: true; status: number; body?: unknown };
	'accountLinks.setDefault':
		| (
				| {
						ok?: boolean | null;
						status?: number | null;
						body?: TempoJsonValue | null;
				  }
				| { ok: true; status: number; body?: unknown }
		  )
		| {
				/** Tempo accepted the call; it answered with no body. */ success: true;
		  };
	'accounts.create':
		| TempoAccount
		| { ok: true; status: number; body?: unknown };
	'accounts.delete':
		| (
				| {
						ok?: boolean | null;
						status?: number | null;
						body?: TempoJsonValue | null;
				  }
				| { ok: true; status: number; body?: unknown }
		  )
		| {
				/** Tempo accepted the call; it answered with no body. */ success: true;
		  };
	'accounts.get': TempoAccount | { ok: true; status: number; body?: unknown };
	'accounts.list':
		| TempoPageableAccount
		| { ok: true; status: number; body?: unknown };
	'accounts.listLinks':
		| TempoPageableAccountLink
		| { ok: true; status: number; body?: unknown };
	'accounts.search':
		| TempoPageableAccount
		| { ok: true; status: number; body?: unknown };
	'accounts.update':
		| TempoAccount
		| { ok: true; status: number; body?: unknown };
	'auditEvents.search':
		| TempoPageableAuditLogEvent
		| { ok: true; status: number; body?: unknown };
	'customers.create':
		| TempoCustomer
		| { ok: true; status: number; body?: unknown };
	'customers.customerAccounts':
		| TempoPageableAccount
		| { ok: true; status: number; body?: unknown };
	'customers.delete':
		| (
				| {
						ok?: boolean | null;
						status?: number | null;
						body?: TempoJsonValue | null;
				  }
				| { ok: true; status: number; body?: unknown }
		  )
		| {
				/** Tempo accepted the call; it answered with no body. */ success: true;
		  };
	'customers.get': TempoCustomer | { ok: true; status: number; body?: unknown };
	'customers.list':
		| TempoPageableCustomer
		| { ok: true; status: number; body?: unknown };
	'customers.search':
		| TempoPageableCustomer
		| { ok: true; status: number; body?: unknown };
	'customers.update':
		| TempoCustomer
		| { ok: true; status: number; body?: unknown };
	'globalConfigurations.list':
		| TempoGlobalConfiguration
		| { ok: true; status: number; body?: unknown };
	'holidaySchemes.assignMembers':
		| (
				| {
						ok?: boolean | null;
						status?: number | null;
						body?: TempoJsonValue | null;
				  }
				| { ok: true; status: number; body?: unknown }
		  )
		| {
				/** Tempo accepted the call; it answered with no body. */ success: true;
		  };
	'holidaySchemes.create':
		| TempoHolidayScheme
		| { ok: true; status: number; body?: unknown };
	'holidaySchemes.delete':
		| (
				| {
						ok?: boolean | null;
						status?: number | null;
						body?: TempoJsonValue | null;
				  }
				| { ok: true; status: number; body?: unknown }
		  )
		| {
				/** Tempo accepted the call; it answered with no body. */ success: true;
		  };
	'holidaySchemes.get':
		| TempoHolidayScheme
		| { ok: true; status: number; body?: unknown };
	'holidaySchemes.holidayScheme':
		| TempoHolidayScheme
		| { ok: true; status: number; body?: unknown };
	'holidaySchemes.list':
		| TempoHolidaySchemeResults
		| { ok: true; status: number; body?: unknown };
	'holidaySchemes.listMembers':
		| TempoPageableUser
		| { ok: true; status: number; body?: unknown };
	'holidaySchemes.searchMembers':
		| TempoPageableHolidaySchemeMemberSearch
		| { ok: true; status: number; body?: unknown };
	'holidaySchemes.setDefault':
		| TempoHolidayScheme
		| { ok: true; status: number; body?: unknown };
	'holidaySchemes.update':
		| TempoHolidayScheme
		| { ok: true; status: number; body?: unknown };
	'holidays.create':
		| TempoHoliday
		| { ok: true; status: number; body?: unknown };
	'holidays.delete':
		| (
				| {
						ok?: boolean | null;
						status?: number | null;
						body?: TempoJsonValue | null;
				  }
				| { ok: true; status: number; body?: unknown }
		  )
		| {
				/** Tempo accepted the call; it answered with no body. */ success: true;
		  };
	'holidays.get': TempoHoliday | { ok: true; status: number; body?: unknown };
	'holidays.list':
		| TempoHolidayResults
		| { ok: true; status: number; body?: unknown };
	'holidays.listByScheme':
		| TempoHolidayResults
		| { ok: true; status: number; body?: unknown };
	'holidays.update':
		| TempoHoliday
		| { ok: true; status: number; body?: unknown };
	'periods.list':
		| TempoTimesheetApprovalPeriodsBean
		| { ok: true; status: number; body?: unknown };
	'permissionRoles.create':
		| TempoPermissionRole
		| { ok: true; status: number; body?: unknown };
	'permissionRoles.delete':
		| (
				| {
						ok?: boolean | null;
						status?: number | null;
						body?: TempoJsonValue | null;
				  }
				| { ok: true; status: number; body?: unknown }
		  )
		| {
				/** Tempo accepted the call; it answered with no body. */ success: true;
		  };
	'permissionRoles.get':
		| TempoPermissionRole
		| { ok: true; status: number; body?: unknown };
	'permissionRoles.globalPermissionRoles':
		| TempoPageablePermissionRole
		| { ok: true; status: number; body?: unknown };
	'permissionRoles.list':
		| TempoPageablePermissionRole
		| { ok: true; status: number; body?: unknown };
	'permissionRoles.update':
		| TempoPermissionRole
		| { ok: true; status: number; body?: unknown };
	'programs.create':
		| TempoProgram
		| { ok: true; status: number; body?: unknown };
	'programs.delete':
		| (
				| {
						ok?: boolean | null;
						status?: number | null;
						body?: TempoJsonValue | null;
				  }
				| { ok: true; status: number; body?: unknown }
		  )
		| {
				/** Tempo accepted the call; it answered with no body. */ success: true;
		  };
	'programs.get': TempoProgram | { ok: true; status: number; body?: unknown };
	'programs.list':
		| TempoProgramResults
		| { ok: true; status: number; body?: unknown };
	'programs.listTeams':
		| TempoTeamRefResults
		| { ok: true; status: number; body?: unknown };
	'programs.update':
		| TempoProgram
		| { ok: true; status: number; body?: unknown };
	'roles.create': TempoRole | { ok: true; status: number; body?: unknown };
	'roles.defaultRole': TempoRole | { ok: true; status: number; body?: unknown };
	'roles.delete':
		| (
				| {
						ok?: boolean | null;
						status?: number | null;
						body?: TempoJsonValue | null;
				  }
				| { ok: true; status: number; body?: unknown }
		  )
		| {
				/** Tempo accepted the call; it answered with no body. */ success: true;
		  };
	'roles.get': TempoRole | { ok: true; status: number; body?: unknown };
	'roles.list': TempoRoleResults | { ok: true; status: number; body?: unknown };
	'roles.update': TempoRole | { ok: true; status: number; body?: unknown };
	'skillAssignments.createMany':
		| Array<TempoSkill>
		| { ok: true; status: number; body?: unknown };
	'skillAssignments.delete':
		| (
				| {
						ok?: boolean | null;
						status?: number | null;
						body?: TempoJsonValue | null;
				  }
				| { ok: true; status: number; body?: unknown }
		  )
		| {
				/** Tempo accepted the call; it answered with no body. */ success: true;
		  };
	'skillAssignments.get':
		| Array<TempoSkill>
		| { ok: true; status: number; body?: unknown };
	'skillAssignments.replace':
		| Array<TempoSkill>
		| { ok: true; status: number; body?: unknown };
	'skillAssignments.search':
		| TempoPageableSkillAssignment
		| { ok: true; status: number; body?: unknown };
	'skills.create': TempoSkill | { ok: true; status: number; body?: unknown };
	'skills.delete':
		| (
				| {
						ok?: boolean | null;
						status?: number | null;
						body?: TempoJsonValue | null;
				  }
				| { ok: true; status: number; body?: unknown }
		  )
		| {
				/** Tempo accepted the call; it answered with no body. */ success: true;
		  };
	'skills.get': TempoSkill | { ok: true; status: number; body?: unknown };
	'skills.list':
		| TempoPageableSkill
		| { ok: true; status: number; body?: unknown };
	'skills.update': TempoSkill | { ok: true; status: number; body?: unknown };
	'subscriptions.delete':
		| (
				| {
						ok?: boolean | null;
						status?: number | null;
						body?: TempoJsonValue | null;
				  }
				| { ok: true; status: number; body?: unknown }
		  )
		| {
				/** Tempo accepted the call; it answered with no body. */ success: true;
		  };
	'subscriptions.get':
		| TempoSubscription
		| { ok: true; status: number; body?: unknown };
	'subscriptions.list':
		| TempoSubscriptionResults
		| { ok: true; status: number; body?: unknown };
	'subscriptions.refresh':
		| (
				| {
						ok?: boolean | null;
						status?: number | null;
						body?: TempoJsonValue | null;
				  }
				| { ok: true; status: number; body?: unknown }
		  )
		| {
				/** Tempo accepted the call; it answered with no body. */ success: true;
		  };
	'teamLinks.create':
		| TempoTeamLink
		| { ok: true; status: number; body?: unknown };
	'teamLinks.delete':
		| (
				| {
						ok?: boolean | null;
						status?: number | null;
						body?: TempoJsonValue | null;
				  }
				| { ok: true; status: number; body?: unknown }
		  )
		| {
				/** Tempo accepted the call; it answered with no body. */ success: true;
		  };
	'teamLinks.get': TempoTeamLink | { ok: true; status: number; body?: unknown };
	'teamLinks.listByProject':
		| TempoTeamLinkResults
		| { ok: true; status: number; body?: unknown };
	'teamMemberships.create':
		| TempoTeamMembership
		| { ok: true; status: number; body?: unknown };
	'teamMemberships.delete':
		| (
				| {
						ok?: boolean | null;
						status?: number | null;
						body?: TempoJsonValue | null;
				  }
				| { ok: true; status: number; body?: unknown }
		  )
		| {
				/** Tempo accepted the call; it answered with no body. */ success: true;
		  };
	'teamMemberships.get':
		| TempoTeamMembership
		| { ok: true; status: number; body?: unknown };
	'teamMemberships.listByTeam':
		| TempoTeamMembershipResults
		| { ok: true; status: number; body?: unknown };
	'teamMemberships.search':
		| TempoTeamMembershipResultsPageable
		| { ok: true; status: number; body?: unknown };
	'teamMemberships.update':
		| TempoTeamMembership
		| { ok: true; status: number; body?: unknown };
	'teams.create': TempoTeam | { ok: true; status: number; body?: unknown };
	'teams.delete':
		| (
				| {
						ok?: boolean | null;
						status?: number | null;
						body?: TempoJsonValue | null;
				  }
				| { ok: true; status: number; body?: unknown }
		  )
		| {
				/** Tempo accepted the call; it answered with no body. */ success: true;
		  };
	'teams.get': TempoTeam | { ok: true; status: number; body?: unknown };
	'teams.list':
		| TempoPageableTeam
		| { ok: true; status: number; body?: unknown };
	'teams.listLinks':
		| TempoPageableTeamLink
		| { ok: true; status: number; body?: unknown };
	'teams.listMembers':
		| TempoPageableMemberMemberships
		| { ok: true; status: number; body?: unknown };
	'teams.update': TempoTeam | { ok: true; status: number; body?: unknown };
	'timesheetApprovals.approve':
		| TempoTimesheetApproval
		| { ok: true; status: number; body?: unknown };
	'timesheetApprovals.list':
		| TempoTimesheetApprovalResults
		| { ok: true; status: number; body?: unknown };
	'timesheetApprovals.listByTeam':
		| TempoTimesheetApprovalResults
		| { ok: true; status: number; body?: unknown };
	'timesheetApprovals.listByUser':
		| TempoTimesheetApproval
		| { ok: true; status: number; body?: unknown };
	'timesheetApprovals.recall':
		| TempoTimesheetApproval
		| { ok: true; status: number; body?: unknown };
	'timesheetApprovals.reject':
		| TempoTimesheetApproval
		| { ok: true; status: number; body?: unknown };
	'timesheetApprovals.reopen':
		| TempoTimesheetApproval
		| { ok: true; status: number; body?: unknown };
	'timesheetApprovals.search':
		| TempoPageableTimesheetApprovalLog
		| { ok: true; status: number; body?: unknown };
	'timesheetApprovals.submit':
		| TempoTimesheetApproval
		| { ok: true; status: number; body?: unknown };
	'timesheetApprovals.timesheetReviewersForUser':
		| TempoUserResults
		| { ok: true; status: number; body?: unknown };
	'userSchedules.get':
		| TempoDayScheduleResults
		| { ok: true; status: number; body?: unknown };
	'userSchedules.list':
		| TempoDayScheduleResults
		| { ok: true; status: number; body?: unknown };
	'workAttributes.create':
		| TempoWorkAttribute
		| { ok: true; status: number; body?: unknown };
	'workAttributes.delete':
		| (
				| {
						ok?: boolean | null;
						status?: number | null;
						body?: TempoJsonValue | null;
				  }
				| { ok: true; status: number; body?: unknown }
		  )
		| {
				/** Tempo accepted the call; it answered with no body. */ success: true;
		  };
	'workAttributes.get':
		| TempoWorkAttribute
		| { ok: true; status: number; body?: unknown };
	'workAttributes.list':
		| TempoPageableWorkAttribute
		| { ok: true; status: number; body?: unknown };
	'workAttributes.update':
		| TempoWorkAttribute
		| { ok: true; status: number; body?: unknown };
	'workloadSchemes.assignMembers':
		| (
				| {
						ok?: boolean | null;
						status?: number | null;
						body?: TempoJsonValue | null;
				  }
				| { ok: true; status: number; body?: unknown }
		  )
		| {
				/** Tempo accepted the call; it answered with no body. */ success: true;
		  };
	'workloadSchemes.create':
		| TempoWorkloadScheme
		| { ok: true; status: number; body?: unknown };
	'workloadSchemes.delete':
		| (
				| {
						ok?: boolean | null;
						status?: number | null;
						body?: TempoJsonValue | null;
				  }
				| { ok: true; status: number; body?: unknown }
		  )
		| {
				/** Tempo accepted the call; it answered with no body. */ success: true;
		  };
	'workloadSchemes.get':
		| TempoWorkloadScheme
		| { ok: true; status: number; body?: unknown };
	'workloadSchemes.list':
		| TempoPageableWorkloadScheme
		| { ok: true; status: number; body?: unknown };
	'workloadSchemes.listMembers':
		| TempoPageableUser
		| { ok: true; status: number; body?: unknown };
	'workloadSchemes.searchMembers':
		| TempoPageableWorkloadSchemeMemberSearch
		| { ok: true; status: number; body?: unknown };
	'workloadSchemes.setDefault':
		| TempoWorkloadScheme
		| { ok: true; status: number; body?: unknown };
	'workloadSchemes.update':
		| TempoWorkloadScheme
		| { ok: true; status: number; body?: unknown };
	'workloadSchemes.workloadSchemeById':
		| TempoWorkloadScheme
		| { ok: true; status: number; body?: unknown };
	'worklogAttributeValues.createMany':
		| (
				| {
						ok?: boolean | null;
						status?: number | null;
						body?: TempoJsonValue | null;
				  }
				| { ok: true; status: number; body?: unknown }
		  )
		| {
				/** Tempo accepted the call; it answered with no body. */ success: true;
		  };
	'worklogAttributeValues.search':
		| Array<TempoWorkAttributeValuesByWorklog>
		| { ok: true; status: number; body?: unknown };
	'worklogs.create':
		| TempoWorklog
		| { ok: true; status: number; body?: unknown };
	'worklogs.createMany':
		| Array<TempoWorklog>
		| { ok: true; status: number; body?: unknown };
	'worklogs.delete':
		| (
				| {
						ok?: boolean | null;
						status?: number | null;
						body?: TempoJsonValue | null;
				  }
				| { ok: true; status: number; body?: unknown }
		  )
		| {
				/** Tempo accepted the call; it answered with no body. */ success: true;
		  };
	'worklogs.get': TempoWorklog | { ok: true; status: number; body?: unknown };
	'worklogs.list':
		| TempoPageableWorklog
		| { ok: true; status: number; body?: unknown };
	'worklogs.listByAccount':
		| TempoPageableWorklog
		| { ok: true; status: number; body?: unknown };
	'worklogs.listByIssue':
		| TempoPageableWorklog
		| { ok: true; status: number; body?: unknown };
	'worklogs.listByProject':
		| TempoPageableWorklog
		| { ok: true; status: number; body?: unknown };
	'worklogs.listByTeam':
		| TempoPageableWorklog
		| { ok: true; status: number; body?: unknown };
	'worklogs.listByUser':
		| TempoPageableWorklog
		| { ok: true; status: number; body?: unknown };
	'worklogs.mapJiraIds':
		| TempoPageableWorklogIdMapper
		| { ok: true; status: number; body?: unknown };
	'worklogs.mapTempoIds':
		| TempoPageableWorklogIdMapper
		| { ok: true; status: number; body?: unknown };
	'worklogs.search':
		| TempoPageableWorklog
		| { ok: true; status: number; body?: unknown };
	'worklogs.update':
		| TempoWorklog
		| { ok: true; status: number; body?: unknown };
	'worklogs.workAttributeValueForWorklog':
		| TempoWorkAttributeValue
		| { ok: true; status: number; body?: unknown };
	'worklogs.workAttributeValuesForWorklog':
		| TempoWorkAttributeValueResults
		| { ok: true; status: number; body?: unknown };
};
