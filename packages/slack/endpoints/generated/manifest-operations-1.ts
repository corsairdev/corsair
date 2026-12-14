// Generated from docs.slack.dev method reference (2026-12-05). Run the Slack generator (corsair-brain kits/plugin-gen/slack) to update.
// Entries are SlackOperation values; manifest.ts reads them.
export const operationData1: Record<string, () => unknown> = {
	'dnd.setSnooze': () => ({
		id: 'dnd.setSnooze',
		method: 'dnd.setSnooze',
		token: 'user',
		defaultUser: true,
		scopes: {
			user: ['dnd:write'],
		},
		csv: [],
		input: {
			type: 'object',
			properties: {
				num_minutes: {
					anyOf: [
						{
							type: 'string',
						},
						{
							type: 'number',
						},
					],
					description:
						'This argument is required. Number of minutes, from now, to snooze until. Example: 60.',
				},
			},
			required: ['num_minutes'],
		},
		output: {
			type: 'object',
			properties: {
				ok: {
					type: 'boolean',
				},
				snooze_enabled: {
					type: 'boolean',
				},
				snooze_endtime: {
					type: 'number',
				},
				snooze_remaining: {
					type: 'number',
				},
				snooze_is_indefinite: {
					type: 'boolean',
				},
			},
			required: ['ok'],
		},
	}),
	'dnd.getTeam': () => ({
		id: 'dnd.getTeam',
		method: 'dnd.teamInfo',
		token: 'both',
		defaultUser: true,
		scopes: {
			bot: ['dnd:read'],
			user: ['dnd:read'],
		},
		csv: [],
		input: {
			type: 'object',
			properties: {
				users: {
					type: 'string',
					description:
						'Comma-separated list of users to fetch Do Not Disturb status for Example: U1234,W4567.',
				},
				team_id: {
					type: 'string',
					description:
						'Encoded team id where passed in users belong, required if org token is used',
				},
				as_user: {
					type: 'boolean',
					description:
						"Read with the person's own Slack sign-in (true) or the Corsair bot (false). Default: the person's when this connection has one.",
				},
			},
			required: ['users'],
		},
		output: {
			type: 'object',
			properties: {
				ok: {
					type: 'boolean',
				},
				users: {
					type: 'object',
					properties: {
						U023BECGF: {
							type: 'object',
						},
						W058CJVAA: {
							type: 'object',
						},
					},
				},
			},
			required: ['ok'],
		},
	}),
	'emoji.list': () => ({
		id: 'emoji.list',
		method: 'emoji.list',
		token: 'both',
		defaultUser: true,
		scopes: {
			bot: ['emoji:read'],
			user: ['emoji:read'],
		},
		csv: [],
		input: {
			type: 'object',
			properties: {
				include_categories: {
					type: 'boolean',
					description:
						'Include a list of categories for Unicode emoji and the emoji in each category',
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
			},
			required: ['ok'],
		},
	}),
	'files.commentsDelete': () => ({
		id: 'files.commentsDelete',
		method: 'files.comments.delete',
		token: 'both',
		defaultUser: false,
		scopes: {
			bot: ['files:write'],
			user: ['files:write'],
		},
		csv: [],
		input: {
			type: 'object',
			properties: {
				file: {
					type: 'string',
					description: 'File to delete a comment from. Example: F1234567890.',
				},
				id: {
					type: 'string',
					description: 'The comment to delete. Example: Fc1234567890.',
				},
				as_user: {
					type: 'boolean',
					description:
						'Act as the person with their own Slack sign-in instead of the Corsair bot. Default false: the bot acts.',
				},
			},
			required: ['file', 'id'],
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
	'files.delete': () => ({
		id: 'files.delete',
		method: 'files.delete',
		token: 'both',
		defaultUser: false,
		scopes: {
			bot: ['files:write'],
			user: ['files:write'],
		},
		csv: [],
		input: {
			type: 'object',
			properties: {
				file: {
					type: 'string',
					description: 'ID of file to delete.',
				},
				as_user: {
					type: 'boolean',
					description:
						'Act as the person with their own Slack sign-in instead of the Corsair bot. Default false: the bot acts.',
				},
			},
			required: ['file'],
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
	'files.remoteAdd': () => ({
		id: 'files.remoteAdd',
		method: 'files.remote.add',
		token: 'bot',
		defaultUser: false,
		scopes: {
			bot: ['remote_files:write'],
		},
		csv: [],
		input: {
			type: 'object',
			properties: {
				external_id: {
					anyOf: [
						{
							type: 'string',
						},
						{
							type: 'number',
						},
					],
					description: 'Creator defined GUID for the file. Example: 123456.',
				},
				external_url: {
					type: 'string',
					description:
						'URL of the remote file. Example: http://example.com/my_cloud_service_file/abc123.',
				},
				title: {
					type: 'string',
					description:
						'Title of the file being shared. Example: Danger, High Voltage!.',
				},
				filetype: {
					type: 'string',
					description: 'type of file Example: doc.',
				},
			},
			required: ['external_id', 'external_url', 'title'],
		},
		output: {
			type: 'object',
			properties: {
				ok: {
					type: 'boolean',
				},
				file: {
					type: 'object',
					properties: {
						id: {
							type: 'string',
						},
						created: {
							type: 'number',
						},
						timestamp: {
							type: 'number',
						},
						name: {
							type: 'string',
						},
						title: {
							type: 'string',
						},
						mimetype: {
							type: 'string',
						},
						filetype: {
							type: 'string',
						},
						pretty_type: {
							type: 'string',
						},
						user: {
							type: 'string',
						},
						user_team: {
							type: 'string',
						},
						editable: {
							type: 'boolean',
						},
						size: {
							type: 'number',
						},
						mode: {
							type: 'string',
						},
						is_external: {
							type: 'boolean',
						},
						external_type: {
							type: 'string',
						},
						is_public: {
							type: 'boolean',
						},
						public_url_shared: {
							type: 'boolean',
						},
						display_as_bot: {
							type: 'boolean',
						},
						username: {
							type: 'string',
						},
						url_private: {
							type: 'string',
						},
						media_display_type: {
							type: 'string',
						},
						permalink: {
							type: 'string',
						},
						comments_count: {
							type: 'number',
						},
						is_starred: {
							type: 'boolean',
						},
						shares: {
							type: 'object',
						},
						channels: {
							type: 'array',
							items: {},
						},
						groups: {
							type: 'array',
							items: {},
						},
						ims: {
							type: 'array',
							items: {},
						},
						has_more_shares: {
							type: 'boolean',
						},
						external_id: {
							type: 'string',
						},
						external_url: {
							type: 'string',
						},
						has_rich_preview: {
							type: 'boolean',
						},
						file_access: {
							type: 'string',
						},
					},
				},
			},
			required: ['ok'],
		},
	}),
	'files.remoteGet': () => ({
		id: 'files.remoteGet',
		method: 'files.remote.info',
		token: 'both',
		defaultUser: true,
		scopes: {
			bot: ['remote_files:read'],
			user: ['remote_files:read'],
		},
		csv: [],
		input: {
			type: 'object',
			properties: {
				external_id: {
					anyOf: [
						{
							type: 'string',
						},
						{
							type: 'number',
						},
					],
					description: 'Creator defined GUID for the file. Example: 123456.',
				},
				file: {
					type: 'string',
					description:
						'Specify a file by providing its ID. Example: F2147483862.',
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
				file: {
					type: 'object',
					properties: {
						id: {
							type: 'string',
						},
						created: {
							type: 'number',
						},
						timestamp: {
							type: 'number',
						},
						name: {
							type: 'string',
						},
						title: {
							type: 'string',
						},
						mimetype: {
							type: 'string',
						},
						filetype: {
							type: 'string',
						},
						pretty_type: {
							type: 'string',
						},
						user: {
							type: 'string',
						},
						user_team: {
							type: 'string',
						},
						editable: {
							type: 'boolean',
						},
						size: {
							type: 'number',
						},
						mode: {
							type: 'string',
						},
						is_external: {
							type: 'boolean',
						},
						external_type: {
							type: 'string',
						},
						is_public: {
							type: 'boolean',
						},
						public_url_shared: {
							type: 'boolean',
						},
						display_as_bot: {
							type: 'boolean',
						},
						username: {
							type: 'string',
						},
						url_private: {
							type: 'string',
						},
						media_display_type: {
							type: 'string',
						},
						permalink: {
							type: 'string',
						},
						comments_count: {
							type: 'number',
						},
						is_starred: {
							type: 'boolean',
						},
						shares: {
							type: 'object',
						},
						channels: {
							type: 'array',
							items: {},
						},
						groups: {
							type: 'array',
							items: {},
						},
						ims: {
							type: 'array',
							items: {},
						},
						has_more_shares: {
							type: 'boolean',
						},
						external_id: {
							type: 'string',
						},
						external_url: {
							type: 'string',
						},
						has_rich_preview: {
							type: 'boolean',
						},
						file_access: {
							type: 'string',
						},
					},
				},
			},
			required: ['ok'],
		},
	}),
	'files.remoteList': () => ({
		id: 'files.remoteList',
		method: 'files.remote.list',
		token: 'both',
		defaultUser: true,
		scopes: {
			bot: ['remote_files:read'],
			user: ['remote_files:read'],
		},
		csv: [],
		input: {
			type: 'object',
			properties: {
				channel: {
					type: 'string',
					description:
						'Filter files appearing in a specific channel, indicated by its ID.',
				},
				cursor: {
					type: 'string',
					description:
						'Paginate through collections of data by setting the `cursor` parameter to a `next_cursor` attribute returned by a previous request\'s `response_metadata`. Default value fetches the first "page" of the collection. See pagination for more detail. Example: dXNlcjpVMDYxTkZUVDI=.',
				},
				limit: {
					type: 'integer',
					description: 'The maximum number of items to return. Example: 20.',
				},
				ts_from: {
					type: 'string',
					description:
						'Filter files created after this timestamp (inclusive). Example: 123456789.',
				},
				ts_to: {
					type: 'string',
					description:
						'Filter files created before this timestamp (inclusive). Example: 123456789.',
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
				files: {
					type: 'array',
					items: {},
				},
				response_metadata: {
					type: 'object',
					properties: {
						next_cursor: {
							type: 'string',
						},
					},
				},
			},
			required: ['ok'],
		},
	}),
	'files.remoteRemove': () => ({
		id: 'files.remoteRemove',
		method: 'files.remote.remove',
		token: 'bot',
		defaultUser: false,
		scopes: {
			bot: ['remote_files:write'],
		},
		csv: [],
		input: {
			type: 'object',
			properties: {
				external_id: {
					anyOf: [
						{
							type: 'string',
						},
						{
							type: 'number',
						},
					],
					description: 'Creator defined GUID for the file. Example: 123456.',
				},
				file: {
					type: 'string',
					description:
						'Specify a file by providing its ID. Example: F2147483862.',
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
			},
			required: ['ok'],
		},
	}),
	'files.remoteShare': () => ({
		id: 'files.remoteShare',
		method: 'files.remote.share',
		token: 'both',
		defaultUser: false,
		scopes: {
			bot: ['remote_files:share'],
			user: ['remote_files:share'],
		},
		csv: [],
		input: {
			type: 'object',
			properties: {
				channels: {
					type: 'string',
					description:
						'Comma-separated list of channel IDs where the file will be shared.',
				},
				external_id: {
					anyOf: [
						{
							type: 'string',
						},
						{
							type: 'number',
						},
					],
					description:
						'The globally unique identifier (GUID) for the file, as set by the app registering the file with Slack. Either this field or `file` or both are required. Example: 123456.',
				},
				file: {
					type: 'string',
					description:
						'Specify a file registered with Slack by providing its ID. Either this field or `external_id` or both are required. Example: F2147483862.',
				},
				as_user: {
					type: 'boolean',
					description:
						'Act as the person with their own Slack sign-in instead of the Corsair bot. Default false: the bot acts.',
				},
			},
			required: ['channels'],
		},
		output: {
			type: 'object',
			properties: {
				ok: {
					type: 'boolean',
				},
				file: {
					type: 'object',
					properties: {
						id: {
							type: 'string',
						},
						created: {
							type: 'number',
						},
						timestamp: {
							type: 'number',
						},
						name: {
							type: 'string',
						},
						title: {
							type: 'string',
						},
						mimetype: {
							type: 'string',
						},
						filetype: {
							type: 'string',
						},
						pretty_type: {
							type: 'string',
						},
						user: {
							type: 'string',
						},
						user_team: {
							type: 'string',
						},
						editable: {
							type: 'boolean',
						},
						size: {
							type: 'number',
						},
						mode: {
							type: 'string',
						},
						is_external: {
							type: 'boolean',
						},
						external_type: {
							type: 'string',
						},
						is_public: {
							type: 'boolean',
						},
						public_url_shared: {
							type: 'boolean',
						},
						display_as_bot: {
							type: 'boolean',
						},
						username: {
							type: 'string',
						},
						url_private: {
							type: 'string',
						},
						media_display_type: {
							type: 'string',
						},
						permalink: {
							type: 'string',
						},
						comments_count: {
							type: 'number',
						},
						is_starred: {
							type: 'boolean',
						},
						shares: {
							type: 'object',
						},
						channels: {
							type: 'array',
							items: {},
						},
						groups: {
							type: 'array',
							items: {},
						},
						ims: {
							type: 'array',
							items: {},
						},
						has_more_shares: {
							type: 'boolean',
						},
						external_id: {
							type: 'string',
						},
						external_url: {
							type: 'string',
						},
						has_rich_preview: {
							type: 'boolean',
						},
						file_access: {
							type: 'string',
						},
					},
				},
			},
			required: ['ok'],
		},
	}),
	'files.remoteUpdate': () => ({
		id: 'files.remoteUpdate',
		method: 'files.remote.update',
		token: 'bot',
		defaultUser: false,
		scopes: {
			bot: ['remote_files:write'],
		},
		csv: [],
		input: {
			type: 'object',
			properties: {
				external_id: {
					anyOf: [
						{
							type: 'string',
						},
						{
							type: 'number',
						},
					],
					description: 'Creator defined GUID for the file. Example: 123456.',
				},
				external_url: {
					type: 'string',
					description:
						'URL of the remote file. Example: http://example.com/my_cloud_service_file/abc123.',
				},
				file: {
					type: 'string',
					description:
						'Specify a file by providing its ID. Example: F2147483862.',
				},
				filetype: {
					type: 'string',
					description: 'type of file Example: doc.',
				},
				title: {
					type: 'string',
					description:
						'Title of the file being shared. Example: Danger, High Voltage!.',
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
				file: {
					type: 'object',
					properties: {
						id: {
							type: 'string',
						},
						created: {
							type: 'number',
						},
						timestamp: {
							type: 'number',
						},
						name: {
							type: 'string',
						},
						title: {
							type: 'string',
						},
						mimetype: {
							type: 'string',
						},
						filetype: {
							type: 'string',
						},
						pretty_type: {
							type: 'string',
						},
						user: {
							type: 'string',
						},
						user_team: {
							type: 'string',
						},
						editable: {
							type: 'boolean',
						},
						size: {
							type: 'number',
						},
						mode: {
							type: 'string',
						},
						is_external: {
							type: 'boolean',
						},
						external_type: {
							type: 'string',
						},
						is_public: {
							type: 'boolean',
						},
						public_url_shared: {
							type: 'boolean',
						},
						display_as_bot: {
							type: 'boolean',
						},
						username: {
							type: 'string',
						},
						url_private: {
							type: 'string',
						},
						media_display_type: {
							type: 'string',
						},
						permalink: {
							type: 'string',
						},
						comments_count: {
							type: 'number',
						},
						is_starred: {
							type: 'boolean',
						},
						shares: {
							type: 'object',
						},
						channels: {
							type: 'array',
							items: {},
						},
						groups: {
							type: 'array',
							items: {},
						},
						ims: {
							type: 'array',
							items: {},
						},
						has_more_shares: {
							type: 'boolean',
						},
						external_id: {
							type: 'string',
						},
						external_url: {
							type: 'string',
						},
						has_rich_preview: {
							type: 'boolean',
						},
						file_access: {
							type: 'string',
						},
					},
				},
			},
			required: ['ok'],
		},
	}),
	'files.revokePublicURL': () => ({
		id: 'files.revokePublicURL',
		method: 'files.revokePublicURL',
		token: 'both',
		defaultUser: false,
		scopes: {
			bot: ['files:write'],
			user: ['files:write'],
		},
		csv: [],
		input: {
			type: 'object',
			properties: {
				file: {
					type: 'string',
					description: 'File to revoke',
				},
				as_user: {
					type: 'boolean',
					description:
						'Act as the person with their own Slack sign-in instead of the Corsair bot. Default false: the bot acts.',
				},
			},
			required: ['file'],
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
	'files.sharedPublicURL': () => ({
		id: 'files.sharedPublicURL',
		method: 'files.sharedPublicURL',
		token: 'user',
		defaultUser: true,
		scopes: {
			user: ['files:write'],
		},
		csv: [],
		input: {
			type: 'object',
			properties: {
				file: {
					type: 'string',
					description: 'File to share',
				},
			},
			required: ['file'],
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
	'pins.add': () => ({
		id: 'pins.add',
		method: 'pins.add',
		token: 'both',
		defaultUser: false,
		scopes: {
			bot: ['pins:write'],
			user: ['pins:write'],
		},
		csv: [],
		input: {
			type: 'object',
			properties: {
				channel: {
					type: 'string',
					description:
						'Channel to pin the message to. You must also include a `timestamp` when pinning messages.',
				},
				timestamp: {
					type: 'string',
					description:
						'Timestamp of the message to pin. You must also include the `channel`.',
				},
				as_user: {
					type: 'boolean',
					description:
						'Act as the person with their own Slack sign-in instead of the Corsair bot. Default false: the bot acts.',
				},
			},
			required: ['channel'],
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
	'pins.list': () => ({
		id: 'pins.list',
		method: 'pins.list',
		token: 'both',
		defaultUser: true,
		scopes: {
			bot: ['pins:read'],
			user: ['pins:read'],
		},
		csv: [],
		input: {
			type: 'object',
			properties: {
				channel: {
					type: 'string',
					description: 'Channel to get pinned items for.',
				},
				as_user: {
					type: 'boolean',
					description:
						"Read with the person's own Slack sign-in (true) or the Corsair bot (false). Default: the person's when this connection has one.",
				},
			},
			required: ['channel'],
		},
		output: {
			type: 'object',
			properties: {
				items: {
					type: 'array',
					items: {
						type: 'object',
					},
				},
				ok: {
					type: 'boolean',
				},
			},
			required: ['ok'],
		},
	}),
	'pins.remove': () => ({
		id: 'pins.remove',
		method: 'pins.remove',
		token: 'both',
		defaultUser: false,
		scopes: {
			bot: ['pins:write'],
			user: ['pins:write'],
		},
		csv: [],
		input: {
			type: 'object',
			properties: {
				channel: {
					type: 'string',
					description: 'Channel where the item is pinned to.',
				},
				timestamp: {
					type: 'string',
					description: 'Timestamp of the message to un-pin.',
				},
				as_user: {
					type: 'boolean',
					description:
						'Act as the person with their own Slack sign-in instead of the Corsair bot. Default false: the bot acts.',
				},
			},
			required: ['channel'],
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
	'reactions.list': () => ({
		id: 'reactions.list',
		method: 'reactions.list',
		token: 'both',
		defaultUser: true,
		scopes: {
			bot: ['reactions:read'],
			user: ['reactions:read'],
		},
		csv: [],
		input: {
			type: 'object',
			properties: {
				user: {
					type: 'string',
					description:
						'Show reactions made by this user. Defaults to the authed user.',
				},
				full: {
					type: 'boolean',
					description: 'If true always return the complete reaction list.',
				},
				count: {
					type: 'integer',
				},
				page: {
					type: 'integer',
				},
				cursor: {
					type: 'string',
					description:
						'Parameter for pagination. Set `cursor` equal to the `next_cursor` attribute returned by the previous request\'s `response_metadata`. This parameter is optional, but pagination is mandatory: the default value simply fetches the first "page" of the collection. See pagination for more details. Example: dXNlcjpVMDYxTkZUVDI=.',
				},
				limit: {
					type: 'integer',
					description:
						"The maximum number of items to return. Fewer than the requested number of items may be returned, even if the end of the list hasn't been reached. 0 Example: 20.",
				},
				team_id: {
					type: 'string',
					description:
						'encoded team id to list reactions in, required if org token is used',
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
				items: {
					type: 'array',
					items: {
						type: 'object',
					},
				},
				ok: {
					type: 'boolean',
				},
				response_metadata: {
					type: 'object',
					properties: {
						next_cursor: {
							type: 'string',
						},
					},
				},
			},
			required: ['ok'],
		},
	}),
	'reminders.add': () => ({
		id: 'reminders.add',
		method: 'reminders.add',
		token: 'user',
		defaultUser: true,
		scopes: {
			user: ['reminders:write'],
		},
		csv: [],
		input: {
			type: 'object',
			properties: {
				text: {
					type: 'string',
					description: 'The content of the reminder Example: eat a banana.',
				},
				time: {
					anyOf: [
						{
							type: 'string',
						},
						{
							type: 'number',
						},
					],
					description:
						'Can also take a type of integer. When this reminder should happen: the Unix timestamp (up to five years from now), the number of seconds until the reminder (if within 24 hours), or a natural language description (Ex. "in 15 minutes," or "every Thursday") Example: 1602288000.',
				},
				user: {
					type: 'string',
					description:
						'No longer supported - reminders cannot be set for other users. Previously, was the user who would receive the reminder. Example: U18888888.',
				},
				team_id: {
					type: 'string',
					description: 'Encoded team id, required if org token is used',
				},
				recurrence: {
					anyOf: [
						{
							type: 'object',
							additionalProperties: {},
						},
						{
							type: 'string',
						},
					],
					description:
						'Specify the repeating behavior of a reminder. Available options: `daily`, `weekly`, `monthly`, or `yearly`. If `weekly`, may further specify the days of the week.',
				},
			},
			required: ['text', 'time'],
		},
		output: {
			type: 'object',
			properties: {
				ok: {
					type: 'boolean',
				},
				reminder: {
					type: 'object',
					properties: {
						id: {
							type: 'string',
						},
						creator: {
							type: 'string',
						},
						user: {
							type: 'string',
						},
						text: {
							type: 'string',
						},
						recurring: {
							type: 'boolean',
						},
						time: {
							type: 'number',
						},
						complete_ts: {
							type: 'number',
						},
					},
				},
			},
			required: ['ok'],
		},
	}),
	'messages.searchAll': () => ({
		id: 'messages.searchAll',
		method: 'search.all',
		token: 'user',
		defaultUser: true,
		scopes: {
			user: ['search:read'],
		},
		csv: [],
		input: {
			type: 'object',
			properties: {
				query: {
					type: 'string',
					description:
						'Search query. May contains booleans, etc. Example: pickleface.',
				},
				count: {
					type: 'integer',
				},
				highlight: {
					type: 'boolean',
					description:
						'Pass a value of `true` to enable query highlight markers (see below). Example: true.',
				},
				page: {
					type: 'integer',
				},
				sort: {
					type: 'string',
					description:
						'Return matches sorted by either `score` or `timestamp`. Example: timestamp.',
				},
				sort_dir: {
					type: 'string',
					enum: ['asc', 'desc'],
					description:
						'Change sort direction to ascending (`asc`) or descending (`desc`). Example: asc.',
				},
				team_id: {
					type: 'string',
					description:
						'encoded team id to search in, required if org token is used',
				},
			},
			required: ['query'],
		},
		output: {
			type: 'object',
			properties: {
				files: {
					type: 'object',
					properties: {
						matches: {
							type: 'array',
							items: {},
						},
						pagination: {
							type: 'object',
						},
						paging: {
							type: 'object',
						},
						total: {
							type: 'number',
						},
					},
				},
				messages: {
					type: 'object',
					properties: {
						matches: {
							type: 'array',
							items: {},
						},
						pagination: {
							type: 'object',
						},
						paging: {
							type: 'object',
						},
						total: {
							type: 'number',
						},
					},
				},
				ok: {
					type: 'boolean',
				},
				posts: {
					type: 'object',
					properties: {
						matches: {
							type: 'array',
							items: {},
						},
						total: {
							type: 'number',
						},
					},
				},
				query: {
					type: 'string',
				},
			},
			required: ['ok'],
		},
	}),
	'files.search': () => ({
		id: 'files.search',
		method: 'search.files',
		token: 'user',
		defaultUser: true,
		scopes: {
			user: ['search:read'],
		},
		csv: [],
		input: {
			type: 'object',
			properties: {
				query: {
					type: 'string',
					description: 'Search query. Example: pickleface.',
				},
				count: {
					type: 'integer',
				},
				highlight: {
					type: 'boolean',
					description:
						'Pass a value of `true` to enable query highlight markers (see below). Example: true.',
				},
				page: {
					type: 'integer',
				},
				sort: {
					type: 'string',
					description:
						'Return matches sorted by either `score` or `timestamp`. Example: timestamp.',
				},
				sort_dir: {
					type: 'string',
					enum: ['asc', 'desc'],
					description:
						'Change sort direction to ascending (`asc`) or descending (`desc`). Example: asc.',
				},
				team_id: {
					type: 'string',
					description:
						'encoded team id to search in, required if org token is used',
				},
			},
			required: ['query'],
		},
		output: {
			type: 'object',
			properties: {
				files: {
					type: 'object',
					properties: {
						matches: {
							type: 'array',
							items: {},
						},
						pagination: {
							type: 'object',
						},
						paging: {
							type: 'object',
						},
						total: {
							type: 'number',
						},
					},
				},
				ok: {
					type: 'boolean',
				},
				query: {
					type: 'string',
				},
			},
			required: ['ok'],
		},
	}),
	'lists.accessDelete': () => ({
		id: 'lists.accessDelete',
		method: 'slackLists.access.delete',
		token: 'both',
		defaultUser: false,
		scopes: {
			bot: ['lists:write'],
			user: ['lists:write'],
		},
		csv: [],
		input: {
			type: 'object',
			properties: {
				list_id: {
					type: 'string',
					description: 'Encoded ID of the List. Example: F1234ABCD.',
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
					description:
						'List of channels you wish to update access for. Can only be used if `user_ids` is not provided.',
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
					description:
						'List of users you wish to update access for. Can only be used if `channel_ids` is not provided.',
				},
				as_user: {
					type: 'boolean',
					description:
						'Act as the person with their own Slack sign-in instead of the Corsair bot. Default false: the bot acts.',
				},
			},
			required: ['list_id'],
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
	'lists.accessSet': () => ({
		id: 'lists.accessSet',
		method: 'slackLists.access.set',
		token: 'both',
		defaultUser: false,
		scopes: {
			bot: ['lists:write'],
			user: ['lists:write'],
		},
		csv: [],
		input: {
			type: 'object',
			properties: {
				list_id: {
					type: 'string',
					description: 'Encoded ID of the List. Example: F1234ABCD.',
				},
				access_level: {
					type: 'string',
					description: 'Desired level of access. Example: read.',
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
					description:
						'List of channels you wish to update access for. Can only be used if `user_ids` is not provided.',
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
					description:
						'List of users you wish to update access for. Can only be used if `channel_ids` is not provided.',
				},
				as_user: {
					type: 'boolean',
					description:
						'Act as the person with their own Slack sign-in instead of the Corsair bot. Default false: the bot acts.',
				},
			},
			required: ['list_id', 'access_level'],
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
	'lists.create': () => ({
		id: 'lists.create',
		method: 'slackLists.create',
		token: 'both',
		defaultUser: false,
		scopes: {
			bot: ['lists:write'],
			user: ['lists:write'],
		},
		csv: [],
		input: {
			type: 'object',
			properties: {
				name: {
					type: 'string',
					description: 'Name of the List. Example: My List.',
				},
				description_blocks: {
					anyOf: [
						{
							type: 'array',
							items: {},
						},
						{
							type: 'string',
						},
					],
					description: 'A rich text description of the List.',
				},
				schema: {
					anyOf: [
						{
							type: 'array',
							items: {},
						},
						{
							type: 'string',
						},
					],
					description: 'Column definition for the List.',
				},
				copy_from_list_id: {
					type: 'string',
					description: 'ID of the List to copy. Example: F1234567.',
				},
				include_copied_list_records: {
					type: 'boolean',
					description:
						'Boolean indicating whether to include records when a List is copied. Example: false.',
				},
				todo_mode: {
					type: 'boolean',
					description:
						'Boolean indicating whether the List should be used to track todo tasks. Example: true.',
				},
				as_user: {
					type: 'boolean',
					description:
						'Act as the person with their own Slack sign-in instead of the Corsair bot. Default false: the bot acts.',
				},
			},
			required: ['name'],
		},
		output: {
			type: 'object',
			properties: {
				ok: {
					type: 'boolean',
				},
				list_id: {
					type: 'string',
				},
			},
			required: ['ok'],
		},
	}),
	'lists.downloadGet': () => ({
		id: 'lists.downloadGet',
		method: 'slackLists.download.get',
		token: 'both',
		defaultUser: true,
		scopes: {
			bot: ['lists:read'],
			user: ['lists:read'],
		},
		csv: [],
		input: {
			type: 'object',
			properties: {
				list_id: {
					type: 'string',
					description: 'ID of the List to export. Example: F1234567.',
				},
				job_id: {
					type: 'string',
					description:
						'The ID of the recently started job to export the List. Example: Le48SKT566.',
				},
				format: {
					type: 'string',
					description:
						'Format the export was started with. Must match the `format` passed to `slackLists.download.start`. Defaults to `csv`.',
				},
				include_threads: {
					type: 'boolean',
					description:
						'Must match the `include_threads` passed to `slackLists.download.start`. The returned `download_url` carries this through so the served export matches what was generated. Only applies when `format` is `json`.',
				},
				include_attachments: {
					type: 'boolean',
					description:
						'Must match the `include_attachments` passed to `slackLists.download.start`. The returned `download_url` carries this through so the served export matches what was generated. Only applies when `format` is `json`.',
				},
				include_archived: {
					type: 'boolean',
					description:
						'Must match the `include_archived` passed to `slackLists.download.start`. The returned `download_url` carries this through so the served export includes archived items when they were requested.',
				},
				as_user: {
					type: 'boolean',
					description:
						"Read with the person's own Slack sign-in (true) or the Corsair bot (false). Default: the person's when this connection has one.",
				},
			},
			required: ['list_id', 'job_id'],
		},
		output: {
			type: 'object',
			properties: {
				ok: {
					type: 'boolean',
				},
				status: {
					type: 'string',
				},
				download_url: {
					type: 'string',
				},
			},
			required: ['ok'],
		},
	}),
	'lists.downloadStart': () => ({
		id: 'lists.downloadStart',
		method: 'slackLists.download.start',
		token: 'both',
		defaultUser: true,
		scopes: {
			bot: ['lists:read'],
			user: ['lists:read'],
		},
		csv: [],
		input: {
			type: 'object',
			properties: {
				list_id: {
					type: 'string',
					description: 'ID of the List to export. Example: F1234567.',
				},
				include_archived: {
					type: 'boolean',
				},
				format: {
					type: 'string',
					description:
						'Format of the export. Defaults to `csv` for backward compatibility. Use `json` for a complete, hierarchical export.',
				},
				include_threads: {
					type: 'boolean',
					description:
						"Include each item's conversation thread in the export. Only applies when `format` is `json`.",
				},
				include_attachments: {
					type: 'boolean',
					description:
						'Include file attachment metadata and access paths in the export. Only applies when `format` is `json`.',
				},
				as_user: {
					type: 'boolean',
					description:
						"Read with the person's own Slack sign-in (true) or the Corsair bot (false). Default: the person's when this connection has one.",
				},
			},
			required: ['list_id'],
		},
		output: {
			type: 'object',
			properties: {
				ok: {
					type: 'boolean',
				},
				job_id: {
					type: 'string',
				},
			},
			required: ['ok'],
		},
	}),
	'lists.itemsCreate': () => ({
		id: 'lists.itemsCreate',
		method: 'slackLists.items.create',
		token: 'both',
		defaultUser: false,
		scopes: {
			bot: ['lists:write'],
			user: ['lists:write'],
		},
		csv: [],
		input: {
			type: 'object',
			properties: {
				list_id: {
					type: 'string',
					description: 'ID of the List to add the item to.',
				},
				duplicated_item_id: {
					type: 'string',
					description: 'ID of the record to make a copy of.',
				},
				parent_item_id: {
					type: 'string',
					description: 'ID of the parent record for this subtask.',
				},
				initial_fields: {
					anyOf: [
						{
							type: 'array',
							items: {},
						},
						{
							type: 'string',
						},
					],
					description: 'Initial item data.',
				},
				as_user: {
					type: 'boolean',
					description:
						'Act as the person with their own Slack sign-in instead of the Corsair bot. Default false: the bot acts.',
				},
			},
			required: ['list_id'],
		},
		output: {
			type: 'object',
			properties: {
				ok: {
					type: 'boolean',
				},
				item: {
					type: 'object',
					properties: {
						id: {
							type: 'string',
						},
						list_id: {
							type: 'string',
						},
						date_created: {
							type: 'number',
						},
						created_by: {
							type: 'string',
						},
						updated_by: {
							type: 'string',
						},
						fields: {
							type: 'array',
							items: {},
						},
						updated_timestamp: {
							type: 'string',
						},
					},
				},
			},
			required: ['ok'],
		},
	}),
	'lists.itemsDelete': () => ({
		id: 'lists.itemsDelete',
		method: 'slackLists.items.delete',
		token: 'both',
		defaultUser: false,
		scopes: {
			bot: ['lists:write'],
			user: ['lists:write'],
		},
		csv: [],
		input: {
			type: 'object',
			properties: {
				list_id: {
					type: 'string',
					description:
						'ID of the List containing the item. Example: F12345678.',
				},
				id: {
					type: 'string',
					description: 'ID of item to delete. Example: Rec1234567.',
				},
				as_user: {
					type: 'boolean',
					description:
						'Act as the person with their own Slack sign-in instead of the Corsair bot. Default false: the bot acts.',
				},
			},
			required: ['list_id', 'id'],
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
	'lists.itemsDeleteMultiple': () => ({
		id: 'lists.itemsDeleteMultiple',
		method: 'slackLists.items.deleteMultiple',
		token: 'both',
		defaultUser: false,
		scopes: {
			bot: ['lists:write'],
			user: ['lists:write'],
		},
		csv: [],
		input: {
			type: 'object',
			properties: {
				list_id: {
					type: 'string',
					description:
						'ID of the List containing the items. Example: F12345678.',
				},
				ids: {
					anyOf: [
						{
							type: 'array',
							items: {},
						},
						{
							type: 'string',
						},
					],
					description: 'IDs of items to delete.',
				},
				as_user: {
					type: 'boolean',
					description:
						'Act as the person with their own Slack sign-in instead of the Corsair bot. Default false: the bot acts.',
				},
			},
			required: ['list_id', 'ids'],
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
	'lists.itemsGet': () => ({
		id: 'lists.itemsGet',
		method: 'slackLists.items.info',
		token: 'both',
		defaultUser: true,
		scopes: {
			bot: ['lists:read'],
			user: ['lists:read'],
		},
		csv: [],
		input: {
			type: 'object',
			properties: {
				list_id: {
					type: 'string',
					description: 'ID of the List. Example: F1234567.',
				},
				id: {
					type: 'string',
					description: 'ID of the row to get. Example: Rec014K005UQJ.',
				},
				include_is_subscribed: {
					type: 'boolean',
					description:
						'Set to `true` to include `is_subscribed` data for the returned List row.',
				},
				as_user: {
					type: 'boolean',
					description:
						"Read with the person's own Slack sign-in (true) or the Corsair bot (false). Default: the person's when this connection has one.",
				},
			},
			required: ['list_id', 'id'],
		},
		output: {
			type: 'object',
			properties: {
				ok: {
					type: 'boolean',
				},
				list: {
					type: 'object',
					properties: {
						id: {
							type: 'string',
						},
						created: {
							type: 'number',
						},
						timestamp: {
							type: 'number',
						},
						name: {
							type: 'string',
						},
						title: {
							type: 'string',
						},
						mimetype: {
							type: 'string',
						},
						filetype: {
							type: 'string',
						},
						pretty_type: {
							type: 'string',
						},
						user: {
							type: 'string',
						},
						user_team: {
							type: 'string',
						},
						editable: {
							type: 'boolean',
						},
						size: {
							type: 'number',
						},
						mode: {
							type: 'string',
						},
						is_external: {
							type: 'boolean',
						},
						external_type: {
							type: 'string',
						},
						is_public: {
							type: 'boolean',
						},
						public_url_shared: {
							type: 'boolean',
						},
						display_as_bot: {
							type: 'boolean',
						},
						username: {
							type: 'string',
						},
						list_metadata: {
							type: 'object',
						},
						list_limits: {
							type: 'object',
						},
						url_private: {
							type: 'string',
						},
						url_private_download: {
							type: 'string',
						},
						permalink: {
							type: 'string',
						},
						permalink_public: {
							type: 'string',
						},
						last_editor: {
							type: 'string',
						},
						list_csv_download_url: {
							type: 'string',
						},
						updated: {
							type: 'number',
						},
						is_starred: {
							type: 'boolean',
						},
						skipped_shares: {
							type: 'boolean',
						},
						teams_shared_with: {
							type: 'array',
							items: {},
						},
						is_restricted_sharing_enabled: {
							type: 'boolean',
						},
						has_rich_preview: {
							type: 'boolean',
						},
						file_access: {
							type: 'string',
						},
						access: {
							type: 'string',
						},
						org_or_workspace_access: {
							type: 'string',
						},
						is_ai_suggested: {
							type: 'boolean',
						},
					},
				},
				record: {
					type: 'object',
					properties: {
						id: {
							type: 'string',
						},
						list_id: {
							type: 'string',
						},
						date_created: {
							type: 'number',
						},
						created_by: {
							type: 'string',
						},
						updated_by: {
							type: 'string',
						},
						fields: {
							type: 'array',
							items: {},
						},
						updated_timestamp: {
							type: 'string',
						},
					},
				},
				subtasks: {
					type: 'array',
					items: {},
				},
			},
			required: ['ok'],
		},
	}),
	'lists.itemsList': () => ({
		id: 'lists.itemsList',
		method: 'slackLists.items.list',
		token: 'both',
		defaultUser: true,
		scopes: {
			bot: ['lists:read'],
			user: ['lists:read'],
		},
		csv: [],
		input: {
			type: 'object',
			properties: {
				list_id: {
					type: 'string',
					description: 'ID of the List. Example: F12345678.',
				},
				limit: {
					type: 'integer',
					description:
						'The maximum number of records to return, up to the list row limit of 5000. Example: 100.',
				},
				cursor: {
					type: 'string',
					description: 'Next cursor for pagination.',
				},
				archived: {
					type: 'boolean',
					description:
						'Boolean indicating whether archived items or normal items should be returned. Example: true.',
				},
				include_list: {
					type: 'boolean',
					description:
						'Set to `true` to also return the parent `list` object, including its title, column schema, and total row count. Defaults to `false` to keep the response small. Example: true.',
				},
				view_id: {
					type: 'string',
					description:
						"ID of a view on the list, from `list_metadata.views`. Returns only the items that view shows, in its order: its filters, sorts and completed-items setting apply, and subtasks are left out, as they are from a view's count. Page with `cursor` as usual; a cursor from one view does not work for another or without `view_id`. Can't be combined with `archived`. Example: View0123ABCD.",
				},
				as_user: {
					type: 'boolean',
					description:
						"Read with the person's own Slack sign-in (true) or the Corsair bot (false). Default: the person's when this connection has one.",
				},
			},
			required: ['list_id'],
		},
		output: {
			type: 'object',
			properties: {
				ok: {
					type: 'boolean',
				},
				items: {
					type: 'array',
					items: {
						type: 'object',
					},
				},
				response_metadata: {
					type: 'object',
					properties: {
						next_cursor: {
							type: 'string',
						},
					},
				},
			},
			required: ['ok'],
		},
	}),
	'lists.itemsUpdate': () => ({
		id: 'lists.itemsUpdate',
		method: 'slackLists.items.update',
		token: 'both',
		defaultUser: false,
		scopes: {
			bot: ['lists:write'],
			user: ['lists:write'],
		},
		csv: [],
		input: {
			type: 'object',
			properties: {
				list_id: {
					type: 'string',
					description:
						'ID of the List to add or update cells. Example: F0123ABC456.',
				},
				cells: {
					anyOf: [
						{
							type: 'array',
							items: {},
						},
						{
							type: 'string',
						},
					],
					description: 'Cells to update. _Minimum:_ `1` _Maximum:_ `100`',
				},
				as_user: {
					type: 'boolean',
					description:
						'Act as the person with their own Slack sign-in instead of the Corsair bot. Default false: the bot acts.',
				},
			},
			required: ['list_id', 'cells'],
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
	'lists.update': () => ({
		id: 'lists.update',
		method: 'slackLists.update',
		token: 'both',
		defaultUser: false,
		scopes: {
			bot: ['lists:write'],
			user: ['lists:write'],
		},
		csv: [],
		input: {
			type: 'object',
			properties: {
				id: {
					type: 'string',
					description: 'The ID of the List to update.',
				},
				name: {
					type: 'string',
					description: 'The updated name of the List. Example: My List.',
				},
				description_blocks: {
					anyOf: [
						{
							type: 'array',
							items: {},
						},
						{
							type: 'string',
						},
					],
					description: 'A rich text description of the List.',
				},
				todo_mode: {
					type: 'boolean',
					description:
						'Boolean indicating whether the List should be in todo mode. Example: true.',
				},
				as_user: {
					type: 'boolean',
					description:
						'Act as the person with their own Slack sign-in instead of the Corsair bot. Default false: the bot acts.',
				},
			},
			required: ['id'],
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
	'team.accessLogs': () => ({
		id: 'team.accessLogs',
		method: 'team.accessLogs',
		token: 'user',
		defaultUser: true,
		scopes: {
			user: ['admin'],
		},
		csv: [],
		input: {
			type: 'object',
			properties: {
				before: {
					type: 'string',
					enum: ['now'],
					description:
						'End of time range of logs to include in results (inclusive). Example: 1457989166.',
				},
				count: {
					type: 'string',
				},
				page: {
					type: 'string',
				},
				cursor: {
					type: 'string',
					description:
						'Parameter for pagination. Set `cursor` equal to the `next_cursor` attribute returned by the previous request\'s `response_metadata`. This parameter is optional, but pagination is mandatory: the default value simply fetches the first "page" of the collection. See pagination for more details. Example: dXNlcjpVMDYxTkZUVDI=.',
				},
				limit: {
					type: 'integer',
					description:
						"The maximum number of items to return. Fewer than the requested number of items may be returned, even if the end of the list hasn't been reached. If specified, result is returned using a cursor-based approach instead of a classic one. 0 Example: 20.",
				},
				team_id: {
					type: 'string',
					description:
						'encoded team id to get logs from, required if org token is used',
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
				logins: {
					type: 'array',
					items: {
						type: 'object',
					},
				},
				paging: {
					type: 'object',
					properties: {
						count: {
							type: 'number',
						},
						total: {
							type: 'number',
						},
						page: {
							type: 'number',
						},
						pages: {
							type: 'number',
						},
					},
				},
			},
			required: ['ok'],
		},
	}),
	'team.billableInfo': () => ({
		id: 'team.billableInfo',
		method: 'team.billableInfo',
		token: 'user',
		defaultUser: true,
		scopes: {
			user: ['admin'],
		},
		csv: [],
		input: {
			type: 'object',
			properties: {
				cursor: {
					type: 'string',
					description:
						'Set `cursor` to `next_cursor` returned by previous call, to indicate from where you want to list next page of users list. Default value fetches the first page. Example: dXNlcjpVMDYxTkZUVDI=.',
				},
				limit: {
					type: 'integer',
					description: 'The maximum number of items to return. Example: 20.',
				},
				user: {
					type: 'string',
					description:
						'A user to retrieve the billable information for. Defaults to all users.',
				},
				team_id: {
					type: 'string',
					description:
						'encoded team id to get the billable information from, required if org token is used',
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
				billable_info: {
					type: 'object',
					properties: {
						U0632EWRW: {
							type: 'object',
						},
						U02UCPE1R: {
							type: 'object',
						},
						U02UEBSD2: {
							type: 'object',
						},
					},
				},
			},
			required: ['ok'],
		},
	}),
	'team.billingInfo': () => ({
		id: 'team.billingInfo',
		method: 'team.billing.info',
		token: 'both',
		defaultUser: true,
		scopes: {
			bot: ['team.billing:read'],
			user: ['team.billing:read'],
		},
		csv: [],
		input: {
			type: 'object',
			properties: {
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
				plan: {
					type: 'string',
				},
			},
			required: ['ok'],
		},
	}),
	'team.externalTeamsDisconnect': () => ({
		id: 'team.externalTeamsDisconnect',
		method: 'team.externalTeams.disconnect',
		token: 'bot',
		defaultUser: false,
		scopes: {
			bot: ['conversations.connect:manage'],
		},
		csv: [],
		input: {
			type: 'object',
			properties: {
				target_team: {
					type: 'string',
					description: 'The team ID of the target team. Example: T726G27TT.',
				},
			},
			required: ['target_team'],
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
	'team.externalTeamsList': () => ({
		id: 'team.externalTeamsList',
		method: 'team.externalTeams.list',
		token: 'bot',
		defaultUser: false,
		scopes: {
			bot: ['conversations.connect:manage', 'team:read'],
		},
		csv: [],
		input: {
			type: 'object',
			properties: {
				limit: {
					type: 'integer',
					description: 'The maximum number of items to return per page',
				},
				cursor: {
					type: 'string',
					description:
						"Paginate through collections of data by setting parameter to the `team_id` attribute returned by a previous request's `response_metadata`. If not provided, the first page of the collection is returned. See pagination for more detail. Example: T123ABC456.",
				},
				sort_field: {
					type: 'string',
					enum: ['team_name', 'last_active_timestamp', 'connection_status'],
					description: 'Name of the parameter that we are sorting by',
				},
				sort_direction: {
					type: 'string',
					enum: ['asc', 'desc'],
					description: 'Direction to sort in asc or desc',
				},
				slack_connect_pref_filter: {
					type: 'string',
					enum: [
						'approved_orgs_only',
						'allow_sc_file_uploads',
						'profile_visibility',
						'away_team_sc_invite_permissions',
						'accept_sc_invites',
						'sc_mpdm_to_private',
						'external_awareness_context_bar',
						'interact_with_externally_owned_workflows',
						'external_teams_interact_with_locally_owned_workflows',
					],
					description:
						'Filters connected orgs by Slack Connect pref override(s). Value can be: `approved_orgs_only` `allow_sc_file_uploads` `profile_visibility` `away_team_sc_invite_permissions` `accept_sc_invites` `sc_mpdm_to_private` `external_awareness_context_bar`',
				},
				workspace_filter: {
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
						'Shows connected orgs which are connected on a specified encoded workspace ID',
				},
				connection_status_filter: {
					type: 'string',
					enum: ['CONNECTED', 'DISCONNECTED', 'BLOCKED', 'IN_REVIEW'],
					description: 'Status of the connected team.',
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
				organizations: {
					type: 'array',
					items: {
						type: 'object',
					},
				},
				total_count: {
					type: 'number',
				},
				response_metadata: {
					type: 'object',
					properties: {
						next_cursor: {
							type: 'string',
						},
					},
				},
			},
			required: ['ok'],
		},
	}),
	'team.get': () => ({
		id: 'team.get',
		method: 'team.info',
		token: 'both',
		defaultUser: true,
		scopes: {
			bot: ['team:read'],
			user: ['team:read'],
		},
		csv: [],
		input: {
			type: 'object',
			properties: {
				domain: {
					type: 'string',
					description:
						"Query by domain instead of team (only when team is null). This only works for domains in the same enterprise as the querying team token. This also expects the domain to belong to a team and not the enterprise itself. This is the value set up for the 'Joining This Workspace' workspace setting. If it contains more than one domain, the field will contain multiple comma-separated domain values.",
				},
				team: {
					type: 'string',
					description:
						'Team to get info about; if omitted, will return information about the current team.',
				},
				include_slackbot_availability: {
					type: 'boolean',
					description:
						"Include advisory Slackbot availability for the returned workspace or organization. Only applies to a single team in the caller's own workspace or organization; omitted for external teams. Does not guarantee individual eligibility, remaining usage, or access to a particular app.",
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
				team: {
					type: 'object',
					properties: {
						id: {
							type: 'string',
						},
						name: {
							type: 'string',
						},
						domain: {
							type: 'string',
						},
						email_domain: {
							type: 'string',
						},
						icon: {
							type: 'object',
						},
						enterprise_id: {
							type: 'string',
						},
						enterprise_name: {
							type: 'string',
						},
					},
				},
			},
			required: ['ok'],
		},
	}),
	'team.integrationLogs': () => ({
		id: 'team.integrationLogs',
		method: 'team.integrationLogs',
		token: 'user',
		defaultUser: true,
		scopes: {
			user: ['admin'],
		},
		csv: [],
		input: {
			type: 'object',
			properties: {
				app_id: {
					type: 'string',
					description: 'Filter logs to this Slack app. Defaults to all logs.',
				},
				change_type: {
					type: 'string',
					enum: ['added', 'removed', 'enabled', 'disabled', 'updated'],
					description:
						'Filter logs with this change type. Possible values are `added`, `removed`, `enabled`, `disabled`, and `updated`. Defaults to all logs. Example: added.',
				},
				count: {
					type: 'string',
				},
				page: {
					type: 'string',
				},
				service_id: {
					type: 'string',
					description: 'Filter logs to this service. Defaults to all logs.',
				},
				team_id: {
					type: 'string',
					description:
						'encoded team id to get logs from, required if org token is used',
				},
				user: {
					type: 'string',
					description:
						'Filter logs generated by this user’s actions. Defaults to all logs.',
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
			},
			required: ['ok'],
		},
	}),
	'team.preferencesList': () => ({
		id: 'team.preferencesList',
		method: 'team.preferences.list',
		token: 'both',
		defaultUser: true,
		scopes: {
			bot: ['team.preferences:read'],
			user: ['team.preferences:read'],
		},
		csv: [],
		input: {
			type: 'object',
			properties: {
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
				display_real_names: {
					type: 'boolean',
				},
				disable_file_uploads: {
					type: 'string',
				},
				msg_edit_window_mins: {
					type: 'number',
				},
				who_can_post_general: {
					type: 'string',
				},
			},
			required: ['ok'],
		},
	}),
};
