// Generated with endpoints/operation-types.ts from Personio's OpenAPI spec:
// one entry per operation in personio-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { personioSchemaEntry } from './openapi-schema';
import { createPersonioOperation as op } from './operations';

export const personioEndpointsNested = {
	absencePeriods: {
		create: op('absencePeriods.create'),
		delete: op('absencePeriods.delete'),
		get: op('absencePeriods.get'),
		list: op('absencePeriods.list'),
		listBreakdowns: op('absencePeriods.listBreakdowns'),
		update: op('absencePeriods.update'),
	},
	absenceTypes: {
		get: op('absenceTypes.get'),
		list: op('absenceTypes.list'),
	},
	applications: {
		create: op('applications.create'),
		get: op('applications.get'),
		list: op('applications.list'),
		listStageTransitions: op('applications.listStageTransitions'),
		uploadDocument: op('applications.uploadDocument'),
	},
	attendancePeriods: {
		create: op('attendancePeriods.create'),
		delete: op('attendancePeriods.delete'),
		get: op('attendancePeriods.get'),
		list: op('attendancePeriods.list'),
		update: op('attendancePeriods.update'),
	},
	candidates: {
		get: op('candidates.get'),
		list: op('candidates.list'),
	},
	categories: {
		get: op('categories.get'),
		list: op('categories.list'),
	},
	compensationTypes: {
		create: op('compensationTypes.create'),
		list: op('compensationTypes.list'),
	},
	compensations: {
		create: op('compensations.create'),
		list: op('compensations.list'),
	},
	costCenters: {
		list: op('costCenters.list'),
	},
	documents: {
		delete: op('documents.delete'),
		download: op('documents.download'),
		list: op('documents.list'),
		update: op('documents.update'),
	},
	employments: {
		get: op('employments.get'),
		list: op('employments.list'),
		update: op('employments.update'),
	},
	holidays: {
		list: op('holidays.list'),
	},
	jobs: {
		get: op('jobs.get'),
		list: op('jobs.list'),
	},
	legalEntities: {
		get: op('legalEntities.get'),
		list: op('legalEntities.list'),
	},
	orgUnits: {
		get: op('orgUnits.get'),
		list: op('orgUnits.list'),
	},
	persons: {
		create: op('persons.create'),
		delete: op('persons.delete'),
		get: op('persons.get'),
		list: op('persons.list'),
		update: op('persons.update'),
	},
	projectMembers: {
		create: op('projectMembers.create'),
		deleteMany: op('projectMembers.deleteMany'),
		list: op('projectMembers.list'),
	},
	projects: {
		create: op('projects.create'),
		delete: op('projects.delete'),
		get: op('projects.get'),
		list: op('projects.list'),
		update: op('projects.update'),
	},
	recruitingJobs: {
		get: op('recruitingJobs.get'),
		list: op('recruitingJobs.list'),
	},
	reports: {
		get: op('reports.get'),
		list: op('reports.list'),
		listAttributes: op('reports.listAttributes'),
	},
	salaryBands: {
		get: op('salaryBands.get'),
		list: op('salaryBands.list'),
	},
	webhooks: {
		create: op('webhooks.create'),
		delete: op('webhooks.delete'),
		get: op('webhooks.get'),
		list: op('webhooks.list'),
		listActivity: op('webhooks.listActivity'),
		listEvents: op('webhooks.listEvents'),
		redeliver: op('webhooks.redeliver'),
		rotateSigningSecret: op('webhooks.rotateSigningSecret'),
		sendPing: op('webhooks.sendPing'),
		sendTestEvent: op('webhooks.sendTestEvent'),
		update: op('webhooks.update'),
	},
	workplaces: {
		list: op('workplaces.list'),
	},
} as const;

export const personioEndpointSchemas = {
	'absencePeriods.create': personioSchemaEntry('absencePeriods.create'),
	'absencePeriods.delete': personioSchemaEntry('absencePeriods.delete'),
	'absencePeriods.get': personioSchemaEntry('absencePeriods.get'),
	'absencePeriods.list': personioSchemaEntry('absencePeriods.list'),
	'absencePeriods.listBreakdowns': personioSchemaEntry(
		'absencePeriods.listBreakdowns',
	),
	'absencePeriods.update': personioSchemaEntry('absencePeriods.update'),
	'absenceTypes.get': personioSchemaEntry('absenceTypes.get'),
	'absenceTypes.list': personioSchemaEntry('absenceTypes.list'),
	'applications.create': personioSchemaEntry('applications.create'),
	'applications.get': personioSchemaEntry('applications.get'),
	'applications.list': personioSchemaEntry('applications.list'),
	'applications.listStageTransitions': personioSchemaEntry(
		'applications.listStageTransitions',
	),
	'applications.uploadDocument': personioSchemaEntry(
		'applications.uploadDocument',
	),
	'attendancePeriods.create': personioSchemaEntry('attendancePeriods.create'),
	'attendancePeriods.delete': personioSchemaEntry('attendancePeriods.delete'),
	'attendancePeriods.get': personioSchemaEntry('attendancePeriods.get'),
	'attendancePeriods.list': personioSchemaEntry('attendancePeriods.list'),
	'attendancePeriods.update': personioSchemaEntry('attendancePeriods.update'),
	'candidates.get': personioSchemaEntry('candidates.get'),
	'candidates.list': personioSchemaEntry('candidates.list'),
	'categories.get': personioSchemaEntry('categories.get'),
	'categories.list': personioSchemaEntry('categories.list'),
	'compensationTypes.create': personioSchemaEntry('compensationTypes.create'),
	'compensationTypes.list': personioSchemaEntry('compensationTypes.list'),
	'compensations.create': personioSchemaEntry('compensations.create'),
	'compensations.list': personioSchemaEntry('compensations.list'),
	'costCenters.list': personioSchemaEntry('costCenters.list'),
	'documents.delete': personioSchemaEntry('documents.delete'),
	'documents.download': personioSchemaEntry('documents.download'),
	'documents.list': personioSchemaEntry('documents.list'),
	'documents.update': personioSchemaEntry('documents.update'),
	'employments.get': personioSchemaEntry('employments.get'),
	'employments.list': personioSchemaEntry('employments.list'),
	'employments.update': personioSchemaEntry('employments.update'),
	'holidays.list': personioSchemaEntry('holidays.list'),
	'jobs.get': personioSchemaEntry('jobs.get'),
	'jobs.list': personioSchemaEntry('jobs.list'),
	'legalEntities.get': personioSchemaEntry('legalEntities.get'),
	'legalEntities.list': personioSchemaEntry('legalEntities.list'),
	'orgUnits.get': personioSchemaEntry('orgUnits.get'),
	'orgUnits.list': personioSchemaEntry('orgUnits.list'),
	'persons.create': personioSchemaEntry('persons.create'),
	'persons.delete': personioSchemaEntry('persons.delete'),
	'persons.get': personioSchemaEntry('persons.get'),
	'persons.list': personioSchemaEntry('persons.list'),
	'persons.update': personioSchemaEntry('persons.update'),
	'projectMembers.create': personioSchemaEntry('projectMembers.create'),
	'projectMembers.deleteMany': personioSchemaEntry('projectMembers.deleteMany'),
	'projectMembers.list': personioSchemaEntry('projectMembers.list'),
	'projects.create': personioSchemaEntry('projects.create'),
	'projects.delete': personioSchemaEntry('projects.delete'),
	'projects.get': personioSchemaEntry('projects.get'),
	'projects.list': personioSchemaEntry('projects.list'),
	'projects.update': personioSchemaEntry('projects.update'),
	'recruitingJobs.get': personioSchemaEntry('recruitingJobs.get'),
	'recruitingJobs.list': personioSchemaEntry('recruitingJobs.list'),
	'reports.get': personioSchemaEntry('reports.get'),
	'reports.list': personioSchemaEntry('reports.list'),
	'reports.listAttributes': personioSchemaEntry('reports.listAttributes'),
	'salaryBands.get': personioSchemaEntry('salaryBands.get'),
	'salaryBands.list': personioSchemaEntry('salaryBands.list'),
	'webhooks.create': personioSchemaEntry('webhooks.create'),
	'webhooks.delete': personioSchemaEntry('webhooks.delete'),
	'webhooks.get': personioSchemaEntry('webhooks.get'),
	'webhooks.list': personioSchemaEntry('webhooks.list'),
	'webhooks.listActivity': personioSchemaEntry('webhooks.listActivity'),
	'webhooks.listEvents': personioSchemaEntry('webhooks.listEvents'),
	'webhooks.redeliver': personioSchemaEntry('webhooks.redeliver'),
	'webhooks.rotateSigningSecret': personioSchemaEntry(
		'webhooks.rotateSigningSecret',
	),
	'webhooks.sendPing': personioSchemaEntry('webhooks.sendPing'),
	'webhooks.sendTestEvent': personioSchemaEntry('webhooks.sendTestEvent'),
	'webhooks.update': personioSchemaEntry('webhooks.update'),
	'workplaces.list': personioSchemaEntry('workplaces.list'),
} satisfies RequiredPluginEndpointSchemas<typeof personioEndpointsNested>;

export const personioEndpointMeta = {
	'absencePeriods.create': {
		riskLevel: 'write',
		description: 'Creates a new absence period.',
	},
	'absencePeriods.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Deletes an absence period by ID.',
	},
	'absencePeriods.get': {
		riskLevel: 'read',
		description: 'Retrieves an absence period by ID.',
	},
	'absencePeriods.list': {
		riskLevel: 'read',
		description:
			'- This endpoint returns a list of absence periods. - It supports pagination and filtering based on various parameters. - Filters are combined using the logical "AND" operator, which requires that all conditions be true for the output to be included - except when filtering by date ranges, as in this case it\'ll match absences overlapping the provided period. - This endpoint requires the personio:absences:read scope.',
	},
	'absencePeriods.listBreakdowns': {
		riskLevel: 'read',
		description:
			'Retrieves daily absence period breakdowns for a given absence period.',
	},
	'absencePeriods.update': {
		riskLevel: 'write',
		description: 'Updates an absence period by ID.',
	},
	'absenceTypes.get': {
		riskLevel: 'read',
		description: 'Retrieves an absence type by ID.',
	},
	'absenceTypes.list': {
		riskLevel: 'read',
		description: 'List absence type in Personio.',
	},
	'applications.create': {
		riskLevel: 'destructive',
		description:
			'Submits a new application for a job position, on behalf of an authenticated OAuth client. Documents must be uploaded first via `POST /v2/recruiting/applications/documents` and referenced here by the returned file `uuid`. The endpoint requires the `personio:recruiting:write` scope.',
	},
	'applications.get': {
		riskLevel: 'read',
		description:
			'Retrieves an application for the provided application ID. The endpoint requires the `personio:recruiting:read` scope. > 📘 Note > > Currently, the Candidates and Applications API does not return custom attributes and tags. > Please consider this limitation when using the API.',
	},
	'applications.list': {
		riskLevel: 'read',
		description:
			'Returns a list of applications for an authorized company, sorted by last updated date, newest first. The endpoint supports pagination. The endpoint requires the `personio:recruiting:read` scope. > 📘 Note > > Currently, the Candidates and Applications API does not return custom attributes and tags. > Please consider this limitation when using the API.',
	},
	'applications.listStageTransitions': {
		riskLevel: 'read',
		description:
			'Returns a list of application stage transitions, ordered by latest-first for the provided application ID. The endpoint requires the `personio:recruiting:read` scope.',
	},
	'applications.uploadDocument': {
		riskLevel: 'write',
		description:
			'Uploads a document to be attached to an application, and returns a file reference (`uuid`, `size`, `mimetype`, `original_filename`, `extension`) that can be used to create or update an application. The endpoint requires the `personio:recruiting:write` scope. The maximum file size is 20 MB.',
	},
	'attendancePeriods.create': {
		riskLevel: 'write',
		description:
			'Create an attendance period and return newly created attendance period ID.',
	},
	'attendancePeriods.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Deletes an attendance period by ID.',
	},
	'attendancePeriods.get': {
		riskLevel: 'read',
		description:
			'- Retrieves an attendance period by given attendance period ID.',
	},
	'attendancePeriods.list': {
		riskLevel: 'read',
		description: 'List attendance periods by given filters.',
	},
	'attendancePeriods.update': {
		riskLevel: 'write',
		description:
			'Update an attendance period by given attendance period ID and return the attendance period ID.',
	},
	'candidates.get': {
		riskLevel: 'read',
		description:
			'Returns a candidate for the provided ID. The endpoint requires the `personio:recruiting:read` scope. > 📘 Note > > Currently, the Candidates and Applications API does not return custom attributes and tags. > Please consider this limitation when using the API.',
	},
	'candidates.list': {
		riskLevel: 'read',
		description:
			'Returns a list of candidates for an authorized company, sorted by last updated date, newest first. The endpoint supports pagination. The endpoint requires the `personio:recruiting:read` scope. > 📘 Note > > Currently, the Candidates and Applications API does not return custom attributes and tags. > Please consider this limitation when using the API.',
	},
	'categories.get': {
		riskLevel: 'read',
		description:
			'Retrieves a job category for the provided category ID. The endpoint requires the `personio:recruiting:read` scope.',
	},
	'categories.list': {
		riskLevel: 'read',
		description:
			'Returns a list of job categories for an authorized company. The endpoint requires the `personio:recruiting:read` scope.',
	},
	'compensationTypes.create': {
		riskLevel: 'write',
		description:
			'Creates a new Compensation Type and returns the created resource with its UUID. This UUID can be used to create a new compensation. The types include one-time and recurring Compensation Types for salary workers. Hourly types are not supported and bonuses should use recurring or one time types.',
	},
	'compensationTypes.list': {
		riskLevel: 'read',
		description:
			'Returns a list of Compensation Types for an authorized company. The types include one-time and recurring Compensation Types. Bonuses should use recurring or one time types.',
	},
	'compensations.create': {
		riskLevel: 'destructive',
		description:
			'**Requires credential with both `personio:compensations:read` and `personio:compensations:write` scopes.** Creates a compensation for people for an authorized company. Compensation types supported include one time, recurring, fixed, and hourly. Bonuses are not supported.',
	},
	'compensations.list': {
		riskLevel: 'read',
		description:
			'Returns a list of payroll compensations of people for an authorized company. Compensations listed include base salary (excluding proration), hourly, one time compensation, recurring compensation, and bonuses.',
	},
	'costCenters.list': {
		riskLevel: 'read',
		description:
			'- Returns a list of existing cost centers for an authorized company. - Supports pagination using the `cursor` and `limit` query parameters. - Supports filtering cost centers by `name` and `id` query parameters. - Supports sorting cost centers by `name` and `id` using the `sort` query parameter. - Default sort is by `id` in ascending order.',
	},
	'documents.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Deletes the Document with the provided Document ID.',
	},
	'documents.download': {
		riskLevel: 'read',
		description: 'Downloads the file associated with the provided Document ID.',
	},
	'documents.list': {
		riskLevel: 'read',
		description:
			'Lists the metadata of Documents belonging to the provided owner ID.',
	},
	'documents.update': {
		riskLevel: 'write',
		description:
			'Updates the metadata of the Document with the provided Document ID.',
	},
	'employments.get': {
		riskLevel: 'read',
		description: 'Retrieves an employment for the provided ID.',
	},
	'employments.list': {
		riskLevel: 'read',
		description:
			'Returns a list of employments of a given person. The employments are returned in sorted order, with the most recent employments appearing first.',
	},
	'employments.update': {
		riskLevel: 'destructive',
		description:
			'- This endpoint enables the update of an Employment resource. - The endpoint requires the personio:persons:write scope.',
	},
	'holidays.list': {
		riskLevel: 'read',
		description:
			'- This endpoint returns the holidays that apply to the given persons within a date range: one entry per person and date, from the holiday calendars assigned to each person (through their office or the company) on that date. - The `person.id`, `date.gte` and `date.lte` filters are required, except with `cursor`, which carries them to the next pages: recurring holidays have no end, so the date range bounds the result. It can start at most 2 years ago and end at most 1 year from today. Up to 50 persons per request. Filters are combined using the logical "AND" operator. - Results are grouped by person: sorted by person, then by date. - It supports cursor-based pagination. - This endpoint requires the personio:absences:read scope.',
	},
	'jobs.get': {
		riskLevel: 'read',
		description:
			'- Returns the requested Job. - Requires `personio:jobs:read`.',
	},
	'jobs.list': {
		riskLevel: 'read',
		description:
			'- Returns a list of existing Jobs for an authorized company. - Supports pagination using the `cursor` and `limit` query parameters. - Supports filtering Jobs by `name` and `ID` query parameters. - Supports sorting Jobs by `name` and `ID` using the `sort` query parameter. - Default sort is by `ID` in descending order. - Requires `personio:jobs:read`.',
	},
	'legalEntities.get': {
		riskLevel: 'read',
		description: 'Returns a legal entity for the provided ID.',
	},
	'legalEntities.list': {
		riskLevel: 'read',
		description:
			'- Returns a list of existing legal entities for an authorized company. The legal entities are returned sorted by their creation date, with the most recent appearing first. - If no legal entity can be found for the relevant company the endpoint will return an empty response. - The endpoint supports filtering legal entities by country and ID.',
	},
	'orgUnits.get': {
		riskLevel: 'read',
		description:
			'- Returns the requested Org Unit. - Always includes the `leads` of the Org Unit. An empty array means the Org Unit has no leads. - Supports enriching the response by providing options via query params, e.g. include_ancestors.',
	},
	'orgUnits.list': {
		riskLevel: 'read',
		description:
			'Returns a paginated list of Org Units for the authenticated company. - Use the `type` parameter to filter by Org Unit type (e.g. `department` or `team`). - Use `limit` and `cursor` to paginate through large result sets. - Use `sort` to control the order of results by `name` or `id`, in ascending or descending order. - Optionally include the ancestor chain for each Org Unit by setting `include_parent_chain=true`.',
	},
	'persons.create': {
		riskLevel: 'destructive',
		description:
			'- This endpoint enables the creation of a Person resource and an associated Employment resource. - The endpoint requires the personio:persons:write scope.',
	},
	'persons.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'- This endpoint enables the deletion of a Person resource. - The endpoint requires the personio:persons:write scope.',
	},
	'persons.get': {
		riskLevel: 'read',
		description:
			'This endpoint returns a specific person identified by the ID parameter. The endpoint requires the personio:persons:read scope.',
	},
	'persons.list': {
		riskLevel: 'read',
		description:
			'- This endpoint returns a list of persons. - The endpoint supports pagination and filtering based on various parameters such as id, first_name, last_name, created_at, and updated_at. - Filters are combined using the logical "AND" operator, which requires that all conditions be true for the output to be included. - The endpoint requires the personio:persons:read scope.',
	},
	'persons.update': {
		riskLevel: 'destructive',
		description:
			'- This endpoint enables the update of a Person resource. - The endpoint requires the personio:persons:write scope.',
	},
	'projectMembers.create': {
		riskLevel: 'write',
		description:
			"Adds a list of project members to a project. When the project is already assigned to all employees, it will be converted to a project with members. (`assigned_to_all` will be set to false) If the person is already a member of the project, the request is a no-op. If any of the person IDs are invalid, the entire request will fail with a 422 response. Subprojects can't have members. Trying to add members to a subproject will fail with a 422 response.",
	},
	'projectMembers.deleteMany': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Remove project members from a project. If no person ID is provided, all members are removed. If a person ID is provided, only that member is removed. If the person ID is not a member of the project, the request is a no-op. Subprojects can't have members. Trying to remove members from a subproject will fail with a 422 response.",
	},
	'projectMembers.list': {
		riskLevel: 'read',
		description: 'List all project members by given project ID.',
	},
	'projects.create': {
		riskLevel: 'write',
		description: 'Create a project and return the newly created project ID.',
	},
	'projects.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a project by given project ID. All its sub projects will be deleted as well. If the project or any of its sub projects have attendances, the request will fail with a 422 response.',
	},
	'projects.get': {
		riskLevel: 'read',
		description: 'Retrieves a project by given project ID.',
	},
	'projects.list': {
		riskLevel: 'read',
		description: 'List all projects by given filters.',
	},
	'projects.update': {
		riskLevel: 'write',
		description: 'Update a project by given project ID.',
	},
	'recruitingJobs.get': {
		riskLevel: 'read',
		description:
			'Retrieves an job for the provided job ID. The endpoint requires the `personio:recruiting:read` scope.',
	},
	'recruitingJobs.list': {
		riskLevel: 'read',
		description:
			'Returns a list of jobs for an authorized company, sorted by last updated date, newest first. The endpoint supports pagination. The endpoint requires the `personio:recruiting:read` scope.',
	},
	'reports.get': {
		riskLevel: 'read',
		description: 'Retrieves a report for the provided ID.',
	},
	'reports.list': {
		riskLevel: 'read',
		description:
			'Returns a list of reports available for the company. The reports are returned in a sorted order, with the most recent appearing first.',
	},
	'reports.listAttributes': {
		riskLevel: 'read',
		description:
			'Returns a list of the reports company attributes. The attributes response also contains the attribute details, such as type, display, filtering, etc.',
	},
	'salaryBands.get': {
		riskLevel: 'read',
		description:
			'- Returns the requested Salary Band. - Requires `personio:salary-bands:read`.',
	},
	'salaryBands.list': {
		riskLevel: 'read',
		description:
			'- Returns a list of existing Salary Bands for an authorized company. - Supports pagination using the `cursor` and `limit` query parameters. - Supports filtering Salary Bands by `id` query parameter. - Requires `personio:salary-bands:read`.',
	},
	'webhooks.create': {
		riskLevel: 'destructive',
		description:
			'Create a new webhook. This endpoint requires the `personio:webhooks:write` scope.',
	},
	'webhooks.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a webhook. This endpoint requires the `personio:webhooks:write` scope.',
	},
	'webhooks.get': {
		riskLevel: 'destructive',
		description:
			'Get a webhook. This endpoint requires the `personio:webhooks:read` scope.',
	},
	'webhooks.list': {
		riskLevel: 'destructive',
		description:
			'Returns a list of webhooks. This endpoint requires the `personio:webhooks:read` scope.',
	},
	'webhooks.listActivity': {
		riskLevel: 'read',
		description:
			'Returns delivery activity for a specific webhook. Only activities in the last 30 days will be included. This endpoint requires the `personio:webhooks:read` scope.',
	},
	'webhooks.listEvents': {
		riskLevel: 'read',
		description:
			'Returns events for a specific webhook. Only events in the last 30 days will be included. This endpoint requires the `personio:webhooks:read` scope.',
	},
	'webhooks.redeliver': {
		riskLevel: 'destructive',
		description:
			'Redelivers events selected by the request parameters. Only events from the last 30 days can be redelivered. At least one of the `occurred_at.lte` or `occurred_at.gte` fields must be provided in the request body. A maximum of 100 events will be redelivered per request. Limited to 500 events every hour. This endpoint requires the `personio:webhooks:write` scope.',
	},
	'webhooks.rotateSigningSecret': {
		riskLevel: 'destructive',
		description:
			'Generates a new active signing secret (or accepts a customer-supplied `value`) and moves the previous active secret into a 7-day retiring grace window. The secret `value` is returned exactly once in this response and cannot be retrieved again. Requires the `personio:webhooks:write` scope.',
	},
	'webhooks.sendPing': {
		riskLevel: 'destructive',
		description:
			'Use this endpoint to trigger a test event of type `ping` for a specific webhook. This allows to verify that the webhook is configured correctly and can receive events. Requires the `personio:webhooks:write` scope.',
	},
	'webhooks.sendTestEvent': {
		riskLevel: 'destructive',
		description:
			'Triggers a test event with a specific event type and custom payload data for a webhook. The event must be enabled for the webhook. Requires the `personio:webhooks:write` scope.',
	},
	'webhooks.update': {
		riskLevel: 'write',
		description:
			'Update a webhook. This endpoint requires the `personio:webhooks:write` scope.',
	},
	'workplaces.list': {
		riskLevel: 'read',
		description:
			'- Returns a list of existing workplaces for an authorized company. - Supports pagination using the `cursor` and `limit` query parameters. - Supports filtering workplaces by `name` and `id` query parameters. - Supports sorting workplaces by `name` and `id` using the `sort` query parameter. - Default sort is by `id` in ascending order.',
	},
} as const satisfies RequiredPluginEndpointMeta<typeof personioEndpointsNested>;
