// Generated with endpoints/operation-types.ts from Leapsome's OpenAPI spec:
// one entry per operation in leapsome-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { leapsomeSchemaEntry } from './openapi-schema';
import { createLeapsomeOperation as op } from './operations';

export const leapsomeEndpointsNested = {
	absences: {
		list: op('absences.list'),
	},
	accessRoles: {
		list: op('accessRoles.list'),
	},
	api: {
		getInfo: op('api.getInfo'),
	},
	documentCategories: {
		list: op('documentCategories.list'),
	},
	documents: {
		upload: op('documents.upload'),
	},
	employees: {
		list: op('employees.list'),
		updateAccessRoles: op('employees.updateAccessRoles'),
	},
	employments: {
		list: op('employments.list'),
	},
	feedback: {
		createInstant: op('feedback.createInstant'),
		createPraise: op('feedback.createPraise'),
		createPrivateNote: op('feedback.createPrivateNote'),
		list: op('feedback.list'),
	},
	goalComments: {
		list: op('goalComments.list'),
	},
	goalTags: {
		list: op('goalTags.list'),
	},
	goals: {
		get: op('goals.get'),
		list: op('goals.list'),
	},
	initiatives: {
		update: op('initiatives.update'),
	},
	keyResults: {
		update: op('keyResults.update'),
	},
	payrollCycles: {
		list: op('payrollCycles.list'),
	},
	payrollParticipants: {
		list: op('payrollParticipants.list'),
	},
	recruitingApplicationNotes: {
		create: op('recruitingApplicationNotes.create'),
	},
	recruitingApplications: {
		archive: op('recruitingApplications.archive'),
		create: op('recruitingApplications.create'),
		get: op('recruitingApplications.get'),
		list: op('recruitingApplications.list'),
		move: op('recruitingApplications.move'),
		uploadResume: op('recruitingApplications.uploadResume'),
	},
	recruitingArchiveReasons: {
		list: op('recruitingArchiveReasons.list'),
	},
	recruitingCandidates: {
		get: op('recruitingCandidates.get'),
		list: op('recruitingCandidates.list'),
		update: op('recruitingCandidates.update'),
	},
	recruitingJobs: {
		get: op('recruitingJobs.get'),
		list: op('recruitingJobs.list'),
	},
	recruitingSources: {
		list: op('recruitingSources.list'),
	},
	recruitingStages: {
		list: op('recruitingStages.list'),
	},
	reviewCycles: {
		get: op('reviewCycles.get'),
		list: op('reviewCycles.list'),
	},
	reviewParticipants: {
		getOverview: op('reviewParticipants.getOverview'),
		list: op('reviewParticipants.list'),
	},
	surveyComments: {
		list: op('surveyComments.list'),
	},
	surveyResponses: {
		list: op('surveyResponses.list'),
	},
	surveys: {
		list: op('surveys.list'),
	},
	timePunches: {
		create: op('timePunches.create'),
	},
	timesheets: {
		list: op('timesheets.list'),
	},
	workLocations: {
		list: op('workLocations.list'),
	},
} as const;

export const leapsomeEndpointSchemas = {
	'absences.list': leapsomeSchemaEntry('absences.list'),
	'accessRoles.list': leapsomeSchemaEntry('accessRoles.list'),
	'api.getInfo': leapsomeSchemaEntry('api.getInfo'),
	'documentCategories.list': leapsomeSchemaEntry('documentCategories.list'),
	'documents.upload': leapsomeSchemaEntry('documents.upload'),
	'employees.list': leapsomeSchemaEntry('employees.list'),
	'employees.updateAccessRoles': leapsomeSchemaEntry(
		'employees.updateAccessRoles',
	),
	'employments.list': leapsomeSchemaEntry('employments.list'),
	'feedback.createInstant': leapsomeSchemaEntry('feedback.createInstant'),
	'feedback.createPraise': leapsomeSchemaEntry('feedback.createPraise'),
	'feedback.createPrivateNote': leapsomeSchemaEntry(
		'feedback.createPrivateNote',
	),
	'feedback.list': leapsomeSchemaEntry('feedback.list'),
	'goalComments.list': leapsomeSchemaEntry('goalComments.list'),
	'goalTags.list': leapsomeSchemaEntry('goalTags.list'),
	'goals.get': leapsomeSchemaEntry('goals.get'),
	'goals.list': leapsomeSchemaEntry('goals.list'),
	'initiatives.update': leapsomeSchemaEntry('initiatives.update'),
	'keyResults.update': leapsomeSchemaEntry('keyResults.update'),
	'payrollCycles.list': leapsomeSchemaEntry('payrollCycles.list'),
	'payrollParticipants.list': leapsomeSchemaEntry('payrollParticipants.list'),
	'recruitingApplicationNotes.create': leapsomeSchemaEntry(
		'recruitingApplicationNotes.create',
	),
	'recruitingApplications.archive': leapsomeSchemaEntry(
		'recruitingApplications.archive',
	),
	'recruitingApplications.create': leapsomeSchemaEntry(
		'recruitingApplications.create',
	),
	'recruitingApplications.get': leapsomeSchemaEntry(
		'recruitingApplications.get',
	),
	'recruitingApplications.list': leapsomeSchemaEntry(
		'recruitingApplications.list',
	),
	'recruitingApplications.move': leapsomeSchemaEntry(
		'recruitingApplications.move',
	),
	'recruitingApplications.uploadResume': leapsomeSchemaEntry(
		'recruitingApplications.uploadResume',
	),
	'recruitingArchiveReasons.list': leapsomeSchemaEntry(
		'recruitingArchiveReasons.list',
	),
	'recruitingCandidates.get': leapsomeSchemaEntry('recruitingCandidates.get'),
	'recruitingCandidates.list': leapsomeSchemaEntry('recruitingCandidates.list'),
	'recruitingCandidates.update': leapsomeSchemaEntry(
		'recruitingCandidates.update',
	),
	'recruitingJobs.get': leapsomeSchemaEntry('recruitingJobs.get'),
	'recruitingJobs.list': leapsomeSchemaEntry('recruitingJobs.list'),
	'recruitingSources.list': leapsomeSchemaEntry('recruitingSources.list'),
	'recruitingStages.list': leapsomeSchemaEntry('recruitingStages.list'),
	'reviewCycles.get': leapsomeSchemaEntry('reviewCycles.get'),
	'reviewCycles.list': leapsomeSchemaEntry('reviewCycles.list'),
	'reviewParticipants.getOverview': leapsomeSchemaEntry(
		'reviewParticipants.getOverview',
	),
	'reviewParticipants.list': leapsomeSchemaEntry('reviewParticipants.list'),
	'surveyComments.list': leapsomeSchemaEntry('surveyComments.list'),
	'surveyResponses.list': leapsomeSchemaEntry('surveyResponses.list'),
	'surveys.list': leapsomeSchemaEntry('surveys.list'),
	'timePunches.create': leapsomeSchemaEntry('timePunches.create'),
	'timesheets.list': leapsomeSchemaEntry('timesheets.list'),
	'workLocations.list': leapsomeSchemaEntry('workLocations.list'),
} satisfies RequiredPluginEndpointSchemas<typeof leapsomeEndpointsNested>;

export const leapsomeEndpointMeta = {
	'absences.list': {
		riskLevel: 'read',
		description:
			'Get a paginated list of absences in your Leapsome instance. You can filter by date range, status, and user. Requires admin permissions for absence management.',
	},
	'accessRoles.list': {
		riskLevel: 'read',
		description:
			'Get a list of all access roles for the account. Returns role details including name, scope type, and system default information. Requires the standard Super Admin access role; for API tokens, assign that role to the API key.',
	},
	'api.getInfo': {
		riskLevel: 'read',
		description: 'Api info from the connected Leapsome workspace.',
	},
	'documentCategories.list': {
		riskLevel: 'read',
		description:
			'List all active user document categories for the team. Use the returned category IDs when uploading documents via the upload endpoint.',
	},
	'documents.upload': {
		riskLevel: 'destructive',
		description:
			"Upload a document to a user's profile in a single request. Send the file as multipart/form-data along with the target category. The backend handles storage and confirmation automatically. Maximum file size: 25 MB.",
	},
	'employees.list': {
		riskLevel: 'read',
		description:
			'Get a paginated list of employees with optional filtering by email, Leapsome ID, displayed name, or status. Returns basic employee information including teams, departments, and custom attributes. Field-level visibility follows the read-access configuration of the attribute for the calling token. Access is evaluated from the access roles assigned to the API key (e.g. the Super Admin or Admin system roles, or custom roles) plus the organisation-wide ("everyone") read defaults; user-scoped custom roles apply only to the users within their scope. Because an API token is not tied to a specific user, relationship-based roles (e.g. Manager) and self-scoped access never apply.',
	},
	'employees.updateAccessRoles': {
		riskLevel: 'destructive',
		description:
			'Update the secondary access roles and user-specific access scope for one employee. Primary access roles cannot be updated through this endpoint. For roles with `userScopeType` set to `userSpecific`, provide a matching `accessRoleCustomConfigurations` entry. The public API only supports `include.users` in user-specific access scope configurations. Requires the standard Super Admin access role; for API tokens, assign that role to the API key.',
	},
	'employments.list': {
		riskLevel: 'read',
		description:
			"Get a paginated list of effective-dated employments. An employment is a snapshot of an employee's position; a new record is returned each time that position changes (title, employment type, base salary, currency, salary frequency, or FLSA code), anchored at the employee's start date. Records are reconstructed from the employee's change history. Pagination counts employment records (not employees), so a single employee may span multiple records across pages. Field-level visibility follows the read-access configuration of the underlying attribute for the calling token. Access is evaluated from the access roles assigned to the API key (e.g. the Super Admin or Admin system roles, or unrestricted custom roles) plus the organisation-wide (\"everyone\") read defaults. Relationship-based roles (e.g. Manager) and user-scoped custom roles never apply, because a token is not tied to a user. The compensation object and FLSA code are only populated when one of the applicable roles can read those attributes; segmentation likewise only splits on changes the token is allowed to see. The anchor record's effectiveAt is the employee's hiring date and is returned as null (with an id suffixed \"-start\") when the token cannot read the hiring date attribute.",
	},
	'feedback.createInstant': {
		riskLevel: 'destructive',
		description:
			'Create instant feedback for a user. By default only visible to the receiver. Requires the instant feedback permission.',
	},
	'feedback.createPraise': {
		riskLevel: 'destructive',
		description:
			'Create a new praise item. Requires the instant feedback praise permission. Returns the ID of the created feedback.',
	},
	'feedback.createPrivateNote': {
		riskLevel: 'write',
		description:
			'Create a private note about a user. Private notes are only visible to the sender and cannot be seen by the receiver or anyone else.',
	},
	'feedback.list': {
		riskLevel: 'read',
		description:
			'Get a paginated list of instant feedback and praise items. Supports filtering by type (praise or instantFeedback), sender, and receiver.',
	},
	'goalComments.list': {
		riskLevel: 'read',
		description:
			'Get list of comments for a goal from the connected Leapsome workspace.',
	},
	'goalTags.list': {
		riskLevel: 'read',
		description: 'Get list of goal tags from the connected Leapsome workspace.',
	},
	'goals.get': {
		riskLevel: 'read',
		description: 'Get goal details from the connected Leapsome workspace.',
	},
	'goals.list': {
		riskLevel: 'read',
		description:
			'Setting multiple filters will result in a subset of goals that satisfy *all* constraints. All filters except for `search` accept comma-separated values.',
	},
	'initiatives.update': {
		riskLevel: 'write',
		description: 'Update initiative from the connected Leapsome workspace.',
	},
	'keyResults.update': {
		riskLevel: 'write',
		description: 'Update key result from the connected Leapsome workspace.',
	},
	'payrollCycles.list': {
		riskLevel: 'read',
		description:
			'Get a paginated list of payroll cycles with optional filtering by name or status. Returns payroll cycle details including dates, status, and compensation configuration. Requires permission to manage payroll policies.',
	},
	'payrollParticipants.list': {
		riskLevel: 'read',
		description:
			'Get participants for a specific payroll cycle with optional filtering by username (email) or employee ID. Requires permission to manage payroll policies.',
	},
	'recruitingApplicationNotes.create': {
		riskLevel: 'destructive',
		description:
			'The note is visible to the hiring team. HTML is sanitized. Requires manage all candidates.',
	},
	'recruitingApplications.archive': {
		riskLevel: 'destructive',
		description:
			'Archives an application as rejected (`rejectedByOrganization`) or withdrawn (`rejectedByCandidate`), with a reason from `/recruiting/archive-reasons`. Candidate emails from automations, such as rejection emails, are skipped unless `notifyCandidate` is true. Only open applications can be archived. Requires manage all candidates.',
	},
	'recruitingApplications.create': {
		riskLevel: 'destructive',
		description:
			'Adds an application to a published job. The candidate with the same email is reused, otherwise a candidate is created. Send JSON, or multipart/form-data with an optional `resume` file (PDF, DOC or DOCX, max 25 MB). Candidate emails from automations are skipped unless `notifyCandidate` is true. When the email belongs to an existing candidate, the stored name is kept. Without `stageId`, the application starts in the job\'s first open stage. Requires manage all candidates ("Add candidates" alone is not enough, as in the app). The action is recorded as done by the user who created the API key, together with the key\'s name. A key keeps working after its creator leaves the company; delete the key in the integration settings to stop it. Writes to a candidate who is anonymized or whose erasure is running are refused with 400.',
	},
	'recruitingApplications.get': {
		riskLevel: 'read',
		description: 'Get an application from the connected Leapsome workspace.',
	},
	'recruitingApplications.list': {
		riskLevel: 'read',
		description:
			"Newest first, including hired and archived applications, and applications on archived jobs (they stay part of the candidate's history). Applications on confidential jobs are never returned. Requires view all candidates or manage all candidates.",
	},
	'recruitingApplications.move': {
		riskLevel: 'destructive',
		description:
			'Moves an active application to a stage of its job. Moving to the Hired stage marks it as hired; this does not create the employee. Use archive for rejected and withdrawn outcomes. Candidate emails from automations are skipped unless `notifyCandidate` is true. Requires manage all candidates.',
	},
	'recruitingApplications.uploadResume': {
		riskLevel: 'destructive',
		description:
			'Adds a CV to an application that has none, also an archived one. An existing CV is never replaced. Requires manage all candidates.',
	},
	'recruitingArchiveReasons.list': {
		riskLevel: 'read',
		description:
			'Active rejection reasons (`rejectedByOrganization`) and withdrawal reasons (`rejectedByCandidate`), to use when archiving an application.',
	},
	'recruitingCandidates.get': {
		riskLevel: 'read',
		description: 'Get a candidate from the connected Leapsome workspace.',
	},
	'recruitingCandidates.list': {
		riskLevel: 'read',
		description:
			'Send `email`, `updatedAfter` or both. The email is a case-insensitive exact match and returns the live record only. `updatedAfter` alone returns every changed candidate, newest first, also agency duplicates that applications point to. Only candidates with at least one application on a non-confidential job are returned. Requires view all candidates or manage all candidates.',
	},
	'recruitingCandidates.update': {
		riskLevel: 'destructive',
		description:
			'Omitted fields stay unchanged; send at least one field. An empty string clears any field except first and last name; for the earliest start date, null clears it too. Values equal to the stored ones are accepted and return the unchanged candidate. Other fields, such as email, are ignored. LinkedIn URLs must use http or https. An agency duplicate (a `candidateId` that applications can name) is updated through the candidate it was merged into, and the response is that candidate. Requires manage all candidates.',
	},
	'recruitingJobs.get': {
		riskLevel: 'read',
		description: 'Get a recruiting job from the connected Leapsome workspace.',
	},
	'recruitingJobs.list': {
		riskLevel: 'read',
		description:
			"List recruiting jobs, newest first. Archived jobs are left out unless `status=archived`, or unless `updatedAfter` is sent without a status, so a sync also learns that a job was archived. Confidential jobs are never listed. A key without view all jobs sees only published jobs, as the app's job picker for adding candidates shows. Requires one of these rights on the API key's access roles: view all jobs, view all candidates or manage all candidates. Rights for assigned jobs only do not apply to API keys, because a key is not on any hiring team.",
	},
	'recruitingSources.list': {
		riskLevel: 'read',
		description:
			'The active sources to use as `sourceId` when adding a candidate.',
	},
	'recruitingStages.list': {
		riskLevel: 'read',
		description:
			'Stages in pipeline order. Use the category to find a stage by meaning (for example the first `lead` stage), and the id to move an application.',
	},
	'reviewCycles.get': {
		riskLevel: 'read',
		description: 'Provides details of a specific review cycle.',
	},
	'reviewCycles.list': {
		riskLevel: 'read',
		description:
			'Get a paginated list of all review cycles or templates in your Leapsome instance.',
	},
	'reviewParticipants.getOverview': {
		riskLevel: 'read',
		description:
			'Provides answers of all reviewers for a specific reviewee, if admins have access to these.',
	},
	'reviewParticipants.list': {
		riskLevel: 'read',
		description: 'Provides a paginated list of cycle participants.',
	},
	'surveyComments.list': {
		riskLevel: 'read',
		description:
			'Get the comments of a survey, one item per comment. The data and the anonymity rules are the same as in the Comments export of the survey insights: - Comments marked as hidden are left out. - The anonymity threshold applies to comments only when the survey applies it to comments. - For anonymous surveys, the respondent and the answer time are never returned. `roundDate` follows the same rule as on the responses endpoint. `commenterTeam` shows one team of the respondent only when enough people of that team answered in the round. Otherwise it is null. - `demographics` is only returned when the survey is not anonymous or its raw data export is enabled. Requires the surveys permission "Access all surveys" on an access role assigned to the API key.',
	},
	'surveyResponses.list': {
		riskLevel: 'read',
		description:
			'Get the individual answers of a survey, one item per answer to one question. The data and the anonymity rules are the same as in the List export of the survey insights: - Rounds with fewer respondents than the survey\'s anonymity threshold are left out. - For anonymous surveys, the respondent and the answer time are never returned. `roundDate` is the start of the round. Only for surveys that run per employee with the raw data export enabled is it the day of the answer, without the time, as in the export. - `demographics` is only returned when the survey is not anonymous or its raw data export is enabled. Custom attributes are limited to single select, multi select and yes/no attributes. - Comment text is not part of this endpoint. Use the comments endpoint. Requires the surveys permission "Access all surveys" on an access role assigned to the API key.',
	},
	'surveys.list': {
		riskLevel: 'read',
		description:
			'Get a paginated list of the account\'s surveys with their rounds and participation. Removed surveys are not included. Requires the surveys permission "Access all surveys" on an access role assigned to the API key.',
	},
	'timePunches.create': {
		riskLevel: 'destructive',
		description:
			'Records a physical punch from a terminal that may not know whether the employee is arriving or leaving; the server decides. `direction` (`in` or `out`) is optional: without it the punch toggles, clocking in an employee who is clocked out and clocking out one who is clocked in. Every resolved punch returns 200 with `punch.result` `clockedIn`, `clockedOut` or `ignored`, and is stored even when ignored, so do not resend it as a new punch. `punch.notices` explains the decision with a stable `code`: - `DUPLICATE_PUNCH`: within 60 seconds of the previous punch or clock-in/clock-out, from any source. Nothing is applied; for a punch without `direction`, `details.possibleAction` names what a toggle would have done. - `DIRECTION_CONFLICT`: `in` while already clocked in. - `MISSING_CLOCK_IN`: `out` without a clock-in. - `STALE_SESSION_CLOSED`: see below. - `POLICY_REJECTED`: a clock-in refused by a business rule, such as a locked timesheet, the minimum break, the daily hour limit, or an employee without an assigned policy. - `TIMESHEET_ENTRY_NOT_SAVED`: the clock-out is recorded but its timesheet entry was not saved; `details.retryable` says whether a retry of the same `eventId` can complete the save. An entry overlapping time already recorded for the day is not retryable; correct the day in the timesheet editor. A session open for 16 hours or more counts as stale. Before the punch is resolved, the session is closed at its latest recorded action, its recorded blocks are saved, and the day is marked "Missing clock-out" for the employee or an admin to enter the real end in the timesheet editor. The punch then clocks the employee in, or is ignored when its `direction` is `out`. Clock-outs save their blocks as an unsubmitted entry in the applicable open timesheet, rounded to the nearest minute. `punch.timestamp` and every block in the response are rounded the same way, so they match what the timesheet shows. Retrying an `eventId` returns its original result, even after later punches. Use a new `eventId` for each physical punch and reuse it only when retrying that same punch. `clientTimestamp` is any ISO 8601 instant with an offset (UTC with `Z` recommended); `timezone` is the IANA time zone of the punch location and defaults to the team\'s timezone. `clientTimestamp` may be up to 24 hours old; punches older than the latest recorded action (including ignored punches), or more than 2 minutes ahead of the server, are rejected. The integration server\'s IP is not evaluated against employee IP restrictions.',
	},
	'timesheets.list': {
		riskLevel: 'read',
		description:
			'Get a paginated list of timesheets with optional filtering by username (email) or employee ID. Returns timesheet details including status, dates, and work hour calculations. Requires permission to manage time tracking policies.',
	},
	'workLocations.list': {
		riskLevel: 'read',
		description:
			'Get a paginated list of work locations with optional filtering by ID, name, or status. Returns full work location details including address information.',
	},
} as const satisfies RequiredPluginEndpointMeta<typeof leapsomeEndpointsNested>;
