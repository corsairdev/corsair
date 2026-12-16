// Generated with endpoints/operation-types.ts from BreezyHR's OpenAPI spec:
// one entry per operation in breezyhr-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { breezyhrSchemaEntry } from './openapi-schema';
import { createBreezyHROperation as op } from './operations';

export const breezyhrEndpointsNested = {
	account: {
		get: op('account.get'),
		getDetails: op('account.getDetails'),
	},
	candidates: {
		addNote: op('candidates.addNote'),
		create: op('candidates.create'),
		createByResume: op('candidates.createByResume'),
		createDocument: op('candidates.createDocument'),
		createScorecard: op('candidates.createScorecard'),
		deleteAssessment: op('candidates.deleteAssessment'),
		get: op('candidates.get'),
		getAssessments: op('candidates.getAssessments'),
		getBackgroundChecks: op('candidates.getBackgroundChecks'),
		getConversation: op('candidates.getConversation'),
		getCustomFields: op('candidates.getCustomFields'),
		getDocuments: op('candidates.getDocuments'),
		getMany: op('candidates.getMany'),
		getMeta: op('candidates.getMeta'),
		getQuestionnaires: op('candidates.getQuestionnaires'),
		getResume: op('candidates.getResume'),
		getStream: op('candidates.getStream'),
		list: op('candidates.list'),
		move: op('candidates.move'),
		query: op('candidates.query'),
		requestScorecards: op('candidates.requestScorecards'),
		search: op('candidates.search'),
		sendMessage: op('candidates.sendMessage'),
		sendQuestionnaire: op('candidates.sendQuestionnaire'),
		setStage: op('candidates.setStage'),
		setStageMany: op('candidates.setStageMany'),
		submitQuestionnaire: op('candidates.submitQuestionnaire'),
		update: op('candidates.update'),
		updateCustomAttribute: op('candidates.updateCustomAttribute'),
		updateCustomField: op('candidates.updateCustomField'),
		updateEducation: op('candidates.updateEducation'),
		updateWorkHistory: op('candidates.updateWorkHistory'),
		uploadResume: op('candidates.uploadResume'),
		upsertAssessment: op('candidates.upsertAssessment'),
	},
	categories: {
		list: op('categories.list'),
	},
	companies: {
		get: op('companies.get'),
		getCustomAttributes: op('companies.getCustomAttributes'),
		getCustomFields: op('companies.getCustomFields'),
		list: op('companies.list'),
	},
	departments: {
		list: op('departments.list'),
	},
	pipelines: {
		get: op('pipelines.get'),
		list: op('pipelines.list'),
	},
	positions: {
		create: op('positions.create'),
		get: op('positions.get'),
		getCustomFields: op('positions.getCustomFields'),
		getStream: op('positions.getStream'),
		getSummary: op('positions.getSummary'),
		getTeam: op('positions.getTeam'),
		list: op('positions.list'),
		setState: op('positions.setState'),
		update: op('positions.update'),
		updateCustomField: op('positions.updateCustomField'),
	},
	questionnaires: {
		get: op('questionnaires.get'),
		list: op('questionnaires.list'),
	},
	reports: {
		get: op('reports.get'),
	},
	tasks: {
		list: op('tasks.list'),
	},
	templates: {
		get: op('templates.get'),
		list: op('templates.list'),
	},
	webhooks: {
		create: op('webhooks.create'),
		delete: op('webhooks.delete'),
		get: op('webhooks.get'),
		list: op('webhooks.list'),
		pause: op('webhooks.pause'),
		resume: op('webhooks.resume'),
		update: op('webhooks.update'),
	},
} as const;

export const breezyhrEndpointSchemas = {
	'account.get': breezyhrSchemaEntry('account.get'),
	'account.getDetails': breezyhrSchemaEntry('account.getDetails'),
	'candidates.addNote': breezyhrSchemaEntry('candidates.addNote'),
	'candidates.create': breezyhrSchemaEntry('candidates.create'),
	'candidates.createByResume': breezyhrSchemaEntry('candidates.createByResume'),
	'candidates.createDocument': breezyhrSchemaEntry('candidates.createDocument'),
	'candidates.createScorecard': breezyhrSchemaEntry(
		'candidates.createScorecard',
	),
	'candidates.deleteAssessment': breezyhrSchemaEntry(
		'candidates.deleteAssessment',
	),
	'candidates.get': breezyhrSchemaEntry('candidates.get'),
	'candidates.getAssessments': breezyhrSchemaEntry('candidates.getAssessments'),
	'candidates.getBackgroundChecks': breezyhrSchemaEntry(
		'candidates.getBackgroundChecks',
	),
	'candidates.getConversation': breezyhrSchemaEntry(
		'candidates.getConversation',
	),
	'candidates.getCustomFields': breezyhrSchemaEntry(
		'candidates.getCustomFields',
	),
	'candidates.getDocuments': breezyhrSchemaEntry('candidates.getDocuments'),
	'candidates.getMany': breezyhrSchemaEntry('candidates.getMany'),
	'candidates.getMeta': breezyhrSchemaEntry('candidates.getMeta'),
	'candidates.getQuestionnaires': breezyhrSchemaEntry(
		'candidates.getQuestionnaires',
	),
	'candidates.getResume': breezyhrSchemaEntry('candidates.getResume'),
	'candidates.getStream': breezyhrSchemaEntry('candidates.getStream'),
	'candidates.list': breezyhrSchemaEntry('candidates.list'),
	'candidates.move': breezyhrSchemaEntry('candidates.move'),
	'candidates.query': breezyhrSchemaEntry('candidates.query'),
	'candidates.requestScorecards': breezyhrSchemaEntry(
		'candidates.requestScorecards',
	),
	'candidates.search': breezyhrSchemaEntry('candidates.search'),
	'candidates.sendMessage': breezyhrSchemaEntry('candidates.sendMessage'),
	'candidates.sendQuestionnaire': breezyhrSchemaEntry(
		'candidates.sendQuestionnaire',
	),
	'candidates.setStage': breezyhrSchemaEntry('candidates.setStage'),
	'candidates.setStageMany': breezyhrSchemaEntry('candidates.setStageMany'),
	'candidates.submitQuestionnaire': breezyhrSchemaEntry(
		'candidates.submitQuestionnaire',
	),
	'candidates.update': breezyhrSchemaEntry('candidates.update'),
	'candidates.updateCustomAttribute': breezyhrSchemaEntry(
		'candidates.updateCustomAttribute',
	),
	'candidates.updateCustomField': breezyhrSchemaEntry(
		'candidates.updateCustomField',
	),
	'candidates.updateEducation': breezyhrSchemaEntry(
		'candidates.updateEducation',
	),
	'candidates.updateWorkHistory': breezyhrSchemaEntry(
		'candidates.updateWorkHistory',
	),
	'candidates.uploadResume': breezyhrSchemaEntry('candidates.uploadResume'),
	'candidates.upsertAssessment': breezyhrSchemaEntry(
		'candidates.upsertAssessment',
	),
	'categories.list': breezyhrSchemaEntry('categories.list'),
	'companies.get': breezyhrSchemaEntry('companies.get'),
	'companies.getCustomAttributes': breezyhrSchemaEntry(
		'companies.getCustomAttributes',
	),
	'companies.getCustomFields': breezyhrSchemaEntry('companies.getCustomFields'),
	'companies.list': breezyhrSchemaEntry('companies.list'),
	'departments.list': breezyhrSchemaEntry('departments.list'),
	'pipelines.get': breezyhrSchemaEntry('pipelines.get'),
	'pipelines.list': breezyhrSchemaEntry('pipelines.list'),
	'positions.create': breezyhrSchemaEntry('positions.create'),
	'positions.get': breezyhrSchemaEntry('positions.get'),
	'positions.getCustomFields': breezyhrSchemaEntry('positions.getCustomFields'),
	'positions.getStream': breezyhrSchemaEntry('positions.getStream'),
	'positions.getSummary': breezyhrSchemaEntry('positions.getSummary'),
	'positions.getTeam': breezyhrSchemaEntry('positions.getTeam'),
	'positions.list': breezyhrSchemaEntry('positions.list'),
	'positions.setState': breezyhrSchemaEntry('positions.setState'),
	'positions.update': breezyhrSchemaEntry('positions.update'),
	'positions.updateCustomField': breezyhrSchemaEntry(
		'positions.updateCustomField',
	),
	'questionnaires.get': breezyhrSchemaEntry('questionnaires.get'),
	'questionnaires.list': breezyhrSchemaEntry('questionnaires.list'),
	'reports.get': breezyhrSchemaEntry('reports.get'),
	'tasks.list': breezyhrSchemaEntry('tasks.list'),
	'templates.get': breezyhrSchemaEntry('templates.get'),
	'templates.list': breezyhrSchemaEntry('templates.list'),
	'webhooks.create': breezyhrSchemaEntry('webhooks.create'),
	'webhooks.delete': breezyhrSchemaEntry('webhooks.delete'),
	'webhooks.get': breezyhrSchemaEntry('webhooks.get'),
	'webhooks.list': breezyhrSchemaEntry('webhooks.list'),
	'webhooks.pause': breezyhrSchemaEntry('webhooks.pause'),
	'webhooks.resume': breezyhrSchemaEntry('webhooks.resume'),
	'webhooks.update': breezyhrSchemaEntry('webhooks.update'),
} satisfies RequiredPluginEndpointSchemas<typeof breezyhrEndpointsNested>;

export const breezyhrEndpointMeta = {
	'account.get': {
		riskLevel: 'read',
		description: 'Returns the profile of the currently authenticated user.',
	},
	'account.getDetails': {
		riskLevel: 'read',
		description:
			"Returns a snapshot of every company the authenticated user belongs to, keyed by each company's `friendly_id`. Each entry includes the company profile, its members, pipelines, positions, message templates, interview guides, questionnaires, scorecards, and tasks, plus EEOC disposition reasons (returned as an empty array if EEOC reporting is disabled for the company) — useful for bootstrapping an integration with all needed IDs in a single call.",
	},
	'candidates.addNote': {
		riskLevel: 'destructive',
		description:
			"Adds an internal note to the candidate's activity stream and returns the created stream activity, including the note body and the position/candidate/acting-user context. Notes are internal to your team — they are not sent to or visible by the candidate. A non-empty `body` is required; omitting it returns a 400.",
	},
	'candidates.create': {
		riskLevel: 'destructive',
		description:
			'Creates a candidate on the specified position and returns the created candidate record. - `origin: sourced` (the default) adds the candidate directly into the position\'s "Applied" stage, as if manually sourced. `origin: applied` instead runs the candidate through the same path as a public application: `email_address` is then required, the position must be published (otherwise `412`), and if the position\'s application form has required fields not satisfied by the payload the API returns `202` and emails the candidate a link to complete them before the record is finalized (rather than `200` with the full candidate). - Returns `409` if a candidate already exists on this position. - `stage_actions_enabled` controls whether add-triggered stage actions fire for sourced candidates; they always fire when `origin` is `applied`. - `source`, `work_history`, `education`, `tags`, `social_profiles`, and `custom_attributes` are validated and normalized (e.g. social profile keys must be from an allowe',
	},
	'candidates.createByResume': {
		riskLevel: 'destructive',
		description:
			"Uploads a resume file, parses it, and creates a new candidate on the given position from the extracted data (name, contact info, work history, education, etc.), returning the created candidate. Send the resume as `multipart/form-data` with a required `resume` field. The candidate is placed into the pipeline stage identified by the `stage_id` query parameter (defaults to `applied`); set `stage_actions_enabled=true` to trigger that stage's configured automations/webhooks. Returns an error if a candidate already exists on this position, or if the file can't be parsed (corrupted, password-protected, unsupported format, or the parsing service is temporarily unavailable).",
	},
	'candidates.createDocument': {
		riskLevel: 'write',
		description:
			'Uploads a file and attaches it to the candidate as a document, returning the created document record. Send the file as `multipart/form-data` with the field name `document`. On success the response includes the document\'s file metadata (`file_name`, `file_url`, `file_size`, `creation_date`) along with simplified `position`, `acting_user`, and `candidate` objects. Uploading a document also logs a "document added" company activity entry and updates the candidate\'s `updated_date` timestamp.',
	},
	'candidates.createScorecard': {
		riskLevel: 'write',
		description:
			'Records a scorecard rating for the candidate on the specified position, attributed to the authenticated API user. Requires `score`, one of `very_good`, `good`, `neutral`, `poor`, or `very_poor`; only `score` and `note` are persisted, and all other request body properties are silently discarded. Returns `204 No Content` with an empty body on success. Error responses use the standard `error.type` / `error.message` envelope. A `404` means the candidate or position no longer exists on this company (for example the candidate was deleted), and a `412` means the candidate has since been moved to a different position. Neither will succeed on retry: re-fetch the candidate to learn its current position, or drop it from your sync.',
	},
	'candidates.deleteAssessment': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Deletes an assessment by Breezy `_id`. When authenticated with a partner API key, only assessments owned by that partner's `provider_type` may be deleted.",
	},
	'candidates.get': {
		riskLevel: 'read',
		description:
			"Retrieves a single candidate by ID, scoped to the given company and position, and returns the full candidate profile (contact info, source, stage, resume, education, work history, tags, scoring, etc.). Note: `resume.url`, if present, is rewritten to point back to this API's `/resume` sub-endpoint rather than the raw file location. Returns `412` if the candidate exists but is not on the specified position, and `401` if the caller isn't authorized to view the candidate.",
	},
	'candidates.getAssessments': {
		riskLevel: 'read',
		description:
			"Returns the candidate's assessment results from integrated pre-employment testing providers (currently HackerRank, Criteria Corp, and Indeed Assessments), including status, score(s), test link, and report URL for each. Results from providers other than these are silently omitted from the response array.",
	},
	'candidates.getBackgroundChecks': {
		riskLevel: 'read',
		description:
			'Returns the list of background check results requested for the candidate on this position. Each result includes `service_id` (`goodhire` or `checkr`), `id`, `status`, `report_url`, `creation_date`, `updated_date`, and `completion_date`. Background checks run through providers other than GoodHire or Checkr are omitted from the response.',
	},
	'candidates.getConversation': {
		riskLevel: 'read',
		description:
			"Returns the candidate's message and activity thread — messages sent to or from the candidate (including messages posted by external users) and interview/meeting-time proposal events — ordered newest first. The thread is scoped to the candidate, not to the `positionId` in the path (which only governs access): for a caller who can manage the candidate's other positions, it merges the messages from the same person's applications on those positions. Supports pagination via the `skip` query parameter (50 records per page). By default, pending/delayed scheduled messages and cancelled messages are excluded; pass `include_delayed=1` to also include the pending/delayed ones (cancelled messages remain excluded).",
	},
	'candidates.getCustomFields': {
		riskLevel: 'read',
		description:
			"Returns the custom field values recorded for a candidate on the specified position, as an array of custom field objects. Each object includes the field's `_id`, `name`, `type`, `data_type`, `value`, `secure` flag, `options`, and the parent `company_custom_field_id`.",
	},
	'candidates.getDocuments': {
		riskLevel: 'read',
		description:
			"Returns the files stored for the candidate on this position — resumes and other documents uploaded by the candidate or added by recruiters — ordered most recently uploaded first. Each document's `file_url` is a secured download URL rather than a direct file link. Returns `412` if the candidate is not associated with the specified position.",
	},
	'candidates.getMany': {
		riskLevel: 'read',
		description:
			"Reads up to 50 candidates on a position in one request, each with any of their questionnaires, documents, scorecards, conversation, custom fields and activity stream. This is a read: nothing is changed. Use it in place of one `GET /candidate/{candidateId}` call plus one call per extra for each candidate. Send exactly one of: - `candidate_ids`: 1 to 50 candidate ids on this position. Ids that aren't on the position are listed in `not_found`. - `stage_id`: every candidate currently in that pipeline stage, most recently updated first, one page at a time with `page` (0-based) and `page_size` (up to 50). Use the stage `id` values from `GET /company/{companyId}/pipeline/{pipelineId}`. Read the next page until a page returns fewer than `page_size` candidates. Each candidate has the same fields as `GET /candidate/{candidateId}`, and each extra has the same fields as its own endpoint, with these limits per candidate: 10 questionnaires, 20 documents, the first page of 50 conversation messages an",
	},
	'candidates.getMeta': {
		riskLevel: 'read',
		description:
			'Returns a single aggregated bundle of activity and content for a candidate on a given position: tasks, notes (notepad and team notepad), documents, scorecards, questionnaires, interview schedule, stream (pipeline activity), conversation (messages), background checks, assessments, references, offers, e-docs, match score, and custom fields. The `stream` array holds `StreamActivity` events whose `object` payload varies by `type`. See the `GET .../candidate/{id}/stream` endpoint for the full event-type reference and the permissions that determine which types a caller receives. Set `include_delayed=1` to also include pending conversation messages that are scheduled for delayed sending but have not yet been sent; by default these are omitted. Returns `412` if the candidate is not on the requested position, and `401` if the acting user lacks permission to view the content.',
	},
	'candidates.getQuestionnaires': {
		riskLevel: 'read',
		description:
			"Returns the questionnaires sent to this candidate for the given position, including each questionnaire's sections and questions along with the candidate's submitted responses. File-upload question responses have their file URL rewritten to a secure v3 attachment link served through the authenticated API.",
	},
	'candidates.getResume': {
		riskLevel: 'read',
		description:
			"Downloads the candidate's resume file, streamed directly from storage as a binary response (not JSON), with a `Content-Disposition: attachment` header whose filename is derived from the stored resume URL. Returns `403` when the caller lacks access, and `404` when the candidate has no resume, the resume record has no file URL, or the file cannot be located in storage.",
	},
	'candidates.getStream': {
		riskLevel: 'read',
		description:
			"Returns the candidate's activity stream on the position — a chronological array of `StreamActivity` events (e.g. stage moves, notes, interviews, questionnaire activity), each with a `type`, `timestamp`, `first_of_day` flag, and an `object` payload whose shape varies by event type. To add a note to the stream, use the corresponding `POST` on this same endpoint. Pages hold 50 records; retrieve the full history with the `skip` query parameter (`skip=50` for the second page, and so on). The stream's oldest record is flagged with `first_activity: true`, so a page containing it is the final page. Switch on `type` before reading `object`. Most payloads share a common base — `acting_user`, `candidate_id`, `company_id`, `position_id`, and `candidate`/`company`/`position` snapshots — and add the fields listed below. Skip any `type` you do not recognize; new ones are added over time. | `type` | Fires when | Adds to the base payload | |---|---|---| | `candidateAdded` | Candidate is created on the",
	},
	'candidates.list': {
		riskLevel: 'read',
		description:
			'Returns the candidates on a given position within a company, as an array of candidate summaries (id, name, contact info, stage, source, score, resume link, etc.). Pass `stage_id` to restrict the result to one pipeline stage. By default all candidates on the position are returned in a single unpaged response. Supplying `page_size` switches to paged mode: `page_size` is capped at 50 regardless of the value requested, `page` is 1-based (`page=1` is the first page; `page=0` also returns the first page), and `sort` defaults to `updated`.',
	},
	'candidates.move': {
		riskLevel: 'destructive',
		description:
			"Moves a candidate to a target position and pipeline stage, and returns the updated candidate. `target_position_id` and `target_stage_id` are required. Set `stage_actions_enabled` to `true` to run the target stage's configured automated actions (e.g. emails, questionnaires) on the move; it defaults to `false`.",
	},
	'candidates.query': {
		riskLevel: 'read',
		description:
			'Free-text search across every candidate in the company, served by the same search index that powers in-app candidate search. This verb always returns the paginated envelope below - one request contract, one response contract. `email_address` is not accepted here and returns `400`. Exact email lookup is the `GET` form of this path: it is served from the primary store and is immediately consistent, whereas this search is index-backed and eventually consistent, so a candidate created moments ago may not appear yet. Access: results follow the caller. A company admin searches the whole company; any other token owner is limited to the positions they are a member of - the same scope in-app search applies to that user. Query grammar: bare terms, quoted phrases (`"product manager"`), the boolean operators `AND`, `OR` and `NOT`, and a trailing `*` for prefix matching. With `match: prefix` (the default) the trailing wildcard is added for you, which is what the in-app search box does. Anything els',
	},
	'candidates.requestScorecards': {
		riskLevel: 'destructive',
		description:
			"Asks position team members to submit a scorecard for the candidate, as Request Scorecards does in Breezy: each one gets a scorecard task (type `taskCandidateScorecard`) and a notification, and the task is completed when they submit the scorecard. Team members who already submitted that scorecard are skipped. Requires permission to request scorecards on the position, and a plan with task management. With no `user_ids`, the whole position team is asked. When the position uses one scorecard per pipeline stage, the request is for the candidate's current stage scorecard unless `scorecard_id` names another of the position's scorecards. Returns `202` with the users asked and the scorecard; the tasks are created shortly after. List open requests with `GET /company/{companyId}/tasks?type=taskCandidateScorecard`.",
	},
	'candidates.search': {
		riskLevel: 'read',
		description:
			"Finds candidates in the company whose email address matches `email_address`, searching company-wide across all positions rather than within a single job. Matching is exact on the normalized (lowercased, trimmed) email address — not a partial or fuzzy text search. Returns an array with one lightweight entry per matching candidate. Each entry contains only the candidate's `_id`, `name`, and `creation_date`, plus the `position` the candidate is associated with. This is a much smaller shape than the standard candidate list object — the other `ListCandidate` fields (`email_address`, `stage`, `source`, `resume`, `tags`, etc.) are not returned by this endpoint. The `email_address` query parameter is required; requests without it return `400`. This verb is the exact-email lookup - free-text search across the whole company is the `POST` form of this same path. The one exception is the deprecated `filter_text` parameter below, which is served by the POST behaviour and returns that envelope.",
	},
	'candidates.sendMessage': {
		riskLevel: 'destructive',
		description:
			"Sends a message to the candidate within their conversation for this position, delivering it directly to the candidate (e.g. by email), and returns the resulting conversation activity record. `body` (HTML or plain text) is required; `subject` and a file `attachment` may also be included. Companies created after Jan. 1, 2024 can't message candidates until Breezy verifies them; until then the request is rejected with a 403 and error type `companyNotVerified`. The company's `verified` flag is on `GET /company/{companyId}`.",
	},
	'candidates.sendQuestionnaire': {
		riskLevel: 'destructive',
		description:
			"Sends an existing questionnaire template to the candidate, attaching it to the candidate's record on the given position and returning the resulting candidate questionnaire (sections, questions, status, etc.). The questionnaire to send is identified by the required `questionnaire_id` query parameter. By default the candidate is not notified; set `email_candidate=true` to also email them a link to complete the questionnaire.",
	},
	'candidates.setStage': {
		riskLevel: 'destructive',
		description:
			"Moves the candidate to a different stage in the position's pipeline, identified by `stage_id`. `stage_id` must match a stage in that position's pipeline (falling back to the company's default pipeline); an unknown stage id fails the request. Every successful move records a stage-change activity and fires the corresponding webhook. Moving into a stage with configured actions (e.g., HRIS/onboarding integrations) also triggers those integrations, and moving into a \"Hired\"-type stage marks the candidate hired. Returns no content (204) on success.",
	},
	'candidates.setStageMany': {
		riskLevel: 'destructive',
		description:
			"Moves up to 50 candidates on a position to one pipeline stage in one request, and reports what happened to each one. Each move is the same as `PUT /candidate/{candidateId}/stage`: the stage's actions, activity and webhooks are the same. With `dry_run: true` nothing is changed. The response says who would move and which of the stage's actions would run for whom, so a person can confirm a move before it sends messages to candidates. Candidates already in the stage are skipped and listed in `already_in_stage`. A candidate the caller can't see (in a restricted stage, or private) is listed in `denied` with the reason, and ids that aren't on the position are listed in `not_found`. `actions` describes what the stage does when a candidate enters it: `messages` (each template, and how long after the move it is sent), `candidate_facing` (other actions that reach the candidate, such as a questionnaire or background check), `team` (actions for the hiring team, such as tags or tasks) and `hris` (sy",
	},
	'candidates.submitQuestionnaire': {
		riskLevel: 'destructive',
		description:
			"Submits a candidate's answers to a questionnaire that was sent to them, validates them against the questionnaire's questions, and marks the questionnaire completed. Note: `questionnaireId` is the ID of the candidate's specific questionnaire response (as returned by the list-questionnaires endpoint), not the questionnaire template ID. Each entry in `responses` is matched to a question by `_id`: checkbox questions use a `responses` array of the selected option text values, while all other question types use a single `response` value. Required questions must be answered, and multiple-choice/dropdown answers must match one of the question's defined options — otherwise the request fails with a 400. Submitting to a questionnaire that is already completed also returns a 400. On success the endpoint returns `204` with no response body.",
	},
	'candidates.update': {
		riskLevel: 'write',
		description:
			'Updates editable profile fields on an existing candidate within a position, and returns the full updated candidate object. This is a partial update — include only the fields you want to change. Only a fixed set of properties is accepted (`name`, `email_address`, `phone_number`, `summary`, `source`, `headline`, `tags`, `address`, `social_profiles`, `custom_attributes`, `cover_letter`); any other properties sent are silently ignored. `email_address` must be a valid email, `tags` must be an array, and each `social_profiles` key must be a supported network name with a valid URL value.',
	},
	'candidates.updateCustomAttribute': {
		riskLevel: 'write',
		description:
			'Sets a custom attribute on a candidate and returns the updated candidate object. Requires `name` and a string `value`; if a custom attribute with the same name (and `secure` flag) already exists on the candidate, its value is updated, otherwise a new attribute is added. Set `secure: true` to have the value stored encrypted.',
	},
	'candidates.updateCustomField': {
		riskLevel: 'write',
		description:
			"Updates the value of one custom field on a candidate, identified by the company-level custom field ID, and returns the candidate's complete list of custom fields reflecting the change. The submitted `value` is validated against the field's configured `data_type`: a string for `string`, `text`, or `date` fields; a string that must match one of the field's `options.values` for `dropdown` or `radio` fields; or a number for `currency` fields. Fields with `data_type` of `attachment` are not supported through this endpoint and return a 400 error.",
	},
	'candidates.updateEducation': {
		riskLevel: 'write',
		description:
			"Adds a new education entry to the candidate's profile and returns the updated Candidate object. The new entry is appended to the candidate's existing education history rather than replacing it. `school_name` is required; `field_of_study`, `start_year`, and `end_year` are optional (the request body's flat `start_year`/`end_year` are stored as the nested `start_date: { year }` / `end_date: { year }` shape seen on education entries in the Candidate response).",
	},
	'candidates.updateWorkHistory': {
		riskLevel: 'write',
		description:
			"Appends a new entry to the candidate's work history and returns the full updated [Candidate](#schema/candidate) object. `company_name` is required. Note that the request body uses flat `start_year` / `start_month` / `end_year` / `end_month` fields, but the `work_history` entries in the response are nested as `start_date: { year, month }` / `end_date: { year, month }`.",
	},
	'candidates.uploadResume': {
		riskLevel: 'write',
		description:
			"Uploads a resume file and attaches it to the specified candidate, replacing any resume currently on file. Send the file as `multipart/form-data` with the field name `resume`. Accepted formats are PDF, DOC, DOCX, TXT, RTF, Pages, HTML/HTM, and CFB/AI. On success the endpoint returns an empty `204` response; it only updates the candidate's stored resume (file and URL) and does not re-parse the document to update other candidate profile fields.",
	},
	'candidates.upsertAssessment': {
		riskLevel: 'write',
		description:
			"Upserts an assessment keyed on `(provider_type, external_id)` for the candidate-position. When authenticated with a partner API key, `provider_type` is set from the partner registry and `provider_name` in the body is ignored. Customer tokens may set `provider_name` when no partner key is present. All result content is carried in `blocks`, and the array's order is the order Breezy renders it in. Every block type may appear any number of times, and `blocks` may be empty or omitted while results are pending. **A write replaces the entire `blocks` array.** Blocks carry no identity, so nothing is merged: each write must state the complete result body as of that moment. A request that omits `blocks` clears any blocks stored previously. Blocks are structured values only. Breezy owns every presentation decision — bar proportions, ring geometry, severity icon and color — so no markup, styling or imagery can be supplied through this endpoint.",
	},
	'categories.list': {
		riskLevel: 'read',
		description:
			"Returns the list of position category definitions available to the company, each with an `id` and `name`. The response combines Breezy's standard built-in categories (e.g. Software Development, Sales, Marketing) with any custom categories the company has defined; a custom category is only added if its `id` doesn't already match a built-in one. If custom categories can't be retrieved, the endpoint still returns 200 with just the built-in list.",
	},
	'companies.get': {
		riskLevel: 'read',
		description:
			"Retrieves the company identified by `companyId` and returns its public profile: `_id`, `name`, `friendly_id`, `member_count`, `initial`, `creation_date`, and `updated_date`, plus `verified` and, while the company is on a free trial, `trial`. `verified` is true when the company can message candidates: Breezy has verified it, or it was created before Jan. 1, 2024. `trial` appears only during a trial or after one ends without a paid plan: `status` is `active` or `ended`, and `ends` is when the trial ends or ended. Access requires the company's plan to have the Developer API feature enabled; if it doesn't, the request is rejected with a 403.",
	},
	'companies.getCustomAttributes': {
		riskLevel: 'read',
		description:
			'Returns the custom attribute definitions configured for the company, filtered by entity `type` (`candidate` or `position`). Each item includes its `id`, `name`, and whether it is `secure`.',
	},
	'companies.getCustomFields': {
		riskLevel: 'read',
		description:
			"Returns the company's custom field definitions for the given `type` (`candidate` or `position`) — the field metadata (name, data type, options, etc.) configured at the company level, not the values recorded on any specific candidate or position. Each definition's `_id` is the `company_custom_field_id` used when reading or setting that field's value on an individual candidate or position record.",
	},
	'companies.list': {
		riskLevel: 'read',
		description:
			'Returns the companies the authenticated user belongs to, as an array of company summary objects (`_id`, `name`, `friendly_id`, `member_count`, `initial`, `creation_date`, `updated_date`).',
	},
	'departments.list': {
		riskLevel: 'read',
		description:
			"Returns the list of department definitions configured for the company, each with an `id` and `name`. A department's `name` is the value accepted for the `department` field when creating or updating a position.",
	},
	'pipelines.get': {
		riskLevel: 'read',
		description:
			"Returns the ordered list of stages that make up the specified pipeline, as an array of stage objects (e.g. `id`, `name`, `icon`) — not the full pipeline record (name, dates, etc.). `pipelineId` can be an actual pipeline ID, or the special values `default` / `default_pool` for the company's default position pipeline or talent-pool pipeline. If `pipelineId` doesn't match a pipeline belonging to the company, the stages of Breezy's built-in default pipeline are returned rather than an error.",
	},
	'pipelines.list': {
		riskLevel: 'read',
		description:
			"Returns the company's configured hiring pipelines as a JSON object keyed by pipeline name (e.g. `default`, `default_pool`), where each value is a Pipeline object. A Pipeline lists its ordered stages; each stage carries a type and icon, and stages with automations configured also expose the actions that fire when a candidate enters the stage (message templates, message send delays, and questionnaire delays).",
	},
	'positions.create': {
		riskLevel: 'write',
		description:
			"Creates a new position (job requisition) for the company and returns the newly created position object. `name`, `type`, `description`, and `location.country` are required. `type`, `experience`, and `education` must match Breezy's supported values, and `location.state` is validated against US states or Canadian provinces when `location.country` is `US` or `CA`. If provided, `department` and `category` are checked against the company's configured departments/categories (custom categories are allowed in addition to the built-in list), and `pipeline_id`, `scorecard_id`, and `questionnaire_id` must reference existing company resources — an unrecognized id returns a 404. `salary.currency` must be a supported currency code, and `salary.period` is matched case-insensitively against Breezy's standard salary periods or the company's own custom salary terms. Fields outside the documented schema are dropped before the position is saved.",
	},
	'positions.get': {
		riskLevel: 'read',
		description:
			"Retrieves a single position by ID, returning its full details (name, type, state, location, department, description, application form configuration, salary range, custom attributes, and team/admin user lists). If the position has a pending approval workflow, the response includes a `pending_approval` object describing the approvers. The `org_type` field distinguishes standard positions (`position`) from candidate pools (`pool`). Returns `404` if the position does not exist. The response also includes `notes`: the position's public (team) notes plus the token user's own private notes, newest first, the same notes the candidate endpoints return. Other users' private notes are never returned. Each attachment `url` carries a `key` token valid for one hour. If the notes cannot be loaded, the position is still returned and `notes` is absent.",
	},
	'positions.getCustomFields': {
		riskLevel: 'read',
		description:
			'Returns the custom fields configured on the specified position as an array of field objects (`_id`, `name`, `type`, `data_type`, `value`, `requirement`, and, where applicable, `options`). For fields with `data_type: "attachment"`, `value` is an array of attachment objects. Each attachment\'s `url` is rewritten to include a temporary download token (a `key` query parameter) that is valid for 1 hour.',
	},
	'positions.getStream': {
		riskLevel: 'read',
		description:
			"Returns the position's activity stream: a list of state-change events recorded against the position (e.g. transitions between `draft`, `published`, `closed`, and `archived`). Each entry includes the previous and new state (`state_was`/`state_is`), the acting user, a timestamp, and snapshots of the position and company at the time of the event. Results are ordered newest first, 30 records per page. To page through the full history, pass the `_id` of the last event on a page as `before` to get the next page; a response with fewer than 30 records is the last page. The `skip` query parameter (`skip=30` for the second page, and so on) also works, but slows down deep into long histories.",
	},
	'positions.getSummary': {
		riskLevel: 'read',
		description:
			"Returns counts for the position's unarchived candidates in one call: candidates per stage, the top 5 sources, how many applied in the last 7 and 30 days, how many are hired or disqualified, and how many active candidates have been in the same stage for 7 days or more. Counts come from candidate search, so a change can take a few seconds to show. Candidates in stages the caller isn't allowed to see are left out, as in the candidate list.",
	},
	'positions.getTeam': {
		riskLevel: 'read',
		description:
			"Returns the list of team members assigned to the specified position, including each member's user profile and the role(s) (e.g. recruiter, hiring manager, interviewer) they hold on that position.",
	},
	'positions.list': {
		riskLevel: 'read',
		description:
			"Returns the positions belonging to the specified company. - Filter by lifecycle state with the `state` query parameter (`published`, `draft`, `archived`, `closed`, `pending`); when `state` is omitted, archived positions are excluded from the results. - Pagination is opt-in: supplying `page_size` returns a paginated page of results (defaulting to page 1, sorted by `updated`); if `page_size` is omitted, all matching positions are returned in a single response. - The list includes positions whose candidates the user can't read; their candidate endpoints answer `401`. With `include=candidate_access`, each position carries `candidate_access` (`true` or `false`) so you can skip those.",
	},
	'positions.setState': {
		riskLevel: 'destructive',
		description:
			"Updates the state (lifecycle status) of a position, moving it between `published`, `draft`, `archived`, and `closed`. Returns no content on success. Setting `state` to `published` can fail with a 400 error when the company has reached a limit on published positions: `planPositionLimitReached` for the plan's limit, or `activePositionLimitExceeded` for the active position limit. The position keeps its current state; close or archive another position, or upgrade the plan, to publish it.",
	},
	'positions.update': {
		riskLevel: 'write',
		description:
			"Updates an existing position and returns the full updated position object. This is a partial update — include only the fields you want to change; any field not on the position's editable-fields list is silently dropped from the request. Note: `type`, `education`, `experience`, `category`, and `location.country`/`location.state` are validated against Breezy's configured value lists and return `400` if invalid. `pipeline_id`, `scorecard_id`, and `questionnaire_id`, if provided, are checked for existence and return `404` if the id is not found. `department` and `category` are also checked against the company's configured departments/categories. `salary` (`from`, `to`, `currency`, `period`) is validated and converted into the position's internal `salary_range`; `period` may be one of the legacy period names (`Hourly`, `Daily`, `Weekly`, `Biweekly`, `Monthly`, `Yearly`) or a company-defined salary term. `ai_scoring_enabled` turns AI candidate scoring (Applicant Insight) on or off for the po",
	},
	'positions.updateCustomField': {
		riskLevel: 'write',
		description:
			"Sets the value of a single custom field on a position, identified by its custom field ID. The submitted `value` is validated against the custom field's configured `data_type`: `string`/`text`/`date` require a string, `dropdown`/`radio` require a string matching one of the field's configured `options.values`, and `currency` requires a number; fields with `data_type: attachment` cannot be updated through this endpoint. On success, returns the full array of the position's custom fields (each with `_id`, `name`, `type`, `data_type`, `value`, `requirement`, and `options`), not just the one that was updated.",
	},
	'questionnaires.get': {
		riskLevel: 'read',
		description:
			'Retrieves a single questionnaire belonging to the company by its ID, including its sections and questions (each with its text, type, required flag, and answer options), the associated message template, and questionnaire options such as the default "move to" pipeline stage/status.',
	},
	'questionnaires.list': {
		riskLevel: 'read',
		description:
			"Returns the list of questionnaires configured for the company. Each item includes the questionnaire's `_id`, `name`, `sections`, `questions`, `message_template`, and `options`.",
	},
	'reports.get': {
		riskLevel: 'read',
		description:
			"Returns one of Breezy's reports with the same numbers the Reports page shows, for the whole company or one position. Company-wide reports need a company admin; one position's report needs report access on that position. Each user can run 10 reports a minute on top of the general API limit (more returns 429). The same report for the same user and filters is served from a cache for up to 15 minutes, so today's numbers can be up to 15 minutes old. Fields by report (dates are `YYYY-MM-DD` or ISO 8601, durations are in days, percents are 0 to 100, and a value Breezy could not compute is `null`): - `overview-v3`: `totals` and `previous_period` (`applied`, `sourced`, `referred`, `recruited`, `hired`, `disqualified`, `interviewed`, `views`), `by_day` (one entry per day in the range with the same counts and a `date`), `sources` (`source`, `applied`, `views`, most applicants first) and `stages` (`stage`, `candidates`; filled only for one position). - `pipeline-performance-v3`: `pipelines`, each",
	},
	'tasks.list': {
		riskLevel: 'read',
		description:
			"Lists tasks, open ones by default. Team tasks come only from positions where the authenticated user has task access; for a single `position_id` without it, the response is `403`. `assigned_to=me` lists the user's own tasks on any position. A scorecard request is a task of type `taskCandidateScorecard`, one per requested user and candidate, completed when that user submits the scorecard. So `?type=taskCandidateScorecard` lists who still owes scorecards across the company, and `?position_id={id}&type=taskCandidateScorecard&include_completed=true` shows one job's requests with who has and hasn't submitted. Requests scheduled by a stage action with a delay appear once they are due to send. At most 1,000 tasks are read per call, newest first; `truncated` is `true` when that limit was reached.",
	},
	'templates.get': {
		riskLevel: 'read',
		description:
			"Retrieves a single saved message template for the company by its `templateId`, returning the template's `_id`, `name`, and `body`.",
	},
	'templates.list': {
		riskLevel: 'read',
		description:
			'Returns the list of message templates configured for the company, each item including its `_id`, `name`, and `body`. Returns all templates in a single response (no pagination).',
	},
	'webhooks.create': {
		riskLevel: 'write',
		description:
			'Creates a new webhook endpoint for the company and subscribes it to the specified event types, so matching events are delivered to the given URL as they occur. Each company is limited to 10 webhook endpoints — exceeding this quota returns a 429. The `secret` field in the response (used to verify payload signatures) is returned only on this create call and cannot be retrieved again afterward, so store it securely.',
	},
	'webhooks.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Permanently deletes the specified webhook endpoint so it stops receiving any further event deliveries. Note: the response is a `200` JSON confirmation object (`success`, `message`, `endpoint_id`), not an empty body.',
	},
	'webhooks.get': {
		riskLevel: 'read',
		description:
			"Retrieves a single webhook endpoint's configuration and delivery stats by its ID. The response includes `url`, `description`, `events`, `status`, `enabled`, delivery `stats` (success/failure counts, last delivery timestamps), auto-disable state, and `secret_prefix` — the full signing secret is only ever returned when the endpoint is created, not here. Visibility is scoped to the caller: customer-authenticated requests see company-owned webhooks (shared across the company's users/tokens), while partner/integration callers see only the webhooks they own; an endpoint outside the caller's scope returns 404 the same as a nonexistent one.",
	},
	'webhooks.list': {
		riskLevel: 'read',
		description:
			'Lists the webhook endpoints configured for the company, along with quota usage. Returns a `data` array of endpoints (`id`, `url`, `description`, `events`, `status`, `enabled`, delivery `stats`, auto-disable info, `secret_prefix`, timestamps) and a `meta` object with `total` and a `quota` breakdown (`current`, `limit`, `available`, `exceeded`) against the per-company webhook limit. Results are sorted by creation date descending and capped at 100 endpoints; there is no pagination parameter. Visibility is scoped by the authenticating actor: customer-authenticated requests see all customer-owned endpoints for the company (shared across users and tokens, but excluding partner-owned ones), while partner-authenticated requests see only endpoints owned by that partner integration.',
	},
	'webhooks.pause': {
		riskLevel: 'write',
		description:
			"Pauses a webhook endpoint, stopping event deliveries to it, and returns the updated webhook endpoint object. Sets the endpoint's `status` to `paused` and `enabled` to `false`; the endpoint and its configuration are preserved and can be re-enabled later via the resume endpoint.",
	},
	'webhooks.resume': {
		riskLevel: 'write',
		description:
			'Resumes a paused (or auto-disabled) webhook endpoint, setting it back to active and re-enabling event delivery. Resuming also clears any auto-disable state — failure count, auto-disabled reason, and auto-disabled timestamp — so an endpoint that was automatically disabled after repeated delivery failures starts fresh rather than immediately re-tripping. Returns the updated webhook endpoint object.',
	},
	'webhooks.update': {
		riskLevel: 'write',
		description:
			'Updates an existing webhook endpoint and returns the updated resource. Only the fields included in the request body are changed — omitted fields keep their current value. A few notes: - `url` must use HTTPS; private/internal IP ranges are rejected (the same validation applied at creation). - `events`, if provided, must be a non-empty array of valid event types and fully replaces the existing list. - Setting `enabled: true` clears any auto-disabled state left by repeated delivery failures and resets the consecutive-failure count. It does not otherwise change `status`; use the resume endpoint to fully reactivate a paused endpoint. - The shared secret is never returned here — the full value is shown only once, at creation. The response includes only a `secret_prefix`.',
	},
} as const satisfies RequiredPluginEndpointMeta<typeof breezyhrEndpointsNested>;
