// Generated from docs.slack.dev method reference (2026-12-05). Run the Slack generator (corsair-brain kits/plugin-gen/slack) to update.
// Entries are SlackOperation values; manifest.ts reads them.
export const operationData2: Record<string, () => unknown> = {
	'team.getProfile': () => ({
		id: 'team.getProfile',
		method: 'team.profile.get',
		token: 'both',
		defaultUser: true,
		scopes: {
			bot: ['users.profile:read'],
			user: ['users.profile:read'],
		},
		csv: [],
		input: {
			type: 'object',
			properties: {
				visibility: {
					type: 'string',
					enum: ['all', 'visible', 'hidden'],
					description: 'Filter by visibility. Example: all.',
				},
				as_user: {
					type: 'boolean',
					description:
						"Read with the person's own Slack sign-in (true) or the Corsair bot (false). Default: the person's when this connection has one.",
				},
			},
			required: [],
		},
		output: {
			type: 'object',
			properties: {
				ok: {
					type: 'boolean',
				},
				profile: {
					type: 'object',
					properties: {
						fields: {
							type: 'array',
							items: {},
						},
						sections: {
							type: 'array',
							items: {},
						},
					},
				},
			},
			required: ['ok'],
		},
	}),
	'userGroups.listUsers': () => ({
		id: 'userGroups.listUsers',
		method: 'usergroups.users.list',
		token: 'both',
		defaultUser: true,
		scopes: {
			bot: ['usergroups:read'],
			user: ['usergroups:read'],
		},
		csv: [],
		input: {
			type: 'object',
			properties: {
				usergroup: {
					type: 'string',
					description: 'The encoded ID of the User Group. Example: S0604QSJC.',
				},
				include_disabled: {
					type: 'boolean',
					description:
						'Include results for disabled User Groups. Example: true.',
				},
				team_id: {
					type: 'string',
					description:
						"The user group's encoded team ID. Required if org token is used.",
				},
				as_user: {
					type: 'boolean',
					description:
						"Read with the person's own Slack sign-in (true) or the Corsair bot (false). Default: the person's when this connection has one.",
				},
			},
			required: ['usergroup'],
		},
		output: {
			type: 'object',
			properties: {
				ok: {
					type: 'boolean',
				},
				users: {
					type: 'array',
					items: {
						type: 'string',
					},
				},
			},
			required: ['ok'],
		},
	}),
	'userGroups.setUsers': () => ({
		id: 'userGroups.setUsers',
		method: 'usergroups.users.update',
		token: 'both',
		defaultUser: false,
		scopes: {
			bot: ['usergroups:write'],
			user: ['usergroups:write'],
		},
		csv: ['users', 'additional_channels'],
		input: {
			type: 'object',
			properties: {
				usergroup: {
					type: 'string',
					description:
						'The encoded ID of the user group to update. Example: S0604QSJC.',
				},
				users: {
					anyOf: [
						{
							type: 'array',
							items: {},
						},
						{
							type: 'string',
						},
					],
					description:
						'A comma separated string of encoded user IDs that represent the entire list of users for the user group.',
				},
				include_count: {
					type: 'boolean',
					description:
						'Include the number of users in the user group. Example: true.',
				},
				team_id: {
					type: 'string',
					description:
						'encoded team id where the user group exists, required if org token is used',
				},
				additional_channels: {
					anyOf: [
						{
							type: 'array',
							items: {},
						},
						{
							type: 'string',
						},
					],
					description:
						'A comma separated string of encoded channel IDs for which the User Group can custom add usergroup members too.',
				},
				is_shared: {
					type: 'boolean',
					description:
						'Boolean to identify if the API is getting called when a shared section is getting shared',
				},
				as_user: {
					type: 'boolean',
					description:
						'Act as the person with their own Slack sign-in instead of the Corsair bot. Default false: the bot acts.',
				},
			},
			required: ['usergroup', 'users'],
		},
		output: {
			type: 'object',
			properties: {
				ok: {
					type: 'boolean',
				},
				usergroup: {
					type: 'object',
					properties: {
						id: {
							type: 'string',
						},
						team_id: {
							type: 'string',
						},
						is_usergroup: {
							type: 'boolean',
						},
						name: {
							type: 'string',
						},
						description: {
							type: 'string',
						},
						handle: {
							type: 'string',
						},
						is_external: {
							type: 'boolean',
						},
						date_create: {
							type: 'number',
						},
						date_update: {
							type: 'number',
						},
						date_delete: {
							type: 'number',
						},
						auto_type: {},
						created_by: {
							type: 'string',
						},
						updated_by: {
							type: 'string',
						},
						deleted_by: {},
						prefs: {
							type: 'object',
						},
						users: {
							type: 'array',
							items: {},
						},
						user_count: {
							type: 'number',
						},
					},
				},
			},
			required: ['ok'],
		},
	}),
	'users.deletePhoto': () => ({
		id: 'users.deletePhoto',
		method: 'users.deletePhoto',
		token: 'user',
		defaultUser: true,
		scopes: {
			user: ['users.profile:write'],
		},
		csv: [],
		input: {
			type: 'object',
			properties: {},
			required: [],
		},
		output: {
			type: 'object',
			properties: {
				ok: {
					type: 'boolean',
				},
			},
			required: ['ok'],
		},
	}),
	'users.discoverableContactsLookup': () => ({
		id: 'users.discoverableContactsLookup',
		method: 'users.discoverableContacts.lookup',
		token: 'bot',
		defaultUser: false,
		scopes: {
			bot: ['conversations.connect:manage', 'team:read'],
		},
		csv: [],
		input: {
			type: 'object',
			properties: {
				email: {
					type: 'string',
					description: 'Example: scott.slacksalot@example.com.',
				},
			},
			required: ['email'],
		},
		output: {
			type: 'object',
			properties: {
				ok: {
					type: 'boolean',
				},
				is_discoverable: {
					type: 'boolean',
				},
			},
			required: ['ok'],
		},
	}),
	'users.getByEmail': () => ({
		id: 'users.getByEmail',
		method: 'users.lookupByEmail',
		token: 'both',
		defaultUser: true,
		scopes: {
			bot: ['users:read.email'],
			user: ['users:read.email'],
		},
		csv: [],
		input: {
			type: 'object',
			properties: {
				email: {
					type: 'string',
					description:
						'An email address belonging to a user in the workspace Example: spengler@ghostbusters.example.com.',
				},
				as_user: {
					type: 'boolean',
					description:
						"Read with the person's own Slack sign-in (true) or the Corsair bot (false). Default: the person's when this connection has one.",
				},
			},
			required: ['email'],
		},
		output: {
			type: 'object',
			properties: {
				ok: {
					type: 'boolean',
				},
				user: {
					type: 'object',
					properties: {
						id: {
							type: 'string',
						},
						team_id: {
							type: 'string',
						},
						name: {
							type: 'string',
						},
						deleted: {
							type: 'boolean',
						},
						color: {
							type: 'string',
						},
						real_name: {
							type: 'string',
						},
						tz: {
							type: 'string',
						},
						tz_label: {
							type: 'string',
						},
						tz_offset: {
							type: 'number',
						},
						profile: {
							type: 'object',
						},
						is_admin: {
							type: 'boolean',
						},
						is_owner: {
							type: 'boolean',
						},
						is_primary_owner: {
							type: 'boolean',
						},
						is_restricted: {
							type: 'boolean',
						},
						is_ultra_restricted: {
							type: 'boolean',
						},
						is_bot: {
							type: 'boolean',
						},
						updated: {
							type: 'number',
						},
						is_app_user: {
							type: 'boolean',
						},
						has_2fa: {
							type: 'boolean',
						},
					},
				},
			},
			required: ['ok'],
		},
	}),
	'users.setPresence': () => ({
		id: 'users.setPresence',
		method: 'users.setPresence',
		token: 'both',
		defaultUser: false,
		scopes: {
			bot: ['users:write'],
			user: ['users:write'],
		},
		csv: [],
		input: {
			type: 'object',
			properties: {
				presence: {
					type: 'string',
					enum: ['auto', 'away'],
					description: 'Either `auto` or `away` Example: away.',
				},
				as_user: {
					type: 'boolean',
					description:
						'Act as the person with their own Slack sign-in instead of the Corsair bot. Default false: the bot acts.',
				},
			},
			required: ['presence'],
		},
		output: {
			type: 'object',
			properties: {
				ok: {
					type: 'boolean',
				},
			},
			required: ['ok'],
		},
	}),
	'workflows.featuredAdd': () => ({
		id: 'workflows.featuredAdd',
		method: 'workflows.featured.add',
		token: 'both',
		defaultUser: false,
		scopes: {
			bot: ['bookmarks:write'],
			user: ['bookmarks:write'],
		},
		csv: ['trigger_ids'],
		input: {
			type: 'object',
			properties: {
				channel_id: {
					type: 'string',
					description: 'Channel to add featured workflow in.',
				},
				trigger_ids: {
					anyOf: [
						{
							type: 'array',
							items: {},
						},
						{
							type: 'string',
						},
					],
					description:
						'Comma-separated array of trigger IDs to add; max 15 _Minimum:_ `1` _Maximum:_ `15`',
				},
				as_user: {
					type: 'boolean',
					description:
						'Act as the person with their own Slack sign-in instead of the Corsair bot. Default false: the bot acts.',
				},
			},
			required: ['channel_id', 'trigger_ids'],
		},
		output: {
			type: 'object',
			properties: {
				ok: {
					type: 'boolean',
				},
			},
			required: ['ok'],
		},
	}),
	'workflows.featuredList': () => ({
		id: 'workflows.featuredList',
		method: 'workflows.featured.list',
		token: 'both',
		defaultUser: true,
		scopes: {
			bot: ['bookmarks:read'],
			user: ['bookmarks:read'],
		},
		csv: ['channel_ids'],
		input: {
			type: 'object',
			properties: {
				channel_ids: {
					anyOf: [
						{
							type: 'array',
							items: {},
						},
						{
							type: 'string',
						},
					],
					description:
						'Comma-separated array of channel IDs to list featured workflows for. _Minimum:_ `1` _Maximum:_ `100`',
				},
				as_user: {
					type: 'boolean',
					description:
						"Read with the person's own Slack sign-in (true) or the Corsair bot (false). Default: the person's when this connection has one.",
				},
			},
			required: ['channel_ids'],
		},
		output: {
			type: 'object',
			properties: {
				ok: {
					type: 'boolean',
				},
				featured_workflows: {
					type: 'array',
					items: {
						type: 'object',
					},
				},
			},
			required: ['ok'],
		},
	}),
	'workflows.featuredRemove': () => ({
		id: 'workflows.featuredRemove',
		method: 'workflows.featured.remove',
		token: 'both',
		defaultUser: false,
		scopes: {
			bot: ['bookmarks:write'],
			user: ['bookmarks:write'],
		},
		csv: ['trigger_ids'],
		input: {
			type: 'object',
			properties: {
				channel_id: {
					type: 'string',
					description: 'Channel to remove featured workflow from.',
				},
				trigger_ids: {
					anyOf: [
						{
							type: 'array',
							items: {},
						},
						{
							type: 'string',
						},
					],
					description:
						'Comma-separated array of trigger IDs to remove; max 15 _Minimum:_ `1` _Maximum:_ `15`',
				},
				as_user: {
					type: 'boolean',
					description:
						'Act as the person with their own Slack sign-in instead of the Corsair bot. Default false: the bot acts.',
				},
			},
			required: ['channel_id', 'trigger_ids'],
		},
		output: {
			type: 'object',
			properties: {
				ok: {
					type: 'boolean',
				},
			},
			required: ['ok'],
		},
	}),
	'workflows.featuredSet': () => ({
		id: 'workflows.featuredSet',
		method: 'workflows.featured.set',
		token: 'both',
		defaultUser: false,
		scopes: {
			bot: ['bookmarks:write'],
			user: ['bookmarks:write'],
		},
		csv: ['trigger_ids'],
		input: {
			type: 'object',
			properties: {
				channel_id: {
					type: 'string',
					description: 'Channel to set featured workflows in.',
				},
				trigger_ids: {
					anyOf: [
						{
							type: 'array',
							items: {},
						},
						{
							type: 'string',
						},
					],
					description:
						'Comma-separated array of trigger IDs that will replace any existing featured workflows in the channel; max 15 _Minimum:_ `1` _Maximum:_ `15`',
				},
				as_user: {
					type: 'boolean',
					description:
						'Act as the person with their own Slack sign-in instead of the Corsair bot. Default false: the bot acts.',
				},
			},
			required: ['channel_id', 'trigger_ids'],
		},
		output: {
			type: 'object',
			properties: {
				ok: {
					type: 'boolean',
				},
			},
			required: ['ok'],
		},
	}),
	'workflows.triggersPermissionsAdd': () => ({
		id: 'workflows.triggersPermissionsAdd',
		method: 'workflows.triggers.permissions.add',
		token: 'bot',
		defaultUser: false,
		scopes: {
			bot: ['triggers:write'],
		},
		csv: ['user_ids', 'channel_ids', 'team_ids', 'org_ids'],
		input: {
			type: 'object',
			properties: {
				trigger_id: {
					type: 'string',
					description: 'Encoded ID of the trigger Example: Ft0000000001.',
				},
				user_ids: {
					anyOf: [
						{
							type: 'array',
							items: {},
						},
						{
							type: 'string',
						},
					],
					description: 'List of encoded user IDs',
				},
				channel_ids: {
					anyOf: [
						{
							type: 'array',
							items: {},
						},
						{
							type: 'string',
						},
					],
					description: 'List of encoded channel IDs',
				},
				team_ids: {
					anyOf: [
						{
							type: 'array',
							items: {},
						},
						{
							type: 'string',
						},
					],
					description: 'List of encoded workspace IDs',
				},
				org_ids: {
					anyOf: [
						{
							type: 'array',
							items: {},
						},
						{
							type: 'string',
						},
					],
					description: 'List of encoded organization IDs',
				},
			},
			required: ['trigger_id'],
		},
		output: {
			type: 'object',
			properties: {
				ok: {
					type: 'boolean',
				},
				permission_type: {
					type: 'string',
				},
				user_ids: {
					type: 'array',
					items: {
						type: 'string',
					},
				},
				channel_ids: {
					type: 'array',
					items: {
						type: 'string',
					},
				},
			},
			required: ['ok'],
		},
	}),
	'workflows.triggersPermissionsList': () => ({
		id: 'workflows.triggersPermissionsList',
		method: 'workflows.triggers.permissions.list',
		token: 'bot',
		defaultUser: false,
		scopes: {
			bot: ['triggers:read'],
		},
		csv: [],
		input: {
			type: 'object',
			properties: {
				trigger_id: {
					type: 'string',
					description: 'Encoded ID of the trigger Example: Ft0000000001.',
				},
			},
			required: ['trigger_id'],
		},
		output: {
			type: 'object',
			properties: {
				ok: {
					type: 'boolean',
				},
				permission_type: {
					type: 'string',
				},
				user_ids: {
					type: 'array',
					items: {
						type: 'string',
					},
				},
			},
			required: ['ok'],
		},
	}),
	'workflows.triggersPermissionsRemove': () => ({
		id: 'workflows.triggersPermissionsRemove',
		method: 'workflows.triggers.permissions.remove',
		token: 'bot',
		defaultUser: false,
		scopes: {
			bot: ['triggers:write'],
		},
		csv: ['user_ids', 'channel_ids', 'team_ids', 'org_ids'],
		input: {
			type: 'object',
			properties: {
				trigger_id: {
					type: 'string',
					description: 'Encoded ID of the trigger Example: Ft0000000001.',
				},
				user_ids: {
					anyOf: [
						{
							type: 'array',
							items: {},
						},
						{
							type: 'string',
						},
					],
					description: 'List of encoded user IDs',
				},
				channel_ids: {
					anyOf: [
						{
							type: 'array',
							items: {},
						},
						{
							type: 'string',
						},
					],
					description: 'List of encoded channel IDs',
				},
				team_ids: {
					anyOf: [
						{
							type: 'array',
							items: {},
						},
						{
							type: 'string',
						},
					],
					description: 'List of encoded workspace IDs',
				},
				org_ids: {
					anyOf: [
						{
							type: 'array',
							items: {},
						},
						{
							type: 'string',
						},
					],
					description: 'List of encoded organization IDs',
				},
			},
			required: ['trigger_id'],
		},
		output: {
			type: 'object',
			properties: {
				ok: {
					type: 'boolean',
				},
				permission_type: {
					type: 'string',
				},
				user_ids: {
					type: 'array',
					items: {
						type: 'string',
					},
				},
				channel_ids: {
					type: 'array',
					items: {
						type: 'string',
					},
				},
			},
			required: ['ok'],
		},
	}),
	'workflows.triggersPermissionsSet': () => ({
		id: 'workflows.triggersPermissionsSet',
		method: 'workflows.triggers.permissions.set',
		token: 'bot',
		defaultUser: false,
		scopes: {
			bot: ['triggers:write'],
		},
		csv: ['user_ids', 'channel_ids', 'team_ids', 'org_ids'],
		input: {
			type: 'object',
			properties: {
				trigger_id: {
					type: 'string',
					description: 'Encoded ID of the trigger Example: Ft0000000001.',
				},
				permission_type: {
					type: 'string',
					enum: ['everyone', 'app_collaborators', 'named_entities'],
					description:
						'The type of permission that defines who can run a trigger',
				},
				user_ids: {
					anyOf: [
						{
							type: 'array',
							items: {},
						},
						{
							type: 'string',
						},
					],
					description: 'List of encoded user IDs',
				},
				channel_ids: {
					anyOf: [
						{
							type: 'array',
							items: {},
						},
						{
							type: 'string',
						},
					],
					description: 'List of encoded channel IDs',
				},
				team_ids: {
					anyOf: [
						{
							type: 'array',
							items: {},
						},
						{
							type: 'string',
						},
					],
					description: 'List of encoded workspace IDs',
				},
				org_ids: {
					anyOf: [
						{
							type: 'array',
							items: {},
						},
						{
							type: 'string',
						},
					],
					description: 'List of encoded organization IDs',
				},
			},
			required: ['trigger_id', 'permission_type'],
		},
		output: {
			type: 'object',
			properties: {
				ok: {
					type: 'boolean',
				},
				permission_type: {
					type: 'string',
				},
				user_ids: {
					type: 'array',
					items: {
						type: 'string',
					},
				},
			},
			required: ['ok'],
		},
	}),
};
