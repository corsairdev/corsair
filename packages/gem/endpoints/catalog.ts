// Generated with endpoints/operation-types.ts from Gem's OpenAPI spec:
// one entry per operation in gem-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { gemSchemaEntry } from './openapi-schema';
import { createGemOperation as op } from './operations';

export const gemEndpointsNested = {
	applications: {
		get: op('applications.get'),
		list: op('applications.list'),
		move: op('applications.move'),
		update: op('applications.update'),
	},
	atsCandidates: {
		addEmail: op('atsCandidates.addEmail'),
		addNote: op('atsCandidates.addNote'),
		create: op('atsCandidates.create'),
		get: op('atsCandidates.get'),
		list: op('atsCandidates.list'),
		update: op('atsCandidates.update'),
	},
	atsUsers: {
		disable: op('atsUsers.disable'),
		enable: op('atsUsers.enable'),
		get: op('atsUsers.get'),
		list: op('atsUsers.list'),
	},
	boardApplications: {
		submit: op('boardApplications.submit'),
	},
	boardDepartments: {
		get: op('boardDepartments.get'),
		list: op('boardDepartments.list'),
	},
	boardJobPosts: {
		get: op('boardJobPosts.get'),
		list: op('boardJobPosts.list'),
	},
	boardOffices: {
		get: op('boardOffices.get'),
		list: op('boardOffices.list'),
	},
	candidateEvents: {
		create: op('candidateEvents.create'),
		delete: op('candidateEvents.delete'),
		get: op('candidateEvents.get'),
	},
	candidateNotes: {
		list: op('candidateNotes.list'),
	},
	candidateResumes: {
		list: op('candidateResumes.list'),
		upload: op('candidateResumes.upload'),
	},
	candidates: {
		create: op('candidates.create'),
		delete: op('candidates.delete'),
		get: op('candidates.get'),
		list: op('candidates.list'),
		update: op('candidates.update'),
	},
	customFieldOptions: {
		create: op('customFieldOptions.create'),
		get: op('customFieldOptions.get'),
		list: op('customFieldOptions.list'),
		update: op('customFieldOptions.update'),
	},
	customFields: {
		create: op('customFields.create'),
		get: op('customFields.get'),
		list: op('customFields.list'),
		update: op('customFields.update'),
	},
	dataExports: {
		getLatest: op('dataExports.getLatest'),
	},
	hiringTeams: {
		addMembers: op('hiringTeams.addMembers'),
		replaceMembers: op('hiringTeams.replaceMembers'),
	},
	jobPosts: {
		list: op('jobPosts.list'),
	},
	jobStages: {
		get: op('jobStages.get'),
		list: op('jobStages.list'),
		listForJob: op('jobStages.listForJob'),
	},
	jobs: {
		create: op('jobs.create'),
		get: op('jobs.get'),
		list: op('jobs.list'),
		update: op('jobs.update'),
	},
	notes: {
		create: op('notes.create'),
		delete: op('notes.delete'),
		get: op('notes.get'),
	},
	offers: {
		get: op('offers.get'),
		list: op('offers.list'),
	},
	offices: {
		list: op('offices.list'),
	},
	openings: {
		createMany: op('openings.createMany'),
		get: op('openings.get'),
		list: op('openings.list'),
		update: op('openings.update'),
	},
	projectFieldOptions: {
		assign: op('projectFieldOptions.assign'),
		create: op('projectFieldOptions.create'),
		get: op('projectFieldOptions.get'),
		list: op('projectFieldOptions.list'),
		listAssignments: op('projectFieldOptions.listAssignments'),
		update: op('projectFieldOptions.update'),
	},
	projectFields: {
		create: op('projectFields.create'),
		get: op('projectFields.get'),
		list: op('projectFields.list'),
		update: op('projectFields.update'),
	},
	projectMemberships: {
		addMany: op('projectMemberships.addMany'),
		deleteMany: op('projectMemberships.deleteMany'),
		list: op('projectMemberships.list'),
		listChanges: op('projectMemberships.listChanges'),
	},
	projects: {
		create: op('projects.create'),
		get: op('projects.get'),
		list: op('projects.list'),
		update: op('projects.update'),
	},
	scheduledInterviews: {
		create: op('scheduledInterviews.create'),
		delete: op('scheduledInterviews.delete'),
		get: op('scheduledInterviews.get'),
		list: op('scheduledInterviews.list'),
		listForApplication: op('scheduledInterviews.listForApplication'),
		update: op('scheduledInterviews.update'),
	},
	scorecards: {
		create: op('scorecards.create'),
		get: op('scorecards.get'),
		list: op('scorecards.list'),
	},
	sequences: {
		get: op('sequences.get'),
		list: op('sequences.list'),
	},
	sources: {
		get: op('sources.get'),
		list: op('sources.list'),
	},
	users: {
		list: op('users.list'),
	},
} as const;

export const gemEndpointSchemas = {
	'applications.get': gemSchemaEntry('applications.get'),
	'applications.list': gemSchemaEntry('applications.list'),
	'applications.move': gemSchemaEntry('applications.move'),
	'applications.update': gemSchemaEntry('applications.update'),
	'atsCandidates.addEmail': gemSchemaEntry('atsCandidates.addEmail'),
	'atsCandidates.addNote': gemSchemaEntry('atsCandidates.addNote'),
	'atsCandidates.create': gemSchemaEntry('atsCandidates.create'),
	'atsCandidates.get': gemSchemaEntry('atsCandidates.get'),
	'atsCandidates.list': gemSchemaEntry('atsCandidates.list'),
	'atsCandidates.update': gemSchemaEntry('atsCandidates.update'),
	'atsUsers.disable': gemSchemaEntry('atsUsers.disable'),
	'atsUsers.enable': gemSchemaEntry('atsUsers.enable'),
	'atsUsers.get': gemSchemaEntry('atsUsers.get'),
	'atsUsers.list': gemSchemaEntry('atsUsers.list'),
	'boardApplications.submit': gemSchemaEntry('boardApplications.submit'),
	'boardDepartments.get': gemSchemaEntry('boardDepartments.get'),
	'boardDepartments.list': gemSchemaEntry('boardDepartments.list'),
	'boardJobPosts.get': gemSchemaEntry('boardJobPosts.get'),
	'boardJobPosts.list': gemSchemaEntry('boardJobPosts.list'),
	'boardOffices.get': gemSchemaEntry('boardOffices.get'),
	'boardOffices.list': gemSchemaEntry('boardOffices.list'),
	'candidateEvents.create': gemSchemaEntry('candidateEvents.create'),
	'candidateEvents.delete': gemSchemaEntry('candidateEvents.delete'),
	'candidateEvents.get': gemSchemaEntry('candidateEvents.get'),
	'candidateNotes.list': gemSchemaEntry('candidateNotes.list'),
	'candidateResumes.list': gemSchemaEntry('candidateResumes.list'),
	'candidateResumes.upload': gemSchemaEntry('candidateResumes.upload'),
	'candidates.create': gemSchemaEntry('candidates.create'),
	'candidates.delete': gemSchemaEntry('candidates.delete'),
	'candidates.get': gemSchemaEntry('candidates.get'),
	'candidates.list': gemSchemaEntry('candidates.list'),
	'candidates.update': gemSchemaEntry('candidates.update'),
	'customFieldOptions.create': gemSchemaEntry('customFieldOptions.create'),
	'customFieldOptions.get': gemSchemaEntry('customFieldOptions.get'),
	'customFieldOptions.list': gemSchemaEntry('customFieldOptions.list'),
	'customFieldOptions.update': gemSchemaEntry('customFieldOptions.update'),
	'customFields.create': gemSchemaEntry('customFields.create'),
	'customFields.get': gemSchemaEntry('customFields.get'),
	'customFields.list': gemSchemaEntry('customFields.list'),
	'customFields.update': gemSchemaEntry('customFields.update'),
	'dataExports.getLatest': gemSchemaEntry('dataExports.getLatest'),
	'hiringTeams.addMembers': gemSchemaEntry('hiringTeams.addMembers'),
	'hiringTeams.replaceMembers': gemSchemaEntry('hiringTeams.replaceMembers'),
	'jobPosts.list': gemSchemaEntry('jobPosts.list'),
	'jobStages.get': gemSchemaEntry('jobStages.get'),
	'jobStages.list': gemSchemaEntry('jobStages.list'),
	'jobStages.listForJob': gemSchemaEntry('jobStages.listForJob'),
	'jobs.create': gemSchemaEntry('jobs.create'),
	'jobs.get': gemSchemaEntry('jobs.get'),
	'jobs.list': gemSchemaEntry('jobs.list'),
	'jobs.update': gemSchemaEntry('jobs.update'),
	'notes.create': gemSchemaEntry('notes.create'),
	'notes.delete': gemSchemaEntry('notes.delete'),
	'notes.get': gemSchemaEntry('notes.get'),
	'offers.get': gemSchemaEntry('offers.get'),
	'offers.list': gemSchemaEntry('offers.list'),
	'offices.list': gemSchemaEntry('offices.list'),
	'openings.createMany': gemSchemaEntry('openings.createMany'),
	'openings.get': gemSchemaEntry('openings.get'),
	'openings.list': gemSchemaEntry('openings.list'),
	'openings.update': gemSchemaEntry('openings.update'),
	'projectFieldOptions.assign': gemSchemaEntry('projectFieldOptions.assign'),
	'projectFieldOptions.create': gemSchemaEntry('projectFieldOptions.create'),
	'projectFieldOptions.get': gemSchemaEntry('projectFieldOptions.get'),
	'projectFieldOptions.list': gemSchemaEntry('projectFieldOptions.list'),
	'projectFieldOptions.listAssignments': gemSchemaEntry(
		'projectFieldOptions.listAssignments',
	),
	'projectFieldOptions.update': gemSchemaEntry('projectFieldOptions.update'),
	'projectFields.create': gemSchemaEntry('projectFields.create'),
	'projectFields.get': gemSchemaEntry('projectFields.get'),
	'projectFields.list': gemSchemaEntry('projectFields.list'),
	'projectFields.update': gemSchemaEntry('projectFields.update'),
	'projectMemberships.addMany': gemSchemaEntry('projectMemberships.addMany'),
	'projectMemberships.deleteMany': gemSchemaEntry(
		'projectMemberships.deleteMany',
	),
	'projectMemberships.list': gemSchemaEntry('projectMemberships.list'),
	'projectMemberships.listChanges': gemSchemaEntry(
		'projectMemberships.listChanges',
	),
	'projects.create': gemSchemaEntry('projects.create'),
	'projects.get': gemSchemaEntry('projects.get'),
	'projects.list': gemSchemaEntry('projects.list'),
	'projects.update': gemSchemaEntry('projects.update'),
	'scheduledInterviews.create': gemSchemaEntry('scheduledInterviews.create'),
	'scheduledInterviews.delete': gemSchemaEntry('scheduledInterviews.delete'),
	'scheduledInterviews.get': gemSchemaEntry('scheduledInterviews.get'),
	'scheduledInterviews.list': gemSchemaEntry('scheduledInterviews.list'),
	'scheduledInterviews.listForApplication': gemSchemaEntry(
		'scheduledInterviews.listForApplication',
	),
	'scheduledInterviews.update': gemSchemaEntry('scheduledInterviews.update'),
	'scorecards.create': gemSchemaEntry('scorecards.create'),
	'scorecards.get': gemSchemaEntry('scorecards.get'),
	'scorecards.list': gemSchemaEntry('scorecards.list'),
	'sequences.get': gemSchemaEntry('sequences.get'),
	'sequences.list': gemSchemaEntry('sequences.list'),
	'sources.get': gemSchemaEntry('sources.get'),
	'sources.list': gemSchemaEntry('sources.list'),
	'users.list': gemSchemaEntry('users.list'),
} satisfies RequiredPluginEndpointSchemas<typeof gemEndpointsNested>;

export const gemEndpointMeta = {
	'applications.get': {
		riskLevel: 'read',
		description: 'Get an application by its `id`.',
	},
	'applications.list': {
		riskLevel: 'read',
		description: "Lists all of a team's applications.",
	},
	'applications.move': {
		riskLevel: 'destructive',
		description:
			'Moves an application from its current job stage to another one.',
	},
	'applications.update': {
		riskLevel: 'destructive',
		description:
			'Update an application based on the provided JSON body parameters.',
	},
	'atsCandidates.addEmail': {
		riskLevel: 'destructive',
		description:
			'Add an email entry to the ATS candidate activity feed and attribute it to the Gem user in On-Behalf-Of.',
	},
	'atsCandidates.addNote': {
		riskLevel: 'destructive',
		description:
			'Add a note to the ATS candidate activity feed and attribute it to the Gem user in On-Behalf-Of.',
	},
	'atsCandidates.create': {
		riskLevel: 'destructive',
		description:
			'Create a candidate (and application) for a job. To create a prospect instead, use `POST /v0/candidates`. Will return a `409` error if the candidate already has an active application on the job.',
	},
	'atsCandidates.get': {
		riskLevel: 'read',
		description: 'Get a candidate by its `id`.',
	},
	'atsCandidates.list': {
		riskLevel: 'read',
		description: "Lists all of a team's candidates.",
	},
	'atsCandidates.update': {
		riskLevel: 'destructive',
		description:
			'Update a candidate based on the provided JSON body parameters.',
	},
	'atsUsers.disable': {
		riskLevel: 'destructive',
		description:
			'Disable a user. Side-effects cannot be undone, which include: - Active sequences will be paused. - Scheduled automated reports will be paused. - Actions linked to any saved searches will be disabled.',
	},
	'atsUsers.enable': {
		riskLevel: 'destructive',
		description:
			'Re-enable a Gem ATS user by ID or email so the user can access ATS again.',
	},
	'atsUsers.get': {
		riskLevel: 'read',
		description: 'Get a user by its `id`.',
	},
	'atsUsers.list': {
		riskLevel: 'read',
		description: "List all of a team's users.",
	},
	'boardApplications.submit': {
		riskLevel: 'destructive',
		description:
			'Submit an application to a job post. If the candidate already has an active application, it is updated in place; otherwise a new application is created. Authentication. This endpoint requires the same API key authentication as the ATS API: pass a valid team API key via the `X-API-Key` header (or via HTTP Basic Auth — `Authorization: Basic <base64(api_key:)>`). The API key\'s team must own the job board referenced by `<vanity_url_path>`; otherwise the endpoint returns 404. The request body must be `multipart/form-data`. In addition to the declared standard fields (see the schema below), the endpoint accepts: - `resume` — multipart file upload. The extension must be one of `.pdf`, `.doc`, `.docx`, `.rtf`, `.txt`, and the file\'s signature and MIME type must match the extension; otherwise the request returns 422. - `cover_letter` — multipart file upload. Any extension is accepted. - Custom question answers — one field per question. Discover the available questions and their `fields[].name` / `fields[].type` / `fields[].values[]` via `GET /<vanity_url_path>/job_posts/<job_post_id>?questions=true`. Use the `name` (the question\'s external ID) as the form key. For `multi_value_single_select` and `multi_value_multi_select`, submit the chosen option\'s `value` (the option\'s external ID) — repeat the field for multi-select. For `input_file`, upload a file under the same key. Example for a job post that exposes a short-text "Why us?" question (`name`: `cXVlc3Rpb246UTE`) and a single-select "Preferred location" question (`name`: `cXVlc3Rpb246UTI`, with values `Remote` / `Onsite`): -F "cXVlc3Rpb246UTE=Because I love the mission." \\ -F "cXVlc3Rpb246UTI=cXVlc3Rpb25vcHRpb246T1" Full example request (with resume, cover letter, two custom answers, and one demographic answer): curl -X POST \\ "https://api.gem.com/job_board/v0/<vanity_url_path>/job_posts/<job_post_id>/applications" \\ -H "X-API-Key: <your_api_key>" \\ -F "first_name=Jane" \\ -F "last_name=Doe" \\ -F "email=jane@candidate-test.io" \\ -F "phone=+12025550195" \\ -F "location=123 Main St, San Francisco, CA" \\ -F "source_id=c291cmNlOjEyMw" -F "resume=@./resume.pdf" \\ -F "cover_letter=@./cover_letter.pdf" \\ -F "cXVlc3Rpb246UTE=Because I love the mission." \\ -F "cXVlc3Rpb246UTI=cXVlc3Rpb25vcHRpb246T1" \\ -F \'demographic_answers=[{"question_id":"cXVlc3Rpb246UTM","answer_options":[{"answer_option_id":"cXVlc3Rpb25vcHRpb246T3"}]}]\' Successful response: { "candidate_id": "Y2FuZGlkYXRlczoxMjM0NQ==", "application_id": "YXBwOoabc123..." }.',
	},
	'boardDepartments.get': {
		riskLevel: 'read',
		description: 'Get a single department by its `id`.',
	},
	'boardDepartments.list': {
		riskLevel: 'read',
		description: "Lists all of a team's departments.",
	},
	'boardJobPosts.get': {
		riskLevel: 'read',
		description: 'Get a single job post by its `id`.',
	},
	'boardJobPosts.list': {
		riskLevel: 'read',
		description: "Lists all of a team's job posts.",
	},
	'boardOffices.get': {
		riskLevel: 'read',
		description: 'Get a single office by its `id`.',
	},
	'boardOffices.list': {
		riskLevel: 'read',
		description: "Lists all of a team's offices.",
	},
	'candidateEvents.create': {
		riskLevel: 'destructive',
		description:
			'Returns the newly created event object. NOTE: only `manual_touchpoints` type event can be created currently. NOTE: an `inmail` event for a candidate with a pending InMail stage in a sequence marks that stage as sent, and the response is the `sequences` event for that send.',
	},
	'candidateEvents.delete': {
		riskLevel: 'destructive',
		description:
			'Deletes an event by its ID. NOTE: only `manual_touchpoints` events can be deleted currently.',
	},
	'candidateEvents.get': {
		riskLevel: 'read',
		description:
			'Returns the event object with the corresponding candidate ID and event ID.',
	},
	'candidateNotes.list': {
		riskLevel: 'read',
		description:
			'Returns a list of note objects on the given candidate and supports pagination and search parameters `created_after`, `created_before`.',
	},
	'candidateResumes.list': {
		riskLevel: 'destructive',
		description:
			'List resume metadata for the candidate. Download links are returned only from the approval-gated list.',
	},
	'candidateResumes.upload': {
		riskLevel: 'destructive',
		description:
			'NOTE: Besides `candidate_id`, you also need to specify `user_id` in the path to indicate which user is uploading the resume.',
	},
	'candidates.create': {
		riskLevel: 'destructive',
		description: 'Returns the newly created candidate object.',
	},
	'candidates.delete': {
		riskLevel: 'destructive',
		description: 'Deletes a candidate based on ID.',
	},
	'candidates.get': {
		riskLevel: 'read',
		description: 'Returns the candidate object with the corresponding ID.',
	},
	'candidates.list': {
		riskLevel: 'read',
		description:
			'Returns a list of all candidates on the team and supports pagination and search parameters `created_after`, `created_before`.',
	},
	'candidates.update': {
		riskLevel: 'destructive',
		description:
			'Modifies a candidate based on ID. Only the fields included in the request argument will be modified.',
	},
	'customFieldOptions.create': {
		riskLevel: 'write',
		description:
			'Returns the newly created options in a `single_select` or `multi_select` custom field. De-duplication: If options with the values already existed, a 400 error will be returned in the following format. ``` { "code": 400, "errors": { "json": { "options": [ { "id": "example_option_id", "is_hidden": false, "value": "example_value" } ] } }, "message": "Custom field options with the values already existed.", "status": "Bad Request" } ```.',
	},
	'customFieldOptions.get': {
		riskLevel: 'read',
		description:
			'Returns an option in a `single_select` or `multi_select` custom field.',
	},
	'customFieldOptions.list': {
		riskLevel: 'read',
		description:
			'Returns a list of all custom fields options in a `single_select` or `multi_select` custom field.',
	},
	'customFieldOptions.update': {
		riskLevel: 'write',
		description:
			'Returns an option in a `single_select` or `multi_select` custom field. Custom Field Option cannot be deleted and can only be hidden.',
	},
	'customFields.create': {
		riskLevel: 'write',
		description:
			'Returns the newly created custom field object. De-duplication: If a custom field with the provided name already exists, an error would be returned in the format of: ``` { "code": 400, "errors": { "json": { "custom_field": { "id": "example_custom_field_id", "is_hidden": false, "name": "multi_select", "options": [ { "id": "example_option_id", "is_hidden": false, "value": "example_value" }, ], "project_id": "UHJvamVjdDox", "scope": "project", "value_type": "multi_select" } } }, "message": "A custom field with the name already existed", "status": "Bad Request" } ```.',
	},
	'customFields.get': {
		riskLevel: 'read',
		description: 'Returns the custom field object with the corresponding ID.',
	},
	'customFields.list': {
		riskLevel: 'read',
		description:
			'Returns a list of all custom fields. Supports pagination and search parameters `created_after`, `created_before`.',
	},
	'customFields.update': {
		riskLevel: 'write',
		description:
			'Modifies a custom field based on ID. Only the fields included in the request argument will be modified. De-duplication: If a custom field with the provided name already exists, an error would be returned in the format of: ``` { "code": 400, "errors": { "json": { "custom_field": { "id": "example_custom_field_id", "is_hidden": false, "name": "multi_select", "options": [ { "id": "example_option_id", "is_hidden": false, "value": "example_value" }, ], "project_id": "UHJvamVjdDox", "scope": "project", "value_type": "multi_select" } } }, "message": "A custom field with the name already existed", "status": "Bad Request" } ```.',
	},
	'dataExports.getLatest': {
		riskLevel: 'destructive',
		description:
			'Get metadata about the latest API export. For nightly exports, retrieve the file directly from the configured bucket.',
	},
	'hiringTeams.addMembers': {
		riskLevel: 'destructive',
		description:
			'Add users to the hiring team on the specified job without removing anyone. Each of the four roles (hiring_managers, recruiters, coordinators, sourcers) is independently optional: omit a role to leave its members unchanged; pass a list to add those users to the role. Users already present in a role are silently skipped. Unlike PUT, no users are ever removed by this endpoint.',
	},
	'hiringTeams.replaceMembers': {
		riskLevel: 'destructive',
		description:
			"Replace the hiring team on the specified job. Each of the four roles (hiring_managers, recruiters, coordinators, sourcers) is independently optional: omit a role to leave its members unchanged; pass an empty list to clear it. When provided, the list is the complete set for that role — users in the list are added, users currently in the role but not in the list are removed. Removals cascade to the job's job posts.",
	},
	'jobPosts.list': {
		riskLevel: 'read',
		description: "Lists all of a team's job posts.",
	},
	'jobStages.get': {
		riskLevel: 'read',
		description: 'Get a job stage by its `id`.',
	},
	'jobStages.list': {
		riskLevel: 'read',
		description: "Lists all of a team's job stages.",
	},
	'jobStages.listForJob': {
		riskLevel: 'read',
		description: 'Lists all of the stages for the specified job.',
	},
	'jobs.create': {
		riskLevel: 'write',
		description:
			'Create a new draft job by copying from a template (or other source job). `template_job_id` and `number_of_openings` are required. Optional fields override values copied from the template. `opening_ids`, if provided, sets the customer-facing identifier on each new opening; its length must equal `number_of_openings`. If `job_post_name` is provided, the first job post on the new job is renamed (or one is created if the template has none).',
	},
	'jobs.get': {
		riskLevel: 'read',
		description: 'Get a job by its `id`.',
	},
	'jobs.list': {
		riskLevel: 'read',
		description: "Lists all of a team's jobs.",
	},
	'jobs.update': {
		riskLevel: 'destructive',
		description:
			"Update a job's fields. All body fields are optional; only fields present in the body will be modified.",
	},
	'notes.create': {
		riskLevel: 'write',
		description: 'Returns the newly created note object.',
	},
	'notes.delete': {
		riskLevel: 'destructive',
		description: 'Deletes a note by its ID.',
	},
	'notes.get': {
		riskLevel: 'read',
		description: 'Returns the note object with the note ID.',
	},
	'offers.get': {
		riskLevel: 'read',
		description: 'Get an offer by its `id`.',
	},
	'offers.list': {
		riskLevel: 'read',
		description: "Lists all of a team's offers.",
	},
	'offices.list': {
		riskLevel: 'read',
		description: "Lists all of a team's locations.",
	},
	'openings.createMany': {
		riskLevel: 'write',
		description:
			'Create one or more openings on the specified job. One opening is created per element of the `openings` array; each may supply an `opening_id`. An empty array creates nothing.',
	},
	'openings.get': {
		riskLevel: 'read',
		description: 'Get an opening by its `id`.',
	},
	'openings.list': {
		riskLevel: 'read',
		description: "Lists all of a team's openings.",
	},
	'openings.update': {
		riskLevel: 'destructive',
		description:
			"Open or close an opening on the specified job, and/or update its custom fields. `status` may be `open` or `closed`; `close_reason_id` and `closed_at` are honored when closing. `custom_fields` sets or clears the opening's custom field values.",
	},
	'projectFieldOptions.assign': {
		riskLevel: 'write',
		description: 'Add a project field option to a project field.',
	},
	'projectFieldOptions.create': {
		riskLevel: 'write',
		description: 'Creates a new project field option.',
	},
	'projectFieldOptions.get': {
		riskLevel: 'read',
		description: 'Returns a project field option by ID.',
	},
	'projectFieldOptions.list': {
		riskLevel: 'read',
		description:
			'Returns a list of all project fields options in a `single_select` or `multi_select` project field.',
	},
	'projectFieldOptions.listAssignments': {
		riskLevel: 'read',
		description: 'Returns a list of all options of a project field.',
	},
	'projectFieldOptions.update': {
		riskLevel: 'write',
		description: "Updates a project field option's visibility by ID.",
	},
	'projectFields.create': {
		riskLevel: 'write',
		description: 'Create a new project field.',
	},
	'projectFields.get': {
		riskLevel: 'read',
		description: 'Returns a project field with the coresponding id.',
	},
	'projectFields.list': {
		riskLevel: 'read',
		description:
			'Returns a list of all project fields. Supports pagination and search parameters `created_after`, `created_before`.',
	},
	'projectFields.update': {
		riskLevel: 'write',
		description: 'Update a project field with the corresponding id.',
	},
	'projectMemberships.addMany': {
		riskLevel: 'write',
		description:
			'Add candidates into a project. Returns 204 no content if candidates are successfully added to the project. If candidates are already in the project, a 400 error will be returned with `errors` containing information on the candidates already in the project in this shape: ``` { "code": 400, "errors": { "json": { "candidate_ids": [ "string" ] } }, "message": "Candidates with the ids are already in the project", "status": "Bad Request" } ```.',
	},
	'projectMemberships.deleteMany': {
		riskLevel: 'destructive',
		description:
			'Remove candidates from a project. Returns 204 no content if candidates are successfully removed from the project. If candidates are not in the project, a 400 error will be returned with `errors` containing information on the candidates not in the project in this shape: ``` { "code": 400, "errors": { "json": { "candidate_ids": [ "string" ] } }, "message": "Candidates with the ids are not in the project", "status": "Bad Request" } ```.',
	},
	'projectMemberships.list': {
		riskLevel: 'read',
		description:
			'Returns a list of all candidates in the project given the project_id. Supports search parameters `added_after`, `added_before`.',
	},
	'projectMemberships.listChanges': {
		riskLevel: 'read',
		description:
			'This endpoint allows fetching the membership log for a project or candidate. At least one filter (`project_id` or `candidate_id`) must be specified.',
	},
	'projects.create': {
		riskLevel: 'write',
		description: 'Returns the newly created project object.',
	},
	'projects.get': {
		riskLevel: 'read',
		description: 'Returns the project object with the corresponding ID.',
	},
	'projects.list': {
		riskLevel: 'read',
		description:
			'Returns a list of all projects on the team and supports pagination and search parameters `created_after`, `created_before`.',
	},
	'projects.update': {
		riskLevel: 'write',
		description:
			'Modifies a project based on ID. Only the fields included in the request argument will be modified.',
	},
	'scheduledInterviews.create': {
		riskLevel: 'destructive',
		description:
			'Create and schedule an interview based on the provided JSON body parameters.',
	},
	'scheduledInterviews.delete': {
		riskLevel: 'destructive',
		description:
			'Delete a scheduled interview. Only interviews scheduled via the ATS API can be deleted. Additionally, only interviews with the following statuses can be deleted: `scheduled`, `awaiting_feedback`.',
	},
	'scheduledInterviews.get': {
		riskLevel: 'read',
		description: 'Get a scheduled interview by its `id`.',
	},
	'scheduledInterviews.list': {
		riskLevel: 'read',
		description:
			"Lists all of a team's scheduled interviews. Pending or cancelled interviews are not included.",
	},
	'scheduledInterviews.listForApplication': {
		riskLevel: 'read',
		description:
			'Lists all of the scheduled interviews for the specified application.',
	},
	'scheduledInterviews.update': {
		riskLevel: 'destructive',
		description:
			'Update a scheduled interview based on the provided JSON body parameters. Only interviews scheduled via the ATS API can be updated. Additionally, only interviews with the following statuses can be updated: `scheduled`, `awaiting_feedback`.',
	},
	'scorecards.create': {
		riskLevel: 'destructive',
		description:
			'Create a scorecard based on the provided JSON body parameters. If no `interview_id` is provided, a prospect scorecard will be created. If an `interview_id` is provided, an interview scorecard will be submitted for the corresponding scheduled interview and interview; if a scorecard was already submitted, an error will be returned. Note, `interviewer_id` must correspond to an interviewer already associated with the scheduled interview. Pass `draft: true` to save the scorecard without submitting it; the draft can be revised by subsequent POSTs and finalized by re-posting with `draft: false` (the default).',
	},
	'scorecards.get': {
		riskLevel: 'read',
		description: 'Get a scorecard by its `id`.',
	},
	'scorecards.list': {
		riskLevel: 'read',
		description: "Lists all of a team's scorecards.",
	},
	'sequences.get': {
		riskLevel: 'read',
		description: 'Returns the sequence object with the corresponding ID.',
	},
	'sequences.list': {
		riskLevel: 'read',
		description:
			'Returns a list of sequences that match all of the provided search criteria.',
	},
	'sources.get': {
		riskLevel: 'read',
		description: 'Get a source by its `id`.',
	},
	'sources.list': {
		riskLevel: 'read',
		description: "Lists all of a team's sources.",
	},
	'users.list': {
		riskLevel: 'read',
		description:
			'Returns a list of all users on the team and supports pagination.',
	},
} as const satisfies RequiredPluginEndpointMeta<typeof gemEndpointsNested>;
