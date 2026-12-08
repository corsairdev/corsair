// Generated from Float's OpenAPI spec (https://developer.float.com/swagger-api-v3.yaml,
// fetched 2026-12-08); float-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every field optional and nullable and keep unknown fields, matching how
// the zod output schemas parse. Regenerate rather than edit.

export type FloatJsonValue =
	| null
	| boolean
	| number
	| string
	| FloatJsonValue[]
	| { [key: string]: FloatJsonValue | undefined };

export const FLOAT_OPERATION_IDS = [
	'accounts.get',
	'accounts.list',
	'allocations.create',
	'allocations.delete',
	'allocations.get',
	'allocations.list',
	'allocations.update',
	'clients.create',
	'clients.delete',
	'clients.get',
	'clients.list',
	'clients.update',
	'currencies.create',
	'currencies.delete',
	'currencies.get',
	'currencies.list',
	'currencies.update',
	'deleted.loggedTime.list',
	'deleted.tasks.list',
	'deleted.timeoffs.list',
	'departments.create',
	'departments.delete',
	'departments.get',
	'departments.list',
	'departments.update',
	'holidays.create',
	'holidays.delete',
	'holidays.get',
	'holidays.list',
	'holidays.update',
	'loggedTime.create',
	'loggedTime.delete',
	'loggedTime.get',
	'loggedTime.list',
	'loggedTime.update',
	'milestones.create',
	'milestones.delete',
	'milestones.get',
	'milestones.list',
	'milestones.update',
	'people.create',
	'people.delete',
	'people.get',
	'people.list',
	'people.update',
	'phases.create',
	'phases.delete',
	'phases.get',
	'phases.list',
	'phases.update',
	'projectExpenses.create',
	'projectExpenses.delete',
	'projectExpenses.get',
	'projectExpenses.list',
	'projectExpenses.update',
	'projectStages.create',
	'projectStages.delete',
	'projectStages.get',
	'projectStages.list',
	'projectStages.update',
	'projectTasks.create',
	'projectTasks.delete',
	'projectTasks.get',
	'projectTasks.list',
	'projectTasks.merge',
	'projectTasks.update',
	'projectTemplates.get',
	'projectTemplates.list',
	'projects.create',
	'projects.createFromTemplate',
	'projects.delete',
	'projects.get',
	'projects.list',
	'projects.update',
	'publicHolidays.get',
	'publicHolidays.list',
	'rateCards.create',
	'rateCards.delete',
	'rateCards.get',
	'rateCards.list',
	'rateCards.update',
	'reports.people.get',
	'reports.projects.get',
	'roles.create',
	'roles.delete',
	'roles.get',
	'roles.list',
	'roles.update',
	'statuses.create',
	'statuses.delete',
	'statuses.get',
	'statuses.list',
	'statuses.update',
	'timeOffs.create',
	'timeOffs.delete',
	'timeOffs.get',
	'timeOffs.list',
	'timeOffs.update',
	'timeoffTypes.create',
	'timeoffTypes.get',
	'timeoffTypes.list',
	'timeoffTypes.update',
] as const;

export type FloatOperationId = (typeof FLOAT_OPERATION_IDS)[number];

export type FloatPeopleDepartmentInput = {
	/** The ID of this department */
	department_id: number;
};

export type FloatPeoplePeopleTagInput = {
	/** The name of the tag */
	name: string;
};

export type FloatPhasesPhaseTeamMemberExpandedInput = {
	/** The ID of the person */
	people_id?: number;
	/** The ID of a role used in this phase, this may be different from the person's role on the project */
	role_id?: number;
	/** The phase hourly rate for this team member */
	hourly_rate?: number;
};

export type FloatProjectsProjectExpenseExpandedInput = {
	/** The name of the project expense */
	name: string;
	/** The date of the project expense */
	date: string;
	/** The cost of the project expense */
	cost: string;
	/** Whether this expense is billable. Only billable projects can have billable expenses. `1` = Billable, `0` = Non-billable */
	billable?: number;
	/** The markup percentage as a decimal string. Only billable expenses can be marked up */
	markup?: string;
	/** The type of markup applied. `0` = Percentage, `1` = Fixed amount */
	markup_type?: number;
	/** The quantity of this expense */
	quantity?: number;
};

export type FloatProjectsProjectPhaseExpandedInput = {
	/** The ID of this phase */
	phase_id?: number;
	/** The name of the phase */
	name?: string;
	/** Phase's color in hexadecimal */
	color?: string;
	/** The budget amount when the project uses phase-level budgets (`budget_priority` = `1`); otherwise `null` */
	budget?: number;
	/** The start date of this phase */
	start_date?: string;
	/** The end date of this phase */
	end_date?: string;
};

export type FloatProjectsProjectTaskExpandedInput = {
	/** The ID of the project the project task belongs to */
	project_id?: number;
	/** The ID of the phase the project task belongs to; `0` indicates it does not belong to a phase */
	phase_id?: number;
	/** The name of the project task, an empty string is valid and is the default on the UI when a project task has not been chosen */
	task_name?: string;
	/** `1` = Billable, `0` = Non-billable - Billable project tasks may not belong to non-billable projects or phases */
	billable?: number;
	/** The budget amount for 'hours by task' or 'fee by task' project budgets */
	budget?: number;
};

export type FloatProjectsProjectTeamMemberExpandedInput = {
	/** The ID of the person */
	people_id?: number;
	/** The ID of a role */
	role_id?: number;
	/** The project hourly rate for this team member. Becomes read-only once `rate_card_id` is set on the project — the value is set automatically from the rate card's role rate and cannot be submitted */
	hourly_rate?: number;
	/** The phase ID, `0` indicates it does not belong to a phase */
	phase_id?: number;
};

export type FloatRateCardsRateCardRoleInput = {
	/** The ID of a [role](/api_reference#Roles) */
	role_id: number;
	/** The bill rate applied to team members with this role when the rate card is used, from `0` to `999999` */
	bill_rate: number;
};

export type FloatRolesCostRateInput = {
	rate: string;
	effective_date: string;
};

export type FloatAccountsAccount = {
	/** The ID of this account */
	account_id?: number | null;
	/** The name of the account */
	name?: string | null;
	/** Email address for this account */
	email?: string | null;
	/** Timezone as a TZ identifier, set when using the time logging timer function */
	timezone?: string | null;
	/** URL of an image file representing the account as an avatar */
	avatar?: string | null;
	/** (**Deprecated** - new fields coming soon) High level permissions of the account; `1` = Account Owner, `2` = Admin, `4` = Member, `5` = Billing, `7` = Manager */
	account_type?: number | null;
	/** (**Deprecated** - new fields coming soon) Used in conjunction with `account_type` to determine granular permissions, see response description */
	access?: number | null;
	/** A list of department IDs if this account is filtered by one or more departments, or `null` if it is not filtered */
	department_filter?: Array<number> | null;
	/** (**Deprecated** - see `access`) Do they have rights to view the team? `1` = Yes, `0` = No */
	view_rights?: number | null;
	/** (**Deprecated** - see `access`) If a Member, do they have rights to edit their schedule? `1` = Yes, `0` = No */
	edit_rights?: number | null;
	/** The date and time this account last signed in. This reflects authentication (sign-in), not general activity, a user may remain signed in and may only need to authenticate every 14 days. */
	last_login?: string | null;
	/** Is this account active? `1` = Yes, `0` = No */
	active?: number | null;
	/** Date this record was created */
	created?: string | null;
	/** Date this record was last modified */
	modified?: string | null;
	/** Associated person ID when expanded. */
	people_id?: number | null;
};

export type FloatClientsClient = {
	/** The ID of this client */
	client_id?: number | null;
	/** The name of the client */
	name?: string | null;
};

export type FloatCurrenciesCurrency = {
	/** The ID of the currency record */
	id?: number | null;
	/** The ISO 4217 code of the base (company) currency */
	source_currency?: string | null;
	/** The ISO 4217 code of the project currency. Cannot be changed after create */
	target_currency?: string | null;
	/** `expand` field. The exchange rates from `source_currency` to `target_currency`. Only returned when using `expand=fx_rates` */
	fx_rates?: Array<FloatCurrenciesFxRate> | null;
};

export type FloatCurrenciesFxRate = {
	/** The exchange rate from `source_currency` to `target_currency` */
	fx_rate?: number | null;
};

export type FloatDeletedDeletedLoggedTimeListResponse = {
	data?: Array<FloatDeletedDeletedLoggedTimeRecord> | null;
};

export type FloatDeletedDeletedLoggedTimeRecord = {
	/** The ID of the deleted logged time entry */
	id?: string | null;
	/** ISO date-time when the record was deleted */
	timestamp?: string | null;
};

export type FloatDeletedDeletedTaskRecord = {
	/** The ID of the deleted allocation as a task */
	id?: number | null;
	/** ISO date-time when the record was deleted */
	timestamp?: string | null;
};

export type FloatDeletedDeletedTasksListResponse = {
	data?: Array<FloatDeletedDeletedTaskRecord> | null;
};

export type FloatDeletedDeletedTimeoffRecord = {
	/** The ID of the deleted time off entry */
	id?: number | null;
	/** ISO date-time when the record was deleted */
	timestamp?: string | null;
};

export type FloatDeletedDeletedTimeoffsListResponse = {
	data?: Array<FloatDeletedDeletedTimeoffRecord> | null;
};

export type FloatDepartmentsDepartment = {
	/** The ID of this department */
	department_id?: number | null;
	/** The ID of this department's parent department (identifies this as a sub-department if not `null`) */
	parent_id?: number | null;
	/** The name of the department */
	name?: string | null;
};

export type FloatHolidaysHoliday = {
	/** The ID of this team holiday */
	holiday_id?: number | null;
	/** The name of the team holiday */
	name?: string | null;
	/** Date of the team holiday */
	date?: string | null;
	/** End date of the team holiday if more than 1 day */
	end_date?: string | null;
};

export type FloatLoggedtimeLoggedTime = {
	/** Unique ID of the logged time entry */
	logged_time_id?: string | null;
	/** The ID of the person for the logged time entry */
	people_id?: number | null;
	/** Date of the logged time entry */
	date?: string | null;
	/** The date on which to suppress a log time suggestion of the corresponding `task_id` in the UI */
	reference_date?: string | null;
	/** Total hours of the logged time entry. Accepts up to six decimal places (e.g. `3.333333`), values with more are rounded to six. Responses return two decimal places by default, use the `hours_precision` query parameter to return six. `0` values are valid however this acts as a soft-delete so the… */
	hours?: number | null;
	/** Shows if logged time entry is `1` = billable or `0` = non-billable. Determined by the associated project, phase or task */
	billable?: number | null;
	/** Additional notes about this logged time entry. Maximum 1,500 characters */
	notes?: string | null;
	/** The ID of the project on which this entry was logged */
	project_id?: number | null;
	/** The ID of the project phase for which this entry was logged. A value of `0` indicates no phase is used */
	phase_id?: number | null;
	/** The ID of a scheduled allocation, when used with `reference_date` it suppresses a matching log time suggestion in the UI */
	task_id?: number | null;
	/** The name of the project task against which this entry was logged, will create a project task name */
	task_name?: string | null;
	/** The ID of the associated project task (named for backwards compatibility), takes higher priority over `task_name` */
	task_meta_id?: number | null;
	/** Is the logged time entry locked? `1` = true, `0` = false */
	locked?: number | null;
	/** Date this logged time entry was last locked */
	locked_date?: string | null;
	/** Date/time this record was created */
	created?: string | null;
	/** ID of the account that created this record */
	created_by?: number | null;
	/** Date/time this record was last modified */
	modified?: string | null;
	/** ID of the account that last modified this record */
	modified_by?: number | null;
};

export type FloatMilestonesMilestone = {
	/** The ID of this milestone */
	milestone_id?: number | null;
	/** The name of the milestone */
	name?: string | null;
	/** The project that this milestone belongs to */
	project_id?: number | null;
	/** The phase that this milestone belongs to */
	phase_id?: number | null;
	/** Start date of the milestone */
	date?: string | null;
	/** End date of the milestone if more than 1 day */
	end_date?: string | null;
	/** Date this record was created */
	created?: string | null;
	/** Date this record was last modified */
	modified?: string | null;
};

export type FloatPeopleContract = {
	/** The date the contract starts; defaults to the person's start_date */
	effective_date?: string | null;
	/** The ID of the role the contract is for (`null` if the person has no role) */
	role_id?: number | null;
	/** The name of the role the contract is for (`null` if the person has no role) */
	role_name?: string | null;
	/** The effective cost rate for the contract (`null` if there are no cost rates) */
	cost_rate?: (string | number) | null;
	/** The entity that the cost rate is derived from either role, person, or `null` (if there are no cost rates). */
	cost_rate_from?: string | null;
};

export type FloatPeopleDepartment = {
	/** The ID of this department */
	department_id?: number | null;
	/** The ID of this department's parent department (identifies this as a sub-department if not `null`) */
	parent_id?: number | null;
	/** The name of the department */
	name?: string | null;
};

export type FloatPeoplePeopleTag = {
	/** The name of the tag */
	name?: string | null;
};

export type FloatPeoplePerson = {
	/** The unique identifier for this person. Ignored when creating a person */
	people_id?: number | null;
	/** The person's full name */
	name?: string | null;
	/** An optional third-party identifier unique across all people enforced using case-insensitive comparison */
	people_code?: string | null;
	/** The ID of the office this person belongs to. Changing the `office_id` moves this person to the new office, including all associated items, both historically and in the future. **Early access, available by request only** */
	office_id?: number | null;
	/** Email address for this person */
	email?: string | null;
	/** The name of the person's role as defined by their `role_id` */
	job_title?: string | null;
	/** ID of a role associated with this person, `role.name` is used for `job_title`, during updates `role_id` is higher order */
	role_id?: number | null;
	/** The current department the person belongs to */
	department?: FloatPeopleDepartment | null;
	/** Any notes related to this person. Maximum 1,500 characters */
	notes?: string | null;
	/** Filename of thumbnail image for this person */
	avatar_file?: string | null;
	/** Should this person's schedule be emailed at start of week? 1 = Yes, 0 = No */
	auto_email?: number | null;
	/** Full-time or part-type. `1` = Full-time, `0` = Part-time */
	employee_type?: number | null;
	/** Hours that a part-time person is available for scheduling each day in order from Sunday to Saturday */
	work_days_hours?: Array<number> | null;
	/** Is this person active or archived? `1` = Active, `0` = Archived. Archived people do not show on the schedule or contribute to billing seats and will have their access removed */
	active?: number | null;
	/** Is this person an `1` = Employee (default), `2` = Contractor, `3` = Placeholder, `4` = Role placeholder? Type `4` is not returned by default when listing people. */
	people_type_id?: number | null;
	tags?: Array<FloatPeoplePeopleTag> | null;
	/** Date the person started */
	start_date?: string | null;
	/** Date the person finished */
	end_date?: string | null;
	/** Default hourly rate applied when the person is added to a fee-based project, the request also accepts a decimal `number` */
	default_hourly_rate?: (string | number) | null;
	/** ID of the public holiday region to which the person belongs */
	region_id?: number | null;
	/** Date this record was created */
	created?: string | null;
	/** Date this record was last modified */
	modified?: string | null;
	/** `expand` field. List of applicable contracts determined for the person based on effective dates */
	contracts?: Array<FloatPeopleContract> | null;
	/** `expand` field. Details of an account linked to this person including permissions on this team, or `null` if none */
	account?: FloatAccountsAccount | null;
	/** `expand` field. List of accounts by `account_id` that manage this person, multiple managers are possible using departments. `null` if none */
	managers?: Array<number> | null;
};

export type FloatPhasesPhase = {
	/** The ID of this phase */
	phase_id?: number | null;
	/** The ID of the project to which this phase belongs */
	project_id?: number | null;
	/** The name of the phase */
	name?: string | null;
	/** Phase's color in hexadecimal (defaults to project color) */
	color?: string | null;
	/** Notes for this phase. Maximum 1,500 characters */
	notes?: string | null;
	/** The start date of this phase which is either manually set or calculated from the earliest milestone, allocation, or logged time within this phase */
	start_date?: string | null;
	/** The end date of this phase which is either manually set or calculated from the latest milestone, allocation, or logged time within this phase */
	end_date?: string | null;
	/** The budget amount for 'hours by phase' or 'fee by phase' project budgets */
	budget_total?: number | null;
	/** The default hourly rate for fee-based budgets, the request also accepts a decimal `number` */
	default_hourly_rate?: (string | number) | null;
	/** Is this phase billable? `0` = Billable, `1` = Non-billable */
	non_billable?: number | null;
	/** The status of the phase `0` = Draft, `1` = Tentative, `2` = Confirmed, `3` = Completed, `4` = Canceled. Draft phases can belong to a project of any status. Tentative phases must belong to tentative or confirmed projects. Confirmed, completed, and canceled phases must match their project's status */
	status?: number | null;
	/** (**Deprecated** - see `status`): Is this phase tentative? `1` = Yes, `0` = No */
	tentative?: number | null;
	/** Is this phase active or archived? `1` = Active, `0` = Archived */
	active?: number | null;
	/** Date this record was created */
	created?: string | null;
	/** Date this record was last modified */
	modified?: string | null;
	/** `expand` field. A list of assignees on this phase by `people_id`, `role_id`, and `hourly_rate`, the list may be empty */
	phase_team?: Array<FloatPhasesPhaseTeamMemberExpanded> | null;
};

export type FloatPhasesPhaseTeamMemberExpanded = {
	/** The ID of the person */
	people_id?: number | null;
	/** The ID of a role used in this phase, this may be different from the person's role on the project */
	role_id?: number | null;
	/** The phase hourly rate for this team member */
	hourly_rate?: number | null;
};

export type FloatProjectExpensesProjectExpense = {
	/** The ID of the project expense */
	id?: number | null;
	/** The name of the expense, must be unique for the project */
	name?: string | null;
	/** The date of the expense */
	date?: string | null;
	/** The cost of the expense as a decimal string */
	cost?: string | null;
	/** The ID of the project this expense belongs to */
	project_id?: number | null;
	/** The ID of the phase this expense belongs to */
	phase_id?: number | null;
	/** Whether this expense is billable. Only billable projects can have billable expenses. `1` = Billable, `0` = Non-billable */
	billable?: number | null;
	/** The markup percentage as a decimal string. Only billable expenses can be marked up */
	markup?: string | null;
	/** The type of markup applied. `0` = Percentage, `1` = Fixed amount */
	markup_type?: number | null;
	/** The quantity of this expense */
	quantity?: number | null;
	/** Date this record was created */
	created?: string | null;
	/** Date this record was last modified */
	modified?: string | null;
	/** Account ID of the person who created this record */
	created_by?: number | null;
	/** Account ID of the person who last modified this record */
	modified_by?: number | null;
};

export type FloatProjectStagesProjectStage = {
	/** The ID of the project stage */
	id?: number | null;
	/** The name of the project stage, must be unique across all stages */
	name?: string | null;
	/** A description of the project stage */
	description?: string | null;
	/** The project status associated with this stage `0` = Draft, `1` = Tentative, `2` = Confirmed, `3` = Completed, `4` = Canceled. Required to create a stage and cannot be changed later */
	project_status?: number | null;
	/** Is this project stage active? `1` = Active, `0` = Archived */
	active?: number | null;
	/** The sort order for displaying project stages, defaults to `10` if not provided */
	sort_order?: number | null;
	/** Hex color for the project stage. Allowed values: `344765` (Grey blue, default for draft & canceled), `0B752E` (Green, default for confirmed), `BD4B00` (Orange, default for tentative), `2E5FE8` (Bright blue, default for complete), `9D1010` (Red). If `null` or omitted, the default color from the… */
	color?: string | null;
	/** Date this record was created */
	created?: string | null;
	/** Date this record was last modified */
	modified?: string | null;
	/** Account ID of the person who created this project stage */
	created_by?: number | null;
	/** Account ID of the person who last modified this project stage */
	modified_by?: number | null;
	/** `expand` field. Number of projects currently using this project stage */
	project_count?: number | null;
};

export type FloatProjectTasksProjectTask = {
	/** The ID of the project task (named for backwards compatibility) */
	task_meta_id?: number | null;
	/** The ID of the project the project task belongs to */
	project_id?: number | null;
	/** The ID of the phase the project task belongs to; `0` indicates it does not belong to a phase */
	phase_id?: number | null;
	/** The name of the project task, an empty string is valid and is the default on the UI when a project task has not been chosen */
	task_name?: string | null;
	/** `1` = Billable, `0` = Non-billable - Billable project tasks may not belong to non-billable projects or phases */
	billable?: number | null;
	/** The budget amount for 'hours by task' or 'fee by task' project budgets */
	budget?: number | null;
	/** The number of allocations (`task_id`) this project task is associated with. */
	count_tasks?: number | null;
	/** The number of logged time entries (`logged_time_id`) this project task is associated with. */
	count_logged_time?: number | null;
	/** Date this record was created */
	created?: string | null;
	/** Date this record was last modified */
	modified?: string | null;
};

export type FloatProjectTemplatesProjectTemplate = {
	/** The ID of the project template */
	project_template_id?: number | null;
	/** The name of the project template */
	name?: string | null;
	/** The ID of the project's client */
	client_id?: number | null;
	/** Project's color in hexadecimal */
	color?: string | null;
	/** Notes for this project template. Maximum 1,500 characters */
	notes?: string | null;
	/** List of tags */
	tags?: Array<string> | null;
	/** Is there a project budget? `1` = Total hours, `2` = Total fee, `3` = Time & materials */
	budget_type?: number | null;
	/** The budget amount for Total hours or Total fee project budgets as a decimal string. `null` for Time & materials, Phase and Task budgets, also see `budget_priority` */
	budget_total?: string | null;
	/** Defines which level the budget will be determined from; `0` = Project, `1` = Phase, `2` = Task. For non-project levels, the total budget can be calculated from the sum of budgets in each Phase or Task */
	budget_priority?: number | null;
	/** (**Deprecated** - see `budget_priority`): Is the budget set per Phase? `1` = Yes, `0` = No */
	budget_per_phase?: number | null;
	/** The hourly rate applied to every person on the project team by using the 'Set same for everyone' billing rate option, for fee-based budgets. The request also accepts a decimal `number`. If `rate_card_id` is also set on the project template, the rate card takes priority and this field is not used… */
	default_hourly_rate?: (string | number) | null;
	/** The ISO 4217 currency code for this project template. The value must correspond to a `target_currency` in the company's currencies list */
	currency_code?: string | null;
	/** The ID of the [rate card](/api_reference#Rate_Cards) applied to this project template. Only supported for fee-based budgets (`budget_type` = `2` or `3`). When set, the rate card's role-based bill rates are applied as the default for projects created from this template. Set to `null` to remove… */
	rate_card_id?: number | null;
	/** Is this project billable? `0` = Billable, `1` = Non-billable */
	non_billable?: number | null;
	/** (**Deprecated**): Is this template tentative? `1` = Yes, `0` = No */
	tentative?: number | null;
	/** Is this template active or archived? `1` = Active, `0` = Archived */
	active?: number | null;
	/** Are members locked from adding project tasks (Only Project Managers can add to this list)? 1 = Yes, locked to project editors, 0 = No, anyone can add tasks */
	locked_task_list?: number | null;
	/** Account ID of the user who created this template */
	creator_id?: number | null;
	/** Managers not assigned to the project team can edit this project. `1` = Yes, `0` = No */
	all_pms_schedule?: number | null;
	/** The total number of days this project template spans */
	duration?: number | null;
	/** Date this record was created */
	created?: string | null;
	/** Date this record was last modified */
	modified?: string | null;
	/** Expenses defined on the project template */
	expenses?: Array<FloatProjectTemplatesTemplateExpense> | null;
	/** Project tasks defined at the project level on this template */
	task_metas?: Array<FloatProjectTemplatesTemplateTaskMeta> | null;
	/** Milestones defined at the project level on this template */
	milestones?: Array<FloatProjectTemplatesTemplateMilestone> | null;
	/** Team members assigned at the project level on this template */
	team_people?: Array<FloatProjectTemplatesTemplateTeamMember> | null;
	/** Phases defined on this template */
	phases?: Array<FloatProjectTemplatesTemplatePhase> | null;
};

export type FloatProjectTemplatesTemplateExpense = {
	/** A placeholder ID for this expense within the template. This value does not correspond to a real expense `id` on the [project expenses](/api_reference#Project_Expenses) endpoint — a new `id` is issued when a project is created from the template */
	id?: string | null;
	/** The name of the expense, must be unique for the project */
	name?: string | null;
	/** The cost of the expense as a decimal string */
	cost?: string | null;
	/** Whether this expense is billable. Only billable projects can have billable expenses. `1` = Billable, `0` = Non-billable */
	billable?: number | null;
	/** The markup percentage as a decimal string. Only billable expenses can be marked up */
	markup?: string | null;
	/** The type of markup applied. `0` = Percentage, `1` = Fixed amount */
	markup_type?: number | null;
	/** The quantity of this expense */
	quantity?: number | null;
	/** The number of days this expense spans */
	duration?: number | null;
	/** The offset in days from the start of the parent (project or phase) to the start of this expense */
	parent_offset?: number | null;
};

export type FloatProjectTemplatesTemplateMilestone = {
	/** A placeholder ID for this milestone within the template. This value does not correspond to a real `milestone_id` on the [milestones](/api_reference#Milestones) endpoint — a new `milestone_id` is issued when a project is created from the template */
	milestone_id?: string | null;
	/** The name of the milestone */
	name?: string | null;
	/** The number of days this milestone spans */
	duration?: number | null;
	/** The offset in days from the start of the parent (project or phase) to the start of this milestone */
	parent_offset?: number | null;
};

export type FloatProjectTemplatesTemplatePhase = {
	/** A placeholder ID for this phase within the template. This value does not correspond to a real `phase_id` on the [phases](/api_reference#Phases) endpoint — a new `phase_id` is issued when a project is created from the template */
	phase_id?: string | null;
	/** The name of the phase */
	name?: string | null;
	/** Phase's color in hexadecimal (defaults to project color) */
	color?: string | null;
	/** Notes for this phase. Maximum 1,500 characters */
	notes?: string | null;
	/** The status of the phase `0` = Draft, `1` = Tentative, `2` = Confirmed, `3` = Completed, `4` = Canceled. Draft phases can belong to a project of any status. Tentative phases must belong to tentative or confirmed projects. Confirmed, completed, and canceled phases must match their project's status */
	status?: number | null;
	/** (**Deprecated** - see `status`): Is this phase tentative? `1` = Yes, `0` = No */
	tentative?: number | null;
	/** Is this phase billable? `0` = Billable, `1` = Non-billable */
	non_billable?: number | null;
	/** The number of days this phase spans */
	duration?: number | null;
	/** The offset in days from the start of the project template to the start of this phase */
	parent_offset?: number | null;
	/** Project tasks defined on this phase */
	task_metas?: Array<FloatProjectTemplatesTemplateTaskMeta> | null;
	/** Milestones defined on this phase */
	milestones?: Array<FloatProjectTemplatesTemplateMilestone> | null;
	/** Team members assigned to this phase */
	team_people?: Array<FloatProjectTemplatesTemplateTeamMember> | null;
};

export type FloatProjectTemplatesTemplateTaskMeta = {
	/** A placeholder ID for this project task within the template. This value does not correspond to a real `task_meta_id` on the [project tasks](/api_reference#Project_Tasks) endpoint — a new `task_meta_id` is issued when a project is created from the template */
	task_meta_id?: string | null;
	/** The name of the project task, an empty string is valid and is the default on the UI when a project task has not been chosen */
	task_name?: string | null;
	/** `1` = Billable, `0` = Non-billable - Billable project tasks may not belong to non-billable projects or phases */
	billable?: number | null;
};

export type FloatProjectTemplatesTemplateTeamMember = {
	/** The `people_id` of the person assigned to the template. Corresponds to the `people_id` on the [people](/api_reference#People) endpoint (the field is named `id` here, not `people_id`) */
	id?: number | null;
	/** The ID of a role used in this template; `null` if the person has no role */
	role_id?: number | null;
	/** The hourly rate for this team member on this template */
	hourly_rate?: number | null;
};

export type FloatProjectsProject = {
	/** The ID of the project */
	project_id?: number | null;
	/** The name of the project */
	name?: string | null;
	/** An optional third-party identifier unique across all projects enforced using case-insensitive comparison */
	project_code?: string | null;
	/** The ID of the office this project belongs to. Changing the `office_id` moves this project to the new office, including all associated items, both historically and in the future. **Early access, available by request only** */
	office_id?: number | null;
	/** The ID of the project's client */
	client_id?: number | null;
	/** Project's color in hexadecimal */
	color?: string | null;
	/** Notes for this project. Maximum 1,500 characters */
	notes?: string | null;
	/** List of tags */
	tags?: Array<string> | null;
	/** Is there a project budget? `1` = Total hours, `2` = Total fee, `3` = Time & materials */
	budget_type?: number | null;
	/** The budget amount for Total hours or Total fee project budgets. Displays as `null` for Time & materials, Phase and Task budgets, also see `budget_priority` */
	budget_total?: number | null;
	/** (**Deprecated** - see `budget_priority`): Is the budget set per Phase? `1` = Yes, `0` = No */
	budget_per_phase?: number | null;
	/** Defines which level the budget will be determined from; `0` = Project, `1` = Phase, `2` = Task. For non-project levels, the total budget can be calculated from the sum of budgets in each Phase or Task */
	budget_priority?: number | null;
	/** The hourly rate applied to every person on the project team by using the 'Set same for everyone' billing rate option, for fee-based budgets. The request also accepts a decimal `number`. If `rate_card_id` is also set on the project, the rate card takes priority and this field is not used to… */
	default_hourly_rate?: (string | number) | null;
	/** Is this project billable? `0` = Billable, `1` = Non-billable */
	non_billable?: number | null;
	/** The status of the project `0` = Draft, `1` = Tentative, `2` = Confirmed, `3` = Completed, `4` = Canceled. If both `status` and `stage_id` are provided, `stage_id` takes precedence. If only `status` is provided, the first available stage for that status will be automatically selected. */
	status?: number | null;
	/** The ID of the project stage for this project. This field takes precedence over `status` when both are provided. If omitted, the first available stage related to the project's `status` will be used. */
	stage_id?: number | null;
	/** (**Deprecated** - see `status`): Is this project tentative? `1` = Yes, `0` = No */
	tentative?: number | null;
	/** Are members locked from adding project tasks (Only Project Managers can add to this list)? 1 = Yes, locked to project editors, 0 = No, anyone can add tasks */
	locked_task_list?: number | null;
	/** Is this project active or archived? `1` = Active, `0` = Archived */
	active?: number | null;
	/** The account ID of the project owner */
	project_manager?: number | null;
	/** Managers not assigned to the project team can edit this project. `1` = Yes, `0` = No */
	all_pms_schedule?: number | null;
	/** Date this record was created */
	created?: string | null;
	/** Date this record was last modified */
	modified?: string | null;
	/** The start date of this project which is either manually set or calculated from the earliest phase, milestone, allocation, or logged time */
	start_date?: string | null;
	/** The end date of this project which is either manually set or calculated from the latest phase, milestone, allocation, or logged time */
	end_date?: string | null;
	/** `expand` field. The expenses assigned to this project */
	expenses?: Array<FloatProjectsProjectExpenseExpanded> | null;
	/** `expand` field. A list of the project tasks available in this project */
	project_tasks?: Array<FloatProjectsProjectTaskExpanded> | null;
	/** `expand` field. A list of phases on this project (`phase_id`, `name`, `color`, `budget`, `start_date`, `end_date`), the list may be empty */
	phases?: Array<FloatProjectsProjectPhaseExpanded> | null;
	/** `expand` field. A list of project-level team members by `people_id`, `role_id`, and `hourly_rate`. Only entries with `phase_id` = `0` are returned; for phase-specific roles and rates use `GET /phases?project_id=project_id` and add `expand=phase_team` */
	project_team?: Array<FloatProjectsProjectTeamMemberExpanded> | null;
	/** `expand` field. The ISO 4217 currency code assigned to this project. Only returned when using `expand=currency`. Can be set via POST and PATCH; the value must correspond to a `target_currency` in the company's currencies list */
	currency_code?: string | null;
	/** `expand` field. The exchange rate applied to this project's currency. Only returned when using `expand=currency`. If omitted on POST or PATCH, the default `fx_rate` from the matching currency record is used */
	fx_rate?: number | null;
	/** The ID of the [rate card](/api_reference#Rate_Cards) applied to this project. Only supported for fee-based budgets (`budget_type` = `2` or `3`). When set, it determines the bill rate for each project team member based on their role, taking priority over `default_hourly_rate` and any per-person… */
	rate_card_id?: number | null;
};

export type FloatProjectsProjectExpenseExpanded = {
	/** The ID of the project expense */
	id?: number | null;
	/** The name of the project expense */
	name?: string | null;
	/** The date of the project expense */
	date?: string | null;
	/** The cost of the project expense */
	cost?: string | null;
	/** Whether this expense is billable. Only billable projects can have billable expenses. `1` = Billable, `0` = Non-billable */
	billable?: number | null;
	/** The markup percentage as a decimal string. Only billable expenses can be marked up */
	markup?: string | null;
	/** The type of markup applied. `0` = Percentage, `1` = Fixed amount */
	markup_type?: number | null;
	/** The quantity of this expense */
	quantity?: number | null;
};

export type FloatProjectsProjectPhaseExpanded = {
	/** The ID of this phase */
	phase_id?: number | null;
	/** The name of the phase */
	name?: string | null;
	/** Phase's color in hexadecimal */
	color?: string | null;
	/** The budget amount when the project uses phase-level budgets (`budget_priority` = `1`); otherwise `null` */
	budget?: number | null;
	/** The start date of this phase */
	start_date?: string | null;
	/** The end date of this phase */
	end_date?: string | null;
};

export type FloatProjectsProjectTaskExpanded = {
	/** The ID of the project task (named for backwards compatibility) */
	task_meta_id?: number | null;
	/** The ID of the project the project task belongs to */
	project_id?: number | null;
	/** The ID of the phase the project task belongs to; `0` indicates it does not belong to a phase */
	phase_id?: number | null;
	/** The name of the project task, an empty string is valid and is the default on the UI when a project task has not been chosen */
	task_name?: string | null;
	/** `1` = Billable, `0` = Non-billable - Billable project tasks may not belong to non-billable projects or phases */
	billable?: number | null;
	/** The budget amount for 'hours by task' or 'fee by task' project budgets */
	budget?: number | null;
	/** The number of allocations (`task_id`) this project task is associated with. */
	count_tasks?: number | null;
	/** The number of logged time entries (`logged_time_id`) this project task is associated with. */
	count_logged_time?: number | null;
	/** Date this record was created */
	created?: string | null;
	/** Date this record was last modified */
	modified?: string | null;
};

export type FloatProjectsProjectTeamMemberExpanded = {
	/** The ID of the person */
	people_id?: number | null;
	/** The ID of a role */
	role_id?: number | null;
	/** The project hourly rate for this team member. Becomes read-only once `rate_card_id` is set on the project — the value is set automatically from the rate card's role rate and cannot be submitted */
	hourly_rate?: number | null;
	/** The phase ID, `0` indicates it does not belong to a phase */
	phase_id?: number | null;
};

export type FloatPublicholidaysPublicHoliday = {
	/** The ID of the holiday per region */
	id?: number | null;
	/** The name of the holiday */
	name?: string | null;
	/** ID of the region to which this holiday belongs */
	region?: number | null;
	/** Array of dates for the holiday (format: YYYY-MM-DD) */
	dates?: Array<string> | null;
};

export type FloatRateCardsRateCard = {
	/** The ID of the rate card */
	rate_card_id?: number | null;
	/** The name of the rate card, must be unique among rate cards with overlapping `client_ids` */
	name?: string | null;
	/** The ISO 4217 currency code for this rate card. Defaults to the company's currency if omitted; if provided it must match a currency configured for the company. Cannot be changed once a project is using this rate card */
	currency_code?: string | null;
	/** Is this rate card active? `1` = Active, `0` = Inactive. Defaults to `1` */
	active?: number | null;
	/** The IDs of the clients this rate card is restricted to. An empty array makes the rate card available to all projects. Restricting a rate card to specific clients requires a Pro or Enterprise plan */
	client_ids?: Array<number> | null;
	/** `expand` field. The bill rates defined for each role on this rate card. Only returned when using `expand=roles`. On PATCH, sending this field replaces the full set of roles: role rates omitted from the array are removed, existing `role_id` values are updated, and new ones are added */
	roles?: Array<FloatRateCardsRateCardRole> | null;
	/** `expand` field. The number of projects currently using this rate card. Only returned when using `expand=project_count` */
	project_count?: number | null;
	/** Account ID of the person who created this rate card */
	created_by?: number | null;
	/** Account ID of the person who last modified this rate card */
	modified_by?: number | null;
	/** Date this record was created */
	created?: string | null;
	/** Date this record was last modified */
	modified?: string | null;
};

export type FloatRateCardsRateCardRole = {
	/** The ID of this role rate within the rate card */
	rate_card_role_id?: number | null;
	/** The ID of a [role](/api_reference#Roles) */
	role_id?: number | null;
	/** The bill rate applied to team members with this role when the rate card is used, from `0` to `999999` */
	bill_rate?: number | null;
};

export type FloatReportsReportsListPeople = {
	/** A list of report data per person */
	people?: Array<FloatReportsReportsPeople> | null;
};

export type FloatReportsReportsListProjects = {
	/** A list of report data per project */
	projects?: Array<FloatReportsReportsProjects> | null;
};

export type FloatReportsReportsPeople = {
	/** The name of the person */
	name?: string | null;
	/** The person id */
	people_id?: number | null;
	/** The department id that this person belongs to */
	department_id?: number | null;
	/** The name of the matching department */
	department?: string | null;
	/** Is this person an `1` = Employee (default), `2` = Contractor, `3` = Placeholder, `4`= Role placeholder */
	people_type_id?: number | null;
	/** (Deprecated) array of working hours per day (Sun-Sat), using the effective from date YYYY-MM-DD as the field name */
	wk_day_hrs?: Record<string, FloatJsonValue> | null;
	/** Total of all work hours, based on set availability plus any non-work days if scheduled, for this person within the duration (`timeoff` & holidays reduces capacity) */
	capacity?: number | null;
	/** Total of time off hours scheduled for this person within the duration */
	timeoff?: number | null;
	/** Total of allocated hours (`billable + nonBillable`) on the schedule for this person within the duration */
	scheduled?: number | null;
	/** Total of billable hours allocated on the schedule for this person within the duration */
	billable?: number | null;
	/** Total of non-billable hours allocated on the schedule for this person within the duration */
	nonBillable?: number | null;
	/** Total of overtime hours allocated on the schedule for this person within the duration */
	overtime?: number | null;
	/** Total of unscheduled hours (`capacity + overtime - scheduled`) for this person within the duration */
	unscheduled?: number | null;
};

export type FloatReportsReportsProjects = {
	/** The name of the project */
	name?: string | null;
	/** The project id */
	project_id?: number | null;
	/** The client id that this project belongs to */
	client_id?: number | null;
	/** Total of allocated hours scheduled on this project within the duration */
	scheduled?: number | null;
	/** Total of billable allocated hours scheduled on this project within the duration */
	billable?: number | null;
	/** Total of non-billable allocated hours scheduled on this project within the duration */
	nonBillable?: number | null;
};

export type FloatRolesCostRate = {
	rate?: string | null;
	effective_date?: string | null;
};

export type FloatRolesRole = {
	/** The ID of the role */
	id?: number | null;
	/** The name of the role */
	name?: string | null;
	/** Default hourly rate applied to a fee-based project/phase team member using this role */
	default_hourly_rate?: (string | number) | null;
	/** Date/time this record was created */
	created?: string | null;
	/** ID of the account that created this record */
	created_by?: number | null;
	/** Date/time this record was last modified */
	modified?: string | null;
	/** ID of the account that last modified this record */
	modified_by?: number | null;
	/** `expand` field. List of cost rates applied to people with the role and the effective date when they apply from */
	cost_rate_history?: Array<FloatRolesCostRate> | null;
	/** `expand` field. List of all people by `people_id` that are currently assigned to the role */
	people_ids?: Array<number> | null;
	/** `expand` field. Count of all people currently assigned to the role */
	people_count?: number | null;
};

export type FloatStatusesStatus = {
	/** The ID of this status */
	status_id?: number | null;
	/** The status type ID set in the UI, the default values are `1` = Home, `2` = Travel, `3` = Custom and `4` = Office */
	status_type_id?: number | null;
	/** The ID of the person assigned to this status */
	people_id?: number | null;
	/** The name used for a custom status (`status_type_id` = `3`), all other types show the name as null */
	status_name?: string | null;
	/** Start date of this status */
	start_date?: string | null;
	/** End date of this status */
	end_date?: string | null;
	/** Frequency that this status repeats. `0` = No repeat, `1` = Weekly, `2` = Monthly, `3` = Every two weeks, `4` = Every three weeks, `5` = Every six weeks, `6` = Every two months, `7` = Every three months, `8` = Every six months, `9` = Yearly */
	repeat_state?: number | null;
	/** Date that the repeating status will cease */
	repeat_end_date?: string | null;
	/** Date this record was created */
	created?: string | null;
	/** Date this record was modified */
	modified?: string | null;
	/** Account ID of person who created this status */
	created_by?: number | null;
	/** Account ID of person who last modified this status */
	modified_by?: number | null;
};

export type FloatStatusesStatusArrayResponse = {
	status?: Array<FloatStatusesStatus> | null;
};

export type FloatTasksTask = {
	/** The ID of this allocation as a task */
	task_id?: number | null;
	/** The ID of the earliest linked allocation in a chain */
	root_task_id?: number | null;
	/** The ID of the direct parent of a linked allocation */
	parent_task_id?: number | null;
	/** The ID of the project for this allocation */
	project_id?: number | null;
	/** The ID of the project phase for this allocation */
	phase_id?: number | null;
	/** Start date of this allocation */
	start_date?: string | null;
	/** End date of this allocation */
	end_date?: string | null;
	/** Start time in 24 hr format */
	start_time?: string | null;
	/** Number of hours per day. Accepts up to six decimal places (e.g. `3.333333`), values with more are rounded to six. Responses return two decimal places by default, use the `hours_precision` query parameter to return six */
	hours?: number | null;
	/** The ID of the person assigned to the allocation (omit when using `people_ids` field) */
	people_id?: number | null;
	/** List of one or more people IDs assigned to the allocation (ignored if `people_id` is set) */
	people_ids?: Array<number> | null;
	/** Status; `0` = Draft, `1` = Tentative, `2` = Confirmed, `3` = Complete, `4` = Canceled */
	status?: number | null;
	/** `1` = Billable, `0` = Non-billable - Billable status is set by the associated project task (`task_meta_id`), updates using this field are deprecated */
	billable?: number | null;
	/** Name of the associated project task */
	name?: string | null;
	/** The ID of the associated project task (named for backwards compatibility), takes higher priority over `name` */
	task_meta_id?: number | null;
	/** Additional details about the work required. Maximum 1,500 characters */
	notes?: string | null;
	/** Frequency that this allocation repeats. `0` = No repeat, `1` = Weekly, `2` = Monthly, `3` = Every two weeks, `4` = Every three weeks, `5` = Every six weeks, `6` = Every two months, `7` = Every three months, `8` = Every six months, `9` = Yearly */
	repeat_state?: number | null;
	/** Date that the repeating allocation will cease */
	repeat_end_date?: string | null;
	/** Account ID of the creator */
	created_by?: number | null;
	/** Date this record was created */
	created?: string | null;
	/** Account ID who last modified */
	modified_by?: number | null;
	/** Date this record was last modified */
	modified?: string | null;
};

export type FloatTimeoffsTimeoff = {
	/** The ID of this time off */
	timeoff_id?: number | null;
	/** The ID of this time off type */
	timeoff_type_id?: number | null;
	/** Start date of this time off */
	start_date?: string | null;
	/** End date of this time off */
	end_date?: string | null;
	/** Start time of this time off in 24 hr format */
	start_time?: string | null;
	/** Number of hours per day for this time off. Not required when a full day. Time off hours always use two decimal places */
	hours?: number | null;
	/** Additional notes about the time off. Maximum 250 characters */
	timeoff_notes?: string | null;
	/** Frequency that this timeoff repeats. `0` = No repeat, `1` = Weekly, `2` = Monthly, `3` = Every two weeks, `4` = Every three weeks, `5` = Every six weeks, `6` = Every two months, `7` = Every three months, `8` = Every six months, `9` = Yearly */
	repeat_state?: number | null;
	/** Status of the time off. `1` = Tentative, `2` = Confirmed */
	status?: number | null;
	/** Date that the repeating time off will cease */
	repeat_end?: string | null;
	/** Is this time off for a full day? `1` = Yes, `0` = No */
	full_day?: number | null;
	/** List of people IDs assigned to this time off */
	people_ids?: Array<number> | null;
	/** Date this record was created */
	created?: string | null;
	/** Date this record was modified */
	modified?: string | null;
	/** Account ID of the person who last modified this record */
	modified_by?: number | null;
	/** Account ID of the person who created this record */
	created_by?: number | null;
};

export type FloatTimeofftypesTimeoffType = {
	/** The ID of this time off type */
	timeoff_type_id?: number | null;
	/** The name of this time off type. Note that the name "*" is reserved */
	timeoff_type_name?: string | null;
	/** Time off type's color in hexadecimal */
	color?: string | null;
	/** Shows if the time off type is `1` = active or `0` = archived */
	active?: number | null;
	/** Account ID of the person who created this record */
	created_by?: number | null;
};

export type FloatOperationInputs = {
	'accounts.get': {
		/** The account ID */
		account_id: number;
		/** Use `people_id` to return an additional `people_id` field that can reference a record on `/people`, or `null` if a guest */
		expand?: string;
	};
	'accounts.list': {
		/** Use `people_id` to return an additional `people_id` field that can reference a record on `/people`, or `null` if a guest */
		expand?: string;
		/** The page number of the page of results to return, default `1` */
		page?: number | string;
		/** The number of items per page, max is `200` */
		perPage?: number;
	};
	'allocations.create': {
		/** Number of decimal places returned for `hours` values in the response: `2` or `6`; any other value returns a `400` error. Defaults to `2`, use `6` to return the full stored precision (e.g. `3.333333`). This only affects responses, requests always accept up to six decimal places */
		hours_precision?: number;
		/** The ID of the earliest linked allocation in a chain */
		root_task_id?: number;
		/** The ID of the direct parent of a linked allocation */
		parent_task_id?: number;
		/** The ID of the project for this allocation */
		project_id: number;
		/** The ID of the project phase for this allocation */
		phase_id?: number;
		/** Start date of this allocation */
		start_date: string;
		/** End date of this allocation */
		end_date: string;
		/** Start time in 24 hr format */
		start_time?: string;
		/** Number of hours per day. Accepts up to six decimal places (e.g. `3.333333`), values with more are rounded to six. Responses return two decimal places by default, use the `hours_precision` query parameter to return six */
		hours: number;
		/** The ID of the person assigned to the allocation (omit when using `people_ids` field) */
		people_id?: number;
		/** List of one or more people IDs assigned to the allocation (ignored if `people_id` is set) */
		people_ids?: Array<number>;
		/** Status; `0` = Draft, `1` = Tentative, `2` = Confirmed, `3` = Complete, `4` = Canceled */
		status?: number;
		/** Name of the associated project task */
		name?: string;
		/** The ID of the associated project task (named for backwards compatibility), takes higher priority over `name` */
		task_meta_id?: number;
		/** Additional details about the work required. Maximum 1,500 characters */
		notes?: string;
		/** Frequency that this allocation repeats. `0` = No repeat, `1` = Weekly, `2` = Monthly, `3` = Every two weeks, `4` = Every three weeks, `5` = Every six weeks, `6` = Every two months, `7` = Every three months, `8` = Every six months, `9` = Yearly */
		repeat_state?: number;
		/** Date that the repeating allocation will cease */
		repeat_end_date?: string;
	};
	'allocations.delete': {
		/** The allocation as a task ID */
		task_id: number;
	};
	'allocations.get': {
		/** The allocation as a task ID */
		task_id: number;
		/** Number of decimal places returned for `hours` values in the response: `2` or `6`; any other value returns a `400` error. Defaults to `2`, use `6` to return the full stored precision (e.g. `3.333333`). This only affects responses, requests always accept up to six decimal places */
		hours_precision?: number;
	};
	'allocations.list': {
		/** A client ID associated with projects to filter the response on */
		client_id?: number;
		/** A project ID to filter the response on */
		project_id?: number;
		/** A phase ID associated with a project to filter the response on */
		phase_id?: number;
		/** A project task ID to filter the response on */
		task_meta_id?: number;
		/** A people ID to filter the response on */
		people_id?: number;
		/** Start of date range in format YYYY-MM-DD. Must be used together with `end_date` */
		start_date?: string;
		/** Number of decimal places returned for `hours` values in the response: `2` or `6`; any other value returns a `400` error. Defaults to `2`, use `6` to return the full stored precision (e.g. `3.333333`). This only affects responses, requests always accept up to six decimal places */
		hours_precision?: number;
		/** End of date range in format YYYY-MM-DD. Must be used together with `start_date`. Will be inclusive of `repeat_end_date` date. */
		end_date?: string;
		/** Filter response on `0` = non-billable or `1` = billable */
		billable?: number;
		/** Filter response on the Status. `1` = Tentative, `2` = Confirmed, `3` = Complete" */
		status?: number;
		/** Filter response on the repeat state. `0` = No repeat, `1` = Weekly, `2` = Monthly, `3` = Every two weeks, `4` = Every three weeks, `5` = Every six weeks, `6` = Every two months, `7` = Every three months, `8` = Every six months, `9` = Yearly */
		repeat_state?: number;
		/** The page number of the page of results to return, default `1` */
		page?: number | string;
		/** The number of items per page, max is `200` */
		perPage?: number;
		/** A field to sort the list values in the response, ascending (default), pre-fix `-` to apply descending. (Limited fields, varies per endpoint) */
		sort?: string;
		/** Datetime in either `YYYY-MM-DD hh:mm:ss` or as a Unix timestamp in seconds to filter on all records with an equal or later `modified` timestamp */
		modified_since?: string;
		/** Comma-delimited set of fields to include in the response */
		fields?: Array<string>;
		/** Use `task_days` to return an additional array of dates `[YYYY-MM-DD]` calculated by taking into account the date range & `repeat_end_date` of each `task_id` plus holidays & availability of all associated people. (e.g. weekends and holidays dates will not be returned). By default, a date is… */
		expand?: string;
	};
	'allocations.update': {
		/** The allocation as a task ID */
		task_id: number;
		/** Number of decimal places returned for `hours` values in the response: `2` or `6`; any other value returns a `400` error. Defaults to `2`, use `6` to return the full stored precision (e.g. `3.333333`). This only affects responses, requests always accept up to six decimal places */
		hours_precision?: number;
		/** The ID of the earliest linked allocation in a chain */
		root_task_id?: number;
		/** The ID of the direct parent of a linked allocation */
		parent_task_id?: number;
		/** The ID of the project for this allocation */
		project_id?: number;
		/** The ID of the project phase for this allocation */
		phase_id?: number;
		/** Start date of this allocation */
		start_date?: string;
		/** End date of this allocation */
		end_date?: string;
		/** Start time in 24 hr format */
		start_time?: string;
		/** Number of hours per day. Accepts up to six decimal places (e.g. `3.333333`), values with more are rounded to six. Responses return two decimal places by default, use the `hours_precision` query parameter to return six */
		hours?: number;
		/** The ID of the person assigned to the allocation (omit when using `people_ids` field) */
		people_id?: number;
		/** List of one or more people IDs assigned to the allocation (ignored if `people_id` is set) */
		people_ids?: Array<number>;
		/** Status; `0` = Draft, `1` = Tentative, `2` = Confirmed, `3` = Complete, `4` = Canceled */
		status?: number;
		/** Name of the associated project task */
		name?: string;
		/** The ID of the associated project task (named for backwards compatibility), takes higher priority over `name` */
		task_meta_id?: number;
		/** Additional details about the work required. Maximum 1,500 characters */
		notes?: string;
		/** Frequency that this allocation repeats. `0` = No repeat, `1` = Weekly, `2` = Monthly, `3` = Every two weeks, `4` = Every three weeks, `5` = Every six weeks, `6` = Every two months, `7` = Every three months, `8` = Every six months, `9` = Yearly */
		repeat_state?: number;
		/** Date that the repeating allocation will cease */
		repeat_end_date?: string;
	};
	'clients.create': {
		/** The name of the client */
		name: string;
	};
	'clients.delete': {
		/** client id to delete */
		client_id: number;
	};
	'clients.get': {
		/** The client's ID */
		client_id: number;
	};
	'clients.list': {
		/** The page number of the page of results to return, default `1` */
		page?: number | string;
		/** The number of items per page, max is `200` */
		perPage?: number;
	};
	'clients.update': {
		/** The client's ID */
		client_id: number;
		/** The name of the client */
		name?: string;
	};
	'currencies.create': {
		/** The ISO 4217 code of the project currency */
		target_currency: string;
		/** The exchange rate from the company's base currency to `target_currency` */
		fx_rate: number;
	};
	'currencies.delete': {
		/** The currency record's ID */
		currency_id: number;
	};
	'currencies.get': {
		/** The currency record's ID */
		currency_id: number;
		/** Comma-delimited values expands the response with additional fields: `fx_rates` */
		expand?: string;
	};
	'currencies.list': {
		/** The page number of the page of results to return, default `1` */
		page?: number | string;
		/** The number of items per page, max is `200` */
		perPage?: number;
		/** Comma-delimited values expands the response with additional fields: `fx_rates` */
		expand?: string;
	};
	'currencies.update': {
		/** The currency record's ID */
		currency_id: number;
		/** Comma-delimited values expands the response with additional fields: `fx_rates` */
		expand?: string;
		/** The new exchange rate for this currency mapping */
		fx_rate?: number;
	};
	'deleted.loggedTime.list': {
		/** Cursor for cursor-based pagination; use the value from `X-Pagination-Next-Cursor` to fetch the next page */
		cursor?: string;
		/** Number of items to return per page for cursor-based pagination, max `500` */
		limit?: number;
	};
	'deleted.tasks.list': {
		/** Cursor for cursor-based pagination; use the value from `X-Pagination-Next-Cursor` to fetch the next page */
		cursor?: string;
		/** Number of items to return per page for cursor-based pagination, max `500` */
		limit?: number;
	};
	'deleted.timeoffs.list': {
		/** Cursor for cursor-based pagination; use the value from `X-Pagination-Next-Cursor` to fetch the next page */
		cursor?: string;
		/** Number of items to return per page for cursor-based pagination, max `500` */
		limit?: number;
	};
	'departments.create': {
		/** The ID of this department's parent department (identifies this as a sub-department if not `null`) */
		parent_id?: number;
		/** The name of the department */
		name: string;
	};
	'departments.delete': {
		/** department id to delete */
		department_id: number;
	};
	'departments.get': {
		/** The department's id */
		department_id: number;
	};
	'departments.list': {
		/** The page number of the page of results to return, default `1` */
		page?: number | string;
		/** The number of items per page, max is `200` */
		perPage?: number;
	};
	'departments.update': {
		/** The department's id */
		department_id: number;
		/** The ID of this department's parent department (identifies this as a sub-department if not `null`) */
		parent_id?: number;
		/** The name of the department */
		name?: string;
	};
	'holidays.create': {
		/** The name of the team holiday */
		name: string;
		/** Date of the team holiday */
		date: string;
		/** End date of the team holiday if more than 1 day */
		end_date?: string;
	};
	'holidays.delete': {
		/** holiday ID to delete */
		holiday_id: number;
	};
	'holidays.get': {
		/** The holiday ID */
		holiday_id: number;
	};
	'holidays.list': {
		/** The page number of the page of results to return, default `1` */
		page?: number | string;
		/** The number of items per page, max is `200` */
		perPage?: number;
	};
	'holidays.update': {
		/** The holiday ID */
		holiday_id: number;
		/** The name of the team holiday */
		name?: string;
		/** Date of the team holiday */
		date?: string;
		/** End date of the team holiday if more than 1 day */
		end_date?: string;
	};
	'loggedTime.create': {
		/** Number of decimal places returned for `hours` values in the response: `2` or `6`; any other value returns a `400` error. Defaults to `2`, use `6` to return the full stored precision (e.g. `3.333333`). This only affects responses, requests always accept up to six decimal places */
		hours_precision?: number;
		/** The ID of the person for the logged time entry */
		people_id: number;
		/** Date of the logged time entry */
		date: string;
		/** The date on which to suppress a log time suggestion of the corresponding `task_id` in the UI */
		reference_date?: string;
		/** Total hours of the logged time entry. Accepts up to six decimal places (e.g. `3.333333`), values with more are rounded to six. Responses return two decimal places by default, use the `hours_precision` query parameter to return six. `0` values are valid however this acts as a soft-delete so the… */
		hours: number;
		/** Additional notes about this logged time entry. Maximum 1,500 characters */
		notes?: string;
		/** The ID of the project on which this entry was logged */
		project_id: number;
		/** The ID of the project phase for which this entry was logged. A value of `0` indicates no phase is used */
		phase_id?: number;
		/** The ID of a scheduled allocation, when used with `reference_date` it suppresses a matching log time suggestion in the UI */
		task_id?: number;
		/** The name of the project task against which this entry was logged, will create a project task name */
		task_name?: string;
		/** The ID of the associated project task (named for backwards compatibility), takes higher priority over `task_name` */
		task_meta_id?: number;
	};
	'loggedTime.delete': {
		/** Unique ID of the specific logged time entry to be deleted */
		logged_time_id: string;
	};
	'loggedTime.get': {
		/** Number of decimal places returned for `hours` values in the response: `2` or `6`; any other value returns a `400` error. Defaults to `2`, use `6` to return the full stored precision (e.g. `3.333333`). This only affects responses, requests always accept up to six decimal places */
		hours_precision?: number;
		/** Unique ID of the specific logged time entry to be retrieved */
		logged_time_id: string;
	};
	'loggedTime.list': {
		/** A people ID to filter the response on */
		people_id?: number;
		/** A project ID to filter the response on */
		project_id?: number;
		/** A phase ID associated with a project to filter the response on */
		phase_id?: number;
		/** A project task ID to filter the response on */
		task_meta_id?: number;
		/** Start of date range in format YYYY-MM-DD. Must be used together with `end_date` */
		start_date?: string;
		/** End of date range in format YYYY-MM-DD. Must be used together with `start_date` */
		end_date?: string;
		/** The page number of the page of results to return, default `1` */
		page?: number | string;
		/** The number of items per page, max is `200` */
		perPage?: number;
		/** A field to sort the list values in the response, ascending (default), pre-fix `-` to apply descending. (Limited fields, varies per endpoint) */
		sort?: string;
		/** Datetime in either `YYYY-MM-DD hh:mm:ss` or as a Unix timestamp in seconds to filter on all records with an equal or later `modified` timestamp */
		modified_since?: string;
		/** Comma-delimited set of fields to include in the response */
		fields?: Array<string>;
		/** Number of decimal places returned for `hours` values in the response: `2` or `6`; any other value returns a `400` error. Defaults to `2`, use `6` to return the full stored precision (e.g. `3.333333`). This only affects responses, requests always accept up to six decimal places */
		hours_precision?: number;
	};
	'loggedTime.update': {
		/** Number of decimal places returned for `hours` values in the response: `2` or `6`; any other value returns a `400` error. Defaults to `2`, use `6` to return the full stored precision (e.g. `3.333333`). This only affects responses, requests always accept up to six decimal places */
		hours_precision?: number;
		/** Unique ID of the specific logged time entry to be updated */
		logged_time_id: string;
		/** The ID of the person for the logged time entry */
		people_id: number;
		/** Date of the logged time entry */
		date: string;
		/** The date on which to suppress a log time suggestion of the corresponding `task_id` in the UI */
		reference_date?: string;
		/** Total hours of the logged time entry. Accepts up to six decimal places (e.g. `3.333333`), values with more are rounded to six. Responses return two decimal places by default, use the `hours_precision` query parameter to return six. `0` values are valid however this acts as a soft-delete so the… */
		hours: number;
		/** Additional notes about this logged time entry. Maximum 1,500 characters */
		notes?: string;
		/** The ID of the project on which this entry was logged */
		project_id: number;
		/** The ID of the project phase for which this entry was logged. A value of `0` indicates no phase is used */
		phase_id?: number;
		/** The ID of a scheduled allocation, when used with `reference_date` it suppresses a matching log time suggestion in the UI */
		task_id?: number;
		/** The name of the project task against which this entry was logged, will create a project task name */
		task_name?: string;
		/** The ID of the associated project task (named for backwards compatibility), takes higher priority over `task_name` */
		task_meta_id?: number;
	};
	'milestones.create': {
		/** The name of the milestone */
		name: string;
		/** The project that this milestone belongs to */
		project_id: number;
		/** The phase that this milestone belongs to */
		phase_id?: number;
		/** Start date of the milestone */
		date: string;
		/** End date of the milestone if more than 1 day */
		end_date?: string;
	};
	'milestones.delete': {
		/** milestone id to delete */
		milestone_id: number;
	};
	'milestones.get': {
		/** The milestone's ID */
		milestone_id: number;
	};
	'milestones.list': {
		/** A client ID associated with projects to filter the response on */
		client_id?: number;
		/** A project ID to filter the response on */
		project_id?: number;
		/** A phase ID associated with a project to filter the response on */
		phase_id?: number;
		/** The page number of the page of results to return, default `1` */
		page?: number | string;
		/** The number of items per page, max is `200` */
		perPage?: number;
	};
	'milestones.update': {
		/** The milestone's ID */
		milestone_id: number;
		/** The name of the milestone */
		name?: string;
		/** The project that this milestone belongs to */
		project_id?: number;
		/** The phase that this milestone belongs to */
		phase_id?: number;
		/** Start date of the milestone */
		date?: string;
		/** End date of the milestone if more than 1 day */
		end_date?: string;
	};
	'people.create': {
		/** Comma-delimited values expands the response with additional fields: `account`, `managers`, and `contracts` */
		expand?: string;
		/** The person's full name */
		name: string;
		/** An optional third-party identifier unique across all people enforced using case-insensitive comparison */
		people_code?: string;
		/** The ID of the office this person belongs to. Changing the `office_id` moves this person to the new office, including all associated items, both historically and in the future. **Early access, available by request only** */
		office_id?: number;
		/** Email address for this person */
		email?: string;
		/** The name of the person's role as defined by their `role_id` */
		job_title?: string;
		/** ID of a role associated with this person, `role.name` is used for `job_title`, during updates `role_id` is higher order */
		role_id?: number;
		/** The current department the person belongs to */
		department?: FloatPeopleDepartmentInput;
		/** Any notes related to this person. Maximum 1,500 characters */
		notes?: string;
		/** Should this person's schedule be emailed at start of week? 1 = Yes, 0 = No */
		auto_email?: number;
		/** Full-time or part-type. `1` = Full-time, `0` = Part-time */
		employee_type?: number;
		/** Hours that a part-time person is available for scheduling each day in order from Sunday to Saturday */
		work_days_hours?: Array<number>;
		/** Is this person active or archived? `1` = Active, `0` = Archived. Archived people do not show on the schedule or contribute to billing seats and will have their access removed */
		active?: number;
		/** Is this person an `1` = Employee (default), `2` = Contractor, `3` = Placeholder, `4` = Role placeholder? Type `4` is not returned by default when listing people. */
		people_type_id?: number;
		tags?: Array<FloatPeoplePeopleTagInput>;
		/** Date the person started */
		start_date?: string;
		/** Date the person finished */
		end_date?: string;
		/** Default hourly rate applied when the person is added to a fee-based project, the request also accepts a decimal `number` */
		default_hourly_rate?: string | number;
		/** ID of the public holiday region to which the person belongs */
		region_id?: number;
	};
	'people.delete': {
		/** people id to delete */
		people_id: number;
	};
	'people.get': {
		/** The person's id */
		people_id: number;
		/** Comma-delimited values expands the response with additional fields: `account`, `managers`, and `contracts` */
		expand?: string;
	};
	'people.list': {
		/** Filter only on `0` = non-active or `1` = active entities in the response */
		active?: number;
		/** A department ID to filter the response on */
		department_id?: number;
		/** An email address to filter the response (exact match, non-case sensitive) */
		email?: string;
		/** Case-insensitive, URL encoded match of a people code to filter the list response to a single person */
		people_code?: string;
		/** The people type to filter the response on `1` = Employee, `2` = Contractor, `3` = Placeholder, `4` = Role placeholder. Type `4` is not returned by default. **Note:** This parameter accepts comma-separated values (e.g., `people_type_id=1,2` or `people_type_id=4`). */
		people_type_id?: string;
		/** The employee type to filter the response on `1` = Full time, `0` = Part time */
		employee_type?: number;
		/** Case-insensitive, URL encoded, exact text match of tag names to filter the response on. Comma-delimited values will return all matching records. */
		tag_name?: string;
		/** The page number of the page of results to return, default `1` */
		page?: number | string;
		/** The number of items per page, max is `200` */
		perPage?: number;
		/** A field to sort the list values in the response, ascending (default), pre-fix `-` to apply descending. (Limited fields, varies per endpoint) */
		sort?: string;
		/** Datetime in either `YYYY-MM-DD hh:mm:ss` or as a Unix timestamp in seconds to filter on all records with an equal or later `modified` timestamp */
		modified_since?: string;
		/** Comma-delimited set of fields to include in the response */
		fields?: Array<string>;
		/** Comma-delimited values expands the response with additional fields: `account`, `managers`, and `contracts` */
		expand?: string;
	};
	'people.update': {
		/** The person's id */
		people_id: number;
		/** Comma-delimited values expands the response with additional fields: `account`, `managers`, and `contracts` */
		expand?: string;
		/** The person's full name */
		name?: string;
		/** An optional third-party identifier unique across all people enforced using case-insensitive comparison */
		people_code?: string;
		/** The ID of the office this person belongs to. Changing the `office_id` moves this person to the new office, including all associated items, both historically and in the future. **Early access, available by request only** */
		office_id?: number;
		/** Email address for this person */
		email?: string;
		/** The name of the person's role as defined by their `role_id` */
		job_title?: string;
		/** ID of a role associated with this person, `role.name` is used for `job_title`, during updates `role_id` is higher order */
		role_id?: number;
		/** The current department the person belongs to */
		department?: FloatPeopleDepartmentInput;
		/** Any notes related to this person. Maximum 1,500 characters */
		notes?: string;
		/** Should this person's schedule be emailed at start of week? 1 = Yes, 0 = No */
		auto_email?: number;
		/** Full-time or part-type. `1` = Full-time, `0` = Part-time */
		employee_type?: number;
		/** Hours that a part-time person is available for scheduling each day in order from Sunday to Saturday */
		work_days_hours?: Array<number>;
		/** Is this person active or archived? `1` = Active, `0` = Archived. Archived people do not show on the schedule or contribute to billing seats and will have their access removed */
		active?: number;
		/** Is this person an `1` = Employee (default), `2` = Contractor, `3` = Placeholder, `4` = Role placeholder? Type `4` is not returned by default when listing people. */
		people_type_id?: number;
		tags?: Array<FloatPeoplePeopleTagInput>;
		/** Date the person started */
		start_date?: string;
		/** Date the person finished */
		end_date?: string;
		/** Default hourly rate applied when the person is added to a fee-based project, the request also accepts a decimal `number` */
		default_hourly_rate?: string | number;
		/** ID of the public holiday region to which the person belongs */
		region_id?: number;
	};
	'phases.create': {
		/** The ID of the project to which this phase belongs */
		project_id: number;
		/** The name of the phase */
		name: string;
		/** Phase's color in hexadecimal (defaults to project color) */
		color?: string;
		/** Notes for this phase. Maximum 1,500 characters */
		notes?: string;
		/** The start date of this phase which is either manually set or calculated from the earliest milestone, allocation, or logged time within this phase */
		start_date: string;
		/** The end date of this phase which is either manually set or calculated from the latest milestone, allocation, or logged time within this phase */
		end_date: string;
		/** The budget amount for 'hours by phase' or 'fee by phase' project budgets */
		budget_total?: number;
		/** The default hourly rate for fee-based budgets, the request also accepts a decimal `number` */
		default_hourly_rate?: string | number;
		/** Is this phase billable? `0` = Billable, `1` = Non-billable */
		non_billable?: number;
		/** The status of the phase `0` = Draft, `1` = Tentative, `2` = Confirmed, `3` = Completed, `4` = Canceled. Draft phases can belong to a project of any status. Tentative phases must belong to tentative or confirmed projects. Confirmed, completed, and canceled phases must match their project's status */
		status?: number;
		/** (**Deprecated** - see `status`): Is this phase tentative? `1` = Yes, `0` = No */
		tentative?: number;
		/** Is this phase active or archived? `1` = Active, `0` = Archived */
		active?: number;
		/** `expand` field. A list of assignees on this phase by `people_id`, `role_id`, and `hourly_rate`, the list may be empty */
		phase_team?: Array<FloatPhasesPhaseTeamMemberExpandedInput>;
	};
	'phases.delete': {
		/** The phase's ID */
		phase_id: number;
	};
	'phases.get': {
		/** The phase's ID */
		phase_id: number;
		/** Comma-delimited values expands the response with additional fields: `phase_tasks`, `phase_team` */
		expand?: string;
	};
	'phases.list': {
		/** A project ID to filter the response on */
		project_id?: number;
		/** Filter only on `0` = non-active or `1` = active entities in the response */
		active?: number;
		/** Filter response on `0` = billable or `1` = non-billable phases */
		non_billable?: number;
		/** The page number of the page of results to return, default `1` */
		page?: number | string;
		/** The number of items per page, max is `200` */
		perPage?: number;
		/** A field to sort the list values in the response, ascending (default), pre-fix `-` to apply descending. (Limited fields, varies per endpoint) */
		sort?: string;
		/** Datetime in either `YYYY-MM-DD hh:mm:ss` or as a Unix timestamp in seconds to filter on all records with an equal or later `modified` timestamp */
		modified_since?: string;
		/** Comma-delimited set of fields to include in the response */
		fields?: Array<string>;
		/** Comma-delimited values expands the response with additional fields: `phase_tasks`, `phase_team` */
		expand?: string;
	};
	'phases.update': {
		/** The phase's ID */
		phase_id: number;
		/** Comma-delimited values expands the response with additional fields: `phase_tasks`, `phase_team` */
		expand?: string;
		/** The ID of the project to which this phase belongs */
		project_id: number;
		/** The name of the phase */
		name: string;
		/** Phase's color in hexadecimal (defaults to project color) */
		color?: string;
		/** Notes for this phase. Maximum 1,500 characters */
		notes?: string;
		/** The start date of this phase which is either manually set or calculated from the earliest milestone, allocation, or logged time within this phase */
		start_date: string;
		/** The end date of this phase which is either manually set or calculated from the latest milestone, allocation, or logged time within this phase */
		end_date: string;
		/** The budget amount for 'hours by phase' or 'fee by phase' project budgets */
		budget_total?: number;
		/** The default hourly rate for fee-based budgets, the request also accepts a decimal `number` */
		default_hourly_rate?: string | number;
		/** Is this phase billable? `0` = Billable, `1` = Non-billable */
		non_billable?: number;
		/** The status of the phase `0` = Draft, `1` = Tentative, `2` = Confirmed, `3` = Completed, `4` = Canceled. Draft phases can belong to a project of any status. Tentative phases must belong to tentative or confirmed projects. Confirmed, completed, and canceled phases must match their project's status */
		status?: number;
		/** (**Deprecated** - see `status`): Is this phase tentative? `1` = Yes, `0` = No */
		tentative?: number;
		/** Is this phase active or archived? `1` = Active, `0` = Archived */
		active?: number;
		/** Manages the composition and details of the phase team. */
		phase_team?: {
			/** Replaces the entire current phase team with the provided team. Using this will ignore `add` and `del` actions. Caution: This action removes all members not in the `set` list, along with their associated items. */
			set?: Array<{
				/** Unique identifier for a team member. */
				people_id: number;
				/** The ID of a role, if not provided, the person's project role will be used */
				role_id?: number;
				/** Hourly rate for the team member. This field is optional. */
				hourly_rate?: number;
			}>;
			/** Adds new team members to the phase. */
			add?: Array<{
				/** Unique identifier for a team member. */
				people_id: number;
				/** The ID of a role, if not provided, the person's project role will be used */
				role_id?: number;
				/** Hourly rate for the team member. This field is optional. */
				hourly_rate?: number;
			}>;
			/** Removes team members from the phase using their 'people_id'. Caution: Removing members will delete their associated items. */
			del?: Array<number>;
		};
	};
	'projectExpenses.create': {
		/** The name of the expense, must be unique for the project */
		name: string;
		/** The date of the expense */
		date: string;
		/** The cost of the expense as a decimal string */
		cost: string;
		/** The ID of the project this expense belongs to */
		project_id: number;
		/** The ID of the phase this expense belongs to */
		phase_id?: number;
		/** Whether this expense is billable. Only billable projects can have billable expenses. `1` = Billable, `0` = Non-billable */
		billable?: number;
		/** The markup percentage as a decimal string. Only billable expenses can be marked up */
		markup?: string;
		/** The type of markup applied. `0` = Percentage, `1` = Fixed amount */
		markup_type?: number;
	};
	'projectExpenses.delete': {
		/** The project expense's ID */
		project_expense_id: number;
	};
	'projectExpenses.get': {
		/** The project expense's ID */
		project_expense_id: number;
	};
	'projectExpenses.list': {
		/** A project ID to filter the response on */
		project_id?: number;
		/** The page number of the page of results to return, default `1` */
		page?: number | string;
		/** The number of items per page, max is `200` */
		perPage?: number;
		/** A field to sort the list values in the response, ascending (default), pre-fix `-` to apply descending. (Limited fields, varies per endpoint) */
		sort?: string;
		/** Comma-delimited set of fields to include in the response */
		fields?: Array<string>;
	};
	'projectExpenses.update': {
		/** The project expense's ID */
		project_expense_id: number;
		/** The name of the expense, must be unique for the project */
		name: string;
		/** The date of the expense */
		date: string;
		/** The cost of the expense as a decimal string */
		cost: string;
		/** The ID of the project this expense belongs to */
		project_id: number;
		/** The ID of the phase this expense belongs to */
		phase_id?: number;
		/** Whether this expense is billable. Only billable projects can have billable expenses. `1` = Billable, `0` = Non-billable */
		billable?: number;
		/** The markup percentage as a decimal string. Only billable expenses can be marked up */
		markup?: string;
		/** The type of markup applied. `0` = Percentage, `1` = Fixed amount */
		markup_type?: number;
	};
	'projectStages.create': {
		/** The name of the project stage, must be unique across all stages */
		name: string;
		/** A description of the project stage */
		description?: string;
		/** The project status associated with this stage `0` = Draft, `1` = Tentative, `2` = Confirmed, `3` = Completed, `4` = Canceled. Required to create a stage and cannot be changed later */
		project_status: number;
		/** Is this project stage active? `1` = Active, `0` = Archived */
		active?: number;
		/** The sort order for displaying project stages, defaults to `10` if not provided */
		sort_order?: number;
		/** Hex color for the project stage. Allowed values: `344765` (Grey blue, default for draft & canceled), `0B752E` (Green, default for confirmed), `BD4B00` (Orange, default for tentative), `2E5FE8` (Bright blue, default for complete), `9D1010` (Red). If `null` or omitted, the default color from the… */
		color?: string;
	};
	'projectStages.delete': {
		/** The project stage's ID */
		id: number;
	};
	'projectStages.get': {
		/** The project stage's ID */
		id: number;
		/** Comma-delimited values expands the response with additional fields: `project_count` */
		expand?: string;
	};
	'projectStages.list': {
		/** Filter only on `0` = non-active or `1` = active entities in the response */
		active?: number;
		/** The page number of the page of results to return, default `1` */
		page?: number | string;
		/** The number of items per page, max is `200` */
		perPage?: number;
		/** A field to sort the list values in the response, ascending (default), pre-fix `-` to apply descending. (Limited fields, varies per endpoint) */
		sort?: string;
		/** Comma-delimited set of fields to include in the response */
		fields?: Array<string>;
		/** Comma-delimited values expands the response with additional fields: `project_count` */
		expand?: string;
	};
	'projectStages.update': {
		/** The project stage's ID */
		id: number;
		/** The name of the project stage, must be unique across all stages */
		name: string;
		/** A description of the project stage */
		description?: string;
		/** The project status associated with this stage `0` = Draft, `1` = Tentative, `2` = Confirmed, `3` = Completed, `4` = Canceled. Required to create a stage and cannot be changed later */
		project_status: number;
		/** Is this project stage active? `1` = Active, `0` = Archived */
		active?: number;
		/** The sort order for displaying project stages, defaults to `10` if not provided */
		sort_order?: number;
		/** Hex color for the project stage. Allowed values: `344765` (Grey blue, default for draft & canceled), `0B752E` (Green, default for confirmed), `BD4B00` (Orange, default for tentative), `2E5FE8` (Bright blue, default for complete), `9D1010` (Red). If `null` or omitted, the default color from the… */
		color?: string;
	};
	'projectTasks.create': {
		/** The ID of the project the project task belongs to */
		project_id: number;
		/** The ID of the phase the project task belongs to; `0` indicates it does not belong to a phase */
		phase_id?: number;
		/** The name of the project task, an empty string is valid and is the default on the UI when a project task has not been chosen */
		task_name: string;
		/** `1` = Billable, `0` = Non-billable - Billable project tasks may not belong to non-billable projects or phases */
		billable?: number;
		/** The budget amount for 'hours by task' or 'fee by task' project budgets */
		budget?: number;
	};
	'projectTasks.delete': {
		/** The project tasks ID as described in the `task_meta_id` field */
		project_task_id: number;
	};
	'projectTasks.get': {
		/** The project tasks ID as described in the `task_meta_id` field */
		project_task_id: number;
	};
	'projectTasks.list': {
		/** A project ID to filter the response on */
		project_id?: number;
		/** Filter response on `1` = billable or `0` = non-billable entities */
		billable?: number;
		/** The page number of the page of results to return, default `1` */
		page?: number | string;
		/** The number of items per page, max is `200` */
		perPage?: number;
		/** A field to sort the list values in the response, ascending (default), pre-fix `-` to apply descending. (Limited fields, varies per endpoint) */
		sort?: string;
		/** Comma-delimited set of fields to include in the response */
		fields?: Array<string>;
	};
	'projectTasks.merge': {
		/** List of project task IDs as described by `task_meta_id` */
		task_meta_ids: Array<number>;
		/** The final name of the merged project task, an empty strings is valid. The final merged task will attempt to match existing names and if found merge into that `task_meta_id` */
		task_name: string;
		/** The final state of the merged project tasks; `1` = Billable, `0` = Non-billable */
		billable?: number;
	};
	'projectTasks.update': {
		/** The project tasks ID as described in the `task_meta_id` field */
		project_task_id: number;
		/** The ID of the project the project task belongs to */
		project_id: number;
		/** The ID of the phase the project task belongs to; `0` indicates it does not belong to a phase */
		phase_id?: number;
		/** The name of the project task, an empty string is valid and is the default on the UI when a project task has not been chosen */
		task_name: string;
		/** `1` = Billable, `0` = Non-billable - Billable project tasks may not belong to non-billable projects or phases */
		billable?: number;
		/** The budget amount for 'hours by task' or 'fee by task' project budgets */
		budget?: number;
	};
	'projectTemplates.get': {
		/** The project template's ID */
		project_template_id: number;
	};
	'projectTemplates.list': {
		/** The page number of the page of results to return, default `1` */
		page?: number | string;
		/** The number of items per page, max is `200` */
		perPage?: number;
		/** A field to sort the list values in the response, ascending (default), pre-fix `-` to apply descending. (Limited fields, varies per endpoint) */
		sort?: string;
		/** Comma-delimited set of fields to include in the response */
		fields?: Array<string>;
	};
	'projects.create': {
		/** The name of the project */
		name: string;
		/** An optional third-party identifier unique across all projects enforced using case-insensitive comparison */
		project_code?: string;
		/** The ID of the office this project belongs to. Changing the `office_id` moves this project to the new office, including all associated items, both historically and in the future. **Early access, available by request only** */
		office_id?: number;
		/** The ID of the project's client */
		client_id?: number;
		/** Project's color in hexadecimal */
		color?: string;
		/** Notes for this project. Maximum 1,500 characters */
		notes?: string;
		/** List of tags */
		tags?: Array<string>;
		/** Is there a project budget? `1` = Total hours, `2` = Total fee, `3` = Time & materials */
		budget_type?: number;
		/** The budget amount for Total hours or Total fee project budgets. Displays as `null` for Time & materials, Phase and Task budgets, also see `budget_priority` */
		budget_total?: number;
		/** (**Deprecated** - see `budget_priority`): Is the budget set per Phase? `1` = Yes, `0` = No */
		budget_per_phase?: number;
		/** Defines which level the budget will be determined from; `0` = Project, `1` = Phase, `2` = Task. For non-project levels, the total budget can be calculated from the sum of budgets in each Phase or Task */
		budget_priority?: number;
		/** The hourly rate applied to every person on the project team by using the 'Set same for everyone' billing rate option, for fee-based budgets. The request also accepts a decimal `number`. If `rate_card_id` is also set on the project, the rate card takes priority and this field is not used to… */
		default_hourly_rate?: string | number;
		/** Is this project billable? `0` = Billable, `1` = Non-billable */
		non_billable?: number;
		/** The status of the project `0` = Draft, `1` = Tentative, `2` = Confirmed, `3` = Completed, `4` = Canceled. If both `status` and `stage_id` are provided, `stage_id` takes precedence. If only `status` is provided, the first available stage for that status will be automatically selected. */
		status?: number;
		/** The ID of the project stage for this project. This field takes precedence over `status` when both are provided. If omitted, the first available stage related to the project's `status` will be used. */
		stage_id?: number;
		/** (**Deprecated** - see `status`): Is this project tentative? `1` = Yes, `0` = No */
		tentative?: number;
		/** Are members locked from adding project tasks (Only Project Managers can add to this list)? 1 = Yes, locked to project editors, 0 = No, anyone can add tasks */
		locked_task_list?: number;
		/** Is this project active or archived? `1` = Active, `0` = Archived */
		active?: number;
		/** The account ID of the project owner */
		project_manager?: number;
		/** Managers not assigned to the project team can edit this project. `1` = Yes, `0` = No */
		all_pms_schedule?: number;
		/** The start date of this project which is either manually set or calculated from the earliest phase, milestone, allocation, or logged time */
		start_date?: string;
		/** The end date of this project which is either manually set or calculated from the latest phase, milestone, allocation, or logged time */
		end_date?: string;
		/** `expand` field. The expenses assigned to this project */
		expenses?: Array<FloatProjectsProjectExpenseExpandedInput>;
		/** `expand` field. A list of the project tasks available in this project */
		project_tasks?: Array<FloatProjectsProjectTaskExpandedInput>;
		/** `expand` field. A list of phases on this project (`phase_id`, `name`, `color`, `budget`, `start_date`, `end_date`), the list may be empty */
		phases?: Array<FloatProjectsProjectPhaseExpandedInput>;
		/** `expand` field. A list of project-level team members by `people_id`, `role_id`, and `hourly_rate`. Only entries with `phase_id` = `0` are returned; for phase-specific roles and rates use `GET /phases?project_id=project_id` and add `expand=phase_team` */
		project_team?: Array<FloatProjectsProjectTeamMemberExpandedInput>;
		/** `expand` field. The ISO 4217 currency code assigned to this project. Only returned when using `expand=currency`. Can be set via POST and PATCH; the value must correspond to a `target_currency` in the company's currencies list */
		currency_code?: string;
		/** `expand` field. The exchange rate applied to this project's currency. Only returned when using `expand=currency`. If omitted on POST or PATCH, the default `fx_rate` from the matching currency record is used */
		fx_rate?: number;
		/** The ID of the [rate card](/api_reference#Rate_Cards) applied to this project. Only supported for fee-based budgets (`budget_type` = `2` or `3`). When set, it determines the bill rate for each project team member based on their role, taking priority over `default_hourly_rate` and any per-person… */
		rate_card_id?: number | null;
	};
	'projects.createFromTemplate': {
		/** The project template's ID */
		project_template_id: number;
		/** The name of the project. If omitted, the template name is used */
		name?: string;
		/** **Required.** A third-party identifier unique across all projects, enforced using case-insensitive comparison. Maximum length is 32 characters. Used to retrieve the created project via `GET /projects?project_code={project_code}` after the asynchronous create completes */
		project_code: string;
		/** The ID of the project's client. Overrides the template value when provided */
		client_id?: number;
		/** Project's color in hexadecimal. Overrides the template value when provided */
		color?: string;
		/** Notes for this project. Overrides the template value when provided. Maximum 1,500 characters */
		notes?: string;
		/** List of tags. Overrides the template value when provided */
		tags?: Array<string>;
		/** Is there a project budget? `1` = Total hours, `2` = Total fee, `3` = Time & materials. Overrides the template value when provided */
		budget_type?: number;
		/** The budget amount for Total hours or Total fee project budgets. Displays as `null` for Time & materials, Phase and Task budgets, also see `budget_priority`. Overrides the template value when provided */
		budget_total?: number;
		/** Defines which level the budget will be determined from; `0` = Project, `1` = Phase, `2` = Task. Overrides the template value when provided */
		budget_priority?: number;
		/** The hourly rate applied to every person on the project team by using the 'Set same for everyone' billing rate option, for fee-based budgets. The request also accepts a decimal `number`. If a `rate_card_id` is applied to the project (inherited from the template or set explicitly in this request),… */
		default_hourly_rate?: string | number;
		/** The ID of the [rate card](/api_reference#Rate_Cards) applied to this project. Only supported for fee-based budgets (`budget_type` = `2` or `3`). When set, it determines the bill rate for each project team member based on their role, taking priority over `default_hourly_rate` and any per-person… */
		rate_card_id?: number | null;
		/** Is this project billable? `0` = Billable, `1` = Non-billable. Overrides the template value when provided */
		non_billable?: number;
		/** The status of the project `0` = Draft, `1` = Tentative, `2` = Confirmed, `3` = Completed, `4` = Canceled. If both `status` and `stage_id` are provided, `stage_id` takes precedence. If only `status` is provided, the first available stage for that status will be automatically selected */
		status?: number;
		/** The ID of the project stage for this project. This field takes precedence over `status` when both are provided. If omitted, the first available stage related to the project's `status` will be used */
		stage_id?: number;
		/** Are members locked from adding project tasks (Only Project Managers can add to this list)? 1 = Yes, locked to project editors, 0 = No, anyone can add tasks */
		locked_task_list?: number;
		/** Is this project active or archived? `1` = Active, `0` = Archived */
		active?: number;
		/** The account ID of the project owner */
		project_manager?: number;
		/** Managers not assigned to the project team can edit this project. `1` = Yes, `0` = No */
		all_pms_schedule?: number;
		/** **Required.** The start date of the new project. Phases, milestones, expenses, and project tasks are scheduled relative to this date using each item's `parent_offset` and `duration` from the template */
		start_date: string;
		/** The end date of the new project. If omitted, calculated from `start_date` plus the template's `duration` */
		end_date?: string;
		/** The ISO 4217 currency code assigned to this project. The value must correspond to a `target_currency` in the company's currencies list. If provided, `fx_rate` is also required. See `expand=currency` on [projects](/api_reference#Projects) */
		currency_code?: string;
		/** The exchange rate applied to this project's currency. Required when `currency_code` is provided. Also accepts a decimal `number` */
		fx_rate?: string;
	};
	'projects.delete': {
		/** The project's ID */
		project_id: number;
	};
	'projects.get': {
		/** The project's ID */
		project_id: number;
		/** Comma-delimited values expands the response with additional fields: `expenses`, `phases`, `project_tasks`, `project_team`, `currency` */
		expand?: string;
	};
	'projects.list': {
		/** Case-insensitive, URL encoded match of a project code to filter the list response to a single project */
		project_code?: string;
		/** A client ID associated with projects to filter the response on */
		client_id?: number;
		/** Filter only on `0` = non-active or `1` = active entities in the response */
		active?: number;
		/** Filter response on `0` = billable or `1` = non-billable projects */
		non_billable?: number;
		/** Filter response on the `status` of a project */
		status?: number;
		/** Case-insensitive, URL encoded, exact text match of tag names to filter the response on. Comma-delimited values will return all matching records. */
		tag_name?: string;
		/** The page number of the page of results to return, default `1` */
		page?: number | string;
		/** The number of items per page, max is `200` */
		perPage?: number;
		/** A field to sort the list values in the response, ascending (default), pre-fix `-` to apply descending. (Limited fields, varies per endpoint) */
		sort?: string;
		/** Datetime in either `YYYY-MM-DD hh:mm:ss` or as a Unix timestamp in seconds to filter on all records with an equal or later `modified` timestamp */
		modified_since?: string;
		/** Comma-delimited set of fields to include in the response */
		fields?: Array<string>;
		/** Comma-delimited values expands the response with additional fields: `expenses`, `phases`, `project_tasks`, `project_team`, `currency` */
		expand?: string;
	};
	'projects.update': {
		/** The project's ID */
		project_id: number;
		/** Comma-delimited values expands the response with additional fields: `expenses`, `phases`, `project_tasks`, `project_team`, `currency` */
		expand?: string;
		/** The name of the project */
		name: string;
		/** An optional third-party identifier unique across all projects enforced using case-insensitive comparison */
		project_code?: string;
		/** The ID of the office this project belongs to. Changing the `office_id` moves this project to the new office, including all associated items, both historically and in the future. **Early access, available by request only** */
		office_id?: number;
		/** The ID of the project's client */
		client_id?: number;
		/** Project's color in hexadecimal */
		color?: string;
		/** Notes for this project. Maximum 1,500 characters */
		notes?: string;
		/** List of tags */
		tags?: Array<string>;
		/** Is there a project budget? `1` = Total hours, `2` = Total fee, `3` = Time & materials */
		budget_type?: number;
		/** The budget amount for Total hours or Total fee project budgets. Displays as `null` for Time & materials, Phase and Task budgets, also see `budget_priority` */
		budget_total?: number;
		/** (**Deprecated** - see `budget_priority`): Is the budget set per Phase? `1` = Yes, `0` = No */
		budget_per_phase?: number;
		/** Defines which level the budget will be determined from; `0` = Project, `1` = Phase, `2` = Task. For non-project levels, the total budget can be calculated from the sum of budgets in each Phase or Task */
		budget_priority?: number;
		/** The hourly rate applied to every person on the project team by using the 'Set same for everyone' billing rate option, for fee-based budgets. The request also accepts a decimal `number`. If `rate_card_id` is also set on the project, the rate card takes priority and this field is not used to… */
		default_hourly_rate?: string | number;
		/** Is this project billable? `0` = Billable, `1` = Non-billable */
		non_billable?: number;
		/** The status of the project `0` = Draft, `1` = Tentative, `2` = Confirmed, `3` = Completed, `4` = Canceled. If both `status` and `stage_id` are provided, `stage_id` takes precedence. If only `status` is provided, the first available stage for that status will be automatically selected. */
		status?: number;
		/** The ID of the project stage for this project. This field takes precedence over `status` when both are provided. If omitted, the first available stage related to the project's `status` will be used. */
		stage_id?: number;
		/** (**Deprecated** - see `status`): Is this project tentative? `1` = Yes, `0` = No */
		tentative?: number;
		/** Are members locked from adding project tasks (Only Project Managers can add to this list)? 1 = Yes, locked to project editors, 0 = No, anyone can add tasks */
		locked_task_list?: number;
		/** Is this project active or archived? `1` = Active, `0` = Archived */
		active?: number;
		/** The account ID of the project owner */
		project_manager?: number;
		/** Managers not assigned to the project team can edit this project. `1` = Yes, `0` = No */
		all_pms_schedule?: number;
		/** The start date of this project which is either manually set or calculated from the earliest phase, milestone, allocation, or logged time */
		start_date?: string;
		/** The end date of this project which is either manually set or calculated from the latest phase, milestone, allocation, or logged time */
		end_date?: string;
		/** `expand` field. The expenses assigned to this project */
		expenses?: Array<FloatProjectsProjectExpenseExpandedInput>;
		/** `expand` field. A list of the project tasks available in this project */
		project_tasks?: Array<FloatProjectsProjectTaskExpandedInput>;
		/** `expand` field. A list of phases on this project (`phase_id`, `name`, `color`, `budget`, `start_date`, `end_date`), the list may be empty */
		phases?: Array<FloatProjectsProjectPhaseExpandedInput>;
		/** Manages the composition and details of the project team. */
		project_team?: {
			/** Replaces the entire current project team with the provided team. Using this will ignore `add` and `del` actions. Caution: This action removes all members not in the `set` list, along with their associated items */
			set?: Array<{
				/** Unique identifier for a team member */
				people_id: number;
				/** The ID of a role */
				role_id?: number;
				/** Hourly rate for the team member. This field is optional. Cannot be set once the project has a `rate_card_id` applied — the rate card determines the rate for each role instead */
				hourly_rate?: number;
			}>;
			/** Adds new team members to the project */
			add?: Array<{
				/** Unique identifier for a team member */
				people_id: number;
				/** The ID of a role */
				role_id?: number;
				/** Hourly rate for the team member. This field is optional. Cannot be set once the project has a `rate_card_id` applied — the rate card determines the rate for each role instead */
				hourly_rate?: number;
			}>;
			/** Removes team members from the project using their 'people_id'. Caution: Removing members will delete their associated items */
			del?: Array<number>;
		};
		/** `expand` field. The ISO 4217 currency code assigned to this project. Only returned when using `expand=currency`. Can be set via POST and PATCH; the value must correspond to a `target_currency` in the company's currencies list */
		currency_code?: string;
		/** `expand` field. The exchange rate applied to this project's currency. Only returned when using `expand=currency`. If omitted on POST or PATCH, the default `fx_rate` from the matching currency record is used */
		fx_rate?: number;
		/** The ID of the [rate card](/api_reference#Rate_Cards) applied to this project. Only supported for fee-based budgets (`budget_type` = `2` or `3`). When set, it determines the bill rate for each project team member based on their role, taking priority over `default_hourly_rate` and any per-person… */
		rate_card_id?: number | null;
	};
	'publicHolidays.get': {
		/** The public holiday's ID */
		public_holiday_id: number;
		/** Returns all results in the given year in format YYYY. Default if omitted is the current year. Overridden by `start_date` and `end_date` parameters */
		year?: string;
		/** Start of date range in format YYYY-MM-DD. Must be used together with `end_date` */
		start_date?: string;
		/** End of date range in format YYYY-MM-DD. Must be used together with `start_date` */
		end_date?: string;
	};
	'publicHolidays.list': {
		/** Returns all results in the given year in format YYYY. Default if omitted is the current year. Overridden by `start_date` and `end_date` parameters */
		year?: string;
		/** Filter results by one or more specific region ID (comma separated) */
		region?: Array<number>;
		/** Start of date range in format YYYY-MM-DD. Must be used together with `end_date` */
		start_date?: string;
		/** End of date range in format YYYY-MM-DD. Must be used together with `start_date` */
		end_date?: string;
		/** The page number of the page of results to return, default `1` */
		page?: number | string;
		/** The number of items per page, max is `200` */
		perPage?: number;
	};
	'rateCards.create': {
		/** The name of the rate card, must be unique among rate cards with overlapping `client_ids` */
		name: string;
		/** The ISO 4217 currency code for this rate card. Defaults to the company's currency if omitted; if provided it must match a currency configured for the company. Cannot be changed once a project is using this rate card */
		currency_code?: string;
		/** Is this rate card active? `1` = Active, `0` = Inactive. Defaults to `1` */
		active?: number;
		/** The IDs of the clients this rate card is restricted to. An empty array makes the rate card available to all projects. Restricting a rate card to specific clients requires a Pro or Enterprise plan */
		client_ids?: Array<number>;
		/** `expand` field. The bill rates defined for each role on this rate card. Only returned when using `expand=roles`. On PATCH, sending this field replaces the full set of roles: role rates omitted from the array are removed, existing `role_id` values are updated, and new ones are added */
		roles?: Array<FloatRateCardsRateCardRoleInput>;
	};
	'rateCards.delete': {
		/** The rate card's ID */
		rate_card_id: number;
	};
	'rateCards.get': {
		/** The rate card's ID */
		rate_card_id: number;
		/** Comma-delimited values expands the response with additional fields: `roles`, `project_count` */
		expand?: string;
	};
	'rateCards.list': {
		/** Comma-delimited list of client IDs. Filters the response to rate cards restricted to any of the given clients */
		client_ids?: string;
		/** Filter the response to rate cards with this currency code */
		currency_code?: string;
		/** Filter response on `0` = inactive or `1` = active rate cards */
		active?: number;
		/** The page number of the page of results to return, default `1` */
		page?: number | string;
		/** The number of items per page, max is `200` */
		perPage?: number;
		/** Comma-delimited values expands the response with additional fields: `roles`, `project_count` */
		expand?: string;
	};
	'rateCards.update': {
		/** The rate card's ID */
		rate_card_id: number;
		/** Comma-delimited values expands the response with additional fields: `roles`, `project_count` */
		expand?: string;
		/** The name of the rate card, must be unique among rate cards with overlapping `client_ids` */
		name: string;
		/** The ISO 4217 currency code for this rate card. Defaults to the company's currency if omitted; if provided it must match a currency configured for the company. Cannot be changed once a project is using this rate card */
		currency_code?: string;
		/** Is this rate card active? `1` = Active, `0` = Inactive. Defaults to `1` */
		active?: number;
		/** The IDs of the clients this rate card is restricted to. An empty array makes the rate card available to all projects. Restricting a rate card to specific clients requires a Pro or Enterprise plan */
		client_ids?: Array<number>;
		/** `expand` field. The bill rates defined for each role on this rate card. Only returned when using `expand=roles`. On PATCH, sending this field replaces the full set of roles: role rates omitted from the array are removed, existing `role_id` values are updated, and new ones are added */
		roles?: Array<FloatRateCardsRateCardRoleInput>;
	};
	'reports.people.get': {
		/** **Required:** Start date of the report duration in the format YYYY-MM-DD. */
		start_date: string;
		/** **Required:** End date of the report duration in the format YYYY-MM-DD. */
		end_date: string;
		/** A people ID to filter the response on */
		people_id?: number;
	};
	'reports.projects.get': {
		/** **Required:** Start date of the report duration in the format YYYY-MM-DD. */
		start_date: string;
		/** **Required:** End date of the report duration in the format YYYY-MM-DD. */
		end_date: string;
		/** A project ID to filter the response on */
		project_id?: number;
	};
	'roles.create': {
		/** The name of the role */
		name: string;
		/** Default hourly rate applied to a fee-based project/phase team member using this role */
		default_hourly_rate?: string | number;
		/** `expand` field. List of cost rates applied to people with the role and the effective date when they apply from */
		cost_rate_history?: Array<FloatRolesCostRateInput>;
		/** `expand` field. List of all people by `people_id` that are currently assigned to the role */
		people_ids?: Array<number>;
		/** `expand` field. Count of all people currently assigned to the role */
		people_count?: number;
	};
	'roles.delete': {
		/** The role's ID */
		role_id: number;
	};
	'roles.get': {
		/** The role's ID */
		role_id: number;
		/** Comma-delimited values expands the response with additional fields: `cost_rate_history`, `people_ids`,`people_count` */
		expand?: string;
	};
	'roles.list': {
		/** The page number of the page of results to return, default `1` */
		page?: number | string;
		/** The number of items per page, max is `200` */
		perPage?: number;
		/** Comma-delimited values expands the response with additional fields: `cost_rate_history`, `people_ids`,`people_count` */
		expand?: string;
	};
	'roles.update': {
		/** The role's ID */
		role_id: number;
		/** Comma-delimited values expands the response with additional fields: `cost_rate_history`, `people_ids`,`people_count` */
		expand?: string;
		/** The name of the role */
		name?: string;
		/** Default hourly rate applied to a fee-based project/phase team member using this role */
		default_hourly_rate?: string | number;
		/** `expand` field. List of cost rates applied to people with the role and the effective date when they apply from */
		cost_rate_history?: Array<FloatRolesCostRateInput>;
		/** `expand` field. List of all people by `people_id` that are currently assigned to the role */
		people_ids?: Array<number>;
		/** `expand` field. Count of all people currently assigned to the role */
		people_count?: number;
	};
	'statuses.create': {
		/** The status type ID set in the UI, the default values are `1` = Home, `2` = Travel, `3` = Custom and `4` = Office */
		status_type_id: number;
		/** The ID of the person assigned to this status */
		people_id: number;
		/** The name used for a custom status (`status_type_id` = `3`), all other types show the name as null */
		status_name?: string;
		/** Start date of this status */
		start_date: string;
		/** End date of this status */
		end_date: string;
		/** Frequency that this status repeats. `0` = No repeat, `1` = Weekly, `2` = Monthly, `3` = Every two weeks, `4` = Every three weeks, `5` = Every six weeks, `6` = Every two months, `7` = Every three months, `8` = Every six months, `9` = Yearly */
		repeat_state?: number;
		/** Date that the repeating status will cease */
		repeat_end_date?: string;
	};
	'statuses.delete': {
		/** status id to delete */
		status_id: number;
	};
	'statuses.get': {
		/** The status's id */
		status_id: number;
	};
	'statuses.list': {
		/** A people ID to filter the response on */
		people_id?: number;
		/** Start of date range in format YYYY-MM-DD. Must be used together with `end_date` */
		start_date?: string;
		/** End of date range in format YYYY-MM-DD. Must be used together with `start_date` */
		end_date?: string;
		/** A status type ID to filter the response on */
		status_type_id?: number;
		/** The page number of the page of results to return, default `1` */
		page?: number | string;
		/** The number of items per page, max is `200` */
		perPage?: number;
		/** Comma-delimited set of fields to include in the response */
		fields?: Array<string>;
	};
	'statuses.update': {
		/** The status's id */
		status_id: number;
		/** The status type ID set in the UI, the default values are `1` = Home, `2` = Travel, `3` = Custom and `4` = Office */
		status_type_id?: number;
		/** The ID of the person assigned to this status */
		people_id?: number;
		/** The name used for a custom status (`status_type_id` = `3`), all other types show the name as null */
		status_name?: string;
		/** Start date of this status */
		start_date?: string;
		/** End date of this status */
		end_date?: string;
		/** Frequency that this status repeats. `0` = No repeat, `1` = Weekly, `2` = Monthly, `3` = Every two weeks, `4` = Every three weeks, `5` = Every six weeks, `6` = Every two months, `7` = Every three months, `8` = Every six months, `9` = Yearly */
		repeat_state?: number;
		/** Date that the repeating status will cease */
		repeat_end_date?: string;
	};
	'timeOffs.create': {
		/** The ID of this time off type */
		timeoff_type_id: number;
		/** Start date of this time off */
		start_date: string;
		/** End date of this time off */
		end_date: string;
		/** Start time of this time off in 24 hr format */
		start_time?: string;
		/** Number of hours per day for this time off. Not required when a full day. Time off hours always use two decimal places */
		hours?: number;
		/** Additional notes about the time off. Maximum 250 characters */
		timeoff_notes?: string;
		/** Frequency that this timeoff repeats. `0` = No repeat, `1` = Weekly, `2` = Monthly, `3` = Every two weeks, `4` = Every three weeks, `5` = Every six weeks, `6` = Every two months, `7` = Every three months, `8` = Every six months, `9` = Yearly */
		repeat_state?: number;
		/** Status of the time off. `1` = Tentative, `2` = Confirmed */
		status?: number;
		/** Date that the repeating time off will cease */
		repeat_end?: string;
		/** Is this time off for a full day? `1` = Yes, `0` = No */
		full_day?: number;
		/** List of people IDs assigned to this time off */
		people_ids: Array<number>;
	};
	'timeOffs.delete': {
		/** time off id to delete */
		timeoff_id: number;
	};
	'timeOffs.get': {
		/** The time off's ID */
		timeoff_id: number;
	};
	'timeOffs.list': {
		/** Start of date range in format YYYY-MM-DD. Must be used together with `end_date` */
		start_date?: string;
		/** End of date range in format YYYY-MM-DD. Must be used together with `start_date` */
		end_date?: string;
		/** Filter only on if timeoff is full day: `1` = Yes, `0` = No */
		full_day?: number;
		/** Filter on the Status of the time off: `1` = tentative, `2` = confirmed. */
		status?: number;
		/** Filter on the ID of the timeoff type */
		timeoff_type_id?: number;
		/** The page number of the page of results to return, default `1` */
		page?: number | string;
		/** The number of items per page, max is `200` */
		perPage?: number;
		/** A field to sort the list values in the response, ascending (default), pre-fix `-` to apply descending. (Limited fields, varies per endpoint) */
		sort?: string;
		/** Datetime in either `YYYY-MM-DD hh:mm:ss` or as a Unix timestamp in seconds to filter on all records with an equal or later `modified` timestamp */
		modified_since?: string;
		/** Comma-delimited set of fields to include in the response */
		fields?: Array<string>;
	};
	'timeOffs.update': {
		/** The time off's ID */
		timeoff_id: number;
		/** The ID of this time off type */
		timeoff_type_id?: number;
		/** Start date of this time off */
		start_date?: string;
		/** End date of this time off */
		end_date?: string;
		/** Start time of this time off in 24 hr format */
		start_time?: string;
		/** Number of hours per day for this time off. Not required when a full day. Time off hours always use two decimal places */
		hours?: number;
		/** Additional notes about the time off. Maximum 250 characters */
		timeoff_notes?: string;
		/** Frequency that this timeoff repeats. `0` = No repeat, `1` = Weekly, `2` = Monthly, `3` = Every two weeks, `4` = Every three weeks, `5` = Every six weeks, `6` = Every two months, `7` = Every three months, `8` = Every six months, `9` = Yearly */
		repeat_state?: number;
		/** Status of the time off. `1` = Tentative, `2` = Confirmed */
		status?: number;
		/** Date that the repeating time off will cease */
		repeat_end?: string;
		/** Is this time off for a full day? `1` = Yes, `0` = No */
		full_day?: number;
		/** List of people IDs assigned to this time off */
		people_ids?: Array<number>;
	};
	'timeoffTypes.create': {
		/** The name of this time off type. Note that the name "*" is reserved */
		timeoff_type_name: string;
		/** Time off type's color in hexadecimal */
		color?: string;
		/** Shows if the time off type is `1` = active or `0` = archived */
		active?: number;
	};
	'timeoffTypes.get': {
		/** The time off type's ID */
		timeoff_type_id: number;
	};
	'timeoffTypes.list': {
		/** Filter only on `0` = non-active or `1` = active entities in the response */
		active?: number;
		/** The page number of the page of results to return, default `1` */
		page?: number | string;
		/** The number of items per page, max is `200` */
		perPage?: number;
	};
	'timeoffTypes.update': {
		/** The time off type's ID */
		timeoff_type_id: number;
		/** The name of this time off type. Note that the name "*" is reserved */
		timeoff_type_name?: string;
		/** Time off type's color in hexadecimal */
		color?: string;
		/** Shows if the time off type is `1` = active or `0` = archived */
		active?: number;
	};
};

export type FloatOperationOutputs = {
	'accounts.get': FloatAccountsAccount;
	'accounts.list': {
		/** This page of results. */
		items: Array<FloatAccountsAccount>;
		/** Pass as page to read the next page; null on the last page. */
		nextCursor: string | null;
	};
	'allocations.create': FloatTasksTask;
	'allocations.delete': {
		/** Float accepted the call; it answered with no body. */
		success: true;
	};
	'allocations.get': FloatTasksTask;
	'allocations.list': {
		/** This page of results. */
		items: Array<FloatTasksTask>;
		/** Pass as page to read the next page; null on the last page. */
		nextCursor: string | null;
	};
	'allocations.update': FloatTasksTask;
	'clients.create': FloatClientsClient;
	'clients.delete': {
		/** Float accepted the call; it answered with no body. */
		success: true;
	};
	'clients.get': FloatClientsClient;
	'clients.list': {
		/** This page of results. */
		items: Array<FloatClientsClient>;
		/** Pass as page to read the next page; null on the last page. */
		nextCursor: string | null;
	};
	'clients.update': FloatClientsClient;
	'currencies.create': FloatCurrenciesCurrency;
	'currencies.delete': {
		/** Float accepted the call; it answered with no body. */
		success: true;
	};
	'currencies.get': FloatCurrenciesCurrency;
	'currencies.list': {
		/** This page of results. */
		items: Array<FloatCurrenciesCurrency>;
		/** Pass as page to read the next page; null on the last page. */
		nextCursor: string | null;
	};
	'currencies.update': FloatCurrenciesCurrency;
	'deleted.loggedTime.list': FloatDeletedDeletedLoggedTimeListResponse & {
		/** Whether Float indicates another page. */
		hasMore?: boolean | null;
	} & {
		/** Opaque cursor to continue the deletion log. */
		nextCursor?: string | null;
	};
	'deleted.tasks.list': FloatDeletedDeletedTasksListResponse & {
		/** Whether Float indicates another page. */
		hasMore?: boolean | null;
	} & {
		/** Opaque cursor to continue the deletion log. */
		nextCursor?: string | null;
	};
	'deleted.timeoffs.list': FloatDeletedDeletedTimeoffsListResponse & {
		/** Whether Float indicates another page. */
		hasMore?: boolean | null;
	} & {
		/** Opaque cursor to continue the deletion log. */
		nextCursor?: string | null;
	};
	'departments.create': FloatDepartmentsDepartment;
	'departments.delete': {
		/** Float accepted the call; it answered with no body. */
		success: true;
	};
	'departments.get': FloatDepartmentsDepartment;
	'departments.list': {
		/** This page of results. */
		items: Array<FloatDepartmentsDepartment>;
		/** Pass as page to read the next page; null on the last page. */
		nextCursor: string | null;
	};
	'departments.update': FloatDepartmentsDepartment;
	'holidays.create': FloatHolidaysHoliday;
	'holidays.delete': {
		/** Float accepted the call; it answered with no body. */
		success: true;
	};
	'holidays.get': FloatHolidaysHoliday;
	'holidays.list': {
		/** This page of results. */
		items: Array<FloatHolidaysHoliday>;
		/** Pass as page to read the next page; null on the last page. */
		nextCursor: string | null;
	};
	'holidays.update': FloatHolidaysHoliday;
	'loggedTime.create': Array<FloatLoggedtimeLoggedTime>;
	'loggedTime.delete': {
		/** Float accepted the call; it answered with no body. */
		success: true;
	};
	'loggedTime.get': FloatLoggedtimeLoggedTime;
	'loggedTime.list': {
		/** This page of results. */
		items: Array<FloatLoggedtimeLoggedTime>;
		/** Pass as page to read the next page; null on the last page. */
		nextCursor: string | null;
	};
	'loggedTime.update': FloatLoggedtimeLoggedTime;
	'milestones.create': FloatMilestonesMilestone;
	'milestones.delete': {
		/** Float accepted the call; it answered with no body. */
		success: true;
	};
	'milestones.get': FloatMilestonesMilestone;
	'milestones.list': {
		/** This page of results. */
		items: Array<FloatMilestonesMilestone>;
		/** Pass as page to read the next page; null on the last page. */
		nextCursor: string | null;
	};
	'milestones.update': FloatMilestonesMilestone;
	'people.create': FloatPeoplePerson;
	'people.delete': {
		/** Float accepted the call; it answered with no body. */
		success: true;
	};
	'people.get': FloatPeoplePerson;
	'people.list': {
		/** This page of results. */
		items: Array<FloatPeoplePerson>;
		/** Pass as page to read the next page; null on the last page. */
		nextCursor: string | null;
	};
	'people.update': FloatPeoplePerson;
	'phases.create': FloatPhasesPhase;
	'phases.delete': {
		/** Float accepted the call; it answered with no body. */
		success: true;
	};
	'phases.get': FloatPhasesPhase;
	'phases.list': {
		/** This page of results. */
		items: Array<FloatPhasesPhase>;
		/** Pass as page to read the next page; null on the last page. */
		nextCursor: string | null;
	};
	'phases.update': FloatPhasesPhase;
	'projectExpenses.create': FloatProjectExpensesProjectExpense;
	'projectExpenses.delete': {
		/** Float accepted the call; it answered with no body. */
		success: true;
	};
	'projectExpenses.get': FloatProjectExpensesProjectExpense;
	'projectExpenses.list': {
		/** This page of results. */
		items: Array<FloatProjectExpensesProjectExpense>;
		/** Pass as page to read the next page; null on the last page. */
		nextCursor: string | null;
	};
	'projectExpenses.update': FloatProjectExpensesProjectExpense;
	'projectStages.create': FloatProjectStagesProjectStage;
	'projectStages.delete': {
		/** Float accepted the call; it answered with no body. */
		success: true;
	};
	'projectStages.get': FloatProjectStagesProjectStage;
	'projectStages.list': {
		/** This page of results. */
		items: Array<FloatProjectStagesProjectStage>;
		/** Pass as page to read the next page; null on the last page. */
		nextCursor: string | null;
	};
	'projectStages.update': FloatProjectStagesProjectStage;
	'projectTasks.create': FloatProjectTasksProjectTask;
	'projectTasks.delete': {
		/** Float accepted the call; it answered with no body. */
		success: true;
	};
	'projectTasks.get': FloatProjectTasksProjectTask;
	'projectTasks.list': {
		/** This page of results. */
		items: Array<FloatProjectTasksProjectTask>;
		/** Pass as page to read the next page; null on the last page. */
		nextCursor: string | null;
	};
	'projectTasks.merge': FloatProjectTasksProjectTask;
	'projectTasks.update': FloatProjectTasksProjectTask;
	'projectTemplates.get': FloatProjectTemplatesProjectTemplate;
	'projectTemplates.list': {
		/** This page of results. */
		items: Array<FloatProjectTemplatesProjectTemplate>;
		/** Pass as page to read the next page; null on the last page. */
		nextCursor: string | null;
	};
	'projects.create': FloatProjectsProject;
	'projects.createFromTemplate': string;
	'projects.delete': {
		/** Float accepted the call; it answered with no body. */
		success: true;
	};
	'projects.get': FloatProjectsProject;
	'projects.list': {
		/** This page of results. */
		items: Array<FloatProjectsProject>;
		/** Pass as page to read the next page; null on the last page. */
		nextCursor: string | null;
	};
	'projects.update': FloatProjectsProject;
	'publicHolidays.get': FloatPublicholidaysPublicHoliday;
	'publicHolidays.list': {
		/** This page of results. */
		items: Array<FloatPublicholidaysPublicHoliday>;
		/** Pass as page to read the next page; null on the last page. */
		nextCursor: string | null;
	};
	'rateCards.create': FloatRateCardsRateCard;
	'rateCards.delete': {
		/** Float accepted the call; it answered with no body. */
		success: true;
	};
	'rateCards.get': FloatRateCardsRateCard;
	'rateCards.list': {
		/** This page of results. */
		items: Array<FloatRateCardsRateCard>;
		/** Pass as page to read the next page; null on the last page. */
		nextCursor: string | null;
	};
	'rateCards.update': FloatRateCardsRateCard;
	'reports.people.get': FloatReportsReportsListPeople;
	'reports.projects.get': FloatReportsReportsListProjects;
	'roles.create': FloatRolesRole;
	'roles.delete': {
		/** Float accepted the call; it answered with no body. */
		success: true;
	};
	'roles.get': FloatRolesRole;
	'roles.list': {
		/** This page of results. */
		items: Array<FloatRolesRole>;
		/** Pass as page to read the next page; null on the last page. */
		nextCursor: string | null;
	};
	'roles.update': FloatRolesRole;
	'statuses.create': FloatStatusesStatusArrayResponse;
	'statuses.delete': {
		/** Float accepted the call; it answered with no body. */
		success: true;
	};
	'statuses.get': FloatStatusesStatus;
	'statuses.list': {
		/** This page of results. */
		items: Array<FloatStatusesStatus>;
		/** Pass as page to read the next page; null on the last page. */
		nextCursor: string | null;
	};
	'statuses.update': FloatStatusesStatusArrayResponse;
	'timeOffs.create': FloatTimeoffsTimeoff;
	'timeOffs.delete': {
		/** Float accepted the call; it answered with no body. */
		success: true;
	};
	'timeOffs.get': FloatTimeoffsTimeoff;
	'timeOffs.list': {
		/** This page of results. */
		items: Array<FloatTimeoffsTimeoff>;
		/** Pass as page to read the next page; null on the last page. */
		nextCursor: string | null;
	};
	'timeOffs.update': FloatTimeoffsTimeoff;
	'timeoffTypes.create': FloatTimeofftypesTimeoffType;
	'timeoffTypes.get': FloatTimeofftypesTimeoffType;
	'timeoffTypes.list': {
		/** This page of results. */
		items: Array<FloatTimeofftypesTimeoffType>;
		/** Pass as page to read the next page; null on the last page. */
		nextCursor: string | null;
	};
	'timeoffTypes.update': FloatTimeofftypesTimeoffType;
};
