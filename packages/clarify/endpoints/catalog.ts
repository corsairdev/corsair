// Generated with endpoints/operation-types.ts from Clarify's OpenAPI spec:
// one entry per operation in clarify-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { clarifySchemaEntry } from './openapi-schema';
import { createClarifyOperation as op } from './operations';

export const clarifyEndpointsNested = {
	activities: {
		list: op('activities.list'),
	},
	campaigns: {
		listRecipients: op('campaigns.listRecipients'),
	},
	comments: {
		create: op('comments.create'),
		delete: op('comments.delete'),
		get: op('comments.get'),
		update: op('comments.update'),
	},
	credits: {
		getStats: op('credits.getStats'),
		listPeriods: op('credits.listPeriods'),
		listUsage: op('credits.listUsage'),
	},
	layouts: {
		get: op('layouts.get'),
		reset: op('layouts.reset'),
		update: op('layouts.update'),
	},
	lists: {
		create: op('lists.create'),
		delete: op('lists.delete'),
		exportRows: op('lists.exportRows'),
		get: op('lists.get'),
		list: op('lists.list'),
		listWorkspace: op('lists.listWorkspace'),
		publish: op('lists.publish'),
		unpublish: op('lists.unpublish'),
		versions: {
			apply: op('lists.versions.apply'),
			create: op('lists.versions.create'),
			get: op('lists.versions.get'),
			update: op('lists.versions.update'),
		},
	},
	query: {
		run: op('query.run'),
	},
	records: {
		autofill: op('records.autofill'),
		create: op('records.create'),
		createMany: op('records.createMany'),
		delete: op('records.delete'),
		deleteMany: op('records.deleteMany'),
		get: op('records.get'),
		merge: op('records.merge'),
		relationships: {
			delete: op('records.relationships.delete'),
			get: op('records.relationships.get'),
			update: op('records.relationships.update'),
		},
		update: op('records.update'),
		updateMany: op('records.updateMany'),
	},
	resources: {
		create: op('resources.create'),
		get: op('resources.get'),
		list: op('resources.list'),
		listDeleted: op('resources.listDeleted'),
		listFromList: op('resources.listFromList'),
	},
	schemas: {
		createFields: op('schemas.createFields'),
		createObject: op('schemas.createObject'),
		deleteObject: op('schemas.deleteObject'),
		getObject: op('schemas.getObject'),
		getObjectRules: op('schemas.getObjectRules'),
		list: op('schemas.list'),
		listActivities: op('schemas.listActivities'),
		listObjects: op('schemas.listObjects'),
	},
	tasks: {
		getStatus: op('tasks.getStatus'),
	},
	users: {
		get: op('users.get'),
		getCurrent: op('users.getCurrent'),
		list: op('users.list'),
	},
	workspaces: {
		get: op('workspaces.get'),
		list: op('workspaces.list'),
	},
} as const;

export const clarifyEndpointSchemas = {
	'activities.list': clarifySchemaEntry('activities.list'),
	'campaigns.listRecipients': clarifySchemaEntry('campaigns.listRecipients'),
	'comments.create': clarifySchemaEntry('comments.create'),
	'comments.delete': clarifySchemaEntry('comments.delete'),
	'comments.get': clarifySchemaEntry('comments.get'),
	'comments.update': clarifySchemaEntry('comments.update'),
	'credits.getStats': clarifySchemaEntry('credits.getStats'),
	'credits.listPeriods': clarifySchemaEntry('credits.listPeriods'),
	'credits.listUsage': clarifySchemaEntry('credits.listUsage'),
	'layouts.get': clarifySchemaEntry('layouts.get'),
	'layouts.reset': clarifySchemaEntry('layouts.reset'),
	'layouts.update': clarifySchemaEntry('layouts.update'),
	'lists.create': clarifySchemaEntry('lists.create'),
	'lists.delete': clarifySchemaEntry('lists.delete'),
	'lists.exportRows': clarifySchemaEntry('lists.exportRows'),
	'lists.get': clarifySchemaEntry('lists.get'),
	'lists.list': clarifySchemaEntry('lists.list'),
	'lists.listWorkspace': clarifySchemaEntry('lists.listWorkspace'),
	'lists.publish': clarifySchemaEntry('lists.publish'),
	'lists.unpublish': clarifySchemaEntry('lists.unpublish'),
	'lists.versions.apply': clarifySchemaEntry('lists.versions.apply'),
	'lists.versions.create': clarifySchemaEntry('lists.versions.create'),
	'lists.versions.get': clarifySchemaEntry('lists.versions.get'),
	'lists.versions.update': clarifySchemaEntry('lists.versions.update'),
	'query.run': clarifySchemaEntry('query.run'),
	'records.autofill': clarifySchemaEntry('records.autofill'),
	'records.create': clarifySchemaEntry('records.create'),
	'records.createMany': clarifySchemaEntry('records.createMany'),
	'records.delete': clarifySchemaEntry('records.delete'),
	'records.deleteMany': clarifySchemaEntry('records.deleteMany'),
	'records.get': clarifySchemaEntry('records.get'),
	'records.merge': clarifySchemaEntry('records.merge'),
	'records.relationships.delete': clarifySchemaEntry(
		'records.relationships.delete',
	),
	'records.relationships.get': clarifySchemaEntry('records.relationships.get'),
	'records.relationships.update': clarifySchemaEntry(
		'records.relationships.update',
	),
	'records.update': clarifySchemaEntry('records.update'),
	'records.updateMany': clarifySchemaEntry('records.updateMany'),
	'resources.create': clarifySchemaEntry('resources.create'),
	'resources.get': clarifySchemaEntry('resources.get'),
	'resources.list': clarifySchemaEntry('resources.list'),
	'resources.listDeleted': clarifySchemaEntry('resources.listDeleted'),
	'resources.listFromList': clarifySchemaEntry('resources.listFromList'),
	'schemas.createFields': clarifySchemaEntry('schemas.createFields'),
	'schemas.createObject': clarifySchemaEntry('schemas.createObject'),
	'schemas.deleteObject': clarifySchemaEntry('schemas.deleteObject'),
	'schemas.getObject': clarifySchemaEntry('schemas.getObject'),
	'schemas.getObjectRules': clarifySchemaEntry('schemas.getObjectRules'),
	'schemas.list': clarifySchemaEntry('schemas.list'),
	'schemas.listActivities': clarifySchemaEntry('schemas.listActivities'),
	'schemas.listObjects': clarifySchemaEntry('schemas.listObjects'),
	'tasks.getStatus': clarifySchemaEntry('tasks.getStatus'),
	'users.get': clarifySchemaEntry('users.get'),
	'users.getCurrent': clarifySchemaEntry('users.getCurrent'),
	'users.list': clarifySchemaEntry('users.list'),
	'workspaces.get': clarifySchemaEntry('workspaces.get'),
	'workspaces.list': clarifySchemaEntry('workspaces.list'),
} satisfies RequiredPluginEndpointSchemas<typeof clarifyEndpointsNested>;

export const clarifyEndpointMeta = {
	'activities.list': {
		riskLevel: 'read',
		description:
			'Returns the activity feed for a record: one `activity_event` resource per change event, newest first. Each page covers at most 90 days back from the cursor, or from the record’s latest activity on the first page, and holds at most `page[limit]` events. A page can hold fewer events, even none, while `links.next` is set, so read the decoded `page[cursor]` query parameter from `links.next` for the next call. Stop when `links.next` is `null`. Events that share an `aggKey` and are adjacent can be shown as one activity.',
	},
	'campaigns.listRecipients': {
		riskLevel: 'read',
		description:
			'Returns the people enrolled in a campaign as an offset-paginated JSON:API collection, each with their per-recipient engagement: whether they opened, clicked, replied, or unsubscribed, and when each last happened. Filter by engagement with `filter[event]` (for example `filter[event]=clicked` to build a retargeting audience), by delivery state with `filter[status]`, by why a failed run ended with `filter[exit_reason]`, or by name/email with `filter[q]`. Recipients are collapsed to one row per person, preferring their active run.',
	},
	'comments.create': {
		riskLevel: 'write',
		description:
			'Creates a comment on a record. The comment body is rich text, and `owner_id` plus `entity` identify the record it is attached to. A comment on a meeting can point at a moment of one of its recordings with `meeting_recording_id` and `start_time_ms`, or at a range by adding `end_time_ms`. Returns the created comment row.',
	},
	'comments.delete': {
		riskLevel: 'destructive',
		description:
			'Permanently deletes a comment. A comment can be deleted by its author, by an admin, or by the owner of the agent that posted it. Returns the deleted comment. This cannot be undone.',
	},
	'comments.get': {
		riskLevel: 'read',
		description: 'Returns a single comment by its ID.',
	},
	'comments.update': {
		riskLevel: 'write',
		description:
			'Replaces the body of an existing comment. Only the comment’s author may edit it. Returns the updated comment.',
	},
	'credits.getStats': {
		riskLevel: 'read',
		description:
			'Returns the credits included, spent, and remaining in the current billing period, with the overage settings and spend. The member spend limit fields describe the calling user. For an API key with no user, `userSpend` is 0 and `seatLimit` is null.',
	},
	'credits.listPeriods': {
		riskLevel: 'read',
		description:
			'Returns the total credits spent in each recent billing period, newest first. The first entry is the current billing period and older entries are monthly. Periods before the workspace was created are left out.',
	},
	'credits.listUsage': {
		riskLevel: 'read',
		description:
			'Returns the credits the workspace spent on each UTC day, split by feature. Without a date range, the last 28 days are returned. Days with no spend are left out. Results can be up to 5 minutes old. The splits by source and by member are returned only to a caller who can manage billing. API keys never receive them.',
	},
	'layouts.get': {
		riskLevel: 'read',
		description:
			'Returns a single layout by its ID. A layout defines the UI structure - navigation, record page regions - rendered for the workspace. An unknown list entity in the layout returns 404. For `app-navigation`, `scope=user` returns what the signed-in user sees: the workspace layout with their own hidden and reordered items applied, flagged-off links removed, and objects hidden from navigation dropped. `scope=user` on another layout, or without a signed-in user, returns 400.',
	},
	'layouts.reset': {
		riskLevel: 'destructive',
		description:
			'Restores the layout to its default `tree` and returns the resulting layout. Requires a workspace admin, except `app-navigation` with `scope=user`, which any member may call to drop their own navigation changes and returns what they see. An unknown list entity returns 404 and a concurrent edit returns 409. For `app-navigation`, an unchanged tree is not rewritten.',
	},
	'layouts.update': {
		riskLevel: 'write',
		description:
			"Replaces the layout's `tree` and returns the updated layout. For list layouts (`list__<entity>`), folder names are trimmed of edge whitespace and zero-width characters, 1 to 100 characters, and unique ignoring case, a list sits in at most one folder, and each newly linked list must be a published dynamic list of that entity. Violations already in the stored tree do not block an edit, but new ones return 400, an unknown entity returns 404, and a concurrent edit returns 409. For `app-navigation`, a newly added unknown object returns 400, a newly added object hidden from navigation returns 400 `object_hidden_in_navigation`, and an unchanged tree is not rewritten.",
	},
	'lists.create': {
		riskLevel: 'write',
		description:
			'Creates a list on the given object type. A `dynamic` list derives its membership from the SQL `query`; a `static` list starts empty. Returns the created list.',
	},
	'lists.delete': {
		riskLevel: 'destructive',
		description:
			'Permanently deletes a list. The object’s default list and the last remaining list on an object cannot be deleted. This cannot be undone.',
	},
	'lists.exportRows': {
		riskLevel: 'read',
		description:
			'Streams the rows of a list as a `text/csv` file download. The first row is a header of field names. Pass a `sql` statement in the body to export a custom query instead of the list’s own rows.',
	},
	'lists.get': {
		riskLevel: 'read',
		description: 'Returns a single list by ID as a JSON:API resource.',
	},
	'lists.list': {
		riskLevel: 'read',
		description:
			'Returns the lists defined on an object type as a paginated JSON:API collection. Dynamic lists are excluded unless you pass a matching `filter`.',
	},
	'lists.listWorkspace': {
		riskLevel: 'read',
		description:
			'Returns every list across all object types in the workspace as a paginated JSON:API collection. Filter by object type with `filter[entity]`. Dynamic lists are excluded unless you pass a matching `filter`.',
	},
	'lists.publish': {
		riskLevel: 'destructive',
		description:
			'Publishes a draft list, making it visible to its audience. Returns the updated list.',
	},
	'lists.unpublish': {
		riskLevel: 'destructive',
		description:
			'Reverts a published list to draft state. Returns the updated list.',
	},
	'lists.versions.apply': {
		riskLevel: 'destructive',
		description:
			'Copies the version’s query, layout, and options onto the list and records it as the applied version. Publishes the list too unless `publish` is `false`. Returns the updated list.',
	},
	'lists.versions.create': {
		riskLevel: 'write',
		description:
			'Creates a draft version of a list with its own query, layout, and options. The list itself does not change until the version is applied. Returns the created version.',
	},
	'lists.versions.get': {
		riskLevel: 'read',
		description:
			'Returns a draft version of a list by ID as a JSON:API resource. A version holds a query, layout, and options that can later be applied to the list.',
	},
	'lists.versions.update': {
		riskLevel: 'write',
		description:
			'Applies a partial update to a list version: only the fields present in the body are changed. The list itself does not change until the version is applied. Returns the updated version.',
	},
	'query.run': {
		riskLevel: 'read',
		description:
			'Runs a read-only SQL query over the workspace’s records with the caller’s record access applied, and returns the rows as JSON with offset pagination in `links` and `meta`. A `LIMIT` or `OFFSET` in the SQL bounds the whole result, and `page[offset]` and `page[limit]` (up to 500) page within it. Each page reruns the query, so add an `ORDER BY` for stable pages. 64-bit integers, such as `COUNT(*)`, come back as strings to keep their precision.',
	},
	'records.autofill': {
		riskLevel: 'destructive',
		description:
			"Fills fields on records by running each field's autofill: enrichment, AI or a formula. Pick records by `record_ids` and fields by `fields` (all autofill fields when left out). Fills run in the background and write to the records. Set `max_credits` to cap what AI fields may spend. Provide a budget cap for the operation.",
	},
	'records.create': {
		riskLevel: 'destructive',
		description:
			'Creates a record of the given object type. Pass `match_on` with the name of a unique field to upsert: when an incoming value matches exactly one existing record, that record is updated instead of a new one being created. Set `meta.autofill` to choose which enrichment, AI and formula fills this write starts: `false` for none, a list of the types to start, or a map of field names to hold back. Set `meta.triggers` to `false` to start no workflows or agents from this write. Any other `meta` key names a field and its write rule, such as `"domains": { "collection": "append" }` to add to a list the write would otherwise replace. Calls default to disabling autofill and workflow triggers. Set the meta options explicitly to opt in.',
	},
	'records.createMany': {
		riskLevel: 'destructive',
		description:
			'Creates multiple records of the given object type in one request. The request is validated as a whole: if any record fails validation, none are created. Pass `match_on` with the name of a unique field to upsert matching records instead of creating duplicates. The response lists one record per input, in input order. Set `meta.autofill` to choose which enrichment, AI and formula fills this write starts: `false` for none, a list of the types to start, or a map of field names to hold back. Set `meta.triggers` to `false` to start no workflows or agents from this write. Any other `meta` key names a field and its write rule, such as `"domains": { "collection": "append" }` to add to a list the write would otherwise replace. Calls default to disabling autofill and workflow triggers. Set the meta options explicitly to opt in.',
	},
	'records.delete': {
		riskLevel: 'destructive',
		description: 'Permanently deletes a record. This cannot be undone.',
	},
	'records.deleteMany': {
		riskLevel: 'destructive',
		description:
			'Permanently deletes the records listed in `items`. This cannot be undone.',
	},
	'records.get': {
		riskLevel: 'read',
		description:
			'Returns a single record as a JSON:API resource. Use `include` to embed related records under `relationships`.',
	},
	'records.merge': {
		riskLevel: 'destructive',
		description:
			'Merges the source records listed in `sources` into the target record. Field values and relationships are combined onto the target, and the source records are deleted. This cannot be undone.',
	},
	'records.relationships.delete': {
		riskLevel: 'destructive',
		description:
			'Removes the links to the records in `data` from the given relationship. The records themselves are not deleted.',
	},
	'records.relationships.get': {
		riskLevel: 'read',
		description:
			'Returns one page of the records linked to a record through the given relationship, e.g. the deals related to a person. Page with `page[offset]` and `page[limit]`; the response carries `links` and `meta.total_records`.',
	},
	'records.relationships.update': {
		riskLevel: 'destructive',
		description:
			'Replaces the linked records for to-one and many-to-many relationships with the records in `data`: links not listed are removed. For one-to-many relationships the listed records are linked additively; pass `id: null` to unlink every related record first.',
	},
	'records.update': {
		riskLevel: 'destructive',
		description:
			'Applies a partial update to a record: only the fields present in `attributes` are changed, all other fields keep their current values. Set `meta.autofill` to choose which enrichment, AI and formula fills this write starts: `false` for none, a list of the types to start, or a map of field names to hold back. Set `meta.triggers` to `false` to start no workflows or agents from this write. Calls default to disabling autofill and workflow triggers. Set the meta options explicitly to opt in.',
	},
	'records.updateMany': {
		riskLevel: 'destructive',
		description:
			'Applies partial updates to multiple records in one request. Each entry names the record by `id` and lists only the fields to change. Set `meta.autofill` to choose which enrichment, AI and formula fills this write starts: `false` for none, a list of the types to start, or a map of field names to hold back. Set `meta.triggers` to `false` to start no workflows or agents from this write. Calls default to disabling autofill and workflow triggers. Set the meta options explicitly to opt in.',
	},
	'resources.create': {
		riskLevel: 'destructive',
		description:
			'Creates a resource of the given object type. The `type` in the body must match the `object` path parameter. Returns the created resource as a JSON:API document.',
	},
	'resources.get': {
		riskLevel: 'read',
		description:
			'Returns a single resource as a JSON:API document. Use `include` to embed related resources under `relationships` and return them in `included`.',
	},
	'resources.list': {
		riskLevel: 'read',
		description:
			'Returns a paginated JSON:API collection of an object’s resources. Use `include` to embed related resources and `filter` to narrow results by field: a bare value is an exact match, including on collection fields (`filter[email_addresses]=jane@acme.com`); shorthand operators are parsed from the value (`filter[status]=active,pending`, `filter[amount]=>100`, `filter[name]=*Smith*`, `filter[assigned]=null`), or name them explicitly (`filter[start][Is on or after]=2025-01-01`, `filter[domains][Contains]=acme`). To filter on a relationship field, include that relationship: `filter[author.name]=John&include=author`. After the first page, `meta.total_records` and `meta.total_pages` can be up to a minute old, so follow `links.next` to page.',
	},
	'resources.listDeleted': {
		riskLevel: 'read',
		description:
			'Returns a paginated JSON:API collection of the object’s recently deleted records, newest deletion first. Each resource’s `attributes` are the record’s field values as they stood at the moment of deletion, plus `_deleted_at`. Deletions older than 30 days are not returned. A record the caller could not read while it existed is not returned either. Poll incrementally with `filter[_deleted_at][Greater than]=1787273241` (epoch seconds) to read only what was deleted since your last call; `Less than` walks backwards into older deletions instead. Unlike `/resources`, this endpoint accepts neither `include` — `included` is always empty — nor `sortOrder`.',
	},
	'resources.listFromList': {
		riskLevel: 'read',
		description:
			'Returns a paginated JSON:API collection of the resources that belong to a specific list, applying the list’s membership on top of any `filter` you pass. Use `include` to embed related resources. After the first page, `meta.total_records` and `meta.total_pages` can be up to a minute old, so follow `links.next` to page.',
	},
	'schemas.createFields': {
		riskLevel: 'write',
		description:
			'Adds one or more fields to an object type in one change. The body maps each new field slug to its JSON Schema property document. A select option without an `id` gets one, and a field with `xClarifyEnumMetadata` and no `enum` gets `enum` derived from the option keys. A multi-select is always stored with `items` in `required` and with `additionalProperties: false`. A relationship field declares `xClarifyRelationship` with `kind`, `entity`, and `field`, and names its counterpart with `counterpart.title`: the counterpart is created on the related object at the slug `field` names. A slug that already exists, archived or not, on this object or as a counterpart, returns 409, and this endpoint never overwrites. The response holds the created fields of this object as `GET /workspaces/{workspace}/schemas/objects/{object}` returns them, keyed by slug.',
	},
	'schemas.createObject': {
		riskLevel: 'write',
		description:
			'Creates a new custom object type in the workspace and returns its generated JSON Schema. The name is normalized to a `c_`-prefixed identifier (for example "Sales Order" becomes `c_sales_order`). The new object is also added to the end of the workspace sidebar navigation.',
	},
	'schemas.deleteObject': {
		riskLevel: 'destructive',
		description:
			"Deletes a custom object type and all of its records. The deletion runs asynchronously: the response returns a task you can poll to track progress. A workspace's schema changes run one at a time, so a schema change task may wait for an earlier one. Wait for it to finish before sending a change that depends on it. Only custom (`c_*`) objects can be deleted. This cannot be undone.",
	},
	'schemas.getObject': {
		riskLevel: 'read',
		description:
			'Returns one object type as a JSON:API resource, the same item `GET /workspaces/{workspace}/schemas` lists for it. It is the document `PATCH /workspaces/{workspace}/schemas/objects/{object}` accepts: send back the parts you change.',
	},
	'schemas.getObjectRules': {
		riskLevel: 'read',
		description:
			'Returns the conditional-required rules of an object type as a JSON:API resource. Each key of `attributes` is a rule id and each value is the rule without its id.',
	},
	'schemas.list': {
		riskLevel: 'read',
		description:
			'Returns every object schema in the workspace as a cursor-paginated list of JSON:API resources. Each resource holds the full JSON Schema for one object type, including its fields, relationships, and presentation metadata.',
	},
	'schemas.listActivities': {
		riskLevel: 'read',
		description:
			'Returns the history of schema changes for an object type as a paginated list of activities. Each activity groups the change events for one modification, such as adding or editing a field.',
	},
	'schemas.listObjects': {
		riskLevel: 'read',
		description:
			'Returns every object type in the workspace as a JSON:API list, in one page. Each item is the object exactly as `GET /workspaces/{workspace}/schemas/objects/{object}` returns it: the document `PATCH /workspaces/{workspace}/schemas/objects/{object}` patches over. Unlike `GET /workspaces/{workspace}/schemas`, it leaves out the shared `core` base definitions.',
	},
	'tasks.getStatus': {
		riskLevel: 'read',
		description:
			'Returns one background task as a JSON:API resource, such as the schema change a `202 Accepted` response started. Poll it until `completed_at` or `failed_at` is set; a failed task carries an `error_code`. Only the user or API key a task belongs to can read it.',
	},
	'users.get': {
		riskLevel: 'read',
		description:
			'Returns a single workspace user as a JSON:API resource, including their roles and the time they were last active.',
	},
	'users.getCurrent': {
		riskLevel: 'read',
		description:
			'Returns the user the request authenticates as, in the same JSON:API shape as getting a user by ID. A workspace API key that is not bound to a person has no current user.',
	},
	'users.list': {
		riskLevel: 'read',
		description:
			'Returns the workspace’s users as a paginated JSON:API list. Each user includes their roles.',
	},
	'workspaces.get': {
		riskLevel: 'read',
		description:
			'Returns a single workspace as a JSON:API resource, including the WorkOS organization ID used to mint an access token for it.',
	},
	'workspaces.list': {
		riskLevel: 'read',
		description:
			'Returns every workspace the signed-in user belongs to as a JSON:API list with `links` and `meta`, in one page. Requires a user access token sent as `Authorization: Bearer <token>`; an API key gets 401 because it belongs to one workspace.',
	},
} as const satisfies RequiredPluginEndpointMeta<typeof clarifyEndpointsNested>;
