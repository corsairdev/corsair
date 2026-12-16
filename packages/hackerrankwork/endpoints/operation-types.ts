// Generated from HackerRankWork's OpenAPI spec (https://www.hackerrank.com/apidoc,
// fetched 2026-12-11); hackerrankwork-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every declared field optional and nullable. Zod preserves additional
// response fields at runtime. Regenerate rather than edit.

export type HackerRankWorkJsonValue =
	| null
	| boolean
	| number
	| string
	| HackerRankWorkJsonValue[]
	| { [key: string]: HackerRankWorkJsonValue | undefined };

export const HACKERRANKWORK_OPERATION_IDS = [
	'auditLogs.list',
	'auditLogs.listByCursor',
	'candidates.search',
	'interviewTemplates.addQuestions',
	'interviewTemplates.create',
	'interviewTemplates.delete',
	'interviewTemplates.get',
	'interviewTemplates.list',
	'interviewTemplates.removeQuestion',
	'interviewTemplates.share',
	'interviewTemplates.unshare',
	'interviewTemplates.update',
	'interviews.create',
	'interviews.delete',
	'interviews.get',
	'interviews.getTranscript',
	'interviews.list',
	'interviews.listNotes',
	'interviews.update',
	'interviews.upsertNote',
	'inviteTemplates.get',
	'inviteTemplates.list',
	'memberships.add',
	'memberships.get',
	'memberships.list',
	'memberships.remove',
	'questions.create',
	'questions.generateCodeStubs',
	'questions.get',
	'questions.list',
	'questions.update',
	'questions.updateCodeStubs',
	'teams.create',
	'teams.delete',
	'teams.get',
	'teams.list',
	'teams.update',
	'testCandidates.cancelInvite',
	'testCandidates.deleteReport',
	'testCandidates.get',
	'testCandidates.invite',
	'testCandidates.list',
	'testCandidates.search',
	'testCandidates.update',
	'testCases.create',
	'testCases.delete',
	'testCases.deleteAll',
	'testCases.update',
	'tests.archive',
	'tests.create',
	'tests.delete',
	'tests.get',
	'tests.list',
	'tests.listInviters',
	'tests.update',
	'users.create',
	'users.get',
	'users.list',
	'users.lock',
	'users.search',
	'users.update',
] as const;

export type HackerRankWorkOperationId =
	(typeof HACKERRANKWORK_OPERATION_IDS)[number];

export type HackerRankWorkInCandidateAccommodationsInput = {
	/** A percentage of the test duration to be added as additional time. Value must be greater than 0. */
	additional_time_percent?: number;
};

export type HackerRankWorkInCandidateInformationInput = {
	/** Full name of the candidate. */
	name?: string;
	/** Email address of the candidate. */
	email: string;
};

export type HackerRankWorkInExplicitSharingRoleGrantInput = {
	/** Type of entity to grant access to */
	rollable_type: 'user' | 'team' | 'company';
	/** ID of the user or team to grant access to. Not required when rollable_type is "company" */
	rollable_id?: number;
	/** Sharing role to grant */
	role_name: 'viewer' | 'editor';
};

export type HackerRankWorkInExplicitSharingRoleRevokeInput = {
	/** Type of entity to revoke access from */
	rollable_type: 'user' | 'team' | 'company';
	/** ID of the user or team to revoke access from. Not required when rollable_type is "company" */
	rollable_id?: number;
};

export type HackerRankWorkInUserTeamCreateInput = {
	/** Id of the team */
	id: string;
};

export type HackerRankWorkInWebhookAuthenticationInput =
	| {
			type: 'bearer_token';
			data: {
				token: string;
			};
	  }
	| {
			type: 'basic_auth';
			data: {
				username: string;
				password: string;
			};
	  };

/** A metric record with a shared type , status , and metric_data shape. The attempt-level attempt_metrics field contains AI fluency; the per-question metrics array can contain AI fluency or code quality. The contents of metric_data depend on the metric type. AI fluency is an evolving feature — data… */
export type HackerRankWorkAttemptMetric = {
	/** Metric type. Known values are "ai_fluency" and "code_quality"; attempt-level metrics currently contain only "ai_fluency". */
	type?: string | null;
	/** "available" when metric_data is present, or "not_applicable" when no usable metric data is available (the metric_data field is omitted). For code quality, metric_data.status separately describes report processing and may be "in progress", "failed", or another report status. */
	status?: string | null;
	/** Present only when status is "available". Fields: ai_fluency_grade (string) — Overall grade: A , B , C , or NA . Absent on older records that predate grading — those records contain only ai_fluency_summary . ai_fluency_summary (array of strings) — Human-readable summary sentences describing the… */
	metric_data?: Record<string, HackerRankWorkJsonValue> | null;
};

export type HackerRankWorkAuditLogCursorPage = {
	/** Audit Log records in the current cursor page. */
	data?: Array<HackerRankWorkAuditLogIndex> | null;
	/** Number of Audit Log records returned in this page. */
	page_total?: number | null;
	/** Whether another page is available. */
	has_more?: boolean | null;
	/** Opaque token for the next page. Null when has_more is false. */
	next_cursor?: string | null;
	/** Exact number of matching Audit Log records. Included only when include_total=true is supplied on the first request. */
	total?: number | null;
};

export type HackerRankWorkAuditLogIndex = {
	/** ID of the changed object */
	source_id?: number | null;
	/** Name of the changed object */
	source_type?: string | null;
	/** User, who changed the object */
	user?: string | null;
	/** Action, which triggered the changes(create, update, destroy) */
	action?: string | null;
	/** List of changed fields */
	modified_fields?: Array<string> | null;
	/** Timestamp at which these changes was made */
	created_at?: string | null;
};

export type HackerRankWorkCandidateSearchAttemptResult = {
	/** ID of the test attempt. */
	attempt_id?: string | null;
	/** ID of the test. */
	test_id?: string | null;
	/** Score of the candidate for this attempt. */
	score?: number | null;
	/** Percentage score of the candidate for this attempt. */
	percentage_score?: number | null;
	/** Time at which candidate started the test attempt. */
	attempt_starttime?: string | null;
	/** Time at which candidate ended the test attempt. */
	attempt_endtime?: string | null;
};

export type HackerRankWorkCandidateSearchResult = {
	/** Unique identifier of the candidate. */
	uuid?: string | null;
	/** Name of the candidate. */
	name?: string | null;
	/** Email address of the candidate. */
	email?: string | null;
	/** Time at which the candidate was created. */
	created_at?: string | null;
	/** Time at which the candidate was last updated. */
	updated_at?: string | null;
	/** All accessible test attempt results for this candidate. */
	attempts?: Array<HackerRankWorkCandidateSearchAttemptResult> | null;
};

export type HackerRankWorkInterviewIndex = {
	/** ID of interview */
	id?: string | null;
	/** Scheduled start time */
	from?: string | null;
	/** Scheduled end time */
	to?: string | null;
	/** Status of interview */
	status?: string | null;
	/** User who created this interview */
	user?: number | null;
	/** Time stamp at which interview was created */
	created_at?: string | null;
	/** Time stamp at which interview was last updated */
	updated_at?: string | null;
	/** Title of interview */
	title?: string | null;
	/** Feedback provided by interviewer in the interview */
	feedback?: string | null;
	/** Interviewer's final assessment */
	thumbs_up?: number | null;
	/** Notes for interviewer */
	notes?: string | null;
	/** List of interviewers to invite for the interview. You can either send an array of interviewer' ' emails or an array of the type: [{email: 'example@company.com', name: 'Interviewer'}] . On update, this value is only read to replace the existing interviewers when replace_interviewers is set to true. */
	interviewers?: Array<string> | null;
	/** Candidate to invite for the interview. In responses, tos_accepted_at is when the candidate accepted the consent on the login page, and tos_acknowledge_text is the exact consent text they agreed to, including your company's custom interview disclaimer. Both are null until the candidate joins. */
	candidate?: Record<string, HackerRankWorkJsonValue> | null;
	/** Any additional information related to the interview. */
	metadata?: Record<string, HackerRankWorkJsonValue> | null;
	/** Timestamp when the interview actually starts - when both the candidate and at least one interviewer are in the session. If the virtual lobby is enabled, this is after the candidate has been admitted. */
	started_at?: string | null;
	/** Timestamp at which the interview status was changed to ended */
	ended_at?: string | null;
	/** ID of the interview template */
	interview_template_id?: number | null;
	/** If set to true, AI assistant will be available for this interview. Applicable only when AI add-on and AI assistant setting are enabled for the company. */
	ai_assistant_available?: boolean | null;
	/** Whether the interview is set to use the HackerRank Desktop App. Always true when the company setting is Always on. */
	desktop_app_enabled?: boolean | null;
};

export type HackerRankWorkInterviewNote = {
	/** ID of the note */
	note_id?: number | null;
	/** ID of the user who wrote the note */
	evaluator_id?: number | null;
	/** Full name of the user who wrote the note */
	evaluator_name?: string | null;
	/** Content of the note */
	content?: string | null;
	/** Time at which the note was last updated */
	updated_at?: string | null;
	/** Whether the note belongs to the current user and can be updated by them */
	editable?: boolean | null;
};

export type HackerRankWorkInterviewNotesShow = {
	/** Interviewer notes for the interview */
	notes?: Array<HackerRankWorkInterviewNote> | null;
};

export type HackerRankWorkInterviewShow = {
	/** ID of interview */
	id?: string | null;
	/** Scheduled start time */
	from?: string | null;
	/** Scheduled end time */
	to?: string | null;
	/** Status of interview */
	status?: string | null;
	/** User who created this interview */
	user?: number | null;
	/** Time stamp at which interview was created */
	created_at?: string | null;
	/** Time stamp at which interview was last updated */
	updated_at?: string | null;
	/** Title of interview */
	title?: string | null;
	/** Feedback provided by interviewer in the interview */
	feedback?: string | null;
	/** Interviewer's final assessment */
	thumbs_up?: number | null;
	/** Notes for interviewer */
	notes?: string | null;
	/** List of interviewers to invite for the interview. You can either send an array of interviewer' ' emails or an array of the type: [{email: 'example@company.com', name: 'Interviewer'}] . On update, this value is only read to replace the existing interviewers when replace_interviewers is set to true. */
	interviewers?: Array<string> | null;
	/** Candidate to invite for the interview. In responses, tos_accepted_at is when the candidate accepted the consent on the login page, and tos_acknowledge_text is the exact consent text they agreed to, including your company's custom interview disclaimer. Both are null until the candidate joins. */
	candidate?: Record<string, HackerRankWorkJsonValue> | null;
	/** Any additional information related to the interview. */
	metadata?: Record<string, HackerRankWorkJsonValue> | null;
	/** Timestamp when the interview actually starts - when both the candidate and at least one interviewer are in the session. If the virtual lobby is enabled, this is after the candidate has been admitted. */
	started_at?: string | null;
	/** Timestamp at which the interview status was changed to ended */
	ended_at?: string | null;
	/** ID of the interview template */
	interview_template_id?: number | null;
	/** If set to true, AI assistant will be available for this interview. Applicable only when AI add-on and AI assistant setting are enabled for the company. */
	ai_assistant_available?: boolean | null;
	/** Whether the interview is set to use the HackerRank Desktop App. Always true when the company setting is Always on. */
	desktop_app_enabled?: boolean | null;
};

export type HackerRankWorkInterviewTemplateIndex = {
	/** ID of interview template */
	id?: (number | string) | null;
	/** Name of the interview template */
	name?: string | null;
	/** Timestamp at which interview template was created */
	created_at?: string | null;
	/** Status of interview template (0: Deleted, 1: Active) */
	status?: number | null;
	/** User who created this interview template */
	user?: number | null;
	/** Array of role unique IDs associated with the interview template */
	roles?: Array<string> | null;
	/** Team sharing permission level (0: None, 1: Read, 2: Write, 3: Delete) */
	team_share?: number | null;
	/** Array of question IDs associated with the interview template */
	questions?: Array<string | number> | null;
	/** ID of the scorecard associated with the interview template */
	scorecard?: number | null;
	/** Whether all questions from this template can be imported at once (true when template has 5 or fewer questions) */
	import_template?: boolean | null;
	/** Whether current user has editor access to the template */
	editor_access?: boolean | null;
};

export type HackerRankWorkInterviewTemplateShow = {
	/** ID of interview template */
	id?: (number | string) | null;
	/** Name of the interview template */
	name?: string | null;
	/** Timestamp at which interview template was created */
	created_at?: string | null;
	/** Status of interview template (0: Deleted, 1: Active) */
	status?: number | null;
	/** User who created this interview template */
	user?: number | null;
	/** Array of role unique IDs associated with the interview template */
	roles?: Array<string> | null;
	/** Team sharing permission level (0: None, 1: Read, 2: Write, 3: Delete) */
	team_share?: number | null;
	/** Array of question IDs associated with the interview template */
	questions?: Array<string | number> | null;
	/** ID of the scorecard associated with the interview template */
	scorecard?: number | null;
	/** Whether all questions from this template can be imported at once (true when template has 5 or fewer questions) */
	import_template?: boolean | null;
	/** Whether current user has editor access to the template */
	editor_access?: boolean | null;
};

export type HackerRankWorkInterviewTranscriptMessage = {
	/** Full name of the speaker */
	author?: string | null;
	/** Unix timestamp indicating when the sentence was spoken */
	timestamp?: number | null;
	/** Transcribed text */
	text?: string | null;
	/** True if the speaker is the candidate; otherwise, false */
	candidate?: boolean | null;
	/** Unique message identifier */
	messageId?: string | null;
	/** Email of the speaker */
	email?: string | null;
};

export type HackerRankWorkInterviewTranscriptShow = {
	/** Messages in the transcript */
	messages?: Array<HackerRankWorkInterviewTranscriptMessage> | null;
};

export type HackerRankWorkInvitersIndex = {
	/** ID of the user */
	id?: string | null;
	/** Email address of user */
	email?: string | null;
	/** First name of user */
	firstname?: string | null;
	/** last name of user */
	lastname?: string | null;
	/** Role of user */
	role?: string | null;
	/** Current status of user. While querying, by default only active users will be returned */
	status?: string | null;
	/** Phone number of the user */
	phone?: string | null;
	/** Timezone of the user */
	timezone?: string | null;
	/** Whether user has permission to create questions */
	questions_permission?: number | null;
	/** Whether user has permission to create tests */
	tests_permission?: number | null;
	/** Whether user has permission to create interviews */
	interviews_permission?: number | null;
	/** Whether user has permission to create candidates */
	candidates_permission?: number | null;
	/** List of teams user belongs to. */
	teams?: Array<string> | null;
	/** Number of candidates invited by the user */
	candidates_invited?: number | null;
	/** Whether the user email is activated or not. */
	activated?: boolean | null;
};

export type HackerRankWorkQuestionIndex = {
	/** ID of question */
	id?: string | null;
	/** Unique ID of question */
	unique_id?: string | null;
	/** Type of question */
	type?: string | null;
	/** ID of the user who created this question */
	owner?: string | null;
	/** Time stamp at which this question was created */
	created_at?: string | null;
	/** Current status of this question */
	status?: string | null;
	/** Internal notes for the question. This will be rendered as HTML */
	internal_notes?: string | null;
	/** Name of the question */
	name?: string | null;
	/** Languages available for this question. This is only available for code/approx question types. */
	languages?: Array<string> | null;
	/** Problem statement for the question. Note: This will be rendered as HTML */
	problem_statement?: string | null;
	/** Recommended time in minutes to solve the question */
	recommended_duration?: number | null;
	/** Array of tags to associate with this question */
	tags?: Array<string> | null;
	/** Maximum score of the question */
	max_score?: number | null;
	/** Array of options available for multiple choice questions. This is only available for mcq / multiple_mcq question types. Example: ["option1", "option2", "option3"] */
	options?: Array<string> | null;
	/** Index (starting from 1) of the correct option for type mcq Example: 1 for the first option in the options array Indices (starting from 1) of the correct options for type multiple_mcq Example: [2, 3] for the second and third options in the options array */
	answer?: (number | Array<HackerRankWorkJsonValue>) | null;
};

export type HackerRankWorkQuestionScore = {
	/** Score of candidate in this question */
	score?: number | null;
	/** Whether the candidate has answered this question or not */
	answered?: boolean | null;
	/** Answer of the candidate for this question */
	answer?: string | null;
	/** Name of the question */
	name?: string | null;
	/** Preview of the question */
	preview?: string | null;
	/** Question metrics, including AI fluency via additional_fields=questions.ai_fluency and code quality via additional_fields=questions.code_quality on the show candidate endpoint. List and search ignore code quality. AI fluency is computed for AI-assisted question types; code quality includes the… */
	metrics?: Array<HackerRankWorkAttemptMetric> | null;
};

export type HackerRankWorkQuestionShow = {
	/** ID of question */
	id?: string | null;
	/** Unique ID of question */
	unique_id?: string | null;
	/** Type of question */
	type?: string | null;
	/** ID of the user who created this question */
	owner?: string | null;
	/** Time stamp at which this question was created */
	created_at?: string | null;
	/** Current status of this question */
	status?: string | null;
	/** Internal notes for the question. This will be rendered as HTML */
	internal_notes?: string | null;
	/** Name of the question */
	name?: string | null;
	/** Languages available for this question. This is only available for code/approx question types. */
	languages?: Array<string> | null;
	/** Problem statement for the question. Note: This will be rendered as HTML */
	problem_statement?: string | null;
	/** Recommended time in minutes to solve the question */
	recommended_duration?: number | null;
	/** Array of tags to associate with this question */
	tags?: Array<string> | null;
	/** Maximum score of the question */
	max_score?: number | null;
	/** Array of options available for multiple choice questions. This is only available for mcq / multiple_mcq question types. Example: ["option1", "option2", "option3"] */
	options?: Array<string> | null;
	/** Index (starting from 1) of the correct option for type mcq Example: 1 for the first option in the options array Indices (starting from 1) of the correct options for type multiple_mcq Example: [2, 3] for the second and third options in the options array */
	answer?: (number | Array<HackerRankWorkJsonValue>) | null;
};

export type HackerRankWorkTeamIndex = {
	/** ID of the team */
	id?: string | null;
	/** Name of the team */
	name?: string | null;
	/** User who created this team */
	owner?: string | null;
	/** Timestamp at which this team is created */
	created_at?: string | null;
	/** Count of recruiters of this team */
	recruiter_count?: number | null;
	/** Count of developers of this team */
	developer_count?: number | null;
	/** Limit of recruiters of this team */
	recruiter_cap?: number | null;
	/** Limit of developers of this team */
	developer_cap?: number | null;
	/** The display name for invite emails sent to candidates */
	invite_as?: string | null;
	/** Locations of this team */
	locations?: Array<string> | null;
	/** Departments of developers of this team */
	departments?: Array<string> | null;
};

export type HackerRankWorkTeamShow = {
	/** ID of the team */
	id?: string | null;
	/** Name of the team */
	name?: string | null;
	/** User who created this team */
	owner?: string | null;
	/** Timestamp at which this team is created */
	created_at?: string | null;
	/** Count of recruiters of this team */
	recruiter_count?: number | null;
	/** Count of developers of this team */
	developer_count?: number | null;
	/** Limit of recruiters of this team */
	recruiter_cap?: number | null;
	/** Limit of developers of this team */
	developer_cap?: number | null;
	/** The display name for invite emails sent to candidates */
	invite_as?: string | null;
	/** Locations of this team */
	locations?: Array<string> | null;
	/** Departments of developers of this team */
	departments?: Array<string> | null;
};

export type HackerRankWorkTemplateIndex = {
	/** ID of template */
	id?: string | null;
	/** Name of the template */
	name?: string | null;
	/** Subject of the template */
	subject?: string | null;
	/** HTML content of the template */
	content?: string | null;
	/** Invite template is default or not */
	default?: boolean | null;
	/** Time stamp at which this template was created */
	created_at?: string | null;
	/** Time stamp at which this template was last updated */
	updated_at?: string | null;
	/** ID of the user who created this template */
	user?: string | null;
};

export type HackerRankWorkTemplateShow = {
	/** ID of template */
	id?: string | null;
	/** Name of the template */
	name?: string | null;
	/** Subject of the template */
	subject?: string | null;
	/** HTML content of the template */
	content?: string | null;
	/** Invite template is default or not */
	default?: boolean | null;
	/** Time stamp at which this template was created */
	created_at?: string | null;
	/** Time stamp at which this template was last updated */
	updated_at?: string | null;
	/** ID of the user who created this template */
	user?: string | null;
};

export type HackerRankWorkTestCandidateIndex = {
	/** ID of the test candidate. */
	id?: string | null;
	/** Full name of the candidate. */
	full_name?: string | null;
	/** Email address of the candidate. */
	email?: string | null;
	/** Score of the candidate if they have attempted the test. */
	score?: number | null;
	/** Test for the candidate. */
	test?: string | null;
	/** User who invited this candidate. */
	user?: string | null;
	/** Time at which candidate started the test. This will be null if candidate has not attempted the test yet. */
	attempt_starttime?: string | null;
	/** Time at which candidate ended the test. This will be null if candidate has not attempted the test yet. */
	attempt_endtime?: string | null;
	/** List of events that occurred during the attempt. Each event contains fields: id , attempt_id , event (event type), data (event-specific data), inserttime (timestamp). List of events: 1 - Logged in to the test 2 - Viewed question list 3 - Viewed question. Will get qid , qno , question_version… */
	attempt_events?: Array<string> | null;
	/** This indicates the current status of the candidate. Can be between -1 to 7. -1 indicates that candidate is currently invited, while 7 indicates that candidates has completed the test and a report has been generated for the candidate. All other intermediate states are internal and should not be used. */
	status?: number | null;
	/** This indicates the current state of the candidate application. Value can be from 0 to 22. */
	ats_state?: number | null;
	/** Consolidated view of all integrity-related signals for an attempt. Possible values: "High" (high risk), "Medium" (medium risk), "No Issues Detected" (no integrity issues found), nil (not evaluated) */
	integrity_status?: string | null;
	/** Detailed text summary of integrity-related signals for an attempt. Contains formatted text describing specific integrity issues detected (e.g., tab switches, code similarity, secure mode violations). null if not evaluated */
	integrity_summary?: string | null;
	/** Whether an invite email has been sent to candidate or not. */
	invite_email_done?: boolean | null;
	/** Whether this invite is still valid or not. */
	invite_valid?: boolean | null;
	/** Timestamp of when candidate was invited for the test. */
	invited_on?: string | null;
	/** Time from when invite for this test candidate is valid. Null value in this field indicates that invite is permanently valid. */
	invite_valid_from?: string | null;
	/** Time till when invite for this test candidate is valid. Null value in this field indicates that invite is permanently valid. */
	invite_valid_to?: string | null;
	/** Customizable metadata that can be set for a candidate. This must be a valid JSON object. */
	invite_metadata?: Record<string, HackerRankWorkJsonValue> | null;
	/** Email address of the evaluator, if different from the test admins and owner. */
	evaluator_email?: string | null;
	/** Candidate will be redirected to this URL when the test gets over. By default, they are sent to the feedback page. */
	test_finish_url?: string | null;
	/** Flag to send score and status updates to the test_result_url. Please set to "true" if you accept updates. Default is "false". */
	accept_result_updates?: boolean | null;
	/** List of tags associated with this candidate. */
	tags?: Array<string> | null;
	/** Score of candidate split per tag. */
	scores_tags_split?: Record<string, HackerRankWorkJsonValue> | null;
	/** Score of candidate split per skill. */
	scores_skills_split?: Record<string, HackerRankWorkJsonValue> | null;
	/** Added time for this candidate, in minutes. */
	added_time?: string | null;
	/** Unclaimed added time for this candidate. */
	unclaimed_added_time?: number | null;
	/** All the comments left on the summary tab of the report. For comments left on individual questions, expand questions field too. */
	comments?: Record<string, HackerRankWorkJsonValue> | null;
	/** Performance summary of the candidates, including details about the candidates test results and AI-generated summaries. */
	performance_summary?: string | null;
	/** Overall AI Interviewer candidate summary, or null when unavailable. */
	ai_interviewer_overall_summary?: string | null;
	/** Section-wise breakdown of the AI Interviewer evaluation (AI Interviewer tests only). Each item has [ index , name , type , score , max_score , percentage_score , summary , competencies ]. The maximum section score is 5; percentage_score is the section score divided by 5, multiplied by 100. The… */
	ai_interviewer_sections_split?: Array<string> | null;
	/** Question wise score split for this candidate in this attempt. List of fields when questions is expanded:[ answered , answers , score , plagiarism , name , preview , type , max_score , comments ] plagiarism is an object and has the fields [ solve_id , test_candidate_id , email , similarity ]… */
	questions?: Record<string, HackerRankWorkJsonValue> | null;
	/** [DEPRECATED] Question wise details of plagiarism. This field is deprecated. Please use integrity_status and integrity_summary instead. */
	plagiarism?: Record<string, HackerRankWorkJsonValue> | null;
	/** [DEPRECATED] Whether this candidate has been flagged as plagiarized or not. This field is deprecated. Please use integrity_status and integrity_summary instead. */
	plagiarism_status?: boolean | null;
	/** [DEPRECATED] This gives the question level measure of candidate's code similarity. Candidate's code is compared with that of other candidates for the specific question. Maximum similarity percentage at the time of test submission is returned. This field is deprecated. Please use integrity_status… */
	max_code_similarity?: Record<string, HackerRankWorkJsonValue> | null;
	/** Feedback given by the candidate at the end of the test. */
	feedback?: string | null;
	/** Percentage score of the candidate for the test. For an AI Interviewer five-point round with a valid overall rating, the response also includes max_score of 5. */
	percentage_score?: number | null;
	/** AI fluency data for the candidate's attempt as a whole. Opt-in via additional_fields=attempt_metrics.ai_fluency . Only present once the candidate's top-level status is 7 (completed); omitted entirely until then, even if requested. See AttemptMetric for the record shape. */
	attempt_metrics?: Array<HackerRankWorkAttemptMetric> | null;
	/** When candidate_tab_switch is enabled for the test, this field returns the number of times this candidate went out of window. */
	out_of_window_events?: number | null;
	/** When candidate_tab_switch is enabled for the test, this field returns the number of seconds this candidate went out of window. */
	out_of_window_duration?: number | null;
	/** When enable_secure_assessment_mode is enabled for the test, this field returns the number of times this candidate exited secure/fullscreen mode. */
	secure_mode_exit_count?: number | null;
	/** When enable_secure_assessment_mode is enabled for the test, this field returns the total number of seconds this candidate spent outside secure/fullscreen mode. */
	secure_mode_exit_duration?: number | null;
	/** when track_editor_paste is enabled for the test, this field returns the number of times this candidate pasted a piece of code. */
	editor_paste_count?: number | null;
};

export type HackerRankWorkTestCandidateShow = {
	/** ID of the test candidate. */
	id?: string | null;
	/** Full name of the candidate. */
	full_name?: string | null;
	/** Email address of the candidate. */
	email?: string | null;
	/** Score of the candidate if they have attempted the test. */
	score?: number | null;
	/** Test for the candidate. */
	test?: string | null;
	/** User who invited this candidate. */
	user?: string | null;
	/** Time at which candidate started the test. This will be null if candidate has not attempted the test yet. */
	attempt_starttime?: string | null;
	/** Time at which candidate ended the test. This will be null if candidate has not attempted the test yet. */
	attempt_endtime?: string | null;
	/** List of events that occurred during the attempt. Each event contains fields: id , attempt_id , event (event type), data (event-specific data), inserttime (timestamp). List of events: 1 - Logged in to the test 2 - Viewed question list 3 - Viewed question. Will get qid , qno , question_version… */
	attempt_events?: Array<string> | null;
	/** This indicates the current status of the candidate. Can be between -1 to 7. -1 indicates that candidate is currently invited, while 7 indicates that candidates has completed the test and a report has been generated for the candidate. All other intermediate states are internal and should not be used. */
	status?: number | null;
	/** This indicates the current state of the candidate application. Value can be from 0 to 22. */
	ats_state?: number | null;
	/** Consolidated view of all integrity-related signals for an attempt. Possible values: "High" (high risk), "Medium" (medium risk), "No Issues Detected" (no integrity issues found), nil (not evaluated) */
	integrity_status?: string | null;
	/** Detailed text summary of integrity-related signals for an attempt. Contains formatted text describing specific integrity issues detected (e.g., tab switches, code similarity, secure mode violations). null if not evaluated */
	integrity_summary?: string | null;
	/** Whether an invite email has been sent to candidate or not. */
	invite_email_done?: boolean | null;
	/** Whether this invite is still valid or not. */
	invite_valid?: boolean | null;
	/** Timestamp of when candidate was invited for the test. */
	invited_on?: string | null;
	/** Time from when invite for this test candidate is valid. Null value in this field indicates that invite is permanently valid. */
	invite_valid_from?: string | null;
	/** Time till when invite for this test candidate is valid. Null value in this field indicates that invite is permanently valid. */
	invite_valid_to?: string | null;
	/** Customizable metadata that can be set for a candidate. This must be a valid JSON object. */
	invite_metadata?: Record<string, HackerRankWorkJsonValue> | null;
	/** Email address of the evaluator, if different from the test admins and owner. */
	evaluator_email?: string | null;
	/** Candidate will be redirected to this URL when the test gets over. By default, they are sent to the feedback page. */
	test_finish_url?: string | null;
	/** Flag to send score and status updates to the test_result_url. Please set to "true" if you accept updates. Default is "false". */
	accept_result_updates?: boolean | null;
	/** List of tags associated with this candidate. */
	tags?: Array<string> | null;
	/** Score of candidate split per tag. */
	scores_tags_split?: Record<string, HackerRankWorkJsonValue> | null;
	/** Score of candidate split per skill. */
	scores_skills_split?: Record<string, HackerRankWorkJsonValue> | null;
	/** Added time for this candidate, in minutes. */
	added_time?: string | null;
	/** Unclaimed added time for this candidate. */
	unclaimed_added_time?: number | null;
	/** All the comments left on the summary tab of the report. For comments left on individual questions, expand questions field too. */
	comments?: Record<string, HackerRankWorkJsonValue> | null;
	/** Performance summary of the candidates, including details about the candidates test results and AI-generated summaries. */
	performance_summary?: string | null;
	/** Overall AI Interviewer candidate summary, or null when unavailable. */
	ai_interviewer_overall_summary?: string | null;
	/** Section-wise breakdown of the AI Interviewer evaluation (AI Interviewer tests only). Each item has [ index , name , type , score , max_score , percentage_score , summary , competencies ]. The maximum section score is 5; percentage_score is the section score divided by 5, multiplied by 100. The… */
	ai_interviewer_sections_split?: Array<string> | null;
	questions?: HackerRankWorkQuestionScore | null;
	/** [DEPRECATED] Question wise details of plagiarism. This field is deprecated. Please use integrity_status and integrity_summary instead. */
	plagiarism?: Record<string, HackerRankWorkJsonValue> | null;
	/** [DEPRECATED] Whether this candidate has been flagged as plagiarized or not. This field is deprecated. Please use integrity_status and integrity_summary instead. */
	plagiarism_status?: boolean | null;
	/** [DEPRECATED] This gives the question level measure of candidate's code similarity. Candidate's code is compared with that of other candidates for the specific question. Maximum similarity percentage at the time of test submission is returned. This field is deprecated. Please use integrity_status… */
	max_code_similarity?: Record<string, HackerRankWorkJsonValue> | null;
	/** Feedback given by the candidate at the end of the test. */
	feedback?: string | null;
	/** Percentage score of the candidate for the test. For an AI Interviewer five-point round with a valid overall rating, the response also includes max_score of 5. */
	percentage_score?: number | null;
	/** AI fluency data for the candidate's attempt as a whole. Opt-in via additional_fields=attempt_metrics.ai_fluency . Only present once the candidate's top-level status is 7 (completed); omitted entirely until then, even if requested. See AttemptMetric for the record shape. */
	attempt_metrics?: Array<HackerRankWorkAttemptMetric> | null;
	/** When candidate_tab_switch is enabled for the test, this field returns the number of times this candidate went out of window. */
	out_of_window_events?: number | null;
	/** When candidate_tab_switch is enabled for the test, this field returns the number of seconds this candidate went out of window. */
	out_of_window_duration?: number | null;
	/** When enable_secure_assessment_mode is enabled for the test, this field returns the number of times this candidate exited secure/fullscreen mode. */
	secure_mode_exit_count?: number | null;
	/** When enable_secure_assessment_mode is enabled for the test, this field returns the total number of seconds this candidate spent outside secure/fullscreen mode. */
	secure_mode_exit_duration?: number | null;
	/** when track_editor_paste is enabled for the test, this field returns the number of times this candidate pasted a piece of code. */
	editor_paste_count?: number | null;
};

export type HackerRankWorkTestsIndex = {
	/** ID of the test */
	id?: string | null;
	/** Candidate facing ID of the test */
	unique_id?: string | null;
	/** Name of the test. */
	name?: string | null;
	/** If set, then logins before this time will be disabled. Candidates already logged in will not be affected. */
	starttime?: string | null;
	/** If set, then logins after this time will be disabled. Candidates who are already logged in will be able to give the test normally even after endtime. */
	endtime?: string | null;
	/** Duration of test in minutes. */
	duration?: number | null;
	/** User who created this test. */
	owner?: string | null;
	/** HTML for instructions displayed to candidate in the test login page. */
	instructions?: string | null;
	/** Whether this test has been 'starred' by the user of the api */
	starred?: boolean | null;
	/** Timestamp when this test was created */
	created_at?: string | null;
	/** Current state of the test */
	state?: string | null;
	/** Whether this test is locked or not. Locked test cannot be edited, however candidates can be invited to the test. */
	locked?: boolean | null;
	/** Describes if this test is currently in Draft( true )/Published( false ) state. Candidates can only be invited for published tests. */
	draft?: boolean | null;
	/** List of languages available in the test for coding and approximate questions. Note: *null* in this fields means that all languages are enabled */
	languages?: Array<string> | null;
	/** Candidate will be asked to agree to this text before logging into the test. */
	custom_acknowledge_text?: string | null;
	/** If set, then candidates scoring equal or more than this value will automatically be placed into "Qualified" bucket, while candidates scoring less will be placed in "Failed" bucket */
	cutoff_score?: number | null;
	/** If set to true then candidate will not be able to see compile button for coding and approximate type questions. */
	hide_compile_test?: boolean | null;
	/** List of tags associated with this test */
	tags?: Array<string> | null;
	/** List of role ids associated with this test. */
	role_ids?: Array<string> | null;
	/** Experience levels associated with this test. */
	experience?: Array<string> | null;
	/** List of question ids associated with this test. */
	questions?: Array<string> | null;
	/** Section slot data for the test. */
	sections?: Record<string, HackerRankWorkJsonValue> | null;
	/** Score to deduct from total score per incorect MCQ question */
	mcq_incorrect_score?: number | null;
	/** Score to add to total score per correct MCQ question */
	mcq_correct_score?: number | null;
	/** User who locked this test (if any). */
	locked_by?: string | null;
	/** If true than questions will be shuffled */
	shuffle_questions?: boolean | null;
	/** Test admins will also receive summary report mails when candidate completes a test. */
	test_admins?: Array<string> | null;
	/** If set to true then head and tail templates will not be shown to candidates. */
	hide_template?: boolean | null;
	/** If set to false, then candidate will not be asked to agree to acknowledgement text. */
	enable_acknowledgement?: boolean | null;
	/** If set to true, then this will force the candidate to turn their webcam on before starting the Test.We will take snapshots periodically during the Test, and you can view them in the Candidate's report.This corresponds to Image Proctoring setting under Integrity settings of a test By default this… */
	enable_proctoring?: boolean | null;
	/** If set to true, candidate webcam photos are analyzed using AI to detect suspicious activity.We will take snapshots periodically during the Test, and you can view them in the Candidate's report.This corresponds to Image analysis setting under Integrity settings of a test By default this field is… */
	enable_advanced_proctoring?: boolean | null;
	/** If set to true, then this will enable secure mode for the test.This corresponds to Secure mode setting under Integrity settings of a test By default this field is set to false . */
	enable_secure_assessment_mode?: boolean | null;
	/** If set to true, this detects whether a candidate has received help from an external source.This corresponds to AI Plagiarism setting under Integrity settings of a test By default this field is set to false . */
	enable_ml_plagiarism_analysis?: boolean | null;
	/** If set to true, this requires candidates to take a photo before starting the test.This corresponds to Photo Identification setting under Integrity settings of a test By default this field is set to false . */
	enable_photo_identification?: boolean | null;
	/** Configure IDE for candidates to solve Front-end, Back-end, and Full-stack questions. Default is set to ide . */
	ide_config?: string | null;
};

export type HackerRankWorkTestsShow = {
	/** ID of the test */
	id?: string | null;
	/** Candidate facing ID of the test */
	unique_id?: string | null;
	/** Name of the test. */
	name?: string | null;
	/** If set, then logins before this time will be disabled. Candidates already logged in will not be affected. */
	starttime?: string | null;
	/** If set, then logins after this time will be disabled. Candidates who are already logged in will be able to give the test normally even after endtime. */
	endtime?: string | null;
	/** Duration of test in minutes. */
	duration?: number | null;
	/** User who created this test. */
	owner?: string | null;
	/** HTML for instructions displayed to candidate in the test login page. */
	instructions?: string | null;
	/** Whether this test has been 'starred' by the user of the api */
	starred?: boolean | null;
	/** Timestamp when this test was created */
	created_at?: string | null;
	/** Current state of the test */
	state?: string | null;
	/** Whether this test is locked or not. Locked test cannot be edited, however candidates can be invited to the test. */
	locked?: boolean | null;
	/** Describes if this test is currently in Draft( true )/Published( false ) state. Candidates can only be invited for published tests. */
	draft?: boolean | null;
	/** List of languages available in the test for coding and approximate questions. Note: *null* in this fields means that all languages are enabled */
	languages?: Array<string> | null;
	/** Candidate will be asked to agree to this text before logging into the test. */
	custom_acknowledge_text?: string | null;
	/** If set, then candidates scoring equal or more than this value will automatically be placed into "Qualified" bucket, while candidates scoring less will be placed in "Failed" bucket */
	cutoff_score?: number | null;
	/** If set to true then candidate will not be able to see compile button for coding and approximate type questions. */
	hide_compile_test?: boolean | null;
	/** List of tags associated with this test */
	tags?: Array<string> | null;
	/** List of role ids associated with this test. */
	role_ids?: Array<string> | null;
	/** Experience levels associated with this test. */
	experience?: Array<string> | null;
	/** List of question ids associated with this test. */
	questions?: Array<string> | null;
	/** Section slot data for the test. */
	sections?: Record<string, HackerRankWorkJsonValue> | null;
	/** Score to deduct from total score per incorect MCQ question */
	mcq_incorrect_score?: number | null;
	/** Score to add to total score per correct MCQ question */
	mcq_correct_score?: number | null;
	/** User who locked this test (if any). */
	locked_by?: string | null;
	/** If true than questions will be shuffled */
	shuffle_questions?: boolean | null;
	/** Test admins will also receive summary report mails when candidate completes a test. */
	test_admins?: Array<string> | null;
	/** If set to true then head and tail templates will not be shown to candidates. */
	hide_template?: boolean | null;
	/** If set to false, then candidate will not be asked to agree to acknowledgement text. */
	enable_acknowledgement?: boolean | null;
	/** If set to true, then this will force the candidate to turn their webcam on before starting the Test.We will take snapshots periodically during the Test, and you can view them in the Candidate's report.This corresponds to Image Proctoring setting under Integrity settings of a test By default this… */
	enable_proctoring?: boolean | null;
	/** If set to true, candidate webcam photos are analyzed using AI to detect suspicious activity.We will take snapshots periodically during the Test, and you can view them in the Candidate's report.This corresponds to Image analysis setting under Integrity settings of a test By default this field is… */
	enable_advanced_proctoring?: boolean | null;
	/** If set to true, then this will enable secure mode for the test.This corresponds to Secure mode setting under Integrity settings of a test By default this field is set to false . */
	enable_secure_assessment_mode?: boolean | null;
	/** If set to true, this detects whether a candidate has received help from an external source.This corresponds to AI Plagiarism setting under Integrity settings of a test By default this field is set to false . */
	enable_ml_plagiarism_analysis?: boolean | null;
	/** If set to true, this requires candidates to take a photo before starting the test.This corresponds to Photo Identification setting under Integrity settings of a test By default this field is set to false . */
	enable_photo_identification?: boolean | null;
	/** Configure IDE for candidates to solve Front-end, Back-end, and Full-stack questions. Default is set to ide . */
	ide_config?: string | null;
};

export type HackerRankWorkUserIndex = {
	/** ID of the user */
	id?: string | null;
	/** Email address of user */
	email?: string | null;
	/** First name of user */
	firstname?: string | null;
	/** last name of user */
	lastname?: string | null;
	/** country of user */
	country?: string | null;
	/** When role is admin, it defaults to recruiter. Role of user */
	role?: string | null;
	/** Current status of user. While querying, by default only active users will be returned */
	status?: string | null;
	/** Phone number of the user */
	phone?: string | null;
	/** Timezone of the user */
	timezone?: string | null;
	/** Whether user has permission to create questions */
	questions_permission?: number | null;
	/** Whether user has permission to create tests */
	tests_permission?: number | null;
	/** Whether user has permission to create interviews */
	interviews_permission?: number | null;
	/** Whether user has permission to create candidates */
	candidates_permission?: number | null;
	/** Whether user has permission to view/edit/delete questions shared with it. */
	shared_questions_permission?: number | null;
	/** Whether user has permission to view/edit/delete tests shared with it. */
	shared_tests_permission?: number | null;
	/** Whether user has permission to view/edit/delete interviews shared with it. */
	shared_interviews_permission?: number | null;
	/** Whether user has permission to view/edit/delete candidates shared with it. */
	shared_candidates_permission?: number | null;
	/** Whether the user is a company admin or not. */
	company_admin?: boolean | null;
	/** Whether the user is a team admin of the teams that it is a part of. */
	team_admin?: boolean | null;
	/** List of teams user belongs to. */
	teams?: Array<string> | null;
	/** Whether the user email is activated or not. */
	activated?: boolean | null;
	/** Timestamp when the user was last active. */
	last_activity_time?: string | null;
};

export type HackerRankWorkUserShow = {
	/** ID of the user */
	id?: string | null;
	/** Email address of user */
	email?: string | null;
	/** First name of user */
	firstname?: string | null;
	/** last name of user */
	lastname?: string | null;
	/** country of user */
	country?: string | null;
	/** When role is admin, it defaults to recruiter. Role of user */
	role?: string | null;
	/** Current status of user. While querying, by default only active users will be returned */
	status?: string | null;
	/** Phone number of the user */
	phone?: string | null;
	/** Timezone of the user */
	timezone?: string | null;
	/** Whether user has permission to create questions */
	questions_permission?: number | null;
	/** Whether user has permission to create tests */
	tests_permission?: number | null;
	/** Whether user has permission to create interviews */
	interviews_permission?: number | null;
	/** Whether user has permission to create candidates */
	candidates_permission?: number | null;
	/** Whether user has permission to view/edit/delete questions shared with it. */
	shared_questions_permission?: number | null;
	/** Whether user has permission to view/edit/delete tests shared with it. */
	shared_tests_permission?: number | null;
	/** Whether user has permission to view/edit/delete interviews shared with it. */
	shared_interviews_permission?: number | null;
	/** Whether user has permission to view/edit/delete candidates shared with it. */
	shared_candidates_permission?: number | null;
	/** Whether the user is a company admin or not. */
	company_admin?: boolean | null;
	/** Whether the user is a team admin of the teams that it is a part of. */
	team_admin?: boolean | null;
	/** List of teams user belongs to. */
	teams?: Array<string> | null;
	/** Whether the user email is activated or not. */
	activated?: boolean | null;
	/** Timestamp when the user was last active. */
	last_activity_time?: string | null;
};

export type HackerRankWorkUserTeamMembershipIndex = {
	/** Id of the team */
	team?: string | null;
	/** Id of user who belongs to this team */
	user?: string | null;
};

export type HackerRankWorkUserTeamMembershipShow = {
	/** Id of the team */
	team?: string | null;
	/** Id of user who belongs to this team */
	user?: string | null;
};

export type HackerRankWorkOperationInputs = {
	'auditLogs.list': {
		/** Number of records to return, from 1 to 100. */
		limit?: number;
		/** Number of matching records to skip. */
		offset?: number;
		/** Return records for changes made by this company user ID. */
		user?: string;
		/** Return records for this type of changed object. */
		sourceType?:
			| 'attempt'
			| 'company'
			| 'interview'
			| 'interview_attendant'
			| 'library'
			| 'question'
			| 'team'
			| 'test'
			| 'test_candidate'
			| 'user'
			| 'user_membership';
		/** Return records for this changed object ID. source_type is required when source_id is provided. */
		sourceId?: string;
		/** Return records within an ISO 8601 date or timestamp range using from..to. Date-only values are interpreted as midnight UTC: 2026-10-01..2026-10-02 means after 2026-10-01T00:00:00Z and before 2026-10-02T00:00:00Z. For precise ranges, include a timezone on both timestamps: Z for UTC or a numeric… */
		createdAt?: string;
		/** Sort by created_at. Use created_at for descending order or -created_at for ascending order. */
		sort?: 'created_at' | '-created_at';
		/** Set to user to expand the user field in returned Audit Log records. */
		expand?: 'user';
	};
	'auditLogs.listByCursor': {
		/** Set to true on the first request to include the exact number of matching records. Exact counting may increase response time for large result sets. */
		includeTotal?: boolean;
		/** Return records for changes made by this company user ID. */
		user?: string;
		/** Return records for this type of changed object. */
		sourceType?:
			| 'attempt'
			| 'company'
			| 'interview'
			| 'interview_attendant'
			| 'library'
			| 'question'
			| 'team'
			| 'test'
			| 'test_candidate'
			| 'user'
			| 'user_membership';
		/** Return records for this changed object ID. source_type is required when source_id is provided. */
		sourceId?: string;
		/** Return records within an ISO 8601 date or timestamp range using from..to. Date-only values are interpreted as midnight UTC: 2026-10-01..2026-10-02 means after 2026-10-01T00:00:00Z and before 2026-10-02T00:00:00Z. For precise ranges, include a timezone on both timestamps: Z for UTC or a numeric… */
		createdAt?: string;
		/** Sort by created_at. Use created_at for descending order or -created_at for ascending order. */
		sort?: 'created_at' | '-created_at';
		/** Set to user to expand the user field in returned Audit Log records. */
		expand?: 'user';
		/** Opaque next_cursor returned by the previous page. When provided, other query parameters are ignored and the traversal continues with its original filters and page size. */
		cursor?: string;
	};
	'candidates.search': {
		/** Candidate name or email search query */
		query: string;
		/** Number of records to fetch */
		limit?: number;
		/** Offset of records */
		offset?: number;
	};
	'interviewTemplates.addQuestions': {
		/** ID of the interview template to update */
		templateId: number;
		/** Array of question IDs to add to the template */
		question_ids: Array<number>;
	};
	'interviewTemplates.create': {
		/** Name of the interview template */
		name: string;
		/** Role unique ID for the template */
		role_id?: string;
		/** Array of question IDs to add to the template */
		question_ids?: Array<number>;
	};
	'interviewTemplates.delete': {
		/** ID of the interview template to delete */
		templateId: number;
	};
	'interviewTemplates.get': {
		/** ID of the interview template to retrieve */
		templateId: number;
	};
	'interviewTemplates.list': {
		/** Number of records to fetch */
		limit?: number;
		/** Offset of records */
		offset?: number;
		/** Filter interview templates by ownership. It can have the following values: - owned: Templates created by the current user - shared: Templates shared with the current user (excluding templates created by the current user) */
		filter?: 'owned' | 'shared';
	};
	'interviewTemplates.removeQuestion': {
		/** ID of the interview template to update */
		templateId: number;
		/** ID of the question to remove from the template */
		questionId: number;
	};
	'interviewTemplates.share': {
		/** ID of the interview template to update */
		templateId: number;
		/** Array of sharing access grants to apply */
		explicit_roles: Array<HackerRankWorkInExplicitSharingRoleGrantInput>;
	};
	'interviewTemplates.unshare': {
		/** ID of the interview template to revoke sharing access for */
		templateId: number;
		/** Array of sharing access revocations to apply */
		explicit_roles: Array<HackerRankWorkInExplicitSharingRoleRevokeInput>;
	};
	'interviewTemplates.update': {
		/** ID of the interview template to update */
		templateId: number;
		/** Name of the interview template */
		name?: string;
		/** Role unique ID for the template */
		role_id?: string;
		/** ID of the scorecard to associate with the template */
		scorecard_id?: number;
	};
	'interviews.create': {
		/** Scheduled start time */
		from?: string;
		/** Scheduled end time */
		to?: string;
		/** Title of interview */
		title: string;
		/** Notes for interviewer */
		notes?: string;
		/** Candidate's resume link */
		resume_url?: string;
		/** List of interviewers to invite for the interview. You can either send an array of interviewer' ' emails or an array of the type: [{email: 'example@company.com', name: 'Interviewer'}] . On update, this value is only read to replace the existing interviewers when replace_interviewers is set to true. */
		interviewers?: Array<string | HackerRankWorkInCandidateInformationInput>;
		/** Webhook url for results to be posted after interview is ended, or when thumbs/feedback is changed on a completed interview */
		result_url?: string;
		candidate?: HackerRankWorkInCandidateInformationInput;
		/** Send/Resend invitation email to Interview Attendants. */
		send_email?: boolean;
		/** If set to true, the interviewers list is replaced with the interviewers provided. */
		replace_interviewers?: boolean;
		/** Any additional information related to the interview. */
		metadata?: Record<string, HackerRankWorkJsonValue>;
		/** ID of the interview template */
		interview_template_id?: number;
		/** If set to true, AI assistant will be available for this interview. Applicable only when AI add-on and AI assistant setting are enabled for the company. */
		ai_assistant_available?: boolean;
		/** Whether the interview is set to use the HackerRank Desktop App. Always true when the company setting is Always on. */
		desktop_app_enabled?: boolean;
	};
	'interviews.delete': {
		/** ID of interview */
		interviewId: string;
	};
	'interviews.get': {
		/** ID of interview */
		interviewId: string;
	};
	'interviews.getTranscript': {
		/** ID of interview */
		interviewId: string;
	};
	'interviews.list': {
		/** Number of records to fetch */
		limit?: number;
		/** Offset of records */
		offset?: number;
		/** It is the datetime when the interview was created. It needs to be passed in the form of "from..to". For example: 2024-01-21T13:36:21+0000..2024-01-22T00:00:00+0000. Both "from" and "to" are in form of YYYY-MM-DDThh:mm:ss±zzz where zzz is offset form UTC timezone in form of hh:mm including a… */
		createdAt?: string;
		/** It is the datetime when the interview was updated. It needs to be passed in the form of "from..to". For example: 2024-01-21T13:36:21+0000..2024-01-22T00:00:00+0000. Both "from" and "to" are in form of YYYY-MM-DDThh:mm:ss±zzz where zzz is offset form UTC timezone in form of hh:mm including a… */
		updatedAt?: string;
		/** It is the datetime when the interview ended. It needs to be passed in the form of "from..to". For example: 2024-01-21T13:36:21+0000..2024-01-22T00:00:00+0000. Both "from" and "to" are in form of YYYY-MM-DDThh:mm:ss±zzz where zzz is offset form UTC timezone in form of hh:mm including a leading… */
		endedAt?: string;
		/** Filter by ID of the user who created the interview */
		user?: string;
		/** Filter by ID of any one interviewer */
		interviewers?: string;
		/** Filter interviews based on access rights. It can have the following values: - owned - shared */
		access?: 'owned' | 'shared';
		/** Filters all interviews based on the current status of the interview. 0: New 1: Active 2: Ended 3: Paused */
		currentStatus?: 0 | 1 | 2 | 3;
		/** Sort the interviews in a specific order. It can have the following values: - title - id (ID of the interview) - created_at - ended_at - current_status - user */
		orderBy?:
			| 'title'
			| 'id'
			| 'created_at'
			| 'ended_at'
			| 'current_status'
			| 'user';
		/** Defines the direction of sorting. This parameter is required to be passed if you are using "order_by". It can have the following values: - asc: Ascending order - desc: Descending order */
		orderDir?: 'asc' | 'desc';
	};
	'interviews.listNotes': {
		/** ID of interview */
		interviewId: string;
		/** Return only the notes with these IDs */
		noteIds?: Array<number>;
	};
	'interviews.update': {
		/** ID of interview */
		interviewId: string;
		/** Scheduled start time */
		from?: string;
		/** Scheduled end time */
		to?: string;
		/** Title of interview */
		title?: string;
		/** Notes for interviewer */
		notes?: string;
		/** Candidate's resume link */
		resume_url?: string;
		/** List of interviewers to invite for the interview. You can either send an array of interviewer' ' emails or an array of the type: [{email: 'example@company.com', name: 'Interviewer'}] . On update, this value is only read to replace the existing interviewers when replace_interviewers is set to true. */
		interviewers?: Array<string | HackerRankWorkInCandidateInformationInput>;
		/** Webhook url for results to be posted after interview is ended, or when thumbs/feedback is changed on a completed interview */
		result_url?: string;
		candidate?: HackerRankWorkInCandidateInformationInput;
		/** Send/Resend invitation email to Interview Attendants. */
		send_email?: boolean;
		/** If set to true, the interviewers list is replaced with the interviewers provided. */
		replace_interviewers?: boolean;
		/** Any additional information related to the interview. */
		metadata?: Record<string, HackerRankWorkJsonValue>;
		/** ID of the interview template */
		interview_template_id?: number;
		/** If set to true, AI assistant will be available for this interview. Applicable only when AI add-on and AI assistant setting are enabled for the company. */
		ai_assistant_available?: boolean;
		/** Whether the interview is set to use the HackerRank Desktop App. Always true when the company setting is Always on. */
		desktop_app_enabled?: boolean;
	};
	'interviews.upsertNote': {
		/** ID of interview */
		interviewId: string;
		/** Content of the note */
		content: string;
	};
	'inviteTemplates.get': {
		/** ID of template */
		templateId: string;
	};
	'inviteTemplates.list': {
		/** Access type (shared/owned) */
		access?: 'owned' | 'shared';
	};
	'memberships.add': {
		/** ID of the team */
		teamId: string;
		/** ID of the user */
		userId: string;
		/** License with which locked user gets unlocked. Pass this only if the user is locked. License can be recruiter, developer or interviewer */
		license?: 'recruiter' | 'developer' | 'interviewer';
	};
	'memberships.get': {
		/** ID of the team */
		teamId: string;
		/** ID of the user */
		userId: string;
	};
	'memberships.list': {
		/** ID of the team to retrieve */
		teamId: string;
		/** Number of records to fetch */
		limit?: number;
		/** Offset of records */
		offset?: number;
	};
	'memberships.remove': {
		/** ID of the team */
		teamId: string;
		/** ID of the user */
		userId: string;
	};
	'questions.create': {
		/** Type of question */
		type:
			| 'code'
			| 'approx'
			| 'mcq'
			| 'multiple_mcq'
			| 'whiteboard'
			| 'file_upload'
			| 'textAns';
		/** Internal notes for the question. This will be rendered as HTML */
		internal_notes?: string;
		/** Name of the question */
		name: string;
		/** Languages available for this question. This is only available for code/approx question types. */
		languages?: Array<string>;
		/** Problem statement for the question. Note: This will be rendered as HTML */
		problem_statement: string;
		/** Recommended time in minutes to solve the question */
		recommended_duration: number;
		/** Array of tags to associate with this question */
		tags?: Array<string>;
		/** Array of options available for multiple choice questions. This is only available for mcq / multiple_mcq question types. Example: ["option1", "option2", "option3"] */
		options?: Array<string> | null;
		/** Index (starting from 1) of the correct option for type mcq Example: 1 for the first option in the options array Indices (starting from 1) of the correct options for type multiple_mcq Example: [2, 3] for the second and third options in the options array */
		answer?: (number | Array<number>) | null;
	};
	'questions.generateCodeStubs': {
		/** ID of question */
		questionId: string;
		/** Type of question */
		type?: 'code' | 'approx';
		/** Name of the function */
		functionName?: string;
		/** Parameters for the function. There can be more than one parameters. Example: INTEGER param1 STRING param2 */
		functionParams?: string;
		/** Return type of the function */
		functionReturn?: string;
		/** Languages available for codestub generation. This is only available for code/approx question types. */
		allowedLanguages?: string;
	};
	'questions.get': {
		/** ID of question */
		questionId: string;
	};
	'questions.list': {
		/** Question status (active/archived) */
		status?: 'active' | 'archived';
		/** Access type (library, owned, shared) (comma separated values) */
		access?: string;
		/** Difficulty of questions (comma separated values) */
		difficulty?: string;
		/** Type of questions (comma separated values) */
		type?: string;
		/** User ids (comma separated values) */
		owner?: string;
		/** Tags (comma separated values) */
		tags?: string;
		/** Skills (comma separated values) */
		skills?: string;
		/** Languages allowed for the question (comma separated values) */
		languages?: string;
	};
	'questions.update': {
		/** ID of question */
		questionId: string;
		/** Type of question */
		type?:
			| 'code'
			| 'approx'
			| 'mcq'
			| 'multiple_mcq'
			| 'whiteboard'
			| 'file_upload'
			| 'textAns';
		/** Internal notes for the question. This will be rendered as HTML */
		internal_notes?: string;
		/** Name of the question */
		name?: string;
		/** Languages available for this question. This is only available for code/approx question types. */
		languages?: Array<string>;
		/** Problem statement for the question. Note: This will be rendered as HTML */
		problem_statement?: string;
		/** Recommended time in minutes to solve the question */
		recommended_duration?: number;
		/** Array of tags to associate with this question */
		tags?: Array<string>;
		/** Array of options available for multiple choice questions. This is only available for mcq / multiple_mcq question types. Example: ["option1", "option2", "option3"] */
		options?: Array<string> | null;
		/** Index (starting from 1) of the correct option for type mcq Example: 1 for the first option in the options array Indices (starting from 1) of the correct options for type multiple_mcq Example: [2, 3] for the second and third options in the options array */
		answer?: (number | Array<number>) | null;
	};
	'questions.updateCodeStubs': {
		/** ID of question */
		questionId: string;
		/** List of the template */
		templates: Array<{
			/** Language of the template */
			language?: string;
			/** Head of the template */
			head?: string;
			/** template */
			body: string;
			/** Tail of the template */
			tail?: string;
		}>;
	};
	'teams.create': {
		/** Name of the team */
		name: string;
		/** Limit of recruiters of this team */
		recruiter_cap?: number;
		/** Limit of developers of this team */
		developer_cap?: number;
		/** The display name for invite emails sent to candidates */
		invite_as?: string;
		/** Locations of this team */
		locations?: Array<string>;
		/** Departments of developers of this team */
		departments?: Array<string>;
	};
	'teams.delete': {
		/** ID of the team to delete */
		id: string;
	};
	'teams.get': {
		/** ID of the team to retrieve */
		id: string;
	};
	'teams.list': {
		/** Number of records to fetch */
		limit?: number;
		/** Offset of records */
		offset?: number;
	};
	'teams.update': {
		/** ID of the team to update */
		id: string;
		/** Name of the team */
		name?: string;
		/** Limit of recruiters of this team */
		recruiter_cap?: number;
		/** Limit of developers of this team */
		developer_cap?: number;
		/** The display name for invite emails sent to candidates */
		invite_as?: string;
		/** Locations of this team */
		locations?: Array<string>;
		/** Departments of developers of this team */
		departments?: Array<string>;
	};
	'testCandidates.cancelInvite': {
		/** ID of the test */
		testId: string;
		/** ID of the candidate */
		candidateId: string | number;
	};
	'testCandidates.deleteReport': {
		/** ID of the test */
		testId: string;
		/** ID of the candidate */
		candidateId: string | number;
	};
	'testCandidates.get': {
		/** ID of the test */
		testId: string;
		/** ID of the candidate */
		candidateId: string | number;
		/** Supported test candidate fields to get detailed info on those fields (Comma separated field names). For eg: 'questions,scores_sections_split'. This is used to get detailed information on the supported test candidate fields. Some supported fields are : 'questions' to get score details on each… */
		additionalFields?: string;
	};
	'testCandidates.invite': {
		/** ID of the test */
		testId: string;
		/** Full name of the candidate. */
		full_name?: string;
		/** Email address of the candidate. */
		email: string;
		/** This indicates the current state of the candidate application. Value can be from 0 to 22. */
		ats_state?: number;
		/** Time from when invite for this test candidate is valid. Null value in this field indicates that invite is permanently valid. */
		invite_valid_from?: string;
		/** Time till when invite for this test candidate is valid. Null value in this field indicates that invite is permanently valid. */
		invite_valid_to?: string;
		/** Customizable metadata that can be set for a candidate. This must be a valid JSON object. */
		invite_metadata?: Record<string, HackerRankWorkJsonValue>;
		/** Subject of the candidate invite mail. */
		subject?: string | null;
		/** Custom message that will be prepended to the candidate invite mail body. */
		message?: string | null;
		/** ID of the template to be used for inviting candidate. */
		template?: string | null;
		/** Email address of the evaluator, if different from the test admins and owner. */
		evaluator_email?: string | null;
		/** Candidate will be redirected to this URL when the test gets over. By default, they are sent to the feedback page. */
		test_finish_url?: string | null;
		/** Webhook URL for candidate report. When the report is processed the report data will be sent to this URL as a webhook. By default, the inviter will get the report by email. */
		test_result_url?: string | null;
		webhook_authentication?: HackerRankWorkInWebhookAuthenticationInput;
		/** Flag to send score and status updates to the test_result_url. Please set to "true" if you accept updates. Default is "false". */
		accept_result_updates?: boolean;
		/** Flag to send the invite email to the candidate. Defaults to "false"; the invite is recorded but no email is sent. Pass "true" to send the invitation email. */
		send_email?: boolean;
		/** List of tags associated with this candidate. */
		tags?: Array<string>;
		/** Flag which forces sending an email even when the candidate has already been invited. */
		force?: boolean | null;
		/** Force re-invite even when the candidate has already attempted the test. */
		force_reattempt?: boolean | null;
		accommodations?: HackerRankWorkInCandidateAccommodationsInput;
	};
	'testCandidates.list': {
		/** ID of the test */
		testId: string;
		/** Number of records to fetch */
		limit?: number;
		/** Offset of records */
		offset?: number;
	};
	'testCandidates.search': {
		/** ID of the test */
		testId: string;
		/** Name or email */
		search: string;
		/** Number of records to fetch */
		limit?: number;
		/** Offset of records */
		offset?: number;
	};
	'testCandidates.update': {
		/** ID of the test */
		testId: string;
		/** ID of the candidate */
		candidateId: string | number;
		/** Full name of the candidate. */
		full_name?: string;
		/** This indicates the current state of the candidate application. Value can be from 0 to 22. */
		ats_state?: number;
		/** Time from when invite for this test candidate is valid. Null value in this field indicates that invite is permanently valid. */
		invite_valid_from?: string;
		/** Time till when invite for this test candidate is valid. Null value in this field indicates that invite is permanently valid. */
		invite_valid_to?: string;
		/** Customizable metadata that can be set for a candidate. This must be a valid JSON object. */
		invite_metadata?: Record<string, HackerRankWorkJsonValue>;
		/** Email address of the evaluator, if different from the test admins and owner. */
		evaluator_email?: string | null;
		/** Candidate will be redirected to this URL when the test gets over. By default, they are sent to the feedback page. */
		test_finish_url?: string | null;
		/** Webhook URL for candidate report. When the report is processed the report data will be sent to this URL as a webhook. By default, the inviter will get the report by email. */
		test_result_url?: string | null;
		webhook_authentication?: HackerRankWorkInWebhookAuthenticationInput;
		/** Flag to send score and status updates to the test_result_url. Please set to "true" if you accept updates. Default is "false". */
		accept_result_updates?: boolean;
		/** List of tags associated with this candidate. */
		tags?: Array<string>;
		/** Object containing candidate accommodations. */
		accommodations?: Record<string, HackerRankWorkJsonValue> | null;
	};
	'testCases.create': {
		/** ID of question */
		questionId: string;
		/** The explanation for the testcase */
		explanation?: string;
		/** Input for the testcase */
		testCaseInput?: string;
		/** Output for the testcase */
		testCaseOutput?: string;
		/** Name of the testcase */
		name?: string;
		/** Question id of the question to which testcase will be added */
		qid?: number;
		/** True if it is a sample testcase */
		sample?: boolean | number;
		/** Score of the testcase */
		score?: number;
		/** Type of the testcase */
		type?: string;
	};
	'testCases.delete': {
		/** ID of question */
		questionId: string;
		/** Testcase ID */
		testcaseId: string;
	};
	'testCases.deleteAll': {
		/** ID of question */
		questionId: string;
	};
	'testCases.update': {
		/** ID of question */
		questionId: string;
		/** Testcase ID */
		testcaseId: string;
		/** The explanation for the testcase */
		explanation?: string;
		/** Input for the testcase */
		testCaseInput?: string;
		/** Output for the testcase */
		testCaseOutput?: string;
		/** Name of the testcase */
		name?: string;
		/** Question id of the question to which testcase will be added */
		qid?: number;
		/** True if it is a sample testcase */
		sample?: boolean | number;
		/** Score of the testcase */
		score?: number;
		/** Type of the testcase */
		type?: string;
	};
	'tests.archive': {
		/** ID of the test */
		id: string;
	};
	'tests.create': {
		/** Name of the test. */
		name: string;
		/** If set, then logins before this time will be disabled. Candidates already logged in will not be affected. */
		starttime?: string;
		/** If set, then logins after this time will be disabled. Candidates who are already logged in will be able to give the test normally even after endtime. */
		endtime?: string;
		/** Duration of test in minutes. */
		duration: number;
		/** HTML for instructions displayed to candidate in the test login page. */
		instructions?: string;
		/** Whether this test is locked or not. Locked test cannot be edited, however candidates can be invited to the test. */
		locked?: boolean;
		/** Describes if this test is currently in Draft( true )/Published( false ) state. Candidates can only be invited for published tests. */
		draft?: true | false;
		/** List of languages available in the test for coding and approximate questions. Note: *null* in this fields means that all languages are enabled */
		languages?: Array<string> | null;
		/** List of details that candidates will be asked to enter before logging into the test. These details will be available in the report view of the test. It should be an Array of JSON . List of default fields:[ full_name , city , work_experience , roll_number , email_address , year_of_graduation ,… */
		candidate_details?: Array<
			| {
					predefined_label: string;
					required?: boolean;
			  }
			| {
					title: string;
					required?: boolean;
					type: 'input' | 'select' | 'radio' | 'checkbox' | 'file';
					options?: Array<string>;
			  }
		>;
		/** Candidate will be asked to agree to this text before logging into the test. */
		custom_acknowledge_text?: string;
		/** If set, then candidates scoring equal or more than this value will automatically be placed into "Qualified" bucket, while candidates scoring less will be placed in "Failed" bucket */
		cutoff_score?: number;
		/** If set, candidates can login to the test using this password */
		master_password?: string | null;
		/** If set to true then candidate will not be able to see compile button for coding and approximate type questions. */
		hide_compile_test?: boolean | null;
		/** List of tags associated with this test */
		tags?: Array<string>;
		/** List of role ids associated with this test. */
		role_ids: Array<string>;
		/** Experience levels associated with this test. */
		experience: Array<
			| 'Intern'
			| 'New Graduate'
			| '0-2 years'
			| '2-5 years'
			| '>5 years'
			| 'All Experience Levels'
		>;
		/** List of question ids associated with this test. */
		questions?: Array<string> | null;
		/** Score to deduct from total score per incorect MCQ question */
		mcq_incorrect_score?: number;
		/** Score to add to total score per correct MCQ question */
		mcq_correct_score?: number;
		/** If true than questions will be shuffled */
		shuffle_questions?: boolean | null;
		/** Test admins will also receive summary report mails when candidate completes a test. */
		test_admins?: Array<string> | null;
		/** If set to true then head and tail templates will not be shown to candidates. */
		hide_template?: boolean | null;
		/** If set to false, then candidate will not be asked to agree to acknowledgement text. */
		enable_acknowledgement?: boolean | null;
		/** If set to true, then this will force the candidate to turn their webcam on before starting the Test.We will take snapshots periodically during the Test, and you can view them in the Candidate's report.This corresponds to Image Proctoring setting under Integrity settings of a test By default this… */
		enable_proctoring?: boolean;
		/** If set to true, candidate webcam photos are analyzed using AI to detect suspicious activity.We will take snapshots periodically during the Test, and you can view them in the Candidate's report.This corresponds to Image analysis setting under Integrity settings of a test By default this field is… */
		enable_advanced_proctoring?: boolean;
		/** If set to true, then this will enable secure mode for the test.This corresponds to Secure mode setting under Integrity settings of a test By default this field is set to false . */
		enable_secure_assessment_mode?: boolean;
		/** If set to true, this detects whether a candidate has received help from an external source.This corresponds to AI Plagiarism setting under Integrity settings of a test By default this field is set to false . */
		enable_ml_plagiarism_analysis?: boolean;
		/** If set to true, this requires candidates to take a photo before starting the test.This corresponds to Photo Identification setting under Integrity settings of a test By default this field is set to false . */
		enable_photo_identification?: boolean;
		/** Configure IDE for candidates to solve Front-end, Back-end, and Full-stack questions. Default is set to ide . */
		ide_config?: 'ide_and_git' | 'ide' | 'git';
	};
	'tests.delete': {
		/** ID of the test */
		id: string;
	};
	'tests.get': {
		/** ID of the Test */
		id: string;
		/** Supported test fields to get detailed info on those fields (Comma separated field names). Following fields are supported: languages, candidate_details, custom_acknowledge_text, cutoff_score, cutoff_score_percentage, candidate_max_score, master_password, hide_compile_test, mcq_incorrect_score,… */
		additionalFields?: string;
	};
	'tests.list': {
		/** Number of records to fetch */
		limit?: number;
		/** Offset of records */
		offset?: number;
	};
	'tests.listInviters': {
		/** ID of the test */
		id: string;
		/** Number of records to fetch */
		limit?: number;
		/** Offset of records */
		offset?: number;
	};
	'tests.update': {
		/** ID of the Test */
		id: string;
		/** Name of the test. */
		name?: string;
		/** If set, then logins before this time will be disabled. Candidates already logged in will not be affected. */
		starttime?: string;
		/** If set, then logins after this time will be disabled. Candidates who are already logged in will be able to give the test normally even after endtime. */
		endtime?: string;
		/** Duration of test in minutes. */
		duration?: number;
		/** HTML for instructions displayed to candidate in the test login page. */
		instructions?: string;
		/** Whether this test is locked or not. Locked test cannot be edited, however candidates can be invited to the test. */
		locked?: boolean;
		/** Describes if this test is currently in Draft( true )/Published( false ) state. Candidates can only be invited for published tests. */
		draft?: true | false;
		/** List of languages available in the test for coding and approximate questions. Note: *null* in this fields means that all languages are enabled */
		languages?: Array<string> | null;
		/** List of details that candidates will be asked to enter before logging into the test. These details will be available in the report view of the test. It should be an Array of JSON . List of default fields:[ full_name , city , work_experience , roll_number , email_address , year_of_graduation ,… */
		candidate_details?: Array<
			| {
					predefined_label: string;
					required?: boolean;
			  }
			| {
					title: string;
					required?: boolean;
					type: 'input' | 'select' | 'radio' | 'checkbox' | 'file';
					options?: Array<string>;
			  }
		>;
		/** Candidate will be asked to agree to this text before logging into the test. */
		custom_acknowledge_text?: string;
		/** If set, then candidates scoring equal or more than this value will automatically be placed into "Qualified" bucket, while candidates scoring less will be placed in "Failed" bucket */
		cutoff_score?: number;
		/** If set, candidates can login to the test using this password */
		master_password?: string | null;
		/** If set to true then candidate will not be able to see compile button for coding and approximate type questions. */
		hide_compile_test?: boolean | null;
		/** List of tags associated with this test */
		tags?: Array<string>;
		/** List of role ids associated with this test. */
		role_ids?: Array<string>;
		/** Experience levels associated with this test. */
		experience?: Array<
			| 'Intern'
			| 'New Graduate'
			| '0-2 years'
			| '2-5 years'
			| '>5 years'
			| 'All Experience Levels'
		>;
		/** List of question ids associated with this test. */
		questions?: Array<string> | null;
		/** Score to deduct from total score per incorect MCQ question */
		mcq_incorrect_score?: number;
		/** Score to add to total score per correct MCQ question */
		mcq_correct_score?: number;
		/** If true than questions will be shuffled */
		shuffle_questions?: boolean | null;
		/** Test admins will also receive summary report mails when candidate completes a test. */
		test_admins?: Array<string> | null;
		/** If set to true then head and tail templates will not be shown to candidates. */
		hide_template?: boolean | null;
		/** If set to false, then candidate will not be asked to agree to acknowledgement text. */
		enable_acknowledgement?: boolean | null;
		/** If set to true, then this will force the candidate to turn their webcam on before starting the Test.We will take snapshots periodically during the Test, and you can view them in the Candidate's report.This corresponds to Image Proctoring setting under Integrity settings of a test By default this… */
		enable_proctoring?: boolean;
		/** If set to true, candidate webcam photos are analyzed using AI to detect suspicious activity.We will take snapshots periodically during the Test, and you can view them in the Candidate's report.This corresponds to Image analysis setting under Integrity settings of a test By default this field is… */
		enable_advanced_proctoring?: boolean;
		/** If set to true, then this will enable secure mode for the test.This corresponds to Secure mode setting under Integrity settings of a test By default this field is set to false . */
		enable_secure_assessment_mode?: boolean;
		/** If set to true, this detects whether a candidate has received help from an external source.This corresponds to AI Plagiarism setting under Integrity settings of a test By default this field is set to false . */
		enable_ml_plagiarism_analysis?: boolean;
		/** If set to true, this requires candidates to take a photo before starting the test.This corresponds to Photo Identification setting under Integrity settings of a test By default this field is set to false . */
		enable_photo_identification?: boolean;
		/** Configure IDE for candidates to solve Front-end, Back-end, and Full-stack questions. Default is set to ide . */
		ide_config?: 'ide_and_git' | 'ide' | 'git';
	};
	'users.create': {
		/** Email address of user */
		email: string;
		/** First name of user */
		firstname: string;
		/** last name of user */
		lastname?: string;
		/** country of user */
		country?: string;
		/** When role is admin, it defaults to recruiter. Role of user */
		role: 'recruiter' | 'developer' | 'interviewer' | 'admin';
		/** Whether to send activation mail to user. Please note that this should be set to false only when you are using SSO to login to HackerRank */
		send_email?: boolean;
		/** Phone number of the user */
		phone?: string;
		/** Whether user has permission to create questions */
		questions_permission?: 0 | 3;
		/** Whether user has permission to create tests */
		tests_permission?: 0 | 3;
		/** Whether user has permission to create interviews */
		interviews_permission?: 0 | 3;
		/** Whether user has permission to create candidates */
		candidates_permission?: 0 | 3;
		/** Whether user has permission to view/edit/delete questions shared with it. */
		shared_questions_permission?: 0 | 1 | 2 | 3;
		/** Whether user has permission to view/edit/delete tests shared with it. */
		shared_tests_permission?: 0 | 1 | 2 | 3;
		/** Whether user has permission to view/edit/delete interviews shared with it. */
		shared_interviews_permission?: 0 | 1 | 2 | 3;
		/** Whether user has permission to view/edit/delete candidates shared with it. */
		shared_candidates_permission?: 0 | 1 | 2 | 3;
		/** Whether the user is a company admin or not. */
		company_admin?: boolean;
		/** Whether the user is a team admin of the teams that it is a part of. */
		team_admin?: boolean;
		/** List of teams user belongs to. */
		teams: Array<HackerRankWorkInUserTeamCreateInput>;
	};
	'users.get': {
		/** ID of user to retrieve */
		id: string;
	};
	'users.list': {
		/** Number of records to fetch */
		limit?: number;
		/** Offset of records */
		offset?: number;
	};
	'users.lock': {
		/** ID of user to lock */
		id: string;
	};
	'users.search': {
		/** Name or email */
		search: string;
		/** Number of records to fetch */
		limit?: number;
		/** Offset of records */
		offset?: number;
	};
	'users.update': {
		/** ID of user to update */
		id: string;
		/** First name of user */
		firstname?: string;
		/** last name of user */
		lastname?: string;
		/** country of user */
		country?: string;
		/** When role is admin, it defaults to recruiter. Role of user */
		role?: 'recruiter' | 'developer' | 'interviewer' | 'admin';
		/** Phone number of the user */
		phone?: string;
		/** Whether user has permission to create questions */
		questions_permission?: 0 | 3;
		/** Whether user has permission to create tests */
		tests_permission?: 0 | 3;
		/** Whether user has permission to create interviews */
		interviews_permission?: 0 | 3;
		/** Whether user has permission to create candidates */
		candidates_permission?: 0 | 3;
		/** Whether user has permission to view/edit/delete questions shared with it. */
		shared_questions_permission?: 0 | 1 | 2 | 3;
		/** Whether user has permission to view/edit/delete tests shared with it. */
		shared_tests_permission?: 0 | 1 | 2 | 3;
		/** Whether user has permission to view/edit/delete interviews shared with it. */
		shared_interviews_permission?: 0 | 1 | 2 | 3;
		/** Whether user has permission to view/edit/delete candidates shared with it. */
		shared_candidates_permission?: 0 | 1 | 2 | 3;
		/** Whether the user is a company admin or not. */
		company_admin?: boolean;
		/** Whether the user is a team admin of the teams that it is a part of. */
		team_admin?: boolean;
	};
};

export type HackerRankWorkOperationOutputs = {
	'auditLogs.list':
		| {
				/** List of requested audit_logs */
				data?: Array<HackerRankWorkAuditLogIndex> | null;
				/** Count of total audit_logs in current page */
				page_total?: number | null;
				/** Offset in current page */
				offset?: number | null;
				/** URL for previous page. This will be empty when current page is first page */
				previous?: string | null;
				/** URL for next page. This will be empty when current page is last page */
				next?: string | null;
				/** URL for first page. */
				first?: string | null;
				/** URL for last page. */
				last?: string | null;
				/** Total items for current query */
				total?: (string | number) | null;
				/** Maximum number of matching records reachable with offset pagination. */
				offset_window_limit?: number | null;
				/** True on the final reachable page when additional matching records exist beyond the offset window. */
				offset_window_exhausted?: boolean | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'auditLogs.listByCursor':
		| HackerRankWorkAuditLogCursorPage
		| { ok: true; status: number; body?: unknown };
	'candidates.search':
		| {
				/** List of requested search */
				data?: Array<HackerRankWorkCandidateSearchResult> | null;
				/** Count of total search in current page */
				page_total?: number | null;
				/** Offset in current page */
				offset?: number | null;
				/** URL for previous page. This will be empty when current page is first page */
				previous?: string | null;
				/** URL for next page. This will be empty when current page is last page */
				next?: string | null;
				/** URL for first page. */
				first?: string | null;
				/** URL for last page. */
				last?: string | null;
				/** Total items for current query */
				total?: (string | number) | null;
				/** Search term used for the request */
				query?: string | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'interviewTemplates.addQuestions':
		| HackerRankWorkInterviewTemplateShow
		| { ok: true; status: number; body?: unknown };
	'interviewTemplates.create':
		| HackerRankWorkInterviewTemplateShow
		| { ok: true; status: number; body?: unknown };
	'interviewTemplates.delete':
		| {
				message?: string | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'interviewTemplates.get':
		| HackerRankWorkInterviewTemplateShow
		| { ok: true; status: number; body?: unknown };
	'interviewTemplates.list':
		| {
				/** List of requested interview_templates */
				data?: Array<HackerRankWorkInterviewTemplateIndex> | null;
				/** Count of total interview_templates in current page */
				page_total?: number | null;
				/** Offset in current page */
				offset?: number | null;
				/** URL for previous page. This will be empty when current page is first page */
				previous?: string | null;
				/** URL for next page. This will be empty when current page is last page */
				next?: string | null;
				/** URL for first page. */
				first?: string | null;
				/** URL for last page. */
				last?: string | null;
				/** Total items for current query */
				total?: (string | number) | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'interviewTemplates.removeQuestion':
		| HackerRankWorkInterviewTemplateShow
		| { ok: true; status: number; body?: unknown };
	'interviewTemplates.share':
		| {
				model?: Array<HackerRankWorkJsonValue> | null;
				status?: boolean | null;
				message?: string | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'interviewTemplates.unshare': {
		/** HackerRankWork accepted the call; it answered with no body. */
		success: true;
	};
	'interviewTemplates.update':
		| HackerRankWorkInterviewTemplateShow
		| { ok: true; status: number; body?: unknown };
	'interviews.create':
		| HackerRankWorkInterviewShow
		| { ok: true; status: number; body?: unknown };
	'interviews.delete': {
		/** HackerRankWork accepted the call; it answered with no body. */
		success: true;
	};
	'interviews.get':
		| HackerRankWorkInterviewShow
		| { ok: true; status: number; body?: unknown };
	'interviews.getTranscript':
		| HackerRankWorkInterviewTranscriptShow
		| { ok: true; status: number; body?: unknown };
	'interviews.list':
		| {
				/** List of requested interviews */
				data?: Array<HackerRankWorkInterviewIndex> | null;
				/** Count of total interviews in current page */
				page_total?: number | null;
				/** Offset in current page */
				offset?: number | null;
				/** URL for previous page. This will be empty when current page is first page */
				previous?: string | null;
				/** URL for next page. This will be empty when current page is last page */
				next?: string | null;
				/** URL for first page. */
				first?: string | null;
				/** URL for last page. */
				last?: string | null;
				/** Total items for current query */
				total?: (string | number) | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'interviews.listNotes':
		| HackerRankWorkInterviewNotesShow
		| { ok: true; status: number; body?: unknown };
	'interviews.update':
		| HackerRankWorkInterviewShow
		| { ok: true; status: number; body?: unknown };
	'interviews.upsertNote':
		| {
				/** Content of the note */
				content?: string | null;
				/** Time at which the note was last updated */
				updated_at?: string | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'inviteTemplates.get':
		| HackerRankWorkTemplateShow
		| { ok: true; status: number; body?: unknown };
	'inviteTemplates.list':
		| {
				/** List of requested templates */
				data?: Array<HackerRankWorkTemplateIndex> | null;
				/** Count of total templates in current page */
				page_total?: number | null;
				/** Offset in current page */
				offset?: number | null;
				/** URL for previous page. This will be empty when current page is first page */
				previous?: string | null;
				/** URL for next page. This will be empty when current page is last page */
				next?: string | null;
				/** URL for first page. */
				first?: string | null;
				/** URL for last page. */
				last?: string | null;
				/** Total items for current query */
				total?: (string | number) | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'memberships.add': {
		/** HackerRankWork accepted the call; it answered with no body. */
		success: true;
	};
	'memberships.get':
		| HackerRankWorkUserTeamMembershipShow
		| { ok: true; status: number; body?: unknown };
	'memberships.list':
		| {
				/** List of requested users */
				data?: Array<HackerRankWorkUserTeamMembershipIndex> | null;
				/** Count of total users in current page */
				page_total?: number | null;
				/** Offset in current page */
				offset?: number | null;
				/** URL for previous page. This will be empty when current page is first page */
				previous?: string | null;
				/** URL for next page. This will be empty when current page is last page */
				next?: string | null;
				/** URL for first page. */
				first?: string | null;
				/** URL for last page. */
				last?: string | null;
				/** Total items for current query */
				total?: (string | number) | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'memberships.remove': {
		/** HackerRankWork accepted the call; it answered with no body. */
		success: true;
	};
	'questions.create':
		| HackerRankWorkQuestionShow
		| { ok: true; status: number; body?: unknown };
	'questions.generateCodeStubs':
		| {
				/** Name of the function */
				functionName?: string | null;
				/** Parameters for the function. There can be more than one parameters. Example: INTEGER param1 STRING param2 */
				functionParams?: string | null;
				/** Return type of the function */
				functionReturn?: string | null;
				/** Languages available for codestub generation. This is only available for code/approx question types. */
				allowedLanguages?: string | null;
				/** Head of the codestub generated for C */
				c_template_head?: string | null;
				/** Tail of the codestub generated for C */
				c_template_tail?: string | null;
				/** Body of the codestub generated for C */
				c_template?: string | null;
				/** Head of the codestub generated for Clojure */
				clojure_template_head?: string | null;
				/** Tail of the codestub generated for Clojure */
				clojure_template_tail?: string | null;
				/** Body of the codestub generated for Clojure */
				clojure_template?: string | null;
				/** Type of template */
				template_type?: string | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'questions.get':
		| HackerRankWorkQuestionShow
		| { ok: true; status: number; body?: unknown };
	'questions.list':
		| {
				/** List of requested question */
				data?: Array<HackerRankWorkQuestionIndex> | null;
				/** Count of total question in current page */
				page_total?: number | null;
				/** Offset in current page */
				offset?: number | null;
				/** URL for previous page. This will be empty when current page is first page */
				previous?: string | null;
				/** URL for next page. This will be empty when current page is last page */
				next?: string | null;
				/** URL for first page. */
				first?: string | null;
				/** URL for last page. */
				last?: string | null;
				/** Total items for current query */
				total?: (string | number) | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'questions.update':
		| HackerRankWorkQuestionShow
		| { ok: true; status: number; body?: unknown };
	'questions.updateCodeStubs': {
		/** HackerRankWork accepted the call; it answered with no body. */
		success: true;
	};
	'teams.create':
		| HackerRankWorkTeamShow
		| { ok: true; status: number; body?: unknown };
	'teams.delete': {
		/** HackerRankWork accepted the call; it answered with no body. */
		success: true;
	};
	'teams.get':
		| HackerRankWorkTeamShow
		| { ok: true; status: number; body?: unknown };
	'teams.list':
		| {
				/** List of requested teams */
				data?: Array<HackerRankWorkTeamIndex> | null;
				/** Count of total teams in current page */
				page_total?: number | null;
				/** Offset in current page */
				offset?: number | null;
				/** URL for previous page. This will be empty when current page is first page */
				previous?: string | null;
				/** URL for next page. This will be empty when current page is last page */
				next?: string | null;
				/** URL for first page. */
				first?: string | null;
				/** URL for last page. */
				last?: string | null;
				/** Total items for current query */
				total?: (string | number) | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'teams.update': {
		/** HackerRankWork accepted the call; it answered with no body. */
		success: true;
	};
	'testCandidates.cancelInvite': {
		/** HackerRankWork accepted the call; it answered with no body. */
		success: true;
	};
	'testCandidates.deleteReport': {
		/** HackerRankWork accepted the call; it answered with no body. */
		success: true;
	};
	'testCandidates.get':
		| HackerRankWorkTestCandidateShow
		| { ok: true; status: number; body?: unknown };
	'testCandidates.invite':
		| {
				/** Email address of the candidate. */
				email?: string | null;
				/** ID of the test candidate. */
				id?: (number | string) | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'testCandidates.list':
		| {
				/** List of requested candidates */
				data?: Array<HackerRankWorkTestCandidateIndex> | null;
				/** Count of total candidates in current page */
				page_total?: number | null;
				/** Offset in current page */
				offset?: number | null;
				/** URL for previous page. This will be empty when current page is first page */
				previous?: string | null;
				/** URL for next page. This will be empty when current page is last page */
				next?: string | null;
				/** URL for first page. */
				first?: string | null;
				/** URL for last page. */
				last?: string | null;
				/** Total items for current query */
				total?: (string | number) | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'testCandidates.search':
		| {
				/** List of requested candidates */
				data?: Array<HackerRankWorkTestCandidateIndex> | null;
				/** Count of total candidates in current page */
				page_total?: number | null;
				/** Offset in current page */
				offset?: number | null;
				/** URL for previous page. This will be empty when current page is first page */
				previous?: string | null;
				/** URL for next page. This will be empty when current page is last page */
				next?: string | null;
				/** URL for first page. */
				first?: string | null;
				/** URL for last page. */
				last?: string | null;
				/** Total items for current query */
				total?: (string | number) | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'testCandidates.update':
		| HackerRankWorkTestCandidateShow
		| { ok: true; status: number; body?: unknown };
	'testCases.create': {
		/** HackerRankWork accepted the call; it answered with no body. */
		success: true;
	};
	'testCases.delete': {
		/** HackerRankWork accepted the call; it answered with no body. */
		success: true;
	};
	'testCases.deleteAll': {
		/** HackerRankWork accepted the call; it answered with no body. */
		success: true;
	};
	'testCases.update': {
		/** HackerRankWork accepted the call; it answered with no body. */
		success: true;
	};
	'tests.archive': {
		/** HackerRankWork accepted the call; it answered with no body. */
		success: true;
	};
	'tests.create':
		| HackerRankWorkTestsShow
		| { ok: true; status: number; body?: unknown };
	'tests.delete': {
		/** HackerRankWork accepted the call; it answered with no body. */
		success: true;
	};
	'tests.get':
		| HackerRankWorkTestsShow
		| { ok: true; status: number; body?: unknown };
	'tests.list':
		| {
				/** List of requested tests */
				data?: Array<HackerRankWorkTestsIndex> | null;
				/** Count of total tests in current page */
				page_total?: number | null;
				/** Offset in current page */
				offset?: number | null;
				/** URL for previous page. This will be empty when current page is first page */
				previous?: string | null;
				/** URL for next page. This will be empty when current page is last page */
				next?: string | null;
				/** URL for first page. */
				first?: string | null;
				/** URL for last page. */
				last?: string | null;
				/** Total items for current query */
				total?: (string | number) | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'tests.listInviters':
		| {
				/** List of requested users */
				data?: Array<HackerRankWorkInvitersIndex> | null;
				/** Count of total users in current page */
				page_total?: number | null;
				/** Offset in current page */
				offset?: number | null;
				/** URL for previous page. This will be empty when current page is first page */
				previous?: string | null;
				/** URL for next page. This will be empty when current page is last page */
				next?: string | null;
				/** URL for first page. */
				first?: string | null;
				/** URL for last page. */
				last?: string | null;
				/** Total items for current query */
				total?: (string | number) | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'tests.update': {
		/** HackerRankWork accepted the call; it answered with no body. */
		success: true;
	};
	'users.create':
		| HackerRankWorkUserShow
		| { ok: true; status: number; body?: unknown };
	'users.get':
		| HackerRankWorkUserShow
		| { ok: true; status: number; body?: unknown };
	'users.list':
		| {
				/** List of requested users */
				data?: Array<HackerRankWorkUserIndex> | null;
				/** Count of total users in current page */
				page_total?: number | null;
				/** Offset in current page */
				offset?: number | null;
				/** URL for previous page. This will be empty when current page is first page */
				previous?: string | null;
				/** URL for next page. This will be empty when current page is last page */
				next?: string | null;
				/** URL for first page. */
				first?: string | null;
				/** URL for last page. */
				last?: string | null;
				/** Total items for current query */
				total?: (string | number) | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'users.lock': {
		/** HackerRankWork accepted the call; it answered with no body. */
		success: true;
	};
	'users.search':
		| {
				/** List of requested users */
				data?: Array<HackerRankWorkUserIndex> | null;
				/** Count of total users in current page */
				page_total?: number | null;
				/** Offset in current page */
				offset?: number | null;
				/** URL for previous page. This will be empty when current page is first page */
				previous?: string | null;
				/** URL for next page. This will be empty when current page is last page */
				next?: string | null;
				/** URL for first page. */
				first?: string | null;
				/** URL for last page. */
				last?: string | null;
				/** Total items for current query */
				total?: (string | number) | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'users.update': {
		/** HackerRankWork accepted the call; it answered with no body. */
		success: true;
	};
};
