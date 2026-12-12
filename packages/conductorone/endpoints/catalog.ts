// Generated with endpoints/operation-types.ts from Conductorone's OpenAPI spec:
// one entry per operation in conductorone-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { conductoroneSchemaEntry } from './openapi-schema';
import { createConductoroneOperation as op } from './operations';

export const conductoroneEndpointsNested = {
	appUsers: {
		list: op('appUsers.list'),
		listAppUsersForUser: op('appUsers.listAppUsersForUser'),
		search: op('appUsers.search'),
		update: op('appUsers.update'),
	},
	apps: {
		create: op('apps.create'),
		delete: op('apps.delete'),
		get: op('apps.get'),
		list: op('apps.list'),
		search: op('apps.search'),
		update: op('apps.update'),
	},
	catalogs: {
		create: op('catalogs.create'),
		delete: op('catalogs.delete'),
		get: op('catalogs.get'),
		list: op('catalogs.list'),
		listAllEntitlementIdsPerApp: op('catalogs.listAllEntitlementIdsPerApp'),
		listEntitlementsForAccess: op('catalogs.listEntitlementsForAccess'),
		listEntitlementsPerCatalog: op('catalogs.listEntitlementsPerCatalog'),
		searchEntitlements: op('catalogs.searchEntitlements'),
		update: op('catalogs.update'),
	},
	entitlements: {
		create: op('entitlements.create'),
		delete: op('entitlements.delete'),
		get: op('entitlements.get'),
		list: op('entitlements.list'),
		listForAppResource: op('entitlements.listForAppResource'),
		listForAppUser: op('entitlements.listForAppUser'),
		search: op('entitlements.search'),
		searchAppEntitlementsForAppUser: op(
			'entitlements.searchAppEntitlementsForAppUser',
		),
		searchGrants: op('entitlements.searchGrants'),
		update: op('entitlements.update'),
	},
	resourceTypes: {
		create: op('resourceTypes.create'),
		delete: op('resourceTypes.delete'),
		get: op('resourceTypes.get'),
		list: op('resourceTypes.list'),
		update: op('resourceTypes.update'),
	},
	resources: {
		create: op('resources.create'),
		delete: op('resources.delete'),
		get: op('resources.get'),
		list: op('resources.list'),
		search: op('resources.search'),
		update: op('resources.update'),
	},
	systemLogs: {
		list: op('systemLogs.list'),
	},
	tasks: {
		get: op('tasks.get'),
		listAudits: op('tasks.listAudits'),
		search: op('tasks.search'),
	},
	users: {
		get: op('users.get'),
		getUserProfileTypes: op('users.getUserProfileTypes'),
		list: op('users.list'),
		search: op('users.search'),
	},
} as const;

export const conductoroneEndpointSchemas = {
	'appUsers.list': conductoroneSchemaEntry('appUsers.list'),
	'appUsers.listAppUsersForUser': conductoroneSchemaEntry(
		'appUsers.listAppUsersForUser',
	),
	'appUsers.search': conductoroneSchemaEntry('appUsers.search'),
	'appUsers.update': conductoroneSchemaEntry('appUsers.update'),
	'apps.create': conductoroneSchemaEntry('apps.create'),
	'apps.delete': conductoroneSchemaEntry('apps.delete'),
	'apps.get': conductoroneSchemaEntry('apps.get'),
	'apps.list': conductoroneSchemaEntry('apps.list'),
	'apps.search': conductoroneSchemaEntry('apps.search'),
	'apps.update': conductoroneSchemaEntry('apps.update'),
	'catalogs.create': conductoroneSchemaEntry('catalogs.create'),
	'catalogs.delete': conductoroneSchemaEntry('catalogs.delete'),
	'catalogs.get': conductoroneSchemaEntry('catalogs.get'),
	'catalogs.list': conductoroneSchemaEntry('catalogs.list'),
	'catalogs.listAllEntitlementIdsPerApp': conductoroneSchemaEntry(
		'catalogs.listAllEntitlementIdsPerApp',
	),
	'catalogs.listEntitlementsForAccess': conductoroneSchemaEntry(
		'catalogs.listEntitlementsForAccess',
	),
	'catalogs.listEntitlementsPerCatalog': conductoroneSchemaEntry(
		'catalogs.listEntitlementsPerCatalog',
	),
	'catalogs.searchEntitlements': conductoroneSchemaEntry(
		'catalogs.searchEntitlements',
	),
	'catalogs.update': conductoroneSchemaEntry('catalogs.update'),
	'entitlements.create': conductoroneSchemaEntry('entitlements.create'),
	'entitlements.delete': conductoroneSchemaEntry('entitlements.delete'),
	'entitlements.get': conductoroneSchemaEntry('entitlements.get'),
	'entitlements.list': conductoroneSchemaEntry('entitlements.list'),
	'entitlements.listForAppResource': conductoroneSchemaEntry(
		'entitlements.listForAppResource',
	),
	'entitlements.listForAppUser': conductoroneSchemaEntry(
		'entitlements.listForAppUser',
	),
	'entitlements.search': conductoroneSchemaEntry('entitlements.search'),
	'entitlements.searchAppEntitlementsForAppUser': conductoroneSchemaEntry(
		'entitlements.searchAppEntitlementsForAppUser',
	),
	'entitlements.searchGrants': conductoroneSchemaEntry(
		'entitlements.searchGrants',
	),
	'entitlements.update': conductoroneSchemaEntry('entitlements.update'),
	'resourceTypes.create': conductoroneSchemaEntry('resourceTypes.create'),
	'resourceTypes.delete': conductoroneSchemaEntry('resourceTypes.delete'),
	'resourceTypes.get': conductoroneSchemaEntry('resourceTypes.get'),
	'resourceTypes.list': conductoroneSchemaEntry('resourceTypes.list'),
	'resourceTypes.update': conductoroneSchemaEntry('resourceTypes.update'),
	'resources.create': conductoroneSchemaEntry('resources.create'),
	'resources.delete': conductoroneSchemaEntry('resources.delete'),
	'resources.get': conductoroneSchemaEntry('resources.get'),
	'resources.list': conductoroneSchemaEntry('resources.list'),
	'resources.search': conductoroneSchemaEntry('resources.search'),
	'resources.update': conductoroneSchemaEntry('resources.update'),
	'systemLogs.list': conductoroneSchemaEntry('systemLogs.list'),
	'tasks.get': conductoroneSchemaEntry('tasks.get'),
	'tasks.listAudits': conductoroneSchemaEntry('tasks.listAudits'),
	'tasks.search': conductoroneSchemaEntry('tasks.search'),
	'users.get': conductoroneSchemaEntry('users.get'),
	'users.getUserProfileTypes': conductoroneSchemaEntry(
		'users.getUserProfileTypes',
	),
	'users.list': conductoroneSchemaEntry('users.list'),
	'users.search': conductoroneSchemaEntry('users.search'),
} satisfies RequiredPluginEndpointSchemas<typeof conductoroneEndpointsNested>;

export const conductoroneEndpointMeta = {
	'appUsers.list': {
		riskLevel: 'read',
		description:
			'List app user accounts within a specific app, with pagination support.',
	},
	'appUsers.listAppUsersForUser': {
		riskLevel: 'read',
		description:
			'List app user accounts within a specific app that are correlated to a given C1 user.',
	},
	'appUsers.search': {
		riskLevel: 'read',
		description:
			'Search app users based on filters specified in the request body.',
	},
	'appUsers.update': {
		riskLevel: 'destructive',
		description:
			'Update an app user by ID. Only the fields specified in the update mask are updated. Currently, only the appUserType, and identityUserId fields can be updated.',
	},
	'apps.create': {
		riskLevel: 'destructive',
		description: 'Create a new manual app without a connector.',
	},
	'apps.delete': {
		riskLevel: 'destructive',
		description:
			'Delete an app. Empty response body. Status code indicates success.',
	},
	'apps.get': {
		riskLevel: 'read',
		description:
			'Get an app by ID. The GetAppResponse message contains the details of the requested app in the app field.',
	},
	'apps.list': {
		riskLevel: 'read',
		description:
			'List all apps. The ListAppsResponse message contains a list of results and a nextPageToken if applicable.',
	},
	'apps.search': {
		riskLevel: 'read',
		description: 'Search apps based on filters specified in the request body.',
	},
	'apps.update': {
		riskLevel: 'destructive',
		description:
			'Update an existing app. Returns NOT_FOUND if the app has been deleted.',
	},
	'catalogs.create': {
		riskLevel: 'destructive',
		description: 'Creates a new request catalog.',
	},
	'catalogs.delete': {
		riskLevel: 'destructive',
		description:
			'Delete a catalog. Empty response with a status code indicating success.',
	},
	'catalogs.get': {
		riskLevel: 'read',
		description:
			'Get a catalog. The request catalog management service get response returns a request catalog view with the expanded items in the expanded array indicated by the expand mask in the request.',
	},
	'catalogs.list': {
		riskLevel: 'read',
		description: 'Get a list of request catalogs.',
	},
	'catalogs.listAllEntitlementIdsPerApp': {
		riskLevel: 'read',
		description:
			'List all requestable entitlement IDs in a catalog without pagination.',
	},
	'catalogs.listEntitlementsForAccess': {
		riskLevel: 'read',
		description:
			'List visibility bindings (access entitlements) for a catalog.',
	},
	'catalogs.listEntitlementsPerCatalog': {
		riskLevel: 'read',
		description: 'List entitlements in a catalog that are requestable.',
	},
	'catalogs.searchEntitlements': {
		riskLevel: 'read',
		description:
			'Search entitlements available to the signed-in user through access profiles, ordered by application ID and entitlement ID. Results are paginated; continue with next_page_token even when a page is short or empty. Set expand_mask to only the related objects you need.',
	},
	'catalogs.update': {
		riskLevel: 'destructive',
		description:
			'Update a catalog. The request catalog management service get response returns a request catalog view with the expanded items in the expanded array indicated by the expand mask in the request.',
	},
	'entitlements.create': {
		riskLevel: 'destructive',
		description:
			'Create a new app entitlement for an app. This is used to define a custom permission, group, or role within the app.',
	},
	'entitlements.delete': {
		riskLevel: 'destructive',
		description:
			'Delete an app entitlement by ID. Returns 404 Not Found when the app has no entitlement with that ID. Deleting an entitlement that is already deleted succeeds and changes nothing.',
	},
	'entitlements.get': {
		riskLevel: 'read',
		description: 'Get an app entitlement by ID.',
	},
	'entitlements.list': {
		riskLevel: 'read',
		description:
			'List app entitlements associated with an app. Query parameters are accepted in snake_case (page_size, page_token, app_user_id) and, as a compatibility shim, their camelCase equivalents (pageSize, pageToken, appUserId).',
	},
	'entitlements.listForAppResource': {
		riskLevel: 'read',
		description: 'List app entitlements associated with an app resource.',
	},
	'entitlements.listForAppUser': {
		riskLevel: 'read',
		description: 'List app entitlements associated with an app user.',
	},
	'entitlements.search': {
		riskLevel: 'read',
		description:
			'Search app entitlements based on filters specified in the request body. Each AppEntitlementView row is large — request a small page_size (≤10) and set expand_mask to only the paths you need; broad expansion inlines whole related objects and bloats the response.',
	},
	'entitlements.searchAppEntitlementsForAppUser': {
		riskLevel: 'read',
		description:
			'Search for app entitlements associated with a specific app user, with optional resource type trait filtering. Each AppEntitlementView row is large — request a small page_size (≤10) and set expand_mask to only the paths you need; broad expansion inlines whole related objects and bloats the response.',
	},
	'entitlements.searchGrants': {
		riskLevel: 'read',
		description:
			'Search grants (user-to-entitlement bindings) across apps, with filters for app, user, resource type, and entitlement. Rows are heavy (each binding carries a full entitlement + user view) — request a small page_size (≤10) and set expand_mask to only the paths you need; broad expansion inlines whole related objects and bloats the response.',
	},
	'entitlements.update': {
		riskLevel: 'destructive',
		description:
			'Update an app entitlement by ID. Returns NOT_FOUND if the entitlement has been deleted.',
	},
	'resourceTypes.create': {
		riskLevel: 'destructive',
		description:
			'Create a manually managed resource type that classifies resources within an app.',
	},
	'resourceTypes.delete': {
		riskLevel: 'destructive',
		description:
			'Delete a manually managed resource type and all its associated resources from an app.',
	},
	'resourceTypes.get': {
		riskLevel: 'read',
		description: 'Get an app resource type.',
	},
	'resourceTypes.list': {
		riskLevel: 'read',
		description: 'List app resource types.',
	},
	'resourceTypes.update': {
		riskLevel: 'destructive',
		description:
			"Update a manually managed resource type's fields. Only the fields specified in the update mask are modified.",
	},
	'resources.create': {
		riskLevel: 'destructive',
		description:
			'Create a manually managed app resource tracked directly by ConductorOne under an existing resource type.',
	},
	'resources.delete': {
		riskLevel: 'destructive',
		description:
			'Delete a manually managed app resource and its associated entitlements from an app.',
	},
	'resources.get': {
		riskLevel: 'read',
		description:
			'Retrieve a single app resource by its app, resource type, and resource ID.',
	},
	'resources.list': {
		riskLevel: 'read',
		description:
			'List app resources for a given app and optionally filter by resource type.',
	},
	'resources.search': {
		riskLevel: 'read',
		description:
			'Search app resources based on filters specified in the request body.',
	},
	'resources.update': {
		riskLevel: 'destructive',
		description:
			"Update an app resource's fields. Only the fields specified in the update mask are modified.",
	},
	'systemLogs.list': {
		riskLevel: 'read',
		description:
			'ListEvents pulls Events from the ConductorOne system. This endpoint should be used to synchronize the system log events to external systems. Events are ordered by event ID and may be replayed; consumers should deduplicate by event ID. Events that arrive after the visibility horizon and behind a saved cursor can be missed. To synchronize events, send each next_page_token as page_token until next_page_token is empty. When polling_checkpoint is present, save the latest value after processing the response and send it as page_token on the next poll. The checkpoint may be returned even when the list is empty. For ongoing polling, omit until and until_event_uid; a checkpoint from a bounded traversal retains its original bounds. Checkpoint availability depends on the system log reader enabled for the tenant; clients should continue to support responses without a checkpoint.',
	},
	'tasks.get': {
		riskLevel: 'read',
		description:
			'Get a task by ID The TaskServiceGetResponse returns a task view which has a task including JSONPATHs to the expanded items in the expanded array.',
	},
	'tasks.listAudits': {
		riskLevel: 'read',
		description: 'List audit trail events for a task.',
	},
	'tasks.search': {
		riskLevel: 'read',
		description:
			'Search tasks based on filters specified in the request body. Each TaskView row is large — request a small page_size (≤10) and set expand_mask to only the paths you need; broad expansion inlines whole related objects (app, entitlement, user, policy) and bloats the response.',
	},
	'users.get': {
		riskLevel: 'read',
		description:
			'Get a user by ID. The UserServiceGetResponse returns a user view which has a user including JSONPATHs to the expanded items in the expanded array.',
	},
	'users.getUserProfileTypes': {
		riskLevel: 'read',
		description:
			'Retrieve the profile types associated with a user across their connected apps.',
	},
	'users.list': {
		riskLevel: 'read',
		description:
			'List users. The UserServiceListResponse message contains a list of results and a nextPageToken if applicable.',
	},
	'users.search': {
		riskLevel: 'read',
		description: 'Search users based on filters specified in the request body.',
	},
} as const satisfies RequiredPluginEndpointMeta<
	typeof conductoroneEndpointsNested
>;
