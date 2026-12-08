// Generated with endpoints/operation-types.ts from Affinity's OpenAPI spec:
// one entry per operation in affinity-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { affinitySchemaEntry } from './openapi-schema';
import { createAffinityOperation as op } from './operations';

export const affinityEndpointsNested = {
	auth: {
		getCurrentUser: op('auth.getCurrentUser'),
	},
	calls: {
		create: op('calls.create'),
		list: op('calls.list'),
	},
	chatMessages: {
		create: op('chatMessages.create'),
		list: op('chatMessages.list'),
	},
	companies: {
		create: op('companies.create'),
		delete: op('companies.delete'),
		fieldValues: {
			batchUpdate: op('companies.fieldValues.batchUpdate'),
			get: op('companies.fieldValues.get'),
			list: op('companies.fieldValues.list'),
			listValues: op('companies.fieldValues.listValues'),
			update: op('companies.fieldValues.update'),
		},
		fields: {
			create: op('companies.fields.create'),
			delete: op('companies.fields.delete'),
			get: op('companies.fields.get'),
			list: op('companies.fields.list'),
			listDropdownOptions: op('companies.fields.listDropdownOptions'),
			update: op('companies.fields.update'),
		},
		get: op('companies.get'),
		list: op('companies.list'),
		listDuplicateSuggestions: op('companies.listDuplicateSuggestions'),
		listListEntries: op('companies.listListEntries'),
		listLists: op('companies.listLists'),
		listNotes: op('companies.listNotes'),
		listRelationships: op('companies.listRelationships'),
		search: op('companies.search'),
	},
	companyMerges: {
		create: op('companyMerges.create'),
		get: op('companyMerges.get'),
		getTask: op('companyMerges.getTask'),
		list: op('companyMerges.list'),
		listTasks: op('companyMerges.listTasks'),
	},
	emails: {
		list: op('emails.list'),
	},
	feedback: {
		send: op('feedback.send'),
	},
	fieldValueChanges: {
		list: op('fieldValueChanges.list'),
	},
	files: {
		get: op('files.get'),
		list: op('files.list'),
		search: op('files.search'),
		upload: op('files.upload'),
	},
	inferredConnections: {
		listCoworkers: op('inferredConnections.listCoworkers'),
		listInvestorExecutives: op('inferredConnections.listInvestorExecutives'),
	},
	introPaths: {
		list: op('introPaths.list'),
	},
	lists: {
		create: op('lists.create'),
		delete: op('lists.delete'),
		dropdownOptions: {
			create: op('lists.dropdownOptions.create'),
			delete: op('lists.dropdownOptions.delete'),
			get: op('lists.dropdownOptions.get'),
			list: op('lists.dropdownOptions.list'),
			update: op('lists.dropdownOptions.update'),
		},
		entries: {
			create: op('lists.entries.create'),
			delete: op('lists.entries.delete'),
			get: op('lists.entries.get'),
			list: op('lists.entries.list'),
			listBySavedView: op('lists.entries.listBySavedView'),
			listFieldValueChanges: op('lists.entries.listFieldValueChanges'),
			search: op('lists.entries.search'),
		},
		entryFields: {
			batchUpdate: op('lists.entryFields.batchUpdate'),
			get: op('lists.entryFields.get'),
			list: op('lists.entryFields.list'),
			listValues: op('lists.entryFields.listValues'),
			update: op('lists.entryFields.update'),
		},
		fields: {
			create: op('lists.fields.create'),
			delete: op('lists.fields.delete'),
			get: op('lists.fields.get'),
			list: op('lists.fields.list'),
			update: op('lists.fields.update'),
		},
		get: op('lists.get'),
		list: op('lists.list'),
		listRequiredFieldTriggers: op('lists.listRequiredFieldTriggers'),
		savedViews: {
			get: op('lists.savedViews.get'),
			list: op('lists.savedViews.list'),
			listColumns: op('lists.savedViews.listColumns'),
		},
		update: op('lists.update'),
	},
	meetings: {
		create: op('meetings.create'),
		get: op('meetings.get'),
		list: op('meetings.list'),
	},
	notes: {
		create: op('notes.create'),
		delete: op('notes.delete'),
		get: op('notes.get'),
		list: op('notes.list'),
		listAttachedCompanies: op('notes.listAttachedCompanies'),
		listAttachedOpportunities: op('notes.listAttachedOpportunities'),
		listAttachedPersons: op('notes.listAttachedPersons'),
		listReplies: op('notes.listReplies'),
		listShares: op('notes.listShares'),
		search: op('notes.search'),
		update: op('notes.update'),
	},
	opportunities: {
		create: op('opportunities.create'),
		delete: op('opportunities.delete'),
		get: op('opportunities.get'),
		list: op('opportunities.list'),
		listNotes: op('opportunities.listNotes'),
		update: op('opportunities.update'),
	},
	personMerges: {
		create: op('personMerges.create'),
		get: op('personMerges.get'),
		getTask: op('personMerges.getTask'),
		list: op('personMerges.list'),
		listTasks: op('personMerges.listTasks'),
	},
	persons: {
		create: op('persons.create'),
		delete: op('persons.delete'),
		fieldValues: {
			batchUpdate: op('persons.fieldValues.batchUpdate'),
			get: op('persons.fieldValues.get'),
			list: op('persons.fieldValues.list'),
			listValues: op('persons.fieldValues.listValues'),
			update: op('persons.fieldValues.update'),
		},
		fields: {
			create: op('persons.fields.create'),
			delete: op('persons.fields.delete'),
			get: op('persons.fields.get'),
			list: op('persons.fields.list'),
			listDropdownOptions: op('persons.fields.listDropdownOptions'),
			update: op('persons.fields.update'),
		},
		get: op('persons.get'),
		list: op('persons.list'),
		listDuplicateSuggestions: op('persons.listDuplicateSuggestions'),
		listListEntries: op('persons.listListEntries'),
		listLists: op('persons.listLists'),
		listNotes: op('persons.listNotes'),
		listRelationships: op('persons.listRelationships'),
		search: op('persons.search'),
		update: op('persons.update'),
	},
	rateLimit: {
		get: op('rateLimit.get'),
	},
	reminders: {
		create: op('reminders.create'),
		delete: op('reminders.delete'),
		get: op('reminders.get'),
		list: op('reminders.list'),
		update: op('reminders.update'),
	},
	semanticSearch: {
		run: op('semanticSearch.run'),
	},
	suggestedFieldUpdates: {
		decide: op('suggestedFieldUpdates.decide'),
		generate: op('suggestedFieldUpdates.generate'),
		get: op('suggestedFieldUpdates.get'),
		getTask: op('suggestedFieldUpdates.getTask'),
		list: op('suggestedFieldUpdates.list'),
		listTasks: op('suggestedFieldUpdates.listTasks'),
	},
	teams: {
		get: op('teams.get'),
		list: op('teams.list'),
		listAccessibleLists: op('teams.listAccessibleLists'),
		listMembers: op('teams.listMembers'),
	},
	transcripts: {
		delete: op('transcripts.delete'),
		get: op('transcripts.get'),
		list: op('transcripts.list'),
		listFragments: op('transcripts.listFragments'),
	},
	users: {
		get: op('users.get'),
		list: op('users.list'),
	},
	webhooks: {
		create: op('webhooks.create'),
		delete: op('webhooks.delete'),
		get: op('webhooks.get'),
		list: op('webhooks.list'),
		update: op('webhooks.update'),
	},
} as const;

export const affinityEndpointSchemas = {
	'auth.getCurrentUser': affinitySchemaEntry('auth.getCurrentUser'),
	'calls.create': affinitySchemaEntry('calls.create'),
	'calls.list': affinitySchemaEntry('calls.list'),
	'chatMessages.create': affinitySchemaEntry('chatMessages.create'),
	'chatMessages.list': affinitySchemaEntry('chatMessages.list'),
	'companies.create': affinitySchemaEntry('companies.create'),
	'companies.delete': affinitySchemaEntry('companies.delete'),
	'companies.fieldValues.batchUpdate': affinitySchemaEntry(
		'companies.fieldValues.batchUpdate',
	),
	'companies.fieldValues.get': affinitySchemaEntry('companies.fieldValues.get'),
	'companies.fieldValues.list': affinitySchemaEntry(
		'companies.fieldValues.list',
	),
	'companies.fieldValues.listValues': affinitySchemaEntry(
		'companies.fieldValues.listValues',
	),
	'companies.fieldValues.update': affinitySchemaEntry(
		'companies.fieldValues.update',
	),
	'companies.fields.create': affinitySchemaEntry('companies.fields.create'),
	'companies.fields.delete': affinitySchemaEntry('companies.fields.delete'),
	'companies.fields.get': affinitySchemaEntry('companies.fields.get'),
	'companies.fields.list': affinitySchemaEntry('companies.fields.list'),
	'companies.fields.listDropdownOptions': affinitySchemaEntry(
		'companies.fields.listDropdownOptions',
	),
	'companies.fields.update': affinitySchemaEntry('companies.fields.update'),
	'companies.get': affinitySchemaEntry('companies.get'),
	'companies.list': affinitySchemaEntry('companies.list'),
	'companies.listDuplicateSuggestions': affinitySchemaEntry(
		'companies.listDuplicateSuggestions',
	),
	'companies.listListEntries': affinitySchemaEntry('companies.listListEntries'),
	'companies.listLists': affinitySchemaEntry('companies.listLists'),
	'companies.listNotes': affinitySchemaEntry('companies.listNotes'),
	'companies.listRelationships': affinitySchemaEntry(
		'companies.listRelationships',
	),
	'companies.search': affinitySchemaEntry('companies.search'),
	'companyMerges.create': affinitySchemaEntry('companyMerges.create'),
	'companyMerges.get': affinitySchemaEntry('companyMerges.get'),
	'companyMerges.getTask': affinitySchemaEntry('companyMerges.getTask'),
	'companyMerges.list': affinitySchemaEntry('companyMerges.list'),
	'companyMerges.listTasks': affinitySchemaEntry('companyMerges.listTasks'),
	'emails.list': affinitySchemaEntry('emails.list'),
	'feedback.send': affinitySchemaEntry('feedback.send'),
	'fieldValueChanges.list': affinitySchemaEntry('fieldValueChanges.list'),
	'files.get': affinitySchemaEntry('files.get'),
	'files.list': affinitySchemaEntry('files.list'),
	'files.search': affinitySchemaEntry('files.search'),
	'files.upload': affinitySchemaEntry('files.upload'),
	'inferredConnections.listCoworkers': affinitySchemaEntry(
		'inferredConnections.listCoworkers',
	),
	'inferredConnections.listInvestorExecutives': affinitySchemaEntry(
		'inferredConnections.listInvestorExecutives',
	),
	'introPaths.list': affinitySchemaEntry('introPaths.list'),
	'lists.create': affinitySchemaEntry('lists.create'),
	'lists.delete': affinitySchemaEntry('lists.delete'),
	'lists.dropdownOptions.create': affinitySchemaEntry(
		'lists.dropdownOptions.create',
	),
	'lists.dropdownOptions.delete': affinitySchemaEntry(
		'lists.dropdownOptions.delete',
	),
	'lists.dropdownOptions.get': affinitySchemaEntry('lists.dropdownOptions.get'),
	'lists.dropdownOptions.list': affinitySchemaEntry(
		'lists.dropdownOptions.list',
	),
	'lists.dropdownOptions.update': affinitySchemaEntry(
		'lists.dropdownOptions.update',
	),
	'lists.entries.create': affinitySchemaEntry('lists.entries.create'),
	'lists.entries.delete': affinitySchemaEntry('lists.entries.delete'),
	'lists.entries.get': affinitySchemaEntry('lists.entries.get'),
	'lists.entries.list': affinitySchemaEntry('lists.entries.list'),
	'lists.entries.listBySavedView': affinitySchemaEntry(
		'lists.entries.listBySavedView',
	),
	'lists.entries.listFieldValueChanges': affinitySchemaEntry(
		'lists.entries.listFieldValueChanges',
	),
	'lists.entries.search': affinitySchemaEntry('lists.entries.search'),
	'lists.entryFields.batchUpdate': affinitySchemaEntry(
		'lists.entryFields.batchUpdate',
	),
	'lists.entryFields.get': affinitySchemaEntry('lists.entryFields.get'),
	'lists.entryFields.list': affinitySchemaEntry('lists.entryFields.list'),
	'lists.entryFields.listValues': affinitySchemaEntry(
		'lists.entryFields.listValues',
	),
	'lists.entryFields.update': affinitySchemaEntry('lists.entryFields.update'),
	'lists.fields.create': affinitySchemaEntry('lists.fields.create'),
	'lists.fields.delete': affinitySchemaEntry('lists.fields.delete'),
	'lists.fields.get': affinitySchemaEntry('lists.fields.get'),
	'lists.fields.list': affinitySchemaEntry('lists.fields.list'),
	'lists.fields.update': affinitySchemaEntry('lists.fields.update'),
	'lists.get': affinitySchemaEntry('lists.get'),
	'lists.list': affinitySchemaEntry('lists.list'),
	'lists.listRequiredFieldTriggers': affinitySchemaEntry(
		'lists.listRequiredFieldTriggers',
	),
	'lists.savedViews.get': affinitySchemaEntry('lists.savedViews.get'),
	'lists.savedViews.list': affinitySchemaEntry('lists.savedViews.list'),
	'lists.savedViews.listColumns': affinitySchemaEntry(
		'lists.savedViews.listColumns',
	),
	'lists.update': affinitySchemaEntry('lists.update'),
	'meetings.create': affinitySchemaEntry('meetings.create'),
	'meetings.get': affinitySchemaEntry('meetings.get'),
	'meetings.list': affinitySchemaEntry('meetings.list'),
	'notes.create': affinitySchemaEntry('notes.create'),
	'notes.delete': affinitySchemaEntry('notes.delete'),
	'notes.get': affinitySchemaEntry('notes.get'),
	'notes.list': affinitySchemaEntry('notes.list'),
	'notes.listAttachedCompanies': affinitySchemaEntry(
		'notes.listAttachedCompanies',
	),
	'notes.listAttachedOpportunities': affinitySchemaEntry(
		'notes.listAttachedOpportunities',
	),
	'notes.listAttachedPersons': affinitySchemaEntry('notes.listAttachedPersons'),
	'notes.listReplies': affinitySchemaEntry('notes.listReplies'),
	'notes.listShares': affinitySchemaEntry('notes.listShares'),
	'notes.search': affinitySchemaEntry('notes.search'),
	'notes.update': affinitySchemaEntry('notes.update'),
	'opportunities.create': affinitySchemaEntry('opportunities.create'),
	'opportunities.delete': affinitySchemaEntry('opportunities.delete'),
	'opportunities.get': affinitySchemaEntry('opportunities.get'),
	'opportunities.list': affinitySchemaEntry('opportunities.list'),
	'opportunities.listNotes': affinitySchemaEntry('opportunities.listNotes'),
	'opportunities.update': affinitySchemaEntry('opportunities.update'),
	'personMerges.create': affinitySchemaEntry('personMerges.create'),
	'personMerges.get': affinitySchemaEntry('personMerges.get'),
	'personMerges.getTask': affinitySchemaEntry('personMerges.getTask'),
	'personMerges.list': affinitySchemaEntry('personMerges.list'),
	'personMerges.listTasks': affinitySchemaEntry('personMerges.listTasks'),
	'persons.create': affinitySchemaEntry('persons.create'),
	'persons.delete': affinitySchemaEntry('persons.delete'),
	'persons.fieldValues.batchUpdate': affinitySchemaEntry(
		'persons.fieldValues.batchUpdate',
	),
	'persons.fieldValues.get': affinitySchemaEntry('persons.fieldValues.get'),
	'persons.fieldValues.list': affinitySchemaEntry('persons.fieldValues.list'),
	'persons.fieldValues.listValues': affinitySchemaEntry(
		'persons.fieldValues.listValues',
	),
	'persons.fieldValues.update': affinitySchemaEntry(
		'persons.fieldValues.update',
	),
	'persons.fields.create': affinitySchemaEntry('persons.fields.create'),
	'persons.fields.delete': affinitySchemaEntry('persons.fields.delete'),
	'persons.fields.get': affinitySchemaEntry('persons.fields.get'),
	'persons.fields.list': affinitySchemaEntry('persons.fields.list'),
	'persons.fields.listDropdownOptions': affinitySchemaEntry(
		'persons.fields.listDropdownOptions',
	),
	'persons.fields.update': affinitySchemaEntry('persons.fields.update'),
	'persons.get': affinitySchemaEntry('persons.get'),
	'persons.list': affinitySchemaEntry('persons.list'),
	'persons.listDuplicateSuggestions': affinitySchemaEntry(
		'persons.listDuplicateSuggestions',
	),
	'persons.listListEntries': affinitySchemaEntry('persons.listListEntries'),
	'persons.listLists': affinitySchemaEntry('persons.listLists'),
	'persons.listNotes': affinitySchemaEntry('persons.listNotes'),
	'persons.listRelationships': affinitySchemaEntry('persons.listRelationships'),
	'persons.search': affinitySchemaEntry('persons.search'),
	'persons.update': affinitySchemaEntry('persons.update'),
	'rateLimit.get': affinitySchemaEntry('rateLimit.get'),
	'reminders.create': affinitySchemaEntry('reminders.create'),
	'reminders.delete': affinitySchemaEntry('reminders.delete'),
	'reminders.get': affinitySchemaEntry('reminders.get'),
	'reminders.list': affinitySchemaEntry('reminders.list'),
	'reminders.update': affinitySchemaEntry('reminders.update'),
	'semanticSearch.run': affinitySchemaEntry('semanticSearch.run'),
	'suggestedFieldUpdates.decide': affinitySchemaEntry(
		'suggestedFieldUpdates.decide',
	),
	'suggestedFieldUpdates.generate': affinitySchemaEntry(
		'suggestedFieldUpdates.generate',
	),
	'suggestedFieldUpdates.get': affinitySchemaEntry('suggestedFieldUpdates.get'),
	'suggestedFieldUpdates.getTask': affinitySchemaEntry(
		'suggestedFieldUpdates.getTask',
	),
	'suggestedFieldUpdates.list': affinitySchemaEntry(
		'suggestedFieldUpdates.list',
	),
	'suggestedFieldUpdates.listTasks': affinitySchemaEntry(
		'suggestedFieldUpdates.listTasks',
	),
	'teams.get': affinitySchemaEntry('teams.get'),
	'teams.list': affinitySchemaEntry('teams.list'),
	'teams.listAccessibleLists': affinitySchemaEntry('teams.listAccessibleLists'),
	'teams.listMembers': affinitySchemaEntry('teams.listMembers'),
	'transcripts.delete': affinitySchemaEntry('transcripts.delete'),
	'transcripts.get': affinitySchemaEntry('transcripts.get'),
	'transcripts.list': affinitySchemaEntry('transcripts.list'),
	'transcripts.listFragments': affinitySchemaEntry('transcripts.listFragments'),
	'users.get': affinitySchemaEntry('users.get'),
	'users.list': affinitySchemaEntry('users.list'),
	'webhooks.create': affinitySchemaEntry('webhooks.create'),
	'webhooks.delete': affinitySchemaEntry('webhooks.delete'),
	'webhooks.get': affinitySchemaEntry('webhooks.get'),
	'webhooks.list': affinitySchemaEntry('webhooks.list'),
	'webhooks.update': affinitySchemaEntry('webhooks.update'),
} satisfies RequiredPluginEndpointSchemas<typeof affinityEndpointsNested>;

export const affinityEndpointMeta = {
	'auth.getCurrentUser': {
		riskLevel: 'read',
		description:
			'Returns information about the authenticated user, their current organization, and API key permissions. Use this endpoint to verify your authentication and understand your available API access levels.',
	},
	'calls.create': {
		riskLevel: 'write',
		description:
			"(Beta) Creates a new Call logged as a manual interaction. The calling user is recorded as the call's creator; this cannot be set explicitly. `attendees` must name at least one internal and one external Person, and must not name the same Person twice. An attendee id that does not exist, or that belongs to another organization, returns 400. A list with only internal Persons, or with no external Person, also returns 400. An attendee that the caller cannot access, such as a hidden Person, returns 404. The call is shared with the organization's default sharing settings.",
	},
	'calls.list': {
		riskLevel: 'read',
		description:
			'Paginate through all calls in Affinity. Returns basic information about the call interaction and its participants. Will only return calls that the current authenticated user has permission to see. You can filter calls using the `filter` query parameter. The filter parameter is a string that you can specify conditions based on the following properties.',
	},
	'chatMessages.create': {
		riskLevel: 'write',
		description:
			"(Beta) Creates a chat message logged as a manual interaction. The calling user is recorded as the message's creator; this cannot be set explicitly. `participants` must name at least one internal and one external Person, and must not name the same Person twice. A Person that Affinity infers to be a colleague does not count as external. A Person that anyone in your organization has hidden cannot be a participant, and returns 400. `sentAt` cannot be in the future. The chat message's visibility follows your organization's default sharing setting. This endpoint does not take the message text.",
	},
	'chatMessages.list': {
		riskLevel: 'read',
		description:
			'Paginate through all chat messages in Affinity. Returns basic information about the chat message interaction and its participants. Will only return chat messages that the current authenticated user has permission to see. You can filter chat messages using the `filter` query parameter. The filter parameter is a string that you can specify conditions based on the following properties.',
	},
	'companies.create': {
		riskLevel: 'write',
		description:
			'(Beta) Creates a new Company. To set Field values when you create the Company, use `fields`. The request fails with a `400` and creates no Company if a `fields` entry is invalid, if your organization requires a Field that the request does not set, or if a Company with the same `name` and `domain` already exists. The request fails with a `403` if `fields` sets the `persons` Field or another global Field value, and the caller cannot edit global Field values. The `201` response does not include `fields`.',
	},
	'companies.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'(Beta) Deletes a Company. Returns a 403 error if the Company has `isGlobal: true`, since global Companies cannot be deleted.',
	},
	'companies.fieldValues.batchUpdate': {
		riskLevel: 'write',
		description:
			"Perform batch operations on a company's fields. Currently the only operation at the endpoint is `update-fields`, which allows you to update multiple field values with a single request. This is equivalent to calling the single field update endpoint multiple times. You can update up to 100 fields per request.",
	},
	'companies.fieldValues.get': {
		riskLevel: 'read',
		description:
			'(Beta) Retrieve a single field on a company. Returns basic information and the field value.',
	},
	'companies.fieldValues.list': {
		riskLevel: 'read',
		description:
			'(Beta) Paginate through field values on a single company. Enriched, global, and relationship-intelligence fields will be included by default. The `ids` and `types` parameters can be used to filter the collection. These parameters are mutually exclusive. List fields are not returned by this endpoint. To retrieve or update list field values, use the list entry fields endpoints.',
	},
	'companies.fieldValues.listValues': {
		riskLevel: 'read',
		description: '(Beta) Paginate through all values for a field on a company.',
	},
	'companies.fieldValues.update': {
		riskLevel: 'write',
		description:
			'Update a single field value on a company. To clear the value, send `null` as `data`; a required field cannot be cleared. For a multi-value field, `data` replaces all current values: to remove one value, send the values to keep.',
	},
	'companies.fields.create': {
		riskLevel: 'write',
		description:
			'(Beta) Creates a Company Field. A Company Field is available on every company in the organization. Values for the new Field can be set on each company via `POST /v2/companies/{companyId}/fields/{fieldId}`. Requires the Manage global fields permission. Fields of value type `dropdown`, `dropdown-multi`, and `ranked-dropdown` are created without any dropdown options.',
	},
	'companies.fields.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'(Beta) Deletes a Company Field. **Warning:** This permanently removes the field and clears every field value set on it across all companies. The cleared values cannot be recovered. Requires the Manage global fields permission. Accepts the Field ID of a custom field (`field-<number>`), of an enriched field (for example, `affinity-data-location`), or of a native field (for example, `source-of-introduction`). An enriched or native field by its `field-<number>` ID returns 404. A field from a restricted data partner (see Partner Data Restrictions) returns 404.',
	},
	'companies.fields.get': {
		riskLevel: 'read',
		description:
			'(Beta) Returns metadata on a single non-list-specific Company Field. Accepts any Field ID from GET `/v2/companies/fields`, including enriched and native fields. List-specific fields and fields of other entity types return 404.',
	},
	'companies.fields.list': {
		riskLevel: 'read',
		description:
			'Returns metadata on non-list-specific Company Fields. Use the returned Field IDs to request field data from the GET `/v2/companies` and GET `/v2/companies/{id}` endpoints. You can filter Fields using the `filter` query parameter. The filter parameter is a string that you can specify conditions based on the following properties.',
	},
	'companies.fields.listDropdownOptions': {
		riskLevel: 'read',
		description:
			'Returns the dropdown options for a specific dropdown or ranked-dropdown field on a Company. Use the returned dropdown option IDs when writing dropdown field values via the field update endpoints.',
	},
	'companies.fields.update': {
		riskLevel: 'write',
		description:
			'(Beta) Updates a Company Field. Only the provided properties are updated. Requires the Manage global fields permission. Accepts the Field ID of a custom field (`field-<number>`), of an enriched field (for example, `affinity-data-location`), or of a native field (for example, `source-of-introduction`). An enriched or native field by its `field-<number>` ID returns 404. A field from a restricted data partner (see Partner Data Restrictions) returns 404. On native and enriched fields, only `isRequired` can be updated. Fields that are computed by Affinity, such as `first-email`, return 404.',
	},
	'companies.get': {
		riskLevel: 'read',
		description:
			'Returns basic information and non-list-specific field data on the requested Company. To retrieve field data, you must use either the `fieldIds` or the `fieldTypes` parameter to specify the Fields for which you want data returned. These Field IDs and Types can be found using the GET `/v2/companies/fields` endpoint. When no `fieldIds` or `fieldTypes` are provided, Companies will be returned without any field data attached.',
	},
	'companies.list': {
		riskLevel: 'read',
		description:
			'Paginate through Companies in Affinity. Returns basic information and non-list-specific field data on each Company. To retrieve field data, you must use either the `fieldIds` or the `fieldTypes` parameter to specify the Fields for which you want data returned. These Field IDs and Types can be found using the GET `/v2/companies/fields` endpoint. When no `fieldIds` or `fieldTypes` are provided, Companies will be returned without any field data attached.',
	},
	'companies.listDuplicateSuggestions': {
		riskLevel: 'read',
		description:
			'(Beta) Retrieves company duplicate suggestions detected for your organization. Each suggestion contains a recommended `primaryProfile` and a `duplicateProfiles` array containing the single company profile Affinity has identified as a likely duplicate, along with the `matchCriteria` that produced the suggestion. The full company payload is returned for both sides so that an automated agent can evaluate the suggestion without additional lookups.',
	},
	'companies.listListEntries': {
		riskLevel: 'read',
		description:
			'Paginate through the List Entries (AKA rows) for the given Company across all Lists. Each List Entry includes field data for the Company, including list-specific field data. Each List Entry also includes metadata about its creation, i.e., when it was added to the List and by whom.',
	},
	'companies.listLists': {
		riskLevel: 'read',
		description:
			'Paginate through all Lists where the given Company appears as an entry and that you have access to view. Returns basic List information for each List that contains this Company.',
	},
	'companies.listNotes': {
		riskLevel: 'read',
		description:
			'Returns relevant notes for a given company which includes directly attached notes and notes attached to persons on this company. You can filter notes using the `filter` query parameter. The filter parameter is a string that you can specify conditions based on the following properties. | **Property Name** | **Type** | **Allowed Operators** | **Examples** | |---|---|---|---| | `creator.id` | `int32` | `=` | `creator.id=1` | | `createdAt` | `datetime` | `>`, `<`, `>=`, `<=` | `createdAt<2025-02-04T10:48:24Z` | | `updatedAt` | `datetime` | `>`, `<`, `>=`, `<=` | `updatedAt>=2025-02-03T10:48:24Z` |',
	},
	'companies.listRelationships': {
		riskLevel: 'read',
		description:
			'Returns the relationships for a given company, including the interaction score that measures the strength of each relationship based on communication patterns such as emails, meetings, and other interactions. Each relationship includes two persons (person1 and person2) who have a connection related to this company. ## Interaction score The `interactionScore` is a value between `0.0` and `1.0` that reflects how frequently the two persons interact across email, calendar events, and chat messages. The more interactions, the higher the score.',
	},
	'companies.search': {
		riskLevel: 'read',
		description:
			'(Beta) Search for Companies matching the given criteria. Accepts an optional combination of filters, sorts, and a search term. Omitting the body is equivalent to `GET /v2/companies` with default pagination. Requires the "Export All Organizations directory" permission. ### Field IDs Field IDs used in `filters`, `sorts`, and `search.fieldIds` follow the formats described in Working with Field Data. Use `GET /v2/companies/fields` to discover the available fields and their `valueType`. ### `attributeId` Some fields require an `attributeId` to specify which aspect to filter or sort on.',
	},
	'companyMerges.create': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Initiate a company merge to combine a duplicate company profile into a primary company profile. This is an asynchronous process that will merge all data from the duplicate company into the primary company. Once the merge is initiated, you can track its progress using the returned task URL. Requires the "Manage duplicates" permission and organization admin role.',
	},
	'companyMerges.get': {
		riskLevel: 'read',
		description:
			'Retrieve the status and details of a specific company merge. Returns information about the company merge including its current status, the companies involved, timestamps, and any error information if the merge failed. The `mergeId` can be obtained from the response of the Get All Company Merges endpoint, or by filtering company merges by task ID using `/v2/company-merges?filter=taskId={taskId}` after initiating a merge. Requires the "Manage duplicates" permission and organization admin role.',
	},
	'companyMerges.getTask': {
		riskLevel: 'read',
		description:
			'Retrieve the status and details of a specific task for company merges. Returns information about the company merges for a specific task including its overall status, number of merges in-progress, completed, and failed. Detailed information about individual merges for this task can be found by querying: `/v2/company-merges?filter=taskId={taskId}` See Company Merges for more details. Task statuses: - `in-progress`: The merge task is currently being processed. - `success`: The merge task completed successfully. - `failed`: The merge task failed.',
	},
	'companyMerges.list': {
		riskLevel: 'read',
		description:
			'Retrieve paginated company merges for the organization. Returns all company merges initiated by users in your organization, including their current status, the companies involved, and merge details. You can filter company merges using the `filter` query parameter.',
	},
	'companyMerges.listTasks': {
		riskLevel: 'read',
		description:
			'Retrieve paginated company merge tasks for the organization. Returns all merge tasks initiated by users in your organization, including their current status, the companies involved, and task details. You can filter tasks using the `filter` query parameter.',
	},
	'emails.list': {
		riskLevel: 'read',
		description:
			"Paginate through all emails in Affinity. Returns basic information about the email interaction and its participants. Will only return emails or subject lines that the current authenticated user has permission to see. This endpoint returns only metadata such as the subject, participants, and timestamps. To get the body of an email, use `GET /v2/emails/{emailId}` with `includes=body`. If the authenticated user does not have permission to see an email's subject, the `subject` field is obfuscated and returned as `********` rather than the actual subject line.",
	},
	'feedback.send': {
		riskLevel: 'destructive',
		description:
			'Send feedback to Affinity about a particular product area or feature.',
	},
	'fieldValueChanges.list': {
		riskLevel: 'read',
		description:
			'Retrieve field value changes across all entities and fields in your Affinity workspace that you have access to view. Changes on the fields of a List that you cannot view are not returned. For an overview of field value changes, including which fields support change tracking and how the action types behave, see Field Value Changes. This endpoint is built for delta-sync. Within a single sync, follow `pagination.nextUrl` to page through results until it becomes `null`, which means you have reached the most recent change.',
	},
	'files.get': {
		riskLevel: 'read',
		description:
			"(Beta) | This endpoint is currently in BETA | |--| Returns a single file's metadata and a temporary signed download URL.",
	},
	'files.list': {
		riskLevel: 'read',
		description:
			'(Beta) | This endpoint is currently in BETA | |--| Returns a page of Files visible to the caller. You can filter files using the `filter` query parameter. The filter parameter is a string that you can specify conditions based on the following properties.',
	},
	'files.search': {
		riskLevel: 'read',
		description:
			"Search files by keyword. The scope of the search is controlled by the request body: - Provide `fileIds` to limit the search to specific files. - Provide `companyId` to limit the search to files associated with a specific company. Add `searchRelatedEntities: true` to also search files on the company's external people and opportunities. - Omit both to search across your entire account. `fileIds` and `companyId` are mutually exclusive. Each result's `file` carries the `person`, `company` or `opportunity` that the file is attached to. Returns up to `limit` files ordered by relevance.",
	},
	'files.upload': {
		riskLevel: 'write',
		description:
			"(Beta) | This endpoint is currently in BETA | |--| Uploads one file and attaches it to exactly one Person, Company, or Opportunity. Send the request as `multipart/form-data`, with the file in the `fileBinary` field and the entity in one of the `person[id]`, `company[id]`, or `opportunity[id]` fields. The calling user is recorded as the file's `creator`. The file must be 100 MB or smaller. Its extension and content type must be in the list of accepted file types. The file is visible to everyone in the organization, the same as a file uploaded through v1.",
	},
	'inferredConnections.listCoworkers': {
		riskLevel: 'read',
		description:
			'(Beta) Returns inferred connections based on shared work history, grouped by the target person, strongest first. A connection is the belief that a `source` (a person in your Affinity data, with an `id`, whom you know) might know a `target` (a person not in your Affinity data, described only, whom you want to know), because the two had overlapping employment at a shared company. The same target can be reachable through several people you know. Connections are grouped by target: each item in `data` is one target together with the `connections` to them.',
	},
	'inferredConnections.listInvestorExecutives': {
		riskLevel: 'read',
		description:
			'(Beta) Returns investor-executive inferred connections, grouped by the target person, strongest first. A connection is the belief that a `source` (a person in your Affinity data, with an `id`, whom you know) might know a `target` (a person not in your Affinity data, described only, whom you want to know). In this connection type the source is an investor and the target is an executive: the source invested in a company where the target was an executive. The same target can be reachable through several people you know.',
	},
	'introPaths.list': {
		riskLevel: 'read',
		description:
			'Returns ranked introduction paths from an internal person to a target, strongest first. Each path is composed of one or two edges: a single edge is a direct relationship between an internal person and the target. Two edges represent an internal person reaching the target through a bridge person, where `edges[0].to` and `edges[1].from` are the same person. The target is specified with the required `filter` parameter, using exactly one of the `target.id` or `target.currentCompany.id` filter terms.',
	},
	'lists.create': {
		riskLevel: 'write',
		description:
			'Create a new List. The List type determines the kind of entities (Companies, Persons, or Opportunities) that can be added. The requester is recorded as the creator and the owner.',
	},
	'lists.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'(Beta) Deletes a List. The List and its List Entries stop being visible immediately. A subsequent `GET` on the List returns `404 Not Found`.',
	},
	'lists.dropdownOptions.create': {
		riskLevel: 'write',
		description: 'Create a dropdown option for a List Field.',
	},
	'lists.dropdownOptions.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a dropdown option for a List Field. **Warning:** This permanently removes the option and clears every field value currently set to it across all List Entries. The cleared values cannot be recovered.',
	},
	'lists.dropdownOptions.get': {
		riskLevel: 'read',
		description: 'Get a single dropdown option for a List Field.',
	},
	'lists.dropdownOptions.list': {
		riskLevel: 'read',
		description:
			'Returns the dropdown options for a specific dropdown, ranked-dropdown, or status-dropdown field on a List. Use the returned dropdown option IDs when writing dropdown field values via the field update endpoints.',
	},
	'lists.dropdownOptions.update': {
		riskLevel: 'write',
		description: 'Update a dropdown option for a List Field.',
	},
	'lists.entries.create': {
		riskLevel: 'write',
		description:
			"(Beta) Adds a Company or Person to a List as a new List Entry. Opportunities cannot be added with this endpoint. The type of the entity referenced by `entity.id` is determined by the List's type: a Company ID for a company List, a Person ID for a person List. If no entity of the List's type exists with the given ID, the request is rejected with `400 Bad Request`. Only the List's own required fields are checked. Required fields on the entity itself were already enforced when the entity was created, so they are not re-checked here.",
	},
	'lists.entries.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'(Beta) Removes a Company or Person List Entry from a List. The underlying Company or Person is unaffected: only the List membership is removed. Opportunity List Entries cannot be removed with this endpoint. Attempting to remove an Opportunity List Entry returns `400 Bad Request`.',
	},
	'lists.entries.get': {
		riskLevel: 'read',
		description:
			'Retrieve a single list entry. Returns basic information and field data, including list-specific field data. To retrieve field data, you must use either the `fieldIds` or the `fieldTypes` parameter to specify the Fields for which you want data returned. These Field IDs and Types can be found using the GET `/v2/lists/{listId}/fields` endpoint. When no `fieldIds` or `fieldTypes` are provided, the List Entry will be returned without any field data attached.',
	},
	'lists.entries.list': {
		riskLevel: 'read',
		description:
			'Paginate through the List Entries (AKA rows) on a given List. Returns basic information and field data, including list-specific field data, on each Company, Person, or Opportunity on the List. List Entries also include metadata about their creation, i.e., when they were added to the List and by whom. To retrieve field data, you must use either the `fieldIds` or the `fieldTypes` parameter to specify the Fields for which you want data returned. These Field IDs and Types can be found using the GET `/v2/lists/{listId}/fields` endpoint.',
	},
	'lists.entries.listBySavedView': {
		riskLevel: 'read',
		description:
			"Paginate through the List Entries (AKA rows) on a given Saved View. Use this endpoint when you need to filter entities or only want **some** field data to be returned: This endpoint respects the filters set on a Saved View via web app, and only returns field data corresponding to the columns that have been pulled into the Saved View via web app. This endpoint preserves the Saved View's sort order when the Saved View uses the new Lists experience in the web app. For other Saved Views, it does not yet preserve sort order.",
	},
	'lists.entries.listFieldValueChanges': {
		riskLevel: 'read',
		description:
			'Paginate through the historical value changes on the fields of a List Entry. For an overview of field value changes, including which fields support change tracking and how the action types behave, see Field Value Changes. Each change includes who made the change, when it occurred, the action that was performed, and the value that was set. Changes are sorted by `changedAt` in ascending order (oldest first). You can filter field value changes using the `filter` query parameter. The filter parameter is a string that you can specify conditions based on the following properties.',
	},
	'lists.entries.search': {
		riskLevel: 'read',
		description:
			'(Beta) Search for List Entries on a List matching the given criteria. Accepts an optional combination of filters, sorts, and a search term. All fields in the request body are optional. Omitting the body entirely is equivalent to `GET /v2/lists/{listId}/list-entries` with default pagination. Requires the "Export data from Lists" permission. ### Field IDs Field IDs used in `filters`, `sorts`, and `search.fieldIds` follow the formats described in Working with Field Data.',
	},
	'lists.entryFields.batchUpdate': {
		riskLevel: 'write',
		description:
			'Perform batch operations on a list entry\'s fields. Currently the only operation at the endpoint is `update-fields`, which allows you to update multiple field values with a single request. This is equivalent to calling the single field update endpoint multiple times. You can update up to 100 fields per request. Requires the "Export data from Lists" permission.',
	},
	'lists.entryFields.get': {
		riskLevel: 'read',
		description: 'Returns a single field value on a list entry.',
	},
	'lists.entryFields.list': {
		riskLevel: 'read',
		description:
			'Paginate through all field values on a single list entry. All fields will be included by default. The `ids` and `types` parameters can be used to filter the collection.',
	},
	'lists.entryFields.listValues': {
		riskLevel: 'read',
		description:
			'(Beta) Paginate through all values for a field on a list entry.',
	},
	'lists.entryFields.update': {
		riskLevel: 'write',
		description:
			'Update a single field value. To clear the value, send `null` as `data`; a required field cannot be cleared. For a multi-value field, `data` replaces all current values: to remove one value, send the values to keep. Requires the "Export data from Lists" permission.',
	},
	'lists.fields.create': {
		riskLevel: 'write',
		description:
			'(Beta) | This endpoint is currently in BETA | |--| Creates a list-specific Field on a List. Values for the new Field can be set on each List Entry via `POST /v2/lists/{listId}/list-entries/{listEntryId}/fields/{fieldId}`. Requires the Standard role or higher on the List. Creating a field with `isRequired` set to `true` requires the Admin role on the List. Fields of value type `dropdown`, `dropdown-multi`, and `ranked-dropdown` are created without any dropdown options.',
	},
	'lists.fields.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'(Beta) | This endpoint is currently in BETA | |--| Deletes a list-specific Field from a List. **Warning:** This permanently removes the field and clears every field value set on it across all List Entries in the List. The cleared values cannot be recovered. Only list-specific (custom) fields can be removed via this endpoint. Native list-managed fields cannot be deleted. Requires the Admin role on the List. A user with the Standard role on the List can delete a field only when no values are set on it.',
	},
	'lists.fields.get': {
		riskLevel: 'read',
		description:
			'(Beta) | This endpoint is currently in BETA | |--| Returns metadata on a single Field on a List.',
	},
	'lists.fields.list': {
		riskLevel: 'read',
		description:
			'Returns metadata on the Fields available on a single List. Use the returned Field IDs to request field data from the GET `/v2/lists/{listId}/list-entries` endpoint. You can filter Fields using the `filter` query parameter. The filter parameter is a string that you can specify conditions based on the following properties.',
	},
	'lists.fields.update': {
		riskLevel: 'write',
		description:
			"(Beta) | This endpoint is currently in BETA | |--| Updates a list-specific Field on a List. Only the provided properties are updated. Requires the Standard role or higher on the List. Updating the List's Status or Owners field, or changing `isRequired`, requires the Admin role on the List.",
	},
	'lists.get': {
		riskLevel: 'read',
		description:
			'Retrieve detailed information about a specific List you have access to view. Returns List configuration including name, owner, privacy settings, and creation details.',
	},
	'lists.list': {
		riskLevel: 'read',
		description:
			'Paginate through all Lists in your organization that you have access to view. Returns basic information about each List, including name, owner, and privacy settings.',
	},
	'lists.listRequiredFieldTriggers': {
		riskLevel: 'read',
		description:
			"(Beta) Returns the Required Fields Triggers on a List, ordered by `dropdownOptionId`. A Required Fields Trigger makes a set of Fields required when a List Entry's status changes to an option of the List's Status Field. A List with no Status Field has no triggers. Use this endpoint before you set a List Entry's status. If a trigger exists for the new status, the Fields in `fieldIds` need a value. POST `/v2/lists/{listId}/list-entries` checks these Fields when `fields` sets the status, and returns `400 Bad Request` if one is missing.",
	},
	'lists.savedViews.get': {
		riskLevel: 'read',
		description:
			'Retrieve detailed information about a specific Saved View you have access to view. Returns Saved View configuration including name, type, and creation date.',
	},
	'lists.savedViews.list': {
		riskLevel: 'read',
		description:
			'Paginate through all Saved Views you have access to view for a specific List. Returns basic information about each Saved View, including name, type, and creation date.',
	},
	'lists.savedViews.listColumns': {
		riskLevel: 'read',
		description:
			"(Beta) Paginate through the visible columns on a given Saved View, in the order they appear in the web app. Hidden columns are not returned. Columns follow the same field rules as the Saved View List Entries endpoint. If that endpoint does not return a column's Field for your API version, this endpoint leaves the column out, so each `field.id` matches field data returned by that endpoint. Field metadata never includes `filterability` or `sortability`. Use `GET /v2/lists/{listId}/fields` to get them. This endpoint only supports **sheet-type Saved Views**.",
	},
	'lists.update': {
		riskLevel: 'write',
		description:
			'(Beta) Updates a List. Only the `name` property is currently supported; if it is omitted from the request body, the List is left unchanged.',
	},
	'meetings.create': {
		riskLevel: 'write',
		description:
			"(Beta) Creates a new Meeting logged as a manual interaction. The calling user is recorded as the meeting's creator; this cannot be set explicitly. Manually logged meetings have no organizer, so `organizer` is always `null`. `attendees` must name at least one internal and one external Person, and must not name the same Person twice. A create that repeats the `startTime` and the attendees of an existing manually logged call or meeting returns 400, and the error message names the existing interaction's `id`.",
	},
	'meetings.get': {
		riskLevel: 'read',
		description:
			'(Beta) Retrieve detailed information about a specific Meeting you have access to view. Returns meeting details including title, timing, organizer, creator, and attendee information.',
	},
	'meetings.list': {
		riskLevel: 'read',
		description:
			'Paginate through all Meetings in Affinity. Returns basic information about past and future meeting interactions and its attendees. You can filter meetings using the `filter` query parameter. The filter parameter is a string that you can specify conditions based on the following properties.',
	},
	'notes.create': {
		riskLevel: 'write',
		description:
			'Create a new note. By default it is authored by the calling user; set `creator` to attribute it to a different internal person in your organization. Notes can be attached directly to entities (`Persons`, `Companies`, `Opportunities`), anchored to an interaction (`meeting`, `call`, or `chat message`), or written as a reply to an existing note. The `type` field selects the shape of the request body. AI Notetaker note types (`ai-notetaker`, `ai-notetaker-reply`) are system-generated and cannot be created through this endpoint.',
	},
	'notes.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a note. You can only delete notes you created. Deleting a root note also deletes its replies (both user replies and AI Notetaker replies); deleting a reply removes only that reply.',
	},
	'notes.get': {
		riskLevel: 'read',
		description: 'Get a Note with a given id',
	},
	'notes.list': {
		riskLevel: 'read',
		description:
			'Returns all notes, with the exception of replies. You can filter notes using the `filter` query parameter. The filter parameter is a string that you can specify conditions based on the following properties. | **Property Name** | **Type** | **Allowed Operators** | **Examples** | |---|---|---|---| | `id` | `int32` | `=` | `id=1\\|id=2\\|id=3` | | `creator.id` | `int32` | `=` | `creator.id=1` | | `createdAt` | `datetime` | `>`, `<`, `>=`, `<=` | `createdAt<2025-02-04T10:48:24Z` | | `updatedAt` | `datetime` | `>`, `<`, `>=`, `<=` | `updatedAt>=2025-02-03T10:48:24Z` |',
	},
	'notes.listAttachedCompanies': {
		riskLevel: 'read',
		description: 'Returns directly attached companies for a given Note.',
	},
	'notes.listAttachedOpportunities': {
		riskLevel: 'read',
		description: 'Returns directly attached opportunities for a given Note.',
	},
	'notes.listAttachedPersons': {
		riskLevel: 'read',
		description: 'Returns directly attached persons for a given Note.',
	},
	'notes.listReplies': {
		riskLevel: 'read',
		description:
			'This endpoint returns reply notes for a given note id. You can filter replies using the `filter` query parameter. The filter parameter is a string that you can specify conditions based on the following properties. | **Property Name** | **Type** | **Allowed Operators** | **Examples** | |---|---|---|---| | `creator.id` | `int32` | `=` | `creator.id=1` | | `createdAt` | `datetime` | `>`, `<`, `>=`, `<=` | `createdAt<2025-02-04T10:48:24Z` | | `updatedAt` | `datetime` | `>`, `<`, `>=`, `<=` | `updatedAt>=2025-02-03T10:48:24Z` |',
	},
	'notes.listShares': {
		riskLevel: 'read',
		description:
			'(Beta) | This endpoint is currently in BETA | |--| Returns the persons and teams that a Note is shared with, one entry for each person or team. For a reply, this returns the persons and teams of the note that it replies to. A reply is shared in the same way as its root note. Entries are returned only when the `permissions.sharingType` of the note is `shared`. A `public` note is shared with everyone in your organization, and a `private` note is shared with no one, so neither has entries here. This list is the sharing that was set on the note.',
	},
	'notes.search': {
		riskLevel: 'read',
		description:
			"Search notes by keyword. The scope of the search is controlled by the request body: - Provide `noteIds` to limit the search to specific notes. - Provide `companyId` to limit the search to notes associated with a specific company. Add `searchRelatedEntities: true` to also search notes on the company's external people and on its opportunities. - Omit both to search across your entire account. `noteIds` and `companyId` are mutually exclusive. Use `includes` to add each matched note's companies, persons and opportunities previews, as `GET /v2/notes` returns them.",
	},
	'notes.update': {
		riskLevel: 'write',
		description:
			"Make an update to an existing note's body content, its entity associations, or its sharing. You can only update notes you have write access to. You can update any type of note including AI Notetaker notes (`ai-notetaker`, `ai-notetaker-reply`), but a note's type itself cannot be changed. All body properties are optional: only the properties supplied are updated, and other properties are left unchanged.",
	},
	'opportunities.create': {
		riskLevel: 'write',
		description:
			"(Beta) | This endpoint is currently in BETA | |--| Creates an Opportunity on an opportunity List. The Opportunity is added to the List as a List Entry. When `listId` is not an opportunity List, the request fails. The new List Entry gets the default values of the List. When the List has a Status Field, the Status is the first open status. When the List has an Owners Field, the requester is added as an Owner. The name must be unique on the List. Use `fields` to set values on the new List Entry, such as the List's required Fields.",
	},
	'opportunities.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'(Beta) | This endpoint is currently in BETA | |--| Deletes an Opportunity. Requires manage access to the opportunity.',
	},
	'opportunities.get': {
		riskLevel: 'read',
		description:
			'Returns basic information but **not** field data on the requested Opportunity. To access field data on Opportunities, use the `/v2/lists/{list_id}/list-entries` or the `/v2/lists/{list_id}/saved-views/{view_id}/list-entries` GET endpoint.',
	},
	'opportunities.list': {
		riskLevel: 'read',
		description:
			'Paginate through Opportunities in Affinity. Returns basic information but **not** field data on each Opportunity. To access field data on Opportunities, use the `/v2/lists/{list_id}/list-entries` or the `/v2/lists/{list_id}/saved-views/{view_id}/list-entries` GET endpoint. Requires the "Export data from Lists" permission.',
	},
	'opportunities.listNotes': {
		riskLevel: 'read',
		description:
			'Returns Notes for a given Opportunity which includes directly attached notes and those attached to persons on this Opportunity. You can filter notes using the `filter` query parameter. The filter parameter is a string that you can specify conditions based on the following properties. | **Property Name** | **Type** | **Allowed Operators** | **Examples** | |---|---|---|---| | `creator.id` | `int32` | `=` | `creator.id=1` | | `createdAt` | `datetime` | `>`, `<`, `>=`, `<=` | `createdAt<2025-02-04T10:48:24Z` | | `updatedAt` | `datetime` | `>`, `<`, `>=`, `<=` | `updatedAt>=2025-02-03T10:48:24Z` |',
	},
	'opportunities.update': {
		riskLevel: 'write',
		description:
			'(Beta) | This endpoint is currently in BETA | |--| Updates an Opportunity. Only provided properties are updated; properties omitted from the request keep their current value. When `isRestricted` is `true`, the Opportunity becomes restricted, and the requester is added to its allow list. When a Field of the List sets the allow list, the requester is added to that Field only if it is a Person Field. Enterprise Admins are not added to that Field. When your organization does not allow restricted Opportunities, or does not have the Restricted Opportunities feature, the request fails with `403`.',
	},
	'personMerges.create': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Initiate a person merge to combine a duplicate person profile into a primary person profile. This is an asynchronous process that will merge all data from the duplicate person into the primary person. Once the merge is initiated, you can track its progress using the returned task URL. Requires the "Manage duplicates" permission and organization admin role.',
	},
	'personMerges.get': {
		riskLevel: 'read',
		description:
			'Retrieve the status and details of a specific person merge. Returns information about the person merge including its current status, the persons involved, timestamps, and any error information if the merge failed. The `mergeId` can be obtained from the response of the Get All Person Merges endpoint, or by filtering person merges by task ID using `/v2/person-merges?filter=taskId={taskId}` after initiating a merge. Requires the "Manage duplicates" permission and organization admin role.',
	},
	'personMerges.getTask': {
		riskLevel: 'read',
		description:
			'Retrieve the status and details of a specific task for person merges. Returns information about the person merges for a specific task including its overall status, number of merges in-progress, completed, and failed. Detailed information about individual merges for this task can be found by querying: `/v2/person-merges?filter=taskId={taskId}` See Person Merges for more details. Task statuses: - `in-progress`: The merge task is currently being processed. - `success`: The merge task completed successfully. - `failed`: The merge task failed.',
	},
	'personMerges.list': {
		riskLevel: 'read',
		description:
			'Retrieve paginated person merges for the organization. Returns all person merges initiated by users in your organization, including their current status, the persons involved, and merge details. You can filter person merges using the `filter` query parameter.',
	},
	'personMerges.listTasks': {
		riskLevel: 'read',
		description:
			'Retrieve paginated person merge tasks for the organization. Returns all merge tasks initiated by users in your organization, including their current status, the persons involved, and task details. You can filter tasks using the `filter` query parameter.',
	},
	'persons.create': {
		riskLevel: 'write',
		description:
			'(Beta) This endpoint is currently in BETA. Creates a new Person. Setting `fields` values requires the "Edit Global Field Values" permission and returns a 403 error if the caller lacks it. When your organization has required Person Fields, send a value in `fields` for each required Field that you can set. If one is missing, the request fails with a 400 that lists the missing Field IDs, and no Person is created. The check skips the required Fields that the API cannot set, for example read-only Fields.',
	},
	'persons.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'(Beta) This endpoint is currently in BETA. Deletes a Person. Returns a 403 error if the Person is internal or inferred internal, since those Persons cannot be deleted.',
	},
	'persons.fieldValues.batchUpdate': {
		riskLevel: 'write',
		description:
			"Perform batch operations on a person's fields. Currently the only operation at the endpoint is `update-fields`, which allows you to update multiple field values with a single request. This is equivalent to calling the single field update endpoint multiple times. You can update up to 100 fields per request.",
	},
	'persons.fieldValues.get': {
		riskLevel: 'read',
		description:
			'(Beta) Retrieve a single field on a person. Returns basic information and the field value.',
	},
	'persons.fieldValues.list': {
		riskLevel: 'read',
		description:
			'(Beta) Paginate through field values on a single person. Enriched, global, and relationship-intelligence fields will be included by default. The `ids` and `types` parameters can be used to filter the collection. These parameters are mutually exclusive. List fields are not returned by this endpoint. To retrieve or update list field values, use the list entry fields endpoints.',
	},
	'persons.fieldValues.listValues': {
		riskLevel: 'read',
		description: '(Beta) Paginate through all values for a field on a person.',
	},
	'persons.fieldValues.update': {
		riskLevel: 'write',
		description:
			'Update a single field value on a person. To clear the value, send `null` as `data`; a required field cannot be cleared. For a multi-value field, `data` replaces all current values: to remove one value, send the values to keep.',
	},
	'persons.fields.create': {
		riskLevel: 'write',
		description:
			'(Beta) Creates a Person Field. A Person Field is available on every person in the organization. Values for the new Field can be set on each person via `POST /v2/persons/{personId}/fields/{fieldId}`. Requires the Manage global fields permission. Fields of value type `dropdown`, `dropdown-multi`, and `ranked-dropdown` are created without any dropdown options.',
	},
	'persons.fields.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'(Beta) Deletes a Person Field. **Warning:** This permanently removes the field and clears every field value set on it across all persons. The cleared values cannot be recovered. Requires the Manage global fields permission. Accepts the Field ID of a custom field (`field-<number>`), of an enriched field (for example, `affinity-data-current-job-title`), or of a native field (for example, `source-of-introduction`). An enriched or native field by its `field-<number>` ID returns 404. Native and enriched fields cannot be deleted and return 400.',
	},
	'persons.fields.get': {
		riskLevel: 'read',
		description:
			'(Beta) Returns metadata on a single non-list-specific Person Field. Accepts any Field ID from GET `/v2/persons/fields`, including enriched and native fields. List-specific fields and fields of other entity types return 404.',
	},
	'persons.fields.list': {
		riskLevel: 'read',
		description:
			'Returns metadata on non-list-specific Person Fields. Use the returned Field IDs to request field data from the GET `/v2/persons` and GET `/v2/persons/{id}` endpoints. You can filter Fields using the `filter` query parameter. The filter parameter is a string that you can specify conditions based on the following properties.',
	},
	'persons.fields.listDropdownOptions': {
		riskLevel: 'read',
		description:
			'Returns the dropdown options for a specific dropdown or ranked-dropdown field on a Person. Use the returned dropdown option IDs when writing dropdown field values via the field update endpoints.',
	},
	'persons.fields.update': {
		riskLevel: 'write',
		description:
			'(Beta) Updates a Person Field. Only the provided properties are updated. Requires the Manage global fields permission. Accepts the Field ID of a custom field (`field-<number>`), of an enriched field (for example, `affinity-data-current-job-title`), or of a native field (for example, `source-of-introduction`). An enriched or native field by its `field-<number>` ID returns 404. On native and enriched fields, only `isRequired` can be updated. Fields that are computed by Affinity, such as `first-email`, return 404.',
	},
	'persons.get': {
		riskLevel: 'read',
		description:
			'Returns basic information and non-list-specific field data on the requested Person. To retrieve field data, you must use either the `fieldIds` or the `fieldTypes` parameter to specify the Fields for which you want data returned. These Field IDs and Types can be found using the GET `/v2/persons/fields` endpoint. When no `fieldIds` or `fieldTypes` are provided, Persons will be returned without any field data attached.',
	},
	'persons.list': {
		riskLevel: 'read',
		description:
			'Paginate through Persons in Affinity. Returns basic information and non-list-specific field data on each Person. To retrieve field data, you must use either the `fieldIds` or the `fieldTypes` parameter to specify the Fields for which you want data returned. These Field IDs and Types can be found using the GET `/v2/persons/fields` endpoint. When no `fieldIds` or `fieldTypes` are provided, Persons will be returned without any field data attached.',
	},
	'persons.listDuplicateSuggestions': {
		riskLevel: 'read',
		description:
			'(Beta) Retrieves person duplicate suggestions detected for your organization. Each suggestion contains a recommended `primaryProfile` and a `duplicateProfiles` array containing the single person profile Affinity has identified as a likely duplicate, along with the `matchCriteria` that produced the suggestion. The full person payload is returned for both sides so that an automated agent can evaluate the suggestion without additional lookups.',
	},
	'persons.listListEntries': {
		riskLevel: 'read',
		description:
			'Paginate through the List Entries (AKA rows) for the given Person across all Lists. Each List Entry includes field data for the Person, including list-specific field data. Each List Entry also includes metadata about its creation, i.e., when it was added to the List and by whom.',
	},
	'persons.listLists': {
		riskLevel: 'read',
		description:
			'Paginate through all Lists where the given Person appears as an entry and that you have access to view. Returns basic List information for each List that contains this Person.',
	},
	'persons.listNotes': {
		riskLevel: 'read',
		description:
			'Returns notes for a given person id which includes directly attached notes, notes on meetings this person attended, and notes where this person is mentioned. You can filter notes using the `filter` query parameter. The filter parameter is a string that you can specify conditions based on the following properties.',
	},
	'persons.listRelationships': {
		riskLevel: 'read',
		description:
			'Returns the relationships for a given person, including the interaction score that measures the strength of each relationship based on communication patterns such as emails, meetings, and other interactions. Each relationship includes two persons (person1 and person2) who have a connection. ## Interaction score The `interactionScore` is a value between `0.0` and `1.0` that reflects how frequently the two persons interact across email, calendar events, and chat messages. The more interactions, the higher the score. Recent interactions are weighted slightly higher than older ones.',
	},
	'persons.search': {
		riskLevel: 'read',
		description:
			'(Beta) Search for Persons matching the given criteria. Accepts an optional combination of filters, sorts, and a search term. Omitting the body is equivalent to `GET /v2/persons` with default pagination. Requires the "Export All People directory" permission. ### Field IDs Field IDs used in `filters`, `sorts`, and `search.fieldIds` follow the formats described in Working with Field Data. Use `GET /v2/persons/fields` to discover the available fields and their `valueType`. ### `attributeId` Some fields require an `attributeId` to specify which aspect to filter or sort on.',
	},
	'persons.update': {
		riskLevel: 'write',
		description:
			'(Beta) Updates a Person. Only properties included in the request body are changed; any property omitted from the request body is left alone. Likewise, only field-value entries listed in `fields` are updated. Any field not included in `fields` keeps its current value.',
	},
	'rateLimit.get': {
		riskLevel: 'read',
		description:
			"(Beta) Returns the current rate limit usage for the authenticated caller. `orgPerMonth` is included only for callers that have a monthly quota; it is absent for callers that don't have one.",
	},
	'reminders.create': {
		riskLevel: 'destructive',
		description:
			'Creates a new Reminder. Exactly one of `company`, `person`, or `opportunity` must be provided. The `creator` of the new reminder is the user associated with the API key. Affinity notifies the owner (email and web app) when a reminder is assigned to them and at its due time.',
	},
	'reminders.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"(Beta) Deletes a Reminder. Only the reminder's creator or owner may delete it.",
	},
	'reminders.get': {
		riskLevel: 'read',
		description:
			'(Beta) Returns a single Reminder. Responds with `404` when the reminder does not exist or is not visible to the caller.',
	},
	'reminders.list': {
		riskLevel: 'read',
		description:
			'Returns a page of Reminders visible to the caller. You can filter reminders using the `filter` query parameter. The filter parameter is a string that you can specify conditions based on the following properties.',
	},
	'reminders.update': {
		riskLevel: 'destructive',
		description:
			"(Beta) Updates a Reminder. Only provided fields are changed; omitted fields keep their current value. Setting `completedAt` marks the reminder complete (for `recurring` reminders, this advances `dueDate` by `recurrence.periodDays` and `completedAt` remains `null` on the resource). Setting `completedAt` to `null` marks the reminder incomplete and is rejected for `recurring` reminders. Only the reminder's creator or owner may update it (including completing or uncompleting it). Affinity notifies the owner (email and web app) when a reminder is assigned to them and at its due time.",
	},
	'semanticSearch.run': {
		riskLevel: 'read',
		description:
			'Perform an AI-powered semantic search. Use the `entityType` field in the request body to specify which entity type to search. Currently only supports companies. The `prompt` field accepts natural language describing the companies to find.',
	},
	'suggestedFieldUpdates.decide': {
		riskLevel: 'destructive',
		description:
			'(Beta) The endpoint returns 404 when AI agents access is not enabled for the organization. Accept or reject suggestions in a set. Accepted values are written to the CRM. - `apply-suggested-field-updates`: decide every `pending` suggestion. `acceptedValue` overrides the suggested value. - `dismiss`: reject all `pending` suggestions. Writes are not atomic: one suggestion failing does not stop the others. A `failed` outcome carries a `failureReason`. The set is `done` after either operation.',
	},
	'suggestedFieldUpdates.generate': {
		riskLevel: 'write',
		description:
			"(Beta) The endpoint returns 404 when AI agents access is not enabled for the organization. Generate suggested field updates from a note or a meeting. Generation runs asynchronously: poll the returned `taskUrl` until the task finishes, then retrieve the set. The set can also be retrieved while generation runs, with `status` `pending`. Sets belong to the user who requested them. Sets generated automatically for a new note belong to the note's creator. You have at most one `pending` set per subject. While it is generating, repeated requests return its task.",
	},
	'suggestedFieldUpdates.get': {
		riskLevel: 'read',
		description:
			'(Beta) The endpoint returns 404 when AI agents access is not enabled for the organization. Retrieve a set of suggested field updates with all of its suggestions. `suggestions` is empty while `status` is `pending`. Returns `404` when the set is not yours or its subject is not accessible to you.',
	},
	'suggestedFieldUpdates.getTask': {
		riskLevel: 'read',
		description:
			'(Beta) The endpoint returns 404 when AI agents access is not enabled for the organization. Retrieve a suggested field update generation task. On `success`, retrieve the set named by `suggestedFieldUpdate`.',
	},
	'suggestedFieldUpdates.list': {
		riskLevel: 'read',
		description:
			"(Beta) The endpoint returns 404 when AI agents access is not enabled for the organization. Paginate through your suggested field update sets, newest first. Items omit `suggestions`; retrieve a set to get them. Sets generated automatically for a new note belong to the note's creator. Sets whose subject is not accessible to you are not returned. Sets where the agent found nothing to suggest are not listed. Retrieving such a set by id reports it as `done`. You can filter sets using the `filter` query parameter. Combine conditions with `&` (AND).",
	},
	'suggestedFieldUpdates.listTasks': {
		riskLevel: 'read',
		description:
			'(Beta) The endpoint returns 404 when AI agents access is not enabled for the organization. Paginate through your suggested field update generation tasks, newest first. You can filter tasks using the `filter` query parameter. | **Property Name** | **Type** | **Allowed Operators** | **Examples** | |---|---|---|---| | `status` | `enum` | `=` | `status=in-progress`, `status=success`, `status=failed` |',
	},
	'teams.get': {
		riskLevel: 'read',
		description:
			'(Beta) Retrieve detailed information about a specific Team. Optional opt-in properties can be requested via the `includes` query parameter.',
	},
	'teams.list': {
		riskLevel: 'read',
		description:
			'(Beta) Paginate through all Teams in your organization that you have access to view. Use the `includes` query parameter to add `membersPreview` and `accessibleListsPreview` to each team. Each preview carries a `totalCount` and a short `data` sample; the full collections are available at `GET /v2/teams/{teamId}/members` and `GET /v2/teams/{teamId}/accessible-lists`.',
	},
	'teams.listAccessibleLists': {
		riskLevel: 'read',
		description:
			'(Beta) Paginate through all Lists this Team has been granted access to. This endpoint backs the `accessibleListsPreview` returned by `GET /v2/teams/{teamId}?includes=accessibleListsPreview`.',
	},
	'teams.listMembers': {
		riskLevel: 'read',
		description:
			'(Beta) Paginate through all members of a specific Team. This endpoint backs the `membersPreview` returned by `GET /v2/teams/{teamId}?includes=membersPreview`.',
	},
	'transcripts.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'(Beta) Delete a transcript. The AI Notetaker summary note the transcript belongs to is kept. You can only delete transcripts of notes you created.',
	},
	'transcripts.get': {
		riskLevel: 'read',
		description:
			'Get a transcript with a given id with the first 100 fragments of the transcript. Use the /fragments endpoint to fetch all fragments of the transcript.',
	},
	'transcripts.list': {
		riskLevel: 'read',
		description:
			'Paginate through all transcripts and return basic metadata only. Use the single transcript endpoint to fetch the entire transcript data. Will only return transcripts that the current authenticated user has permission to see. You can filter transcripts using the `filter` query parameter. The filter parameter is a string that you can specify conditions based on the following properties. | **Property Name** | **Type** | **Allowed Operators** | **Examples** | |---|---|---|---| | `id` | `int32` | `=` | `id=1` | | `createdAt` | `datetime` | `>`, `<`, `>=`, `<=` | `createdAt<2025-02-04T10:48:24Z` |',
	},
	'transcripts.listFragments': {
		riskLevel: 'read',
		description: 'Get fragments of a transcript given a transcript id.',
	},
	'users.get': {
		riskLevel: 'read',
		description:
			'(Beta) Returns information about a single internal User, including name, primary email address, all email addresses, photo URL, account status, and account role. The `userId` path parameter is the same identifier as the User\'s corresponding Person ID — every internal User has a matching Person record, and they share the same numeric ID. You can use a Person ID returned from any Persons endpoint here, and vice versa. The `emailAddresses` and `role` properties are only returned to callers with the "Manage Users" permission.',
	},
	'users.list': {
		riskLevel: 'read',
		description:
			'(Beta) Paginate through internal Users in your organization. Returns information about each User, including name, primary email address, all email addresses, photo URL, account status, and account role. The `emailAddresses` and `role` properties are only returned to callers with the "Manage Users" permission. Use the optional `term` parameter to filter by first name, last name, or primary email address. You can also filter users using the `filter` query parameter. The filter parameter is a string that you can specify conditions based on the following properties.',
	},
	'webhooks.create': {
		riskLevel: 'write',
		description:
			'(Beta) Creates a new Webhook. The `creator` of the new webhook is the user associated with the API key. The URL is validated with a test delivery before the webhook is created. The request is rejected with a `validation` error on the `url` property when the URL is invalid or unreachable, contains embedded credentials, or already belongs to another webhook in the organization. The request is rejected with a `bad-request` error, which has no associated property, when the organization has reached its webhook limit.',
	},
	'webhooks.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"(Beta) Deletes a Webhook. Only the webhook's creator, or a user allowed to manage all webhooks, may delete it.",
	},
	'webhooks.get': {
		riskLevel: 'read',
		description:
			'(Beta) Returns a single Webhook created by the caller. Users allowed to manage all webhooks may retrieve any Webhook in the organization. Responds with `404` when the webhook does not exist or is not accessible.',
	},
	'webhooks.list': {
		riskLevel: 'read',
		description:
			'(Beta) Returns a page of the Webhooks created by the caller. Users allowed to manage all webhooks receive every Webhook in the organization. You can filter webhooks using the `filter` query parameter. The filter parameter is a string that you can specify conditions based on the following properties.',
	},
	'webhooks.update': {
		riskLevel: 'write',
		description:
			"(Beta) Updates a Webhook. Only provided fields are changed; omitted fields keep their current value. Changing `url` on an active webhook, or setting `status` to `active` on a disabled webhook, triggers a test delivery that validates the URL before the update is applied. URLs containing embedded credentials are rejected. Only the webhook's creator, or a user allowed to manage all webhooks, may update it.",
	},
} as const satisfies RequiredPluginEndpointMeta<typeof affinityEndpointsNested>;
