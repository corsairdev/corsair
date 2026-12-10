// One entry per operation in definitions.ts. Routes and behaviour follow
// Microsoft's Dataverse Web API documentation
// (learn.microsoft.com/power-apps/developer/data-platform/webapi/overview).
// Risk levels follow .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { dataverseOperations } from './definitions';
import { createDataverseOperation as op } from './operations';

export const microsoftdataverseEndpointsNested = {
	actions: {
		run: op('actions.run'),
	},
	columns: {
		list: op('columns.list'),
		listOptions: op('columns.listOptions'),
	},
	files: {
		delete: op('files.delete'),
		download: op('files.download'),
		upload: op('files.upload'),
	},
	functions: {
		run: op('functions.run'),
	},
	optionSets: {
		get: op('optionSets.get'),
		list: op('optionSets.list'),
	},
	organization: {
		get: op('organization.get'),
		getVersion: op('organization.getVersion'),
	},
	records: {
		associate: op('records.associate'),
		create: op('records.create'),
		createMany: op('records.createMany'),
		delete: op('records.delete'),
		deleteMany: op('records.deleteMany'),
		disassociate: op('records.disassociate'),
		get: op('records.get'),
		list: op('records.list'),
		listChanges: op('records.listChanges'),
		listRelated: op('records.listRelated'),
		queryFetchXml: op('records.queryFetchXml'),
		update: op('records.update'),
		updateConsent: op('records.updateConsent'),
		updateMany: op('records.updateMany'),
		upsert: op('records.upsert'),
		upsertMany: op('records.upsertMany'),
	},
	relationships: {
		list: op('relationships.list'),
	},
	search: {
		autocomplete: op('search.autocomplete'),
		query: op('search.query'),
		suggest: op('search.suggest'),
	},
	tables: {
		countRows: op('tables.countRows'),
		get: op('tables.get'),
		list: op('tables.list'),
	},
	users: {
		getCurrent: op('users.getCurrent'),
	},
} as const;

const CONSENT_NOTE =
	'Setting an opt-out column (donotemail, donotbulkemail, donotphone, donotpostalmail, donotfax, donotsendmm, msdyn_gdproptout) to false is refused: that goes through records.updateConsent.';

const PROTECTED_NOTE =
	'Refuses the tables that hold users, security roles, teams, business units, workflows, webhooks and plug-in steps, connection references, environment variables, custom APIs and solutions (see the overview).';

export const microsoftdataverseEndpointMeta = {
	'actions.run': {
		riskLevel: 'destructive',
		description:
			"Run a Dataverse action (POST): a built-in message such as SendEmail, WinOpportunity, QualifyLead, Merge, GrantAccess, ExecuteWorkflow or CloseIncident, or a custom API. Unbound, bound to a table (`entitySet`) or bound to a row (`entitySet` + `id`). Actions can send email, share rows, start workflows and change many rows at once, so each run needs approval. Returns the action's documented response, or `{ success: true }` when it has none.",
	},
	'columns.list': {
		riskLevel: 'read',
		description:
			"List a table's columns (EntityDefinitions(LogicalName=…)/Attributes): logical and schema names, type, display name, required level and whether each can be set on create or update.",
	},
	'columns.listOptions': {
		riskLevel: 'read',
		description:
			"Read the values and labels of a choice, multi-select choice, status, state or Yes/No column (the column's OptionSet, and its global choice when it uses one). Use the numbers it returns when you filter or write the column.",
	},
	'files.delete': {
		riskLevel: 'destructive',
		description:
			"Delete the file or image stored in a row's file or image column (DELETE /<entitySet>(<id>)/<column>). The file can't be restored.",
	},
	'files.download': {
		riskLevel: 'read',
		description:
			"Download the file or image stored in a row's file or image column (GET /<entitySet>(<id>)/<column>/$value), in one request. Image columns return the 144 x 144 thumbnail unless `fullSize` is set and the column keeps full-size images.",
	},
	'files.upload': {
		riskLevel: 'destructive',
		description:
			"Upload a file (under 128 MB) to a row's file or image column in one request (PATCH with `application/octet-stream`, the name in `x-ms-file-name`). A file already in the column is replaced and can't be restored.",
	},
	'functions.run': {
		riskLevel: 'read',
		description:
			"Run a built-in Dataverse function (GET) that reads: RetrieveUserPrivileges, RetrieveRecordChangeHistory, RetrievePrincipalAccess, RetrieveTotalRecordCount, InitializeFrom and the like. Parameters go as aliases (`Name(Target=@Target)?@Target=…`). Refused: functions that return a key or an access link (RetrieveDataEncryptionKey, GetFileSasUrl, RetrieveSharedLinks, GetComponentManagedIdentityFIC), functions that change data (ResetInheritedAccess, CalculateRollupField, IncrementKnowledgeArticleViewCount) and custom APIs (publisher-prefixed names), which run the environment's own plug-in code.",
	},
	'optionSets.get': {
		riskLevel: 'read',
		description:
			'Get a global choice (GlobalOptionSetDefinitions(Name=…)) with its values and labels.',
	},
	'optionSets.list': {
		riskLevel: 'read',
		description:
			"List the environment's global choices (GlobalOptionSetDefinitions): name, type, display name.",
	},
	'organization.get': {
		riskLevel: 'read',
		description:
			'Get the environment (RetrieveCurrentOrganization): organization id, unique and friendly name, version, environment id, geo, state and its service endpoints.',
	},
	'organization.getVersion': {
		riskLevel: 'read',
		description:
			'Get the Dataverse version of the environment (RetrieveVersion).',
	},
	'records.associate': {
		riskLevel: 'write',
		description: `Link two rows through a collection-valued navigation property (POST /<entitySet>(<id>)/<navigationProperty>/$ref), for one-to-many and many-to-many relationships. ${PROTECTED_NOTE}`,
	},
	'records.create': {
		riskLevel: 'write',
		description: `Create a row in a table (POST /<entitySet>) and return it (\`Prefer: return=representation\`). Set lookups with \`<navigation property>@odata.bind\`. Duplicate detection runs only when \`detectDuplicates\` is set. ${PROTECTED_NOTE} ${CONSENT_NOTE}`,
	},
	'records.createMany': {
		riskLevel: 'write',
		description: `Create up to 1,000 rows of one table in one call (the CreateMultiple message), and return their ids. Not every standard table supports it; all elastic tables do. ${PROTECTED_NOTE} ${CONSENT_NOTE}`,
	},
	'records.delete': {
		riskLevel: 'destructive',
		description:
			"Delete a row by id or alternate key (DELETE /<entitySet>(<key>)). Related rows are deleted, unlinked or kept as each relationship's cascade setting says. Pass `etag` to delete only an unchanged row.",
	},
	'records.deleteMany': {
		riskLevel: 'destructive',
		description:
			'Delete up to 1,000 rows of an elastic table in one call (the DeleteMultiple message). Standard tables refuse it ("DeleteMultiple has not yet been implemented"); delete their rows one by one with records.delete.',
	},
	'records.disassociate': {
		riskLevel: 'write',
		description: `Remove a link between two rows (DELETE /<entitySet>(<id>)/<navigationProperty>(<relatedId>)/$ref), or clear a single-valued lookup (no \`relatedId\`). Neither row is deleted. ${PROTECTED_NOTE}`,
	},
	'records.get': {
		riskLevel: 'read',
		description:
			'Get one row by id or alternate key (GET /<entitySet>(<key>)), with `select` columns and `expand`ed related rows. Lookups come back as `_<column>_value` ids; `formattedValues` adds labels and display values.',
	},
	'records.list': {
		riskLevel: 'read',
		description:
			"Query a table's rows with OData (GET /<entitySet>): `select`, `filter`, `orderby`, `expand`, `top`, `count`, and `apply` for aggregates. Returns 100 rows a page unless `maxPageSize` or `top` says otherwise (Dataverse's own default is 5,000); pass `@odata.nextLink` back as `nextLink` for the next page.",
	},
	'records.listChanges': {
		riskLevel: 'read',
		description:
			'Read what changed in a table since the last call (`Prefer: odata.track-changes`). The first call returns every row and an `@odata.deltaLink`; calling with that `deltaLink` returns only rows created or changed since, and deleted rows as `{ "id", "reason": "deleted" }`. The table needs change tracking turned on (tables.get `ChangeTrackingEnabled`).',
	},
	'records.listRelated': {
		riskLevel: 'read',
		description:
			"List the rows linked to a row through a collection-valued navigation property (GET /<entitySet>(<key>)/<navigationProperty>): an account's contacts, a case's tasks. Pages like records.list.",
	},
	'records.queryFetchXml': {
		riskLevel: 'read',
		description:
			"Run a FetchXML query (GET /<entitySet>?fetchXml=…): joins (`link-entity`), aggregates and conditions OData can't express. Returns 5,000 rows at most per page; page with the `page` and `paging-cookie` attributes on `<fetch>`, using `@Microsoft.Dynamics.CRM.fetchxmlpagingcookie` from the previous answer.",
	},
	'records.update': {
		riskLevel: 'write',
		description: `Change columns of an existing row by id or alternate key (PATCH with \`If-Match: *\`, so a missing row is a 404, never created) and return the row. Pass \`etag\` to change it only if no one else did. ${PROTECTED_NOTE} ${CONSENT_NOTE}`,
	},
	'records.updateConsent': {
		riskLevel: 'destructive',
		description:
			"Change a person's opt-out columns on a row (contact, lead, account): donotemail, donotbulkemail, donotphone, donotpostalmail, donotfax, donotsendmm, msdyn_gdproptout. Setting one to false undoes the opt-out, so this needs approval; the other row writes refuse it. Returns the changed columns.",
	},
	'records.updateMany': {
		riskLevel: 'write',
		description: `Change up to 1,000 rows of one table in one call (the UpdateMultiple message); each row carries its key. ${PROTECTED_NOTE} ${CONSENT_NOTE}`,
	},
	'records.upsert': {
		riskLevel: 'write',
		description: `Create or change a row by id or alternate key (PATCH without \`If-Match\`): Dataverse changes the row if it exists and creates it if not. \`createOnly\` refuses an existing row. Returns the row. ${PROTECTED_NOTE} ${CONSENT_NOTE}`,
	},
	'records.upsertMany': {
		riskLevel: 'write',
		description: `Create or change up to 1,000 rows of one table in one call (the UpsertMultiple message), each identified by its primary or alternate key. ${PROTECTED_NOTE} ${CONSENT_NOTE}`,
	},
	'relationships.list': {
		riskLevel: 'read',
		description:
			"List a table's relationships: one-to-many, many-to-one or many-to-many, with the navigation property names that `expand`, records.listRelated and records.associate take.",
	},
	'search.autocomplete': {
		riskLevel: 'read',
		description:
			'Complete what a user is typing from Dataverse search (searchautocomplete). The environment needs Dataverse search turned on.',
	},
	'search.query': {
		riskLevel: 'read',
		description:
			'Search rows across tables with Dataverse search (searchquery): relevance-ranked results with highlights, facets and a count; simple or Lucene syntax. Returns 50 results unless `top` is set (100 at most); page with `skip`. The environment needs Dataverse search turned on, and only tables and columns configured for search are searched.',
	},
	'search.suggest': {
		riskLevel: 'read',
		description:
			'Suggest rows as a user types (searchsuggest, 3 characters or more): matching text and the row it came from. The environment needs Dataverse search turned on.',
	},
	'tables.countRows': {
		riskLevel: 'read',
		description:
			'Count the rows in one or more tables (RetrieveTotalRecordCount). The counts are a snapshot Dataverse takes once a day, not live.',
	},
	'tables.get': {
		riskLevel: 'read',
		description:
			"Get one table's definition (EntityDefinitions(LogicalName=…)): entity set name, primary id and name columns, type, change tracking, and optionally its columns and alternate keys.",
	},
	'tables.list': {
		riskLevel: 'read',
		description:
			"List the environment's tables (EntityDefinitions): logical, schema and entity set names, display name, primary id and name columns, whether custom, activity or elastic. Use it to find the `entitySet` the record operations take.",
	},
	'users.getCurrent': {
		riskLevel: 'read',
		description:
			'Get the signed-in user or application user (WhoAmI): user id, business unit id and organization id.',
	},
} as const satisfies RequiredPluginEndpointMeta<
	typeof microsoftdataverseEndpointsNested
>;

/**
 * `input` and `output` for each operation (each definition also carries how
 * its request is built; core reads only the two schemas).
 */
export const microsoftdataverseEndpointSchemas =
	dataverseOperations satisfies RequiredPluginEndpointSchemas<
		typeof microsoftdataverseEndpointsNested
	>;
