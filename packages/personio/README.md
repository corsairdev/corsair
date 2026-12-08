# @corsair-dev/personio

Work with Personio employees, absences, attendance, and recruiting (73 operations).

## Install

```bash
pnpm add @corsair-dev/personio
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `absencePeriods.create` | `personio.api.absencePeriods.create` | `write` | Creates a new absence period. |
| `absencePeriods.delete` | `personio.api.absencePeriods.delete` | `destructive` | Deletes an absence period by ID. |
| `absencePeriods.get` | `personio.api.absencePeriods.get` | `read` | Retrieves an absence period by ID. |
| `absencePeriods.list` | `personio.api.absencePeriods.list` | `read` | - This endpoint returns a list of absence periods. - It supports pagination and filtering based on various parameters. - Filters are combined using the logical "AND" operator, which requires that all conditions be true for the output to be included - except when filtering by date ranges, as in this case it'll match absences overlapping the provided period. - This endpoint requires the personio:absences:read scope. |
| `absencePeriods.listBreakdowns` | `personio.api.absencePeriods.listBreakdowns` | `read` | Retrieves daily absence period breakdowns for a given absence period. |
| `absencePeriods.update` | `personio.api.absencePeriods.update` | `write` | Updates an absence period by ID. |
| `absenceTypes.get` | `personio.api.absenceTypes.get` | `read` | Retrieves an absence type by ID. |
| `absenceTypes.list` | `personio.api.absenceTypes.list` | `read` | List absence type in Personio. |
| `applications.create` | `personio.api.applications.create` | `destructive` | Submits a new application for a job position, on behalf of an authenticated OAuth client. Documents must be uploaded first via `POST /v2/recruiting/applications/documents` and referenced here by the returned file `uuid`. The endpoint requires the `personio:recruiting:write` scope. |
| `applications.get` | `personio.api.applications.get` | `read` | Retrieves an application for the provided application ID. The endpoint requires the `personio:recruiting:read` scope. > 📘 Note > > Currently, the Candidates and Applications API does not return custom attributes and tags. > Please consider this limitation when using the API. |
| `applications.list` | `personio.api.applications.list` | `read` | Returns a list of applications for an authorized company, sorted by last updated date, newest first. The endpoint supports pagination. The endpoint requires the `personio:recruiting:read` scope. > 📘 Note > > Currently, the Candidates and Applications API does not return custom attributes and tags. > Please consider this limitation when using the API. |
| `applications.listStageTransitions` | `personio.api.applications.listStageTransitions` | `read` | Returns a list of application stage transitions, ordered by latest-first for the provided application ID. The endpoint requires the `personio:recruiting:read` scope. |
| `applications.uploadDocument` | `personio.api.applications.uploadDocument` | `write` | Uploads a document to be attached to an application, and returns a file reference (`uuid`, `size`, `mimetype`, `original_filename`, `extension`) that can be used to create or update an application. The endpoint requires the `personio:recruiting:write` scope. The maximum file size is 20 MB. |
| `attendancePeriods.create` | `personio.api.attendancePeriods.create` | `write` | Create an attendance period and return newly created attendance period ID. |
| `attendancePeriods.delete` | `personio.api.attendancePeriods.delete` | `destructive` | Deletes an attendance period by ID. |
| `attendancePeriods.get` | `personio.api.attendancePeriods.get` | `read` | - Retrieves an attendance period by given attendance period ID. |
| `attendancePeriods.list` | `personio.api.attendancePeriods.list` | `read` | List attendance periods by given filters. |
| `attendancePeriods.update` | `personio.api.attendancePeriods.update` | `write` | Update an attendance period by given attendance period ID and return the attendance period ID. |
| `candidates.get` | `personio.api.candidates.get` | `read` | Returns a candidate for the provided ID. The endpoint requires the `personio:recruiting:read` scope. > 📘 Note > > Currently, the Candidates and Applications API does not return custom attributes and tags. > Please consider this limitation when using the API. |
| `candidates.list` | `personio.api.candidates.list` | `read` | Returns a list of candidates for an authorized company, sorted by last updated date, newest first. The endpoint supports pagination. The endpoint requires the `personio:recruiting:read` scope. > 📘 Note > > Currently, the Candidates and Applications API does not return custom attributes and tags. > Please consider this limitation when using the API. |
| `categories.get` | `personio.api.categories.get` | `read` | Retrieves a job category for the provided category ID. The endpoint requires the `personio:recruiting:read` scope. |
| `categories.list` | `personio.api.categories.list` | `read` | Returns a list of job categories for an authorized company. The endpoint requires the `personio:recruiting:read` scope. |
| `compensations.create` | `personio.api.compensations.create` | `destructive` | **Requires credential with both `personio:compensations:read` and `personio:compensations:write` scopes.** Creates a compensation for people for an authorized company. Compensation types supported include one time, recurring, fixed, and hourly. Bonuses are not supported. |
| `compensations.list` | `personio.api.compensations.list` | `read` | Returns a list of payroll compensations of people for an authorized company. Compensations listed include base salary (excluding proration), hourly, one time compensation, recurring compensation, and bonuses. |
| `compensationTypes.create` | `personio.api.compensationTypes.create` | `write` | Creates a new Compensation Type and returns the created resource with its UUID. This UUID can be used to create a new compensation. The types include one-time and recurring Compensation Types for salary workers. Hourly types are not supported and bonuses should use recurring or one time types. |
| `compensationTypes.list` | `personio.api.compensationTypes.list` | `read` | Returns a list of Compensation Types for an authorized company. The types include one-time and recurring Compensation Types. Bonuses should use recurring or one time types. |
| `costCenters.list` | `personio.api.costCenters.list` | `read` | - Returns a list of existing cost centers for an authorized company. - Supports pagination using the `cursor` and `limit` query parameters. - Supports filtering cost centers by `name` and `id` query parameters. - Supports sorting cost centers by `name` and `id` using the `sort` query parameter. - Default sort is by `id` in ascending order. |
| `documents.delete` | `personio.api.documents.delete` | `destructive` | Deletes the Document with the provided Document ID. |
| `documents.download` | `personio.api.documents.download` | `read` | Downloads the file associated with the provided Document ID. |
| `documents.list` | `personio.api.documents.list` | `read` | Lists the metadata of Documents belonging to the provided owner ID. |
| `documents.update` | `personio.api.documents.update` | `write` | Updates the metadata of the Document with the provided Document ID. |
| `employments.get` | `personio.api.employments.get` | `read` | Retrieves an employment for the provided ID. |
| `employments.list` | `personio.api.employments.list` | `read` | Returns a list of employments of a given person. The employments are returned in sorted order, with the most recent employments appearing first. |
| `employments.update` | `personio.api.employments.update` | `destructive` | - This endpoint enables the update of an Employment resource. - The endpoint requires the personio:persons:write scope. |
| `holidays.list` | `personio.api.holidays.list` | `read` | - This endpoint returns the holidays that apply to the given persons within a date range: one entry per person and date, from the holiday calendars assigned to each person (through their office or the company) on that date. - The `person.id`, `date.gte` and `date.lte` filters are required, except with `cursor`, which carries them to the next pages: recurring holidays have no end, so the date range bounds the result. It can start at most 2 years ago and end at most 1 year from today. Up to 50 persons per request. Filters are combined using the logical "AND" operator. - Results are grouped by person: sorted by person, then by date. - It supports cursor-based pagination. - This endpoint requires the personio:absences:read scope. |
| `jobs.get` | `personio.api.jobs.get` | `read` | - Returns the requested Job. - Requires `personio:jobs:read`. |
| `jobs.list` | `personio.api.jobs.list` | `read` | - Returns a list of existing Jobs for an authorized company. - Supports pagination using the `cursor` and `limit` query parameters. - Supports filtering Jobs by `name` and `ID` query parameters. - Supports sorting Jobs by `name` and `ID` using the `sort` query parameter. - Default sort is by `ID` in descending order. - Requires `personio:jobs:read`. |
| `legalEntities.get` | `personio.api.legalEntities.get` | `read` | Returns a legal entity for the provided ID. |
| `legalEntities.list` | `personio.api.legalEntities.list` | `read` | - Returns a list of existing legal entities for an authorized company. The legal entities are returned sorted by their creation date, with the most recent appearing first. - If no legal entity can be found for the relevant company the endpoint will return an empty response. - The endpoint supports filtering legal entities by country and ID. |
| `orgUnits.get` | `personio.api.orgUnits.get` | `read` | - Returns the requested Org Unit. - Always includes the `leads` of the Org Unit. An empty array means the Org Unit has no leads. - Supports enriching the response by providing options via query params, e.g. include_ancestors. |
| `orgUnits.list` | `personio.api.orgUnits.list` | `read` | Returns a paginated list of Org Units for the authenticated company. - Use the `type` parameter to filter by Org Unit type (e.g. `department` or `team`). - Use `limit` and `cursor` to paginate through large result sets. - Use `sort` to control the order of results by `name` or `id`, in ascending or descending order. - Optionally include the ancestor chain for each Org Unit by setting `include_parent_chain=true`. |
| `persons.create` | `personio.api.persons.create` | `destructive` | - This endpoint enables the creation of a Person resource and an associated Employment resource. - The endpoint requires the personio:persons:write scope. |
| `persons.delete` | `personio.api.persons.delete` | `destructive` | - This endpoint enables the deletion of a Person resource. - The endpoint requires the personio:persons:write scope. |
| `persons.get` | `personio.api.persons.get` | `read` | This endpoint returns a specific person identified by the ID parameter. The endpoint requires the personio:persons:read scope. |
| `persons.list` | `personio.api.persons.list` | `read` | - This endpoint returns a list of persons. - The endpoint supports pagination and filtering based on various parameters such as id, first_name, last_name, created_at, and updated_at. - Filters are combined using the logical "AND" operator, which requires that all conditions be true for the output to be included. - The endpoint requires the personio:persons:read scope. |
| `persons.update` | `personio.api.persons.update` | `destructive` | - This endpoint enables the update of a Person resource. - The endpoint requires the personio:persons:write scope. |
| `projectMembers.create` | `personio.api.projectMembers.create` | `write` | Adds a list of project members to a project. When the project is already assigned to all employees, it will be converted to a project with members. (`assigned_to_all` will be set to false) If the person is already a member of the project, the request is a no-op. If any of the person IDs are invalid, the entire request will fail with a 422 response. Subprojects can't have members. Trying to add members to a subproject will fail with a 422 response. |
| `projectMembers.deleteMany` | `personio.api.projectMembers.deleteMany` | `destructive` | Remove project members from a project. If no person ID is provided, all members are removed. If a person ID is provided, only that member is removed. If the person ID is not a member of the project, the request is a no-op. Subprojects can't have members. Trying to remove members from a subproject will fail with a 422 response. |
| `projectMembers.list` | `personio.api.projectMembers.list` | `read` | List all project members by given project ID. |
| `projects.create` | `personio.api.projects.create` | `write` | Create a project and return the newly created project ID. |
| `projects.delete` | `personio.api.projects.delete` | `destructive` | Delete a project by given project ID. All its sub projects will be deleted as well. If the project or any of its sub projects have attendances, the request will fail with a 422 response. |
| `projects.get` | `personio.api.projects.get` | `read` | Retrieves a project by given project ID. |
| `projects.list` | `personio.api.projects.list` | `read` | List all projects by given filters. |
| `projects.update` | `personio.api.projects.update` | `write` | Update a project by given project ID. |
| `recruitingJobs.get` | `personio.api.recruitingJobs.get` | `read` | Retrieves an job for the provided job ID. The endpoint requires the `personio:recruiting:read` scope. |
| `recruitingJobs.list` | `personio.api.recruitingJobs.list` | `read` | Returns a list of jobs for an authorized company, sorted by last updated date, newest first. The endpoint supports pagination. The endpoint requires the `personio:recruiting:read` scope. |
| `reports.get` | `personio.api.reports.get` | `read` | Retrieves a report for the provided ID. |
| `reports.list` | `personio.api.reports.list` | `read` | Returns a list of reports available for the company. The reports are returned in a sorted order, with the most recent appearing first. |
| `reports.listAttributes` | `personio.api.reports.listAttributes` | `read` | Returns a list of the reports company attributes. The attributes response also contains the attribute details, such as type, display, filtering, etc. |
| `salaryBands.get` | `personio.api.salaryBands.get` | `read` | - Returns the requested Salary Band. - Requires `personio:salary-bands:read`. |
| `salaryBands.list` | `personio.api.salaryBands.list` | `read` | - Returns a list of existing Salary Bands for an authorized company. - Supports pagination using the `cursor` and `limit` query parameters. - Supports filtering Salary Bands by `id` query parameter. - Requires `personio:salary-bands:read`. |
| `webhooks.create` | `personio.api.webhooks.create` | `destructive` | Create a new webhook. This endpoint requires the `personio:webhooks:write` scope. |
| `webhooks.delete` | `personio.api.webhooks.delete` | `destructive` | Delete a webhook. This endpoint requires the `personio:webhooks:write` scope. |
| `webhooks.get` | `personio.api.webhooks.get` | `destructive` | Get a webhook. This endpoint requires the `personio:webhooks:read` scope. |
| `webhooks.list` | `personio.api.webhooks.list` | `destructive` | Returns a list of webhooks. This endpoint requires the `personio:webhooks:read` scope. |
| `webhooks.listActivity` | `personio.api.webhooks.listActivity` | `read` | Returns delivery activity for a specific webhook. Only activities in the last 30 days will be included. This endpoint requires the `personio:webhooks:read` scope. |
| `webhooks.listEvents` | `personio.api.webhooks.listEvents` | `read` | Returns events for a specific webhook. Only events in the last 30 days will be included. This endpoint requires the `personio:webhooks:read` scope. |
| `webhooks.redeliver` | `personio.api.webhooks.redeliver` | `destructive` | Redelivers events selected by the request parameters. Only events from the last 30 days can be redelivered. At least one of the `occurred_at.lte` or `occurred_at.gte` fields must be provided in the request body. A maximum of 100 events will be redelivered per request. Limited to 500 events every hour. This endpoint requires the `personio:webhooks:write` scope. |
| `webhooks.rotateSigningSecret` | `personio.api.webhooks.rotateSigningSecret` | `destructive` | Generates a new active signing secret (or accepts a customer-supplied `value`) and moves the previous active secret into a 7-day retiring grace window. The secret `value` is returned exactly once in this response and cannot be retrieved again. Requires the `personio:webhooks:write` scope. |
| `webhooks.sendPing` | `personio.api.webhooks.sendPing` | `destructive` | Use this endpoint to trigger a test event of type `ping` for a specific webhook. This allows to verify that the webhook is configured correctly and can receive events. Requires the `personio:webhooks:write` scope. |
| `webhooks.sendTestEvent` | `personio.api.webhooks.sendTestEvent` | `destructive` | Triggers a test event with a specific event type and custom payload data for a webhook. The event must be enabled for the webhook. Requires the `personio:webhooks:write` scope. |
| `webhooks.update` | `personio.api.webhooks.update` | `write` | Update a webhook. This endpoint requires the `personio:webhooks:write` scope. |
| `workplaces.list` | `personio.api.workplaces.list` | `read` | - Returns a list of existing workplaces for an authorized company. - Supports pagination using the `cursor` and `limit` query parameters. - Supports filtering workplaces by `name` and `id` query parameters. - Supports sorting workplaces by `name` and `id` using the `sort` query parameter. - Default sort is by `id` in ascending order. |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

Handles 21 webhook events. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/personio

## License

Apache-2.0
