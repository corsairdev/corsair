# @corsair-dev/gem

Work with Gem recruiting CRM records, ATS jobs and applications, and public job boards.

## Install

```bash
pnpm add @corsair-dev/gem
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `applications.get` | `gem.api.applications.get` | `read` | Get an application by its `id`. |
| `applications.list` | `gem.api.applications.list` | `read` | Lists all of a team's applications. |
| `applications.move` | `gem.api.applications.move` | `destructive` | Moves an application from its current job stage to another one. |
| `applications.update` | `gem.api.applications.update` | `destructive` | Update an application based on the provided JSON body parameters. |
| `atsCandidates.addEmail` | `gem.api.atsCandidates.addEmail` | `destructive` | Add an email entry to the ATS candidate activity feed and attribute it to the Gem user in On-Behalf-Of. |
| `atsCandidates.addNote` | `gem.api.atsCandidates.addNote` | `destructive` | Add a note to the ATS candidate activity feed and attribute it to the Gem user in On-Behalf-Of. |
| `atsCandidates.create` | `gem.api.atsCandidates.create` | `destructive` | Create a candidate (and application) for a job. To create a prospect instead, use `POST /v0/candidates`. Will return a `409` error if the candidate already has an active application on the job. |
| `atsCandidates.get` | `gem.api.atsCandidates.get` | `read` | Get a candidate by its `id`. |
| `atsCandidates.list` | `gem.api.atsCandidates.list` | `read` | Lists all of a team's candidates. |
| `atsCandidates.update` | `gem.api.atsCandidates.update` | `destructive` | Update a candidate based on the provided JSON body parameters. |
| `atsUsers.disable` | `gem.api.atsUsers.disable` | `destructive` | Disable a user. Side-effects cannot be undone, which include: - Active sequences will be paused. - Scheduled automated reports will be paused. - Actions linked to any saved searches will be disabled. |
| `atsUsers.enable` | `gem.api.atsUsers.enable` | `destructive` | Re-enable a Gem ATS user by ID or email so the user can access ATS again. |
| `atsUsers.get` | `gem.api.atsUsers.get` | `read` | Get a user by its `id`. |
| `atsUsers.list` | `gem.api.atsUsers.list` | `read` | List all of a team's users. |
| `boardApplications.submit` | `gem.api.boardApplications.submit` | `destructive` | Submit an application to a job post. If the candidate already has an active application, it is updated in place; otherwise a new application is created. Authentication. This endpoint requires the same API key authentication as the ATS API: pass a valid team API key via the `X-API-Key` header (or via HTTP Basic Auth — `Authorization: Basic <base64(api_key:)>`). The API key's team must own the job board referenced by `<vanity_url_path>`; otherwise the endpoint returns 404. The request body must be `multipart/form-data`. In addition to the declared standard fields (see the schema below), the endpoint accepts: - `resume` — multipart file upload. The extension must be one of `.pdf`, `.doc`, `.docx`, `.rtf`, `.txt`, and the file's signature and MIME type must match the extension; otherwise the request returns 422. - `cover_letter` — multipart file upload. Any extension is accepted. - Custom question answers — one field per question. Discover the available questions and their `fields[].name` / `fields[].type` / `fields[].values[]` via `GET /<vanity_url_path>/job_posts/<job_post_id>?questions=true`. Use the `name` (the question's external ID) as the form key. For `multi_value_single_select` and `multi_value_multi_select`, submit the chosen option's `value` (the option's external ID) — repeat the field for multi-select. For `input_file`, upload a file under the same key. Example for a job post that exposes a short-text "Why us?" question (`name`: `cXVlc3Rpb246UTE`) and a single-select "Preferred location" question (`name`: `cXVlc3Rpb246UTI`, with values `Remote` / `Onsite`): -F "cXVlc3Rpb246UTE=Because I love the mission." \\ -F "cXVlc3Rpb246UTI=cXVlc3Rpb25vcHRpb246T1" Full example request (with resume, cover letter, two custom answers, and one demographic answer): curl -X POST \\ "https://api.gem.com/job_board/v0/<vanity_url_path>/job_posts/<job_post_id>/applications" \\ -H "X-API-Key: <your_api_key>" \\ -F "first_name=Jane" \\ -F "last_name=Doe" \\ -F "email=jane@candidate-test.io" \\ -F "phone=+12025550195" \\ -F "location=123 Main St, San Francisco, CA" \\ -F "source_id=c291cmNlOjEyMw" -F "resume=@./resume.pdf" \\ -F "cover_letter=@./cover_letter.pdf" \\ -F "cXVlc3Rpb246UTE=Because I love the mission." \\ -F "cXVlc3Rpb246UTI=cXVlc3Rpb25vcHRpb246T1" \\ -F 'demographic_answers=[{"question_id":"cXVlc3Rpb246UTM","answer_options":[{"answer_option_id":"cXVlc3Rpb25vcHRpb246T3"}]}]' Successful response: { "candidate_id": "Y2FuZGlkYXRlczoxMjM0NQ==", "application_id": "YXBwOoabc123..." }. |
| `boardDepartments.get` | `gem.api.boardDepartments.get` | `read` | Get a single department by its `id`. |
| `boardDepartments.list` | `gem.api.boardDepartments.list` | `read` | Lists all of a team's departments. |
| `boardJobPosts.get` | `gem.api.boardJobPosts.get` | `read` | Get a single job post by its `id`. |
| `boardJobPosts.list` | `gem.api.boardJobPosts.list` | `read` | Lists all of a team's job posts. |
| `boardOffices.get` | `gem.api.boardOffices.get` | `read` | Get a single office by its `id`. |
| `boardOffices.list` | `gem.api.boardOffices.list` | `read` | Lists all of a team's offices. |
| `candidateEvents.create` | `gem.api.candidateEvents.create` | `destructive` | Returns the newly created event object. NOTE: only `manual_touchpoints` type event can be created currently. NOTE: an `inmail` event for a candidate with a pending InMail stage in a sequence marks that stage as sent, and the response is the `sequences` event for that send. |
| `candidateEvents.delete` | `gem.api.candidateEvents.delete` | `destructive` | Deletes an event by its ID. NOTE: only `manual_touchpoints` events can be deleted currently. |
| `candidateEvents.get` | `gem.api.candidateEvents.get` | `read` | Returns the event object with the corresponding candidate ID and event ID. |
| `candidateNotes.list` | `gem.api.candidateNotes.list` | `read` | Returns a list of note objects on the given candidate and supports pagination and search parameters `created_after`, `created_before`. |
| `candidateResumes.list` | `gem.api.candidateResumes.list` | `destructive` | List resume metadata for the candidate. Download links are returned only from the approval-gated list. |
| `candidateResumes.upload` | `gem.api.candidateResumes.upload` | `destructive` | NOTE: Besides `candidate_id`, you also need to specify `user_id` in the path to indicate which user is uploading the resume. |
| `candidates.create` | `gem.api.candidates.create` | `destructive` | Returns the newly created candidate object. |
| `candidates.delete` | `gem.api.candidates.delete` | `destructive` | Deletes a candidate based on ID. |
| `candidates.get` | `gem.api.candidates.get` | `read` | Returns the candidate object with the corresponding ID. |
| `candidates.list` | `gem.api.candidates.list` | `read` | Returns a list of all candidates on the team and supports pagination and search parameters `created_after`, `created_before`. |
| `candidates.update` | `gem.api.candidates.update` | `destructive` | Modifies a candidate based on ID. Only the fields included in the request argument will be modified. |
| `customFieldOptions.create` | `gem.api.customFieldOptions.create` | `write` | Returns the newly created options in a `single_select` or `multi_select` custom field. De-duplication: If options with the values already existed, a 400 error will be returned in the following format. ``` { "code": 400, "errors": { "json": { "options": [ { "id": "example_option_id", "is_hidden": false, "value": "example_value" } ] } }, "message": "Custom field options with the values already existed.", "status": "Bad Request" } ```. |
| `customFieldOptions.get` | `gem.api.customFieldOptions.get` | `read` | Returns an option in a `single_select` or `multi_select` custom field. |
| `customFieldOptions.list` | `gem.api.customFieldOptions.list` | `read` | Returns a list of all custom fields options in a `single_select` or `multi_select` custom field. |
| `customFieldOptions.update` | `gem.api.customFieldOptions.update` | `write` | Returns an option in a `single_select` or `multi_select` custom field. Custom Field Option cannot be deleted and can only be hidden. |
| `customFields.create` | `gem.api.customFields.create` | `write` | Returns the newly created custom field object. De-duplication: If a custom field with the provided name already exists, an error would be returned in the format of: ``` { "code": 400, "errors": { "json": { "custom_field": { "id": "example_custom_field_id", "is_hidden": false, "name": "multi_select", "options": [ { "id": "example_option_id", "is_hidden": false, "value": "example_value" }, ], "project_id": "UHJvamVjdDox", "scope": "project", "value_type": "multi_select" } } }, "message": "A custom field with the name already existed", "status": "Bad Request" } ```. |
| `customFields.get` | `gem.api.customFields.get` | `read` | Returns the custom field object with the corresponding ID. |
| `customFields.list` | `gem.api.customFields.list` | `read` | Returns a list of all custom fields. Supports pagination and search parameters `created_after`, `created_before`. |
| `customFields.update` | `gem.api.customFields.update` | `write` | Modifies a custom field based on ID. Only the fields included in the request argument will be modified. De-duplication: If a custom field with the provided name already exists, an error would be returned in the format of: ``` { "code": 400, "errors": { "json": { "custom_field": { "id": "example_custom_field_id", "is_hidden": false, "name": "multi_select", "options": [ { "id": "example_option_id", "is_hidden": false, "value": "example_value" }, ], "project_id": "UHJvamVjdDox", "scope": "project", "value_type": "multi_select" } } }, "message": "A custom field with the name already existed", "status": "Bad Request" } ```. |
| `dataExports.getLatest` | `gem.api.dataExports.getLatest` | `destructive` | Get metadata about the latest API export. For nightly exports, retrieve the file directly from the configured bucket. |
| `hiringTeams.addMembers` | `gem.api.hiringTeams.addMembers` | `destructive` | Add users to the hiring team on the specified job without removing anyone. Each of the four roles (hiring_managers, recruiters, coordinators, sourcers) is independently optional: omit a role to leave its members unchanged; pass a list to add those users to the role. Users already present in a role are silently skipped. Unlike PUT, no users are ever removed by this endpoint. |
| `hiringTeams.replaceMembers` | `gem.api.hiringTeams.replaceMembers` | `destructive` | Replace the hiring team on the specified job. Each of the four roles (hiring_managers, recruiters, coordinators, sourcers) is independently optional: omit a role to leave its members unchanged; pass an empty list to clear it. When provided, the list is the complete set for that role — users in the list are added, users currently in the role but not in the list are removed. Removals cascade to the job's job posts. |
| `jobPosts.list` | `gem.api.jobPosts.list` | `read` | Lists all of a team's job posts. |
| `jobs.create` | `gem.api.jobs.create` | `write` | Create a new draft job by copying from a template (or other source job). `template_job_id` and `number_of_openings` are required. Optional fields override values copied from the template. `opening_ids`, if provided, sets the customer-facing identifier on each new opening; its length must equal `number_of_openings`. If `job_post_name` is provided, the first job post on the new job is renamed (or one is created if the template has none). |
| `jobs.get` | `gem.api.jobs.get` | `read` | Get a job by its `id`. |
| `jobs.list` | `gem.api.jobs.list` | `read` | Lists all of a team's jobs. |
| `jobs.update` | `gem.api.jobs.update` | `destructive` | Update a job's fields. All body fields are optional; only fields present in the body will be modified. |
| `jobStages.get` | `gem.api.jobStages.get` | `read` | Get a job stage by its `id`. |
| `jobStages.list` | `gem.api.jobStages.list` | `read` | Lists all of a team's job stages. |
| `jobStages.listForJob` | `gem.api.jobStages.listForJob` | `read` | Lists all of the stages for the specified job. |
| `notes.create` | `gem.api.notes.create` | `write` | Returns the newly created note object. |
| `notes.delete` | `gem.api.notes.delete` | `destructive` | Deletes a note by its ID. |
| `notes.get` | `gem.api.notes.get` | `read` | Returns the note object with the note ID. |
| `offers.get` | `gem.api.offers.get` | `read` | Get an offer by its `id`. |
| `offers.list` | `gem.api.offers.list` | `read` | Lists all of a team's offers. |
| `offices.list` | `gem.api.offices.list` | `read` | Lists all of a team's locations. |
| `openings.createMany` | `gem.api.openings.createMany` | `write` | Create one or more openings on the specified job. One opening is created per element of the `openings` array; each may supply an `opening_id`. An empty array creates nothing. |
| `openings.get` | `gem.api.openings.get` | `read` | Get an opening by its `id`. |
| `openings.list` | `gem.api.openings.list` | `read` | Lists all of a team's openings. |
| `openings.update` | `gem.api.openings.update` | `destructive` | Open or close an opening on the specified job, and/or update its custom fields. `status` may be `open` or `closed`; `close_reason_id` and `closed_at` are honored when closing. `custom_fields` sets or clears the opening's custom field values. |
| `projectFieldOptions.assign` | `gem.api.projectFieldOptions.assign` | `write` | Add a project field option to a project field. |
| `projectFieldOptions.create` | `gem.api.projectFieldOptions.create` | `write` | Creates a new project field option. |
| `projectFieldOptions.get` | `gem.api.projectFieldOptions.get` | `read` | Returns a project field option by ID. |
| `projectFieldOptions.list` | `gem.api.projectFieldOptions.list` | `read` | Returns a list of all project fields options in a `single_select` or `multi_select` project field. |
| `projectFieldOptions.listAssignments` | `gem.api.projectFieldOptions.listAssignments` | `read` | Returns a list of all options of a project field. |
| `projectFieldOptions.update` | `gem.api.projectFieldOptions.update` | `write` | Updates a project field option's visibility by ID. |
| `projectFields.create` | `gem.api.projectFields.create` | `write` | Create a new project field. |
| `projectFields.get` | `gem.api.projectFields.get` | `read` | Returns a project field with the coresponding id. |
| `projectFields.list` | `gem.api.projectFields.list` | `read` | Returns a list of all project fields. Supports pagination and search parameters `created_after`, `created_before`. |
| `projectFields.update` | `gem.api.projectFields.update` | `write` | Update a project field with the corresponding id. |
| `projectMemberships.addMany` | `gem.api.projectMemberships.addMany` | `write` | Add candidates into a project. Returns 204 no content if candidates are successfully added to the project. If candidates are already in the project, a 400 error will be returned with `errors` containing information on the candidates already in the project in this shape: ``` { "code": 400, "errors": { "json": { "candidate_ids": [ "string" ] } }, "message": "Candidates with the ids are already in the project", "status": "Bad Request" } ```. |
| `projectMemberships.deleteMany` | `gem.api.projectMemberships.deleteMany` | `destructive` | Remove candidates from a project. Returns 204 no content if candidates are successfully removed from the project. If candidates are not in the project, a 400 error will be returned with `errors` containing information on the candidates not in the project in this shape: ``` { "code": 400, "errors": { "json": { "candidate_ids": [ "string" ] } }, "message": "Candidates with the ids are not in the project", "status": "Bad Request" } ```. |
| `projectMemberships.list` | `gem.api.projectMemberships.list` | `read` | Returns a list of all candidates in the project given the project_id. Supports search parameters `added_after`, `added_before`. |
| `projectMemberships.listChanges` | `gem.api.projectMemberships.listChanges` | `read` | This endpoint allows fetching the membership log for a project or candidate. At least one filter (`project_id` or `candidate_id`) must be specified. |
| `projects.create` | `gem.api.projects.create` | `write` | Returns the newly created project object. |
| `projects.get` | `gem.api.projects.get` | `read` | Returns the project object with the corresponding ID. |
| `projects.list` | `gem.api.projects.list` | `read` | Returns a list of all projects on the team and supports pagination and search parameters `created_after`, `created_before`. |
| `projects.update` | `gem.api.projects.update` | `write` | Modifies a project based on ID. Only the fields included in the request argument will be modified. |
| `scheduledInterviews.create` | `gem.api.scheduledInterviews.create` | `destructive` | Create and schedule an interview based on the provided JSON body parameters. |
| `scheduledInterviews.delete` | `gem.api.scheduledInterviews.delete` | `destructive` | Delete a scheduled interview. Only interviews scheduled via the ATS API can be deleted. Additionally, only interviews with the following statuses can be deleted: `scheduled`, `awaiting_feedback`. |
| `scheduledInterviews.get` | `gem.api.scheduledInterviews.get` | `read` | Get a scheduled interview by its `id`. |
| `scheduledInterviews.list` | `gem.api.scheduledInterviews.list` | `read` | Lists all of a team's scheduled interviews. Pending or cancelled interviews are not included. |
| `scheduledInterviews.listForApplication` | `gem.api.scheduledInterviews.listForApplication` | `read` | Lists all of the scheduled interviews for the specified application. |
| `scheduledInterviews.update` | `gem.api.scheduledInterviews.update` | `destructive` | Update a scheduled interview based on the provided JSON body parameters. Only interviews scheduled via the ATS API can be updated. Additionally, only interviews with the following statuses can be updated: `scheduled`, `awaiting_feedback`. |
| `scorecards.create` | `gem.api.scorecards.create` | `destructive` | Create a scorecard based on the provided JSON body parameters. If no `interview_id` is provided, a prospect scorecard will be created. If an `interview_id` is provided, an interview scorecard will be submitted for the corresponding scheduled interview and interview; if a scorecard was already submitted, an error will be returned. Note, `interviewer_id` must correspond to an interviewer already associated with the scheduled interview. Pass `draft: true` to save the scorecard without submitting it; the draft can be revised by subsequent POSTs and finalized by re-posting with `draft: false` (the default). |
| `scorecards.get` | `gem.api.scorecards.get` | `read` | Get a scorecard by its `id`. |
| `scorecards.list` | `gem.api.scorecards.list` | `read` | Lists all of a team's scorecards. |
| `sequences.get` | `gem.api.sequences.get` | `read` | Returns the sequence object with the corresponding ID. |
| `sequences.list` | `gem.api.sequences.list` | `read` | Returns a list of sequences that match all of the provided search criteria. |
| `sources.get` | `gem.api.sources.get` | `read` | Get a source by its `id`. |
| `sources.list` | `gem.api.sources.list` | `read` | Lists all of a team's sources. |
| `users.list` | `gem.api.users.list` | `read` | Returns a list of all users on the team and supports pagination. |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/gem

## License

Apache-2.0
