// Generated from Gem's OpenAPI spec (https://api.gem.com/,
// fetched 2026-12-12); gem-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every declared field optional and nullable. Zod preserves additional
// response fields at runtime. Regenerate rather than edit.

import type { FileInput } from 'corsair/http';

export type GemJsonValue =
	| null
	| boolean
	| number
	| string
	| GemJsonValue[]
	| { [key: string]: GemJsonValue | undefined };

export const GEM_OPERATION_IDS = [
	'applications.get',
	'applications.list',
	'applications.move',
	'applications.update',
	'atsCandidates.addEmail',
	'atsCandidates.addNote',
	'atsCandidates.create',
	'atsCandidates.get',
	'atsCandidates.list',
	'atsCandidates.update',
	'atsUsers.disable',
	'atsUsers.enable',
	'atsUsers.get',
	'atsUsers.list',
	'boardApplications.submit',
	'boardDepartments.get',
	'boardDepartments.list',
	'boardJobPosts.get',
	'boardJobPosts.list',
	'boardOffices.get',
	'boardOffices.list',
	'candidateEvents.create',
	'candidateEvents.delete',
	'candidateEvents.get',
	'candidateNotes.list',
	'candidateResumes.list',
	'candidateResumes.upload',
	'candidates.create',
	'candidates.delete',
	'candidates.get',
	'candidates.list',
	'candidates.update',
	'customFieldOptions.create',
	'customFieldOptions.get',
	'customFieldOptions.list',
	'customFieldOptions.update',
	'customFields.create',
	'customFields.get',
	'customFields.list',
	'customFields.update',
	'dataExports.getLatest',
	'hiringTeams.addMembers',
	'hiringTeams.replaceMembers',
	'jobPosts.list',
	'jobStages.get',
	'jobStages.list',
	'jobStages.listForJob',
	'jobs.create',
	'jobs.get',
	'jobs.list',
	'jobs.update',
	'notes.create',
	'notes.delete',
	'notes.get',
	'offers.get',
	'offers.list',
	'offices.list',
	'openings.createMany',
	'openings.get',
	'openings.list',
	'openings.update',
	'projectFieldOptions.assign',
	'projectFieldOptions.create',
	'projectFieldOptions.get',
	'projectFieldOptions.list',
	'projectFieldOptions.listAssignments',
	'projectFieldOptions.update',
	'projectFields.create',
	'projectFields.get',
	'projectFields.list',
	'projectFields.update',
	'projectMemberships.addMany',
	'projectMemberships.deleteMany',
	'projectMemberships.list',
	'projectMemberships.listChanges',
	'projects.create',
	'projects.get',
	'projects.list',
	'projects.update',
	'scheduledInterviews.create',
	'scheduledInterviews.delete',
	'scheduledInterviews.get',
	'scheduledInterviews.list',
	'scheduledInterviews.listForApplication',
	'scheduledInterviews.update',
	'scorecards.create',
	'scorecards.get',
	'scorecards.list',
	'sequences.get',
	'sequences.list',
	'sources.get',
	'sources.list',
	'users.list',
] as const;

export type GemOperationId = (typeof GEM_OPERATION_IDS)[number];

export type GemAtsApplicationAttachmentInput = {
	filename: string;
	type: 'resume';
	/** base64 encoded string of the file content */
	content: string;
	content_type:
		| 'application/pdf'
		| 'application/msword'
		| 'application/vnd.openxmlformats-officedocument.wordprocessingml.document';
};

export type GemAtsApplicationCreateArgsInput = {
	job_id: string;
	initial_stage_id?: string;
	source_id?: string;
	recruiter?: GemAtsUserIdentifierInput;
	coordinator?: GemAtsUserIdentifierInput;
	sourcer?: GemAtsUserIdentifierInput;
	attachments?: Array<GemAtsApplicationAttachmentInput>;
};

export type GemAtsCreateJobOpeningItemInput = {
	/** Custom field updates. Each item identifies a field by its public `id` (or `name_key`) and supplies a string `value` coerced from the field's type. Use `unit` for CURRENCY/CURRENCY_RANGE; pass range values as `"min,max"`; pass MULTI_SELECT as a comma-separated list of option names. Set… */
	custom_fields?: Array<GemAtsCustomFieldInput>;
	opening_id: string | null;
};

export type GemAtsCustomFieldInput = {
	identifier: string;
	value: string;
	unit?: string;
	delete_value?: string;
};

export type GemAtsEmailAddressInput = {
	type?: 'personal';
	value?: string;
	is_primary?: boolean;
};

export type GemAtsEmailAddressCreateArgsInput = {
	type?: 'personal';
	value?: string;
};

export type GemAtsInterviewerUpdateArgsInput = {
	user_id?: string;
	email?: string;
	response_status?: 'needs_action' | 'declined' | 'tentative' | 'accepted';
};

export type GemAtsPhoneNumberInput = {
	type?: 'mobile';
	value?: string;
};

export type GemAtsSocialMediaAddressInput = {
	value?: string;
};

export type GemAtsUserIdentifierInput = {
	user_id?: string;
	email?: string;
};

export type GemAtsUserUpdateArgsInput = {
	user_id?: string;
	email?: string;
};

export type GemAtsHiringTeamMemberInputInput = {
	/** Identifier of the user to assign to this role. */
	user_id: string;
};

export type GemCrmCustomFieldCandidateMembershipUpdateInput = {
	custom_field_id: string;
	/** Contains the new value of the custom field. When `value_type` is `text`, `value` is a string. When `value_type` is `date`, `value` is a string of format `yyyy-mm-dd`. When `value_type` is `single_select`, `value` is a string of the selected option id. When `value_type` is `multi_select`, `value`… */
	value: GemJsonValue | null;
};

export type GemCrmDueDateInput = {
	date?: string;
	user_id?: string;
	note?: string | null;
};

export type GemCrmEducationInfoInput = {
	school?: string | null;
	parsed_university?: string | null;
	parsed_school?: string | null;
	start_date?: string | null;
	end_date?: string | null;
	field_of_study?: string | null;
	parsed_major_1?: string | null;
	parsed_major_2?: string | null;
	degree?: string | null;
};

export type GemCrmEmailInput = {
	email_address?: string;
	is_primary?: boolean;
};

export type GemCrmWorkInfoInput = {
	company?: string | null;
	title?: string | null;
	work_start_date?: string | null;
	work_end_date?: string | null;
	is_current?: boolean | null;
};

export type GemAtsApplication = {
	id?: string | null;
	candidate_id?: string | null;
	applied_at?: string | null;
	rejected_at?: string | null;
	last_activity_at?: string | null;
	source?: GemAtsApplicationSource | null;
	credited_to?: GemAtsUserLite | null;
	rejection_reason?: GemAtsRejectionReason | null;
	rejection_notes?: string | null;
	jobs?: Array<GemAtsJobLite> | null;
	job_post_id?: string | null;
	status?: string | null;
	current_stage?: GemAtsJobStageLite | null;
	deleted_at?: string | null;
	recruiter?: GemAtsUserLiteSchemaWithBackwardsCompatibleFields | null;
	coordinator?: GemAtsUserLiteSchemaWithBackwardsCompatibleFields | null;
	sourcer?: GemAtsUserLiteSchemaWithBackwardsCompatibleFields | null;
	custom_fields?: Record<string, GemJsonValue> | null;
	answers?: Array<{
		question?: string | null;
		answer?: (string | Array<string>) | null;
	}> | null;
};

export type GemAtsApplicationSource = {
	id?: string | null;
	public_name?: string | null;
};

export type GemAtsCandidate = {
	first_name?: string | null;
	last_name?: string | null;
	company?: string | null;
	title?: string | null;
	attachments?: Array<GemAtsFile> | null;
	phone_numbers?: Array<GemAtsPhoneNumber> | null;
	email_addresses?: Array<GemAtsEmailAddress> | null;
	social_media_addresses?: Array<GemAtsSocialMediaAddress> | null;
	tags?: Array<string> | null;
	educations?: Array<GemAtsEducation> | null;
	employments?: Array<GemAtsWork> | null;
	linked_user_ids?: Array<string> | null;
	id?: string | null;
	created_at?: string | null;
	updated_at?: string | null;
	last_activity?: string | null;
	is_private?: boolean | null;
	applications?: Array<GemAtsApplication> | null;
	application_ids?: Array<string> | null;
	deleted_at?: string | null;
	custom_fields?: Record<string, GemJsonValue> | null;
};

export type GemAtsCreatedScheduledInterview = {
	id?: string | null;
	application_id?: string | null;
	candidate_id?: string | null;
	external_event_id?: string | null;
	start?: {
		date_time?: string | null;
	} | null;
	end?: {
		date_time?: string | null;
	} | null;
	location?: string | null;
	video_conferencing_url?: string | null;
	status?: string | null;
	created_at?: string | null;
	updated_at?: string | null;
	interview?: GemAtsInterviewDefinitionLite | null;
	interview_kit?: GemAtsInterviewKit | null;
	organizer?: GemAtsUserLite | null;
	interviewers?: Array<GemAtsInterviewer> | null;
	job_stage_interview_item_id?: string | null;
	deleted_at?: string | null;
	success?: string | null;
};

export type GemAtsCreatedScorecard = {
	id?: string | null;
	updated_at?: string | null;
	created_at?: string | null;
	deleted_at?: string | null;
	interview_id?: string | null;
	interview?: string | null;
	interview_step?: GemAtsScheduledInterviewLite | null;
	candidate_id?: string | null;
	application_id?: string | null;
	interviewed_at?: string | null;
	submitted_by?: GemAtsUserLite | null;
	interviewer?: GemAtsUserLite | null;
	submitted_at?: string | null;
	overall_recommendation?: string | null;
	/** HTML-formatted string, e.g. `<p>Great Candidate</p>` */
	overall_feedback?: string | null;
	questions?: Array<{
		id?: string | null;
		question?: string | null;
		answer?: (string | Array<string>) | null;
		type?: string | null;
		options?: Array<{
			id?: string | null;
			value?: string | null;
		}> | null;
	}> | null;
	success?: string | null;
};

export type GemAtsDepartment = {
	id?: string | null;
	name?: string | null;
	parent_id?: string | null;
	child_ids?: Array<string> | null;
	parent_department_external_id?: string | null;
	child_department_external_ids?: Array<string> | null;
	deleted_at?: string | null;
};

export type GemAtsDepartmentLite = {
	id?: string | null;
	name?: string | null;
};

export type GemAtsEducation = {
	id?: string | null;
	school_name?: string | null;
	degree?: string | null;
	discipline?: string | null;
	start_date?: string | null;
	end_date?: string | null;
};

export type GemAtsEmail = {
	id?: string | null;
	created_at?: string | null;
	subject?: string | null;
	body?: string | null;
	to?: string | null;
	from?: string | null;
	cc?: Array<string> | null;
	user?: GemAtsUserLite | null;
};

export type GemAtsEmailAddress = {
	type?: string | null;
	value?: string | null;
	is_primary?: boolean | null;
};

export type GemAtsFile = {
	filename?: string | null;
	url?: string | null;
	type?: string | null;
	created_at?: string | null;
};

export type GemAtsInterviewDefinition = {
	id?: string | null;
	name?: string | null;
	schedulable?: boolean | null;
	estimated_minutes?: number | null;
	default_interviewer_users?: Array<GemAtsUserLite> | null;
	interview_kit?: GemAtsInterviewKit | null;
	deleted_at?: string | null;
	job_stage_interview_item_id?: string | null;
};

export type GemAtsInterviewDefinitionLite = {
	id?: string | null;
	name?: string | null;
};

export type GemAtsInterviewKit = {
	id?: string | null;
	scorecard_template_id?: string | null;
	content?: string | null;
	questions?: Array<GemAtsInterviewKitQuestion> | null;
};

export type GemAtsInterviewKitQuestion = {
	id?: string | null;
	question?: string | null;
	/** The type of answer expected for this question */
	type?: string | null;
	/** Available options for single_select and multi_select question types. Archived options are not returned. Null for other types. */
	options?: Array<{
		/** The unique identifier for the option */
		id?: string | null;
		/** The display value for the option */
		value?: string | null;
	}> | null;
	/** Whether the question is required */
	required?: boolean | null;
};

export type GemAtsInterviewer = {
	id?: string | null;
	name?: string | null;
	email?: string | null;
	employee_id?: string | null;
	response_status?: string | null;
	scorecard_id?: string | null;
};

export type GemAtsJob = {
	/** Identifier for the job. */
	id?: string | null;
	/** Human-readable job title. */
	name?: string | null;
	/** Customer-supplied requisition identifier. Unique per team. */
	requisition_id?: string | null;
	/** If true, the job is hidden from users without confidential-jobs access. */
	confidential?: boolean | null;
	/** Lifecycle state of the job. Jobs created via POST always land in `draft`. */
	status?: string | null;
	/** ISO-8601 timestamp of when the job was created. */
	created_at?: string | null;
	/** ISO-8601 timestamp of when the job was opened. Null while the job is still in `draft`. */
	opened_at?: string | null;
	/** ISO-8601 timestamp of when the job was closed. Null unless the job is `closed`. */
	closed_at?: string | null;
	/** ISO-8601 timestamp of the most recent update to the job. */
	updated_at?: string | null;
	/** Whether this row represents a job template. Always false for jobs returned from non-template endpoints. */
	is_template?: boolean | null;
	/** Departments associated with the job. Currently always 0 or 1 entries. */
	departments?: Array<GemAtsDepartment> | null;
	/** Offices (locations) associated with the job. */
	offices?: Array<GemAtsLocation> | null;
	/** How employees work at the job's location. */
	location_type?: string | null;
	/** Employment classification for the job. */
	employment_type?: string | null;
	/** Free-form team-configured custom fields. Keys are custom-field names; values depend on the field type (string, number, boolean, date, array of strings, etc). */
	custom_fields?: Record<string, GemJsonValue> | null;
	/** Hiring team members on the job, grouped by role. Populated from the source template's hiring team during job creation. */
	hiring_team?: GemAtsJobHiringTeam | null;
	/** ISO-8601 timestamp of when the job was soft-deleted, or null. */
	deleted_at?: string | null;
	/** Compensation tiers. Each entry has a `type` (BASE_PAY, BONUS, EQUITY, SIGNING_BONUS), a `value_type` (NUMBER or RANGE), and either a scalar or two-element [min, max] value. `currency_code` and `interval` apply to most types; `unit` is meaningful only for BONUS and EQUITY. */
	compensation?: Array<{
		type?: string | null;
		value_type?: string | null;
		/** The value of the compensation. For range values, the first number is the minimum and the second number is the maximum. */
		value?: (number | Array<number>) | null;
		currency_code?: string | null;
		interval?: string | null;
		/** Only meaningful when type is BONUS or EQUITY. For bonus: PERCENTAGE or CURRENCY. For equity: RSUS, UNITS, OPTIONS, etc. */
		unit?: string | null;
	}> | null;
	/** Openings attached to the job. Created via the `number_of_openings` and `opening_ids` arguments on POST. */
	openings?: Array<GemAtsOpeningLite> | null;
};

export type GemAtsJobHiringTeam = {
	hiring_managers?: Array<GemAtsUserLite> | null;
	recruiters?: Array<GemAtsUserLite> | null;
	coordinators?: Array<GemAtsUserLite> | null;
	sourcers?: Array<GemAtsUserLite> | null;
};

export type GemAtsJobLite = {
	/** Identifier for the job. */
	id?: string | null;
	/** Human-readable job title. */
	name?: string | null;
};

export type GemAtsJobPostResponse = {
	id?: string | null;
	title?: string | null;
	active?: boolean | null;
	live?: boolean | null;
	listed?: boolean | null;
	internal?: boolean | null;
	external?: boolean | null;
	first_published_at?: string | null;
	job_id?: string | null;
	content?: string | null;
	internal_content?: string | null;
	created_at?: string | null;
	updated_at?: string | null;
	deleted_at?: string | null;
};

export type GemAtsJobStage = {
	id?: string | null;
	name?: string | null;
	created_at?: string | null;
	updated_at?: string | null;
	active?: boolean | null;
	job_id?: string | null;
	priority?: number | null;
	interviews?: Array<GemAtsInterviewDefinition> | null;
	deleted_at?: string | null;
};

export type GemAtsJobStageLite = {
	id?: string | null;
	name?: string | null;
};

export type GemAtsLocation = {
	id?: string | null;
	name?: string | null;
	location?: GemAtsLocationName | null;
	parent_id?: string | null;
	child_ids?: Array<string> | null;
	parent_office_external_id?: string | null;
	child_office_external_ids?: Array<string> | null;
	deleted_at?: string | null;
};

export type GemAtsLocationLite = {
	id?: string | null;
	name?: string | null;
	location?: GemAtsLocationName | null;
};

export type GemAtsLocationName = {
	/** The location, pulled from a combination of City and Country (and Remote too, if relevant). */
	name?: string | null;
};

export type GemAtsMessage = {
	message?: string | null;
};

export type GemAtsNote = {
	id?: string | null;
	created_at?: string | null;
	body?: string | null;
	user?: GemAtsUserLite | null;
	private?: boolean | null;
	visibility?: string | null;
};

export type GemAtsOffer = {
	id?: string | null;
	application_id?: string | null;
	department?: GemAtsDepartmentLite | null;
	office?: GemAtsLocationLite | null;
	job_id?: string | null;
	hiring_managers?: Array<GemAtsUserLite> | null;
	candidate_id?: string | null;
	opening?: GemAtsOpeningLite | null;
	created_at?: string | null;
	updated_at?: string | null;
	sent_at?: string | null;
	/** The candidate's start date on the offer as a date-time string. */
	starts_at?: string | null;
	status?: string | null;
	compensation?: Array<{
		type?: string | null;
		value_type?: string | null;
		/** The value of the compensation. For range values, the first number is the minimum and the second number is the maximum. */
		value?: (number | Array<number>) | null;
		currency_code?: string | null;
		interval?: string | null;
		/** Only meaningful when type is BONUS or EQUITY. For bonus: PERCENTAGE or CURRENCY. For equity: RSUS, UNITS, OPTIONS, etc. */
		unit?: string | null;
	}> | null;
	custom_fields?: Record<string, GemJsonValue> | null;
	deleted_at?: string | null;
};

export type GemAtsOpening = {
	id?: string | null;
	name?: string | null;
	opening_id?: string | null;
	status?: string | null;
	confidential?: boolean | null;
	created_at?: string | null;
	updated_at?: string | null;
	opened_at?: string | null;
	closed_at?: string | null;
	application_id?: GemJsonValue | null;
	deleted_at?: string | null;
	target_hire_date?: string | null;
	target_start_date?: string | null;
	custom_fields?: Record<string, GemJsonValue> | null;
	jobs?: Array<GemAtsJobLite> | null;
	compensation?: Array<{
		type?: string | null;
		value_type?: string | null;
		/** The value of the compensation. For range values, the first number is the minimum and the second number is the maximum. */
		value?: (number | Array<number>) | null;
		currency_code?: string | null;
		interval?: string | null;
		/** Only meaningful when type is BONUS or EQUITY. For bonus: PERCENTAGE or CURRENCY. For equity: RSUS, UNITS, OPTIONS, etc. */
		unit?: string | null;
	}> | null;
};

export type GemAtsOpeningLite = {
	id?: string | null;
	name?: string | null;
	opening_id?: string | null;
	status?: string | null;
	confidential?: boolean | null;
	created_at?: string | null;
	updated_at?: string | null;
	opened_at?: string | null;
	closed_at?: string | null;
	application_id?: GemJsonValue | null;
	deleted_at?: string | null;
	target_hire_date?: string | null;
	target_start_date?: string | null;
	custom_fields?: Record<string, GemJsonValue> | null;
};

export type GemAtsPhoneNumber = {
	type?: string | null;
	value?: string | null;
};

export type GemAtsRejectionReason = {
	id?: string | null;
	name?: string | null;
	type?: GemAtsRejectionReasonType | null;
};

export type GemAtsRejectionReasonType = {
	id?: string | null;
	name?: string | null;
};

export type GemAtsScheduledInterview = {
	id?: string | null;
	application_id?: string | null;
	candidate_id?: string | null;
	external_event_id?: string | null;
	start?: {
		date_time?: string | null;
	} | null;
	end?: {
		date_time?: string | null;
	} | null;
	location?: string | null;
	video_conferencing_url?: string | null;
	status?: string | null;
	created_at?: string | null;
	updated_at?: string | null;
	interview?: GemAtsInterviewDefinitionLite | null;
	interview_kit?: GemAtsInterviewKit | null;
	organizer?: GemAtsUserLite | null;
	interviewers?: Array<GemAtsInterviewer> | null;
	job_stage_interview_item_id?: string | null;
	deleted_at?: string | null;
};

export type GemAtsScheduledInterviewLite = {
	id?: string | null;
	name?: string | null;
};

export type GemAtsScorecard = {
	id?: string | null;
	updated_at?: string | null;
	created_at?: string | null;
	deleted_at?: string | null;
	interview_id?: string | null;
	interview?: string | null;
	interview_step?: GemAtsScheduledInterviewLite | null;
	candidate_id?: string | null;
	application_id?: string | null;
	interviewed_at?: string | null;
	submitted_by?: GemAtsUserLite | null;
	interviewer?: GemAtsUserLite | null;
	submitted_at?: string | null;
	overall_recommendation?: string | null;
	/** HTML-formatted string, e.g. `<p>Great Candidate</p>` */
	overall_feedback?: string | null;
	questions?: Array<{
		id?: string | null;
		question?: string | null;
		answer?: (string | Array<string>) | null;
		type?: string | null;
		options?: Array<{
			id?: string | null;
			value?: string | null;
		}> | null;
	}> | null;
};

export type GemAtsSocialMediaAddress = {
	value?: string | null;
};

export type GemAtsSource = {
	/** The unique identifier for the source. */
	id?: string | null;
	/** The name of the source. */
	name?: string | null;
	/** The category of the source. */
	type?: GemAtsSourceType | null;
	/** The date and time at which the source was last updated. */
	updated_at?: string | null;
	/** Whether the source is active. */
	is_active?: boolean | null;
};

export type GemAtsSourceType = {
	/** ID of the source type. */
	id?: string | null;
	/** Display name of the source type. */
	name?: string | null;
};

export type GemAtsUser = {
	id?: string | null;
	name?: string | null;
	first_name?: string | null;
	last_name?: string | null;
	employee_id?: string | null;
	primary_email_address?: string | null;
	updated_at?: string | null;
	created_at?: string | null;
	disabled?: boolean | null;
	site_admin?: boolean | null;
	emails?: Array<string> | null;
	linked_candidate_ids?: Array<string> | null;
	offices?: Array<GemAtsLocation> | null;
	departments?: Array<GemAtsDepartment> | null;
	deleted_at?: string | null;
};

export type GemAtsUserLite = {
	id?: string | null;
	name?: string | null;
	first_name?: string | null;
	last_name?: string | null;
	employee_id?: string | null;
};

export type GemAtsUserLiteSchemaWithBackwardsCompatibleFields = {
	id?: string | null;
	name?: string | null;
	first_name?: string | null;
	last_name?: string | null;
	employee_id?: string | null;
	/** Deprecated: use `id` instead. */
	user_id?: string | null;
	/** Deprecated */
	email?: string | null;
};

export type GemAtsWork = {
	id?: string | null;
	company_name?: string | null;
	title?: string | null;
	start_date?: string | null;
	end_date?: string | null;
};

export type GemBoardApplicationResponse = {
	/** The ID of the candidate who submitted the application. */
	candidate_id?: string | null;
	/** The ID of the created or updated application. */
	application_id?: string | null;
};

export type GemBoardDemographicQuestionsResponse = {
	/** The header for the demographic questions section. */
	header?: string | null;
	/** The list of demographic questions. */
	questions?: Array<GemBoardDemographicSurveyQuestionResponse> | null;
};

export type GemBoardDemographicSurveyQuestionResponse = {
	/** The unique identifier for this demographic question. */
	id?: string | null;
	/** The question text displayed to the applicant. */
	label?: string | null;
	/** The question description displayed to the applicant. */
	description?: string | null;
	/** The input type of the answer expected (e.g. `multi_value_single_select`, `multi_value_multi_select`). */
	type?: GemJsonValue | null;
	/** The list of selectable answer options for this question. Empty for text-block questions (`type: input_hidden`), which are instructional content and not answerable. */
	answer_options?: GemJsonValue | null;
};

export type GemBoardDepartment = {
	/** The unique identifier for the department. */
	id?: string | null;
	/** The name of the department as defined upon creation. */
	name?: string | null;
	/** The id of the parent department if one exists, otherwise null. */
	parent_id?: string | null;
	/** The ids of any child departments if they exist, otherwise blank. */
	child_ids?: Array<string> | null;
};

export type GemBoardDepartmentListResponse = {
	departments?: Array<GemBoardDepartmentWithJobs> | null;
};

export type GemBoardDepartmentWithJobs = {
	/** The unique identifier for the department. */
	id?: string | null;
	/** The name of the department as defined upon creation. */
	name?: string | null;
	/** The id of the parent department if one exists, otherwise null. */
	parent_id?: string | null;
	/** The ids of any child departments if they exist, otherwise blank. */
	child_ids?: Array<string> | null;
	/** The published job posts belonging to this department. Each entry is a slim view (id, title, location, updated_at, absolute_url). */
	jobs?: Array<GemBoardJobInDepartment> | null;
};

export type GemBoardJobInDepartment = {
	/** The unique identifier for this job post. */
	id?: string | null;
	/** The job title. */
	title?: string | null;
	/** The date and time when the job post was last updated. */
	updated_at?: string | null;
	/** The direct link to the job post on the auto-generated job board. */
	absolute_url?: string | null;
	/** Information regarding the location of the job. */
	location?: GemBoardLocationName | null;
};

export type GemBoardJobPostDetailResponse = {
	/** The unique identifier for this job post, automatically generated when the job was created. */
	id?: string | null;
	/** The job title as defined in the job post's Title field. */
	title?: string | null;
	/** The date and time when the job was originally posted. */
	first_published_at?: string | null;
	/** The unique identifier for the underlying job (not typically exposed to applicants). */
	internal_job_id?: string | null;
	/** The text included in the job post's 'Job description' field, including HTML tags. If either the External job post intro or External job post outro options are toggled to ON, this also includes the text from those fields. */
	content?: string | null;
	/** The same as content, but excluding HTML tags. */
	content_plain?: string | null;
	/** The date and time when the job was originally created. */
	created_at?: string | null;
	/** The date and time when the job was last updated. */
	updated_at?: string | null;
	/** An array of data regarding the department. */
	departments?: Array<GemBoardDepartment> | null;
	/** An array of data regarding the office details for the job. */
	offices?: Array<GemBoardLocation> | null;
	/** The direct link to the job post on the auto-generated job board. */
	absolute_url?: string | null;
	/** Information regarding the location of the job. */
	location?: GemBoardLocationName | null;
	/** The Location type as defined upon creation. Possible values are 'in_office', 'hybrid' or 'remote'. */
	location_type?: string | null;
	/** The Employment type as defined upon creation. Possible values are 'contract', 'full_time', 'intern', 'part_time' or 'temporary'. */
	employment_type?: string | null;
	/** The unique identifier for this job, as defined when the job was created (either auto-generated or specified by the user). */
	requisition_id?: string | null;
	/** The list of application form questions for this job post. Only included when questions=true. */
	questions?: Array<GemBoardJobPostQuestionResponse> | null;
	/** The demographic questions for this job post, or null if none apply. Only included when questions=true. */
	demographic_questions?:
		| (
				| GemBoardDemographicQuestionsResponse
				| Record<string, GemJsonValue>
				| null
		  )
		| null;
};

export type GemBoardJobPostQuestionResponse = {
	/** The question text displayed to the applicant. */
	label?: string | null;
	/** Whether an answer to this question is required. */
	required?: boolean | null;
	/** The list of input fields the applicant must submit for this question. Each entry has a `name` (the form field name to use when posting an application), a `type` (input type), and—for select-type questions—a `values` array of `{value, label}` options. */
	fields?: GemJsonValue | null;
};

export type GemBoardJobPostResponse = {
	/** The unique identifier for this job post, automatically generated when the job was created. */
	id?: string | null;
	/** The job title as defined in the job post's Title field. */
	title?: string | null;
	/** The date and time when the job was originally posted. */
	first_published_at?: string | null;
	/** The unique identifier for the underlying job (not typically exposed to applicants). */
	internal_job_id?: string | null;
	/** The text included in the job post's 'Job description' field, including HTML tags. If either the External job post intro or External job post outro options are toggled to ON, this also includes the text from those fields. */
	content?: string | null;
	/** The same as content, but excluding HTML tags. */
	content_plain?: string | null;
	/** The date and time when the job was originally created. */
	created_at?: string | null;
	/** The date and time when the job was last updated. */
	updated_at?: string | null;
	/** An array of data regarding the department. */
	departments?: Array<GemBoardDepartment> | null;
	/** An array of data regarding the office details for the job. */
	offices?: Array<GemBoardLocation> | null;
	/** The direct link to the job post on the auto-generated job board. */
	absolute_url?: string | null;
	/** Information regarding the location of the job. */
	location?: GemBoardLocationName | null;
	/** The Location type as defined upon creation. Possible values are 'in_office', 'hybrid' or 'remote'. */
	location_type?: string | null;
	/** The Employment type as defined upon creation. Possible values are 'contract', 'full_time', 'intern', 'part_time' or 'temporary'. */
	employment_type?: string | null;
	/** The unique identifier for this job, as defined when the job was created (either auto-generated or specified by the user). */
	requisition_id?: string | null;
};

export type GemBoardLocation = {
	/** The unique identifier for the office, automatically generated when the location was created. */
	id?: string | null;
	/** The name of the office as defined in the 'Display name' field when the location was created. */
	name?: string | null;
	/** Information regarding the location of the office. */
	location?: GemBoardLocationName | null;
	/** The automatically-generated id of the parent office if one exists, otherwise null. */
	parent_id?: string | null;
	/** The automatically-generated ids of any child offices if they exist, otherwise blank. */
	child_ids?: Array<string> | null;
	/** The external id of the parent office if one exists. Only populated when data is imported from Greenhouse; otherwise, the value is null. */
	parent_office_external_id?: string | null;
	/** The external ids of any child offices if they exist. Only populated when data is imported from Greenhouse; otherwise, the value is an empty array. */
	child_office_external_ids?: Array<string> | null;
	/** The date and time at which the office was deleted. Only populated when data is imported from Greenhouse. */
	deleted_at?: string | null;
};

export type GemBoardLocationName = {
	/** The location, pulled from a combination of City and Country (and Remote too, if relevant). */
	name?: string | null;
};

export type GemBoardOfficeListResponse = {
	offices?: Array<GemBoardOfficeWithDepartments> | null;
};

export type GemBoardOfficeWithDepartments = {
	/** The unique identifier for the office, automatically generated when the location was created. */
	id?: string | null;
	/** The name of the office as defined in the 'Display name' field when the location was created. */
	name?: string | null;
	/** Information regarding the location of the office. */
	location?: GemBoardLocationName | null;
	/** The automatically-generated id of the parent office if one exists, otherwise null. */
	parent_id?: string | null;
	/** The automatically-generated ids of any child offices if they exist, otherwise blank. */
	child_ids?: Array<string> | null;
	/** The external id of the parent office if one exists. Only populated when data is imported from Greenhouse; otherwise, the value is null. */
	parent_office_external_id?: string | null;
	/** The external ids of any child offices if they exist. Only populated when data is imported from Greenhouse; otherwise, the value is an empty array. */
	child_office_external_ids?: Array<string> | null;
	/** The date and time at which the office was deleted. Only populated when data is imported from Greenhouse. */
	deleted_at?: string | null;
	/** Departments that have at least one published job post at this office. Each department carries the slim job posts at this office under it. */
	departments?: Array<GemBoardDepartmentWithJobs> | null;
};

export type GemCrmCandidate = {
	id?: string | null;
	created_at?: number | null;
	created_by?: string | null;
	last_updated_at?: number | null;
	candidate_greenhouse_id?: string | null;
	first_name?: string | null;
	last_name?: string | null;
	nickname?: string | null;
	weblink?: GemJsonValue | null;
	emails?: Array<GemCrmEmail> | null;
	phone_number?: string | null;
	location?: string | null;
	linked_in_handle?: string | null;
	profiles?: Array<GemCrmProfile> | null;
	company?: string | null;
	title?: string | null;
	school?: string | null;
	education_info?: Array<GemCrmEducationInfo> | null;
	work_info?: Array<GemCrmWorkInfo> | null;
	/** Custom fields containing the associated values for the candidate. */
	custom_fields?: Array<GemCrmCustomFieldCandidateMembership> | null;
	due_date?: (Record<string, GemJsonValue> | null | GemCrmDueDate) | null;
	/** Containing the ids of the projects the candidate is in. */
	project_ids?: Array<string> | null;
	sourced_from?: string | null;
	gem_source?: string | null;
};

export type GemCrmCandidateEvent = {
	id?: string | null;
	candidate_id?: string | null;
	timestamp?: number | null;
	user_id?: string | null;
	on_behalf_of_user_id?: string | null;
	project_id?: string | null;
	sequence_id?: string | null;
	type?: string | null;
	subtype?: string | null;
	contact_medium?: string | null;
	reply_status?: string | null;
};

export type GemCrmCustomField = {
	id?: string | null;
	created_at?: number | null;
	name?: string | null;
	/** When `value_type` is `text`, `value` is a string. When `value_type` is `date`, `value` is a string of format `yyyy-mm-dd`. When `value_type` is `single_select`, `value` is a string of an option value. When `value_type` is `multi_select`, `value` is an array of strings of option values. */
	value_type?: string | null;
	/** Custom fields under `team` scope apply to all candidates. Custom fields under `project` scope apply to candidates in a specific project. */
	scope?: string | null;
	/** If the custom field has `project` scope, this is the project ID that its associated with. */
	project_id?: string | null;
	/** `hidden` custom fields in the candidate info are not displayed in the Gem product or not returned when making a query on the Candidates endpoint. */
	is_hidden?: boolean | null;
	/** Applicable when `value_type` is one of (`single_select`, `multi_select`). */
	options?: Array<GemCrmCustomFieldOption> | null;
};

export type GemCrmCustomFieldCandidateMembership = {
	id?: string | null;
	/** The name of the custom field is unique in its scope. Any leading and trailing spaces of the name string will be removed. */
	name?: string | null;
	/** Custom fields under `team` scope apply to all candidates. Custom fields under `project` scope apply to candidates in a specific project. */
	scope?: string | null;
	/** Applicable and required when `scope` is `project`. If the custom field has `project` scope, this is the project ID that its associated with. */
	project_id?: string | null;
	value?: GemJsonValue | null;
	/** When `value_type` is `text`, `value` is a string. When `value_type` is `date`, `value` is a string of format `yyyy-mm-dd`. When `value_type` is `single_select`, `value` is a string of an option value. When `value_type` is `multi_select`, `value` is an array of strings of option values. */
	value_type?: string | null;
	value_option_ids?: Array<string> | null;
	/** Deprecated: same as `name`. Will be dropped in future versions. */
	custom_field_category?: string | null;
	/** Deprecated: same as `value`. Will be dropped in future versions. */
	custom_field_value?: GemJsonValue | null;
};

export type GemCrmCustomFieldOption = {
	id?: string | null;
	value?: string | null;
	/** `hidden` options are not selectable in the Gem product. Candidate custom field values with `hidden` options are not returned when making a query to the Candidates endpoint. */
	is_hidden?: boolean | null;
};

export type GemCrmDataExport = {
	id?: string | null;
	created_at?: number | null;
	/** File information associated with the export. */
	files?: Array<GemCrmDataExportFileMetaData> | null;
};

export type GemCrmDataExportFileMetaData = {
	name?: string | null;
	download_url?: GemJsonValue | null;
};

export type GemCrmDueDate = {
	date?: string | null;
	user_id?: string | null;
	note?: string | null;
};

export type GemCrmEducationInfo = {
	school?: string | null;
	parsed_university?: string | null;
	parsed_school?: string | null;
	start_date?: string | null;
	end_date?: string | null;
	field_of_study?: string | null;
	parsed_major_1?: string | null;
	parsed_major_2?: string | null;
	degree?: string | null;
};

export type GemCrmEmail = {
	email_address?: string | null;
	is_primary?: boolean | null;
};

export type GemCrmNote = {
	id?: string | null;
	candidate_id?: string | null;
	user_id?: string | null;
	timestamp?: number | null;
	is_private?: boolean | null;
	content?: string | null;
};

export type GemCrmProfile = {
	network?: string | null;
	url?: string | null;
	username?: string | null;
};

export type GemCrmProject = {
	id?: string | null;
	created_at?: number | null;
	/** The user id of the project owner. */
	user_id?: string | null;
	name?: string | null;
	privacy_type?: string | null;
	description?: string | null;
	is_archived?: boolean | null;
	/** Project fields containing the associated values for the project. */
	project_fields?: Array<GemCrmProjectFieldProjectMembership> | null;
	/** Summary of top project fields for a project */
	context?: string | null;
	/** Additional metadata associated with the project.Each property is optional and omitted when it has no value. */
	additional_metadata?: GemCrmProjectAdditionalMetadata | null;
};

export type GemCrmProjectAdditionalMetadata = {
	/** The Splash event ID associated with this project. */
	splash_event_id?: string | null;
};

export type GemCrmProjectCandidateLogResponse = {
	candidate_id?: string | null;
	project_id?: string | null;
	action?: string | null;
	timestamp?: number | null;
};

export type GemCrmProjectCandidateMembership = {
	candidate_id?: string | null;
	added_at?: number | null;
};

export type GemCrmProjectFieldOptionAssoc = {
	project_field_id?: string | null;
	/** The id of the project field option. Only applicable when `value_type` is one of (`single_select`, `multi_select`). */
	option_id?: string | null;
	/** The text of the project field. Only applicable when `value_type` is `text`. */
	text?: string | null;
	/** The type of the project field. Options are `text`, `single_select`, or `multi_select`. */
	field_type?: string | null;
	/** When `is_hidden` is `true`, field options are not displayed in the Gem product, nor are they returned when making a query on the Projects endpoint. */
	is_hidden?: boolean | null;
	is_required?: boolean | null;
};

export type GemCrmProjectFieldOptionResponse = {
	id?: string | null;
	value?: string | null;
	/** When `is_hidden` is `true`, field options are not displayed in the Gem product, nor are they returned when making a query on the Projects endpoint. */
	is_hidden?: boolean | null;
};

export type GemCrmProjectFieldProjectMembership = {
	id?: string | null;
	/** The name of the project field is unique in its scope. */
	name?: string | null;
	value?: GemJsonValue | null;
	/** When `value_type` is `text`, `value` is a string. When `value_type` is `single_select`, `value` is a string of an option value. When `value_type` is `multi_select`, `value` is an array of strings of option values. */
	value_type?: string | null;
	value_option_ids?: Array<string> | null;
};

export type GemCrmProjectFieldResponse = {
	id?: string | null;
	/** The name of the project field. */
	name?: string | null;
	/** The type of the project field. Options are `text`, `single_select`, or `multi_select`. */
	field_type?: string | null;
	/** The user id of the admin creating the project field. */
	user_id?: string | null;
	/** The options of the project field. Only applicable when `value_type` is one of (`single_select`, `multi_select`). */
	options?: Array<GemCrmProjectFieldOptionResponse> | null;
	is_required?: boolean | null;
	/** When `is_hidden` is `true`, project fields are not displayed in the Gem product, nor are they returned when making a query on the Projects endpoint. */
	is_hidden?: boolean | null;
};

export type GemCrmSequenceResponse = {
	id?: string | null;
	created_at?: number | null;
	name?: string | null;
	/** The user id of the sequence owner. */
	user_id?: string | null;
};

export type GemCrmUploadedResume = {
	id?: string | null;
	candidate_id?: string | null;
	created_at?: number | null;
	user_id?: string | null;
	filename?: string | null;
	download_url?: GemJsonValue | null;
};

export type GemCrmUser = {
	id?: string | null;
	name?: string | null;
	email?: string | null;
};

export type GemCrmWorkInfo = {
	company?: string | null;
	title?: string | null;
	work_start_date?: string | null;
	work_end_date?: string | null;
	is_current?: boolean | null;
};

export type GemOperationInputs = {
	'applications.get': {
		application_id: string;
	};
	'applications.list': {
		created_before?: string;
		created_after?: string;
		last_activity_after?: string;
		job_id?: string;
		status?: 'active' | 'rejected' | 'hired';
		include_deleted?: boolean;
		milestones?: Array<string>;
		page?: number;
		per_page?: number;
	};
	'applications.move': {
		application_id: string;
		/** ID of the Gem user performing the action. Use `GET /ats/v0/users` to retrieve user IDs. Returns `422` if omitted, `404` if the ID does not match an active user. */
		on_behalf_of: string;
		from_stage_id: string;
		to_stage_id: string;
	};
	'applications.update': {
		application_id: string;
		/** ID of the Gem user performing the action. Use `GET /ats/v0/users` to retrieve user IDs. Returns `422` if omitted, `404` if the ID does not match an active user. */
		on_behalf_of: string;
		source_id?: string;
	};
	'atsCandidates.addEmail': {
		candidate_id: string;
		/** ID of the Gem user performing the action. Use `GET /ats/v0/users` to retrieve user IDs. Returns `422` if omitted, `404` if the ID does not match an active user. */
		on_behalf_of: string;
		user_id: string;
		to: string;
		from: string;
		cc?: Array<string>;
		body: string;
		subject: string;
	};
	'atsCandidates.addNote': {
		candidate_id: string;
		/** ID of the Gem user performing the action. Use `GET /ats/v0/users` to retrieve user IDs. Returns `422` if omitted, `404` if the ID does not match an active user. */
		on_behalf_of: string;
		user_id: string;
		body: string;
		visibility: 'private' | 'public';
	};
	'atsCandidates.create': {
		/** ID of the Gem user performing the action. Use `GET /ats/v0/users` to retrieve user IDs. Returns `422` if omitted, `404` if the ID does not match an active user. */
		on_behalf_of: string;
		first_name: string;
		last_name: string;
		email_addresses: Array<GemAtsEmailAddressCreateArgsInput>;
		phone_numbers?: Array<GemAtsPhoneNumberInput>;
		social_media_addresses?: Array<GemAtsSocialMediaAddressInput>;
		title?: string | null;
		company?: string | null;
		applications?: Array<GemAtsApplicationCreateArgsInput>;
	};
	'atsCandidates.get': {
		candidate_id: string;
	};
	'atsCandidates.list': {
		created_before?: string;
		created_after?: string;
		updated_before?: string;
		updated_after?: string;
		job_id?: string;
		email?: string;
		/** If `candidate_ids` is provided, only the candidates with a provided ID will be returned. Please provide a comma-separated string. e.g.: `candidate_ids=123,456,789`. A maximum of 50 candidate_ids can be provided. */
		candidate_ids?: Array<string>;
		include_deleted?: boolean;
		page?: number;
		per_page?: number;
	};
	'atsCandidates.update': {
		candidate_id: string;
		/** ID of the Gem user performing the action. Use `GET /ats/v0/users` to retrieve user IDs. Returns `422` if omitted, `404` if the ID does not match an active user. */
		on_behalf_of: string;
		first_name?: string;
		last_name?: string;
		company?: string;
		title?: string;
		phone_numbers?: Array<GemAtsPhoneNumberInput>;
		email_addresses?: Array<GemAtsEmailAddressInput>;
		social_media_addresses?: Array<GemAtsSocialMediaAddressInput>;
	};
	'atsUsers.disable': {
		/** ID of the Gem user performing the action. Use `GET /ats/v0/users` to retrieve user IDs. Returns `422` if omitted, `404` if the ID does not match an active user. */
		on_behalf_of: string;
		user: GemAtsUserUpdateArgsInput;
	};
	'atsUsers.enable': {
		/** ID of the Gem user performing the action. Use `GET /ats/v0/users` to retrieve user IDs. Returns `422` if omitted, `404` if the ID does not match an active user. */
		on_behalf_of: string;
		user: GemAtsUserUpdateArgsInput;
	};
	'atsUsers.get': {
		user_id: string;
	};
	'atsUsers.list': {
		created_before?: string;
		created_after?: string;
		updated_before?: string;
		updated_after?: string;
		email?: string;
		include_deleted?: boolean;
		page?: number;
		per_page?: number;
	};
	'boardApplications.submit': {
		resume?: FileInput;
		cover_letter?: FileInput;
		answers?: Record<string, string | string[] | { file: FileInput }>;
		vanity_url_path: string;
		job_post_id: string;
		/** The applicant's first name. */
		first_name: string;
		/** The applicant's last name. */
		last_name: string;
		/** The applicant's email address. */
		email: string;
		/** The applicant's phone number. */
		phone?: string;
		/** The applicant's street address. */
		location?: string;
		/** The applicant's LinkedIn profile URL. Must be a valid LinkedIn profile URL (e.g. `https://www.linkedin.com/in/<handle>`). */
		linkedin_url?: string;
		/** The applicant's current company. */
		company?: string;
		/** The applicant's current job title. */
		job_title?: string;
		/** The ID of the source to attribute to the application. */
		source_id?: string;
		/** JSON-encoded array of demographic answers. Discover the question and option IDs from `demographic_questions.questions[].id` and `demographic_questions.questions[].answer_options[].id` in the `?questions=true` GET above — and submit them here as `question_id` and `answer_option_id` respectively.… */
		demographic_answers?: string;
	};
	'boardDepartments.get': {
		vanity_url_path: string;
		department_id: string;
	};
	'boardDepartments.list': {
		vanity_url_path: string;
	};
	'boardJobPosts.get': {
		vanity_url_path: string;
		job_post_id: string;
		/** If true, include application form questions and demographic questions in the response. */
		questions?: boolean;
	};
	'boardJobPosts.list': {
		vanity_url_path: string;
	};
	'boardOffices.get': {
		vanity_url_path: string;
		office_id: string;
	};
	'boardOffices.list': {
		vanity_url_path: string;
	};
	'candidateEvents.create': {
		candidate_id: string;
		timestamp: number;
		user_id: string;
		on_behalf_of_user_id?: string | null;
		project_id: string;
		sequence_id: string;
		type: 'manual_touchpoints';
		subtype: 'first_outreach' | 'follow_up' | 'reply';
		contact_medium:
			| 'inmail'
			| 'phone_call'
			| 'text_message'
			| 'email'
			| 'meeting'
			| 'li_connect_request';
		reply_status?: 'interested' | 'not_interested' | 'later' | null;
	};
	'candidateEvents.delete': {
		candidate_id: string;
		event_id: string;
	};
	'candidateEvents.get': {
		candidate_id: string;
		event_id: string;
	};
	'candidateNotes.list': {
		candidate_id: string;
		created_after?: number;
		created_before?: number;
		sort?: 'asc' | 'desc';
		page?: number;
		page_size?: number;
	};
	'candidateResumes.list': {
		candidate_id: string;
		created_after?: number;
		created_before?: number;
		sort?: 'asc' | 'desc';
		page?: number;
		page_size?: number;
	};
	'candidateResumes.upload': {
		candidate_id: string;
		user_id: string;
		/** Allowed formats are: .pdf, .doc, .docx. File size cannot exceed 10MB. */
		resume_file: FileInput;
	};
	'candidates.create': {
		created_by: string;
		first_name?: string | null;
		last_name?: string | null;
		nickname?: string | null;
		emails?: Array<GemCrmEmailInput>;
		/** If `linked_in_handle` is provided, candidate creation will be de-duplicated. If a candidate with the provided `linked_in_handle` already exists, a 400 error will be returned with `errors` containing information on the existing candidate in this shape: `{"errors": { "duplicate_candidate": { "id":… */
		linked_in_handle?: string | null;
		title?: string | null;
		company?: string | null;
		location?: string | null;
		school?: string | null;
		education_info?: Array<GemCrmEducationInfoInput> | null;
		work_info?: Array<GemCrmWorkInfoInput> | null;
		/** If `profile_urls` is provided with an array of urls, social `profiles` will be generated based on the provided urls and attached to the candidate. */
		profile_urls?: Array<string> | null;
		phone_number?: string | null;
		/** If `project_ids` is provided with an array of project ids, the candidate will be added into the projects once they are created. */
		project_ids?: Array<string> | null;
		/** Array of objects containing new custom field values. Only custom fields specified in the array are updated. Click the arrow on the left to find more info about the object. */
		custom_fields?: Array<GemCrmCustomFieldCandidateMembershipUpdateInput>;
		sourced_from?:
			| 'SeekOut'
			| 'hireEZ'
			| 'Starcircle'
			| 'Censia'
			| 'Consider'
			| 'Cedar'
			| null;
		/** Requires `linked_in_handle` to be non-null. Attempts to fill in any missing fields. */
		autofill?: boolean;
	};
	'candidates.delete': {
		candidate_id: string;
		/** Prevent the deleted candidate's contact info from being added back to Gem */
		permanently_remove_contact_info?: boolean;
		on_behalf_of_user_id: string;
	};
	'candidates.get': {
		candidate_id: string;
	};
	'candidates.list': {
		created_after?: number;
		created_before?: number;
		sort?: 'asc' | 'desc';
		/** the id of the user who adds the candidate into Gem */
		created_by?: string;
		/** If `email` is provided, the candidates whose email addresses contain `email` will be returned. */
		email?: string;
		linked_in_handle?: string;
		/** If `updated_after` is provided, only the candidates updated after the provided timestamp will be returned. Please provide a Unix timestamp in seconds. */
		updated_after?: number;
		/** If `updated_before` is provided, only the candidates updated before the provided timestamp will be returned. Please provide a Unix timestamp in seconds. */
		updated_before?: number;
		/** If `candidate_ids` is provided, only the candidates with a provided ID will be returned. Please provide a comma-separated string. e.g.: `candidate_ids=123,456,789`. A maximum of 20 candidate_ids can be provided. */
		candidate_ids?: Array<string>;
		page?: number;
		page_size?: number;
	};
	'candidates.update': {
		candidate_id: string;
		first_name?: string | null;
		last_name?: string | null;
		nickname?: string | null;
		emails?: Array<GemCrmEmailInput>;
		title?: string | null;
		company?: string | null;
		location?: string | null;
		school?: string | null;
		/** If `profile_urls` is provided with an array of urls, social `profiles` will be replaced with new profiles based on the provided urls. */
		profile_urls?: Array<string>;
		phone_number?: string | null;
		due_date?: Record<string, GemJsonValue> | null | GemCrmDueDateInput;
		/** Array of objects containing custom field values to be updated for the candidate. Only custom fields specified in the array are updated. Click the arrow on the left to find more info about the object. */
		custom_fields?: Array<GemCrmCustomFieldCandidateMembershipUpdateInput>;
	};
	'customFieldOptions.create': {
		custom_field_id: string;
		/** An array of new option values to be created. Any leading and trailing spaces of the new option values will be removed. */
		option_values: Array<string>;
	};
	'customFieldOptions.get': {
		custom_field_id: string;
		option_id: string;
	};
	'customFieldOptions.list': {
		custom_field_id: string;
		/** Value of an option in the custom field. Any leading and trailing spaces of the option value will be removed. */
		value?: string;
		/** `hidden` options are not selectable in the Gem product. Candidate custom field values with `hidden` options are not returned when making a query to the Candidates endpoint. */
		is_hidden?: boolean;
		page?: number;
		page_size?: number;
	};
	'customFieldOptions.update': {
		custom_field_id: string;
		option_id: string;
		/** `hidden` options are not selectable in the Gem product. Candidate custom field values with `hidden` options are not returned when making a query to the Candidates endpoint. */
		is_hidden?: boolean;
	};
	'customFields.create': {
		/** The name of the custom field is unique in its scope. Any leading and trailing spaces of the name string will be removed. */
		name: string;
		/** When `value_type` is `text`, `value` is a string. When `value_type` is `date`, `value` is a string of format `yyyy-mm-dd`. When `value_type` is `single_select`, `value` is a string of an option value. When `value_type` is `multi_select`, `value` is an array of strings of option values. */
		value_type: 'date' | 'text' | 'single_select' | 'multi_select';
		/** Custom fields under `team` scope apply to all candidates. Custom fields under `project` scope apply to candidates in a specific project. */
		scope: 'team' | 'project';
		/** Applicable and required when `scope` is `project`. If the custom field has `project` scope, this is the project ID that its associated with. */
		project_id?: string | null;
		/** Applicable and required when `value_type` is one of (`single_select`, `multi_select`). */
		option_values?: Array<string>;
	};
	'customFields.get': {
		custom_field_id: string;
	};
	'customFields.list': {
		created_after?: number;
		created_before?: number;
		sort?: 'asc' | 'desc';
		/** Only applicable when `scope` is `project`. */
		project_id?: string | null;
		/** Custom fields under `team` scope apply to all candidates. Custom fields under `project` scope apply to candidates in a specific project. */
		scope?: 'team' | 'project';
		/** `hidden` custom fields in the candidate info are not displayed in the Gem product or not returned when making a query on the Candidates endpoint. */
		is_hidden?: boolean;
		/** Any leading and trailing spaces of the name string will be removed. */
		name?: string;
		page?: number;
		page_size?: number;
	};
	'customFields.update': {
		custom_field_id: string;
		/** The name of the custom field is unique in its scope. Any leading and trailing spaces of the name string will be removed. */
		name?: string;
		/** `hidden` custom fields in the candidate info are not displayed in the Gem product or not returned when making a query on the Candidates endpoint. */
		is_hidden?: boolean;
	};
	'dataExports.getLatest': Record<string, never>;
	'hiringTeams.addMembers': {
		job_id: string;
		/** ID of the Gem user performing the action. Use `GET /ats/v0/users` to retrieve user IDs. Returns `422` if omitted, `404` if the ID does not match an active user. */
		on_behalf_of: string;
		/** Complete set of hiring managers for the job. Omit to leave hiring managers unchanged. */
		hiring_managers?: Array<GemAtsHiringTeamMemberInputInput>;
		/** Complete set of recruiters for the job. Omit to leave recruiters unchanged. */
		recruiters?: Array<GemAtsHiringTeamMemberInputInput>;
		/** Complete set of coordinators for the job. Omit to leave coordinators unchanged. */
		coordinators?: Array<GemAtsHiringTeamMemberInputInput>;
		/** Complete set of sourcers for the job. Omit to leave sourcers unchanged. */
		sourcers?: Array<GemAtsHiringTeamMemberInputInput>;
	};
	'hiringTeams.replaceMembers': {
		job_id: string;
		/** ID of the Gem user performing the action. Use `GET /ats/v0/users` to retrieve user IDs. Returns `422` if omitted, `404` if the ID does not match an active user. */
		on_behalf_of: string;
		/** Complete set of hiring managers for the job. Omit to leave hiring managers unchanged. */
		hiring_managers?: Array<GemAtsHiringTeamMemberInputInput>;
		/** Complete set of recruiters for the job. Omit to leave recruiters unchanged. */
		recruiters?: Array<GemAtsHiringTeamMemberInputInput>;
		/** Complete set of coordinators for the job. Omit to leave coordinators unchanged. */
		coordinators?: Array<GemAtsHiringTeamMemberInputInput>;
		/** Complete set of sourcers for the job. Omit to leave sourcers unchanged. */
		sourcers?: Array<GemAtsHiringTeamMemberInputInput>;
	};
	'jobPosts.list': {
		created_before?: string;
		created_after?: string;
		updated_before?: string;
		updated_after?: string;
		active?: boolean;
		internal?: boolean;
		external?: boolean;
		listed?: boolean;
		live?: boolean;
		page?: number;
		per_page?: number;
	};
	'jobStages.get': {
		job_stage_id: string;
	};
	'jobStages.list': {
		created_before?: string;
		created_after?: string;
		updated_before?: string;
		updated_after?: string;
		include_deleted?: boolean;
		page?: number;
		per_page?: number;
	};
	'jobStages.listForJob': {
		job_id: string;
		created_before?: string;
		created_after?: string;
		updated_before?: string;
		updated_after?: string;
		include_deleted?: boolean;
		page?: number;
		per_page?: number;
	};
	'jobs.create': {
		/** ID of the Gem user performing the action. Use `GET /ats/v0/users` to retrieve user IDs. Returns `422` if omitted, `404` if the ID does not match an active user. */
		on_behalf_of: string;
		/** Identifier of the source job to copy from. The source's stages, hiring team, custom fields, compensation, and other configuration are duplicated onto the new draft job. */
		template_job_id: string;
		/** How many openings to create on the new job. Must be between 0 and 100 inclusive. */
		number_of_openings: number;
		/** Override for the new job's name. Defaults to the template's name. */
		job_name?: string;
		/** If provided, the first job post on the new job is renamed to this. If the template has no job posts, one is created with this title. */
		job_post_name?: string;
		/** Customer-supplied requisition identifier. Must be unique within the team. */
		requisition_id?: string;
		/** Identifier of the department to assign. Overrides the template's department. */
		department_id?: string;
		/** Identifiers of the offices (locations) to assign. Overrides the template's offices. */
		office_ids?: Array<string>;
		/** Customer-supplied identifiers to assign to the newly-created openings. If provided, length must equal `number_of_openings` and entries must be unique. */
		opening_ids?: Array<string>;
	};
	'jobs.get': {
		job_id: string;
	};
	'jobs.list': {
		created_before?: string;
		created_after?: string;
		updated_before?: string;
		updated_after?: string;
		requisition_id?: string;
		status?: string;
		department_id?: string;
		office_id?: string;
		include_deleted?: boolean;
		page?: number;
		per_page?: number;
	};
	'jobs.update': {
		job_id: string;
		/** ID of the Gem user performing the action. Use `GET /ats/v0/users` to retrieve user IDs. Returns `422` if omitted, `404` if the ID does not match an active user. */
		on_behalf_of: string;
		/** New job title. Omit to leave unchanged. */
		name?: string;
		/** New customer-supplied requisition identifier. Must be unique within the team — returns 409 if another job already uses it. */
		requisition_id?: string;
		/** If true, the job becomes hidden from users without confidential-jobs access. Cannot be set to true if the job has any published job posts. */
		confidential?: boolean;
		/** Identifier of the department to assign. Must be an existing department on this team. Clearing (passing null) is not supported. */
		department_id?: string;
		/** Identifiers of offices (locations) to set on the job. Replaces the current set wholesale. Pass an empty list to clear all offices. */
		office_ids?: Array<string>;
		/** How employees work at the job's location. */
		location_type?: 'in_office' | 'hybrid' | 'remote';
		/** Employment classification for the job. */
		employment_type?:
			| 'full_time'
			| 'part_time'
			| 'intern'
			| 'contract'
			| 'temporary';
		/** ISO-8601 timestamp marking when the job was opened. Sets the underlying `opened_ts_ms` column without changing `status`. */
		opened_at?: string;
		/** ISO-8601 timestamp marking when the job was closed. Sets the underlying `closed_ts_ms` column without changing `status`. */
		closed_at?: string;
		/** Identifiers of existing openings to attach to the job. Replaces the current set wholesale. Pass an empty list to detach all openings. (Unlike `POST /jobs` where this field provides customer-supplied IDs for newly-created openings, here it references existing openings.) */
		opening_ids?: Array<string>;
		/** Updates to the job's custom fields. Each item identifies a custom field by its `id` (or `name_key`) and supplies a string `value` that is coerced based on the field's type. Use `unit` for CURRENCY and CURRENCY_RANGE; for range types pass `value` as `"min,max"`. For MULTI_SELECT pass `value` as a… */
		custom_fields?: Array<GemAtsCustomFieldInput>;
	};
	'notes.create': {
		candidate_id: string;
		user_id: string;
		is_private?: boolean;
		content: string;
	};
	'notes.delete': {
		note_id: string;
	};
	'notes.get': {
		note_id: string;
	};
	'offers.get': {
		offer_id: string;
	};
	'offers.list': {
		created_before?: string;
		created_after?: string;
		updated_before?: string;
		updated_after?: string;
		sent_after?: string;
		sent_before?: string;
		starts_after?: string;
		starts_before?: string;
		include_deleted?: boolean;
		page?: number;
		per_page?: number;
	};
	'offices.list': {
		include_deleted?: boolean;
		page?: number;
		per_page?: number;
	};
	'openings.createMany': {
		job_id: string;
		/** ID of the Gem user performing the action. Use `GET /ats/v0/users` to retrieve user IDs. Returns `422` if omitted, `404` if the ID does not match an active user. */
		on_behalf_of: string;
		openings: Array<GemAtsCreateJobOpeningItemInput>;
	};
	'openings.get': {
		opening_id: string;
	};
	'openings.list': {
		created_before?: string;
		created_after?: string;
		updated_before?: string;
		updated_after?: string;
		include_deleted?: boolean;
		status?: string;
		page?: number;
		per_page?: number;
	};
	'openings.update': {
		job_id: string;
		opening_id: string;
		/** ID of the Gem user performing the action. Use `GET /ats/v0/users` to retrieve user IDs. Returns `422` if omitted, `404` if the ID does not match an active user. */
		on_behalf_of: string;
		/** Custom field updates. Each item identifies a field by its public `id` (or `name_key`) and supplies a string `value` coerced from the field's type. Use `unit` for CURRENCY/CURRENCY_RANGE; pass range values as `"min,max"`; pass MULTI_SELECT as a comma-separated list of option names. Set… */
		custom_fields?: Array<GemAtsCustomFieldInput>;
		status?: 'open' | 'closed';
		close_reason_id?: string;
		closed_at?: string;
	};
	'projectFieldOptions.assign': {
		project_id: string;
		project_field_id: string;
		/** Specifies the operation on project field options: `add` or `remove`. For `remove` operations on `single_select` or `text` fields, `options` is not required. For `multi_select`, specify option values to remove. */
		operation: 'add' | 'remove';
		/** List of option id values. Required for `add` operations on `single_select` and `multi_select` fields. For `remove` on `multi_select`, include values to be removed. */
		options?: Array<string>;
		/** The text of the project field. Required for `add` operations on `text` fields. */
		text?: string;
	};
	'projectFieldOptions.create': {
		project_field_id: string;
		/** Only applicable when `value_type` is one of (`single_select`, `multi_select`). An array of new option values to be created. */
		options: Array<string>;
	};
	'projectFieldOptions.get': {
		project_field_id: string;
		project_field_option_id: string;
	};
	'projectFieldOptions.list': {
		project_field_id: string;
		/** The value of the project field option. */
		value?: string;
		/** When `is_hidden` is `true`, field options are not displayed in the Gem product, nor are they returned when making a query on the Projects endpoint. */
		is_hidden?: boolean;
		page?: number;
		page_size?: number;
	};
	'projectFieldOptions.listAssignments': {
		project_id: string;
	};
	'projectFieldOptions.update': {
		project_field_id: string;
		project_field_option_id: string;
		/** When `is_hidden` is `true`, field options are not displayed in the Gem product, nor are they returned when making a query on the Projects endpoint. */
		is_hidden?: boolean;
	};
	'projectFields.create': {
		/** The name of the project field to create. Must differ from existing project field names. */
		name: string;
		/** The type of the project field. Options are `text`, `single_select`, or `multi_select`. */
		field_type: 'text' | 'single_select' | 'multi_select';
		/** The options of the project field.Only applicable when `value_type` is one of (`single_select`, `multi_select`). */
		options?: Array<string>;
		is_required?: boolean | null;
	};
	'projectFields.get': {
		project_field_id: string;
	};
	'projectFields.list': {
		created_after?: number;
		created_before?: number;
		sort?: 'asc' | 'desc';
		/** Hidden project fields in projects are not displayed in the Gem product, nor are they returned when making a query on the Projects endpoint. */
		is_hidden?: boolean;
		is_required?: boolean;
		/** The name of the project field. */
		name?: string;
		/** Specifies the project field type. For `text`, the value is a string. For `single_select`, the value is a string representing a selected option. For `multi_select`, the value is an array of strings, each representing a selected option. */
		field_type?: 'text' | 'single_select' | 'multi_select';
		page?: number;
		page_size?: number;
	};
	'projectFields.update': {
		project_field_id: string;
		/** The name of the project field. Must be unique across entire team. */
		name?: string;
		is_required?: boolean;
		/** When `is_hidden` is `true`, field options are not displayed in the Gem product, nor are they returned when making a query on the Projects endpoint. */
		is_hidden?: boolean;
	};
	'projectMemberships.addMany': {
		project_id: string;
		candidate_ids: Array<string>;
		/** User performing the update. If included, the user must have write access to the project. */
		user_id?: string;
	};
	'projectMemberships.deleteMany': {
		project_id: string;
		candidate_ids: Array<string>;
		/** User performing the update. If included, the user must have write access to the project. */
		user_id?: string;
	};
	'projectMemberships.list': {
		project_id: string;
		added_after?: number;
		added_before?: number;
		sort?: 'asc' | 'desc';
		page?: number;
		page_size?: number;
	};
	'projectMemberships.listChanges': {
		changed_after?: number;
		changed_before?: number;
		project_id?: string;
		candidate_id?: string;
		sort?: 'asc' | 'desc';
		page?: number;
		page_size?: number;
	};
	'projects.create': {
		/** The user id of the project owner. */
		user_id: string;
		name: string;
		privacy_type?: 'confidential' | 'personal' | 'shared';
		description?: string | null;
	};
	'projects.get': {
		project_id: string;
	};
	'projects.list': {
		created_after?: number;
		created_before?: number;
		sort?: 'asc' | 'desc';
		/** List all projects owned by this user. */
		user_id?: string;
		/** List all projects that this user has read access to. */
		readable_by?: string;
		/** List all projects that this user has write access to, that is, all the projects that this user can add/remove candidates */
		writable_by?: string;
		is_archived?: boolean;
		page?: number;
		page_size?: number;
	};
	'projects.update': {
		project_id: string;
		/** The user id of the project owner. */
		user_id?: string;
		name?: string;
		privacy_type?: 'confidential' | 'personal' | 'shared';
		description?: string | null;
		is_archived?: boolean;
	};
	'scheduledInterviews.create': {
		/** ID of the Gem user performing the action. Use `GET /ats/v0/users` to retrieve user IDs. Returns `422` if omitted, `404` if the ID does not match an active user. */
		on_behalf_of: string;
		application_id: string;
		interview_id?: string;
		interviewers: Array<GemAtsInterviewerUpdateArgsInput>;
		start: string;
		end: string;
		external_event_id: string;
		job_stage_interview_item_id?: string;
		location?: string;
	};
	'scheduledInterviews.delete': {
		scheduled_interview_id: string;
		/** ID of the Gem user performing the action. Use `GET /ats/v0/users` to retrieve user IDs. Returns `422` if omitted, `404` if the ID does not match an active user. */
		on_behalf_of: string;
	};
	'scheduledInterviews.get': {
		scheduled_interview_id: string;
	};
	'scheduledInterviews.list': {
		created_before?: string;
		created_after?: string;
		updated_before?: string;
		updated_after?: string;
		starts_before?: string;
		starts_after?: string;
		ends_before?: string;
		ends_after?: string;
		external_event_id?: string;
		application_id?: string;
		candidate_id?: string;
		interviewer_id?: string;
		actionable?: boolean;
		include_deleted?: boolean;
		page?: number;
		per_page?: number;
	};
	'scheduledInterviews.listForApplication': {
		application_id: string;
		created_before?: string;
		created_after?: string;
		updated_before?: string;
		updated_after?: string;
		external_event_id?: string;
		candidate_id?: string;
		interviewer_id?: string;
		actionable?: boolean;
		include_deleted?: boolean;
		page?: number;
		per_page?: number;
	};
	'scheduledInterviews.update': {
		scheduled_interview_id: string;
		/** ID of the Gem user performing the action. Use `GET /ats/v0/users` to retrieve user IDs. Returns `422` if omitted, `404` if the ID does not match an active user. */
		on_behalf_of: string;
		interviewers?: Array<GemAtsInterviewerUpdateArgsInput>;
		start?: string;
		end?: string;
		external_event_id?: string;
		location?: string;
	};
	'scorecards.create': {
		/** ID of the Gem user performing the action. Use `GET /ats/v0/users` to retrieve user IDs. Returns `422` if omitted, `404` if the ID does not match an active user. */
		on_behalf_of: string;
		interviewer_id: string;
		submitting_user_id: string;
		candidate_id: string;
		overall_recommendation:
			| 'strong_yes'
			| 'weak_yes'
			| 'yes'
			| 'no_decision'
			| 'weak_no'
			| 'no'
			| 'strong_no';
		interview_id?: string;
		overall_feedback?: string;
		scorecard_template_id?: string;
		/** If true, save the scorecard as a draft (autosave) without submitting. Re-posting with `draft: true` revises the same draft. Defaults to false, which submits the scorecard; submitted scorecards cannot be modified. */
		draft?: boolean;
		/** A mapping of question IDs to answer values. Keys are question IDs from the scorecard template, and values are the answers provided by the interviewer. **Answer formats by question type:** - `short_text` / `long_text`: Free-form text string - `numeric_rating`: Numeric value as a string (e.g.,… */
		answers?: Record<string, string | null>;
	};
	'scorecards.get': {
		scorecard_id: string;
	};
	'scorecards.list': {
		created_before?: string;
		created_after?: string;
		updated_before?: string;
		updated_after?: string;
		page?: number;
		per_page?: number;
	};
	'sequences.get': {
		sequence_id: string;
	};
	'sequences.list': {
		created_after?: number;
		created_before?: number;
		sort?: 'asc' | 'desc';
		user_id?: string;
		page?: number;
		page_size?: number;
	};
	'sources.get': {
		source_id: string;
	};
	'sources.list': {
		is_active?: boolean;
		page?: number;
		per_page?: number;
	};
	'users.list': {
		email?: string;
		page?: number;
		page_size?: number;
	};
};

export type GemOperationOutputs = {
	'applications.get': GemAtsApplication;
	'applications.list': {
		items: Array<GemAtsApplication>;
		pagination?: {
			total?: number | null;
			total_pages?: number | null;
			first_page?: number | null;
			last_page?: number | null;
			page?: number | null;
			previous_page?: number | null;
			next_page?: number | null;
			per_page_served?: number | null;
			max_per_page?: number | null;
		} | null;
	};
	'applications.move': GemAtsApplication;
	'applications.update': GemAtsApplication;
	'atsCandidates.addEmail': GemAtsEmail;
	'atsCandidates.addNote': GemAtsNote;
	'atsCandidates.create': GemAtsCandidate;
	'atsCandidates.get': GemAtsCandidate;
	'atsCandidates.list': {
		items: Array<GemAtsCandidate>;
		pagination?: {
			total?: number | null;
			total_pages?: number | null;
			first_page?: number | null;
			last_page?: number | null;
			page?: number | null;
			previous_page?: number | null;
			next_page?: number | null;
			per_page_served?: number | null;
			max_per_page?: number | null;
		} | null;
	};
	'atsCandidates.update': GemAtsCandidate;
	'atsUsers.disable': GemAtsUser;
	'atsUsers.enable': GemAtsUser;
	'atsUsers.get': GemAtsUser;
	'atsUsers.list': {
		items: Array<GemAtsUser>;
		pagination?: {
			total?: number | null;
			total_pages?: number | null;
			first_page?: number | null;
			last_page?: number | null;
			page?: number | null;
			previous_page?: number | null;
			next_page?: number | null;
			per_page_served?: number | null;
			max_per_page?: number | null;
		} | null;
	};
	'boardApplications.submit': GemBoardApplicationResponse;
	'boardDepartments.get': GemBoardDepartmentWithJobs;
	'boardDepartments.list': GemBoardDepartmentListResponse;
	'boardJobPosts.get': GemBoardJobPostDetailResponse;
	'boardJobPosts.list': Array<GemBoardJobPostResponse>;
	'boardOffices.get': GemBoardOfficeWithDepartments;
	'boardOffices.list': GemBoardOfficeListResponse;
	'candidateEvents.create': GemCrmCandidateEvent;
	'candidateEvents.delete': {
		/** Gem accepted the call; it answered with no body. */
		success: true;
	};
	'candidateEvents.get': GemCrmCandidateEvent;
	'candidateNotes.list': {
		items: Array<GemCrmNote>;
		pagination?: {
			total?: number | null;
			total_pages?: number | null;
			first_page?: number | null;
			last_page?: number | null;
			page?: number | null;
			previous_page?: number | null;
			next_page?: number | null;
			per_page_served?: number | null;
			max_per_page?: number | null;
		} | null;
	};
	'candidateResumes.list': {
		items: Array<GemCrmUploadedResume>;
		pagination?: {
			total?: number | null;
			total_pages?: number | null;
			first_page?: number | null;
			last_page?: number | null;
			page?: number | null;
			previous_page?: number | null;
			next_page?: number | null;
			per_page_served?: number | null;
			max_per_page?: number | null;
		} | null;
	};
	'candidateResumes.upload': GemCrmUploadedResume;
	'candidates.create': GemCrmCandidate;
	'candidates.delete': {
		/** Gem accepted the call; it answered with no body. */
		success: true;
	};
	'candidates.get': GemCrmCandidate;
	'candidates.list': {
		items: Array<GemCrmCandidate>;
		pagination?: {
			total?: number | null;
			total_pages?: number | null;
			first_page?: number | null;
			last_page?: number | null;
			page?: number | null;
			previous_page?: number | null;
			next_page?: number | null;
			per_page_served?: number | null;
			max_per_page?: number | null;
		} | null;
	};
	'candidates.update': GemCrmCandidate;
	'customFieldOptions.create': Array<GemCrmCustomFieldOption>;
	'customFieldOptions.get': GemCrmCustomFieldOption;
	'customFieldOptions.list': {
		items: Array<GemCrmCustomFieldOption>;
		pagination?: {
			total?: number | null;
			total_pages?: number | null;
			first_page?: number | null;
			last_page?: number | null;
			page?: number | null;
			previous_page?: number | null;
			next_page?: number | null;
			per_page_served?: number | null;
			max_per_page?: number | null;
		} | null;
	};
	'customFieldOptions.update': GemCrmCustomFieldOption;
	'customFields.create': GemCrmCustomField;
	'customFields.get': GemCrmCustomField;
	'customFields.list': {
		items: Array<GemCrmCustomField>;
		pagination?: {
			total?: number | null;
			total_pages?: number | null;
			first_page?: number | null;
			last_page?: number | null;
			page?: number | null;
			previous_page?: number | null;
			next_page?: number | null;
			per_page_served?: number | null;
			max_per_page?: number | null;
		} | null;
	};
	'customFields.update': GemCrmCustomField;
	'dataExports.getLatest': GemCrmDataExport;
	'hiringTeams.addMembers': GemAtsJob;
	'hiringTeams.replaceMembers': GemAtsJob;
	'jobPosts.list': {
		items: Array<GemAtsJobPostResponse>;
		pagination?: {
			total?: number | null;
			total_pages?: number | null;
			first_page?: number | null;
			last_page?: number | null;
			page?: number | null;
			previous_page?: number | null;
			next_page?: number | null;
			per_page_served?: number | null;
			max_per_page?: number | null;
		} | null;
	};
	'jobStages.get': GemAtsJobStage;
	'jobStages.list': {
		items: Array<GemAtsJobStage>;
		pagination?: {
			total?: number | null;
			total_pages?: number | null;
			first_page?: number | null;
			last_page?: number | null;
			page?: number | null;
			previous_page?: number | null;
			next_page?: number | null;
			per_page_served?: number | null;
			max_per_page?: number | null;
		} | null;
	};
	'jobStages.listForJob': {
		items: Array<GemAtsJobStage>;
		pagination?: {
			total?: number | null;
			total_pages?: number | null;
			first_page?: number | null;
			last_page?: number | null;
			page?: number | null;
			previous_page?: number | null;
			next_page?: number | null;
			per_page_served?: number | null;
			max_per_page?: number | null;
		} | null;
	};
	'jobs.create': GemAtsJob;
	'jobs.get': GemAtsJob;
	'jobs.list': {
		items: Array<GemAtsJob>;
		pagination?: {
			total?: number | null;
			total_pages?: number | null;
			first_page?: number | null;
			last_page?: number | null;
			page?: number | null;
			previous_page?: number | null;
			next_page?: number | null;
			per_page_served?: number | null;
			max_per_page?: number | null;
		} | null;
	};
	'jobs.update': GemAtsJob;
	'notes.create': GemCrmNote;
	'notes.delete': {
		/** Gem accepted the call; it answered with no body. */
		success: true;
	};
	'notes.get': GemCrmNote;
	'offers.get': GemAtsOffer;
	'offers.list': {
		items: Array<GemAtsOffer>;
		pagination?: {
			total?: number | null;
			total_pages?: number | null;
			first_page?: number | null;
			last_page?: number | null;
			page?: number | null;
			previous_page?: number | null;
			next_page?: number | null;
			per_page_served?: number | null;
			max_per_page?: number | null;
		} | null;
	};
	'offices.list': {
		items: Array<GemAtsLocation>;
		pagination?: {
			total?: number | null;
			total_pages?: number | null;
			first_page?: number | null;
			last_page?: number | null;
			page?: number | null;
			previous_page?: number | null;
			next_page?: number | null;
			per_page_served?: number | null;
			max_per_page?: number | null;
		} | null;
	};
	'openings.createMany': Array<GemAtsOpening>;
	'openings.get': GemAtsOpening;
	'openings.list': {
		items: Array<GemAtsOpening>;
		pagination?: {
			total?: number | null;
			total_pages?: number | null;
			first_page?: number | null;
			last_page?: number | null;
			page?: number | null;
			previous_page?: number | null;
			next_page?: number | null;
			per_page_served?: number | null;
			max_per_page?: number | null;
		} | null;
	};
	'openings.update': GemAtsOpening;
	'projectFieldOptions.assign': {
		/** Gem accepted the call; it answered with no body. */
		success: true;
	};
	'projectFieldOptions.create': Array<GemCrmProjectFieldOptionResponse>;
	'projectFieldOptions.get': GemCrmProjectFieldOptionResponse;
	'projectFieldOptions.list': {
		items: Array<GemCrmProjectFieldOptionResponse>;
		pagination?: {
			total?: number | null;
			total_pages?: number | null;
			first_page?: number | null;
			last_page?: number | null;
			page?: number | null;
			previous_page?: number | null;
			next_page?: number | null;
			per_page_served?: number | null;
			max_per_page?: number | null;
		} | null;
	};
	'projectFieldOptions.listAssignments': Array<GemCrmProjectFieldOptionAssoc>;
	'projectFieldOptions.update': GemCrmProjectFieldOptionResponse;
	'projectFields.create': GemCrmProjectFieldResponse;
	'projectFields.get': GemCrmProjectFieldResponse;
	'projectFields.list': {
		items: Array<GemCrmProjectFieldResponse>;
		pagination?: {
			total?: number | null;
			total_pages?: number | null;
			first_page?: number | null;
			last_page?: number | null;
			page?: number | null;
			previous_page?: number | null;
			next_page?: number | null;
			per_page_served?: number | null;
			max_per_page?: number | null;
		} | null;
	};
	'projectFields.update': GemCrmProjectFieldResponse;
	'projectMemberships.addMany': {
		/** Gem accepted the call; it answered with no body. */
		success: true;
	};
	'projectMemberships.deleteMany': {
		/** Gem accepted the call; it answered with no body. */
		success: true;
	};
	'projectMemberships.list': {
		items: Array<GemCrmProjectCandidateMembership>;
		pagination?: {
			total?: number | null;
			total_pages?: number | null;
			first_page?: number | null;
			last_page?: number | null;
			page?: number | null;
			previous_page?: number | null;
			next_page?: number | null;
			per_page_served?: number | null;
			max_per_page?: number | null;
		} | null;
	};
	'projectMemberships.listChanges': {
		items: Array<GemCrmProjectCandidateLogResponse>;
		pagination?: {
			total?: number | null;
			total_pages?: number | null;
			first_page?: number | null;
			last_page?: number | null;
			page?: number | null;
			previous_page?: number | null;
			next_page?: number | null;
			per_page_served?: number | null;
			max_per_page?: number | null;
		} | null;
	};
	'projects.create': GemCrmProject;
	'projects.get': GemCrmProject;
	'projects.list': {
		items: Array<GemCrmProject>;
		pagination?: {
			total?: number | null;
			total_pages?: number | null;
			first_page?: number | null;
			last_page?: number | null;
			page?: number | null;
			previous_page?: number | null;
			next_page?: number | null;
			per_page_served?: number | null;
			max_per_page?: number | null;
		} | null;
	};
	'projects.update': GemCrmProject;
	'scheduledInterviews.create': GemAtsCreatedScheduledInterview;
	'scheduledInterviews.delete': GemAtsMessage;
	'scheduledInterviews.get': GemAtsScheduledInterview;
	'scheduledInterviews.list': {
		items: Array<GemAtsScheduledInterview>;
		pagination?: {
			total?: number | null;
			total_pages?: number | null;
			first_page?: number | null;
			last_page?: number | null;
			page?: number | null;
			previous_page?: number | null;
			next_page?: number | null;
			per_page_served?: number | null;
			max_per_page?: number | null;
		} | null;
	};
	'scheduledInterviews.listForApplication': {
		items: Array<GemAtsScheduledInterview>;
		pagination?: {
			total?: number | null;
			total_pages?: number | null;
			first_page?: number | null;
			last_page?: number | null;
			page?: number | null;
			previous_page?: number | null;
			next_page?: number | null;
			per_page_served?: number | null;
			max_per_page?: number | null;
		} | null;
	};
	'scheduledInterviews.update': GemAtsScheduledInterview;
	'scorecards.create': GemAtsCreatedScorecard;
	'scorecards.get': GemAtsScorecard;
	'scorecards.list': {
		items: Array<GemAtsScorecard>;
		pagination?: {
			total?: number | null;
			total_pages?: number | null;
			first_page?: number | null;
			last_page?: number | null;
			page?: number | null;
			previous_page?: number | null;
			next_page?: number | null;
			per_page_served?: number | null;
			max_per_page?: number | null;
		} | null;
	};
	'sequences.get': GemCrmSequenceResponse;
	'sequences.list': {
		items: Array<GemCrmSequenceResponse>;
		pagination?: {
			total?: number | null;
			total_pages?: number | null;
			first_page?: number | null;
			last_page?: number | null;
			page?: number | null;
			previous_page?: number | null;
			next_page?: number | null;
			per_page_served?: number | null;
			max_per_page?: number | null;
		} | null;
	};
	'sources.get': GemAtsSource;
	'sources.list': {
		items: Array<GemAtsSource>;
		pagination?: {
			total?: number | null;
			total_pages?: number | null;
			first_page?: number | null;
			last_page?: number | null;
			page?: number | null;
			previous_page?: number | null;
			next_page?: number | null;
			per_page_served?: number | null;
			max_per_page?: number | null;
		} | null;
	};
	'users.list': {
		items: Array<GemCrmUser>;
		pagination?: {
			total?: number | null;
			total_pages?: number | null;
			first_page?: number | null;
			last_page?: number | null;
			page?: number | null;
			previous_page?: number | null;
			next_page?: number | null;
			per_page_served?: number | null;
			max_per_page?: number | null;
		} | null;
	};
};
