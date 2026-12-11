// Generated from Hubstaff's OpenAPI spec (https://api.hubstaff.com/v2/docs,
// fetched 2026-12-11); hubstaff-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every declared field optional and nullable. Zod preserves additional
// response fields at runtime. Regenerate rather than edit.

export type HubstaffJsonValue =
	| null
	| boolean
	| number
	| string
	| HubstaffJsonValue[]
	| { [key: string]: HubstaffJsonValue | undefined };

export const HUBSTAFF_OPERATION_IDS = [
	'activities.list',
	'activities.listDaily',
	'activities.listDailyForProject',
	'activities.listForProject',
	'activities.listLastActivities',
	'activities.listLastActivitiesForProject',
	'activities.listUpdates',
	'activities.listUpdatesForOrganizationDaily',
	'activities.listUpdatesForProjectDaily',
	'activities.listUpdatesForProjectHourly',
	'appAndUrlTrackingSettings.list',
	'appAndUrlTrackingSettings.update',
	'attendanceSchedules.create',
	'attendanceSchedules.list',
	'attendanceSchedules.update',
	'attendanceShifts.list',
	'auditLogEntries.list',
	'budgets.get',
	'budgets.listBudgetHistories',
	'budgets.listBudgetHistoriesForOrganization',
	'budgets.listBudgetHistoriesForProject',
	'clientInvoices.list',
	'clients.create',
	'clients.get',
	'clients.list',
	'clients.update',
	'clients.updateMetadata',
	'errors.list',
	'globalTodos.create',
	'globalTodos.delete',
	'globalTodos.list',
	'globalTodos.update',
	'holidays.list',
	'ignoredUserMatches.list',
	'ignoredUserPatterns.list',
	'insights.listActivity',
	'insights.listFocusTime',
	'insights.listIdleTime',
	'insights.listMeetings',
	'insights.listWorkTimeClassification',
	'integrations.list',
	'integrations.listIntegrationLinks',
	'integrations.listProjectLinks',
	'integrations.listUserLinks',
	'inviteLinks.create',
	'inviteLinks.delete',
	'inviteLinks.update',
	'invites.bulk',
	'invites.create',
	'invites.delete',
	'invites.get',
	'invites.list',
	'invites.update',
	'jobSites.addRules',
	'jobSites.create',
	'jobSites.get',
	'jobSites.list',
	'jobSites.removeRules',
	'jobSites.update',
	'jobSites.updateRules',
	'jobTypes.list',
	'limits.get',
	'limits.listLimitHistories',
	'manualTimeRequests.get',
	'manualTimeRequests.list',
	'manualTimeRequests.status',
	'memberLimits.create',
	'memberLimits.delete',
	'memberLimits.get',
	'memberLimits.list',
	'memberLimits.update',
	'members.create',
	'members.list',
	'members.listForProject',
	'members.listForTeam',
	'members.updateMembers',
	'members.updateMembersForProject',
	'members.updateMembersForTeam',
	'networkLocations.create',
	'networkLocations.delete',
	'networkLocations.get',
	'networkLocations.list',
	'networkLocations.update',
	'notes.get',
	'notes.list',
	'notes.listForProject',
	'organizations.create',
	'organizations.get',
	'organizations.list',
	'organizations.listSeats',
	'organizations.listWorkBreakProjects',
	'organizations.updateMetadata',
	'overtimePolicies.archive',
	'overtimePolicies.create',
	'overtimePolicies.get',
	'overtimePolicies.list',
	'overtimePolicies.restore',
	'overtimePolicies.update',
	'payrollAdjustments.create',
	'payrollAdjustments.delete',
	'payrollAdjustments.get',
	'payrollAdjustments.list',
	'payrollAdjustments.update',
	'payrollMembers.get',
	'payrollMembers.list',
	'payrollMembers.update',
	'projects.create',
	'projects.get',
	'projects.list',
	'projects.update',
	'projects.updateMetadata',
	'rates.list',
	'screenshotSettings.list',
	'screenshotSettings.update',
	'smartNotificationRules.create',
	'smartNotificationRules.delete',
	'smartNotificationRules.get',
	'smartNotificationRules.list',
	'smartNotificationRules.toggleStatus',
	'smartNotificationRules.update',
	'smartNotifications.list',
	'tasks.create',
	'tasks.delete',
	'tasks.get',
	'tasks.list',
	'tasks.listForOrganization',
	'tasks.listForProject',
	'tasks.update',
	'tasks.updateMetadata',
	'teamInvoices.list',
	'teamPayments.create',
	'teamPayments.get',
	'teamPayments.list',
	'teams.create',
	'teams.delete',
	'teams.get',
	'teams.list',
	'teams.listProjects',
	'teams.update',
	'teams.updateMetadata',
	'teams.updateProjects',
	'timeEditLogs.list',
	'timeEditLogs.listForProject',
	'timeEntries.create',
	'timeOffBalances.create',
	'timeOffBalances.list',
	'timeOffPolicies.archive',
	'timeOffPolicies.create',
	'timeOffPolicies.delete',
	'timeOffPolicies.get',
	'timeOffPolicies.list',
	'timeOffPolicies.listUserPolicies',
	'timeOffPolicies.restore',
	'timeOffPolicies.update',
	'timeOffRequests.create',
	'timeOffRequests.delete',
	'timeOffRequests.get',
	'timeOffRequests.list',
	'timeOffRequests.status',
	'timeOffRequests.update',
	'timesheets.list',
	'timesheets.update',
	'toolClassifications.list',
	'toolClassifications.listToolCategories',
	'toolClassifications.update',
	'toolUsages.list',
	'toolUsages.listDaily',
	'toolUsages.listDailyForProject',
	'toolUsages.listForProject',
	'trackingStates.list',
	'unusualActivities.list',
	'users.get',
	'users.me',
	'webhooks.activate',
	'webhooks.createForOrganization',
	'webhooks.createForProject',
	'webhooks.createForUser',
	'webhooks.delete',
	'webhooks.get',
] as const;

export type HubstaffOperationId = (typeof HUBSTAFF_OPERATION_IDS)[number];

/** Activity model */
export type HubstaffActivity = {
	/** Activity ID */
	id?: number | null;
	/** Organization date */
	date?: string | null;
	/** When the record was created */
	created_at?: string | null;
	/** When the record was last updated */
	updated_at?: string | null;
	/** Time slot */
	time_slot?: string | null;
	/** Date and time tracking was started within time slot */
	starts_at?: string | null;
	/** User ID */
	user_id?: number | null;
	/** Project ID */
	project_id?: number | null;
	/** Task ID */
	task_id?: number | null;
	/** The amount of time the keyboard was active within the time worked in seconds */
	keyboard?: number | null;
	/** The amount of time the mouse was active within the time worked in seconds */
	mouse?: number | null;
	/** The amount of time the keyboard or mouse was active within the time worked in seconds */
	overall?: number | null;
	/** Total time worked in seconds */
	tracked?: number | null;
	/** Total time worked in seconds with input tracking enabled (keyboard, mouse) */
	input_tracked?: number | null;
	/** Whether the source can and had input tracking enabled activities (keyboard, mouse) */
	tracks_input?: boolean | null;
	/** Remote vs in-office status: unknown, remote, or on_site */
	location_type?: string | null;
	/** Whether the time is billable */
	billable?: boolean | null;
	/** Whether the time has been marked paid */
	paid?: boolean | null;
	/** Whether the time has been invoiced to a client */
	client_invoiced?: boolean | null;
	/** Whether the time has been invoiced for a team member */
	team_invoiced?: boolean | null;
	/** Whether the time is locked */
	immutable?: boolean | null;
	/** The timesheet for this activity */
	timesheet_id?: number | null;
	/** Whether the timesheet is locking this activity */
	timesheet_locked?: boolean | null;
	/** The type of activity this is */
	time_type?: string | null;
	/** Which client the activity originated from */
	client?: string | null;
};

/** AppAndUrlTrackingSetting model */
export type HubstaffAppAndUrlTrackingSetting = {
	/** The member user ID */
	user_id?: number | null;
	/** Track Apps & URLs setting: off, apps, or apps_and_urls */
	app_and_url_tracking?: string | null;
};

/** AttendanceSchedule model */
export type HubstaffAttendanceSchedule = {
	/** Attendance schedule ID */
	id?: number | null;
	/** User ID */
	user_id?: number | null;
	/** Organization ID */
	organization_id?: number | null;
	/** When the record was created */
	created_at?: string | null;
	/** When the record was last updated */
	updated_at?: string | null;
	/** Shift start date */
	start_date?: string | null;
	/** What time zone to use */
	use_time_zone?: string | null;
	/** Shift start time (only hh:mm:ss */
	start_time?: string | null;
	/** Shift duration */
	duration?: number | null;
	/** Minimum shift time */
	minimum_time?: number | null;
	/** Shift repetition schedule */
	repeat_schedule?: string | null;
	/** Shift end date */
	repeat_until?: string | null;
	/** Shift repetition week days */
	weekdays?: Array<string> | null;
	/** Excluded dates from the repetition schedule */
	excluded_dates?: Array<string> | null;
};

/** AttendanceShift model */
export type HubstaffAttendanceShift = {
	/** Attendance shift ID */
	id?: number | null;
	/** User ID */
	user_id?: number | null;
	/** Organization ID */
	organization_id?: number | null;
	/** Attendance schedule ID */
	attendance_schedule_id?: number | null;
	/** When the record was created */
	created_at?: string | null;
	/** When the record was last updated */
	updated_at?: string | null;
	/** Shift date */
	date?: string | null;
	/** Shift start time */
	start_time?: string | null;
	/** Shift duration */
	duration?: number | null;
	/** Minimum shift time */
	minimum_time?: number | null;
	/** Shift status */
	status?: string | null;
	/** Actual shift start time */
	actual_start_time?: string | null;
	/** Actual shift stop time */
	actual_stop_time?: string | null;
	/** Shift actual duration */
	actual_duration?: number | null;
};

export type HubstaffBudget = {
	/** The budget type */
	type?: string | null;
	/** The budget rate type */
	rate?: string | null;
	/** The budget cost limit */
	cost?: number | null;
	/** The budget hours limit */
	hours?: number | null;
	/** The budget start date */
	start_date?: string | null;
	alerts?: {
		/** The budget near limit percentage */
		near_limit?: number | null;
		/** Whether budget notifications are enabled */
		notify_enabled?: boolean | null;
		/** Whether to notify all project members */
		notify_all_members?: boolean | null;
		/** The group to notify */
		notify_group?: string | null;
	} | null;
	/** The budget recurrence frequency */
	recurrence?: string | null;
	/** Day of week (0-6, 0=Sunday) for weekly recurrence, or day of month (1-31) for monthly recurrence */
	recurrence_start?: number | null;
	/** Whether the budget includes non-billable time */
	include_non_billable?: boolean | null;
	/** Whether to stop timers when budget is reached */
	stop_timer_when_budget_reached?: boolean | null;
	/** The budget percentage at which timers stop */
	stop_at?: number | null;
};

/** BudgetHistory model */
export type HubstaffBudgetHistory = {
	/** the budget history ID */
	id?: number | null;
	/** The project ID the budget is for */
	project_id?: number | null;
	/** The client ID the budget is for */
	client_id?: number | null;
	budget?: HubstaffBudget | null;
	/** The start date of the budget */
	start_date?: string | null;
	/** The stop date of the budget */
	stop_date?: string | null;
	/** The amount spent. Either cost or hours depending on the budget type */
	spent?: number | null;
	/** When the record was created */
	created_at?: string | null;
	/** When the record was last updated */
	updated_at?: string | null;
};

/** BulkInviteResult model */
export type HubstaffBulkInviteResult = {
	/** Invite counts */
	summary?: {
		/** Number of invites created */
		successful?: number | null;
		/** Number of failed invites, rate-limited included */
		failed?: number | null;
		/** Whether processing stopped on the rate limit */
		rate_limited?: boolean | null;
	} | null;
	/** Per-invite results */
	results?: {
		/** Created invites */
		success?: Array<{
			/** Invite ID */
			id?: number | null;
			/** Invited email */
			email?: string | null;
		}> | null;
		/** Invites that were not created */
		failed?: Array<{
			/** Invited email */
			email?: string | null;
			/** Failure reason */
			reason?: string | null;
			/** Error message */
			message?: string | null;
		}> | null;
	} | null;
	/** Organization invite rate limit after this request */
	rate_limit?: {
		/** Invites left in the current window */
		remaining?: number | null;
		/** Seconds until the window resets */
		reset_in?: number | null;
	} | null;
};

/** Client model */
export type HubstaffClient = {
	/** Client ID */
	id?: number | null;
	/** Organization ID */
	organization_id?: number | null;
	/** Client Name */
	name?: string | null;
	/** Emails to default send invoices to */
	emails?: Array<string> | null;
	/** Phone Number */
	phone?: string | null;
	/** Address */
	address?: string | null;
	/** List of projects */
	project_ids?: Array<number> | null;
	/** True if the organizations invoice notes will be used */
	inherit_invoice_notes?: boolean | null;
	/** Notes (Shown on invoices) */
	invoice_notes?: string | null;
	/** True if the organizations net terms will be used */
	inherit_net_terms?: boolean | null;
	/** Amount of days the invoice must be paid once created */
	net_terms?: string | null;
	/** Client status */
	status?: string | null;
	/** When the record was created */
	created_at?: string | null;
	/** When the record was last updated */
	updated_at?: string | null;
	budget?: HubstaffBudget | null;
	/** Metadata attached to the client */
	metadata?: Record<string, HubstaffJsonValue> | null;
};

/** ClientInvoice model */
export type HubstaffClientInvoice = {
	/** Organization ID */
	organization_id?: number | null;
	/** Invoice status */
	status?: string | null;
	/** The user who created the invoice */
	author_id?: number | null;
	/** Invoice number */
	number?: string | null;
	/** Invoice PO number */
	po_number?: string | null;
	/** Invoice notes */
	notes?: string | null;
	/** Invoice currency */
	currency?: string | null;
	/** Grand total */
	grand_total?: number | null;
	/** Amount paid */
	paid_amount?: number | null;
	/** Tax 1 percentage to apply to sub total for enabled line items */
	tax_1?: number | null;
	/** Tax 2 percentage to apply to sub total for enabled line items */
	tax_2?: number | null;
	/** Discount percentage to apply to before taxes for enabled line items */
	discount?: number | null;
	/** Invoice issue date */
	issue_date?: string | null;
	/** Invoice due date */
	due_date?: string | null;
	/** When the record was created */
	created_at?: string | null;
	/** When the record was last updated */
	updated_at?: string | null;
	/** List of invoice line items */
	line_items?: Array<HubstaffInvoiceLineItem> | null;
	/** View only URL */
	viewer_url?: string | null;
	/** Client invoice ID */
	id?: number | null;
	/** Client ID this invoice is for */
	client_id?: number | null;
};

/** DailyActivity model */
export type HubstaffDailyActivity = {
	/** Daily activity ID */
	id?: number | null;
	/** Organization date */
	date?: string | null;
	/** User ID */
	user_id?: number | null;
	/** Project ID */
	project_id?: number | null;
	/** Task ID */
	task_id?: number | null;
	/** The amount of time (subset of tracked) the keyboard was active within the time worked in seconds */
	keyboard?: number | null;
	/** The amount of time (subset of tracked) the mouse was active within the time worked in seconds */
	mouse?: number | null;
	/** The amount of time (subset of tracked) the keyboard or mouse was active within the time worked in seconds */
	overall?: number | null;
	/** Total time worked in seconds */
	tracked?: number | null;
	/** Total time worked in seconds (subset of tracked) with input tracking enabled (keyboard, mouse) */
	input_tracked?: number | null;
	/** The amount of manual time in seconds (subset of tracked) */
	manual?: number | null;
	/** The amount of idle time in seconds (subset of tracked) */
	idle?: number | null;
	/** The amount of resumed time in seconds (subset of tracked) */
	resumed?: number | null;
	/** The amount of billable time in seconds (subset of tracked) */
	billable?: number | null;
	/** The amount of work break time in seconds (subset of tracked) */
	work_break?: number | null;
	/** When the record was created */
	created_at?: string | null;
	/** When the record was last updated */
	updated_at?: string | null;
};

/** DailyToolUsage model */
export type HubstaffDailyToolUsage = {
	/** Daily Tool Usage ID */
	id?: number | null;
	/** URL site or application name */
	name?: string | null;
	/** Tool type: application or url */
	tool_type?: string | null;
	/** Organization date */
	date?: string | null;
	/** User ID */
	user_id?: number | null;
	/** Project ID */
	project_id?: number | null;
	/** Task ID */
	task_id?: number | null;
	/** Total time in seconds spent on this tool */
	tracked?: number | null;
	/** Number of times the app was brought to focus */
	activations?: number | null;
	/** When the record was created */
	created_at?: string | null;
	/** When the record was last updated */
	updated_at?: string | null;
};

/** ErrorCode model */
export type HubstaffErrorCode = {
	/** Numeric error code, as returned in error_code */
	code?: number | null;
	/** Stable error key */
	key?: string | null;
	/** Default error message */
	message?: string | null;
};

/** GlobalTodo model */
export type HubstaffGlobalTodo = {
	/** Global Todo ID */
	id?: number | null;
	/** Global Todo name */
	name?: string | null;
	/** Global Todo status */
	status?: string | null;
	/** True if global todo is enabled for newly added projects */
	add_new_projects_enabled?: boolean | null;
	/** When the record was created */
	created_at?: string | null;
	/** When the record was last updated */
	updated_at?: string | null;
};

/** Holiday model */
export type HubstaffHoliday = {
	/** Holiday ID */
	id?: number | null;
	/** Organization ID */
	organization_id?: number | null;
	/** Holiday name */
	name?: string | null;
	/** Automatically add new members to this holiday */
	auto_add_new_users?: boolean | null;
	/** Whether the holiday will be paid for members. */
	paid?: boolean | null;
	/** Holiday time to be paid in seconds. */
	amount_used?: number | null;
	/** When the record was created */
	created_at?: string | null;
	/** When the record was last updated */
	updated_at?: string | null;
	/** Holiday date */
	date?: string | null;
};

/** Hubstaff_Public_V2_Entities_Insights_Activity model */
export type HubstaffHubstaffPublicV2EntitiesInsightsActivity = {
	/** Member's dominant tracked location that day (remote | on_site | unknown); only present with remote_vs_office */
	location?: string | null;
	/** Organization-timezone date */
	date?: string | null;
	/** User ID */
	user_id?: number | null;
	/** Project ID */
	project_id?: number | null;
	/** Active seconds (activity numerator) */
	overall?: number | null;
	/** Tracked seconds with input monitoring (denominator) */
	input_tracked?: number | null;
};

/** Hubstaff_Public_V2_Entities_Insights_FocusTime model */
export type HubstaffHubstaffPublicV2EntitiesInsightsFocusTime = {
	/** Member's dominant tracked location that day (remote | on_site | unknown); only present with remote_vs_office */
	location?: string | null;
	/** Organization-timezone date */
	date?: string | null;
	/** User ID */
	user_id?: number | null;
	/** Project ID */
	project_id?: number | null;
	/** Time in qualifying focus sessions */
	focus_seconds?: number | null;
	/** Number of focus sessions */
	focus_sessions_count?: number | null;
	/** Total tracked seconds (focus % denominator) */
	tracked?: number | null;
};

/** Hubstaff_Public_V2_Entities_Insights_IdleTime model */
export type HubstaffHubstaffPublicV2EntitiesInsightsIdleTime = {
	/** Member's dominant tracked location that day (remote | on_site | unknown); only present with remote_vs_office */
	location?: string | null;
	/** Organization-timezone date */
	date?: string | null;
	/** User ID */
	user_id?: number | null;
	/** Project ID */
	project_id?: number | null;
	/** Idle time in seconds */
	idle_seconds?: number | null;
	/** Total tracked time in seconds */
	worked_seconds?: number | null;
};

/** Hubstaff_Public_V2_Entities_Insights_Meetings model */
export type HubstaffHubstaffPublicV2EntitiesInsightsMeetings = {
	/** Member's dominant tracked location that day (remote | on_site | unknown); only present with remote_vs_office */
	location?: string | null;
	/** Organization-timezone date */
	date?: string | null;
	/** User ID */
	user_id?: number | null;
	/** Total meeting time in seconds */
	meetings_seconds?: number | null;
	/** Number of meetings attended */
	meetings_count?: number | null;
	/** Meeting cost from hourly pay rates; null unless the caller may see payment info */
	cost?: number | null;
};

/** Hubstaff_Public_V2_Entities_Insights_WorkTimeClassification model */
export type HubstaffHubstaffPublicV2EntitiesInsightsWorkTimeClassification = {
	/** Member's dominant tracked location that day (remote | on_site | unknown); only present with remote_vs_office */
	location?: string | null;
	/** Organization-timezone date */
	date?: string | null;
	/** User ID */
	user_id?: number | null;
	/** Project ID */
	project_id?: number | null;
	/** Total tracked seconds */
	tracked?: number | null;
	/** Core-productive seconds */
	core?: number | null;
	/** Non-core seconds */
	non_core?: number | null;
	/** Unproductive seconds */
	unproductive?: number | null;
};

/** IgnoredUserMatch model */
export type HubstaffIgnoredUserMatch = {
	/** Ignored user match ID */
	id?: number | null;
	/** Matched pattern ID */
	pattern_id?: number | null;
	/** Device the match was seen on */
	device_id?: number | null;
	/** Attribute that was matched */
	match_type?: string | null;
	/** Matched value */
	value?: string | null;
	/** When the match was last seen */
	last_seen_at?: string | null;
	/** When the record was created */
	created_at?: string | null;
	/** When the record was last updated */
	updated_at?: string | null;
};

/** IgnoredUserPattern model */
export type HubstaffIgnoredUserPattern = {
	/** Ignored user pattern ID */
	id?: number | null;
	/** Attribute the pattern is matched against */
	match_type?: string | null;
	/** Wildcard pattern (supports *) */
	pattern?: string | null;
	/** When the record was created */
	created_at?: string | null;
	/** When the record was last updated */
	updated_at?: string | null;
};

/** Integration model */
export type HubstaffIntegration = {
	/** Integration ID */
	id?: number | null;
	/** Integration name */
	name?: string | null;
	/** Organization ID */
	organization_id?: number | null;
	/** Integration type */
	type?: string | null;
	/** Last time the integration was synced */
	last_sync_at?: string | null;
	/** When the record was created */
	created_at?: string | null;
	/** When the record was last updated */
	updated_at?: string | null;
	/** Status */
	status?: string | null;
	/** Disabled reason */
	disabled_reason?: string | null;
};

/** IntegrationProjectLink model */
export type HubstaffIntegrationProjectLink = {
	/** Project ID */
	project_id?: number | null;
	/** When the record was created */
	created_at?: string | null;
	/** When the record was last updated */
	updated_at?: string | null;
	/** Integration remote ID */
	remote_id?: string | null;
	/** Integration remote alternate ID */
	remote_alternate_id?: string | null;
	/** Status */
	status?: string | null;
	/** Disabled reason */
	disabled_reason?: string | null;
	/** Integration ID */
	integration_id?: number | null;
	/** Integration type */
	integration_type?: string | null;
	/** Integration name */
	integration_name?: string | null;
	/** Integration status */
	integration_status?: string | null;
	/** Disabled reason */
	integration_disabled_reason?: string | null;
};

/** IntegrationUserLink model */
export type HubstaffIntegrationUserLink = {
	/** User ID */
	user_id?: number | null;
	/** When the record was created */
	created_at?: string | null;
	/** When the record was last updated */
	updated_at?: string | null;
	/** Integration remote ID */
	remote_id?: string | null;
	/** Status */
	status?: string | null;
	/** True if the user has authenticated with the remote system */
	connected?: boolean | null;
	/** Disabled reason */
	disabled_reason?: string | null;
	/** Integration ID */
	integration_id?: number | null;
	/** Integration type */
	integration_type?: string | null;
	/** Integration name */
	integration_name?: string | null;
	/** Integration status */
	integration_status?: string | null;
	/** Disabled reason */
	integration_disabled_reason?: string | null;
};

/** Invite model */
export type HubstaffInvite = {
	/** Invite ID */
	id?: number | null;
	/** Invite email */
	email?: string | null;
	/** User ID for who created the invite */
	invited_by_id?: number | null;
	/** Pay rate */
	pay_rate?: string | null;
	/** Projects to add the user to once invite is accepted */
	project_ids?: Array<number> | null;
	/** The role they will be added as once accepted */
	role?: string | null;
	/** Invite status */
	status?: string | null;
	/** When the invite was accepted */
	accepted_at?: string | null;
	/** Whether the user can track time */
	trackable?: boolean | null;
	/** When the record was created */
	created_at?: string | null;
	/** When the record was last updated */
	updated_at?: string | null;
};

/** InviteLink model */
export type HubstaffInviteLink = {
	/** Invite link ID */
	id?: number | null;
	/** Invite link name */
	name?: string | null;
	/** Shareable invite URL */
	url?: string | null;
	/** The role users joining via the link will be added as (project_user or project_viewer). Null when no role is assigned (legacy links) */
	role?: string | null;
	/** Invite link status (active, disabled or expired). The expiry cause is derivable from expires_on and use_cap/used_count */
	status?: string | null;
	/** Whether the link is enabled */
	enabled?: boolean | null;
	/** Whether the link can be deleted (false for the organization's default link) */
	deletable?: boolean | null;
	/** Expiration date (null means the link never expires) */
	expires_on?: string | null;
	/** Maximum number of joins allowed (null means unlimited) */
	use_cap?: number | null;
	/** Number of users who joined via the link */
	used_count?: number | null;
	/** Projects users are added to when joining via the link */
	project_ids?: Array<number> | null;
	/** Teams users are added to when joining via the link */
	team_ids?: Array<number> | null;
	/** Pay rate assigned to users joining via the link */
	pay_rate?: string | null;
	/** When the record was created */
	created_at?: string | null;
	/** When the record was last updated */
	updated_at?: string | null;
};

export type HubstaffInvoiceLineItem = {
	/** Invoice item id */
	id?: number | null;
	/** When the record was created */
	created_at?: string | null;
	/** When the record was last updated */
	updated_at?: string | null;
	/** Item description */
	description?: string | null;
	/** Item quantity */
	quantity?: number | null;
	/** Item price */
	unit_price?: number | null;
	/** True if this line item was generated */
	generated?: boolean | null;
	generated_data?: {
		/** Time worked in seconds for generated data */
		duration?: number | null;
		/** Hourly rates used for generated data */
		rates?: Array<number> | null;
		/** The grouping mode used for the generated data */
		grouping?: string | null;
		/** User ids included in generated data */
		user_ids?: Array<number> | null;
		/** Project ids included in generated data */
		project_ids?: Array<number> | null;
		/** Tasks ids included in generated data (Client invoices only) */
		task_ids?: Array<number> | null;
		/** The start date for the time include in the generated data */
		start_date?: string | null;
		/** The stop date for the time include in the generated data */
		stop_date?: string | null;
	} | null;
	/** Item tax 1 */
	tax_1?: boolean | null;
	/** Item tax 2 */
	tax_2?: boolean | null;
	/** Item discount */
	discount?: boolean | null;
};

/** JobSite model */
export type HubstaffJobSite = {
	/** Job Site ID */
	id?: number | null;
	/** Organization ID */
	organization_id?: number | null;
	/** Job site name */
	name?: string | null;
	/** Job site status */
	status?: string | null;
	/** Job site address */
	address?: string | null;
	/** Job site latitude, a decimal string */
	latitude?: string | null;
	/** Job site longitude, a decimal string */
	longitude?: string | null;
	/** Job site radius */
	radius?: number | null;
	/** When the record was created */
	created_at?: string | null;
	/** When the record was last updated */
	updated_at?: string | null;
	/** Last visit time */
	last_visited_at?: string | null;
	/** Job site rules */
	rules?: Array<HubstaffJobSiteRule> | null;
};

export type HubstaffJobSiteRule = {
	/** Job Site Rule ID */
	id?: number | null;
	/** The enter action */
	enter_action?: string | null;
	/** The exit action */
	exit_action?: string | null;
	/** List of user IDs to set for this rule */
	user_ids?: Array<number> | null;
	/** List of team IDs to set for this rule */
	team_ids?: Array<number> | null;
	/** Project ID to auto start when enter_action is set to track */
	start_project_id?: number | null;
	/** Task ID to auto start when enter_action is set to track */
	start_task_id?: number | null;
};

/** JobTypeList model */
export type HubstaffJobTypeList = {
	/** Job type names */
	job_types?: Array<string> | null;
};

/** LastActivity model */
export type HubstaffLastActivity = {
	/** Last client activity of user */
	last_client_activity?: string | null;
	/** Whether we consider the user online or not */
	online?: boolean | null;
	/** Last project ID the user worked on */
	last_project_id?: number | null;
	/** Last task ID the user worked on */
	last_task_id?: number | null;
	/** User ID */
	user_id?: number | null;
};

/** LimitHistory model */
export type HubstaffLimitHistory = {
	/** the limit history ID */
	id?: number | null;
	/** User ID */
	user_id?: number | null;
	/** The type of limit history */
	limit_type?: string | null;
	/** The start date of limit history */
	start_date?: string | null;
	/** The end date of limit history */
	stop_date?: string | null;
	/** The start time of limit history */
	start_time?: string | null;
	/** The end time of limit history */
	stop_time?: string | null;
	/** How much time is allowed to track (seconds) */
	total?: number | null;
	/** How much time is tracked (seconds) */
	used?: number | null;
	/** When the record was created */
	created_at?: string | null;
	/** When the record was last updated */
	updated_at?: string | null;
};

/** ManualTimeRequest model */
export type HubstaffManualTimeRequest = {
	/** Manual time request ID */
	id?: number | null;
	/** Member (user) ID who submitted the request */
	member_id?: number | null;
	/** Project ID */
	project_id?: number | null;
	/** Task ID if associated with a task */
	task_id?: number | null;
	/** Start time of the manual time entry */
	start_time?: string | null;
	/** Stop time of the manual time entry */
	stop_time?: string | null;
	/** When the request was submitted */
	submitted_at?: string | null;
	/** When the request was approved */
	approved_at?: string | null;
	/** When the request was denied */
	denied_at?: string | null;
	/** Duration in seconds */
	duration_seconds?: number | null;
	/** Notes for the time entry */
	notes?: string | null;
	/** Status: submitted, approved, or denied */
	status?: string | null;
	/** ID of user who approved or denied (approved_by when approved, denied_by when denied) */
	reviewer_id?: number | null;
	/** Reason for denial (only present when status is denied) */
	denial_reason?: string | null;
	/** Organization ID */
	organization_id?: number | null;
	/** Calendar date (org tz) from start_time. The list date[] filter is overlap on starts/stops (in_range). */
	date?: string | null;
	/** Whether the time is billable */
	billable?: boolean | null;
	/** Reason the manual time was submitted */
	reason_to_submit?: string | null;
	/** User ID who submitted the request */
	submitted_by_id?: number | null;
	/** User ID who approved the request */
	approved_by_id?: number | null;
	/** User ID who denied the request */
	denied_by_id?: number | null;
	/** Original filename of attachment if present */
	attachment_original_filename?: string | null;
	/** When the record was created */
	created_at?: string | null;
	/** When the record was last updated */
	updated_at?: string | null;
};

/** MemberLimit model */
export type HubstaffMemberLimit = {
	/** Member limit group ID */
	id?: number | null;
	/** Member limit type */
	type?: string | null;
	/** Rate used when type is cost */
	rate?: string | null;
	/** Cost limit when type is cost */
	cost?: number | null;
	/** Hours limit when type is hours */
	hours?: number | null;
	/** Start date for fixed (non-recurring) budgets */
	start_date?: string | null;
	/** Budget recurrence period */
	recurrence?: string | null;
	/** Weekly: day of week (0=Sunday through 6=Saturday). Monthly: day of month (1-31). */
	recurrence_start?: number | null;
	/** Project-level alert settings shared by all member limit groups on the project */
	alerts?: Record<string, HubstaffJsonValue> | null;
	/** User IDs assigned to this member limit group */
	member_ids?: Array<number> | null;
	/** When the record was created */
	created_at?: string | null;
	/** When the record was last updated */
	updated_at?: string | null;
};

export type HubstaffMemberProfileFields = {
	/** The identifier for the custom field. This is used on the organization members endpoint. */
	key?: string | null;
	/** The type of the custom field */
	type?: string | null;
	/** The label for the custom field */
	title?: string | null;
	/** When the custom field was created */
	created_on?: string | null;
	/** User ID who created the custom field */
	created_by_id?: number | null;
};

export type HubstaffNestedProjectMember = {
	/** Pay rate */
	pay_rate?: string | null;
	/** Bill rate */
	bill_rate?: string | null;
	/** Currency of pay and bill rates */
	currency?: string | null;
	/** Membership role */
	membership_role?: string | null;
	/** Membership status */
	membership_status?: string | null;
	/** When the member was added to the organization/project */
	created_at?: string | null;
	/** When the membership was last updated */
	updated_at?: string | null;
	/** When the member was removed */
	removed_at?: string | null;
	/** Last client activity of user */
	last_client_activity?: string | null;
	/** Team ID */
	team_id?: number | null;
	profile?: HubstaffOrganizationMemberProfile | null;
	/** Project ID */
	project_id?: number | null;
	/** Project type (project, work_order, work_break) */
	project_type?: string | null;
	/** Project status (active, archived, deleted) */
	project_status?: string | null;
};

/** NetworkLocation model */
export type HubstaffNetworkLocation = {
	/** Network location ID */
	id?: number | null;
	/** Location name */
	name?: string | null;
	/** Location type: on_site or remote */
	location_type?: string | null;
	/** List of IP addresses */
	ips?: Array<string> | null;
	/** List of MAC addresses */
	macs?: Array<string> | null;
	/** false = auto-detected; true = created/edited. Auto-detected locations expire after 16 days of inactivity. */
	manual?: boolean | null;
	/** Last network activity match. Drives auto-expiry for auto-detected locations. */
	last_seen_at?: string | null;
	/** When the record was created */
	created_at?: string | null;
	/** When the record was last updated */
	updated_at?: string | null;
};

/** Note model */
export type HubstaffNote = {
	/** Note ID */
	id?: number | null;
	/** Organization date */
	date?: string | null;
	/** Time slot */
	time_slot?: string | null;
	/** Date and time note was recorded in the time slot */
	recorded_at?: string | null;
	/** When the record was created */
	created_at?: string | null;
	/** When the record was last updated */
	updated_at?: string | null;
	/** Note description */
	note?: string | null;
	/** User ID */
	user_id?: number | null;
	/** Project ID */
	project_id?: number | null;
	/** Task ID */
	task_id?: number | null;
};

/** Organization model */
export type HubstaffOrganization = {
	/** Organization ID */
	id?: number | null;
	/** Organization name */
	name?: string | null;
	/** Organization status */
	status?: string | null;
	/** When the record was created */
	created_at?: string | null;
	/** When the record was last updated */
	updated_at?: string | null;
	member_profile_fields?: Array<HubstaffMemberProfileFields> | null;
	/** Metadata attached to the organization. Only returned to users who can manage the organization */
	metadata?: Record<string, HubstaffJsonValue> | null;
	/** Invite URL. Only returned to users who can manage invite links */
	invite_url?: string | null;
};

/** OrganizationAuditLogEntry model */
export type HubstaffOrganizationAuditLogEntry = {
	/** Audit log entry ID */
	id?: number | null;
	/** Organization ID */
	organization_id?: number | null;
	/** Subject user ID (may be null) */
	subject_user_id?: number | null;
	/** The event action (e.g. location_changed) */
	action?: string | null;
	/** Record type the action was applied to */
	record_type?: string | null;
	/** Record ID the action was applied to */
	record_id?: number | null;
	/** Actor user ID (may be null for system-initiated changes) */
	user_id?: number | null;
	/** IP address recorded with the event */
	ip?: string | null;
	/** Action-specific details, whitelisted per action */
	details?: Record<string, HubstaffJsonValue> | null;
	/** When the record was created */
	created_at?: string | null;
	/** When the record was last updated */
	updated_at?: string | null;
};

/** OrganizationMember model */
export type HubstaffOrganizationMember = {
	/** User ID */
	user_id?: number | null;
	/** Pay rate */
	pay_rate?: string | null;
	/** Bill rate */
	bill_rate?: string | null;
	/** Currency of pay and bill rates */
	currency?: string | null;
	/** Membership role */
	membership_role?: string | null;
	/** Membership status */
	membership_status?: string | null;
	/** When the member was added to the organization/project */
	created_at?: string | null;
	/** When the membership was last updated */
	updated_at?: string | null;
	/** When the member was removed */
	removed_at?: string | null;
	/** Last client activity of user */
	last_client_activity?: string | null;
	/** Related user object */
	user?: HubstaffUser | null;
	/** List of project memberships */
	project_members?: Array<HubstaffNestedProjectMember> | null;
	/** Pay period */
	pay_period?: string | null;
	/** Fixed pay rate */
	fixed_pay_rate?: string | null;
	/** Pay period week day (0 monday) */
	period_week_day?: number | null;
	/** Pay period start day */
	period_start_day?: number | null;
	/** Second pay period start day */
	period_second_start_day?: number | null;
	/** Date when the biweekly pay period must start */
	period_anchor_date?: string | null;
	/** Whether the member has tracking enabled, disabled or implicitly disabled */
	trackable?: string | null;
	/** A virtual membership role that takes into account the project memberships */
	effective_role?: string | null;
	profile?: HubstaffOrganizationMemberProfile | null;
	limits?: HubstaffOrganizationMemberLimits | null;
	/** How the member was provisioned: standard, scim, silent or sso */
	type?: string | null;
	/** Metadata attached to the member */
	metadata?: Record<string, HubstaffJsonValue> | null;
	/** View-only member flag */
	view_only?: boolean | null;
};

export type HubstaffOrganizationMemberLimits = {
	/** Whether the shifts are used to set allowance limits */
	limits_by_shifts?: boolean | null;
	/** The hours member is allowed to work weekly */
	weekly_limit?: number | null;
	/** The hours daily limit of the member */
	daily_limit?: number | null;
	/** The days when member is allowed to track time */
	dow_limit?: Array<string> | null;
	/** The hours member is expected to work weekly */
	expected_per_week?: number | null;
	/** The days when member is expected to track time */
	dow_expected?: Array<string> | null;
};

export type HubstaffOrganizationMemberProfile = {
	/** The job title of the member */
	job_title?: string | null;
	/** The job type of the member */
	job_type?: string | null;
	/** The location of the member */
	location?: string | null;
	/** The employee id of the member */
	employee_id?: string | null;
	/** The tax info of the member */
	tax_info?: string | null;
	/** The member's birthday (YYYY-MM-DD). If the year is not available, it will be 0000 */
	birthday?: string | null;
	/** The start date of the member */
	started_on?: string | null;
	/** Custom fields */
	custom_fields?: Record<string, HubstaffJsonValue> | null;
	/** The work phone number of the member */
	work_phone?: string | null;
	/** The personal phone number of the member */
	personal_phone?: string | null;
	/** The personal email address of the member */
	personal_email?: string | null;
	/** The department of the member */
	department?: string | null;
	/** The tax type of the member */
	tax_type?: string | null;
	/** Whether the member occupies a billing seat */
	occupied_seat?: boolean | null;
	/** The OS username of the member */
	os_username?: string | null;
	/** The employment type of the member */
	employment_type?: string | null;
	/** The workplace mode of the member */
	work_mode?: string | null;
	/** The in-office work percentage of the member */
	in_office_percent?: number | null;
	/** The remote work percentage of the member */
	remote_percent?: number | null;
	/** How the member is employed */
	employed_through?: string | null;
	/** The EOR or vendor name of the member */
	eor_name?: string | null;
	/** The account code of the member */
	account_code?: string | null;
	/** Employment comments for the member */
	employment_comments?: string | null;
	/** The contractual end date of the member */
	contractual_end_date?: string | null;
	/** The termination reason of the member */
	termination_reason?: string | null;
	/** The home address of the member */
	home_address?: string | null;
	/** The home address country of the member */
	home_address_country?: string | null;
	/** The home address state of the member */
	home_address_state?: string | null;
	/** The work address of the member */
	work_address?: string | null;
	/** The work address country of the member */
	work_address_country?: string | null;
	/** The work address state of the member */
	work_address_state?: string | null;
};

/** OrganizationSeat model */
export type HubstaffOrganizationSeat = {
	/** Number of paid seats */
	paid?: number | null;
	/** Number of occupied seats */
	occupied?: number | null;
	/** Number of open seats */
	open?: number | null;
};

export type HubstaffOvertimeDetail = {
	/** Overtime policy type this breakdown is attributed to: weekly or daily */
	policy_type?: string | null;
	/** Amount of overtime in seconds for this policy type */
	overtime?: number | null;
	/** The pay rate for this policy type's overtime. Can be null if no rate was recorded */
	overtime_pay_rate?: string | null;
	/** The overtime policy this breakdown is attributed to */
	overtime_policy_id?: number | null;
	/** The paid amount for this policy type's overtime, including the invoice discount and tax. Null for an older payment that is not from an invoice */
	amount?: string | null;
};

/** OvertimePolicy model */
export type HubstaffOvertimePolicy = {
	/** Overtime policy ID */
	id?: number | null;
	/** Organization ID */
	organization_id?: number | null;
	/** When the record was created */
	created_at?: string | null;
	/** When the record was last updated */
	updated_at?: string | null;
	/** Policy name */
	name?: string | null;
	/** How the threshold is evaluated: weekly or daily */
	policy_type?: string | null;
	/** Policy status: active, pending, expiring or archived */
	status?: string | null;
	/** Hours per period before time counts as overtime */
	threshold?: number | null;
	/** Pay rate multiplier after the threshold */
	pay_rate_multiplier?: string | null;
	/** Bill rate multiplier after the threshold */
	bill_rate_multiplier?: string | null;
	/** When the policy becomes effective */
	since?: string | null;
	/** When the policy expires (null while open) */
	until?: string | null;
	/** Automatically add new members to this policy */
	auto_add_new_users?: boolean | null;
	/** Whether overtime notifications are sent */
	notification_enabled?: boolean | null;
	/** Roles notified about overtime */
	notification_role_ids?: Array<HubstaffJsonValue> | null;
	/** ID of the policy that replaced this one */
	superseded_by_id?: number | null;
	/** Whether the policy can still be edited */
	editable?: boolean | null;
	/** Whether the policy is in use and read-only */
	locked?: boolean | null;
	/** User IDs assigned to this policy */
	user_ids?: Array<HubstaffJsonValue> | null;
};

/** PayrollAdjustment model */
export type HubstaffPayrollAdjustment = {
	/** Payroll adjustment ID */
	id?: number | null;
	/** Organization ID */
	organization_id?: number | null;
	/** Payroll adjustment name */
	name?: string | null;
	/** addition or deduction */
	adjustment_type?: string | null;
	/** once, each_payroll (every pay period) or monthly_payroll (first payroll of the month) */
	frequency?: string | null;
	/** fixed or percent */
	amount_type?: string | null;
	/** Fixed amount (null for percent adjustments) */
	amount?: string | null;
	/** Percentage (null for fixed adjustments) */
	percentage?: string | null;
	/** Last day the adjustment applies (null means no end) */
	end_date?: string | null;
	/** IDs of the users the adjustment is assigned to */
	user_ids?: Array<number> | null;
	/** Number of active members of the adjustment without a pay period. They do not receive the adjustment */
	missing_pay_period_count?: number | null;
	/** Whether the adjustment has finished: past its end date, or a one-time adjustment already paid to all members */
	locked?: boolean | null;
	/** When the record was created */
	created_at?: string | null;
	/** When the record was last updated */
	updated_at?: string | null;
};

export type HubstaffPayrollAdjustments = {
	/** Addition policies assigned */
	additions_count?: number | null;
	/** Deduction policies assigned */
	deductions_count?: number | null;
};

export type HubstaffPayrollBackupPayoutMethod = {
	/** Payout provider */
	provider?: string | null;
	/** Member ID at the payout provider */
	provider_member_id?: string | null;
	/** Whether the member finished connecting the provider */
	connection_status?: string | null;
};

export type HubstaffPayrollLastPayment = {
	/** Total amount of the payment */
	amount?: string | null;
	/** When the payment was created */
	date?: HubstaffJsonValue | null;
	/** Paid tracked time in seconds */
	tracked?: number | null;
	/** Payment status */
	status?: string | null;
};

/** PayrollMember model */
export type HubstaffPayrollMember = {
	/** User ID of the member */
	user_id?: number | null;
	/** Whether the member can be paid */
	payroll_status?: string | null;
	/** How the member is paid. automatic needs a connected payout method; export means the member has none or the primary is disabled */
	payroll_mode?: string | null;
	/** Issues that block payroll */
	missing_data?: Array<string> | null;
	/** Pay type */
	pay_type?: string | null;
	/** Hourly pay rate */
	pay_rate?: string | null;
	/** Fixed amount per period */
	fixed_amount?: string | null;
	/** Pay period */
	pay_period?: string | null;
	/** Organization currency */
	currency?: string | null;
	/** Whether the member is set up for automatic payroll. The member is paid automatically only when payroll_mode is also automatic */
	payment_automation?: string | null;
	/** Next automatic payroll date. The member is paid on it only when payroll_mode is automatic */
	next_payroll_date?: string | null;
	/** Primary payout method */
	primary_payout_method?: HubstaffPayrollPrimaryPayoutMethod | null;
	/** Backup payout methods */
	backup_payout_methods?: Array<HubstaffPayrollBackupPayoutMethod> | null;
	/** Most recent team payment */
	last_payment?: HubstaffPayrollLastPayment | null;
	/** Whether timesheet approval is required */
	timesheet_approval?: boolean | null;
	/** Adjustment policy counts */
	adjustments?: HubstaffPayrollAdjustments | null;
	/** Overtime policies assigned */
	overtime_policies_count?: number | null;
	/** Time off policies assigned */
	time_off_policies_count?: number | null;
	/** Work break policies assigned */
	work_break_policies_count?: number | null;
};

export type HubstaffPayrollPrimaryPayoutMethod = {
	/** Payout provider */
	provider?: string | null;
	/** Member ID at the payout provider */
	provider_member_id?: string | null;
	/** Whether the member finished connecting the provider */
	connection_status?: string | null;
	/** Whether payouts to this method are enabled */
	payouts_enabled?: boolean | null;
	/** Why payouts are not going out; null when they are */
	disabled_reason?: string | null;
};

/** Project model */
export type HubstaffProject = {
	/** Project ID */
	id?: number | null;
	/** Project name */
	name?: string | null;
	/** Project description */
	description?: string | null;
	/** When the record was created */
	created_at?: string | null;
	/** When the record was last updated */
	updated_at?: string | null;
	/** Project status */
	status?: string | null;
	/** Project type (project, work_order, work_break) */
	type?: string | null;
	/** Client ID */
	client_id?: number | null;
	/** Default state of billable attribute for new activity */
	billable?: boolean | null;
	budget?: HubstaffBudget | null;
	/** Metadata attached to the project */
	metadata?: Record<string, HubstaffJsonValue> | null;
	/** Default pay rate for the project */
	pay_rate?: number | null;
	/** Default bill rate for the project */
	bill_rate?: number | null;
};

/** ProjectMember model */
export type HubstaffProjectMember = {
	/** User ID */
	user_id?: number | null;
	/** Pay rate */
	pay_rate?: string | null;
	/** Bill rate */
	bill_rate?: string | null;
	/** Currency of pay and bill rates */
	currency?: string | null;
	/** Membership role */
	membership_role?: string | null;
	/** Membership status */
	membership_status?: string | null;
	/** When the member was added to the organization/project */
	created_at?: string | null;
	/** When the membership was last updated */
	updated_at?: string | null;
	/** When the member was removed */
	removed_at?: string | null;
	/** Last client activity of user */
	last_client_activity?: string | null;
	/** Team ID */
	team_id?: number | null;
	profile?: HubstaffOrganizationMemberProfile | null;
};

/** Rate model */
export type HubstaffRate = {
	/** Rate amount */
	amount?: string | null;
	/** Rate type (hourly or fixed) */
	rate_type?: string | null;
	/** Pay period (biweekly, weekly, twice_per_month, monthly, external, or none when not set) */
	pay_period?: string | null;
	/** Rate kind (pay or bill) */
	kind?: string | null;
	/** Rate start date */
	start_date?: string | null;
	/** Rate end date */
	end_date?: string | null;
	/** Record creation date */
	created_at?: string | null;
	/** Last updated timestamp */
	updated_at?: string | null;
	/** Rate deletion date and time */
	deleted_at?: string | null;
	/** User ID */
	user_id?: number | null;
	/** Rate note */
	note?: string | null;
	/** Rate status */
	status?: string | null;
};

/** ScreenshotSetting model */
export type HubstaffScreenshotSetting = {
	/** The member user ID */
	user_id?: number | null;
	/** Screenshots per 10 minutes; allowed values depend on the plan (up to 10 with the More Screenshots add-on) */
	screenshot_frequency?: number | null;
};

/** SmartNotification model */
export type HubstaffSmartNotification = {
	/** Smart notification ID */
	id?: number | null;
	/** Matches that triggered the notification, i.e. users who violated the rule */
	matches?: Array<HubstaffSmartNotificationMatch> | null;
	/** Total number of matches/users who triggered the notification */
	total_count?: number | null;
	/** Snapshot of rule that triggered the notification at the time it was created */
	rule_snapshot?: HubstaffSmartNotificationRuleSnapshot | null;
	/** Rule evaluated over a range starting on this date */
	from?: HubstaffJsonValue | null;
	/** Rule evaluated over a range ending on this date */
	to?: HubstaffJsonValue | null;
	/** When the record was created */
	created_at?: string | null;
};

export type HubstaffSmartNotificationMatch = {
	/** User ID */
	user_id?: number | null;
	/** Value of the metric that the user got for the rule specified metric */
	value?: number | null;
};

/** SmartNotificationRule model */
export type HubstaffSmartNotificationRule = {
	/** Smart notification rule ID */
	id?: number | null;
	/** Smart notification rule name */
	name?: string | null;
	/** Indicates whether the smart notification rule is enabled */
	enabled?: boolean | null;
	/** Determines how often the conditions for notifications are checked */
	frequency?: string | null;
	/** Metric type to be monitored */
	metric_type?: string | null;
	/** Comparison condition for triggering the notification */
	condition?: string | null;
	/** Rule threshold value (in seconds if metric type is work_time or time_spent_in_tool) */
	condition_value?: number | null;
	/** Duration of time over which the rule is evaluated. It specifies the length of the observation period */
	time_unit?: string | null;
	/** Who will be monitored by the rule */
	target?: Record<string, HubstaffJsonValue> | null;
	/** Who will receive the notifications when the rule conditions are met */
	recipients?: Record<string, HubstaffJsonValue> | null;
	/** List of delivery methods for sending notifications. By default, `insights` is always included */
	deliver_by?: Array<string> | null;
	/** When the record was created */
	created_at?: string | null;
	/** When the record was last updated */
	updated_at?: string | null;
};

export type HubstaffSmartNotificationRuleSnapshot = {
	/** Smart notification rule ID */
	id?: number | null;
	/** Smart notification rule name */
	name?: string | null;
	/** Determines how often the conditions for notifications are checked */
	frequency?: string | null;
	/** Metric type being monitored */
	metric_type?: string | null;
	/** Comparison condition that triggered the notification */
	condition?: string | null;
	/** Rule threshold value (in seconds if metric type is work_time or time_spent_in_tool */
	condition_value?: number | null;
	/** Duration of time over which the rule was evaluated */
	time_unit?: string | null;
};

/** Task model */
export type HubstaffTask = {
	/** Task id */
	id?: number | null;
	/** Integration ID */
	integration_id?: number | null;
	/** Task status */
	status?: string | null;
	/** Project ID */
	project_id?: number | null;
	/** Project type */
	project_type?: string | null;
	/** Task summary */
	summary?: string | null;
	/** Task details */
	details?: string | null;
	/** Remote ID of the task in the external system */
	remote_id?: string | null;
	/** Alternate Remote ID of the task in the external system */
	remote_alternate_id?: string | null;
	/** lock version */
	lock_version?: number | null;
	/** Assignee user IDs for this task */
	assignee_ids?: Array<number> | null;
	/** Task pay rate */
	pay_rate?: number | null;
	/** Task bill rate */
	bill_rate?: number | null;
	/** Metadata attached to the task */
	metadata?: Record<string, HubstaffJsonValue> | null;
	/** Date and time task was completed */
	completed_at?: string | null;
	/** Date and time task is due */
	due_at?: string | null;
	/** Date and time task was created */
	created_at?: string | null;
	/** Date and time task was last updated */
	updated_at?: string | null;
	/** Global To-Do ID */
	global_todo_id?: number | null;
};

/** Team model */
export type HubstaffTeam = {
	/** Team ID */
	id?: number | null;
	/** Team name */
	name?: string | null;
	/** When the record was created */
	created_at?: string | null;
	/** When the record was last updated */
	updated_at?: string | null;
	/** Metadata attached to the team */
	metadata?: Record<string, HubstaffJsonValue> | null;
	/** Lead options */
	lead_options?: {
		/** Team leads can approve timesheets for team members */
		approve_timesheets?: boolean | null;
		/** Only team leeds receive timesheet notifications. Requires approve_timesheets enabled. */
		notifications_for_timesheets_only_leads?: boolean | null;
		/** Team leads can approve time off for team members */
		approve_time_off?: boolean | null;
		/** Team leads can approve manual time added for team members */
		approve_manual_time?: boolean | null;
		/** Only team leads receive manual time notifications. Requires approve_manual_time enabled. */
		receive_manual_time_notification?: boolean | null;
		/** Only team leads receive time off notifications. Requires approve_time_off enabled. */
		notifications_for_time_off_only_leads?: boolean | null;
		/** Team leads can schedule shifts for team members */
		schedule_shifts?: boolean | null;
		/** Only team leads receive notifications for shifts. Requires schedule_shifts enabled. */
		notifications_for_schedules_only_leads?: boolean | null;
		/** Team leads receive weekly and daily limit notifications for team members */
		notifications_for_limits?: boolean | null;
		/** Team lead only receive weekly and daily limit notifications. Requires notifications_for_limits enabled. */
		notifications_for_limits_only_leads?: boolean | null;
		/** Team leads receive work break notifications for team members */
		notifications_work_breaks?: boolean | null;
		/** Only team leads receive work break notifications. Requires notifications_work_breaks enabled. */
		notifications_work_breaks_only_leads?: boolean | null;
		/** Team leads can create team projects */
		manage_team_projects?: boolean | null;
		/** Team leads can edit members and their roles */
		manage_team_members?: boolean | null;
		/** Team leads can invite new members to the organization */
		invite_members_to_organization?: boolean | null;
		/** Team leads receive job site notifications */
		notifications_for_job_sites?: boolean | null;
		/** Only team leads receive job site notifications. Requires notifications_for_job_sites enabled. */
		notifications_for_job_sites_only_leads?: boolean | null;
		/** View screenshots/activities for other members */
		others_screenshots?: boolean | null;
		/** Manage financials */
		manage_billing?: boolean | null;
	} | null;
};

/** TeamInvoice model */
export type HubstaffTeamInvoice = {
	/** Organization ID */
	organization_id?: number | null;
	/** Invoice status */
	status?: string | null;
	/** The user who created the invoice */
	author_id?: number | null;
	/** Invoice number */
	number?: string | null;
	/** Invoice PO number */
	po_number?: string | null;
	/** Invoice notes */
	notes?: string | null;
	/** Invoice currency */
	currency?: string | null;
	/** Grand total */
	grand_total?: number | null;
	/** Amount paid */
	paid_amount?: number | null;
	/** Tax 1 percentage to apply to sub total for enabled line items */
	tax_1?: number | null;
	/** Tax 2 percentage to apply to sub total for enabled line items */
	tax_2?: number | null;
	/** Discount percentage to apply to before taxes for enabled line items */
	discount?: number | null;
	/** Invoice issue date */
	issue_date?: string | null;
	/** Invoice due date */
	due_date?: string | null;
	/** When the record was created */
	created_at?: string | null;
	/** When the record was last updated */
	updated_at?: string | null;
	/** List of invoice line items */
	line_items?: Array<HubstaffInvoiceLineItem> | null;
	/** View only URL */
	viewer_url?: string | null;
	/** Team invoice ID */
	id?: number | null;
	/** User ID this invoice is for */
	user_id?: number | null;
};

/** TeamMember model */
export type HubstaffTeamMember = {
	/** User ID */
	user_id?: number | null;
	/** Default Project role */
	role?: string | null;
	/** Is the member a team lead? */
	lead?: boolean | null;
	/** When the record was created */
	created_at?: string | null;
	/** When the record was last updated */
	updated_at?: string | null;
};

/** TeamPayment model */
export type HubstaffTeamPayment = {
	/** Payment ID */
	id?: number | null;
	/** When the record was created */
	created_at?: string | null;
	/** When the record was last updated */
	updated_at?: string | null;
	/** Organization ID */
	organization_id?: string | null;
	/** Start date period for team payment */
	start_date?: string | null;
	/** End date period for team payment */
	stop_date?: string | null;
	/** User ID who made the payment */
	blame_user_id?: number | null;
	/** A note for this team payment */
	note?: string | null;
	/** Total time worked in seconds */
	tracked?: number | null;
	/** Payment amount */
	amount?: string | null;
	/** Payment currency */
	currency?: string | null;
	/** Payment status */
	status?: string | null;
	/** Payment source type */
	payment_source?: string | null;
	/** Paid via the payroll gateway */
	paid_via_payroll?: boolean | null;
	/** The amount left to be paid */
	unpaid_amount?: string | null;
	/** The payroll gateway used to pay */
	payment_gateway?: string | null;
	/** Payment completion status */
	payment_complete?: boolean | null;
	/** The next time this payment will be retried */
	next_payment_at?: string | null;
	/** Team payment details */
	details?: Array<HubstaffTeamPaymentDetail> | null;
};

export type HubstaffTeamPaymentDetail = {
	/** Payment detail ID */
	id?: number | null;
	/** User ID */
	user_id?: number | null;
	/** Project ID */
	project_id?: number | null;
	/** Task ID */
	task_id?: number | null;
	/** Date for the time worked */
	date?: string | null;
	/** Amount of time tracked in seconds, including overtime */
	tracked?: number | null;
	/** Amount of overtime in seconds */
	overtime_tracked?: number | null;
	/** The pay rate for this entry */
	pay_rate?: string | null;
	/** The calculated overtime pay rate for this entry (regular_pay_rate * overtime_multiplier). The overtime_multiplier is defined in the organization overtime policy */
	overtime_pay_rate?: string | null;
	/** Per-policy-type overtime breakdown (may be empty even when overtime_tracked is non-zero) */
	overtime_details?: Array<HubstaffOvertimeDetail> | null;
	/** The amount paid for this entry */
	amount?: string | null;
	/** A note for this entry */
	note?: string | null;
	/** The currency for the pay rate and amount */
	currency?: string | null;
	/** The type of payment detail entry */
	payment_type?: string | null;
	/** Is this detail paid */
	payment_complete?: boolean | null;
	/** The Wise transfer ID. Currently set for Wise payouts only */
	provider_transaction_id?: string | null;
	/** The ID of the Wise recipient account the transfer was sent to. Wise payouts only; appears shortly after the payout is sent */
	provider_recipient_id?: string | null;
};

/** TeamProject model */
export type HubstaffTeamProject = {
	/** Project ID */
	project_id?: number | null;
	/** When the record was created */
	created_at?: string | null;
	/** When the record was last updated */
	updated_at?: string | null;
};

/** TimeEditLog model */
export type HubstaffTimeEditLog = {
	/** Time edit log ID */
	id?: number | null;
	/** When the record was created */
	created_at?: string | null;
	/** The start time of the final time entry */
	starts_at?: string | null;
	/** The stop time of the final time entry */
	stops_at?: string | null;
	/** The start time of the original time entry */
	original_starts_at?: string | null;
	/** The stop time of the original time entry */
	original_stops_at?: string | null;
	/** User ID who created the time edit log */
	blame_user_id?: number | null;
	/** User ID to which the time edit log belongs */
	user_id?: number | null;
	/** Original Project ID */
	original_project_id?: number | null;
	/** Original Task ID */
	original_task_id?: number | null;
	/** Project ID */
	project_id?: number | null;
	/** Task ID */
	task_id?: number | null;
	/** Action type */
	action?: string | null;
	/** The number of seconds that were added due to this edit */
	added_duration?: number | null;
	/** The number of seconds that were deleted due to this edit */
	deleted_duration?: number | null;
	/** The number of seconds that were replaced due to this edit */
	replaced_duration?: number | null;
	/** Reason for making the change */
	reason?: string | null;
};

/** TimeOffBalance model */
export type HubstaffTimeOffBalance = {
	/** User ID */
	user_id?: number | null;
	/** Time off policy ID */
	time_off_policy_id?: number | null;
	/** Time off policy name */
	policy_name?: string | null;
	/** Balance amount in seconds */
	amount?: number | null;
};

export type HubstaffTimeOffBalanceAmount = {
	/** Value for the year the request starts in */
	current?: number | null;
	/** Value for the next year, only for two-year requests */
	next?: number | null;
};

export type HubstaffTimeOffBalancePreview = {
	/** Total available seconds in the year of the request */
	starting_balance?: HubstaffTimeOffBalanceAmount | null;
	/** Seconds awaiting approval in the year of the request */
	pending_approval?: HubstaffTimeOffBalanceAmount | null;
	/** Seconds remaining after pending requests and this request */
	amount_left?: HubstaffTimeOffBalanceAmount | null;
	/** Seconds this request uses from the starting balance */
	amount_used?: HubstaffTimeOffBalanceAmount | null;
	/** Seconds of paid holidays within the request */
	holiday_hours?: HubstaffTimeOffBalanceAmount | null;
};

/** TimeOffPolicy model */
export type HubstaffTimeOffPolicy = {
	/** Time off policy ID */
	id?: number | null;
	/** Organization ID */
	organization_id?: number | null;
	/** When the record was created */
	created_at?: string | null;
	/** When the record was last updated */
	updated_at?: string | null;
	/** Time off policy name */
	name?: string | null;
	/** User ID who created the policy */
	created_by_id?: number | null;
	/** Automatically add new members to this policy */
	auto_add_new_users?: boolean | null;
	/** Member can request time off before having the balance for it. */
	allow_negative_balances?: boolean | null;
	/** When false time off requests are automatically approved. */
	requires_approval?: boolean | null;
	/** balance rolls over annually */
	balance_rolls_over_annually?: boolean | null;
	/** When true members will be paid for time off taken. */
	paid?: boolean | null;
	/** Policy status */
	status?: string | null;
	/** Type of policy. Submitted as `accrual_type` when creating a policy */
	policy_type?: string | null;
	/** Accrual configuration. Submitted as `accrual_policy` when creating or updating a policy */
	policy_config?: {
		/** Starting balance (hours) */
		starting_balance?: number | null;
		/** Hours per at amount accrued */
		hours_per?: number | null;
		/** Hours worked at amount accrued */
		hours_worked?: number | null;
		/** Maximum amount of time off that can be accrued per year. (hours) */
		maximum_to_accrue?: number | null;
		/** Hours per year */
		hours_per_year?: number | null;
		/** Hours per month */
		hours_per_month?: number | null;
		/** Accrual period. If set to "month", hours_per_month is required. If set to "year", hours_per_year is required */
		accrual_period?: string | null;
		/** Day of the month when accrual happens */
		accrual_day?: string | null;
		/** Whether to prorate time based on start date */
		prorate_on_start?: boolean | null;
	} | null;
	membership_rules?: {
		/** ISO 3166-1 alpha-2 country codes */
		countries?: Array<HubstaffJsonValue> | null;
		/** Employment type filters */
		employment_types?: Array<HubstaffJsonValue> | null;
	} | null;
};

/** TimeOffRequest model */
export type HubstaffTimeOffRequest = {
	/** Time edit log ID */
	id?: number | null;
	/** User ID */
	user_id?: number | null;
	/** Time off request ID */
	time_off_policy_id?: number | null;
	/** Status */
	status?: string | null;
	/** Time off request for all day (User's time zone) */
	all_day?: boolean | null;
	/** Time off request start time */
	starts_at?: string | null;
	/** Time off request stop time */
	stops_at?: string | null;
	/** Time off request submission time */
	submitted_at?: string | null;
	/** Time off request approving time */
	approved_at?: string | null;
	/** Time off request denial time */
	denied_at?: string | null;
	/** If the time off request has been paid */
	paid?: boolean | null;
	/** Time off request amount used */
	amount_used?: number | null;
	/** message */
	message?: string | null;
	/** response */
	response?: string | null;
	/** User ID from creator */
	created_by_id?: number | null;
	/** Approving User ID */
	approved_by_id?: number | null;
	/** Denying User ID */
	denied_by_id?: number | null;
	/** Team payment detail ID */
	team_payment_detail_id?: number | null;
	/** Team payment ID */
	team_payment_id?: number | null;
	/** Individual work days covered by this time off request */
	time_off_request_days?: Array<HubstaffTimeOffRequestDay> | null;
	/** Original filename of the attachment, present only with an attachment */
	attachment_original_filename?: string | null;
	/** Attachment download URL, expires in 2 hours, present only with an attachment */
	attachment_url?: string | null;
	/** When the record was created */
	created_at?: string | null;
	/** When the record was last updated */
	updated_at?: string | null;
};

export type HubstaffTimeOffRequestDay = {
	/** Date of the time off day */
	date?: string | null;
	/** Amount of time used in seconds for this day */
	amount_used?: number | null;
	/** Start time for this specific day */
	starts_at?: string | null;
	/** Stop time for this specific day */
	stops_at?: string | null;
	/** Whether this day is a holiday */
	holiday?: boolean | null;
	/** Whether this day has been paid */
	paid?: boolean | null;
};

/** TimeOffRequestWithBalancePreview model */
export type HubstaffTimeOffRequestWithBalancePreview = {
	/** The time off request */
	time_off_request?: HubstaffTimeOffRequest | null;
	/** Policy balance impact of the request */
	balance_preview?: HubstaffTimeOffBalancePreview | null;
};

/** Timesheet model */
export type HubstaffTimesheet = {
	/** Timesheet ID */
	id?: number | null;
	/** Is the timesheet paid? */
	paid?: boolean | null;
	/** User ID */
	user_id?: number | null;
	/** Organization ID */
	organization_id?: number | null;
	/** Team payment ID */
	team_payment_id?: number | null;
	/** Team invoice ID */
	team_invoice_id?: number | null;
	/** Status */
	status?: string | null;
	/** Percentage of time keyboard was active within the time worked */
	keyboard?: number | null;
	/** Percentage of time mouse was active within the time worked */
	mouse?: number | null;
	/** Percentage of overall time active within the time worked */
	overall?: number | null;
	/** Total time worked in seconds */
	tracked?: number | null;
	/** Total time worked in seconds when inputs (keyboard, mouse) were active */
	input_tracked?: number | null;
	/** Start date */
	start_date?: string | null;
	/** Stop date */
	stop_date?: string | null;
	/** Approving date */
	approved_on?: string | null;
	/** Submission date */
	submitted_on?: string | null;
	/** Approving User ID */
	approved_by_id?: number | null;
	/** Denial reason */
	denial_reason?: string | null;
	/** Is the timesheet locked */
	locked?: boolean | null;
	/** When the record was created */
	created_at?: string | null;
	/** When the record was last updated */
	updated_at?: string | null;
};

/** ToolCategoryList model */
export type HubstaffToolCategoryList = {
	/** Category names, sorted */
	tool_categories?: Array<string> | null;
};

/** ToolClassification model */
export type HubstaffToolClassification = {
	/** Tool ID (Application or URL site ID) */
	id?: number | null;
	/** Tool type: application or url */
	tool_type?: string | null;
	/** Tool display name */
	name?: string | null;
	/** Effective productivity: core, non_core, or unproductive */
	productivity?: string | null;
	/** Job type for this classification. Null = all. */
	job_type?: string | null;
	/** Category name. Defaults to the tool's empty category ('Uncategorized' for apps, 'Browsing' for URLs) when none set. */
	category?: string | null;
};

/** ToolUsage model */
export type HubstaffToolUsage = {
	/** Tool usage ID */
	id?: number | null;
	/** URL site or application name */
	name?: string | null;
	/** Tool type: application or url */
	tool_type?: string | null;
	/** Organization date */
	date?: string | null;
	/** Time slot */
	time_slot?: string | null;
	/** User ID */
	user_id?: number | null;
	/** Project ID */
	project_id?: number | null;
	/** Task ID */
	task_id?: number | null;
	/** Total time in seconds spent on this tool */
	tracked?: number | null;
	/** URL activity details */
	details?: Array<HubstaffUrlActivityDetail> | null;
	/** Number of times the app was brought to focus */
	activations?: number | null;
	/** When the record was created */
	created_at?: string | null;
	/** When the record was last updated */
	updated_at?: string | null;
};

/** TrackingState model */
export type HubstaffTrackingState = {
	/** Tracking state event ID */
	id?: number | null;
	/** When the tracking state transition occurred (client-reported, UTC) */
	occurred_at?: string | null;
	/** Event type: start or stop */
	type?: string | null;
	/** User ID */
	user_id?: number | null;
	/** Project ID */
	project_id?: number | null;
	/** Project type (project, work_order, work_break) */
	project_type?: string | null;
	/** Task ID */
	task_id?: number | null;
};

/** UnusualActivity model */
export type HubstaffUnusualActivity = {
	/** Unusual activity ID */
	id?: number | null;
	/** User ID */
	user_id?: number | null;
	/** Unusual activity type */
	type?: string | null;
	/** Keyboard active seconds */
	keyboard_active_seconds?: number | null;
	/** Mouse active seconds */
	mouse_active_seconds?: number | null;
	/** Time tracked seconds */
	time_tracked_seconds?: number | null;
	/** Overall active seconds */
	overall_active_seconds?: number | null;
	/** Permalink to the unusual activity page in the Web UI */
	url?: string | null;
	/** Organization date */
	date?: string | null;
	/** Confidence level of the unusual activity */
	confidence_level?: string | null;
	/** Top apps in this period of time, empty when hidden */
	top_apps_in_use?: Record<string, HubstaffJsonValue> | null;
	/** Top URLs in this period of time, empty when hidden */
	top_urls_visited?: Array<string> | null;
	/** IDs of the screenshots the caller may see */
	screenshot_ids?: Array<number> | null;
	/** Suspicious apps, empty when hidden */
	suspicious_apps?: Array<string> | null;
	/** Start of unusual activity */
	starts_at?: HubstaffJsonValue | null;
	/** End of unusual activity */
	ends_at?: HubstaffJsonValue | null;
	/** When the record was created */
	created_at?: string | null;
	/** When the record was last updated */
	updated_at?: string | null;
};

export type HubstaffUrlActivityDetail = {
	/** Page title */
	title?: string | null;
	/** Visited URL */
	url?: string | null;
	/** Total time in seconds spent on this URL */
	tracked?: number | null;
};

/** User model */
export type HubstaffUser = {
	/** User ID */
	id?: number | null;
	/** User full name */
	name?: string | null;
	/** User first name */
	first_name?: string | null;
	/** User last name */
	last_name?: string | null;
	/** User email address */
	email?: string | null;
	/** User time zone */
	time_zone?: string | null;
	/** User last IP address */
	ip_address?: string | null;
	/** User status */
	status?: string | null;
	/** When the record was created */
	created_at?: string | null;
	/** When the record was last updated */
	updated_at?: string | null;
};

/** Webhook model */
export type HubstaffWebhook = {
	/** Webhook ID (UUID) */
	id?: string | null;
	/** Subscribed event types, ["*"] for all */
	events?: Array<string> | null;
	/** The URL that receives webhook POST requests */
	target_url?: string | null;
	/** inactive: verification request not sent yet. pending: the endpoint did not echo X-Hook-Secret; call activate with the secret. active: events are delivered. disabled: verification or delivery failed; delete and recreate the webhook. */
	status?: string | null;
	/** Creation time in UTC, ISO 8601 without an offset */
	created_at?: string | null;
	/** Last update time in UTC, ISO 8601 without an offset */
	updated_at?: string | null;
};

export type HubstaffWorkBreakPolicy = {
	/** Policy ID */
	id?: number | null;
	/** Configured duration of the break */
	policy_duration?: number | null;
	/** When the record was created */
	created_at?: string | null;
	/** When the record was last updated */
	updated_at?: string | null;
};

/** WorkBreakProject model */
export type HubstaffWorkBreakProject = {
	/** Work break project ID */
	id?: number | null;
	/** Whether time on this break is billable */
	billable?: boolean | null;
	/** Description of the break */
	description?: string | null;
	/** Name of the work break */
	name?: string | null;
	/** Whether the break is trackable */
	trackable?: boolean | null;
	/** When the record was created */
	created_at?: string | null;
	/** When the record was last updated */
	updated_at?: string | null;
	/** Associated break policy */
	policy?: HubstaffWorkBreakPolicy | null;
};

export type HubstaffOperationInputs = {
	'activities.list': {
		organization_id: number;
		/** The page start ID. */
		page_start_id?: number;
		/** The default page size */
		page_limit?: number;
		/** Start time (ISO 8601) */
		'time_slot[start]': string;
		/** Stop time (ISO 8601, Exclusive) */
		'time_slot[stop]': string;
		/** List of user IDs */
		user_ids?: Array<number>;
		/** List of task IDs */
		task_ids?: Array<number>;
		/** List of global todo IDs */
		global_todo_ids?: Array<number>;
		/** List of project IDs */
		project_ids?: Array<number>;
		/** Specify related data to side load. */
		include?: Array<'users' | 'projects' | 'tasks'>;
		/** The time zone name for the activity */
		time_zone?: string;
	};
	'activities.listDaily': {
		organization_id: number;
		/** The page start ID. */
		page_start_id?: number;
		/** The default page size */
		page_limit?: number;
		/** Start date (ISO 8601) */
		'date[start]': string;
		/** Stop date (ISO 8601, Inclusive) */
		'date[stop]': string;
		/** List of user IDs */
		user_ids?: Array<number>;
		/** List of task IDs */
		task_ids?: Array<number>;
		/** List of project IDs */
		project_ids?: Array<number>;
		/** Specify related data to side load. */
		include?: Array<'users' | 'projects' | 'tasks'>;
	};
	'activities.listDailyForProject': {
		project_id: number;
		/** The page start ID. */
		page_start_id?: number;
		/** The default page size */
		page_limit?: number;
		/** Start date (ISO 8601) */
		'date[start]': string;
		/** Stop date (ISO 8601, Inclusive) */
		'date[stop]': string;
		/** List of user IDs */
		user_ids?: Array<number>;
		/** List of task IDs */
		task_ids?: Array<number>;
		/** Specify related data to side load. */
		include?: Array<'users' | 'tasks'>;
	};
	'activities.listForProject': {
		project_id: number;
		/** The page start ID. */
		page_start_id?: number;
		/** The default page size */
		page_limit?: number;
		/** Start time (ISO 8601) */
		'time_slot[start]': string;
		/** Stop time (ISO 8601, Exclusive) */
		'time_slot[stop]': string;
		/** List of user IDs */
		user_ids?: Array<number>;
		/** List of task IDs */
		task_ids?: Array<number>;
		/** List of global todo IDs */
		global_todo_ids?: Array<number>;
		/** Specify related data to side load. */
		include?: Array<'users' | 'tasks'>;
		/** The time zone name for the activity */
		time_zone?: string;
	};
	'activities.listLastActivities': {
		organization_id: number;
		/** The page start ID. */
		page_start_id?: number;
		/** The default page size */
		page_limit?: number;
		/** Include users that were removed */
		include_removed?: boolean;
		/** Specify related data to side load. */
		include?: Array<'users' | 'projects' | 'tasks'>;
	};
	'activities.listLastActivitiesForProject': {
		project_id: number;
		/** The page start ID. */
		page_start_id?: number;
		/** The default page size */
		page_limit?: number;
		/** Include users that were removed */
		include_removed?: boolean;
		/** Specify related data to side load. */
		include?: Array<'users' | 'tasks'>;
	};
	'activities.listUpdates': {
		organization_id: number;
		/** The page start ID. */
		page_start_id?: number;
		/** The default page size */
		page_limit?: number;
		/** Start time (ISO 8601) */
		'updated[start]': string;
		/** Stop time (ISO 8601) */
		'updated[stop]': string;
		/** List of user IDs */
		user_ids?: Array<number>;
		/** List of task IDs */
		task_ids?: Array<number>;
		/** List of global todo IDs */
		global_todo_ids?: Array<number>;
		/** List of project IDs */
		project_ids?: Array<number>;
		/** Specify related data to side load. */
		include?: Array<'users' | 'projects' | 'tasks'>;
	};
	'activities.listUpdatesForOrganizationDaily': {
		organization_id: number;
		/** Start time (ISO 8601) */
		'updated[start]': string;
		/** Stop time (ISO 8601, Exclusive) */
		'updated[stop]'?: string;
		/** The page start ID. */
		page_start_id?: number;
		/** The default page size */
		page_limit?: number;
		/** List of user IDs */
		user_ids?: Array<number>;
		/** List of task IDs */
		task_ids?: Array<number>;
		/** List of project IDs */
		project_ids?: Array<number>;
		/** Specify related data to side load. */
		include?: Array<'users' | 'projects' | 'tasks'>;
	};
	'activities.listUpdatesForProjectDaily': {
		project_id: number;
		/** Start time (ISO 8601) */
		'updated[start]': string;
		/** Stop time (ISO 8601, Exclusive) */
		'updated[stop]'?: string;
		/** The page start ID. */
		page_start_id?: number;
		/** The default page size */
		page_limit?: number;
		/** List of user IDs */
		user_ids?: Array<number>;
		/** List of task IDs */
		task_ids?: Array<number>;
		/** Specify related data to side load. */
		include?: Array<'users' | 'tasks'>;
	};
	'activities.listUpdatesForProjectHourly': {
		project_id: number;
		/** The page start ID. */
		page_start_id?: number;
		/** The default page size */
		page_limit?: number;
		/** Start time (ISO 8601) */
		'updated[start]': string;
		/** Stop time (ISO 8601) */
		'updated[stop]': string;
		/** List of user IDs */
		user_ids?: Array<number>;
		/** List of task IDs */
		task_ids?: Array<number>;
		/** List of global todo IDs */
		global_todo_ids?: Array<number>;
		/** Specify related data to side load. */
		include?: Array<'users' | 'tasks'>;
	};
	'appAndUrlTrackingSettings.list': {
		organization_id: number;
		/** The page start ID. */
		page_start_id?: number;
		/** The default page size */
		page_limit?: number;
		/** List of user IDs */
		user_ids?: Array<number>;
		/** Specify related data to side load. */
		include?: Array<'users'>;
	};
	'appAndUrlTrackingSettings.update': {
		organization_id: number;
		/** Track Apps & URLs setting: off, apps, or apps_and_urls */
		app_and_url_tracking: 'off' | 'apps' | 'apps_and_urls';
		/** Members to update. Mutually exclusive with apply_to_all_members. */
		user_ids?: Array<number>;
		/** Set to true to change the organization-wide default for all current and future members. Mutually exclusive with user_ids. */
		apply_to_all_members?: true;
	};
	'attendanceSchedules.create': {
		organization_id: number;
		/** User ID */
		user_id: number;
		/** Attendance Schedule Start Date */
		start_date: string;
		/** Attendance Schedule Start Time, 24 hour time in 30 minutes intervals (h:mm) */
		start_time: string;
		/** Shift duration in seconds */
		duration: number;
		/** Minimum shift time in seconds */
		minimum_time: number;
		/** What time zone to use */
		use_time_zone: 'organization' | 'user';
		/** Shift repetition schedule */
		repeat_schedule: 'never' | 'weekly' | 'bi_weekly';
		/** Shift repetition week days */
		weekdays?: Array<'sun' | 'mon' | 'tue' | 'wed' | 'thu' | 'fri' | 'sat'>;
		/** Shift end date */
		repeat_until?: string;
		/** Excluded dates from the repetition schedule */
		excluded_dates?: Array<string>;
	};
	'attendanceSchedules.list': {
		organization_id: number;
		/** The page start ID. */
		page_start_id?: number;
		/** The default page size */
		page_limit?: number;
		/** Start date (ISO 8601) */
		'date[start]': string;
		/** Stop date (ISO 8601, Inclusive) */
		'date[stop]': string;
		/** Specify related data to side load. */
		include?: Array<'users'>;
	};
	'attendanceSchedules.update': {
		/** Attendance schedule ID */
		attendance_schedule_id: number;
		/** Attendance Schedule Start Date */
		start_date?: string;
		/** Attendance Schedule Start Time, 24 hour time in 30 minutes intervals (h:mm) */
		start_time?: string;
		/** What time zone to use */
		use_time_zone?: 'organization' | 'user';
		/** Shift duration in seconds */
		duration?: number;
		/** Minimum shift time in seconds */
		minimum_time?: number;
		/** Shift repetition schedule */
		repeat_schedule?: 'never' | 'weekly' | 'bi_weekly';
		/** Shift end date */
		repeat_until?: string;
		/** Shift repetition week days */
		weekdays?: Array<'sun' | 'mon' | 'tue' | 'wed' | 'thu' | 'fri' | 'sat'>;
		/** Excluded dates from the repetition schedule */
		excluded_dates?: Array<string>;
		/** Excluded dates to add */
		add_excluded_dates?: Array<string>;
		/** Excluded dates to remove */
		remove_excluded_dates?: Array<string>;
	};
	'attendanceShifts.list': {
		organization_id: number;
		/** The page start ID. */
		page_start_id?: number;
		/** The default page size */
		page_limit?: number;
		/** Start date (ISO 8601) */
		'date[start]': string;
		/** Stop date (ISO 8601, Inclusive) */
		'date[stop]': string;
		/** Specify related data to side load. */
		include?: Array<'users' | 'attendance_schedules'>;
	};
	'auditLogEntries.list': {
		organization_id: number;
		/** The page start ID. */
		page_start_id?: number;
		/** The default page size */
		page_limit?: number;
		/** Start time (ISO 8601) */
		'created[start]': string;
		/** Stop time (ISO 8601, exclusive) */
		'created[stop]': string;
		/** Filter by event action */
		event_action?: string;
		/** Filter by audited record type */
		record_type?: string;
		/** Filter by subject user ID */
		subject_user_id?: number;
		/** Filter by the IP recorded on the audit row */
		ip?: string;
		/** Include rows whose subject user is a removed member */
		include_removed_members?: boolean;
		/** Include rows for archived projects */
		include_archived_projects?: boolean;
	};
	'budgets.get': {
		/** Budget History ID */
		budget_history_id: number;
	};
	'budgets.listBudgetHistories': {
		client_id: number;
		/** The page start ID. */
		page_start_id?: number;
		/** The default page size */
		page_limit?: number;
	};
	'budgets.listBudgetHistoriesForOrganization': {
		organization_id: number;
		/** The page start ID. */
		page_start_id?: number;
		/** The default page size */
		page_limit?: number;
		/** List of project IDs */
		project_ids?: Array<number>;
		/** List of client IDs */
		client_ids?: Array<number>;
		/** Only return budgets for this resource type */
		resource?: 'project' | 'client';
		/** Include budget histories with a start date on or after this date (ISO 8601) */
		'start_date[start]'?: string;
		/** Include budget histories with a start date on or before this date (ISO 8601) */
		'start_date[stop]'?: string;
		/** Specify related data to side load. */
		include?: Array<'clients' | 'projects'>;
	};
	'budgets.listBudgetHistoriesForProject': {
		project_id: number;
		/** The page start ID. */
		page_start_id?: number;
		/** The default page size */
		page_limit?: number;
	};
	'clientInvoices.list': {
		organization_id: number;
		/** The page start ID. */
		page_start_id?: number;
		/** The default page size */
		page_limit?: number;
		/** List of client IDs */
		client_ids?: Array<number>;
		/** Start date (ISO 8601) */
		'issue_date[start]'?: string;
		/** Stop date (ISO 8601) */
		'issue_date[stop]'?: string;
		/** Invoice status */
		status?: 'draft' | 'open' | 'closed';
		/** Include invoice line items */
		include_line_items?: boolean;
		/** Specify related data to side load. */
		include?: Array<'users' | 'clients' | 'projects' | 'tasks'>;
	};
	'clients.create': {
		organization_id: number;
		/** Client name */
		name: string;
		/** Default emails when sending an invoice */
		emails?: Array<string>;
		/** Client phone number */
		phone?: string;
		/** Client address */
		address?: string;
		/** Project IDs associated with this client */
		project_ids?: Array<string>;
		/** Notes (Shown on invoices) */
		invoice_notes?: string;
		/** Amount of days the invoice must be paid once created */
		net_terms?: number;
		/** Client metadata. See the update_metadata endpoint */
		metadata?: Array<{
			/** The metadata key */
			key: string;
			/** The value for the metadata key */
			value: string;
		}>;
		/** Budget configuration */
		budget?: {
			/** The method for controlling the budget */
			type: 'cost' | 'hours';
			/** When budget type is cost, specifies which rate to use. */
			rate?: 'bill_rate' | 'pay_rate';
			/** When budget type is cost. defines the cost limit. */
			cost?: number;
			/** When budget type is hours. defines the hours limit. */
			hours?: number;
			/** The start date for the budget. */
			start_date?: string;
			/** If given, makes budget reset on a weekly or monthly basis */
			recurrence?: 'weekly' | 'monthly';
			/** Day of week (0-6, 0=Sunday) for weekly recurrence, or day of month (1-31) for monthly recurrence */
			recurrence_start?: number;
			/** Whether the budget includes non billable time */
			include_non_billable?: boolean;
			/** Whether to stop timers when budget limit is reached */
			stop_timer_when_budget_reached?: boolean;
			/** The budget percentage at which timers stop automatically */
			stop_at: number;
			alerts?: {
				/** The percentage threshold for notifying when approaching the budget. */
				near_limit?: number;
				/** Whether budget notifications are enabled */
				notify_enabled?: boolean;
				/** Whether to notify all project members */
				notify_all_members?: boolean;
				/** The group to notify */
				notify_group?: 'all_members' | 'org_management';
			};
		};
	};
	'clients.get': {
		/** Client ID */
		client_id: number;
	};
	'clients.list': {
		organization_id: number;
		/** The page start ID. */
		page_start_id?: number;
		/** The default page size */
		page_limit?: number;
		/** Client status */
		status?: 'active' | 'archived' | 'all';
		/** Specify related data to side load. */
		include?: Array<'projects'>;
	};
	'clients.update': {
		/** Client ID */
		client_id: number;
		/** The new name of the client */
		name?: string;
		/** The new emails for the client */
		emails?: Array<string>;
		/** Client phone number */
		phone?: string;
		/** Client address */
		address?: string;
		/** Client projects */
		project_ids?: Array<number>;
		/** Notes (Shown on invoices) */
		invoice_notes?: string;
		/** Amount of days the invoice must be paid once created */
		net_terms?: number;
		/** Client status. */
		status?: 'active' | 'archived';
		/** Client metadata. See the update_metadata endpoint */
		metadata?: Array<{
			/** The metadata key */
			key: string;
			/** The value for the metadata key */
			value: string;
		}>;
		/** Budget configuration */
		budget?: {
			/** The method for controlling the budget */
			type: 'cost' | 'hours';
			/** When budget type is cost, specifies which rate to use. */
			rate?: 'bill_rate' | 'pay_rate';
			/** When budget type is cost. defines the cost limit. */
			cost?: number;
			/** When budget type is hours. defines the hours limit. */
			hours?: number;
			/** The start date for the budget. */
			start_date?: string;
			/** If given, makes budget reset on a weekly or monthly basis */
			recurrence?: 'weekly' | 'monthly';
			/** Day of week (0-6, 0=Sunday) for weekly recurrence, or day of month (1-31) for monthly recurrence */
			recurrence_start?: number;
			/** Whether the budget includes non billable time */
			include_non_billable?: boolean;
			/** Whether to stop timers when budget limit is reached */
			stop_timer_when_budget_reached?: boolean;
			/** The budget percentage at which timers stop automatically */
			stop_at: number;
			alerts?: {
				/** The percentage threshold for notifying when approaching the budget. */
				near_limit?: number;
				/** Whether budget notifications are enabled */
				notify_enabled?: boolean;
				/** Whether to notify all project members */
				notify_all_members?: boolean;
				/** The group to notify */
				notify_group?: 'all_members' | 'org_management';
			};
		};
	};
	'clients.updateMetadata': {
		/** Client ID */
		client_id: number;
		metadata: Array<{
			/** The metadata key */
			key: string;
			/** The value for the metadata key */
			value: string;
		}>;
	};
	'errors.list': Record<string, never>;
	'globalTodos.create': {
		organization_id: number;
		/** Global to-do name */
		name: string;
		/** List of project_ids to add to the global to-do */
		project_ids: Array<number>;
		/** True if global todo is enabled for newly added projects */
		add_new_projects_enabled?: boolean;
	};
	'globalTodos.delete': {
		organization_id: number;
		/** Global to-do ID */
		id: number;
	};
	'globalTodos.list': {
		organization_id: number;
		/** The page start ID. */
		page_start_id?: number;
		/** The default page size */
		page_limit?: number;
		/** Specify related data to side load. */
		include?: Array<'project_ids'>;
	};
	'globalTodos.update': {
		organization_id: number;
		/** Global to-do ID */
		id: number;
		/** Global to-do name */
		name?: string;
		/** List of project_ids to add to the global to-do */
		project_ids: Array<number>;
		/** True if global todo is enabled for newly added projects */
		add_new_projects_enabled?: boolean;
	};
	'holidays.list': {
		organization_id: number;
		/** The page start ID. */
		page_start_id?: number;
		/** The default page size */
		page_limit?: number;
		/** Start time (ISO 8601) */
		'created[start]'?: string;
		/** Stop time (ISO 8601, Exclusive) */
		'created[stop]'?: string;
		/** Start date (ISO 8601) */
		'date[start]'?: string;
		/** Stop date (ISO 8601, Inclusive) */
		'date[stop]'?: string;
	};
	'ignoredUserMatches.list': {
		organization_id: number;
		/** The page start ID. */
		page_start_id?: number;
		/** The default page size */
		page_limit?: number;
		/** Only return matches for this pattern */
		pattern_id?: number;
	};
	'ignoredUserPatterns.list': {
		organization_id: number;
		/** The page start ID. */
		page_start_id?: number;
		/** The default page size */
		page_limit?: number;
	};
	'insights.listActivity': {
		organization_id: number;
		/** Start date (ISO 8601) */
		'date[start]': string;
		/** Stop date (ISO 8601, Inclusive) */
		'date[stop]': string;
		/** List of user IDs */
		user_ids?: Array<number>;
		/** List of project IDs */
		project_ids?: Array<number>;
		/** List of team IDs */
		team_ids?: Array<number>;
		/** Add a per-row location field (remote | on_site | unknown) */
		remote_vs_office?: boolean;
		/** Timezone for date bucketing (defaults to org timezone) */
		time_zone?: string;
		/** Opaque pagination cursor from the previous response */
		cursor?: string;
		/** Page size */
		page_limit?: number;
	};
	'insights.listFocusTime': {
		organization_id: number;
		/** Start date (ISO 8601) */
		'date[start]': string;
		/** Stop date (ISO 8601, Inclusive) */
		'date[stop]': string;
		/** List of user IDs */
		user_ids?: Array<number>;
		/** List of project IDs */
		project_ids?: Array<number>;
		/** List of team IDs */
		team_ids?: Array<number>;
		/** Add a per-row location field (remote | on_site | unknown) */
		remote_vs_office?: boolean;
		/** Timezone for date bucketing (defaults to org timezone) */
		time_zone?: string;
		/** Opaque pagination cursor from the previous response */
		cursor?: string;
		/** Page size */
		page_limit?: number;
	};
	'insights.listIdleTime': {
		organization_id: number;
		/** Start date (ISO 8601) */
		'date[start]': string;
		/** Stop date (ISO 8601, Inclusive) */
		'date[stop]': string;
		/** List of user IDs */
		user_ids?: Array<number>;
		/** List of project IDs */
		project_ids?: Array<number>;
		/** List of team IDs */
		team_ids?: Array<number>;
		/** Add a per-row location field (remote | on_site | unknown) */
		remote_vs_office?: boolean;
		/** Timezone for date bucketing (defaults to org timezone) */
		time_zone?: string;
		/** Opaque pagination cursor from the previous response */
		cursor?: string;
		/** Page size */
		page_limit?: number;
	};
	'insights.listMeetings': {
		organization_id: number;
		/** Start date (ISO 8601) */
		'date[start]': string;
		/** Stop date (ISO 8601, Inclusive) */
		'date[stop]': string;
		/** List of user IDs */
		user_ids?: Array<number>;
		/** List of team IDs */
		team_ids?: Array<number>;
		/** Add a per-row location field (remote | on_site | unknown) */
		remote_vs_office?: boolean;
		/** Timezone for date bucketing (defaults to org timezone) */
		time_zone?: string;
		/** Opaque pagination cursor from the previous response */
		cursor?: string;
		/** Page size */
		page_limit?: number;
	};
	'insights.listWorkTimeClassification': {
		organization_id: number;
		/** Start date (ISO 8601) */
		'date[start]': string;
		/** Stop date (ISO 8601, Inclusive) */
		'date[stop]': string;
		/** List of user IDs */
		user_ids?: Array<number>;
		/** List of project IDs */
		project_ids?: Array<number>;
		/** List of team IDs */
		team_ids?: Array<number>;
		/** Add a per-row location field (remote | on_site | unknown) */
		remote_vs_office?: boolean;
		/** Timezone for date bucketing (defaults to org timezone) */
		time_zone?: string;
		/** Opaque pagination cursor from the previous response */
		cursor?: string;
		/** Page size */
		page_limit?: number;
	};
	'integrations.list': {
		organization_id: number;
		/** The page start ID. */
		page_start_id?: number;
		/** The default page size */
		page_limit?: number;
	};
	'integrations.listIntegrationLinks': {
		project_id: number;
		/** The page start ID. */
		page_start_id?: number;
		/** The default page size */
		page_limit?: number;
	};
	'integrations.listProjectLinks': {
		integration_id: number;
		/** The page start ID. */
		page_start_id?: number;
		/** The default page size */
		page_limit?: number;
	};
	'integrations.listUserLinks': {
		integration_id: number;
		/** The page start ID. */
		page_start_id?: number;
		/** The default page size */
		page_limit?: number;
	};
	'inviteLinks.create': {
		organization_id: number;
		/** The invite link name (unique per organization) */
		name: string;
		/** The role users joining via the link will be added as */
		role?: 'project_user' | 'project_viewer';
		/** Expiration date (link never expires when omitted) */
		expires_on?: string;
		/** Maximum number of joins allowed (unlimited when omitted) */
		use_cap?: number;
		/** List of project IDs users are added to when joining via the link */
		project_ids?: Array<number>;
		/** List of team IDs users are added to when joining via the link */
		team_ids?: Array<number>;
		/** A pay rate to set for users joining via the link */
		pay_rate?: number;
		/** Whether the link is enabled */
		enabled?: boolean;
	};
	'inviteLinks.delete': {
		/** Invite link ID */
		invite_link_id: number;
	};
	'inviteLinks.update': {
		/** Invite link ID */
		invite_link_id: number;
		/** The invite link name (unique per organization) */
		name?: string;
		/** The role users joining via the link will be added as */
		role?: 'project_user' | 'project_viewer';
		/** Expiration date */
		expires_on?: string;
		/** Maximum number of joins allowed */
		use_cap?: number;
		/** List of project IDs users are added to when joining via the link */
		project_ids?: Array<number>;
		/** List of team IDs users are added to when joining via the link */
		team_ids?: Array<number>;
		/** A pay rate to set for users joining via the link */
		pay_rate?: number;
		/** Whether the link is enabled */
		enabled?: boolean;
	};
	'invites.bulk': {
		organization_id: number;
		invites: Array<{
			/** The email to invite */
			email: string;
			/** The role to invite the user as */
			role?:
				| 'organization_manager'
				| 'project_manager'
				| 'project_user'
				| 'project_viewer';
			/** A pay rate to set for the user */
			pay_rate?: number;
			/** List of project IDs to add the user to after they accept the invite */
			project_ids?: Array<number>;
			/** Whether the user can track time */
			trackable?: boolean;
			/** Whether the user is in view only mode or not */
			view_only?: boolean;
		}>;
	};
	'invites.create': {
		organization_id: number;
		/** The email to invite */
		email: string;
		/** The role to invite the user as */
		role?:
			| 'organization_manager'
			| 'project_manager'
			| 'project_user'
			| 'project_viewer';
		/** A pay rate to set for the user */
		pay_rate?: number;
		/** List of project IDs to add the user to after they accept the invite */
		project_ids?: Array<number>;
		/** Whether the user can track time */
		trackable?: boolean;
		/** Whether the user is in view only mode or not */
		view_only?: boolean;
	};
	'invites.delete': {
		/** Invite ID */
		invite_id: number;
	};
	'invites.get': {
		/** Invite ID */
		invite_id: number;
	};
	'invites.list': {
		organization_id: number;
		/** The page start ID. */
		page_start_id?: number;
		/** The default page size */
		page_limit?: number;
		/** An email to search for a pending invitation by */
		email?: string;
		/** Filter invites by status */
		status?: 'all' | 'pending' | 'accepted' | 'expired';
		/** Specify related data to side load. */
		include?: Array<'users' | 'projects'>;
	};
	'invites.update': {
		/** Invite ID */
		invite_id: number;
		/** The role to invite the user as */
		role?:
			| 'organization_manager'
			| 'project_manager'
			| 'project_user'
			| 'project_viewer';
		/** A pay rate to set for the user */
		pay_rate?: number;
		/** List of project IDs to add the user to after they accept the invite */
		project_ids?: Array<number>;
		/** Whether the user can track time */
		trackable?: boolean;
	};
	'jobSites.addRules': {
		/** Job site ID */
		job_site_id: number;
		/** At least one rule; each rule needs user_ids or team_ids */
		rules: Array<{
			/** The enter action */
			enter_action?: 'none' | 'track' | 'notify';
			/** The exit action */
			exit_action?: 'none' | 'track' | 'notify';
			/** List of user IDs to set for this rule. Required unless team_ids is set */
			user_ids?: Array<number>;
			/** List of team IDs to set for this rule. Required unless user_ids is set */
			team_ids?: Array<number>;
			/** Project ID to auto start when enter_action is set to track */
			start_project_id?: number;
		}>;
	};
	'jobSites.create': {
		organization_id: number;
		/** Job site name */
		name: string;
		/** Job site address */
		address: string;
		/** Job site latitude */
		latitude: number;
		/** Job site longitude */
		longitude: number;
		/** Job site radius */
		radius: number;
		/** At least one rule; each rule needs user_ids or team_ids */
		rules: Array<{
			/** The enter action */
			enter_action?: 'none' | 'track' | 'notify';
			/** The exit action */
			exit_action?: 'none' | 'track' | 'notify';
			/** List of user IDs to add to this rule. Required unless team_ids is set */
			user_ids?: Array<number>;
			/** List of team IDs to add to this rule. Required unless user_ids is set */
			team_ids?: Array<number>;
			/** Project ID to auto start when enter_action is set to track */
			start_project_id?: number;
		}>;
	};
	'jobSites.get': {
		/** Job site ID */
		job_site_id: number;
	};
	'jobSites.list': {
		organization_id: number;
		/** The page start ID. */
		page_start_id?: number;
		/** The default page size */
		page_limit?: number;
		/** Start time (ISO 8601) */
		'created[start]'?: string;
		/** Stop time (ISO 8601, Exclusive) */
		'created[stop]'?: string;
	};
	'jobSites.removeRules': {
		/** Job site ID */
		job_site_id: number;
		/** The rule ids to remove */
		rule_ids: Array<number>;
	};
	'jobSites.update': {
		/** Job site ID */
		job_site_id: number;
		/** Updated job site name */
		name?: string;
		/** Updated job site address */
		address?: string;
		/** Updated job site latitude */
		latitude?: number;
		/** Updated job site longitude */
		longitude?: number;
		/** Updated job site radius */
		radius?: number;
		/** The job site status. */
		status?: 'active' | 'archived';
	};
	'jobSites.updateRules': {
		/** Job site ID */
		job_site_id: number;
		/** A set of rule updates */
		rules: Array<{
			/** The rule ID number */
			id: number;
			/** The enter action */
			enter_action?: 'none' | 'track' | 'notify';
			/** The exit action */
			exit_action?: 'none' | 'track' | 'notify';
			/** List of user IDs to set for this rule (replaces other users) */
			user_ids?: Array<number>;
			/** List of user IDs to add to this rule */
			add_user_ids?: Array<number>;
			/** List of user IDs to remove from this rule */
			remove_user_ids?: Array<number>;
			/** List of team IDs to set for this rule (replaces other teams) */
			team_ids?: Array<number>;
			/** List of team IDs to add to this rule */
			add_team_ids?: Array<number>;
			/** List of team IDs to remove from this rule */
			remove_team_ids?: Array<number>;
			/** Project ID to auto start when enter_action is set to track, or none to clear */
			start_project_id?: number;
		}>;
	};
	'jobTypes.list': {
		organization_id: number;
	};
	'limits.get': {
		/** Limit History ID */
		limit_history_id: number;
	};
	'limits.listLimitHistories': {
		organization_id: number;
		/** The page start ID. */
		page_start_id?: number;
		/** The default page size */
		page_limit?: number;
		/** List of user IDs */
		user_ids?: Array<number>;
		/** Start date (ISO 8601) */
		'date[start]'?: string;
		/** The type of limit history */
		limit_type?: 'daily' | 'weekly' | 'expected_per_week';
	};
	'manualTimeRequests.get': {
		manual_time_request_id: number;
	};
	'manualTimeRequests.list': {
		organization_id: number;
		/** The page start ID. */
		page_start_id?: number;
		/** The default page size */
		page_limit?: number;
		/** Start date (ISO 8601) */
		'date[start]'?: string;
		/** Stop date (ISO 8601, Inclusive) */
		'date[stop]'?: string;
		'updated_at[start]'?: string;
		'updated_at[stop]'?: string;
		status?: 'submitted' | 'approved' | 'denied';
		/** List of user IDs */
		user_ids?: Array<number>;
		/** List of project IDs */
		project_ids?: Array<number>;
		/** List of task IDs */
		task_ids?: Array<number>;
		/** List of team IDs */
		team_ids?: Array<number>;
		/** Specify related data to side load. */
		include?: Array<'users' | 'projects' | 'tasks'>;
	};
	'manualTimeRequests.status': {
		manual_time_request_id: number;
		/** New status for the request: approved or denied. */
		status: 'approved' | 'denied';
		/** Required when status is denied. Reason recorded on the request. */
		denial_reason?: string;
		/** Confirm approval when the request overlaps existing time the approver is authorized to override. Covers ordinary tracked-time collisions and associated data within role permissions: unprocessed paid time, client invoices, user invoices, timesheets, and integration-synced time. May remove time… */
		accept_collisions?: boolean;
		/** Allow approval when the created activity would exceed the project budget only. */
		allow_above_project_budget?: boolean;
		/** Approve only time within member limits. Cannot be combined with increase_limit. */
		discard_exceeding_hours?: boolean;
		/** Automatically increase exceeded daily and weekly member limits. Organization owners and managers only. */
		increase_limit?: boolean;
	};
	'memberLimits.create': {
		project_id: number;
		/** Member limit type (`cost` or `hours`) */
		type: 'cost' | 'hours';
		/** When type is cost, specifies which rate to use (`bill_rate` or `pay_rate`) */
		rate?: 'bill_rate' | 'pay_rate';
		/** Cost limit (required when type is cost) */
		cost?: number;
		/** Hours limit (required when type is hours) */
		hours?: number;
		/** Start date for fixed budgets (mutually exclusive with recurrence) */
		start_date?: string;
		/** Makes the limit reset periodically. Omit for fixed budgets */
		recurrence?: 'weekly' | 'monthly';
		/** Weekly: 0=Sunday..6=Saturday. Monthly: day of month (1-31) */
		recurrence_start?: number;
		/** Project-level alert settings shared across all groups on the project */
		alerts?: {
			/** Percentage threshold for approaching-limit notifications (1-99) */
			near_limit?: number;
			/** Whether to notify members when approaching the limit */
			notify_members?: boolean;
		};
		/** Project member user IDs assigned to the group */
		member_ids: Array<number>;
	};
	'memberLimits.delete': {
		project_id: number;
		/** Member Limit ID */
		member_limit_id: number;
	};
	'memberLimits.get': {
		project_id: number;
		/** Member Limit ID */
		member_limit_id: number;
	};
	'memberLimits.list': {
		project_id: number;
		/** The page start ID. */
		page_start_id?: number;
		/** The default page size */
		page_limit?: number;
	};
	'memberLimits.update': {
		project_id: number;
		/** Member Limit ID */
		member_limit_id: number;
		/** Member limit type (`cost` or `hours`) */
		type?: 'cost' | 'hours';
		/** When type is cost, specifies which rate to use (`bill_rate` or `pay_rate`) */
		rate?: 'bill_rate' | 'pay_rate';
		/** Cost limit (required when type is cost) */
		cost?: number;
		/** Hours limit (required when type is hours) */
		hours?: number;
		/** Start date for fixed budgets (mutually exclusive with recurrence) */
		start_date?: string;
		/** Makes the limit reset periodically. Omit to preserve existing recurrence */
		recurrence?: 'weekly' | 'monthly';
		/** Weekly: 0=Sunday..6=Saturday. Monthly: day of month (1-31) */
		recurrence_start?: number;
		/** Project-level alert settings shared across all groups on the project */
		alerts?: {
			/** Percentage threshold for approaching-limit notifications (1-99) */
			near_limit?: number;
			/** Whether to notify members when approaching the limit */
			notify_members?: boolean;
		};
		/** Replaces the group member list when provided */
		member_ids?: Array<number>;
	};
	'members.create': {
		organization_id: number;
		/** User data */
		user: {
			/** User full name (deprecated, use first_name, last_name) */
			name?: string;
			/** User first name */
			first_name?: string;
			/** User last name */
			last_name?: string;
			/** User email */
			email: string;
			/** User password */
			password: string;
			/** Require user to change password on first sign in */
			require_password_change?: boolean;
			/** Allow user to receive Hubstaff emails */
			allow_receiving_emails?: boolean;
		};
		/** The role to add the user as */
		role?:
			| 'organization_manager'
			| 'project_manager'
			| 'project_user'
			| 'project_viewer';
		/** A pay rate to set for the user */
		pay_rate?: number;
		/** Create the member as view-only */
		view_only?: boolean;
		/** Member pay period; values are the API symbols mapped in UserOrganization::PayPeriods (see list above). When timesheet_approval is true, required only if the organization has no default pay period; otherwise optional (omit to use the organization default where applicable). */
		pay_period?: 'none' | 'weekly' | 'twice_per_month' | 'biweekly' | 'monthly';
		/** When pay_period is set: day of the week when the pay period starts (0 Monday through 6 Sunday). Required for weekly or biweekly pay periods when the organization uses custom pay period dates. */
		period_week_day?: number;
		/** When pay_period is set: day of the month when the pay period starts. Required for monthly or twice_per_month pay periods when the organization uses custom pay period dates. */
		period_start_day?: number;
		/** When pay_period is set: day of the month when the second period starts for twice_per_month (31 = last day of the month). Required for that pay period when the organization uses custom pay period dates. */
		period_second_start_day?: number;
		/** When pay_period is set: anchor date for biweekly periods when the organization uses custom pay period dates. */
		period_anchor_date?: string;
		/** Tri-state: true requires timesheet approval for the member, false disables it, and omitting the parameter inherits the organization default for new members. */
		timesheet_approval?: boolean;
		/** List of project IDs to add the user */
		project_ids?: Array<number>;
		/** List of team IDs to add the user */
		team_ids?: Array<number>;
		/** Member metadata. See the update_members endpoint for further details */
		metadata?: Array<{
			/** The metadata key */
			key: string;
			/** The value for the metadata key */
			value: string;
		}>;
	};
	'members.list': {
		organization_id: number;
		/** The page start ID. */
		page_start_id?: number;
		/** The default page size */
		page_limit?: number;
		/** An email to search for members */
		'search[email]'?: string;
		/** A name to search for members */
		'search[name]'?: string;
		/** Include members that were removed from the organization */
		include_removed?: boolean;
		/** Include member profile information */
		include_profile?: boolean;
		/** Include project memberships for this member */
		include_projects?: boolean;
		/** Filter projects by status when include_projects=true */
		project_statuses?: Array<'active' | 'archived' | 'deleted'>;
		/** Include member limits information */
		include_limits?: boolean;
		/** Search by membership role */
		membership_roles?: Array<'owner' | 'manager' | 'user' | 'unassigned'>;
		/** Filter members who joined via the given invite link */
		invite_link_id?: number;
		/** Start date for created_at filter (inclusive) */
		'created_at[start]'?: string;
		/** End date for created_at filter (exclusive) */
		'created_at[stop]'?: string;
		/** Start date for updated_at filter (inclusive) */
		'updated_at[start]'?: string;
		/** End date for updated_at filter (exclusive) */
		'updated_at[stop]'?: string;
		/** List of user IDs */
		user_ids?: Array<number>;
		/** Specify related data to side load. */
		include?: Array<'users' | 'projects'>;
	};
	'members.listForProject': {
		project_id: number;
		/** The page start ID. */
		page_start_id?: number;
		/** The default page size */
		page_limit?: number;
		/** An email to search for members */
		'search[email]'?: string;
		/** A name to search for members */
		'search[name]'?: string;
		/** Include members that were removed from the project */
		include_removed?: boolean;
		/** Include member profile information */
		include_profile?: boolean;
		/** If true, only include members assigned directly to the project and not as member of a team working on the project */
		direct_only?: boolean;
		/** Search by membership role */
		membership_roles?: Array<'manager' | 'user' | 'viewer'>;
		/** Start date for created_at filter (inclusive) */
		'created_at[start]'?: string;
		/** End date for created_at filter (exclusive) */
		'created_at[stop]'?: string;
		/** Start date for updated_at filter (inclusive) */
		'updated_at[start]'?: string;
		/** End date for updated_at filter (exclusive) */
		'updated_at[stop]'?: string;
		/** List of user IDs */
		user_ids?: Array<number>;
		/** Specify related data to side load. */
		include?: Array<'users'>;
	};
	'members.listForTeam': {
		/** Team ID */
		team_id: number;
		/** The page start ID. */
		page_start_id?: number;
		/** The default page size */
		page_limit?: number;
		/** Specify related data to side load. */
		include?: Array<'users'>;
	};
	'members.updateMembers': {
		/** Organization ID */
		organization_id: number;
		members: Array<{
			/** User ID */
			user_id: number;
			/** Role for the user. */
			role?: 'user' | 'manager' | 'owner' | 'remove';
			trackable?: boolean;
			/** View-only member flag. */
			view_only?: boolean;
			first_name?: string;
			last_name?: string;
			payment?: {
				rate_type?: 'hourly' | 'fixed_amount';
				/** A pay rate to set for the user, used for 'hourly' or 'fixed_amount' rate_types */
				pay_rate?: number;
				/** A pay period to set for the user. Required if timesheet_approval is true */
				pay_period?:
					| 'none'
					| 'weekly'
					| 'twice_per_month'
					| 'biweekly'
					| 'monthly';
				/** Require timesheet approval for the user */
				timesheet_approval?: boolean;
				/** When pay_period is set: day of the week when the pay period starts (0 Monday through 6 Sunday). Required for weekly or biweekly pay periods when the organization uses custom pay period dates. */
				period_week_day?: number;
				/** When pay_period is set: day of the month when the pay period starts. Required for monthly or twice_per_month pay periods when the organization uses custom pay period dates. */
				period_start_day?: number;
				/** When pay_period is set: day of the month when the second period starts for twice_per_month (31 = last day of the month). Required for that pay period when the organization uses custom pay period dates. */
				period_second_start_day?: number;
				/** When pay_period is set: anchor date for biweekly periods when the organization uses custom pay period dates. */
				period_anchor_date?: string;
			};
			limits?: {
				limits_by_shifts?: boolean;
				/** The daily limit, number of hours */
				daily_limit?: number;
				/** The weekly limit, number of hours */
				weekly_limit?: number;
				/** The expected weekly limit, number of hours */
				expected_per_week?: number;
				/** Overrides the daily limit for today */
				current_daily_limit?: number;
				/** Overrides the weekly limit for this week */
				current_weekly_limit?: number;
				/** The days when member is allowed to track time */
				dow_limit?: Array<
					'sun' | 'mon' | 'tue' | 'wed' | 'thu' | 'fri' | 'sat'
				>;
				/** The days when member is expected to track time */
				dow_expected?: Array<
					'sun' | 'mon' | 'tue' | 'wed' | 'thu' | 'fri' | 'sat'
				>;
			};
			/** Member metadata. See the update_members endpoint for further details */
			metadata?: Array<{
				/** The metadata key */
				key: string;
				/** The value for the metadata key */
				value: string;
			}>;
			projects?: Array<{
				/** Project ID */
				project_id: number;
				/** User role in project */
				role: 'viewer' | 'user' | 'manager' | 'remove';
			}>;
		}>;
	};
	'members.updateMembersForProject': {
		/** Project ID */
		project_id: number;
		members: Array<{
			/** User ID */
			user_id: number;
			/** Role for the user. */
			role?: 'viewer' | 'user' | 'manager' | 'remove';
			/** Default pay rate (will be rounded to 2 decimal places). Set to null to remove the rate */
			pay_rate?: number;
			/** Default bill rate (will be rounded to 2 decimal places). Set to null to remove the rate */
			bill_rate?: number;
		}>;
	};
	'members.updateMembersForTeam': {
		/** Team ID */
		team_id: number;
		members: Array<{
			/** User ID */
			user_id: number;
			/** Role for the user. */
			role?: 'viewer' | 'user' | 'manager' | 'remove';
			/** Whether to set this user as a team lead */
			lead?: boolean;
		}>;
	};
	'networkLocations.create': {
		organization_id: number;
		/** Location name */
		name: string;
		/** Location type: on_site or remote */
		location_type: 'on_site' | 'remote';
		/** IPv4 or IPv6 addresses for this location */
		ips?: Array<string>;
		/** MAC addresses for this location */
		macs?: Array<string>;
	};
	'networkLocations.delete': {
		organization_id: number;
		/** Network location ID */
		location_id: number;
	};
	'networkLocations.get': {
		organization_id: number;
		/** Network location ID */
		location_id: number;
	};
	'networkLocations.list': {
		organization_id: number;
		/** The page start ID. */
		page_start_id?: number;
		/** The default page size */
		page_limit?: number;
		/** Filter by location type */
		location_type?: 'on_site' | 'remote';
	};
	'networkLocations.update': {
		organization_id: number;
		/** Network location ID */
		location_id: number;
		/** Location name */
		name?: string;
		/** IPv4 or IPv6 addresses (replaces existing list) */
		ips?: Array<string>;
		/** MAC addresses (replaces existing list) */
		macs?: Array<string>;
	};
	'notes.get': {
		/** Note ID */
		note_id: number;
	};
	'notes.list': {
		organization_id: number;
		/** The page start ID. */
		page_start_id?: number;
		/** The default page size */
		page_limit?: number;
		/** Start time (ISO 8601) */
		'time_slot[start]': string;
		/** Stop time (ISO 8601, Exclusive) */
		'time_slot[stop]': string;
		/** List of user IDs */
		user_ids?: Array<number>;
		/** List of task IDs */
		task_ids?: Array<number>;
		/** List of project IDs */
		project_ids?: Array<number>;
		/** Specify related data to side load. */
		include?: Array<'users' | 'projects' | 'tasks'>;
	};
	'notes.listForProject': {
		project_id: number;
		/** The page start ID. */
		page_start_id?: number;
		/** The default page size */
		page_limit?: number;
		/** Start time (ISO 8601) */
		'time_slot[start]': string;
		/** Stop time (ISO 8601, Exclusive) */
		'time_slot[stop]': string;
		/** List of user IDs */
		user_ids?: Array<number>;
		/** List of task IDs */
		task_ids?: Array<number>;
		/** Specify related data to side load. */
		include?: Array<'users' | 'tasks'>;
	};
	'organizations.create': {
		/** The organization name */
		name: string;
		/** A set of addons to enable on the organization */
		addons?: Array<
			| 'timesheet_approvals'
			| 'monitor_user_activity'
			| 'team_payments'
			| 'invoices'
			| 'projects'
			| 'work_orders'
			| 'location_tracking'
			| 'job_sites'
			| 'attendance_schedules'
			| 'time_off'
			| 'achievements'
			| 'teams'
			| 'track_profitability'
			| 'expenses'
			| 'work_breaks'
			| 'insights'
			| 'embedded_tasks'
			| 'retention'
			| 'corporate_app'
			| 'more_screenshots'
		>;
		/** The industry to associate with the organization */
		industry?: string;
	};
	'organizations.get': {
		/** Organization ID */
		organization_id: number;
	};
	'organizations.list': {
		/** The page start ID. */
		page_start_id?: number;
		/** The default page size */
		page_limit?: number;
	};
	'organizations.listSeats': {
		organization_id: number;
	};
	'organizations.listWorkBreakProjects': {
		organization_id: number;
		/** The page start ID. */
		page_start_id?: number;
		/** The default page size */
		page_limit?: number;
		/** List of project IDs */
		project_ids?: Array<number>;
	};
	'organizations.updateMetadata': {
		/** Organization ID */
		organization_id: number;
		metadata: Array<{
			/** The metadata key */
			key: string;
			/** The value for the metadata key */
			value: string;
		}>;
	};
	'overtimePolicies.archive': {
		/** Overtime policy ID */
		overtime_policy_id: number;
	};
	'overtimePolicies.create': {
		organization_id: number;
		/** Policy name (2-50 characters) */
		name: string;
		/** How the threshold is evaluated */
		policy_type?: 'daily' | 'weekly';
		/** Hours worked per period before overtime applies */
		threshold: number;
		/** Pay rate multiplier after the threshold */
		pay_rate_multiplier: number;
		/** User IDs to assign to the policy */
		user_ids: Array<number>;
		/** Automatically add new members to this policy */
		auto_add_new_users?: boolean;
		/** Whether overtime notifications are sent */
		notification_enabled?: boolean;
		/** Roles notified about overtime */
		notification_role_ids?: Array<'owner' | 'manager' | 'team_lead'>;
		/** Scheduled start date (period-aligned) */
		starts_on?: string;
		/** Move members already on another active policy of the same type into this one. Without it, the request fails if any assigned member is already on such a policy. */
		override?: boolean;
	};
	'overtimePolicies.get': {
		/** Overtime policy ID */
		overtime_policy_id: number;
	};
	'overtimePolicies.list': {
		organization_id: number;
		/** The page start ID. */
		page_start_id?: number;
		/** The default page size */
		page_limit?: number;
		/** Filter by lifecycle group: active (not past), archived (past), or all. Note the returned per-policy status may also be pending or expiring. */
		status?: 'active' | 'archived' | 'all';
	};
	'overtimePolicies.restore': {
		/** Overtime policy ID */
		overtime_policy_id: number;
	};
	'overtimePolicies.update': {
		/** Overtime policy ID */
		overtime_policy_id: number;
		/** Policy name (2-50 characters) */
		name?: string;
		/** Cannot be changed once the policy is created */
		policy_type?: 'daily' | 'weekly';
		/** Hours worked per period before overtime applies */
		threshold?: number;
		/** Pay rate multiplier after the threshold */
		pay_rate_multiplier?: number;
		/** User IDs to set as the policy members */
		user_ids?: Array<number>;
		/** Automatically add new members to this policy */
		auto_add_new_users?: boolean;
		/** Whether overtime notifications are sent */
		notification_enabled?: boolean;
		/** Roles notified about overtime */
		notification_role_ids?: Array<'owner' | 'manager' | 'team_lead'>;
		/** Scheduled start date (period-aligned) */
		starts_on?: string;
		/** When assigning members, move any who are already on another active policy of the same type into this one. Without it, the request fails if any assigned member is already on such a policy. */
		override?: boolean;
	};
	'payrollAdjustments.create': {
		/** Optional. Retrying a request with the same key returns the adjustment created by the first request instead of creating another one. At most 255 characters */
		idempotency_key?: string;
		organization_id: number;
		/** The payroll adjustment name */
		name: string;
		/** Whether the adjustment adds to or deducts from the payment */
		adjustment_type?: 'addition' | 'deduction';
		/** How often the adjustment is applied */
		frequency?: 'once' | 'each_payroll' | 'monthly_payroll';
		/** Whether the value is a fixed amount or a percentage */
		amount_type?: 'fixed' | 'percent';
		/** The fixed amount (required when amount_type is fixed) */
		amount?: number;
		/** The percentage (required when amount_type is percent) */
		percentage?: number;
		/** Last day the adjustment applies (no end when omitted) */
		end_date?: string;
		/** IDs of the active members the adjustment is assigned to */
		user_ids: Array<number>;
	};
	'payrollAdjustments.delete': {
		/** Payroll adjustment ID */
		payroll_adjustment_id: number;
	};
	'payrollAdjustments.get': {
		/** Payroll adjustment ID */
		payroll_adjustment_id: number;
	};
	'payrollAdjustments.list': {
		organization_id: number;
		/** The page start ID. */
		page_start_id?: number;
		/** The default page size */
		page_limit?: number;
		/** List of user IDs */
		user_ids?: Array<number>;
	};
	'payrollAdjustments.update': {
		/** Payroll adjustment ID */
		payroll_adjustment_id: number;
		/** The payroll adjustment name */
		name?: string;
		/** The fixed amount (fixed adjustments only) */
		amount?: number;
		/** Last day the adjustment applies */
		end_date?: string;
		/** IDs of the active members the adjustment is assigned to. Replaces the whole member list */
		user_ids?: Array<number>;
	};
	'payrollMembers.get': {
		organization_id: number;
		/** User ID of the member */
		user_id: number;
	};
	'payrollMembers.list': {
		organization_id: number;
		/** The page start ID. */
		page_start_id?: number;
		/** The default page size */
		page_limit?: number;
		/** List of user IDs */
		user_ids?: Array<number>;
		/** Only members with this payroll status */
		payroll_status?: 'ready' | 'missing_data';
		/** Only members paid automatically or manually */
		payment_automation?: 'automatic' | 'manual';
		/** Only members with this pay type */
		pay_type?: 'hourly' | 'fixed_amount';
		/** Only members with this pay period */
		pay_period?:
			| 'none'
			| 'weekly'
			| 'twice_per_month'
			| 'biweekly'
			| 'monthly'
			| 'external';
		/** Only members with or without timesheet approval */
		timesheet_approval?: boolean;
	};
	'payrollMembers.update': {
		organization_id: number;
		/** User ID of the member */
		user_id: number;
		/** Whether payouts to the primary method are enabled */
		payouts_enabled?: boolean;
		/** Provider to make the primary payout method, or none to clear it */
		primary_provider?:
			| 'wise'
			| 'paypal'
			| 'payoneer'
			| 'bitwage'
			| 'gusto'
			| 'deel'
			| 'remote'
			| 'none';
		/** What happens to the current primary when primary_provider changes: keep it as the backup or remove it */
		existing_primary_action?: 'backup' | 'remove';
		/** Provider to make the backup payout method, or none to remove it */
		backup_provider?:
			| 'wise'
			| 'paypal'
			| 'payoneer'
			| 'bitwage'
			| 'gusto'
			| 'deel'
			| 'remote'
			| 'none';
	};
	'projects.create': {
		organization_id: number;
		/** Project name */
		name: string;
		/** Project description */
		description?: string;
		/** Project metadata. See the update_metadata endpoint */
		metadata?: Array<{
			/** The metadata key */
			key: string;
			/** The value for the metadata key */
			value: string;
		}>;
		members?: Array<{
			/** User ID */
			user_id: number;
			/** Role for the user */
			role: 'viewer' | 'user' | 'manager';
			/** Default pay rate (will be rounded to 2 decimal places). Set to null to remove the rate */
			pay_rate?: number;
			/** Default bill rate (will be rounded to 2 decimal places). Set to null to remove the rate */
			bill_rate?: number;
		}>;
		/** The client ID */
		client_id?: number;
		/** Whether activity logged against this project is billable by default (default is true) */
		billable?: boolean;
		/** Budget configuration */
		budget?: {
			/** The method for controlling the budget */
			type: 'cost' | 'hours';
			/** When budget type is cost, specifies which rate to use. */
			rate?: 'bill_rate' | 'pay_rate';
			/** When budget type is cost. defines the cost limit. */
			cost?: number;
			/** When budget type is hours. defines the hours limit. */
			hours?: number;
			/** The start date for the budget. */
			start_date?: string;
			/** If given, makes budget reset on a weekly or monthly basis */
			recurrence?: 'weekly' | 'monthly';
			/** Day of week (0-6, 0=Sunday) for weekly recurrence, or day of month (1-31) for monthly recurrence */
			recurrence_start?: number;
			/** Whether the budget includes non billable time */
			include_non_billable?: boolean;
			/** Whether to stop timers when budget limit is reached */
			stop_timer_when_budget_reached?: boolean;
			/** The budget percentage at which timers stop automatically */
			stop_at: number;
			alerts?: {
				/** The percentage threshold for notifying when approaching the budget. */
				near_limit?: number;
				/** Whether budget notifications are enabled */
				notify_enabled?: boolean;
				/** Whether to notify all project members */
				notify_all_members?: boolean;
				/** The group to notify */
				notify_group?: 'all_members' | 'org_management';
			};
		};
		/** Default pay rate (will be rounded to 2 decimal places). Set to null to remove the rate */
		pay_rate?: number | null;
		/** Default bill rate (will be rounded to 2 decimal places). Set to null to remove the rate */
		bill_rate?: number | null;
	};
	'projects.get': {
		/** Project ID */
		project_id: number;
	};
	'projects.list': {
		organization_id: number;
		/** The page start ID. */
		page_start_id?: number;
		/** The default page size */
		page_limit?: number;
		/** Project status */
		status?: 'active' | 'archived' | 'all';
		/** Specify related data to side load. */
		include?: Array<'clients'>;
		/** List of project IDs */
		project_ids?: Array<number>;
	};
	'projects.update': {
		/** Project ID */
		project_id: number;
		/** The new name of the project */
		name?: string;
		/** The new description of the project */
		description?: string;
		/** The client ID */
		client_id?: number;
		/** Whether time logged against this project is by default billable */
		billable?: boolean;
		/** The project status. */
		status?: 'active' | 'archived';
		/** Budget configuration */
		budget?: {
			/** The method for controlling the budget */
			type: 'cost' | 'hours';
			/** When budget type is cost, specifies which rate to use. */
			rate?: 'bill_rate' | 'pay_rate';
			/** When budget type is cost. defines the cost limit. */
			cost?: number;
			/** When budget type is hours. defines the hours limit. */
			hours?: number;
			/** The start date for the budget. */
			start_date?: string;
			/** If given, makes budget reset on a weekly or monthly basis */
			recurrence?: 'weekly' | 'monthly';
			/** Day of week (0-6, 0=Sunday) for weekly recurrence, or day of month (1-31) for monthly recurrence */
			recurrence_start?: number;
			/** Whether the budget includes non billable time */
			include_non_billable?: boolean;
			/** Whether to stop timers when budget limit is reached */
			stop_timer_when_budget_reached?: boolean;
			/** The budget percentage at which timers stop automatically */
			stop_at: number;
			alerts?: {
				/** The percentage threshold for notifying when approaching the budget. */
				near_limit?: number;
				/** Whether budget notifications are enabled */
				notify_enabled?: boolean;
				/** Whether to notify all project members */
				notify_all_members?: boolean;
				/** The group to notify */
				notify_group?: 'all_members' | 'org_management';
			};
		} | null;
		/** Default pay rate (will be rounded to 2 decimal places). Set to null to remove the rate */
		pay_rate?: number | null;
		/** Default bill rate (will be rounded to 2 decimal places). Set to null to remove the rate */
		bill_rate?: number | null;
	};
	'projects.updateMetadata': {
		/** Project ID */
		project_id: number;
		metadata: Array<{
			/** The metadata key */
			key: string;
			/** The value for the metadata key */
			value: string;
		}>;
	};
	'rates.list': {
		organization_id: number;
		/** List of user IDs */
		user_ids?: Array<number>;
		/** Array of rate kinds (pay, bill) */
		kind?: Array<'pay' | 'bill'>;
		/** Array of rate types (hourly, fixed) */
		rate_type?: Array<'hourly' | 'fixed'>;
		/** Rate status (current, past) */
		status?: 'current' | 'past';
		/** Start date filter */
		start_date?: string;
		/** End date filter */
		end_date?: string;
		/** The page start ID. */
		page_start_id?: number;
		/** The default page size */
		page_limit?: number;
		/** Specify related data to side load. */
		include?: Array<'users'>;
		/** List of fields to include in the response */
		fields?: Array<string>;
	};
	'screenshotSettings.list': {
		organization_id: number;
		/** The page start ID. */
		page_start_id?: number;
		/** The default page size */
		page_limit?: number;
		/** List of user IDs */
		user_ids?: Array<number>;
		/** Specify related data to side load. */
		include?: Array<'users'>;
	};
	'screenshotSettings.update': {
		organization_id: number;
		/** Screenshots per 10 minutes; plan-dependent (up to 10 with More Screenshots) */
		screenshot_frequency: number;
		/** Members to update. Mutually exclusive with apply_to_all_members. */
		user_ids?: Array<number>;
		/** Set to true to change the organization-wide default for all current and future members. Mutually exclusive with user_ids. */
		apply_to_all_members?: true;
	};
	'smartNotificationRules.create': {
		organization_id: number;
		/** Rule name */
		name: string;
		/** Determines how often the conditions for notifications are checked */
		frequency: 'hourly' | 'daily' | 'weekly' | 'monthly';
		/** Metric type to be monitored */
		metric_type:
			| 'work_time'
			| 'core_time'
			| 'non_core_time'
			| 'unproductive_time'
			| 'activity'
			| 'suspicious_activity'
			| 'unusual_activity'
			| 'time_spent_in_tool'
			| 'idle_time'
			| 'idle_time_percent'
			| 'manual_time'
			| 'manual_time_percent'
			| 'geo_ip_changes'
			| 'users_per_ip'
			| 'geo_ip_list_match';
		/** Rule condition */
		condition: 'above' | 'below';
		/** Rule threshold value (in seconds if metric type is work_timeor time_spent_in_tool) */
		condition_value: number;
		/** Who will be monitored by the rule */
		target: {
			/** Monitor all members */
			all_members?: boolean;
			/** Monitor specific teams */
			team_ids?: Array<number>;
			/** Monitor specific users */
			user_ids?: Array<number>;
		};
		/** Who will receive the notifications */
		recipients: {
			/** Specific roles (e.g., ["owner"]) */
			roles?: Array<string>;
			/** Specific users */
			user_ids?: Array<number>;
		};
		/** List of delivery methods for sending notifications */
		deliver_by?: Array<'email' | 'slack' | 'insights'>;
		/** Duration of time over which the rule is evaluated */
		time_unit?: 'per_hour' | 'per_day' | 'per_week' | 'per_month';
	};
	'smartNotificationRules.delete': {
		/** smart notification rule ID */
		rule_id: number;
	};
	'smartNotificationRules.get': {
		/** smart notification rule ID */
		rule_id: number;
	};
	'smartNotificationRules.list': {
		organization_id: number;
		/** The page start ID. */
		page_start_id?: number;
		/** The default page size */
		page_limit?: number;
	};
	'smartNotificationRules.toggleStatus': {
		/** smart notification rule ID */
		rule_id: number;
		/** Specifies the new status of the smart notification rule (true for enabled, false for disabled) */
		enabled: boolean;
	};
	'smartNotificationRules.update': {
		/** smart notification rule ID */
		rule_id: number;
		/** Rule name */
		name?: string;
		/** Determines how often the conditions for notifications are checked */
		frequency?: 'hourly' | 'daily' | 'weekly' | 'monthly';
		/** Metric type to be monitored */
		metric_type?:
			| 'work_time'
			| 'core_time'
			| 'non_core_time'
			| 'unproductive_time'
			| 'activity'
			| 'suspicious_activity'
			| 'unusual_activity'
			| 'time_spent_in_tool'
			| 'idle_time'
			| 'idle_time_percent'
			| 'manual_time'
			| 'manual_time_percent'
			| 'geo_ip_changes'
			| 'users_per_ip'
			| 'geo_ip_list_match';
		/** Rule condition */
		condition?: 'above' | 'below';
		/** Rule threshold value (in seconds if metric type is work_timeor time_spent_in_tool) */
		condition_value?: number;
		target?: {
			/** Monitor all members */
			all_members?: boolean;
			/** Monitor specific teams */
			team_ids?: Array<number>;
			/** Monitor specific users */
			user_ids?: Array<number>;
		};
		/** Who will receive the notifications */
		recipients?: {
			/** The recipient roles (e.g., ["owner"]) */
			roles?: Array<string>;
			/** The recipient members */
			user_ids?: Array<number>;
		};
		/** List of delivery methods for sending notifications */
		deliver_by?: Array<'email' | 'slack' | 'insights'>;
		/** Duration of time over which the rule is evaluated */
		time_unit?: 'per_hour' | 'per_day' | 'per_week' | 'per_month';
	};
	'smartNotifications.list': {
		organization_id: number;
		/** The page start ID. */
		page_start_id?: number;
		/** The default page size */
		page_limit?: number;
		/** List of user IDs */
		user_ids?: Array<number>;
		/** List of team IDs */
		team_ids?: Array<number>;
		/** Start time (ISO 8601) */
		'created[start]': string;
		/** Stop time (ISO 8601, exclusive) */
		'created[stop]': string;
		/** ID of the smart notification rule to filter by */
		rule_id?: number;
		/** Specify related data to side load. */
		include?: Array<'users'>;
	};
	'tasks.create': {
		project_id: number;
		/** Assignee Id */
		assignee_id?: number;
		/** Assignee Ids */
		assignee_ids?: Array<number>;
		/** To-do summary */
		summary: string;
		/** Pay rate. Set to null to remove */
		pay_rate?: number | null;
		/** Bill rate. Set to null to remove */
		bill_rate?: number | null;
		/** Task metadata. See the update_metadata endpoint */
		metadata?: Array<{
			/** The metadata key */
			key: string;
			/** The value for the metadata key */
			value: string;
		}>;
	};
	'tasks.delete': {
		/** Task ID */
		task_id: number;
	};
	'tasks.get': {
		/** Task ID */
		task_id: number;
	};
	'tasks.list': {
		integration_id: number;
		/** The page start ID. */
		page_start_id?: number;
		/** The default page size */
		page_limit?: number;
		/** A status or list of statuses to filter */
		status?: Array<
			| 'active'
			| 'completed'
			| 'deleted'
			| 'archived'
			| 'archived_native_active'
			| 'archived_native_completed'
			| 'archived_native_deleted'
		>;
		/** List of user IDs */
		user_ids?: Array<number>;
		/** List of project IDs */
		project_ids?: Array<number>;
		/** Specify related data to side load. */
		include?: Array<'users' | 'projects'>;
		/** List of remote_ids to search against remote_id or alternate_remote_id */
		remote_ids?: Array<string>;
	};
	'tasks.listForOrganization': {
		organization_id: number;
		/** The page start ID. */
		page_start_id?: number;
		/** The default page size */
		page_limit?: number;
		/** A status or list of statuses to filter */
		status?: Array<
			| 'active'
			| 'completed'
			| 'deleted'
			| 'archived'
			| 'archived_native_active'
			| 'archived_native_completed'
			| 'archived_native_deleted'
		>;
		/** List of user IDs */
		user_ids?: Array<number>;
		/** List of project IDs */
		project_ids?: Array<number>;
		/** List of Global To-Do IDs */
		global_todo_ids?: Array<number>;
		/** Return only global to-dos */
		only_global_todos?: boolean;
		/** Specify related data to side load. */
		include?: Array<'users' | 'projects'>;
	};
	'tasks.listForProject': {
		project_id: number;
		/** The page start ID. */
		page_start_id?: number;
		/** The default page size */
		page_limit?: number;
		/** A status or list of statuses to filter */
		status?: Array<
			| 'active'
			| 'completed'
			| 'deleted'
			| 'archived'
			| 'archived_native_active'
			| 'archived_native_completed'
			| 'archived_native_deleted'
		>;
		/** List of user IDs */
		user_ids?: Array<number>;
		/** List of Global To-Do IDs */
		global_todo_ids?: Array<number>;
		/** Return only global to-dos */
		only_global_todos?: boolean;
		/** Specify related data to side load. */
		include?: Array<'users'>;
	};
	'tasks.update': {
		/** Task ID */
		task_id: number;
		/** User Id */
		assignee_id?: number;
		/** User Ids */
		assignee_ids?: Array<number>;
		/** Lock version */
		lock_version: number;
		/** To-do summary */
		summary?: string;
		/** The task status. */
		status?: 'active' | 'completed';
		/** Pay rate. Set to null to remove */
		pay_rate?: number | null;
		/** Bill rate. Set to null to remove */
		bill_rate?: number | null;
		/** Task metadata. See the update_metadata endpoint */
		metadata?: Array<{
			/** The metadata key */
			key: string;
			/** The value for the metadata key */
			value: string;
		}>;
	};
	'tasks.updateMetadata': {
		/** Task ID */
		task_id: number;
		/** Lock version */
		lock_version: number;
		metadata: Array<{
			/** The metadata key */
			key: string;
			/** The value for the metadata key */
			value: string;
		}>;
	};
	'teamInvoices.list': {
		organization_id: number;
		/** The page start ID. */
		page_start_id?: number;
		/** The default page size */
		page_limit?: number;
		/** List of user IDs */
		user_ids?: Array<number>;
		/** Start date (ISO 8601) */
		'issue_date[start]'?: string;
		/** Stop date (ISO 8601) */
		'issue_date[stop]'?: string;
		/** Invoice status */
		status?: 'draft' | 'open' | 'closed';
		/** Include invoice line items */
		include_line_items?: boolean;
		/** Specify related data to side load. */
		include?: Array<'users' | 'projects'>;
	};
	'teamPayments.create': {
		/** Optional. Retrying a request with the same key returns the team payment created by the first request instead of creating another one. At most 255 characters */
		idempotency_key?: string;
		organization_id: number;
		/** How the payment is built: hours, one_time or timesheets */
		/** A note for the payment (one_time) */
		note?: string;
		/** Only pay these active members (hours) */
		user_ids?: Array<number>;
		/** Only pay time tracked on these projects (hours) */
		project_ids?: Array<number>;
		/** Include time tracked on archived projects (hours) */
		include_archived?: boolean;
		/** First day of the period (hours) */
		start_date?: string;
		/** Last day of the period (hours) */
		stop_date?: string;
		/** Who is paid and how much (one_time) */
		members?: Array<{
			/** The active member to pay */
			user_id: number;
			/** The amount to pay, greater than 0 */
			amount: number;
			/** A note for this member's payment line */
			note?: string;
		}>;
		/** IDs of the approved, unpaid timesheets to pay (timesheets) */
		timesheet_ids?: Array<number>;
	} & (
		| { type: 'hours'; start_date: string; stop_date: string }
		| {
				type: 'one_time';
				members: Array<{ user_id: number; amount: number; note?: string }>;
		  }
		| { type: 'timesheets'; timesheet_ids: Array<number> }
	);
	'teamPayments.get': {
		/** Team payment ID */
		team_payment_id: number;
	};
	'teamPayments.list': {
		organization_id: number;
		/** The page start ID. */
		page_start_id?: number;
		/** The default page size */
		page_limit?: number;
		/** Start time (ISO 8601) */
		'created[start]'?: string;
		/** Stop time (ISO 8601, Exclusive) */
		'created[stop]'?: string;
		/** List of user IDs */
		user_ids?: Array<number>;
		/** List of project IDs */
		project_ids?: Array<number>;
		/** Specify related data to side load. */
		include?: Array<'users' | 'projects'>;
	};
	'teams.create': {
		organization_id: number;
		/** Team name */
		name: string;
		/** Team metadata. See the update_metadata endpoint */
		metadata?: Array<{
			/** The metadata key */
			key: string;
			/** The value for the metadata key */
			value: string;
		}>;
		members?: Array<{
			/** User ID */
			user_id: number;
			/** Role for the user on associated projects */
			role: 'viewer' | 'user' | 'manager';
			/** Specify that the user is a team lead or not (default false) */
			lead?: boolean;
		}>;
		projects?: Array<{
			/** List of project to add to the team */
			project_id: number;
		}>;
		lead_options?: {
			/** Team leads can approve timesheets for team members */
			approve_timesheets?: boolean;
			/** Only team leeds receive timesheet notifications. Requires approve_timesheets enabled. */
			notifications_for_timesheets_only_leads?: boolean;
			/** Team leads can approve time off for team members */
			approve_time_off?: boolean;
			/** Team leads can approve manual time added for team members */
			approve_manual_time?: boolean;
			/** Only team leads receive manual time notifications. Requires approve_manual_time enabled. */
			receive_manual_time_notification?: boolean;
			/** Only team leads receive time off notifications. Requires approve_time_off enabled. */
			notifications_for_time_off_only_leads?: boolean;
			/** Team leads can schedule shifts for team members */
			schedule_shifts?: boolean;
			/** Only team leads receive notifications for shifts. Requires schedule_shifts enabled. */
			notifications_for_schedules_only_leads?: boolean;
			/** Team leads receive weekly and daily limit notifications for team members */
			notifications_for_limits?: boolean;
			/** Team lead only receive weekly and daily limit notifications. Requires notifications_for_limits enabled. */
			notifications_for_limits_only_leads?: boolean;
			/** Team leads receive work break notifications for team members */
			notifications_work_breaks?: boolean;
			/** Only team leads receive work break notifications. Requires notifications_work_breaks enabled. */
			notifications_work_breaks_only_leads?: boolean;
			/** Team leads can create team projects */
			manage_team_projects?: boolean;
			/** Team leads can edit members and their roles */
			manage_team_members?: boolean;
			/** Team leads can invite new members to the organization */
			invite_members_to_organization?: boolean;
			/** Team leads receive job site notifications */
			notifications_for_job_sites?: boolean;
			/** Only team leads receive job site notifications. Requires notifications_for_job_sites enabled. */
			notifications_for_job_sites_only_leads?: boolean;
			/** View screenshots/activities for other members */
			others_screenshots?: boolean;
			/** Manage financials */
			manage_billing?: boolean;
		};
	};
	'teams.delete': {
		/** Team ID */
		team_id: number;
	};
	'teams.get': {
		/** Team ID */
		team_id: number;
	};
	'teams.list': {
		organization_id: number;
		/** The page start ID. */
		page_start_id?: number;
		/** The default page size */
		page_limit?: number;
	};
	'teams.listProjects': {
		/** Team ID */
		team_id: number;
		/** The page start ID. */
		page_start_id?: number;
		/** The default page size */
		page_limit?: number;
		/** Specify related data to side load. */
		include?: Array<'projects'>;
	};
	'teams.update': {
		/** Team ID */
		team_id: number;
		/** The new name of the team */
		name?: string;
		lead_options?: {
			/** Team leads can approve timesheets for team members */
			approve_timesheets?: boolean;
			/** Only team leeds receive timesheet notifications. Requires approve_timesheets enabled. */
			notifications_for_timesheets_only_leads?: boolean;
			/** Team leads can approve time off for team members */
			approve_time_off?: boolean;
			/** Team leads can approve manual time added for team members */
			approve_manual_time?: boolean;
			/** Only team leads receive manual time notifications. Requires approve_manual_time enabled. */
			receive_manual_time_notification?: boolean;
			/** Only team leads receive time off notifications. Requires approve_time_off enabled. */
			notifications_for_time_off_only_leads?: boolean;
			/** Team leads can schedule shifts for team members */
			schedule_shifts?: boolean;
			/** Only team leads receive notifications for shifts. Requires schedule_shifts enabled. */
			notifications_for_schedules_only_leads?: boolean;
			/** Team leads receive weekly and daily limit notifications for team members */
			notifications_for_limits?: boolean;
			/** Team lead only receive weekly and daily limit notifications. Requires notifications_for_limits enabled. */
			notifications_for_limits_only_leads?: boolean;
			/** Team leads receive work break notifications for team members */
			notifications_work_breaks?: boolean;
			/** Only team leads receive work break notifications. Requires notifications_work_breaks enabled. */
			notifications_work_breaks_only_leads?: boolean;
			/** Team leads can create team projects */
			manage_team_projects?: boolean;
			/** Team leads can edit members and their roles */
			manage_team_members?: boolean;
			/** Team leads can invite new members to the organization */
			invite_members_to_organization?: boolean;
			/** Team leads receive job site notifications */
			notifications_for_job_sites?: boolean;
			/** Only team leads receive job site notifications. Requires notifications_for_job_sites enabled. */
			notifications_for_job_sites_only_leads?: boolean;
			/** View screenshots/activities for other members */
			others_screenshots?: boolean;
			/** Manage financials */
			manage_billing?: boolean;
		};
	};
	'teams.updateMetadata': {
		/** Team ID */
		team_id: number;
		metadata: Array<{
			/** The metadata key */
			key: string;
			/** The value for the metadata key */
			value: string;
		}>;
	};
	'teams.updateProjects': {
		/** Team ID */
		team_id: number;
		projects: Array<{
			/** List of project to add to the team */
			project_id: number;
			/** If true then remove the project instead of adding it */
			remove?: boolean;
		}>;
	};
	'timeEditLogs.list': {
		organization_id: number;
		/** The page start ID. */
		page_start_id?: number;
		/** The default page size */
		page_limit?: number;
		/** Start time (ISO 8601) */
		'created[start]': string;
		/** Stop time (ISO 8601, exclusive) */
		'created[stop]': string;
		/** List of user IDs */
		user_ids?: Array<number>;
		/** List of task IDs */
		task_ids?: Array<number>;
		/** List of project IDs */
		project_ids?: Array<number>;
		/** Specify related data to side load. */
		include?: Array<'users' | 'projects' | 'tasks'>;
	};
	'timeEditLogs.listForProject': {
		project_id: number;
		/** The page start ID. */
		page_start_id?: number;
		/** The default page size */
		page_limit?: number;
		/** Start time (ISO 8601) */
		'created[start]': string;
		/** Stop time (ISO 8601, exclusive) */
		'created[stop]': string;
		/** List of user IDs */
		user_ids?: Array<number>;
		/** List of task IDs */
		task_ids?: Array<number>;
		/** Specify related data to side load. */
		include?: Array<'users' | 'projects' | 'tasks'>;
	};
	'timeEntries.create': {
		user_id: number;
		/** Whether the time is billable or not. Defaults to the project setting. */
		billable?: boolean;
		/** (it's REQUIRED by default) Can be modified to be optional in the Require Reason setting */
		note?: string;
		/** Project ID */
		project_id: number;
		/** The start time for the activity in ISO8601 format */
		start_time: string;
		/** The number of seconds tracked */
		tracked: number;
		/** Task ID */
		task_id?: number;
	};
	'timeOffBalances.create': {
		organization_id: number;
		/** Reason for adjustment */
		reason: string;
		/** Apply annual accrual to newly assigned users */
		apply_accruals?: boolean;
		balance_adjustments: Array<{
			/** Time off policy ID */
			time_off_policy_id: number;
			/** User IDs to adjust */
			user_ids: Array<number>;
			/** Amount in seconds */
			amount: number;
			/** Whether to add to or replace the current balance */
			modify_balance: 'add' | 'replace';
		}>;
	};
	'timeOffBalances.list': {
		organization_id: number;
		/** The page start ID. */
		page_start_id?: number;
		/** The default page size */
		page_limit?: number;
		/** User name search */
		search?: string;
		/** Filter by user IDs */
		user_ids?: Array<number>;
		/** Filter by time off policy IDs */
		time_off_policy_ids?: Array<number>;
		/** Balance year (default: current year in organization timezone) */
		year?: number;
		/** Specify related data to side load. */
		include?: Array<'users' | 'time_off_policies'>;
	};
	'timeOffPolicies.archive': {
		/** Time off policy ID */
		time_off_policy_id: number;
	};
	'timeOffPolicies.create': {
		organization_id: number;
		/** Policy name */
		name: string;
		accrual_type:
			| 'none'
			| 'annual'
			| 'monthly'
			| 'hours_worked'
			| 'joined_date';
		/** Accrual configuration (depends on accrual_type) */
		accrual_policy?: {
			hours_per_year?: number;
			hours_worked?: number;
			hours_per?: number;
			/** Max accrual hours/year (required except none and monthly) */
			maximum_to_accrue?: number;
			hours_per_month?: number;
			accrual_period?: 'month' | 'year';
			accrual_day?:
				| 'first_day_of_month'
				| 'monthly_anniversary'
				| 'last_day_of_month';
			prorate_on_start?: boolean;
			starting_balance?: number;
		};
		allow_negative_balances: boolean;
		requires_approval: boolean;
		balance_rolls_over_annually: boolean;
		paid: boolean;
		auto_add_new_users?: boolean;
		/** User IDs to add as members */
		time_off_policy_user_ids?: Array<number>;
		/** Auto-membership rules */
		membership_rules?: {
			/** ISO 3166-1 alpha-2 country codes */
			countries?: Array<string>;
			/** Member employment type filter */
			employment_types?: Array<
				| 'contractor_hourly'
				| 'contractor_fixed_rate'
				| 'contractor_project_based'
				| 'fte_hourly'
				| 'fte_salary'
				| 'pte_hourly'
				| 'pte_salary'
			>;
		};
	};
	'timeOffPolicies.delete': {
		/** Time off policy ID */
		time_off_policy_id: number;
	};
	'timeOffPolicies.get': {
		/** Time off policy ID */
		time_off_policy_id: number;
	};
	'timeOffPolicies.list': {
		organization_id: number;
		/** The page start ID. */
		page_start_id?: number;
		/** The default page size */
		page_limit?: number;
		/** Policy status */
		status?: 'active' | 'archived' | 'all';
	};
	'timeOffPolicies.listUserPolicies': {
		organization_id: number;
		/** User ID to list policies for */
		user_id: number;
		/** The page start ID. */
		page_start_id?: number;
		/** The default page size */
		page_limit?: number;
	};
	'timeOffPolicies.restore': {
		/** Time off policy ID */
		time_off_policy_id: number;
	};
	'timeOffPolicies.update': {
		/** Time off policy ID */
		time_off_policy_id: number;
		/** Policy name */
		name?: string;
		/** Accrual configuration (depends on accrual_type) */
		accrual_policy?: {
			hours_per_year?: number;
			hours_worked?: number;
			hours_per?: number;
			/** Max accrual hours/year (required except none and monthly) */
			maximum_to_accrue?: number;
			hours_per_month?: number;
			accrual_period?: 'month' | 'year';
			accrual_day?:
				| 'first_day_of_month'
				| 'monthly_anniversary'
				| 'last_day_of_month';
			prorate_on_start?: boolean;
			starting_balance?: number;
		};
		allow_negative_balances?: boolean;
		requires_approval?: boolean;
		balance_rolls_over_annually?: boolean;
		paid?: boolean;
		auto_add_new_users?: boolean;
		/** User IDs to set as members */
		time_off_policy_user_ids?: Array<number>;
	};
	'timeOffRequests.create': {
		organization_id: number;
		/** User ID */
		user_id: number;
		/** Time off policy ID */
		time_off_policy_id: number;
		/** Start time (ISO 8601) */
		starts_at: string;
		/** Stop time (ISO 8601) */
		stops_at: string;
		/** Reason for time off */
		message: string;
		/** Full day request */
		all_day?: boolean;
		exclude_weekends?: boolean;
		exclude_holidays?: boolean;
		/** Reject if overlapping shifts exist */
		require_no_shift_overlap?: boolean;
		/** Remove overlapping attendance shifts. Only honored when the policy does not require approval (auto-approved requests). For policies that require approval, use the status endpoint to remove shifts upon approval. */
		remove_shifts?: boolean;
		/** Day allocations */
		time_off_request_days: Array<{
			date: string;
			/** Seconds */
			amount_used: number;
		}>;
	};
	'timeOffRequests.delete': {
		/** Time off request ID */
		time_off_request_id: number;
	};
	'timeOffRequests.get': {
		/** Time off request ID */
		time_off_request_id: number;
	};
	'timeOffRequests.list': {
		organization_id: number;
		/** The page start ID. */
		page_start_id?: number;
		/** The default page size */
		page_limit?: number;
		/** Start time (ISO 8601) */
		'created[start]'?: string;
		/** Stop time (ISO 8601, Exclusive) */
		'created[stop]'?: string;
		/** Start time (ISO 8601) */
		'starts_at[start]'?: string;
		/** Stop time (ISO 8601, Exclusive) */
		'starts_at[stop]'?: string;
		/** Approved start time (ISO 8601) */
		'approved_at[start]'?: string;
		/** Approved stop time (ISO 8601, Exclusive) */
		'approved_at[stop]'?: string;
		/** Filter by status. Requests waiting for approval (pending) are submitted. */
		status?: 'approved' | 'denied' | 'submitted';
		/** List of user IDs */
		user_ids?: Array<number>;
		/** Specify related data to side load. */
		include?: Array<'users' | 'time_off_policies'>;
	};
	'timeOffRequests.status': {
		/** Time off request ID */
		time_off_request_id: number;
		/** New status */
		status: 'approved' | 'denied';
		/** Denial reason (required when denying) */
		response?: string;
		/** Remove overlapping shifts (used when approving) */
		remove_shifts?: boolean;
	};
	'timeOffRequests.update': {
		/** Time off request ID */
		time_off_request_id: number;
		/** Time off policy ID */
		time_off_policy_id: number;
		/** Start time (ISO 8601) */
		starts_at: string;
		/** Stop time (ISO 8601) */
		stops_at: string;
		/** Reason for time off */
		message: string;
		/** Full day request */
		all_day?: boolean;
		exclude_weekends?: boolean;
		exclude_holidays?: boolean;
		/** Reject if overlapping shifts exist */
		require_no_shift_overlap?: boolean;
		/** Remove overlapping attendance shifts. Only honored when the policy does not require approval (auto-approved requests). For policies that require approval, use the status endpoint to remove shifts upon approval. */
		remove_shifts?: boolean;
		/** Day allocations */
		time_off_request_days: Array<{
			date: string;
			/** Seconds */
			amount_used: number;
		}>;
	};
	'timesheets.list': {
		organization_id: number;
		/** The page start ID. */
		page_start_id?: number;
		/** The default page size */
		page_limit?: number;
		/** Start date (ISO 8601) */
		'date[start]'?: string;
		/** Stop date (ISO 8601, Inclusive) */
		'date[stop]'?: string;
		/** Includes timesheets approved since the specified start date, considering UTC timezone (ISO 8601) */
		'approved[start]'?: string;
		/** Invoice status */
		status?: 'open' | 'submitted' | 'approved' | 'denied';
		/** Specify related data to side load. */
		include?: Array<'users'>;
	};
	'timesheets.update': {
		/** Timesheet ID */
		timesheet_id: number;
		/** New status */
		status: 'open' | 'submitted' | 'approved' | 'denied';
		/** Denial reason */
		denial_reason?: string;
		/** Required to approve a timesheet with pending manual time requests that will be denied. */
		confirm_pending_manual_time_request_denial?: boolean;
		/** Required to approve a timesheet with pending time off requests in the same period. */
		acknowledge_pending_time_off_requests?: boolean;
	};
	'toolClassifications.list': {
		organization_id: number;
		/** The page start ID. */
		page_start_id?: number;
		/** The default page size */
		page_limit?: number;
		/** Tool type to list: application or url */
		tool_type: 'application' | 'url';
		/** Filter by tool name (case-insensitive substring match) */
		name?: string;
		/** Filter by job type (case-insensitive, must match a valid occupation). */
		job_type?: string;
		/** Filter by productivity classification */
		productivity?: 'core' | 'non_core' | 'unproductive';
	};
	'toolClassifications.listToolCategories': {
		organization_id: number;
	};
	'toolClassifications.update': {
		organization_id: number;
		tool_classifications: Array<{
			/** Tool ID */
			id: number;
			/** Tool type */
			tool_type: 'application' | 'url';
			/** Productivity classification to set */
			productivity?: 'core' | 'non_core' | 'unproductive';
			/** Job type for productivity (case-insensitive). Omit to apply globally. */
			job_type?: string;
			/** Category name (case-insensitive). Null resets to default. See GET /organizations/:id/insights/tool_categories for valid values. */
			category?: string;
		}>;
	};
	'toolUsages.list': {
		organization_id: number;
		/** The page start ID. */
		page_start_id?: number;
		/** The default page size */
		page_limit?: number;
		/** Start time (ISO 8601) */
		'time_slot[start]': string;
		/** Stop time (ISO 8601, Exclusive) */
		'time_slot[stop]': string;
		/** List of user IDs */
		user_ids?: Array<number>;
		/** List of task IDs */
		task_ids?: Array<number>;
		/** List of project IDs */
		project_ids?: Array<number>;
		/** Filter by tool type (application or url) */
		tool_type?: 'application' | 'url';
		/** Specify related data to side load. */
		include?: Array<'users' | 'projects' | 'tasks'>;
	};
	'toolUsages.listDaily': {
		organization_id: number;
		/** The page start ID. */
		page_start_id?: number;
		/** The default page size */
		page_limit?: number;
		/** Start date (ISO 8601) */
		'date[start]': string;
		/** Stop date (ISO 8601, Inclusive) */
		'date[stop]': string;
		/** List of user IDs */
		user_ids?: Array<number>;
		/** List of task IDs */
		task_ids?: Array<number>;
		/** List of project IDs */
		project_ids?: Array<number>;
		/** Filter by tool type (application or url) */
		tool_type?: 'application' | 'url';
		/** Specify related data to side load. */
		include?: Array<'users' | 'projects' | 'tasks'>;
	};
	'toolUsages.listDailyForProject': {
		project_id: number;
		/** The page start ID. */
		page_start_id?: number;
		/** The default page size */
		page_limit?: number;
		/** Start date (ISO 8601) */
		'date[start]': string;
		/** Stop date (ISO 8601, Inclusive) */
		'date[stop]': string;
		/** List of user IDs */
		user_ids?: Array<number>;
		/** List of task IDs */
		task_ids?: Array<number>;
		/** Filter by tool type (application or url) */
		tool_type?: 'application' | 'url';
		/** Specify related data to side load. */
		include?: Array<'users' | 'tasks'>;
	};
	'toolUsages.listForProject': {
		project_id: number;
		/** The page start ID. */
		page_start_id?: number;
		/** The default page size */
		page_limit?: number;
		/** Start time (ISO 8601) */
		'time_slot[start]': string;
		/** Stop time (ISO 8601, Exclusive) */
		'time_slot[stop]': string;
		/** List of user IDs */
		user_ids?: Array<number>;
		/** List of task IDs */
		task_ids?: Array<number>;
		/** Filter by tool type (application or url) */
		tool_type?: 'application' | 'url';
		/** Specify related data to side load. */
		include?: Array<'users' | 'tasks'>;
	};
	'trackingStates.list': {
		organization_id: number;
		/** The page start ID. */
		page_start_id?: number;
		/** The default page size */
		page_limit?: number;
		/** Start time (ISO 8601) */
		'occurred[start]': string;
		/** Stop time (ISO 8601, exclusive) */
		'occurred[stop]': string;
		/** List of user IDs */
		user_ids?: Array<number>;
		/** List of project IDs */
		project_ids?: Array<number>;
		/** List of task IDs */
		task_ids?: Array<number>;
		/** Include events from members removed from the organization */
		include_removed?: boolean;
	};
	'unusualActivities.list': {
		organization_id: number;
		/** The page start ID. */
		page_start_id?: number;
		/** The default page size */
		page_limit?: number;
		/** Start time (ISO 8601) */
		'time_slot[start]': string;
		/** Stop time (ISO 8601, Exclusive) */
		'time_slot[stop]': string;
		/** List of user IDs */
		user_ids?: Array<number>;
		/** Specify related data to side load. */
		include?: Array<'users'>;
		/** DEPRECATED: Does nothing, all unusual activity is shown by default */
		include_secondary_activities?: boolean;
		/** Filter by confidence level */
		confidence_level?: 'high' | 'medium' | 'low';
		/** Filter by unusual activity type */
		unusual_activity_type?:
			| 'consistent_persistent_activity'
			| 'consistent_variable_activity'
			| 'unusual_high_mouse_activity'
			| 'unusual_high_keyboard_activity'
			| 'long_period_of_single_mouse_activity'
			| 'long_period_of_single_keyboard_activity'
			| 'breakless_work'
			| 'sustained_high_focus_time'
			| 'automation_like_activity'
			| 'suspicious_activity';
	};
	'users.get': {
		/** User ID */
		user_id: number;
	};
	'users.me': Record<string, never>;
	'webhooks.activate': {
		/** Webhook ID */
		webhook_id: string;
	};
	'webhooks.createForOrganization': {
		organization_id: number;
		/** Array of event types to subscribe to. Use ["*"] for all events. */
		events: Array<
			| 'activity.create'
			| 'activity.delete'
			| 'activity.update'
			| 'billing.occupied_seats'
			| 'client.create'
			| 'idle_time.start'
			| 'project.create'
			| 'schedule.create'
			| 'schedule.delete'
			| 'schedule.update'
			| 'shift.abandoned'
			| 'shift.early'
			| 'shift.late'
			| 'shift.missed'
			| 'shift.ontime'
			| 'task.assign'
			| 'task.create'
			| 'task.unassign'
			| 'timer.start'
			| 'timer.stop'
			| 'work_break.create'
			| '*'
		>;
		/** The URL that will receive webhook POST requests */
		target_url: string;
	};
	'webhooks.createForProject': {
		project_id: number;
		/** Array of event types to subscribe to. Use ["*"] for all events. */
		events: Array<
			| 'activity.create'
			| 'activity.delete'
			| 'activity.update'
			| 'billing.occupied_seats'
			| 'client.create'
			| 'idle_time.start'
			| 'project.create'
			| 'schedule.create'
			| 'schedule.delete'
			| 'schedule.update'
			| 'shift.abandoned'
			| 'shift.early'
			| 'shift.late'
			| 'shift.missed'
			| 'shift.ontime'
			| 'task.assign'
			| 'task.create'
			| 'task.unassign'
			| 'timer.start'
			| 'timer.stop'
			| 'work_break.create'
			| '*'
		>;
		/** The URL that will receive webhook POST requests */
		target_url: string;
	};
	'webhooks.createForUser': {
		/** Array of event types to subscribe to. Use ["*"] for all events. */
		events: Array<
			| 'activity.create'
			| 'activity.delete'
			| 'activity.update'
			| 'billing.occupied_seats'
			| 'client.create'
			| 'idle_time.start'
			| 'project.create'
			| 'schedule.create'
			| 'schedule.delete'
			| 'schedule.update'
			| 'shift.abandoned'
			| 'shift.early'
			| 'shift.late'
			| 'shift.missed'
			| 'shift.ontime'
			| 'task.assign'
			| 'task.create'
			| 'task.unassign'
			| 'timer.start'
			| 'timer.stop'
			| 'work_break.create'
			| '*'
		>;
		/** The URL that will receive webhook POST requests */
		target_url: string;
	};
	'webhooks.delete': {
		/** Webhook ID */
		webhook_id: string;
	};
	'webhooks.get': {
		/** Webhook ID */
		webhook_id: string;
	};
};

export type HubstaffOperationOutputs = {
	'activities.list':
		| {
				activities?: Array<HubstaffActivity> | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'activities.listDaily':
		| {
				daily_activities?: Array<HubstaffDailyActivity> | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'activities.listDailyForProject':
		| {
				daily_activities?: Array<HubstaffDailyActivity> | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'activities.listForProject':
		| {
				activities?: Array<HubstaffActivity> | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'activities.listLastActivities':
		| {
				last_activities?: Array<HubstaffLastActivity> | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'activities.listLastActivitiesForProject':
		| {
				last_activities?: Array<HubstaffLastActivity> | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'activities.listUpdates':
		| {
				activities?: Array<HubstaffActivity> | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'activities.listUpdatesForOrganizationDaily':
		| {
				daily_activities?: Array<HubstaffDailyActivity> | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'activities.listUpdatesForProjectDaily':
		| {
				daily_activities?: Array<HubstaffDailyActivity> | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'activities.listUpdatesForProjectHourly':
		| {
				activities?: Array<HubstaffActivity> | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'appAndUrlTrackingSettings.list':
		| {
				app_and_url_tracking_settings?: Array<HubstaffAppAndUrlTrackingSetting> | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'appAndUrlTrackingSettings.update':
		| {
				app_and_url_tracking_setting?: HubstaffAppAndUrlTrackingSetting | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'attendanceSchedules.create':
		| {
				attendance_schedule?: HubstaffAttendanceSchedule | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'attendanceSchedules.list':
		| {
				attendance_schedules?: Array<HubstaffAttendanceSchedule> | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'attendanceSchedules.update':
		| {
				attendance_schedule?: HubstaffAttendanceSchedule | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'attendanceShifts.list':
		| {
				attendance_shifts?: Array<HubstaffAttendanceShift> | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'auditLogEntries.list':
		| {
				organization_audit_log_entries?: Array<HubstaffOrganizationAuditLogEntry> | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'budgets.get':
		| {
				budget_history?: HubstaffBudgetHistory | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'budgets.listBudgetHistories':
		| {
				budget_histories?: Array<HubstaffBudgetHistory> | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'budgets.listBudgetHistoriesForOrganization':
		| {
				budget_histories?: Array<HubstaffBudgetHistory> | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'budgets.listBudgetHistoriesForProject':
		| {
				budget_histories?: Array<HubstaffBudgetHistory> | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'clientInvoices.list':
		| {
				client_invoices?: Array<HubstaffClientInvoice> | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'clients.create':
		| {
				client?: HubstaffClient | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'clients.get':
		| {
				client?: HubstaffClient | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'clients.list':
		| {
				clients?: Array<HubstaffClient> | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'clients.update':
		| {
				client?: HubstaffClient | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'clients.updateMetadata':
		| {
				client?: HubstaffClient | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'errors.list':
		| {
				error_codes?: Array<HubstaffErrorCode> | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'globalTodos.create':
		| {
				global_todo?: HubstaffGlobalTodo | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'globalTodos.delete':
		| (
				| {
						global_todo?: HubstaffGlobalTodo | null;
				  }
				| { ok: true; status: number; body?: unknown }
		  )
		| {
				/** Hubstaff accepted the call; it answered with no body. */ success: true;
		  };
	'globalTodos.list':
		| {
				global_todos?: Array<HubstaffGlobalTodo> | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'globalTodos.update':
		| {
				global_todo?: HubstaffGlobalTodo | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'holidays.list':
		| {
				holidays?: Array<HubstaffHoliday> | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'ignoredUserMatches.list':
		| {
				ignored_user_matches?: Array<HubstaffIgnoredUserMatch> | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'ignoredUserPatterns.list':
		| {
				ignored_user_patterns?: Array<HubstaffIgnoredUserPattern> | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'insights.listActivity':
		| {
				hubstaff_public_v2_entities_insights_activities?: Array<HubstaffHubstaffPublicV2EntitiesInsightsActivity> | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'insights.listFocusTime':
		| {
				hubstaff_public_v2_entities_insights_focus_times?: Array<HubstaffHubstaffPublicV2EntitiesInsightsFocusTime> | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'insights.listIdleTime':
		| {
				hubstaff_public_v2_entities_insights_idle_times?: Array<HubstaffHubstaffPublicV2EntitiesInsightsIdleTime> | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'insights.listMeetings':
		| {
				hubstaff_public_v2_entities_insights_meetings?: Array<HubstaffHubstaffPublicV2EntitiesInsightsMeetings> | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'insights.listWorkTimeClassification':
		| {
				hubstaff_public_v2_entities_insights_work_time_classifications?: Array<HubstaffHubstaffPublicV2EntitiesInsightsWorkTimeClassification> | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'integrations.list':
		| {
				integrations?: Array<HubstaffIntegration> | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'integrations.listIntegrationLinks':
		| {
				project_links?: Array<HubstaffIntegrationProjectLink> | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'integrations.listProjectLinks':
		| {
				project_links?: Array<HubstaffIntegrationProjectLink> | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'integrations.listUserLinks':
		| {
				user_links?: Array<HubstaffIntegrationUserLink> | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'inviteLinks.create':
		| {
				invite_link?: HubstaffInviteLink | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'inviteLinks.delete':
		| (
				| {
						invite_link?: HubstaffInviteLink | null;
				  }
				| { ok: true; status: number; body?: unknown }
		  )
		| {
				/** Hubstaff accepted the call; it answered with no body. */ success: true;
		  };
	'inviteLinks.update':
		| {
				invite_link?: HubstaffInviteLink | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'invites.bulk':
		| HubstaffBulkInviteResult
		| { ok: true; status: number; body?: unknown };
	'invites.create':
		| {
				invite?: HubstaffInvite | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'invites.delete':
		| (
				| {
						invite?: HubstaffInvite | null;
				  }
				| { ok: true; status: number; body?: unknown }
		  )
		| {
				/** Hubstaff accepted the call; it answered with no body. */ success: true;
		  };
	'invites.get':
		| {
				invite?: HubstaffInvite | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'invites.list':
		| {
				invites?: Array<HubstaffInvite> | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'invites.update':
		| {
				invite?: HubstaffInvite | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'jobSites.addRules':
		| {
				job_site?: HubstaffJobSite | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'jobSites.create':
		| {
				job_site?: HubstaffJobSite | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'jobSites.get':
		| {
				job_site?: HubstaffJobSite | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'jobSites.list':
		| {
				job_sites?: Array<HubstaffJobSite> | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'jobSites.removeRules':
		| {
				job_site?: HubstaffJobSite | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'jobSites.update':
		| {
				job_site?: HubstaffJobSite | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'jobSites.updateRules':
		| {
				job_site?: HubstaffJobSite | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'jobTypes.list':
		| HubstaffJobTypeList
		| { ok: true; status: number; body?: unknown };
	'limits.get':
		| {
				limit_history?: HubstaffLimitHistory | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'limits.listLimitHistories':
		| {
				limit_histories?: Array<HubstaffLimitHistory> | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'manualTimeRequests.get':
		| {
				manual_time_request?: HubstaffManualTimeRequest | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'manualTimeRequests.list':
		| {
				manual_time_requests?: Array<HubstaffManualTimeRequest> | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'manualTimeRequests.status':
		| {
				manual_time_request?: HubstaffManualTimeRequest | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'memberLimits.create':
		| {
				member_limit?: HubstaffMemberLimit | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'memberLimits.delete':
		| (
				| {
						member_limit?: HubstaffMemberLimit | null;
				  }
				| { ok: true; status: number; body?: unknown }
		  )
		| {
				/** Hubstaff accepted the call; it answered with no body. */ success: true;
		  };
	'memberLimits.get':
		| {
				member_limit?: HubstaffMemberLimit | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'memberLimits.list':
		| {
				member_limits?: Array<HubstaffMemberLimit> | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'memberLimits.update':
		| {
				member_limit?: HubstaffMemberLimit | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'members.create':
		| {
				organization_member?: HubstaffOrganizationMember | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'members.list':
		| {
				members?: Array<HubstaffOrganizationMember> | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'members.listForProject':
		| {
				members?: Array<HubstaffProjectMember> | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'members.listForTeam':
		| {
				team_members?: Array<HubstaffTeamMember> | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'members.updateMembers':
		| {
				ok?: boolean | null;
				status?: number | null;
				body?: HubstaffJsonValue | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'members.updateMembersForProject':
		| {
				ok?: boolean | null;
				status?: number | null;
				body?: HubstaffJsonValue | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'members.updateMembersForTeam':
		| {
				ok?: boolean | null;
				status?: number | null;
				body?: HubstaffJsonValue | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'networkLocations.create':
		| {
				network_location?: HubstaffNetworkLocation | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'networkLocations.delete':
		| (
				| {
						ok?: boolean | null;
						status?: number | null;
						body?: HubstaffJsonValue | null;
				  }
				| { ok: true; status: number; body?: unknown }
		  )
		| {
				/** Hubstaff accepted the call; it answered with no body. */ success: true;
		  };
	'networkLocations.get':
		| {
				network_location?: HubstaffNetworkLocation | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'networkLocations.list':
		| {
				network_locations?: Array<HubstaffNetworkLocation> | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'networkLocations.update':
		| {
				network_location?: HubstaffNetworkLocation | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'notes.get':
		| {
				note?: HubstaffNote | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'notes.list':
		| {
				notes?: Array<HubstaffNote> | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'notes.listForProject':
		| {
				notes?: Array<HubstaffNote> | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'organizations.create':
		| {
				organization?: HubstaffOrganization | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'organizations.get':
		| {
				organization?: HubstaffOrganization | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'organizations.list':
		| {
				organizations?: Array<HubstaffOrganization> | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'organizations.listSeats':
		| {
				organization_seat?: HubstaffOrganizationSeat | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'organizations.listWorkBreakProjects':
		| {
				work_break_project?: HubstaffWorkBreakProject | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'organizations.updateMetadata':
		| {
				organization?: HubstaffOrganization | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'overtimePolicies.archive':
		| {
				overtime_policy?: HubstaffOvertimePolicy | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'overtimePolicies.create':
		| {
				overtime_policy?: HubstaffOvertimePolicy | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'overtimePolicies.get':
		| {
				overtime_policy?: HubstaffOvertimePolicy | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'overtimePolicies.list':
		| {
				overtime_policies?: Array<HubstaffOvertimePolicy> | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'overtimePolicies.restore':
		| {
				overtime_policy?: HubstaffOvertimePolicy | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'overtimePolicies.update':
		| {
				overtime_policy?: HubstaffOvertimePolicy | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'payrollAdjustments.create':
		| {
				payroll_adjustment?: HubstaffPayrollAdjustment | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'payrollAdjustments.delete':
		| (
				| {
						payroll_adjustment?: HubstaffPayrollAdjustment | null;
				  }
				| { ok: true; status: number; body?: unknown }
		  )
		| {
				/** Hubstaff accepted the call; it answered with no body. */ success: true;
		  };
	'payrollAdjustments.get':
		| {
				payroll_adjustment?: HubstaffPayrollAdjustment | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'payrollAdjustments.list':
		| {
				payroll_adjustments?: Array<HubstaffPayrollAdjustment> | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'payrollAdjustments.update':
		| {
				payroll_adjustment?: HubstaffPayrollAdjustment | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'payrollMembers.get':
		| {
				payroll_member?: HubstaffPayrollMember | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'payrollMembers.list':
		| {
				payroll_members?: Array<HubstaffPayrollMember> | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'payrollMembers.update':
		| {
				payroll_member?: HubstaffPayrollMember | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'projects.create':
		| {
				project?: HubstaffProject | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'projects.get':
		| {
				project?: HubstaffProject | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'projects.list':
		| {
				projects?: Array<HubstaffProject> | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'projects.update':
		| {
				project?: HubstaffProject | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'projects.updateMetadata':
		| {
				project?: HubstaffProject | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'rates.list':
		| {
				rates?: Array<HubstaffRate> | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'screenshotSettings.list':
		| {
				screenshot_settings?: Array<HubstaffScreenshotSetting> | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'screenshotSettings.update':
		| {
				screenshot_setting?: HubstaffScreenshotSetting | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'smartNotificationRules.create':
		| {
				smart_notification_rule?: HubstaffSmartNotificationRule | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'smartNotificationRules.delete':
		| (
				| {
						ok?: boolean | null;
						status?: number | null;
						body?: HubstaffJsonValue | null;
				  }
				| { ok: true; status: number; body?: unknown }
		  )
		| {
				/** Hubstaff accepted the call; it answered with no body. */ success: true;
		  };
	'smartNotificationRules.get':
		| {
				smart_notification_rule?: HubstaffSmartNotificationRule | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'smartNotificationRules.list':
		| {
				smart_notification_rules?: Array<HubstaffSmartNotificationRule> | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'smartNotificationRules.toggleStatus':
		| {
				smart_notification_rule?: HubstaffSmartNotificationRule | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'smartNotificationRules.update':
		| {
				smart_notification_rule?: HubstaffSmartNotificationRule | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'smartNotifications.list':
		| {
				smart_notifications?: Array<HubstaffSmartNotification> | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'tasks.create':
		| {
				task?: HubstaffTask | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'tasks.delete':
		| (
				| {
						task?: HubstaffTask | null;
				  }
				| { ok: true; status: number; body?: unknown }
		  )
		| {
				/** Hubstaff accepted the call; it answered with no body. */ success: true;
		  };
	'tasks.get':
		| {
				task?: HubstaffTask | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'tasks.list':
		| {
				tasks?: Array<HubstaffTask> | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'tasks.listForOrganization':
		| {
				tasks?: Array<HubstaffTask> | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'tasks.listForProject':
		| {
				tasks?: Array<HubstaffTask> | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'tasks.update':
		| {
				task?: HubstaffTask | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'tasks.updateMetadata':
		| {
				task?: HubstaffTask | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'teamInvoices.list':
		| {
				team_invoices?: Array<HubstaffTeamInvoice> | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'teamPayments.create':
		| {
				team_payment?: HubstaffTeamPayment | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'teamPayments.get':
		| {
				team_payment?: HubstaffTeamPayment | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'teamPayments.list':
		| {
				team_payments?: Array<HubstaffTeamPayment> | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'teams.create':
		| {
				team?: HubstaffTeam | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'teams.delete':
		| (
				| {
						team?: HubstaffTeam | null;
				  }
				| { ok: true; status: number; body?: unknown }
		  )
		| {
				/** Hubstaff accepted the call; it answered with no body. */ success: true;
		  };
	'teams.get':
		| {
				team?: HubstaffTeam | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'teams.list':
		| {
				teams?: Array<HubstaffTeam> | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'teams.listProjects':
		| {
				team_projects?: Array<HubstaffTeamProject> | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'teams.update':
		| {
				team?: HubstaffTeam | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'teams.updateMetadata':
		| {
				team?: HubstaffTeam | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'teams.updateProjects':
		| {
				ok?: boolean | null;
				status?: number | null;
				body?: HubstaffJsonValue | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'timeEditLogs.list':
		| {
				time_edit_logs?: Array<HubstaffTimeEditLog> | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'timeEditLogs.listForProject':
		| {
				time_edit_logs?: Array<HubstaffTimeEditLog> | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'timeEntries.create':
		| {
				ok?: boolean | null;
				status?: number | null;
				body?: HubstaffJsonValue | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'timeOffBalances.create':
		| {
				time_off_balance?: HubstaffTimeOffBalance | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'timeOffBalances.list':
		| {
				time_off_balances?: Array<HubstaffTimeOffBalance> | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'timeOffPolicies.archive':
		| {
				time_off_policy?: HubstaffTimeOffPolicy | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'timeOffPolicies.create':
		| {
				time_off_policy?: HubstaffTimeOffPolicy | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'timeOffPolicies.delete':
		| (
				| {
						time_off_policy?: HubstaffTimeOffPolicy | null;
				  }
				| { ok: true; status: number; body?: unknown }
		  )
		| {
				/** Hubstaff accepted the call; it answered with no body. */ success: true;
		  };
	'timeOffPolicies.get':
		| {
				time_off_policy?: HubstaffTimeOffPolicy | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'timeOffPolicies.list':
		| {
				time_off_policies?: Array<HubstaffTimeOffPolicy> | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'timeOffPolicies.listUserPolicies':
		| {
				time_off_policies?: Array<HubstaffTimeOffPolicy> | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'timeOffPolicies.restore':
		| {
				time_off_policy?: HubstaffTimeOffPolicy | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'timeOffPolicies.update':
		| {
				time_off_policy?: HubstaffTimeOffPolicy | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'timeOffRequests.create':
		| HubstaffTimeOffRequestWithBalancePreview
		| { ok: true; status: number; body?: unknown };
	'timeOffRequests.delete':
		| (
				| {
						time_off_request?: HubstaffTimeOffRequest | null;
				  }
				| { ok: true; status: number; body?: unknown }
		  )
		| {
				/** Hubstaff accepted the call; it answered with no body. */ success: true;
		  };
	'timeOffRequests.get':
		| HubstaffTimeOffRequestWithBalancePreview
		| { ok: true; status: number; body?: unknown };
	'timeOffRequests.list':
		| {
				time_off_requests?: Array<HubstaffTimeOffRequest> | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'timeOffRequests.status':
		| HubstaffTimeOffRequestWithBalancePreview
		| { ok: true; status: number; body?: unknown };
	'timeOffRequests.update':
		| HubstaffTimeOffRequestWithBalancePreview
		| { ok: true; status: number; body?: unknown };
	'timesheets.list':
		| {
				timesheets?: Array<HubstaffTimesheet> | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'timesheets.update':
		| {
				timesheet?: HubstaffTimesheet | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'toolClassifications.list':
		| {
				tool_classifications?: Array<HubstaffToolClassification> | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'toolClassifications.listToolCategories':
		| HubstaffToolCategoryList
		| { ok: true; status: number; body?: unknown };
	'toolClassifications.update':
		| {
				tool_classification?: HubstaffToolClassification | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'toolUsages.list':
		| {
				tool_usages?: Array<HubstaffToolUsage> | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'toolUsages.listDaily':
		| {
				daily_tool_usages?: Array<HubstaffDailyToolUsage> | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'toolUsages.listDailyForProject':
		| {
				daily_tool_usages?: Array<HubstaffDailyToolUsage> | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'toolUsages.listForProject':
		| {
				tool_usages?: Array<HubstaffToolUsage> | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'trackingStates.list':
		| {
				tracking_states?: Array<HubstaffTrackingState> | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'unusualActivities.list':
		| {
				unusual_activities?: Array<HubstaffUnusualActivity> | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'users.get':
		| {
				user?: HubstaffUser | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'users.me':
		| {
				user?: HubstaffUser | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'webhooks.activate':
		| HubstaffWebhook
		| { ok: true; status: number; body?: unknown };
	'webhooks.createForOrganization':
		| HubstaffWebhook
		| { ok: true; status: number; body?: unknown };
	'webhooks.createForProject':
		| HubstaffWebhook
		| { ok: true; status: number; body?: unknown };
	'webhooks.createForUser':
		| HubstaffWebhook
		| { ok: true; status: number; body?: unknown };
	'webhooks.delete':
		| (
				| {
						ok?: boolean | null;
						status?: number | null;
						body?: HubstaffJsonValue | null;
				  }
				| { ok: true; status: number; body?: unknown }
		  )
		| {
				/** Hubstaff accepted the call; it answered with no body. */ success: true;
		  };
	'webhooks.get':
		| HubstaffWebhook
		| { ok: true; status: number; body?: unknown };
};
