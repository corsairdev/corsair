import { z } from 'zod';

// z.json() stands where the reference gives no shape, or where people choose the
// names of the fields themselves.

// IDs appear as numbers in some replies and as text in others. Take either.
const identifier = z.union([z.number(), z.string().min(1)]);
// The same in replies, where an empty text means that there is none.
const reference = z.union([z.number(), z.string()]);
// One part of a path. Anything that could lead to another route is refused, also
// when it is encoded already. The client encodes the rest once.
const segment = identifier.refine(
	(v) =>
		!/^\.{1,2}$/.test(String(v)) && !/[\\/%?#\s\x00-\x1f\x7f]/.test(String(v)),
);
// Amounts and counts come back as numbers or as decimal text.
const numeric = z.union([z.number(), z.string()]);
// 2026-02-30 would otherwise become March 2.
const exists = (v: string) => {
	const date = new Date(v.slice(0, 10) + 'T00:00:00Z');
	return (
		!Number.isNaN(date.getTime()) &&
		date.toISOString().startsWith(v.slice(0, 10))
	);
};
const day = z
	.string()
	.regex(/^\d{4}-\d\d-\d\d$/)
	.refine(exists, 'Use a date that exists');
// A masked address such as a***@***.*** is refused, so it can't be saved back.
const email = z.string().regex(/^[^\s@*]+@[^\s@*.]+(\.[^\s@*.]+)+$/);
const text = z.string().min(1);
// Groups have numbers as IDs, and some calls want them as text.
const asText = identifier.transform(String);
const level = z.enum(['none', 'use', 'edit', 'own']);
const some = (v: object) => Object.values(v).some((x) => x !== undefined);
const need = 'Give at least one field';
const metadata = z
	.record(z.string(), z.json())
	.describe(
		'Replaces all metadata of the user. Apps can use it to decide what someone sees.',
	);
const seat = z
	.enum(['builder', 'internalUser', 'externalUser'])
	.describe('Needs named seats on the plan. A builder seat can cost more.');
const access = {
	universal_app_access: level
		.optional()
		.describe('Access to every app, now and later.'),
	universal_resource_access: level
		.optional()
		.describe('Access to every resource, now and later.'),
	universal_workflow_access: level
		.optional()
		.describe('Access to every workflow, now and later.'),
	universal_query_library_access: z.enum(['none', 'use', 'edit']).optional(),
	user_list_access: z.boolean().optional(),
	audit_log_access: z.boolean().optional(),
	unpublished_release_access: z.boolean().optional(),
	usage_analytics_access: z.boolean().optional(),
	theme_access: z.boolean().optional(),
	account_details_access: z.boolean().optional(),
	landing_page_app_id: z.string().nullable().optional(),
};
const members = z
	.array(
		z.strictObject({
			id: text,
			is_group_admin: z
				.boolean()
				.describe('true lets the user manage the group.'),
		}),
	)
	.min(1);
const subject = z.union([
	z.strictObject({ type: z.literal('group'), id: z.number().int() }),
	z.strictObject({ type: z.literal('user'), id: text }),
]);
const object = z.union([
	z.strictObject({
		type: z.enum(['folder', 'app', 'resource', 'resource_configuration']),
		id: text,
	}),
	z.strictObject({ type: z.literal('screen'), id: text, appId: text }),
]);
const roleSubject = {
	role_id: text,
	subject_type: z.enum(['group', 'user', 'userInvite']),
	subject_id: asText,
	object_type: z
		.enum([
			'app',
			'resource',
			'workflow',
			'agent',
			'folder',
			'appFolder',
			'workflowFolder',
			'agentFolder',
			'resourceFolder',
			'universalFolder',
			'package',
			'screen',
		])
		.optional(),
	object_id: asText.optional(),
};
const both = (v: { object_type?: string; object_id?: string }) =>
	(v.object_type === undefined) === (v.object_id === undefined);
const pair = {
	path: ['object_id'],
	message: 'Give object_type and object_id together',
};
// The settings differ for each of the 40 kinds of resource. Retool checks them.
const options = z
	.record(z.string(), z.json())
	.refine((v) => Object.keys(v).length > 0)
	.describe(
		'Connection settings with the credentials, such as {"base_url": "https://api.example.com"} for restapi.',
	);
const values = z
	.array(z.strictObject({ environment_id: text, value: z.string() }))
	.min(1);
const variable = z.strictObject({
	name: text,
	description: z.string().optional(),
	secret: z
		.boolean()
		.describe(
			'true hides the values from everyone after saving. false shows them to everyone who can edit apps.',
		),
	values,
	default_value: z
		.string()
		.nullable()
		.optional()
		.describe('For environments that have no value of their own.'),
});
const release = z.union([z.literal('latest'), text]);
const releases = z.array(z.strictObject({ uuid: text, release })).optional();

export const retoolEndpointInputSchemas = {
	'users.list': z.strictObject({
		email: z.string().optional().describe('Filter users by email address.'),
		first_name: z.string().optional().describe('Filter users by first name.'),
		last_name: z.string().optional().describe('Filter users by last name.'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe(
				'Maximum number of items to return per page. If not provided, all items are returned. When provided, enables pagination and the response will include next_token for retrieving subsequent pages. Valid range: 1-100.',
			),
		next_token: z
			.string()
			.optional()
			.describe('From the reply before, with the same other fields.'),
	}),
	'users.get': z.strictObject({
		userId: segment.describe('The unique identifier for the user.'),
		includeGroups: z
			.boolean()
			.nullable()
			.optional()
			.describe(
				'Whether to include a list of groups for which this user is a member.',
			),
	}),
	'users.create': z.strictObject({
		body: z.strictObject({
			email: email,
			first_name: text,
			last_name: text,
			active: z.boolean().optional().describe('true when left out.'),
			metadata: metadata.optional(),
			user_type: z.enum(['default', 'mobile', 'embed']).optional(),
			seat_type: seat.optional(),
		}),
	}),
	'users.update': z.strictObject({
		userId: segment.describe('The unique identifier for the user.'),
		body: z
			.strictObject({
				first_name: text.optional(),
				last_name: text.optional(),
				metadata: metadata.optional(),
			})
			.refine(some, need),
	}),
	'users.setAccess': z.strictObject({
		userId: segment.describe('The unique identifier for the user.'),
		body: z
			.strictObject({
				active: z.boolean().optional(),
				seat_type: seat.optional(),
			})
			.refine(some, need),
	}),
	'users.disable': z.strictObject({
		userId: segment.describe('The unique identifier for the user.'),
	}),
	'users.resetTwoFactor': z.strictObject({
		userId: segment.describe('The unique identifier for the user.'),
	}),
	'users.logout': z.strictObject({
		userId: segment.describe('The unique identifier for the user.'),
		body: z.strictObject({ sso_logout: z.literal(false) }),
	}),
	'users.setAttribute': z.strictObject({
		userId: segment.describe('The unique identifier for the user.'),
		body: z.strictObject({ name: text, value: z.string().nullable() }),
	}),
	'users.deleteAttribute': z.strictObject({
		userId: segment.describe('The unique identifier for the user.'),
		attributeName: segment.describe(
			'The name of the user attribute to delete.',
		),
	}),
	'groups.list': z.strictObject({
		name_contains: z
			.string()
			.optional()
			.describe(
				'Filter groups whose name contains this value (case-insensitive).',
			),
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe(
				'Maximum number of items to return per page. If not provided, all items are returned. When provided, enables pagination and the response will include next_token for retrieving subsequent pages. Valid range: 1-100.',
			),
		next_token: z
			.string()
			.optional()
			.describe('From the reply before, with the same other fields.'),
	}),
	'groups.get': z.strictObject({
		groupId: segment.describe("The group's ID number."),
		excludeDisabledUsers: z
			.boolean()
			.nullable()
			.optional()
			.describe(
				'Whether to exclude disabled users from the members list in the response.',
			),
	}),
	'groups.create': z.strictObject({
		body: z.strictObject({
			name: text,
			members: members.optional(),
			...access,
		}),
	}),
	'groups.update': z.strictObject({
		groupId: segment.describe("The group's ID number."),
		body: z
			.strictObject({ name: text.optional(), ...access })
			.refine(some, need),
	}),
	'groups.delete': z.strictObject({
		groupId: segment.describe("The group's ID number."),
	}),
	'groups.addMembers': z.strictObject({
		groupId: segment.describe("The group's ID number."),
		body: z.strictObject({ members }),
	}),
	'groups.removeMember': z.strictObject({
		groupId: segment.describe("The group's ID number."),
		userId: segment.describe('The unique identifier for the user.'),
	}),
	'groups.addInvites': z.strictObject({
		groupId: segment.describe("The group's ID number."),
		body: z.strictObject({ userInviteIds: z.array(z.number().int()).min(1) }),
	}),
	'groups.removeInvite': z.strictObject({
		groupId: segment.describe("The group's ID number."),
		userInviteId: segment.describe("The user invite's ID number."),
	}),
	'folders.list': z.strictObject({
		name_contains: z
			.string()
			.optional()
			.describe(
				'Filter folders whose name contains this value (case-insensitive).',
			),
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe(
				'Maximum number of items to return per page. If not provided, all items are returned. When provided, enables pagination and the response will include next_token for retrieving subsequent pages. Valid range: 1-100.',
			),
		next_token: z
			.string()
			.optional()
			.describe('From the reply before, with the same other fields.'),
	}),
	'folders.get': z.strictObject({
		folderId: segment.describe('The id of the folder'),
	}),
	'folders.create': z.strictObject({
		body: z.strictObject({
			name: text,
			folder_type: z.enum(['app', 'workflow', 'resource', 'agent']),
			parent_folder_id: text
				.nullable()
				.optional()
				.describe('The top level when left out.'),
		}),
	}),
	'folders.rename': z.strictObject({
		folderId: segment.describe('The id of the folder'),
		body: z.strictObject({ name: text }),
	}),
	'folders.move': z.strictObject({
		folderId: segment.describe('The id of the folder'),
		body: z.strictObject({ parent_folder_id: text }),
	}),
	'folders.delete': z.strictObject({
		folderId: segment.describe('The id of the folder'),
		recursive: z
			.boolean()
			.nullable()
			.describe(
				"Should the folder's contents also be deleted? (Only supported for app folders.)",
			),
	}),
	'apps.list': z.strictObject({
		using_resource: z
			.string()
			.optional()
			.describe(
				"Filter only for apps that use this resource, specified by the resource's UUID. Available on Retool versions 3.176.0+.",
			),
		name_contains: z
			.string()
			.optional()
			.describe(
				'Filter apps whose name contains this value (case-insensitive).',
			),
		exclude_trashed: z
			.boolean()
			.optional()
			.describe(
				'When true, omits apps in the Trash, including apps inside trashed folders and personal trash folders. Defaults to false. Available on Retool versions 4.63.0+.',
			),
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe(
				'Maximum number of items to return per page. If not provided, all items are returned. When provided, enables pagination and the response will include next_token for retrieving subsequent pages. Valid range: 1-100.',
			),
		next_token: z
			.string()
			.optional()
			.describe('From the reply before, with the same other fields.'),
	}),
	'apps.get': z.strictObject({ appId: segment.describe('The app ID.') }),
	'apps.clone': z.strictObject({
		body: z.strictObject({
			app_id: text,
			new_app_name: text,
			folder_id: text.optional(),
		}),
	}),
	'apps.trash': z.strictObject({ appId: segment.describe('The app ID.') }),
	'apps.delete': z.strictObject({ appId: segment.describe('The app ID.') }),
	'spaces.list': z.strictObject({}),
	'spaces.get': z.strictObject({ spaceId: segment }),
	'spaces.create': z.strictObject({
		body: z.strictObject({
			name: text,
			domain: text.describe('On Retool Cloud the subdomain only.'),
			options: z
				.strictObject({
					copy_sso_settings: z.boolean().optional(),
					copy_branding_and_themes_settings: z.boolean().optional(),
					users_to_copy_as_admins: z
						.array(email)
						.optional()
						.describe('These users become admins of the new space.'),
					create_admin_user: z.boolean().optional(),
				})
				.optional(),
		}),
	}),
	'spaces.update': z.strictObject({
		spaceId: segment,
		body: z.strictObject({ name: text, domain: text }),
	}),
	'spaces.delete': z.strictObject({
		spaceId: segment.describe('The id of the space to delete.'),
	}),
	'spaces.copyElements': z.strictObject({
		body: z
			.strictObject({
				destination_space_id: text,
				resource_ids: z.array(text).min(1).optional(),
				query_library_query_ids: z.array(text).min(1).optional(),
				app_ids: z.array(text).min(1).optional(),
				workflow_ids: z.array(text).min(1).optional(),
			})
			.refine(
				(v) =>
					Boolean(
						v.resource_ids ??
							v.query_library_query_ids ??
							v.app_ids ??
							v.workflow_ids,
					),
				'Give at least one list',
			),
	}),
	'userAttributes.list': z.strictObject({}),
	'userAttributes.create': z.strictObject({
		body: z.strictObject({
			name: z.string().regex(/^[A-Za-z0-9_]+$/),
			label: text,
			dataType: z.enum(['string', 'json', 'number']),
			defaultValue: z.string().nullable().optional(),
		}),
	}),
	'userAttributes.delete': z.strictObject({
		id: segment.describe('The id of the user attribute.'),
		update_existing_users: z
			.boolean()
			.describe('Whether to update existing users with the deleted attribute.'),
	}),
	'userInvites.list': z.strictObject({}),
	'userInvites.get': z.strictObject({
		userInviteId: segment.describe("The user invite's ID"),
	}),
	'userInvites.create': z.strictObject({
		body: z.strictObject({
			email: email,
			defaultGroupIds: z
				.array(z.number().int())
				.optional()
				.describe('Groups the person joins.'),
			seatType: seat.optional(),
			metadata: z.record(z.string(), z.json()).optional(),
		}),
	}),
	'userInvites.delete': z.strictObject({
		userInviteId: segment.describe("The user invite's ID"),
	}),
	'userInvites.setAttribute': z.strictObject({
		userInviteId: segment.describe("The user invite's ID"),
		body: z.strictObject({ name: text, value: z.string().nullable() }),
	}),
	'userInvites.deleteAttribute': z.strictObject({
		userInviteId: segment.describe("The user invite's ID"),
		attributeName: segment,
	}),
	'accessRequests.list': z.strictObject({
		status: z
			.enum(['PENDING', 'APPROVED', 'DENIED'])
			.optional()
			.describe('The status of the access request'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe(
				'Maximum number of items to return per page. If not provided, all items are returned. When provided, enables pagination and the response will include next_token for retrieving subsequent pages. Valid range: 1-100.',
			),
		next_token: z
			.string()
			.optional()
			.describe('From the reply before, with the same other fields.'),
	}),
	'accessRequests.get': z.strictObject({
		accessRequestId: segment.describe("The access request's ID number"),
	}),
	'accessRequests.decide': z.strictObject({
		accessRequestId: segment.describe('The ID of the access request'),
		body: z.strictObject({ status: z.enum(['APPROVED', 'DENIED']) }),
	}),
	'accessTokens.list': z.strictObject({}),
	'accessTokens.get': z.strictObject({ accessTokenId: segment }),
	'permissions.getAccessList': z.strictObject({
		objectId: segment.describe(
			'Object ID. Apps can be accessed by numeric id or UUID. Folders can be accessed by numeric id. Resources use the API resource id/name.',
		),
		objectType: segment,
	}),
	'permissions.listObjects': z.strictObject({
		body: z.strictObject({
			subject,
			object_type: z.enum([
				'folder',
				'app',
				'resource',
				'resource_configuration',
			]),
			include_inherited_access: z.boolean().optional(),
		}),
	}),
	'permissions.grant': z.strictObject({
		body: z.strictObject({
			subject,
			object,
			access_level: z.enum(['own', 'edit', 'use']),
		}),
	}),
	'permissions.revoke': z.strictObject({
		body: z.strictObject({ subject, object }),
	}),
	'roles.list': z.strictObject({}),
	'roles.create': z.strictObject({
		body: z.strictObject({
			name: text,
			description: z.string().optional(),
			object_scopes: z.array(text),
			organization_scopes: z.array(text),
		}),
	}),
	'roles.update': z.strictObject({
		roleId: segment.describe('The id of the role'),
		body: z
			.strictObject({
				name: text.optional(),
				description: z.string().optional(),
				object_scopes: z.array(text).optional(),
				organization_scopes: z.array(text).optional(),
			})
			.refine(some, need),
	}),
	'roles.delete': z.strictObject({
		roleId: segment.describe('The id of the role'),
	}),
	'roles.listGrants': z.strictObject({
		role_id: identifier.optional().describe('Only return grants of this role.'),
		user_id: identifier
			.optional()
			.describe(
				'Only return grants given directly to this user. Set `include_group_grants` to also return the grants of their groups. Grants identify a user by their numeric ID in `subject_id`, not this ID. An unknown user returns 404.',
			),
		include_group_grants: z
			.boolean()
			.optional()
			.describe(
				"With `user_id`, also return grants given to the user's groups. Archived groups are skipped.",
			),
		group_id: identifier
			.optional()
			.describe(
				'Only return grants given to this group. An unknown group returns no grants.',
			),
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe(
				'Maximum number of items to return per page. If not provided, all items are returned. When provided, enables pagination and the response will include next_token for retrieving subsequent pages. Valid range: 1-100.',
			),
		next_token: z
			.string()
			.optional()
			.describe('From the reply before, with the same other fields.'),
	}),
	'roles.grant': z.strictObject({
		body: z.strictObject(roleSubject).refine(both, pair),
	}),
	'roles.revokeGrant': z.strictObject({
		roleGrantId: segment.describe('The id of the role grant'),
	}),
	'roles.revokeFromSubject': z.strictObject({
		body: z.strictObject(roleSubject).refine(both, pair),
	}),
	'resources.list': z.strictObject({
		resource_type: z
			.enum([
				'airflow',
				'alloydb',
				'anthropic',
				'asana',
				'athena',
				'awsBedrock',
				'azureAI',
				'azureBlob',
				'basecamp',
				'bigid',
				'bigquery',
				'cassandra',
				'circleci',
				'clickhouse',
				'closeio',
				'cockroachdb',
				'cosmosdb',
				'couchdb',
				'customAIProvider',
				'databricks',
				'databricksLakebase',
				'datadog',
				'datastore',
				'dbServer',
				'denodo',
				'dynamodb',
				'elasticsearch',
				'firebase',
				'front',
				'gcs',
				'github',
				'googleAnalytics',
				'googleCalendar',
				'googleDocs',
				'googleGemini',
				'googleMaps',
				'googleSearchConsole',
				'googleSlides',
				'googleVertexAI',
				'googleapi',
				'googlesheets',
				'graphql',
				'grpc',
				'hubspot',
				'jdbc',
				'jira',
				'kafka',
				'lambda',
				'launchdarkly',
				'mcp',
				'microsoftTeams',
				'mongodb',
				'motherduck',
				'mssql',
				'mysql',
				'notion',
				'onesignal',
				'openAI',
				'openAIProvider',
				'openapi',
				'oracledb',
				'postgresql',
				'presto',
				'redis',
				'redshift',
				'restapi',
				'rethinkdb',
				'retoolAI',
				'retoolDb',
				'retoolEmail',
				'retoolFast',
				'retoolSdk',
				'retoolStorage',
				's3',
				'salesforce',
				'saphana',
				'sendgrid',
				'serviceNow',
				'shell',
				'slack',
				'slackopenapi',
				'smtp',
				'snowflake',
				'snowflakepostgres',
				'sns',
				'sqs',
				'stripe',
				'tavily',
				'twilio',
				'vertica',
				'gmail',
				'googleDrive',
				'microsoftGraph',
			])
			.optional()
			.describe('The type of resource.'),
		name_contains: z
			.string()
			.optional()
			.describe(
				'Filter resources whose name contains this value (case-insensitive). The name is the technical identifier used in TypeScript bindings, not the display name.',
			),
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe(
				'Maximum number of items to return per page. If not provided, all items are returned. When provided, enables pagination and the response will include next_token for retrieving subsequent pages. Valid range: 1-100.',
			),
		next_token: z
			.string()
			.optional()
			.describe('From the reply before, with the same other fields.'),
	}),
	'resources.get': z.strictObject({
		resourceId: segment.describe('The uuid or name for the resource.'),
	}),
	'resources.create': z.strictObject({
		body: z.strictObject({
			type: text.describe(
				'Such as postgresql, mysql, restapi, snowflake or openAIProvider.',
			),
			display_name: text,
			folder_id: text.nullable().optional(),
			options,
		}),
	}),
	'resources.rename': z.strictObject({
		resourceId: segment.describe('The uuid or name for the resource.'),
		body: z.strictObject({ display_name: text }),
	}),
	'resources.delete': z.strictObject({
		resourceId: segment.describe('The uuid or name for the resource.'),
		deleteUnderlyingDB: z
			.boolean()
			.describe(
				'Whether to delete the underlying retool database when deleting the resource.',
			),
	}),
	'resourceConfigurations.list': z.strictObject({
		resource_type: z
			.enum([
				'airflow',
				'alloydb',
				'anthropic',
				'asana',
				'athena',
				'awsBedrock',
				'azureAI',
				'azureBlob',
				'basecamp',
				'bigid',
				'bigquery',
				'cassandra',
				'circleci',
				'clickhouse',
				'closeio',
				'cockroachdb',
				'cosmosdb',
				'couchdb',
				'customAIProvider',
				'databricks',
				'databricksLakebase',
				'datadog',
				'datastore',
				'dbServer',
				'denodo',
				'dynamodb',
				'elasticsearch',
				'firebase',
				'front',
				'gcs',
				'github',
				'googleAnalytics',
				'googleCalendar',
				'googleDocs',
				'googleGemini',
				'googleMaps',
				'googleSearchConsole',
				'googleSlides',
				'googleVertexAI',
				'googleapi',
				'googlesheets',
				'graphql',
				'grpc',
				'hubspot',
				'jdbc',
				'jira',
				'kafka',
				'lambda',
				'launchdarkly',
				'mcp',
				'microsoftTeams',
				'mongodb',
				'motherduck',
				'mssql',
				'mysql',
				'notion',
				'onesignal',
				'openAI',
				'openAIProvider',
				'openapi',
				'oracledb',
				'postgresql',
				'presto',
				'redis',
				'redshift',
				'restapi',
				'rethinkdb',
				'retoolAI',
				'retoolDb',
				'retoolEmail',
				'retoolFast',
				'retoolSdk',
				'retoolStorage',
				's3',
				'salesforce',
				'saphana',
				'sendgrid',
				'serviceNow',
				'shell',
				'slack',
				'slackopenapi',
				'smtp',
				'snowflake',
				'snowflakepostgres',
				'sns',
				'sqs',
				'stripe',
				'tavily',
				'twilio',
				'vertica',
				'gmail',
				'googleDrive',
				'microsoftGraph',
			])
			.optional()
			.describe('The type of resource.'),
		resource_id: identifier
			.optional()
			.describe('The uuid or name for the resource.'),
		environment_id: identifier.optional(),
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe(
				'Maximum number of items to return per page. If not provided, all items are returned. When provided, enables pagination and the response will include next_token for retrieving subsequent pages. Valid range: 1-100.',
			),
		next_token: z
			.string()
			.optional()
			.describe('From the reply before, with the same other fields.'),
	}),
	'resourceConfigurations.get': z.strictObject({
		configurationId: segment.describe('The resource configuration id.'),
	}),
	'resourceConfigurations.create': z.strictObject({
		body: z.strictObject({ resource_id: text, environment_id: text, options }),
	}),
	'resourceConfigurations.replaceOptions': z.strictObject({
		configurationId: segment.describe('The resource configuration id.'),
		body: z.strictObject({ options }),
	}),
	'resourceConfigurations.delete': z.strictObject({
		configurationId: segment.describe('The resource configuration id.'),
	}),
	'resourceConfigurations.listImpactedUsers': z.strictObject({
		configurationId: segment.describe('The resource configuration id.'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe(
				'Maximum number of items to return per page. If not provided, all items are returned. When provided, enables pagination and the response will include next_token for retrieving subsequent pages. Valid range: 1-100.',
			),
		next_token: z
			.string()
			.optional()
			.describe('From the reply before, with the same other fields.'),
	}),
	'environments.list': z.strictObject({}),
	'environments.get': z.strictObject({ environmentId: segment }),
	'environments.create': z.strictObject({
		body: z.strictObject({
			name: text,
			color: z
				.string()
				.regex(/^#[0-9a-fA-F]{6}$/)
				.describe('Such as #3C92DC.'),
			description: z.string().optional(),
		}),
	}),
	'environments.update': z.strictObject({
		environmentId: segment,
		body: z
			.strictObject({
				name: text.optional(),
				description: z.string().optional(),
				color: z
					.string()
					.regex(/^#[0-9a-fA-F]{6}$/)
					.optional(),
			})
			.refine(some, need),
	}),
	'environments.delete': z.strictObject({ environmentId: segment }),
	'variables.list': z.strictObject({}),
	'variables.get': z.strictObject({
		id: segment.describe('The ID of the configuration variable'),
	}),
	'variables.create': z.strictObject({ body: variable }),
	'variables.replace': z.strictObject({
		id: segment.describe('The ID of the configuration variable'),
		body: variable,
	}),
	'variables.delete': z.strictObject({
		id: segment.describe('The ID of the configuration variable'),
	}),
	'workflows.list': z.strictObject({
		name_contains: z
			.string()
			.optional()
			.describe(
				'Filter workflows whose name contains this value (case-insensitive).',
			),
		folder_id: identifier
			.optional()
			.describe(
				'Only return workflows directly in this folder. A folder that is not a workflow folder returns no workflows.',
			),
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe(
				'Maximum number of items to return per page. If not provided, all items are returned. When provided, enables pagination and the response will include next_token for retrieving subsequent pages. Valid range: 1-100.',
			),
		next_token: z
			.string()
			.optional()
			.describe('From the reply before, with the same other fields.'),
	}),
	'workflows.get': z.strictObject({
		workflowId: segment.describe('The Workflow ID.'),
	}),
	'workflows.update': z.strictObject({
		workflowId: segment.describe('The Workflow ID.'),
		body: z
			.strictObject({
				code_executor_memory_limit_mbs: z
					.number()
					.int()
					.min(1)
					.nullable()
					.optional(),
				run_as_group_id: z.number().int().nullable().optional(),
			})
			.refine(some, need),
	}),
	'workflows.addTrigger': z.strictObject({
		workflowId: segment.describe('The Workflow ID.'),
		body: z
			.strictObject({
				type: z.enum(['cron', 'webhook']),
				crontab: z
					.string()
					.regex(/^\S+(\s+\S+){4}$/)
					.optional()
					.describe('Five fields, such as 0 9 * * 1.'),
				timezone: text
					.optional()
					.describe('Such as Europe/Berlin. UTC when left out.'),
				environment_id: text.optional(),
			})
			.refine((v) => (v.type === 'cron') === (v.crontab !== undefined), {
				path: ['crontab'],
				message: 'For cron only, and needed there',
			}),
	}),
	'workflows.delete': z.strictObject({
		workflowId: segment.describe('The Workflow ID.'),
	}),
	'workflows.getRun': z.strictObject({
		id: segment.describe('The ID of the workflow run.'),
	}),
	'userTasks.list': z.strictObject({
		assigned_to_users: z
			.string()
			.optional()
			.describe(
				'Filter tasks by assignment. Provide one or more user ids. If not provided, returns all accessible tasks.',
			),
		statuses: z
			.array(z.enum(['submitted', 'pending', 'cancelled', 'expired']))
			.min(1)
			.optional()
			.describe('A comma-separated list of statuses.'),
		workflow_ids: z
			.array(identifier)
			.min(1)
			.optional()
			.describe('A comma-separated list of workflow IDs.'),
		limit: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('The maximum number of tasks to include in the response.'),
		next_token: z
			.string()
			.optional()
			.describe('From the reply before, with the same other fields.'),
		starting_after: z
			.string()
			.optional()
			.describe(
				'The ID of the task following which the response will include subsequent tasks.',
			),
		ending_before: z
			.string()
			.optional()
			.describe(
				'The ID of the task before which the response will include preceding tasks.',
			),
	}),
	'userTasks.submit': z.strictObject({
		taskId: segment.describe('The ID of the user task.'),
		body: z.strictObject({
			email: email.describe(
				'Of the user who does this. Retool records it under that name.',
			),
			output: z.record(z.string(), z.json()),
		}),
	}),
	'userTasks.cancel': z.strictObject({
		taskId: segment.describe('The ID of the user task.'),
		body: z.strictObject({
			email: email.describe(
				'Of the user who does this. Retool records it under that name.',
			),
			output: z.record(z.string(), z.json()).optional(),
		}),
	}),
	'userTasks.reassign': z.strictObject({
		taskId: segment.describe('The ID of the user task.'),
		body: z.strictObject({
			email: email.describe(
				'Of the user who does this. Retool records it under that name.',
			),
			assignees: z.array(subject).min(1),
		}),
	}),
	'sourceControl.testConnection': z.strictObject({}),
	'sourceControl.getSettings': z.strictObject({}),
	'sourceControl.replaceSettings': z.strictObject({
		body: z.strictObject({
			settings: z.strictObject({
				auto_branch_naming_enabled: z
					.boolean()
					.optional()
					.describe('true when left out.'),
				custom_pull_request_template_enabled: z.boolean().optional(),
				version_control_locked: z
					.boolean()
					.describe(
						'true makes this instance read-only: nobody can edit apps.',
					),
				force_uuid_mapping: z.boolean().optional(),
				auto_cleanup_branches_enabled: z.boolean().optional(),
				multi_instance_releases_enabled: z.boolean().optional(),
				custom_pull_request_template: z.string().optional(),
			}),
		}),
	}),
	'sourceControl.testDeploy': z.strictObject({
		body: z.strictObject({
			deploy_params: z.strictObject({
				commit_sha: text,
				is_full_sync: z.boolean().optional(),
				branch_name: text.optional(),
			}),
		}),
	}),
	'sourceControl.deploy': z.strictObject({}),
	'sourceControl.listDeployments': z.strictObject({}),
	'sourceControl.getDeployment': z.strictObject({
		id: segment.describe('The deployment ID'),
	}),
	'sourceControl.createBranch': z.strictObject({
		body: z
			.strictObject({
				branch_name: text,
				element_id: text.optional(),
				element_type: z
					.enum(['PAGE', 'PLAYGROUND_QUERY', 'WORKFLOW', 'PROCESS', 'AGENT'])
					.optional(),
				shared: z.boolean().optional(),
			})
			.refine(
				(v) => (v.element_id === undefined) === (v.element_type === undefined),
				{
					path: ['element_type'],
					message: 'Give element_id and element_type together',
				},
			),
	}),
	'sourceControl.resetBranch': z.strictObject({
		body: z.strictObject({
			branch_name: text,
			remote_branch_name: text.optional(),
		}),
	}),
	'releases.list': z.strictObject({
		elementUuid: segment.describe('The uuid of the element.'),
		elementType: z
			.enum(['CLASSIC_APP', 'APP', 'WORKFLOW'])
			.describe('The type of element.'),
	}),
	'releases.create': z.strictObject({
		elementUuid: segment.describe('The uuid of the element.'),
		elementType: z
			.enum(['CLASSIC_APP', 'APP', 'WORKFLOW'])
			.describe('The type of element.'),
		body: z.strictObject({
			release_version: text,
			release_description: z.string().optional(),
			commit_message: z.string().optional(),
		}),
	}),
	'manifests.list': z.strictObject({}),
	'manifests.get': z.strictObject({
		manifestName: segment.describe('Identifier for the manifest of interest'),
	}),
	'manifests.replace': z.strictObject({
		manifestName: segment.describe('Identifier for the manifest of interest'),
		body: z.strictObject({
			manifest: z
				.strictObject({
					apps: releases,
					workflows: releases,
					'apps-v2': releases,
				})
				.refine(some, need),
			commit_message: z.string().optional(),
		}),
	}),
	'manifests.setRelease': z.strictObject({
		elementUuid: segment.describe(
			'The uuid to specify an element of interest within the release manifest.',
		),
		manifestName: segment.describe('Identifier for the manifest of interest'),
		elementType: z
			.enum(['CLASSIC_APP', 'APP', 'WORKFLOW'])
			.describe('The type of element.'),
		body: z.strictObject({ release, commit_message: z.string().optional() }),
	}),
	'manifests.removeElement': z.strictObject({
		elementUuid: segment.describe(
			'The uuid to specify an element of interest within the release manifest.',
		),
		manifestName: segment.describe('Identifier for the manifest of interest'),
		elementType: z
			.enum(['CLASSIC_APP', 'APP', 'WORKFLOW'])
			.describe('The type of element.'),
		body: z.strictObject({ commit_message: z.string().optional() }),
	}),
	'manifests.delete': z.strictObject({
		manifestName: segment.describe('Identifier for the manifest of interest'),
		body: z.strictObject({ commit_message: z.string().optional() }),
	}),
	'themes.list': z.strictObject({}),
	'themes.get': z.strictObject({ id: segment }),
	'themes.delete': z.strictObject({ id: segment }),
	'usage.listOrganizations': z.strictObject({}),
	'usage.getSummary': z.strictObject({
		org_ids: z
			.array(identifier)
			.min(1)
			.optional()
			.describe('Only these organizations.'),
		start_date: day.describe('The start date of the date range'),
		end_date: day
			.optional()
			.describe(
				'The end date of the date range. If not specified, then minimum(start_date + 30 days, today - 1) is used.',
			),
	}),
	'usage.listApps': z.strictObject({
		org_ids: z
			.array(identifier)
			.min(1)
			.optional()
			.describe('Only these organizations.'),
		start_date: day.describe('The start date of the date range'),
		end_date: day
			.optional()
			.describe(
				'The end date of the date range. If not specified, then minimum(start_date + 30 days, today - 1) is used.',
			),
	}),
	'usage.getApp': z.strictObject({
		org_ids: z
			.array(identifier)
			.min(1)
			.optional()
			.describe('Only these organizations.'),
		start_date: day.describe('The start date of the date range'),
		end_date: day
			.optional()
			.describe(
				'The end date of the date range. If not specified, then minimum(start_date + 30 days, today - 1) is used.',
			),
		app_name: z
			.string()
			.describe('The name of the app to retrieve usage data for'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe(
				'Maximum number of items to return per page. If not provided, all items are returned. When provided, enables pagination and the response will include next_token for retrieving subsequent pages. Valid range: 1-100.',
			),
		next_token: z
			.string()
			.optional()
			.describe('From the reply before, with the same other fields.'),
	}),
	'usage.listUsers': z.strictObject({
		org_ids: z
			.array(identifier)
			.min(1)
			.optional()
			.describe('Only these organizations.'),
		start_date: day.describe('The start date of the date range'),
		end_date: day
			.optional()
			.describe(
				'The end date of the date range. If not specified, then minimum(start_date + 30 days, today - 1) is used.',
			),
	}),
	'usage.getUser': z.strictObject({
		org_ids: z
			.array(identifier)
			.min(1)
			.optional()
			.describe('Only these organizations.'),
		start_date: day.describe('The start date of the date range'),
		end_date: day
			.optional()
			.describe(
				'The end date of the date range. If not specified, then minimum(start_date + 30 days, today - 1) is used.',
			),
		email: z
			.string()
			.describe('The email of the user to retrieve usage data for'),
	}),
	'usage.listAiTokens': z.strictObject({
		org_ids: z
			.array(identifier)
			.min(1)
			.optional()
			.describe('Only these organizations.'),
		start_date: day.describe('The start date of the date range'),
		end_date: day
			.optional()
			.describe(
				'The end date of the date range. If not specified, then minimum(start_date + 30 days, today - 1) is used.',
			),
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe(
				'Maximum number of items to return per page. Defaults to 50. Valid range: 1-100.',
			),
		next_token: z
			.string()
			.optional()
			.describe('From the reply before, with the same other fields.'),
	}),
	'usage.listAiCredits': z.strictObject({
		org_ids: z
			.array(identifier)
			.min(1)
			.optional()
			.describe('Only these organizations.'),
		start_date: day.describe('The start date of the date range'),
		end_date: day
			.optional()
			.describe(
				'The end date of the date range. If not specified, then minimum(start_date + 30 days, today - 1) is used.',
			),
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe(
				'Maximum number of items to return per page. Defaults to 50. Valid range: 1-100.',
			),
		next_token: z
			.string()
			.optional()
			.describe('From the reply before, with the same other fields.'),
	}),
	'organization.getSettings': z.strictObject({}),
	'organization.updateSettings': z.strictObject({
		body: z
			.strictObject({
				request_access_enabled: z
					.boolean()
					.optional()
					.describe('Whether people can ask to join.'),
				ai_support_bot_disabled: z.boolean().optional(),
				retool_forms_disabled: z.boolean().optional(),
				app_owners_permissions_management: z
					.boolean()
					.optional()
					.describe('true lets app owners give others access.'),
				two_factor_auth_required: z.boolean().optional(),
				disable_new_login_ip_notification_email: z.boolean().optional(),
				hide_environment_toggle: z.boolean().optional(),
				workflow_run_retention_period_mins: z
					.number()
					.int()
					.min(1)
					.optional()
					.describe('In minutes. Older run history is deleted.'),
			})
			.refine(some, need),
	}),
	'organization.logoutEveryone': z.strictObject({}),
	'organization.getIpAllowlist': z.strictObject({}),
	'dataSecurity.listPolicies': z.strictObject({
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe(
				'Maximum number of items to return per page. If not provided, all items are returned. When provided, enables pagination and the response will include next_token for retrieving subsequent pages. Valid range: 1-100.',
			),
		next_token: z
			.string()
			.optional()
			.describe('From the reply before, with the same other fields.'),
	}),
	'dataSecurity.getPolicy': z.strictObject({
		policyId: segment.describe(
			'The unique identifier for the data security policy.',
		),
	}),
	'dataSecurity.listPolicyUsers': z.strictObject({
		policyId: segment.describe(
			'The unique identifier for the data security policy.',
		),
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe(
				'Maximum number of items to return per page. If not provided, all items are returned. When provided, enables pagination and the response will include next_token for retrieving subsequent pages. Valid range: 1-100.',
			),
		next_token: z
			.string()
			.optional()
			.describe('From the reply before, with the same other fields.'),
	}),
};
export const retoolEndpointOutputSchemas = {
	'users.list': z.looseObject({
		success: z.boolean().nullish(),
		data: z.array(
			z.looseObject({
				id: reference.nullish(),
				legacy_id: reference.nullish(),
				email: z.string().nullish(),
				active: z.boolean().nullish(),
				created_at: z.string().nullish(),
				last_active: z.string().nullish(),
				first_name: z.string().nullish(),
				last_name: z.string().nullish(),
				metadata: z.record(z.string(), z.json()).nullish(),
				is_admin: z.boolean().nullish(),
				user_type: z.string().nullish(),
				seat_type: z.string().nullish(),
				two_factor_auth_enabled: z.boolean().nullish(),
			}),
		),
		total_count: numeric.nullish(),
		next_token: z.string().nullish(),
		has_more: z.boolean().nullish(),
	}),
	'users.get': z.looseObject({
		success: z.boolean().nullish(),
		data: z.looseObject({
			id: reference.nullish(),
			legacy_id: reference.nullish(),
			email: z.string().nullish(),
			active: z.boolean().nullish(),
			created_at: z.string().nullish(),
			last_active: z.string().nullish(),
			first_name: z.string().nullish(),
			last_name: z.string().nullish(),
			metadata: z.record(z.string(), z.json()).nullish(),
			is_admin: z.boolean().nullish(),
			user_type: z.string().nullish(),
			seat_type: z.string().nullish(),
			two_factor_auth_enabled: z.boolean().nullish(),
			groups: z
				.array(
					z.looseObject({
						legacy_id: reference.nullish(),
						id: reference.nullish(),
						name: z.string().nullish(),
					}),
				)
				.nullish(),
		}),
	}),
	'users.create': z.looseObject({
		success: z.boolean().nullish(),
		data: z.looseObject({
			id: reference.nullish(),
			legacy_id: reference.nullish(),
			email: z.string().nullish(),
			active: z.boolean().nullish(),
			created_at: z.string().nullish(),
			last_active: z.string().nullish(),
			first_name: z.string().nullish(),
			last_name: z.string().nullish(),
			metadata: z.record(z.string(), z.json()).nullish(),
			is_admin: z.boolean().nullish(),
			user_type: z.string().nullish(),
			seat_type: z.string().nullish(),
			two_factor_auth_enabled: z.boolean().nullish(),
		}),
	}),
	'users.update': z.looseObject({
		success: z.boolean().nullish(),
		data: z.looseObject({
			id: reference.nullish(),
			legacy_id: reference.nullish(),
			email: z.string().nullish(),
			active: z.boolean().nullish(),
			created_at: z.string().nullish(),
			last_active: z.string().nullish(),
			first_name: z.string().nullish(),
			last_name: z.string().nullish(),
			metadata: z.record(z.string(), z.json()).nullish(),
			is_admin: z.boolean().nullish(),
			user_type: z.string().nullish(),
			seat_type: z.string().nullish(),
			two_factor_auth_enabled: z.boolean().nullish(),
		}),
	}),
	'users.setAccess': z.looseObject({
		success: z.boolean().nullish(),
		data: z.looseObject({
			id: reference.nullish(),
			legacy_id: reference.nullish(),
			email: z.string().nullish(),
			active: z.boolean().nullish(),
			created_at: z.string().nullish(),
			last_active: z.string().nullish(),
			first_name: z.string().nullish(),
			last_name: z.string().nullish(),
			metadata: z.record(z.string(), z.json()).nullish(),
			is_admin: z.boolean().nullish(),
			user_type: z.string().nullish(),
			seat_type: z.string().nullish(),
			two_factor_auth_enabled: z.boolean().nullish(),
		}),
	}),
	'users.disable': z.null(),
	'users.resetTwoFactor': z.null(),
	'users.logout': z.looseObject({
		success: z.boolean().nullish(),
		data: z.looseObject({
			sso_logout: z.boolean().nullish(),
			sso_logout_url: z.string().nullish(),
			warning: z.string().nullish(),
		}),
	}),
	'users.setAttribute': z.looseObject({
		success: z.boolean().nullish(),
		data: z.looseObject({ metadata: z.record(z.string(), z.json()).nullish() }),
	}),
	'users.deleteAttribute': z.looseObject({
		success: z.boolean().nullish(),
		data: z.looseObject({ metadata: z.record(z.string(), z.json()).nullish() }),
	}),
	'groups.list': z.looseObject({
		success: z.boolean().nullish(),
		data: z.array(
			z.looseObject({
				id: reference.nullish(),
				legacy_id: reference.nullish(),
				name: z.string().nullish(),
				members: z
					.array(
						z.looseObject({
							id: reference.nullish(),
							email: z.string().nullish(),
							is_group_admin: z.boolean().nullish(),
						}),
					)
					.nullish(),
				universal_app_access: z.string().nullish(),
				universal_resource_access: z.string().nullish(),
				universal_workflow_access: z.string().nullish(),
				universal_query_library_access: z.string().nullish(),
				user_invites: z
					.array(
						z.looseObject({
							id: reference.nullish(),
							legacy_id: reference.nullish(),
							invited_by: z.string().nullish(),
							invited_email: z.string().nullish(),
							expires_at: z.string().nullish(),
							claimed_by: z.string().nullish(),
							claimed_at: z.string().nullish(),
							user_type: z.string().nullish(),
							seat_type: z.string().nullish(),
							metadata: z.record(z.string(), z.json()).nullish(),
							created_at: z.string().nullish(),
							invite_link: z.string().nullish(),
							groups: z
								.array(
									z.looseObject({
										legacy_id: reference.nullish(),
										id: reference.nullish(),
										name: z.string().nullish(),
									}),
								)
								.nullish(),
						}),
					)
					.nullish(),
				user_list_access: z.boolean().nullish(),
				audit_log_access: z.boolean().nullish(),
				unpublished_release_access: z.boolean().nullish(),
				usage_analytics_access: z.boolean().nullish(),
				theme_access: z.boolean().nullish(),
				account_details_access: z.boolean().nullish(),
				landing_page_app_id: reference.nullish(),
				created_at: z.string().nullish(),
				updated_at: z.string().nullish(),
			}),
		),
		total_count: numeric.nullish(),
		next_token: z.string().nullish(),
		has_more: z.boolean().nullish(),
	}),
	'groups.get': z.looseObject({
		success: z.boolean().nullish(),
		data: z.looseObject({
			id: reference.nullish(),
			legacy_id: reference.nullish(),
			name: z.string().nullish(),
			members: z
				.array(
					z.looseObject({
						id: reference.nullish(),
						email: z.string().nullish(),
						is_group_admin: z.boolean().nullish(),
					}),
				)
				.nullish(),
			universal_app_access: z.string().nullish(),
			universal_resource_access: z.string().nullish(),
			universal_workflow_access: z.string().nullish(),
			universal_query_library_access: z.string().nullish(),
			user_invites: z
				.array(
					z.looseObject({
						id: reference.nullish(),
						legacy_id: reference.nullish(),
						invited_by: z.string().nullish(),
						invited_email: z.string().nullish(),
						expires_at: z.string().nullish(),
						claimed_by: z.string().nullish(),
						claimed_at: z.string().nullish(),
						user_type: z.string().nullish(),
						seat_type: z.string().nullish(),
						metadata: z.record(z.string(), z.json()).nullish(),
						created_at: z.string().nullish(),
						invite_link: z.string().nullish(),
						groups: z
							.array(
								z.looseObject({
									legacy_id: reference.nullish(),
									id: reference.nullish(),
									name: z.string().nullish(),
								}),
							)
							.nullish(),
					}),
				)
				.nullish(),
			user_list_access: z.boolean().nullish(),
			audit_log_access: z.boolean().nullish(),
			unpublished_release_access: z.boolean().nullish(),
			usage_analytics_access: z.boolean().nullish(),
			theme_access: z.boolean().nullish(),
			account_details_access: z.boolean().nullish(),
			landing_page_app_id: reference.nullish(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
		}),
	}),
	'groups.create': z.looseObject({
		success: z.boolean().nullish(),
		data: z.looseObject({
			id: reference.nullish(),
			legacy_id: reference.nullish(),
			name: z.string().nullish(),
			members: z
				.array(
					z.looseObject({
						id: reference.nullish(),
						email: z.string().nullish(),
						is_group_admin: z.boolean().nullish(),
					}),
				)
				.nullish(),
			universal_app_access: z.string().nullish(),
			universal_resource_access: z.string().nullish(),
			universal_workflow_access: z.string().nullish(),
			universal_query_library_access: z.string().nullish(),
			user_invites: z
				.array(
					z.looseObject({
						id: reference.nullish(),
						legacy_id: reference.nullish(),
						invited_by: z.string().nullish(),
						invited_email: z.string().nullish(),
						expires_at: z.string().nullish(),
						claimed_by: z.string().nullish(),
						claimed_at: z.string().nullish(),
						user_type: z.string().nullish(),
						seat_type: z.string().nullish(),
						metadata: z.record(z.string(), z.json()).nullish(),
						created_at: z.string().nullish(),
						invite_link: z.string().nullish(),
						groups: z
							.array(
								z.looseObject({
									legacy_id: reference.nullish(),
									id: reference.nullish(),
									name: z.string().nullish(),
								}),
							)
							.nullish(),
					}),
				)
				.nullish(),
			user_list_access: z.boolean().nullish(),
			audit_log_access: z.boolean().nullish(),
			unpublished_release_access: z.boolean().nullish(),
			usage_analytics_access: z.boolean().nullish(),
			theme_access: z.boolean().nullish(),
			account_details_access: z.boolean().nullish(),
			landing_page_app_id: reference.nullish(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
		}),
	}),
	'groups.update': z.looseObject({
		success: z.boolean().nullish(),
		data: z.looseObject({
			id: reference.nullish(),
			legacy_id: reference.nullish(),
			name: z.string().nullish(),
			members: z
				.array(
					z.looseObject({
						id: reference.nullish(),
						email: z.string().nullish(),
						is_group_admin: z.boolean().nullish(),
					}),
				)
				.nullish(),
			universal_app_access: z.string().nullish(),
			universal_resource_access: z.string().nullish(),
			universal_workflow_access: z.string().nullish(),
			universal_query_library_access: z.string().nullish(),
			user_invites: z
				.array(
					z.looseObject({
						id: reference.nullish(),
						legacy_id: reference.nullish(),
						invited_by: z.string().nullish(),
						invited_email: z.string().nullish(),
						expires_at: z.string().nullish(),
						claimed_by: z.string().nullish(),
						claimed_at: z.string().nullish(),
						user_type: z.string().nullish(),
						seat_type: z.string().nullish(),
						metadata: z.record(z.string(), z.json()).nullish(),
						created_at: z.string().nullish(),
						invite_link: z.string().nullish(),
						groups: z
							.array(
								z.looseObject({
									legacy_id: reference.nullish(),
									id: reference.nullish(),
									name: z.string().nullish(),
								}),
							)
							.nullish(),
					}),
				)
				.nullish(),
			user_list_access: z.boolean().nullish(),
			audit_log_access: z.boolean().nullish(),
			unpublished_release_access: z.boolean().nullish(),
			usage_analytics_access: z.boolean().nullish(),
			theme_access: z.boolean().nullish(),
			account_details_access: z.boolean().nullish(),
			landing_page_app_id: reference.nullish(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
		}),
	}),
	'groups.delete': z.null(),
	'groups.addMembers': z.looseObject({
		success: z.boolean().nullish(),
		data: z.looseObject({
			id: reference.nullish(),
			legacy_id: reference.nullish(),
			name: z.string().nullish(),
			members: z
				.array(
					z.looseObject({
						id: reference.nullish(),
						email: z.string().nullish(),
						is_group_admin: z.boolean().nullish(),
					}),
				)
				.nullish(),
			universal_app_access: z.string().nullish(),
			universal_resource_access: z.string().nullish(),
			universal_workflow_access: z.string().nullish(),
			universal_query_library_access: z.string().nullish(),
			user_invites: z
				.array(
					z.looseObject({
						id: reference.nullish(),
						legacy_id: reference.nullish(),
						invited_by: z.string().nullish(),
						invited_email: z.string().nullish(),
						expires_at: z.string().nullish(),
						claimed_by: z.string().nullish(),
						claimed_at: z.string().nullish(),
						user_type: z.string().nullish(),
						seat_type: z.string().nullish(),
						metadata: z.record(z.string(), z.json()).nullish(),
						created_at: z.string().nullish(),
						invite_link: z.string().nullish(),
						groups: z
							.array(
								z.looseObject({
									legacy_id: reference.nullish(),
									id: reference.nullish(),
									name: z.string().nullish(),
								}),
							)
							.nullish(),
					}),
				)
				.nullish(),
			user_list_access: z.boolean().nullish(),
			audit_log_access: z.boolean().nullish(),
			unpublished_release_access: z.boolean().nullish(),
			usage_analytics_access: z.boolean().nullish(),
			theme_access: z.boolean().nullish(),
			account_details_access: z.boolean().nullish(),
			landing_page_app_id: reference.nullish(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
		}),
	}),
	'groups.removeMember': z.looseObject({
		success: z.boolean().nullish(),
		data: z.looseObject({
			id: reference.nullish(),
			legacy_id: reference.nullish(),
			name: z.string().nullish(),
			members: z
				.array(
					z.looseObject({
						id: reference.nullish(),
						email: z.string().nullish(),
						is_group_admin: z.boolean().nullish(),
					}),
				)
				.nullish(),
			universal_app_access: z.string().nullish(),
			universal_resource_access: z.string().nullish(),
			universal_workflow_access: z.string().nullish(),
			universal_query_library_access: z.string().nullish(),
			user_invites: z
				.array(
					z.looseObject({
						id: reference.nullish(),
						legacy_id: reference.nullish(),
						invited_by: z.string().nullish(),
						invited_email: z.string().nullish(),
						expires_at: z.string().nullish(),
						claimed_by: z.string().nullish(),
						claimed_at: z.string().nullish(),
						user_type: z.string().nullish(),
						seat_type: z.string().nullish(),
						metadata: z.record(z.string(), z.json()).nullish(),
						created_at: z.string().nullish(),
						invite_link: z.string().nullish(),
						groups: z
							.array(
								z.looseObject({
									legacy_id: reference.nullish(),
									id: reference.nullish(),
									name: z.string().nullish(),
								}),
							)
							.nullish(),
					}),
				)
				.nullish(),
			user_list_access: z.boolean().nullish(),
			audit_log_access: z.boolean().nullish(),
			unpublished_release_access: z.boolean().nullish(),
			usage_analytics_access: z.boolean().nullish(),
			theme_access: z.boolean().nullish(),
			account_details_access: z.boolean().nullish(),
			landing_page_app_id: reference.nullish(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
		}),
	}),
	'groups.addInvites': z.looseObject({
		success: z.boolean().nullish(),
		data: z.looseObject({
			id: reference.nullish(),
			legacy_id: reference.nullish(),
			name: z.string().nullish(),
			members: z
				.array(
					z.looseObject({
						id: reference.nullish(),
						email: z.string().nullish(),
						is_group_admin: z.boolean().nullish(),
					}),
				)
				.nullish(),
			universal_app_access: z.string().nullish(),
			universal_resource_access: z.string().nullish(),
			universal_workflow_access: z.string().nullish(),
			universal_query_library_access: z.string().nullish(),
			user_invites: z
				.array(
					z.looseObject({
						id: reference.nullish(),
						legacy_id: reference.nullish(),
						invited_by: z.string().nullish(),
						invited_email: z.string().nullish(),
						expires_at: z.string().nullish(),
						claimed_by: z.string().nullish(),
						claimed_at: z.string().nullish(),
						user_type: z.string().nullish(),
						seat_type: z.string().nullish(),
						metadata: z.record(z.string(), z.json()).nullish(),
						created_at: z.string().nullish(),
						invite_link: z.string().nullish(),
						groups: z
							.array(
								z.looseObject({
									legacy_id: reference.nullish(),
									id: reference.nullish(),
									name: z.string().nullish(),
								}),
							)
							.nullish(),
					}),
				)
				.nullish(),
			user_list_access: z.boolean().nullish(),
			audit_log_access: z.boolean().nullish(),
			unpublished_release_access: z.boolean().nullish(),
			usage_analytics_access: z.boolean().nullish(),
			theme_access: z.boolean().nullish(),
			account_details_access: z.boolean().nullish(),
			landing_page_app_id: reference.nullish(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
		}),
	}),
	'groups.removeInvite': z.null(),
	'folders.list': z.looseObject({
		success: z.boolean().nullish(),
		data: z.array(
			z.looseObject({
				id: reference.nullish(),
				legacy_id: reference.nullish(),
				name: z.string().nullish(),
				parent_folder_id: reference.nullish(),
				is_system_folder: z.boolean().nullish(),
				folder_type: z.string().nullish(),
				created_at: z.string().nullish(),
				updated_at: z.string().nullish(),
			}),
		),
		total_count: numeric.nullish(),
		next_token: z.string().nullish(),
		has_more: z.boolean().nullish(),
	}),
	'folders.get': z.looseObject({
		success: z.boolean().nullish(),
		data: z.looseObject({
			id: reference.nullish(),
			legacy_id: reference.nullish(),
			name: z.string().nullish(),
			parent_folder_id: reference.nullish(),
			is_system_folder: z.boolean().nullish(),
			folder_type: z.string().nullish(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
		}),
	}),
	'folders.create': z.looseObject({
		success: z.boolean().nullish(),
		data: z.looseObject({
			id: reference.nullish(),
			legacy_id: reference.nullish(),
			name: z.string().nullish(),
			parent_folder_id: reference.nullish(),
			is_system_folder: z.boolean().nullish(),
			folder_type: z.string().nullish(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
		}),
	}),
	'folders.rename': z.looseObject({
		success: z.boolean().nullish(),
		data: z.looseObject({
			id: reference.nullish(),
			legacy_id: reference.nullish(),
			name: z.string().nullish(),
			parent_folder_id: reference.nullish(),
			is_system_folder: z.boolean().nullish(),
			folder_type: z.string().nullish(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
		}),
	}),
	'folders.move': z.looseObject({
		success: z.boolean().nullish(),
		data: z.looseObject({
			id: reference.nullish(),
			legacy_id: reference.nullish(),
			name: z.string().nullish(),
			parent_folder_id: reference.nullish(),
			is_system_folder: z.boolean().nullish(),
			folder_type: z.string().nullish(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
		}),
	}),
	'folders.delete': z.null(),
	'apps.list': z.looseObject({
		success: z.boolean().nullish(),
		data: z.array(
			z.looseObject({
				id: reference.nullish(),
				name: z.string().nullish(),
				description: z.string().nullish(),
				app_type: z.string().nullish(),
				published_app_identifier: z.string().nullish(),
				published_app_url: z.string().nullish(),
				folder_id: reference.nullish(),
				protected: z.boolean().nullish(),
				synced: z.boolean().nullish(),
				shortlink: z.string().nullish(),
				is_module: z.boolean().nullish(),
				is_mobile_app: z.boolean().nullish(),
				created_at: z.string().nullish(),
				updated_at: z.string().nullish(),
				release_version: z.string().nullish(),
			}),
		),
		total_count: numeric.nullish(),
		next_token: z.string().nullish(),
		has_more: z.boolean().nullish(),
	}),
	'apps.get': z.looseObject({
		success: z.boolean().nullish(),
		data: z.looseObject({
			id: reference.nullish(),
			name: z.string().nullish(),
			description: z.string().nullish(),
			app_type: z.string().nullish(),
			published_app_identifier: z.string().nullish(),
			published_app_url: z.string().nullish(),
			folder_id: reference.nullish(),
			protected: z.boolean().nullish(),
			synced: z.boolean().nullish(),
			shortlink: z.string().nullish(),
			is_module: z.boolean().nullish(),
			is_mobile_app: z.boolean().nullish(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
			release_version: z.string().nullish(),
		}),
	}),
	'apps.clone': z.looseObject({
		success: z.boolean().nullish(),
		data: z.looseObject({
			id: reference.nullish(),
			name: z.string().nullish(),
			description: z.string().nullish(),
			app_type: z.string().nullish(),
			published_app_identifier: z.string().nullish(),
			published_app_url: z.string().nullish(),
			folder_id: reference.nullish(),
			protected: z.boolean().nullish(),
			synced: z.boolean().nullish(),
			shortlink: z.string().nullish(),
			is_module: z.boolean().nullish(),
			is_mobile_app: z.boolean().nullish(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
			release_version: z.string().nullish(),
		}),
	}),
	'apps.trash': z.null(),
	'apps.delete': z.null(),
	'spaces.list': z.looseObject({
		success: z.boolean().nullish(),
		data: z.array(
			z.looseObject({
				id: reference.nullish(),
				name: z.string().nullish(),
				domain: z.string().nullish(),
				created_at: z.string().nullish(),
				updated_at: z.string().nullish(),
			}),
		),
		total_count: numeric.nullish(),
		next_token: z.string().nullish(),
		has_more: z.boolean().nullish(),
	}),
	'spaces.get': z.looseObject({
		success: z.boolean().nullish(),
		data: z.looseObject({
			id: reference.nullish(),
			name: z.string().nullish(),
			domain: z.string().nullish(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
		}),
	}),
	'spaces.create': z.looseObject({
		success: z.boolean().nullish(),
		data: z.looseObject({
			id: reference.nullish(),
			name: z.string().nullish(),
			domain: z.string().nullish(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
		}),
	}),
	'spaces.update': z.looseObject({
		success: z.boolean().nullish(),
		data: z.looseObject({
			id: reference.nullish(),
			name: z.string().nullish(),
			domain: z.string().nullish(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
		}),
	}),
	'spaces.delete': z.null(),
	'spaces.copyElements': z.looseObject({
		success: z.boolean().nullish(),
		data: z.looseObject({
			resource_ids: z.array(reference).nullish(),
			query_library_query_ids: z.array(reference).nullish(),
			app_ids: z.array(reference).nullish(),
			workflow_ids: z.array(reference).nullish(),
		}),
	}),
	'userAttributes.list': z.looseObject({
		success: z.boolean().nullish(),
		data: z.array(
			z.looseObject({
				id: reference.nullish(),
				name: z.string().nullish(),
				label: z.string().nullish(),
				data_type: z.string().nullish(),
				default_value: z.string().nullish(),
				intercom_attribute_name: z.string().nullish(),
			}),
		),
	}),
	'userAttributes.create': z.looseObject({
		success: z.boolean().nullish(),
		data: z.looseObject({
			id: reference.nullish(),
			name: z.string().nullish(),
			label: z.string().nullish(),
			data_type: z.string().nullish(),
			default_value: z.string().nullish(),
			intercom_attribute_name: z.string().nullish(),
		}),
	}),
	'userAttributes.delete': z.null(),
	'userInvites.list': z.looseObject({
		success: z.boolean().nullish(),
		data: z.array(
			z.looseObject({
				id: reference.nullish(),
				legacy_id: reference.nullish(),
				invited_by: z.string().nullish(),
				invited_email: z.string().nullish(),
				expires_at: z.string().nullish(),
				claimed_by: z.string().nullish(),
				claimed_at: z.string().nullish(),
				user_type: z.string().nullish(),
				seat_type: z.string().nullish(),
				metadata: z.record(z.string(), z.json()).nullish(),
				created_at: z.string().nullish(),
				invite_link: z.string().nullish(),
				groups: z
					.array(
						z.looseObject({
							legacy_id: reference.nullish(),
							id: reference.nullish(),
							name: z.string().nullish(),
						}),
					)
					.nullish(),
			}),
		),
		total_count: numeric.nullish(),
		next_token: z.string().nullish(),
		has_more: z.boolean().nullish(),
	}),
	'userInvites.get': z.looseObject({
		success: z.boolean().nullish(),
		data: z.looseObject({
			id: reference.nullish(),
			legacy_id: reference.nullish(),
			invited_by: z.string().nullish(),
			invited_email: z.string().nullish(),
			expires_at: z.string().nullish(),
			claimed_by: z.string().nullish(),
			claimed_at: z.string().nullish(),
			user_type: z.string().nullish(),
			seat_type: z.string().nullish(),
			metadata: z.record(z.string(), z.json()).nullish(),
			created_at: z.string().nullish(),
			invite_link: z.string().nullish(),
			groups: z
				.array(
					z.looseObject({
						legacy_id: reference.nullish(),
						id: reference.nullish(),
						name: z.string().nullish(),
					}),
				)
				.nullish(),
		}),
	}),
	'userInvites.create': z.looseObject({
		success: z.boolean().nullish(),
		data: z.looseObject({
			id: reference.nullish(),
			legacy_id: reference.nullish(),
			invited_by: z.string().nullish(),
			invited_email: z.string().nullish(),
			expires_at: z.string().nullish(),
			claimed_by: z.string().nullish(),
			claimed_at: z.string().nullish(),
			user_type: z.string().nullish(),
			seat_type: z.string().nullish(),
			metadata: z.record(z.string(), z.json()).nullish(),
			created_at: z.string().nullish(),
			invite_link: z.string().nullish(),
			groups: z
				.array(
					z.looseObject({
						legacy_id: reference.nullish(),
						id: reference.nullish(),
						name: z.string().nullish(),
					}),
				)
				.nullish(),
		}),
	}),
	'userInvites.delete': z.null(),
	'userInvites.setAttribute': z.looseObject({
		success: z.boolean().nullish(),
		data: z.looseObject({ metadata: z.record(z.string(), z.json()).nullish() }),
	}),
	'userInvites.deleteAttribute': z.looseObject({
		success: z.boolean().nullish(),
		data: z.looseObject({ metadata: z.record(z.string(), z.json()).nullish() }),
	}),
	'accessRequests.list': z.looseObject({
		success: z.boolean().nullish(),
		data: z.array(
			z.looseObject({
				id: reference.nullish(),
				status: z.string().nullish(),
				legacy_id: reference.nullish(),
				requesting_email: z.string().nullish(),
				updated_by_id: reference.nullish(),
				created_at: z.string().nullish(),
				updated_at: z.string().nullish(),
			}),
		),
		total_count: numeric.nullish(),
		next_token: z.string().nullish(),
		has_more: z.boolean().nullish(),
	}),
	'accessRequests.get': z.looseObject({
		success: z.boolean().nullish(),
		data: z.looseObject({
			id: reference.nullish(),
			status: z.string().nullish(),
			legacy_id: reference.nullish(),
			requesting_email: z.string().nullish(),
			updated_by_id: reference.nullish(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
		}),
	}),
	'accessRequests.decide': z.looseObject({
		success: z.boolean().nullish(),
		data: z.looseObject({
			id: reference.nullish(),
			status: z.string().nullish(),
			legacy_id: reference.nullish(),
			requesting_email: z.string().nullish(),
			updated_by_id: reference.nullish(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
		}),
	}),
	'accessTokens.list': z.looseObject({
		success: z.boolean().nullish(),
		data: z.array(
			z.looseObject({
				id: reference.nullish(),
				label: z.string().nullish(),
				description: z.string().nullish(),
				last4: z.string().nullish(),
				owner_legacy_id: reference.nullish(),
				scopes: z.array(z.string()).nullish(),
				created_at: z.string().nullish(),
				updated_at: z.string().nullish(),
			}),
		),
		total_count: numeric.nullish(),
		next_token: z.string().nullish(),
		has_more: z.boolean().nullish(),
	}),
	'accessTokens.get': z.looseObject({
		success: z.boolean().nullish(),
		data: z.looseObject({
			id: reference.nullish(),
			label: z.string().nullish(),
			description: z.string().nullish(),
			last4: z.string().nullish(),
			owner_legacy_id: reference.nullish(),
			scopes: z.array(z.string()).nullish(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
		}),
	}),
	'permissions.getAccessList': z.looseObject({
		success: z.boolean().nullish(),
		data: z.looseObject({
			group: z
				.array(
					z.looseObject({
						subject: z
							.looseObject({
								id: reference.nullish(),
								type: z.string().nullish(),
							})
							.nullish(),
						sources: z
							.looseObject({
								direct: z.boolean().nullish(),
								universal: z.boolean().nullish(),
								groups: z
									.array(
										z.looseObject({
											id: reference.nullish(),
											type: z.string().nullish(),
										}),
									)
									.nullish(),
								inherited: z
									.looseObject({
										id: reference.nullish(),
										type: z.string().nullish(),
									})
									.nullish(),
							})
							.nullish(),
						accessLevel: z.string().nullish(),
					}),
				)
				.nullish(),
			user: z
				.array(
					z.looseObject({
						subject: z
							.looseObject({
								id: reference.nullish(),
								type: z.string().nullish(),
							})
							.nullish(),
						sources: z
							.looseObject({
								direct: z.boolean().nullish(),
								universal: z.boolean().nullish(),
								groups: z
									.array(
										z.looseObject({
											id: reference.nullish(),
											type: z.string().nullish(),
										}),
									)
									.nullish(),
								inherited: z
									.looseObject({
										id: reference.nullish(),
										type: z.string().nullish(),
									})
									.nullish(),
							})
							.nullish(),
						accessLevel: z.string().nullish(),
					}),
				)
				.nullish(),
			userInvite: z
				.array(
					z.looseObject({
						subject: z
							.looseObject({
								id: reference.nullish(),
								type: z.string().nullish(),
							})
							.nullish(),
						sources: z
							.looseObject({
								direct: z.boolean().nullish(),
								universal: z.boolean().nullish(),
								groups: z
									.array(
										z.looseObject({
											id: reference.nullish(),
											type: z.string().nullish(),
										}),
									)
									.nullish(),
								inherited: z
									.looseObject({
										id: reference.nullish(),
										type: z.string().nullish(),
									})
									.nullish(),
							})
							.nullish(),
						accessLevel: z.string().nullish(),
					}),
				)
				.nullish(),
		}),
	}),
	'permissions.listObjects': z.looseObject({
		success: z.boolean().nullish(),
		data: z.array(
			z.looseObject({
				type: z.string().nullish(),
				id: reference.nullish(),
				access_level: z.string().nullish(),
			}),
		),
		total_count: numeric.nullish(),
		next_token: z.string().nullish(),
		has_more: z.boolean().nullish(),
	}),
	'permissions.grant': z.looseObject({
		success: z.boolean().nullish(),
		data: z.array(
			z.looseObject({
				type: z.string().nullish(),
				id: reference.nullish(),
				access_level: z.string().nullish(),
			}),
		),
	}),
	'permissions.revoke': z.looseObject({
		success: z.boolean().nullish(),
		data: z.array(
			z.looseObject({
				type: z.string().nullish(),
				id: reference.nullish(),
				access_level: z.string().nullish(),
			}),
		),
	}),
	'roles.list': z.looseObject({
		success: z.boolean().nullish(),
		data: z.array(
			z.looseObject({
				id: reference.nullish(),
				organization_id: reference.nullish(),
				name: z.string().nullish(),
				description: z.string().nullish(),
				is_default_role: z.boolean().nullish(),
				is_legacy_role: z.boolean().nullish(),
				object_scopes: z.array(z.string()).nullish(),
				organization_scopes: z.array(z.string()).nullish(),
				added_dependent_scopes: z.array(z.string()).nullish(),
				created_at: z.string().nullish(),
				updated_at: z.string().nullish(),
			}),
		),
	}),
	'roles.create': z.looseObject({
		id: reference.nullish(),
		organization_id: reference.nullish(),
		name: z.string().nullish(),
		description: z.string().nullish(),
		is_default_role: z.boolean().nullish(),
		is_legacy_role: z.boolean().nullish(),
		object_scopes: z.array(z.string()).nullish(),
		organization_scopes: z.array(z.string()).nullish(),
		added_dependent_scopes: z.array(z.string()).nullish(),
		created_at: z.string().nullish(),
		updated_at: z.string().nullish(),
	}),
	'roles.update': z.looseObject({
		id: reference.nullish(),
		organization_id: reference.nullish(),
		name: z.string().nullish(),
		description: z.string().nullish(),
		is_default_role: z.boolean().nullish(),
		is_legacy_role: z.boolean().nullish(),
		object_scopes: z.array(z.string()).nullish(),
		organization_scopes: z.array(z.string()).nullish(),
		added_dependent_scopes: z.array(z.string()).nullish(),
		created_at: z.string().nullish(),
		updated_at: z.string().nullish(),
	}),
	'roles.delete': z.null(),
	'roles.listGrants': z.looseObject({
		success: z.boolean().nullish(),
		data: z.array(
			z.looseObject({
				id: reference.nullish(),
				role_id: reference.nullish(),
				organization_id: reference.nullish(),
				subject_type: z.string().nullish(),
				subject_id: reference.nullish(),
				object_type: z.string().nullish(),
				object_id: reference.nullish(),
				created_at: z.string().nullish(),
				updated_at: z.string().nullish(),
			}),
		),
		total_count: numeric.nullish(),
		next_token: z.string().nullish(),
		has_more: z.boolean().nullish(),
	}),
	'roles.grant': z.null(),
	'roles.revokeGrant': z.null(),
	'roles.revokeFromSubject': z.null(),
	'resources.list': z.looseObject({
		success: z.boolean().nullish(),
		data: z.array(
			z.looseObject({
				id: reference.nullish(),
				type: z.string().nullish(),
				display_name: z.string().nullish(),
				folder_id: reference.nullish(),
				protected: z.boolean().nullish(),
				data_access_enforced: z.boolean().nullish(),
				created_at: z.string().nullish(),
				updated_at: z.string().nullish(),
			}),
		),
		total_count: numeric.nullish(),
		next_token: z.string().nullish(),
		has_more: z.boolean().nullish(),
	}),
	'resources.get': z.looseObject({
		success: z.boolean().nullish(),
		data: z.looseObject({
			id: reference.nullish(),
			type: z.string().nullish(),
			display_name: z.string().nullish(),
			folder_id: reference.nullish(),
			protected: z.boolean().nullish(),
			data_access_enforced: z.boolean().nullish(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
		}),
	}),
	'resources.create': z.looseObject({
		success: z.boolean().nullish(),
		data: z.looseObject({
			id: reference.nullish(),
			type: z.string().nullish(),
			display_name: z.string().nullish(),
			folder_id: reference.nullish(),
			protected: z.boolean().nullish(),
			data_access_enforced: z.boolean().nullish(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
		}),
	}),
	'resources.rename': z.looseObject({
		success: z.boolean().nullish(),
		data: z.looseObject({
			id: reference.nullish(),
			type: z.string().nullish(),
			display_name: z.string().nullish(),
			folder_id: reference.nullish(),
			protected: z.boolean().nullish(),
			data_access_enforced: z.boolean().nullish(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
		}),
	}),
	'resources.delete': z.null(),
	'resourceConfigurations.list': z.looseObject({
		success: z.boolean().nullish(),
		data: z.array(
			z.looseObject({
				id: reference.nullish(),
				resource: z
					.looseObject({
						id: reference.nullish(),
						type: z.string().nullish(),
						display_name: z.string().nullish(),
						folder_id: reference.nullish(),
						protected: z.boolean().nullish(),
						data_access_enforced: z.boolean().nullish(),
						created_at: z.string().nullish(),
						updated_at: z.string().nullish(),
					})
					.nullish(),
				environment: z
					.looseObject({
						id: reference.nullish(),
						name: z.string().nullish(),
						description: z.string().nullish(),
						color: z.string().nullish(),
						default: z.boolean().nullish(),
						created_at: z.string().nullish(),
						updated_at: z.string().nullish(),
					})
					.nullish(),
				options: z
					.union([
						z.looseObject({
							authentication_options: z
								.union([
									z.looseObject({
										authentication_type: z.string().nullish(),
										azureid_scope: z.string().nullish(),
										azureid_tenant_id: reference.nullish(),
										azureid_client_id: reference.nullish(),
										azureid_client_secret: z.string().nullish(),
										auth_with_default_credential_provider_chain: z
											.boolean()
											.nullish(),
										azure_blob_account_name: z.string().nullish(),
										azure_blob_default_container_name: z.string().nullish(),
									}),
									z.looseObject({
										authentication_type: z.string().nullish(),
										azure_storage_url: z.string().nullish(),
										azure_storage_account_name: z.string().nullish(),
										azure_storage_account_key: z.string().nullish(),
										azure_blob_default_container_name: z.string().nullish(),
									}),
								])
								.nullish(),
						}),
						z.looseObject({
							authentication_options: z
								.looseObject({
									authentication_type: z.string().nullish(),
									sasl_mechanism: z.string().nullish(),
									security_protocol: z.string().nullish(),
									bootstrap_servers: z.string().nullish(),
									username: z.string().nullish(),
									password: z.string().nullish(),
								})
								.nullish(),
						}),
						z.looseObject({
							authentication_options: z
								.union([
									z.looseObject({
										authentication_type: z.string().nullish(),
										basic_username: z.string().nullish(),
										basic_password: z.string().nullish(),
									}),
									z.looseObject({
										bearer_token: z.string().nullish(),
										authentication_type: z.string().nullish(),
									}),
									z.looseObject({
										authentication_type: z.string().nullish(),
										oauth2_audience: z.string().nullish(),
										oauth2_access_token: z.string().nullish(),
										oauth2_access_token_url: z.string().nullish(),
										oauth2_access_token_lifespan_seconds: numeric.nullish(),
										oauth2_auth_url: z.string().nullish(),
										oauth2_client_id: reference.nullish(),
										oauth2_client_secret: z.string().nullish(),
										oauth2_callback_url: z.string().nullish(),
										oauth2_id_token: z.string().nullish(),
										oauth2_refresh_token: z.string().nullish(),
										oauth2_scope: z.string().nullish(),
										oauth2_resource: z.string().nullish(),
										oauth2_share_user_credentials: z.boolean().nullish(),
										verify_session_url: z.string().nullish(),
									}),
									z.looseObject({ authentication_type: z.string().nullish() }),
								])
								.nullish(),
							server_url: z.string().nullish(),
						}),
						z.looseObject({
							database_options: z
								.union([
									z.looseObject({
										host: z.string().nullish(),
										port: z.string().nullish(),
										name: z.string().nullish(),
										username: z.string().nullish(),
										password: z.string().nullish(),
										ssl_settings: z
											.looseObject({
												enabled: z.boolean().nullish(),
												client_key: z.string().nullish(),
												client_cert: z.string().nullish(),
												ca_cert: z.string().nullish(),
											})
											.nullish(),
										ssh_tunnel_options: z
											.looseObject({
												enabled: z.boolean().nullish(),
												host: z.string().nullish(),
												port: z.string().nullish(),
												username: z.string().nullish(),
												password: z.string().nullish(),
												private_key_name: z.string().nullish(),
											})
											.nullish(),
										disable_converting_queries_to_prepared_statements: z
											.boolean()
											.nullish(),
										show_write_gui_only: z.boolean().nullish(),
									}),
									z.looseObject({
										connection_string: z.string().nullish(),
										disable_converting_queries_to_prepared_statements: z
											.boolean()
											.nullish(),
										show_write_gui_only: z.boolean().nullish(),
									}),
								])
								.nullish(),
						}),
						z.looseObject({
							database_options: z
								.looseObject({
									host: z.string().nullish(),
									port: z.string().nullish(),
									name: z.string().nullish(),
									username: z.string().nullish(),
									password: z.string().nullish(),
									ssl_settings: z
										.looseObject({
											enabled: z.boolean().nullish(),
											client_key: z.string().nullish(),
											client_cert: z.string().nullish(),
											ca_cert: z.string().nullish(),
										})
										.nullish(),
									ssh_tunnel_options: z
										.looseObject({
											enabled: z.boolean().nullish(),
											host: z.string().nullish(),
											port: z.string().nullish(),
											username: z.string().nullish(),
											password: z.string().nullish(),
											private_key_name: z.string().nullish(),
										})
										.nullish(),
									disable_converting_queries_to_prepared_statements: z
										.boolean()
										.nullish(),
									show_write_gui_only: z.boolean().nullish(),
									use_dynamic_database_names: z.boolean().nullish(),
									use_dynamic_database_hosts: z.boolean().nullish(),
									convert_mysql_dates_to_javascript: z.boolean().nullish(),
								})
								.nullish(),
						}),
						z.looseObject({
							database_options: z
								.looseObject({
									host: z.string().nullish(),
									port: z.string().nullish(),
									name: z.string().nullish(),
									username: z.string().nullish(),
									password: z.string().nullish(),
									ssl_settings: z
										.looseObject({ enabled: z.boolean().nullish() })
										.nullish(),
									disable_converting_queries_to_prepared_statements: z
										.boolean()
										.nullish(),
									show_write_gui_only: z.boolean().nullish(),
								})
								.nullish(),
						}),
						z.looseObject({
							account_identifier: z.string().nullish(),
							database_options: z
								.looseObject({
									name: z.string().nullish(),
									schema: z.string().nullish(),
									warehouse: z.string().nullish(),
									disable_converting_queries_to_prepared_statements: z
										.boolean()
										.nullish(),
									show_write_gui_only: z.boolean().nullish(),
								})
								.nullish(),
							user_role: z.string().nullish(),
							authentication_options: z
								.union([
									z.looseObject({
										bearer_token: z.string().nullish(),
										authentication_type: z.string().nullish(),
									}),
									z.looseObject({
										authentication_type: z.string().nullish(),
										username: z.string().nullish(),
										password: z.string().nullish(),
									}),
									z.looseObject({
										authentication_type: z.string().nullish(),
										username: z.string().nullish(),
										private_key: z.string().nullish(),
										private_key_passphrase: z.string().nullish(),
									}),
									z.looseObject({
										authentication_type: z.string().nullish(),
										oauth2_client_id: reference.nullish(),
										oauth2_client_secret: z.string().nullish(),
										oauth2_callback_url: z.string().nullish(),
										use_snowflake_partner_oauth: z.boolean().nullish(),
									}),
								])
								.nullish(),
						}),
						z.looseObject({
							base_url: z.string().nullish(),
							url_parameters: z.array(z.array(z.string())).nullish(),
							headers: z.array(z.array(z.string())).nullish(),
							extra_body_values: z.array(z.array(z.string())).nullish(),
							cookies_to_forward: z.array(z.string()).nullish(),
							forward_all_cookies: z.boolean().nullish(),
							authentication_options: z
								.union([
									z.looseObject({
										authentication_type: z.string().nullish(),
										auth0_domain: z.string().nullish(),
										auth0_client_id: reference.nullish(),
										auth0_client_secret: z.string().nullish(),
										auth0_custom_audience: z.string().nullish(),
									}),
									z.looseObject({
										amazon_aws_region: z.string().nullish(),
										amazon_access_key_id: reference.nullish(),
										amazon_secret_access_key: z.string().nullish(),
										assume_role: z.string().nullish(),
										auth_with_default_credential_provider_chain: z
											.boolean()
											.nullish(),
										authentication_type: z.string().nullish(),
										amazon_service_name: z.string().nullish(),
										enable_awsv4_authentication_via_headers: z
											.boolean()
											.nullish(),
									}),
									z.looseObject({
										authentication_type: z.string().nullish(),
										azureid_scope: z.string().nullish(),
										azureid_tenant_id: reference.nullish(),
										azureid_client_id: reference.nullish(),
										azureid_client_secret: z.string().nullish(),
										auth_with_default_credential_provider_chain: z
											.boolean()
											.nullish(),
									}),
									z.looseObject({
										authentication_type: z.string().nullish(),
										basic_username: z.string().nullish(),
										basic_password: z.string().nullish(),
									}),
									z.looseObject({
										bearer_token: z.string().nullish(),
										authentication_type: z.string().nullish(),
									}),
									z.looseObject({
										authentication_type: z.string().nullish(),
										digest_username: z.string().nullish(),
										digest_password: z.string().nullish(),
									}),
									z.looseObject({ authentication_type: z.string().nullish() }),
									z.looseObject({
										authentication_type: z.string().nullish(),
										oauth1_signature_method: z.string().nullish(),
										oauth1_consumer_key: z.string().nullish(),
										oauth1_consumer_secret: z.string().nullish(),
										oauth1_token_key: z.string().nullish(),
										oauth1_token_secret: z.string().nullish(),
										oauth1_realm_parameter: z.string().nullish(),
									}),
									z.looseObject({
										authentication_type: z.string().nullish(),
										oauth2_audience: z.string().nullish(),
										oauth2_access_token: z.string().nullish(),
										oauth2_access_token_url: z.string().nullish(),
										oauth2_access_token_lifespan_seconds: numeric.nullish(),
										oauth2_auth_url: z.string().nullish(),
										oauth2_client_id: reference.nullish(),
										oauth2_client_secret: z.string().nullish(),
										oauth2_callback_url: z.string().nullish(),
										oauth2_id_token: z.string().nullish(),
										oauth2_refresh_token: z.string().nullish(),
										oauth2_scope: z.string().nullish(),
										oauth2_resource: z.string().nullish(),
										oauth2_share_user_credentials: z.boolean().nullish(),
										verify_session_url: z.string().nullish(),
									}),
									z.looseObject({
										authentication_type: z.string().nullish(),
										raw_authorization_scheme: z.string().nullish(),
									}),
									z.looseObject({
										authentication_type: z.string().nullish(),
										service_account_key: z.string().nullish(),
										service_account_scope: z.string().nullish(),
									}),
									z.looseObject({
										authentication_type: z.string().nullish(),
										session_cookie_name: z.string().nullish(),
										verify_session_url: z.string().nullish(),
									}),
								])
								.nullish(),
						}),
						z.looseObject({
							authentication_options: z
								.union([
									z.looseObject({
										authentication_type: z.string().nullish(),
										auth0_domain: z.string().nullish(),
										auth0_client_id: reference.nullish(),
										auth0_client_secret: z.string().nullish(),
										auth0_custom_audience: z.string().nullish(),
									}),
									z.looseObject({
										bearer_token: z.string().nullish(),
										authentication_type: z.string().nullish(),
									}),
									z.looseObject({
										authentication_type: z.string().nullish(),
										oauth2_audience: z.string().nullish(),
										oauth2_access_token: z.string().nullish(),
										oauth2_access_token_url: z.string().nullish(),
										oauth2_access_token_lifespan_seconds: numeric.nullish(),
										oauth2_auth_url: z.string().nullish(),
										oauth2_client_id: reference.nullish(),
										oauth2_client_secret: z.string().nullish(),
										oauth2_callback_url: z.string().nullish(),
										oauth2_id_token: z.string().nullish(),
										oauth2_refresh_token: z.string().nullish(),
										oauth2_scope: z.string().nullish(),
										oauth2_resource: z.string().nullish(),
										oauth2_share_user_credentials: z.boolean().nullish(),
										verify_session_url: z.string().nullish(),
									}),
									z.looseObject({ authentication_type: z.string().nullish() }),
								])
								.nullish(),
							max_receive_message_length: z.string().nullish(),
							max_send_message_length: z.string().nullish(),
							metadata: z.array(z.array(z.string())).nullish(),
							options: z.json().nullish(),
							proto_file_url: z.string().nullish(),
							proto_file_url_headers: z.array(z.array(z.string())).nullish(),
							proto_source: z.string().nullish(),
							service_name: z.string().nullish(),
							service_names: z.array(z.string()).nullish(),
							verify_session_action_enabled: z.boolean().nullish(),
							enable_connection_pooling: z.boolean().nullish(),
						}),
						z.looseObject({
							authentication_options: z
								.looseObject({
									amazon_aws_region: z.string().nullish(),
									amazon_access_key_id: reference.nullish(),
									amazon_secret_access_key: z.string().nullish(),
									assume_role: z.string().nullish(),
									auth_with_default_credential_provider_chain: z
										.boolean()
										.nullish(),
									authentication_type: z.string().nullish(),
								})
								.nullish(),
						}),
						z.looseObject({
							authentication_options: z
								.looseObject({
									amazon_aws_region: z.string().nullish(),
									amazon_access_key_id: reference.nullish(),
									amazon_secret_access_key: z.string().nullish(),
									assume_role: z.string().nullish(),
									auth_with_default_credential_provider_chain: z
										.boolean()
										.nullish(),
									authentication_type: z.string().nullish(),
								})
								.nullish(),
							queue_name_prefix: z.string().nullish(),
						}),
						z.union([
							z.looseObject({
								key_source: z.string().nullish(),
								base_url: z.string().nullish(),
								api_key: z.string().nullish(),
								custom_headers: z.array(z.array(z.string())).nullish(),
								updated_app_builder_enabled: z.boolean().nullish(),
							}),
							z.looseObject({
								key_source: z.string().nullish(),
								updated_app_builder_enabled: z.boolean().nullish(),
							}),
						]),
						z.looseObject({
							key_source: z.string().nullish(),
							region: z.string().nullish(),
							access_key_id: reference.nullish(),
							secret_access_key: z.string().nullish(),
							session_token: z.string().nullish(),
							assume_role: z.string().nullish(),
							custom_headers: z.array(z.array(z.string())).nullish(),
							auth_with_default_credential_provider_chain: z
								.boolean()
								.nullish(),
							updated_app_builder_enabled: z.boolean().nullish(),
						}),
						z.looseObject({
							key_source: z.string().nullish(),
							base_url: z.string().nullish(),
							api_key: z.string().nullish(),
							deployment_names: z.array(z.string()).nullish(),
							api_version: z.string().nullish(),
							custom_headers: z.array(z.array(z.string())).nullish(),
							updated_app_builder_enabled: z.boolean().nullish(),
						}),
						z.looseObject({
							key_source: z.string().nullish(),
							base_url: z.string().nullish(),
							api_key: z.string().nullish(),
							web_grounding_enabled: z.boolean().nullish(),
							custom_headers: z.array(z.array(z.string())).nullish(),
							updated_app_builder_enabled: z.boolean().nullish(),
						}),
						z.looseObject({
							key_source: z.string().nullish(),
							project_id: reference.nullish(),
							location: z.string().nullish(),
							service_account_key: z.string().nullish(),
							updated_app_builder_enabled: z.boolean().nullish(),
						}),
						z.looseObject({
							key_source: z.string().nullish(),
							base_url: z.string().nullish(),
							api_key: z.string().nullish(),
							compatible_schema: z.string().nullish(),
							model_list: z.array(z.string()).nullish(),
							model_capabilities: z
								.record(
									z.string(),
									z.looseObject({
										supports_adaptive_thinking: z.boolean().nullish(),
										supports_responses_api: z.boolean().nullish(),
										supports_chat_completions: z.boolean().nullish(),
									}),
								)
								.nullish(),
							custom_headers: z.array(z.array(z.string())).nullish(),
							updated_app_builder_enabled: z.boolean().nullish(),
						}),
						z.record(z.string(), z.json()),
					])
					.nullish(),
				created_at: z.string().nullish(),
				updated_at: z.string().nullish(),
			}),
		),
		total_count: numeric.nullish(),
		next_token: z.string().nullish(),
		has_more: z.boolean().nullish(),
	}),
	'resourceConfigurations.get': z.looseObject({
		id: reference.nullish(),
		resource: z
			.looseObject({
				id: reference.nullish(),
				type: z.string().nullish(),
				display_name: z.string().nullish(),
				folder_id: reference.nullish(),
				protected: z.boolean().nullish(),
				data_access_enforced: z.boolean().nullish(),
				created_at: z.string().nullish(),
				updated_at: z.string().nullish(),
			})
			.nullish(),
		environment: z
			.looseObject({
				id: reference.nullish(),
				name: z.string().nullish(),
				description: z.string().nullish(),
				color: z.string().nullish(),
				default: z.boolean().nullish(),
				created_at: z.string().nullish(),
				updated_at: z.string().nullish(),
			})
			.nullish(),
		options: z
			.union([
				z.looseObject({
					authentication_options: z
						.union([
							z.looseObject({
								authentication_type: z.string().nullish(),
								azureid_scope: z.string().nullish(),
								azureid_tenant_id: reference.nullish(),
								azureid_client_id: reference.nullish(),
								azureid_client_secret: z.string().nullish(),
								auth_with_default_credential_provider_chain: z
									.boolean()
									.nullish(),
								azure_blob_account_name: z.string().nullish(),
								azure_blob_default_container_name: z.string().nullish(),
							}),
							z.looseObject({
								authentication_type: z.string().nullish(),
								azure_storage_url: z.string().nullish(),
								azure_storage_account_name: z.string().nullish(),
								azure_storage_account_key: z.string().nullish(),
								azure_blob_default_container_name: z.string().nullish(),
							}),
						])
						.nullish(),
				}),
				z.looseObject({
					authentication_options: z
						.looseObject({
							authentication_type: z.string().nullish(),
							sasl_mechanism: z.string().nullish(),
							security_protocol: z.string().nullish(),
							bootstrap_servers: z.string().nullish(),
							username: z.string().nullish(),
							password: z.string().nullish(),
						})
						.nullish(),
				}),
				z.looseObject({
					authentication_options: z
						.union([
							z.looseObject({
								authentication_type: z.string().nullish(),
								basic_username: z.string().nullish(),
								basic_password: z.string().nullish(),
							}),
							z.looseObject({
								bearer_token: z.string().nullish(),
								authentication_type: z.string().nullish(),
							}),
							z.looseObject({
								authentication_type: z.string().nullish(),
								oauth2_audience: z.string().nullish(),
								oauth2_access_token: z.string().nullish(),
								oauth2_access_token_url: z.string().nullish(),
								oauth2_access_token_lifespan_seconds: numeric.nullish(),
								oauth2_auth_url: z.string().nullish(),
								oauth2_client_id: reference.nullish(),
								oauth2_client_secret: z.string().nullish(),
								oauth2_callback_url: z.string().nullish(),
								oauth2_id_token: z.string().nullish(),
								oauth2_refresh_token: z.string().nullish(),
								oauth2_scope: z.string().nullish(),
								oauth2_resource: z.string().nullish(),
								oauth2_share_user_credentials: z.boolean().nullish(),
								verify_session_url: z.string().nullish(),
							}),
							z.looseObject({ authentication_type: z.string().nullish() }),
						])
						.nullish(),
					server_url: z.string().nullish(),
				}),
				z.looseObject({
					database_options: z
						.union([
							z.looseObject({
								host: z.string().nullish(),
								port: z.string().nullish(),
								name: z.string().nullish(),
								username: z.string().nullish(),
								password: z.string().nullish(),
								ssl_settings: z
									.looseObject({
										enabled: z.boolean().nullish(),
										client_key: z.string().nullish(),
										client_cert: z.string().nullish(),
										ca_cert: z.string().nullish(),
									})
									.nullish(),
								ssh_tunnel_options: z
									.looseObject({
										enabled: z.boolean().nullish(),
										host: z.string().nullish(),
										port: z.string().nullish(),
										username: z.string().nullish(),
										password: z.string().nullish(),
										private_key_name: z.string().nullish(),
									})
									.nullish(),
								disable_converting_queries_to_prepared_statements: z
									.boolean()
									.nullish(),
								show_write_gui_only: z.boolean().nullish(),
							}),
							z.looseObject({
								connection_string: z.string().nullish(),
								disable_converting_queries_to_prepared_statements: z
									.boolean()
									.nullish(),
								show_write_gui_only: z.boolean().nullish(),
							}),
						])
						.nullish(),
				}),
				z.looseObject({
					database_options: z
						.looseObject({
							host: z.string().nullish(),
							port: z.string().nullish(),
							name: z.string().nullish(),
							username: z.string().nullish(),
							password: z.string().nullish(),
							ssl_settings: z
								.looseObject({
									enabled: z.boolean().nullish(),
									client_key: z.string().nullish(),
									client_cert: z.string().nullish(),
									ca_cert: z.string().nullish(),
								})
								.nullish(),
							ssh_tunnel_options: z
								.looseObject({
									enabled: z.boolean().nullish(),
									host: z.string().nullish(),
									port: z.string().nullish(),
									username: z.string().nullish(),
									password: z.string().nullish(),
									private_key_name: z.string().nullish(),
								})
								.nullish(),
							disable_converting_queries_to_prepared_statements: z
								.boolean()
								.nullish(),
							show_write_gui_only: z.boolean().nullish(),
							use_dynamic_database_names: z.boolean().nullish(),
							use_dynamic_database_hosts: z.boolean().nullish(),
							convert_mysql_dates_to_javascript: z.boolean().nullish(),
						})
						.nullish(),
				}),
				z.looseObject({
					database_options: z
						.looseObject({
							host: z.string().nullish(),
							port: z.string().nullish(),
							name: z.string().nullish(),
							username: z.string().nullish(),
							password: z.string().nullish(),
							ssl_settings: z
								.looseObject({ enabled: z.boolean().nullish() })
								.nullish(),
							disable_converting_queries_to_prepared_statements: z
								.boolean()
								.nullish(),
							show_write_gui_only: z.boolean().nullish(),
						})
						.nullish(),
				}),
				z.looseObject({
					account_identifier: z.string().nullish(),
					database_options: z
						.looseObject({
							name: z.string().nullish(),
							schema: z.string().nullish(),
							warehouse: z.string().nullish(),
							disable_converting_queries_to_prepared_statements: z
								.boolean()
								.nullish(),
							show_write_gui_only: z.boolean().nullish(),
						})
						.nullish(),
					user_role: z.string().nullish(),
					authentication_options: z
						.union([
							z.looseObject({
								bearer_token: z.string().nullish(),
								authentication_type: z.string().nullish(),
							}),
							z.looseObject({
								authentication_type: z.string().nullish(),
								username: z.string().nullish(),
								password: z.string().nullish(),
							}),
							z.looseObject({
								authentication_type: z.string().nullish(),
								username: z.string().nullish(),
								private_key: z.string().nullish(),
								private_key_passphrase: z.string().nullish(),
							}),
							z.looseObject({
								authentication_type: z.string().nullish(),
								oauth2_client_id: reference.nullish(),
								oauth2_client_secret: z.string().nullish(),
								oauth2_callback_url: z.string().nullish(),
								use_snowflake_partner_oauth: z.boolean().nullish(),
							}),
						])
						.nullish(),
				}),
				z.looseObject({
					base_url: z.string().nullish(),
					url_parameters: z.array(z.array(z.string())).nullish(),
					headers: z.array(z.array(z.string())).nullish(),
					extra_body_values: z.array(z.array(z.string())).nullish(),
					cookies_to_forward: z.array(z.string()).nullish(),
					forward_all_cookies: z.boolean().nullish(),
					authentication_options: z
						.union([
							z.looseObject({
								authentication_type: z.string().nullish(),
								auth0_domain: z.string().nullish(),
								auth0_client_id: reference.nullish(),
								auth0_client_secret: z.string().nullish(),
								auth0_custom_audience: z.string().nullish(),
							}),
							z.looseObject({
								amazon_aws_region: z.string().nullish(),
								amazon_access_key_id: reference.nullish(),
								amazon_secret_access_key: z.string().nullish(),
								assume_role: z.string().nullish(),
								auth_with_default_credential_provider_chain: z
									.boolean()
									.nullish(),
								authentication_type: z.string().nullish(),
								amazon_service_name: z.string().nullish(),
								enable_awsv4_authentication_via_headers: z.boolean().nullish(),
							}),
							z.looseObject({
								authentication_type: z.string().nullish(),
								azureid_scope: z.string().nullish(),
								azureid_tenant_id: reference.nullish(),
								azureid_client_id: reference.nullish(),
								azureid_client_secret: z.string().nullish(),
								auth_with_default_credential_provider_chain: z
									.boolean()
									.nullish(),
							}),
							z.looseObject({
								authentication_type: z.string().nullish(),
								basic_username: z.string().nullish(),
								basic_password: z.string().nullish(),
							}),
							z.looseObject({
								bearer_token: z.string().nullish(),
								authentication_type: z.string().nullish(),
							}),
							z.looseObject({
								authentication_type: z.string().nullish(),
								digest_username: z.string().nullish(),
								digest_password: z.string().nullish(),
							}),
							z.looseObject({ authentication_type: z.string().nullish() }),
							z.looseObject({
								authentication_type: z.string().nullish(),
								oauth1_signature_method: z.string().nullish(),
								oauth1_consumer_key: z.string().nullish(),
								oauth1_consumer_secret: z.string().nullish(),
								oauth1_token_key: z.string().nullish(),
								oauth1_token_secret: z.string().nullish(),
								oauth1_realm_parameter: z.string().nullish(),
							}),
							z.looseObject({
								authentication_type: z.string().nullish(),
								oauth2_audience: z.string().nullish(),
								oauth2_access_token: z.string().nullish(),
								oauth2_access_token_url: z.string().nullish(),
								oauth2_access_token_lifespan_seconds: numeric.nullish(),
								oauth2_auth_url: z.string().nullish(),
								oauth2_client_id: reference.nullish(),
								oauth2_client_secret: z.string().nullish(),
								oauth2_callback_url: z.string().nullish(),
								oauth2_id_token: z.string().nullish(),
								oauth2_refresh_token: z.string().nullish(),
								oauth2_scope: z.string().nullish(),
								oauth2_resource: z.string().nullish(),
								oauth2_share_user_credentials: z.boolean().nullish(),
								verify_session_url: z.string().nullish(),
							}),
							z.looseObject({
								authentication_type: z.string().nullish(),
								raw_authorization_scheme: z.string().nullish(),
							}),
							z.looseObject({
								authentication_type: z.string().nullish(),
								service_account_key: z.string().nullish(),
								service_account_scope: z.string().nullish(),
							}),
							z.looseObject({
								authentication_type: z.string().nullish(),
								session_cookie_name: z.string().nullish(),
								verify_session_url: z.string().nullish(),
							}),
						])
						.nullish(),
				}),
				z.looseObject({
					authentication_options: z
						.union([
							z.looseObject({
								authentication_type: z.string().nullish(),
								auth0_domain: z.string().nullish(),
								auth0_client_id: reference.nullish(),
								auth0_client_secret: z.string().nullish(),
								auth0_custom_audience: z.string().nullish(),
							}),
							z.looseObject({
								bearer_token: z.string().nullish(),
								authentication_type: z.string().nullish(),
							}),
							z.looseObject({
								authentication_type: z.string().nullish(),
								oauth2_audience: z.string().nullish(),
								oauth2_access_token: z.string().nullish(),
								oauth2_access_token_url: z.string().nullish(),
								oauth2_access_token_lifespan_seconds: numeric.nullish(),
								oauth2_auth_url: z.string().nullish(),
								oauth2_client_id: reference.nullish(),
								oauth2_client_secret: z.string().nullish(),
								oauth2_callback_url: z.string().nullish(),
								oauth2_id_token: z.string().nullish(),
								oauth2_refresh_token: z.string().nullish(),
								oauth2_scope: z.string().nullish(),
								oauth2_resource: z.string().nullish(),
								oauth2_share_user_credentials: z.boolean().nullish(),
								verify_session_url: z.string().nullish(),
							}),
							z.looseObject({ authentication_type: z.string().nullish() }),
						])
						.nullish(),
					max_receive_message_length: z.string().nullish(),
					max_send_message_length: z.string().nullish(),
					metadata: z.array(z.array(z.string())).nullish(),
					options: z.json().nullish(),
					proto_file_url: z.string().nullish(),
					proto_file_url_headers: z.array(z.array(z.string())).nullish(),
					proto_source: z.string().nullish(),
					service_name: z.string().nullish(),
					service_names: z.array(z.string()).nullish(),
					verify_session_action_enabled: z.boolean().nullish(),
					enable_connection_pooling: z.boolean().nullish(),
				}),
				z.looseObject({
					authentication_options: z
						.looseObject({
							amazon_aws_region: z.string().nullish(),
							amazon_access_key_id: reference.nullish(),
							amazon_secret_access_key: z.string().nullish(),
							assume_role: z.string().nullish(),
							auth_with_default_credential_provider_chain: z
								.boolean()
								.nullish(),
							authentication_type: z.string().nullish(),
						})
						.nullish(),
				}),
				z.looseObject({
					authentication_options: z
						.looseObject({
							amazon_aws_region: z.string().nullish(),
							amazon_access_key_id: reference.nullish(),
							amazon_secret_access_key: z.string().nullish(),
							assume_role: z.string().nullish(),
							auth_with_default_credential_provider_chain: z
								.boolean()
								.nullish(),
							authentication_type: z.string().nullish(),
						})
						.nullish(),
					queue_name_prefix: z.string().nullish(),
				}),
				z.union([
					z.looseObject({
						key_source: z.string().nullish(),
						base_url: z.string().nullish(),
						api_key: z.string().nullish(),
						custom_headers: z.array(z.array(z.string())).nullish(),
						updated_app_builder_enabled: z.boolean().nullish(),
					}),
					z.looseObject({
						key_source: z.string().nullish(),
						updated_app_builder_enabled: z.boolean().nullish(),
					}),
				]),
				z.looseObject({
					key_source: z.string().nullish(),
					region: z.string().nullish(),
					access_key_id: reference.nullish(),
					secret_access_key: z.string().nullish(),
					session_token: z.string().nullish(),
					assume_role: z.string().nullish(),
					custom_headers: z.array(z.array(z.string())).nullish(),
					auth_with_default_credential_provider_chain: z.boolean().nullish(),
					updated_app_builder_enabled: z.boolean().nullish(),
				}),
				z.looseObject({
					key_source: z.string().nullish(),
					base_url: z.string().nullish(),
					api_key: z.string().nullish(),
					deployment_names: z.array(z.string()).nullish(),
					api_version: z.string().nullish(),
					custom_headers: z.array(z.array(z.string())).nullish(),
					updated_app_builder_enabled: z.boolean().nullish(),
				}),
				z.looseObject({
					key_source: z.string().nullish(),
					base_url: z.string().nullish(),
					api_key: z.string().nullish(),
					web_grounding_enabled: z.boolean().nullish(),
					custom_headers: z.array(z.array(z.string())).nullish(),
					updated_app_builder_enabled: z.boolean().nullish(),
				}),
				z.looseObject({
					key_source: z.string().nullish(),
					project_id: reference.nullish(),
					location: z.string().nullish(),
					service_account_key: z.string().nullish(),
					updated_app_builder_enabled: z.boolean().nullish(),
				}),
				z.looseObject({
					key_source: z.string().nullish(),
					base_url: z.string().nullish(),
					api_key: z.string().nullish(),
					compatible_schema: z.string().nullish(),
					model_list: z.array(z.string()).nullish(),
					model_capabilities: z
						.record(
							z.string(),
							z.looseObject({
								supports_adaptive_thinking: z.boolean().nullish(),
								supports_responses_api: z.boolean().nullish(),
								supports_chat_completions: z.boolean().nullish(),
							}),
						)
						.nullish(),
					custom_headers: z.array(z.array(z.string())).nullish(),
					updated_app_builder_enabled: z.boolean().nullish(),
				}),
				z.record(z.string(), z.json()),
			])
			.nullish(),
		created_at: z.string().nullish(),
		updated_at: z.string().nullish(),
	}),
	'resourceConfigurations.create': z.looseObject({
		success: z.boolean().nullish(),
		data: z.looseObject({
			id: reference.nullish(),
			resource: z
				.looseObject({
					id: reference.nullish(),
					type: z.string().nullish(),
					display_name: z.string().nullish(),
					folder_id: reference.nullish(),
					protected: z.boolean().nullish(),
					data_access_enforced: z.boolean().nullish(),
					created_at: z.string().nullish(),
					updated_at: z.string().nullish(),
				})
				.nullish(),
			environment: z
				.looseObject({
					id: reference.nullish(),
					name: z.string().nullish(),
					description: z.string().nullish(),
					color: z.string().nullish(),
					default: z.boolean().nullish(),
					created_at: z.string().nullish(),
					updated_at: z.string().nullish(),
				})
				.nullish(),
			options: z
				.union([
					z.looseObject({
						authentication_options: z
							.union([
								z.looseObject({
									authentication_type: z.string().nullish(),
									azureid_scope: z.string().nullish(),
									azureid_tenant_id: reference.nullish(),
									azureid_client_id: reference.nullish(),
									azureid_client_secret: z.string().nullish(),
									auth_with_default_credential_provider_chain: z
										.boolean()
										.nullish(),
									azure_blob_account_name: z.string().nullish(),
									azure_blob_default_container_name: z.string().nullish(),
								}),
								z.looseObject({
									authentication_type: z.string().nullish(),
									azure_storage_url: z.string().nullish(),
									azure_storage_account_name: z.string().nullish(),
									azure_storage_account_key: z.string().nullish(),
									azure_blob_default_container_name: z.string().nullish(),
								}),
							])
							.nullish(),
					}),
					z.looseObject({
						authentication_options: z
							.looseObject({
								authentication_type: z.string().nullish(),
								sasl_mechanism: z.string().nullish(),
								security_protocol: z.string().nullish(),
								bootstrap_servers: z.string().nullish(),
								username: z.string().nullish(),
								password: z.string().nullish(),
							})
							.nullish(),
					}),
					z.looseObject({
						authentication_options: z
							.union([
								z.looseObject({
									authentication_type: z.string().nullish(),
									basic_username: z.string().nullish(),
									basic_password: z.string().nullish(),
								}),
								z.looseObject({
									bearer_token: z.string().nullish(),
									authentication_type: z.string().nullish(),
								}),
								z.looseObject({
									authentication_type: z.string().nullish(),
									oauth2_audience: z.string().nullish(),
									oauth2_access_token: z.string().nullish(),
									oauth2_access_token_url: z.string().nullish(),
									oauth2_access_token_lifespan_seconds: numeric.nullish(),
									oauth2_auth_url: z.string().nullish(),
									oauth2_client_id: reference.nullish(),
									oauth2_client_secret: z.string().nullish(),
									oauth2_callback_url: z.string().nullish(),
									oauth2_id_token: z.string().nullish(),
									oauth2_refresh_token: z.string().nullish(),
									oauth2_scope: z.string().nullish(),
									oauth2_resource: z.string().nullish(),
									oauth2_share_user_credentials: z.boolean().nullish(),
									verify_session_url: z.string().nullish(),
								}),
								z.looseObject({ authentication_type: z.string().nullish() }),
							])
							.nullish(),
						server_url: z.string().nullish(),
					}),
					z.looseObject({
						database_options: z
							.union([
								z.looseObject({
									host: z.string().nullish(),
									port: z.string().nullish(),
									name: z.string().nullish(),
									username: z.string().nullish(),
									password: z.string().nullish(),
									ssl_settings: z
										.looseObject({
											enabled: z.boolean().nullish(),
											client_key: z.string().nullish(),
											client_cert: z.string().nullish(),
											ca_cert: z.string().nullish(),
										})
										.nullish(),
									ssh_tunnel_options: z
										.looseObject({
											enabled: z.boolean().nullish(),
											host: z.string().nullish(),
											port: z.string().nullish(),
											username: z.string().nullish(),
											password: z.string().nullish(),
											private_key_name: z.string().nullish(),
										})
										.nullish(),
									disable_converting_queries_to_prepared_statements: z
										.boolean()
										.nullish(),
									show_write_gui_only: z.boolean().nullish(),
								}),
								z.looseObject({
									connection_string: z.string().nullish(),
									disable_converting_queries_to_prepared_statements: z
										.boolean()
										.nullish(),
									show_write_gui_only: z.boolean().nullish(),
								}),
							])
							.nullish(),
					}),
					z.looseObject({
						database_options: z
							.looseObject({
								host: z.string().nullish(),
								port: z.string().nullish(),
								name: z.string().nullish(),
								username: z.string().nullish(),
								password: z.string().nullish(),
								ssl_settings: z
									.looseObject({
										enabled: z.boolean().nullish(),
										client_key: z.string().nullish(),
										client_cert: z.string().nullish(),
										ca_cert: z.string().nullish(),
									})
									.nullish(),
								ssh_tunnel_options: z
									.looseObject({
										enabled: z.boolean().nullish(),
										host: z.string().nullish(),
										port: z.string().nullish(),
										username: z.string().nullish(),
										password: z.string().nullish(),
										private_key_name: z.string().nullish(),
									})
									.nullish(),
								disable_converting_queries_to_prepared_statements: z
									.boolean()
									.nullish(),
								show_write_gui_only: z.boolean().nullish(),
								use_dynamic_database_names: z.boolean().nullish(),
								use_dynamic_database_hosts: z.boolean().nullish(),
								convert_mysql_dates_to_javascript: z.boolean().nullish(),
							})
							.nullish(),
					}),
					z.looseObject({
						database_options: z
							.looseObject({
								host: z.string().nullish(),
								port: z.string().nullish(),
								name: z.string().nullish(),
								username: z.string().nullish(),
								password: z.string().nullish(),
								ssl_settings: z
									.looseObject({ enabled: z.boolean().nullish() })
									.nullish(),
								disable_converting_queries_to_prepared_statements: z
									.boolean()
									.nullish(),
								show_write_gui_only: z.boolean().nullish(),
							})
							.nullish(),
					}),
					z.looseObject({
						account_identifier: z.string().nullish(),
						database_options: z
							.looseObject({
								name: z.string().nullish(),
								schema: z.string().nullish(),
								warehouse: z.string().nullish(),
								disable_converting_queries_to_prepared_statements: z
									.boolean()
									.nullish(),
								show_write_gui_only: z.boolean().nullish(),
							})
							.nullish(),
						user_role: z.string().nullish(),
						authentication_options: z
							.union([
								z.looseObject({
									bearer_token: z.string().nullish(),
									authentication_type: z.string().nullish(),
								}),
								z.looseObject({
									authentication_type: z.string().nullish(),
									username: z.string().nullish(),
									password: z.string().nullish(),
								}),
								z.looseObject({
									authentication_type: z.string().nullish(),
									username: z.string().nullish(),
									private_key: z.string().nullish(),
									private_key_passphrase: z.string().nullish(),
								}),
								z.looseObject({
									authentication_type: z.string().nullish(),
									oauth2_client_id: reference.nullish(),
									oauth2_client_secret: z.string().nullish(),
									oauth2_callback_url: z.string().nullish(),
									use_snowflake_partner_oauth: z.boolean().nullish(),
								}),
							])
							.nullish(),
					}),
					z.looseObject({
						base_url: z.string().nullish(),
						url_parameters: z.array(z.array(z.string())).nullish(),
						headers: z.array(z.array(z.string())).nullish(),
						extra_body_values: z.array(z.array(z.string())).nullish(),
						cookies_to_forward: z.array(z.string()).nullish(),
						forward_all_cookies: z.boolean().nullish(),
						authentication_options: z
							.union([
								z.looseObject({
									authentication_type: z.string().nullish(),
									auth0_domain: z.string().nullish(),
									auth0_client_id: reference.nullish(),
									auth0_client_secret: z.string().nullish(),
									auth0_custom_audience: z.string().nullish(),
								}),
								z.looseObject({
									amazon_aws_region: z.string().nullish(),
									amazon_access_key_id: reference.nullish(),
									amazon_secret_access_key: z.string().nullish(),
									assume_role: z.string().nullish(),
									auth_with_default_credential_provider_chain: z
										.boolean()
										.nullish(),
									authentication_type: z.string().nullish(),
									amazon_service_name: z.string().nullish(),
									enable_awsv4_authentication_via_headers: z
										.boolean()
										.nullish(),
								}),
								z.looseObject({
									authentication_type: z.string().nullish(),
									azureid_scope: z.string().nullish(),
									azureid_tenant_id: reference.nullish(),
									azureid_client_id: reference.nullish(),
									azureid_client_secret: z.string().nullish(),
									auth_with_default_credential_provider_chain: z
										.boolean()
										.nullish(),
								}),
								z.looseObject({
									authentication_type: z.string().nullish(),
									basic_username: z.string().nullish(),
									basic_password: z.string().nullish(),
								}),
								z.looseObject({
									bearer_token: z.string().nullish(),
									authentication_type: z.string().nullish(),
								}),
								z.looseObject({
									authentication_type: z.string().nullish(),
									digest_username: z.string().nullish(),
									digest_password: z.string().nullish(),
								}),
								z.looseObject({ authentication_type: z.string().nullish() }),
								z.looseObject({
									authentication_type: z.string().nullish(),
									oauth1_signature_method: z.string().nullish(),
									oauth1_consumer_key: z.string().nullish(),
									oauth1_consumer_secret: z.string().nullish(),
									oauth1_token_key: z.string().nullish(),
									oauth1_token_secret: z.string().nullish(),
									oauth1_realm_parameter: z.string().nullish(),
								}),
								z.looseObject({
									authentication_type: z.string().nullish(),
									oauth2_audience: z.string().nullish(),
									oauth2_access_token: z.string().nullish(),
									oauth2_access_token_url: z.string().nullish(),
									oauth2_access_token_lifespan_seconds: numeric.nullish(),
									oauth2_auth_url: z.string().nullish(),
									oauth2_client_id: reference.nullish(),
									oauth2_client_secret: z.string().nullish(),
									oauth2_callback_url: z.string().nullish(),
									oauth2_id_token: z.string().nullish(),
									oauth2_refresh_token: z.string().nullish(),
									oauth2_scope: z.string().nullish(),
									oauth2_resource: z.string().nullish(),
									oauth2_share_user_credentials: z.boolean().nullish(),
									verify_session_url: z.string().nullish(),
								}),
								z.looseObject({
									authentication_type: z.string().nullish(),
									raw_authorization_scheme: z.string().nullish(),
								}),
								z.looseObject({
									authentication_type: z.string().nullish(),
									service_account_key: z.string().nullish(),
									service_account_scope: z.string().nullish(),
								}),
								z.looseObject({
									authentication_type: z.string().nullish(),
									session_cookie_name: z.string().nullish(),
									verify_session_url: z.string().nullish(),
								}),
							])
							.nullish(),
					}),
					z.looseObject({
						authentication_options: z
							.union([
								z.looseObject({
									authentication_type: z.string().nullish(),
									auth0_domain: z.string().nullish(),
									auth0_client_id: reference.nullish(),
									auth0_client_secret: z.string().nullish(),
									auth0_custom_audience: z.string().nullish(),
								}),
								z.looseObject({
									bearer_token: z.string().nullish(),
									authentication_type: z.string().nullish(),
								}),
								z.looseObject({
									authentication_type: z.string().nullish(),
									oauth2_audience: z.string().nullish(),
									oauth2_access_token: z.string().nullish(),
									oauth2_access_token_url: z.string().nullish(),
									oauth2_access_token_lifespan_seconds: numeric.nullish(),
									oauth2_auth_url: z.string().nullish(),
									oauth2_client_id: reference.nullish(),
									oauth2_client_secret: z.string().nullish(),
									oauth2_callback_url: z.string().nullish(),
									oauth2_id_token: z.string().nullish(),
									oauth2_refresh_token: z.string().nullish(),
									oauth2_scope: z.string().nullish(),
									oauth2_resource: z.string().nullish(),
									oauth2_share_user_credentials: z.boolean().nullish(),
									verify_session_url: z.string().nullish(),
								}),
								z.looseObject({ authentication_type: z.string().nullish() }),
							])
							.nullish(),
						max_receive_message_length: z.string().nullish(),
						max_send_message_length: z.string().nullish(),
						metadata: z.array(z.array(z.string())).nullish(),
						options: z.json().nullish(),
						proto_file_url: z.string().nullish(),
						proto_file_url_headers: z.array(z.array(z.string())).nullish(),
						proto_source: z.string().nullish(),
						service_name: z.string().nullish(),
						service_names: z.array(z.string()).nullish(),
						verify_session_action_enabled: z.boolean().nullish(),
						enable_connection_pooling: z.boolean().nullish(),
					}),
					z.looseObject({
						authentication_options: z
							.looseObject({
								amazon_aws_region: z.string().nullish(),
								amazon_access_key_id: reference.nullish(),
								amazon_secret_access_key: z.string().nullish(),
								assume_role: z.string().nullish(),
								auth_with_default_credential_provider_chain: z
									.boolean()
									.nullish(),
								authentication_type: z.string().nullish(),
							})
							.nullish(),
					}),
					z.looseObject({
						authentication_options: z
							.looseObject({
								amazon_aws_region: z.string().nullish(),
								amazon_access_key_id: reference.nullish(),
								amazon_secret_access_key: z.string().nullish(),
								assume_role: z.string().nullish(),
								auth_with_default_credential_provider_chain: z
									.boolean()
									.nullish(),
								authentication_type: z.string().nullish(),
							})
							.nullish(),
						queue_name_prefix: z.string().nullish(),
					}),
					z.union([
						z.looseObject({
							key_source: z.string().nullish(),
							base_url: z.string().nullish(),
							api_key: z.string().nullish(),
							custom_headers: z.array(z.array(z.string())).nullish(),
							updated_app_builder_enabled: z.boolean().nullish(),
						}),
						z.looseObject({
							key_source: z.string().nullish(),
							updated_app_builder_enabled: z.boolean().nullish(),
						}),
					]),
					z.looseObject({
						key_source: z.string().nullish(),
						region: z.string().nullish(),
						access_key_id: reference.nullish(),
						secret_access_key: z.string().nullish(),
						session_token: z.string().nullish(),
						assume_role: z.string().nullish(),
						custom_headers: z.array(z.array(z.string())).nullish(),
						auth_with_default_credential_provider_chain: z.boolean().nullish(),
						updated_app_builder_enabled: z.boolean().nullish(),
					}),
					z.looseObject({
						key_source: z.string().nullish(),
						base_url: z.string().nullish(),
						api_key: z.string().nullish(),
						deployment_names: z.array(z.string()).nullish(),
						api_version: z.string().nullish(),
						custom_headers: z.array(z.array(z.string())).nullish(),
						updated_app_builder_enabled: z.boolean().nullish(),
					}),
					z.looseObject({
						key_source: z.string().nullish(),
						base_url: z.string().nullish(),
						api_key: z.string().nullish(),
						web_grounding_enabled: z.boolean().nullish(),
						custom_headers: z.array(z.array(z.string())).nullish(),
						updated_app_builder_enabled: z.boolean().nullish(),
					}),
					z.looseObject({
						key_source: z.string().nullish(),
						project_id: reference.nullish(),
						location: z.string().nullish(),
						service_account_key: z.string().nullish(),
						updated_app_builder_enabled: z.boolean().nullish(),
					}),
					z.looseObject({
						key_source: z.string().nullish(),
						base_url: z.string().nullish(),
						api_key: z.string().nullish(),
						compatible_schema: z.string().nullish(),
						model_list: z.array(z.string()).nullish(),
						model_capabilities: z
							.record(
								z.string(),
								z.looseObject({
									supports_adaptive_thinking: z.boolean().nullish(),
									supports_responses_api: z.boolean().nullish(),
									supports_chat_completions: z.boolean().nullish(),
								}),
							)
							.nullish(),
						custom_headers: z.array(z.array(z.string())).nullish(),
						updated_app_builder_enabled: z.boolean().nullish(),
					}),
					z.record(z.string(), z.json()),
				])
				.nullish(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
		}),
	}),
	'resourceConfigurations.replaceOptions': z.looseObject({
		success: z.boolean().nullish(),
		data: z.looseObject({
			id: reference.nullish(),
			resource: z
				.looseObject({
					id: reference.nullish(),
					type: z.string().nullish(),
					display_name: z.string().nullish(),
					folder_id: reference.nullish(),
					protected: z.boolean().nullish(),
					data_access_enforced: z.boolean().nullish(),
					created_at: z.string().nullish(),
					updated_at: z.string().nullish(),
				})
				.nullish(),
			environment: z
				.looseObject({
					id: reference.nullish(),
					name: z.string().nullish(),
					description: z.string().nullish(),
					color: z.string().nullish(),
					default: z.boolean().nullish(),
					created_at: z.string().nullish(),
					updated_at: z.string().nullish(),
				})
				.nullish(),
			options: z
				.union([
					z.looseObject({
						authentication_options: z
							.union([
								z.looseObject({
									authentication_type: z.string().nullish(),
									azureid_scope: z.string().nullish(),
									azureid_tenant_id: reference.nullish(),
									azureid_client_id: reference.nullish(),
									azureid_client_secret: z.string().nullish(),
									auth_with_default_credential_provider_chain: z
										.boolean()
										.nullish(),
									azure_blob_account_name: z.string().nullish(),
									azure_blob_default_container_name: z.string().nullish(),
								}),
								z.looseObject({
									authentication_type: z.string().nullish(),
									azure_storage_url: z.string().nullish(),
									azure_storage_account_name: z.string().nullish(),
									azure_storage_account_key: z.string().nullish(),
									azure_blob_default_container_name: z.string().nullish(),
								}),
							])
							.nullish(),
					}),
					z.looseObject({
						authentication_options: z
							.looseObject({
								authentication_type: z.string().nullish(),
								sasl_mechanism: z.string().nullish(),
								security_protocol: z.string().nullish(),
								bootstrap_servers: z.string().nullish(),
								username: z.string().nullish(),
								password: z.string().nullish(),
							})
							.nullish(),
					}),
					z.looseObject({
						authentication_options: z
							.union([
								z.looseObject({
									authentication_type: z.string().nullish(),
									basic_username: z.string().nullish(),
									basic_password: z.string().nullish(),
								}),
								z.looseObject({
									bearer_token: z.string().nullish(),
									authentication_type: z.string().nullish(),
								}),
								z.looseObject({
									authentication_type: z.string().nullish(),
									oauth2_audience: z.string().nullish(),
									oauth2_access_token: z.string().nullish(),
									oauth2_access_token_url: z.string().nullish(),
									oauth2_access_token_lifespan_seconds: numeric.nullish(),
									oauth2_auth_url: z.string().nullish(),
									oauth2_client_id: reference.nullish(),
									oauth2_client_secret: z.string().nullish(),
									oauth2_callback_url: z.string().nullish(),
									oauth2_id_token: z.string().nullish(),
									oauth2_refresh_token: z.string().nullish(),
									oauth2_scope: z.string().nullish(),
									oauth2_resource: z.string().nullish(),
									oauth2_share_user_credentials: z.boolean().nullish(),
									verify_session_url: z.string().nullish(),
								}),
								z.looseObject({ authentication_type: z.string().nullish() }),
							])
							.nullish(),
						server_url: z.string().nullish(),
					}),
					z.looseObject({
						database_options: z
							.union([
								z.looseObject({
									host: z.string().nullish(),
									port: z.string().nullish(),
									name: z.string().nullish(),
									username: z.string().nullish(),
									password: z.string().nullish(),
									ssl_settings: z
										.looseObject({
											enabled: z.boolean().nullish(),
											client_key: z.string().nullish(),
											client_cert: z.string().nullish(),
											ca_cert: z.string().nullish(),
										})
										.nullish(),
									ssh_tunnel_options: z
										.looseObject({
											enabled: z.boolean().nullish(),
											host: z.string().nullish(),
											port: z.string().nullish(),
											username: z.string().nullish(),
											password: z.string().nullish(),
											private_key_name: z.string().nullish(),
										})
										.nullish(),
									disable_converting_queries_to_prepared_statements: z
										.boolean()
										.nullish(),
									show_write_gui_only: z.boolean().nullish(),
								}),
								z.looseObject({
									connection_string: z.string().nullish(),
									disable_converting_queries_to_prepared_statements: z
										.boolean()
										.nullish(),
									show_write_gui_only: z.boolean().nullish(),
								}),
							])
							.nullish(),
					}),
					z.looseObject({
						database_options: z
							.looseObject({
								host: z.string().nullish(),
								port: z.string().nullish(),
								name: z.string().nullish(),
								username: z.string().nullish(),
								password: z.string().nullish(),
								ssl_settings: z
									.looseObject({
										enabled: z.boolean().nullish(),
										client_key: z.string().nullish(),
										client_cert: z.string().nullish(),
										ca_cert: z.string().nullish(),
									})
									.nullish(),
								ssh_tunnel_options: z
									.looseObject({
										enabled: z.boolean().nullish(),
										host: z.string().nullish(),
										port: z.string().nullish(),
										username: z.string().nullish(),
										password: z.string().nullish(),
										private_key_name: z.string().nullish(),
									})
									.nullish(),
								disable_converting_queries_to_prepared_statements: z
									.boolean()
									.nullish(),
								show_write_gui_only: z.boolean().nullish(),
								use_dynamic_database_names: z.boolean().nullish(),
								use_dynamic_database_hosts: z.boolean().nullish(),
								convert_mysql_dates_to_javascript: z.boolean().nullish(),
							})
							.nullish(),
					}),
					z.looseObject({
						database_options: z
							.looseObject({
								host: z.string().nullish(),
								port: z.string().nullish(),
								name: z.string().nullish(),
								username: z.string().nullish(),
								password: z.string().nullish(),
								ssl_settings: z
									.looseObject({ enabled: z.boolean().nullish() })
									.nullish(),
								disable_converting_queries_to_prepared_statements: z
									.boolean()
									.nullish(),
								show_write_gui_only: z.boolean().nullish(),
							})
							.nullish(),
					}),
					z.looseObject({
						account_identifier: z.string().nullish(),
						database_options: z
							.looseObject({
								name: z.string().nullish(),
								schema: z.string().nullish(),
								warehouse: z.string().nullish(),
								disable_converting_queries_to_prepared_statements: z
									.boolean()
									.nullish(),
								show_write_gui_only: z.boolean().nullish(),
							})
							.nullish(),
						user_role: z.string().nullish(),
						authentication_options: z
							.union([
								z.looseObject({
									bearer_token: z.string().nullish(),
									authentication_type: z.string().nullish(),
								}),
								z.looseObject({
									authentication_type: z.string().nullish(),
									username: z.string().nullish(),
									password: z.string().nullish(),
								}),
								z.looseObject({
									authentication_type: z.string().nullish(),
									username: z.string().nullish(),
									private_key: z.string().nullish(),
									private_key_passphrase: z.string().nullish(),
								}),
								z.looseObject({
									authentication_type: z.string().nullish(),
									oauth2_client_id: reference.nullish(),
									oauth2_client_secret: z.string().nullish(),
									oauth2_callback_url: z.string().nullish(),
									use_snowflake_partner_oauth: z.boolean().nullish(),
								}),
							])
							.nullish(),
					}),
					z.looseObject({
						base_url: z.string().nullish(),
						url_parameters: z.array(z.array(z.string())).nullish(),
						headers: z.array(z.array(z.string())).nullish(),
						extra_body_values: z.array(z.array(z.string())).nullish(),
						cookies_to_forward: z.array(z.string()).nullish(),
						forward_all_cookies: z.boolean().nullish(),
						authentication_options: z
							.union([
								z.looseObject({
									authentication_type: z.string().nullish(),
									auth0_domain: z.string().nullish(),
									auth0_client_id: reference.nullish(),
									auth0_client_secret: z.string().nullish(),
									auth0_custom_audience: z.string().nullish(),
								}),
								z.looseObject({
									amazon_aws_region: z.string().nullish(),
									amazon_access_key_id: reference.nullish(),
									amazon_secret_access_key: z.string().nullish(),
									assume_role: z.string().nullish(),
									auth_with_default_credential_provider_chain: z
										.boolean()
										.nullish(),
									authentication_type: z.string().nullish(),
									amazon_service_name: z.string().nullish(),
									enable_awsv4_authentication_via_headers: z
										.boolean()
										.nullish(),
								}),
								z.looseObject({
									authentication_type: z.string().nullish(),
									azureid_scope: z.string().nullish(),
									azureid_tenant_id: reference.nullish(),
									azureid_client_id: reference.nullish(),
									azureid_client_secret: z.string().nullish(),
									auth_with_default_credential_provider_chain: z
										.boolean()
										.nullish(),
								}),
								z.looseObject({
									authentication_type: z.string().nullish(),
									basic_username: z.string().nullish(),
									basic_password: z.string().nullish(),
								}),
								z.looseObject({
									bearer_token: z.string().nullish(),
									authentication_type: z.string().nullish(),
								}),
								z.looseObject({
									authentication_type: z.string().nullish(),
									digest_username: z.string().nullish(),
									digest_password: z.string().nullish(),
								}),
								z.looseObject({ authentication_type: z.string().nullish() }),
								z.looseObject({
									authentication_type: z.string().nullish(),
									oauth1_signature_method: z.string().nullish(),
									oauth1_consumer_key: z.string().nullish(),
									oauth1_consumer_secret: z.string().nullish(),
									oauth1_token_key: z.string().nullish(),
									oauth1_token_secret: z.string().nullish(),
									oauth1_realm_parameter: z.string().nullish(),
								}),
								z.looseObject({
									authentication_type: z.string().nullish(),
									oauth2_audience: z.string().nullish(),
									oauth2_access_token: z.string().nullish(),
									oauth2_access_token_url: z.string().nullish(),
									oauth2_access_token_lifespan_seconds: numeric.nullish(),
									oauth2_auth_url: z.string().nullish(),
									oauth2_client_id: reference.nullish(),
									oauth2_client_secret: z.string().nullish(),
									oauth2_callback_url: z.string().nullish(),
									oauth2_id_token: z.string().nullish(),
									oauth2_refresh_token: z.string().nullish(),
									oauth2_scope: z.string().nullish(),
									oauth2_resource: z.string().nullish(),
									oauth2_share_user_credentials: z.boolean().nullish(),
									verify_session_url: z.string().nullish(),
								}),
								z.looseObject({
									authentication_type: z.string().nullish(),
									raw_authorization_scheme: z.string().nullish(),
								}),
								z.looseObject({
									authentication_type: z.string().nullish(),
									service_account_key: z.string().nullish(),
									service_account_scope: z.string().nullish(),
								}),
								z.looseObject({
									authentication_type: z.string().nullish(),
									session_cookie_name: z.string().nullish(),
									verify_session_url: z.string().nullish(),
								}),
							])
							.nullish(),
					}),
					z.looseObject({
						authentication_options: z
							.union([
								z.looseObject({
									authentication_type: z.string().nullish(),
									auth0_domain: z.string().nullish(),
									auth0_client_id: reference.nullish(),
									auth0_client_secret: z.string().nullish(),
									auth0_custom_audience: z.string().nullish(),
								}),
								z.looseObject({
									bearer_token: z.string().nullish(),
									authentication_type: z.string().nullish(),
								}),
								z.looseObject({
									authentication_type: z.string().nullish(),
									oauth2_audience: z.string().nullish(),
									oauth2_access_token: z.string().nullish(),
									oauth2_access_token_url: z.string().nullish(),
									oauth2_access_token_lifespan_seconds: numeric.nullish(),
									oauth2_auth_url: z.string().nullish(),
									oauth2_client_id: reference.nullish(),
									oauth2_client_secret: z.string().nullish(),
									oauth2_callback_url: z.string().nullish(),
									oauth2_id_token: z.string().nullish(),
									oauth2_refresh_token: z.string().nullish(),
									oauth2_scope: z.string().nullish(),
									oauth2_resource: z.string().nullish(),
									oauth2_share_user_credentials: z.boolean().nullish(),
									verify_session_url: z.string().nullish(),
								}),
								z.looseObject({ authentication_type: z.string().nullish() }),
							])
							.nullish(),
						max_receive_message_length: z.string().nullish(),
						max_send_message_length: z.string().nullish(),
						metadata: z.array(z.array(z.string())).nullish(),
						options: z.json().nullish(),
						proto_file_url: z.string().nullish(),
						proto_file_url_headers: z.array(z.array(z.string())).nullish(),
						proto_source: z.string().nullish(),
						service_name: z.string().nullish(),
						service_names: z.array(z.string()).nullish(),
						verify_session_action_enabled: z.boolean().nullish(),
						enable_connection_pooling: z.boolean().nullish(),
					}),
					z.looseObject({
						authentication_options: z
							.looseObject({
								amazon_aws_region: z.string().nullish(),
								amazon_access_key_id: reference.nullish(),
								amazon_secret_access_key: z.string().nullish(),
								assume_role: z.string().nullish(),
								auth_with_default_credential_provider_chain: z
									.boolean()
									.nullish(),
								authentication_type: z.string().nullish(),
							})
							.nullish(),
					}),
					z.looseObject({
						authentication_options: z
							.looseObject({
								amazon_aws_region: z.string().nullish(),
								amazon_access_key_id: reference.nullish(),
								amazon_secret_access_key: z.string().nullish(),
								assume_role: z.string().nullish(),
								auth_with_default_credential_provider_chain: z
									.boolean()
									.nullish(),
								authentication_type: z.string().nullish(),
							})
							.nullish(),
						queue_name_prefix: z.string().nullish(),
					}),
					z.union([
						z.looseObject({
							key_source: z.string().nullish(),
							base_url: z.string().nullish(),
							api_key: z.string().nullish(),
							custom_headers: z.array(z.array(z.string())).nullish(),
							updated_app_builder_enabled: z.boolean().nullish(),
						}),
						z.looseObject({
							key_source: z.string().nullish(),
							updated_app_builder_enabled: z.boolean().nullish(),
						}),
					]),
					z.looseObject({
						key_source: z.string().nullish(),
						region: z.string().nullish(),
						access_key_id: reference.nullish(),
						secret_access_key: z.string().nullish(),
						session_token: z.string().nullish(),
						assume_role: z.string().nullish(),
						custom_headers: z.array(z.array(z.string())).nullish(),
						auth_with_default_credential_provider_chain: z.boolean().nullish(),
						updated_app_builder_enabled: z.boolean().nullish(),
					}),
					z.looseObject({
						key_source: z.string().nullish(),
						base_url: z.string().nullish(),
						api_key: z.string().nullish(),
						deployment_names: z.array(z.string()).nullish(),
						api_version: z.string().nullish(),
						custom_headers: z.array(z.array(z.string())).nullish(),
						updated_app_builder_enabled: z.boolean().nullish(),
					}),
					z.looseObject({
						key_source: z.string().nullish(),
						base_url: z.string().nullish(),
						api_key: z.string().nullish(),
						web_grounding_enabled: z.boolean().nullish(),
						custom_headers: z.array(z.array(z.string())).nullish(),
						updated_app_builder_enabled: z.boolean().nullish(),
					}),
					z.looseObject({
						key_source: z.string().nullish(),
						project_id: reference.nullish(),
						location: z.string().nullish(),
						service_account_key: z.string().nullish(),
						updated_app_builder_enabled: z.boolean().nullish(),
					}),
					z.looseObject({
						key_source: z.string().nullish(),
						base_url: z.string().nullish(),
						api_key: z.string().nullish(),
						compatible_schema: z.string().nullish(),
						model_list: z.array(z.string()).nullish(),
						model_capabilities: z
							.record(
								z.string(),
								z.looseObject({
									supports_adaptive_thinking: z.boolean().nullish(),
									supports_responses_api: z.boolean().nullish(),
									supports_chat_completions: z.boolean().nullish(),
								}),
							)
							.nullish(),
						custom_headers: z.array(z.array(z.string())).nullish(),
						updated_app_builder_enabled: z.boolean().nullish(),
					}),
					z.record(z.string(), z.json()),
				])
				.nullish(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
		}),
	}),
	'resourceConfigurations.delete': z.null(),
	'resourceConfigurations.listImpactedUsers': z.looseObject({
		success: z.boolean().nullish(),
		data: z.array(
			z.looseObject({
				id: reference.nullish(),
				legacy_id: reference.nullish(),
				email: z.string().nullish(),
				first_name: z.string().nullish(),
				last_name: z.string().nullish(),
				active: z.boolean().nullish(),
				policies: z
					.array(
						z.looseObject({
							id: reference.nullish(),
							name: z.string().nullish(),
							status: z.string().nullish(),
							grants_unrestricted_access: z.boolean().nullish(),
							via_group_ids: z.array(reference).nullish(),
							url: z.string().nullish(),
						}),
					)
					.nullish(),
			}),
		),
		total_count: numeric.nullish(),
		next_token: z.string().nullish(),
		has_more: z.boolean().nullish(),
	}),
	'environments.list': z.looseObject({
		success: z.boolean().nullish(),
		data: z.array(
			z.looseObject({
				id: reference.nullish(),
				name: z.string().nullish(),
				description: z.string().nullish(),
				color: z.string().nullish(),
				default: z.boolean().nullish(),
				created_at: z.string().nullish(),
				updated_at: z.string().nullish(),
			}),
		),
		total_count: numeric.nullish(),
		next_token: z.string().nullish(),
		has_more: z.boolean().nullish(),
	}),
	'environments.get': z.looseObject({
		success: z.boolean().nullish(),
		data: z.looseObject({
			id: reference.nullish(),
			name: z.string().nullish(),
			description: z.string().nullish(),
			color: z.string().nullish(),
			default: z.boolean().nullish(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
		}),
	}),
	'environments.create': z.looseObject({
		success: z.boolean().nullish(),
		data: z.looseObject({
			id: reference.nullish(),
			name: z.string().nullish(),
			description: z.string().nullish(),
			color: z.string().nullish(),
			default: z.boolean().nullish(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
		}),
	}),
	'environments.update': z.looseObject({
		success: z.boolean().nullish(),
		data: z.looseObject({
			id: reference.nullish(),
			name: z.string().nullish(),
			description: z.string().nullish(),
			color: z.string().nullish(),
			default: z.boolean().nullish(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
		}),
	}),
	'environments.delete': z.null(),
	'variables.list': z.looseObject({
		success: z.boolean().nullish(),
		data: z.array(
			z.looseObject({
				id: reference.nullish(),
				name: z.string().nullish(),
				description: z.string().nullish(),
				secret: z.boolean().nullish(),
				values: z
					.array(
						z.looseObject({
							environment_id: reference.nullish(),
							value: z.string().nullish(),
						}),
					)
					.nullish(),
				default_value: z.string().nullish(),
			}),
		),
	}),
	'variables.get': z.looseObject({
		success: z.boolean().nullish(),
		data: z.looseObject({
			id: reference.nullish(),
			name: z.string().nullish(),
			description: z.string().nullish(),
			secret: z.boolean().nullish(),
			values: z
				.array(
					z.looseObject({
						environment_id: reference.nullish(),
						value: z.string().nullish(),
					}),
				)
				.nullish(),
			default_value: z.string().nullish(),
		}),
	}),
	'variables.create': z.looseObject({
		success: z.boolean().nullish(),
		data: z.looseObject({
			id: reference.nullish(),
			name: z.string().nullish(),
			description: z.string().nullish(),
			secret: z.boolean().nullish(),
			values: z
				.array(
					z.looseObject({
						environment_id: reference.nullish(),
						value: z.string().nullish(),
					}),
				)
				.nullish(),
			default_value: z.string().nullish(),
		}),
	}),
	'variables.replace': z.looseObject({
		success: z.boolean().nullish(),
		data: z.looseObject({
			id: reference.nullish(),
			name: z.string().nullish(),
			description: z.string().nullish(),
			secret: z.boolean().nullish(),
			values: z
				.array(
					z.looseObject({
						environment_id: reference.nullish(),
						value: z.string().nullish(),
					}),
				)
				.nullish(),
			default_value: z.string().nullish(),
		}),
	}),
	'variables.delete': z.null(),
	'workflows.list': z.looseObject({
		success: z.boolean().nullish(),
		data: z.array(
			z.looseObject({
				id: reference.nullish(),
				name: z.string().nullish(),
				description: z.string().nullish(),
				crontab: z.string().nullish(),
				timezone: z.string().nullish(),
				is_enabled: z.boolean().nullish(),
				folder_id: reference.nullish(),
				protected: z.boolean().nullish(),
				created_by: numeric.nullish(),
				created_at: z.string().nullish(),
				updated_at: z.string().nullish(),
				code_executor_memory_limit_mbs: numeric.nullish(),
				run_as_group: z
					.looseObject({ id: reference.nullish(), name: z.string().nullish() })
					.nullish(),
			}),
		),
		total_count: numeric.nullish(),
		next_token: z.string().nullish(),
		has_more: z.boolean().nullish(),
	}),
	'workflows.get': z.looseObject({
		success: z.boolean().nullish(),
		data: z.looseObject({
			id: reference.nullish(),
			name: z.string().nullish(),
			description: z.string().nullish(),
			crontab: z.string().nullish(),
			timezone: z.string().nullish(),
			is_enabled: z.boolean().nullish(),
			folder_id: reference.nullish(),
			protected: z.boolean().nullish(),
			created_by: numeric.nullish(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
			code_executor_memory_limit_mbs: numeric.nullish(),
			run_as_group: z
				.looseObject({ id: reference.nullish(), name: z.string().nullish() })
				.nullish(),
		}),
	}),
	'workflows.update': z.looseObject({
		success: z.boolean().nullish(),
		data: z.looseObject({
			id: reference.nullish(),
			name: z.string().nullish(),
			description: z.string().nullish(),
			crontab: z.string().nullish(),
			timezone: z.string().nullish(),
			is_enabled: z.boolean().nullish(),
			folder_id: reference.nullish(),
			protected: z.boolean().nullish(),
			created_by: numeric.nullish(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
			code_executor_memory_limit_mbs: numeric.nullish(),
			run_as_group: z
				.looseObject({ id: reference.nullish(), name: z.string().nullish() })
				.nullish(),
		}),
	}),
	'workflows.addTrigger': z.looseObject({
		success: z.boolean().nullish(),
		data: z.looseObject({
			id: reference.nullish(),
			type: z.string().nullish(),
			is_enabled: z.boolean().nullish(),
			crontab: z.string().nullish(),
			timezone: z.string().nullish(),
			environment_id: reference.nullish(),
			created_by: numeric.nullish(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
		}),
	}),
	'workflows.delete': z.null(),
	'workflows.getRun': z.looseObject({
		status: z.string().nullish(),
		workflow_id: reference.nullish(),
		id: reference.nullish(),
		trigger_type: z.string().nullish(),
		trigger_id: reference.nullish(),
		created_at: z.string().nullish(),
		user_tasks: z
			.array(
				z.looseObject({
					id: reference.nullish(),
					workflow_id: reference.nullish(),
					workflow_name: z.string().nullish(),
					workflow_run_id: reference.nullish(),
					task_name: z.string().nullish(),
					status: z.string().nullish(),
					context: z.record(z.string(), z.json()).nullish(),
					created_at: z.string().nullish(),
					completed_at: z.string().nullish(),
					task_url: z.array(z.string()).nullish(),
					assignees: z
						.array(
							z.looseObject({
								type: z.string().nullish(),
								id: reference.nullish(),
								name: z.string().nullish(),
							}),
						)
						.nullish(),
					workflow_release: z.string().nullish(),
					expires_at: z.string().nullish(),
					output: z.record(z.string(), z.json()).nullish(),
				}),
			)
			.nullish(),
	}),
	'userTasks.list': z.looseObject({
		success: z.boolean().nullish(),
		data: z.array(
			z.looseObject({
				id: reference.nullish(),
				workflow_id: reference.nullish(),
				workflow_name: z.string().nullish(),
				workflow_run_id: reference.nullish(),
				task_name: z.string().nullish(),
				status: z.string().nullish(),
				context: z.record(z.string(), z.json()).nullish(),
				created_at: z.string().nullish(),
				completed_at: z.string().nullish(),
				task_url: z.array(z.string()).nullish(),
				assignees: z
					.array(
						z.looseObject({
							type: z.string().nullish(),
							id: reference.nullish(),
							name: z.string().nullish(),
						}),
					)
					.nullish(),
				workflow_release: z.string().nullish(),
				expires_at: z.string().nullish(),
				output: z.record(z.string(), z.json()).nullish(),
			}),
		),
		total_count: numeric.nullish(),
		next_token: z.string().nullish(),
		has_more: z.boolean().nullish(),
	}),
	'userTasks.submit': z.looseObject({
		success: z.boolean().nullish(),
		data: z.looseObject({
			user_task: z
				.looseObject({
					id: reference.nullish(),
					workflow_id: reference.nullish(),
					workflow_name: z.string().nullish(),
					workflow_run_id: reference.nullish(),
					task_name: z.string().nullish(),
					status: z.string().nullish(),
					context: z.record(z.string(), z.json()).nullish(),
					created_at: z.string().nullish(),
					completed_at: z.string().nullish(),
					task_url: z.array(z.string()).nullish(),
					assignees: z
						.array(
							z.looseObject({
								type: z.string().nullish(),
								id: reference.nullish(),
								name: z.string().nullish(),
							}),
						)
						.nullish(),
					workflow_release: z.string().nullish(),
					expires_at: z.string().nullish(),
					output: z.record(z.string(), z.json()).nullish(),
				})
				.nullish(),
		}),
	}),
	'userTasks.cancel': z.looseObject({
		success: z.boolean().nullish(),
		data: z.looseObject({
			user_task: z
				.looseObject({
					id: reference.nullish(),
					workflow_id: reference.nullish(),
					workflow_name: z.string().nullish(),
					workflow_run_id: reference.nullish(),
					task_name: z.string().nullish(),
					status: z.string().nullish(),
					context: z.record(z.string(), z.json()).nullish(),
					created_at: z.string().nullish(),
					completed_at: z.string().nullish(),
					task_url: z.array(z.string()).nullish(),
					assignees: z
						.array(
							z.looseObject({
								type: z.string().nullish(),
								id: reference.nullish(),
								name: z.string().nullish(),
							}),
						)
						.nullish(),
					workflow_release: z.string().nullish(),
					expires_at: z.string().nullish(),
					output: z.record(z.string(), z.json()).nullish(),
				})
				.nullish(),
		}),
	}),
	'userTasks.reassign': z.looseObject({
		success: z.boolean().nullish(),
		data: z.looseObject({
			user_task: z
				.looseObject({
					id: reference.nullish(),
					workflow_id: reference.nullish(),
					workflow_name: z.string().nullish(),
					workflow_run_id: reference.nullish(),
					task_name: z.string().nullish(),
					status: z.string().nullish(),
					context: z.record(z.string(), z.json()).nullish(),
					created_at: z.string().nullish(),
					completed_at: z.string().nullish(),
					task_url: z.array(z.string()).nullish(),
					assignees: z
						.array(
							z.looseObject({
								type: z.string().nullish(),
								id: reference.nullish(),
								name: z.string().nullish(),
							}),
						)
						.nullish(),
					workflow_release: z.string().nullish(),
					expires_at: z.string().nullish(),
					output: z.record(z.string(), z.json()).nullish(),
				})
				.nullish(),
		}),
	}),
	'sourceControl.testConnection': z.looseObject({
		success: z.boolean().nullish(),
		data: z.union([
			z.looseObject({
				success: z.boolean().nullish(),
				message: z.string().nullish(),
			}),
			z.looseObject({ success: z.boolean().nullish() }),
		]),
	}),
	'sourceControl.getSettings': z.looseObject({
		success: z.boolean().nullish(),
		data: z.looseObject({
			auto_branch_naming_enabled: z.boolean().nullish(),
			custom_pull_request_template_enabled: z.boolean().nullish(),
			custom_pull_request_template: z.string().nullish(),
			version_control_locked: z.boolean().nullish(),
			force_uuid_mapping: z.boolean().nullish(),
			auto_cleanup_branches_enabled: z.boolean().nullish(),
			multi_instance_releases_enabled: z.boolean().nullish(),
		}),
	}),
	'sourceControl.replaceSettings': z.looseObject({
		success: z.boolean().nullish(),
		data: z.looseObject({
			auto_branch_naming_enabled: z.boolean().nullish(),
			custom_pull_request_template_enabled: z.boolean().nullish(),
			custom_pull_request_template: z.string().nullish(),
			version_control_locked: z.boolean().nullish(),
			force_uuid_mapping: z.boolean().nullish(),
			auto_cleanup_branches_enabled: z.boolean().nullish(),
			multi_instance_releases_enabled: z.boolean().nullish(),
		}),
	}),
	'sourceControl.testDeploy': z.looseObject({
		success: z.boolean().nullish(),
		data: z.union([
			z.looseObject({
				success: z.boolean().nullish(),
				message: z.string().nullish(),
			}),
			z.looseObject({ success: z.boolean().nullish() }),
		]),
	}),
	'sourceControl.deploy': z.looseObject({
		success: z.boolean().nullish(),
		data: z.looseObject({
			id: reference.nullish(),
			status: z.string().nullish(),
			commit_sha: z.string().nullish(),
			triggered_by: z.string().nullish(),
			created_at: z.string().nullish(),
			completed_at: z.string().nullish(),
			app_deployment_details: z
				.array(
					z.looseObject({
						element_uuid: reference.nullish(),
						name: z.string().nullish(),
						status: z.string().nullish(),
						error: z.string().nullish(),
					}),
				)
				.nullish(),
		}),
	}),
	'sourceControl.listDeployments': z.looseObject({
		success: z.boolean().nullish(),
		data: z.looseObject({
			deployments: z
				.array(
					z.looseObject({
						id: reference.nullish(),
						status: z.string().nullish(),
						commit_sha: z.string().nullish(),
						triggered_by: z.string().nullish(),
						created_at: z.string().nullish(),
						completed_at: z.string().nullish(),
						app_deployment_details: z
							.array(
								z.looseObject({
									element_uuid: reference.nullish(),
									name: z.string().nullish(),
									status: z.string().nullish(),
									error: z.string().nullish(),
								}),
							)
							.nullish(),
					}),
				)
				.nullish(),
		}),
	}),
	'sourceControl.getDeployment': z.looseObject({
		success: z.boolean().nullish(),
		data: z.looseObject({
			id: reference.nullish(),
			status: z.string().nullish(),
			commit_sha: z.string().nullish(),
			triggered_by: z.string().nullish(),
			created_at: z.string().nullish(),
			completed_at: z.string().nullish(),
			app_deployment_details: z
				.array(
					z.looseObject({
						element_uuid: reference.nullish(),
						name: z.string().nullish(),
						status: z.string().nullish(),
						error: z.string().nullish(),
					}),
				)
				.nullish(),
		}),
	}),
	'sourceControl.createBranch': z.looseObject({
		success: z.boolean().nullish(),
		data: z.looseObject({
			branch_id: reference.nullish(),
			branch_name: z.string().nullish(),
			shared: z.boolean().nullish(),
			element: z
				.looseObject({
					element_id: reference.nullish(),
					element_type: z.string().nullish(),
					element_name: z.string().nullish(),
				})
				.nullish(),
		}),
	}),
	'sourceControl.resetBranch': z.looseObject({
		success: z.boolean().nullish(),
		data: z.looseObject({
			branch_name: z.string().nullish(),
			remote_branch_name: z.string().nullish(),
			status: z.string().nullish(),
			updated_apps: z
				.array(
					z.looseObject({
						app_uuid: reference.nullish(),
						app_name: z.string().nullish(),
					}),
				)
				.nullish(),
		}),
	}),
	'releases.list': z.looseObject({
		success: z.boolean().nullish(),
		data: z.array(
			z.looseObject({
				release_version: z.string().nullish(),
				release_description: z.string().nullish(),
				created_at: z.string().nullish(),
			}),
		),
	}),
	'releases.create': z.looseObject({
		success: z.boolean().nullish(),
		data: z.union([
			z.looseObject({
				commit_sha: z.string().nullish(),
				url: z.string().nullish(),
				branch_name: z.string().nullish(),
			}),
			z.looseObject({
				commit_sha: z.string().nullish(),
				release_version: z.string().nullish(),
				external_tag_name: z.string().nullish(),
			}),
		]),
	}),
	'manifests.list': z.looseObject({
		success: z.boolean().nullish(),
		data: z.looseObject({
			manifests: z
				.array(
					z.looseObject({
						name: z.string().nullish(),
						apps: z
							.array(
								z.looseObject({
									uuid: reference.nullish(),
									release: z.string().nullish(),
								}),
							)
							.nullish(),
						workflows: z
							.array(
								z.looseObject({
									uuid: reference.nullish(),
									release: z.string().nullish(),
								}),
							)
							.nullish(),
						'apps-v2': z
							.array(
								z.looseObject({
									uuid: reference.nullish(),
									release: z.string().nullish(),
								}),
							)
							.nullish(),
					}),
				)
				.nullish(),
		}),
	}),
	'manifests.get': z.looseObject({
		success: z.boolean().nullish(),
		data: z.looseObject({
			manifest: z
				.looseObject({
					name: z.string().nullish(),
					apps: z
						.array(
							z.looseObject({
								uuid: reference.nullish(),
								release: z.string().nullish(),
							}),
						)
						.nullish(),
					workflows: z
						.array(
							z.looseObject({
								uuid: reference.nullish(),
								release: z.string().nullish(),
							}),
						)
						.nullish(),
					'apps-v2': z
						.array(
							z.looseObject({
								uuid: reference.nullish(),
								release: z.string().nullish(),
							}),
						)
						.nullish(),
				})
				.nullish(),
		}),
	}),
	'manifests.replace': z.looseObject({
		success: z.boolean().nullish(),
		data: z.looseObject({
			commit_sha: z.string().nullish(),
			url: z.string().nullish(),
			branch_name: z.string().nullish(),
		}),
	}),
	'manifests.setRelease': z.looseObject({
		success: z.boolean().nullish(),
		data: z.looseObject({
			commit_sha: z.string().nullish(),
			url: z.string().nullish(),
			branch_name: z.string().nullish(),
		}),
	}),
	'manifests.removeElement': z.looseObject({
		success: z.boolean().nullish(),
		data: z.looseObject({
			commit_sha: z.string().nullish(),
			url: z.string().nullish(),
			branch_name: z.string().nullish(),
		}),
	}),
	'manifests.delete': z.looseObject({
		success: z.boolean().nullish(),
		data: z.looseObject({
			commit_sha: z.string().nullish(),
			url: z.string().nullish(),
			branch_name: z.string().nullish(),
		}),
	}),
	'themes.list': z.looseObject({
		success: z.boolean().nullish(),
		data: z.array(
			z.looseObject({
				id: reference.nullish(),
				legacy_id: reference.nullish(),
				name: z.string().nullish(),
				theme: z.record(z.string(), z.json()).nullish(),
				created_at: z.string().nullish(),
				updated_at: z.string().nullish(),
			}),
		),
	}),
	'themes.get': z.looseObject({
		success: z.boolean().nullish(),
		data: z.looseObject({
			id: reference.nullish(),
			legacy_id: reference.nullish(),
			name: z.string().nullish(),
			theme: z.record(z.string(), z.json()).nullish(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
		}),
	}),
	'themes.delete': z.null(),
	'usage.listOrganizations': z.looseObject({
		success: z.boolean().nullish(),
		data: z.array(
			z.looseObject({
				org_id: reference.nullish(),
				host: z.string().nullish(),
				last_active: z.string().nullish(),
			}),
		),
	}),
	'usage.getSummary': z.looseObject({
		success: z.boolean().nullish(),
		data: z.looseObject({
			count_current_page_saves: numeric.nullish(),
			count_current_page_views: numeric.nullish(),
			count_current_users: numeric.nullish(),
			count_T30_users: numeric.nullish(),
			percent_growth_page_saves: numeric.nullish(),
			percent_growth_page_views: numeric.nullish(),
			percent_growth_users: numeric.nullish(),
			percent_growth_T30_users: numeric.nullish(),
			daily_T30_usage: z
				.array(
					z.looseObject({
						day: z.string().nullish(),
						maa: numeric.nullish(),
						mau: numeric.nullish(),
					}),
				)
				.nullish(),
		}),
	}),
	'usage.listApps': z.looseObject({
		success: z.boolean().nullish(),
		data: z.array(
			z.looseObject({
				app_name: z.string().nullish(),
				host: z.string().nullish(),
				count_app_views: numeric.nullish(),
				count_app_saves: numeric.nullish(),
				count_viewers: numeric.nullish(),
				count_editors: numeric.nullish(),
			}),
		),
	}),
	'usage.getApp': z.looseObject({
		success: z.boolean().nullish(),
		data: z.looseObject({
			overall_summary: z
				.array(
					z.looseObject({
						org_id: reference.nullish(),
						app_name: z.string().nullish(),
						count_app_saves: numeric.nullish(),
						count_app_views: numeric.nullish(),
						host: z.string().nullish(),
					}),
				)
				.nullish(),
			weekly_summary: z
				.array(
					z.looseObject({
						org_id: reference.nullish(),
						weekly_data: z
							.array(
								z.looseObject({
									week: z.string().nullish(),
									count_app_saves: numeric.nullish(),
									count_app_views: numeric.nullish(),
								}),
							)
							.nullish(),
					}),
				)
				.nullish(),
			viewer_summary: z
				.array(
					z.looseObject({
						email: z.string().nullish(),
						count: numeric.nullish(),
						user_id: reference.nullish(),
						org_id: reference.nullish(),
						host: z.string().nullish(),
					}),
				)
				.nullish(),
			editor_summary: z
				.array(
					z.looseObject({
						email: z.string().nullish(),
						count: numeric.nullish(),
						user_id: reference.nullish(),
						org_id: reference.nullish(),
						host: z.string().nullish(),
					}),
				)
				.nullish(),
		}),
		total_viewers: numeric.nullish(),
		total_editors: numeric.nullish(),
		total_count: numeric.nullish(),
		next_token: z.string().nullish(),
		has_more: z.boolean().nullish(),
	}),
	'usage.listUsers': z.looseObject({
		success: z.boolean().nullish(),
		data: z.array(
			z.looseObject({
				org_id: reference.nullish(),
				user_id: reference.nullish(),
				email: z.string().nullish(),
				host: z.string().nullish(),
				count_app_views: numeric.nullish(),
				count_app_saves: numeric.nullish(),
				count_unique_apps: numeric.nullish(),
				last_active: z.string().nullish(),
			}),
		),
	}),
	'usage.getUser': z.looseObject({
		success: z.boolean().nullish(),
		data: z.looseObject({
			overall_summary: z
				.array(
					z.looseObject({
						org_id: reference.nullish(),
						user_id: reference.nullish(),
						host: z.string().nullish(),
						count_app_saves: numeric.nullish(),
						count_app_views: numeric.nullish(),
					}),
				)
				.nullish(),
			weekly_summary: z
				.array(
					z.looseObject({
						org_id: reference.nullish(),
						weekly_data: z
							.array(
								z.looseObject({
									week: z.string().nullish(),
									count_app_saves: numeric.nullish(),
									count_app_views: numeric.nullish(),
								}),
							)
							.nullish(),
					}),
				)
				.nullish(),
			viewer_summary: z
				.array(
					z.looseObject({
						app_name: z.string().nullish(),
						org_id: reference.nullish(),
						host: z.string().nullish(),
						count: numeric.nullish(),
					}),
				)
				.nullish(),
			editor_summary: z
				.array(
					z.looseObject({
						app_name: z.string().nullish(),
						org_id: reference.nullish(),
						host: z.string().nullish(),
						count: numeric.nullish(),
					}),
				)
				.nullish(),
		}),
	}),
	'usage.listAiTokens': z.looseObject({
		success: z.boolean().nullish(),
		data: z.array(
			z.looseObject({
				day: z.string().nullish(),
				org_id: reference.nullish(),
				surface_area: z.string().nullish(),
				model: z.string().nullish(),
				provider_name: z.string().nullish(),
				input_tokens: numeric.nullish(),
				output_tokens: numeric.nullish(),
				cache_read_tokens: numeric.nullish(),
				cache_write_tokens: numeric.nullish(),
				user_id: reference.nullish(),
				user_email: z.string().nullish(),
				app_id: reference.nullish(),
				app_name: z.string().nullish(),
				resource_id: reference.nullish(),
				resource_display_name: z.string().nullish(),
			}),
		),
		total_count: numeric.nullish(),
		next_token: z.string().nullish(),
		has_more: z.boolean().nullish(),
	}),
	'usage.listAiCredits': z.looseObject({
		success: z.boolean().nullish(),
		data: z.array(
			z.looseObject({
				day: z.string().nullish(),
				org_id: reference.nullish(),
				surface_area: z.string().nullish(),
				model: z.string().nullish(),
				provider_name: z.string().nullish(),
				user_id: reference.nullish(),
				user_email: z.string().nullish(),
				app_id: reference.nullish(),
				app_name: z.string().nullish(),
				credits: numeric.nullish(),
				credits_pool_source: z.string().nullish(),
				additional_ai_credits_pool_id: reference.nullish(),
			}),
		),
		total_count: numeric.nullish(),
		next_token: z.string().nullish(),
		has_more: z.boolean().nullish(),
	}),
	'organization.getSettings': z.looseObject({
		success: z.boolean().nullish(),
		data: z.looseObject({
			id: reference.nullish(),
			request_access_enabled: z.boolean().nullish(),
			ai_support_bot_disabled: z.boolean().nullish(),
			retool_forms_disabled: z.boolean().nullish(),
			release_management_enabled: z.boolean().nullish(),
			cache_queries_per_user: z.boolean().nullish(),
			apply_preloaded_css_to_homepage: z.boolean().nullish(),
			preloaded_css: z.string().nullish(),
			preloaded_javascript: z.string().nullish(),
			javascript_links: z.array(z.string()).nullish(),
			workflow_run_retention_period_mins: numeric.nullish(),
			app_owners_permissions_management: z.boolean().nullish(),
			two_factor_auth_required: z.boolean().nullish(),
			two_factor_auth_type: z.string().nullish(),
			disable_new_login_ip_notification_email: z.boolean().nullish(),
			hide_environment_toggle: z.boolean().nullish(),
		}),
	}),
	'organization.updateSettings': z.looseObject({
		success: z.boolean().nullish(),
		data: z.looseObject({
			id: reference.nullish(),
			request_access_enabled: z.boolean().nullish(),
			ai_support_bot_disabled: z.boolean().nullish(),
			retool_forms_disabled: z.boolean().nullish(),
			release_management_enabled: z.boolean().nullish(),
			cache_queries_per_user: z.boolean().nullish(),
			apply_preloaded_css_to_homepage: z.boolean().nullish(),
			preloaded_css: z.string().nullish(),
			preloaded_javascript: z.string().nullish(),
			javascript_links: z.array(z.string()).nullish(),
			workflow_run_retention_period_mins: numeric.nullish(),
			app_owners_permissions_management: z.boolean().nullish(),
			two_factor_auth_required: z.boolean().nullish(),
			two_factor_auth_type: z.string().nullish(),
			disable_new_login_ip_notification_email: z.boolean().nullish(),
			hide_environment_toggle: z.boolean().nullish(),
		}),
	}),
	'organization.logoutEveryone': z.null(),
	'organization.getIpAllowlist': z.looseObject({
		success: z.boolean().nullish(),
		data: z.looseObject({
			ipAddresses: z
				.looseObject({
					'us-west-2': z.string().nullish(),
					'eu-central-1': z.string().nullish(),
					'ap-southeast-1': z.string().nullish(),
				})
				.nullish(),
		}),
	}),
	'dataSecurity.listPolicies': z.looseObject({
		success: z.boolean().nullish(),
		data: z.array(
			z.looseObject({
				id: reference.nullish(),
				name: z.string().nullish(),
				description: z.string().nullish(),
				status: z.string().nullish(),
				grants_unrestricted_access: z.boolean().nullish(),
				assigned_group_ids: z.array(reference).nullish(),
				exempt_group_ids: z.array(reference).nullish(),
				resource_configurations: z
					.array(
						z.looseObject({
							resource_configuration_id: reference.nullish(),
							resource_id: reference.nullish(),
							environment_name: z.string().nullish(),
						}),
					)
					.nullish(),
				created_at: z.string().nullish(),
				updated_at: z.string().nullish(),
			}),
		),
		total_count: numeric.nullish(),
		next_token: z.string().nullish(),
		has_more: z.boolean().nullish(),
	}),
	'dataSecurity.getPolicy': z.looseObject({
		success: z.boolean().nullish(),
		data: z.looseObject({
			id: reference.nullish(),
			name: z.string().nullish(),
			description: z.string().nullish(),
			status: z.string().nullish(),
			grants_unrestricted_access: z.boolean().nullish(),
			assigned_group_ids: z.array(reference).nullish(),
			exempt_group_ids: z.array(reference).nullish(),
			resource_configurations: z
				.array(
					z.looseObject({
						resource_configuration_id: reference.nullish(),
						resource_id: reference.nullish(),
						environment_name: z.string().nullish(),
					}),
				)
				.nullish(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
		}),
	}),
	'dataSecurity.listPolicyUsers': z.looseObject({
		success: z.boolean().nullish(),
		data: z.array(
			z.looseObject({
				id: reference.nullish(),
				legacy_id: reference.nullish(),
				email: z.string().nullish(),
				first_name: z.string().nullish(),
				last_name: z.string().nullish(),
				active: z.boolean().nullish(),
				via_group_ids: z.array(reference).nullish(),
			}),
		),
		total_count: numeric.nullish(),
		next_token: z.string().nullish(),
		has_more: z.boolean().nullish(),
	}),
};
